/**
 * Misafir menüsünün Türkçe ve İngilizce DIŞINDAKİ arayüz metinleri.
 *
 * Sayılı metinlerde çoğul kuralı hatası olmasın diye "Ürün: 5" biçimi
 * kullanılır. `{i}` ürün, `{c}` kategori, `{m}` menü adı, `{q}` arama sözcüğü.
 *
 * `ALLERGENS_BY_LOCALE` sırası sabittir (ALLERGEN_ORDER); `DIETARY_BY_LOCALE`
 * sırası: halal | alcohol_free | vegan | vegetarian.
 */

export const ALLERGEN_ORDER = [
  'gluten', 'crustaceans', 'eggs', 'fish', 'peanuts', 'soybeans', 'milk', 'nuts',
  'celery', 'mustard', 'sesame', 'sulphites', 'lupin', 'molluscs', 'alcohol', 'pork',
] as const;

export const ALLERGENS_BY_LOCALE: Record<string, string> = {
  de: 'Gluten|Krebstiere|Eier|Fisch|Erdnüsse|Soja|Milch|Schalenfrüchte|Sellerie|Senf|Sesam|Sulfite|Lupinen|Weichtiere|Alkohol|Schweinefleisch',
  ar: 'الغلوتين|القشريات|البيض|السمك|الفول السوداني|الصويا|الحليب|المكسرات|الكرفس|الخردل|السمسم|الكبريتيت|الترمس|الرخويات|الكحول|لحم الخنزير',
  ru: 'Глютен|Ракообразные|Яйца|Рыба|Арахис|Соя|Молоко|Орехи|Сельдерей|Горчица|Кунжут|Сульфиты|Люпин|Моллюски|Алкоголь|Свинина',
  fa: 'گلوتن|سخت‌پوستان|تخم‌مرغ|ماهی|بادام‌زمینی|سویا|شیر|آجیل|کرفس|خردل|کنجد|سولفیت|لوپین|نرم‌تنان|الکل|گوشت خوک',
  el: 'Γλουτένη|Καρκινοειδή|Αυγά|Ψάρι|Αράπικα φιστίκια|Σόγια|Γάλα|Ξηροί καρποί|Σέλινο|Μουστάρδα|Σουσάμι|Θειώδη|Λούπινο|Μαλάκια|Αλκοόλ|Χοιρινό',
  bg: 'Глутен|Ракообразни|Яйца|Риба|Фъстъци|Соя|Мляко|Ядки|Целина|Горчица|Сусам|Сулфити|Лупина|Мекотели|Алкохол|Свинско',
  ka: 'გლუტენი|კიბოსნაირები|კვერცხი|თევზი|არაქისი|სოია|რძე|კაკლოვნები|ნიახური|მდოგვი|სეზამი|სულფიტები|ლუპინი|მოლუსკები|ალკოჰოლი|ღორის ხორცი',
  hy: 'Գլյուտեն|Խեցգետնակերպեր|Ձու|Ձուկ|Գետնանուշ|Սոյա|Կաթ|Ընկուզեղեն|Նեխուր|Մանանեխ|Քունջութ|Սուլֆիտներ|Լյուպին|Փափկամարմիններ|Ալկոհոլ|Խոզի միս',
  az: 'Qlüten|Xərçəngkimilər|Yumurta|Balıq|Yerfındığı|Soya|Süd|Qoz-fındıq|Kərəviz|Xardal|Küncüt|Sulfitlər|Acı paxla|Molyusklar|Spirt|Donuz əti',
  ku: 'Gluten|Qalikdar|Hêk|Masî|Fistiqa erdê|Soya|Şîr|Çerez|Kerefs|Xerdel|Kuncî|Sulfît|Lupîn|Nermik|Alkol|Goştê beraz',
  fr: 'Gluten|Crustacés|Œufs|Poisson|Arachides|Soja|Lait|Fruits à coque|Céleri|Moutarde|Sésame|Sulfites|Lupin|Mollusques|Alcool|Porc',
  es: 'Gluten|Crustáceos|Huevos|Pescado|Cacahuetes|Soja|Leche|Frutos secos|Apio|Mostaza|Sésamo|Sulfitos|Altramuces|Moluscos|Alcohol|Cerdo',
  it: 'Glutine|Crostacei|Uova|Pesce|Arachidi|Soia|Latte|Frutta a guscio|Sedano|Senape|Sesamo|Solfiti|Lupini|Molluschi|Alcol|Maiale',
  nl: 'Gluten|Schaaldieren|Eieren|Vis|Pinda’s|Soja|Melk|Noten|Selderij|Mosterd|Sesam|Sulfieten|Lupine|Weekdieren|Alcohol|Varkensvlees',
  pt: 'Glúten|Crustáceos|Ovos|Peixe|Amendoins|Soja|Leite|Frutos de casca rija|Aipo|Mostarda|Sésamo|Sulfitos|Tremoço|Moluscos|Álcool|Porco',
  zh: '麸质|甲壳类|鸡蛋|鱼类|花生|大豆|牛奶|坚果|芹菜|芥末|芝麻|亚硫酸盐|羽扇豆|软体动物|酒精|猪肉',
  ja: 'グルテン|甲殻類|卵|魚|落花生|大豆|乳|ナッツ類|セロリ|マスタード|ごま|亜硫酸塩|ルピナス|軟体動物|アルコール|豚肉',
  ko: '글루텐|갑각류|달걀|생선|땅콩|대두|우유|견과류|셀러리|겨자|참깨|아황산염|루핀|연체동물|알코올|돼지고기',
  uk: 'Глютен|Ракоподібні|Яйця|Риба|Арахіс|Соя|Молоко|Горіхи|Селера|Гірчиця|Кунжут|Сульфіти|Люпин|Молюски|Алкоголь|Свинина',
};

export const DIETARY_BY_LOCALE: Record<string, string> = {
  de: 'Halal|Alkoholfrei|Vegan|Vegetarisch',
  ar: 'حلال|خالٍ من الكحول|نباتي صرف|نباتي',
  ru: 'Халяль|Без алкоголя|Веганское|Вегетарианское',
  fa: 'حلال|بدون الکل|وگان|گیاهخواری',
  el: 'Χαλάλ|Χωρίς αλκοόλ|Βίγκαν|Χορτοφαγικό',
  bg: 'Халал|Без алкохол|Веган|Вегетарианско',
  ka: 'ჰალალი|უალკოჰოლო|ვეგანური|ვეგეტარიანული',
  hy: 'Հալալ|Առանց ալկոհոլի|Վեգան|Բուսակերական',
  az: 'Halal|Spirtsiz|Vegan|Vegetarian',
  ku: 'Helal|Bêalkol|Vegan|Vejetaryen',
  fr: 'Halal|Sans alcool|Végan|Végétarien',
  es: 'Halal|Sin alcohol|Vegano|Vegetariano',
  it: 'Halal|Analcolico|Vegano|Vegetariano',
  nl: 'Halal|Alcoholvrij|Veganistisch|Vegetarisch',
  pt: 'Halal|Sem álcool|Vegano|Vegetariano',
  zh: '清真|无酒精|纯素|素食',
  ja: 'ハラール|ノンアルコール|ヴィーガン|ベジタリアン',
  ko: '할랄|무알코올|비건|채식',
  uk: 'Халяль|Без алкоголю|Веганське|Вегетаріанське',
};

export type GuestUiTranslation = {
  itemsAndCategories: string;
  itemCount: string;
  searchPlaceholder: string;
  noSearchResults: string;
  mainMenus: string;
  mainMenusTitle: string;
  switchMenu: string;
  digitalMenu: string;
  searchLabel: string;
  clearSearch: string;
  all: string;
  allCategories: string;
  categories: string;
  noCategoryMatch: string;
  allergenFilters: string;
  allergenFiltersHint: string;
  hideContaining: string;
  hidden: string;
  chefPicks: string;
  chefPick: string;
  chefPicksNote: string;
  noItemsForFilters: string;
  allergensUnverified: string;
  allergensUnverifiedLong: string;
  noDeclaredAllergens: string;
  terms: string;
  ingredients: string;
  caloriesPerServing: string;
  allergens: string;
  allergenDisclaimer: string;
  seeMenu: string;
  seeChefPicks: string;
  continueToMenu: string;
  preparingMenu: string;
  imagePending: string;
  menuLanguage: string;
  close: string;
  menuBeingPrepared: string;
  preparedWith: string;
  address: string;
  openingHours: string;
  phone: string;
  wifi: string;
  today: string;
  openNow: string;
  closedNow: string;
  closedToday: string;
  weekHours: string;
  rateOnGoogle: string;
  callVenue: string;
  getDirections: string;
  venuePhotos: string;
  browseCategories: string;
  advertisement: string;
  easyMenu: string;
  detailedMenu: string;
  allergenFilterActive: string;
  closed: string;
  details: string;
};

