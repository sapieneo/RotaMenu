'use client';

import { AD_HEADLINE_MAX, AD_TICKER_MAX } from '@/lib/ad-limits';

/** Spot ve alt metin girişleri — yeni reklam formu ile düzenleme ekranı ortak. */
export function AdTextFields({
  headline,
  tickerText,
  onHeadline,
  onTickerText,
}: {
  headline: string;
  tickerText: string;
  onHeadline: (value: string) => void;
  onTickerText: (value: string) => void;
}) {
  const input =
    'mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500';

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="text-xs font-medium text-stone-600">Spot metin (isteğe bağlı)</span>
        <input
          value={headline}
          maxLength={AD_HEADLINE_MAX}
          onChange={(e) => onHeadline(e.target.value)}
          placeholder="Örn. İkinci pizza bizden!"
          className={input}
        />
        <span className="text-[11px] text-stone-500">
          Görselin üzerinde açılan kutuda görünür · {headline.length}/{AD_HEADLINE_MAX}
        </span>
      </label>

      <label className="block">
        <span className="text-xs font-medium text-stone-600">Alt metin (isteğe bağlı)</span>
        <input
          value={tickerText}
          maxLength={AD_TICKER_MAX}
          onChange={(e) => onTickerText(e.target.value)}
          placeholder="Örn. Hafta içi 12.00–15.00 arası tüm menülerde geçerlidir"
          className={input}
        />
        <span className="text-[11px] text-stone-500">
          Ekranın altında sola doğru kayar · {tickerText.length}/{AD_TICKER_MAX}
        </span>
      </label>
    </div>
  );
}
