/**
 * İşletme kategorileri — reklam hedeflemesinin temeli.
 *
 * Menü içindeki `categories` tablosuyla (Çorbalar, İçecekler…) karışmasın diye
 * kodda ve veritabanında "business type" adıyla geçer.
 *
 * Yeni kategori eklemek için yalnız bu listeye satır eklemek yeterli; migration
 * gerekmez. `id` değerleri veritabanında saklanır: mevcut bir id'yi DEĞİŞTİRME
 * (etiketi serbestçe değiştirebilirsin). id yalnız küçük harf ve alt çizgi.
 */
export const BUSINESS_TYPES = [
  { id: 'kafe', label: 'Kafe' },
  { id: 'lokanta', label: 'Lokanta' },
  { id: 'restoran', label: 'Restoran' },
  { id: 'luks_restoran', label: 'Lüks restoran' },
  { id: 'balik', label: 'Balık restoranı' },
  { id: 'kebap', label: 'Kebapçı & ocakbaşı' },
  { id: 'pide', label: 'Pide & lahmacun' },
  { id: 'fast_food', label: 'Fast food' },
  { id: 'pizza', label: 'Pizzacı' },
  { id: 'dunya_mutfagi', label: 'Dünya mutfağı' },
  { id: 'meyhane', label: 'Meyhane' },
  { id: 'bar', label: 'Bar & pub' },
  { id: 'kahvalti', label: 'Kahvaltı salonu' },
  { id: 'pastane', label: 'Pastane & tatlıcı' },
  { id: 'firin', label: 'Fırın' },
  { id: 'beach', label: 'Beach club' },
  { id: 'otel', label: 'Otel' },
  { id: 'diger', label: 'Diğer' },
] as const;

export type BusinessType = (typeof BUSINESS_TYPES)[number]['id'];

export const BUSINESS_TYPE_IDS = BUSINESS_TYPES.map((t) => t.id) as [
  BusinessType,
  ...BusinessType[],
];

export function businessTypeLabel(id: string | null | undefined): string | null {
  return BUSINESS_TYPES.find((t) => t.id === id)?.label ?? null;
}
