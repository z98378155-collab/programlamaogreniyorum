import type { CyberModule } from './cyberSecurity';

/**
 * Full Turkish curriculum & Knowledge Bank content translated from the
 * 9-chapter Kali Linux, Penetration Testing, Networking, Security, Anonymity & Cryptography guide.
 * Source metadata intentionally omitted per workspace design standards.
 */

export const KALI_BOOK_MODULES: CyberModule[] = [
  {
    id: 'kali-01-hacking-temelleri',
    number: 1,
    shortTitle: '1. Giriş & Hacking Temelleri',
    title: 'Bölüm 1: Etik Hacking Temelleri, Saldırı Türleri ve Hacker Profilleri',
    focusTag: 'Kali Rehberi · Bölüm 01',
    whatItDoes:
      'Bu giriş bölümü; ağ ve bilgisayar sistemlerindeki zayıflıkları tespit etme mantığını, en yaygın 8 saldırı vektörünü, hacker sınıflandırmalarını (Siyah, Gri ve Beyaz Şapka) ve yasal izinli sızma testlerinin (Penetration Testing) amacını öğretir.',
    howSystemWorks:
      'Kurumlar internete bağlandığında dış dünyaya açılırlar; saldırganlar ise ağ dinleme, parola kırma, SQL enjeksiyonu veya oltalama gibi tekniklerle bu yüzeydeki açıkları kullanır. Etik güvenlik uzmanları aynı yöntemleri sistem sahibinin yazılı izniyle önceden uygulayarak zafiyetleri gerçek saldırılardan önce raporlar ve kapatır.',
    concepts: [
      {
        heading: 'Giriş ve Hacking Tanımı',
        body: 'Hacking, bir bilgisayar sisteminde veya ağda bulunan zayıflıkları tespit edip bu açıklardan yararlanarak sisteme erişim sağlama sürecidir. Günümüzde işletmeler iletişim kurabilmek için ağa bağlı çalışmak zorundadır; bu bağlantı aynı zamanda dış saldırılara açık bir yüzey oluşturur. Kötü niyetli saldırılar veri hırsızlığı, dolandırıcılık ve itibar kaybına yol açarak kurumlara her yıl milyonlarca dolarlık zarar verirken; profesyonel güvenlik uzmanları aynı teknikleri sistemleri korumak için kullanır.',
      },
      {
        heading: 'Yaygın 8 Saldırı Türü (DoS, XSS, SQLi, Phishing, Malware, MitM, Parola, Dinleme)',
        body: '1) DoS / DDoS (Hizmet Engelleme): Sunucuyu kapasitesinin üzerinde sahte trafikle boğarak meşru kullanıcıların erişimini keser; DDoS farklı coğrafyalardan çok sayıda bilgisayarla yapıldığı için kaynağın engellenmesini zorlaştırır. 2) Cross-Site Scripting (XSS): Doğrudan sunucu yerine kullanıcının tarayıcısını hedef alır; yorum veya blog alanlarına yerleştirilen kötü amaçlı JavaScript kodu ziyaretçinin oturum bilgilerini çalabilir. 3) SQL Enjeksiyonu (SQL Injection): Arama kutusu veya form alanlarına yazılan kötü amaçlı SQL ifadeleriyle veri tabanındaki kullanıcı adları, parolalar ve kart verileri sızdırılır. 4) Oltalama (Phishing): Aciliyet, merak veya korku uyandıran sahte e-posta/SMS bağlantılarıyla kullanıcıları birebir kopyalanmış sahte giriş sayfalarına yönlendirip kimlik bilgilerini toplar. 5) Zararlı Yazılım (Malware): Tuş vuruşlarını kaydeden, sistemi uzaktan kontrol eden veya dosyaları kilitleyen yazılımlardır; çoğu zaman zararlı eklerin açılmasıyla bulaşır. 6) Oturum Ele Geçirme ve Ortadaki Adam (Session Hijacking & MitM): Sunucu ile istemci arasındaki benzersiz Oturum Kimliği (Session ID) çalınır veya saldırgan iki taraf arasına girip trafiği her iki yönde dinler. 7) Parola Saldırıları: Kaba kuvvet (Brute-Force) rastgele veya mantıksal kombinasyonları denerken, sözlük saldırısı (Dictionary) yaygın parolaların özetlerini karşılaştırır; hesap kilitleme politikası (Account Lockout) temel önlemdir. 8) Ağ Dinleme (Eavesdropping): Pasif dinlemede ağ trafiği gizlice izlenir, aktif dinlemede ise saldırgan dost birim gibi davranıp vericileri sorgular; en etkili önlem veri şifrelemedir.',
      },
      {
        heading: 'Hacker Türleri: Siyah, Gri ve Beyaz Şapkalı Uzmanlar',
        body: 'Siyah Şapkalı (Black Hat) hackerlar güvenlik protokollerini aşmak için zararlı yazılım geliştirir; finansal kazanç, casusluk veya veri tahribatı amacıyla izinsiz hareket ederler. Gri Şapkalı (Grey Hat) kişiler sistem sahibinin izni ve bilgisi olmadan açık arar, bulduğunda genellikle düzeltme karşılığında ücret talep eder ve ödeme yapılmazsa açığı internette paylaşabilir; izin almadıkları için eylemleri yasa dışıdır. Beyaz Şapkalı (White Hat / Etik Hacker) uzmanlar ise kurumların veya kamu kuruluşlarının çalışanı ya da danışmanı olarak mutlaka önceden yazılı onay alarak sızma testi yapar ve açıkları kapatır.',
      },
      {
        heading: 'Etik Hacking: Sızma Testi ve Savunma Analizi',
        body: 'Etik hacking, planlı ve onaylı biçimde sistem savunmalarını sınama sürecidir ve iki ana alanda yoğunlaşır: Kurumsal Sızma Testi (Penetration Testing) ve İstihbarat/Savunma Operasyonları. Kurumlar önce zafiyet taraması yaparak olası açıkları listeler; ancak bu taramalar çok sayıda yanlış pozitif (false positive) içerir. Sızma testi uzmanının görevi bu açıkların gerçekten istismar edilip edilemeyeceğini yasal sınırlar içinde kanıtlamak ve kurumun doğru bütçe ve zaman yatırımıyla gerçek riskleri kapatmasını sağlamaktır.',
        example: 'Ön Gereksinim Notu: Bu rehberdeki uygulamalar temel Linux yönetimi, bilgisayar ağları ve komut satırı bilgisiyle birlikte yalnızca izole test ortamlarında veya yetkili sistemlerde uygulanmalıdır.',
      },
    ],
    terminalTitle: 'Bölüm 1 — Temel Savunma & Hesap Kilitleme Kontrolü',
    terminalLines: [
      '# Etkileşimli kimlik doğrulama denemelerini izleme ve başarısız girişleri inceleme',
      'grep "Failed password" /var/log/auth.log | tail -n 10',
      '',
      '# Aktif web oturumu çerezlerinde güvenli bayrakların kontrolü (Savunma)',
      'curl -I https://example.com | grep -i set-cookie',
    ],
    keyTakeaways: [
      'Etik hacking ile yasa dışı hacking arasındaki belirleyici sınır yazılı izin ve zarar vermeme ilkesidir.',
      'Pasif ağ dinleme aktif saldırıların habercisidir; uçtan uca şifreleme ağ dinlemeyi etkisiz kılar.',
      'Zafiyet taramalarındaki yanlış pozitifleri (false positive) ayıklamak için kontrollü sızma testi gerekir.',
    ],
    quiz: {
      question:
        'Bir zafiyet taraması sonucunda bildirilen "olası açıkların" gerçekte istismar edilip edilemediğini doğrulamak için yazılı izinle gerçekleştirilen süreç hangisidir?',
      options: ['Pasif Oltalama (Phishing)', 'Sızma Testi (Penetration Testing)', 'Sözlük Saldırısı'],
      correctIndex: 1,
      explanation:
        'Zafiyet taramaları çok sayıda yanlış pozitif üretebilir; sızma testi (penetration testing) bu açıkların gerçekten sömürülüp sömürülemeyeceğini yasal izinle doğrular.',
    },
  },
  {
    id: 'kali-02-siber-saldirilar',
    number: 2,
    shortTitle: '2. Siber Saldırılar & Ağ Manipülasyonu',
    title: 'Bölüm 2: Siber Saldırı Türleri, 12 Zararlı Yazılım, MAC/ARP Sahteciliği, Rogue DHCP ve DDoS',
    focusTag: 'Kali Rehberi · Bölüm 02',
    whatItDoes:
      'Kurumsal bilgi sistemlerini hedef alan siber saldırıların finansal/itibar etkilerini, 12 zararlı yazılım türünü, yerel ağ katmanındaki MAC ve ARP sahteciliğini, sahte (Rogue) DHCP sunucularını ve botnet tabanlı DDoS mekanizmasını açıklar.',
    howSystemWorks:
      'Saldırganlar yerel ağda sahte ARP yanıtları veya yetkisiz DHCP sunucusu yayınlayarak trafiği kendi üzerlerinden geçirir (MitM); internet ölçeğinde ise zararlı yazılımla ele geçirdikleri cihazları (bot) tek bir komutla hedef IP üzerine yönlendirerek hizmeti durdurur. Savunma tarafında DHCP Snooping, paket filtreleme, şifreli protokoller (HTTPS, SSH, TLS) ve IPsec kullanılır.',
    concepts: [
      {
        heading: 'Siber Saldırıların Etkileri ve Neden Kritik Olduğu',
        body: 'Bilgisayar ağı saldırısı; veri, kod veya mantığı değiştirmek amacıyla kötü amaçlı kod kullanılarak yapılan kasıtlı müdahaledir. Sonuçları arasında yetkisiz erişim, fikri mülkiyet hırsızlığı, tarayıcı istismarı, erişim kontrollerinin aşılması, dolandırıcılık, şantaj, DoS/DDoS, parola dinleme ve web sitesi tahrifatı (defacement) yer alır. Ponemon Enstitüsü araştırmasına göre bir veri ihlalinin ortalama maliyeti 3,86 milyon dolara ulaşabilmektedir; ayrıca marka itibarı zedelenir, müşteri sadakati çöker, düzenleyici cezalar kesilir ve işletmeler faaliyetlerini durdurmak zorunda kalabilir.',
      },
      {
        heading: 'Zararlı Yazılım (Malware) Saldırıları — 12 Temel Tür',
        body: '1) Makro Virüsleri: Word, Excel gibi yazılımların başlatma dizisine bağlanarak uygulama açıldığında çalışır. 2) Dosya Bulaştırıcılar (File Infectors): Çalıştırılabilir (.exe) dosyalara bağlanır veya benzer isimli .exe dosyası üretir. 3) Sistem / Önyükleme Kaydı (MBR) Bulaştırıcıları: Sabit diskin ana önyükleme kaydına yerleşip sistem açılışında belleğe yüklenir. 4) Polimorfik Virüsler: Her bulaşmada mutasyon motoru ile şifresini ve imzasını değiştirir; yüksek entropi (entropy) analiziyle tespit edilir. 5) Gizli (Stealth) Virüsler: Antivirüs işlevlerini yakalayarak dosya boyutu artışını ve değişiklik tarihini gizler. 6) Truva Atları (Trojans): Kendini kopyalamaz ancak meşru program gibi görünüp arka kapı (backdoor) ve açık port bırakır. 7) Mantık Bombaları (Logic Bombs): Belirli bir tarih, saat veya mantıksal koşul gerçekleştiğinde tetiklenir. 8) Solucanlar (Worms): Konak dosyaya ihtiyaç duymadan ağ ve e-posta ekleri üzerinden kendi kendine çoğalıp e-posta sunucularını kilitler. 9) Dropper Yazılımlar: Başlangıçta zararlı kod taşımadığı için taramalardan kaçabilir, ardından internetten asıl virüsü indirir. 10) Fidye Yazılımları (Ransomware): Kriptoviral şantaj ile kurbanın dosyalarını şifreleyip çözme anahtarı için fidye ister. 11) Reklam Yazılımları (Adware): Açılır pencereler ve çubuklarla istenmeyen reklamlar gösterir. 12) Casus Yazılımlar (Spyware): Genellikle ücretsiz yazılımlarla gizlice kurulup çevrimiçi/çevrimdışı etkinlikleri dış merkeze aktarır.',
      },
      {
        heading: 'MAC Sahteciliği (Spoofing) ve ARP Sahteciliği (ARP Poisoning)',
        body: 'MAC Sahteciliği, ağ kartının MAC adresinin izinsiz değiştirilmesidir (rastgele adres üretimi veya başka üretici adresi taklidi). Kablo modemlerde "Clone MAC Address" gibi yasal ağ yönetimi amaçlarıyla kullanılabildiği gibi, saldırganların erişim kontrollerini aşması ve saldırı tespit sistemlerinden (IDS) gizlenmesi için de kullanılır. Korunmak için konuk Wi-Fi ağları ayrılmalı, fiziksel Ethernet portları kontrol altında tutulmalı, IPsec şifrelemesi ve aktif anahtar/güvenlik duvarı filtrelemesi uygulanmalıdır. ARP Sahteciliğinde ise yerel ağa (LAN) sahte ARP paketleri gönderilerek meşru sunucunun IP adresi saldırganın MAC adresiyle eşleştirilir; bu durum tek MAC üzerine çoklu IP yönlendirerek DoS saldırısına, Oturum Ele Geçirmeye veya Ortadaki Adam (MitM) saldırısına yol açar. ARP tespit yazılımları, çakışan kaynak adreslerini engelleyen paket filtreleme ve HTTPS/SSH/TLS kullanımı temel korumadır.',
      },
      {
        heading: 'Sahte (Rogue) DHCP Sunucusu, Önlemler ve DDoS Botnet Mekanizması',
        body: 'DHCP ağı cihazlara otomatik IP, varsayılan ağ geçidi (Default Gateway) ve DNS atar. Saldırganın veya bilinçsiz bir kullanıcının (örneğin ağa modem ya da yanlış ayarlı sanal makine bağlayarak) devreye aldığı kontrolsüz DHCP sunucusuna Rogue DHCP denir; istemcilere saldırganı ağ geçidi olarak atayarak tüm trafiği dinleyebilir veya ağı internete kapatabilir. Bunu engellemek için IDS imzaları, çok katmanlı anahtarlar (Multilayer Switch) ve güvenilmeyen portlardan gelen DHCP mesajlarını düşüren DHCP Snooping kullanılır; ayrıca TLS/SSL ve Wi-Fi şifrelemesi trafiği korur. DDoS saldırılarında ise saldırgan zararlı yazılımla çevrimiçi cihazları ele geçirip "bot" (zombi) hâline getirir ve oluşturduğu Botnet ağını uzaktan yöneterek aynı anda tek hedefe sahte istek yağdırır; her bot gerçek internet cihazı olduğu için meşru trafikle ayırmak güçleşir.',
      },
    ],
    terminalTitle: 'Bölüm 2 — Ağ Katmanı Savunma & Tespit Örnekleri',
    terminalLines: [
      '# Yerel ağdaki ARP tablosunu ve olası çift MAC eşleşmelerini inceleme',
      'arp -an',
      '',
      '# Anahtar (Switch) seviyesinde Rogue DHCP koruması kavramsal kuralı',
      '# ip dhcp snooping',
      '# interface GigabitEthernet0/1 -> ip dhcp snooping trust (yalnızca yetkili port)',
      '',
      '# Aktif ağ dinleme ve sahte sertifika riskine karşı TLS kontrolü',
      'openssl s_client -connect example.com:443 -tls1_2',
    ],
    keyTakeaways: [
      'Polimorfik virüsler kodlarını sürekli yeniden şifrelese de yüksek entropi özelliğiyle tespit edilebilir.',
      'ARP sahteciliği yalnızca yerel ağlarda (LAN) çalışır; HTTPS, SSH ve TLS kullanımı verinin okunmasını engeller.',
      'DHCP Snooping, ağ yöneticisinin onaylamadığı portlardan gelen sahte DHCP yanıtlarını doğrudan düşürür.',
    ],
    quiz: {
      question:
        'Güvenilmeyen ağ portlarından gelen yetkisiz DHCP sunucusu yanıtlarını engelleyerek sahte ağ geçidi atamasını önleyen anahtar (switch) güvenlik özelliği hangisidir?',
      options: ['DHCP Snooping', 'Adware Filtresi', 'Makro Virüsü Koruması'],
      correctIndex: 0,
      explanation:
        'DHCP Snooping, yalnızca güvenilir (trusted) olarak işaretlenen portlardan gelen DHCP sunucusu mesajlarına izin verir, diğerlerini düşürür.',
    },
  },
  {
    id: 'kali-03-linux-ve-kali-kurulumu',
    number: 3,
    shortTitle: '3. Hacking İçin Linux & Kali Kurulumu',
    title: 'Bölüm 3: Güvenlik Uzmanları Neden Linux Kullanır? Kali Linux Mimarisi ve Kurulumu',
    focusTag: 'Kali Rehberi · Bölüm 03',
    whatItDoes:
      'Linux işletim sisteminin güvenlik çalışmalarındaki yapısal avantajlarını, Kali Linux dağıtımının Debian tabanlı temel özelliklerini (600+ araç, FHS uyumu, GPG imzalı depolar) ve adım adım grafiksel (GUI) kurulum sürecini açıklar.',
    howSystemWorks:
      'Güvenlik araçlarının büyük çoğunluğu Linux için tasarlanır çünkü çekirdek kaynak kodu açıktır, tüm alt sistemler terminalden ince taneli (granular) biçimde yönetilebilir ve kablosuz paket enjeksiyon yamaları doğrudan çekirdeğe entegre edilebilir. Kali Linux, 2013 yılında BackTrack Linux’un Debian standartlarına %100 uyumlu biçimde sıfırdan yeniden inşasıyla oluşturulmuştur.',
    concepts: [
      {
        heading: 'Profesyonel Uzmanlar Neden Linux Tercih Eder?',
        body: '1) Açık Kaynak (Open Source): Kaynak koduna doğrudan erişilip sistem gereksinimlere göre değiştirilebilir. 2) Şeffaf Yapı (Transparent): Windows’tan farklı olarak tüm çalışan bileşenler görülebilir ve kontrol edilebilir; bu da hem savunduğun hem test ettiğin sistemi derinlemesine anlamayı sağlar. 3) İnce Taneli (Granular) Kontrol ve Betikleme: Mikro ve makro düzeyde her şey terminalden yönetilir ve her dilde kolayca otomasyon betiği yazılır. 4) Araç Ekosistemi: Nmap ve Metasploit gibi araçların Windows sürümleri bulunsa da bazı gelişmiş yetenekler yalnızca Linux çekirdeğinde çalışır. 5) Sunucu ve Mobil Hakimiyeti: Web sunucularının yaklaşık üçte ikisi, yönlendirici/anahtar gömülü sistemleri, Android (Linux tabanlı) ve iOS (Unix çekirdekli) Linux/Unix ailesindedir.',
      },
      {
        heading: 'Kali Linux Nedir ve Temel Özellikleri Nelerdir?',
        body: 'Offensive Security tarafından Mart 2013’te BackTrack Linux’un baştan sona Debian standartlarına uygun yenilenmesiyle yayınlanan Kali Linux; sızma testi, güvenlik denetimi, tersine mühendislik ve adli bilişim için 600’ü aşkın araç içerir. Temel özellikleri: Her zaman ücretsiz ve açık kaynaklıdır; Filesystem Hierarchy Standard (FHS) uyumludur (destek dosyaları ve ikili dosyalar standart konumlardadır); geniş kablosuz donanım ve enjeksiyon yamalı (injection-patched) özel çekirdek sunar; yalnızca güvenilir küçük bir geliştirici ekibinin güvenli protokollerle paket eklediği GPG imzalı depolara sahiptir; çoklu dil desteği, tam özelleştirilebilirlik ve ARMEL/ARMHF gömülü cihaz desteği sunar.',
      },
      {
        heading: 'Kali Linux İndirme ve Adım Adım Grafiksel (GUI) Kurulum Prosedürü',
        body: '1) Başlatma (Boot) Menüsü: Canlı (Live amd64), Adli Bilişim (Live forensic mode), Kalıcı USB (Persistence) veya kurulum seçeneklerinden "Graphical Install" (Grafiksel Kurulum) seçilir. 2) Dil, Ülke ve Klavye: Sistem dili, coğrafi konum ve klavye düzeni belirlenir. 3) Ağ Yapılandırması: Sistem adı (Hostname, ör. "kali") ve isteğe bağlı alan adı (Domain name) girilir. 4) Kullanıcı Oluşturma: Günlük yönetim dışı işlemler için tam ad ve root olmayan bir kullanıcı hesabı oluşturulur; saat dilimi seçilir. 5) Disk Bölümleme: Yeni kullanıcılar için önerilen "Guided - use entire disk" (Tüm diski kullan), LVM veya şifreli LVM seçilir; tüm dosyaların tek bölümde toplanması onaylanıp değişiklikler diske yazılır. 6) Ağ Yansısı ve GRUB: Paket yöneticisi için ağ yansısı (Network Mirror) etkinleştirilir, ilk sabit diskin ana önyükleme kaydına (MBR) GRUB önyükleyicisi kurulur ve kurulum medyası çıkarılarak sistem yeniden başlatılır.',
      },
    ],
    terminalTitle: 'Bölüm 3 — Kali Sistem Sürümü, Çekirdek ve FHS Dizin Kontrolü',
    terminalLines: [
      '# İşletim sistemi dağıtımını ve çekirdek bilgisini kontrol etme',
      'cat /etc/os-release',
      'uname -a',
      '',
      '# Standart Linux FHS dizin yapısını ve kali araç paketlerini görme',
      'ls -d /bin /etc /usr/bin /usr/share /var/log',
      'dpkg -l | grep -E "nmap|aircrack-ng|metasploit"',
    ],
    keyTakeaways: [
      'Kali Linux, BackTrack’in Debian standartları ve FHS uyumuyla sıfırdan yeniden yapılandırılmış halidir.',
      'Kablosuz paket enjeksiyon yamalı özel çekirdek ve GPG imzalı depolar Kali’nin temel güvenlik güvenceleridir.',
      'Kurulum sonrası günlük kullanımda mutlaka root dışı standart kullanıcı hesabı tanımlanmalıdır.',
    ],
    quiz: {
      question:
        'Kali Linux paketlerinin ve depolarının yetkili geliştiriciler tarafından doğrulandığını ve değiştirilmediğini garanti eden güvenlik mekanizması nedir?',
      options: ['GPG İmzalama (GPG Signed Repositories)', 'Reklam Yazılımı Engelleyici', 'FAT32 Dosya Sistemi'],
      correctIndex: 0,
      explanation:
        'Kali Linux depoları ve paketleri hem geliştiriciler hem de depo sistemi tarafından GPG anahtarlarıyla imzalanarak bütünlükleri doğrulanır.',
    },
  },
  {
    id: 'kali-04-kali-temelleri-komutlar',
    number: 4,
    shortTitle: '4. Kali Temelleri & Terminal Komutları',
    title: 'Bölüm 4: Kali Ortamı, Bash Kabuğu, Dosya Bulma, Düzenleme ve APT Paket Yönetimi',
    focusTag: 'Kali Rehberi · Bölüm 04',
    whatItDoes:
      'Kali Linux masaüstü seçeneklerini (GNOME, KDE, MATE, LXDE, NetHunter, Live Forensic), terminal/bash kullanımını, temel gezinme komutlarını, dosya arama/filtreleme araçlarını ve APT paket yönetimini uygulamalı komutlarla öğretir.',
    howSystemWorks:
      'Linux dosya sistemi kök (/) dizininden dallanan metin tabanlı bir ağaçtır. Terminal üzerinden bash kabuğu aracılığıyla bulunulan konum (pwd), aktif kullanıcı (whoami), dizin geçişi (cd), dosya arama (locate, whereis, which, find, grep), dosya işlemleri (cat, touch, mkdir, cp, mv, rm, rmdir) ve yazılım kurulumu (apt-cache / apt-get) gerçekleştirilir.',
    concepts: [
      {
        heading: 'Kali Ortamları, NetHunter, Adli Bilişim Kipi ve Terminal',
        body: 'Kali varsayılan olarak GNOME masaüstüyle gelir; ayrıca KDE, MATE, LXDE seçenekleri ve Android cihazlar için taşınabilir NetHunter sürümü vardır. Adli bilişim (Forensics) incelemelerinde en kritik özelliklerden biri, hedef bilgisayarın diskinde iz (parmak izi / ayak izi) bırakmayan gizli Live (Canlı) kipidir. Terminali açmak için masaüstü simgesi veya Ctrl+Alt+T kısayolu kullanılır; varsayılan kabuk bash’tir ve kullanıcı parolasını değiştirmek için passwd komutu çalıştırılır.',
      },
      {
        heading: 'Temel Gezinme ve Yardım Komutları (pwd, whoami, cd, ls, --help)',
        body: 'pwd (present working directory) o an bulunduğun dizin yolunu (ör. /root veya /etc) gösterir. whoami hangi kullanıcı adıyla oturum açtığını döner. cd /etc ile yapılandırma dizinine geçilir; cd .. bir üst dizine, cd .. .. iki üst dizine, cd / ise doğrudan kök dizine çıkarır. ls dizin içeriğini listeler; ls /etc belirli dizini gösterir; ls -l (long listing) izinleri, sahibi, boyutu ve son değişiklik tarihini görüntüler. Neredeyse her araçta yardım almak için kelime seçeneklerinde çift tire (--help), tek harf seçeneklerinde tek tire (-h veya -?) kullanılır (ör. aircrack-ng --help veya nmap -h).',
      },
      {
        heading: 'Dosya Arama ve Çıktı Filtreleme (locate, whereis, which, find, grep)',
        body: 'locate <anahtar_kelime> tüm dosya sisteminde eşleşen yolları hızlıca listeler ancak günde genellikle bir kez güncellenen bir veritabanı kullandığı için yeni oluşturulan dosyaları hemen göstermeyebilir. whereis ikili dosyanın yanında kaynak kodu ve kılavuz (man) sayfası yolunu da verir. which yalnızca $PATH ortam değişkenindeki dizinlerde (/usr/bin, /usr/sbin vb.) çalışan komutu bulur. find <dizin> <seçenekler> <ifade> isim, tarih, sahip, grup, izin ve boyut kriterleriyle en esnek aramayı yapar. grep ise boru (pipe |) ile gelen çıktıda anahtar kelime filtreler (ör. ps aux | grep apache2).',
      },
      {
        heading: 'Dosya/Dizin Düzenleme ve APT Paket Yönetimi',
        body: 'Küçük dosya oluşturmak için cat > dosya_adi (içerik yazıp Ctrl+D), büyük dosyalar için vim/emacs/Leafpad/gedit/kate; boş dosya oluşturmak için touch yeni_dosya (boyutu 0 bayt olur); klasör için mkdir yeni_dizin; kopyalama için cp eski_dosya /hedef/yeni_ad; yeniden adlandırma veya taşıma için mv eski_ad yeni_ad kullanılır. Dosya silmek için rm, boş dizin silmek için rmdir kullanılır; dolu bir dizini içeriğiyle silmek için rm -r gerekir (ev dizininde yanlışlıkla çalıştırmaya karşı çok dikkatli olunmalıdır). Yazılım yönetiminde apt-cache search snort paket arar, apt-get install snort kurar, apt-get remove snort yapılandırma dosyalarını koruyarak kaldırır, apt-get purge snort yapılandırma dosyaları ve gereksiz bağımlılıklarla birlikte tamamen temizler. apt-get update depo paket listesini güncellerken, apt-get upgrade sistemdeki kurulu paketleri en yeni sürümlere yükseltir.',
      },
    ],
    terminalTitle: 'Bölüm 4 — Temel Kali Linux Terminal & APT Komutları',
    terminalLines: [
      'kali >pwd && whoami',
      'kali >cd /etc && ls -l | head -n 5',
      'kali >cd .. ..',
      '',
      '# Yardım alma, dosya bulma ve çalışan servisleri grep ile filtreleme',
      'kali >aircrack-ng --help',
      'kali >nmap -h',
      'kali >whereis aircrack-ng && which aircrack-ng',
      'kali >ps aux | grep apache2',
      '',
      '# Dosya & dizin işlemleri ve APT paket yönetimi',
      'kali >mkdir newdirectory && touch oldfile && cp oldfile /root/newdirectory/newfile',
      'kali >mv /root/newdirectory/newfile /root/newdirectory/newfile2',
      'kali >apt-cache search snort',
      'kali >apt-get update && apt-get install snort',
      'kali >apt-get remove snort    # Ayarları korur',
      'kali >apt-get purge snort     # Ayarları ve bağımlılıkları tamamen siler',
    ],
    keyTakeaways: [
      'locate hızlıdır ancak günlük önbelleğe dayanır; güncel ve ayrıntılı aramalar için find tercih edilir.',
      'apt-get remove yapılandırma dosyalarını korurken, apt-get purge tüm ayar dosyalarını da temizler.',
      'apt-get update yalnızca depo indeksini yeniler; yazılımları yükseltmek için ardından apt-get upgrade gerekir.',
    ],
    quiz: {
      question:
        'Bir paketi kurulu tüm yapılandırma (config) dosyaları ve artık gerekmeyen bağımlılıklarıyla birlikte sistemden tamamen silmek için hangi APT komutu kullanılır?',
      options: ['apt-get update', 'apt-get remove', 'apt-get purge'],
      correctIndex: 2,
      explanation:
        'apt-get remove yapılandırma dosyalarını ileride yeniden kurulum ihtimaline karşı korur; apt-get purge ise paketi tüm ayar dosyalarıyla kaldırır.',
    },
  },
  {
    id: 'kali-05-ag-tarama-kablosuz-bluetooth',
    number: 5,
    shortTitle: '5. Ağ Tarama, DNS, Wi-Fi & Bluetooth',
    title: 'Bölüm 5: Ağları Tarama ve Yönetme (ifconfig, DHCP, dig, Wi-Fi Araçları ve BlueZ)',
    focusTag: 'Kali Rehberi · Bölüm 05',
    whatItDoes:
      'Ağ ve port taramanın 3 aşamasını, ifconfig/iwconfig ile IP ve MAC adresi yönetimini, dhclient ile dinamik IP yenilemeyi, dig ile DNS/MX keşfini, WEP/WPA/WPA2PSK kablosuz araçlarını ve BlueZ paketiyle Bluetooth cihaz taramasını öğretir.',
    howSystemWorks:
      'Bilgi toplama; ayak izi (footprinting), tarama (scanning) ve numaralandırma (enumeration) aşamalarından oluşur. Linux arayüzleri üzerinden aktif IP, netmask, broadcast ve MAC adresi düzenlenebilir; DNS sorgularıyla hedef alan adının isim ve posta sunucuları bulunur; iwlist/airmon-ng/airodump-ng Wi-Fi erişim noktalarını incelerken, BlueZ araçları keşif modundaki veya eşleşmiş Bluetooth cihazlarını sorgular.',
    concepts: [
      {
        heading: 'Ağ Tarama Amaçları, Port vs Zafiyet Tarama ve Ters Haritalama',
        body: 'Ağ tarama; çalışan TCP/UDP servislerini belirlemek, aradaki filtreleme sistemlerini anlamak, IP yanıtlarından işletim sistemini tahmin etmek ve TCP sıra numarası öngörülebilirliğini analiz etmek için yapılır. Ağ Port Tarama belirli portlara paket göndererek açık servisleri bulurken, Zafiyet Tarama işletim sistemi ve uygulamalardaki bilinen açıkları saptar. Ters Haritalama (Inverse Mapping) canlı hedeflere ait olmayan IP adreslerini tespit ederek odaklanılacak gerçek hedefleri ayıklar. Bilgi toplama 3 aşamalıdır: 1) Footprinting (ayak izi toplama), 2) Scanning (tarama), 3) Enumeration (ayrıntılı döküm çıkarma).',
      },
      {
        heading: 'Ağ Arayüzü Yönetimi, MAC Değiştirme, DHCP ve DNS (dig)',
        body: 'ifconfig aktif ağ bağlantılarını listeler; iwconfig kablosuz adaptörlerin IP, MAC ve çalışma modunu (ör. monitor mode) gösterir. Geçici testlerde arayüz IP’si (ifconfig eth0 192.168.181.115), alt ağ maskesi ve yayın adresi (netmask 255.255.0.0 broadcast 192.168.1.255) değiştirilebilir. MAC adresini değiştirmek için önce arayüz kapatılır (ifconfig eth0 down), donanım adresi atanır (ifconfig eth0 hw ether ...) ve arayüz açılır (ifconfig eth0 up). DHCP sunucusu (dhcpd) hangi makineye ne zaman IP verildiğinin kaydını tuttuğu için adli analizde önemlidir; statik IP sonrası sistemi kapatmadan yeni IP almak için Debian/Kali tabanlı sistemlerde dhclient eth0 çalıştırılır. DNS tarafında dig komutu alan adının IP adresini, alt alan adlarını ve dig <alanadi> mx ile posta (Mail Exchange) sunucularını keşfeder; kendi DNS sunucumuzu değiştirmek için /etc/resolv.conf dosyası düzenlenir.',
      },
      {
        heading: 'Wi-Fi Güvenlik Protokolleri ve Kablosuz Komut Seti',
        body: 'İlk standart WEP ciddi zayıflıklar içerdiği için kolayca kırılabilir; ardından gelen WPA güvenliği artırdı ve günümüzde kurumsal olmayan çoğu erişim noktasında önceden paylaşılan anahtar kullanan daha güvenli WPA2PSK kullanılır. Temel Linux kablosuz komutları: ifconfig (IP/netmask/broadcast, MTU değişikliği, Promiscuous Mode açma/kapama, alias ekleme), iwevent (RTNetlink soketi üzerinden kablosuz olayları canlı izleme), iwlist (çevredeki erişim noktalarını, SSID ve MAC adreslerini listeleme), iwspy (düğümlerin bağlantı kalitesini izleme), ifrename (dinamik arayüz adlarını statik kurallara göre yeniden adlandırma), iwgetid (aktif ağın ESSID veya NWID bilgisini betiklere uygun biçimde yazdırma). Ayrıca aircrack-ng paketindeki airmon-ng ve airodump-ng yakındaki Wi-Fi verilerini yakalamak için kullanılır.',
      },
      {
        heading: 'Bluetooth ve BlueZ Protokol Yığını İncelemesi',
        body: 'Bluetooth kısa mesafede kablo yerine geçen kablosuz teknolojidir; iki cihaz keşfedilebilir (discoverable) modda eşleşirken (pairing) teknik bilgi, ad, servis listesi ve sınıf bilgisi yayınlar ve gelecek eşleşmeler için bir bağlantı anahtarı (link key) değiş tokuş eder. Kali Linux’ta dahili gelen BlueZ araçları şunlardır: hciconfig (Bluetooth adaptörleri için ifconfig benzeri yapılandırma), hcitool (menzil içi cihazları scan komutuyla tarama, cihaz kimliği/adı/saat bilgisi sorgulama), hcidump (Bluetooth trafiğini yakalayıp koklama), sdptool browse <MACadresi> (cihaz keşif modunda olmasa bile sunduğu Bluetooth servislerini listeleme) ve l2ping <MACadresi> (cihazın menzilde ve ulaşılabilir olup olmadığını kontrol etme). Bu komutlar Python veya Bash betikleriyle otomatize edilebilir.',
      },
    ],
    terminalTitle: 'Bölüm 5 — Ağ, DNS, Kablosuz ve Bluetooth Keşif Komutları',
    terminalLines: [
      '# Ağ arayüzü IP, netmask, broadcast ve MAC adresi ayarlama',
      'kali >ifconfig eth0 192.168.181.115 netmask 255.255.0.0 broadcast 192.168.1.255',
      'kali >ifconfig eth0 down && ifconfig eth0 hw ether 00:11:22:33:44:55 && ifconfig eth0 up',
      'kali >dhclient eth0',
      '',
      '# DNS ve e-posta sunucusu (MX) sorgulama',
      'kali >dig example.com mx',
      '',
      '# Wi-Fi ve Bluetooth (BlueZ) tarama komutları',
      'kali >iwlist wlan0 scan',
      'kali >hciconfig && hcitool scan',
      'kali >sdptool browse 00:1A:7D:DA:71:13',
      'kali >l2ping 00:1A:7D:DA:71:13',
    ],
    keyTakeaways: [
      'Bilgi toplama süreci sırasıyla Footprinting (ayak izi), Scanning (tarama) ve Enumeration (döküm) aşamalarından oluşur.',
      'dig ile MX kayıtlarını incelemek bir alan adının posta sunucusu altyapısını haritalamayı sağlar.',
      'BlueZ paketindeki sdptool browse ve l2ping komutları cihaz keşif modunda olmasa bile MAC adresi üzerinden servis ve erişilebilirlik bilgisi toplayabilir.',
    ],
    quiz: {
      question:
        'Bir Bluetooth cihazı keşfedilebilir (discoverable) modda olmasa bile, bilinen MAC adresi üzerinden sunduğu servisleri listelemek için hangi BlueZ komutu kullanılır?',
      options: ['dhclient', 'sdptool browse MACadresi', 'dig mx'],
      correctIndex: 1,
      explanation:
        'BlueZ içindeki sdptool browse <MACaddress> komutu, Servis Keşif Protokolü (SDP) üzerinden cihazın sunduğu Bluetooth servislerini tarar.',
    },
  },
  {
    id: 'kali-06-dosya-izinleri-surecler-ssh-mysql',
    number: 6,
    shortTitle: '6. İzinler, Süreçler, SSH & MySQL',
    title: 'Bölüm 6: Dosya/Dizin İzinleri (chmod/SUID/SGID), Süreç Yönetimi, OpenSSH ve MySQL',
    focusTag: 'Kali Rehberi · Bölüm 06',
    whatItDoes:
      'Çok kullanıcılı Linux sistemlerinde rwx izin modelini, chown/chgrp ve chmod (sekizlik & UGO) kullanımını, SUID/SGID özel izinlerini, nice/renice/kill/cron süreç yönetimini, OpenSSH ile Raspberry Pi bağlantısını ve MySQL temel veri inceleme komutlarını öğretir.',
    howSystemWorks:
      'Her dosya ve dizin; sahip (owner), grup (group) ve diğerleri (others) için okuma (r=4), yazma (w=2) ve çalıştırma (x=1) bitleriyle korunur. Çekirdek tüm çalışan süreçleri PID ve öncelik (-20 ile +19 arası nice değeri) üzerinden zamanlar. Uzaktan güvenli terminal için şifreli OpenSSH, web veri tabanları içinse SQL sorgu dili kullanan MySQL servisleri yönetilir.',
    concepts: [
      {
        heading: 'Kullanıcılar, Sahiplik (chown/chgrp) ve İzin Denetimi (ls -l)',
        body: 'root tüm sistem yetkilerine sahip süper kullanıcıdır; diğer kullanıcılar benzer görevlere göre gruplara (geliştiriciler, ağ yöneticileri vb.) ayrılır ve grup izinlerini miras alır. İzin türleri: r (okuma — görüntüleme), w (yazma — düzenleme), x (çalıştırma — ikili dosya veya betik yürütme). Dosya sahibini değiştirmek için "chown John /tmp/johnsfile", grubunu değiştirmek için "chgrp security newIDS" komutu kullanılır. "ls -l /usr/share/hashcat" çıktısında görülen 3’lü üç grup sırasıyla sahibin, grubun ve diğer kullanıcıların rwx yetkilerini gösterir; tire (-) o iznin verilmediğini ifade eder.',
      },
      {
        heading: 'İzin Değiştirme (Sekizlik & UGO) ve Özel İzinler (SUID, SGID, Sticky Bit)',
        body: 'Linux yeni dosyalara varsayılan 666, dizinlere 777 izin atar; indirilen bir betiği çalıştırmak için execute (+x) izni vermek gerekir. chmod ile iki yöntem kullanılır: 1) Sekizlik (Octal): İkili 111 = 7 (r=4, w=2, x=1) mantığıyla her üçlü tek rakamla ifade edilir (ör. 644, 755). 2) Sembolik UGO: u (user), g (group), o (others) hedeflerine - (kaldır), + (ekle), = (ata) operatörleriyle uygulanır (ör. chmod u-w hashcat.hcstat). Özel İzinler: SUID (4 ön eki, ör. chmod 4644 dosya) kullanıcının yalnızca o programı çalıştırırken dosya sahibinin (ör. parola değiştirirken /etc/shadow için root) yetkilerini geçici kullanmasını sağlar. SGID (2 ön eki, ör. chmod 2644 dosya) dosya sahibinin grup yetkisini verir; paylaşılan dizine uygulandığında yeni oluşturulan dosyalar dizin sahibinin grubunu alır. Sticky Bit ise eski Unix sistemlerinden kalan ve günümüzde Linux tarafından büyük ölçüde yok sayılan bir dizin silme/ad değiştirme bitidir.',
      },
      {
        heading: 'Süreç Yönetimi (nice, renice, kill, fg, crond & at)',
        body: 'Aynı anda çalışan tarayıcı ve analiz süreçlerinin kaynak paylaşımı için nice değeri (-20 en yüksek öncelik, +19 en düşük öncelik, varsayılan 0) kullanılır. Başlatırken "nice -n -10 /bin/slowprocess" önceliği artırır, "nice -n 10 ..." ise diğer kullanıcılara kaynak bırakmak için önceliği düşürür. Çalışan bir süreci PID ile güncellemek için "renice 20 6996" kullanılır (yalnızca root negatif değere çekip öncelik artırabilir). Donan veya aşırı kaynak tüketen zombi süreçleri durdurmak için "kill -sinyal PID" (64 sinyal bulunur, belirtilmezse varsayılan SIGTERM gönderilir) çalıştırılır. Arka plana alınan veya kabuğu meşgul eden bir görevi (ör. leafpad newscript) ön plana çekmek için "fg <PID>" kullanılır. Zamanlama için "at" komutu gelecekte tek seferlik iş çalıştırır; "crond" ise her gün, hafta veya ay tekrarlanan yedekleme ve bakım görevleri için idealdir.',
      },
      {
        heading: 'OpenSSH ile Uzak Bağlantı (Raspberry Pi) ve MySQL Veri İnceleme',
        body: 'SSH (Secure Shell), eski güvensiz telnet protokolünün yerine geçen şifreli uzak terminal standardıdır. Kali’de "service ssh start" ile OpenSSH başlatılır; Raspberry Pi (Raspbian OS) üzerinde SSH arayüzü etkinleştirilip "ifconfig" ile IP öğrenildikten sonra "ssh pi@192.168.50.5" ile bağlanılır ve "sudo raspi-config" menüsünden kamera/sistem ayarları yönetilir. Veri tabanı tarafında ise web uygulamalarının yaygın motoru MySQL Kali’de hazır gelir: "service mysql start" ile başlatılır, SQL komutları noktalı virgül (;) ile sonlandırılır. "show databases;" ile veritabanları listelenir (information_schema ve performance_schema yönetimsel veritabanlarıdır; mysql kullanıcı yetkilerini tutar), "use mysql;" ile bağlanılır, "select user, host, password from mysql.user;" ile kullanıcılar görülür. Uzak sunucuya bağlanmak için "mysql -u root -p 192.168.10.1" ve tablo verisi okumak için "SELECT sütunlar FROM tablo;" kullanılır.',
      },
    ],
    terminalTitle: 'Bölüm 6 — İzinler, Süreçler, OpenSSH ve MySQL Komutları',
    terminalLines: [
      '# Sahiplik ve izin yönetimi (Sembolik UGO, Sekizlik & SUID/SGID)',
      'kali >chown John /tmp/johnsfile && chgrp security newIDS',
      'kali >chmod u-w hashcat.hcstat',
      'kali >chmod 4644 ozel_program   # SUID biti aktif',
      'kali >chmod 2644 ortak_dosya    # SGID biti aktif',
      '',
      '# Süreç önceliği, sonlandırma ve ön plana alma',
      'kali >nice -n -10 /bin/slowprocess',
      'kali >renice 20 6996 && kill 6996',
      '',
      '# OpenSSH ve MySQL temel komutları',
      'kali >service ssh start && ssh pi@192.168.50.5',
      'kali >service mysql start',
      'mysql >show databases; use mysql; select user, host, password from mysql.user;',
    ],
    keyTakeaways: [
      'SUID (4) geçici sahip yetkisi, SGID (2) ise geçici grup yetkisi ve ortak dizin grup mirası sağlar.',
      'nice değerinde sayı küçüldükçe (-20’ye yaklaştıkça) süreç önceliği artar; sayı büyüdükçe (+19’a yaklaştıkça) öncelik düşer.',
      'MySQL komutları daima noktalı virgül (;) ile biter; information_schema/performance_schema sistem şemalarıdır.',
    ],
    quiz: {
      question:
        'Bir Linux sürecinin CPU önceliğini artırmak (daha yüksek öncelik vermek) istiyorsanız, root yetkisiyle atayacağınız nice değeri hangi yönde olmalıdır?',
      options: ['Pozitif değer (+19’a doğru)', 'Negatif değer (-20’ye doğru)', 'Mutlaka 64 olmalıdır'],
      correctIndex: 1,
      explanation:
        'nice değerleri -20 (en yüksek öncelik) ile +19 (en düşük öncelik) arasında değişir; düşük/negatif değer sürece daha yüksek öncelik tanır.',
    },
  },
  {
    id: 'kali-07-siber-guvenlik-cia-iot-yedeklilik',
    number: 7,
    shortTitle: '7. Siber Güvenlik, CIA, IoT & Yedeklilik',
    title: 'Bölüm 7: CIA / AIC Üçlüsü, Büyük Veri ve IoT Gizliliği, Şifreleme ve SPOF Önleme',
    focusTag: 'Kali Rehberi · Bölüm 07',
    whatItDoes:
      'Bilgi güvenliğinin temel direği olan CIA (AIC) üçlüsünü, büyük veri ve Nesnelerin İnterneti (IoT) gizlilik risklerini, şifrelemenin 4 temel faydasını, veri/ağ yedekliliğini ve Tek Hata Noktası (SPOF) önlemeyi açıklar.',
    howSystemWorks:
      'Güvenlik politikaları verinin gizli kalmasını (Confidentiality), değiştirilmemesini (Integrity) ve kesintisiz erişilebilir olmasını (Availability) dengeler. Şifreleme hem gizliliği hem inkâr edememeyi garanti ederken; tesis dışı/bulut yedekleri, RAID, çoklu yönlendiriciler ve çift ISP yük paylaşımı (Load Sharing) felaket veya donanım arızası anında iş sürekliliğini korur.',
    concepts: [
      {
        heading: 'CIA / AIC Üçlüsü: Gizlilik, Bütünlük ve Erişilebilirlik',
        body: 'Politika modellerinde Merkezî İstihbarat Teşkilatı ile karışmaması için bazen AIC olarak da adlandırılan üç temel bileşen şunlardır: 1) Gizlilik (Confidentiality): Veriye yalnızca yetkili kişilerin erişebilmesi; veri sınıflandırması, güvenlik farkındalığı eğitimi, şifreleme, iki faktörlü doğrulama (2FA — yazılım token, anahtarlık/key fob, biyometri) ve çok kritik verilerde bağlantısız (air-gapped) depolama ile sağlanır. 2) Bütünlük (Integrity): Verinin tüm yaşam döngüsü ve iletimi boyunca doğruluğunun ve tutarlılığının korunması; erişim kontrolleri, sürüm kontrolü, sağlama toplamları (kriptografik checksum) ve yedeklerle güvence altına alınır. 3) Erişilebilirlik (Availability): Yetkili kullanıcıların hizmetlere güvenilir erişimi; donanım bakımı, yazılım çakışmalarının önlenmesi, yeterli bant genişliği, yüksek erişilebilirlik (HA) kümeleri, RAID, yük devretme (failover), su ve yangına dayanıklı coğrafi olarak yalıtılmış felaket kurtarma merkezleri, güvenlik duvarı ve vekil sunucularla sağlanır.',
      },
      {
        heading: 'Büyük Veri ve Nesnelerin İnterneti (IoT) Gizlilik Riskleri',
        body: 'Büyük veri ortamlarında devasa hacim, farklı veri formatları ve çoklu kaynaklar nedeniyle güvenlik maliyeti yükselir ve analitik odak yüzünden gizlilik denetimi aksayabilir; küresel veri toplama tartışmaları bu hassasiyeti gözler önüne sermiştir. IoT tarafında ise fiziksel nesnelerin internete bağlanması yeni saldırı yüzeyleri doğurur. Tek bir uç noktadan giden veri zararsız görünse de birden fazla uç noktadan toplanan parçalı veriler birleştirildiğinde mahrem bilgiler elde edilebilir. IoT cihazlarının zayıf varsayılan parolalarla bırakılması ve yama almaması onları "thingbot" ağlarının parçasına dönüştürebilir; araştırmacılar Wi-Fi özellikli akıllı bir ampul üzerinden bile yerel ağın ele geçirilebildiğini göstermiştir.',
      },
      {
        heading: 'Şifrelemenin Çalışma Mantığı ve 4 Temel Güvenlik Faydası',
        body: 'Şifreleme, okunabilir düz metni (plaintext) bir algoritma ve anahtar yardımıyla yalnızca doğru çözme anahtarına sahip yetkili tarafın okuyabileceği şifreli metne (ciphertext) dönüştürür. Modern sistemlerde tek anahtarlı ve hızlı simetrik şifreleme (ör. devlet ve kurum verilerinde AES) ile matematiksel olarak bağlı açık/özel anahtar çifti kullanan asimetrik şifreleme (ör. RSA) birlikte çalışır. PCI DSS gibi standartların da zorunlu kıldığı şifreleme yalnızca gizlilik değil dört temel güvence sağlar: 1) Gizlilik, 2) Kimlik Doğrulama (Authentication — mesajın kaynağını doğrulama), 3) Bütünlük (Integrity — iletimde değişmediğini kanıtlama), 4) İnkâr Edememe (Nonrepudiation — göndericinin mesajı yolladığını sonradan reddedememesi).',
      },
      {
        heading: 'Yedekleme, Veri/Ağ Yedekliliği (Redundancy) ve SPOF Önleme',
        body: 'Yedekleme felaket senaryoları için kopya alırken, Yedeklilik (Redundancy) ne olursa olsun hizmet sürekliliğini sağlamayı hedefler. Veri Yedekliliği veriyi heterojen konumlarda tutar: Tesis dışı (off-site) manyetik bant yedekleri depolama biriminin birebir kopyasını güvenli bir tesiste saklarken, Bulut Yedekleme hızlı kurtarma sunar. Ağ Yedekliliği tek bir yönlendirici veya anahtar yandığında kesinti yaşanmaması için yedek donanımlar ve birden fazla internet servis sağlayıcısı (ISP) kullanır; normal çalışma sırasında bu hatlar trafiği bölüşerek Yük Paylaşımı (Load Sharing) sağlar. Tüm bu mimarinin amacı Tek Hata Noktasını (SPOF / Single Point of Failure) ortadan kaldırarak tek bir bileşen arızasının tüm sistemi çökertmesini engellemektir.',
      },
    ],
    terminalTitle: 'Bölüm 7 — Bütünlük (Checksum) ve Yedekleme Doğrulama Komutları',
    terminalLines: [
      '# Dosya bütünlüğünü kriptografik özet (SHA-256) ile doğrulama',
      'sha256sum kritik_yedek.tar.gz > kritik_yedek.sha256',
      'sha256sum -c kritik_yedek.sha256',
      '',
      '# Ağ arayüzü yedekliliği ve yönlendirme tablosu kontrolü',
      'ip route show',
      'cat /proc/mdstat    # Linux yazılım RAID durumunu kontrol etme',
    ],
    keyTakeaways: [
      'CIA üçlüsü (Gizlilik, Bütünlük, Erişilebilirlik) tüm bilgi güvenliği kararlarının temel ölçütüdür.',
      'Varsayılan parolalı ve güncellenmemiş IoT cihazları ağa sızma veya botnet (thingbot) oluşturma vektörü haline gelir.',
      'Tek Hata Noktası (SPOF), hem veri yedekliliği (3 farklı konum/bulut) hem de ağ/ISP yedekliliği ile ortadan kaldırılır.',
    ],
    quiz: {
      question:
        'Bir mesajın göndericisinin sonradan "bu mesajı ben göndermedim" diyememesini garanti altına alan kriptografik güvenlik özelliği hangisidir?',
      options: ['Erişilebilirlik (Availability)', 'İnkâr Edememe (Nonrepudiation)', 'Yük Paylaşımı (Load Sharing)'],
      correctIndex: 1,
      explanation:
        'Asimetrik anahtarlar ve dijital imzalar sayesinde sağlanan İnkâr Edememe (Nonrepudiation), göndericinin işlemi reddetmesini engeller.',
    },
  },
  {
    id: 'kali-08-guvenli-ve-anonim-kalma',
    number: 8,
    shortTitle: '8. Anonimlik: Tor, Proxychains, VPN & IPsec',
    title: 'Bölüm 8: İnternette İz Bırakma, Tor Ağı, Proxy Zincirleri, VPN ve IPsec Mimarisi',
    focusTag: 'Kali Rehberi · Bölüm 08',
    whatItDoes:
      'IP paketlerinin ve e-postaların kullanıcı kimliğini nasıl açığa çıkardığını, Tor (The Onion Router) ağının katmanlı yapısını ve sınırlarını, proxychains yapılandırmasını, VPN avantaj/kısıtlarını ve IPsec protokolünün 6 adımlı çalışma sürecini öğretir.',
    howSystemWorks:
      'Normal internette her paket kaynak/hedef IP taşır ve 15–30 yönlendiriciden (hop) geçer. Tor trafiği gönüllü 7.000+ aktarıcı üzerinden her adımda ayrı şifreleyerek yönlendirir. Proxychains komut satırı araçlarını /etc/proxychains.conf içindeki vekil sunucu listesinden geçirir. VPN cihaz ile sunucu arasını şifreler; IPsec ise ağ katmanında IKE, ESP ve AH bileşenleriyle şifreli tünel kurar.',
    concepts: [
      {
        heading: 'İnternet Bizi Nasıl Ele Verir? (IP Paketleri, traceroute ve E-posta)',
        body: 'Çevrimiçi aramalar, ziyaret edilen siteler ve e-postalar sürekli izlenir ve indekslenir. Bir veri paketi internette ilerlerken hem kaynak hem hedef IP adresini taşır ve genellikle 15’ten az (bazen 20–30) yönlendirici atlamasından (hop) geçer; trafiği izleyenler gönderici ve hedefi görebilir. Paketlerin hangi atlamalardan geçtiğini görmek için "traceroute <hedef>" komutu kullanılır. Ayrıca standart e-posta servisleri reklam hedeflemek amacıyla ileti içeriklerini anahtar kelimelere göre tarayabilir.',
      },
      {
        heading: 'Tor (The Onion Router) Sistemi ve Güvenlik Kaygıları',
        body: '1990’larda ABD Deniz Araştırma Ofisi (ONR) tarafından geliştirilen ve 2002’de genel kullanıma açılan Tor, dünya genelinde gönüllülerin işlettiği 7.000’den fazla yönlendiriciden oluşan ayrı bir ağ kullanır. Her atlama (hop) yalnızca bir önceki aktarıcının IP adresini bilir; veri ve hedef katman katman şifrelenir. Tor tarayıcısı normal sitelerin yanı sıra yalnızca Tor üzerinden erişilen ".onion" uzantılı Dark Web adreslerine de ulaşır (yasal hizmetlerin yanında yasa dışı ve rahatsız edici içerikler bulunabileceği unutulmamalıdır). Ancak sınırlı bant genişliği nedeniyle bağlantı yavaştır ve mutlak gizlilik garantisi yoktur: İstihbarat kurumları kendi çıkış düğümlerini (exit node) çalıştırabilir veya giriş-çıkış zamanlamasını eşleştiren "trafik korelasyonu" (traffic correlation) analiziyle kimliği ortaya çıkarabilir.',
      },
      {
        heading: 'Vekil Sunucular (Proxy), proxychains ve Ücretsiz Proxy Riski',
        body: 'Proxy (vekil sunucu) istemci ile hedef arasında aracı olur ve trafiği kendi IP adresiyle iletir. İz sürmeyi zorlaştırmak için birden fazla vekil arka arkaya dizilebilir (proxy chain). Kali Linux’ta "proxychains <komut> <argümanlar>" biçiminde kullanılır; vekil IP ve port listesi "/etc/proxychains.conf" dosyasındaki (satır 61 civarı) ProxyList bölümüne eklenir. Kritik güvenlik kuralı: Ücretsiz proxy sunucuları IP adresinizi ve tarama geçmişinizi kaydedip satabilir ("Bir ürün ücretsizse müşteri değil, ürünsün"). Ücretli ve güvenilir vekillerde bile sunucu sahibi gerçek IP’nizi bilir ve hukuki tebligatla paylaşabilir.',
      },
      {
        heading: 'Sanal Özel Ağlar (VPN) ve IPsec Protokol Mimarisi',
        body: 'VPN, cihazınızdan çıkan tüm trafiği şifreleyip aracı VPN sunucusunun IP’siyle hedefe iletir; böylece yerel ağ veya internet servis sağlayıcısı (ISP) trafiği okuyamaz, coğrafi kısıtlamalar ve sansür aşılabilir. Ancak proxy gibi VPN sağlayıcısı da geri dönüş yönlendirmesi için kaynak IP’nizi bilir. IPsec ise IETF standardı olarak iki IP noktası arasında bütünlük, kimlik doğrulama ve gizlilik sağlar. İşlevleri: Uygulama verisi ve yönlendiricileri şifreleme, şifrelemesiz kimlik doğrulama ve IPsec tünelleme. Bileşenleri: IKE (anahtar değişimi ve SA paylaşımı, MD5/SHA desteği), ESP (şifreleme, bütünlük, kimlik doğrulama ve anti-replay), AH (şifreleme olmadan yalnızca bütünlük, kimlik doğrulama ve anti-replay). 6 Adımlı İşleyiş: 1) Trafik güvenlik politikasını tetikler, 2) Faz 1 IKE kimlik doğrulaması Ana Mod (yüksek güvenlik) veya Agresif Mod (hızlı kurulum) ile güvenli kanal açar, 3) Şifreleme parametreleri müzakere edilir, 4) Faz 2 IKE tüneli kurulur, 5) Veriler IPsec SA üzerinden şifreli taşınır, 6) İletişim bitince veya zaman aşımında tünel kapatılır ve anahtarlar silinir.',
      },
    ],
    terminalTitle: 'Bölüm 8 — Ağ Rota İzleme (traceroute) ve Proxychains Yapılandırması',
    terminalLines: [
      '# Bir paketin hedefe giderken geçtiği yönlendirici atlamalarını (hop) görme',
      'kali >traceroute example.com',
      '',
      '# Proxychains yapılandırma dosyasını düzenleme (ProxyList bölümü)',
      'kali >leafpad /etc/proxychains.conf',
      '',
      '# Bir aracı proxychains üzerinden yönlendirme',
      'kali >proxychains nmap -sT -Pn 192.168.1.10',
    ],
    keyTakeaways: [
      'Tor ve VPN ticari takibi zorlaştırsa da çıkış düğümü izleme veya sağlayıcı kayıtları nedeniyle mutlak anonimlik garantisi vermez.',
      'Ücretsiz proxy sunucuları kullanıcı verisini toplama ve trafiği kaydetme riski nedeniyle güvenlik testlerinde tercih edilmez.',
      'IPsec’te ESP veri şifrelemesi sağlarken, AH (Authentication Header) şifreleme yapmadan yalnızca bütünlük ve kimlik doğrulama sunar.',
    ],
    quiz: {
      question:
        'IPsec mimarisinde veri bütünlüğü, kimlik doğrulama ve tekrar saldırısı koruması (anti-replay) sağladığı hâlde veriyi ŞİFRELEMEYEN bileşen hangisidir?',
      options: ['ESP (Encapsulating Security Payload)', 'AH (Authentication Header)', 'IKE Faz 2'],
      correctIndex: 1,
      explanation:
        'AH (Authentication Header) veri bütünlüğü, anti-replay ve kimlik doğrulama sunar ancak gizlilik/şifreleme sağlamaz; şifreleme için ESP kullanılır.',
    },
  },
  {
    id: 'kali-09-kriptografi-ve-sonuc',
    number: 9,
    shortTitle: '9. Kriptografi, Sertifikalar & Sonuç',
    title: 'Bölüm 9: Kriptografi Temelleri, Simetrik/Asimetrik Algoritmalar, X.509 Sertifikaları ve Sonuç',
    focusTag: 'Kali Rehberi · Bölüm 09',
    whatItDoes:
      'Anahtar boyutunun (128-bit vs 256-bit) algoritmik etkisini, 6 simetrik şifreleme algoritmasını (DES, 3DES, AES, RC4, Blowfish, Twofish), 5 asimetrik şemayı (Diffie-Hellman, RSA, PKI, ECC, PGP), veri güvenliği tekniklerini ve X.509 dijital sertifikalarını özetler.',
    howSystemWorks:
      'Simetrik kriptografi aynı anahtarla çok hızlı çalıştığı için toplu veri ve akış şifrelemede (SSL/TLS veri kanalı, WPA2) kullanılır ancak güvenli anahtar paylaşımı sorunu taşır. Asimetrik kriptografi açık/özel anahtar çiftiyle yaklaşık 1000 kat yavaş çalışmasına rağmen anahtar değişimi ve dijital sertifika doğrulama sorununu çözer.',
    concepts: [
      {
        heading: 'Anahtar Boyutu ve Simetrik Kriptografi (6 Algoritma)',
        body: 'Aynı algoritma içinde anahtar boyutu büyüdükçe kırılması zorlaşır (örneğin 256-bit AES, 128-bit AES’ten çok daha güçlüdür); ancak farklı algoritmalar arasında yalnızca anahtar bit uzunluğu tek başına üstünlük ölçütü değildir. Simetrik Kriptografi: Gönderici ve alıcı aynı anahtarı kullanır; çok hızlıdır ve yığın veri/akış şifrelemesi için idealdir, fakat en büyük zafiyeti anahtarın üçüncü bir güvenli kanal olmadan taraflara ulaştırılmasıdır. 6 Temel Simetrik Algoritma: 1) DES: IBM tarafından geliştirildi, 2000 öncesi eski LANMAN sistemlerinde kullanıldı; günümüzde kırılabilir zayıflıklara sahiptir. 2) 3DES: DES açıklarını azaltmak için üç kez ardışık uygulanır. 3) AES (Advanced Encryption Standard): NIST tarafından geliştirildi, 2001’den beri Rijndael algoritmasını ve 128/196/256-bit anahtarları kullanır; SSL/TLS ve WPA2’nin temel standardıdır. 4) RC4: Ronald Rivest tarafından tasarlanan akış (stream) şifrelemesidir; WEP ve VoIP uygulamalarında kullanılmıştır. 5) Blowfish: Değişken anahtar uzunluğuna sahip, hızlı ve lisanssız açık kaynak şemadır. 6) Twofish: 128 veya 256-bit anahtarlı, patent gerektirmeyen gelişmiş şifredir; cryptcat ve OpenPGP içinde kullanılır.',
      },
      {
        heading: 'Asimetrik Kriptografi (5 Temel Yapı: DH, RSA, PKI, ECC, PGP)',
        body: 'İki farklı (açık ve özel) anahtar kullanan asimetrik şifreleme simetrik yönteme kıyasla yaklaşık bin kat daha yavaştır; bu nedenle büyük dosya şifrelemeden ziyade birbirini tanımayan taraflar arasında anahtar veya sertifika paylaşımında kullanılır. 1) Diffie-Hellman: Simetrik kriptografinin güvenli anahtar değişimi problemini çözen tarihi anahtar oluşturma yöntemidir. 2) RSA (Rivest-Shamir-Adleman): Çok büyük asal sayıların çarpanlarına ayrılmasının matematiksel zorluğuna dayalı iki anahtarlı şemadır. 3) PKI (Açık Anahtar Altyapısı): Açık ve özel anahtarlarla güvenli bilgi değişimini yöneten altyapıdır. 4) ECC (Eliptik Eğri Kriptografisi): Aynı eliptik eğri üzerindeki fonksiyon ilişkisine dayanır; çok düşük enerji ve işlem gücüyle yüksek güvenlik sunduğu için mobil cihazlarda hızla yaygınlaşmaktadır. 5) PGP (Pretty Good Privacy): E-posta mesajlarının gizliliğini ve bütünlüğünü asimetrik şifreleme ile sağlar.',
      },
      {
        heading: 'Veri Güvenliği Teknikleri, X.509 Dijital Sertifikalar ve Sonuç',
        body: 'Veri güvenliği; veri tabanları, web siteleri ve diskleri yetkisiz erişim ile bozulmaya karşı korur. Temel yöntemler: Veri Maskeleme (data masking), Yedekleme, Güvenli Veri Silme (data erasure), donanım/yazılım/sürücü Şifreleme ve çok faktörlü/biyometrik Kimlik Doğrulamadır. Dijital Sertifika (Kimlik veya Açık Anahtar Sertifikası), bir Sertifika Otoritesi (CA) tarafından düzenlenir ve alıcının şifreli mesajın gerçekten güvenilir bir göndericiden geldiğini doğrulamasını sağlar; en yaygın standart X.509’dur. Sonuç: Bu dokuz bölüm boyunca etik hacking temelleri, siber saldırılar, Linux/Kali kurulumu, komut satırı ve APT paket yönetimi, ağ/kablosuz/Bluetooth tarama, dosya izinleri/süreçler/SSH/MySQL, CIA ve yedeklilik, Tor/Proxy/VPN/IPsec ile anonimlik ve kriptografi esasları ele alındı; gerçek ustalık bu kavramları yasal test laboratuvarlarında düzenli pratik yaparak pekiştirmekle kazanılır.',
      },
    ],
    terminalTitle: 'Bölüm 9 — OpenSSL ile X.509 Sertifika & Anahtar İnceleme',
    terminalLines: [
      '# Bir web sunucusunun X.509 dijital sertifikasını ve CA zincirini inceleme',
      'openssl s_client -showcerts -connect example.com:443 </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates',
      '',
      '# RSA özel/açık anahtar çifti oluşturma ve AES-256 ile dosya şifreleme',
      'openssl genrsa -out private_key.pem 2048',
      'openssl rsa -in private_key.pem -pubout -out public_key.pem',
      'openssl enc -aes-256-cbc -pbkdf2 -in veri.txt -out veri.enc',
    ],
    keyTakeaways: [
      'AES (Rijndael) hız ve güvenlik dengesiyle modern SSL/TLS ve WPA2 iletişiminde temel simetrik standarttır.',
      'ECC, düşük işlem gücü ve enerji tüketimiyle mobil ve gömülü sistemlerde RSA’ya güçlü bir alternatiftir.',
      'X.509 dijital sertifikaları Sertifika Otoriteleri (CA) aracılığıyla sunucu ve gönderici kimliğini doğrular.',
    ],
    quiz: {
      question:
        'Düşük işlem gücü ve minimum enerji tüketimiyle yüksek güvenlik sağladığı için özellikle mobil bilgi işlem dünyasında öne çıkan asimetrik kriptografi şeması hangisidir?',
      options: ['ECC (Eliptik Eğri Kriptografisi)', 'DES (Data Encryption Standard)', 'RC4 Akış Şifrelemesi'],
      correctIndex: 0,
      explanation:
        'ECC (Elliptic Curve Cryptography), daha kısa anahtarlarla yüksek güvenlik ve düşük güç tüketimi sunduğu için mobil sistemlerde tercih edilir.',
    },
  },
];

