import { createAdminClient, createClient } from '@/lib/supabase/server';
import { isAdminSession } from '@/lib/admin-auth';
import { resolvePlanContext } from '@/lib/plans';
import { MENU_LANGUAGES } from '@/lib/languages';
import { resolveManagedVenue } from '@/lib/managed-venue';
import { coverageFor, loadVenueTranslationState, type LocaleCoverage } from '@/lib/translation-coverage';
import { LanguageManager, type TranslationJobView } from './language-manager';

export const dynamic = 'force-dynamic';

export default async function LanguagesPage({ searchParams }: { searchParams?: { venue?: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <EmptyState title="Oturum bulunamadı" text="Dil yönetimi için Studyoya giriş yapın." />;

  const venue = await resolveManagedVenue(supabase, searchParams?.venue);
  if (!venue) return <EmptyState title="Henüz menünüz yok" text="Önce menünüzü oluşturun." />;

  // Admin oturumunda seçilen işletmenin çeviri durumları normal kullanıcı
  // RLS'iyle görünmez. Venue erişimi doğrulandıktan sonra sunucu istemcisini
  // kullanarak aynı veriyi güvenli biçimde oku.
  const database = isAdminSession() ? createAdminClient() : supabase;

  // BÜTÜN AKTİF MENÜLER. Burada da `.limit(1)` vardı: iki menüsü olan bir
  // işletmede ekran yalnız ilk menünün durumunu gösteriyor, ikinci menü hiç
  // çevrilmemiş olsa bile "hazır" diyordu.
  const [state, { data: org }] = await Promise.all([
    loadVenueTranslationState(database, venue.id),
    database
      .from('organizations')
      .select('plan, trial_ends_at')
      .eq('id', venue.org_id)
      .maybeSingle(),
  ]);
  if (state.menus.length === 0) {
    return <EmptyState title="Aktif menü bulunamadı" text="Menünüzü tamamlayıp tekrar deneyin." />;
  }

  const allItemIds = [...state.itemIdsByMenu.values()].flat();
  const [{ data: items }, { data: jobs }] = await Promise.all([
    allItemIds.length
      ? database.from('items').select('id, description').in('id', allItemIds)
      : Promise.resolve({ data: [] as { id: string; description: string | null }[] }),
    database
      .from('menu_translation_jobs')
      .select('id, job_type, locale, status, progress, total_items, error_message, updated_at')
      .in('menu_id', state.menus.map((menu) => menu.id))
      .order('updated_at', { ascending: false }),
  ]);
  const limits = resolvePlanContext(org?.plan, org?.trial_ends_at).limits;

  // Her dil için gerçek sayım. Ekranda artık "tamamlandı" işareti değil
  // "168 üründen 53'ü" yazacak — iş durumu bu iki sayıyı doğru anlatmıyordu.
  const coverage: LocaleCoverage[] = MENU_LANGUAGES
    .map((language) => coverageFor(state, language.code))
    .filter((entry) => entry.translated > 0);

  return (
    <LanguageManager
      venueId={venue.id}
      venueName={venue.name}
      languages={[...MENU_LANGUAGES]}
      jobs={(jobs ?? []) as TranslationJobView[]}
      coverage={coverage}
      menuCount={state.menus.length}
      missingDescriptions={(items ?? []).filter((item) => !item.description?.trim()).length}
      itemCount={state.totalItems}
      planLabel={limits.label}
      maxTargets={Number.isFinite(limits.maxLocales) ? Math.max(0, limits.maxLocales - 1) : null}
    />
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="text-stone-600">{text}</p>
      <a href="/studyo/pano" className="rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white">Panoya dön</a>
    </main>
  );
}
