import { extraLocales } from './locales/index.js';
import { getLocaleMeta, localeCodes, localeLabelList } from './locale-registry.js';
import { newSeoFeaturePages } from './seo-pages-new.js';
import appScreens from './app-screens.js';
import appScreensCopy from './app-screens-copy.js';

export const DOMAIN = 'https://mamio-baby-tracker.com';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/mamio-breastfeeding-tracker/id6757083259';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.mamio.app';
// Links people tap carry the campaign (agent-ops bin/mklink mamio web site); schema.org keeps the clean URLs.
export const APP_STORE_LINK = 'https://apps.apple.com/app/id6757083259?pt=128310148&ct=web-site&mt=8';
export const GOOGLE_PLAY_LINK = `${GOOGLE_PLAY_URL}&referrer=utm_source%3Dweb%26utm_medium%3Dweb%26utm_campaign%3Dweb-site`;

export const SOCIAL_URLS = [
  'https://www.instagram.com/mamio.official.app/',
  'https://www.youtube.com/@mamio.official',
];

export const screenshotFiles = [
  '01-hero',
  '05-device-top',
  '07-device-top',
  '03-device-top',
  '08-device-top',
  '09-device-bottom',
];

export const locales = {
  en: {
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    assetLocale: 'en-US',
    ogLocale: 'en_US',
    path: '/en/',
    metaTitle: 'Mamio - Baby feeding and care tracker',
    metaDescription:
      'Mamio is a calm, offline baby tracker for breastfeeding, bottles, diapers, sleep, pumping, growth, health records, vaccines, doctor visits, and reminders.',
    nav: {
      features: 'Features',
      screens: 'Screens',
      privacy: 'Privacy',
      pro: 'Mamio Pro',
    },
    hero: {
      eyebrow: 'Offline baby care tracker',
      title: 'Mamio',
      lead: 'A calm way to track feeding, diapers, sleep, pumping, growth, milestones, teeth, health, vaccines, and doctor visits without keeping it all in your head.',
      primaryCta: 'Download on the App Store',
      secondaryCta: 'Explore the screens',
      imageAlt: 'Mamio app home screen showing the next feed, side balance, and recent care events.',
      badges: ['No account', 'Works offline', 'Local data'],
    },
    proof: [
      { value: '3:00 AM', label: 'built for sleepy feeds' },
      { value: '1 timeline', label: 'for the whole day' },
      { value: '0 accounts', label: 'needed to start' },
      { value: '28 languages', label: 'inside the app' },
    ],
    intro: {
      eyebrow: 'Designed for real nights',
      title: 'Log the tiny moments before they become mental clutter.',
      body: 'Mamio started as a focused breastfeeding tracker and grew into a gentle daily companion for baby care. Start a timer, add a missed event, check what happened today, and get back to your baby.',
    },
    features: [
      {
        title: 'Feeding that stays simple',
        body: 'Track breastfeeding by side, bottle amounts, milk source, pumping sessions, and how long it has been since the last feed.',
      },
      {
        title: 'One clear timeline',
        body: 'Breastfeeds, bottles, diapers, solids, sleep, tummy time, and pump records live together in one calm daily view.',
      },
      {
        title: 'Health records in reach',
        body: 'Keep growth, milestones, first words, teeth, symptoms, temperature, medication, vaccines, and doctor visits organized in one place.',
      },
      {
        title: 'Helpful reminders',
        body: 'Set gentle reminders for feeding, medicine, and pumping so your routine does not depend on memory alone.',
      },
      {
        title: 'Patterns without overwhelm',
        body: 'Review recent history, daily summaries, side balance, diaper trends, sleep, pumping, and growth insights at a glance.',
      },
      {
        title: 'Private by design',
        body: 'Mamio works completely offline, requires no account, and stores records locally on your device.',
      },
    ],
    screens: [
      { title: 'Always know what is next', body: 'A quick summary shows the last feed, next side, bottles, diapers, and today at a glance.' },
      { title: 'Every feed and diaper', body: 'One-handed logging for bottles, diapers, sleep, solids, pumping, and breastfeeding.' },
      { title: 'Spot patterns early', body: 'Simple summaries help you understand feeding balance, trends, and routine shifts.' },
      { title: 'Firsts and milestones', body: 'Milestones, growth, vaccines, and doctor notes stay close when you need them.' },
      { title: 'Diaper photo tracking', body: 'Add private photos to concerning diaper changes and review them when talking with a doctor.' },
      { title: 'Tummy time progress', body: 'Track supervised tummy time sessions, positions, daily progress, and age-based goals.' },
    ],
    privacy: {
      eyebrow: 'Your baby data belongs to you',
      title: 'Offline first. No account. No server dependency.',
      body: 'Mamio is made for parents who want practical tracking without turning baby care into a data project. Records stay on your device, and you can export reports when you need to share context with a doctor, consultant, or partner.',
      points: ['Completely offline tracking', 'Local records on your device', 'Report exports for selected date ranges'],
    },
    plans: {
      eyebrow: 'Free to start',
      title: 'Core tracking is free. Pro adds deeper history and reporting.',
      freeTitle: 'Free',
      proTitle: 'Mamio Pro',
      free: [
        'Breastfeeding, bottles, diapers, solids, sleep, and pump logs',
        'Basic growth and health records',
        'Core feeding and pumping reminders',
        'Recent history and 7-day summaries',
      ],
      pro: [
        'Ad-free experience and editable saved events',
        'Detailed statistics with extended ranges',
        'Health and summary PDF reports',
        'Full history, WHO growth percentile insights, and trend analysis',
      ],
    },
    languages: {
      title: 'Made for multilingual families',
      body: 'The app supports {languages}.',
    },
    seoLinks: {
      eyebrow: 'Guides',
      title: 'Explore focused Mamio trackers',
      body: 'Start with the care moment you want to track best, then keep everything connected in one quiet timeline.',
    },
    guides: {
      eyebrow: 'Parent guides',
      title: 'Practical baby care guides',
      body: 'Read calm, useful articles about feeds, diapers, sleep, and health records without turning care into pressure.',
      relatedTitle: 'Related baby care guides',
      relatedBody: 'A few practical reads connected to this tracker.',
      readMore: 'Read guide',
      allGuides: 'View all guides',
    },
    download: {
      eyebrow: 'Get Mamio',
      title: 'Start tracking baby care with Mamio today.',
      body: 'Download Mamio on iOS or Android and keep feeding, diapers, sleep, pumping, growth, health records, and reminders close at hand.',
      cta: 'Download on the App Store',
    },
    ui: {
      blogLabel: 'Guides',
      relatedPosts: 'Keep reading',
      faqHeading: 'Frequently Asked Questions',
      backHome: '← Back to home',
      disclaimer: 'This article is for informational purposes only and does not constitute medical advice.',
      trackerHeading: 'Related Mamio tracker',
      trackerCopy: 'Connect this guide with the matching Mamio page:',
      hubTitle: 'Baby Care Guides | Mamio Blog',
      hubHeading: 'Baby care guides',
      hubDescription: 'Calm, practical guides on newborn feeding, breastfeeding, bottles, diapers, sleep, solids, and baby health records from the Mamio baby tracker.',
      hubIntro: 'Practical, low-pressure reads for tired parents: how to track feeds, diapers, sleep, and health records without turning care into paperwork.',
      fallbackHomes: 'Localized home pages',
      fallbackTrackers: 'Mamio trackers',
      fallbackGuides: 'Baby care guides',
      fallbackLegal: 'Support and legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      support: 'Support',
    },
    footer: {
      tagline: 'Simple. Quiet. Trustworthy.',
      eula: 'Apple standard EULA',
    },
  },
  de: {
    label: 'Deutsch',
    shortLabel: 'DE',
    htmlLang: 'de',
    assetLocale: 'de-DE',
    ogLocale: 'de_DE',
    path: '/de/',
    metaTitle: 'Mamio - Baby-Ernährungs- und Pflegetracker',
    metaDescription:
      'Mamio ist ein ruhiger Offline-Tracker für Stillen, Flasche, Windeln, Schlaf, Abpumpen, Wachstum, Gesundheit, Impfungen, Arztbesuche und Erinnerungen.',
    nav: {
      features: 'Funktionen',
      screens: 'Screens',
      privacy: 'Datenschutz',
      pro: 'Mamio Pro',
    },
    hero: {
      eyebrow: 'Offline Baby-Care-Tracker',
      title: 'Mamio',
      lead: 'Eine ruhige Art, Stillen, Fläschchen, Windeln, Schlaf, Abpumpen, Wachstum, Meilensteine, Zähne, Gesundheit, Impfungen und Arztbesuche festzuhalten.',
      primaryCta: 'Im App Store laden',
      secondaryCta: 'Screens ansehen',
      imageAlt: 'Mamio App-Startbildschirm mit nächster Stillseite, letzter Mahlzeit und heutigen Einträgen.',
      badges: ['Kein Konto', 'Offline nutzbar', 'Lokale Daten'],
    },
    proof: [
      { value: '3:00 Uhr', label: 'für müde Nächte' },
      { value: '1 Timeline', label: 'für den ganzen Tag' },
      { value: '0 Konten', label: 'zum Starten nötig' },
      { value: '28 Sprachen', label: 'in der App' },
    ],
    intro: {
      eyebrow: 'Für echte Nächte gemacht',
      title: 'Halte kleine Momente fest, bevor sie im Kopf herumkreisen.',
      body: 'Mamio begann als fokussierter Stilltracker und wurde zu einem sanften Begleiter für den Babyalltag. Timer starten, verpassten Eintrag ergänzen, den Tag prüfen und wieder beim Baby sein.',
    },
    features: [
      {
        title: 'Füttern bleibt einfach',
        body: 'Tracke Stillen nach Seite, Fläschchenmengen, Milchquelle, Abpumpen und die Zeit seit der letzten Mahlzeit.',
      },
      {
        title: 'Eine klare Timeline',
        body: 'Stillen, Fläschchen, Windeln, Beikost, Schlaf, Tummy Time und Abpumpen erscheinen zusammen in einer ruhigen Tagesansicht.',
      },
      {
        title: 'Gesundheit griffbereit',
        body: 'Wachstum, Meilensteine, erste Wörter, Zähne, Symptome, Temperatur, Medikamente, Impfungen und Arztbesuche bleiben organisiert an einem Ort.',
      },
      {
        title: 'Sanfte Erinnerungen',
        body: 'Erinnerungen für Füttern, Medikamente und Abpumpen helfen, ohne dass alles im Kopf bleiben muss.',
      },
      {
        title: 'Muster ohne Überforderung',
        body: 'Historie, Tagesübersichten, Seitenbalance, Windeltrends, Schlaf, Abpumpen und Wachstum sind schnell erfassbar.',
      },
      {
        title: 'Privat gestaltet',
        body: 'Mamio funktioniert komplett offline, braucht kein Konto und speichert Einträge lokal auf deinem Gerät.',
      },
    ],
    screens: [
      { title: 'Immer wissen, was als Nächstes kommt', body: 'Eine Kurzansicht zeigt letzte Mahlzeit, nächste Seite, Fläschchen, Windeln und den heutigen Tag.' },
      { title: 'Jede Mahlzeit, jede Windel', body: 'Einhand-Logging für Fläschchen, Windeln, Schlaf, Beikost, Abpumpen und Stillen.' },
      { title: 'Muster früh erkennen', body: 'Einfache Zusammenfassungen zeigen Balance, Trends und Veränderungen in der Routine.' },
      { title: 'Erste Male und Meilensteine', body: 'Meilensteine, Wachstum, Impfungen und Arztnotizen bleiben nah, wenn du sie brauchst.' },
      { title: 'Windelfotos privat speichern', body: 'Füge auffälligen Windelwechseln Fotos hinzu und nutze sie bei Bedarf im Arztgespräch.' },
      { title: 'Tummy-Time-Fortschritt', body: 'Tracke beaufsichtigte Tummy-Time-Sessions, Positionen, Tagesfortschritt und altersgerechte Ziele.' },
    ],
    privacy: {
      eyebrow: 'Babydaten gehören dir',
      title: 'Offline zuerst. Kein Konto. Keine Server-Abhängigkeit.',
      body: 'Mamio ist für Eltern gemacht, die praktische Übersicht wollen, ohne Babycare in ein Datenprojekt zu verwandeln. Einträge bleiben auf deinem Gerät, Reports lassen sich bei Bedarf teilen.',
      points: ['Komplett offline nutzbar', 'Lokale Einträge auf deinem Gerät', 'PDF-Reports für gewählte Zeiträume'],
    },
    plans: {
      eyebrow: 'Kostenlos starten',
      title: 'Kernfunktionen sind kostenlos. Pro ergänzt Historie, Analyse und Reports.',
      freeTitle: 'Kostenlos',
      proTitle: 'Mamio Pro',
      free: [
        'Stillen, Fläschchen, Windeln, Beikost, Schlaf und Abpumpen',
        'Basisdaten zu Wachstum und Gesundheit',
        'Grundlegende Fütter- und Abpump-Erinnerungen',
        'Letzte Historie und 7-Tage-Übersichten',
      ],
      pro: [
        'Werbefrei und gespeicherte Einträge bearbeiten',
        'Detaillierte Statistiken mit längeren Zeiträumen',
        'Gesundheits- und Zusammenfassungsreports als PDF',
        'Vollständige Historie, WHO-Perzentile und Trendanalyse',
      ],
    },
    languages: {
      title: 'Für mehrsprachige Familien',
      body: 'Die App unterstützt {languages}.',
    },
    seoLinks: {
      eyebrow: 'Guides',
      title: 'Mamio-Tracker im Detail entdecken',
      body: 'Starte mit dem Pflegemoment, den du am besten tracken möchtest, und halte alles in einer ruhigen Zeitlinie zusammen.',
    },
    guides: {
      eyebrow: 'Elternratgeber',
      title: 'Praktische Babycare-Guides',
      body: 'Lies ruhige, nützliche Artikel zu Mahlzeiten, Windeln, Schlaf und Gesundheitsnotizen, ohne Pflege in Druck zu verwandeln.',
      relatedTitle: 'Passende Babycare-Guides',
      relatedBody: 'Ein paar praktische Artikel, die zu diesem Tracker passen.',
      readMore: 'Guide lesen',
      allGuides: 'Alle Guides ansehen',
    },
    download: {
      eyebrow: 'Mamio laden',
      title: 'Starte heute mit ruhigem Babycare-Tracking.',
      body: 'Lade Mamio für iOS oder Android und halte Füttern, Windeln, Schlaf, Abpumpen, Wachstum, Gesundheitsdaten und Erinnerungen griffbereit.',
      cta: 'Im App Store laden',
    },
    ui: {
      blogLabel: 'Guides',
      relatedPosts: 'Weiterlesen',
      faqHeading: 'Häufige Fragen',
      backHome: '← Zurück zur Startseite',
      disclaimer: 'Dieser Artikel dient nur zu Informationszwecken und ersetzt keinen medizinischen Rat.',
      trackerHeading: 'Passender Mamio-Tracker',
      trackerCopy: 'Diesen Guide mit der passenden Mamio-Seite verbinden:',
      hubTitle: 'Babycare-Guides | Mamio Blog',
      hubHeading: 'Babycare-Guides',
      hubDescription: 'Ruhige, praktische Guides zu Neugeborenen-Mahlzeiten, Stillen, Fläschchen, Windeln, Schlaf, Beikost und Gesundheitsnotizen vom Mamio Baby Tracker.',
      hubIntro: 'Praktische, entspannte Artikel für müde Eltern: wie du Mahlzeiten, Windeln, Schlaf und Gesundheitsnotizen trackst, ohne Pflege in Papierkram zu verwandeln.',
      fallbackHomes: 'Lokalisierte Startseiten',
      fallbackTrackers: 'Mamio-Tracker',
      fallbackGuides: 'Babycare-Guides',
      fallbackLegal: 'Support und Rechtliches',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      support: 'Support',
    },
    footer: {
      tagline: 'Einfach. Ruhig. Vertrauenswürdig.',
      eula: 'Apple Standard-EULA',
    },
  },
  tr: {
    label: 'Türkçe',
    shortLabel: 'TR',
    htmlLang: 'tr',
    assetLocale: 'tr',
    ogLocale: 'tr_TR',
    path: '/tr/',
    metaTitle: 'Mamio - Bebek beslenme ve bakım takip uygulaması',
    metaDescription:
      'Mamio; emzirme, biberon, bez, uyku, sağım, büyüme, sağlık kayıtları, aşılar, doktor ziyaretleri ve hatırlatmalar için sakin, çevrimdışı bebek takip uygulamasıdır.',
    nav: {
      features: 'Özellikler',
      screens: 'Ekranlar',
      privacy: 'Gizlilik',
      pro: 'Mamio Pro',
    },
    hero: {
      eyebrow: 'Çevrimdışı bebek bakım takipçisi',
      title: 'Mamio',
      lead: 'Emzirme, biberon, bez, uyku, sağım, büyüme, gelişim, dişler, sağlık, aşılar ve doktor ziyaretlerini kafanda tutmadan takip etmenin sakin yolu.',
      primaryCta: "App Store'dan indir",
      secondaryCta: 'Ekranlara bak',
      imageAlt: 'Mamio uygulamasında son beslenme, sıradaki taraf ve gün içi kayıtları gösteren ana ekran.',
      badges: ['Hesap yok', 'Çevrimdışı çalışır', 'Yerel veri'],
    },
    proof: [
      { value: '03:00', label: 'uykusuz beslenmeler için' },
      { value: '1 akış', label: 'tüm gün için' },
      { value: '0 hesap', label: 'başlamak için yeterli' },
      { value: '28 dil', label: 'uygulama içinde' },
    ],
    intro: {
      eyebrow: 'Gerçek geceler için tasarlandı',
      title: 'Küçük anları zihinsel yüke dönüşmeden kaydet.',
      body: 'Mamio odaklı bir emzirme takipçisi olarak başladı, sonra bebek bakımının sakin günlük yardımcısına dönüştü. Zamanlayıcıyı başlat, kaçan kaydı ekle, bugünü kontrol et ve bebeğine geri dön.',
    },
    features: [
      {
        title: 'Beslenme takibi sade kalır',
        body: 'Emzirmeyi sağ/sol tarafla, biberon miktarlarını, süt kaynağını, sağımı ve son beslenmeden geçen süreyi takip et.',
      },
      {
        title: 'Tek ve net günlük akış',
        body: 'Emzirme, biberon, bez, ek gıda, uyku, tummy time ve sağım kayıtları sakin bir günlük akışta birlikte görünür.',
      },
      {
        title: 'Sağlık kayıtları elinin altında',
        body: 'Büyüme, gelişim basamakları, ilk kelimeler, dişler, semptom, ateş, ilaç, aşı ve doktor ziyaretlerini tek yerde düzenli tut.',
      },
      {
        title: 'Yumuşak hatırlatmalar',
        body: 'Beslenme, ilaç ve sağım hatırlatmaları rutininin sadece hafızana bağlı kalmasını önler.',
      },
      {
        title: 'Karmaşık olmayan içgörüler',
        body: 'Geçmiş kayıtları, günlük özetleri, taraf dengesini, bez trendlerini, uyku, sağım ve büyüme içgörülerini hızlıca gör.',
      },
      {
        title: 'Gizlilik merkezde',
        body: 'Mamio tamamen çevrimdışı çalışır, hesap istemez ve kayıtları cihazında yerel olarak saklar.',
      },
    ],
    screens: [
      { title: 'Sırada ne var, hep bil', body: 'Hızlı özet son beslenmeyi, sıradaki tarafı, biberonları, bezleri ve bugünü gösterir.' },
      { title: 'Her beslenme, her bez', body: 'Biberon, bez, uyku, ek gıda, sağım ve emzirme için tek elle hızlı kayıt.' },
      { title: 'Rutinleri erken fark et', body: 'Basit özetler beslenme dengesi, trendler ve rutin değişimlerini anlamayı kolaylaştırır.' },
      { title: 'İlkler ve kilometre taşları', body: 'Kilometre taşları, büyüme, aşılar ve doktor notları ihtiyacın olduğunda yanında kalır.' },
      { title: 'Bez fotoğraflarını gizli tut', body: 'Şüpheli bez değişimlerine fotoğraf ekle ve doktorla konuşurken kolayca göster.' },
      { title: 'Tummy time gelişimi', body: 'Gözetimli tummy time seanslarını, pozisyonları, günlük ilerlemeyi ve yaşa göre hedefleri takip et.' },
    ],
    privacy: {
      eyebrow: 'Bebeğinin verisi sana ait',
      title: 'Önce çevrimdışı. Hesap yok. Sunucu bağımlılığı yok.',
      body: 'Mamio, bebek bakımını bir veri projesine çevirmeden pratik takip isteyen ebeveynler için tasarlandı. Kayıtlar cihazında kalır; gerektiğinde doktor, danışman veya partnerinle paylaşmak için rapor dışa aktarabilirsin.',
      points: ['Tamamen çevrimdışı takip', 'Cihazında yerel kayıtlar', 'Seçilen tarih aralıkları için PDF raporlar'],
    },
    plans: {
      eyebrow: 'Başlamak ücretsiz',
      title: 'Temel takip ücretsiz. Pro daha geniş geçmiş, analiz ve rapor ekler.',
      freeTitle: 'Ücretsiz',
      proTitle: 'Mamio Pro',
      free: [
        'Emzirme, biberon, bez, ek gıda, uyku ve sağım kayıtları',
        'Temel büyüme ve sağlık kayıtları',
        'Temel beslenme ve sağım hatırlatmaları',
        'Yakın geçmiş ve 7 günlük özetler',
      ],
      pro: [
        'Reklamsız deneyim ve kayıt düzenleme',
        'Daha uzun aralıklarla detaylı istatistikler',
        'Sağlık ve özet PDF raporları',
        'Tam geçmiş, WHO büyüme persentilleri ve trend analizi',
      ],
    },
    languages: {
      title: 'Çok dilli aileler için',
      body: 'Uygulama şu dilleri destekler: {languages}.',
    },
    seoLinks: {
      eyebrow: 'Rehberler',
      title: 'Mamio takip sayfalarını keşfet',
      body: 'En çok takip etmek istediğin bakım anından başla; kayıtlar tek ve sakin bir günlük akışta birleşsin.',
    },
    guides: {
      eyebrow: 'Ebeveyn rehberleri',
      title: 'Pratik bebek bakım rehberleri',
      body: 'Beslenme, bez, uyku ve sağlık kayıtları hakkında baskı yaratmayan, işe yarar yazıları oku.',
      relatedTitle: 'İlgili bebek bakım rehberleri',
      relatedBody: 'Bu takip sayfasıyla bağlantılı birkaç pratik yazı.',
      readMore: 'Rehberi oku',
      allGuides: 'Tüm rehberleri gör',
    },
    download: {
      eyebrow: 'Mamio indir',
      title: 'Bebek bakımını Mamio ile bugün takip etmeye başla.',
      body: "Mamio'yu iOS veya Android için indir; emzirme, biberon, bez, uyku, sağım, büyüme, sağlık kayıtları ve hatırlatmalar elinin altında kalsın.",
      cta: "App Store'dan indir",
    },
    ui: {
      blogLabel: 'Rehberler',
      relatedPosts: 'Okumaya devam et',
      faqHeading: 'Sık Sorulan Sorular',
      backHome: '← Ana sayfaya dön',
      disclaimer: 'Bu makale yalnızca bilgilendirme amaçlıdır ve tıbbi tavsiyenin yerini tutmaz.',
      trackerHeading: 'İlgili Mamio takip sayfası',
      trackerCopy: 'Bu rehberi ilgili Mamio sayfasıyla bağla:',
      hubTitle: 'Bebek Bakım Rehberleri | Mamio Blog',
      hubHeading: 'Bebek bakım rehberleri',
      hubDescription: 'Mamio bebek takip uygulamasından yenidoğan beslenmesi, emzirme, biberon, bez, uyku, ek gıda ve bebek sağlık kayıtları hakkında sakin, pratik rehberler.',
      hubIntro: 'Yorgun ebeveynler için baskı yaratmayan, pratik yazılar: beslenme, bez, uyku ve sağlık kayıtlarını bakımı evrak işine çevirmeden nasıl takip edersin.',
      fallbackHomes: 'Yerelleştirilmiş ana sayfalar',
      fallbackTrackers: 'Mamio takip sayfaları',
      fallbackGuides: 'Bebek bakım rehberleri',
      fallbackLegal: 'Destek ve yasal sayfalar',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Şartları',
      support: 'Destek',
    },
    footer: {
      tagline: 'Sade. Sakin. Güvenilir.',
      eula: 'Apple standart EULA',
    },
  },
};

