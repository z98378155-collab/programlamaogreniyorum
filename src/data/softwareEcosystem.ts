export interface EcosystemItem {
  name: string;
  purpose: string;
  usageArea?: string;
}

export interface EcosystemSubgroup {
  title: string;
  description?: string;
  columns: [string, string] | [string, string, string];
  items: EcosystemItem[];
}

export interface EcosystemCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  subgroups: EcosystemSubgroup[];
}

export interface SoftwareTypeRow {
  type: string;
  description: string;
  examples: string;
}

export interface ProjectStackStep {
  layer: string;
  tools: string;
  role: string;
}

export interface StarterBundle {
  id: string;
  title: string;
  subtitle: string;
  tools: string[];
}

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  {
    id: 'os',
    number: '01',
    title: 'İşletim Sistemleri',
    summary:
      'Bilgisayarın, telefonun veya sunucunun temel yazılımıdır; donanım (işlemci, bellek, disk, ekran) ile uygulamalar arasında köprü kurar.',
    subgroups: [
      {
        title: 'Masaüstü ve Dizüstü İşletim Sistemleri',
        columns: ['İşletim Sistemi', 'Ne İşe Yarar?', 'Nerede Kullanılır?'],
        items: [
          { name: 'Windows', purpose: 'Bilgisayarları çalıştırır ve uygulamaları yönetir.', usageArea: 'Ev, ofis, oyun, şirket' },
          { name: 'macOS', purpose: 'Apple Mac bilgisayarların işletim sistemidir.', usageArea: 'Tasarım, yazılım, müzik, ofis' },
          { name: 'Linux', purpose: 'Açık kaynaklı işletim sistemi ailesidir.', usageArea: 'Sunucu, yazılım, güvenlik, masaüstü' },
          { name: 'Ubuntu', purpose: 'Kullanımı kolay Linux dağıtımıdır.', usageArea: 'Yazılım geliştirme, sunucu, masaüstü' },
          { name: 'Debian', purpose: 'Kararlı ve güvenilir Linux dağıtımıdır.', usageArea: 'Sunucu, teknik sistemler' },
          { name: 'Fedora', purpose: 'Yeni teknolojileri erken sunan Linux dağıtımıdır.', usageArea: 'Yazılım geliştirme, test' },
          { name: 'Linux Mint', purpose: 'Windows’a benzeyen kullanıcı dostu Linux sistemidir.', usageArea: 'Günlük masaüstü kullanımı' },
          { name: 'Kali Linux', purpose: 'Siber güvenlik testleri için hazırlanmıştır.', usageArea: 'Penetrasyon testi, güvenlik' },
          { name: 'Arch Linux', purpose: 'Deneyimli kullanıcıların özelleştirdiği Linux dağıtımıdır.', usageArea: 'İleri seviye kullanım' },
          { name: 'ChromeOS', purpose: 'Google’ın Chromebook cihazlarında kullandığı sistemdir.', usageArea: 'Eğitim, web uygulamaları' },
          { name: 'FreeBSD', purpose: 'Unix tabanlı açık kaynaklı işletim sistemidir.', usageArea: 'Sunucu, ağ, altyapı' },
        ],
      },
      {
        title: 'Mobil ve Giyilebilir İşletim Sistemleri',
        columns: ['İşletim Sistemi', 'Kullanıldığı Cihazlar'],
        items: [
          { name: 'Android', purpose: 'Samsung, Xiaomi, Oppo, Google Pixel ve diğer telefonlar' },
          { name: 'iOS', purpose: 'iPhone akıllı telefonları' },
          { name: 'iPadOS', purpose: 'iPad tabletleri' },
          { name: 'HarmonyOS', purpose: 'Huawei telefon, tablet ve ekosistem cihazları' },
          { name: 'watchOS', purpose: 'Apple Watch akıllı saatleri' },
          { name: 'Wear OS', purpose: 'Android tabanlı akıllı saatler' },
          { name: 'Tizen', purpose: 'Akıllı televizyonlar ve akıllı ev cihazları' },
        ],
      },
      {
        title: 'Sunucu İşletim Sistemleri',
        columns: ['Sistem', 'Kullanım Alanı'],
        items: [
          { name: 'Ubuntu Server', purpose: 'Web sunucusu, API, veritabanı' },
          { name: 'Debian Server', purpose: 'Kararlı ve uzun ömürlü sunucu altyapısı' },
          { name: 'Red Hat Enterprise Linux', purpose: 'Büyük şirketler ve kurumsal sunucular' },
          { name: 'AlmaLinux', purpose: 'Red Hat uyumlu ücretsiz kurumsal sunucu sistemi' },
          { name: 'Rocky Linux', purpose: 'Kurumsal Linux sunucuları' },
          { name: 'Windows Server', purpose: 'Microsoft tabanlı şirket ağları ve Active Directory' },
          { name: 'Unix / BSD', purpose: 'Ağ, güvenlik ve özel yüksek kararlılıklı sunucu sistemleri' },
        ],
      },
    ],
  },
  {
    id: 'desktop-apps',
    number: '02',
    title: 'Masaüstü Uygulamaları',
    summary:
      'Bilgisayara doğrudan kurulan ve Windows, macOS veya Linux üzerinde çalışan ofis, belge, tarayıcı, medya, video ve tasarım programları.',
    subgroups: [
      {
        title: 'Ofis ve Not Uygulamaları',
        columns: ['Uygulama', 'Ne İşe Yarar?'],
        items: [
          { name: 'Microsoft Word', purpose: 'Metin, dilekçe, rapor, sözleşme ve belge hazırlama' },
          { name: 'Microsoft Excel', purpose: 'Tablo, hesaplama, stok, bütçe ve raporlama' },
          { name: 'Microsoft PowerPoint', purpose: 'Sunum hazırlama' },
          { name: 'Microsoft Outlook', purpose: 'E-posta, takvim ve toplantı yönetimi' },
          { name: 'Microsoft Access', purpose: 'Küçük ve orta ölçekli veritabanı uygulamaları' },
          { name: 'LibreOffice (Writer / Calc / Impress)', purpose: 'Ücretsiz açık kaynak Word, Excel ve PowerPoint alternatifi' },
          { name: 'Apple Pages / Numbers / Keynote', purpose: 'Mac ve iPhone’da belge, tablo ve sunum hazırlama' },
          { name: 'WPS Office & OnlyOffice', purpose: 'Çoklu platform ofis belgeleri ve ekip çalışması' },
          { name: 'Obsidian', purpose: 'Notları bağlantılı bilgi ağı (Markdown) şeklinde saklama' },
          { name: 'Evernote & Notion', purpose: 'Not alma, veritabanı, proje ve dokümantasyon yönetimi' },
        ],
      },
      {
        title: 'PDF ve Belge Uygulamaları',
        columns: ['Uygulama', 'Kullanım Amacı'],
        items: [
          { name: 'Adobe Acrobat Reader / Pro', purpose: 'PDF okuma, düzenleme, imzalama ve birleştirme' },
          { name: 'Foxit PDF & PDF-XChange Editor', purpose: 'Hızlı PDF okuma, açıklama ekleme ve düzenleme' },
          { name: 'Sumatra PDF', purpose: 'Ultra hafif ve hızlı PDF okuyucu' },
          { name: 'DocuSign', purpose: 'Elektronik belge imzalama' },
          { name: 'Adobe Scan / Microsoft Lens / CamScanner', purpose: 'Telefonla belge ve kartvizit tarama' },
        ],
      },
      {
        title: 'İnternet Tarayıcıları',
        columns: ['Tarayıcı', 'Öne Çıkan Özelliği'],
        items: [
          { name: 'Google Chrome', purpose: 'En yaygın tarayıcı; güçlü DevTools geliştirici araçları' },
          { name: 'Mozilla Firefox', purpose: 'Gizlilik ve açık kaynak odaklı, bağımsız motor' },
          { name: 'Microsoft Edge', purpose: 'Windows ile derin entegrasyon ve düşük bellek modu' },
          { name: 'Safari', purpose: 'Apple cihazlarda yüksek pil verimliliği' },
          { name: 'Brave', purpose: 'Yerleşik reklam ve takipçi engelleme' },
          { name: 'Opera & Vivaldi', purpose: 'Ek yan araçlar ve ileri düzey kişiselleştirme' },
          { name: 'Tor Browser', purpose: 'Yüksek gizlilik ve anonim gezinme odaklı' },
        ],
      },
      {
        title: 'Medya, Ses ve Video Düzenleme',
        columns: ['Uygulama', 'Kullanım Alanı'],
        items: [
          { name: 'VLC Media Player / MPC-HC / Kodi', purpose: 'Her formatta video/ses oynatma ve medya merkezi' },
          { name: 'Spotify / iTunes / foobar2000', purpose: 'Müzik dinleme, medya arşivi ve gelişmiş ses oynatma' },
          { name: 'Audacity', purpose: 'Ücretsiz ses kaydı ve ses düzenleme' },
          { name: 'Adobe Premiere Pro & After Effects', purpose: 'Profesyonel video montajı, efekt ve hareketli grafik' },
          { name: 'DaVinci Resolve', purpose: 'Video kurgu, sinematik renk ve ses düzenleme' },
          { name: 'Final Cut Pro', purpose: 'Mac’te yüksek performanslı profesyonel video kurgu' },
          { name: 'CapCut / Filmora / Kdenlive / OpenShot', purpose: 'Hızlı ve erişilebilir masaüstü video düzenleme' },
          { name: 'OBS Studio', purpose: 'Ekran kaydı ve canlı yayın altyapısı' },
          { name: 'HandBrake & FFmpeg', purpose: 'Video format dönüştürme ve komut satırıyla ses/video işleme' },
        ],
      },
      {
        title: 'Görsel, Grafik, 3D ve Mühendislik Tasarımı',
        columns: ['Uygulama', 'Ne İşe Yarar?'],
        items: [
          { name: 'Figma & Penpot', purpose: 'Web ve mobil arayüz (UI/UX) tasarımı ve prototipleme' },
          { name: 'Canva', purpose: 'Hazır şablonlarla hızlı görsel ve sunum tasarımı' },
          { name: 'Adobe Photoshop / Affinity Photo / GIMP', purpose: 'Fotoğraf ve piksel tabanlı görsel düzenleme' },
          { name: 'Adobe Illustrator / CorelDRAW / Inkscape', purpose: 'Logo, ikon ve vektörel çizim tasarımı' },
          { name: 'Adobe InDesign', purpose: 'Kitap, dergi, katalog ve broşür dizgisi' },
          { name: 'Krita', purpose: 'Dijital çizim ve illüstrasyon boyama' },
          { name: 'Blender', purpose: 'Açık kaynak 3D modelleme, animasyon ve render' },
          { name: 'AutoCAD / SolidWorks / SketchUp', purpose: 'Teknik çizim, mimari ve 3D mekanik mühendislik tasarımı' },
        ],
      },
    ],
  },
  {
    id: 'dev-code',
    number: '03',
    title: 'Kod Yazma, IDE’ler ve Kod Platformları',
    summary:
      'Kaynak kod yazma, derleme, hata ayıklama, sürüm kontrolü ve ekip içi kod inceleme için kullanılan geliştirici araçları.',
    subgroups: [
      {
        title: 'Kod Editörleri',
        columns: ['Uygulama', 'Kullanım Alanı'],
        items: [
          { name: 'Visual Studio Code', purpose: 'Genel amaçlı, eklenti destekli modern kod editörü' },
          { name: 'Cursor & Zed', purpose: 'Yapay zekâ destekli ve ultra hızlı yeni nesil kod editörleri' },
          { name: 'Sublime Text & Notepad++', purpose: 'Hızlı, hafif ve anında açılan metin/kod düzenleme' },
          { name: 'Vim / Neovim / Emacs', purpose: 'Terminal tabanlı, klavye odaklı ve sonsuz özelleştirilebilir editörler' },
        ],
      },
      {
        title: 'IDE (Tümleşik Geliştirme Ortamları)',
        columns: ['IDE', 'Kullanım Alanı'],
        items: [
          { name: 'Visual Studio & JetBrains Rider', purpose: 'C#, .NET, C++, masaüstü, web ve oyun geliştirme' },
          { name: 'IntelliJ IDEA / Eclipse / NetBeans', purpose: 'Java, Kotlin ve kurumsal backend uygulamaları' },
          { name: 'PyCharm & Thonny', purpose: 'Profesyonel Python geliştirme ve Python öğrenme' },
          { name: 'WebStorm & PhpStorm', purpose: 'JavaScript/TypeScript ve PHP web geliştirme' },
          { name: 'Android Studio & Xcode', purpose: 'Android ve Apple (iOS/macOS) yerel uygulama geliştirme' },
          { name: 'CLion & Arduino IDE', purpose: 'C/C++ sistem programlama ve Arduino/elektronik kartlar' },
        ],
      },
      {
        title: 'Git ve Kod Barındırma Platformları',
        columns: ['Platform', 'Ne İşe Yarar?'],
        items: [
          { name: 'Git', purpose: 'Bilgisayarda sürüm takibi, branch (dal) açma ve değişiklik birleştirme' },
          { name: 'GitHub', purpose: 'Bulut kod depolama, açık kaynak, portföy, Pull Request ve Actions CI/CD' },
          { name: 'GitLab', purpose: 'Uçtan uca DevOps, otomatik test/dağıtım ve kurumsal self-hosted barındırma' },
          { name: 'Bitbucket', purpose: 'Atlassian (Jira & Confluence) ile bütünleşik ekip depoları' },
          { name: 'Azure DevOps', purpose: 'Microsoft ekosisteminde depo, görev, test ve CI/CD yönetimi' },
          { name: 'SourceForge & Codeberg', purpose: 'Açık kaynak ve özgür yazılım odaklı Git barındırma platformları' },
        ],
      },
    ],
  },
  {
    id: 'hosting-cloud',
    number: '04',
    title: 'Web Yayınlama, Bulut, Alan Adı ve Sunucu Altyapısı',
    summary:
      'Geliştirilen web ve backend uygulamalarını internete açma, ölçeklendirme, güvenli tutma ve yönetme platformları.',
    subgroups: [
      {
        title: 'Web Uygulaması & Backend Yayınlama Platformları',
        columns: ['Platform', 'Uygun Olduğu Projeler ve Özellikler'],
        items: [
          { name: 'Vercel', purpose: 'Next.js, React, Vue, Astro; otomatik GitHub dağıtımı, önizleme linki, CDN, SSL, Serverless' },
          { name: 'Netlify', purpose: 'Statik siteler, React/Vue uygulamaları, formlar ve kolay API fonksiyonları' },
          { name: 'GitHub Pages', purpose: 'Kişisel portföy, dokümantasyon ve statik HTML/CSS/JS siteleri' },
          { name: 'Cloudflare Pages', purpose: 'Statik yayınlama + küresel CDN, DNS, güvenlik ve Edge Functions' },
          { name: 'Firebase Hosting', purpose: 'Firebase backend servisleriyle bütünleşik hızlı web yayını' },
          { name: 'Render & Railway', purpose: 'Backend API, veritabanı, worker servisleri ve otomatik dağıtım' },
          { name: 'Fly.io & Heroku', purpose: 'Uygulamaları dünya genelinde farklı bölgelerde kolayca çalıştırma (PaaS)' },
          { name: 'DigitalOcean', purpose: 'Sanal sunucu (Droplet), yönetilen veritabanı, Kubernetes ve depolama' },
        ],
      },
      {
        title: 'Büyük Bulut Sağlayıcıları (Cloud)',
        columns: ['Platform', 'Başlıca Hizmetler'],
        items: [
          { name: 'AWS (Amazon Web Services)', purpose: 'EC2 (sunucu), S3 (depolama), RDS (SQL), Lambda (sunucusuz), CloudFront, Route 53, ECS/EKS, DynamoDB' },
          { name: 'Microsoft Azure', purpose: 'Sanal makineler, web uygulamaları, SQL veritabanları, yapay zekâ ve kurumsal kimlik yönetimi' },
          { name: 'Google Cloud (GCP)', purpose: 'Compute Engine, Cloud Run, BigQuery, Cloud SQL, Firebase ve yapay zekâ servisleri' },
        ],
      },
      {
        title: 'Web Sunucuları, Konteynerler, Güvenlik ve SSH Araçları',
        columns: ['Uygulama', 'Kullanım Amacı'],
        items: [
          { name: 'Nginx / Apache / Caddy / IIS / LiteSpeed', purpose: 'Web sitesi sunma ve ters proxy (reverse proxy) yönetimi' },
          { name: 'Docker / Podman / Docker Compose', purpose: 'Uygulamaları ve çoklu servisleri taşınabilir konteynerlerde çalıştırma' },
          { name: 'Kubernetes', purpose: 'Yüzlerce konteyneri otomatik ölçekleme ve orkestrasyon' },
          { name: 'VirtualBox / VMware / Proxmox', purpose: 'Sanal bilgisayar ve sunucu sanallaştırma yönetimi' },
          { name: 'Cloudflare / Akamai / Fastly', purpose: 'DNS, CDN hızlandırma, SSL ve DDoS koruması' },
          { name: "Let's Encrypt / AWS WAF / Fail2ban / CrowdSec", purpose: 'Ücretsiz SSL sertifikası ve sunucu saldırı engelleme' },
          { name: 'OpenSSH / PuTTY / MobaXterm / Termius', purpose: 'Uzak sunuculara güvenli SSH terminal bağlantısı' },
          { name: 'FileZilla & WinSCP', purpose: 'FTP / SFTP üzerinden sunucuya dosya aktarımı' },
          { name: 'Namecheap / GoDaddy / Porkbun / Turhost / Natro / Hostinger', purpose: 'Alan adı (domain) tescili ve klasik web hosting' },
        ],
      },
    ],
  },
  {
    id: 'web-apps',
    number: '05',
    title: 'Web Uygulamaları (İletişim, Doküman, Sosyal & Eğitim)',
    summary:
      'Kurulum gerektirmeden doğrudan tarayıcı üzerinden çalışan ve kullanıcıya etkileşimli işlem yaptıran web yazılımları.',
    subgroups: [
      {
        title: 'İletişim ve Ekip Haberleşme Web Uygulamaları',
        columns: ['Uygulama', 'Kullanım Amacı'],
        items: [
          { name: 'Gmail & Outlook Web', purpose: 'E-posta gönderme, alma ve takvim yönetimi' },
          { name: 'Google Meet / Zoom / Microsoft Teams', purpose: 'Görüntülü toplantı, online eğitim ve kurumsal ekip sohbeti' },
          { name: 'Slack & Discord', purpose: 'Yazılım ekipleri için kanal tabanlı yazışma ve sesli topluluk iletişimi' },
          { name: 'WhatsApp Web / Telegram Web / Messenger', purpose: 'Tarayıcı üzerinden anlık mesajlaşma' },
        ],
      },
      {
        title: 'Doküman, Diyagram ve Çalışma Alanları',
        columns: ['Uygulama', 'Ne İşe Yarar?'],
        items: [
          { name: 'Google Docs / Sheets / Slides / Drive', purpose: 'Online belge, hesap tablosu, sunum ve bulut depolama' },
          { name: 'Microsoft 365 Web', purpose: 'Word, Excel ve PowerPoint’in tarayıcı sürümleri' },
          { name: 'Notion & Confluence', purpose: 'Proje dokümantasyonu, şirket bilgi bankası ve not yönetimi' },
          { name: 'Airtable & Coda', purpose: 'Elektronik tablo kolaylığını ilişkisel veritabanıyla birleştirme' },
          { name: 'Miro & Lucidchart', purpose: 'Online beyaz tahta, UML diyagramı ve akış şeması çizimi' },
        ],
      },
      {
        title: 'Sosyal Medya, Portföy ve Eğitim Platformları',
        columns: ['Uygulama', 'Kullanım Alanı'],
        items: [
          { name: 'LinkedIn', purpose: 'Profesyonel kariyer ağı ve mühendislik iş ilanları' },
          { name: 'Behance & Dribbble', purpose: 'UI/UX ve görsel tasarım portföyü sergileme' },
          { name: 'YouTube / Instagram / X / Reddit / Twitch / Pinterest / TikTok', purpose: 'Video, topluluk tartışmaları, canlı yayın ve içerik paylaşımı' },
          { name: 'freeCodeCamp / W3Schools / Codecademy', purpose: 'İnteraktif yazılım ve web geliştirme öğrenimi' },
          { name: 'Coursera / edX / Udemy / Khan Academy', purpose: 'Üniversite, akademi ve mesleki sertifika kursları' },
          { name: 'Duolingo & Quizlet', purpose: 'Yabancı dil öğrenme ve bilgi kartlarıyla tekrar' },
        ],
      },
    ],
  },
  {
    id: 'backend-db-storage',
    number: '06',
    title: 'Backend (BaaS), Headless CMS ve Bulut Depolama',
    summary:
      'Hazır kimlik doğrulama, veritabanı, içerik yönetimi ve medya barındırma sunan modern uygulama altyapıları.',
    subgroups: [
      {
        title: 'Veritabanı, BaaS ve Headless CMS Platformları',
        columns: ['Platform', 'Sağladığı Hizmetler'],
        items: [
          { name: 'Firebase', purpose: 'Kimlik doğrulama, Firestore, Realtime DB, dosya depolama, push bildirim ve hosting' },
          { name: 'Supabase', purpose: 'PostgreSQL veritabanı, Auth, Storage, gerçek zamanlı abonelik ve otomatik API' },
          { name: 'Appwrite & PocketBase', purpose: 'Açık kaynak ve tek dosyalı hafif backend çözümleri' },
          { name: 'MongoDB Atlas / Neon / PlanetScale / Redis Cloud', purpose: 'Bulutta yönetilen NoSQL, PostgreSQL, MySQL ve önbellek servisleri' },
          { name: 'Hasura & Directus', purpose: 'Mevcut veritabanı üzerine anında GraphQL/REST API ve yönetim paneli kurma' },
          { name: 'Strapi / Sanity / Contentful', purpose: 'Web ve mobil uygulamalara API ile içerik sunan Headless CMS sistemleri' },
        ],
      },
      {
        title: 'Dosya ve Medya Depolama Uygulamaları',
        columns: ['Uygulama', 'Kullanım Amacı'],
        items: [
          { name: 'Amazon S3 & Backblaze B2', purpose: 'Uygulamalar için ölçeklenebilir ve uygun maliyetli nesne depolama' },
          { name: 'Cloudinary & Imgix', purpose: 'Görsel/video barındırma, otomatik boyutlandırma ve format optimizasyonu' },
          { name: 'Google Drive / OneDrive / Dropbox / iCloud / Box / MEGA', purpose: 'Kişisel ve kurumsal dosya senkronizasyonu ve paylaşımı' },
          { name: 'WeTransfer', purpose: 'Hesap gerektirmeden büyük dosyaları hızlıca gönderme' },
        ],
      },
    ],
  },
  {
    id: 'ecommerce-business',
    number: '07',
    title: 'E-Ticaret, Ödeme, ERP, CRM ve Pazarlama',
    summary:
      'Online mağaza kurma, Türkiye ve küresel ödeme alma, stok/muhasebe takibi ve müşteri ilişkileri yazılımları.',
    subgroups: [
      {
        title: 'E-Ticaret Altyapıları ve Pazaryerleri',
        columns: ['Platform', 'Ne İşe Yarar?'],
        items: [
          { name: 'Shopify / BigCommerce / Wix / Squarespace', purpose: 'Kod yazmadan veya hızlı kurulumla uluslararası online mağaza açma' },
          { name: 'WooCommerce / PrestaShop / Magento / OpenCart', purpose: 'Açık kaynaklı ve yüksek özelleştirilebilir e-ticaret sistemleri' },
          { name: 'Medusa & Saleor', purpose: 'Geliştiriciler için modern API tabanlı (headless) e-ticaret altyapıları' },
          { name: 'ikas / Ticimax / IdeaSoft / T-Soft / PlatinMarket / Shopier', purpose: 'Türkiye’ye özel kargo, e-fatura ve pazaryeri entegrasyonlu e-ticaret sistemleri' },
          { name: 'Trendyol / Hepsiburada / Amazon / n11 / Etsy / eBay / Dolap', purpose: 'Hazır trafik üzerinde ürün listeleme ve satış yapılan pazaryerleri' },
        ],
      },
      {
        title: 'Ödeme, ERP, CRM ve E-Posta Pazarlama',
        columns: ['Uygulama', 'Kullanım Alanı'],
        items: [
          { name: 'Stripe / PayPal / Adyen / Paddle / Wise / Payoneer', purpose: 'Uluslararası online kart, abonelik ve yazılım ödemeleri' },
          { name: 'iyzico / PayTR / Sipay / Param / Moka', purpose: 'Türkiye’de sanal POS ve taksitli online ödeme altyapıları' },
          { name: 'SAP / Oracle NetSuite / Odoo / Logo ERP / Netsis / Mikro / Paraşüt', purpose: 'Stok, fatura, ön muhasebe ve kurumsal kaynak planlama (ERP)' },
          { name: 'Salesforce / HubSpot / Zoho CRM / Pipedrive / Dynamics 365', purpose: 'Müşteri ilişkileri ve satış hunisi yönetimi (CRM)' },
          { name: 'Intercom / Zendesk / Freshdesk', purpose: 'Canlı müşteri desteği ve destek bileti (ticket) yönetimi' },
          { name: 'SendGrid / Amazon SES / Mailchimp / Brevo / Klaviyo', purpose: 'Uygulamalardan otomatik işlem e-postaları ve kampanya gönderimi' },
        ],
      },
    ],
  },
  {
    id: 'pm-automation-ai',
    number: '08',
    title: 'Proje Yönetimi, Otomasyon, Analiz/SEO ve Yapay Zekâ',
    summary:
      'Ekip iş akışlarını yönetme, tekrarlayan görevleri otomatikleştirme, kullanıcı davranışını ölçme ve yapay zekâ araçları.',
    subgroups: [
      {
        title: 'Proje ve Görev Yönetimi',
        columns: ['Uygulama', 'Kullanım Alanı'],
        items: [
          { name: 'Jira / Linear / YouTrack / Redmine', purpose: 'Yazılım sprint planlama, hata (bug) takibi ve çevik mühendislik yönetimi' },
          { name: 'Trello / Asana / ClickUp / Monday.com / Basecamp', purpose: 'Kartlar ve zaman çizelgeleriyle genel ekip proje takibi' },
          { name: 'GitHub Projects / Notion / Todoist / Microsoft Planner', purpose: 'Depo bağlantılı görev takibi ve kişisel planlama' },
        ],
      },
      {
        title: 'İş Akışı ve CI/CD Otomasyonu',
        columns: ['Uygulama', 'Ne İşe Yarar?'],
        items: [
          { name: 'Zapier / Make / IFTTT', purpose: 'Farklı uygulamaları (ör. Gmail → Trello → Slack) kodsuz bağlama' },
          { name: 'n8n', purpose: 'Kendi sunucuna kurulabilen açık kaynaklı güçlü otomasyon motoru' },
          { name: 'Microsoft Power Automate', purpose: 'Excel, Outlook, Teams ve Microsoft 365 süreç otomasyonu' },
          { name: 'GitHub Actions & Jenkins', purpose: 'Her kod kaydında otomatik derleme, test ve sunucuya dağıtım (CI/CD)' },
        ],
      },
      {
        title: 'Analiz, SEO ve Performans Ölçümü',
        columns: ['Uygulama', 'Ölçtüğü Bilgiler'],
        items: [
          { name: 'Google Analytics & Search Console', purpose: 'Ziyaretçi trafiği, arama kelimeleri, indeks durumu ve dönüşüm oranları' },
          { name: 'Microsoft Clarity & Hotjar', purpose: 'Isı haritası (heatmap), tıklama kayıtları ve kullanıcı oturum analizi' },
          { name: 'Ahrefs / Semrush / Screaming Frog', purpose: 'Teknik SEO taraması, rakip ve anahtar kelime analizi' },
          { name: 'PageSpeed Insights', purpose: 'Web sayfasının açılış hızı ve Core Web Vitals performans denetimi' },
        ],
      },
      {
        title: 'Yapay Zekâ Uygulamaları',
        columns: ['Uygulama', 'Kullanım Amacı'],
        items: [
          { name: 'ChatGPT / Claude / Google Gemini / Perplexity', purpose: 'Metin, kod analizi, araştırma, özetleme ve problem çözme' },
          { name: 'GitHub Copilot / Cursor / Windsurf', purpose: 'IDE içinde gerçek zamanlı kod tamamlama ve yeniden düzenleme' },
          { name: 'Midjourney / DALL·E / Adobe Firefly / Canva Magic Studio', purpose: 'Görsel oluşturma ve tasarım üretimi' },
          { name: 'Runway / Pika / ElevenLabs / Whisper / Suno', purpose: 'Video üretimi, seslendirme, konuşmayı yazıya çevirme ve müzik' },
        ],
      },
    ],
  },
  {
    id: 'mobile-desktop-game',
    number: '09',
    title: 'Mobil, Masaüstü ve Oyun Geliştirme Teknolojileri',
    summary:
      'Telefon, bilgisayar ve 2D/3D oyun uygulamaları geliştirmek için kullanılan resmi SDK’lar, çapraz platform çatılar ve oyun motorları.',
    subgroups: [
      {
        title: 'Mobil Uygulama Geliştirme',
        columns: ['Araç / Çatı', 'Ne İşe Yarar?'],
        items: [
          { name: 'Kotlin + Jetpack Compose + Android Studio', purpose: 'Modern yerel Android uygulamaları ve Google Play Console yayını' },
          { name: 'Swift + SwiftUI + Xcode + TestFlight', purpose: 'Yerel iPhone/iPad uygulamaları ve App Store Connect yayını' },
          { name: 'Flutter (Dart)', purpose: 'Tek kod tabanıyla Android, iOS, web ve masaüstü uygulama' },
          { name: 'React Native & Expo', purpose: 'JavaScript/TypeScript ile Android ve iOS uygulama geliştirme' },
          { name: '.NET MAUI / Ionic / Capacitor', purpose: 'C# veya web teknolojileriyle çoklu platform mobil uygulama' },
        ],
      },
      {
        title: 'Masaüstü Uygulaması Geliştirme Teknolojileri',
        columns: ['Teknoloji', 'Uygun Olduğu Platform'],
        items: [
          { name: 'Electron (VS Code, Discord, Slack, Spotify)', purpose: 'JavaScript/HTML/CSS ile Windows, macOS ve Linux masaüstü uygulamaları' },
          { name: 'Tauri', purpose: 'Rust çekirdekli, Electron’dan çok daha hafif web tabanlı masaüstü' },
          { name: 'C# WPF / Windows Forms / .NET MAUI', purpose: 'Windows ve çoklu platform kurumsal masaüstü uygulamaları' },
          { name: 'Qt / GTK / JavaFX / Flutter Desktop / SwiftUI', purpose: 'Yüksek performanslı çoklu platform veya Apple yerel arayüzler' },
          { name: 'PyQt & Tkinter', purpose: 'Python ile görsel masaüstü araçları geliştirme' },
        ],
      },
      {
        title: 'Oyun Geliştirme Motorları ve 3D Araçları',
        columns: ['Uygulama', 'Ne İşe Yarar?'],
        items: [
          { name: 'Unity (C#)', purpose: 'Mobil, masaüstü ve konsol için en yaygın 2D ve 3D oyun motoru' },
          { name: 'Unreal Engine (C++ / Blueprint)', purpose: 'Fotogerçekçi AAA kalitesinde 3D oyun ve simülasyon geliştirme' },
          { name: 'Godot', purpose: 'Tamamen açık kaynaklı, hafif 2D ve 3D oyun motoru' },
          { name: 'GameMaker / Construct / Roblox Studio', purpose: 'Hızlı 2D oyunlar ve çevrimiçi oyun dünyaları oluşturma' },
          { name: 'Blender / Maya / ZBrush / Substance 3D / FMOD / Git LFS', purpose: '3D modelleme, kaplama, oyun sesi ve büyük varlık sürümleme' },
        ],
      },
    ],
  },
];

