import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/server';
import { isAdminSession } from '@/lib/admin-auth';
import { BUSINESS_TYPE_IDS } from '@/lib/business-types';

export const runtime = 'nodejs';

const bodySchema = z.object({
  businessType: z.enum(BUSINESS_TYPE_IDS).nullable(),
});

/** PATCH /api/admin/venue/[id]/category — işletme kategorisini değiştirir. */
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminSession()) {
    return NextResponse.json({ error: 'Yönetici oturumu gerekli.' }, { status: 401 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !z.string().uuid().safeParse(params.id).success) {
    return NextResponse.json({ error: 'Geçersiz istek.' }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin
    .from('venues')
    .update({ business_type: parsed.data.businessType })
    .eq('id', params.id)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('[api/admin/venue/category] update failed', { message: error.message });
    return NextResponse.json({ error: 'Kategori kaydedilemedi.' }, { status: 500 });
  }
  if (!data) return NextResponse.json({ error: 'İşletme bulunamadı.' }, { status: 404 });

  return NextResponse.json({ ok: true });
}
