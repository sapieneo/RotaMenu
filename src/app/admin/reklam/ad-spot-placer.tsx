'use client';

import { AdTextOverlay } from '@/components/ad-text-overlay';

/**
 * Spot kutusunun yerini reklam görselinin üzerinde seçtirir: tıkla ya da
 * sürükle. Konum yüzde olarak saklanır (0,0 = sol üst, 100,100 = sağ alt).
 * Kutu her konumda ekranın içinde kalır (bkz. AdTextOverlay).
 */
export function AdSpotPlacer({
  mediaUrl,
  isVideo,
  headline,
  tickerText,
  x,
  y,
  onChange,
}: {
  mediaUrl: string;
  isVideo: boolean;
  headline: string;
  tickerText: string | null;
  x: number;
  y: number;
  onChange: (x: number, y: number) => void;
}) {
  const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)));

  function place(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    onChange(
      clamp(((e.clientX - box.left) / box.width) * 100),
      clamp(((e.clientY - box.top) / box.height) * 100)
    );
  }

  function nudge(e: React.KeyboardEvent) {
    const step: Record<string, [number, number]> = {
      ArrowLeft: [-5, 0],
      ArrowRight: [5, 0],
      ArrowUp: [0, -5],
      ArrowDown: [0, 5],
    };
    const move = step[e.key];
    if (!move) return;
    e.preventDefault();
    onChange(clamp(x + move[0]), clamp(y + move[1]));
  }

  return (
    <div>
      <p className="text-xs font-medium text-stone-600">Spot metnin yeri</p>
      <p className="text-[11px] text-stone-500">
        Görselin üzerinde istediğin yere tıkla veya sürükle.
      </p>
      <div
        role="application"
        tabIndex={0}
        aria-label={`Spot metnin yeri: soldan yüzde ${x}, üstten yüzde ${y}. Ok tuşlarıyla taşı.`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          place(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) place(e);
        }}
        onKeyDown={nudge}
        className="relative mt-2 aspect-[9/16] w-56 max-w-full cursor-crosshair touch-none select-none overflow-hidden rounded-2xl bg-stone-900"
      >
        {isVideo ? (
          <video src={mediaUrl} muted className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={mediaUrl} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <AdTextOverlay headline={headline} ticker={tickerText} x={x} y={y} still />
      </div>
      <button
        type="button"
        onClick={() => onChange(50, 50)}
        disabled={x === 50 && y === 50}
        className="mt-2 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-50 disabled:opacity-40"
      >
        Ortala
      </button>
    </div>
  );
}
