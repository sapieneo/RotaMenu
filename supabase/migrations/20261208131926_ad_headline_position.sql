-- Spot metnin görsel üzerindeki yeri, yüzde olarak (50,50 = tam orta).
alter table public.ads
  add column if not exists headline_x smallint not null default 50
    constraint ads_headline_x_range check (headline_x between 0 and 100),
  add column if not exists headline_y smallint not null default 50
    constraint ads_headline_y_range check (headline_y between 0 and 100);
