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
    title: 'Açık Kaynak İşletim Sistemi 11-12: Linux Çekirdeği, Açılış, FHS, İzinler, Paket Yönetimi, systemd ve Bash Scripting',
    summary: 'MEB Açık Kaynak İşletim Sistemi 11-12 resmi ders kitabı özeti: GNU/Linux tarihi ve özgür yazılım lisansları, çekirdek (Ring 0/3) mimarisi, açılış (UEFI/GRUB/initramfs/systemd), dosya sistemi hiyerarşisi (FHS), inode/rwx izinleri, APT/DNF/Pacman paket yönetimi, ağ teşhisi, UFW güvenliği ve Bash betik otomasyonu.',
    content: `## MEB Açık Kaynak İşletim Sistemi 11-12 Ders Kitabı Özeti
- Açık Kaynak Felsefesi ve Lisanslar: GNU/Linux tarihi, POSIX ilkeleri ("her şey bir dosyadır"), özgür yazılımın 4 temel özgürlüğü, GPL (copyleft) ile MIT/BSD izin verici lisans farkları.
- Çekirdek (Kernel) ve Açılış Süreci: Ring 0 (kernel space) ile Ring 3 (user space) ayrımı, sistem çağrıları (syscall), yüklenebilir modüller (lsmod/modprobe) ve BIOS/UEFI -> GRUB -> Kernel -> initramfs -> systemd (PID 1) -> masaüstü akışı.
- Dosya Sistemi Hiyerarşisi (FHS) ve Inode: Tek kök dizin (/), /boot, /etc, /home, /var, /usr, /opt, /tmp, /dev, /proc ve /sys görevleri; ext4/Btrfs/ZFS karşılaştırması; hard link vs symlink farkı.
- Kullanıcılar, Gruplar ve İzinler: root/sudo en az yetki ilkesi, visudo, rwx (4/2/1) sayısal izinler (644, 755, 600), chown/chgrp ve özel bitler (SUID, SGID, Sticky Bit).
- Komut Satırı (CLI) ve Boru Hatları: stdin(0)/stdout(1)/stderr(2) yönlendirme, boru hattı (|), ls/cd/cp/mv/rm, find, grep, awk, sed, xargs, fzf araçları.
- Paket Yönetimi ve Derleme: APT (.deb), DNF (.rpm), Pacman, Flatpak/Flatseal yalıtımı, AppImage ve kaynak koddan derleme (configure/CMake -> make).
- Süreç, Servis ve Ağ Yönetimi: ps/btop/free/swapon/ZRAM, SIGTERM vs SIGKILL, systemd servis yönetimi (systemctl), journalctl günlükleri, cron/timer zamanlama, ip/ss ağ analizi ve UFW/nftables güvenlik duvarı.
- Bash Shell Scripting: #!/usr/bin/env bash, set -euo pipefail güvenli başlığı, değişkenler, koşullar, döngüler ve çıkış kodları ($?).

## Temel Kontrol ve Yönetim Komutları
    uname -a && cat /etc/os-release
    systemd-analyze blame | head -n 10
    lsblk -f && df -h && free -h
    ls -li ~/.ssh && ip a && ss -tulpn`,
    tags: ['Açık Kaynak', 'Linux', 'Kernel/FHS', 'Bash Scripting', 'Systemd', 'APT/DNF', 'İzinler/chmod', 'MEB PDF'],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-24T08:20:00.000Z',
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
  {
    id: 'kb_yusuf_ipek_linux_terimleri',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Yeni Başlayanlar İçin Linux Terimleri (YouTube)',
    sourceRef: 'https://youtu.be/Ra1_re70-7c?list=PLWP6TIDg1G1Q',
    title: 'Yeni Başlayanlar İçin Linux Terimleri (Yusuf İpek): Çekirdek, GNU/Linux, Dağıtım, DE, Terminal, Shell, X11/Wayland ve Derleme',
    summary: 'Yusuf İpek’in 14 dakikalık başlangıç rehberi (0:00–14:03); Linux çekirdeği, GNU/Linux ayrımı, dağıtım (distro) mantığı, masaüstü ortamları, terminal/kabuk (shell), GUI/CLI/TUI arayüzleri, X11 ve Wayland ekran sunucuları, özgür/açık kaynak/özel mülkiyet lisansları ile kaynak koddan derleme kavramlarını tamamlayıcı paket yönetimi, sudo/systemd ve temel kontrol komutlarıyla birlikte sistemli biçimde özetler.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 14:03)
- 0:00 – Giriş: Linux dünyasına geçerken sık karşılaşılan ve kafa karıştırabilen temel terimlere genel bakış.
- 0:44 – Linux Nedir?: Donanım ile yazılım arasında köprü kuran çekirdek (kernel) kavramının sade tanımı.
- 1:06 – GNU/Linux Nedir?: Linux çekirdeği ile GNU kullanıcı alanı araçlarının bir araya gelerek eksiksiz işletim sistemini oluşturması.
- 2:24 – Dağıtım (Distro) Nedir?: Aynı çekirdeğin farklı paket yöneticileri, arayüzler ve varsayılan araçlarla paketlenmiş sürümleri.
- 3:56 – Masaüstü Ortamı (DE) Nedir?: Pencereler, paneller, dosya yöneticisi ve temaları sunan grafiksel çalışma katmanı.
- 5:35 – Terminal Nedir?: Metin tabanlı komutları sisteme iletmeyi ve çıktılarını görmeyi sağlayan erişim aracı.
- 7:12 – GUI / CLI / TUI Nedir?: Grafiksel, komut satırı ve metin tabanlı arayüz yaklaşımlarının karşılaştırması.
- 8:10 – Kabuk (Shell) Nedir?: Kullanıcının girdiği komutları yorumlayıp çekirdeğe aktaran komut yorumlayıcısı.
- 8:46 – X11 / Wayland Nedir?: Linux masaüstünde pencereleri çizen ve girdi olaylarını yöneten görüntü sunucusu protokolleri.
- 10:08 – Özgür / Açık Kaynak / Özel Mülkiyet Yazılım: Lisanslama felsefeleri, kullanıcı hakları ve kaynak kodu erişim farkları.
- 12:01 – Derlenmiş Program / Kaynak Koddan Derleme: İnsan okunabilir kodun makine diline dönüştürülmesi ve çalıştırılabilir paket üretimi.
- 14:03 – Kapanış: Temel terimlerin pratik kullanımla pekiştirilmesi için özet ve öneriler.

## Linux, GNU/Linux ve Dağıtım (Distro) Kavramları
- Linux Çekirdeği (Kernel): İşlemci zamanlaması, bellek yönetimi, aygıt sürücüleri, dosya sistemi erişimi ve ağ iletişiminden sorumlu çekirdek katmanıdır; tek başına günlük kullanım arayüzü değildir.
- GNU/Linux Yapısı: GNU projesi tarafından geliştirilen temel komutlar, derleyiciler (ör. GCC) ve sistem kütüphaneleri Linux çekirdeği ile birleşerek tam işlevli işletim sistemini oluşturur.
- Dağıtım (Distro): Çekirdek, GNU araçları, paket yöneticisi, başlatma sistemi (init) ve masaüstü ortamının belirli bir hedef kitleye göre birleştirilmiş halidir. Örnek aileler: Debian/Ubuntu/Linux Mint (kararlılık ve geniş destek), Fedora (güncel masaüstü ve kurumsal yenilik), Arch Linux (yuvarlanan sürüm ve yüksek özelleştirme).
- Distro Hopping (Dağıtım Gezintisi): Kullanıcıların farklı dağıtımları deneyerek kendi iş akışlarına ve donanımlarına en uygun olanı bulma sürecidir; temel Linux bilgisi tüm dağıtımlarda geçerlidir.
- Canlı USB (Live USB): Diskte hiçbir değişiklik yapmadan Linux’u doğrudan USB bellek üzerinden çalıştırıp donanım uyumluluğunu ve arayüzü test etme yöntemidir.

## Masaüstü Ortamı (DE) ve Ekran Sunucuları (X11 vs Wayland)
- Masaüstü Ortamı (Desktop Environment - DE): Dosya yöneticisi, görev çubuğu, ayar merkezi ve pencere yöneticisi gibi bileşenleri bir arada sunar. Yaygın örnekler: GNOME (sade ve modern iş akışı), KDE Plasma (zengin özelleştirme ve Windows benzeri yerleşim), XFCE (düşük kaynak tüketimi ve eski donanımlar için yüksek hız).
- DE Değişimi vs Dağıtım Değişimi: Bir dağıtımdan başka bir dağıtıma geçmeden de farklı bir masaüstü ortamı kurulabilir; ancak çakışan yapılandırmaları ve gereksiz servisleri önlemek için yeni başlayanlarda dağıtımın varsayılan sürümünü (flavor/spin) seçmek daha temizdir.
- X11 (X Window System): Uzun yıllardır kullanılan klasik görüntü sunucusu protokolüdür; çok geniş eski uygulama desteği sunar ancak mimarisi gereği pencereler arası izolasyon ve modern ekran yenileme senaryolarında sınırlamalar taşır.
- Wayland: X11’in yerini almak üzere tasarlanmış modern protokoldür; daha güçlü pencere güvenliği/izolasyonu, daha akıcı çizim (ekran yırtılmasını azaltma), daha iyi yüksek DPI (HiDPI) ölçekleme ve farklı yenileme hızına sahip çoklu monitör desteği sağlar.

## Terminal, Kabuk (Shell) ve Arayüz Türleri (GUI / CLI / TUI)
- Terminal ve Terminal Emülatörü: Grafiksel masaüstünde açılan pencere aslında bir terminal emülatörüdür (ör. Konsole, GNOME Terminal, Alacritty). Gerçek sanal konsollara (TTY) ise genellikle Ctrl+Alt+F3 gibi kısayollarla erişilir.
- GUI (Graphical User Interface): Fare, simgeler, menüler ve pencerelerle kullanılan görsel arayüzdür; keşfetmesi kolaydır.
- CLI (Command Line Interface): Komutların metin olarak yazılıp çıktılarının satır satır okunduğu arayüzdür; tekrarlanabilirlik, otomasyon (betik yazımı) ve uzak sunucu yönetiminde çok hızlıdır.
- TUI (Text User Interface): Terminal penceresi içinde klavye/fare desteğiyle menüler, kutular ve sekmeler sunan metin tabanlı arayüzdür (ör. htop, nano, nmtui, mc).
- Kabuk (Shell): Terminal içinde çalışan ve kullanıcının yazdığı komutları yorumlayıp çalıştıran yazılımdır. En yaygın örnekler Bash (çoğu dağıtımda varsayılan), Zsh (gelişmiş otomatik tamamlama ve eklenti ekosistemi) ve Fish (kutudan çıktığı anda kullanıcı dostu renklendirme ve öneri) kabuklarıdır.

## Yazılım Lisans Modelleri ve Derleme Mantığı
- Özgür Yazılım (Free Software / FOSS): Kullanıcılara programı herhangi bir amaçla çalıştırma, inceleme ve değiştirme, kopyalarını dağıtma ve geliştirilmiş sürümlerini paylaşma özgürlüklerini tanıyan yaklaşımdır. Buradaki "özgür" ifadesi ücretsizlikten ziyade kullanıcı özgürlüğünü vurgular.
- Açık Kaynak Yazılım (Open Source): Kaynak kodunun incelenmeye ve katkıya açık olduğu, iş birliği ve şeffaflık odaklı geliştirme modelidir. Pratikte birçok yazılım hem özgür hem açık kaynaktır.
- Özel Mülkiyet Yazılım (Proprietary): Kaynak kodunun kapalı olduğu, dağıtım ve değiştirme haklarının lisans sözleşmeleriyle kısıtlandığı yazılımlardır (ör. bazı ekran kartı sürücüleri veya ticari ofis/tasarım uygulamaları).
- GPL vs MIT Lisans Farkı: GPL (copyleft) lisanslı bir kod değiştirilip dağıtıldığında türev eserin de aynı özgür lisansla paylaşılmasını ister. MIT gibi izin verici (permissive) lisanslar ise kaynak atfı korunarak yazılımın kapalı/ticari projelerde de kullanılmasına izin verir.
- Derlenmiş Program ve Kaynak Koddan Derleme: Programcıların yazdığı kaynak kodun (ör. C, C++, Rust) bir derleyici aracılığıyla işlemcinin doğrudan çalıştırabileceği ikili (binary) makine koduna çevrilmesi işlemidir. Dağıtımların çoğunda paket yöneticileri yazılımları önceden derlenmiş olarak indirir; ancak özel yapılandırma veya yeni sürüm gerektiğinde yazılım kaynak koddan derlenebilir (configure/make veya CMake süreçleri).

## Tamamlayıcı Başlangıç Terimleri ve Paket Yönetimi
- Geleneksel Paket Yöneticileri: Yazılımları merkezi ve güvenli depolardan kurar, günceller ve bağımlılıklarını otomatik çözer. Debian/Ubuntu ailesinde APT (.deb), Fedora/RHEL ailesinde DNF (.rpm), Arch ailesinde Pacman kullanılır.
- Evrensel Paketler ve Topluluk Depoları: Flatpak ve Snap uygulamaları bağımlılıklarıyla birlikte yalıtılmış (sandboxed) ortamda paketleyerek neredeyse her dağıtımda çalışmasını sağlar. AppImage kurulum gerektirmeden tek dosyadan çalışır. AUR (Arch User Repository) ise Arch kullanıcılarının paylaştığı derleme tarifleri deposudur.
- root ve sudo: Linux’ta tam sistem yetkisine sahip yönetici hesabı root’tur. Günlük kullanımda güvenlik için normal kullanıcı hesabı kullanılır; sistem çapında değişiklik gerektiğinde sudo komutuyla geçici yönetici yetkisi alınır.
- systemd: Modern Linux dağıtımlarının çoğunda açılış (boot) sürecini, arka plan servislerini (daemon) ve günlük kayıtlarını (journald) yöneten sistem ve servis yöneticisidir.
- Swap ve ZRAM: Fiziksel bellek (RAM) dolduğunda taşan verilerin geçici olarak diskte tutulduğu alana Swap denir. ZRAM ise belleğin bir bölümünü sıkıştırarak disk yerine RAM içinde hızlı bir takas alanı oluşturur.
- GRUB (Bootloader): Bilgisayar açıldığında hangi işletim sisteminin veya hangi Linux çekirdeği sürümünün başlatılacağını seçtiren önyükleyicidir; çift önyükleme (dual-boot) kurulumlarında sık görülür.
- Temel Dizin Hiyerarşisi (FHS): Linux’ta her şey kök dizin (/) altında toplanır. /home kullanıcı dosyalarını, /etc sistem yapılandırmalarını, /var değişken günlük ve önbellek dosyalarını, /usr kullanıcı programlarını ve /bin veya /usr/bin temel çalıştırılabilir komutları barındırır.

## Yeni Başlayanlar İçin Temel Kontrol Komutları
    # Çalışan Linux çekirdeği sürümünü ve mimarisini göster
    uname -r
    uname -a

    # Dağıtım adı ve sürüm bilgilerini incele
    cat /etc/os-release

    # Mevcut dizini öğren, gizli dosyalarla listele ve klasör oluştur
    pwd
    ls -la
    mkdir proje_notlari && cd proje_notlari

    # Debian/Ubuntu tabanlı sistemde paket listesini güncelle
    sudo apt update

    # Kurulu Flatpak uygulamalarını, bellek/swap kullanımını ve bir servisi kontrol et
    flatpak list
    free -h
    systemctl status NetworkManager

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Linux tek başına bir masaüstü işletim sistemi midir?
  Cevap: Hayır; Linux yalnızca çekirdektir (kernel). GNU araçları, paket yöneticisi ve masaüstü ortamı ile birleştiğinde GNU/Linux dağıtımı oluşur.
- Soru 2: Terminal ile Kabuk (Shell) aynı şey midir?
  Cevap: Hayır; terminal girdi/çıktı penceresini sağlayan arayüz aracıdır, kabuk (ör. Bash, Zsh) ise bu pencereye yazılan komutları yorumlayıp çalıştıran programdır.
- Soru 3: Wayland neden X11’in yerini alıyor?
  Cevap: Pencereler arası daha iyi güvenlik izolasyonu, yırtılmasız akıcı çizim ve modern çoklu monitör / yüksek DPI ölçekleme desteği sunduğu için.
- Soru 4: Bir uygulamayı dağıtım deposundan kurmakla kaynak koddan derlemek arasındaki temel fark nedir?
  Cevap: Depodan kurulum önceden derlenmiş paketi bağımlılıklarıyla birlikte hızlıca indirip kurar; kaynak koddan derlemede ise insan okunabilir kod bilgisayarda derleyiciyle makine koduna çevrilir.`,
    tags: [
      'Linux Terimleri',
      'Yusuf İpek',
      'GNU/Linux',
      'Kernel',
      'Dağıtım (Distro)',
      'Masaüstü Ortamı',
      'Terminal',
      'Shell/Bash',
      'GUI/CLI/TUI',
      'X11/Wayland',
      'Özgür Yazılım',
      'Derleme',
      'Flatpak/AUR',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:00:00.000Z',
    updatedAt: '2026-12-24T08:00:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_linux_uygulama_buzdagi',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Linux Uygulama Buzdağı (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=d7wmG6u45LQ&t=645s',
    title: 'Linux Uygulama Buzdağı (Yusuf İpek): Yüzeyden Derine Açık Kaynak Araçlar, TUI/CLI ve Sistem Seviyesi Yazılımlar',
    summary: 'Yusuf İpek’in Linux uygulama ekosistemini popülerlik ve teknik derinliğe göre katman katman incelediği buzdağı rehberi (paylaşılan zaman noktası: 10:45 / t=645s). Günlük grafik arayüzlü yazılımlardan verimlilik araçlarına, döşemeli pencere yöneticilerinden terminal (CLI/TUI) güç araçlarına ve çekirdek/sistem yöneticisi katmanına kadar uzanan kapsamlı uygulama haritası.',
    content: `## Video Kaynağı ve Katman Yapısı Notu
- Kaynak Video: Yusuf İpek — "Linux Uygulama Buzdağı" (YouTube). Videonun açıklamasında resmi statik bölüm zaman damgaları paylaşılmamaktadır; bu kayıt kullanıcının ilettiği 10:45 (t=645s) referans bağlantısıyla birlikte Linux uygulama buzdağı konseptini yüzeyden en derine 5 ana katman halinde sistematik olarak özetler.
- Buzdağı Mantığı: Üst katmanlarda herkesin günlük olarak kullandığı grafik arayüzlü (GUI) ve kolay keşfedilen uygulamalar yer alırken, derine indikçe daha özelleşmiş, klavye/terminal odaklı (CLI/TUI) ve ileri düzey sistem/çekirdek araçlarına geçilir.

## 1. Katman: Buzdağının Görünen Kısmı (Popüler Günlük Uygulamalar)
- Web Tarayıcıları: Gizlilik ve performans odaklı Firefox ve Brave ile yaygın uyumluluk sunan Chromium tabanlı Chrome/Edge seçenekleri.
- Medya Oynatıcılar: Hemen her kodeği sorunsuz oynatan VLC Media Player ve hafif, klavye dostu MPV.
- Ofis ve Doküman Araçları: Word/Excel/PowerPoint muadili LibreOffice (Writer, Calc, Impress) paketi.
- Görsel ve Vektör Tasarım: Piksel tabanlı düzenleme için GIMP, vektörel çizim ve simge/diyagram üretimi için Inkscape.
- İletişim ve E-posta: Açık kaynaklı masaüstü e-posta istemcisi Thunderbird ile günlük mesajlaşma/müzik istemcileri (Telegram, Discord, Spotify).

## 2. Katman: Sığ Sular (Verimlilik, Not ve Cihazlar Arası Araçlar)
- Not Alma ve Bilgi Yönetimi: Yerel Markdown tabanlı bilgi ağı araçları Obsidian, Logseq ve şifrelenmiş senkronizasyon destekli açık kaynaklı Joplin / CherryTree.
- Cihazlar Arası Paylaşım ve Senkronizasyon: Telefon–bilgisayar entegrasyonu için KDE Connect, aynı ağda hızlı dosya aktarımı için LocalSend ve bulutsuz sürekli klasör eşitleme için Syncthing.
- Disk ve Bölüm Yönetimi: Grafiksel bölümleme ve biçimlendirme için GParted, GNOME Disks ve KDE Partition Manager.
- İndirme ve Ekran Araçları: Açık kaynaklı torrent istemcisi qBittorrent, pratik ekran görüntüsü/işaretleme aracı Flameshot ve yayın/kayıt standardı OBS Studio.

## 3. Katman: Orta Katman (Üretim, Güvenlik ve Özelleştirme)
- Video, Ses ve 3B Üretim: Kurgu için Kdenlive ve Flowblade, ses işleme için Audacity, 3B modelleme/animasyon için Blender.
- İzin ve Sistem Güvenliği: Flatpak uygulamalarının dosya/ağ izinlerini ince ayarlamak için Flatseal, UFW güvenlik duvarını grafiksel yönetmek için Gufw ve isteğe bağlı zararlı taraması için ClamTk (ClamAV arayüzü).
- Uzak Erişim ve Geliştirme Ortamları: RDP/VNC/SSH oturumları için Remmina; kodlama için VS Code/VSCodium, yüksek verimli modal düzenleyiciler Neovim ve Emacs.
- Döşemeli Pencere Yöneticileri (Tiling WM): Fare kullanımını azaltıp ekran alanını otomatik bölen i3, Bspwm ve Wayland tabanlı modern Hyprland gibi özelleştirilebilir ortamlar.

## 4. Katman: Derin Sular (Terminal / CLI ve TUI Güç Araçları)
- Metin İşleme ve Bulanık Arama: Günlük ve dosya analizinde vazgeçilmez awk, sed, grep ve etkileşimli hızlı filtreleme aracı fzf.
- Sistem İzleme ve Bilgi: Süreç ve kaynak takibi için htop / btop, sistem özetini terminale şık biçimde basan fastfetch.
- Terminal Dosya Yöneticileri (TUI): Çift veya üç sütunlu klavye odaklı hızlı dosya gezintisi sunan ranger, nnn ve Yazi.
- Ağ ve İstek Araçları: HTTP/dosya indirme için curl ve wget, ağ keşfi için nmap ve paket yakalama için tcpdump.
- Oturum Çoklayıcılar: SSH bağlantısı kopsa bile çalışan işlemleri ve bölünmüş panelleri koruyan tmux ve screen.

## 5. Katman: En Dip (Çekirdek, Hata Ayıklama ve Sistem Mühendisliği)
- Derleme ve Çekirdek Yapılandırma: Kaynak koddan özel çekirdek ayarlamada make menuconfig ile GCC/Clang derleyici zinciri.
- Düşük Seviye İzleme ve Hata Ayıklama: Sistem çağrılarını görmek için strace, ikili hata ayıklama için gdb ve işlemci/performans profillemede perf.
- Gelişmiş Depolama ve Dosya Sistemleri: Anlık görüntü (snapshot), sıkıştırma ve veri bütünlüğü sunan Btrfs, ZFS ve esnek disk yönetimi sağlayan LVM.
- Paket Filtreleme ve Kurtarma: Çekirdek düzeyinde güvenlik duvarı kuralları için nftables / iptables ve kilitlenen sistemi güvenli yeniden başlatmada kullanılan Magic SysRq kombinasyonları.

## Güvenli ve Bilinçli Uygulama Seçimi (Özet Kontrol Listesi)
- Öncelik Sırası: İlk olarak dağıtımın resmi deposunu veya güvenilir Flathub (Flatpak) paketlerini tercih et; bilinmeyen kaynaklardan rastgele betik çalıştırmaktan kaçın.
- İzin Denetimi: Flatpak uygulamalarında gereksiz ev dizini veya ağ erişimini Flatseal ile kısıtlayarak yalıtımı (sandboxing) güçlendir.
- Terminal Pratiği: Ağır sistem araçlarına geçmeden önce fzf, btop ve tmux gibi günlük hız kazandıran TUI/CLI araçlarıyla alışkanlık oluştur.

## Hızlı Deneme ve Keşif Komutları
    # Sistem kaynaklarını ve donanım özetini terminalde izle
    btop
    fastfetch

    # Dosya içinde metin ara ve etkileşimli filtrele
    grep -rn "linux" .
    find . -maxdepth 3 | fzf

    # Kurulu Flatpak izinlerini listele ve aktif UFW güvenlik duvarını kontrol et
    flatpak info --show-permissions org.mozilla.firefox
    sudo ufw status verbose

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Flatseal neden özellikle yeni Linux kullanıcıları için faydalıdır?
  Cevap: Flatpak ile kurulan uygulamaların dosya sistemi, mikrofon, kamera ve ağ gibi izinlerini komut yazmadan güvenli ve şeffaf biçimde kısıtlamaya yarar.
- Soru 2: Döşemeli pencere yöneticisi (i3, Hyprland) ile klasik masaüstü ortamı (GNOME, KDE) arasındaki temel fark nedir?
  Cevap: Klasik masaüstü ortamları fareyle üst üste binen pencereler ve hazır araç seti sunarken, döşemeli yöneticiler pencereleri klavye kısayollarıyla ekrana çakışmadan yerleştirir.
- Soru 3: tmux kullanmak uzak sunucu yönetiminde neden kritiktir?
  Cevap: Terminal oturumlarını tek ekranda bölmenin yanında, SSH bağlantısı kopsa bile arka plandaki işlemin kesintisiz sürmesini sağlar.`,
    tags: [
      'Linux Uygulama Buzdağı',
      'Yusuf İpek',
      'Açık Kaynak',
      'Flatpak/Flatseal',
      'KDE Connect',
      'LocalSend',
      'Obsidian',
      'Hyprland/i3',
      'Neovim',
      'CLI/TUI Araçları',
      'btop/tmux/fzf',
      'Btrfs/ZFS',
      'nftables',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:10:00.000Z',
    updatedAt: '2026-12-24T08:10:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_linuxa_gecis_rehberi',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Linux’a Mı Geçiyorsun? Bilmen Gereken HER ŞEY (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=KQiyqDw95q0&t=157s',
    title: 'Linux’a Mı Geçiyorsun? Bilmen Gereken HER ŞEY (Yusuf İpek): Dağıtım, Oyun, Dosya Sistemi, Sürücü ve Sorun Giderme',
    summary: 'Yusuf İpek’in Windows’tan Linux’a geçiş rehberi (00:00–18:52; paylaşılan bağlantı 02:37 / t=157s Dağıtımlar bölümünden başlar). Dağıtım seçimi, yazılım yükleme, Windows uygulamaları, Proton ile oyun, Linux dosya sistemi (FHS), sürücüler, antivirüs gerçeği, terminal korkusunu yenme, masaüstü ortamları, distro hopping ve hata çözme adımlarını Dual Boot kontrol listesiyle birlikte eksiksiz özetler.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (00:00:00 – 00:18:52)
- 00:00:00 – Giriş: Windows alışkanlıklarından Linux ekosistemine geçişte beklentilerin doğru kurulması.
- 00:00:41 – Dağıtımlar: Yeni başlayanlar için kararlı ve destekleyici dağıtım seçimi (paylaşılan bağlantı 02:37 / t=157s noktasından açılır).
- 00:03:02 – Yazılım Yükleme: Web’den kurulum dosyası indirmek yerine merkezi paket yöneticileri ve uygulama mağazaları kullanma.
- 00:05:53 – Windows Yazılımları: Doğrudan yerel Linux alternatifleri, web sürümleri ve Wine/Bottles uyumluluk katmanları.
- 00:07:01 – Oyun: Steam Proton, Heroic Games Launcher ve çekirdek düzeyinde (kernel-level) anti-cheat sınırlamaları.
- 00:09:08 – Dosya Sistemi: C:/D: sürücü harfleri yerine tek kök dizin (/) altında ağaç yapısı ve önemli dizin görevleri.
- 00:12:26 – Sürücüler (Driverlar): Çekirdekle birlikte gelen AMD/Wi-Fi sürücüleri ve NVIDIA sahipli sürücü kurulumu.
- 00:14:01 – Antivirüs: Güvenilir depo modeli, izin ayrımı, güvenlik duvarı ve Linux’ta antivirüs ihtiyacının gerçek boyutu.
- 00:14:55 – Terminal: Günlük kullanımda terminalin korkulacak bir ekran değil hızlandırıcı bir araç olması.
- 00:16:41 – Masaüstü Ortamı: Görsel yerleşim, tema ve iş akışına uygun masaüstü ortamı tercihi.
- 00:17:55 – Distro Hopping: Sürekli dağıtım değiştirme tuzağından kaçınıp tek bir dağıtıma odaklanmak.
- 00:18:52 – Ya hatayla karşılaşırsam?: Hata mesajlarını okuma, wiki/topluluk kaynakları ve yedek/anlık görüntü stratejileri.

## Dağıtım Seçimi ve Dual Boot Hazırlık Listesi
- Başlangıç İçin Dağıtımlar: Windows benzeri sade geçiş ve kararlılık için Linux Mint; en geniş rehber/topluluk desteği için Ubuntu; güncel paketler ve temiz masaüstü deneyimi için Fedora öne çıkar. İleri seviye/özelleştirme odaklı kullanıcılar sonradan Arch tabanlı dağıtımları (ör. CachyOS/EndeavourOS) deneyebilir.
- Dual Boot Altın Kuralı: Hem Windows hem Linux kullanılacaksa mümkün olduğunda iki sistemi ayrı fiziksel SSD/HDD disklerine kurmak, güncelleme kaynaklı önyükleyici çakışmalarını en aza indirir.
- Kurulum Öncesi 4 Kritik Adım: (1) Önemli verileri harici diske/buluta yedekle, (2) Windows’ta BitLocker disk şifrelemesini kapat veya kurtarma anahtarını sakla, (3) Güç Seçenekleri’nden Hızlı Başlangıç (Fast Startup) özelliğini devre dışı bırak, (4) Önce Live USB ile sistemi kurmadan açıp Wi-Fi, ses ve ekran parlaklığını test et.

## Yazılım Yükleme, Windows Yazılımları ve Oyun
- Merkezi Paket Yönetimi: Linux’ta uygulamalar çoğunlukla resmi depolardan (APT, DNF, Pacman) veya evrensel Flatpak (Flathub) mağazasından tek tıkla/tek komutla kurulur ve tüm sistem birlikte güvenli biçimde güncellenir.
- Windows Yazılımlarına Alternatif Stratejisi: İlk olarak yerel açık kaynaklı Linux alternatiflerini (LibreOffice, GIMP, Inkscape, Kdenlive, OBS Studio) veya tarayıcı tabanlı sürümleri değerlendir. Zorunlu Windows programları için Wine, Bottles veya sanal makine (VirtualBox / KVM-QEMU) kullanılabilir.
- Oyun Ekosistemi: Valve’ın geliştirdiği Proton katmanı sayesinde Steam kütüphanesindeki tek oyunculu ve çoğu çok oyunculu Windows oyunu doğrudan çalışır. Epic Games ve GOG kütüphaneleri için Heroic Games Launcher tercih edilir.
- Anti-Cheat Sınırı: Çekirdek seviyesinde (kernel-level) anti-cheat gerektiren bazı rekabetçi oyunlar (ör. Valorant, League of Legends, Fortnite) resmi Linux desteğine sahip değildir; bu oyunlar aktif oynanıyorsa Windows ile Dual Boot gereklidir.

## Dosya Sistemi (FHS), Sürücüler ve Güvenlik (Antivirüs)
- Tek Kök Ağacı (/): Windows’taki C:, D: sürücü harfleri yerine tüm diskler ve USB bellekler kök dizin (/) altında birleşir. Kritik dizinler: /home (kişisel dosyalar ve kullanıcı ayarları), /etc (sistem yapılandırmaları), /var (günlük kayıtları ve önbellek), /usr (program ve kütüphaneler), /tmp (geçici dosyalar), /dev (aygıt dosyaları) ve /proc (çalışan çekirdek bilgileri).
- Donanım Sürücüleri: AMD ve Intel ekran kartları ile çoğu Wi-Fi, Bluetooth, ses ve yazıcı aygıtının sürücüsü doğrudan Linux çekirdeğinde yer alır. NVIDIA kartlarda ise dağıtımın "Sahipli/Üçüncü Taraf Sürücüler" seçeneği veya sürücü yöneticisi üzerinden resmi NVIDIA paketi kurulmalıdır.
- Antivirüs Gerçeği: Yazılımların imzalı merkezi depolardan indirilmesi, normal kullanıcı ile yönetici (root/sudo) yetkisinin ayrılması ve Linux masaüstü pazar payının düşük olması saldırı yüzeyini ciddi ölçüde küçültür. Yine de bilinmeyen betikleri sudo ile çalıştırmamak, UFW/Gufw güvenlik duvarını açık tutmak ve Windows’a dosya paylaşılıyorsa isteğe bağlı ClamAV ile tarama yapmak iyi güvenlik alışkanlığıdır.

## Terminal, Masaüstü Ortamı, Distro Hopping ve Sorun Giderme
- Terminal Alışkanlığı: Modern Linux dağıtımlarında günlük kullanıcılar neredeyse her işi grafik arayüzden yapabilir; ancak kopyalanabilir tek satırlık komutlarla sorun çözmek, paket güncellemek ve otomasyon kurmak çok daha hızlı olduğu için temel komutları tanımak büyük avantaj sağlar.
- Masaüstü Ortamı: Görünüm bir dağıtımın kimliği değil üst katmanıdır; GNOME sade ve dokunmatik/klavye dostu, KDE Plasma son derece özelleştirilebilir, Cinnamon/XFCE ise hafif ve klasik Windows düzenine yakındır.
- Distro Hopping’i Durdurmak: Bir ay içinde onlarca dağıtım değiştirmek öğrenmeyi yavaşlatır; temel çekirdek, paket ve kabuk kavramları hemen her dağıtımda ortaktır. Kararlı bir ana dağıtım seçip en az birkaç ay onunla çalışmak en sağlıklı yaklaşımdır.
- Hata ile Karşılaşıldığında 4 Adım: (1) Hata mesajını dikkatle oku ve kopyala, (2) Dağıtımın belgelerine, Arch Wiki’ye veya resmi topluluk forumlarına başvur, (3) İnternetten bulduğun komutları anlamadan sudo ile çalıştırma, (4) Sistemde büyük değişiklik öncesi Timeshift / Snapper gibi araçlarla anlık görüntü (snapshot) al.

## Geçiş Sonrası İlk Kontrol Komutları
    # Çekirdek, disk alanları ve bağlı bölümleri kontrol et
    uname -a
    lsblk -f
    df -h

    # Ekran kartı (GPU) bilgisini ve aktif çekirdek sürücüsünü gör
    lspci -k | grep -EA3 'VGA|3D|Display'

    # Sistem günlüklerinde son açılış hatalarını filtrele
    journalctl -p 3 -xb

    # Ubuntu/Mint üzerinde güvenlik duvarını etkinleştir
    sudo ufw enable
    sudo ufw status

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Dual Boot öncesinde Windows’ta Hızlı Başlangıç (Fast Startup) neden kapatılmalıdır?
  Cevap: Windows disk bölümlerini hazırda bekletme modunda kilitli bıraktığı için Linux o diskleri salt okunur görebilir veya yazma/veri kaybı riski doğar.
- Soru 2: Linux’ta oyun oynamanın en büyük teknik engeli nedir?
  Cevap: Proton oyunların büyük çoğunluğunu sorunsuz çalıştırsa da çekirdek seviyesinde (kernel-level) anti-cheat isteyen bazı rekabetçi oyunlar Linux’u resmi olarak engeller.
- Soru 3: Sistemde bir güncelleme sonrası sorun çıkarsa en güvenli geri dönüş yolu nedir?
  Cevap: Timeshift veya Snapper (Btrfs/rsync) ile düzenli alınan sistem anlık görüntülerinden (snapshot) tek adımda önceki çalışan duruma dönmektir.`,
    tags: [
      'Linuxa Geçiş',
      'Yusuf İpek',
      'Dual Boot',
      'Proton/Oyun',
      'Anti-Cheat',
      'Dosya Sistemi (FHS)',
      'Sürücüler/NVIDIA',
      'Antivirüs/UFW',
      'Wine/Bottles',
      'Distro Hopping',
      'Timeshift',
      'Live USB',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:11:00.000Z',
    updatedAt: '2026-12-24T08:11:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_linuxta_oyun_rehberi',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Linux’ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=n9fhjlIxvjU',
    title: 'Linux’ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY (Yusuf İpek): Proton, DXVK/VKD3D, MangoHud, Gamescope ve Dağıtımlar',
    summary: 'Yusuf İpek’in Linux oyunculuğu rehberi; Wine/Proton uyumluluk katmanları, DXVK ve VKD3D-Proton grafik çeviricileri, Proton-GE/ProtonUp-Qt, Steam başlatma komutları (PROTON_LOG, MangoHud, GameMode, Gamescope FSR), Lutris/Heroic başlatıcıları, ProtonDB ve anti-cheat (Easy Anti-Cheat/BattlEye/Secure Boot) kontrolleri ile CachyOS, Bazzite ve Linux Mint gibi oyuncu dostu dağıtımları özetler.',
    content: `## Video Kaynağı ve Kapsam Notu
- Kaynak Video: Yusuf İpek — "Linux'ta Oyun Oynamak İçin Bilmen Gereken HER ŞEY" (YouTube). Videonun açıklamasında statik zaman damgalı bölüm listesi bulunmadığı için içerik; açıklamada yer alan Steam başlatma komutları, dağıtım kurulum rehberleri, Secure Boot / Easy Anti-Cheat başlıkları ve temel Linux oyun katmanları esas alınarak sistemli biçimde özetlenmiştir.

## Temel Çeviri ve Uyumluluk Katmanları
- Wine: Bir emülatör değildir; Windows API çağrılarını Linux sistem çağrılarına anlık uyarlayarak performans kaybını en aza indiren uyumluluk katmanıdır.
- Proton (Steam Play): Valve tarafından Steam Deck ve masaüstü Linux için geliştirilen; Wine, DXVK, VKD3D-Proton ve ek oyun yamalarını tek pakette sunan katmandır.
- DXVK: Direct3D 8, 9, 10 ve 11 grafik çağrılarını açık standart olan Vulkan API’sine çevirir; klasik ve orta dönem Windows oyunlarında yüksek akıcılık sağlar.
- VKD3D-Proton: Modern Direct3D 12 çağrılarını Vulkan’a dönüştürerek güncel AAA oyunların Linux’ta çalışmasını mümkün kılar.
- Proton-GE ve ProtonUp-Qt: Lisans nedenleriyle standart Proton’a eklenemeyen bazı video kodekleri ve hızlı oyun düzeltmelerini içeren topluluk sürümü Proton-GE’dir. ProtonUp-Qt arayüzüyle tek tıkla kurulup Steam, Lutris veya Heroic’e eklenebilir.

## Oyun Başlatıcıları ve Uyumluluk Veritabanları
- Steam (Steam Play): Ayarlardan Proton etkinleştirildiğinde çoğu Windows oyunu ek işlem gerektirmeden "Oynat" tuşuyla açılır.
- Heroic Games Launcher: Epic Games, GOG ve Amazon Prime Gaming kütüphanelerini tek modern arayüzde toplayıp Proton/Wine sürümleriyle çalıştırmayı sağlar.
- Lutris: Steam, Epic, GOG, Battle.net, bağımsız Windows oyunları ve emülatörleri hazır kurulum betikleriyle (installer scripts) tek merkezden yöneten açık kaynaklı başlatıcıdır.
- ProtonDB (protondb.com): Bir oyunu indirmeden önce topluluk derecelendirmelerini (Platinum, Gold, Silver, Bronze, Borked) ve önerilen başlatma parametrelerini kontrol etmek için birincil kaynaktır.
- Anti-Cheat Kontrolü (areweanticheatyet.com): Easy Anti-Cheat (EAC) ve BattlEye gibi sistemlerin geliştirici tarafından Linux’a açılıp açılmadığını gösterir. Çekirdek düzeyinde (kernel-level) zorunlu anti-cheat kullanan bazı rekabetçi oyunlar (ör. Valorant, League of Legends, Fortnite) resmi Linux desteğine sahip değildir.

## Performans, Hata Ayıklama ve Ekran Araçları
- PROTON_LOG=1: Açılmayan, siyah ekranda kalan veya çöken oyunların detaylı Wine/Proton çalışma günlüğünü ev dizininde (~) steam-[OYUN_ID].log dosyasına yazar.
- MangoHud ve Goverlay: Windows’taki MSI Afterburner/RivaTuner’ın Linux karşılığıdır; Vulkan ve OpenGL oyunlarında FPS, kare süresi, CPU/GPU sıcaklığı ve RAM/VRAM kullanımını anlık gösterir. Görsel ayarları Goverlay ile kolayca düzenlenir.
- GameMode (gamemoderun): Oyun çalıştığı sırada işlemci yöneticisini ve sistem önceliklerini otomatik olarak performans odaklı duruma geçirir.
- Gamescope ve FSR: Valve’ın Steam Deck için geliştirdiği iç içe (nested) kompozitördür. Oyun çözünürlüğünü masaüstünden bağımsız yönetir, ultra geniş ekranlarda doğru en-boy oranını korur ve AMD FSR (FidelityFX Super Resolution) / Integer Scaling ölçeklemesi sunar.

## Oyuncular İçin Önerilen Dağıtımlar ve Secure Boot Notu
- Bazzite: Fedora tabanlı, değiştirilemez (atomic/immutable) ve SteamOS benzeri deneyim sunan oyun odaklı dağıtımdır; Steam, Lutris, Heroic ve gerekli sürücüler kutudan hazır çıkar.
- CachyOS: Arch Linux tabanlı, performans odaklıdır; güncel oyun çekirdekleri (kernels) ve modern işlemci komut setlerine (x86-64-v3/v4) göre optimize edilmiş paketlerle maksimum akıcılık hedefler.
- Linux Mint: Windows’tan yeni geçen, sade ve kararlı bir masaüstü ortamı isteyen kullanıcılar için güvenli başlangıç seçeneğidir.
- Secure Boot ve Sürücüler: AMD ekran kartı sürücüleri doğrudan çekirdekte bulunur. NVIDIA kartlarda sahipli/türev sürücüler kurulmalıdır; Secure Boot açık sistemlerde üçüncü taraf çekirdek modülleri veya NVIDIA/anti-cheat bileşenleri için MOK (Machine Owner Key) imzalama veya BIOS ayarı gerekebilir.

## Steam Başlatma Seçenekleri ve Hızlı Komutlar
    # Hata ayıklama günlüğü oluştur (ev dizininde steam-OYUN_ID.log üretir)
    PROTON_LOG=1 %command%

    # FPS, sıcaklık ve kaynak kullanım katmanını GameMode ile birlikte aç
    gamemoderun mangohud %command%

    # Gamescope ile 1080p render alıp 1440p ekrana FSR ölçeklemesi uygula
    gamescope -w 1920 -h 1080 -W 2560 -H 1440 -F fsr -f -- %command%

    # Yüklü Vulkan desteğini ve aktif ekran kartı sürücüsünü terminalde doğrula
    vulkaninfo --summary
    lspci -k | grep -EA3 'VGA|3D|Display'

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: DXVK ile VKD3D-Proton arasındaki temel fark nedir?
  Cevap: DXVK Direct3D 8/9/10/11 çağrılarını Vulkan’a çevirirken, VKD3D-Proton modern Direct3D 12 oyunlarını Vulkan’a çevirir.
- Soru 2: Bir oyun Linux’ta çöktüğünde ilk hangi başlatma parametresiyle günlük toplanır?
  Cevap: Steam başlatma seçeneklerine PROTON_LOG=1 %command% eklenerek ev dizininde steam-[OYUN_ID].log dosyası oluşturulur.
- Soru 3: Bazzite ile CachyOS arasındaki temel yaklaşım farkı nedir?
  Cevap: Bazzite Fedora tabanlı ve kilitli/kararlı (atomic) SteamOS benzeri kutudan hazır deneyim sunar; CachyOS ise Arch tabanlı olup güncel çekirdek ve işlemci optimizasyonlarıyla yüksek performansa odaklanır.`,
    tags: [
      'Linux Oyun',
      'Yusuf İpek',
      'Proton/Wine',
      'DXVK/VKD3D',
      'Proton-GE',
      'MangoHud/GameMode',
      'Gamescope/FSR',
      'PROTON_LOG',
      'Lutris/Heroic',
      'ProtonDB',
      'Anti-Cheat',
      'Bazzite/CachyOS',
      'Secure Boot',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:16:00.000Z',
    updatedAt: '2026-12-24T08:16:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_neden_2025_linux',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Neden 2025’te Linux Kullanıyorum? (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=G1lEUdYpzVw',
    title: 'Neden 2025’te Linux Kullanıyorum? (Yusuf İpek): Kişiselleştirme, Özgürlük, Özgür Yazılım, Mahremiyet, Terminal ve Paket Yöneticileri',
    summary: 'Yusuf İpek’in 2025’te günlük olarak neden Linux tercih ettiğini anlattığı bölüm zaman damgalı video özeti (00:00–07:34+): sınırsız kişiselleştirme, kullanıcı kontrolü ve özgürlüğü, özgür yazılım temeli, telemetrisiz mahremiyet, terminal verimliliği ve merkezi paket yöneticilerinin sağladığı güvenlik ile hız avantajları.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (00:00 – 07:34+)
- 00:00 – Giriş: 2025 yılında masaüstü işletim sistemi tercihi olarak Linux kullanmanın temel motivasyonları.
- 00:49 – Kişiselleştirme: Masaüstü ortamından pencere yöneticisine, temalardan kısayollara kadar sistemi kendi iş akışına göre şekillendirme.
- 02:23 – Özgürüm: Zorunlu hesap, reklam, istenmeyen güncelleme veya yapay kısıtlama olmadan bilgisayarın gerçek sahibi olma.
- 03:36 – Özgür Yazılım Üzerine Kurulu: Kaynak kodu açık, topluluk tarafından denetlenebilir ve geliştirilebilir şeffaf ekosistem.
- 05:04 – Mahremiyet: Varsayılan olarak düşük/sıfır telemetri, veri toplama ve arka planda izleme kaygısı olmadan çalışma.
- 06:49 – Terminal: Günlük otomasyon, dosya işlemleri ve sistem yönetiminde komut satırının sunduğu hız ve tekrarlanabilirlik.
- 07:34 – Paket Yöneticileri: Tek merkezden hızlı kurulum, bütünleşik güncelleme ve güvenilir depo mimarisi.

## Kişiselleştirme ve Kullanıcı Özgürlüğü
- Esnek Arayüz Seçimi: İster sade bir masaüstü ortamı (GNOME), ister yüksek özelleştirme sunan KDE Plasma, ister tamamen klavye odaklı döşemeli pencere yöneticileri (i3, Hyprland) tercih edilebilir; bilgisayar kullanıcıya göre şekillenir.
- Kontrol Kullanıcının Elinde: İstemediğin bileşenleri kaldırabilme, güncellemelerin zamanını seçebilme, yerel kullanıcı hesabıyla internete/buluta zorlanmadan çalışabilme ve gereksiz arka plan servislerini kapatabilme avantajı sunar.

## Özgür Yazılım ve Mahremiyet (Gizlilik)
- Şeffaflık ve Denetlenebilirlik: İşletim sisteminin çekirdeğinden masaüstü bileşenlerine kadar temel katmanların özgür yazılım (FOSS) olması, güvenlik açıklarının hızla tespit edilip kapatılmasını ve tek bir şirketin kapalı kararlarına bağımlı kalmamayı sağlar.
- Mahremiyet Yaklaşımı: Ticari masaüstü sistemlerde giderek artan reklam önerileri, zorunlu çevrimiçi hesap eşitleme ve kapsamlı telemetri toplama pratikleri yerine Linux dağıtımlarında varsayılan odak kullanıcı gizliliğidir.
- Mühendislik ve Siber Güvenlik Perspektifi: İşletim sisteminin iç yapısını (dosya hiyerarşisi, izinler, ağ katmanı, servisler) özgürce inceleyebilmek geleceğin yazılım ve sistem mühendisleri için doğrudan uygulamalı öğrenme ortamı oluşturur.

## Terminal ve Paket Yöneticileri Verimliliği
- Terminal Gücü: Grafiksel arayüzde onlarca tıklama gerektiren toplu dosya düzenleme, ağ teşhisi, git/geliştirme süreçleri ve sunucu yönetimi terminalde tek komutla veya kısa bir betikle hatasız tekrarlanır.
- Merkezi Paket Yönetimi (APT / DNF / Pacman / Flatpak): Her uygulama için web’de kurulum dosyası arama, reklamlı indirme bağlantıları veya ayrı ayrı güncelleme ekranlarıyla uğraşma yerine imzalı depolardan tek komutla hem uygulamalar hem işletim sistemi birlikte güncellenir.

## Örnek Günlük Verimlilik ve Güncelleme Komutları
    # Dağıtıma göre tüm sistem ve uygulamaları tek komutla güncelle
    sudo apt update && sudo apt upgrade    # Debian / Ubuntu / Linux Mint
    sudo dnf upgrade                       # Fedora
    sudo pacman -Syu                       # Arch / CachyOS

    # Evrensel Flatpak uygulamalarını güncelle ve kullanılmayanları temizle
    flatpak update
    flatpak uninstall --unused

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Linux’ta "özgür yazılım üzerine kurulu olmak" güven ve mahremiyet açısından neden önemlidir?
  Cevap: Kaynak kodunun açık olması sayesinde yazılımın arka planda hangi verileri işlediği toplulukça denetlenebilir ve kullanıcı tek bir üreticinin kapalı kararlarına bağımlı kalmaz.
- Soru 2: Paket yöneticileri Windows’taki klasik kurulum alışkanlığından hangi yönüyle ayrılır?
  Cevap: Web sitelerinden ayrı ayrı kurulum dosyası indirmek yerine imzalı merkezi depolardan güvenli kurulum, otomatik bağımlılık çözümü ve tek adımda tüm sistem güncellemesi sunar.`,
    tags: [
      'Neden Linux',
      'Yusuf İpek',
      '2025 Linux',
      'Kişiselleştirme',
      'Özgür Yazılım',
      'Mahremiyet',
      'Gizlilik/Telemetri',
      'Terminal',
      'Paket Yöneticisi',
      'APT/DNF/Pacman',
      'Flatpak',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:17:00.000Z',
    updatedAt: '2026-12-24T08:17:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_2027_linuxun_yili',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — 2027 Linux’un Yılı Olacak (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=qZyaFqv5a8M',
    title: '2027 Linux’un Yılı Olacak (Yusuf İpek): Yapay Zeka Ajanları, Sürücü Geliştirme, Steam/Oyun ve Kamu Geçişleri',
    summary: 'Yusuf İpek’in 2027 Linux projeksiyonu (00:00–13:18+): yapay zeka ajanlarının Linux uyumu ve güvenlik riskleri, AI ile sürücü/araç geliştirme, Affinity/üretim yazılımları, Torvalds ve AI tartışması, Steam’de Linux yükselişi, anti-cheat (Fortnite/Riot/GTA Online/Apex), RAM krizi ve Windows 10 sonrası kamu/Avrupa (Fransa ve Almanya) açık kaynak geçişleri.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (00:00 – 13:18+)
- 00:00 – Giriş: Masaüstü Linux ekosistemindeki kırılma noktası ve 2027 öngörülerine bakış.
- 00:26 – Yapay zeka ajanları Linux’u neden seviyor?: Metin tabanlı konfigürasyon, güçlü CLI/betikleme, açık dokümantasyon ve otomasyon dostu yapı.
- 01:02 – Mikrofon ve Steam Deck ayarları: Donanım ve ses/kontrolcü yapılandırmalarının pratik yönetimi.
- 01:49 – Yapay zekayla Linux sürücüsü yazmak: Açık çekirdek arayüzleri ve AI destekli geliştirmenin donanım uyumuna etkisi.
- 02:29 – Dikte ve OBS kumandam: Açık kaynaklı kişisel verimlilik araçlarının (Dikte vb.) hızlı geliştirilmesi.
- 03:05 – Affinity’nin Linux sürümü: Profesyonel tasarım/üretim yazılımlarına duyulan ihtiyaç ve masaüstü engellerinin azalması.
- 04:58 – Torvalds ve yapay zeka tartışması: Çekirdek geliştirme sürecinde kalite, inceleme ve AI araçlarının yeri.
- 05:39 – Steam’de Linux’un yükselişi: Steam Deck ve Proton sayesinde Linux pazar payının artışı.
- 06:27 – Fortnite Linux’ta nasıl çalışıyor?: Rekabetçi oyunların Linux uyumluluk ve alternatif çalışma tartışmaları.
- 07:06 – Riot neden Linux’u engelliyor?: Çekirdek düzeyinde (kernel-level) anti-cheat mimarisinin Linux güvenlik modeliyle çelişkisi.
- 08:13 – GTA Online ve Apex Legends: Çok oyunculu oyunlarda anti-cheat kararlarının masaüstü oyuncularına etkisi.
- 08:39 – Microsoft neden geri adım atıyor?: Windows tarafındaki kullanıcı tepkileri, telemetri ve esneme adımları.
- 09:48 – RAM krizi Windows’u nasıl etkiliyor?: Yüksek bellek tüketimi ve eski/orta donanımlarda hafif Linux dağıtımlarının avantajı.
- 10:25 – Türkiye’de ve dünyada Linux kullanımı: Küresel ve yerel benimseme dinamikleri.
- 10:43 – Windows 10 kullanıcılarının seçenekleri: Destek sonu sonrası donanım yenilemeden Linux’a geçiş alternatifi.
- 11:20 – Fransa ve Almanya’da açık kaynağa geçiş: Kamu kurumlarının dijital egemenlik ve maliyet için açık kaynaklı çözümlere yönelimi.
- 12:13 – Bu kez ne farklı?: Geçmiş yıllardan farklı olarak oyun, tarayıcı, geliştirici araçları ve donanım olgunluğunun aynı anda birleşmesi.
- 12:52 – Yapay zeka ajanlarının güvenlik riskleri: Otomatik komut çalıştıran ajanlar için yalıtım (sandbox), en az yetki ve denetim gerekliliği.
- 13:18 – 2027 için Linux tahminlerim: Masaüstü payı, geliştirici/AI odaklı kullanım ve açık kaynak ekosistemindeki beklentiler.

## Öne Çıkan Mühendislik ve Güvenlik Çıkarımları
- AI Ajanları ve CLI Ekosistemi: Linux’un metin tabanlı yapılandırmaları (/etc), pipe/shell araçları ve deterministik paket yönetimi, otomasyon ve yapay zeka destekli iş akışları için en verimli zemindir.
- Güvenlik Uyarısı: Tam yetkili (sudo/root) veya kontrolsüz dosya erişimine sahip ajanlar ciddi risk taşır; konteyner, sanal makine, kısıtlı kullanıcı veya Flatpak/sandbox yalıtımı şarttır.
- Dijital Egemenlik ve Sürdürülebilirlik: Windows 10 destek sonu, yüksek donanım gereksinimleri ve bellek maliyeti karşısında Fransa/Almanya örneklerinde görüldüğü gibi kamu ve eğitimde açık kaynak uzun vadeli bağımsızlık sağlar.

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Yapay zeka ajanları ve geliştirici araçları neden Linux’ta daha rahat çalışır?
  Cevap: İşletim sisteminin ayarları, günlükleri ve araçları açık metin ve komut satırı (CLI) üzerinden yönetilebildiği için otomasyon ve test süreçleri doğrudan tekrarlanabilir.
- Soru 2: Otomasyon veya yapay zeka ajanları çalıştırırken hangi güvenlik ilkesi uygulanmalıdır?
  Cevap: En az yetki ilkesi uygulanmalı; sudo/root yetkisi sınırlanmalı ve mümkünse işlemler izole konteyner/sanal makine içinde yürütülmelidir.`,
    tags: [
      '2027 Linux',
      'Yusuf İpek',
      'Yapay Zeka Ajanları',
      'Steam/Proton',
      'Anti-Cheat',
      'Dijital Egemenlik',
      'Açık Kaynak',
      'Linux Sürücüleri',
      'Windows 10 Geçiş',
      'Sandbox Güvenliği',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:20:00.000Z',
    updatedAt: '2026-12-24T08:20:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_arch_linux_sartla',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Herkes Arch Linux Kullanmalı (bir şartla) (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=j5lgBIyeMIE',
    title: 'Herkes Arch Linux Kullanmalı (bir şartla) (Yusuf İpek): Pacman, AUR, Rolling Release ve Arch Wiki',
    summary: 'Yusuf İpek’in Arch Linux analizi (00:00–10:00+): Arch’ı diğer dağıtımlardan ayıran temel özellikler (yuvarlanan sürüm, minimal kurulum, Pacman, AUR ve Arch Wiki), hangi şartla herkese önerildiği ve günlük kullanımda sağladığı kontrol ile öğrenme avantajları.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (00:00 – 10:00+)
- 00:00 – Giriş: Arch Linux’un ünü, önyargılar ve videodaki "tek şart" vurgusu.
- 00:27 – Arch neyi farklı yapıyor?: Minimal/yalın tasarım (KISS), yuvarlanan sürüm (rolling release), Pacman, AUR ve benzersiz Arch Wiki dokümantasyonu.
- 05:41 – Neden herkes kullanmalı?: Sistemin nasıl çalıştığını gerçekten öğrenmek, en güncel paketlere erişmek ve gereksiz bileşensiz sade kurulum.
- 10:00 – Ben neden Arch kullanıyorum?: Günlük iş akışı, geliştirme hızı, esneklik ve uzun vadeli bakım deneyimi.

## Arch Linux’u Farklı Kılan 5 Temel Sütun
- KISS (Keep It Simple, Stupid) Yaklaşımı: Arch kullanıcıya yalnızca temel sistemi sunar; gereksiz arka plan servisleri veya istenmeyen uygulamalar yoktur, her katman bilinçli olarak kurulur.
- Yuvarlanan Sürüm (Rolling Release): 6 ay veya 2 yılda bir büyük sürüm yükseltmesi (upgrade) yapmak yerine çekirdek, sürücüler ve yazılımlar sürekli küçük güncellemelerle en güncel halde tutulur.
- Pacman Paket Yöneticisi: Çok hızlı ikili paket kurulumu, sade komut sözdizimi ve temiz bağımlılık yönetimi sunar.
- AUR (Arch User Repository): Topluluğun paylaştığı derleme tarifleri (PKGBUILD) sayesinde neredeyse tüm açık kaynaklı veya üçüncü taraf Linux yazılımları tek araçla (ör. yay / paru) kurulabilir. (Güvenlik için PKGBUILD içeriği mutlaka incelenmelidir.)
- Arch Wiki: Yalnızca Arch kullanıcılarının değil tüm Linux dünyasının başvurduğu en kapsamlı ve güncel teknik rehberdir.

## Arch Kullanmanın Temel Şartı ve Pratik Güvenlik Alışkanlıkları
- Temel Şart: Okumaya, belge incelemeye ve kendi sisteminin sorumluluğunu almaya istekli olmak (veya yeni başlayanlar için CachyOS/EndeavourOS gibi kurulumu kolaylaştırılmış Arch tabanlı dağıtımları tercih edip temel mantığı öğrenmek).
- Anlık Görüntü (Snapshot): Rolling release sistemde güncelleme öncesi Btrfs + Snapper veya Timeshift ile otomatik snapshot almak riskleri neredeyse sıfırlar.
- AUR Güvenliği: AUR paketleri resmi depo değil topluluk tarifleridir; kurulum öncesi paket kaynağı, oy/güncellik durumu ve PKGBUILD betiği kontrol edilmelidir.

## Temel Pacman Komutları
    # Sistemi tamamen güncelle
    sudo pacman -Syu

    # Paket ara, kur ve bağımlılıklarıyla temiz kaldır
    pacman -Ss paket_adi
    sudo pacman -S paket_adi
    sudo pacman -Rns paket_adi

    # Kurulum kaynaklı artık (orphan) bağımlılıkları listele
    pacman -Qtdq

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Sabit sürüm (LTS) ile Rolling Release arasındaki temel fark nedir?
  Cevap: Sabit sürüm kararlılığa odaklanıp büyük güncellemeleri belirli aralıklarla alır; Rolling Release ise paketleri ve çekirdeği sürekli en güncel tutar.
- Soru 2: AUR kullanırken neden PKGBUILD kontrolü önerilir?
  Cevap: AUR topluluk tarafından üretilen derleme tarifleri içerdiğinden, çalıştırılacak komut ve indirilecek kaynağın güvenilirliğini doğrulamak gerekir.`,
    tags: [
      'Arch Linux',
      'Yusuf İpek',
      'Pacman',
      'AUR',
      'Rolling Release',
      'Arch Wiki',
      'KISS',
      'Snapper/Btrfs',
      'CachyOS',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:21:00.000Z',
    updatedAt: '2026-12-24T08:21:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_kali_linux_inceleme',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Linux Kullanıcısının Gözünden Kali Linux (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=_7M5l1LsQeo',
    title: 'Linux Kullanıcısının Gözünden Kali Linux (Yusuf İpek): Sistem, RAM/Disk, Araçlar ve Kali Tweaks',
    summary: 'Yusuf İpek’in genel masaüstü Linux kullanıcısı bakışıyla Kali Linux incelemesi (0:00–12:33): resmi web sitesi ve imaj seçenekleri, sistemi başlatma, RAM ve disk kullanımı, ön yüklü siber güvenlik araç kategorileri ve Kali Tweaks yapılandırma aracı.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 12:33)
- 0:00 – Giriş: Kali Linux’un amacı ve günlük masaüstü dağıtımlarından farkı.
- 0:59 – Websitesine göz atıyoruz: kali.org üzerindeki kurulum imajları (Installer, Live USB, VM sanal makine imajları, WSL/ARM seçenekleri).
- 4:25 – Sistemi başlatıyoruz: Varsayılan oturum, masaüstü düzeni (XFCE) ve ilk kullanım gözlemleri.
- 5:57 – RAM ve Disk Kullanımı: Boşta bellek tüketimi ve ön yüklü güvenlik araçlarının oluşturduğu disk alanı maliyeti.
- 6:51 – Kali araçlarına göz atıyoruz: Bilgi toplama, ağ analizi, web uygulama testi, parola/kriptografi ve adli bilişim araç kategorileri.
- 9:26 – Kali Tweaks Aracı: Metapaket seçimi, kabuk ayarı (Zsh/Bash), sanallaştırma/proxy ve ağ sertleştirme seçenekleri.
- 12:33 – Kapanış: Kali Linux’un doğru kullanım senaryoları ve genel değerlendirme.

## Kali Linux’un Günlük Dağıtımlardan Farkı
- Uzmanlaşmış Amaç: Kali Linux, Debian Testing tabanlı olup sızma testi (pentest), ağ analizi ve siber güvenlik eğitimi için geliştirilmiştir. Günlük ev/ofis kullanımı veya oyun bilgisayarı için Ubuntu, Linux Mint, Fedora gibi ana akım dağıtımlar çok daha uygundur.
- En Güvenli Kullanım Yöntemi: İzole sanal makine (VirtualBox, VMware, KVM/QEMU) veya Live USB üzerinde çalıştırmak hem ana sistemi korur hem de snapshot alıp deneme yapmayı kolaylaştırır.
- Önemli Güvenlik Notu: Tüm siber güvenlik araçları yalnızca yasal izinli laboratuvarlarda (kendi sanal ağın, TryHackMe, Hack The Box, eğitim ortamları) kullanılmalıdır.

## Kali Tweaks ve Metapaket Yönetimi
- Metapaketler: Diskten tasarruf etmek için tüm araçlar yerine ihtiyaca göre kali-linux-core, kali-tools-web veya kali-tools-top10 gibi modüler paket grupları kurulabilir.
- Kali Tweaks: Komut satırında tek TUI menüsüyle metapaketleri yönetme, Bash/Zsh kabuk geçişi, SSH/SSL eski protokol ayarları ve sanal makine paylaşımlı klasör düzeltmeleri yapılabilir.
- Güncelleme Komutu ve Araç Kategorileri: Nmap (keşif), Wireshark (paket analizi), Burp Suite (web testi), Metasploit/John/Hashcat (eğitim/yetkili denetim) gibi araçlar tek çatı altındadır.

## Temel Kali Kontrol Komutları
    # Kali sürümünü ve kaynak kullanımını kontrol et
    cat /etc/os-release
    free -h && df -h

    # Kali Tweaks yapılandırma arayüzünü aç
    kali-tweaks

    # Paket listesini yenile ve güvenli tam yükseltme yap
    sudo apt update && sudo apt full-upgrade

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Kali Linux günlük ana işletim sistemi olarak kurulmalı mıdır?
  Cevap: Genellikle hayır; Kali siber güvenlik testi ve eğitimi için özelleştirilmiştir. Günlük kullanım için Mint/Ubuntu/Fedora kurup Kali’yi sanal makine (VM) içinde çalıştırmak daha güvenli ve pratiktir.
- Soru 2: kali-tweaks aracı ne işe yarar?
  Cevap: Metapaket gruplarını yönetmek, varsayılan kabuğu (Bash/Zsh) değiştirmek ve sanallaştırma/ağ uyumluluk ayarlarını TUI menüsünden kolayca yapmak için kullanılır.`,
    tags: [
      'Kali Linux',
      'Yusuf İpek',
      'Siber Güvenlik',
      'Kali Tweaks',
      'Metapaketler',
      'Sanal Makine',
      'Debian Testing',
      'Nmap/Wireshark',
      'RAM/Disk',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:22:00.000Z',
    updatedAt: '2026-12-24T08:22:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_yeni_sisteme_arch_kurulum',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Yeni Sisteme Arch Linux Kuruyorum (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=Xnm-gyN-EzM',
    title: 'Yeni Sisteme Arch Linux Kuruyorum (Yusuf İpek): Donanım Seçimi, Kurulum, Hata Çözümü, Render ve Oyun',
    summary: 'Yusuf İpek’in yeni donanıma Arch Linux kurulum günlüğü (0:00–16:54): ekran kartı/işlemci/RAM/SSD tercihleri, ilk başlatma, Arch Linux kurulum süreci, kurulumda karşılaşılan hata ve çözümü, yeni sistem izlenimleri, video render performans artışı ve oyun deneyimi.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 16:54)
- 0:00 – Giriş: Yeni bilgisayara sıfırdan Arch Linux kurma hedefi ve donanım planı.
- 0:17 – Neden AMD değil?: Linux masaüstü, video kurgu/render ve donanım hızlandırma beklentisine göre GPU tercihi gerekçeleri.
- 2:38 – Neden 4000 serisi değil?: Fiyat/performans, VRAM, sürücü ve uzun ömürlülük değerlendirmesi.
- 3:40 – İşlemcim: Çok çekirdekli derleme ve render iş yükleri için işlemci seçimi.
- 4:38 – RAM: Günlük geliştirme, sanallaştırma ve kurgu için bellek kapasitesi planı.
- 5:00 – SSD: NVMe depolama hızı ve Linux dosya sistemi/bölümleme düzeni.
- 6:46 – İlk başlatma: Donanımın ilk güç testi ve BIOS/UEFI ön kontrolleri.
- 7:01 – Arch kuruyoruz: Disk bölümleme, temel sistem paketleri, önyükleyici ve masaüstü kurulumu.
- 10:35 – Hatayla karşılaşıyoruz: Kurulum sırasında ortaya çıkan gerçek hata senaryosu ve teşhis/çözüm yaklaşımı.
- 13:02 – Yeni sistem izlenimleri: Açılış hızı, akıcılık ve günlük kullanımda donanım uyumu.
- 13:48 – Render 10 kat hızlandı: GPU donanım hızlandırmalı video dışa aktarma performans sıçraması.
- 15:51 – Oyun: Yeni sistemde Linux üzerinde oyun performansı ve kararlılık gözlemleri.
- 16:54 – Kapanış: Kurulum deneyiminin genel özeti ve yeni donanım geçiş tavsiyeleri.

## Yeni Sisteme Arch Linux Kurarken Temel Mühendislik Adımları
- Ön Kontrol (UEFI & Bölümleme): BIOS’ta UEFI modu açık tutulmalı, ağ bağlantısı doğrulanmalı ve NVMe disk GPT tablosuyla (EFI bölümü + kök/ev bölümleri, tercihen Btrfs/ext4) hazırlanmalıdır.
- Donanım ve GPU Sürücüsü: AMD kartlarda çekirdek içi amdgpu/Mesa sürücüleri doğrudan çalışır; NVIDIA kartlarda güncel nvidia / nvidia-open paketleri ve donanım hızlandırmalı kodlama (NVENC) bileşenleri eksiksiz kurulmalıdır.
- Hata Çözüm Disiplini: Kurulumda hata alındığında paniklemek yerine chroot (arch-chroot) veya Live USB üzerinden loglar incelenip Arch Wiki referansıyla nokta atışı düzeltme yapılır.

## Arch Kurulum ve Sistem Doğrulama Komutları
    # Live ortamda diskleri, UEFI modunu ve ağ bağlantısını kontrol et
    ls /sys/firmware/efi/efivars
    lsblk -f
    ping -c 3 archlinux.org

    # Kurulum sonrası çekirdek, GPU sürücüsü ve NVMe alan kontrolü
    uname -r
    lspci -k | grep -EA3 "VGA|3D|Display"
    df -h

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Kurulum sonrası açılış veya önyükleyici hatası oluşursa en güvenli kurtarma yolu nedir?
  Cevap: Live USB ile açıp diskleri bağladıktan sonra arch-chroot ile kurulu sisteme girerek önyükleyici/sürücü ayarını yeniden oluşturmaktır.
- Soru 2: Video render performansında büyük sıçrama genellikle hangi bileşenin doğru yapılandırılmasıyla sağlanır?
  Cevap: İşlemci yerine ekran kartının donanım hızlandırmalı kodlama/çözme (NVENC/VA-API) sürücülerinin ve kütüphanelerinin aktif edilmesiyle.`,
    tags: [
      'Arch Linux Kurulum',
      'Yusuf İpek',
      'Yeni Sistem',
      'Donanım Seçimi',
      'NVIDIA/AMD',
      'NVMe/RAM',
      'Video Render',
      'Oyun Performansı',
      'arch-chroot',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:25:00.000Z',
    updatedAt: '2026-12-24T08:25:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_linux_paketleri',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Linux Paketlerini Anlayalım: DEB RPM Snap Flatpak AppImage AUR (YouTube)',
    sourceRef: 'https://youtu.be/3MVgOnBPvGM',
    title: 'Linux Paketlerini Anlayalım (Yusuf İpek): DEB, RPM, Snap, Flatpak, AppImage ve AUR Karşılaştırması',
    summary: 'Yusuf İpek’in Linux paketleme ekosistemi rehberi (0:00–10:30): geleneksel dağıtım paket formatları (DEB/RPM/Pacman), taşınabilir AppImage, sandboxed evrensel Flatpak (Flathub) ve Snap paketleri ile topluluk derleme tarifleri deposu AUR arasındaki farklar, avantajlar ve güvenlik tercihleri.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 10:30)
- 0:00 – Giriş: Linux’ta birden fazla uygulama kurulum formatının bulunma nedeni.
- 0:38 – Geleneksel Paket Formatı: DEB (Debian/Ubuntu/Mint), RPM (Fedora/RHEL/openSUSE) ve dağıtım depolarındaki paylaşılan kütüphane mantığı.
- 2:42 – AppImage: Kurulum gerektirmeden tek taşınabilir dosyadan çalışan uygulamalar ve kullanım artıları/eksileri.
- 5:27 – Flatpak: Dağıtım bağımsız, yalıtılmış (sandboxed) çalışma ortamları (runtime) ve Flathub ekosistemi.
- 7:36 – Snap: Canonical tarafından geliştirilen konteynerize paket sistemi, arka plan güncellemeleri ve kapalı mağaza tartışmaları.
- 9:10 – AUR (Arch User Repository): Arch topluluğunun PKGBUILD tarifleriyle kaynak koddan veya ikili paketten kurulum modeli.
- 10:30 – Kapanış: İhtiyaca göre hangi paket formatının tercih edilmesi gerektiğine dair pratik özet.

## Formatların Teknik Karşılaştırması
- Geleneksel (DEB / RPM / Pacman): Sistemdeki ortak kütüphaneleri paylaştığı için disk alanı kullanımı en düşüktür ve açılış hızı yüksektir. Tek kısıtı paket sürümünün ve bağımlılıkların dağıtımın kendi deposuna bağlı olmasıdır.
- AppImage: Windows’taki "portable .exe" mantığına benzer; chmod +x verilip doğrudan çalıştırılır. Merkezî otomatik güncelleme ve sistem menüsü entegrasyonu varsayılan olarak yoktur (Gear Lever gibi araçlarla kolaylaştırılabilir).
- Flatpak: Kendi bağımlılık çalışma zamanını (runtime) paylaşır, hemen her dağıtımda aynı sürümle çalışır ve güçlü izin yalıtımı (Flatseal ile düzenlenebilir) sunar. Masaüstü uygulamaları için en yaygın evrensel standarttır.
- Snap: Ubuntu’da varsayılandır; arka planda otomatik güncellenir, sunucu/CLI/IoT araçlarını da destekler ancak mağaza sunucu tarafının kapalı olması ve ilk açılış süresi nedeniyle toplulukta farklı görüşler vardır.
- AUR: Doğrudan ikili paket indirmek yerine çoğunlukla PKGBUILD adlı kurulum/derleme betiği kullanır; devasa yazılım çeşitliliği sağlar ancak kurulum öncesi PKGBUILD içeriğinin güvenilirliği mutlaka kontrol edilmelidir.

## Formatlara Göre Hızlı Komutlar
    # Geleneksel paket yöneticileri
    sudo apt install paket_adi           # DEB (Debian / Ubuntu / Mint)
    sudo dnf install paket_adi           # RPM (Fedora / RHEL)
    sudo pacman -S paket_adi             # Arch / CachyOS

    # Evrensel paketler ve AppImage
    flatpak install flathub app.id       # Flatpak
    sudo snap install paket_adi          # Snap
    chmod +x uygulama.AppImage && ./uygulama.AppImage

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Flatpak ve Snap neden geleneksel DEB/RPM paketlerinden daha fazla disk alanı kaplar?
  Cevap: Sistem kütüphanelerine bağımlı kalmadan her dağıtımda kararlı çalışabilmek için kendi yalıtılmış bağımlılık/runtime katmanlarını beraberinde getirdikleri için.
- Soru 2: Hangi durumda AppImage tercih edilir?
  Cevap: Sisteme kurulum yapmadan, bağımlılık çakışması yaşamadan bir uygulamanın belirli bir sürümünü tek dosyadan taşımak ve hızlıca denemek gerektiğinde.`,
    tags: [
      'Linux Paketleri',
      'Yusuf İpek',
      'DEB/RPM',
      'Flatpak/Flathub',
      'Snap',
      'AppImage',
      'AUR/PKGBUILD',
      'Flatseal',
      'Paket Yönetimi',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:26:00.000Z',
    updatedAt: '2026-12-24T08:26:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_linux_kurulum_sonrasi_14',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Linux Kurulumu Sonrası 14 ÖNERİ (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=W51HStJmna8&t=12s',
    title: 'Linux Kurulumu Sonrası 14 ÖNERİ (Yusuf İpek): Güncelleme, NVIDIA, Flatpak, Distrobox, Yedekleme, TLP ve Güvenlik Duvarı',
    summary: 'Yusuf İpek’in Linux kurulumundan hemen sonra önerdiği 14 pratik yapılandırma (paylaşılan an: 0:12 / t=12s): sistem güncelleme, NVIDIA sürücüsü, Flatpak, Distrobox, paket yansıları (mirror), yedekleme, Steam/Lutris/Heroic, Bottles, medya kodekleri, güvenlik duvarı, NinitArch, TLP-UI güç yönetimi, BleachBit temizlik ve ananicy-cpp.',
    content: `## Video Kaynağı ve 14 Kurulum Sonrası Öneri Listesi
- Kaynak Video: Yusuf İpek — "Linux Kurulumu Sonrası 14 ÖNERİ" (YouTube, paylaşılan başlangıç noktası: 0:12 / t=12s). Açıklamada statik bölüm zaman damgaları bulunmamaktadır; videoda önerilen 14 adım aşağıda eksiksiz sıralanmıştır.
- 1. Güncellemeleri Yapmak: İlk açılışta çekirdek, güvenlik yamaları ve sistem paketlerini dağıtımın paket yöneticisiyle en güncel sürüme yükselt.
- 2. NVIDIA Sürücülerini Kurmak: AMD/Intel kartlar çekirdekle hazır çalışır; NVIDIA kartlarda performans ve donanım hızlandırma için sahipli/güncel sürücüleri etkinleştir.
- 3. Flatpak Desteğini Aktif Etmek: Evrensel ve yalıtılmış masaüstü uygulamaları için Flathub deposunu ekle; izin kontrolü için Flatseal ile tamamla.
- 4. Distrobox Kullanmak: Ana sistemi bozmadan konteyner içinde başka Linux dağıtımlarının paketlerini (ör. Arch, Fedora veya Ubuntu) çalıştırmanı sağlar.
- 5. Paket Yansılarını (Mirror) Değiştirmek: En hızlı ve düşük gecikmeli Türkiye/yakın bölge sunucularını seçerek indirme/güncelleme hızını artır (ör. reflector veya dağıtım mirror aracı).
- 6. Yedekleme Ayarlarını Yapılandırmak: Timeshift / Snapper gibi snapshot araçlarıyla güncelleme öncesi tek adımda geri dönebilirlik oluştur.
- 7. Oyun Platformlarını Kurmak: Steam (Proton), Lutris ve Heroic Games Launcher ile tüm oyun kütüphanelerini tek çatı altında hazırla.
- 8. Bottles Uygulamasını Kurmak: Zorunlu Windows programlarını ayrı ve temiz Wine önekleri (prefix) içinde düzenli biçimde yönet.
- 9. Medya Çözücülerini (Codecs) Yüklemek: Video, ses ve akış formatlarında sorun yaşamamak için gerekli multimedya kodek paketlerini kur.
- 10. Güvenlik Duvarını (Firewall) Açmak: UFW / Gufw veya firewalld ile gelen istenmeyen ağ bağlantılarını varsayılan olarak engelle.
- 11. NinitArch Kullanmak: Arch tabanlı sistemlerde sık kullanılan temel uygulamaları toplu ve pratik şekilde kurmaya yardımcı araç.
- 12. TLP-UI ile Güç Yönetimi Yapmak: Özellikle dizüstü bilgisayarlarda pil ömrünü ve termal verimliliği grafiksel arayüzle optimize et.
- 13. BleachBit ile Sistem Temizliği Yapmak: Gereksiz önbellek ve geçici dosyaları kontrollü biçimde temizleyip disk alanı kazan.
- 14. Ananicy-cpp Kurmak: Uygulama önceliklerini (nice/I/O) otomatik ayarlayarak yoğun yük altında masaüstü akıcılığını iyileştir.

## Hızlı Uygulama Komutları (Örnekler)
    # 1) İlk sistem güncellemesi (Ubuntu / Mint / Debian)
    sudo apt update && sudo apt upgrade -y

    # 3) Flathub deposunu ekle ve güvenlik duvarını (10) etkinleştir
    flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
    sudo ufw default deny incoming && sudo ufw enable

    # 12) Dizüstünde TLP servisini kontrol et
    systemctl status tlp

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Distrobox neden geliştiriciler ve mühendisler için çok kullanışlıdır?
  Cevap: Ana işletim sistemini kirletmeden izole konteynerlerde farklı dağıtımlara ait araç ve sürümleri doğrudan ev dizinine erişerek çalıştırmayı sağladığı için.
- Soru 2: Paket yansısı (mirror) seçimi neyi iyileştirir?
  Cevap: Coğrafi olarak yakın ve hızlı depo sunucusuna bağlanarak sistem güncelleme ve paket indirme sürelerini ciddi biçimde kısaltır.`,
    tags: [
      'Kurulum Sonrası',
      'Yusuf İpek',
      '14 Öneri',
      'NVIDIA',
      'Flatpak',
      'Distrobox',
      'Mirror',
      'Timeshift',
      'Bottles',
      'UFW/Firewall',
      'TLP-UI',
      'BleachBit',
      'Ananicy-cpp',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:27:00.000Z',
    updatedAt: '2026-12-24T08:27:00.000Z',
  },
  {
    id: 'kb_can_deger_en_iyi_10_linux_dagitimi',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Can Değer — BU LINUX’LAR WINDOWS’U SİLDİRİR! | EN İYİ 10 DAĞITIM (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=1jivOYPCj5U',
    title: 'En İyi 10 Linux Dağıtımı (Can Değer): Ubuntu, Mint, Fedora, Debian, Arch, openSUSE, elementary, Pop!_OS, Zorin ve Kali/Parrot',
    summary: 'Can Değer’in (LuNiZz) Windows’a güçlü alternatif en iyi 10 Linux dağıtımı incelemesi (0:00–10:53): Ubuntu, Linux Mint, Fedora, Debian, Arch Linux, openSUSE, elementary OS, Pop!_OS, Zorin OS ve güvenlik odaklı bonus olarak Kali/Parrot ile seçim kriterleri.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 10:53)
- 0:00 – Giriş: Popüler bir soru (Hangi Linux dağıtımını seçmeliyim?)
- 0:26 – Linux’un Önemi ve Popülaritesi: Sunucudan buluta ve masaüstüne Linux’un rolü.
- 1:14 – Kişisel Anı: Caldera Linux ve eski dönem Linux kurulum deneyimleri.
- 3:31 – Ubuntu: En geniş destek, rehber havuzu ve geliştirme uyumluluğu.
- 4:39 – Linux Mint: Windows’tan geçişte en rahat ve kullanıcı dostu seçenek.
- 5:43 – Fedora: Güvenilir, güncel ve özellik zengini (RHEL ekosistemiyle uyumlu).
- 7:18 – Debian: Uzun ömürlü kararlılık ve sunucu/altyapı güvenilirliği.
- 7:34 – Arch Linux: Sistemi derinden tanımak isteyen deneyimli kullanıcılar için.
- 7:51 – openSUSE: Güçlü topluluk, YaST yönetim araçları ve kurumsal kalite.
- 9:07 – elementary OS: Sade, minimalist ve şık masaüstü deneyimi.
- 9:18 – Pop!_OS: Geliştiriciler, içerik üreticileri ve pencere yönetimi odaklılar için.
- 9:47 – Zorin OS: Windows’a en yakın görünüm ve kolay alışma süreci.
- 10:02 – Bonus: Kali ve Parrot (siber güvenlik ve sızma testi eğitimi odaklı).
- 10:53 – Neye Göre Seçim Yapmalısınız?: Amaç, donanım ve deneyim düzeyine göre karar matrisi.

## İhtiyaca Göre Dağıtım Seçim Özeti
- Windows’tan İlk Geçiş: Linux Mint veya Zorin OS (tanıdık yerleşim, düşük öğrenme eşiği).
- Yazılım Geliştirme & Veri/AI: Ubuntu, Pop!_OS veya Fedora (geniş paket/konteyner desteği ve güncel çekirdek).
- Maksimum Kararlılık & Sunucu: Debian veya openSUSE Leap.
- Tam Kontrol & Derin Öğrenme: Arch Linux (veya Arch Wiki alışkanlığıyla kolaylaştırılmış türevler).
- Siber Güvenlik Laboratuvarı: Kali Linux veya Parrot Security OS (izole sanal makine / VM önerilir).

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Bir geliştirici için Pop!_OS ve Fedora neden sık önerilir?
  Cevap: Güncel geliştirme araçları/çekirdek desteği, güçlü pencere yönetimi ve konteyner/bulut uyumluluğu sundukları için.
- Soru 2: Siber güvenlik eğitimi için Kali veya Parrot neden günlük sistem yerine VM’de tercih edilir?
  Cevap: Güvenlik araçlarının ana masaüstü sistemini etkilememesi, ağın izole tutulabilmesi ve snapshot ile hızlı sıfırlama yapılabilmesi için.`,
    tags: [
      'En İyi 10 Dağıtım',
      'Can Değer',
      'Ubuntu/Mint',
      'Fedora/Debian',
      'Arch/openSUSE',
      'elementary OS',
      'Pop!_OS/Zorin OS',
      'Kali/Parrot',
      'Dağıtım Seçimi',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:28:00.000Z',
    updatedAt: '2026-12-24T08:28:00.000Z',
  },
  {
    id: 'kb_yusuf_ipek_15_linux_programi',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Yusuf İpek — Kullanmanız Gereken 15 Linux Programı (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=GGqbSWju8yI',
    title: 'Kullanmanız Gereken 15 Linux Programı (Yusuf İpek): VLC, Kdenlive, GIMP, LibreOffice, Blender, Krita, Audacity ve Daha Fazlası',
    summary: 'Yusuf İpek’in günlük kullanım ve içerik üretimi için önerdiği 15 temel Linux programı (0:00–7:37): VLC, Kdenlive, GIMP, KDE Connect, LibreOffice, Blender, Obsidian (özgür yazılım değildir notuyla), qBittorrent, XDM, Krita, Audacity, Lutris, Heroic Games Launcher, Pinta ve EasyEffects.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 7:37)
- 0:00 – Giriş: Günlük ve profesyonel iş akışları için Linux’taki güçlü yazılım alternatiflerine bakış.
- 1:25 – Alternatif programlar: Aşağıdaki 15 temel programın kullanım alanları ve öne çıkan özellikleri.
- 7:37 – Kapanış: İhtiyaca uygun açık kaynak ve Linux uyumlu araç seçimi özeti.

## Önerilen 15 Linux Programı
- 1. VLC Media Player: Neredeyse tüm ses ve video kodeklerini ek eklenti gerektirmeden oynatan medya oynatıcı.
- 2. Kdenlive: Çok katmanlı zaman çizelgesi, efektler ve GPU hızlandırma destekli açık kaynaklı video kurgu programı.
- 3. GIMP: Fotoğraf rötuşu, katmanlı düzenleme ve kapak/görsel hazırlama aracı.
- 4. KDE Connect: Android/telefon ile Linux bilgisayar arasında dosya aktarımı, ortak pano ve bildirim eşitleme.
- 5. LibreOffice: Writer, Calc ve Impress ile tam kapsamlı ofis ve belge üretim paketi.
- 6. Blender: 3B modelleme, animasyon, simülasyon, render ve video birleştirme stüdyosu.
- 7. Obsidian: Markdown tabanlı yerel bilgi yönetimi ve not ağı uygulaması (Not: Videoda özgür yazılım/FOSS olmadığına dair düzeltme paylaşılmıştır; açık kaynak alternatifler için Joplin/Logseq incelenebilir).
- 8. qBittorrent: Açık kaynaklı, hafif ve reklamsız torrent istemcisi.
- 9. Xtreme Download Manager (XDM): Çok parçalı bağlantıyla dosya indirme hızlandırma ve tarayıcı entegrasyonu.
- 10. Krita: Dijital boyama, konsept çizim ve illüstrasyon için profesyonel açık kaynaklı tuval.
- 11. Audacity: Ses kaydı, gürültü azaltma, kesme ve podcast/audio düzenleme aracı.
- 12. Lutris: Farklı mağazalar, Windows oyunları ve emülatörleri tek çatı altında toplayan oyun yöneticisi.
- 13. Heroic Games Launcher: Epic Games, GOG ve Amazon Prime Gaming kütüphaneleri için modern Proton/Wine başlatıcısı.
- 14. Pinta: Hızlı ve hafif görsel kırpma/çizim aracı (MS Paint alternatifi).
- 15. EasyEffects: PipeWire üzerinde mikrofon gürültü engelleme, kompresör ve ses çıkışı ekolayzır yöneticisi.

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: GIMP, Krita ve Pinta hangi kullanım farklarıyla ayrılır?
  Cevap: Pinta hızlı/basit düzenlemeler içindir; GIMP fotoğraf işleme ve manipülasyona, Krita ise sıfırdan dijital çizim ve boyamaya odaklanır.
- Soru 2: EasyEffects hangi modern Linux ses altyapısı üzerinde çalışır?
  Cevap: PipeWire ses sunucusu üzerinde gerçek zamanlı mikrofon ve hoparlör efekt zincirleri uygular.`,
    tags: [
      '15 Linux Programı',
      'Yusuf İpek',
      'VLC/Kdenlive',
      'GIMP/Krita/Pinta',
      'LibreOffice',
      'Blender/Audacity',
      'Obsidian',
      'KDE Connect',
      'qBittorrent/XDM',
      'Lutris/Heroic',
      'EasyEffects',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:29:00.000Z',
    updatedAt: '2026-12-24T08:29:00.000Z',
  },
  {
    id: 'kb_tradeoff_layer_why_oracle',
    category: 'dbms-ai',
    sourceType: 'youtube',
    sourceTitle: 'Tradeoff Layer — Why Everyone Pays Oracle? (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=ZmLZgMAuBwA',
    title: 'Why Everyone Pays Oracle? (Tradeoff Layer): Veritabanı Kilidi (Lock-in), Lisanslama, Java ve Bulut/AI Yatırımı',
    summary: 'Tradeoff Layer’ın Oracle iş modeli ve mimari bağımlılık analizi (0:00–8:35): IBM araştırmalarından Oracle v2’ye, kurumsal veritabanı kilidi (lock-in), işlemci bazlı lisans ve %22 yıllık destek ücretleri, lisans denetimleri (audit), Java’nın çalışan başına fiyatlandırması, Amazon’un Oracle’dan göçü ve veri merkezi/AI yatırımları.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (0:00 – 8:35)
- 0:00 – The software they already bought: Satın alınmış yazılıma rağmen bitmeyen ödeme döngüsünün girişi.
- 0:25 – The company you never chose: Kullanıcıların doğrudan seçmese bile bankalar, kurumlar ve ERP sistemleri arkasında Oracle ile karşılaşması.
- 1:15 – Version two: Oracle’ın IBM’in erken dönem ilişkisel veritabanı araştırma makalelerinden doğuşu ve ilk ticari hamlesi.
- 2:13 – The foundation: Veritabanının tüm kurumsal uygulamaların en altındaki değiştirilmesi en zor temel katman oluşu.
- 3:09 – The bill that never ends: İşlemci (core/processor) bazlı lisanslama ve sürekli yenilenen yaklaşık %22 yıllık destek/bakım ücretleri.
- 4:04 – The inspector: Lisans uyumluluk denetimleri (audit), sanallaştırma/bulut ortamlarında beklenmedik maliyet artışları.
- 5:00 – Per employee (Java): Java’nın çalışan başına lisanslama modeline geçişinin kurumsal bütçelere etkisi.
- 5:55 – Lifting the tower: Mevcut bir sistemi taşırken uygulama kodu, saklı yordamlar (PL/SQL), tetikleyiciler ve veri tutarlılığı riskleri.
- 6:46 – The last database: Amazon’un kendi altyapısını Oracle’dan ayırmak için yıllar süren dev veritabanı göçü vaka analizi.
- 7:41 – The landlord’s bet: Oracle’ın klasik lisanslama gücünden büyük veri merkezleri ve yapay zeka (AI) bulut altyapısına yaptığı stratejik yatırım.
- 8:35 – The tradeoff: Kurumsal güvenilirlik/destek ile satıcı kilidi (vendor lock-in) ve uzun vadeli maliyet arasındaki mühendislik dengesi.

## Yazılım Mimarisi ve Veritabanı Mühendisliği Çıkarımları
- Vendor Lock-in (Satıcı Kilidi): İş mantığının ağır biçimde tescilli saklı yordamlara (ör. PL/SQL), özel indeks/tip özelliklerine ve sıkı bağlanmış sürücülere gömülmesi, ileride PostgreSQL gibi açık kaynak alternatiflere geçiş maliyetini katlar.
- Geçiş Stratejisi: Çift yazma (dual-write), CDC (Change Data Capture), gölge okuma doğrulaması ve katmanlı soyutlama (repository/adapter deseni) olmadan kritik kurumsal veritabanı değişimi yüksek kesinti riski taşır.
- Açık Kaynak Bilinci: Proje başında toplam sahip olma maliyeti (TCO), lisans modeli ve gelecekteki çıkış stratejisi (exit strategy) mutlaka mimari karara dahil edilmelidir.

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Kurumsal şirketler neden çok yüksek lisans ve yıllık destek maliyetlerine rağmen Oracle’dan kolayca ayrılamaz?
  Cevap: Veritabanı tüm iş uygulamalarının temel katmanı olduğu için yıllar içinde biriken özel şema, PL/SQL iş mantığı, entegrasyon ve kesintisiz çalışma zorunluluğu geçiş maliyetini ve riskini çok büyütür.
- Soru 2: Bir yazılım mimarı veritabanı kilidini (lock-in) azaltmak için ne yapabilir?
  Cevap: İş mantığını mümkün olduğunca veritabanına özgü tescilli eklentiler yerine standart SQL ve uygulama katmanında tutmalı; açık kaynaklı alternatifleri (PostgreSQL vb.) baştan değerlendirmelidir.`,
    tags: [
      'Oracle',
      'Tradeoff Layer',
      'Vendor Lock-in',
      'Veritabanı Mimarisi',
      'Lisanslama',
      'Java',
      'PL/SQL',
      'Veritabanı Göçü',
      'PostgreSQL',
      'AI Altyapısı',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:30:00.000Z',
    updatedAt: '2026-12-24T08:30:00.000Z',
  },
  {
    id: 'kb_basitce_anlatimlar_hacker_cihazlari',
    category: 'cyber-defense',
    sourceType: 'youtube',
    sourceTitle: 'Basitçe Anlatımlar — Tüm Hacker Cihazları 9 Dakikada Anlatıldı (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=gqchSqgW2dc',
    title: 'Tüm Hacker Cihazları 9 Dakikada Anlatıldı (Savunma Perspektifi): Flipper Zero, BadUSB, WiFi Araçları ve Korunma',
    summary: 'Basitçe Anlatımlar’ın 9 dakikalık siber güvenlik farkındalık videosu: Flipper Zero, USB Rubber Ducky/Bash Bunny, O.MG Cable/LAN Turtle/Key Croc, WiFi Pineapple/Pwnagotchi/Deauther, HackRF One/Proxmark ve USB Killer cihazlarının oluşturduğu fiziksel/kablosuz riskler ile kurumsal ve bireysel korunma önlemleri.',
    content: `## Video Kapsamı ve Savunma Notu
- Kaynak Video: Basitçe Anlatımlar — "Tüm Hacker Cihazları 9 Dakikada Anlatıldı" (YouTube). Açıklamada resmi statik bölüm zaman damgaları yer almamaktadır.
- Etik Çerçeve: Bu özet tamamen donanım ve fiziksel güvenlik farkındalığı, tehdit modelleme ve savunma mühendisliği amacıyla hazırlanmıştır; hiçbir cihaz izinsiz sistemlerde kullanılamaz.

## 1. Klavye Taklidi ve Kılık Değiştiren Fiziksel Cihazlar
- USB Rubber Ducky ve Bash Bunny (BadUSB): Bilgisayara normal bir USB bellek gibi görünse de kendisini insan arayüz aygıtı (HID / klavye) olarak tanıtarak saniyeler içinde önceden tanımlı tuş dizileri gönderebilir.
- O.MG Cable, LAN Turtle ve Key Croc: Sıradan şarj kablosu, Ethernet adaptörü veya klavye ara bağlantısı görünümünde gizlenmiş yetkisiz donanım tehditleridir.
- Korunma Önlemleri: Kaynağı belirsiz USB bellek ve kabloları kesinlikle takma; kurumsal cihazlarda USB port kilitleme, cihaz beyaz listesi (USBGuard / EDR Device Control), ekran kilidi alışkanlığı ve yalnızca güvenilir şarj adaptörü / USB Data Blocker kullan.

## 2. Kablosuz Ağ (Wi-Fi) Güvenlik Test Cihazları
- WiFi Pineapple, Pwnagotchi ve Deauther: Sahte erişim noktası (Evil Twin), bağlantı kesme (deauthentication) ve kablosuz el sıkışma trafiği yakalama gibi Wi-Fi risklerini gösteren donanımlardır.
- Korunma Önlemleri: WPA3 ve mümkünse korumalı yönetim çerçeveleri (PMF / 802.11w) kullan; halka açık ağlarda otomatik bağlanmayı kapat ve güvenilmeyen ağlarda mutlaka uçtan uca şifreli VPN / HTTPS doğrula. Kurumsal ortamda WIDS/WIPS (kablosuz saldırı tespit) etkinleştir.

## 3. Çok Amaçlı Radyo (RF) ve Kart (RFID/NFC) Cihazları
- Flipper Zero ve Proxmark: Alt-GHz radyo, kızılötesi, RFID ve NFC protokollerindeki şifrelenmemiş veya zayıf yapılandırılmış kart/kumanda sistemlerinin risklerini test etmede bilinir.
- HackRF One (SDR): Geniş frekans bandında radyo sinyallerini incelemeye yarayan yazılım tanımlı radyo (SDR) aracıdır.
- Korunma Önlemleri: Eski şifresiz 125 kHz kartlar yerine kriptografik doğrulama kullanan modern akıllı kartlar (ör. DESFire/EV3) ve rolling-code (dönen kod) kullanan kumanda sistemleri tercih edilmeli; fiziksel erişimlerde çok faktörlü doğrulama uygulanmalıdır.

## 4. Donanım Hasarı Riski: USB Killer
- Tehdit: USB portuna takıldığında kapasitörlerini şarj edip yüksek voltajı veri hatlarına geri vererek anakartı ve portu fiziksel olarak yakabilen yıkıcı donanımdır.
- Korunma Önlemleri: Herkese açık veya sahipsiz USB aygıtlarını asla cihazına bağlama; kritik sunucu/iş istasyonlarında fiziksel port kilitleri ve sıkı ziyaretçi/fiziksel erişim politikası uygula.

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Bir USB kablosu veya bellek neden fiziksel olarak güvenilmez kabul edilmelidir?
  Cevap: Kendisini klavye (HID) gibi tanıtarak kullanıcı izni olmadan komut çalıştırabileceğinden veya yüksek voltajla donanıma zarar verebileceğinden.
- Soru 2: Wi-Fi ağlarında Deauther tarzı bağlantı kesme riskine karşı hangi standart etkinleştirilmelidir?
  Cevap: WPA3 ve 802.11w (Protected Management Frames / PMF) desteği açık tutulmalıdır.
- Soru 3: Eski tip RFID erişim kartlarının en temel zayıflığı nedir?
  Cevap: Kimlik doğrulama ve şifreleme içermeyen sabit kimlik (UID) yayınladıkları için kolayca taklit edilebilir olmaları; modern şifreli kartlara geçilmelidir.`,
    tags: [
      'Fiziksel Güvenlik',
      'Hacker Cihazları',
      'Flipper Zero',
      'BadUSB',
      'O.MG Cable',
      'WiFi Güvenliği',
      'WPA3/PMF',
      'RFID/NFC',
      'SDR/HackRF',
      'USB Killer',
      'Savunma Önlemleri',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:31:00.000Z',
    updatedAt: '2026-12-24T08:31:00.000Z',
  },
  {
    id: 'kb_teknovya_12_dk_archinstall',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Teknovya — 12 Dakikada Arch Linux Kurulumu! Sıfırdan Adım Adım Rehber (YouTube)',
    sourceRef: 'https://www.youtube.com/watch?v=eAV1D9YJNd0',
    title: '12 Dakikada Arch Linux Kurulumu (Teknovya): Resmi archinstall Betiği ile Adım Adım Rehber',
    summary: 'Teknovya’nın Arch Linux ISO içinde yerleşik gelen resmi archinstall betiğiyle hızlı kurulum rehberi: elle disk bölme ve chroot gerektirmeden disk/dosya sistemi seçimi, kullanıcı oluşturma, masaüstü ortamı (DE), ses/ağ ayarları ve ilk açılış doğrulaması.',
    content: `## Video Kaynağı ve Kapsam Notu
- Kaynak Video: Teknovya — "12 Dakikada Arch Linux Kurulumu! Sıfırdan Adım Adım Detaylı Rehber" (YouTube). Açıklamada resmi statik bölüm zaman damgaları bulunmamaktadır; süreç resmi archinstall betiğinin gerçek adımlarına göre sistemli biçimde özetlenmiştir.

## Resmi archinstall Betiği ile Adım Adım Kurulum Akışı
- 1. ISO ve İnternet Hazırlığı: Resmi archlinux.org ISO dosyasını SHA-256 ile doğrula, Live USB olarak başlat ve kablolu veya Wi-Fi (iwctl) bağlantısını kontrol et.
- 2. Betiği Başlatma: Terminalde archinstall komutunu çalıştırarak rehberli TUI kurulum menüsünü aç.
- 3. Bölge, Klavye ve Mirror: Dil/klavye düzenini (trq / Türkçe), saat dilimini (Europe/Istanbul) ve Türkiye/yakın bölge hızlı paket yansılarını (mirrors) seç.
- 4. Disk ve Dosya Sistemi: Hedef diski dikkatle seçip otomatik bölümleme uygula (tercihen ext4 veya snapshot dostu Btrfs; önyükleyici olarak systemd-boot veya GRUB).
- 5. Kullanıcı ve Yetki: root parolasını belirle ve günlük kullanım için sudo yetkili normal kullanıcı hesabını oluştur.
- 6. Masaüstü Ortamı (Profile), Ses ve Ağ: GNOME, KDE Plasma veya XFCE profilini seç; PipeWire ses sunucusunu, NetworkManager ağ yöneticisini ve gerekiyorsa ekran kartı sürücülerini ekle.
- 7. Ek Paketler ve Kurulumu Başlatma: Temel araçları (git, nano/vim, firefox vb.) ek paketler kısmına yazıp "Install" seçeneğiyle kurulumu tamamla ve yeniden başlat.

## Başlangıç ve Doğrulama Komutları
    # Live USB içinde internet ve UEFI doğrulaması
    ping -c 3 archlinux.org
    ls /sys/firmware/efi/efivars

    # Wi-Fi bağlantısı gerekirse (iwctl) ve resmi kurulum betiği
    iwctl
    archinstall

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: archinstall betiğinin elle (manuel) Arch kurulumuna göre temel avantajı nedir?
  Cevap: Disk bölümleme, pacstrap, fstab, önyükleyici ve masaüstü ortamı adımlarını tek rehberli menüde hatasız ve dakikalar içinde tamamlamayı sağlar.
- Soru 2: Dual Boot yaparken disk seçiminde neden çok dikkatli olunmalıdır?
  Cevap: Otomatik "best-effort" bölümleme seçilen fiziksel diskin tamamını silebileceği için hedef disk adı (lsblk ile doğrulanarak) ve yedekler önceden kontrol edilmelidir.`,
    tags: [
      'Arch Linux',
      'archinstall',
      'Teknovya',
      'Sıfırdan Kurulum',
      'Btrfs/ext4',
      'systemd-boot/GRUB',
      'PipeWire',
      'NetworkManager',
      'iwctl',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-24T08:32:00.000Z',
    updatedAt: '2026-12-24T08:32:00.000Z',
  },
  {
    id: 'kb_arctic_terminal_linux_gercekten_ogrenmek',
    category: 'meb-cyber',
    sourceType: 'youtube',
    sourceTitle: 'Arctic Terminal — Linux’u Gerçekten Öğrenmek (YouTube)',
    sourceRef: 'https://youtu.be/l-t_RNcFNS4',
    title: 'Linux’u Gerçekten Öğrenmek (Arctic Terminal): 19 Adımlı Sistem Yol Haritası, dmesg, Cron, Rsync/SCP ve Ağ',
    summary: 'Arctic Terminal’in ezber yerine sistemin mutfağını öğreten 15 dakikalık Linux yol haritası (00:00–15:00): dağıtım/paket yönetimi, terminal mantığı, Nano/Vim, kullanıcı/izinler (chmod/chown), süreç yönetimi, /dev cihaz dosyaları, FHS, GRUB/initramfs boot süreci, kernel mesajları (dmesg), systemd, cron/timer otomasyonu, journalctl, IP/DNS ve rsync/scp yedekleme.',
    content: `## Video Zaman Çizelgesi ve Bölüm Haritası (00:00 – 15:00)
- 00:00 – Giriş: Komut ezberlemekle işletim sistemini gerçekten anlamak arasındaki fark.
- 00:31 – Dağıtımlar ve Paket Yöneticileri: Ana dağıtım aileleri ve yazılım yönetim temelleri.
- 02:04 – Terminal ve Komut Mantığı: Seçenekler (flags), argümanlar, yardım sayfaları (man / --help) ve boru hatları.
- 02:44 – Metin Editörleri (Nano & Vim): Sunucu ve yapılandırma dosyalarını terminalde hızlıca düzenleme.
- 03:45 – Kullanıcı Yönetimi ve Yetkiler: Hesaplar, gruplar, /etc/passwd, /etc/shadow ve sudo ayrımı.
- 04:30 – Dosya İzinleri (Chmod/Chown): rwx bitleri, sahiplik ve en az yetki ilkesi.
- 05:21 – İşlemler (Process Management): Çalışan süreçleri izleme, önceliklendirme ve sinyallerle durdurma.
- 06:05 – Paket Yönetimi Derinlemesine: Depo öncelikleri, bağımlılıklar ve sistem bütünlüğü.
- 06:42 – Cihaz Yönetimi (/dev): "Her şey bir dosyadır" ilkesi, blok/karakter aygıtları (sda, nvme0n1, tty, null).
- 07:27 – Dosya Sistemi Hiyerarşisi: FHS dizinlerinin gerçek işlevleri.
- 08:03 – Boot Süreci (GRUB & Initramfs): Bilgisayar açılışından kullanıcı oturumuna kadar geçen aşamalar.
- 09:14 – Kernel Mesajları ve Dmesg: Donanım/sürücü hatalarını doğrudan çekirdek günlüğünden yakalama.
- 10:13 – Init Sistemleri (Systemd): Servis birimleri, hedefler (targets) ve açılış yönetimi.
- 10:52 – Cronjob ve Timer ile Otomasyon: Periyodik görevleri crontab ve systemd timer ile planlama.
- 11:36 – Log Yönetimi (Journalctl): Servis ve zaman bazlı hata ayıklama günlükleri.
- 12:27 – Ağ Yapılandırması (IP & DNS): IP adresleri, yönlendirme tablosu ve DNS çözümleme teşhisi.
- 13:13 – Yedekleme (Rsync & SCP): Ağ üzerinden veya yerelde hızlı, artımlı (incremental) ve şifreli dosya aktarımı.
- 13:53 – Pratik Yapabileceğiniz Kaynaklar: Komutları gerçek senaryolarda pekiştirmek için uygulama ortamları.
- 15:00 – Kapanış: Yol haritasının günlük alışkanlıkla tamamlanması.

## Öne Çıkan Yeni Mühendislik Araçları (Nano/Vim, dmesg, Cron, Rsync/SCP)
- Nano vs Vim: Nano yeni başlayanlar için ekran altında kısayolları gösteren pratik editördür (Ctrl+O kaydet, Ctrl+X çık). Vim modal yapısı (Normal/Insert/Command) sayesinde uzak sunucularda çok hızlı düzenleme sunar (:wq kaydet ve çık, :q! kaydetmeden çık).
- /dev ve dmesg: Linux donanımı /dev altında dosya olarak temsil eder. USB, Wi-Fi veya ekran kartı tanınmadığında ilk bakılacak yer çekirdek halka tamponu (dmesg) kayıtlarıdır.
- Cronjob vs systemd Timer: crontab klasik zaman çizelgesi (dakika saat gün ay haftanın_günü) kullanır. systemd timer ise kaçırılan görevleri telafi etme (Persistent=true) ve journalctl ile merkezi günlük tutma avantajı sunar.
- Rsync vs SCP: SCP tek seferlik şifreli kopyalama yapar; Rsync yalnızca değişen dosya bloklarını aktardığı için (artımlı senkron) yedeklemede çok daha hızlı ve verimlidir.

## Adım Adım Uygulama Komutları
    # Çekirdek/donanım hatalarını ve servis günlüklerini incele
    sudo dmesg -T --level=err,warn | tail -n 20
    journalctl -u ssh -n 20 --no-pager

    # IP, yönlendirme ve DNS çözümleme kontrolü
    ip a && ip r
    resolvectl status || cat /etc/resolv.conf

    # Cron görevlerini düzenle ve Rsync / SCP ile güvenli yedek al
    crontab -l
    rsync -avz --progress ./notlar/ kullanici@sunucu:/yedek/notlar/
    scp rapor.pdf kullanici@sunucu:/home/kullanici/

## Kendini Test Et: Hızlı Soru – Cevap Özeti
- Soru 1: Bir donanım aygıtı veya USB disk algılanmadığında hangi komutla çekirdek mesajları incelenir?
  Cevap: sudo dmesg -T komutu (veya journalctl -k) ile çekirdeğin donanım tanıma ve sürücü hata kayıtları görülür.
- Soru 2: Düzenli yedeklemede neden SCP yerine çoğunlukla Rsync tercih edilir?
  Cevap: Rsync yalnızca değişen dosya veya blokları aktardığı için ağ ve zaman tüketimini büyük ölçüde azaltır.`,
    tags: [
      'Linux Yol Haritası',
      'Arctic Terminal',
      'dmesg',
      'Nano/Vim',
      'Cron/Timer',
      'Journalctl',
      'Rsync/SCP',
      '/dev Cihazlar',
      'IP/DNS',
      'Boot/Initramfs',
      'Systemd',
      'YouTube Özeti',
    ],
    starred: true,
    isSeeded: true,
    createdAt: '2026-12-25T06:24:00.000Z',
    updatedAt: '2026-12-25T06:24:00.000Z',
  },
];