export function buildKaliPart1Content(): string {
  return `## 0. Giriş ve Kapsam
- Amaç: Bu rehber, Kali Linux ortamındaki sızma testi araçlarını, Debian tabanlı komut satırı yardımcılarını, ağ tarama tekniklerini, dosya/dizin izinlerini, temel siber güvenlik savunma önlemlerini, çevrimiçi anonimlik yöntemlerini ve kriptografi esaslarını teorik ve pratik boyutuyla öğretir.
- Ön Gereksinimler: Temel Linux yönetimi, bilgisayar ağları ve komut satırı araçlarına başlangıç düzeyinde aşina olmak konuları kavramayı kolaylaştırır.
- İki Yönlü Kazanım: Saldırganların sistemlere nasıl sızdığını ve bilgi sızdırdığını görürken, aynı anda bu saldırıları durduracak karşı önlemleri uygulamayı öğrenirsin.

## 1. Hacking Temelleri ve Etik Çerçeve
- Hacking Tanımı: Bir bilgisayar sistemindeki veya ağdaki zayıf noktaları tespit edip bu açıklardan yararlanarak erişim sağlama sürecidir; internete bağlı her kurumsal sistem dış dünyaya bir saldırı yüzeyi açar.
- Suç vs Etik Mühendislik: İzinsiz ve kötü niyetli müdahale yasalara göre suçtur ve kurumlara her yıl milyonlarca dolarlık zarar verir. Profesyonel güvenlik uzmanları ise sistem sahibinin yazılı onayıyla açıkları önceden bulup kapatır.

### Yaygın 8 Saldırı Türü
- 1. DoS / DDoS (Hizmet Engelleme): Sunucuyu kapasitesinin üzerindeki kötü amaçlı trafikle boğarak meşru ziyaretçilerin erişimini keser; DDoS farklı ülkelerdeki çok sayıda makineden aynı anda geldiği için kaynağın tespiti ve engellenmesi çok zordur.
- 2. Cross-Site Scripting (XSS): Doğrudan site sunucusunu değil, siteyi ziyaret eden kullanıcının tarayıcısını hedef alır; blog yorumlarına veya alanlara enjekte edilen kötü amaçlı JavaScript kodu kullanıcı verilerini veya oturumlarını çalabilir.
- 3. SQL Enjeksiyonu (SQL Injection): Arama kutusu veya form girdilerine kötü amaçlı SQL ifadeleri yazarak veritabanının kullanıcı adları, parolalar ve kredi kartı bilgilerini dışarı dökmesine yol açar.
- 4. Oltalama (Phishing): Aciliyet, korku veya merak uyandıran e-posta/SMS ile kurbanı meşru sitenin birebir kopyasına yönlendirip parola/kimlik bilgilerini toplar veya zararlı ek açtırır.
- 5. Zararlı Yazılım (Malware): Tuş vuruşlarını kaydeden, sistemi uzaktan yöneten veya verileri sızdıran kötü amaçlı yazılımlardır; çoğunlukla kullanıcının zararlı bir eki veya indirme bağlantısını açmasıyla bulaşır.
- 6. Oturum Ele Geçirme (Session Hijacking) & MitM: İstemci ile sunucu arasındaki benzersiz Oturum Kimliği (Session ID) XSS veya ağ dinleme yoluyla ele geçirilir; Ortadaki Adam (Man-in-the-Middle) saldırısında saldırgan iki taraf arasına girip trafiği her iki yönde yakalar.
- 7. Parola Saldırıları (Brute-Force & Dictionary): Kaba kuvvet (Brute-Force) rastgele veya isim/meslek tabanlı kombinasyonları dener; sözlük saldırısı (Dictionary) bilinen parolaları şifreli parola dosyalarıyla karşılaştırır. En etkili önlem başarısız denemelerden sonra hesabı kilitleyen Hesap Kilitleme Politikasıdır (Account Lockout Policy).
- 8. Ağ Dinleme (Eavesdropping): Pasif dinlemede ağdaki mesajlar gizlice dinlenir; aktif dinlemede saldırgan dost cihaz kılığına girerek vericileri sorgular (tarama/kurcalama). Pasif dinleme aktif saldırının öncüsüdür; en güçlü savunma veri şifrelemedir.

### Hacker Sınıflandırmaları ve Sızma Testi (Penetration Testing)
- Siyah Şapkalı (Black Hat): Güvenlik protokollerini aşmak için zararlı yazılım yazar; finansal çıkar, casusluk veya veri imhası için izinsiz saldırır.
- Gri Şapkalı (Grey Hat): Sistem sahibinin izni ve bilgisi olmadan açık bulup bildirir ve genellikle düzeltme için ücret talep eder; ödeme alamazsa açığı internette yayınlayabilir. İzinsiz hareket ettiği için yasaya aykırıdır.
- Beyaz Şapkalı (White Hat / Etik Hacker): Mutlaka sistem sahibinin yazılı iznini alarak çalışan, sızma testleri yapan yasal güvenlik uzmanıdır.
- Sızma Testi vs Zafiyet Taraması: Kurumlar önce zafiyet değerlendirmesi yapar ancak otomatik taramalar çok sayıda yanlış pozitif (false positive — gerçekte açık olmayan bulgu) üretir. Sızma testi uzmanı bu zafiyetleri yasal olarak istismar etmeyi deneyerek gerçek riskleri doğrular.
- İstihbarat ve Askerî Siber Operasyonlar: Devletler ve istihbarat birimleri gizli veri toplama ve siber savunma/caydırıcılık için etik ve yetkili siber yeteneklerden yararlanır.

## 2. Siber Saldırılar ve 12 Zararlı Yazılım Türü
- Siber Saldırı Etkileri: Veri, kod veya mantığı değiştiren saldırılar fikri mülkiyet hırsızlığına, tarayıcı istismarına, erişim ihlaline, donanım hırsızlığına, dolandırıcılığa, DoS/DDoS kesintilerine ve web sitesi tahrifatına yol açar.
- Neden Kritiktir?: Ponemon Enstitüsü'nün 2018 çalışmasına göre ortalama veri ihlali maliyeti 3,86 milyon dolardır; bunun ötesinde marka itibarı yıkılır, müşteri sadakati erir, düzenleyici kurum cezaları gelir ve şirketler kapanma riskiyle karşılaşır.

### 12 Zararlı Yazılım (Malware) Türü
- 1. Makro Virüsleri (Macro Viruses): Word ve Excel gibi yaygın uygulamaların başlatma dizisine bağlanarak uygulama açıldığında çalışır ve yayılır.
- 2. Dosya Bulaştırıcılar (File Infectors): Çalıştırılabilir koda bağlanır veya mevcut bir dosyayla benzer adlı .exe kopyası oluşturarak açıldığında çalışır.
- 3. Sistem / Önyükleme Kaydı (MBR) Bulaştırıcıları: Sabit diskin Master Boot Record alanına yerleşip sistem açılır açılmaz belleğe yüklenir.
- 4. Polimorfik Virüsler (Polymorphic Viruses): Mutasyon motoru kullanarak her bulaşmada şifreleme/çözme döngüsünü değiştirir; yüksek entropi (entropy) düzeyi sayesinde güvenlik araçlarınca tespit edilir.
- 5. Gizli Virüsler (Stealth Viruses): Malware tespit yazılımlarının sistem çağrılarını yakalayıp enfekte alanı temiz gösterir; dosya boyutu artışını ve son değişiklik tarihini gizler.
- 6. Truva Atları (Trojans): Kendini kopyalamaz; yararlı bir program gibi görünüp gizli arka kapı (backdoor) ve açık port oluşturur.
- 7. Mantık Bombaları (Logic Bombs): Belirli bir mantıksal koşul, tarih veya saat tetiklenene kadar uygulama içinde uyur.
- 8. Solucanlar (Worms): Konak dosyaya bağlanmadan ağ ve e-posta ekleri üzerinden kendi kendine çoğalır; e-posta sunucularını aşırı yükleyerek hizmet engellemeye yol açar.
- 9. Dropper Yazılımlar: İlk aşamada zararlı kod barındırmadığı için virüs taramalarından kaçabilir; ardından internetten asıl virüs bileşenlerini indirir.
- 10. Fidye Yazılımları (Ransomware): Kriptoviral şantaj ile kurbanın dosyalarını şifreler ve çözme anahtarı karşılığında fidye talep eder.
- 11. Reklam Yazılımları (Adware): Pazarlama amacıyla tarayıcı pencereleri veya ekran çubukları üzerinden reklam gösterir.
- 12. Casus Yazılımlar (Spyware): Genellikle ücretsiz programların yanında gizlice kurulup çevrimiçi/çevrimdışı tüm kullanıcı hareketlerini uzaktaki kişiye aktarır.

### MAC Sahteciliği, ARP Sahteciliği, Rogue DHCP ve DDoS
- MAC Sahteciliği (MAC Spoofing): Ağ cihazının MAC adresinin değiştirilmesidir (basit değişiklik, rastgele üretim, farklı üretici adresi kullanma veya mevcut üreticiyi koruyup otomatik değiştirme). Kablo modemlerde "Clone MAC Address" gibi yasal yönlendirici değişimlerinde kullanıldığı gibi, saldırganların kimlik taklidi yapıp IDS sistemlerinden gizlenmesinde de kullanılır. Koruma: Misafir Wi-Fi'ını ayırmak, ziyaretçileri Ethernet portlarıyla yalnız bırakmamak, IPsec/şifreleme ve güvenlik duvarı/anahtar filtrelemesi kullanmak.
- ARP Sahteciliği (ARP Spoofing): Yerel ağda (LAN) sahte ARP mesajları yayınlayarak meşru sunucunun IP adresini saldırganın MAC adresiyle eşleştirir. Çoklu IP'yi tek MAC'e bağlayarak DoS'a, oturum ID çalarak Session Hijacking'e veya trafiği araya girip değiştirerek MitM saldırısına neden olur. Koruma: ARP spoofing tespit yazılımları, çakışan kaynak adresli paketleri filtreleme, HTTPS/SSH/TLS şifrelemesi ve yalnızca IP güvenine dayalı ilişkilerden kaçınma.
- Sahte (Rogue) DHCP Sunucusu: Ağ yöneticisinin kontrolü dışındaki yetkisiz DHCP sunucusudur; saldırgan tarafından kurulabileceği gibi ağa yanlışlıkla bağlanan DHCP özellikli bir modem veya sanal makine de olabilir. İstemcilere yanlış ağ geçidi (Default Gateway) veya DNS vererek trafiği dinleyebilir ya da ağı internete kapatabilir.
- Rogue DHCP ve İletişim Koruması: IDS imzaları, çok katmanlı anahtarlar (Multilayer Switch) ve güvenilmeyen porttan gelen DHCP mesajlarını düşüren DHCP Snooping kullanılır; ayrıca web bağlantıları için TLS/SSL ve kablosuz ağlar için Wi-Fi şifrelemesi uygulanır.
- DDoS Botnet Mekanizması: Zararlı yazılımla ele geçirilen internete bağlı cihazlar "bot" (zombi) haline gelir; saldırgan bu botnet grubunu uzaktan yönetip aynı anda hedef IP'ye istek yağdırır. Her bot meşru bir internet cihazı olduğu için saldırı trafiğini ayırmak zorlaşır.

## 3. Linux, Kali Mimarisi ve Kurulum Süreci
- Neden Linux?: 1) Açık kaynak kodu sayesinde sistem istenen biçimde uyarlanabilir. 2) İç çalışma yapısı tamamen şeffaftır. 3) Terminal ve betik dilleriyle mikro/makro düzeyde ince taneli (granular) kontrol sunar. 4) Nmap, Metasploit gibi araçlar doğrudan Linux için geliştirilir (Windows sürümleri kısıtlıdır). 5) Web sunucularının yaklaşık üçte ikisi, yönlendiriciler, Android ve iOS temelleri Linux/Unix ekosistemindedir.
- Kali Linux Özellikleri: Mart 2013'te BackTrack Linux'un Debian standartlarına %100 uyumlu biçimde yeniden inşasıyla oluşturulan, Offensive Security tarafından geliştirilen ve 600'den fazla sızma testi/adli bilişim aracı içeren dağıtımdır. Her zaman ücretsiz ve açık kaynaklıdır, FHS standardına uyar, kablosuz paket enjeksiyon yamalı çekirdek kullanır, güvenilir küçük bir ekip tarafından güvenli protokollerle yönetilir, GPG imzalı paket/depolara sahiptir, çoklu dil ve ARMHF/ARMEL donanım desteği sunar.

### Kali Linux Grafiksel (GUI) Kurulum Adımları
    1. Boot Menüsü -> Live (amd64 / forensic mode / encrypted persistence) veya Graphical Install seçilir
    2. Dil, Coğrafi Konum (Ülke) ve Klavye Düzeni seçilir
    3. Ağ Yapılandırması -> Hostname (ör. kali) ve isteğe bağlı Domain Name belirlenir
    4. Kullanıcı Ayarı -> Günlük işlemler için root dışı tam ad ve kullanıcı hesabı tanımlanır
    5. Saat Dilimi ve Disk Bölümleme -> Guided (use entire disk / LVM / encrypted LVM) ve tek bölüm şeması onaylanır
    6. Ağ Yansısı (Network Mirror -> Yes) ve GRUB Önyükleyici (/dev/sda MBR -> Yes) kurulup yeniden başlatılır`;
}

