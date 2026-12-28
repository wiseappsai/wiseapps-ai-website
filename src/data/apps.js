// Apps published on Google Play under the "Revolve Soft" developer account.
// Source: https://play.google.com/store/apps/developer?id=revolve+soft (checked 8 Dec 2026).
// Listed: apps live on Google Play that the owner chose to show (Hadisi Şerif is left out on purpose).
// Names follow each store listing in that language. Icons are the store icons, saved in public/apps.

// Each app's privacy policy is a static page in public/privacy/<slug>/ (moved from GitHub repos and gists, Dec 2026).

export const PRIVACY_INDEX_URL = '/privacy/'

export const PLAY_DEVELOPER_URL = 'https://play.google.com/store/apps/developer?id=revolve+soft'

export const playUrl = (pkg) => `https://play.google.com/store/apps/details?id=${pkg}`

// Display order: the most downloaded apps first, the paid QR scanner next to the free one.
export const order = [
  'com.rs.data_usage',
  'com.rs.qr_scanner',
  'com.rs.qr_scanner.pro',
  'com.revolvesoft.device_info',
  'ai.wiseapps.batterylens',
  'ai.wiseapps.archiver',
  'ai.wiseapps.simtoolkit',
  'ai.wiseapps.whatismyip',
  'com.revolvesoft.ai_repair_diy',
  'com.revolvesoft.blockpuzzle',
  'com.revolvesoft.multitimer',
  'ai.wiseapps.heatcheck',
  'ai.wiseapps.landlap',
  'ai.wiseapps.ringsay',
  'ai.wiseapps.duskdial',
  'ai.wiseapps.layerpin',
  'ai.wiseapps.saypace',
]

