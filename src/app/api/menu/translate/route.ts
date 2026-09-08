import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { createAdminClient, createClient } from '@/lib/supabase/server';
import { isAdminSession } from '@/lib/admin-auth';
import { isSupportedMenuLanguage } from '@/lib/languages';
import { normalizePlan, resolvePlanContext } from '@/lib/plans';
import { signTranslationBackgroundPayload } from '@/lib/ai/background-auth';
import { resolveManagedVenue } from '@/lib/managed-venue';
import { aiTierFor, consumeAiQuota, quotaStatus, refundAiQuota } from '@/lib/ai-quota';
import { loadVenueTranslationState, missingInMenu } from '@/lib/translation-coverage';

export const runtime = 'nodejs';

const bodySchema = z.object({
  venueId: z.string().uuid(),
  locales: z.array(z.string().min(2).max(5)).min(1).max(20).transform((values) => [...new Set(values)]),
  /**
   * Eksik ürün açıklamaları bu çeviriyle BİRLİKTE üretilsin mi?
   * Varsayılan false: çeviri ve açıklama üretimi artık iki ayrı iş
   * (bkz. studyo/diller ekranındaki iki ayrı düğme). Eskiden çeviri,
   * eksik açıklama varsa onları da zorla üretiyordu; kullanıcı yalnızca
   * çevirmek istediğinde beklemediği bir AI maliyeti doğuyordu.
   */
  withDescriptions: z.boolean().optional().default(false),
});

