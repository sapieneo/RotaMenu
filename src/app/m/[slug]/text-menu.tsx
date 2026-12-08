'use client';

import { formatPrice } from '@/lib/currency';
import { hexToRgba, type MenuDesignSettings } from '@/lib/themes';

type TextMenuCategory = {
  id: string;
  name: string;
  items: { id: string; name: string; price: number | null }[];
};

/**
 * Yalnız yazıdan oluşan menü: kategori başlığı + ürün adı ve fiyatı.
 * Hem misafirin "Kolay menü" tuşu hem de "Sade Menü" tasarımı bunu kullanır.
 * Ürüne dokununca normal menüdeki ürün penceresi açılır (`onOpen`).
 */
export function TextMenu<Item extends TextMenuCategory['items'][number]>({
  categories,
  currency,
  design,
  emptyText,
  onOpen,
}: {
  categories: (Omit<TextMenuCategory, 'items'> & { items: Item[] })[];
  currency: string;
  design: MenuDesignSettings;
  emptyText: string;
  onOpen: (item: Item) => void;
}) {
  const line = hexToRgba(design.dividerColor, design.dividerOpacity);
  const base = design.baseFontSize;

  if (categories.length === 0) {
    return (
      <p className="px-5 py-10 text-center" style={{ color: design.mutedTextColor }}>
        {emptyText}
      </p>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-5 pb-4">
      {categories.map((c) => (
        <section key={c.id} className="pt-8">
          <h2
            className="border-b-2 pb-2 font-bold"
            style={{
              borderColor: design.textColor,
              color: design.textColor,
              fontFamily: design.headingFont,
              fontSize: `${Math.round(base * 1.4)}px`,
            }}
          >
            {c.name}
          </h2>
          <ul>
            {c.items.map((item) => (
              <li key={item.id} className="border-b" style={{ borderColor: line }}>
                <button
                  type="button"
                  onClick={() => onOpen(item)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left active:opacity-60"
                  style={{ fontSize: `${Math.round(base * 1.1)}px` }}
                >
                  <span className="min-w-0 break-words font-medium" style={{ color: design.textColor }}>
                    {item.name}
                  </span>
                  {item.price != null && (
                    <span
                      className="shrink-0 whitespace-nowrap font-bold tabular-nums"
                      style={{ color: design.priceColor ?? design.textColor }}
                    >
                      {formatPrice(item.price, currency)}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
