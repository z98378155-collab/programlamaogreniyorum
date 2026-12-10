import type { KnowledgeEntry } from './knowledgeRepository';

export function buildBgdDefenseBook1ExpandedContent(): string {
  return `## BGD Siber Güvenlik ve Savunma Kitap Serisi 1: Farkındalık ve Caydırıcılık (Grafiker Yayınları)
- Kitap Künyesi: Siber Güvenlik ve Savunma Kitap Serisi 1: Farkındalık ve Caydırıcılık, Editörler: Prof. Dr. Şeref Sağıroğlu & Prof. Dr. Mustafa Alkan, Grafiker Yayınları Yayın No: 287, ISBN 978-605-2233-22-1, Aralık 2018.
- Katkıda Bulunan 18 Uzman Yazar: Şeref Sağıroğlu, Mustafa Alkan, Refik Samet, Güzin Ulutaş, Yıldıray Yalman, Gökhan Şengül, Cengiz Paşaoğlu, Atila Bostan, İbrahim Alper Doğru, Murat Dörterler, Ahmet Efe, Yılmaz Vural, Mustafa Şenol, Duygu Sinanç Terzi, Ömer Aslan, Salih Erdem Erol, Çağrı Sümer, Rami Urfalioğlu.

## Bölüm 1: Siber Güvenlik Kültürü, Farkındalık ve Bireysel Caydırıcılık
- Siber Güvenlik Tanımı ve Kapsamı: Bilgi varlıklarının gizlilik, bütünlük ve erişilebilirlik (CIA) ilkeleri çerçevesinde korunması; insan, süreç ve teknoloji üçgeninde ele alınması.
- İnsan Faktörü ve Sosyal Mühendislik: Zayıf halka olarak kullanıcı; oltalama (phishing), oltalama klonlama, pretexting, baiting ve quid pro quo saldırılarına karşı farkındalık eğitimi.
- Parola ve Kimlik Doğrulama Güvenliği: Karmaşık parola politikaları, parola yöneticileri (KeePassXC, Bitwarden) ve Donanım Tabanlı İki Aşamalı Doğrulama (FIDO2 / U2F / WebAuthn).

## Bölüm 2: Hibrit Savaş, Ulusal Strateji ve Caydırıcılık
- Hibrit Tehditler: Klasik askeri operasyonlar ile siber saldırıların, dezenformasyonun, kritik altyapı sabotajlarının ve ekonomik baskıların harmanlandığı yeni nesil harp türü.
- Kritik Altyapı Korunması (KAI): Enerji (barajlar, şebekeler), su, ulaşım, sağlık ve finans sistemlerinin SCADA/ICS güvenliği.
- Ulusal Siber Savunma Ekosistemi: USOM (Ulusal Siber Olaylara Müdahale Merkezi), SOME yapıları, CERT ekipleri ve 7/24 tehdit avcılığı (threat hunting).

## Bölüm 3: Zararlı Yazılımlar, Analiz Metodolojileri ve Savunma
- Zararlı Yazılım Sınıflaması: Virüsler, solucanlar (worms), Truva atları (Trojans), fidye yazılımları (ransomware), casus yazılımlar (spyware) ve rootkitler.
- Statik ve Dinamik Analiz: İleri düzey tersine mühendislik araçları (IDA Pro, Ghidra, x64dbg), kumanda (sandbox) ortamlarında davranış analizi ve YARA kuralları ile imza tespiti.
- Olay Müdahale (Incident Response): Adli bilişim (forensics), bellek dökümü analizi (Volatility), disk imajı alma ve kök neden analizi.`;
}

