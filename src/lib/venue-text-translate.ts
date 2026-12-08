import { translateMenuContent } from './ai/translate';
import { VENUE_TEXT_FIELDS, type VenueTextField, type VenueTextTranslation } from './venue-text';

export type VenueTextRow = Partial<Record<VenueTextField, string | null>>;

/**
 * İşletme metinlerini tek bir dile çevirir. Güncel çevirisi olan alanlar
 * yeniden çevrilmez; hiçbir şey değişmediyse null döner (yazmaya gerek yok).
 */
export async function buildVenueTextTranslation(
  venue: VenueTextRow,
  existing: VenueTextTranslation,
  localeName: string,
  options?: { apiKey?: string; model?: string }
): Promise<VenueTextTranslation | null> {
  const next: VenueTextTranslation = {};
  const pending: { field: VenueTextField; source: string }[] = [];
  for (const field of VENUE_TEXT_FIELDS) {
    const source = venue[field];
    if (!source?.trim()) continue;
    const current = existing[field];
    if (current && current.src === source) next[field] = current;
    else pending.push({ field, source });
  }
  if (pending.length === 0) return null;

  const result = await translateMenuContent(
    localeName,
    [],
    pending.map(({ field, source }) => ({
      id: field,
      categoryName: 'İşletme bilgisi (ürün değil)',
      name: '-',
      description: source,
      ingredients: null,
    })),
    options
  );
  for (const { field, source } of pending) {
    const text = result.items.find((item) => item.id === field)?.description?.trim();
    if (text) next[field] = { src: source, text };
  }
  return next;
}
