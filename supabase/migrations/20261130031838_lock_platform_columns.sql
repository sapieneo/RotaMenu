-- Platform-kontrollü sütunları normal kullanıcı rollerine kilitle.
--
-- Sorun (GUVENLIK-DENETIMI-2026-08-26 §1.2 ve §2): RLS satır bazlıdır, sütun
-- bazlı değildir. Bir işletme sahibi anon anahtarla doğrudan PostgREST'e
-- yazarak süper-admin'in koyduğu askıyı kaldırabiliyor, kendi planını
-- 'pro' yapabiliyor ya da plan='pro' olan yeni bir organizasyon açabiliyordu.
--
-- Neden REVOKE değil de trigger: tablo seviyesinde UPDATE yetkisi varken
-- sütun REVOKE'u etkisizdir; ayrıca uygulama published_at'i kullanıcı
-- oturumuyla yazıyor. Trigger yalnız `anon` / `authenticated` rolleri için
-- devreye girer; service_role (admin rotaları, webhook) ve SECURITY DEFINER
-- fonksiyonlar etkilenmez. Fonksiyon bilerek SECURITY INVOKER'dır —
-- current_user ifadeyi çalıştıran rolü göstermelidir.
--
-- Kapsam dışı (bilerek): items.allergens_confirmed / item_allergens.state.
-- /api/ingest/[id]/approve mevcut onayları kullanıcı oturumuyla geri
-- yazıyor; bunları kilitlemek önce o akışın RPC'ye taşınmasını gerektirir.

create or replace function app.guard_platform_columns()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;

  if tg_table_name = 'venues' then
    if tg_op = 'INSERT' then
      new.is_suspended := false;
      new.suspended_at := null;
    else
      if new.is_suspended is distinct from old.is_suspended
         or new.suspended_at is distinct from old.suspended_at then
        raise exception 'İşletme askı durumu yalnız platform yöneticisi tarafından değiştirilebilir.'
          using errcode = '42501';
      end if;
      if new.org_id is distinct from old.org_id then
        raise exception 'İşletme başka bir organizasyona taşınamaz.'
          using errcode = '42501';
      end if;
    end if;

  elsif tg_table_name = 'organizations' then
    if tg_op = 'INSERT' then
      new.plan := 'free';
      new.trial_ends_at := now() + interval '14 days';
      new.contact_phone_verified_at := null;
    else
      if new.plan is distinct from old.plan
         or new.trial_ends_at is distinct from old.trial_ends_at then
        raise exception 'Plan bilgisi yalnız platform tarafından değiştirilebilir.'
          using errcode = '42501';
      end if;
      if new.contact_phone_verified_at is distinct from old.contact_phone_verified_at then
        raise exception 'Telefon doğrulama damgası yalnız platform tarafından yazılabilir.'
          using errcode = '42501';
      end if;
      if new.created_by is distinct from old.created_by then
        raise exception 'Organizasyon kurucusu değiştirilemez.'
          using errcode = '42501';
      end if;
    end if;
  end if;

  return new;
end;
$$;

revoke all on function app.guard_platform_columns() from public, anon, authenticated;

drop trigger if exists venues_guard_platform_columns on public.venues;
create trigger venues_guard_platform_columns
  before insert or update on public.venues
  for each row execute function app.guard_platform_columns();

drop trigger if exists organizations_guard_platform_columns on public.organizations;
create trigger organizations_guard_platform_columns
  before insert or update on public.organizations
  for each row execute function app.guard_platform_columns();
