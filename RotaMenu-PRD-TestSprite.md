# RotaMenu — Ürün Gereksinim Dokümanı (Test Amaçlı)

**Sürüm:** 1.2 · **Tarih:** 17 Eylül 2026
**v1.2 değişiklikleri:** FR-12 (plan zorlaması) **tamamen kaldırıldı** — ürün ajans moduna geçti, plan/limit/deneme kavramı yok. §2.6 (ajans işletim modeli) eklendi, FR-1 ajans CTA'sına göre güncellendi.
**v1.1 değişiklikleri:** FR-5 (misafir menüsü) baştan yazıldı — arama, alerjen filtresi, çoklu menü sekmeleri, Şefin Seçtikleri ve boş durumlar v1.0'da eksikti. Alerjen gösterim kuralı düzeltildi. Kapsam dışı listesi (§2.5) eklendi. Test verileri canlı siteye karşı doğrulandı.
**Canlı URL:** https://rotamenu.netlify.app
**Repo:** https://github.com/sapieneo/RotaMenu
**Amaç:** Bu doküman TestSprite'ın otomatik test üretmesi için hazırlanmıştır. Ürünün gerçek davranışını, iş kurallarını ve kabul kriterlerini tanımlar.

---

## 1. Ürün Özeti

RotaMenu, restoranların fotoğraf veya PDF menülerini yapay zekâyla **yasal mevzuata uyumlu, çok dilli, QR kodlu dijital menüye** dönüştüren bir SaaS platformudur.

**Pazar:** Türkiye. Ana itici güç, alerjen ve kalori beyanı zorunluluğu getiren yönetmelik takvimidir (31 Aralık 2026 — aynı ilde 3+ şubesi olan işletmeler).

**Teknoloji:** Next.js 14 (App Router) + TypeScript + Tailwind · Supabase (Postgres + Auth + Storage + RLS) · OpenAI Responses API (menü çıkarma) · Runware (ürün görseli) · iyzico (abonelik) · Netlify (hosting).

**v1 kapsamı dışında:** sipariş alma, ödeme toplama, POS/adisyon, rezervasyon.

---

## 2. ⚠️ Test İçin Kritik Kısıtlar

Bu bölüm test planını doğrudan belirler. Lütfen test üretmeden önce dikkate alın.

### 2.1 Kendi kendine kayıt KAPALIDIR (ajans modeli)

`/studyo` adresine üyeliği olmayan bir ziyaretçi girdiğinde uygulama **hata vermez**; `POST /api/bootstrap` `403 { code: "kayit_kapali" }` döner ve kullanıcıya şu ekran gösterilir:

> **"Bu alan müşterilerimize özel"** — Menü stüdyosuna yalnızca Rota Menü'nün açtığı işletmeler girebilir. + telefon CTA'sı (`0554 943 88 55`) + "Ana sayfaya dön" linki.

**Sonuç:** Oturumsuz bir test ajanı menü yükleme / düzenleme / yayınlama akışlarına **erişemez**. Bu akışların test edilebilmesi için geçerli bir işletme hesabının e-postası gerekir.

### 2.2 Giriş yalnızca e-posta magic link iledir

`/giris` sayfası şifre kabul etmez. `supabase.auth.signInWithOtp({ shouldCreateUser: false })` ile e-postaya giriş bağlantısı gönderir. **Şifre ile otomatik login mümkün değildir.** Test ajanı e-posta kutusuna erişemiyorsa oturum açamaz.

**Öneri:** Studyo akışları için ya (a) önceden oturum açılmış bir tarayıcı state'i sağlanmalı, ya da (b) bu akışlar test kapsamı dışında bırakılıp yalnızca **genel erişime açık yüzey** test edilmelidir.

### 2.3 Yıkıcı ve maliyetli işlemler

| İşlem | Yan etki |
|---|---|
| Menü fotoğrafı yükleme (`/api/ingest`) | Gerçek OpenAI Vision çağrısı — **ücretli**. Supabase Storage'a dosya yazar. |
| Ürün görseli üretme (`/api/image/generate`) | Gerçek Runware çağrısı — **ücretli**. |
| Çeviri (`/api/menu/translate`) | Gerçek OpenAI çağrısı — **ücretli**. |
| Menü yayınlama (`PATCH /api/venue`) | Menüyü **canlıya** alır, gerçek misafirlere görünür. |
| Kurulum formu (`POST /api/setup-request`) | `setup_requests` tablosuna gerçek satır yazar, admin paneline düşer. |
| `/api/billing/dev-upgrade` | Ödeme almadan planı Pro'ya çevirir. |

**Kural: Bu uçlar üretim ortamında otomatik testten muaf tutulmalıdır.** Tercihen bir Netlify deploy preview / staging ortamı hedeflenmelidir.

### 2.4 Bilinen geçici ("bypass") davranışlar — hata değildir

- **Telefon doğrulama bypass:** `SMS_PROVIDER_API_KEY` tanımlı olmadığı sürece `/studyo/hesap` sayfasında amber "Geliştirme modu" kutusu ve "Telefonu doğrula (bypass)" düğmesi görünür. Env eklenince rota 403 döner ve düğme kaybolur.
- **iyzico bypass:** `IYZICO_*` env'leri yoksa `/studyo/plan` "çok yakında" mesajı gösterir ve "Pro'ya geç (iyzico bypass)" düğmesi çıkar. Env eklenince otomatik kilitlenir.
- **Admin paneli kapalı varsayılan:** `ADMIN_PASSWORD` tanımlı değilse `/admin` **501** döner. Bu güvenli varsayılandır, kırık sayfa değildir.