export const UI_BY_LOCALE: Record<string, GuestUiTranslation> = {
  de: {
    itemsAndCategories: 'Gerichte: {i} · Kategorien: {c}', itemCount: 'Gerichte: {i}', searchPlaceholder: 'Im Menü {m} suchen…', noSearchResults: 'Keine Treffer für „{q}“.',
    mainMenus: 'Hauptmenüs:', mainMenusTitle: 'Hauptmenüs', switchMenu: 'Menü wechseln', digitalMenu: 'Digitale Speisekarte', searchLabel: 'In der Karte suchen', clearSearch: 'Suche löschen',
    all: 'Alle', allCategories: 'Alle Kategorien', categories: 'Kategorien', noCategoryMatch: 'Keine passende Kategorie.',
    allergenFilters: 'Allergenfilter', allergenFiltersHint: 'Wählen Sie Allergene, die Sie meiden möchten; wir blenden die Gerichte aus.', hideContaining: '— ausblenden', hidden: '— ausgeblendet',
    chefPicks: 'Empfehlungen des Küchenchefs', chefPick: 'Chefempfehlung', chefPicksNote: 'Heute besonders ausgewählt', noItemsForFilters: 'Keine Gerichte passen zu den gewählten Allergenfiltern.',
    allergensUnverified: 'Allergenangaben nicht geprüft', allergensUnverifiedLong: '⚠ Die Allergenangaben zu diesem Gericht wurden noch nicht geprüft. Bitte fragen Sie bei der Bestellung unser Personal.', noDeclaredAllergens: 'Laut Betrieb keine kennzeichnungspflichtigen Allergene.',
    terms: 'Informationen & Bedingungen', ingredients: 'ZUTATEN', caloriesPerServing: 'KALORIEN (PRO PORTION)', allergens: 'ALLERGENE', allergenDisclaimer: 'Allergen- und Ernährungsangaben beruhen auf Angaben des Betriebs. Bei schweren Allergien fragen Sie bitte das Personal.',
    seeMenu: 'Speisekarte ansehen', seeChefPicks: 'Empfehlungen ansehen', continueToMenu: 'Weiter zur Karte', preparingMenu: 'Karte wird vorbereitet…', imagePending: 'Bild folgt', menuLanguage: 'Sprache', close: 'Schließen',
    menuBeingPrepared: 'Die Karte wird noch vorbereitet. Bitte versuchen Sie es gleich noch einmal.', preparedWith: 'Erstellt mit RotaMenu', address: 'Adresse', openingHours: 'Öffnungszeiten', phone: 'Telefon', wifi: 'WLAN',
    today: 'Heute', openNow: 'Jetzt geöffnet', closedNow: 'Jetzt geschlossen', closedToday: 'Heute geschlossen', weekHours: 'Ganze Woche', rateOnGoogle: 'Auf Google bewerten', callVenue: 'Anrufen', getDirections: 'Route', venuePhotos: 'Fotos', browseCategories: 'Kategorien', advertisement: 'Werbung',
    easyMenu: 'Einfache Karte', detailedMenu: 'Volle Karte', allergenFilterActive: 'Allergenfilter aktiv: Einige Gerichte sind ausgeblendet.', closed: 'Geschlossen', details: 'Details',
  },
  ar: {
    itemsAndCategories: 'الأصناف: {i} · الفئات: {c}', itemCount: 'الأصناف: {i}', searchPlaceholder: 'ابحث في قائمة {m}…', noSearchResults: 'لا توجد نتائج لـ «{q}».',
    mainMenus: 'القوائم الرئيسية:', mainMenusTitle: 'القوائم الرئيسية', switchMenu: 'تغيير القائمة', digitalMenu: 'قائمة رقمية', searchLabel: 'ابحث في القائمة', clearSearch: 'مسح البحث',
    all: 'الكل', allCategories: 'كل الفئات', categories: 'الفئات', noCategoryMatch: 'لا توجد فئة مطابقة.',
    allergenFilters: 'مرشحات الحساسية', allergenFiltersHint: 'اختر مسببات الحساسية التي تريد تجنبها وسنخفي الأصناف التي تحتويها.', hideContaining: '— إخفاء ما يحتويه', hidden: '— مخفي',
    chefPicks: 'اختيارات الشيف', chefPick: 'اختيار الشيف', chefPicksNote: 'مختارة خصيصًا لليوم', noItemsForFilters: 'لا توجد أصناف تطابق مرشحات الحساسية المختارة.',
    allergensUnverified: 'معلومات الحساسية غير مؤكدة', allergensUnverifiedLong: '⚠ لم يتم التحقق بعد من معلومات الحساسية لهذا الصنف. يرجى سؤال العاملين عند الطلب.', noDeclaredAllergens: 'بحسب المطعم، لا يحتوي على مسببات حساسية يلزم الإعلان عنها.',
    terms: 'معلومات وشروط', ingredients: 'المكونات', caloriesPerServing: 'السعرات الحرارية (للحصة)', allergens: 'مسببات الحساسية', allergenDisclaimer: 'تستند معلومات الحساسية والنظام الغذائي إلى تصريح المطعم. إذا كانت لديك حساسية شديدة فيرجى سؤال العاملين.',
    seeMenu: 'عرض القائمة', seeChefPicks: 'عرض اختيارات الشيف', continueToMenu: 'المتابعة إلى القائمة', preparingMenu: 'جارٍ تحضير القائمة…', imagePending: 'الصورة قيد الإعداد', menuLanguage: 'لغة القائمة', close: 'إغلاق',
    menuBeingPrepared: 'القائمة قيد الإعداد. يرجى المحاولة بعد قليل.', preparedWith: 'أُعدت بواسطة RotaMenu', address: 'العنوان', openingHours: 'ساعات العمل', phone: 'الهاتف', wifi: 'واي فاي',
    today: 'اليوم', openNow: 'مفتوح الآن', closedNow: 'مغلق الآن', closedToday: 'مغلق اليوم', weekHours: 'الأسبوع كاملًا', rateOnGoogle: 'قيّمنا على Google', callVenue: 'اتصال', getDirections: 'الاتجاهات', venuePhotos: 'صور المكان', browseCategories: 'الفئات', advertisement: 'إعلان',
    easyMenu: 'قائمة مبسطة', detailedMenu: 'القائمة الكاملة', allergenFilterActive: 'مرشح الحساسية مفعّل: بعض الأصناف مخفية.', closed: 'مغلق', details: 'التفاصيل',
  },
  ru: {
    itemsAndCategories: 'Блюд: {i} · Категорий: {c}', itemCount: 'Блюд: {i}', searchPlaceholder: 'Поиск в меню {m}…', noSearchResults: 'Ничего не найдено по запросу «{q}».',
    mainMenus: 'Основные меню:', mainMenusTitle: 'Основные меню', switchMenu: 'Сменить меню', digitalMenu: 'Электронное меню', searchLabel: 'Поиск по меню', clearSearch: 'Очистить поиск',
    all: 'Все', allCategories: 'Все категории', categories: 'Категории', noCategoryMatch: 'Нет подходящей категории.',
    allergenFilters: 'Фильтр аллергенов', allergenFiltersHint: 'Выберите аллергены, которых хотите избежать, и мы скроем такие блюда.', hideContaining: '— скрыть с ним', hidden: '— скрыто',
    chefPicks: 'Выбор шефа', chefPick: 'Выбор шефа', chefPicksNote: 'Специально отобрано на сегодня', noItemsForFilters: 'Нет блюд, подходящих под выбранные фильтры.',
    allergensUnverified: 'Аллергены не проверены', allergensUnverifiedLong: '⚠ Информация об аллергенах этого блюда ещё не проверена. Уточните у персонала при заказе.', noDeclaredAllergens: 'По данным заведения, не содержит аллергенов, подлежащих указанию.',
    terms: 'Информация и условия', ingredients: 'СОСТАВ', caloriesPerServing: 'КАЛОРИИ (НА ПОРЦИЮ)', allergens: 'АЛЛЕРГЕНЫ', allergenDisclaimer: 'Сведения об аллергенах и питании предоставлены заведением. При сильной аллергии обратитесь к персоналу.',
    seeMenu: 'Открыть меню', seeChefPicks: 'Посмотреть выбор шефа', continueToMenu: 'Перейти к меню', preparingMenu: 'Меню готовится…', imagePending: 'Фото скоро появится', menuLanguage: 'Язык меню', close: 'Закрыть',
    menuBeingPrepared: 'Меню ещё готовится. Попробуйте чуть позже.', preparedWith: 'Сделано в RotaMenu', address: 'Адрес', openingHours: 'Часы работы', phone: 'Телефон', wifi: 'Wi-Fi',
    today: 'Сегодня', openNow: 'Сейчас открыто', closedNow: 'Сейчас закрыто', closedToday: 'Сегодня закрыто', weekHours: 'Вся неделя', rateOnGoogle: 'Оценить в Google', callVenue: 'Позвонить', getDirections: 'Маршрут', venuePhotos: 'Фотографии', browseCategories: 'Категории', advertisement: 'Реклама',
    easyMenu: 'Простое меню', detailedMenu: 'Полное меню', allergenFilterActive: 'Фильтр аллергенов включён: часть блюд скрыта.', closed: 'Закрыто', details: 'Подробнее',
  },
  fa: {
    itemsAndCategories: 'اقلام: {i} · دسته‌ها: {c}', itemCount: 'اقلام: {i}', searchPlaceholder: 'جستجو در منوی {m}…', noSearchResults: 'نتیجه‌ای برای «{q}» یافت نشد.',
    mainMenus: 'منوهای اصلی:', mainMenusTitle: 'منوهای اصلی', switchMenu: 'تغییر منو', digitalMenu: 'منوی دیجیتال', searchLabel: 'جستجو در منو', clearSearch: 'پاک کردن جستجو',
    all: 'همه', allCategories: 'همه دسته‌ها', categories: 'دسته‌ها', noCategoryMatch: 'دسته‌ای یافت نشد.',
    allergenFilters: 'فیلتر حساسیت‌زاها', allergenFiltersHint: 'موادی را که می‌خواهید از آن‌ها پرهیز کنید انتخاب کنید تا اقلام مربوط پنهان شوند.', hideContaining: '— پنهان کردن', hidden: '— پنهان',
    chefPicks: 'انتخاب‌های سرآشپز', chefPick: 'انتخاب سرآشپز', chefPicksNote: 'ویژه امروز', noItemsForFilters: 'هیچ موردی با فیلترهای انتخاب‌شده مطابقت ندارد.',
    allergensUnverified: 'اطلاعات حساسیت تأیید نشده', allergensUnverifiedLong: '⚠ اطلاعات حساسیت‌زای این مورد هنوز تأیید نشده است. لطفاً هنگام سفارش از کارکنان بپرسید.', noDeclaredAllergens: 'به گفته رستوران، حساسیت‌زای نیازمند اعلام ندارد.',
    terms: 'اطلاعات و شرایط', ingredients: 'مواد تشکیل‌دهنده', caloriesPerServing: 'کالری (هر پرس)', allergens: 'حساسیت‌زاها', allergenDisclaimer: 'اطلاعات حساسیت و رژیم غذایی بر اساس اظهار رستوران است. در صورت حساسیت شدید از کارکنان بپرسید.',
    seeMenu: 'مشاهده منو', seeChefPicks: 'دیدن پیشنهادهای سرآشپز', continueToMenu: 'ادامه به منو', preparingMenu: 'منو در حال آماده‌سازی…', imagePending: 'تصویر به‌زودی', menuLanguage: 'زبان منو', close: 'بستن',
    menuBeingPrepared: 'منو هنوز آماده نیست. کمی بعد دوباره امتحان کنید.', preparedWith: 'ساخته‌شده با RotaMenu', address: 'نشانی', openingHours: 'ساعات کاری', phone: 'تلفن', wifi: 'وای‌فای',
    today: 'امروز', openNow: 'اکنون باز است', closedNow: 'اکنون بسته است', closedToday: 'امروز تعطیل', weekHours: 'کل هفته', rateOnGoogle: 'امتیاز در Google', callVenue: 'تماس', getDirections: 'مسیریابی', venuePhotos: 'عکس‌ها', browseCategories: 'دسته‌ها', advertisement: 'تبلیغ',
    easyMenu: 'منوی ساده', detailedMenu: 'منوی کامل', allergenFilterActive: 'فیلتر حساسیت فعال است: برخی اقلام پنهان‌اند.', closed: 'تعطیل', details: 'جزئیات',
  },
  el: {
    itemsAndCategories: 'Πιάτα: {i} · Κατηγορίες: {c}', itemCount: 'Πιάτα: {i}', searchPlaceholder: 'Αναζήτηση στο μενού {m}…', noSearchResults: 'Δεν βρέθηκαν αποτελέσματα για «{q}».',
    mainMenus: 'Κύρια μενού:', mainMenusTitle: 'Κύρια μενού', switchMenu: 'Αλλαγή μενού', digitalMenu: 'Ψηφιακό μενού', searchLabel: 'Αναζήτηση στο μενού', clearSearch: 'Καθαρισμός',
    all: 'Όλα', allCategories: 'Όλες οι κατηγορίες', categories: 'Κατηγορίες', noCategoryMatch: 'Καμία κατηγορία.',
    allergenFilters: 'Φίλτρα αλλεργιογόνων', allergenFiltersHint: 'Επιλέξτε αλλεργιογόνα που θέλετε να αποφύγετε και θα κρύψουμε τα σχετικά πιάτα.', hideContaining: '— απόκρυψη', hidden: '— κρυφό',
    chefPicks: 'Επιλογές του σεφ', chefPick: 'Επιλογή σεφ', chefPicksNote: 'Ειδικά για σήμερα', noItemsForFilters: 'Κανένα πιάτο δεν ταιριάζει με τα φίλτρα.',
    allergensUnverified: 'Αλλεργιογόνα μη επιβεβαιωμένα', allergensUnverifiedLong: '⚠ Τα αλλεργιογόνα αυτού του πιάτου δεν έχουν επιβεβαιωθεί. Ρωτήστε το προσωπικό.', noDeclaredAllergens: 'Κατά δήλωση του καταστήματος, χωρίς αλλεργιογόνα προς δήλωση.',
    terms: 'Πληροφορίες & Όροι', ingredients: 'ΣΥΣΤΑΤΙΚΑ', caloriesPerServing: 'ΘΕΡΜΙΔΕΣ (ΑΝΑ ΜΕΡΙΔΑ)', allergens: 'ΑΛΛΕΡΓΙΟΓΟΝΑ', allergenDisclaimer: 'Οι πληροφορίες βασίζονται στη δήλωση του καταστήματος. Σε σοβαρή αλλεργία ρωτήστε το προσωπικό.',
    seeMenu: 'Δείτε το μενού', seeChefPicks: 'Δείτε τις προτάσεις του σεφ', continueToMenu: 'Συνέχεια στο μενού', preparingMenu: 'Το μενού ετοιμάζεται…', imagePending: 'Η εικόνα έρχεται', menuLanguage: 'Γλώσσα μενού', close: 'Κλείσιμο',
    menuBeingPrepared: 'Το μενού ετοιμάζεται ακόμη. Δοκιμάστε σε λίγο.', preparedWith: 'Φτιάχτηκε με RotaMenu', address: 'Διεύθυνση', openingHours: 'Ωράριο', phone: 'Τηλέφωνο', wifi: 'Wi-Fi',
    today: 'Σήμερα', openNow: 'Ανοιχτά τώρα', closedNow: 'Κλειστά τώρα', closedToday: 'Κλειστά σήμερα', weekHours: 'Όλη η εβδομάδα', rateOnGoogle: 'Αξιολόγηση στο Google', callVenue: 'Κλήση', getDirections: 'Οδηγίες', venuePhotos: 'Φωτογραφίες', browseCategories: 'Κατηγορίες', advertisement: 'Διαφήμιση',
    easyMenu: 'Απλό μενού', detailedMenu: 'Πλήρες μενού', allergenFilterActive: 'Ενεργό φίλτρο αλλεργιογόνων: κάποια πιάτα είναι κρυφά.', closed: 'Κλειστά', details: 'Λεπτομέρειες',
  },
  bg: {
    itemsAndCategories: 'Ястия: {i} · Категории: {c}', itemCount: 'Ястия: {i}', searchPlaceholder: 'Търсене в меню {m}…', noSearchResults: 'Няма резултати за „{q}“.',
    mainMenus: 'Основни менюта:', mainMenusTitle: 'Основни менюта', switchMenu: 'Смяна на менюто', digitalMenu: 'Дигитално меню', searchLabel: 'Търсене в менюто', clearSearch: 'Изчистване',
    all: 'Всички', allCategories: 'Всички категории', categories: 'Категории', noCategoryMatch: 'Няма такава категория.',
    allergenFilters: 'Филтри за алергени', allergenFiltersHint: 'Изберете алергените, които избягвате, и ще скрием тези ястия.', hideContaining: '— скрий', hidden: '— скрито',
    chefPicks: 'Избор на готвача', chefPick: 'Избор на готвача', chefPicksNote: 'Специално подбрано за днес', noItemsForFilters: 'Няма ястия за избраните филтри.',
    allergensUnverified: 'Алергените не са потвърдени', allergensUnverifiedLong: '⚠ Информацията за алергени на това ястие още не е потвърдена. Попитайте персонала.', noDeclaredAllergens: 'Според заведението не съдържа алергени, подлежащи на обявяване.',
    terms: 'Информация и условия', ingredients: 'СЪСТАВКИ', caloriesPerServing: 'КАЛОРИИ (НА ПОРЦИЯ)', allergens: 'АЛЕРГЕНИ', allergenDisclaimer: 'Информацията се основава на декларация на заведението. При тежка алергия попитайте персонала.',
    seeMenu: 'Вижте менюто', seeChefPicks: 'Вижте избора на готвача', continueToMenu: 'Към менюто', preparingMenu: 'Менюто се подготвя…', imagePending: 'Снимката предстои', menuLanguage: 'Език на менюто', close: 'Затвори',
    menuBeingPrepared: 'Менюто още се подготвя. Опитайте след малко.', preparedWith: 'Направено с RotaMenu', address: 'Адрес', openingHours: 'Работно време', phone: 'Телефон', wifi: 'Wi-Fi',
    today: 'Днес', openNow: 'Отворено сега', closedNow: 'Затворено сега', closedToday: 'Затворено днес', weekHours: 'Цялата седмица', rateOnGoogle: 'Оценете в Google', callVenue: 'Обаждане', getDirections: 'Упътване', venuePhotos: 'Снимки', browseCategories: 'Категории', advertisement: 'Реклама',
    easyMenu: 'Лесно меню', detailedMenu: 'Пълно меню', allergenFilterActive: 'Филтърът за алергени е включен: някои ястия са скрити.', closed: 'Затворено', details: 'Подробности',
  },
  ka: {
    itemsAndCategories: 'კერძები: {i} · კატეგორიები: {c}', itemCount: 'კერძები: {i}', searchPlaceholder: 'ძებნა მენიუში {m}…', noSearchResults: '„{q}“ ვერ მოიძებნა.',
    mainMenus: 'მთავარი მენიუები:', mainMenusTitle: 'მთავარი მენიუები', switchMenu: 'მენიუს შეცვლა', digitalMenu: 'ციფრული მენიუ', searchLabel: 'ძებნა მენიუში', clearSearch: 'გასუფთავება',
    all: 'ყველა', allCategories: 'ყველა კატეგორია', categories: 'კატეგორიები', noCategoryMatch: 'კატეგორია ვერ მოიძებნა.',
    allergenFilters: 'ალერგენების ფილტრი', allergenFiltersHint: 'აირჩიეთ ალერგენები, რომლებსაც ერიდებით, და შესაბამის კერძებს დავმალავთ.', hideContaining: '— დამალვა', hidden: '— დამალულია',
    chefPicks: 'შეფის რჩეული', chefPick: 'შეფის არჩევანი', chefPicksNote: 'დღეისთვის შერჩეული', noItemsForFilters: 'არჩეულ ფილტრებს კერძი არ შეესაბამება.',
    allergensUnverified: 'ალერგენები დაუდასტურებელია', allergensUnverifiedLong: '⚠ ამ კერძის ალერგენების ინფორმაცია ჯერ არ არის დადასტურებული. ჰკითხეთ პერსონალს.', noDeclaredAllergens: 'დაწესებულების განცხადებით, საჭიროდ დასასახელებელ ალერგენებს არ შეიცავს.',
    terms: 'ინფორმაცია და პირობები', ingredients: 'ინგრედიენტები', caloriesPerServing: 'კალორია (პორციაზე)', allergens: 'ალერგენები', allergenDisclaimer: 'ინფორმაცია ეფუძნება დაწესებულების განცხადებას. მძიმე ალერგიისას ჰკითხეთ პერსონალს.',
    seeMenu: 'მენიუს ნახვა', seeChefPicks: 'შეფის რჩევების ნახვა', continueToMenu: 'მენიუზე გადასვლა', preparingMenu: 'მენიუ მზადდება…', imagePending: 'ფოტო მალე დაემატება', menuLanguage: 'მენიუს ენა', close: 'დახურვა',
    menuBeingPrepared: 'მენიუ ჯერ მზადდება. სცადეთ ცოტა ხანში.', preparedWith: 'შექმნილია RotaMenu-ით', address: 'მისამართი', openingHours: 'სამუშაო საათები', phone: 'ტელეფონი', wifi: 'Wi-Fi',
    today: 'დღეს', openNow: 'ახლა ღიაა', closedNow: 'ახლა დაკეტილია', closedToday: 'დღეს დაკეტილია', weekHours: 'მთელი კვირა', rateOnGoogle: 'შეგვაფასეთ Google-ში', callVenue: 'დარეკვა', getDirections: 'მარშრუტი', venuePhotos: 'ფოტოები', browseCategories: 'კატეგორიები', advertisement: 'რეკლამა',
    easyMenu: 'მარტივი მენიუ', detailedMenu: 'სრული მენიუ', allergenFilterActive: 'ალერგენების ფილტრი ჩართულია: ზოგი კერძი დამალულია.', closed: 'დაკეტილია', details: 'დეტალები',
  },
  hy: {
    itemsAndCategories: 'Ուտեստներ՝ {i} · Բաժիններ՝ {c}', itemCount: 'Ուտեստներ՝ {i}', searchPlaceholder: 'Որոնել {m} մենյուում…', noSearchResults: '«{q}» հարցմամբ ոչինչ չգտնվեց։',
    mainMenus: 'Հիմնական մենյուներ՝', mainMenusTitle: 'Հիմնական մենյուներ', switchMenu: 'Փոխել մենյուն', digitalMenu: 'Թվային մենյու', searchLabel: 'Որոնել մենյուում', clearSearch: 'Մաքրել',
    all: 'Բոլորը', allCategories: 'Բոլոր բաժինները', categories: 'Բաժիններ', noCategoryMatch: 'Բաժին չի գտնվել։',
    allergenFilters: 'Ալերգենների զտիչ', allergenFiltersHint: 'Ընտրեք ալերգենները, որոնցից խուսափում եք, և մենք կթաքցնենք այդ ուտեստները։', hideContaining: '— թաքցնել', hidden: '— թաքցված',
    chefPicks: 'Խոհարարի ընտրանին', chefPick: 'Խոհարարի ընտրությունը', chefPicksNote: 'Ընտրված այսօրվա համար', noItemsForFilters: 'Ընտրված զտիչներին համապատասխան ուտեստ չկա։',
    allergensUnverified: 'Ալերգենները հաստատված չեն', allergensUnverifiedLong: '⚠ Այս ուտեստի ալերգենների տվյալները դեռ հաստատված չեն։ Հարցրեք անձնակազմին։', noDeclaredAllergens: 'Ըստ հաստատության՝ նշման ենթակա ալերգեններ չի պարունակում։',
    terms: 'Տեղեկություն և պայմաններ', ingredients: 'ԲԱՂԱԴՐՈՒԹՅՈՒՆ', caloriesPerServing: 'ԿԱԼՈՐԻԱ (ՉԱՓԱԲԱԺՆՈՒՄ)', allergens: 'ԱԼԵՐԳԵՆՆԵՐ', allergenDisclaimer: 'Տվյալները հիմնված են հաստատության հայտարարության վրա։ Ծանր ալերգիայի դեպքում հարցրեք անձնակազմին։',
    seeMenu: 'Դիտել մենյուն', seeChefPicks: 'Դիտել խոհարարի առաջարկները', continueToMenu: 'Անցնել մենյուին', preparingMenu: 'Մենյուն պատրաստվում է…', imagePending: 'Նկարը շուտով', menuLanguage: 'Մենյուի լեզուն', close: 'Փակել',
    menuBeingPrepared: 'Մենյուն դեռ պատրաստվում է։ Փորձեք քիչ հետո։', preparedWith: 'Ստեղծված է RotaMenu-ով', address: 'Հասցե', openingHours: 'Աշխատանքային ժամեր', phone: 'Հեռախոս', wifi: 'Wi-Fi',
    today: 'Այսօր', openNow: 'Հիմա բաց է', closedNow: 'Հիմա փակ է', closedToday: 'Այսօր փակ է', weekHours: 'Ամբողջ շաբաթը', rateOnGoogle: 'Գնահատել Google-ում', callVenue: 'Զանգել', getDirections: 'Ուղեցույց', venuePhotos: 'Լուսանկարներ', browseCategories: 'Բաժիններ', advertisement: 'Գովազդ',
    easyMenu: 'Պարզ մենյու', detailedMenu: 'Լրիվ մենյու', allergenFilterActive: 'Ալերգենների զտիչը միացված է․ որոշ ուտեստներ թաքցված են։', closed: 'Փակ է', details: 'Մանրամասներ',
  },
  az: {
    itemsAndCategories: 'Məhsul: {i} · Kateqoriya: {c}', itemCount: 'Məhsul: {i}', searchPlaceholder: '{m} menyusunda axtar…', noSearchResults: '“{q}” üçün nəticə tapılmadı.',
    mainMenus: 'Əsas menyular:', mainMenusTitle: 'Əsas menyular', switchMenu: 'Menyunu dəyiş', digitalMenu: 'Rəqəmsal menyu', searchLabel: 'Menyuda axtar', clearSearch: 'Axtarışı təmizlə',
    all: 'Hamısı', allCategories: 'Bütün kateqoriyalar', categories: 'Kateqoriyalar', noCategoryMatch: 'Uyğun kateqoriya yoxdur.',
    allergenFilters: 'Allergen filtrləri', allergenFiltersHint: 'Qaçınmaq istədiyiniz allergenləri seçin, həmin məhsulları gizlədək.', hideContaining: '— olanları gizlət', hidden: '— gizli',
    chefPicks: 'Aşpazın seçimləri', chefPick: 'Aşpazın seçimi', chefPicksNote: 'Bu gün üçün seçildi', noItemsForFilters: 'Seçilmiş filtrlərə uyğun məhsul yoxdur.',
    allergensUnverified: 'Allergen məlumatı təsdiqlənməyib', allergensUnverifiedLong: '⚠ Bu məhsulun allergen məlumatı hələ təsdiqlənməyib. Sifariş zamanı işçilərdən soruşun.', noDeclaredAllergens: 'Müəssisənin bəyanına görə bildirilməli allergen yoxdur.',
    terms: 'Məlumat və şərtlər', ingredients: 'TƏRKİBİ', caloriesPerServing: 'KALORİ (PORSİYA)', allergens: 'ALLERGENLƏR', allergenDisclaimer: 'Məlumatlar müəssisənin bəyanına əsaslanır. Ağır allergiyanız varsa işçilərdən soruşun.',
    seeMenu: 'Menyuya bax', seeChefPicks: 'Aşpazın tövsiyələrinə bax', continueToMenu: 'Menyuya keç', preparingMenu: 'Menyu hazırlanır…', imagePending: 'Şəkil hazırlanır', menuLanguage: 'Menyu dili', close: 'Bağla',
    menuBeingPrepared: 'Menyu hələ hazırlanır. Bir azdan yenidən yoxlayın.', preparedWith: 'RotaMenu ilə hazırlanıb', address: 'Ünvan', openingHours: 'İş saatları', phone: 'Telefon', wifi: 'Wi-Fi',
    today: 'Bu gün', openNow: 'İndi açıqdır', closedNow: 'İndi bağlıdır', closedToday: 'Bu gün bağlıdır', weekHours: 'Bütün həftə', rateOnGoogle: 'Google-da qiymətləndir', callVenue: 'Zəng et', getDirections: 'Yol göstər', venuePhotos: 'Fotolar', browseCategories: 'Kateqoriyalar', advertisement: 'Reklam',
    easyMenu: 'Sadə menyu', detailedMenu: 'Ətraflı menyu', allergenFilterActive: 'Allergen filtri açıqdır: bəzi məhsullar gizlidir.', closed: 'Bağlıdır', details: 'Ətraflı',
  },
  ku: {
    itemsAndCategories: 'Xwarin: {i} · Kategorî: {c}', itemCount: 'Xwarin: {i}', searchPlaceholder: 'Di menuya {m} de bigere…', noSearchResults: 'Ji bo “{q}” encam nehat dîtin.',
    mainMenus: 'Menuyên sereke:', mainMenusTitle: 'Menuyên sereke', switchMenu: 'Menuyê biguherîne', digitalMenu: 'Menuya dîjîtal', searchLabel: 'Di menuyê de bigere', clearSearch: 'Lêgerînê paqij bike',
    all: 'Hemû', allCategories: 'Hemû kategorî', categories: 'Kategorî', noCategoryMatch: 'Kategorî nehat dîtin.',
    allergenFilters: 'Parzûnên alerjenê', allergenFiltersHint: 'Alerjenên ku hûn jê dûr disekinin hilbijêrin, em ê wan xwarinan veşêrin.', hideContaining: '— veşêre', hidden: '— veşartî',
    chefPicks: 'Hilbijartinên aşpêj', chefPick: 'Hilbijartina aşpêj', chefPicksNote: 'Ji bo îro hatiye hilbijartin', noItemsForFilters: 'Li gorî parzûnan xwarin tune.',
    allergensUnverified: 'Agahiya alerjenê nehatiye piştrastkirin', allergensUnverifiedLong: '⚠ Agahiya alerjenê ya vê xwarinê hîn nehatiye piştrastkirin. Ji karmendan bipirsin.', noDeclaredAllergens: 'Li gorî xwaringehê alerjenên ku divê bên ragihandin tune.',
    terms: 'Agahî û merc', ingredients: 'PÊKHATE', caloriesPerServing: 'KALORÎ (POSÎYON)', allergens: 'ALERJEN', allergenDisclaimer: 'Agahî li ser daxuyaniya xwaringehê ne. Heke alerjiya we giran be ji karmendan bipirsin.',
    seeMenu: 'Menuyê bibîne', seeChefPicks: 'Pêşniyarên aşpêj bibîne', continueToMenu: 'Biçe menuyê', preparingMenu: 'Menu tê amadekirin…', imagePending: 'Wêne tê amadekirin', menuLanguage: 'Zimanê menuyê', close: 'Bigire',
    menuBeingPrepared: 'Menu hîn tê amadekirin. Piştî demekê dîsa biceribînin.', preparedWith: 'Bi RotaMenu hatiye çêkirin', address: 'Navnîşan', openingHours: 'Saetên xebatê', phone: 'Telefon', wifi: 'Wi-Fi',
    today: 'Îro', openNow: 'Niha vekirî ye', closedNow: 'Niha girtî ye', closedToday: 'Îro girtî ye', weekHours: 'Tevahiya hefteyê', rateOnGoogle: 'Li Google binirxîne', callVenue: 'Telefon bike', getDirections: 'Rê nîşan bide', venuePhotos: 'Wêne', browseCategories: 'Kategorî', advertisement: 'Reklam',
    easyMenu: 'Menuya hêsan', detailedMenu: 'Menuya tevahî', allergenFilterActive: 'Parzûna alerjenê vekirî ye: hin xwarin veşartî ne.', closed: 'Girtî', details: 'Hûrgulî',
  },
  fr: {
    itemsAndCategories: 'Plats : {i} · Catégories : {c}', itemCount: 'Plats : {i}', searchPlaceholder: 'Rechercher dans le menu {m}…', noSearchResults: 'Aucun résultat pour « {q} ».',
    mainMenus: 'Menus principaux :', mainMenusTitle: 'Menus principaux', switchMenu: 'Changer de menu', digitalMenu: 'Menu numérique', searchLabel: 'Rechercher dans le menu', clearSearch: 'Effacer la recherche',
    all: 'Tout', allCategories: 'Toutes les catégories', categories: 'Catégories', noCategoryMatch: 'Aucune catégorie correspondante.',
    allergenFilters: 'Filtres allergènes', allergenFiltersHint: 'Choisissez les allergènes à éviter ; nous masquerons les plats concernés.', hideContaining: '— masquer', hidden: '— masqué',
    chefPicks: 'Les choix du chef', chefPick: 'Choix du chef', chefPicksNote: 'Sélectionnés pour aujourd’hui', noItemsForFilters: 'Aucun plat ne correspond aux filtres choisis.',
    allergensUnverified: 'Allergènes non vérifiés', allergensUnverifiedLong: '⚠ Les allergènes de ce plat n’ont pas encore été vérifiés. Demandez au personnel lors de la commande.', noDeclaredAllergens: 'Selon l’établissement, aucun allergène à déclaration obligatoire.',
    terms: 'Informations et conditions', ingredients: 'INGRÉDIENTS', caloriesPerServing: 'CALORIES (PAR PORTION)', allergens: 'ALLERGÈNES', allergenDisclaimer: 'Les informations reposent sur la déclaration de l’établissement. En cas d’allergie sévère, demandez au personnel.',
    seeMenu: 'Voir le menu', seeChefPicks: 'Voir les suggestions du chef', continueToMenu: 'Continuer vers le menu', preparingMenu: 'Menu en préparation…', imagePending: 'Image à venir', menuLanguage: 'Langue du menu', close: 'Fermer',
    menuBeingPrepared: 'Le menu est encore en préparation. Réessayez bientôt.', preparedWith: 'Créé avec RotaMenu', address: 'Adresse', openingHours: 'Horaires', phone: 'Téléphone', wifi: 'Wi-Fi',
    today: 'Aujourd’hui', openNow: 'Ouvert', closedNow: 'Fermé', closedToday: 'Fermé aujourd’hui', weekHours: 'Toute la semaine', rateOnGoogle: 'Noter sur Google', callVenue: 'Appeler', getDirections: 'Itinéraire', venuePhotos: 'Photos', browseCategories: 'Catégories', advertisement: 'Publicité',
    easyMenu: 'Menu simple', detailedMenu: 'Menu complet', allergenFilterActive: 'Filtre allergènes actif : certains plats sont masqués.', closed: 'Fermé', details: 'Détails',
  },
  es: {
    itemsAndCategories: 'Platos: {i} · Categorías: {c}', itemCount: 'Platos: {i}', searchPlaceholder: 'Buscar en el menú {m}…', noSearchResults: 'Sin resultados para «{q}».',
    mainMenus: 'Menús principales:', mainMenusTitle: 'Menús principales', switchMenu: 'Cambiar de menú', digitalMenu: 'Menú digital', searchLabel: 'Buscar en el menú', clearSearch: 'Borrar búsqueda',
    all: 'Todo', allCategories: 'Todas las categorías', categories: 'Categorías', noCategoryMatch: 'No hay categorías que coincidan.',
    allergenFilters: 'Filtros de alérgenos', allergenFiltersHint: 'Elige los alérgenos que quieres evitar y ocultaremos esos platos.', hideContaining: '— ocultar', hidden: '— oculto',
    chefPicks: 'Selección del chef', chefPick: 'Elección del chef', chefPicksNote: 'Seleccionado para hoy', noItemsForFilters: 'Ningún plato coincide con los filtros elegidos.',
    allergensUnverified: 'Alérgenos sin verificar', allergensUnverifiedLong: '⚠ La información de alérgenos de este plato aún no está verificada. Consulte al personal al pedir.', noDeclaredAllergens: 'Según el establecimiento, no contiene alérgenos de declaración obligatoria.',
    terms: 'Información y condiciones', ingredients: 'INGREDIENTES', caloriesPerServing: 'CALORÍAS (POR RACIÓN)', allergens: 'ALÉRGENOS', allergenDisclaimer: 'La información se basa en la declaración del establecimiento. Si tiene una alergia grave, consulte al personal.',
    seeMenu: 'Ver el menú', seeChefPicks: 'Ver las sugerencias del chef', continueToMenu: 'Continuar al menú', preparingMenu: 'Preparando el menú…', imagePending: 'Imagen en preparación', menuLanguage: 'Idioma del menú', close: 'Cerrar',
    menuBeingPrepared: 'El menú aún se está preparando. Inténtelo en un momento.', preparedWith: 'Creado con RotaMenu', address: 'Dirección', openingHours: 'Horario', phone: 'Teléfono', wifi: 'Wi-Fi',
    today: 'Hoy', openNow: 'Abierto ahora', closedNow: 'Cerrado ahora', closedToday: 'Cerrado hoy', weekHours: 'Toda la semana', rateOnGoogle: 'Valorar en Google', callVenue: 'Llamar', getDirections: 'Cómo llegar', venuePhotos: 'Fotos', browseCategories: 'Categorías', advertisement: 'Publicidad',
    easyMenu: 'Menú sencillo', detailedMenu: 'Menú completo', allergenFilterActive: 'Filtro de alérgenos activo: algunos platos están ocultos.', closed: 'Cerrado', details: 'Detalles',
  },
  it: {
    itemsAndCategories: 'Piatti: {i} · Categorie: {c}', itemCount: 'Piatti: {i}', searchPlaceholder: 'Cerca nel menu {m}…', noSearchResults: 'Nessun risultato per «{q}».',
    mainMenus: 'Menu principali:', mainMenusTitle: 'Menu principali', switchMenu: 'Cambia menu', digitalMenu: 'Menu digitale', searchLabel: 'Cerca nel menu', clearSearch: 'Cancella ricerca',
    all: 'Tutto', allCategories: 'Tutte le categorie', categories: 'Categorie', noCategoryMatch: 'Nessuna categoria corrispondente.',
    allergenFilters: 'Filtri allergeni', allergenFiltersHint: 'Scegli gli allergeni da evitare e nasconderemo i piatti che li contengono.', hideContaining: '— nascondi', hidden: '— nascosto',
    chefPicks: 'Le scelte dello chef', chefPick: 'Scelta dello chef', chefPicksNote: 'Selezionati per oggi', noItemsForFilters: 'Nessun piatto corrisponde ai filtri scelti.',
    allergensUnverified: 'Allergeni non verificati', allergensUnverifiedLong: '⚠ Le informazioni sugli allergeni di questo piatto non sono ancora verificate. Chiedi al personale.', noDeclaredAllergens: 'Secondo il locale, non contiene allergeni da dichiarare.',
    terms: 'Informazioni e condizioni', ingredients: 'INGREDIENTI', caloriesPerServing: 'CALORIE (PER PORZIONE)', allergens: 'ALLERGENI', allergenDisclaimer: 'Le informazioni si basano sulla dichiarazione del locale. In caso di allergia grave chiedi al personale.',
    seeMenu: 'Vedi il menu', seeChefPicks: 'Vedi i consigli dello chef', continueToMenu: 'Continua al menu', preparingMenu: 'Menu in preparazione…', imagePending: 'Immagine in arrivo', menuLanguage: 'Lingua del menu', close: 'Chiudi',
    menuBeingPrepared: 'Il menu è ancora in preparazione. Riprova tra poco.', preparedWith: 'Creato con RotaMenu', address: 'Indirizzo', openingHours: 'Orari', phone: 'Telefono', wifi: 'Wi-Fi',
    today: 'Oggi', openNow: 'Aperto ora', closedNow: 'Chiuso ora', closedToday: 'Chiuso oggi', weekHours: 'Tutta la settimana', rateOnGoogle: 'Valuta su Google', callVenue: 'Chiama', getDirections: 'Indicazioni', venuePhotos: 'Foto', browseCategories: 'Categorie', advertisement: 'Pubblicità',
    easyMenu: 'Menu semplice', detailedMenu: 'Menu completo', allergenFilterActive: 'Filtro allergeni attivo: alcuni piatti sono nascosti.', closed: 'Chiuso', details: 'Dettagli',
  },
  nl: {
    itemsAndCategories: 'Gerechten: {i} · Categorieën: {c}', itemCount: 'Gerechten: {i}', searchPlaceholder: 'Zoek in menu {m}…', noSearchResults: 'Geen resultaten voor “{q}”.',
    mainMenus: 'Hoofdmenu’s:', mainMenusTitle: 'Hoofdmenu’s', switchMenu: 'Ander menu', digitalMenu: 'Digitale menukaart', searchLabel: 'Zoek in de kaart', clearSearch: 'Zoekopdracht wissen',
    all: 'Alles', allCategories: 'Alle categorieën', categories: 'Categorieën', noCategoryMatch: 'Geen passende categorie.',
    allergenFilters: 'Allergenenfilters', allergenFiltersHint: 'Kies de allergenen die u wilt vermijden; wij verbergen die gerechten.', hideContaining: '— verbergen', hidden: '— verborgen',
    chefPicks: 'Keuze van de chef', chefPick: 'Chefkeuze', chefPicksNote: 'Speciaal voor vandaag', noItemsForFilters: 'Geen gerechten voor de gekozen filters.',
    allergensUnverified: 'Allergenen niet gecontroleerd', allergensUnverifiedLong: '⚠ De allergeneninformatie van dit gerecht is nog niet gecontroleerd. Vraag het personeel.', noDeclaredAllergens: 'Volgens de zaak geen meldingsplichtige allergenen.',
    terms: 'Informatie & voorwaarden', ingredients: 'INGREDIËNTEN', caloriesPerServing: 'CALORIEËN (PER PORTIE)', allergens: 'ALLERGENEN', allergenDisclaimer: 'De informatie is gebaseerd op opgave van de zaak. Vraag bij een ernstige allergie het personeel.',
    seeMenu: 'Bekijk het menu', seeChefPicks: 'Bekijk de tips van de chef', continueToMenu: 'Verder naar het menu', preparingMenu: 'Menu wordt voorbereid…', imagePending: 'Foto volgt', menuLanguage: 'Menutaal', close: 'Sluiten',
    menuBeingPrepared: 'Het menu wordt nog voorbereid. Probeer het zo weer.', preparedWith: 'Gemaakt met RotaMenu', address: 'Adres', openingHours: 'Openingstijden', phone: 'Telefoon', wifi: 'Wifi',
    today: 'Vandaag', openNow: 'Nu open', closedNow: 'Nu gesloten', closedToday: 'Vandaag gesloten', weekHours: 'Hele week', rateOnGoogle: 'Beoordeel op Google', callVenue: 'Bellen', getDirections: 'Route', venuePhotos: 'Foto’s', browseCategories: 'Categorieën', advertisement: 'Advertentie',
    easyMenu: 'Eenvoudig menu', detailedMenu: 'Volledig menu', allergenFilterActive: 'Allergenenfilter aan: sommige gerechten zijn verborgen.', closed: 'Gesloten', details: 'Details',
  },
  pt: {
    itemsAndCategories: 'Pratos: {i} · Categorias: {c}', itemCount: 'Pratos: {i}', searchPlaceholder: 'Pesquisar no menu {m}…', noSearchResults: 'Sem resultados para “{q}”.',
    mainMenus: 'Menus principais:', mainMenusTitle: 'Menus principais', switchMenu: 'Mudar de menu', digitalMenu: 'Menu digital', searchLabel: 'Pesquisar no menu', clearSearch: 'Limpar pesquisa',
    all: 'Tudo', allCategories: 'Todas as categorias', categories: 'Categorias', noCategoryMatch: 'Nenhuma categoria correspondente.',
    allergenFilters: 'Filtros de alergénios', allergenFiltersHint: 'Escolha os alergénios a evitar e ocultamos esses pratos.', hideContaining: '— ocultar', hidden: '— oculto',
    chefPicks: 'Escolhas do chef', chefPick: 'Escolha do chef', chefPicksNote: 'Selecionado para hoje', noItemsForFilters: 'Nenhum prato corresponde aos filtros.',
    allergensUnverified: 'Alergénios não verificados', allergensUnverifiedLong: '⚠ A informação de alergénios deste prato ainda não foi verificada. Pergunte ao pessoal.', noDeclaredAllergens: 'Segundo o estabelecimento, não contém alergénios de declaração obrigatória.',
    terms: 'Informações e condições', ingredients: 'INGREDIENTES', caloriesPerServing: 'CALORIAS (POR DOSE)', allergens: 'ALERGÉNIOS', allergenDisclaimer: 'A informação baseia-se na declaração do estabelecimento. Em caso de alergia grave, pergunte ao pessoal.',
    seeMenu: 'Ver o menu', seeChefPicks: 'Ver as sugestões do chef', continueToMenu: 'Continuar para o menu', preparingMenu: 'A preparar o menu…', imagePending: 'Imagem em breve', menuLanguage: 'Idioma do menu', close: 'Fechar',
    menuBeingPrepared: 'O menu ainda está a ser preparado. Tente daqui a pouco.', preparedWith: 'Criado com RotaMenu', address: 'Morada', openingHours: 'Horário', phone: 'Telefone', wifi: 'Wi-Fi',
    today: 'Hoje', openNow: 'Aberto agora', closedNow: 'Fechado agora', closedToday: 'Fechado hoje', weekHours: 'Semana inteira', rateOnGoogle: 'Avaliar no Google', callVenue: 'Ligar', getDirections: 'Direções', venuePhotos: 'Fotos', browseCategories: 'Categorias', advertisement: 'Publicidade',
    easyMenu: 'Menu simples', detailedMenu: 'Menu completo', allergenFilterActive: 'Filtro de alergénios ativo: alguns pratos estão ocultos.', closed: 'Fechado', details: 'Detalhes',
  },
  zh: {
    itemsAndCategories: '菜品：{i} · 分类：{c}', itemCount: '菜品：{i}', searchPlaceholder: '在{m}菜单中搜索…', noSearchResults: '未找到“{q}”。',
    mainMenus: '主菜单：', mainMenusTitle: '主菜单', switchMenu: '切换菜单', digitalMenu: '电子菜单', searchLabel: '搜索菜单', clearSearch: '清除搜索',
    all: '全部', allCategories: '所有分类', categories: '分类', noCategoryMatch: '没有匹配的分类。',
    allergenFilters: '过敏原筛选', allergenFiltersHint: '选择需要避开的过敏原，我们会隐藏相关菜品。', hideContaining: '— 隐藏含此项', hidden: '— 已隐藏',
    chefPicks: '主厨推荐', chefPick: '主厨推荐', chefPicksNote: '今日精选', noItemsForFilters: '没有符合所选筛选条件的菜品。',
    allergensUnverified: '过敏原信息未核实', allergensUnverifiedLong: '⚠ 该菜品的过敏原信息尚未核实，点餐时请询问服务员。', noDeclaredAllergens: '据商家声明，不含需标示的过敏原。',
    terms: '须知与条款', ingredients: '配料', caloriesPerServing: '热量（每份）', allergens: '过敏原', allergenDisclaimer: '过敏原和饮食信息以商家声明为准。如有严重过敏，请询问服务员。',
    seeMenu: '查看菜单', seeChefPicks: '查看主厨推荐', continueToMenu: '进入菜单', preparingMenu: '菜单准备中…', imagePending: '图片准备中', menuLanguage: '菜单语言', close: '关闭',
    menuBeingPrepared: '菜单仍在准备中，请稍后再试。', preparedWith: '由 RotaMenu 制作', address: '地址', openingHours: '营业时间', phone: '电话', wifi: 'Wi-Fi',
    today: '今天', openNow: '营业中', closedNow: '已打烊', closedToday: '今日休息', weekHours: '整周时间', rateOnGoogle: '在 Google 评价', callVenue: '拨打电话', getDirections: '路线', venuePhotos: '店内照片', browseCategories: '分类', advertisement: '广告',
    easyMenu: '简易菜单', detailedMenu: '完整菜单', allergenFilterActive: '过敏原筛选已开启：部分菜品已隐藏。', closed: '休息', details: '详情',
  },
  ja: {
    itemsAndCategories: '品数：{i} · カテゴリー：{c}', itemCount: '品数：{i}', searchPlaceholder: '{m}メニューを検索…', noSearchResults: '「{q}」は見つかりませんでした。',
    mainMenus: 'メインメニュー：', mainMenusTitle: 'メインメニュー', switchMenu: 'メニュー切替', digitalMenu: 'デジタルメニュー', searchLabel: 'メニューを検索', clearSearch: '検索を消去',
    all: 'すべて', allCategories: '全カテゴリー', categories: 'カテゴリー', noCategoryMatch: '該当するカテゴリーがありません。',
    allergenFilters: 'アレルゲン絞り込み', allergenFiltersHint: '避けたいアレルゲンを選ぶと、該当する料理を非表示にします。', hideContaining: '— を含む料理を隠す', hidden: '— 非表示',
    chefPicks: 'シェフのおすすめ', chefPick: 'おすすめ', chefPicksNote: '本日の厳選', noItemsForFilters: '条件に合う料理がありません。',
    allergensUnverified: 'アレルゲン情報は未確認', allergensUnverifiedLong: '⚠ この料理のアレルゲン情報は未確認です。ご注文時にスタッフへお尋ねください。', noDeclaredAllergens: '店舗の申告では、表示対象のアレルゲンは含まれません。',
    terms: 'ご案内と条件', ingredients: '原材料', caloriesPerServing: 'カロリー（1人前）', allergens: 'アレルゲン', allergenDisclaimer: '情報は店舗の申告に基づきます。重いアレルギーがある方はスタッフにお尋ねください。',
    seeMenu: 'メニューを見る', seeChefPicks: 'おすすめを見る', continueToMenu: 'メニューへ進む', preparingMenu: 'メニュー準備中…', imagePending: '画像準備中', menuLanguage: '言語', close: '閉じる',
    menuBeingPrepared: 'メニューは準備中です。しばらくしてからお試しください。', preparedWith: 'RotaMenu で作成', address: '住所', openingHours: '営業時間', phone: '電話', wifi: 'Wi-Fi',
    today: '本日', openNow: '営業中', closedNow: '営業時間外', closedToday: '本日定休', weekHours: '週間予定', rateOnGoogle: 'Googleで評価', callVenue: '電話する', getDirections: '道順', venuePhotos: '写真', browseCategories: 'カテゴリー', advertisement: '広告',
    easyMenu: 'かんたんメニュー', detailedMenu: '詳しいメニュー', allergenFilterActive: 'アレルゲン絞り込み中：一部の料理は非表示です。', closed: '定休', details: '詳細',
  },
  ko: {
    itemsAndCategories: '메뉴 {i}개 · 분류 {c}개', itemCount: '메뉴 {i}개', searchPlaceholder: '{m} 메뉴에서 검색…', noSearchResults: '“{q}” 검색 결과가 없습니다.',
    mainMenus: '주요 메뉴:', mainMenusTitle: '주요 메뉴', switchMenu: '메뉴 바꾸기', digitalMenu: '디지털 메뉴', searchLabel: '메뉴 검색', clearSearch: '검색 지우기',
    all: '전체', allCategories: '모든 분류', categories: '분류', noCategoryMatch: '일치하는 분류가 없습니다.',
    allergenFilters: '알레르기 필터', allergenFiltersHint: '피하고 싶은 알레르기 성분을 선택하면 해당 메뉴를 숨겨 드립니다.', hideContaining: '— 포함 메뉴 숨기기', hidden: '— 숨김',
    chefPicks: '셰프 추천', chefPick: '셰프 추천', chefPicksNote: '오늘을 위한 엄선', noItemsForFilters: '선택한 필터에 맞는 메뉴가 없습니다.',
    allergensUnverified: '알레르기 정보 미확인', allergensUnverifiedLong: '⚠ 이 메뉴의 알레르기 정보는 아직 확인되지 않았습니다. 주문 시 직원에게 문의하세요.', noDeclaredAllergens: '매장 안내에 따르면 표시 대상 알레르기 성분이 없습니다.',
    terms: '안내 및 약관', ingredients: '재료', caloriesPerServing: '칼로리(1인분)', allergens: '알레르기 성분', allergenDisclaimer: '알레르기 및 식단 정보는 매장의 안내를 바탕으로 합니다. 심한 알레르기가 있으면 직원에게 문의하세요.',
    seeMenu: '메뉴 보기', seeChefPicks: '셰프 추천 보기', continueToMenu: '메뉴로 이동', preparingMenu: '메뉴 준비 중…', imagePending: '사진 준비 중', menuLanguage: '메뉴 언어', close: '닫기',
    menuBeingPrepared: '메뉴를 아직 준비 중입니다. 잠시 후 다시 시도하세요.', preparedWith: 'RotaMenu로 제작', address: '주소', openingHours: '영업 시간', phone: '전화', wifi: 'Wi-Fi',
    today: '오늘', openNow: '영업 중', closedNow: '영업 종료', closedToday: '오늘 휴무', weekHours: '주간 시간표', rateOnGoogle: 'Google에서 평가', callVenue: '전화', getDirections: '길찾기', venuePhotos: '매장 사진', browseCategories: '분류', advertisement: '광고',
    easyMenu: '간편 메뉴', detailedMenu: '전체 메뉴', allergenFilterActive: '알레르기 필터 사용 중: 일부 메뉴가 숨겨졌습니다.', closed: '휴무', details: '자세히',
  },
  uk: {
    itemsAndCategories: 'Страв: {i} · Категорій: {c}', itemCount: 'Страв: {i}', searchPlaceholder: 'Пошук у меню {m}…', noSearchResults: 'Нічого не знайдено за запитом «{q}».',
    mainMenus: 'Основні меню:', mainMenusTitle: 'Основні меню', switchMenu: 'Змінити меню', digitalMenu: 'Електронне меню', searchLabel: 'Пошук у меню', clearSearch: 'Очистити пошук',
    all: 'Усі', allCategories: 'Усі категорії', categories: 'Категорії', noCategoryMatch: 'Немає відповідної категорії.',
    allergenFilters: 'Фільтр алергенів', allergenFiltersHint: 'Виберіть алергени, яких хочете уникати, і ми приховаємо такі страви.', hideContaining: '— приховати', hidden: '— приховано',
    chefPicks: 'Вибір шефа', chefPick: 'Вибір шефа', chefPicksNote: 'Спеціально на сьогодні', noItemsForFilters: 'Немає страв за вибраними фільтрами.',
    allergensUnverified: 'Алергени не перевірені', allergensUnverifiedLong: '⚠ Інформацію про алергени цієї страви ще не перевірено. Запитайте персонал під час замовлення.', noDeclaredAllergens: 'За даними закладу, не містить алергенів, які треба зазначати.',
    terms: 'Інформація та умови', ingredients: 'СКЛАД', caloriesPerServing: 'КАЛОРІЇ (НА ПОРЦІЮ)', allergens: 'АЛЕРГЕНИ', allergenDisclaimer: 'Відомості надані закладом. У разі сильної алергії зверніться до персоналу.',
    seeMenu: 'Переглянути меню', seeChefPicks: 'Переглянути вибір шефа', continueToMenu: 'Перейти до меню', preparingMenu: 'Меню готується…', imagePending: 'Фото незабаром', menuLanguage: 'Мова меню', close: 'Закрити',
    menuBeingPrepared: 'Меню ще готується. Спробуйте трохи пізніше.', preparedWith: 'Зроблено в RotaMenu', address: 'Адреса', openingHours: 'Години роботи', phone: 'Телефон', wifi: 'Wi-Fi',
    today: 'Сьогодні', openNow: 'Зараз відчинено', closedNow: 'Зараз зачинено', closedToday: 'Сьогодні зачинено', weekHours: 'Увесь тиждень', rateOnGoogle: 'Оцінити в Google', callVenue: 'Подзвонити', getDirections: 'Маршрут', venuePhotos: 'Фотографії', browseCategories: 'Категорії', advertisement: 'Реклама',
    easyMenu: 'Просте меню', detailedMenu: 'Повне меню', allergenFilterActive: 'Фільтр алергенів увімкнено: частину страв приховано.', closed: 'Зачинено', details: 'Докладніше',
  },
};
