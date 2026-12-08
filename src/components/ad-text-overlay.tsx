'use client';

/**
 * Reklam görselinin üzerine binen metinler: uçarak gelip seçilen yere (varsayılan: tam orta) oturan SPOT kutusu ve altta
 * sola doğru kayan ALT METİN şeridi.
 *
 * Misafir ekranı ile admin önizlemesi AYNI bileşeni kullanır — yönetici ne
 * görüyorsa misafir de onu görür. `pointer-events-none`: reklam tıklanabilir
 * olduğunda metinler tıklamayı yutmasın.
 */
export function AdTextOverlay({
  headline,
  ticker,
  x = 50,
  y = 50,
  still = false,
}: {
  headline: string | null;
  ticker: string | null;
  /** Spot kutusunun yeri, yüzde. 0 = sol/üst kenara, 100 = sağ/alt kenara yaslı. */
  x?: number;
  y?: number;
  /** Yer seçme ekranında giriş hareketi olmadan göster. */
  still?: boolean;
}) {
  if (!headline && !ticker) return null;

  // Hız sabit kalsın: metin uzadıkça tur süresi de uzar.
  const seconds = Math.max(8, Math.round((ticker?.length ?? 0) * 0.16));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ containerType: 'inline-size' }}>
      <style>{`
@keyframes ad-spot-in{0%{opacity:0;transform:translateY(55vh) scale(.35) rotate(-14deg)}55%{opacity:1;transform:translateY(-22px) scale(1.1) rotate(4deg)}75%{transform:translateY(9px) scale(.96) rotate(-2deg)}100%{opacity:1;transform:translateY(0) scale(1) rotate(0)}}
@keyframes ad-ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.ad-spot{animation:ad-spot-in 1.2s cubic-bezier(.22,.7,.3,1) .4s both}
.ad-ticker-track{animation:ad-ticker linear infinite}
@media(prefers-reduced-motion:reduce){
.ad-spot{animation:none}
.ad-ticker-track{animation:none;width:100%}
.ad-ticker-copy{white-space:normal}
.ad-ticker-clone{display:none}
}`}</style>

      {headline && (
        // Kutu kendi genişliğinin de x%'i kadar geri çekilir: hiçbir konumda taşmaz.
        <div
          className="absolute w-max max-w-[min(88cqw,28rem)]"
          style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-${x}%, -${y}%)` }}
        >
          {/* Zemin saydam: görsel arkadan seçilir, yazı gölgeyle okunur. */}
          <p
            className={`${still ? '' : 'ad-spot '}break-words rounded-[.8em] border border-white/30 bg-black/30 px-[.7em] py-[.45em] text-center leading-[1.5] text-white backdrop-blur-[3px]`}
            style={{
              fontFamily: "'Pacifico', 'Dancing Script', cursive",
              fontSize: 'clamp(12px, 8.5cqw, 40px)',
              textShadow: '0 2px 4px rgba(0,0,0,.85), 0 0 18px rgba(0,0,0,.6)',
            }}
          >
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