const baseLocaleKeys = Object.keys(locales);

for (const code of baseLocaleKeys) {
  const meta = getLocaleMeta(code);
  locales[code].dir = meta.dir;
  locales[code].hreflang = meta.hreflang;
}

for (const [code, data] of Object.entries(extraLocales)) {
  const meta = getLocaleMeta(code);
  locales[code] = {
    label: meta.label,
    shortLabel: meta.shortLabel,
    htmlLang: meta.hreflang,
    hreflang: meta.hreflang,
    ogLocale: meta.ogLocale,
    assetLocale: meta.assetLocale ?? 'en-US',
    dir: meta.dir,
    path: `/${code}/`,
    ...structuredClone(data.home),
  };
}

// "{languages}" in languages.body expands to the full native-name list.
for (const content of Object.values(locales)) {
  content.languages.body = content.languages.body.replace('{languages}', localeLabelList.join(', '));
}

export const seoPageLangs = localeCodes.filter((code) => locales[code]);

export const seoFeaturePages = {
  breastfeeding: {
    image: '05-device-top',
    slugs: {
      en: 'breastfeeding-tracker',
      de: 'still-tracker',
      tr: 'emzirme-takip-uygulamasi',
    },
    locales: {
      en: {
        shortTitle: 'Breastfeeding tracker',
        metaTitle: 'Breastfeeding Tracker App | Mamio',
        metaDescription:
          'Track breastfeeding sessions by side, add missed feeds, review side balance, and keep nursing history offline with Mamio.',
        eyebrow: 'Breastfeeding tracker',
        title: 'Breastfeeding tracking for sleepy, real-life feeds.',
        lead:
          'Mamio helps you start a nursing timer, choose left or right side, add a feed later, and see recent breastfeeding history without turning nights into a spreadsheet.',
        imageAlt: 'Mamio breastfeeding tracker screen with recent feeds and side balance.',
        bullets: ['Left and right side tracking', 'Timers and manual feed entries', 'Recent history and side balance'],
        sections: [
          {
            title: 'Start a feed quickly',
            body: 'Open Mamio, start the timer, and record which side you used. If a feed already happened, add it manually with the time and duration.',
          },
          {
            title: 'Keep side balance visible',
            body: 'Recent entries help you remember the last side and avoid relying on tired memory during night feeds.',
          },
          {
            title: 'Connect feeding with the day',
            body: 'Breastfeeding records sit beside bottles, diapers, sleep, pumping, and notes so the whole routine stays easy to scan.',
          },
        ],
        faq: [
          {
            question: 'Can I add a breastfeeding session after it happened?',
            answer: 'Yes. You can add missed sessions manually and keep the timeline accurate even when you forgot to start a timer.',
          },
          {
            question: 'Does Mamio work without an account?',
            answer: 'Yes. Mamio is offline-first, does not require an account, and keeps baby care records on your device.',
          },
          {
            question: 'Can I track bottles too?',
            answer: 'Yes. Breastfeeding, bottles, pumping, diapers, sleep, solids, and health records can live in the same timeline.',
          },
        ],
      },
      de: {
        shortTitle: 'Still-Tracker',
        metaTitle: 'Still-Tracker App | Mamio',
        metaDescription:
          'Stillsessions nach Seite tracken, verpasste Mahlzeiten ergänzen, Seitenbalance prüfen und die Stillgeschichte offline führen mit Mamio.',
        eyebrow: 'Still-Tracker',
        title: 'Stillen tracken für müde, echte Nächte.',
        lead:
          'Mamio hilft dir, einen Still-Timer zu starten, die linke oder rechte Seite zu wählen, Mahlzeiten nachzutragen und die Stillgeschichte ruhig im Blick zu behalten – ohne die Nacht in eine Tabelle zu verwandeln.',
        imageAlt: 'Mamio Still-Tracker-Screen mit letzten Mahlzeiten und Seitenbalance.',
        bullets: ['Linke und rechte Seite tracken', 'Timer und manuelle Eingaben', 'Letzte Mahlzeiten und Seitenbalance'],
        sections: [
          {
            title: 'Schnell mit dem Stillen starten',
            body: 'Mamio öffnen, Timer starten und die genutzte Seite eingeben. Wenn die Mahlzeit schon stattgefunden hat, kannst du sie manuell mit Uhrzeit und Dauer ergänzen.',
          },
          {
            title: 'Seitenbalance im Blick behalten',
            body: 'Letzte Einträge helfen dir, die Seite vom letzten Mal zu erinnern, ohne dich bei nächtlichen Mahlzeiten auf dein müdes Gedächtnis verlassen zu müssen.',
          },
          {
            title: 'Stillen mit dem Tag verbinden',
            body: 'Stilleinträge liegen neben Fläschchen, Windeln, Schlaf, Abpumpen und Notizen – die gesamte Routine bleibt leicht überschaubar.',
          },
        ],
        faq: [
          {
            question: 'Kann ich eine Stillsession nachträglich eintragen?',
            answer: 'Ja. Du kannst verpasste Sessions manuell ergänzen und die Timeline genau halten, auch wenn du vergessen hast, den Timer zu starten.',
          },
          {
            question: 'Braucht Mamio ein Konto?',
            answer: 'Nein. Mamio ist offline-first, braucht kein Konto und speichert Einträge lokal auf deinem Gerät.',
          },
          {
            question: 'Kann ich auch Fläschchen tracken?',
            answer: 'Ja. Stillen, Fläschchen, Abpumpen, Windeln, Schlaf, Beikost und Gesundheitsdaten können in derselben Timeline geführt werden.',
          },
        ],
      },
      tr: {
        shortTitle: 'Emzirme takip uygulaması',
        metaTitle: 'Emzirme Takip Uygulaması | Mamio',
        metaDescription:
          'Mamio ile emzirme seanslarını sağ/sol tarafla takip et, kaçan kayıtları ekle, taraf dengesini gör ve kayıtları çevrimdışı tut.',
        eyebrow: 'Emzirme takip uygulaması',
        title: 'Uykulu, gerçek hayat emzirmeleri için sade takip.',
        lead:
          'Mamio emzirme zamanlayıcısı başlatmanı, sağ veya sol tarafı seçmeni, kaçan beslenmeyi sonradan eklemeni ve geçmişi sakin bir şekilde görmeni sağlar.',
        imageAlt: 'Mamio emzirme takip ekranında son beslenmeler ve taraf dengesi.',
        bullets: ['Sağ ve sol taraf takibi', 'Zamanlayıcı ve manuel kayıt', 'Yakın geçmiş ve taraf dengesi'],
        sections: [
          {
            title: 'Beslenmeyi hızlı başlat',
            body: 'Mamioyu aç, zamanlayıcıyı başlat ve hangi tarafı kullandığını kaydet. Beslenme daha önce olduysa saat ve süreyle sonradan ekle.',
          },
          {
            title: 'Taraf dengesini görünür tut',
            body: 'Son kayıtlar bir önceki tarafı hatırlamana yardımcı olur; özellikle gece beslenmelerinde hafızana yük bindirmez.',
          },
          {
            title: 'Beslenmeyi günün akışına bağla',
            body: 'Emzirme kayıtları biberon, bez, uyku, sağım ve notlarla aynı günlük akışta durur; tüm rutin hızlıca taranır.',
          },
        ],
        faq: [
          {
            question: 'Emzirmeyi sonradan ekleyebilir miyim?',
            answer: 'Evet. Zamanlayıcı başlatmayı unuttuğunda beslenmeyi manuel ekleyip günlük akışı doğru tutabilirsin.',
          },
          {
            question: 'Mamio hesap olmadan çalışır mı?',
            answer: 'Evet. Mamio çevrimdışı önceliklidir, hesap istemez ve bebek bakım kayıtlarını cihazında tutar.',
          },
          {
            question: 'Biberon takibi de var mı?',
            answer: 'Evet. Emzirme, biberon, sağım, bez, uyku, ek gıda ve sağlık kayıtları aynı zaman çizelgesinde tutulabilir.',
          },
        ],
      },
    },
  },
  feeding: {
    image: '03-device-top',
    slugs: {
      en: 'baby-feeding-tracker',
      de: 'baby-ernaehrungs-tracker',
      tr: 'bebek-beslenme-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Baby feeding tracker',
        metaTitle: 'Baby Feeding Tracker App | Mamio',
        metaDescription:
          'Track breastfeeding, bottles, solids, pumping, and recent feeding history offline with Mamio baby feeding tracker.',
        eyebrow: 'Baby feeding tracker',
        title: 'One calm place for breastfeeds, bottles, solids, and pumping.',
        lead:
          'Mamio keeps feeding records together so you can see what happened today, what came last, and what may be next without juggling notes.',
        imageAlt: 'Mamio baby feeding tracker screen with feeding and daily care records.',
        bullets: ['Breastfeeding and bottle logs', 'Solids and pumping records', 'Daily summaries in one timeline'],
        sections: [
          {
            title: 'Record each feeding type',
            body: 'Track nursing sessions, bottle amounts, milk source, solids, and pumping sessions from the same baby care flow.',
          },
          {
            title: 'See today at a glance',
            body: 'Recent history and daily summaries help you understand feeding rhythm without counting everything in your head.',
          },
          {
            title: 'Share clearer context',
            body: 'When you need to talk with a partner, consultant, or doctor, your recent feeding notes are easier to review.',
          },
        ],
        faq: [
          {
            question: 'Can Mamio track mixed feeding?',
            answer: 'Yes. You can record breastfeeding, bottles, solids, and pumping in one timeline.',
          },
          {
            question: 'Can I use Mamio for newborn feeds?',
            answer: 'Yes. Mamio is designed for quick, one-handed logging during frequent newborn care routines.',
          },
          {
            question: 'Are feeding records stored online?',
            answer: 'No. Mamio is offline-first and keeps records locally on your device.',
          },
        ],
      },
      de: {
        shortTitle: 'Baby-Ernährungs-Tracker',
        metaTitle: 'Baby-Ernährungs-Tracker App | Mamio',
        metaDescription:
          'Stillen, Fläschchen, Beikost, Abpumpen und letzte Mahlzeiten offline in einem Baby-Ernährungs-Tracker führen mit Mamio.',
        eyebrow: 'Baby-Ernährungs-Tracker',
        title: 'Ein ruhiger Platz für Stillen, Fläschchen, Beikost und Abpumpen.',
        lead:
          'Mamio hält Fütterungseinträge zusammen, damit du siehst, was heute passiert ist, was zuletzt war und was als Nächstes kommen könnte – ohne Zettelchaos.',
        imageAlt: 'Mamio Baby-Ernährungs-Tracker-Screen mit Fütterungs- und Tagespflegeeinträgen.',
        bullets: ['Still- und Fläschcheneinträge', 'Beikost und Abpumpprotokolle', 'Tagesübersichten in einer Timeline'],
        sections: [
          {
            title: 'Jeden Fütterungstyp erfassen',
            body: 'Stillsessions, Fläschcenmengen, Milchquelle, Beikost und Abpumpsessions aus demselben Babypflege-Ablauf tracken.',
          },
          {
            title: 'Den Tag auf einen Blick',
            body: 'Letzte Einträge und Tagesübersichten helfen dir, den Fütterungsrhythmus zu verstehen, ohne alles im Kopf zu berechnen.',
          },
          {
            title: 'Klareren Kontext teilen',
            body: 'Wenn du mit Partner, Berater oder Arzt sprechen musst, sind deine letzten Fütterungsnotizen leichter nachzulesen.',
          },
        ],
        faq: [
          {
            question: 'Kann Mamio gemischtes Stillen tracken?',
            answer: 'Ja. Du kannst Stillen, Fläschchen, Beikost und Abpumpen in einer Timeline führen.',
          },
          {
            question: 'Kann ich Mamio für Neugeborenen-Mahlzeiten nutzen?',
            answer: 'Ja. Mamio ist für schnelles, einhändiges Protokollieren bei häufigen Neugeborenenroutinen gebaut.',
          },
          {
            question: 'Werden Fütterungseinträge online gespeichert?',
            answer: 'Nein. Mamio ist offline-first und speichert Einträge lokal auf deinem Gerät.',
          },
        ],
      },
      tr: {
        shortTitle: 'Bebek beslenme takibi',
        metaTitle: 'Bebek Beslenme Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile emzirme, biberon, ek gıda, sağım ve son beslenme geçmişini tek çevrimdışı bebek beslenme takibinde tut.',
        eyebrow: 'Bebek beslenme takibi',
        title: 'Emzirme, biberon, ek gıda ve sağım için tek sakin yer.',
        lead:
          'Mamio beslenme kayıtlarını bir arada tutar; bugün ne oldu, en son ne vardı ve sırada ne olabilir hızlıca görürsün.',
        imageAlt: 'Mamio bebek beslenme takip ekranında beslenme ve günlük bakım kayıtları.',
        bullets: ['Emzirme ve biberon kayıtları', 'Ek gıda ve sağım takibi', 'Tek günlük akışta özetler'],
        sections: [
          {
            title: 'Her beslenme türünü kaydet',
            body: 'Emzirme, biberon miktarı, süt kaynağı, ek gıda ve sağım seanslarını aynı bebek bakım akışından takip et.',
          },
          {
            title: 'Bugünü tek bakışta gör',
            body: 'Yakın geçmiş ve günlük özetler, beslenme ritmini kafanda hesap yapmadan anlamanı kolaylaştırır.',
          },
          {
            title: 'Daha net bağlam paylaş',
            body: 'Partnerinle, danışmanınla veya doktorunla konuşurken yakın beslenme notlarını hızlıca gözden geçirebilirsin.',
          },
        ],
        faq: [
          {
            question: 'Mamio karma beslenme için uygun mu?',
            answer: 'Evet. Emzirme, biberon, ek gıda ve sağım kayıtlarını aynı günlük akışta tutabilirsin.',
          },
          {
            question: 'Yenidoğan beslenmesi için kullanılabilir mi?',
            answer: 'Evet. Mamio sık yenidoğan rutinlerinde hızlı ve tek elle kayıt için tasarlandı.',
          },
          {
            question: 'Beslenme kayıtları internette mi saklanır?',
            answer: 'Hayır. Mamio çevrimdışı önceliklidir ve kayıtları cihazında yerel olarak tutar.',
          },
        ],
      },
    },
  },
  bottleFeeding: {
    image: '03-device-top',
    slugs: {
      en: 'bottle-feeding-tracker',
      de: 'flaeschchen-tracker',
      tr: 'biberon-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Bottle feeding tracker',
        metaTitle: 'Bottle Feeding Tracker App | Mamio',
        metaDescription:
          'Track bottle feeds, amounts, milk source, missed entries, and daily feeding history offline with Mamio.',
        eyebrow: 'Bottle feeding tracker',
        title: 'Track bottle feeds clearly, even on busy days.',
        lead:
          'Mamio helps you record bottle amounts, feeding times, milk source, and notes in the same calm timeline as breastfeeding, pumping, diapers, and sleep.',
        imageAlt: 'Mamio bottle feeding tracker screen with feeding amounts and recent care records.',
        bullets: ['Bottle amounts and times', 'Milk source and notes', 'Feeds beside diapers and sleep'],
        sections: [
          {
            title: 'Record the details that matter',
            body: 'Save the time, amount, and milk source for each bottle so you can answer basic intake questions without searching through messages or paper notes.',
          },
          {
            title: 'Add missed bottles later',
            body: 'If a feed happened before you opened the app, add it manually with the correct time and amount so the day still stays accurate.',
          },
          {
            title: 'Keep bottles connected to the routine',
            body: 'Bottle feeds appear beside nursing, pumping, diapers, sleep, and health notes, making the full day easier to scan.',
          },
        ],
        faq: [
          {
            question: 'Can I track formula and expressed milk bottles?',
            answer: 'Yes. Mamio lets you keep bottle feeds and milk source notes together with the rest of baby care.',
          },
          {
            question: 'Can I add a bottle feed after it happened?',
            answer: 'Yes. You can manually add missed bottle feeds with the right time and amount.',
          },
          {
            question: 'Does bottle tracking work offline?',
            answer: 'Yes. Mamio stores records locally on your device and works without an internet connection.',
          },
        ],
      },
      de: {
        shortTitle: 'Fläschchen-Tracker',
        metaTitle: 'Fläschchen-Tracker App | Mamio',
        metaDescription:
          'Fläschchen, Mengen, Milchquelle, verpasste Einträge und tägliche Fütterungshistorie offline mit Mamio tracken.',
        eyebrow: 'Fläschchen-Tracker',
        title: 'Fläschchen klar tracken, auch an vollen Tagen.',
        lead:
          'Mamio hilft dir, Fläschchenmengen, Zeiten, Milchquelle und Notizen in derselben ruhigen Timeline wie Stillen, Abpumpen, Windeln und Schlaf zu erfassen.',
        imageAlt: 'Mamio Fläschchen-Tracker-Screen mit Trinkmengen und letzten Pflegeeinträgen.',
        bullets: ['Mengen und Uhrzeiten', 'Milchquelle und Notizen', 'Mahlzeiten neben Windeln und Schlaf'],
        sections: [
          {
            title: 'Die wichtigen Details erfassen',
            body: 'Speichere Zeit, Menge und Milchquelle für jedes Fläschchen, damit grundlegende Fragen zur Trinkmenge ohne Zettel oder Chatverlauf beantwortbar bleiben.',
          },
          {
            title: 'Verpasste Fläschchen ergänzen',
            body: 'Wenn eine Mahlzeit schon passiert ist, kannst du sie manuell mit richtiger Uhrzeit und Menge hinzufügen.',
          },
          {
            title: 'Fläschchen mit der Routine verbinden',
            body: 'Fläschcheneinträge stehen neben Stillen, Abpumpen, Windeln, Schlaf und Gesundheitsnotizen, sodass der ganze Tag leichter lesbar wird.',
          },
        ],
        faq: [
          {
            question: 'Kann ich Pre-Nahrung und abgepumpte Milch tracken?',
            answer: 'Ja. Mamio hält Fläschcheneinträge und Notizen zur Milchquelle zusammen mit der restlichen Babypflege.',
          },
          {
            question: 'Kann ich ein Fläschchen nachträglich eintragen?',
            answer: 'Ja. Du kannst verpasste Fläschchen manuell mit Uhrzeit und Menge ergänzen.',
          },
          {
            question: 'Funktioniert Fläschchen-Tracking offline?',
            answer: 'Ja. Mamio speichert Einträge lokal auf deinem Gerät und funktioniert ohne Internet.',
          },
        ],
      },
      tr: {
        shortTitle: 'Biberon takibi',
        metaTitle: 'Biberon Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile biberon beslenmelerini, miktarları, süt kaynağını, kaçan kayıtları ve günlük beslenme geçmişini çevrimdışı takip et.',
        eyebrow: 'Biberon takibi',
        title: 'Yoğun günlerde bile biberonları net takip et.',
        lead:
          'Mamio biberon miktarını, beslenme saatini, süt kaynağını ve notları emzirme, sağım, bez ve uyku ile aynı sakin akışta tutar.',
        imageAlt: 'Mamio biberon takip ekranında beslenme miktarları ve yakın bakım kayıtları.',
        bullets: ['Biberon miktarı ve saati', 'Süt kaynağı ve notlar', 'Bez ve uyku yanında beslenme'],
        sections: [
          {
            title: 'Önemli detayları kaydet',
            body: 'Her biberon için saat, miktar ve süt kaynağını kaydet; günlük alım sorularını not aramadan yanıtlamak kolaylaşsın.',
          },
          {
            title: 'Kaçan biberonu sonradan ekle',
            body: 'Beslenme uygulamayı açmadan önce olduysa doğru saat ve miktarla manuel ekleyebilir, günü doğru tutabilirsin.',
          },
          {
            title: 'Biberonu tüm rutinle birlikte gör',
            body: 'Biberon kayıtları emzirme, sağım, bez, uyku ve sağlık notlarının yanında görünür; tüm gün hızlıca taranır.',
          },
        ],
        faq: [
          {
            question: 'Mama ve sağılmış süt biberonlarını takip edebilir miyim?',
            answer: 'Evet. Mamio biberon kayıtlarını ve süt kaynağı notlarını diğer bakım kayıtlarıyla birlikte tutar.',
          },
          {
            question: 'Biberonu sonradan ekleyebilir miyim?',
            answer: 'Evet. Kaçan biberon beslenmelerini doğru saat ve miktarla manuel ekleyebilirsin.',
          },
          {
            question: 'Biberon takibi çevrimdışı çalışır mı?',
            answer: 'Evet. Mamio kayıtları cihazında yerel olarak saklar ve internet olmadan çalışır.',
          },
        ],
      },
    },
  },
  pumping: {
    image: '06-device-bottom',
    slugs: {
      en: 'pumping-tracker',
      de: 'abpump-tracker',
      tr: 'sagim-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Pumping tracker',
        metaTitle: 'Pumping Tracker App | Mamio',
        metaDescription:
          'Track pumping sessions, duration, output, reminders, and feeding context offline with Mamio.',
        eyebrow: 'Pumping tracker',
        title: 'A simple pumping log that fits around real life.',
        lead:
          'Mamio keeps pumping sessions, output notes, bottle feeds, breastfeeding, and reminders together so your milk routine is easier to follow.',
        imageAlt: 'Mamio pumping tracker screen with pumping records and daily care timeline.',
        bullets: ['Pump session history', 'Output and notes', 'Pumping reminders and feeding context'],
        sections: [
          {
            title: 'Log sessions without fuss',
            body: 'Record when you pumped, how long it lasted, and how much you collected when that information is useful.',
          },
          {
            title: 'Connect pumping with feeds',
            body: 'Pumping makes more sense beside bottles, nursing, and daily care events, especially when different caregivers are involved.',
          },
          {
            title: 'Use reminders gently',
            body: 'Set pumping reminders when you want a nudge, while keeping your records private and available offline.',
          },
        ],
        faq: [
          {
            question: 'Can I track pumping output?',
            answer: 'Yes. You can log pumping sessions with output notes and keep them in your baby care timeline.',
          },
          {
            question: 'Can pumping appear with bottle feeds?',
            answer: 'Yes. Pumping, bottles, breastfeeding, diapers, and sleep can all be reviewed together.',
          },
          {
            question: 'Can Mamio remind me to pump?',
            answer: 'Yes. Mamio supports gentle reminders for pumping and other care routines.',
          },
        ],
      },
      de: {
        shortTitle: 'Abpump-Tracker',
        metaTitle: 'Abpump-Tracker App | Mamio',
        metaDescription:
          'Abpumpsessions, Dauer, Menge, Erinnerungen und Fütterungskontext offline mit Mamio tracken.',
        eyebrow: 'Abpump-Tracker',
        title: 'Ein einfaches Abpump-Protokoll für echten Alltag.',
        lead:
          'Mamio hält Abpumpsessions, Mengen-Notizen, Fläschchen, Stillen und Erinnerungen zusammen, damit deine Milchroutine leichter überschaubar bleibt.',
        imageAlt: 'Mamio Abpump-Tracker-Screen mit Abpump-Einträgen und täglicher Pflegetimeline.',
        bullets: ['Abpump-Historie', 'Mengen und Notizen', 'Erinnerungen und Fütterungskontext'],
        sections: [
          {
            title: 'Sessions unkompliziert erfassen',
            body: 'Halte fest, wann du abgepumpt hast, wie lange es gedauert hat und welche Menge zusammenkam, wenn diese Info hilfreich ist.',
          },
          {
            title: 'Abpumpen mit Mahlzeiten verbinden',
            body: 'Abpumpen ist leichter einzuordnen, wenn es neben Fläschchen, Stillen und den übrigen Pflegeeinträgen steht.',
          },
          {
            title: 'Erinnerungen sanft nutzen',
            body: 'Setze Abpump-Erinnerungen, wenn du einen Hinweis möchtest, während deine Einträge privat und offline verfügbar bleiben.',
          },
        ],
        faq: [
          {
            question: 'Kann ich abgepumpte Menge tracken?',
            answer: 'Ja. Du kannst Abpumpsessions mit Mengen-Notizen erfassen und in der Babypflege-Timeline behalten.',
          },
          {
            question: 'Erscheint Abpumpen neben Fläschchen?',
            answer: 'Ja. Abpumpen, Fläschchen, Stillen, Windeln und Schlaf können zusammen geprüft werden.',
          },
          {
            question: 'Kann Mamio mich ans Abpumpen erinnern?',
            answer: 'Ja. Mamio unterstützt sanfte Erinnerungen für Abpumpen und andere Pflegeroutinen.',
          },
        ],
      },
      tr: {
        shortTitle: 'Sağım takibi',
        metaTitle: 'Sağım Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile sağım seanslarını, süreyi, miktarı, hatırlatmaları ve beslenme bağlamını çevrimdışı takip et.',
        eyebrow: 'Sağım takibi',
        title: 'Gerçek hayata uyan sade sağım günlüğü.',
        lead:
          'Mamio sağım seanslarını, miktar notlarını, biberonları, emzirmeyi ve hatırlatmaları bir arada tutar; süt rutinin daha kolay izlenir.',
        imageAlt: 'Mamio sağım takip ekranında sağım kayıtları ve günlük bakım akışı.',
        bullets: ['Sağım seansı geçmişi', 'Miktar ve notlar', 'Sağım hatırlatmaları ve beslenme bağlamı'],
        sections: [
          {
            title: 'Seansları uğraştırmadan kaydet',
            body: 'Ne zaman sağım yaptığını, ne kadar sürdüğünü ve gerekiyorsa ne kadar süt çıktığını kaydet.',
          },
          {
            title: 'Sağımı beslenmeyle bağla',
            body: 'Sağım kayıtları biberon, emzirme ve diğer bakım anlarının yanında durduğunda rutin daha anlaşılır olur.',
          },
          {
            title: 'Hatırlatmaları yumuşak kullan',
            body: 'İhtiyaç duyduğunda sağım hatırlatması kurabilir, kayıtlarını özel ve çevrimdışı tutabilirsin.',
          },
        ],
        faq: [
          {
            question: 'Sağılan süt miktarını takip edebilir miyim?',
            answer: 'Evet. Sağım seanslarını miktar notlarıyla kaydedip bebek bakım akışında tutabilirsin.',
          },
          {
            question: 'Sağım biberonlarla birlikte görünür mü?',
            answer: 'Evet. Sağım, biberon, emzirme, bez ve uyku kayıtları birlikte incelenebilir.',
          },
          {
            question: 'Mamio sağım hatırlatması yapar mı?',
            answer: 'Evet. Mamio sağım ve diğer bakım rutinleri için yumuşak hatırlatmaları destekler.',
          },
        ],
      },
    },
  },
  mixedFeeding: {
    image: '01-hero',
    slugs: {
      en: 'mixed-feeding-tracker',
      de: 'kombinierte-fuetterung-tracker',
      tr: 'karma-beslenme-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Mixed feeding tracker',
        metaTitle: 'Mixed Feeding Tracker App | Mamio',
        metaDescription:
          'Track breastfeeding, bottle feeds, pumping, milk source, and daily feeding history in one offline mixed feeding tracker.',
        eyebrow: 'Mixed feeding tracker',
        title: 'Breast, bottle, and pumping records in one place.',
        lead:
          'Mamio is built for families whose feeding routine changes across the day, keeping nursing, bottles, pumping, solids, and notes in one timeline.',
        imageAlt: 'Mamio mixed feeding tracker with breastfeeding, bottle, and care history.',
        bullets: ['Breastfeeding and bottles', 'Pumping and milk source notes', 'One feeding timeline'],
        sections: [
          {
            title: 'Track every feeding mode',
            body: 'Record nursing sessions, bottle amounts, milk source, pumping, and solids without splitting the day across separate logs.',
          },
          {
            title: 'Understand recent rhythm',
            body: 'Seeing mixed feeds in sequence helps you answer what happened last, how much baby took, and what might be next.',
          },
          {
            title: 'Share a clearer picture',
            body: 'A mixed feeding history can help partners, consultants, and clinicians understand the routine without relying on memory.',
          },
        ],
        faq: [
          {
            question: 'Can Mamio track breastfeeding and bottles together?',
            answer: 'Yes. Mamio supports breastfeeding, bottles, pumping, solids, and care notes in the same daily timeline.',
          },
          {
            question: 'Can I note milk source?',
            answer: 'Yes. Bottle entries can include context such as milk source and amount.',
          },
          {
            question: 'Is mixed feeding data stored online?',
            answer: 'No. Mamio is offline-first and keeps records locally on your device.',
          },
        ],
      },
      de: {
        shortTitle: 'Kombinierte Fütterung',
        metaTitle: 'Tracker für kombinierte Fütterung | Mamio',
        metaDescription:
          'Stillen, Fläschchen, Abpumpen, Milchquelle und tägliche Fütterungshistorie in einem Offline-Tracker mit Mamio führen.',
        eyebrow: 'Kombinierte Fütterung',
        title: 'Stillen, Fläschchen und Abpumpen an einem Ort.',
        lead:
          'Mamio ist für Familien gemacht, deren Fütterungsroutine sich über den Tag verändert: Stillen, Fläschchen, Abpumpen, Beikost und Notizen bleiben in einer Timeline.',
        imageAlt: 'Mamio Tracker für kombinierte Fütterung mit Stillen, Fläschchen und Pflegehistorie.',
        bullets: ['Stillen und Fläschchen', 'Abpumpen und Milchquelle', 'Eine Fütterungs-Timeline'],
        sections: [
          {
            title: 'Jede Fütterungsart tracken',
            body: 'Erfasse Stillen, Fläschchenmengen, Milchquelle, Abpumpen und Beikost, ohne den Tag auf mehrere Protokolle aufzuteilen.',
          },
          {
            title: 'Den letzten Rhythmus verstehen',
            body: 'Gemischte Mahlzeiten in Reihenfolge zu sehen hilft zu beantworten, was zuletzt war, wie viel Baby getrunken hat und was als Nächstes kommen könnte.',
          },
          {
            title: 'Ein klareres Bild teilen',
            body: 'Eine Historie zur kombinierten Fütterung hilft Partnern, Beraterinnen und Ärzten, die Routine ohne Erinnerungslücken zu verstehen.',
          },
        ],
        faq: [
          {
            question: 'Kann Mamio Stillen und Fläschchen zusammen tracken?',
            answer: 'Ja. Mamio unterstützt Stillen, Fläschchen, Abpumpen, Beikost und Pflegenotizen in einer Tageszeitlinie.',
          },
          {
            question: 'Kann ich die Milchquelle notieren?',
            answer: 'Ja. Fläschcheneinträge können Kontext wie Milchquelle und Menge enthalten.',
          },
          {
            question: 'Werden Daten zur kombinierten Fütterung online gespeichert?',
            answer: 'Nein. Mamio ist offline-first und speichert Einträge lokal auf deinem Gerät.',
          },
        ],
      },
      tr: {
        shortTitle: 'Karma beslenme takibi',
        metaTitle: 'Karma Beslenme Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile emzirme, biberon, sağım, süt kaynağı ve günlük beslenme geçmişini tek çevrimdışı karma beslenme takibinde tut.',
        eyebrow: 'Karma beslenme takibi',
        title: 'Emzirme, biberon ve sağım tek yerde.',
        lead:
          'Mamio gün içinde beslenme rutini değişen aileler için tasarlandı; emzirme, biberon, sağım, ek gıda ve notlar tek akışta kalır.',
        imageAlt: 'Mamio karma beslenme takip ekranında emzirme, biberon ve bakım geçmişi.',
        bullets: ['Emzirme ve biberon', 'Sağım ve süt kaynağı notları', 'Tek beslenme akışı'],
        sections: [
          {
            title: 'Her beslenme türünü takip et',
            body: 'Emzirme seanslarını, biberon miktarını, süt kaynağını, sağımı ve ek gıdayı ayrı ayrı günlükler açmadan kaydet.',
          },
          {
            title: 'Yakın ritmi anla',
            body: 'Karma beslenmeleri sırayla görmek en son ne olduğunu, bebeğin ne kadar aldığını ve sırada ne olabileceğini anlamayı kolaylaştırır.',
          },
          {
            title: 'Daha net bir tablo paylaş',
            body: 'Karma beslenme geçmişi partnerlerin, danışmanların ve doktorların rutini hafızaya bağlı kalmadan görmesine yardımcı olur.',
          },
        ],
        faq: [
          {
            question: 'Mamio emzirme ve biberonu birlikte takip eder mi?',
            answer: 'Evet. Mamio emzirme, biberon, sağım, ek gıda ve bakım notlarını aynı günlük akışta destekler.',
          },
          {
            question: 'Süt kaynağını not edebilir miyim?',
            answer: 'Evet. Biberon kayıtlarına süt kaynağı ve miktar gibi bağlamlar ekleyebilirsin.',
          },
          {
            question: 'Karma beslenme verileri internette saklanır mı?',
            answer: 'Hayır. Mamio çevrimdışı önceliklidir ve kayıtları cihazında yerel olarak tutar.',
          },
        ],
      },
    },
  },
  tummyTime: {
    image: '10-device-bottom',
    slugs: {
      en: 'tummy-time-tracker',
      de: 'tummy-time-tracker',
      tr: 'tummy-time-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Tummy time tracker',
        metaTitle: 'Tummy Time Tracker App | Mamio',
        metaDescription:
          'Track supervised tummy time sessions, duration, positions, daily progress, and age-based goals offline with Mamio.',
        eyebrow: 'Tummy time tracker',
        title: 'Track short tummy time sessions without making them a project.',
        lead:
          'Mamio helps you record supervised tummy time sessions, duration, positions, and progress beside the rest of your baby care routine.',
        imageAlt: 'Mamio tummy time tracker screen with progress and daily care records.',
        bullets: ['Supervised session logs', 'Duration and positions', 'Daily progress with care history'],
        sections: [
          {
            title: 'Capture small sessions',
            body: 'Tummy time often happens in short bursts. Record the session quickly, then build a gentle picture of daily progress over time.',
          },
          {
            title: 'Keep position notes',
            body: 'Add simple context such as position, mood, or what helped the session go well, without turning tracking into extra work.',
          },
          {
            title: 'See it with the whole day',
            body: 'Tummy time sits beside feeds, diapers, sleep, and notes, so you can understand where it naturally fits in the routine.',
          },
        ],
        faq: [
          {
            question: 'Can I track short tummy time sessions?',
            answer: 'Yes. Mamio is designed for quick entries, including short supervised tummy time sessions.',
          },
          {
            question: 'Can I add positions or notes?',
            answer: 'Yes. You can keep simple notes with tummy time records when context is helpful.',
          },
          {
            question: 'Does Mamio give developmental advice?',
            answer: 'No. Mamio helps you record care events. Ask your pediatrician for guidance about your baby.',
          },
        ],
      },
      de: {
        shortTitle: 'Tummy-Time-Tracker',
        metaTitle: 'Tummy-Time-Tracker App | Mamio',
        metaDescription:
          'Beaufsichtigte Tummy-Time-Sessions, Dauer, Positionen, Tagesfortschritt und altersgerechte Ziele offline mit Mamio tracken.',
        eyebrow: 'Tummy-Time-Tracker',
        title: 'Kurze Tummy-Time-Sessions tracken, ohne daraus ein Projekt zu machen.',
        lead:
          'Mamio hilft dir, beaufsichtigte Tummy-Time-Sessions, Dauer, Positionen und Fortschritt neben der restlichen Babypflege zu erfassen.',
        imageAlt: 'Mamio Tummy-Time-Tracker-Screen mit Fortschritt und täglichen Pflegeeinträgen.',
        bullets: ['Beaufsichtigte Sessions', 'Dauer und Positionen', 'Tagesfortschritt mit Pflegehistorie'],
        sections: [
          {
            title: 'Kleine Sessions festhalten',
            body: 'Tummy Time passiert oft in kurzen Momenten. Erfasse die Session schnell und baue mit der Zeit ein sanftes Bild des Fortschritts auf.',
          },
          {
            title: 'Positionsnotizen behalten',
            body: 'Ergänze einfachen Kontext wie Position, Stimmung oder was gut geholfen hat, ohne das Tracking zur Zusatzaufgabe zu machen.',
          },
          {
            title: 'Im ganzen Tag sehen',
            body: 'Tummy Time steht neben Mahlzeiten, Windeln, Schlaf und Notizen, damit du erkennst, wo sie natürlich in die Routine passt.',
          },
        ],
        faq: [
          {
            question: 'Kann ich kurze Tummy-Time-Sessions tracken?',
            answer: 'Ja. Mamio ist für schnelle Einträge gemacht, auch für kurze beaufsichtigte Tummy-Time-Sessions.',
          },
          {
            question: 'Kann ich Positionen oder Notizen ergänzen?',
            answer: 'Ja. Du kannst einfache Notizen zu Tummy-Time-Einträgen behalten, wenn Kontext hilfreich ist.',
          },
          {
            question: 'Gibt Mamio Entwicklungsberatung?',
            answer: 'Nein. Mamio hilft beim Aufzeichnen von Pflegemomenten. Für die Entwicklung deines Babys frage deinen Kinderarzt.',
          },
        ],
      },
      tr: {
        shortTitle: 'Tummy time takibi',
        metaTitle: 'Tummy Time Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile gözetimli tummy time seanslarını, süreyi, pozisyonları, günlük ilerlemeyi ve yaşa göre hedefleri çevrimdışı takip et.',
        eyebrow: 'Tummy time takibi',
        title: 'Kısa tummy time seanslarını projeye çevirmeden takip et.',
        lead:
          'Mamio gözetimli tummy time seanslarını, süreyi, pozisyonları ve ilerlemeyi diğer bebek bakım kayıtlarının yanında tutar.',
        imageAlt: 'Mamio tummy time takip ekranında ilerleme ve günlük bakım kayıtları.',
        bullets: ['Gözetimli seans kayıtları', 'Süre ve pozisyonlar', 'Bakım geçmişiyle günlük ilerleme'],
        sections: [
          {
            title: 'Küçük seansları yakala',
            body: 'Tummy time çoğu zaman kısa anlarla ilerler. Seansı hızlıca kaydet, zamanla günlük gelişimi hafifçe gör.',
          },
          {
            title: 'Pozisyon notlarını sakla',
            body: 'Pozisyon, ruh hali veya işe yarayan küçük detayları not edebilir; takibi ekstra işe çevirmeden bağlam tutabilirsin.',
          },
          {
            title: 'Tüm günle birlikte gör',
            body: 'Tummy time beslenme, bez, uyku ve notların yanında durur; rutinde doğal yerini görmek kolaylaşır.',
          },
        ],
        faq: [
          {
            question: 'Kısa tummy time seanslarını takip edebilir miyim?',
            answer: 'Evet. Mamio kısa ve gözetimli tummy time seansları dahil hızlı kayıt için tasarlandı.',
          },
          {
            question: 'Pozisyon veya not ekleyebilir miyim?',
            answer: 'Evet. Bağlam faydalı olduğunda tummy time kayıtlarına basit notlar ekleyebilirsin.',
          },
          {
            question: 'Mamio gelişim tavsiyesi verir mi?',
            answer: 'Hayır. Mamio bakım anlarını kaydetmeye yardımcı olur. Bebeğinle ilgili gelişim sorularında pediatristine danış.',
          },
        ],
      },
    },
  },
  reminders: {
    image: '04-device-bottom',
    slugs: {
      en: 'baby-vaccine-medication-reminders',
      de: 'baby-impfung-medikament-erinnerungen',
      tr: 'bebek-asi-ilac-hatirlatici',
    },
    locales: {
      en: {
        shortTitle: 'Vaccine and medication reminders',
        metaTitle: 'Baby Vaccine and Medication Reminders | Mamio',
        metaDescription:
          'Set gentle baby vaccine, medication, feeding, and pumping reminders while keeping care records organized offline with Mamio.',
        eyebrow: 'Vaccine and medication reminders',
        title: 'Gentle reminders for the care moments you do not want to miss.',
        lead:
          'Mamio helps you keep vaccine notes, medication records, feeding reminders, and pumping reminders close to the daily care timeline.',
        imageAlt: 'Mamio reminders screen with baby care, vaccine, and medication context.',
        bullets: ['Medication and vaccine notes', 'Feeding and pumping reminders', 'Offline care history'],
        sections: [
          {
            title: 'Keep records and reminders close',
            body: 'Medication, vaccine, feeding, and pumping reminders work best when they sit beside the records they relate to.',
          },
          {
            title: 'Reduce memory load',
            body: 'A gentle nudge can help on busy days, especially when more than one caregiver is involved.',
          },
          {
            title: 'Record what happened',
            body: 'After a reminder, keep the actual care record in the timeline so future doctor visits have clearer context.',
          },
        ],
        faq: [
          {
            question: 'Can Mamio remind me about medication?',
            answer: 'Yes. Mamio supports reminders for medication and other care routines.',
          },
          {
            question: 'Can I track vaccines too?',
            answer: 'Yes. Mamio includes health records for vaccines, doctor visits, medication, symptoms, temperature, and growth.',
          },
          {
            question: 'Is this a substitute for medical instructions?',
            answer: 'No. Use Mamio to organize records and reminders, and always follow guidance from qualified healthcare professionals.',
          },
        ],
      },
      de: {
        shortTitle: 'Impf- und Medikamenten-Erinnerungen',
        metaTitle: 'Baby Impf- und Medikamenten-Erinnerungen | Mamio',
        metaDescription:
          'Sanfte Erinnerungen für Impfung, Medikamente, Füttern und Abpumpen setzen und Pflegeeinträge offline mit Mamio organisieren.',
        eyebrow: 'Impf- und Medikamenten-Erinnerungen',
        title: 'Sanfte Erinnerungen für Pflegemomente, die nicht untergehen sollen.',
        lead:
          'Mamio hält Impfnotizen, Medikamenteneinträge, Fütterungs- und Abpump-Erinnerungen nah an der täglichen Pflegetimeline.',
        imageAlt: 'Mamio Erinnerungs-Screen mit Babycare-, Impf- und Medikamentenkontext.',
        bullets: ['Medikamenten- und Impfnotizen', 'Fütter- und Abpump-Erinnerungen', 'Offline-Pflegehistorie'],
        sections: [
          {
            title: 'Einträge und Erinnerungen nah halten',
            body: 'Medikamenten-, Impf-, Fütter- und Abpump-Erinnerungen sind am hilfreichsten, wenn sie neben den passenden Einträgen stehen.',
          },
          {
            title: 'Gedächtnis entlasten',
            body: 'Ein sanfter Hinweis hilft an vollen Tagen, besonders wenn mehrere Betreuungspersonen beteiligt sind.',
          },
          {
            title: 'Festhalten, was passiert ist',
            body: 'Nach einer Erinnerung bleibt der tatsächliche Pflegeeintrag in der Timeline, damit Arzttermine später klareren Kontext haben.',
          },
        ],
        faq: [
          {
            question: 'Kann Mamio an Medikamente erinnern?',
            answer: 'Ja. Mamio unterstützt Erinnerungen für Medikamente und andere Pflegeroutinen.',
          },
          {
            question: 'Kann ich auch Impfungen tracken?',
            answer: 'Ja. Mamio enthält Gesundheitsdaten für Impfungen, Arztbesuche, Medikamente, Symptome, Temperatur und Wachstum.',
          },
          {
            question: 'Ersetzt das medizinische Anweisungen?',
            answer: 'Nein. Nutze Mamio zum Organisieren von Einträgen und Erinnerungen und folge immer dem Rat qualifizierter Fachkräfte.',
          },
        ],
      },
      tr: {
        shortTitle: 'Aşı ve ilaç hatırlatıcı',
        metaTitle: 'Bebek Aşı ve İlaç Hatırlatıcı | Mamio',
        metaDescription:
          'Mamio ile aşı, ilaç, beslenme ve sağım hatırlatmaları kur; bakım kayıtlarını çevrimdışı ve düzenli tut.',
        eyebrow: 'Aşı ve ilaç hatırlatıcı',
        title: 'Kaçırmak istemediğin bakım anları için yumuşak hatırlatmalar.',
        lead:
          'Mamio aşı notlarını, ilaç kayıtlarını, beslenme ve sağım hatırlatmalarını günlük bakım akışına yakın tutar.',
        imageAlt: 'Mamio hatırlatıcı ekranında bebek bakımı, aşı ve ilaç bağlamı.',
        bullets: ['İlaç ve aşı notları', 'Beslenme ve sağım hatırlatmaları', 'Çevrimdışı bakım geçmişi'],
        sections: [
          {
            title: 'Kayıt ve hatırlatmaları yakın tut',
            body: 'İlaç, aşı, beslenme ve sağım hatırlatmaları ilgili kayıtlarla aynı yerde olduğunda daha işe yarar.',
          },
          {
            title: 'Hafıza yükünü azalt',
            body: 'Yoğun günlerde, özellikle birden fazla bakım veren varsa, yumuşak bir hatırlatma rutini rahatlatır.',
          },
          {
            title: 'Ne olduğunu kaydet',
            body: 'Hatırlatmadan sonra gerçek bakım kaydı akışta kalır; sonraki doktor ziyaretlerinde daha net bağlam sağlar.',
          },
        ],
        faq: [
          {
            question: 'Mamio ilaç için hatırlatma yapar mı?',
            answer: 'Evet. Mamio ilaç ve diğer bakım rutinleri için hatırlatmaları destekler.',
          },
          {
            question: 'Aşıları da takip edebilir miyim?',
            answer: 'Evet. Mamio aşı, doktor ziyareti, ilaç, semptom, ateş ve büyüme için sağlık kayıtları içerir.',
          },
          {
            question: 'Bu tıbbi talimatların yerine geçer mi?',
            answer: 'Hayır. Mamio kayıt ve hatırlatmaları düzenlemeye yardımcı olur; her zaman nitelikli sağlık profesyonellerinin yönlendirmesini izleyin.',
          },
        ],
      },
    },
  },
  reports: {
    image: '09-device-bottom',
    slugs: {
      en: 'baby-growth-doctor-visit-report',
      de: 'baby-wachstum-arztbesuch-bericht',
      tr: 'bebek-buyume-doktor-ziyareti-raporu',
    },
    locales: {
      en: {
        shortTitle: 'Growth and doctor visit reports',
        metaTitle: 'Baby Growth and Doctor Visit Reports | Mamio',
        metaDescription:
          'Prepare baby growth, health, feeding, medication, vaccine, and doctor visit reports from offline Mamio records.',
        eyebrow: 'Growth and doctor visit reports',
        title: 'Turn daily records into clearer doctor visit context.',
        lead:
          'Mamio helps you keep growth entries, health notes, feeding history, medication, vaccines, and doctor visits organized for reports and conversations.',
        imageAlt: 'Mamio health records screen with growth, reports, and doctor visit context.',
        bullets: ['Growth and health records', 'PDF reports for date ranges', 'Doctor visit context'],
        sections: [
          {
            title: 'Bring recent history together',
            body: 'Growth, feeding, sleep, symptoms, medication, vaccines, and notes are easier to review when they come from one timeline.',
          },
          {
            title: 'Prepare reports faster',
            body: 'Mamio Pro supports PDF exports for selected date ranges, useful before check-ups, consultations, or shared caregiving conversations.',
          },
          {
            title: 'Use reports as communication support',
            body: 'Reports help you describe what you observed. They do not diagnose or replace medical advice from qualified professionals.',
          },
        ],
        faq: [
          {
            question: 'Can Mamio export a baby care report?',
            answer: 'Mamio Pro supports PDF report exports for selected date ranges.',
          },
          {
            question: 'What can be included in health context?',
            answer: 'Growth, feeding, sleep, medication, vaccines, symptoms, temperature, doctor visits, and notes can be kept together.',
          },
          {
            question: 'Can I use reports at doctor visits?',
            answer: 'Yes. Reports can help share context, but they do not replace medical assessment or advice.',
          },
        ],
      },
      de: {
        shortTitle: 'Wachstums- und Arztberichte',
        metaTitle: 'Baby Wachstums- und Arztbesuch-Berichte | Mamio',
        metaDescription:
          'Babywachstum, Gesundheit, Fütterung, Medikamente, Impfungen und Arztbesuch-Berichte aus Offline-Mamio-Einträgen vorbereiten.',
        eyebrow: 'Wachstums- und Arztberichte',
        title: 'Tägliche Einträge in klareren Arztbesuch-Kontext verwandeln.',
        lead:
          'Mamio hilft dir, Wachstum, Gesundheitsnotizen, Fütterungshistorie, Medikamente, Impfungen und Arztbesuche für Berichte und Gespräche zu organisieren.',
        imageAlt: 'Mamio Gesundheitsdaten-Screen mit Wachstum, Berichten und Arztbesuch-Kontext.',
        bullets: ['Wachstum und Gesundheitsdaten', 'PDF-Berichte für Zeiträume', 'Kontext für Arztbesuche'],
        sections: [
          {
            title: 'Aktuelle Historie zusammenbringen',
            body: 'Wachstum, Fütterung, Schlaf, Symptome, Medikamente, Impfungen und Notizen sind leichter prüfbar, wenn sie aus einer Timeline kommen.',
          },
          {
            title: 'Berichte schneller vorbereiten',
            body: 'Mamio Pro unterstützt PDF-Exporte für ausgewählte Zeiträume, nützlich vor Vorsorgeuntersuchungen, Beratungen oder Betreuungsabsprachen.',
          },
          {
            title: 'Berichte als Kommunikationshilfe nutzen',
            body: 'Berichte helfen, Beobachtungen zu beschreiben. Sie diagnostizieren nicht und ersetzen keinen medizinischen Rat.',
          },
        ],
        faq: [
          {
            question: 'Kann Mamio einen Babycare-Bericht exportieren?',
            answer: 'Mamio Pro unterstützt PDF-Berichtsexporte für ausgewählte Datumsbereiche.',
          },
          {
            question: 'Was kann im Gesundheitskontext enthalten sein?',
            answer: 'Wachstum, Fütterung, Schlaf, Medikamente, Impfungen, Symptome, Temperatur, Arztbesuche und Notizen können zusammengeführt werden.',
          },
          {
            question: 'Kann ich Berichte bei Arztbesuchen nutzen?',
            answer: 'Ja. Berichte können Kontext teilen, ersetzen aber keine medizinische Beurteilung oder Beratung.',
          },
        ],
      },
      tr: {
        shortTitle: 'Büyüme ve doktor raporları',
        metaTitle: 'Bebek Büyüme ve Doktor Ziyareti Raporları | Mamio',
        metaDescription:
          'Mamio kayıtlarından bebek büyüme, sağlık, beslenme, ilaç, aşı ve doktor ziyareti raporlarını çevrimdışı hazırlamaya yardımcı olur.',
        eyebrow: 'Büyüme ve doktor raporları',
        title: 'Günlük kayıtları doktor ziyareti için daha net bağlama dönüştür.',
        lead:
          'Mamio büyüme girişlerini, sağlık notlarını, beslenme geçmişini, ilaçları, aşıları ve doktor ziyaretlerini raporlar ve görüşmeler için düzenli tutar.',
        imageAlt: 'Mamio sağlık kayıtları ekranında büyüme, raporlar ve doktor ziyareti bağlamı.',
        bullets: ['Büyüme ve sağlık kayıtları', 'Tarih aralığına göre PDF raporlar', 'Doktor ziyareti bağlamı'],
        sections: [
          {
            title: 'Yakın geçmişi bir araya getir',
            body: 'Büyüme, beslenme, uyku, semptom, ilaç, aşı ve notlar tek akıştan geldiğinde gözden geçirmek daha kolaydır.',
          },
          {
            title: 'Raporları daha hızlı hazırla',
            body: 'Mamio Pro seçilen tarih aralıkları için PDF dışa aktarımını destekler; kontroller, danışmalar veya bakım paylaşımı öncesinde işe yarar.',
          },
          {
            title: 'Raporları iletişim desteği olarak kullan',
            body: 'Raporlar gözlemlerini anlatmana yardımcı olur. Tanı koymaz ve nitelikli sağlık profesyoneli tavsiyesinin yerini tutmaz.',
          },
        ],
        faq: [
          {
            question: 'Mamio bebek bakım raporu dışa aktarır mı?',
            answer: 'Mamio Pro seçilen tarih aralıkları için PDF rapor dışa aktarımını destekler.',
          },
          {
            question: 'Sağlık bağlamına neler dahil olabilir?',
            answer: 'Büyüme, beslenme, uyku, ilaç, aşı, semptom, ateş, doktor ziyaretleri ve notlar birlikte tutulabilir.',
          },
          {
            question: 'Raporları doktor ziyaretinde kullanabilir miyim?',
            answer: 'Evet. Raporlar bağlam paylaşmaya yardımcı olur ama tıbbi değerlendirme veya tavsiyenin yerine geçmez.',
          },
        ],
      },
    },
  },
  diaper: {
    image: '07-device-top',
    slugs: {
      en: 'diaper-tracker',
      de: 'windel-tracker',
      tr: 'bez-takip-uygulamasi',
    },
    locales: {
      en: {
        shortTitle: 'Diaper tracker',
        metaTitle: 'Diaper Tracker App | Mamio',
        metaDescription:
          'Track wet and dirty diapers, diaper notes, private photos, and daily diaper patterns offline with Mamio.',
        eyebrow: 'Diaper tracker',
        title: 'Diaper tracking that is quick enough for busy changes.',
        lead:
          'Mamio makes it easy to log wet and dirty diapers, add notes when something looks unusual, and review recent diaper history beside the rest of baby care.',
        imageAlt: 'Mamio diaper tracker screen with diaper records and daily timeline.',
        bullets: ['Wet and dirty diaper logs', 'Private diaper notes and photos', 'Daily patterns beside feeding and sleep'],
        sections: [
          {
            title: 'Log changes in seconds',
            body: 'Record diaper type quickly and keep the entry in the same daily timeline as feeding, sleep, and health notes.',
          },
          {
            title: 'Add context when needed',
            body: 'Notes and private photos can help you remember what you saw before discussing concerns with a clinician.',
          },
          {
            title: 'Watch recent patterns',
            body: 'A clear history makes it easier to notice changes in routine without turning diaper tracking into extra work.',
          },
        ],
        faq: [
          {
            question: 'Can I add photos to diaper records?',
            answer: 'Yes. Mamio supports private diaper photos for records you want to review later.',
          },
          {
            question: 'Does Mamio give medical advice?',
            answer: 'No. Mamio helps you record observations and does not replace advice from a qualified medical professional.',
          },
          {
            question: 'Can diapers be viewed with feeds and sleep?',
            answer: 'Yes. Diapers, feeds, sleep, pumping, and health notes appear in one daily timeline.',
          },
        ],
      },
      de: {
        shortTitle: 'Windel-Tracker',
        metaTitle: 'Windel-Tracker App | Mamio',
        metaDescription:
          'Nasse und schmutzige Windeln, Windel-Notizen, private Fotos und tägliche Windelmuster offline tracken mit Mamio.',
        eyebrow: 'Windel-Tracker',
        title: 'Windeln tracken, schnell genug für busy Wechsel.',
        lead:
          'Mamio macht es einfach, nasse und schmutzige Windeln zu protokollieren, Notizen hinzuzufügen, wenn etwas ungewöhnlich aussieht, und die Windelgeschichte neben der restlichen Babypflege zu überblicken.',
        imageAlt: 'Mamio Windel-Tracker-Screen mit Windeleinträgen und Tageszeitlinie.',
        bullets: ['Nasse und schmutzige Windeleinträge', 'Private Notizen und Fotos', 'Tägliche Muster neben Fütterung und Schlaf'],
        sections: [
          {
            title: 'Wechsel in Sekunden protokollieren',
            body: 'Winkeltyp schnell erfassen und den Eintrag in derselben Tageszeitlinie wie Fütterung, Schlaf und Gesundheitsnotizen behalten.',
          },
          {
            title: 'Kontext bei Bedarf ergänzen',
            body: 'Notizen und private Fotos können helfen, sich zu erinnern, was du gesehen hast, bevor du Bedenken mit einem Arzt besprichst.',
          },
          {
            title: 'Aktuelle Muster verfolgen',
            body: 'Eine klare Verlaufsansicht macht es leichter, Routineänderungen zu bemerken, ohne Windelverfolgung zur Extraarbeit werden zu lassen.',
          },
        ],
        faq: [
          {
            question: 'Kann ich Fotos zu Windeleinträgen hinzufügen?',
            answer: 'Ja. Mamio unterstützt private Windelfotos für Einträge, die du später überprüfen möchtest.',
          },
          {
            question: 'Gibt Mamio medizinischen Rat?',
            answer: 'Nein. Mamio hilft dir, Beobachtungen aufzuzeichnen, und ersetzt nicht den Rat eines qualifizierten Mediziners.',
          },
          {
            question: 'Können Windeln zusammen mit Mahlzeiten und Schlaf angezeigt werden?',
            answer: 'Ja. Windeln, Mahlzeiten, Schlaf, Abpumpen und Gesundheitsnotizen erscheinen in einer Tageszeitlinie.',
          },
        ],
      },
      tr: {
        shortTitle: 'Bez takip uygulaması',
        metaTitle: 'Bez Takip Uygulaması | Mamio',
        metaDescription:
          'Mamio ile ıslak ve kirli bezleri, bez notlarını, gizli fotoğrafları ve günlük bez düzenini çevrimdışı takip et.',
        eyebrow: 'Bez takip uygulaması',
        title: 'Yoğun bez değişimleri için yeterince hızlı takip.',
        lead:
          'Mamio ıslak ve kirli bezleri hızlı kaydetmeni, gerekirse not veya özel fotoğraf eklemeni ve bez geçmişini diğer bakım kayıtlarıyla birlikte görmeni sağlar.',
        imageAlt: 'Mamio bez takip ekranında bez kayıtları ve günlük akış.',
        bullets: ['Islak ve kirli bez kayıtları', 'Gizli bez notları ve fotoğrafları', 'Beslenme ve uyku yanında günlük düzen'],
        sections: [
          {
            title: 'Değişimi saniyeler içinde kaydet',
            body: 'Bez türünü hızlıca kaydet; kayıt beslenme, uyku ve sağlık notlarıyla aynı günlük akışta yerini alsın.',
          },
          {
            title: 'Gerektiğinde bağlam ekle',
            body: 'Notlar ve gizli fotoğraflar, bir uzmanla konuşmadan önce gördüğünü hatırlamana yardımcı olabilir.',
          },
          {
            title: 'Yakın düzeni takip et',
            body: 'Net geçmiş görünümü, bez takibini ekstra işe çevirmeden rutindeki değişimleri fark etmeyi kolaylaştırır.',
          },
        ],
        faq: [
          {
            question: 'Bez kayıtlarına fotoğraf ekleyebilir miyim?',
            answer: 'Evet. Mamio daha sonra gözden geçirmek istediğin bez kayıtları için gizli fotoğraf eklemeyi destekler.',
          },
          {
            question: 'Mamio tıbbi tavsiye verir mi?',
            answer: 'Hayır. Mamio gözlemlerini kaydetmene yardımcı olur; nitelikli sağlık uzmanı tavsiyesinin yerine geçmez.',
          },
          {
            question: 'Bezler beslenme ve uykuyla birlikte görünür mü?',
            answer: 'Evet. Bez, beslenme, uyku, sağım ve sağlık notları tek günlük akışta görünür.',
          },
        ],
      },
    },
  },
  sleep: {
    image: '08-device-top',
    slugs: {
      en: 'baby-sleep-tracker',
      de: 'baby-schlaf-tracker',
      tr: 'bebek-uyku-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Baby sleep tracker',
        metaTitle: 'Baby Sleep Tracker App | Mamio',
        metaDescription:
          'Track baby sleep sessions, recent naps, feeding context, and daily care history offline with Mamio baby sleep tracker.',
        eyebrow: 'Baby sleep tracker',
        title: 'Track naps and nights without losing the rest of the day.',
        lead:
          'Mamio keeps sleep sessions close to feeds, diapers, and notes so you can understand the day as a whole instead of tracking sleep in isolation.',
        imageAlt: 'Mamio baby sleep tracker screen with sleep and care timeline.',
        bullets: ['Nap and sleep session logs', 'Daily sleep history', 'Sleep beside feeds, diapers, and notes'],
        sections: [
          {
            title: 'Log sleep as it happens',
            body: 'Start and save sleep sessions, or add them later when the day gets busy.',
          },
          {
            title: 'Review the whole routine',
            body: 'Sleep makes more sense beside feeding, diaper, pumping, and health records in the same timeline.',
          },
          {
            title: 'Keep the tracking gentle',
            body: 'Mamio is built for practical care records, not pressure. Use it to remember the day and spot useful patterns.',
          },
        ],
        faq: [
          {
            question: 'Can I add a nap after it ends?',
            answer: 'Yes. You can add sleep sessions manually if you did not start tracking when the nap began.',
          },
          {
            question: 'Can I compare sleep with feeding?',
            answer: 'Yes. Sleep, feeding, diapers, pumping, and notes are shown together in the daily timeline.',
          },
          {
            question: 'Does Mamio need internet for sleep tracking?',
            answer: 'No. Sleep records work offline and stay on your device.',
          },
        ],
      },
      de: {
        shortTitle: 'Baby-Schlaf-Tracker',
        metaTitle: 'Baby-Schlaf-Tracker App | Mamio',
        metaDescription:
          'Babyschlafphasen, Nickerchen, Fütterungskontext und tägliche Pflegegeschichte offline tracken mit dem Mamio Baby-Schlaf-Tracker.',
        eyebrow: 'Baby-Schlaf-Tracker',
        title: 'Nickerchen und Nächte tracken, ohne den Rest des Tages zu verlieren.',
        lead:
          'Mamio hält Schlafphasen nah an Mahlzeiten, Windeln und Notizen, damit du den Tag als Ganzes verstehst, statt Schlaf isoliert zu tracken.',
        imageAlt: 'Mamio Baby-Schlaf-Tracker-Screen mit Schlaf- und Pflegezeitlinie.',
        bullets: ['Nickerchen- und Schlafphasenprotokolle', 'Tägliche Schlafhistorie', 'Schlaf neben Mahlzeiten, Windeln und Notizen'],
        sections: [
          {
            title: 'Schlaf protokollieren, wenn er passiert',
            body: 'Schlafphasen starten und speichern oder später ergänzen, wenn der Tag hektisch war.',
          },
          {
            title: 'Die gesamte Routine überblicken',
            body: 'Schlaf macht zusammen mit Fütterungs-, Windel-, Abpump- und Gesundheitseinträgen in derselben Zeitlinie mehr Sinn.',
          },
          {
            title: 'Das Tracken sanft halten',
            body: 'Mamio ist für praktische Pflegeeinträge gebaut, nicht für Druck. Nutze es, um den Tag zu erinnern und nützliche Muster zu entdecken.',
          },
        ],
        faq: [
          {
            question: 'Kann ich ein Nickerchen nachträglich eintragen?',
            answer: 'Ja. Du kannst Schlafphasen manuell hinzufügen, wenn du nicht getrackt hast, als das Nickerchen begann.',
          },
          {
            question: 'Kann ich Schlaf mit Fütterung vergleichen?',
            answer: 'Ja. Schlaf, Fütterung, Windeln, Abpumpen und Notizen werden zusammen in der Tageszeitlinie gezeigt.',
          },
          {
            question: 'Braucht Mamio Internet für Schlaf-Tracking?',
            answer: 'Nein. Schlafeinträge funktionieren offline und bleiben auf deinem Gerät.',
          },
        ],
      },
      tr: {
        shortTitle: 'Bebek uyku takibi',
        metaTitle: 'Bebek Uyku Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile bebek uyku seanslarını, kısa uykuları, beslenme bağlamını ve günlük bakım geçmişini çevrimdışı takip et.',
        eyebrow: 'Bebek uyku takibi',
        title: 'Günün geri kalanını kaybetmeden uyku takibi.',
        lead:
          'Mamio uyku kayıtlarını beslenme, bez ve notlarla yan yana tutar; uykuyu tek başına değil tüm günün içinde anlamanı sağlar.',
        imageAlt: 'Mamio bebek uyku takip ekranında uyku ve bakım akışı.',
        bullets: ['Kısa uyku ve gece kayıtları', 'Günlük uyku geçmişi', 'Beslenme, bez ve notlarla birlikte görünüm'],
        sections: [
          {
            title: 'Uykuyu olurken kaydet',
            body: 'Uyku seansını başlatıp kaydet veya gün yoğunlaştığında daha sonra manuel ekle.',
          },
          {
            title: 'Tüm rutini birlikte gör',
            body: 'Uyku, beslenme, bez, sağım ve sağlık kayıtlarıyla aynı zaman çizelgesinde daha anlamlı hale gelir.',
          },
          {
            title: 'Takibi yumuşak tut',
            body: 'Mamio baskı yaratmak için değil, günü hatırlamak ve işe yarayan düzenleri fark etmek için tasarlandı.',
          },
        ],
        faq: [
          {
            question: 'Kısa uykuyu bittikten sonra ekleyebilir miyim?',
            answer: 'Evet. Uyku başladığında takip başlatmadıysan seansı manuel olarak sonradan ekleyebilirsin.',
          },
          {
            question: 'Uykuyu beslenmeyle birlikte görebilir miyim?',
            answer: 'Evet. Uyku, beslenme, bez, sağım ve notlar günlük akışta birlikte görünür.',
          },
          {
            question: 'Uyku takibi için internet gerekir mi?',
            answer: 'Hayır. Uyku kayıtları çevrimdışı çalışır ve cihazında kalır.',
          },
        ],
      },
    },
  },
  health: {
    image: '09-device-bottom',
    slugs: {
      en: 'baby-health-records',
      de: 'baby-gesundheitsakte',
      tr: 'bebek-saglik-kayitlari',
    },
    locales: {
      en: {
        shortTitle: 'Baby health records',
        metaTitle: 'Baby Health Records App | Mamio',
        metaDescription:
          'Keep baby growth, symptoms, temperature, medication, vaccines, doctor visits, and notes organized offline with Mamio.',
        eyebrow: 'Baby health records',
        title: 'Keep health notes close when appointments come around.',
        lead:
          'Mamio helps you organize growth, symptoms, temperature, medication, vaccines, doctor visits, and notes so important context is easier to find.',
        imageAlt: 'Mamio baby health records screen with growth and health notes.',
        bullets: ['Growth, symptoms, and temperature', 'Medication and vaccine notes', 'Doctor visit context and exports'],
        sections: [
          {
            title: 'Keep practical records together',
            body: 'Growth entries, health notes, reminders, and care history stay near the daily routine instead of being scattered across apps.',
          },
          {
            title: 'Prepare for conversations',
            body: 'Recent records can make it easier to describe what changed, when it happened, and what you tracked.',
          },
          {
            title: 'Use records as support, not diagnosis',
            body: 'Mamio helps you organize observations. It does not provide medical diagnosis and should not replace professional care.',
          },
        ],
        faq: [
          {
            question: 'Can I track vaccines and doctor visits?',
            answer: 'Yes. Mamio includes health records for vaccines, doctor visits, symptoms, temperature, medication, growth, and notes.',
          },
          {
            question: 'Can I export records?',
            answer: 'Mamio supports report exports for selected date ranges, useful when you want to share context.',
          },
          {
            question: 'Is Mamio a medical app?',
            answer: 'Mamio is a care tracking app. It helps organize records and does not replace medical advice or diagnosis.',
          },
        ],
      },
      de: {
        shortTitle: 'Baby-Gesundheitsakte',
        metaTitle: 'Baby-Gesundheitsakte App | Mamio',
        metaDescription:
          'Babywachstum, Symptome, Temperatur, Medikamente, Impfungen, Arztbesuche und Notizen offline organisiert halten mit Mamio.',
        eyebrow: 'Baby-Gesundheitsakte',
        title: 'Gesundheitsnotizen griffbereit, wenn Termine kommen.',
        lead:
          'Mamio hilft dir, Wachstum, Symptome, Temperatur, Medikamente, Impfungen, Arztbesuche und Notizen zu organisieren, damit wichtiger Kontext leichter zu finden ist.',
        imageAlt: 'Mamio Baby-Gesundheitsakte-Screen mit Wachstums- und Gesundheitsnotizen.',
        bullets: ['Wachstum, Symptome und Temperatur', 'Medikamenten- und Impfnotizen', 'Arztbesuchskontext und Exporte'],
        sections: [
          {
            title: 'Praktische Einträge zusammenhalten',
            body: 'Wachstumseinträge, Gesundheitsnotizen, Erinnerungen und Pflegehistorie bleiben nah an der Tagesroutine, statt über Apps verstreut zu sein.',
          },
          {
            title: 'Gespräche vorbereiten',
            body: 'Aktuelle Einträge können es einfacher machen, zu beschreiben, was sich geändert hat, wann es passiert ist und was du getrackt hast.',
          },
          {
            title: 'Einträge als Unterstützung nutzen, nicht als Diagnose',
            body: 'Mamio hilft dir, Beobachtungen zu organisieren. Es liefert keine medizinische Diagnose und sollte professionelle Versorgung nicht ersetzen.',
          },
        ],
        faq: [
          {
            question: 'Kann ich Impfungen und Arztbesuche tracken?',
            answer: 'Ja. Mamio enthält Gesundheitseinträge für Impfungen, Arztbesuche, Symptome, Temperatur, Medikamente, Wachstum und Notizen.',
          },
          {
            question: 'Kann ich Einträge exportieren?',
            answer: 'Mamio unterstützt Berichtsexporte für ausgewählte Datumsbereiche, nützlich wenn du Kontext teilen möchtest.',
          },
          {
            question: 'Ist Mamio eine medizinische App?',
            answer: 'Mamio ist eine Pflegetracking-App. Sie hilft dabei, Einträge zu organisieren, und ersetzt keine medizinische Beratung oder Diagnose.',
          },
        ],
      },
      tr: {
        shortTitle: 'Bebek sağlık kayıtları',
        metaTitle: 'Bebek Sağlık Kayıtları Uygulaması | Mamio',
        metaDescription:
          'Mamio ile büyüme, semptom, ateş, ilaç, aşı, doktor ziyareti ve notları çevrimdışı, düzenli şekilde tut.',
        eyebrow: 'Bebek sağlık kayıtları',
        title: 'Randevu zamanı geldiğinde sağlık notları elinin altında.',
        lead:
          'Mamio büyüme, semptom, ateş, ilaç, aşı, doktor ziyareti ve notları düzenlemene yardımcı olur; önemli bağlamı bulmak kolaylaşır.',
        imageAlt: 'Mamio bebek sağlık kayıtları ekranında büyüme ve sağlık notları.',
        bullets: ['Büyüme, semptom ve ateş', 'İlaç ve aşı notları', 'Doktor ziyareti bağlamı ve dışa aktarım'],
        sections: [
          {
            title: 'Pratik kayıtları birlikte tut',
            body: 'Büyüme girişleri, sağlık notları, hatırlatmalar ve bakım geçmişi farklı yerlere dağılmadan günlük rutinin yanında kalır.',
          },
          {
            title: 'Görüşmelere hazırlık yap',
            body: 'Yakın kayıtlar neyin ne zaman değiştiğini ve ne takip ettiğini daha net anlatmana yardımcı olabilir.',
          },
          {
            title: 'Kayıtları destek olarak kullan',
            body: 'Mamio gözlemleri düzenlemeye yardımcı olur. Tıbbi tanı vermez ve profesyonel bakımın yerine geçmez.',
          },
        ],
        faq: [
          {
            question: 'Aşı ve doktor ziyaretlerini takip edebilir miyim?',
            answer: 'Evet. Mamio aşı, doktor ziyareti, semptom, ateş, ilaç, büyüme ve notlar için sağlık kayıtları içerir.',
          },
          {
            question: 'Kayıtları dışa aktarabilir miyim?',
            answer: 'Mamio seçilen tarih aralıkları için rapor dışa aktarımını destekler; bağlam paylaşmak istediğinde işe yarar.',
          },
          {
            question: 'Mamio tıbbi uygulama mı?',
            answer: 'Mamio bir bakım takip uygulamasıdır. Kayıtları düzenlemeye yardımcı olur; tıbbi tavsiye veya tanının yerine geçmez.',
          },
        ],
      },
    },
  },
  careTimeline: {
    image: '01-hero',
    slugs: {
      en: 'baby-care-timeline',
      de: 'baby-pflege-app',
      tr: 'bebek-bakim-takibi',
    },
    locales: {
      en: {
        shortTitle: 'Baby care timeline',
        metaTitle: 'Baby Care Timeline App | Mamio',
        metaDescription:
          'Track feeds, diapers, sleep, pumping, solids, and care events together in one calm baby care timeline with Mamio.',
        eyebrow: 'Baby care timeline',
        title: 'One calm timeline for every feed, diaper, sleep, and care event.',
        lead:
          'Mamio keeps breastfeeding, bottles, diapers, solids, sleep, pumping, and health notes in a single daily view so nothing slips through the cracks.',
        imageAlt: 'Mamio baby care timeline showing feeds, diapers, sleep, and daily care records.',
        bullets: ['Feeds, diapers, and sleep together', 'Pumping, solids, and health notes', 'One view for the whole day'],
        sections: [
          {
            title: 'See the whole day in one place',
            body: 'Every care event — breastfeeding, bottles, diapers, solids, sleep, tummy time, and pumping — appears in one calm daily timeline instead of scattered notes.',
          },
          {
            title: 'Spot patterns without effort',
            body: 'When feeding, sleep, and diaper records are side by side, routine shifts and useful patterns become easier to notice.',
          },
          {
            title: 'Add quickly and move on',
            body: 'Mamio is designed for fast one-handed logging during busy care moments. Start a timer, tap an entry, or add it later when the moment has passed.',
          },
        ],
        faq: [
          {
            question: 'What events can I track in the timeline?',
            answer: 'Breastfeeding, bottles, solids, pumping, diapers, sleep, tummy time, growth, health notes, vaccines, and doctor visits all appear in the timeline.',
          },
          {
            question: 'Can I add a missed entry later?',
            answer: 'Yes. You can add any care event manually with the correct time and duration if you forgot to log it in the moment.',
          },
          {
            question: 'Does the timeline work without internet?',
            answer: 'Yes. All records are stored locally on your device and work offline.',
          },
        ],
      },
      de: {
        shortTitle: 'Baby Pflege App',
        metaTitle: 'Baby Pflege App | Mamio',
        metaDescription:
          'Mahlzeiten, Windeln, Schlaf, Abpumpen, Beikost und Pflegeeinträge zusammen in einer ruhigen Baby-Pflege-App tracken mit Mamio.',
        eyebrow: 'Baby Pflege App',
        title: 'Eine ruhige Zeitlinie für jede Mahlzeit, Windel, Schlaf und jeden Pflegemoment.',
        lead:
          'Mamio hält Stillen, Fläschchen, Windeln, Beikost, Schlaf, Abpumpen und Gesundheitsnotizen in einer einzigen Tagesübersicht, damit nichts durch die Lücken fällt.',
        imageAlt: 'Mamio Baby-Pflege-App zeigt Mahlzeiten, Windeln, Schlaf und tägliche Pflegeeinträge.',
        bullets: ['Mahlzeiten, Windeln und Schlaf zusammen', 'Abpumpen, Beikost und Gesundheitsnotizen', 'Eine Ansicht für den ganzen Tag'],
        sections: [
          {
            title: 'Den ganzen Tag an einem Ort sehen',
            body: 'Jeder Pflegemoment – Stillen, Fläschchen, Windeln, Beikost, Schlaf, Tummy Time und Abpumpen – erscheint in einer ruhigen Tageszeitlinie statt in verstreuten Notizen.',
          },
          {
            title: 'Muster mühelos erkennen',
            body: 'Wenn Fütterungs-, Schlaf- und Windeleinträge nebeneinander liegen, werden Routineverschiebungen und nützliche Muster leichter erkennbar.',
          },
          {
            title: 'Schnell hinzufügen und weitermachen',
            body: 'Mamio ist für schnelles, einhändiges Protokollieren in bewegten Pflegemomenten gebaut. Timer starten, Eintrag tippen oder später ergänzen.',
          },
        ],
        faq: [
          {
            question: 'Was kann ich in der Zeitlinie tracken?',
            answer: 'Stillen, Fläschchen, Beikost, Abpumpen, Windeln, Schlaf, Tummy Time, Wachstum, Gesundheitsnotizen, Impfungen und Arztbesuche erscheinen alle in der Zeitlinie.',
          },
          {
            question: 'Kann ich einen verpassten Eintrag nachträglich hinzufügen?',
            answer: 'Ja. Du kannst jeden Pflegemoment manuell mit der richtigen Uhrzeit und Dauer ergänzen, wenn du ihn im Moment vergessen hast.',
          },
          {
            question: 'Funktioniert die Zeitlinie ohne Internet?',
            answer: 'Ja. Alle Einträge werden lokal auf deinem Gerät gespeichert und funktionieren offline.',
          },
        ],
      },
      tr: {
        shortTitle: 'Bebek bakım takibi',
        metaTitle: 'Bebek Bakım Takibi Uygulaması | Mamio',
        metaDescription:
          'Mamio ile beslenme, bez, uyku, sağım, ek gıda ve tüm bakım kayıtlarını tek sakin günlük akışta takip et.',
        eyebrow: 'Bebek bakım takibi',
        title: 'Her beslenme, bez, uyku ve bakım için tek sakin akış.',
        lead:
          'Mamio emzirme, biberon, bez, ek gıda, uyku, sağım ve sağlık notlarını tek bir günlük görünümde tutar; hiçbir şey gözden kaçmaz.',
        imageAlt: 'Mamio bebek bakım takip uygulaması beslenme, bez, uyku ve günlük bakım kayıtlarını gösteriyor.',
        bullets: ['Beslenme, bez ve uyku birlikte', 'Sağım, ek gıda ve sağlık notları', 'Tüm gün için tek görünüm'],
        sections: [
          {
            title: 'Tüm günü tek yerde gör',
            body: 'Her bakım anı — emzirme, biberon, bez, ek gıda, uyku, tummy time ve sağım — dağınık notlar yerine tek sakin günlük akışta görünür.',
          },
          {
            title: 'Rutinleri zahmetsizce fark et',
            body: 'Beslenme, uyku ve bez kayıtları yan yana olunca rutin değişimler ve işe yarayan düzenler daha kolay fark edilir.',
          },
          {
            title: 'Hızlı kaydet ve devam et',
            body: 'Mamio yoğun bakım anlarında hızlı tek elle kayıt için tasarlandı. Zamanlayıcıyı başlat, bir kayıt ekle ya da an geçtikten sonra sonradan ekle.',
          },
        ],
        faq: [
          {
            question: 'Akışta neleri takip edebilirim?',
            answer: 'Emzirme, biberon, ek gıda, sağım, bez, uyku, tummy time, büyüme, sağlık notları, aşılar ve doktor ziyaretleri akışta görünür.',
          },
          {
            question: 'Kaçan kaydı sonradan ekleyebilir miyim?',
            answer: 'Evet. Anında kaydedemediysen herhangi bir bakım kaydını doğru saat ve süreyle manuel ekleyebilirsin.',
          },
          {
            question: 'Akış internetsiz çalışır mı?',
            answer: 'Evet. Tüm kayıtlar cihazında yerel olarak saklanır ve çevrimdışı çalışır.',
          },
        ],
      },
    },
  },
};