export const SOFTWARE_TYPES_COMPARISON: SoftwareTypeRow[] = [
  { type: 'İşletim Sistemi', description: 'Bilgisayarın veya telefonun donanımını ve temelini yönetir', examples: 'Windows, macOS, Linux, Android, iOS' },
  { type: 'Masaüstü Uygulaması', description: 'Doğrudan bilgisayara kurulur ve yerel kaynakları kullanır', examples: 'Word, Photoshop, VLC, Visual Studio' },
  { type: 'Web Sitesi', description: 'Tarayıcıda ağırlıklı olarak bilgi ve içerik gösterir', examples: 'Kurumsal tanıtım sitesi, blog, portföy' },
  { type: 'Web Uygulaması', description: 'Tarayıcıda etkileşimli veri işleme ve kullanıcı işlemi yaptırır', examples: 'Gmail, banka şubesi, Figma, Notion' },
  { type: 'Mobil Uygulama', description: 'Akıllı telefon ve tabletler için tasarlanır', examples: 'WhatsApp, Instagram, Halı Saha Rezervasyon' },
  { type: 'Sunucu Uygulaması', description: 'Uzak makinelerde 7/24 çalışarak istemcilere yanıt üretir', examples: 'REST API, Node.js / Spring backend' },
  { type: 'Veritabanı Uygulaması', description: 'Yapısal veya belgesel verileri güvenli ve hızlı saklar', examples: 'PostgreSQL, SQL Server, Oracle, MongoDB' },
  { type: 'E-Ticaret Uygulaması', description: 'Ürün kataloğu, sepet, stok ve online ödeme sağlar', examples: 'Shopify, WooCommerce, ikas' },
  { type: 'Geliştirme Uygulaması', description: 'Kod yazmayı, derlemeyi ve hata ayıklamayı sağlar', examples: 'VS Code, IntelliJ IDEA, PyCharm' },
  { type: 'Otomasyon Uygulaması', description: 'Olaylar tetiklendiğinde tekrarlanan işleri kendiliğinden yürütür', examples: 'Zapier, Make, n8n, GitHub Actions' },
  { type: 'Bulut Platformu', description: 'İsteğe bağlı sanal sunucu, depolama ve yönetilen servis sunar', examples: 'AWS, Microsoft Azure, Google Cloud' },
  { type: 'Yapay Zekâ Uygulaması', description: 'Metin, kod, görsel veya ses üreterek karar ve üretimi destekler', examples: 'ChatGPT, Gemini, Claude, Copilot' },
];

