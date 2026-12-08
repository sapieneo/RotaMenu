/**
 * İşletmenin kendi yazdığı metinlerin (tanıtım, saat yazısı, duyuru…)
 * çevirileri. `venues.text_translations`:
 *   { [dil]: { [alan]: { src: Türkçe kaynak, text: çeviri } } }
 *
 * `src` saklanır ki işletme metni değiştirince eski çeviri gösterilmesin.
 */
export const VENUE_TEXT_FIELDS = [
  'description',
  'opening_hours',
  'story',
  'announcement_title',
  'announcement_body',
  'announcement_button_text',
] as const;

export type VenueTextField = (typeof VENUE_TEXT_FIELDS)[number];

export type VenueTextTranslation = Partial<Record<VenueTextField, { src: string; text: string }>>;

export type VenueTextTranslations = Record<string, VenueTextTranslation | undefined>;

/** Güncel kaynağa ait çeviri varsa onu, yoksa kaynağın kendisini döndürür. */
export function localizeVenueText<T extends string | null>(
  translations: VenueTextTranslations,
  locale: string,
  field: VenueTextField,
  source: T
): T | string {
  const entry = translations[locale]?.[field];
  return source && entry && entry.src === source ? entry.text : source;
}