Object.assign(seoFeaturePages, newSeoFeaturePages);

for (const [code, data] of Object.entries(extraLocales)) {
  for (const [pageId, page] of Object.entries(data.seo)) {
    const { slug, ...fields } = page;
    seoFeaturePages[pageId].slugs[code] = slug;
    seoFeaturePages[pageId].locales[code] = fields;
  }
}

// Current App Store screenshots (scripts/import-app-screenshots.sh) replace the
// original site set for every language that has them. Captions come from the
// store copy (scripts/import-screen-copy.mjs), one entry per numbered frame.
const appScreenOrder = ['01_home', '03_quickadd', '02_leap', '04_sleep', '06_growth', '07_doctor', '09_teeth'];

const featureAppScreens = {
  breastfeeding: '01_home',
  feeding: '03_quickadd',
  bottleFeeding: '03_quickadd',
  pumping: '03_quickadd',
  mixedFeeding: '01_home',
  diaper: '03_quickadd',
  sleep: '04_sleep',
  health: '07_doctor',
  reports: '07_doctor',
  careTimeline: '10_history',
  development: '02_leap',
  growthPercentiles: '06_growth',
  teething: '09_teeth',
  watchWidget: '01_home',
  multipleBabies: '01_home',
};

function hasAppScreen(lang, file) {
  return appScreens.locales.includes(lang) && appScreens.files.includes(file) && Boolean(appScreensCopy[lang]);
}