export const ECOMMERCE_BLUEPRINT_STACK: ProjectStackStep[] = [
  { layer: 'UI/UX & Görsel Tasarım', tools: 'Figma + Canva', role: 'Figma sitenin ekranlarını tasarlar; Canva kampanya ve sosyal medya görsellerini hazırlar.' },
  { layer: 'Kod Yazma & Sürüm Kontrolü', tools: 'VS Code + Git + GitHub', role: 'Kaynak kod yazılır, dallar yönetilir ve ekip geçmişi güvenle saklanır.' },
  { layer: 'Frontend & Yayınlama', tools: 'React / Next.js + Vercel', role: 'Hızlı kullanıcı arayüzü geliştirilir ve her commit’te otomatik olarak internete açılır.' },
  { layer: 'Backend & Sunucu Yayını', tools: 'Node.js / Laravel + Render / Railway', role: 'Sipariş, stok ve sepet iş kuralları uzak API sunucusunda 7/24 çalışır.' },
  { layer: 'Veritabanı & Ürün Görselleri', tools: 'PostgreSQL / Supabase + Cloudinary / Amazon S3', role: 'Ürünler, kullanıcılar ve siparişler ilişkisel tablolarda; görseller CDN üzerinde tutulur.' },
  { layer: 'Alan Adı, DNS & Güvenlik', tools: 'Namecheap / Turhost + Cloudflare', role: 'Alan adı yönetilir; SSL şifreleme, CDN hızlandırma ve DDoS koruması sağlanır.' },
  { layer: 'Ödeme & Kargo Entegrasyonu', tools: 'iyzico / PayTR / Stripe + Kargo API', role: 'Güvenli kart tahsilatı yapılır ve kargo takip numaraları otomatik üretilir.' },
  { layer: 'E-Posta, CRM & Muhasebe', tools: 'SendGrid / Brevo + HubSpot + Paraşüt / Logo', role: 'Sipariş bildirimleri gider, müşteri kayıtları tutulur ve e-fatura kesilir.' },
  { layer: 'Analiz, Görev & Otomasyon', tools: 'Google Analytics + Jira / Trello + Make / n8n', role: 'Ziyaretçi trafiği ölçülür, ekip görevleri yönetilir ve yeni sipariş bildirimleri otomatikleşir.' },
];