### 2.5 ⛔ Bu sürümde test senaryosu ÜRETİLMEYECEK konular

Aşağıdakiler için use case veya test **oluşturmayın**. Gerekçeleri §2.1–2.3'te açıklanmıştır.

| Konu | Neden |
|---|---|
| **Oturum gerektiren her akış** — menü yükleme, taslak editörü, uyum onayı, yayınlama, QR yönetimi, plan limitleri, pano, hesap, tasarım, diller, görseller | Otomatik giriş **imkânsız**: şifre yok, yalnız e-posta magic link (§2.2). Üretilen her test kaçınılmaz olarak giriş ekranında takılır. Bu akışlar (FR-7…FR-13) dokümanda **referans** olarak durur, test kapsamında değildir. |
| **"Ücretsiz dene / menünü oluştur" ile self-servis kayıt akışı** | **Böyle bir akış yok.** Ajans modeli (§2.1): ana sayfadaki CTA kullanıcıyı `/studyo`'ya götürür, orada "Bu alan müşterilerimize özel" kapısı çıkar. Beklenen sonuç budur — kapıya varmak başarıdır, kayıt ekranı aramayın. |
| **Kurulum formunun BAŞARILI gönderimi** (`POST /api/setup-request`) | Üretim veritabanına gerçek satır yazar ve admin paneline lead olarak düşer. Yalnız **istemci tarafı doğrulama** (boş/kısa alan reddi) test edilebilir; "Beni arayın" düğmesine geçerli veriyle basılmamalıdır. |
| **Süper-admin paneli** (`/admin`) | Şifre girmeyi gerektirir; kimlik bilgisi sağlanmayacaktır. Yalnız "çerezsiz erişim giriş formuna düşer" davranışı test edilebilir. |
| **Ücretli AI uçları** — `/api/ingest`, `/api/image/generate`, `/api/menu/translate` | Her çağrı gerçek para harcar (§2.3). |
| **Plan / limit / abonelik / deneme süresi** | Ajans modunda böyle bir kavram kalmadı — bkz. FR-12. |

### 2.6 Ajans işletim modeli (ürünün bugünkü şekli)

RotaMenu dışarıya satılan bir SaaS değil; **bir ajansın kendi müşterileri için menü ürettiği kapalı bir üretim ortamıdır.** Test senaryoları bu gerçeğe göre okunmalıdır.

| Kim | Ne yapar | Nereden |
|---|---|---|
| **Ajans operatörü** | Müşteri için işletme açar, menüyü yükler, düzenler, uyumu onaylar, yayınlar, QR üretir | `/admin` (şifre) → `/admin/panel` → "Menü üret" → `/studyo?venue={id}` |
| **Restoran sahibi (müşteri)** | Kendi panosunu hesap açmadan, işletmeye özel şifreyle görür (istatistik, yayın durumu, QR) | `/studyo/pano` → pano şifre kapısı |
| **Misafir** | QR okutup menüyü görür | `/m/{slug}` · `/q/{code}` |

Bunun testi doğrudan etkileyen sonuçları:

- Ana sayfadaki birincil CTA **kayıt akışı değil**, "menünüzü biz kuralım" lead formudur.
- `/studyo`'ya doğrudan gelen ziyaretçi için doğru sonuç, kayıt ekranı değil **erişim kapısıdır** (§2.1).
- Müşteri için normal bir Supabase hesabı/şifresi yoktur; pano erişimi ayrı bir şifre mekanizmasıdır (`venue_pano_secrets`, imzalı `ros_pano_{venueId}` çerezi, 30 gün).

---

## 3. Kullanıcı Rolleri

| Rol | Tanım | Erişim |
|---|---|---|
| **Misafir (anonim ziyaretçi)** | QR okutan restoran müşterisi. Oturum yok. | `/`, `/m/{slug}`, `/q/{code}`, `/{code}`, hukuki sayfalar |
| **Potansiyel müşteri** | Landing'de "biz kuralım" formunu dolduran işletme sahibi | `/` + `POST /api/setup-request` |
| **İşletme kullanıcısı** | Rota Menü'nün hesabını açtığı restoran. `organization_members` rolü: owner / admin / editor / viewer | `/studyo/*` (tüm alt sayfalar) |
| **Süper-admin** | Platform sahibi. Ayrı şifreli panel, normal auth'tan bağımsız. | `/admin/*` |

---

## 4. Rota Haritası

### 4.1 Genel erişime açık (oturum gerektirmez)

| Rota | Açıklama |
|---|---|
| `/` | Pazarlama sayfası. **Not:** Oturumu olan ve en az bir menüsü olan kullanıcı `/studyo/pano`'ya yönlendirilir. |
| `/m/{slug}` | Misafir menüsü (yayınlanmış menü). |
| `/q/{code}` | Kalıcı QR yönlendirme katmanı. |
| `/{code}` | Kısa QR adresi — `/q/{code}` ile aynı davranış. |
| `/giris` | E-posta magic link ile giriş. |
| `/gizlilik`, `/kullanim-kosullari`, `/mesafeli-satis`, `/iade` | Hukuki sayfalar. |
| `/auth/callback` | Magic link PKCE dönüşü. |

### 4.2 İşletme paneli (oturum gerekir)

