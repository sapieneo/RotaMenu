import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * ÇEVİRİ KAPSAMASI — bir işletmenin bütün menülerindeki ürünlerin kaçının
 * hangi dilde çevrildiğini çıkarır.
 *
 * NEDEN BU MODÜL VAR: sistem uzun süre çeviriyi "iş durumu" üzerinden
 * yönetti — `menu_translation_jobs.status = 'completed'` ise o dil bitmiş
 * sayılıyordu. İki noktada yalan söylüyordu:
 *
 *  1. İş bittikten SONRA menüye eklenen ürünler hiç çevrilmiyordu. İş hâlâ
 *     "completed" göründüğü için çeviri düğmesi de yeniden çalışmıyordu.
 *     Canlıda bir menü 168 üründen 53'ü çevrilmiş hâlde "%100 tamamlandı"
 *     yazıyordu.
 *  2. Çoklu menü geldiğinde iş yalnız İLK menü için açılıyordu. İkinci menü
 *     (ör. "Kokteyl") hiç çevrilmiyor ama dil seçici yine de o dili misafire
 *     sunuyordu.
 *
 * Artık tek doğruluk kaynağı sayım: kaç ürün var, kaçının o dilde çeviri
 * satırı var. Durum alanı yalnızca "şu an çalışıyor mu" bilgisi için kaldı.
 */

export type VenueTranslationState = {
  /** İşletmenin aktif menüleri, sıralı. */
  menus: { id: string; name: string }[];
  /** Menü kimliği → o menüdeki ürün kimlikleri. */
  itemIdsByMenu: Map<string, string[]>;
  /** Bütün aktif menülerdeki toplam ürün sayısı. */
  totalItems: number;
  /** Dil kodu → o dilde çevirisi olan ürün kimlikleri. */
  translatedByLocale: Map<string, Set<string>>;
};

/**
 * Hem kullanıcı istemcisi hem service-role istemcisi geçebilsin diye jenerik
 * argümansız: bu proje Supabase istemcilerini üretilmiş tiplerle bağlamıyor.
 */
type Db = SupabaseClient;

export async function loadVenueTranslationState(
  database: Db,
  venueId: string
): Promise<VenueTranslationState> {
  const { data: menuRows } = await database
    .from('menus')
    .select('id, name')
    .eq('venue_id', venueId)
    .eq('is_active', true)
    .order('sort_order');
  const menus = (menuRows ?? []).map((menu) => ({
    id: menu.id as string,
    name: (menu.name as string) || 'Menü',
  }));

  const itemIdsByMenu = new Map<string, string[]>(menus.map((menu) => [menu.id, []]));
  if (menus.length === 0) {
    return { menus, itemIdsByMenu, totalItems: 0, translatedByLocale: new Map() };
  }

  // Kategori → menü eşlemesi lazım: ürünler menüye kategori üzerinden bağlı.
  const { data: categoryRows } = await database
    .from('categories')
    .select('id, menu_id')
    .in('menu_id', menus.map((menu) => menu.id))
    .eq('is_active', true);
  const categories = (categoryRows ?? []) as { id: string; menu_id: string }[];
  const menuIdByCategoryId = new Map(categories.map((category) => [category.id, category.menu_id]));

  const { data: itemRows } = categories.length
    ? await database
        .from('items')
        .select('id, category_id')
        .in('category_id', categories.map((category) => category.id))
    : { data: [] as { id: string; category_id: string }[] };
  const items = (itemRows ?? []) as { id: string; category_id: string }[];

  for (const item of items) {
    const menuId = menuIdByCategoryId.get(item.category_id);
    if (menuId) itemIdsByMenu.get(menuId)?.push(item.id);
  }

  const translatedByLocale = new Map<string, Set<string>>();
  if (items.length) {
    // Yalnız bu işletmenin ürünlerine ait çeviri satırları; başka bir
    // organizasyonun satırı buraya karışmasın diye item_id ile sınırlanıyor.
    const { data: translationRows } = await database
      .from('item_translations')
      .select('item_id, locale')
      .in('item_id', items.map((item) => item.id));
    for (const row of (translationRows ?? []) as { item_id: string; locale: string }[]) {
      const set = translatedByLocale.get(row.locale) ?? new Set<string>();
      set.add(row.item_id);
      translatedByLocale.set(row.locale, set);
    }
  }

  return { menus, itemIdsByMenu, totalItems: items.length, translatedByLocale };
}

/** Bir menüde, verilen dilde çevirisi OLMAYAN ürün sayısı. */
export function missingInMenu(
  state: VenueTranslationState,
  menuId: string,
  locale: string
): number {
  const itemIds = state.itemIdsByMenu.get(menuId) ?? [];
  const translated = state.translatedByLocale.get(locale);
  if (!translated) return itemIds.length;
  let missing = 0;
  for (const id of itemIds) if (!translated.has(id)) missing += 1;
  return missing;
}

export type LocaleCoverage = {
  locale: string;
  /** İşletmenin bütün aktif menülerindeki toplam ürün. */
  total: number;
  /** Bunlardan kaçının bu dilde çevirisi var. */
  translated: number;
  missing: number;
  /** 0–100. Ürün yoksa 0. */
  percent: number;
};

/** Bir dilin işletme genelindeki kapsaması. */
export function coverageFor(state: VenueTranslationState, locale: string): LocaleCoverage {
  const total = state.totalItems;
  const translatedSet = state.translatedByLocale.get(locale);
  let translated = 0;
  if (translatedSet) {
    for (const itemIds of state.itemIdsByMenu.values()) {
      for (const id of itemIds) if (translatedSet.has(id)) translated += 1;
    }
  }
  return {
    locale,
    total,
    translated,
    missing: Math.max(0, total - translated),
    percent: total === 0 ? 0 : Math.round((translated / total) * 100),
  };
}

/**
 * Misafire bir dili sunmak için gereken en düşük kapsama.
 *
 * NEDEN EŞİK VAR ve NEDEN %100 DEĞİL: menüye tek bir ürün eklendiğinde dilin
 * anında kaybolması, işletme için çeviriden daha kötü bir davranış olurdu —
 * çevrilmemiş ürün zaten Türkçe adıyla görünüyor, menü kullanılabilir kalıyor.
 * Ama yarıdan azı çevrilmişse ortada "Arapça menü" yoktur, Türkçe bir menünün
 * üstüne serpiştirilmiş birkaç Arapça satır vardır; o dili sunmak misafiri
 * yanıltır. Eşik bu iki hatanın arasında duruyor.
 */
export const GUEST_LOCALE_MIN_PERCENT = 50;
