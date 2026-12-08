'use client';

import { BUSINESS_TYPES } from '@/lib/business-types';

/**
 * Reklam için kategori seçimi. Her çipte o kategorideki menü sayısı yazar —
 * reklamın kaç yere gideceği seçerken görünsün.
 */
export function CategoryPicker({
  selected,
  counts,
  onChange,
}: {
  selected: string[];
  counts: Record<string, number>;
  onChange: (next: string[]) => void;
}) {
  return (
    <fieldset>
      <legend className="text-xs font-medium text-stone-600">Kategoriye göre yayınla</legend>
      <p className="text-[11px] text-stone-500">
        Seçilen kategorideki tüm menülerde gösterilir; sonradan eklenen işletmeler de dahil olur.
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {BUSINESS_TYPES.map((t) => {
          const on = selected.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() =>
                onChange(on ? selected.filter((id) => id !== t.id) : [...selected, t.id])
              }
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                on
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-brand-400'
              }`}
            >
              {t.label}
              <span className={`ml-1.5 tabular-nums ${on ? 'text-white/75' : 'text-stone-400'}`}>
                {counts[t.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
