-- İşletme kategorisi + kategoriye göre reklam hedefleme.
--
-- venues.business_type: işletmenin türü (kafe, lokanta…). Geçerli değerler
-- uygulamada tutulur (src/lib/business-types.ts) — yeni kategori eklemek
-- migration gerektirmesin diye DB'de yalnız biçim denetlenir.
--
-- ads.target_categories: reklamın otomatik yayınlanacağı işletme türleri.
-- Tek tek menü seçimi (ad_placements) ve all_venues ile BİRLEŞİM olarak çalışır.

alter table public.venues
  add column if not exists business_type text
  constraint venues_business_type_format check (business_type ~ '^[a-z_]{2,40}$');

alter table public.ads
  add column if not exists target_categories text[] not null default '{}';

-- Kategori reklam hedeflemesini belirlediği için platform sütunudur: işletme
-- kullanıcısı doğrudan PostgREST'ten değiştirememeli. Aşağıdaki fonksiyon,
-- 20261130031838_lock_platform_columns'taki fonksiyonun business_type eklenmiş
-- hâlidir.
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
      new.business_type := null;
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
      if new.business_type is distinct from old.business_type then
        raise exception 'İşletme kategorisi yalnız platform yöneticisi tarafından değiştirilebilir.'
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