export async function POST(request: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Oturum bulunamadı.' }, { status: 401 });

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || parsed.data.locales.some((locale) => !isSupportedMenuLanguage(locale))) {
    return NextResponse.json({ error: 'Geçersiz dil seçimi.' }, { status: 400 });
  }

  const venue = await resolveManagedVenue(supabase, parsed.data.venueId);
  if (!venue) return NextResponse.json({ error: 'Menü bulunamadı.' }, { status: 404 });

  // resolveManagedVenue süper-admin oturumunda üyelikten bağımsız erişimi
  // doğrular. Bu durumda iş kayıtlarını da service-role ile yazmak gerekir;
  // aksi halde başka organizasyondaki menü için RLS 403 döndürür.
  const database = isAdminSession() ? createAdminClient() : supabase;

  // ÇEVİRİ ARTIK İŞLETME DÜZEYİNDE — bütün aktif menüler kapsanır.
  //
  // Eskiden burada `.order('sort_order').limit(1)` vardı, yani yalnız İLK menü
  // çevriliyordu. Çoklu menü özelliği geldikten sonra bu sessiz bir veri
  // kaybına dönüştü: Amigos'un "Kokteyl" menüsü hiç çevrilmedi ama işletmenin
  // ilk menüsü çevrildiği için dil seçici Almanca'yı yine de sunuyordu.
  const state = await loadVenueTranslationState(database, venue.id);
  if (state.menus.length === 0) {
    return NextResponse.json({ error: 'Aktif menü bulunamadı.' }, { status: 404 });
  }

  const { data: organization } = await database
    .from('organizations')
    .select('plan, trial_ends_at')
    .eq('id', venue.org_id)
    .maybeSingle();
  const limits = resolvePlanContext(organization?.plan, organization?.trial_ends_at).limits;
  const maxTargets = Number.isFinite(limits.maxLocales) ? Math.max(0, limits.maxLocales - 1) : Infinity;
  if (parsed.data.locales.length > maxTargets) {
    return NextResponse.json(
      { error: `Planınız Türkçe dahil en fazla ${limits.maxLocales} dili destekliyor.` },
      { status: 403 }
    );
  }

  const allItemIds = [...state.itemIdsByMenu.values()].flat();
  const { data: items } = allItemIds.length
    ? await database.from('items').select('id, description').in('id', allItemIds)
    : { data: [] as { id: string; description: string | null }[] };
  const missingDescriptionCount = parsed.data.withDescriptions
    ? (items ?? []).filter((item) => !item.description?.trim()).length
    : 0;

  // ── Ne çalıştırılacak? ───────────────────────────────────────────────────
  // Ölçüt İŞ DURUMU DEĞİL, EKSİK ÜRÜN SAYISI.
  //
  // Eskiden "bu dilin işi completed ise atla" deniyordu. Bir menüye iş
  // bittikten sonra sayfa eklenince o ürünler sonsuza kadar çevrilmeden
  // kalıyordu: düğmeye basılıyor, uç `alreadyCompleted` dönüyor, hiçbir şey
  // olmuyordu. Çiçek Lokanta'da 168 üründen 115'i bu yüzden Türkçe kaldı.
  //
  // Artık her (menü, dil) çifti için gerçekten çevrilmemiş ürün var mı diye
  // bakılıyor. İş yoksa kota da harcanmıyor.
  const pending: { menuId: string; locale: string; missing: number; total: number }[] = [];
  for (const locale of parsed.data.locales) {
    for (const menu of state.menus) {
      const missing = missingInMenu(state, menu.id, locale);
      if (missing > 0) {
        pending.push({
          menuId: menu.id,
          locale,
          missing,
          total: state.itemIdsByMenu.get(menu.id)?.length ?? 0,
        });
      }
    }
  }
  // Kota DİL başına sayılır, menü başına değil: müşteri "5 dile çevir" diye
  // düşünüyor; menüsünü ikiye bölmüş olması ona iki kat pahalıya gelmemeli.
  const localesToRun = [...new Set(pending.map((entry) => entry.locale))];

  // ── AI maliyet koruması ──────────────────────────────────────────────────
  // Birim = gerçekten çalıştırılacak dil sayısı + (varsa) açıklama işi.
  // Zaten tamamlanmış diller sayılmaz. Kota yetmezse OpenAI hiç çağrılmaz.
  const aiTier = aiTierFor({
    isAnonymous: Boolean(user.is_anonymous),
    email: user.email,
    basePlan: normalizePlan(organization?.plan),
  });
  if (localesToRun.length) {
    const quota = await consumeAiQuota(venue.org_id, 'translate', localesToRun.length, aiTier);
    if (!quota.ok) {
      return NextResponse.json(
        { error: quota.message, code: quota.reason === 'identity' ? 'account_required' : 'quota_exceeded' },
        { status: quotaStatus(quota) }
      );
    }
  }
  if (missingDescriptionCount > 0) {
    const descQuota = await consumeAiQuota(venue.org_id, 'description', 1, aiTier);
    if (!descQuota.ok) {
      await refundAiQuota(venue.org_id, 'translate', localesToRun.length);
      return NextResponse.json(
        { error: descQuota.message, code: descQuota.reason === 'identity' ? 'account_required' : 'quota_exceeded' },
        { status: quotaStatus(descQuota) }
      );
    }
  }

  // Her (menü, dil) çifti ayrı bir iş: arka plan işçisi tek bir menüyü
  // işliyor ve zaten çevirisi olan ürünleri atlıyor, dolayısıyla eksik
  // tamamlama da aynı yoldan yürüyor.
  const translationRows = pending.map((entry) => ({
    org_id: venue.org_id,
    menu_id: entry.menuId,
    job_type: 'translation',
    locale: entry.locale,
    status: 'pending',
    progress: 0,
    total_items: entry.total,
    model: null,
    error_message: null,
    requested_by: user.id,
  }));
  const translationResult = translationRows.length
    ? await database
        .from('menu_translation_jobs')
        .upsert(translationRows, { onConflict: 'menu_id,job_type,locale' })
        .select('id, menu_id')
    : { data: [] as { id: string; menu_id: string }[], error: null };
  const translationJobs = translationResult.data;

  /** İş başlatılamadıysa tüketilen AI kotasını geri ver. */
  const refundAll = async () => {
    await refundAiQuota(venue.org_id, 'translate', localesToRun.length);
    if (missingDescriptionCount > 0) await refundAiQuota(venue.org_id, 'description', 1);
  };

  if (translationResult.error || !translationJobs) {
    console.error('Translation jobs could not be created', {
      code: translationResult.error?.code,
      message: translationResult.error?.message,
      details: translationResult.error?.details,
      hint: translationResult.error?.hint,
    });
    await refundAll();
    return NextResponse.json({ error: 'Çeviri işleri oluşturulamadı.' }, { status: 500 });
  }

  const origin = getNetlifyOrigin();
  if (!origin) {
    await refundAll();
    return NextResponse.json({ error: 'Arka plan servisi yapılandırılmamış.' }, { status: 503 });
  }
  const followupJobIds = translationJobs.map((job) => job.id);

  if (!followupJobIds.length && missingDescriptionCount === 0) {
    return NextResponse.json({ jobs: 0, descriptions: 0, alreadyCompleted: true });
  }

  if (missingDescriptionCount > 0) {
    // Açıklama üretimi de menü başına yürüyor. Bir menünün çevirileri KENDİ
    // açıklama işinin arkasına zincirleniyor: aksi halde ilk menünün
    // açıklamaları biter bitmez bütün menülerin çevirisi başlar ve ikinci
    // menünün ürünleri açıklamasız çevrilirdi.
    const descriptionByItemId = new Map(
      (items ?? []).map((item) => [item.id as string, (item.description as string | null) ?? null])
    );
    const followupsByMenu = new Map<string, string[]>();
    for (const job of translationJobs) {
      const list = followupsByMenu.get(job.menu_id) ?? [];
      list.push(job.id);
      followupsByMenu.set(job.menu_id, list);
    }

    const chainedMenuIds = new Set<string>();
    for (const menu of state.menus) {
      const itemIds = state.itemIdsByMenu.get(menu.id) ?? [];
      const missing = itemIds.filter((id) => !descriptionByItemId.get(id)?.trim()).length;
      if (missing === 0) continue;

      const { data: descriptionJob, error } = await database
        .from('menu_translation_jobs')
        .upsert(
          {
            org_id: venue.org_id,
            menu_id: menu.id,
            job_type: 'description',
            locale: 'tr',
            status: 'pending',
            progress: 0,
            total_items: missing,
            model: null,
            error_message: null,
            requested_by: user.id,
          },
          { onConflict: 'menu_id,job_type,locale' }
        )
        .select('id')
        .single();
      if (error || !descriptionJob) {
        await refundAll();
        return NextResponse.json({ error: 'Açıklama işi oluşturulamadı.' }, { status: 500 });
      }
      const chained = followupsByMenu.get(menu.id) ?? [];
      if (!(await enqueue(origin, descriptionJob.id, chained))) {
        await refundAll();
        return NextResponse.json({ error: 'Açıklama işi başlatılamadı.' }, { status: 502 });
      }
      chainedMenuIds.add(menu.id);
    }

    // Açıklaması eksik olmayan menülerin çevirileri doğrudan başlar.
    const standalone = translationJobs
      .filter((job) => !chainedMenuIds.has(job.menu_id))
      .map((job) => job.id);
    const queued = await Promise.all(standalone.map((jobId) => enqueue(origin, jobId)));
    if (queued.some((success) => !success)) {
      await refundAll();
      return NextResponse.json({ error: 'Bazı çeviri işleri başlatılamadı. Lütfen tekrar deneyin.' }, { status: 502 });
    }
  } else {
    const queued = await Promise.all(followupJobIds.map((jobId) => enqueue(origin, jobId)));
    if (queued.some((success) => !success)) {
      await refundAll();
      return NextResponse.json({ error: 'Bazı çeviri işleri başlatılamadı. Lütfen tekrar deneyin.' }, { status: 502 });
    }
  }

  return NextResponse.json({ jobs: followupJobIds.length, descriptions: missingDescriptionCount }, { status: 202 });
}

type NetlifyRuntimeGlobal = typeof globalThis & { Netlify?: { env: { get(name: string): string | undefined } } };

function getEnv(name: string) {
  return (globalThis as NetlifyRuntimeGlobal).Netlify?.env.get(name) ?? process.env[name];
}

function getNetlifyOrigin() {
  const siteId = getEnv('SITE_ID');
  const origin = getEnv('DEPLOY_PRIME_URL') ?? getEnv('URL');
  return siteId && origin ? origin : null;
}

async function enqueue(origin: string, jobId: string, followupJobIds: string[] = []) {
  const secret = getEnv('SUPABASE_SERVICE_ROLE_KEY');
  if (!secret) return false;
  const payload = JSON.stringify({ jobId, followupJobIds });
  const signature = signTranslationBackgroundPayload(payload, secret);
  try {
    const response = await fetch(`${origin}/.netlify/functions/menu-translate-background`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-RotaMenu-Signature': signature },
      body: payload,
    });
    return response.status === 202;
  } catch {
    return false;
  }
}