export const apps = {
  'com.rs.data_usage': {
    icon: '/apps/com.rs.data_usage.png',
    privacy: '/privacy/data-usage/',
    paid: false,
    name: { en: 'Data Usage Tracker Monitor', tr: 'Veri Takibi ve Monitör Mobil' },
    summary: {
      en: 'Mobile and Wi‑Fi usage in real time, with plan limits, alerts and home screen widgets.',
      tr: 'Mobil ve Wi‑Fi kullanımını anlık gösterir; plan limiti, uyarılar ve ana ekran widget’ları sunar.',
    },
    facts: { en: [], tr: [] },
  },
  'ai.wiseapps.whatismyip': {
    icon: '/apps/ai.wiseapps.whatismyip.png',
    privacy: '/privacy/what-is-my-ip/',
    paid: false,
    name: { en: 'What Is My IP? VPN & DNS Check', tr: 'What Is My IP? VPN & DNS Check' },
    summary: {
      en: 'Your public IPv4 and IPv6, provider and location, plus VPN, DNS leak and CGNAT checks.',
      tr: 'Genel IPv4 ve IPv6 adresiniz, servis sağlayıcınız ve konumunuz; VPN, DNS sızıntısı ve CGNAT kontrolü.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'ai.wiseapps.simtoolkit': {
    icon: '/apps/ai.wiseapps.simtoolkit.png',
    privacy: '/privacy/sim-toolkit/',
    paid: false,
    name: { en: 'SIM Toolkit: Network & Signal', tr: 'SIM Toolkit: Network & Signal' },
    summary: {
      en: 'SIM and signal details in plain language: 5G and LTE bands, dual SIM, USSD, and what to fix.',
      tr: 'SIM ve sinyal bilgisini anlaşılır dille verir: 5G/LTE bantları, çift SIM, USSD ve çözüm adımları.',
    },
    facts: { en: [], tr: [] },
  },
  'com.revolvesoft.device_info': {
    icon: '/apps/com.revolvesoft.device_info.jpg',
    privacy: '/privacy/device-info/',
    paid: false,
    name: { en: 'Device Info: CPU & System Info', tr: 'Cihaz Bilgisi: CPU & Sistem' },
    summary: {
      en: 'Phone hardware and system details: CPU, RAM, battery, sensors, network and storage, with hardware tests.',
      tr: 'Telefonun donanım ve sistem bilgileri: CPU, RAM, pil, sensörler, ağ ve depolama; donanım testleriyle.',
    },
    facts: { en: [], tr: [] },
  },
  'ai.wiseapps.archiver': {
    icon: '/apps/ai.wiseapps.archiver.png',
    privacy: '/privacy/archiver/',
    paid: false,
    name: { en: 'Archiver: ZIP & RAR Extractor', tr: 'Archiver: ZIP & RAR Çıkarıcı' },
    summary: {
      en: 'Open, extract and create ZIP, RAR, 7Z and other archives, and browse them like folders.',
      tr: 'ZIP, RAR, 7Z ve diğer arşivleri açar, çıkarır ve oluşturur; arşivlerde klasör gibi gezinirsiniz.',
    },
    facts: { en: ['No ads'], tr: ['Reklamsız'] },
  },
  'com.rs.qr_scanner': {
    icon: '/apps/com.rs.qr_scanner.png',
    privacy: '/privacy/qr-scanner/',
    paid: false,
    name: { en: 'QR Code & Barcode Scanner', tr: 'QR Kod & Barkod Okuyucu' },
    summary: {
      en: 'Scan and create QR codes and barcodes, check links before opening them, and export history to CSV.',
      tr: 'QR kod ve barkod okur ve oluşturur; bağlantıları açmadan önce gösterir, geçmişi CSV olarak dışa aktarır.',
    },
    facts: { en: [], tr: [] },
  },
  'com.rs.qr_scanner.pro': {
    icon: '/apps/com.rs.qr_scanner.pro.png',
    privacy: '/privacy/qr-scanner-pro/',
    paid: true,
    name: { en: 'QR & Barcode Scanner: No Ads', tr: 'Reklamsız QR Kod Tarayıcı' },
    summary: {
      en: 'The same scanner as a one-time purchase, with no ad SDK and no internet permission.',
      tr: 'Aynı tarayıcının tek seferlik ücretli sürümü; reklam SDK’sı ve internet izni yok.',
    },
    facts: { en: ['No ads'], tr: ['Reklamsız'] },
  },
  'com.revolvesoft.ai_repair_diy': {
    icon: '/apps/com.revolvesoft.ai_repair_diy.png',
    privacy: '/privacy/ai-repair-diy/',
    paid: false,
    name: { en: 'AI Repair DIY: Photo Fix Guide', tr: 'AI Tamir DIY: Fotoğrafla Onar' },
    summary: {
      en: 'Photograph something broken and get the likely fault, the tools, a cost estimate and safe repair steps.',
      tr: 'Bozulan şeyin fotoğrafını çekin; olası arızayı, gereken aletleri, tahmini maliyeti ve güvenli onarım adımlarını görün.',
    },
    facts: { en: ['First guide free'], tr: ['İlk rehber ücretsiz'] },
  },
  'ai.wiseapps.batterylens': {
    icon: '/apps/ai.wiseapps.batterylens.png',
    privacy: '/privacy/battery-lens/',
    paid: false,
    name: { en: 'Battery Lens: Charge Monitor', tr: 'Battery Lens: Charge Monitor' },
    summary: {
      en: 'Battery condition, charging power, temperature alerts and charge history.',
      tr: 'Pil durumu, şarj gücü, sıcaklık uyarıları ve şarj geçmişi.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'com.revolvesoft.blockpuzzle': {
    icon: '/apps/com.revolvesoft.blockpuzzle.png',
    privacy: '/privacy/block-puzzle/',
    paid: false,
    name: { en: 'Block Puzzle: Iznik Tiles', tr: 'Blok Bulmaca: Çini' },
    summary: {
      en: 'A relaxed block puzzle on an 8×8 board with Iznik tile artwork. No timer.',
      tr: '8×8 tahtada, İznik çinisi desenli sakin bir blok bulmaca. Süre sınırı yok.',
    },
    facts: { en: ['Works offline'], tr: ['İnternetsiz çalışır'] },
  },
  'com.revolvesoft.multitimer': {
    icon: '/apps/com.revolvesoft.multitimer.png',
    privacy: '/privacy/multitimer-live/',
    paid: false,
    // Not public on Google Play yet (store page returns 404 on 16 Dec 2026). Remove this flag once it is live.
    upcoming: true,
    name: { en: 'MultiTimer Live: Multi Timer', tr: 'MultiTimer Live: Çoklu Sayaç' },
    summary: {
      en: 'Run several timers at once and see the time left on your lock screen and status bar.',
      tr: 'Birden çok zamanlayıcıyı aynı anda çalıştırın; kalan süreyi kilit ekranında ve durum çubuğunda görün.',
    },
    facts: { en: ['No account'], tr: ['Hesap gerekmez'] },
  },
  'ai.wiseapps.heatcheck': {
    icon: '/apps/ai.wiseapps.heatcheck.png',
    privacy: '/privacy/heatcheck/',
    paid: false,
    // Not public on Google Play yet (28 Dec 2026). Once the store page is live, remove this flag and add the app to index.html.
    upcoming: true,
    name: { en: 'HeatCheck: Phone Temperature', tr: 'HeatCheck: Telefon Sıcaklığı' },
    summary: {
      en: 'Live battery temperature with overheating alerts, history, a widget and the reading in your status bar.',
      tr: 'Canlı pil sıcaklığı, aşırı ısınma uyarıları, geçmiş, widget ve durum çubuğunda sıcaklık.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'ai.wiseapps.landlap': {
    icon: '/apps/ai.wiseapps.landlap.png',
    privacy: '/privacy/landlap/',
    paid: false,
    // Not public on Google Play yet (28 Dec 2026). Once the store page is live, remove this flag and add the app to index.html.
    upcoming: true,
    name: { en: 'LandLap: GPS Land Area Measure', tr: 'LandLap: Arazi ve Tarla Ölçme' },
    summary: {
      en: 'Measure land by walking its edge with GPS or tapping its corners on a satellite map, in hectares, acres or local units.',
      tr: 'Araziyi GPS ile çevresinde yürüyerek veya uydu haritasında köşelerine dokunarak ölçün; hektar, dönüm ve yerel birimlerle.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'ai.wiseapps.ringsay': {
    icon: '/apps/ai.wiseapps.ringsay.png',
    privacy: '/privacy/ringsay/',
    paid: false,
    // Not public on Google Play yet (28 Dec 2026). Once the store page is live, remove this flag and add the app to index.html.
    upcoming: true,
    name: { en: 'RingSay: Caller Name Announcer', tr: 'RingSay arayanın ismini söyler' },
    summary: {
      en: 'Says the name of the person calling out loud while the phone rings, in your language and without internet access.',
      tr: 'Telefon çalarken arayanın adını kendi dilinizde sesli söyler; internet erişimi yoktur.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'ai.wiseapps.duskdial': {
    icon: '/apps/ai.wiseapps.duskdial.png',
    privacy: '/privacy/duskdial/',
    paid: false,
    // Not public on Google Play yet (28 Dec 2026). Once the store page is live, remove this flag and add the app to index.html.
    upcoming: true,
    name: { en: 'DuskDial: Bedside Night Clock', tr: 'DuskDial: Gece ve Masa Saati' },
    summary: {
      en: 'Turns a charging phone into a bedside clock, with a red night look, a calendar and music buttons.',
      tr: 'Şarjdaki telefonu başucu saatine çevirir: kırmızı gece görünümü, takvim ve müzik düğmeleri.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'ai.wiseapps.layerpin': {
    icon: '/apps/ai.wiseapps.layerpin.png',
    privacy: '/privacy/layerpin/',
    paid: false,
    // Not public on Google Play yet (28 Dec 2026). Once the store page is live, remove this flag and add the app to index.html.
    upcoming: true,
    name: { en: 'KML, KMZ, GPX Viewer: LayerPin', tr: 'KML KMZ Dosya Açma: LayerPin' },
    summary: {
      en: 'Opens KML, KMZ, GPX and GeoJSON files on street and satellite maps, with measuring, pins and export.',
      tr: 'KML, KMZ, GPX ve GeoJSON dosyalarını sokak ve uydu haritasında açar; ölçüm, işaret ekleme ve dışa aktarma sunar.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
  'ai.wiseapps.saypace': {
    icon: '/apps/ai.wiseapps.saypace.png',
    privacy: '/privacy/saypace/',
    paid: false,
    // Not on Google Play yet (28 Dec 2026). Once the store page is live, remove this flag and add the app to index.html.
    upcoming: true,
    name: { en: 'SayPace Teleprompter for Video', tr: 'SayPace Video için Prompter' },
    summary: {
      en: 'Shows your script beside the camera lens while you film, and scrolls it along with your voice, offline.',
      tr: 'Çekim yaparken metninizi kameranın hemen yanında gösterir ve sesinizle birlikte, internetsiz ilerletir.',
    },
    facts: { en: ['No ads', 'No account'], tr: ['Reklamsız', 'Hesap gerekmez'] },
  },
}

export const appCount = Object.keys(apps).length
