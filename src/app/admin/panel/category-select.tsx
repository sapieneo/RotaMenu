'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BUSINESS_TYPES } from '@/lib/business-types';

/**
 * Admin listesinde işletme kategorisi — seçildiği anda kaydedilir.
 * Boş olanlar vurgulanır: kategorisiz işletme kategori reklamlarını almaz.
 */
export function CategorySelect({
  venueId,
  venueName,
  value,
}: {
  venueId: string;
  venueName: string;
  value: string | null;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState(value ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function change(next: string) {
    const previous = current;
    setCurrent(next);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/venue/${venueId}/category`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessType: next || null }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? 'Kaydedilemedi.');
      }
      // Aynı işletmenin ikinci menü satırı da güncellensin.
      router.refresh();
    } catch (e) {
      setCurrent(previous);
      setError(e instanceof Error ? e.message : 'Kaydedilemedi.');
    } finally {
      setBusy(false);
    }
  }

  // Sunucudan yeni değer gelirse (aynı işletmenin diğer satırından) eşitle.
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setCurrent(value ?? '');
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-xs">
      <select
        value={current}
        disabled={busy}
        onChange={(e) => void change(e.target.value)}
        aria-label={`${venueName} kategorisi`}
        className={`min-h-touch w-44 rounded-pill border bg-surface-raised px-md text-footnote outline-none focus:border-brand-500 disabled:opacity-50 ${
          current ? 'border-line text-content' : 'border-amber-400 text-content-muted'
        }`}
      >
        <option value="">Kategori seç…</option>
        {BUSINESS_TYPES.map((t) => (
          <option key={t.id} value={t.id}>
            {t.label}
          </option>
        ))}
      </select>
      {error && <span className="text-caption text-red-600">{error}</span>}
    </div>
  );
}
