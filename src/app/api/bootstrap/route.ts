import { NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/supabase/server';
import { isAdminSession } from '@/lib/admin-auth';

export const runtime = 'nodejs';

/**
 * POST /api/bootstrap
 * Oturumdaki kullanıcının org + venue'sünü çözer. İdempotent.
 *
 * Provizyon yazımları SERVICE ROLE ile yapılır ve created_by açıkça
 * doğrulanmış kullanıcı id'sine set edilir (route kullanıcıyı getUser ile
 * doğrular).
 *
 * AJANS MODU — YENİ KAYIT KAPALI:
 * Bu ürün kendi kendine üye olunan bir SaaS değil; işletmeleri Rota Menü
 * açıyor. Eskiden bu uç, /studyo'ya uğrayan HERKESE (anonim oturum dahil)
 * yeni bir org + venue açıyordu. Sonuç: adresi bilen herkes sınırsız hesap
 * yaratabiliyor, her hesapla AI kotası sıfırdan başlıyordu — veritabanında
 * "İşletmem" adında 11 boş kayıt bu yüzden birikti.
 *
 * Artık yeni org/venue YALNIZCA imzalı admin çerezi varken açılır. Zaten
 * üyeliği olan bir kullanıcı (müşteri dahil) eskisi gibi kendi işletmesine
 * girer; hiçbir mevcut akış değişmez. Üyeliği olmayan yabancı ise
 * 403 + code:'kayit_kapali' alır ve /studyo ona kapalı ekranı gösterir.
 *
 * Admin'in "Menü üret" akışı buradan geçmez (bkz. api/admin/venue/create),
 * o yüzden bu kısıt ajans tarafını hiçbir noktada engellemiyor.
 */
export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Oturum bulunamadı.' }, { status: 401 });
  }

  const admin = createAdminClient();

  // Belirli bir işletme istendiyse (ör. admin panelindeki "Menü üret"
  // sonrası `/studyo?venue=…`) onu kullan — ama YALNIZ kullanıcı o org'un
  // üyesiyse. Aksi halde "en son işletme" mantığına düşülür ve iki işletme
  // arka arkaya açıldığında yanlış olana girilebilir.
  const requestedVenueId = await readRequestedVenueId(request);

  // Mevcut üyelik? (RLS-bağımsız, kesin sonuç)
  const { data: memberships } = await admin
    .from('organization_members')
    .select('org_id')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  const memberOrgIds = (memberships ?? []).map((membership) => membership.org_id as string);

  // İstenen işletme varsa ve kullanıcı onun org'una üyeyse onu seç;
  // değilse her zamanki "en son oluşturulan" davranışı.
  const { data: latestVenue } = memberOrgIds.length
    ? requestedVenueId
      ? await admin
          .from('venues')
          .select('id, org_id, slug, name')
          .eq('id', requestedVenueId)
          .in('org_id', memberOrgIds)
          .maybeSingle()
      : await admin
          .from('venues')
          .select('id, org_id, slug, name')
          .in('org_id', memberOrgIds)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle()
    : { data: null };

  // AJANS MODU — ADMIN KURTARMA YOLU.
  //
  // Sorun: `api/admin/venue/create` her müşteri org'unu `created_by: user.id`
  // ile açıyor; tek üye, o an admin'in tarayıcısındaki Supabase kullanıcısı.
  // O kullanıcı anonimse (studyo varsayılanı) çerez temizlenince, başka bir
  // cihazdan girilince ya da ajansta İKİNCİ bir kişi çalışmaya başlayınca
  // yukarıdaki `memberOrgIds` sorgusu boş dönüyor ve işletme fiilen
  // düzenlenemez hale geliyordu (admin panelinde görünmeye devam ederek —
  // service-role okuduğu için). Kurtarma yolu elle SQL'di.
  //
  // Çözüm: geçerli bir SÜPER-ADMIN çerezi varken belirli bir venue istendiyse
  // üyelik aranmaz; venue service-role ile okunur ve mevcut kullanıcı o org'a
  // 'owner' olarak eklenir. Böylece admin şifresini bilen herkes her işletmeyi
  // düzenleyebilir ve üyelik kaydı kalıcılaşır (bir sonraki sefere normal
  // yoldan bulunur). Admin çerezi imzalı ve süreli olduğu için bu bir yetki
  // genişlemesi değil — admin zaten service-role ile aynı veriye erişiyor.
  let adoptedVenue: { id: string; org_id: string; slug: string; name: string } | null = null;
  if (!latestVenue && requestedVenueId && isAdminSession()) {
    const { data: target } = await admin
      .from('venues')
      .select('id, org_id, slug, name')
      .eq('id', requestedVenueId)
      .maybeSingle();
    if (target) {
      await admin
        .from('organization_members')
        .upsert(
          { org_id: target.org_id, user_id: user.id, role: 'owner' },
          { onConflict: 'org_id,user_id' }
        );
      adoptedVenue = target as typeof adoptedVenue;
    }
  }

  const effectiveVenue = latestVenue ?? adoptedVenue;

  let orgId = (effectiveVenue?.org_id ?? memberOrgIds[0]) as string | undefined;

  // Buradan sonrası YENİ kayıt açmak demek. Üyeliği olmayan ve admin de
  // olmayan biri buraya düşüyorsa kapıyı burada kapatıyoruz.
  if (!orgId && !isAdminSession()) {
    return NextResponse.json(
      {
        error: 'Rota Menü hesapları yalnızca bizim tarafımızdan açılır.',
        code: 'kayit_kapali',
      },
      { status: 403 }
    );
  }

  if (!orgId) {
    const { data: org, error: orgErr } = await admin
      .from('organizations')
      .insert({ name: 'İşletmem', created_by: user.id })
      .select('id')
      .single();
    if (orgErr || !org) {
      console.error('BOOTSTRAP org insert error:', orgErr);
      return NextResponse.json(
        { error: 'İşletme kaydı oluşturulamadı.', details: orgErr?.message },
        { status: 500 }
      );
    }
    orgId = org.id;
  }

  // Venue var mı?
  const venue = effectiveVenue?.org_id === orgId
    ? effectiveVenue
    : (
        await admin
          .from('venues')
          .select('id, org_id, slug, name')
          .eq('org_id', orgId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle()
      ).data;
  if (venue) {
    // Bu venue'da hiç kategori var mı? Varsa dönen kullanıcıdır → studyo
    // girişi panoya bağ gösterir. (menus → categories zinciri, RLS altında.)
    const { data: someCat } = await admin
      .from('categories')
      .select('id, menus!inner(venue_id)')
      .eq('menus.venue_id', venue.id)
      .limit(1)
      .maybeSingle();
    return NextResponse.json({
      orgId,
      venueId: venue.id,
      slug: venue.slug,
      name: venue.name,
      hasMenu: Boolean(someCat),
    });
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    const suffix = Math.random().toString(36).slice(2, 10);
    const { data: created, error: venueErr } = await admin
      .from('venues')
      .insert({ org_id: orgId, slug: `isletme-${suffix}`, name: 'İşletmem' })
      .select('id, slug')
      .single();
    if (created) {
      return NextResponse.json({ orgId, venueId: created.id, slug: created.slug });
    }
    if (venueErr && venueErr.code !== '23505') {
      console.error('BOOTSTRAP venue insert error:', venueErr);
      return NextResponse.json({ error: 'Mekân kaydı oluşturulamadı.' }, { status: 500 });
    }
  }

  return NextResponse.json({ error: 'Mekân kaydı oluşturulamadı.' }, { status: 500 });
}

/** Gövde boş ya da bozuk olabilir — bootstrap parametresiz de çağrılıyor. */
async function readRequestedVenueId(request: Request): Promise<string | null> {
  try {
    const body = (await request.json()) as { venueId?: unknown };
    const id = body?.venueId;
    return typeof id === 'string' && /^[0-9a-f-]{36}$/i.test(id) ? id : null;
  } catch {
    return null;
  }
}