export function buildMebSiber11ExpandedContent(): string {
  return `## MEB Siber Güvenlik Temelleri 11 Ders Kitabı (10 Ünite Tam Metin)
- Kaynak: MEB Bilişim Teknolojileri Alanı Siber Güvenlik Temelleri 11. Sınıf Ders Kitabı (Bakanlık Yayınları).

### Ünite 1: Bilişim Suçları ve Etik Kurallar
- Bilişim suçlarının tanımı, hukuki boyutları (TCK 243, 244, 245), etik kurallar, dijital ayak izi, mahremiyet ve kişisel verilerin korunması (KVKK).

### Ünite 2: Temel Ağ ve İletişim Güvenliği
- TCP/IP modeli, portlar, yönlendiriciler, anahtarlar (switches), VLAN yapılandırması, kablosuz ağ güvenliği (WPA2/WPA3) ve Rogue AP tespiti.

### Ünite 3: İşletim Sistemi Güvenliği ve Sertleştirme
- Windows ve Linux (Ubuntu/Debian/Kali) güvenlik sertleştirme (hardening), servislerin kapatılması, dosya izinleri (chmod/chown), kullanıcı yetkilendirmesi ve SUID/SGID riskleri.

### Ünite 4: Kriptoloji ve Şifreleme Temelleri
- Simetrik (AES, DES) ve Asimetrik (RSA, ECC) şifreleme algoritmaları, karma (hash — MD5, SHA-256) fonksiyonları, dijital imza ve SSL/TLS protokolü.

### Ünite 5: Web Uygulama Güvenliği ve OWASP Top 10
- SQL Enjeksiyonu (SQLi), Siteler Arası Betik Çalıştırma (XSS), Siteler Arası İstek Sahteciliği (CSRF), yetki yetersizliği (IDOR) ve güvenli kodlama ilkeleri.

### Ünite 6: Parola Güvenliği ve Kriptanaliz
- Sözlük saldırıları (dictionary attack), kaba kuvvet (brute-force), gökkuşağı tabloları (rainbow tables), tuzlama (salting) ve parola yöneticileri.

### Ünite 7: Kablosuz Ağ ve Mobil Cihaz Güvenliği
- Wi-Fi ağlarında WEP, WPA/WPA2/WPA3 zafiyetleri, sahte baz istasyonları, Bluetooth güvenliği ve mobil uygulama izin denetimi.

### Ünite 8: Zararlı Yazılımlar ve Savunma Mekanizmaları
- Virüs, Truva atı, solucan, casus yazılım ve fidye yazılımları; antivirüs/EDR yazılımları, güvenlik duvarları (firewalls) ve IDS/IPS sistemleri.

### Ünite 9: Olay Müdahale ve Veri Yedekleme Stratejileri
- Siber olaylara müdahale adımları (Hazırlık, Tespit, Çevreleme, İyileştirme, Geri Bildirim), 3-2-1 yedekleme kuralı ve felaket kurtarma planları.

### Ünite 10: Kurumsal Siber Güvenlik Yönetimi ve ISO 27001
- Bilgi güvenliği yönetim sistemi (BGYS), ISO/IEC 27001 standardı, risk değerlendirme matrisleri ve kurumsal siber farkındalık eğitimleri.`;
}

