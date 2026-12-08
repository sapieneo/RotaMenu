import type { SupabaseClient } from '@supabase/supabase-js';
import { signTranslationBackgroundPayload } from '@/lib/ai/background-auth';
import { loadVenueTranslationState, missingInMenu } from '@/lib/translation-coverage';

type Db = SupabaseClient;

type NetlifyRuntimeGlobal = typeof globalThis & {
  Netlify?: { env: { get(name: string): string | undefined } };
};

function getEnv(name: string) {
  return (globalThis as NetlifyRuntimeGlobal).Netlify?.env.get(name) ?? process.env[name];
}

/** Arka plan işçisi aynı site üzerinde çalışıyor; adresi ortamdan gelir. */
export function getNetlifyOrigin(): string | null {
  const siteId = getEnv('SITE_ID');
  const origin = getEnv('DEPLOY_PRIME_URL') ?? getEnv('URL');
  return siteId && origin ? origin : null;
}

/** Tek bir çeviri/açıklama işini arka plan fonksiyonuna gönderir. */
export async function enqueueTranslationJob(
  origin: string,
  jobId: string,
  followupJobIds: string[] = []
): Promise<boolean> {
  return callTranslationWorker(origin, { jobId, followupJobIds });
}

/** İşletme metinleri (tanıtım, saat yazısı…) değişince yeniden çevrilsin. */
export async function enqueueVenueTextTranslation(venueId: string): Promise<boolean> {
  const origin = getNetlifyOrigin();
  return origin ? callTranslationWorker(origin, { venueId }) : false;
}

async function callTranslationWorker(origin: string, body: object): Promise<boolean> {
  const secret = getEnv('SUPABASE_SERVICE_ROLE_KEY');
  if (!secret) return false;
  const payload = JSON.stringify(body);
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

/**
 * Kaçak koruması: tek bir (menü, dil) çifti için otomatik olarak en fazla bu
 * kadar ürün çevrilir. Bunun üstü artık "bakım" değil toplu iştir; kullanıcı
 * dil ekranından bilerek başlatsın (orada kota da işliyor).
 */
const AUTO_REFRESH_MAX_ITEMS = 200;

/**
 * MENÜ DEĞİŞTİĞİNDE EKSİK ÇEVİRİLERİ KENDİLİĞİNDEN SIRAYA ALIR.
 *
 * NEDEN VAR: çeviri bugüne kadar yalnızca biri dil ekranına girip düğmeye
 * bastığında çalışıyordu. Menüye sonradan sayfa ya da ürün eklendiğinde
 * kimse bunu hatırlamıyordu; ürünler misafirde Türkçe kalıyor, dil ekranı da
 * "hazır" diyordu. İşletmenin dijital menüsünün çevrili kalması, ürün
 * eklemenin doğal bir parçası olmalı — ayrı bir hatırlama işi değil.
 *
 * HANGİ DİLLER: yalnızca işletmenin ZATEN kullandığı diller, yani en az bir
 * çeviri satırı olanlar. Yeni dil açmak bir karardır ve burada verilmez.
 *
 * KOTA: bu yol AI kotası tüketmez. Müşteri o dilleri zaten satın aldı; üç
 * ürün eklediği için bir çeviri hakkının yanması yanlış olurdu. Hacim de
 * kendiliğinden sınırlı: yalnızca gerçekten yeni olan ürünler işlenir.
 *
 * SESSİZ ÇALIŞIR: çağıran akış (ürün ekleme, menü onayı) bu iş yüzünden asla
 * hata döndürmemeli. Başarısızlık günlüğe yazılır; dil ekranındaki "yarım
 * kaldı" uyarısı da elle tamamlama yolunu açık tutuyor.
 */
export async function refreshMissingTranslations(
  database: Db,
  options: { venueId: string; orgId: string; requestedBy?: string | null }
): Promise<{ queued: number; locales: string[] }> {
  const empty = { queued: 0, locales: [] as string[] };
  try {
    const state = await loadVenueTranslationState(database, options.venueId);
    if (state.menus.length === 0 || state.totalItems === 0) return empty;

    const activeLocales = [...state.translatedByLocale.entries()]
      .filter(([, itemIds]) => itemIds.size > 0)
      .map(([locale]) => locale);
    if (activeLocales.length === 0) return empty;

    const menuIds = state.menus.map((menu) => menu.id);
    // Halihazırda sırada ya da işlenmekte olan bir işi TEKRAR sıraya almayız:
    // upsert onu 'pending'e çevirir ve aynı satır üzerinde iki işçi çalışır.
    const { data: busyJobs } = await database
      .from('menu_translation_jobs')
      .select('menu_id, locale, status')
      .in('menu_id', menuIds)
      .eq('job_type', 'translation')
      .in('status', ['pending', 'processing']);
    const busy = new Set(
      (busyJobs ?? []).map((job) => `${job.menu_id as string}:${job.locale as string}`)
    );

    const rows: Record<string, unknown>[] = [];
    for (const locale of activeLocales) {
      for (const menu of state.menus) {
        if (busy.has(`${menu.id}:${locale}`)) continue;
        const missing = missingInMenu(state, menu.id, locale);
        if (missing === 0 || missing > AUTO_REFRESH_MAX_ITEMS) continue;
        rows.push({
          org_id: options.orgId,
          menu_id: menu.id,
          job_type: 'translation',
          locale,
          status: 'pending',
          progress: 0,
          total_items: state.itemIdsByMenu.get(menu.id)?.length ?? 0,
          model: null,
          error_message: null,
          requested_by: options.requestedBy ?? null,
        });
      }
    }
    if (rows.length === 0) return empty;

    const origin = getNetlifyOrigin();
    if (!origin) return empty;

    const { data: jobs, error } = await database
      .from('menu_translation_jobs')
      .upsert(rows, { onConflict: 'menu_id,job_type,locale' })
      .select('id');
    if (error || !jobs) {
      console.error('[translation-refresh] job upsert failed', { message: error?.message });
      return empty;
    }

    const results = await Promise.all(
      jobs.map((job) => enqueueTranslationJob(origin, job.id as string))
    );
    const queued = results.filter(Boolean).length;
    return { queued, locales: [...new Set(rows.map((row) => row.locale as string))] };
  } catch (error) {
    console.error('[translation-refresh] failed', {
      message: error instanceof Error ? error.message : 'unknown',
    });
    return empty;
  }
}

/**
 * Ürünün metni değiştiğinde ESKİ ÇEVİRİLERİ SİLER.
 *
 * NEDEN: çeviri satırı ürüne bağlı ama içeriğine bağlı değildi. "Kuzu Şiş"
 * ürününü "Tavuk Şiş" yapan biri, misafirin Almanca menüsünde hâlâ
 * "Lammspieß" görmeye devam ediyordu — eksik çeviriden daha kötüsü, YANLIŞ
 * çeviri. Satırlar silinince ürün kapsamadan düşer ve bir sonraki yenilemede
 * doğru metinle yeniden çevrilir.
 */
export async function invalidateItemTranslations(database: Db, itemId: string): Promise<void> {
  const { error } = await database.from('item_translations').delete().eq('item_id', itemId);
  if (error) {
    console.error('[translation-refresh] invalidate failed', { itemId, message: error.message });
  }
}