| Rota | Açıklama |
|---|---|
| `/studyo` | Giriş ekranı + dosya yükleme. Üyeliksizde "kapalı" ekranı. |
| `/studyo/pano` | Dashboard: durum kartları, 30 günlük analitik, canlı telefon önizlemesi. |
| `/studyo/{ingestionId}` | Taslak menü editörü. |
| `/studyo/{ingestionId}/uyum` | Alerjen/kalori onay ekranı. |
| `/studyo/menu` | Menü yönetimi. |
| `/studyo/uyum` | Uyum genel görünümü + PDF rapor. |
| `/studyo/qr` | QR kod üretimi, etiketleme, PNG/PDF indirme. |
| `/studyo/diller` | Çok dilli çeviri yönetimi. |
| `/studyo/gorseller` | Ürün görselleri (AI üretim / manuel yükleme). Free planda kilitli. |
| `/studyo/tasarim` | Menü tasarım ayarları. |
| `/studyo/ayarlar` | İşletme bilgileri + yayınlama kartı. |
| `/studyo/hesap` | Hesap kalıcılaştırma, telefon. |
| `/studyo/plan` | Plan karşılaştırma + iyzico ödeme. |

### 4.3 Süper-admin

`/admin` (şifre girişi) · `/admin/panel` (tüm işletmeler) · `/admin/venue/{id}` (salt-okunur pano) · `/admin/reklam` (reklam yönetimi)

---

## 5. Fonksiyonel Gereksinimler ve Kabul Kriterleri

### FR-1 · Pazarlama sayfası (`/`)

**Açıklama:** Ürünü tanıtır. Birincil CTA **"Menünüzü biz kuralım"**, sayfa içindeki kurulum formuna (`#menunuzu-kuralim`) iner. İkincil, sessiz bağlantı: "Örnek menüyü gör" → `/m/demo`. Bölümler: Nasıl çalışır, Yönetmelik takvimi, Uyum dosyası, Özellikler, SSS. **Fiyatlandırma bölümü yoktur** (ajans modu).

**Kabul kriterleri:**
- AC-1.1: Sayfa 200 ile yüklenir; ana başlık ve "Menünüzü biz kuralım" CTA'sı görünür.
- AC-1.2: "Menünüzü biz kuralım" tıklanınca sayfa **kurulum formuna kaydırılır** (aynı sayfada `#menunuzu-kuralim`). `/studyo`'ya **gitmez** — o kapalı kapıydı ve v1.2'de kaldırıldı.
- AC-1.2b: Sayfada hiçbir yerde fiyat, paket, "ücretsiz deneme" veya "Pro" ifadesi geçmez.
- AC-1.3: Yönetmelik takvimi bölümü 31 Aralık 2026 tarihini içerir.
- AC-1.4: SSS bölümündeki başlıklar tıklanınca açılır/kapanır.
- AC-1.5: Footer'daki hukuki sayfa linkleri (`/gizlilik`, `/kullanim-kosullari`, `/mesafeli-satis`, `/iade`) 200 döner, 404 vermez.
- AC-1.6: Sayfa mobil (375px) genişlikte yatay kaydırma yaratmaz.

### FR-2 · "Menünüzü biz kuralım" kurulum formu

**Açıklama:** Kayıt gerektirmeyen lead formu. `POST /api/setup-request` ile `{ name, phone }` gönderir.

**Doğrulama kuralları:**
- `name`: string, trim sonrası **min 2, max 120** karakter
- `phone`: string, trim sonrası **min 7, max 30** karakter
- Rate limit: **IP başına dakikada 5 istek**; aşılırsa `429 { error: "Çok fazla istek. Biraz sonra deneyin." }`

**Kabul kriterleri:**
- AC-2.1: Boş form gönderilemez; eksik/geçersiz alanda `400 { error: "İşletme adı ve telefon gerekli." }` döner.
- AC-2.2: Tek karakterlik isim (`"A"`) reddedilir (400).
- AC-2.3: 6 karakterlik telefon (`"123456"`) reddedilir (400).
- AC-2.4: Geçerli veri gönderilince `200 { ok: true }` ve kullanıcıya başarı mesajı gösterilir.
- AC-2.5: Aynı IP'den 1 dakika içinde 6. istek 429 döner.
- ⚠️ **Bu form gerçek DB kaydı yaratır — üretimde otomatik gönderim testi yapılmamalıdır.** Yalnızca istemci tarafı doğrulama (AC-2.1–2.3) test edilmelidir.

### FR-3 · Studyo erişim kapısı (ajans modeli)

**Açıklama:** `/studyo` anonim oturum açar, `POST /api/bootstrap` çağırır. Üyeliği olmayan kullanıcı kapalı ekran görür.

**Kabul kriterleri:**
- AC-3.1: Oturumsuz ziyaretçi `/studyo`'ya girdiğinde **"Bu alan müşterilerimize özel"** başlığı görünür.
- AC-3.2: Kapalı ekranda telefon CTA'sı (`tel:+905549438855`) ve "Ana sayfaya dön" linki bulunur.
- AC-3.3: Kapalı ekranda **dosya sürükle-bırak alanı render edilmez**.
- AC-3.4: Sayfa hata ekranı (`error.tsx`) veya 500 göstermez — bu bir hata değil, kasıtlı kapıdır.
- AC-3.5: "Ana sayfaya dön" linki `/`'a döner.

### FR-4 · Giriş (`/giris`)

**Açıklama:** E-posta magic link. `shouldCreateUser: false` — yeni hesap AÇMAZ.

**Hata mesajı eşlemesi:**

| Supabase hatası | Kullanıcıya gösterilen mesaj |
|---|---|
| `signups not allowed` / `user not found` | "Bu e-posta ile kayıtlı bir hesap bulamadık. Adresi kontrol et ya da bizi ara: 0554 943 88 55." |
| `rate` / `too many` / `security purposes` | "Çok sık denedin. Bir dakika bekleyip tekrar dene." |
| `invalid email` | "Geçerli bir e-posta adresi yaz." |
| diğer | "Bağlantı gönderilemedi. Birazdan tekrar dene." |

