'use client';

/**
 * Reklam görselinin üzerine binen metinler: ortada açılan SPOT kutusu ve altta
 * sola doğru kayan ALT METİN şeridi.
 *
 * Misafir ekranı ile admin önizlemesi AYNI bileşeni kullanır — yönetici ne
 * görüyorsa misafir de onu görür. `pointer-events-none`: reklam tıklanabilir
 * olduğunda metinler tıklamayı yutmasın.
 */
export function AdTextOverlay({
  headline,
  ticker,
}: {
  headline: string | null;
  ticker: string | null;
}) {
  if (!headline && !ticker) return null;

  // Hız sabit kalsın: metin uzadıkça tur süresi de uzar.
  const seconds = Math.max(8, Math.round((ticker?.length ?? 0) * 0.16));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
@keyframes ad-spot-pop{0%{opacity:0;transform:scale(.6) translateY(16px)}70%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}
@keyframes ad-ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.ad-spot{animation:ad-spot-pop .55s cubic-bezier(.2,.8,.3,1.2) .5s both}
.ad-ticker-track{animation:ad-ticker linear infinite}
@media(prefers-reduced-motion:reduce){
.ad-spot{animation:none}
.ad-ticker-track{animation:none;width:100%}
.ad-ticker-copy{white-space:normal}
.ad-ticker-clone{display:none}
}`}</style>

      {headline && (
        <div
          className={`absolute inset-x-0 flex justify-center px-6 ${ticker ? 'bottom-24' : 'bottom-14'}`}
        >
          <p className="ad-spot max-w-sm break-words rounded-2xl bg-white/95 px-6 py-4 text-center text-xl font-extrabold leading-snug text-stone-900 shadow-2xl">
            {headline}
          </p>
        </div>
      )}

      {ticker && (
        <div
          className="absolute inset-x-0 bottom-0 overflow-hidden bg-black/70 py-3"
          style={{ containerType: 'inline-size' }}
        >
          <div
            className="ad-ticker-track flex w-max"
            style={{ animationDuration: `${seconds}s` }}
          >
            {[0, 1].map((copy) => (
              <span
                key={copy}
                aria-hidden={copy === 1}
                className={`ad-ticker-copy min-w-[100cqw] shrink-0 whitespace-nowrap px-6 text-center text-[15px] font-semibold text-white ${
                  copy === 1 ? 'ad-ticker-clone' : ''
                }`}
              >
                {ticker}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