function appScreen(lang, file) {
  const frame = appScreensCopy[lang][Number(file.slice(0, 2)) - 1];
  return {
    file,
    src: `/assets/app-screens/${lang}/${file}.jpg`,
    title: frame.head,
    body: frame.lead,
    alt: `${frame.eyebrow}: ${frame.lead} ${frame.head}`,
  };
}

// Screens for the home carousel and gallery: [{ file, src, title, body, alt }].
export function getScreens(lang) {
  const content = locales[lang];
  const current = appScreenOrder.filter((file) => hasAppScreen(lang, file));
  if (current.length) return current.map((file) => appScreen(lang, file));
  return screenshotFiles.map((file, index) => ({
    file,
    src: `/assets/screenshots/${content.assetLocale}/${file}.jpg`,
    title: content.screens[index].title,
    body: content.screens[index].body,
    alt: `${content.screens[index].title}. ${content.screens[index].body}`,
  }));
}

// The phone image on a landing page: { src, alt }.
export function getFeatureScreen(pageId, lang) {
  const file = featureAppScreens[pageId];
  if (file && hasAppScreen(lang, file)) {
    const { src, alt } = appScreen(lang, file);
    return { src, alt };
  }
  return {
    src: `/assets/screenshots/${locales[lang].assetLocale}/${seoFeaturePages[pageId].image}.jpg`,
    alt: seoFeaturePages[pageId].locales[lang].imageAlt,
  };
}

