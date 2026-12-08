-- Reklam metinleri: görsel üzerinde açılan spot ve altta kayan alt metin.
alter table public.ads
  add column if not exists headline text
    constraint ads_headline_length check (char_length(headline) <= 80),
  add column if not exists ticker_text text
    constraint ads_ticker_text_length check (char_length(ticker_text) <= 200);
