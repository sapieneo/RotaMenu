-- İşletmenin kendi yazdığı metinlerin çevirileri (tanıtım, saat yazısı, duyuru).
alter table public.venues
  add column if not exists text_translations jsonb not null default '{}'::jsonb;

-- Birden fazla dil işi aynı anda yazabildiği için tek dil atomik güncellenir.
create or replace function public.set_venue_text_translation(p_venue uuid, p_locale text, p_data jsonb)
returns void
language sql
security invoker
set search_path = public, pg_temp
as $$
  update public.venues
     set text_translations = jsonb_set(text_translations, array[p_locale], p_data, true)
   where id = p_venue;
$$;

revoke all on function public.set_venue_text_translation(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.set_venue_text_translation(uuid, text, jsonb) to service_role;