export const EXTRA_MEB_SOURCE_KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'kb_meb_grafik_canlandirma_11',
    category: 'software-eng',
    sourceType: 'pdf',
    sourceTitle: 'MEB Grafik ve Canlandırma 11 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/GRAF%C4%B0K%20VE%20CANLANDIRMA%2011%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Grafik ve Canlandırma 11: Vektör/Raster Grafikler, Tasarım İlkeleri, Renk Uzayları ve 2D Animasyon Temelleri',
    summary: 'Raster (piksel) ve vektör grafik temelleri, RGB/CMYK renk uzayları, görsel kompozisyon kuralları, katman yönetimi ve 2D canlandırma teknikleri.',
    content: `## MEB Grafik ve Canlandırma 11 Ders Kitabı Özeti
- Dijital Görüntü İşleme: Piksel, çözünürlük, DPI/PPI kavramları, raster ve vektör grafik formatları (PNG, SVG, JPG, GIF).
- Renk Modelleri: RGB (ekran için), CMYK (baskı için), HSV/HSL renk uzayları ve renk armonisi.
- Tasarım İlkeleri: Denge, kontrast, hizalama, yakınlık, vurgu ve görsel hiyerarşi.
- 2D Canlandırma (Animation): Kare hızı (FPS), zaman çizelgesi (timeline), kilit kareler (keyframes), ara kareler (tweens) ve hareket ilkeleri.`,
    tags: ['Grafik', 'Canlandırma', 'Vektör', 'Raster', 'RGB/CMYK', '2D Animasyon'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_sunucu_isletim_11',
    category: 'cloud-deploy',
    sourceType: 'pdf',
    sourceTitle: 'MEB Sunucu İşletim Sistemleri 11 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/SUNUCU%20%C4%B0%C5%9ELET%C4%B0M%20S%C4%B0STEMLER%C4%B0%2011%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Sunucu İşletim Sistemleri 11: Windows Server & Linux Sunucu Kurulumu, Active Directory, DNS/DHCP ve IIS/Apache',
    summary: 'Sunucu işletim sistemleri mimarisi, Active Directory Etki Alanı Hizmetleri (AD DS), DNS, DHCP, IIS ve Apache web sunucusu yapılandırması ve güvenlik sertleştirme.',
    content: `## MEB Sunucu İşletim Sistemleri 11 Ders Kitabı Özeti
- Sunucu Mimarisi: İstemci-sunucu mimarisi, donanım gereksinimleri, sanallaştırma (Hyper-V, VMware) ve RAID depolama yapıları.
- Active Directory (AD DS): Etki alanı denetleyicisi (Domain Controller), kullanıcı ve grup politikaları (GPO) yönetimi.
- Ağ Servisleri: DNS (Alan Adı Çözümleme), DHCP (Dinamik IP Dağıtımı), FTP ve dosya paylaşım yetkileri.
- Web Sunucuları: IIS ve Apache/Nginx kurulumu, SSL sertifika entegrasyonu ve erişim günlükleri denetimi.`,
    tags: ['Sunucu', 'Windows Server', 'Linux', 'Active Directory', 'DNS', 'DHCP', 'IIS/Apache'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_web_tabanli_uygulama_11',
    category: 'software-eng',
    sourceType: 'pdf',
    sourceTitle: 'MEB Web Tabanlı Uygulama Geliştirme 11 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/WEB%20TABANLI%20UYGULAMA%20GEL%C4%B0%C5%9ET%C4%B0RME%2011%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Web Tabanlı Uygulama Geliştirme 11: HTML5, CSS3, JavaScript, PHP ve MySQL Veritabanı Entegrasyonu',
    summary: 'Modern web geliştirme temelleri, istemci ve sunucu tarafı programlama, form doğrulama, PHP ile veri tabanı bağlantısı ve CRUD işlemleri.',
    content: `## MEB Web Tabanlı Uygulama Geliştirme 11 Ders Kitabı Özeti
- Web Temelleri: HTTP protokolü, istemci-sunucu modeli, HTML5 anlambilimsel etiketleri ve CSS3 esnek kutu (Flexbox) düzenleri.
- İstemci Tarafı (JavaScript): DOM manipülasyonu, olay dinleyicileri (event listeners), form doğrulama ve Asenkron JS (Fetch API).
- Sunucu Tarafı (PHP): Değişkenler, diziler, fonksiyonlar, oturum (session) ve çerez (cookie) yönetimi.
- Veri Tabanı Entegrasyonu: PDO ile MySQL bağlantısı, güvenli parametreli sorgular, Ekle-Listele-Güncelle-Sil (CRUD) operasyonları.`,
    tags: ['Web Geliştirme', 'HTML5/CSS3', 'JavaScript', 'PHP', 'MySQL', 'CRUD'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_acik_kaynak_isletim_11_12',
    category: 'meb-cyber',
    sourceType: 'pdf',
    sourceTitle: 'MEB Açık Kaynak İşletim Sistemi 11-12 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/A%C3%87IK%20KAYNAK%20%C4%B0%C5%9ELET%C4%B0M%20S%C4%B0STEM%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Açık Kaynak İşletim Sistemi 11-12: Linux Çekirdeği, Komut Satırı, Paket Yönetimi, Servisler ve Shell Scripting',
    summary: 'Linux işletim sistemi felsefesi, komut satırı araçları, APT/DNF paket yöneticileri, systemd servis yönetimi ve Bash betik programlama.',
    content: `## MEB Açık Kaynak İşletim Sistemi 11-12 Ders Kitabı Özeti
- Açık Kaynak Felsefesi: GNU/Linux tarihi, özgür yazılım lisansları (GPL, MIT) ve çekirdek (kernel) yapısı.
- Komut Satırı (CLI): Dosya/dizin yönetimi (ls, cd, cp, mv, rm), arama (find, grep) ve izinler (chmod, chown).
- Paket Yönetimi: APT (Debian/Ubuntu) ve DNF/YUM (Fedora/RHEL) ile yazılım kurulumu, güncelleme ve kaldırma.
- Servis ve Otomasyon: systemd ile servis yönetimi (systemctl), cron zamanlanmış görevler ve Bash shell scripting.`,
    tags: ['Açık Kaynak', 'Linux', 'Bash Scripting', 'Systemd', 'APT', 'İzinler'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_ag_projesi_11_12',
    category: 'vtys-youtube',
    sourceType: 'pdf',
    sourceTitle: 'MEB Ağ Projesi 11-12 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/A%C4%9E%20PROJES%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Ağ Projesi 11-12: Kurumsal Ağ Tasarımı, VLAN, Yönlendirme, Subnetting, Güvenlik Duvarı ve Simülasyon',
    summary: 'Kurumsal ağ planlaması, IP adresleme (IPv4/IPv6), CIDR subnetting, VLAN segmentasyonu, statik/dinamik yönlendirme ve Packet Tracer simülasyonları.',
    content: `## MEB Ağ Projesi 11-12 Ders Kitabı Özeti
- Ağ Planlama ve Tasarımı: Yıldız, ağaç ve halka topolojileri; kablolama standartları (UTP, fiber optik) ve aktif cihaz seçimi.
- IP Adresleme ve Alt Ağ (Subnetting): Sınıflı ve sınıfsız IP adresleme, CIDR maskeleri ve VLAN (Sanal Yerel Ağ) yapılandırması.
- Yönlendirme Protokolleri: Statik yönlendirme ve dinamik yönlendirme protokolleri (RIP, OSPF) temelleri.
- Ağ Güvenliği: Erişim Kontrol Listeleri (ACL), NAT/PAT ve güvenlik duvarı kuralları.`,
    tags: ['Ağ Projesi', 'Subnetting', 'VLAN', 'OSPF', 'Packet Tracer', 'Ağ Güvenliği'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_yapay_zeka_ml_11_12',
    category: 'dbms-ai',
    sourceType: 'pdf',
    sourceTitle: 'MEB Yapay Zekâ ve Makine Öğrenmesi 11-12 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/YAPAY%20ZEK%C3%82%20VE%20MAK%C4%B0NE%20%C3%96%C4%9ERENMES%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Yapay Zekâ ve Makine Öğrenmesi 11-12: Python, NumPy, Pandas, Scikit-Learn Modelleri ve Veri Analizi',
    summary: 'Yapay zeka ve makine öğrenmesi temelleri, Python veri bilimi kütüphaneleri (NumPy, Pandas), denetimli/denetetsiz öğrenme algoritmaları ve model değerlendirme.',
    content: `## MEB Yapay Zekâ ve Makine Öğrenmesi 11-12 Ders Kitabı Özeti
- Yapay Zekâ Temelleri: Tarihçe, Turing testi, makine öğrenmesi ve derin öğrenme arasındaki farklar.
- Veri Bilimi Araçları: Python programlama dili, Jupyter Notebook, NumPy dizileri ve Pandas DataFrame veri yapıları.
- Makine Öğrenmesi Modelleri: Doğrusal regresyon, karar ağaçları, K-Means kümeleme ve Scikit-Learn kütüphanesi kullanımı.
- Model Değerlendirme: Eğitim ve test veri seti ayırma (%80/%20), doğruluk (accuracy), kesinlik (precision) ve duyarlılık (recall) metrikleri.`,
    tags: ['Yapay Zeka', 'Makine Öğrenmesi', 'NumPy', 'Pandas', 'Scikit-Learn', 'Regresyon'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_web_icerik_yonetimi_11_12',
    category: 'software-eng',
    sourceType: 'pdf',
    sourceTitle: 'MEB Web Tabanlı İçerik Yönetimi 11-12 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/WEB%20TABANLI%20%C4%B0%C5%87ER%C4%B0K%20Y%C3%96NET%C4%B0M%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Web Tabanlı İçerik Yönetimi 11-12: CMS Mimarisi, WordPress, Tema/Eklenti Geliştirme, SEO ve Güvenlik',
    summary: 'İçerik Yönetim Sistemleri (CMS) temelleri, WordPress kurulumu, veritabanı yapısı, tema ve eklenti geliştirme, arama motoru optimizasyonu (SEO) ve güvenlik sertleştirme.',
    content: `## MEB Web Tabanlı İçerik Yönetimi 11-12 Ders Kitabı Özeti
- CMS Mimarisi: İçerik yönetim sistemlerinin mantığı, açık kaynak CMS seçenekleri ve veritabanı şeması.
- WordPress Kurulumu ve Yönetimi: Yerel ve sunucu tabanlı kurulum (XAMPP/LAMP), yönetim paneli, yazı/sayfa/kategori yönetimi.
- Tema ve Eklenti: Hazır tema özelleştirme, eklenti (plugin) kurulumu ve güvenlik/yedekleme eklentileri.
- SEO ve Güvenlik: Meta etiketleri, URL yapılandırması, SSL, .htaccess koruması ve güncel yama yönetimi.`,
    tags: ['İçerik Yönetimi', 'WordPress', 'CMS', 'SEO', 'Tema ve Eklenti', 'Web Güvenliği'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_mobil_uygulamalar_11',
    category: 'software-eng',
    sourceType: 'pdf',
    sourceTitle: 'MEB Mobil Uygulamalar 11 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/MOB%C4%B0L%20UYGULAMALAR%2011%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Mobil Uygulamalar 11: Android Studio, Java/Kotlin, Kullanıcı Arayüzü, Activity Yaşam Döngüsü ve SQLite',
    summary: 'Mobil uygulama geliştirme ortamı, Android Studio, arayüz bileşenleri (Layouts), Activity yaşam döngüsü, olaylar ve yerel SQLite veritabanı.',
    content: `## MEB Mobil Uygulamalar 11 Ders Kitabı Özeti
- Geliştirme Ortamı: Android ekosistemi, Android Studio kurulumu, SDK ve sanal cihaz (Emulator) yapılandırması.
- Kullanıcı Arayüzü (UI): Linear, Constraint ve Relative Layout; butonlar, metin kutuları ve görünüm elemanları.
- Activity ve Yaşam Döngüsü: onCreate, onStart, onResume, onPause, onStop, onDestroy durumları ve geçişler.
- Veri Saklama: SharedPreferences ve yerel SQLite veritabanı ile veri kalıcılığı.`,
    tags: ['Mobil Uygulama', 'Android Studio', 'Kotlin/Java', 'Activity Lifecycle', 'SQLite'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_ag_sistemleri_yonlendirme_11',
    category: 'vtys-youtube',
    sourceType: 'pdf',
    sourceTitle: 'MEB Ağ Sistemleri ve Yönlendirme 11 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/A%C4%9E%20S%C4%B0STEMLER%C4%B0%20VE%20Y%C3%96NLEND%C4%B0RME%2011%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Ağ Sistemleri ve Yönlendirme 11: Cisco Router/Switch Yapılandırma, VLAN, Inter-VLAN ve Yönlendirme Protokolleri',
    summary: 'Cisco CLI komutları, anahtar ve yönlendirici yapılandırması, VLAN, Trunk portlar, Inter-VLAN routing ve statik/dinamik yönlendirme.',
    content: `## MEB Ağ Sistemleri ve Yönlendirme 11 Ders Kitabı Özeti
- Cisco Cihaz Yapılandırması: CLI (Command Line Interface), kullanıcı ve ayrıcalıklı modlar, hostname ve parola koruması.
- VLAN ve Trunk: Anahtarlar arası VLAN oluşturma, Access ve Trunk port yapılandırması, IEEE 802.1Q standardı.
- Inter-VLAN Routing: Router-on-a-Stick mimarisi ve Layer 3 switch ile alt ağlar arası iletişim.
- Yönlendirme: Statik rota tanımlama ve OSPF dinamik yönlendirme protokolü kurumu.`,
    tags: ['Ağ Sistemleri', 'Yönlendirme', 'Cisco CLI', 'VLAN', 'Trunk', 'OSPF'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_oyun_programlama_11_12',
    category: 'software-eng',
    sourceType: 'pdf',
    sourceTitle: 'MEB Oyun Programlama (Kod Tabanlı) 11-12 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/OYUN%20PROGRAMLAMA%20(KOD%20TABANLI)%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Oyun Programlama 11-12: Unity/C# Oyun Mimarisi, Sahne Yönetimi, 2D/3D Fizik ve Kod Mantığı',
    summary: 'Kod tabanlı oyun programlama temelleri, Unity oyun motoru arayüzü, C# script yazımı, rigidbody fizik motoru ve çarpışma algılama.',
    content: `## MEB Oyun Programlama 11-12 Ders Kitabı Özeti
- Oyun Motoru Temelleri: Unity / Godot arayüzü, Hierarchy, Inspector, Project pencereleri ve sahne (Scene) yapısı.
- C# Kod Tabanlı Mantık: MonoBehaviour yaşam döngüsü (Start, Update, FixedUpdate), girdi (Input) yönetimi ve olaylar.
- 2D ve 3D Fizik: Rigidbody, Collider bileşenleri, yerçekimi, kuvvet uygulama ve çarpışma (Collision/Trigger) olayları.
- Optimizasyon ve Yayınlama: Kare hızı kontrolü, sprite/model optimizasyonu ve oyun paketi oluşturma.`,
    tags: ['Oyun Programlama', 'Unity', 'C#', '2D/3D Fizik', 'MonoBehaviour'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'kb_meb_elektronik_uygulamalari_11_12',
    category: 'meb-cyber',
    sourceType: 'pdf',
    sourceTitle: 'MEB Elektronik Uygulamaları 11-12 Ders Kitabı',
    sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/ELEKTRON%C4%B0K%20UYGULAMALARI%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf',
    title: 'Elektronik Uygulamaları 11-12: Analog/Sayısal Devreler, Ölçü Aletleri, PCB Tasarımı ve Mikrodenetleyiciler',
    summary: 'Temel elektronik devre elemanları, direnç/kondansatör/diyot hesapları, multimetre ile ölçüm, baskı devre (PCB) tasarımı ve Arduino/Mikrodenetleyici temelleri.',
    content: `## MEB Elektronik Uygulamaları 11-12 Ders Kitabı Özeti
- Temel Elektronik: Ohm kanunu, gerilim, akım, direnç hesapları; analog ve sayısal (digital) devre mantığı.
- Ölçü Aletleri: Multimetre ile gerilim, akım ve direnç ölçümü; osiloskop ile sinyal gözlemleme.
- Baskı Devre (PCB) Tasarımı: Şema çizimi (Proteus / KiCad), pertinaks/fiber plakaya baskı ve lehimleme teknikleri.
- Mikrodenetleyiciler: Arduino giriş/çıkış pinleri, analog okuma, dijital yazma ve sensör bağlantı uygulamaları.`,
    tags: ['Elektronik', 'PCB Tasarımı', 'Ohm Kanunu', 'Multimetre', 'Mikrodenetleyici', 'Arduino'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
];