export function buildKaliPart2Content(): string {
  return `## 4. Kali Linux Temelleri ve Bash Komut Satırı
- Masaüstü ve Kipler: Varsayılan masaüstü GNOME'dur (KDE, MATE, LXDE seçenekleri de mevcuttur). Android cihazlar için taşınabilir NetHunter sürümü bulunur. Adli bilişim incelemelerinde hedef diskte parmak/ayak izi bırakmayan Live (Canlı) adli kip kritik öneme sahiptir.
- Terminal ve Kabuk: Masaüstü simgesi veya Ctrl+Alt+T ile açılan terminalde varsayılan kabuk bash'tir. Kullanıcı parolasını değiştirmek için passwd komutu çalıştırılır.

### Temel Gezinme ve Yardım Komutları
- pwd: O an bulunulan çalışma dizinini (/root, /etc vb.) gösterir.
- whoami: Sistemde hangi kullanıcı (ör. root) olarak oturum açıldığını verir.
- cd: Dizin değiştirir (cd /etc). Bir üst dizine çıkmak için "cd ..", iki üst dizine çıkmak için "cd .. ..", doğrudan köke gitmek için "cd /" kullanılır.
- ls ve ls -l: Dizin içeriğini listeler (Windows'taki dir benzeri). "-l" (long listing) anahtarı dosya izinlerini, sahibini, boyutunu ve değişiklik tarihini gösterir.
- Yardım Alma (--help, -h, -?): Linux'ta çok harfli seçeneklerde çift tire (--help), tek harf seçeneklerde tek tire (-h veya -?) kullanılır. Her araç aynı seçeneği desteklemeyebilir; biri çalışmazsa diğeri denenir.

    kali >pwd
    kali >whoami
    kali >cd /etc
    kali >cd .. ..
    kali >ls -l /etc
    kali >aircrack-ng --help
    kali >nmap -h

### Dosya Bulma ve Filtreleme Komutları
- locate: Tüm dosya sisteminde anahtar kelime arar ancak günde bir kez güncellenen veritabanını kullandığından yeni oluşturulan dosyaları hemen göstermeyebilir.
- whereis: İkili (binary) dosyanın yanında varsa kaynak kod ve kılavuz (man) sayfası yolunu da listeler.
- which: Yalnızca $PATH ortam değişkenindeki (/usr/bin, /usr/sbin) çalıştırılabilir dosya yolunu döndürür.
- find: Belirtilen dizinden başlayarak dosya adı, oluşturulma/değişiklik tarihi, sahip, grup, izin ve boyut kriterlerine göre en güçlü aramayı yapar (Sözdizimi: find dizin seçenekler ifade).
- grep: Boru (|) ile aktarılan komut çıktılarında belirli anahtar kelimeleri süzerek zaman kazandırır.

    kali >locate aircrack-ng
    kali >whereis aircrack-ng
    kali >which aircrack-ng
    kali >ps aux | grep apache2

### Dosya/Dizin Düzenleme ve APT Paket Yönetimi
- Dosya Oluşturma: Küçük dosyalar için "cat > dosya_adi" yönlendirmesi (büyük kodlar için vim, emacs, Leafpad, gedit veya kate); boş 0 baytlık dosya veya zaman damgası güncellemesi için "touch yeni_dosya" kullanılır.
- Dizin ve Dosya İşlemleri: "mkdir yeni_dizin" klasör açar; "cp eski /yol/yeni" kopyalar; "mv eski yeni" dosyayı taşır veya yeniden adlandırır; "rm dosya" siler; "rmdir dizin" yalnızca boş dizini siler; "rm -r dizin" dizini tüm içeriğiyle özyinelemeli siler (ev dizininde yanlışlıkla çalıştırılmamalıdır).
- APT Paket Yönetimi: "apt-cache search snort" depoda paket arar; "apt-get install snort" indirip kurar; "apt-get remove snort" yapılandırma dosyalarını koruyarak kaldırır; "apt-get purge snort" yapılandırma dosyaları ve artık gerekmeyen bağımlılıklarla birlikte tamamen siler. "apt-get update" depo paket listesini günceller, "apt-get upgrade" ise sistemdeki tüm kurulu paketleri en son sürüme yükseltir.

    kali >cat > kalilinux
    kali >touch oldfile && mkdir newdirectory
    kali >cp oldfile /root/newdirectory/newfile
    kali >mv newfile newfile2
    kali >rm newfile2 && rmdir newdirectory
    kali >apt-cache search snort
    kali >apt-get install snort
    kali >apt-get remove snort
    kali >apt-get purge snort
    kali >apt-get update && apt-get upgrade

## 5. Ağları Tarama ve Yönetme (IP, MAC, DNS, Wi-Fi & BlueZ)
- Ağ Tarama Amaçları: Hedeflerdeki açık TCP/UDP servislerini bulmak, aradaki filtreleme sistemlerini tanımak, IP yanıtlarından işletim sistemini saptamak ve TCP sıra numarası tahmin edilebilirliğini analiz etmektir.
- Port Tarama vs Zafiyet Tarama & Ters Haritalama: Port tarama belirli portlara paket göndererek çalışan servisleri keşfeder; zafiyet tarama işletim sistemi ve uygulamalardaki zayıf noktaları tespit eder. Ters Haritalama (Inverse Mapping) canlı sistemlere atanmamış IP'leri belirleyerek gerçek hedeflere odaklanmayı sağlar. Bilgi toplama 3 aşamalıdır: Footprinting (ayak izi), Scanning (tarama) ve Enumeration (döküm).
- ifconfig ve iwconfig: ifconfig aktif ağ arayüzlerini yönetir; iwconfig kablosuz adaptörün IP, MAC ve çalışma modu bilgilerini gösterir (aircrack-ng gibi araçlar öncesinde kritiktir).
- Ağ Bilgisi Değiştirme, MAC Spoofing ve DHCP: ifconfig ile arayüze yeni IP, netmask ve broadcast adresi atanabilir. MAC değiştirmek için arayüz down ile kapatılır, hw ether ile yeni MAC verilir ve up ile açılır. Arka planda çalışan dhcpd servisi hangi cihaza hangi IP'nin atandığını logladığı için adli analizde önemlidir; statik IP sonrası yeniden başlatmadan dinamik IP almak için Debian/Kali üzerinde "dhclient <arayüz>" çalıştırılır.
- DNS Keşfi ve Yapılandırma: dig komutu alan adının IP adresini, isim sunucularını ve "dig <alan> mx" ile posta değişim (Mail Exchange) sunucularını çözer. Kullanılan DNS sunucusunu değiştirmek için "/etc/resolv.conf" metin dosyası düzenlenir.

    kali >ifconfig eth0 192.168.181.115 netmask 255.255.0.0 broadcast 192.168.1.255
    kali >ifconfig eth0 down && ifconfig eth0 hw ether 00:11:22:33:44:55 && ifconfig eth0 up
    kali >dhclient eth0
    kali >dig example.com mx

### Wi-Fi Protokolleri, Kablosuz Araçlar ve Bluetooth (BlueZ)
- Wi-Fi Protokolleri: İlk protokol WEP ciddi zayıflıkları nedeniyle kolayca kırılabilir; WPA güvenliği bir miktar artırmıştır; günümüzde kurumsal ağlar dışında çoğu erişim noktası önceden paylaşılan anahtar (PSK) kullanan daha güvenli WPA2PSK kullanır.
- Temel Kablosuz Komutlar: ifconfig (IP/netmask/broadcast, MTU değiştirme, Promiscuous Mode açma/kapama, alias ekleme), iwevent (RTNetlink kablosuz olaylarını gösterme), iwlist (çevredeki AP'leri SSID ve MAC adresleriyle listeleme), iwspy (düğüm bağlantı kalitesini izleme), ifrename (dinamik arayüz adlarını statik kuralla değiştirme), iwgetid (aktif ağın ESSID/NWID bilgisini betiklere uyumlu yazdırma). Ayrıca aircrack-ng paketindeki airmon-ng ve airodump-ng araçları kablosuz taramada kullanılır.
- Bluetooth ve BlueZ Paketi: İki cihaz keşfedilebilir modda eşleşirken (pairing) teknik bilgi, ad, servis listesi ve sınıf bilgisi yayınlayıp link key değişir. Kali'deki yerleşik BlueZ araçları: hciconfig (Bluetooth adaptör yönetimi), hcitool (menzil içi cihaz tarama ve saat/sınıf sorgulama), hcidump (Bluetooth trafiğini koklama), sdptool browse <MACaddress> (cihaz keşif modunda olmasa bile servisleri listeleme) ve l2ping <MACaddress> (cihazın menzilde/aktif olup olmadığını test etme).

    kali >iwlist wlan0 scan
    kali >hciconfig && hcitool scan
    kali >sdptool browse 00:1A:7D:DA:71:13
    kali >l2ping 00:1A:7D:DA:71:13

## 6. Dosya İzinleri, Süreç Yönetimi, OpenSSH ve MySQL
- Kullanıcılar ve Temel İzinler: root her şeye yetkili süper kullanıcıdır; diğer kullanıcılar işlevlerine göre gruplara eklenir. Üç izin seviyesi: r (Okuma — açma/görüntüleme), w (Yazma — düzenleme), x (Çalıştırma — ikili dosya/betik yürütme).
- Sahiplik ve İzin Değiştirme: "chown" kullanıcı sahipliğini, "chgrp" grup sahipliğini devreder. "ls -l" çıktısı sahip, grup ve diğerleri için 3'er karakterlik izin üçlüsü gösterir. Varsayılan izinler dosyalarda 666, dizinlerde 777'dir; yeni indirilen araçlara çalıştırma yetkisi chmod ile verilmelidir.
- Decimal (Sekizlik) vs UGO Yöntemi: Sekizlik sistemde her rwx üçlüsü 0–7 arası tek rakamla (111 ikili = 7) ifade edilir. Sembolik UGO yönteminde u (user), g (group), o (others) hedeflerine "-" (kaldır), "+" (ekle) veya "=" (ata) operatörleri uygulanır (ör. chmod u-w hashcat.hcstat).
- Özel İzinler (SUID, SGID, Sticky Bit): SUID (4 ön eki, chmod 4644) herhangi bir kullanıcının yalnızca o dosyayı çalıştırırken dosya sahibinin yetkisini (ör. /etc/shadow için root) geçici kullanmasını sağlar. SGID (2 ön eki, chmod 2644) dosya sahibinin grup yetkisini verir; paylaşılan dizinlerde yeni dosyaların grup sahipliğini dizin sahibinin grubuna atar. Sticky Bit eski Unix sistemlerinden kalan ve modern Linux'ta büyük ölçüde dikkate alınmayan bir bittir.
- Süreç (Process) Yönetimi: nice değeri -20 (en yüksek öncelik) ile +19 (en düşük öncelik) arasındadır (varsayılan 0). "nice -n -10 /bin/slowprocess" önceliği yükseltir; "renice 20 6996" çalışan PID'nin önceliğini düşürür (yalnızca root negatif değere çekebilir). Sorunlu veya zombi süreçler "kill -sinyal PID" (64 sinyal vardır, varsayılan SIGTERM) ile durdurulur. Arka plandaki işi öne almak için "fg <PID>" kullanılır. Zamanlama için tek seferlik görevlerde "at", periyodik (günlük/haftalık/aylık) görevlerde "crond" tercih edilir.
- OpenSSH ve MySQL Veri İnceleme: Telnet'in güvenli halefi OpenSSH "service ssh start" ile başlatılır; Raspbian kurulu ve kamerası aktif Raspberry Pi cihazına yerel ağ üzerinden "ssh pi@192.168.50.5" ile bağlanılıp "sudo raspi-config" üzerinden kamera açılabilir. Veri tabanı analizinde "service mysql start" ile başlayan MySQL'de sorgular noktalı virgül (;) ile biter; "show databases;", "use mysql;", "select user, host, password from mysql.user;" komutları çalışır (information_schema ve performance_schema yönetimsel veritabanlarıdır). Uzak MySQL bağlantısı "mysql -u root -p 192.168.10.1" ile, tablo okuma ise "SELECT columns FROM table;" ile yapılır.

    kali >chown John /tmp/johnsfile && chgrp security newIDS
    kali >chmod u-w hashcat.hcstat && chmod 4644 dosya && chmod 2644 dosya
    kali >nice -n -10 /bin/slowprocess && renice 20 6996
    kali >service ssh start && ssh pi@192.168.50.5
    kali >service mysql start
    mysql >show databases; use mysql; select user, host, password from mysql.user;
    kali >mysql -u root -p 192.168.10.1`;
}