**Kabul kriterleri:**
- AC-4.1: Boş e-posta ile gönderilirse "E-posta adresini yaz." hatası görünür, istek atılmaz.
- AC-4.2: Geçersiz format (`"abc"`) girilirse hata mesajı görünür.
- AC-4.3: Kayıtlı olmayan e-posta girilince "kayıtlı bir hesap bulamadık" mesajı görünür — **sessizce başarı gösterilmemelidir**.
- AC-4.4: Gönderim sırasında düğme metni "Gönderiliyor…" olur ve düğme disabled olur.
- AC-4.5: Başarılı gönderimde yeşil onay kutusu + girilen e-posta adresi + "Farklı bir e-posta dene" düğmesi görünür.
- AC-4.6: Hata varken input değiştirilince hata mesajı temizlenir.
- AC-4.7: Sayfa altındaki yardım metni kullanıcıyı **`/studyo`'ya YÖNLENDİRMEZ** (orası kapalı kapı). Telefon ve ana sayfadaki kurulum formu gösterilir.

### FR-5 · Misafir menüsü (`/m/{slug}`)

**Açıklama:** Yayınlanmış menünün genel görünümü. Bu ekran ürünün en zengin ve en çok trafik alan yüzeyidir; testin ağırlığı buraya verilmelidir.

Bileşenler: çoklu menü sekmeleri (üst şerit) · **menü içi arama kutusu** · **alerjen filtresi çipleri** · yapışkan kategori sekmeleri (scroll-spy) · "Şefin Seçtikleri" vitrini · ürün satırları · ürün detay modalı · iletişim & bilgi footer'ı · dil değiştirici.

**İş kuralları:**
- **Alerjen gösterimi üç durumludur** — bu, "onaysız hiç gösterilmez" demek DEĞİLDİR:
  - Onaylı (`confirmed`) alerjenler rozet olarak çizilir.
  - İncelenmemiş üründe **"Alerjen bilgisi doğrulanmadı"** etiketi ve modalda uzun uyarı çıkar: *"⚠ Bu ürünün alerjen bilgisi henüz doğrulanmadı. Lütfen sipariş sırasında personele danışın."*
  - İşletme "alerjen yok" beyanı verdiyse: *"İşletme beyanına göre bildirilmesi gereken alerjen içermiyor."*
- Kalori yalnızca onaylıysa gösterilir ("KALORİ (PORSİYON)").
- "RotaMenu ile hazırlandı" rozeti **hiçbir menüde görünmez** (ajans modunda tüm planlarda `removeBadge: true` — bkz. FR-12).
- Sahibi (org üyesi) kendi menüsünü görüntülerse `menu_view` olayı **kaydedilmez**.
- Yayınlanmamış menüyü yalnız org üyesi görür ve tepesinde önizleme bandı çıkar: *"Önizleme — bu menü henüz yayınlanmadı. Yalnızca siz görüyorsunuz."*
- Arayüz metinleri tam TR/EN sözlükten gelir; dil değişince **hem ürün içeriği hem arayüz metinleri** değişir.

**Kabul kriterleri — temel görünüm**
- AC-5.1: Geçerli bir yayınlanmış slug 200 ile yüklenir; işletme adı ve en az bir kategori görünür.
- AC-5.2: Kategori sekmesine tıklanınca ilgili bölüme kaydırılır ve sekme aktif duruma geçer.
- AC-5.3: Sayfa aşağı kaydırıldıkça aktif sekme otomatik değişir (scroll-spy).
- AC-5.4: Kategori sekme çubuğu hem mobilde hem masaüstünde (≥640px) üstte sabit kalır (`sticky`).
- AC-5.5: Ürüne tıklanınca detay modalı açılır; İÇİNDEKİLER, ALERJENLER, KALORİ (PORSİYON) ve alerjen sorumluluk notu görünür.
- AC-5.6: Modal kapatma düğmesi veya dışına tıklama modalı kapatır.
- AC-5.7: Var olmayan slug için `not-found` sayfası (404) gösterilir.

