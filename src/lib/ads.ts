import { createAdminClient } from '@/lib/supabase/server';

export type GuestAd = {
  id: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  durationSeconds: number;
  clickUrl: string | null;
  headline: string | null;
  tickerText: string | null;
  headlineX: number;
  headlineY: number;
};

type AdRow = {
  id: string;
  media_url: string;
  media_type: 'image' | 'video';
  duration_seconds: number;
  click_url: string | null;
  headline: string | null;
  ticker_text: string | null;
  headline_x: number;
  headline_y: number;
  weight: number;
};

/**
 * Bu menüde gösterilecek reklamı seçer. Reklam yoksa null → açılış ekranı
 * eskisi gibi (kapak fotoğrafı ya da marka görseli) davranır.
 *
 * NEDEN service-role: `ads` ve `ad_placements` tablolarında RLS açık ve hiç
 * politika yok — misafirin anon anahtarıyla reklam envanterini okuyabilmesini
 * istemiyoruz (hangi markanın hangi mekanda yayında olduğu ticari bilgi).
 * Seçim sunucuda yapılır, misafire yalnız seçilen tek reklam gider.
 *
 * Aynı menüde birden fazla uygun reklam varsa AĞIRLIKLI RASTGELE seçilir:
 * böylece kampanyalar ziyaretler arasında kendiliğinden dönüşümlü gösterilir
 * ve `weight` ile bir kampanyaya daha çok pay verilebilir.
 */
export async function pickAdForVenue(venueId: string): Promise<GuestAd | null> {
  const admin = createAdminClient();
  const today = new Date().toISOString().slice(0, 10);

  // Bu menüye özel yerleşimler + işletmenin kategorisi
  const [{ data: placements }, { data: venue }] = await Promise.all([
    admin.from('ad_placements').select('ad_id').eq('venue_id', venueId),
    admin.from('venues').select('business_type').eq('id', venueId).maybeSingle(),
  ]);
  const targetedIds = (placements ?? []).map((p) => p.ad_id as string);
  const businessType = (venue?.business_type as string | null | undefined) ?? null;

  // "Tüm menüler" işaretli olanlar + bu menüye özel atananlar + kategorisini
  // hedefleyenler. Biçim denetimi: değer PostgREST filtre metnine giriyor.
  const targets = ['all_venues.eq.true'];
  if (targetedIds.length) targets.push(`id.in.(${targetedIds.join(',')})`);
  if (businessType && /^[a-z_]+$/.test(businessType)) {
    targets.push(`target_categories.cs.{${businessType}}`);
  }

  const { data: rows } = await admin
    .from('ads')
    .select('id, media_url, media_type, duration_seconds, click_url, headline, ticker_text, headline_x, headline_y, weight')
    .eq('is_active', true)
    .or(`starts_on.is.null,starts_on.lte.${today}`)
    .or(`ends_on.is.null,ends_on.gte.${today}`)
    .or(targets.join(','));

  const candidates = (rows ?? []) as AdRow[];
  if (candidates.length === 0) return null;

  const total = candidates.reduce((sum, a) => sum + Math.max(1, a.weight), 0);
  let ticket = Math.random() * total;
  let chosen = candidates[0];
  for (const ad of candidates) {
    ticket -= Math.max(1, ad.weight);
    if (ticket <= 0) {
      chosen = ad;
      break;
    }
  }

  return {
    id: chosen.id,
    mediaUrl: chosen.media_url,
    mediaType: chosen.media_type,
    durationSeconds: chosen.duration_seconds,
    clickUrl: chosen.click_url,
    headline: chosen.headline,
    tickerText: chosen.ticker_text,
    headlineX: chosen.headline_x,
    headlineY: chosen.headline_y,
  };
}