export const localeKeys = seoPageLangs;
export const seoPageIds = Object.keys(seoFeaturePages);

export function getLocaleFromPath(pathname = '/') {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return localeKeys.includes(firstSegment) ? firstSegment : 'en';
}

// `/` serves the English home and redirects by browser language, so `/en/` is its canonical.
export function getCanonical(lang) {
  return `${DOMAIN}${locales[lang].path}`;
}

export function getSeoPagePath(pageId, lang) {
  const slug = seoFeaturePages[pageId]?.slugs?.[lang];
  return slug ? `${locales[lang].path}${slug}/` : null;
}

export function getSeoPageFromPath(pathname = '/') {
  const [lang, slug] = pathname.split('/').filter(Boolean);
  if (!seoPageLangs.includes(lang) || !slug) return null;
  const pageId = seoPageIds.find((id) => seoFeaturePages[id].slugs[lang] === slug);
  return pageId ? { kind: 'seoPage', lang, pageId } : null;
}

export function getRouteFromPath(pathname = '/') {
  const seoPage = getSeoPageFromPath(pathname);
  if (seoPage) return seoPage;
  return {
    kind: 'home',
    lang: getLocaleFromPath(pathname),
    isRoot: pathname === '/',
  };
}

export function getRouteCanonical(route) {
  if (route.kind === 'seoPage') {
    return `${DOMAIN}${getSeoPagePath(route.pageId, route.lang)}`;
  }
  return getCanonical(route.lang);
}

export function getRouteAlternates(route) {
  if (route.kind === 'seoPage') {
    return [
      ...seoPageLangs.map((lang) => ({
        lang: locales[lang].hreflang,
        href: `${DOMAIN}${getSeoPagePath(route.pageId, lang)}`,
      })),
      {
        lang: 'x-default',
        href: `${DOMAIN}${getSeoPagePath(route.pageId, 'en')}`,
      },
    ];
  }

  return [
    ...localeKeys.map((lang) => ({
      lang: locales[lang].hreflang,
      href: `${DOMAIN}${locales[lang].path}`,
    })),
    {
      lang: 'x-default',
      href: getCanonical('en'),
    },
  ];
}