**Kabul kriterleri — menü içi arama** *(v1.0'da eksikti)*
- AC-5.8: Arama kutusu sayfa açılır açılmaz görünür; placeholder `"{menü adı} menüsünde lezzet ara…"` biçimindedir.
- AC-5.9: Yazdıkça ürünler anlık süzülür (gönder düğmesi yoktur).
- AC-5.10: Arama **ürün adı, açıklama ve içindekiler** alanlarında eşleşme arar — yalnız ad değil.
- AC-5.11: Arama Türkçe karakterlere duyarsızdır (`toLocaleLowerCase('tr')`): "ÇORBA", "çorba" ve "Çorba" aynı sonucu verir.
- AC-5.12: Eşleşme yoksa `"{aranan}" için sonuç bulunamadı.` mesajı çıkar.
- AC-5.13: "Aramayı temizle" eylemi tüm ürünleri geri getirir.
- AC-5.14: Arama aktifken **hiç eşleşen ürünü kalmayan kategoriler tamamen gizlenir** — boş kategori başlığı görünmez.

**Kabul kriterleri — alerjen filtresi** *(v1.0'da eksikti)*
- AC-5.15: "Alerjen filtreleri" bölümü ve açıklaması görünür: *"Kaçınmak istediğiniz alerjenleri seçin; ilgili ürünleri menüden gizleyelim."*
- AC-5.16: Çip olarak **yalnızca o menüde gerçekten geçen alerjenler** listelenir — kullanılmayan alerjen çipi hiç render edilmez.
- AC-5.17: Bir alerjen seçilince o alerjeni içeren ürünler **"Şefin Seçtikleri" dahil tüm listelerden** kaybolur.
- AC-5.18: Çipe tekrar basmak filtreyi kaldırır (toggle).
- AC-5.19: Birden fazla alerjen aynı anda seçilebilir; sonuç kümesi kesişimdir.
- AC-5.20: Hiçbir ürün kalmazsa `"Seçili alerjen filtreleriyle eşleşen ürün yok."` mesajı çıkar.
- AC-5.21: Arama ve alerjen filtresi **birlikte** çalışır; ikisi aynı anda aktifken sonuç her iki koşulu da sağlar.

**Kabul kriterleri — çoklu menü ve vitrin** *(v1.0'da eksikti)*
- AC-5.22: İşletmenin birden çok menüsü varsa üstte menü sekmeleri ("Ana menüler:") çıkar; her sekmede o menünün **ürün sayısı rozeti** bulunur.
- AC-5.23: Menü sekmesi değiştirilince kategoriler o menüye göre süzülür.
- AC-5.24: Ürün sayısı rozeti aktif menü filtresinden bağımsız, o menünün toplamını gösterir.
- AC-5.25: "Şefin Seçtikleri" şeridi **en fazla 6 ürün** gösterir.
- AC-5.26: Elle öne çıkarılmış ürün yoksa şerit boş kalmaz — kategorilerden otomatik seçim yapılır (görselli ürünler tercih edilir).

**Kabul kriterleri — dil, footer, performans**
- AC-5.27: Dil değiştirilince **hem ürün metinleri hem de arayüz etiketleri** (arama placeholder'ı, "Alerjen filtreleri", "Şefin Seçtikleri" vb.) seçilen dile geçer.
- AC-5.28: Footer'da doldurulmuş alanlar görünür: adres, yol tarifi, telefon ("Ara"), whatsapp, instagram, çalışma saatleri, wifi, Google'da değerlendir, mekan fotoğrafları. **Boş alanlar hiç render edilmez.**
- AC-5.29: Çalışma saatleri bölümü "Şu an açık" / "Şu an kapalı" / "Bugün kapalı" durumunu doğru gösterir.
- AC-5.30: Sayfa mobilde (375px) LCP < 2.5 sn; toplam JS bütçesi < 100 KB hedeftir.
- AC-5.31: Arayüzde çevrilmemiş anahtar, İngilizce artık metin veya `undefined`/`null` görünmez.

### FR-6 · QR yönlendirme (`/q/{code}` ve `/{code}`)

**Açıklama:** Basılı QR asla ölmez. Kod sabittir, hedef slug değişebilir. Kod formatı: **tam 8 karakter, `^[a-z0-9]{8}$`**. Okuma service-role ile yapılır (pasif kodları da görebilmek için).

**Durum matrisi:**

| Durum | Davranış |
|---|---|
| Kod regex'e uymuyor | "Bu QR kodu tanımlı değil — Kod hatalı görünüyor." (DB'ye sorulmaz) |
| Kod DB'de yok | "Bu QR kodu tanımlı değil — Kod sistemde bulunamadı." |
| Kod `is_active = false` | "Bu QR kodu devre dışı — {işletme adı} bu kodu kullanımdan kaldırmış." |
| Menü yayında değil | Bilgilendirme ekranı (org üyesi değilse) |
| Her şey geçerli | `302` → `/m/{slug}` + `scan_events`'e olay |

**Kabul kriterleri:**
- AC-6.1: 7 karakterlik kod (`/q/abc1234`) "tanımlı değil" ekranı gösterir.
- AC-6.2: Büyük harfli kod küçük harfe çevrilerek çözümlenir (`/q/ABC12345` = `/q/abc12345`).
- AC-6.3: Özel karakter içeren kod (`/q/ab-12345`) "tanımlı değil" ekranı gösterir, 500 vermez.
- AC-6.4: Var olmayan 8 karakterlik kod "sistemde bulunamadı" mesajı gösterir.
- AC-6.5: Geçerli aktif kod `/m/{slug}`'a yönlendirir.
- AC-6.6: `/{code}` kısa yolu `/q/{code}` ile aynı sonucu verir.
- AC-6.7: `/admin`, `/studyo`, `/giris` gibi statik rotalar `/{code}` dinamik rotasına **düşmez** — kendi sayfalarını açar.
- AC-6.8: `/q/{code}` sayfası `robots: noindex` meta etiketi taşır.

> ⛔ **Buradan FR-13'e kadar olan bölümler REFERANSTIR — bu turda test üretilmeyecektir.** Hepsi oturum gerektirir ve otomatik giriş mümkün değildir (§2.2, §2.5). Ürünün nasıl çalıştığını anlatmak için dokümanda tutuluyorlar.

### FR-7 · Menü yükleme ve AI çıkarma (`/studyo` → `/api/ingest`) — *referans, test dışı*

**Açıklama:** Fotoğraf/PDF → OpenAI Vision → yapılandırılmış JSON taslak.

**Kısıtlar:**
- Kabul edilen tipler: `image/jpeg`, `image/png`, `image/webp`, `application/pdf`
- Dosya başına maksimum: **20 MB**
- Tek seferde maksimum: **10 sayfa**
- Durum makinesi: `uploaded → processing → review | failed`
- İdempotent: aynı ingestion iki kez işlenirse çift ürün oluşmaz (`raw_result` hash)

**Kabul kriterleri:**
- AC-7.1: `.txt` veya `.docx` yüklenirse "JPG, PNG, WebP veya PDF yükleyin." hatası görünür.
- AC-7.2: 20 MB üzeri dosyada `"{dosya adı}" 20 MB sınırını aşıyor.` hatası görünür.
- AC-7.3: 11 dosya seçilirse "Tek seferde en çok 10 sayfa yükleyebilirsin." hatası görünür.
- AC-7.4: "Yeni menü" modunda isim boş bırakılırsa `Yeni menüye bir isim ver (örn. "Şarap Menüsü").` hatası görünür.
- AC-7.5: Başarılı yüklemede sırasıyla "yükleniyor" → "çıkarılıyor" durumları gösterilir, sonra `/studyo/{ingestionId}` sayfasına yönlendirilir.
- AC-7.6: AI servisi yanıt vermezse kullanıcıya anlaşılır Türkçe hata gösterilir; ham stack trace veya API anahtarı **asla** ekrana düşmez.
- AC-7.7: Sayfa yenilense veya oturum kesilse bile ingestion durumu korunur, iş baştan başlamaz.
- AC-7.8: Sürükle-bırak alanına dosya sürüklenince görsel geri bildirim (`dragOver`) verilir.

### FR-8 · Taslak editörü (`/studyo/{id}`) — *oturum gerekir*

**Kabul kriterleri:**
- AC-8.1: Kategori ve ürün ekleme/silme çalışır ("+ Kategori ekle").
- AC-8.2: Ürün ve kategoriler ok tuşlarıyla yukarı/aşağı taşınır; sıra `sort_order`'a yazılır.
- AC-8.3: Para birimi seçilebilir (₺, $, €, £) ve fiyatlar doğru sembolle gösterilir.
- AC-8.4: Kalori ve içindekiler alanları düzenlenebilir.
- AC-8.5: AI alerjen önerileri güven skoruyla görünür, ancak onaylanana kadar misafir menüsüne yansımaz.
- AC-8.6: **Tahribatsız yeniden kaydetme:** "Yeniden Kaydet" sonrası mevcut alerjen/diyet/kalori onayları korunur; yalnız adı değişen veya yeni eklenen ürünler `pending` olur. Yanıt `restoredCount` içerir.

### FR-9 · Uyum motoru (`/studyo/uyum`, `/studyo/{id}/uyum`) — *oturum gerekir*

**İş kuralı:** *AI önerir, işletme onaylar.* Onaysız ürün misafir menüsünde "uyumlu" görünmez. Yasal sorumluluk işletmededir.

**Kabul kriterleri:**
- AC-9.1: Alerjen durumu `pending → ai_suggested → confirmed` sırasını izler.
- AC-9.2: Onay sonrası `confirmed_by` ve zaman damgası kaydedilir (denetim zinciri).
- AC-9.3: "Uyum raporu indir" PDF üretir; rapor ürün × alerjen matrisi ve onay zincirini içerir.
- AC-9.4: Eksik incelemesi olan ürünler ayrı listelenir.
- AC-9.5: "Misafir menüsünü önizle" linki `/m/{slug}`'a gider.

### FR-10 · Yayınlama (`/studyo/ayarlar`) — *oturum gerekir*

**İş kuralları:**
- `PATCH /api/venue` **kısmi güncelleme** yapar (yalnız gelen alanlar yazılır).
- `published_at` yalnızca ilk yayında yazılır; yayından kaldırınca silinmez.
- Slug benzersizdir; çakışmada **409** + Türkçe mesaj.
- Yayın öncesi bekleyen alerjen onayı sayısı gösterilir ama **bloke edilmez**.
- Free planda yayın için hesap güvende (anonim değil + e-posta) **ve** `contact_phone` dolu olmalıdır; değilse **403 `account_required`**.

**Kabul kriterleri:**
- AC-10.1: TASLAK/CANLI rozeti gerçek duruma göre gösterilir.
- AC-10.2: Var olan bir slug yazılınca 409 ve anlaşılır Türkçe hata mesajı gösterilir.
- AC-10.3: "Yayınla" sonrası canlı link kopyalanabilir ve `/m/{slug}` 200 döner.
- AC-10.4: "Yayından kaldır" sonrası `/m/{slug}` misafire kapanır, ancak org üyesi görmeye devam eder.
- AC-10.5: Free planda telefon boşken yayınlamaya çalışılırsa 403 `account_required` döner ve eksik şart UI'da gösterilir.

### FR-11 · QR yönetimi (`/studyo/qr`) — *oturum gerekir*

**Kabul kriterleri:**
- AC-11.1: Etiketli kod üretilir (örn. "Masa 4").
- AC-11.2: Etiket düzenlenebilir.
- AC-11.3: Kod **devre dışı bırakılır ama asla silinmez**.
- AC-11.4: PNG indirme çalışır.
- AC-11.5: Baskıya hazır A6 masa kartı PDF indirme çalışır.

### FR-12 · ~~Plan zorlaması (freemium)~~ → **KALDIRILDI (v1.2)**

⛔ **Bu bölümün v1.1'deki içeriği geçersizdi ve silindi. Plan/limit/yükseltme konusunda test ÜRETMEYİN.**

Ürün artık bir ajansın kendi müşterileri için menü ürettiği **kapalı bir ortamdır**; dışarıya satılan bir SaaS değildir. `src/lib/plans.ts` içinde `free`, `pro` ve `enterprise` planlarının limitleri **birebir aynıdır**:

| Ayar | Değer (her plan için) |
|---|---|
| `maxVenues` · `maxItems` · `maxLocales` | `Infinity` |
| `images` (AI görsel + elle yükleme) | `true` |
| `removeBadge` ("RotaMenu ile hazırlandı") | `true` — rozet hiçbir yerde görünmez |
| `requiresVerifiedAccount` (yayın şartı) | `false` |
| `canPublish` | `true` |
| Deneme süresi (`trial`) | devre dışı — `resolvePlanContext` her zaman `'none'` döner |

**Sonuç olarak aşağıdakiler ARTIK OLMAYAN davranışlardır — bunlar için test yazılırsa hepsi haksız yere kırmızı yanar:**

- ❌ `402 upgrade_required` (görsel uçları free planda kilitli değil)
- ❌ 50 ürün limiti
- ❌ 5 dil limiti
- ❌ "RotaMenu" rozeti
- ❌ Yayın için doğrulanmış hesap / telefon şartı
- ❌ Pano'daki plan kartı, ürün kullanım çubuğu, "Pro'ya yükselt" CTA'sı ve deneme sayacı (v1.2'de koddan kaldırıldı)
- ❌ Deneme süresi dolunca yayın kilidi

Faturalama kodu (`/studyo/plan`, `src/app/api/billing/*`, `src/lib/iyzico.ts`) ileride tekrar SaaS'a dönülmek istenirse diye repoda duruyor ama hiçbir akışta kullanılmıyor ve studyo navigasyonunda linki yok.

**Tek kabul kriteri:**
- AC-12.1: Misafir menüsünde ve studyo ekranlarında **hiçbir plan/limit/yükseltme/deneme unsuru görünmez.**

### FR-13 · Pano (`/studyo/pano`) — *oturum gerekir*

**Kabul kriterleri:**
- AC-13.1: Durum kartları görünür: ürün sayısı, onaylı ürün, aktif QR, 30 gün tarama.
- AC-13.2: Son 30 gün analitiği + günlük yığılmış SVG bar grafik render edilir (istemci JS olmadan).
- AC-13.3: Veri yokken "QR'ını bastır" boş durumu gösterilir.
- AC-13.4: Uyarı bantları doğru koşullarda çıkar: anonim hesap / yayınlanmamış menü / bekleyen alerjen onayı.
- AC-13.5: Sağdaki telefon çerçevesinde `/m/{slug}` iframe önizlemesi görünür ve sayfa kaydırılınca sabit kalır.
- AC-13.6: **Önizleme iframe'i `menu_view` sayacını artırmaz** (sahibi tespit edilir).

### FR-14 · Çerezsiz analitik

**İş kuralları:**
- `session_key = sha256(günlük salt + ip + user-agent)`. Salt her gün yenilenir ve **hiçbir yerde saklanmaz** → çerez izni bandı gerekmez (KVKK/GDPR uyumlu).
- Olaylar: `scan` (`/q/{code}`), `menu_view` (`/m/{slug}`), `item_view` (`POST /api/scan`), `language_switch`.
- Yazma **yalnızca service-role**; `scan_events` tablosunda INSERT policy yoktur.
- `/api/scan` public olduğu için: venue yayında mı + ürün gerçekten o org'a ait mi + **IP başına 60 istek/dk** kontrolü yapılır.
- Bot ve link-önizleme user-agent'ları elenir.

**Kabul kriterleri:**
- AC-14.1: `POST /api/scan` yayınlanmamış venue için olay kaydetmez.
- AC-14.2: `POST /api/scan` başka org'a ait ürün id'si ile çağrılırsa reddedilir.
- AC-14.3: Aynı IP'den dakikada 61. `/api/scan` isteği rate-limit'e takılır.
- AC-14.4: İstemciden `scan_events` tablosuna doğrudan insert **RLS tarafından engellenir**.
- AC-14.5: Bot user-agent ile yapılan `/m/{slug}` ziyareti sayaçları artırmaz.
- AC-14.6: Sitede çerez onay bandı **bulunmaz** (gereksinim gereği).

### FR-15 · Süper-admin paneli (`/admin`)

**İş kuralları:** Tek paylaşılan şifre (`ADMIN_PASSWORD`), HMAC-SHA256 imzalı httpOnly çerez (`ros_admin`), **12 saat** geçerli. Yanlış şifrede **400ms gecikme** (kaba kuvvete karşı). `ADMIN_PASSWORD` boşsa panel tamamen kapalı → **501**.

**Kabul kriterleri:**
- AC-15.1: Çerezsiz `/admin/panel` erişimi `/admin` giriş formuna yönlendirir.
- AC-15.2: Yanlış şifre 400 döner ve yanıt gözle görülür şekilde geciktirilir.
- AC-15.3: `/admin/venue/{id}` **salt-okunur**; yazma eylemi sunmaz.
- AC-15.4: Çıkış (`/api/admin/logout`) çerezi temizler ve panel erişimi kapanır.
- AC-15.5: `ros_admin` çerezi `httpOnly` bayrağı taşır — JavaScript'ten okunamaz.

---

## 6. Güvenlik Gereksinimleri (test edilmeli)

| # | Gereksinim | Beklenen |
|---|---|---|
| SEC-1 | RLS her tabloda açıktır | Bir org'un verisi başka org'a **hiçbir koşulda** sızmaz |
| SEC-2 | Taslak menüler public değildir | `is_published = false` venue anonim istekte 404/boş döner |
| SEC-3 | `menu-uploads` bucket private | Doğrudan storage URL'i anonim erişimde 403 verir |
| SEC-4 | Servis anahtarları istemciye inmez | Sayfa kaynağında `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, `RUNWARE_API_KEY`, `IYZICO_SECRET_KEY` **görünmez** |
| SEC-5 | AI çağrıları yalnızca sunucuda | İstemciden doğrudan OpenAI çağrısı yapılmaz |
| SEC-6 | Hata mesajları sızdırmaz | Hiçbir hata ekranında stack trace, SQL sorgusu veya env değeri görünmez |
| SEC-7 | Sahte webhook etkisizdir | `/api/billing/webhook` durumu iyzico'dan **yeniden doğrular**, gövdeye güvenmez |
| SEC-8 | Billing callback kullanıcıya güvenmez | `/api/billing/callback` sonucu token ile iyzico'dan okur |
| SEC-9 | Admin çerezi imzalıdır | Elle üretilmiş/bozulmuş `ros_admin` çerezi reddedilir |
| SEC-10 | Yetkisiz API erişimi | Oturumsuz `PATCH /api/venue`, `POST /api/ingest`, `/api/qr` çağrıları 401/403 döner |

---

## 7. Önerilen Test Kapsamı (öncelik sırasıyla)

**Bu sürümde test edilecek yüzeyin tamamı budur.** §2.5'teki kapsam dışı listesi bunun tersidir; ikisi birlikte okunmalıdır.

### Kapsam — oturumsuz, yıkıcı olmayan (tamamı hemen çalıştırılabilir)

| Sıra | Alan | Ağırlık |
|---|---|---|
| 1 | **FR-5 misafir menüsü** — arama, alerjen filtresi, kategori gezinme, modal, çoklu menü, dil, footer | **Testlerin çoğunluğu buraya.** Ürünün en zengin ve en çok trafik alan ekranı. |
| 2 | FR-6 QR yönlendirme — hata durumları (geçerli/pasif kod verisi gelene dek) | Orta |
| 3 | FR-1 pazarlama sayfası + hukuki sayfalar | Orta |
| 4 | FR-4 giriş formu doğrulamaları (gerçek e-posta göndermeden) | Orta |
| 5 | FR-3 studyo kapalı kapı ekranı | Düşük — 3-4 case yeter |
| 6 | FR-2 kurulum formu — **yalnız istemci doğrulaması**, gönderim YOK | Düşük |
| 7 | SEC-4, SEC-6, SEC-10 | Düşük |

### Sonraki turlara bırakılanlar

- **Oturum gerektiren her şey (FR-7…FR-13):** ancak önceden oturum açılmış bir tarayıcı state'i sağlanırsa mümkün. Şu an kapsam dışı (§2.5).
- **Ücretli ve yıkıcı akışlar:** yalnız bir Netlify deploy preview / staging ortamı hedeflendiğinde.

---

## 8. Test Verileri

| Alan | Değer | Durum |
|---|---|---|
| Geçerli yayınlanmış menü | `/m/demo` — **Sofra Lokantası**, 5 kategori (Çorbalar, Ana Yemekler, Izgaralar, Tatlılar, İçecekler), 15 ürün | ✅ 14 Eyl 2026'da canlıda doğrulandı |
| Aramada eşleşmesi beklenen terim | `çorba` | ✅ demo menüsünde mevcut |
| Aramada eşleşmemesi beklenen terim | `zzzqqq` | — |
| Geçersiz slug | `/m/bu-slug-yok-12345` | — |
| Geçersiz QR (kısa) | `/q/abc1234` | ✅ "Bu QR kodu tanımlı değil" doğrulandı |
| Geçersiz QR (özel karakter) | `/q/ab-12345` | — |
| Var olmayan QR (formatı doğru) | `/q/zzzzzzzz` | — |
| **Geçerli aktif QR kodu** | ⚠️ **SAĞLANMADI** — 8 karakterlik gerçek bir kod gerekir | AC-6.5 bu olmadan test edilemez |
| **Devre dışı QR kodu** | ⚠️ **SAĞLANMADI** — pasife alınmış gerçek bir kod gerekir | "devre dışı" ekranı bu olmadan test edilemez |
| Kayıtsız e-posta | `testsprite-yok@example.com` | — |
| Geçersiz e-posta formatı | `abc` | — |
| Kurulum formu — kısa isim | `A` (yalnız reddedilme testi) | — |
| Kurulum formu — kısa telefon | `123456` (yalnız reddedilme testi) | — |

> ⚠️ İki QR kodu sağlanmadığı sürece FR-6'nın **hata durumları** test edilebilir, **başarılı yönlendirme** ve **devre dışı kod** senaryoları test edilemez. Bu iki senaryo için test üretmeyin ya da "veri bekliyor" olarak işaretleyin.

---

## 9. Tarayıcı ve Cihaz Desteği

- **Mobil öncelikli.** Misafir menüsü kullanıcılarının ezici çoğunluğu telefondan QR okutarak gelir.
- Test edilecek genişlikler: **375px** (mobil), **768px** (tablet), **1280px** (masaüstü).
- Hedef: misafir menüsünde 3G koşulunda LCP < 1 sn, toplam JS < 100 KB.
- Sticky davranışlar hem mobil hem masaüstünde doğrulanmalıdır (geçmişte `overflow-hidden` kaynaklı bir sticky hatası masaüstünde ortaya çıkmıştı).

---

## 10. Dil ve İçerik Kuralları

- Arayüzün tamamı **Türkçe**dir. İngilizce metin, çevrilmemiş anahtar veya `undefined`/`null` görünmesi hatadır.
- Hata mesajları kullanıcı dostudur; teknik jargon içermez.
- Misafir menüsü çok dillidir; dil değiştirici çevrilmiş içeriği getirir.