export const STARTER_BUNDLES: StarterBundle[] = [
  {
    id: 'basic-web',
    title: 'Basit Web Sitesi Seti',
    subtitle: 'Kişisel portföy, tanıtım sitesi ve hızlı yayınlama',
    tools: ['Canva', 'Visual Studio Code', 'GitHub', 'Vercel', 'Cloudflare', 'Google Analytics'],
  },
  {
    id: 'modern-webapp',
    title: 'Modern Web Uygulaması Seti',
    subtitle: 'Kullanıcı girişli, veritabanlı tam yığın (Full-Stack) projeler',
    tools: ['Figma', 'Visual Studio Code', 'React / Next.js', 'GitHub', 'Vercel', 'Supabase', 'Cloudinary'],
  },
  {
    id: 'ecommerce',
    title: 'E-Ticaret Başlangıç Seti',
    subtitle: 'Hızlı mağaza kurulumu, ödeme ve muhasebe entegrasyonu',
    tools: ['Shopify / WooCommerce', 'Canva', 'iyzico / PayTR / Stripe', 'Google Analytics', 'Mailchimp / Brevo', 'Cloudflare', 'Paraşüt / Logo'],
  },
  {
    id: 'enterprise',
    title: 'Kurumsal Yazılım Seti',
    subtitle: 'Büyük ölçekli şirket içi iş yazılımları ve analitik',
    tools: ['Visual Studio', 'C# / .NET', 'Microsoft SQL Server', 'Azure DevOps', 'Microsoft Azure', 'Microsoft Teams', 'Power BI', 'Dynamics 365'],
  },
  {
    id: 'mobile',
    title: 'Mobil Uygulama Seti',
    subtitle: 'Android ve iOS mağazalarına uçtan uca yayın',
    tools: ['Figma', 'Android Studio / Xcode', 'Flutter / React Native', 'Firebase', 'GitHub', 'Google Play Console', 'App Store Connect'],
  },
  {
    id: 'pro-team',
    title: 'Profesyonel Yazılım Ekibi Seti',
    subtitle: 'Ölçeklenebilir mikroservis, DevOps ve izleme kültürü',
    tools: ['GitHub / GitLab', 'Jira & Confluence', 'Slack', 'Docker & Kubernetes', 'AWS / Azure / GCP', 'Sentry & Datadog', 'GitHub Actions / Jenkins'],
  },
];