export function buildKaliPart3Content(): string {
  return `## 7. Siber Güvenlik, CIA Üçlüsü, IoT ve Yedeklilik
- Siber Güvenlik Tanımı: Bilgisayar sistemlerini, ağları ve programları hassas veriyi ele geçirme, değiştirme, yok etme, fidye isteme veya iş süreçlerini aksatma amaçlı dijital saldırılara karşı koruma disiplinidir.

### CIA / AIC Üçlüsü
- Gizlilik (Confidentiality): Veriye erişimin yalnızca yetkili kişilerle sınırlandırılmasıdır. Veri sınıflandırması, güvenlik farkındalığı eğitimleri, hesap/yönlendirme numaraları, veri şifreleme, iki faktörlü kimlik doğrulama (2FA — yazılım token, key fob, biyometri) ve çok kritik bilgilerde bağlantısız (air-gapped) ya da basılı saklama yöntemleri uygulanır.
- Bütünlük (Integrity): Verinin tüm yaşam döngüsü ve iletimi boyunca doğru, tutarlı ve değiştirilmemiş kalmasıdır. Kullanıcı erişim kontrolleri, dosya izinleri, sürüm kontrolü, kriptografik sağlama toplamları (checksum) ve geri yükleme yedekleriyle korunur.
- Erişilebilirlik (Availability): Yetkili kişilerin sistem ve verilere güvenilir biçimde kesintisiz ulaşmasıdır. Düzenli donanım bakımı, çakışmasız işletim sistemi güncellemeleri, yeterli bant genişliği, yüksek erişilebilirlik (HA) kümeleri, RAID, yük devretme (failover), su/yangın korumalı coğrafi yalıtımlı felaket kurtarma sahaları ile proxy ve güvenlik duvarları kullanılır.

### Büyük Veri, IoT Gizliliği, Şifreleme ve Yedeklilik
- Büyük Veri ve IoT Zorlukları: Devasa veri hacmi ve çeşitli kaynaklar maliyeti artırıp denetimi zorlaştırır. IoT dünyasında tek bir cihazdan gelen veri önemsiz görünse de çoklu uç noktadan toplanan parçalı veriler birleştirildiğinde özel yaşam ihlali doğar. Varsayılan zayıf parolalı ve yamasız IoT cihazları "thingbot" ağlarına katılabilir; araştırmacılar Wi-Fi özellikli bir akıllı ampul üzerinden bile ağın ele geçirilebildiğini kanıtlamıştır.
- Şifreleme (Encryption): Düz metni (plaintext) algoritma ve anahtar kullanarak şifreli metne (ciphertext) çevirir; yalnızca çözme anahtarına sahip taraf orijinal metni görebilir. Simetrik yöntem (ör. AES) tek anahtar kullanır ve hızlıdır; asimetrik yöntem (ör. RSA) matematiksel bağlantılı açık ve özel anahtar çiftiyle çalışır.
- Şifrelemenin 4 Temel Faydası (PCI DSS vb.): 1) Gizlilik, 2) Kimlik Doğrulama (Authentication — kaynağın doğrulanması), 3) Bütünlük (Integrity — mesajın değişmemesi), 4) İnkâr Edememe (Nonrepudiation — göndericinin iletiyi yolladığını reddedememesi).
- Yedekleme ve Yedeklilik (Redundancy): Veri yedekliliği tesis dışı manyetik bant (bit-for-bit kopya) ve bulut yedeklemeyle hızlı kurtarma sağlar. Ağ yedekliliği yedek yönlendirici/anahtarlar ve çoklu ISP bağlantısıyla kesintiyi önler; normal çalışma sırasında ISP'ler trafiği paylaşarak Yük Paylaşımı (Load Sharing) yapar.
- Tek Hata Noktasını (SPOF / SPOFF) Önleme: Sistemdeki tek bir kritik bileşenin arızalanmasıyla tüm yapının durmasını önlemek için uçtan uca yedeklilik planlanır.

## 8. Güvenli ve Anonim Kalma: Tor, Proxy, VPN ve IPsec
- İnternet Bizi Nasıl Ele Verir?: Her veri paketi kaynak ve hedef IP adresi taşır; genellikle 15'in altında (bazen 20–30) yönlendirici atlamasından (hop) geçer ve trafiği yakalayanlar kimliği görebilir. "traceroute <hedef>" ile bu yönlendirici rotası incelenebilir. Ayrıca standart e-posta servisleri reklam amaçlı anahtar kelime taraması yapabilir.

### Tor (The Onion Router) Ağı
- Köken ve Yapı: 1990'larda ABD Deniz Araştırma Ofisi (ONR) tarafından geliştirilen ve 2002'de halka açılan Tor, dünya çapında gönüllülerin işlettiği 7.000'den fazla yönlendiriciden oluşan ayrı bir ağ kullanır.
- Çalışma Mantığı: Trafik katman katman şifrelenir ve her atlama (hop) yalnızca bir önceki aktarıcıyı bilir; hedef site yalnızca son çıkış yönlendiricisinin IP'sini görür. Geleneksel internetin yanında yalnızca Tor üzerinden erişilen ".onion" uzantılı Dark Web sitelerine de ulaşılır (hızı sınırlı bant genişliği nedeniyle daha düşüktür; yasal hizmetlerin yanında zararlı içerik riskine karşı dikkatli olunmalıdır).
- Güvenlik Sınırları: Tor Google gibi ticari takiplere karşı etkili olsa da istihbarat birimleri kendi Tor yönlendiricilerini işletebilir ve gelen-giden trafik örüntülerini eşleştiren "trafik korelasyonu" (traffic correlation) ile anonimliği kırabilir.

### Vekil Sunucular (Proxies), proxychains ve VPN
- Proxy ve proxychains: Aracı sunucu kendi IP adresini kullanarak trafiği iletir. İzlemeyi zorlaştırmak için birden fazla vekil zincirlenebilir. Kali'de "proxychains <komut> <argümanlar>" çalıştırılır; IP ve portlar "/etc/proxychains.conf" dosyasının ProxyList bölümüne eklenir.
- Ücretsiz Proxy Tehlikesi: "Bir şey ücretsizse müşteri değil, ürünsün." Ücretsiz proxy'ler IP adresinizi ve gezinme geçmişinizi kaydedip satabilir; ayrıca her vekil veya VPN sahibi kaynak IP'nizi bilir ve yasal zorunluluk halinde paylaşabilir.
- Sanal Özel Ağlar (VPN): Cihaz ile VPN sunucusu arasındaki tüm trafiği şifreleyerek ISP dinlemesini engeller, IP adresini maskeler ve sansür/bölge kısıtlamalarını aşar; ancak mutlak anonimlik garantisi vermez.

    kali >traceroute example.com
    kali >leafpad /etc/proxychains.conf
    kali >proxychains <komut> <argümanlar>

### IPsec (Internet Protocol Security) Mimarisi
- İşlevleri: Uygulama katmanı verisini ve internet yönlendiricilerini şifreler, gerektiğinde şifrelemesiz kimlik doğrulama sağlar ve IPsec tünelleme ile güvenli devreler oluşturur.
- Temel Bileşenler: 1) IKE (Internet Key Exchange): Dinamik anahtar değişimi yapar, Güvenlik İlişkisi (SA) kurar ve MD5/SHA algoritmaları için açık çerçeve sunar. 2) ESP (Encapsulating Security Payload): Veri bütünlüğü, kimlik doğrulama, anti-replay koruması ve veri şifrelemesi sağlar. 3) AH (Authentication Header): Veri bütünlüğü, kimlik doğrulama ve anti-replay sağlar ancak veriyi ŞİFRELEMEZ.
- 6 Adımlı İşleyiş: 1) Paket trafiği güvenlik politikasını tetikler. 2) Faz 1 IKE kimlik doğrulaması Ana Mod (Main Mode — daha yüksek güvenlik) veya Agresif Mod (Aggressive Mode — daha hızlı tünel) ile güvenli kanal kurar. 3) Kanal üzerinden veri şifreleme yöntemi müzakere edilir. 4) Faz 2 IKE anlaşması tamamlanır. 5) Veriler kurulan IPsec SA tüneli üzerinden şifrelenip çözülerek aktarılır. 6) İletişim bitince veya oturum zaman aşımına uğrayınca tünel kapatılır ve anahtarlar imha edilir.

## 9. Kriptografi Temelleri, Veri Güvenliği, Sertifikalar ve Sonuç
- Anahtar Boyutu: Aynı algoritma içinde daha büyük anahtar daha güçlü şifreleme sunar (ör. 256-bit AES, 128-bit AES'ten çok daha dayanıklıdır); ancak farklı algoritmalar kıyaslanırken algoritmanın kendi yapısı da belirleyicidir.

### Simetrik Kriptografi (6 Temel Algoritma)
- Genel Özellik: Gönderici ve alıcı aynı anahtarı paylaşır; çok yüksek hızlıdır ve büyük veri/akış şifrelemesi için uygundur. En büyük zayıflığı anahtarın karşı tarafa güvenli biçimde ulaştırılmasıdır (anahtar değişimi problemi).
- 1. DES: IBM tarafından geliştirilen öncü şemadır; 2000 öncesi LANMAN özetlemelerinde kullanılmıştır ancak zayıflıkları nedeniyle kırılabilir.
- 2. 3DES: DES'in üç kez ardışık uygulanmasıyla güvenliği artırır.
- 3. AES (Advanced Encryption Standard): NIST tarafından geliştirilmiştir; 2001'den beri Rijndael algoritmasını ve 128/196/256-bit anahtarları kullanır. SSL/TLS ve WPA2'nin temel standardıdır.
- 4. RC4: Ronald Rivest tarafından tasarlanan bit/bayt tabanlı akış (stream) şifrelemesidir; WEP ve VoIP sistemlerinde kullanılmıştır.
- 5. Blowfish: Değişken uzunlukta anahtar kullanan, hızlı ve lisanssız açık kaynak algoritmadır.
- 6. Twofish: Blowfish'in gelişmiş halidir; 128/256-bit anahtarlı ve patentsizdir; cryptcat ve OpenPGP içinde yer alır.

### Asimetrik Kriptografi (5 Temel Şema)
- Genel Özellik: Açık ve özel olmak üzere iki farklı anahtar kullanır. Simetrik şifrelemeye göre yaklaşık 1000 kat daha yavaştır; bu yüzden toplu şifreleme yerine anahtar ve sertifika paylaşımında tercih edilir ve anahtar dağıtımı sorununu ortadan kaldırır.
- 1. Diffie-Hellman: Simetrik kriptografinin anahtar değişimi sorununu çözen çığır açıcı anahtar üretme yöntemidir.
- 2. RSA (Rivest-Shamir-Adleman): Çok büyük asal sayıların çarpanlarına ayrılması zorluğuna dayalı çift anahtarlı yöntemdir.
- 3. PKI (Açık Anahtar Altyapısı): Açık ve özel anahtarlarla gizli bilgi alışverişini sağlayan altyapıdır.
- 4. ECC (Eliptik Eğri Kriptografisi): Aynı eliptik eğri üzerindeki iki fonksiyon ilişkisine dayanır; minimum enerji ve işlem gücüyle yüksek güvenlik sunduğu için mobil dünyada yaygınlaşmaktadır.
- 5. PGP (Pretty Good Privacy): E-posta mesajlarının gizliliğini ve bütünlüğünü asimetrik şifreleme ile korur.

### Veri Güvenliği, Dijital Sertifikalar ve Sonuç
- Veri Güvenliği Yöntemleri: Veri tabanları ve sistemlerde yetkisiz erişimi ve veri bozulmasını önlemek için Veri Maskeleme (data masking), Yedekleme, Veri Silme (data erasure), donanım/yazılım/disk Şifreleme ve Kimlik Doğrulama (parola, biyometri vb.) uygulanır.
- Dijital Sertifikalar (X.509): Sertifika Otoritesi (CA) tarafından verilen ve alıcının şifreli mesajın güvenilir bir kaynaktan geldiğini doğrulamasını sağlayan kimlik/açık anahtar belgeleridir; X.509 en yaygın standarttır.
- Sonuç: Hacking temelleri, siber saldırılar, Linux ve Kali kurulumu, komut satırı, ağ/kablosuz/Bluetooth tarama, dosya izinleri/süreçler/SSH/MySQL, CIA ve yedeklilik, Tor/Proxy/VPN/IPsec anonimliği ile kriptografi kavramları bir bütün olarak ele alındı; bu teorik ve pratik altyapının kalıcı ustalığa dönüşmesi düzenli laboratuvar pratiğiyle sağlanır.`;
}
