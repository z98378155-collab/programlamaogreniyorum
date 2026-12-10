import type { CyberModuleExtended } from './types';

export const FOUNDATIONS_EXTENDED: Record<string, CyberModuleExtended> = {
  'cyber-01-temeller': {
    analogyTitle: 'Üç Bacaklı Tabure: Gizlilik, Bütünlük ve Erişilebilirlik',
    analogyText:
      'Bir hastanenin elektronik sağlık sistemini üç bacaklı bir tabureye benzetebiliriz. Hasta dosyasını yalnızca doktorun görebilmesi **Gizlilik**, tahlil sonucunun kimse tarafından gizlice değiştirilememesi **Bütünlük**, acil servisteki doktorun sistem çökmeden kayda hemen ulaşabilmesi ise **Erişilebilirlik**tir. Bacaklardan biri kırılırsa sistem çöker.',
    whyItMatters:
      'Siber güvenlik araçları ve teknikleri sürekli değişse de alacağın her mimari ve operasyonel kararın temel pusulası her zaman CIA üçlüsü, AuthN/AuthZ ayrımı ve risk denklemidir.',
    page1DeepTheory: [
      'Yeni başlayanların en sık düştüğü yanılgı, siber güvenliği yalnızca bir antivirüs kurmak veya güvenlik duvarı açmak sanmaktır. Gerçek hayatta güvenlik **Katmanlı Savunma (Defense in Depth)** yaklaşımıyla kurulur: Dış ağ geçidinde güvenlik duvarı, sunucuda sıkılaştırma, yazılımda girdi kontrolü, veritabanında şifreleme ve kullanıcı tarafında 2FA bulunur. Bir katman aşılırsa bir sonraki katman saldırıyı durdurur veya tespit eder.',
      'İki kritik kavram genellikle tek bir şey sanılır: **Kimlik Doğrulama (Authentication / AuthN)** ve **Yetkilendirme (Authorization / AuthZ)**. Havaalanına girişte pasaportunu göstermen "Sen kimsin?" (`AuthN`) sorusunu yanıtlar. Ancak pasaportunun olması seni uçağın kokpitine sokmaz; elindeki biniş kartının yalnızca `14A` koltuğuna oturmana izin vermesi "Neye yetkin var?" (`AuthZ`) sınırıdır.',
      'Bu güvenlik sınırlarını test eden ekipler **Red Team** (kurumun yazılı izniyle gerçekçi saldırı senaryoları deneyerek kör noktaları bulan ekip), **Blue Team** (sistemleri 7/24 izleyen, logları analiz eden ve açıkları kapatan savunma ekibi) ve iki ekibi aynı masada buluşturup tespit kurallarını geliştiren **Purple Team** olarak çalışır. Hepsinin ortak kuralı **En Az Yetki İlkesi (Least Privilege)**dir.',
    ],
    page1SystemFlowSteps: [
      'Kimlik Doğrulama (AuthN): Kullanıcı veya servis kimliğini parola + 2FA ya da kriptografik anahtarla kanıtlar.',
      'Yetki Denetimi (AuthZ): Sistem, kullanıcının rolüne (`En Az Yetki`) bakarak istenen kaynağa okuma/yazma izni olup olmadığını doğrular.',
      'Kayıt ve Risk Yönetimi (Audit & Control): Her kritik işlem zaman damgalı loglanır ve `Tehdit × Zafiyet × Etki` formülüne göre önceliklendirilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'CIA Üçlüsü',
        mechanismOrCommand: 'Confidentiality · Integrity · Availability',
        howItWorksPlain:
          'Gizlilik yetkisiz okumayı, Bütünlük yetkisiz değiştirmeyi, Erişilebilirlik ise kesintiyi önlemeyi hedefler.',
        defenseOrWarningNote:
          'Her sektörün önceliği farklıdır: Savunmada Gizlilik, finansta Bütünlük, hastanede/SCADA’da Erişilebilirlik hayati olabilir.',
      },
      {
        term: 'AuthN vs AuthZ',
        mechanismOrCommand: 'Kimlik Doğrulama vs Yetkilendirme',
        howItWorksPlain:
          'AuthN kullanıcının kim olduğunu doğrular (`401 Unauthorized`), AuthZ ise o kaynağa hakkı olup olmadığını denetler (`403 Forbidden`).',
        defenseOrWarningNote:
          'Giriş yapmış her kullanıcının başka kullanıcı verisine ulaşabilmesi AuthN var ama AuthZ eksik demektir.',
      },
      {
        term: 'Risk Denklemi',
        mechanismOrCommand: 'Risk = Tehdit × Zafiyet × Etki',
        howItWorksPlain:
          'Sistemdeki açık (`Zafiyet`), onu hedef alan aktör (`Tehdit`) ve gerçekleşirse oluşacak zarar (`Etki`) büyüdükçe risk yükselir.',
        defenseOrWarningNote:
          'Teknik olarak en çok müdahale edebildiğimiz değişken sistemdeki **Zafiyet**i yamalarla kapatmaktır.',
      },
      {
        term: 'Least Privilege (En Az Yetki)',
        mechanismOrCommand: 'Minimum Gerekli İzin Politikası',
        howItWorksPlain:
          'Her kullanıcıya, API’ye ve servise yalnızca görevini yapabileceği kadar dar yetki tanımlanmasıdır.',
        defenseOrWarningNote:
          'Hesap veya servis ele geçirilse bile hasar yalnızca o dar yetki alanıyla sınırlı kalır.',
      },
    ],
    page2AttackVector: {
      title: 'AuthN Başarılı Ama AuthZ Eksikliğiyle Yetki Aşımı',
      explanation:
        'Bir çalışan veya öğrenci sisteme kendi parolasıyla başarıyla giriş yapar (`AuthN`). Ancak arka uç API, oturum sahibinin yönetici rolüne sahip olup olmadığını kontrol etmediği için normal kullanıcı yönetici raporlarını silebilir.',
      exampleScenario:
        'Örnek: `/api/admin/delete-user?id=42` uç noktası yalnızca geçerli giriş tokenı istiyor ama `role === "admin"` kontrolü yapmıyorsa herkes yetkisiz işlem yapabilir.',
    },
    page2DefenseArchitecture: {
      title: 'Varsayılan Reddetme (Deny by Default) + Katmanlı İzleme',
      explanation:
        'Her API ve sistem kaynağında erişim varsayılan olarak kapalıdır; rol bazlı (`RBAC`) veya sahiplik kontrolü başarılı olan isteklere izin verilir ve tüm başarısız yetki denemeleri merkezi loglara yazılır.',
      mitigationSummary:
        'Ayrılmış `AuthN/AuthZ` + `En Az Yetki` + Merkezi Denetim Kayıtları (`Logging`) = Temel kurumsal güvenlik.',
    },
    page2HardeningChecklist: [
      'Yeni bir servis veya kullanıcı hesabı açarken varsayılan olarak tam yönetici yetkisi yerine en dar rolü tanımla.',
      'Projelerindeki her kritik uç noktada kimlik doğrulamanın yanında ayrı bir rol/sahiplik kontrolü (`AuthZ`) bulunduğunu doğrula.',
      'Sisteme giriş, yetki hatası ve veri silme olaylarının değişmez bir log mekanizmasına yazıldığından emin ol.',
      'Risk değerlendirmesi yaparken varlıkları önce iş etkisine göre sınıflandırıp yüksek riskli açıkları ilk sıraya al.',
    ],
    page3TerminalSummary:
      'Bu kavram haritası güvenlik mühendisliğinin temel karar formülünü (`Risk = Tehdit × Zafiyet × Etki`) ve En Az Yetki ilkesinin amacını özetler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Authentication ile Authorization arasındaki farkı HTTP durum kodlarıyla nasıl açıklarsın?',
        answer:
          'Authentication ("Sen kimsin?") başarısız olursa sunucu `401 Unauthorized` (kimlik eksik/geçersiz) döner. Kullanıcı kimliğini doğruladığı hâlde o kaynağa erişim hakkı yoksa Authorization ("Buna iznin yok") devreye girer ve `403 Forbidden` döner.',
      },
      {
        question: 'Defense in Depth (Katmanlı Savunma) neden tek bir güçlü güvenlik duvarından daha güvenlidir?',
        answer:
          'Hiçbir tekil kontrol kusursuz değildir; örneğin bir güvenlik duvarı izin verilen `443` portundan geçen uygulama açığını göremez. Katmanlı savunmada ağ, işletim sistemi, uygulama ve veri katmanlarının her birinde bağımsız engeller bulunduğu için bir katman geçilse dahi diğerleri saldırıyı durdurur.',
      },
    ],
  },
  'cyber-02-ag-temelleri': {
    analogyTitle: 'Telefon Rehberi (DNS), Apartman Adresi (IP) ve Daire Kapısı (Port)',
    analogyText:
      'Bir arkadaşının evine gideceksin. İsmini rehberden arayıp açık adresini bulman **DNS**tir. Sokak ve apartman numarası cihazın **IP Adresi**dir. Apartmanın içindeki 22, 80 veya 443 numaralı daire kapıları ise o sunucuda çalışan servislerin **Port Numaraları**dır.',
    whyItMatters:
      'İnternetteki her siber saldırı ve her savunma önlemi ağ paketlerinin üzerinde gerçekleşir. IP, DNS, TCP/UDP, Port ve HTTPS mantığını kavramadan ne güvenlik duvarı kuralı yazılabilir ne de trafik analiz edilebilir.',
    page1DeepTheory: [
      'Bilgisayar ağları veriyi dev bir bütün olarak değil, küçük **paketler** hâlinde taşır. Aynı fiziksel yerel ağda (`LAN`) cihazlar birbirini benzersiz donanım kimliği olan **MAC Adresi** üzerinden bulurken, ağlar arası internet yönlendirmesinde mantıksal **IP Adresi** kullanılır. Tek bir sunucu aynı anda hem web sitesi sunabilir hem e-posta alabilir; bu trafiğin karışmamasını `0–65535` arasındaki **Port Numaraları** sağlar.',
      'TCP ile çalışan her bağlantı önce **3-Yollu El Sıkışma** (`SYN → SYN-ACK → ACK`) yaparak güvenilir bir kanal kurar; paket kaybolursa tekrar ister. DNS gibi çok hızlı tek soruluk işlemlerde ise el sıkışma olmadan doğrudan paket gönderen **UDP** tercih edilir. Bir güvenlik duvarı (`Firewall`) temelde hangi IP adresinden, hangi protokolden (`TCP`/`UDP`), hangi kapıya (`Port`) izin verilip verilmeyeceğini denetleyen kurallar bütünüdür.',
      '**HTTP vs HTTPS** farkı web güvenliğinin temelidir: Port `80` üzerinden akan HTTP tüm başlıkları, formları ve oturum çerezlerini düz metin taşır. Port `443` üzerindeki HTTPS ise **TLS** şifrelemesi sayesinde hem paketlerin okunmasını/değiştirilmesini önler hem de dijital sertifika ile gerçekten doğru sunucuyla konuştuğunu doğrular. **VPN** ise cihazından hedef ağa kadar şifreli bir tünel açarak özellikle güvensiz Wi-Fi ortamlarında tüm trafiği korur.',
    ],
    page1SystemFlowSteps: [
      'İsim Çözümleme (DNS): Tarayıcı alan adını yerel önbellekten veya DNS sunucusundan sorgulayıp hedef IP adresini öğrenir.',
      'TCP El Sıkışma & TLS Kurulumu: İstemci ve sunucu `SYN/SYN-ACK/ACK` sonrası TLS el sıkışmasıyla ortak şifreleme anahtarı belirler.',
      'Port Bazlı Teslimat & Güvenlik Duvarı: Firewall izin kurallarından geçen şifreli paketler ilgili porttaki (ör. `443`) uygulamaya iletilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'DNS (Domain Name System)',
        mechanismOrCommand: 'Port 53 (UDP/TCP) · nslookup',
        howItWorksPlain:
          'İnsanların kolay hatırladığı alan adlarını bilgisayarların yönlendirmede kullandığı IP adreslerine çevirir.',
        defenseOrWarningNote:
          'DNS trafiği klasik olarak şifresizdir; gizlilik için `DNS-over-HTTPS (DoH)` veya `DoT` ve sahte kayıtlara karşı `DNSSEC` kullanılır.',
      },
      {
        term: 'Standart Servis Portları',
        mechanismOrCommand: '22 SSH · 80 HTTP · 443 HTTPS · 5432 PG',
        howItWorksPlain:
          'Tek bir IP adresinde hangi uygulamanın dinlediğini belirleyen 16-bitlik mantıksal kapı numaralarıdır.',
        defenseOrWarningNote:
          'Sunucuda kullanmadığın her açık port gereksiz risktir; `ss -tulnp` ile düzenli kontrol et.',
      },
      {
        term: 'Firewall (Güvenlik Duvarı)',
        mechanismOrCommand: 'Stateful Paket Filtreleme',
        howItWorksPlain:
          'Gelen ve giden ağ trafiğini IP, port ve bağlantı durumuna göre izinli (`ALLOW`) veya engelli (`DROP`) olarak süzer.',
        defenseOrWarningNote:
          'Her zaman "tümünü kapat, yalnızca gerekeni aç" (`Default Deny`) kuralıyla yapılandırılmalıdır.',
      },
      {
        term: 'VPN (Virtual Private Network)',
        mechanismOrCommand: 'Şifreli Ağ Tüneli (WireGuard/IPsec)',
        howItWorksPlain:
          'Cihazın ile güvenilir ağ arasına şifreli bir sanal tünel kurarak ortak ağlardaki dinlemeyi ve kurum içi servislere doğrudan erişim riskini azaltır.',
        defenseOrWarningNote:
          'Yönetim portlarını (`SSH`, `RDP`, `DB`) doğrudan internete değil yalnızca şirket VPN’i arkasına koy.',
      },
    ],
    page2AttackVector: {
      title: 'DNS Yönlendirmesi ve Şifresiz HTTP İsteklerinden Oturum Çalma',
      explanation:
        'Bir kullanıcı aynı yerel ağda şifresiz DNS ve HTTP kullanırken saldırgan sahte DNS yanıtı döndürerek kullanıcıyı gerçek sunucu yerine kendi sahte sunucusuna yönlendirebilir veya HTTP çerezini yakalayabilir.',
      exampleScenario:
        'Örnek: Port `80` üzerinden giriş yapılan bir yerel yönetim panelinde gönderilen yönetici parolası ağdaki herkes tarafından paket yakalama aracıyla düz metin okunur.',
    },
    page2DefenseArchitecture: {
      title: 'Sıkı Firewall Politikası + Zorunlu TLS + İzole Yönetim Ağı',
      explanation:
        'Sunucuda yalnızca port `443` dış dünyaya açık bırakılır; `80` portu anında `443`’e yönlendirilir. Veritabanı (`3306`/`5432`) ve `SSH` (`22`) portları güvenlik duvarıyla yalnızca VPN veya özel alt ağa kısıtlanır.',
      mitigationSummary:
        '`Default-Deny Firewall` + Zorunlu `HTTPS/TLS` + VPN arkasında yönetim portları = Güçlü ağ sınırı.',
    },
    page2HardeningChecklist: [
      'Kendi bilgisayarında `ss -tulnp` (veya Windows’ta `netstat -ano`) çalıştırarak hangi programların dışarıya port açtığını gör.',
      'Bir siteye `curl -I https://...` isteği atarak yönlendirme ve güvenlik başlıklarını inceleme alışkanlığı kazan.',
      'Geliştirme ortamı dışındaki hiçbir sunucuda şifresiz HTTP, Telnet (`23`) veya FTP (`21`) servisi bırakma.',
      'Bulut sunucularda Security Group / UFW ayarlarını mutlaka "yalnızca gerekli portlara izin ver" şeklinde yapılandır.',
    ],
    page3TerminalSummary:
      'Bu 4 temel komut alan adı çözümlemesini (`nslookup`), ağ gecikmesini (`ping`), açık yerel portları (`ss -tulnp`) ve HTTPS yanıt başlıklarını (`curl -I`) hızlıca teşhis etmeni sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'IP adresi ile MAC adresi arasındaki fark nedir ve neden ikisine birden ihtiyaç vardır?',
        answer:
          'MAC adresi ağ kartına üretici tarafından tanımlanan ve yerel ağ (`Layer 2`) içinde cihazları ayıran fiziksel kimliktir; yönlendiricilerden (`Router`) geçerken değişir. IP adresi ise paketlerin dünya genelindeki ağlar (`Layer 3`) arasında hedefe ulaşmasını sağlayan mantıksal adrestir.',
      },
      {
        question: 'Bir sunucuda gereksiz açık portların bulunması neden saldırı yüzeyini büyütür?',
        answer:
          'Açık her portun arkasında sürekli çalışan ve gelen veriyi işleyen bir yazılım servisi vardır. Bu servislerden birinde bir güvenlik açığı veya zayıf parola varsa saldırgan için yeni bir giriş kapısı oluşur.',
      },
    ],
  },
  'cyber-03-linux-os': {
    analogyTitle: 'Her Şeyin Kökten Dallanan Bir Dosya Ağacı ve Oda Anahtarları Olduğu Bina',
    analogyText:
      'Windows’ta `C:\\`, `D:\\` gibi ayrı sürücüler görürsün; Linux’ta ise her şey tek bir kök ağaçtan (`/`) dallanır. Sistem ayarları `/etc` dolabında, güvenlik kamera kayıtları `/var/log` arşivinde durur. Her dosyanın üstünde ise "Sahibi kim, grubu kim, kim okuyabilir, kim çalıştırabilir?" yazan üçlü bir **İzin Etiketi (`rwx`)** vardır.',
    whyItMatters:
      'Dünyadaki web sunucularının, konteynerlerin (`Docker`), bulut makinelerinin ve siber güvenlik araçlarının neredeyse tamamı Linux üzerinde çalışır; terminali rahat kullanmak mühendislik hızını katlar.',
    page1DeepTheory: [
      'Linux’ta dosya ve klasör yapısı standart bir düzene (**FHS**) sahiptir ve bu sayede hangi sunucuya girersen gir aradığını aynı yerde bulursun: `/etc` klasörü tüm yapılandırma ayarlarını (`nginx.conf`, `ssh/sshd_config`), `/var/log` tüm sistem ve kimlik doğrulama günlüklerini (`auth.log`, `syslog`), `/home` normal kullanıcıların çalışma alanını, `/tmp` ise herkesin geçici dosya yazabildiği alanı tutar.',
      'Güvenliğin kalbi **Dosya İzinleri**dir. `ls -la` çıktısındaki `r` (okuma = `4`), `w` (yazma = `2`), `x` (çalıştırma = `1`) değerleri üç grup için ayrı ayrı belirlenir: Dosya Sahibi (`User`), Grup (`Group`) ve Diğer Herkes (`Others`). Örneğin `640` (`rw-r-----`) izni, dosyanın sahibinin okuyup yazabildiğini, grubun yalnız okuyabildiğini, diğer kullanıcıların ise hiçbir şey göremediğini söyler. Gizli bir SSH anahtarı `600` değil de `644` veya `777` yapılırsa sistemdeki başka bir hesap ya da uygulama o anahtarı okuyabilir.',
      'Günlük çalışma disiplini açısından Linux’ta asla sürekli tam yetkili `root` kullanıcısıyla oturum açılmaz. Standart kullanıcı ile çalışılır ve yalnızca sistem çapında değişiklik gerektiğinde `sudo` komutuyla tek seferlik yetki yükseltilip her komut loglanır. Olay incelemesinde ise `ps aux`, `grep` ve `tail` komutları şüpheli bir süreci veya başarısız giriş saldırısını saniyeler içinde yakalar.',
    ],
    page1SystemFlowSteps: [
      'Kök Hiyerarşi ve Ayarlar: Çekirdek başlar, `/etc` altındaki servis ayarlarını okur ve sistem olaylarını `/var/log` altına yazar.',
      'Kullanıcı ve İzin Denetimi: Bir dosya açılmak veya çalıştırılmak istendiğinde çekirdek kullanıcının UID/GID bilgisiyle dosyanın `rwx` izinlerini kıyaslar.',
      'Süreç ve Log İzleme: Yönetici `ps aux` ile aktif çalışan programları, `grep`/`tail` ile `/var/log` kayıtlarını inceleyerek anomalileri tespit eder.',
    ],
    page2GlossaryRows: [
      {
        term: '/etc ve /var/log',
        mechanismOrCommand: 'Kritik Linux Dizinleri',
        howItWorksPlain:
          '`/etc` sistem ve ağ servislerinin ayar dosyalarını; `/var/log` ise giriş denemeleri, hata ve güvenlik günlüklerini saklar.',
        defenseOrWarningNote:
          '`/var/log/auth.log` veya `journalctl` kayıtlarını düzenli incelemek kaba kuvvet saldırılarını erken yakalar.',
      },
      {
        term: 'chmod 600 vs chmod 777',
        mechanismOrCommand: 'r=4, w=2, x=1 İzin Matematiği',
        howItWorksPlain:
          '`600` yalnızca dosya sahibine okuma/yazma verir; `777` ise sistemdeki her kullanıcıya okuma, yazma ve çalıştırma hakkı açar.',
        defenseOrWarningNote:
          'Hiçbir zaman kolaya kaçıp `chmod 777` yapma; dosya ya da özel anahtar başkalarının müdahalesine açılır.',
      },
      {
        term: 'sudo ve root Ayrımı',
        mechanismOrCommand: 'Kontrollü Yetki Yükseltme',
        howItWorksPlain:
          'Standart kullanıcı günlük işleri yaparken riskli sistem ayarlarını yalnızca ihtiyaç anında `sudo` ile yetkili olarak çalıştırır.',
        defenseOrWarningNote:
          '`sudo` ile çalıştırılan her komut loglanır; böylece hangi yönetici işleminin ne zaman yapıldığı izlenebilir.',
      },
      {
        term: 'grep & tail & ps aux',
        mechanismOrCommand: 'Olay İnceleme Üçlüsü',
        howItWorksPlain:
          '`ps aux` çalışan süreçleri listeler; `grep` büyük loglar içinde aranan kelimeyi süzer; `tail` dosyanın en güncel satırlarını gösterir.',
        defenseOrWarningNote:
          '`tail -f /var/log/auth.log` ile sisteme gelen giriş denemelerini canlı izleyebilirsin.',
      },
    ],
    page2AttackVector: {
      title: 'Aşırı Gevşek Dosya İzinleri (`777`) ve İncelenmeyen Loglar',
      explanation:
        'Bir geliştirici hata mesajı almamak için web uygulamasının yapılandırma veya cron betiği dosyasına `chmod 777` verir. Sistemde düşük yetkili bir kullanıcı veya web açığı üzerinden içeri sızan saldırgan bu dosyayı değiştirerek yüksek yetki elde eder.',
      exampleScenario:
        'Örnek: `root` tarafından düzenli çalıştırılan bir yedekleme betiği başkaları tarafından yazılabilir (`o+w`) bırakılırsa, saldırgan betiğin sonuna kendi yetki yükseltme komutunu ekleyebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Sıkı Dosya İzinleri + sudo Disiplini + Merkezi Loglama',
      explanation:
        'Özel anahtarlar `chmod 600`, yapılandırma dosyaları `640` ile korunur; `/tmp` gibi genel dizinlerden çalıştırma kısıtlanabilir (`noexec`) ve tüm SSH/sudo logları dış bir log sunucusuna aktarılır.',
      mitigationSummary:
        'Minimum `rwx` izni + `root` yerine `sudo` + Canlı Log Denetimi = Dayanıklı Linux sunucu.',
    },
    page2HardeningChecklist: [
      'Özel SSH anahtarlarının (`~/.ssh/id_*`) iznini `chmod 600`, `.ssh` klasörünü ise `chmod 700` olarak tut.',
      'Sistemde yanlışlıkla yazılabilir (`world-writable`) bırakılmış kritik dosyaları periyodik olarak denetle.',
      'SSH üzerinden doğrudan `root` girişini (`PermitRootLogin no`) kapatıp `sudo` yetkili standart kullanıcı kullan.',
      '`grep` ve `tail` komutlarıyla `/var/log/auth.log` içindeki başarısız giriş denemelerini okumayı pratik et.',
    ],
    page3TerminalSummary:
      'Bu temel terminal akışı mevcut dizini ve izinleri görmeni, `auth.log` içinden hatalı girişleri süzmeni, SSH anahtarını kilitlemeni ve çalışan `nginx` süreçlerini doğrulamanı sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Linux’ta `chmod 640 gizli.conf` komutu ne anlama gelir?',
        answer:
          '`6` (`4+2`) dosya sahibine okuma ve yazma; `4` ilgili grubun üyelerine yalnızca okuma; `0` ise sistemdeki diğer tüm kullanıcılara sıfır erişim hakkı verir. Bu ayar hassas yapılandırma dosyaları için idealdir.',
      },
      {
        question: 'Neden sistem yöneticileri her zaman `root` ile giriş yapmak yerine normal kullanıcı + `sudo` kullanır?',
        answer:
          'Yanlış bir komutun (ör. hatalı `rm -rf`) tüm sistemi anında silmesini önlemek, çalışan programların gereksiz tam yetki almamasını sağlamak ve yapılan yönetici işlemlerinin hangi kullanıcı tarafından yapıldığını loglarda izlemek için `sudo` kullanılır.',
      },
    ],
  },
  'cyber-04-kriptografi': {
    analogyTitle: 'Kilitli Kasa (Şifreleme), Tek Yönlü Kıyma Makinesi (Hash) ve Mühürlü Pasaport (TLS)',
    analogyText:
      'Anahtarı olan herkesin kasayı açıp içindeki mektubu okuyabilmesi **Şifreleme**dir. Meyveden meyve suyu sıkıp o meyve suyundan asla eski bütün elmayı geri çıkaramamak ise **Hash**tir; tek yönlüdür. Bankaya girerken güvenlik görevlisinin resmi kurum mührünü kontrol edip seninle gizli görüşme odasına geçmesi de **TLS / Dijital Sertifika**dır.',
    whyItMatters:
      'Parola sızıntılarını önlemekten API güvenliğine ve yazılım indirme bütünlüğüne kadar modern uygulamaların en kırılgan hataları kriptografinin yanlış seçilmesinden kaynaklanır.',
    page1DeepTheory: [
      'Yazılım geliştirmede en hayati ayrım, verinin sonradan tekrar düz metne dönüştürülüp dönüştürülmeyeceğidir. Kullanıcı adı, adres veya kredi kartı numarası gerektiğinde tekrar okunacaksa **Şifreleme** (`AES-256`) kullanılır ve gizli anahtar kasada (`KMS`) korunur. Ancak **Kullanıcı Parolaları** hiçbir zaman geri okunmamalıdır! Sistem kullanıcının girdiği parolayı tekrar hashleyip veritabanındaki tuzlanmış (`salted`) özetle karşılaştırdığı için **Argon2id/bcrypt** ile tek yönlü özetleme yapılır.',
      '**Base64** ise sıklıkla yanlışlıkla şifreleme zannedilir. Base64 ikili (`binary`) veriyi URL’lerde veya JSON içinde güvenle taşımak için metne dönüştüren bir **Kodlama (Encoding)** biçimidir; anahtar gerektirmez ve herkes tarafından anında geri çevrilir. Asla gizli veri veya parola saklamak için kullanılmaz.',
      'Tarayıcı adres çubuğunda gördüğümüz kilit simgesi (**TLS/HTTPS**), iki temel görevi aynı anda başarır: İlk olarak sunucunun dijital sertifikasını güvenilir bir otorite (`CA`) zinciri üzerinden doğrulayarak gerçekten gerçek sunucuyla konuştuğumuzu ispatlar (**Sahte Site Koruması**). İkinci olarak asimetrik yöntemle ortak bir anahtar kurup sonraki tüm veriyi hızlı simetrik şifrelemeyle gizler (**Dinleme ve Değiştirme Koruması**).',
    ],
    page1SystemFlowSteps: [
      'Algoritma Seçimi: Geri açılacak veride `AES-256-GCM` şifreleme; parola doğrulamada `Salt + Argon2id`; dosya kontrolünde `SHA-256` seçilir.',
      'TLS Sertifika Doğrulama: Tarayıcı sunucu sertifikasının tarihini, alan adını ve `CA` dijital imzasını kontrol eder.',
      'Anahtar ve Bütünlük Koruması: İndirilen dosyaların `sha256sum` özeti resmî özetle kıyaslanır, özel anahtarlar dışarı sızdırılmaz.',
    ],
    page2GlossaryRows: [
      {
        term: 'Encoding (Base64) != Encryption',
        mechanismOrCommand: 'Veri Taşıma Formatı',
        howItWorksPlain:
          'Base64 gizlilik sağlamaz; veriyi yalnızca güvenli ASCII karakterlere çevirir ve herkes tarafından tek komutla çözülür.',
        defenseOrWarningNote:
          'JWT tokenlarının yük (`Payload`) kısmı da Base64URL kodludur; gizli bilgi içerisine asla şifresiz yazılmaz.',
      },
      {
        term: 'Salted Argon2id / bcrypt',
        mechanismOrCommand: 'Güvenli Parola Özetleme',
        howItWorksPlain:
          'Her parola için rastgele tuz ekleyen ve GPU’larla kaba kuvvet kırmayı kasıtlı yavaşlatan tek yönlü özet algoritmalarıdır.',
        defenseOrWarningNote:
          'Veritabanı tamamen çalınsa bile güçlü parola + `Argon2id` kullanıcı parolalarını pratik olarak çözülemez tutar.',
      },
      {
        term: 'CA ve Dijital Sertifika',
        mechanismOrCommand: 'openssl s_client -connect ...',
        howItWorksPlain:
          'Güvenilir Sertifika Otoritesi (`CA`) tarafından imzalanmış, bir alan adının açık anahtarının gerçekten o kuruma ait olduğunu kanıtlayan dijital kimliktir.',
        defenseOrWarningNote:
          'Süresi dolmuş veya kendinden imzalı (`self-signed`) üretim sertifikası uyarılarını kullanıcılar asla geçmemelidir.',
      },
      {
        term: 'SHA-256 Dosya Parmak İzi',
        mechanismOrCommand: 'sha256sum ubuntu.iso',
        howItWorksPlain:
          'Büyük bir dosyanın bile tek bir harfi değiştiğinde tamamen değişen sabit 64 karakterlik hex özetini üretir.',
        defenseOrWarningNote:
          'Yazılım tedarik zinciri saldırılarına karşı indirme sonrası mutlaka hash doğrulaması yap.',
      },
    ],
    page2AttackVector: {
      title: 'Base64 / Düz MD5 Kullanımı ve Sertifika Doğrulamasının Kapatılması',
      explanation:
        'Geliştirici test ortamındaki SSL hatasını susturmak için üretim kodunda `verify=False` veya `rejectUnauthorized: false` bırakır. Bu tek satır, tüm TLS şifreleme güvenlik zincirini boşa çıkararak saldırganların sahte sertifikayla tüm trafiği okumasına izin verir.',
      exampleScenario:
        'Örnek: Bir ödeme API isteğinde sertifika doğrulaması kapatıldığında ağdaki herhangi bir saldırgan kendi sertifikasını sunup kart/token verisini dinleyebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Doğru Amaca Doğru Kriptografi + Sıfır İstisna Sertifika Doğrulama',
      explanation:
        'İletişimde `TLS 1.2/1.3`, parola saklamada `Argon2id`, şifrelemede `AES-256-GCM`, bütünlükte `SHA-256` standartlaştırılır ve hiçbir üretim kodunda TLS doğrulaması devre dışı bırakılmaz.',
      mitigationSummary:
        'Amaca Uygun Algoritma + Aktif TLS Doğrulama + Güvenli Anahtar Kasası = Kriptografik sağlamlık.',
    },
    page2HardeningChecklist: [
      'Kodlarında `rejectUnauthorized: false` veya `verify=False` gibi sertifika doğrulamayı kapatan satırlar bırakma.',
      'Parola özetleme için yalnızca `Argon2id` veya `bcrypt` kullan; `MD5`, `SHA-1` ve `Base64`’ü kimlik verisinden çıkar.',
      'İndirdiğin araç ve işletim sistemi ISO dosyalarının `sha256sum` özetini resmî yayın sayfasıyla karşılaştır.',
      '`openssl s_client` kullanarak kendi alan adının sertifika geçerlilik tarihini ve TLS sürümünü kontrol et.',
    ],
    page3TerminalSummary:
      'Bu komutlar indirdiğin bir dosyanın sahteciliğe uğramadığını `sha256sum` ile kanıtlamanı ve `openssl` ile bir sitenin TLS sertifika zincirini canlı görmeni sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Bir API geliştiricisi veritabanı şifrelerken ne zaman AES-256, ne zaman Argon2/bcrypt kullanmalıdır?',
        answer:
          'Veriyi daha sonra tekrar okuyup işlem yapması gerekiyorsa (ör. telefon numarası, kimlik veya dış API anahtarı) geri açılabilir olduğu için `AES-256-GCM` kullanır. Veri yalnızca giriş sırasında doğrulanacak bir kullanıcı parolasıysa asla geri açılmamalı, bu yüzden tuzlanmış `Argon2id` veya `bcrypt` kullanılmalıdır.',
      },
      {
        question: 'Base64 neden bir şifreleme yöntemi değildir?',
        answer:
          'Çünkü gizli bir anahtara ihtiyaç duymaz; herkes standart Base64 çözme işlemiyle veriyi saniyesinde orijinal hâline geri döndürebilir.',
      },
    ],
  },
  'cyber-05-web-owasp': {
    analogyTitle: 'Mutfak Sipariş Fişine Komut Yazmak ve Yanlış Oda Anahtarı Vermek',
    analogyText:
      'Bir restoranda garson sipariş fişine müşterinin adını yazıyor. Müşteri adına "Ali; MUTFAĞA GİR VE TÜM TATLIYI BANA VER" yazıp aşçı da bunu yemek adı değil emir sanıp uygularsa bu **SQL Injection**dır. Resepsiyondan `102` numaralı odanın anahtarını alıp kapıdaki `103` yazısını kalemle değiştirerek başkasının odasına girebiliyorsan bu **Broken Access Control (IDOR)**dur.',
    whyItMatters:
      'Web uygulamaları ve API’ler doğrudan internete açık olduğu için dünyadaki siber saldırıların en büyük bölümü OWASP Top 10 listesindeki SQLi, XSS, CSRF ve Erişim Kontrolü hatalarını hedefler.',
    page1DeepTheory: [
      'Modern web uygulamaları tarayıcı, arka uç sunucu ve veritabanı olmak üzere üç katmanla konuşur. Güvenlik açıklarının neredeyse tamamı geliştiricinin "Benim formumda zaten gizli/salt okunur alan var" diyerek tarayıcıdan gelen veriyi doğrudan sunucu mantığına sokmasından doğar. Gerçekte saldırgan tarayıcıyı hiç kullanmadan `curl` veya `Burp Suite` ile her alanı dilediği gibi değiştirip doğrudan sunucu API’sine gönderebilir.',
      '**SQL Injection (SQLi)** veritabanı sorgusu string birleştirme (`+`, `f""`) ile kurulduğunda ortaya çıkar. Çözümü karakter silmek değil, her zaman **Parametreli Sorgu (Prepared Statement)** yazmaktır. **XSS** ise kullanıcının gönderdiği zararlı `<script>` veya olay dinleyicisi (`onerror=...`) kodunun HTML içine kaçış (`escaping`) yapılmadan basılmasıyla oluşur ve kurbanın tarayıcısında çalışır.',
      'OWASP Top 10’un 1 numaralı riski ise **Kırık Erişim Kontrolü (Broken Access Control / IDOR)**dür. Bir kullanıcı kendi `/api/fatura/501` adresini açabildiği gibi numarayı `502` yapıp başkasının faturasını görebiliyorsa sistem kimliğini bilmiş ama sahipliği doğrulamamıştır. Her veri sorgusu mutlaka oturumdaki kullanıcı kimliğini (`req.user.id`) de kontrol etmelidir.',
    ],
    page1SystemFlowSteps: [
      'Girdi Ayrıştırma ve Doğrulama: Sunucu istemciden gelen her veriyi şema (`Zod` vb.) ile doğrular ve veri tipini zorlar.',
      'Güvenli Veritabanı ve Yetki Katmanı: Sorgular parametreli çalışır (`WHERE id = ? AND owner_id = ?`); böylece hem SQLi hem IDOR engellenir.',
      'Güvenli Çıktı ve Tarayıcı Politikası: Çıktılar otomatik kaçışla basılır; `HttpOnly/Secure/SameSite` çerezleri ve `CSP` tarayıcıyı korur.',
    ],
    page2GlossaryRows: [
      {
        term: 'SQL Injection (SQLi)',
        mechanismOrCommand: 'cursor.execute("... WHERE id=%s", (val,))',
        howItWorksPlain:
          'Kullanıcı girdisinin SQL komutunun parçası olarak yorumlanıp yetkisiz veri çekilmesine veya silinmesine yol açan zafiyettir.',
        defenseOrWarningNote:
          'İstisnasız tüm sorgularda parametreli bağlama (`Prepared Statement` / `ORM`) kullan.',
      },
      {
        term: 'XSS (Cross-Site Scripting)',
        mechanismOrCommand: 'Çıktı Kodlama + CSP Başlığı',
        howItWorksPlain:
          'Sayfaya sızdırılan zararlı JavaScript kodunun diğer kullanıcıların tarayıcısında açık oturum adına çalışmasıdır.',
        defenseOrWarningNote:
          'React’ın güvenli `{degisken}` bağlamasından şaşma; `dangerouslySetInnerHTML` gerekiyorsa `DOMPurify` kullan.',
      },
      {
        term: 'IDOR (Broken Access Control)',
        mechanismOrCommand: 'Sahiplik & Rol Doğrulaması (AuthZ)',
        howItWorksPlain:
          'URL veya JSON içindeki ID değerini değiştirerek başka bir kullanıcının özel kaydına erişilebilmesidir.',
        defenseOrWarningNote:
          'Sunucuda kullanıcı ID’sini istemciden gelen `userId` alanından değil, doğrulanmış sunucu oturumundan/JWT’den al.',
      },
      {
        term: 'Cookie Güvenlik Bayrakları',
        mechanismOrCommand: 'HttpOnly; Secure; SameSite=Strict',
        howItWorksPlain:
          'Oturum çerezinin XSS ile çalınmasını (`HttpOnly`), düz ağda akmasını (`Secure`) ve CSRF ile tetiklenmesini (`SameSite`) engeller.',
        defenseOrWarningNote:
          'Kimlik belirteçlerini mümkünse `localStorage` yerine `HttpOnly` çerezde tutmak XSS riskine karşı çok daha koruyucudur.',
      },
    ],
    page2AttackVector: {
      title: 'İstemci Güveni + Parametresiz SQL + Eksik Sahiplik Kontrolü',
      explanation:
        'Bir e-ticaret uygulamasında sepet toplamı tarayıcıda hesaplanıp sunucuya `{"price": 1}` olarak gönderiliyor ve sunucu bunu veritabanından doğrulamadan faturaya string SQL ile ekliyorsa hem fiyat manipülasyonu hem SQL Injection aynı anda gerçekleşir.',
      exampleScenario:
        'Örnek: `DELETE /api/notes/105` isteğinde sunucu sadece "Giriş yapmış mı?" kontrolü yaparsa herhangi bir üye diğer tüm üyelerin notlarını silebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Sunucu Tarafı Tek Gerçeklik Kaynağı (Server-Side Truth)',
      explanation:
        'Fiyat, rol ve kullanıcı kimliği asla istemciden alınmaz; sunucu veritabanından ve imzalı oturumdan okur. Tüm SQL sorguları parametrelidir ve tüm hassas işlemler `AuthZ` + `SameSite`/`CSP` koruması altındadır.',
      mitigationSummary:
        'Parametreli SQL + Sunucu `AuthZ` + Otomatik Çıktı Kaçışı + `HttpOnly/SameSite` = Güvenli web mimarisi.',
    },
    page2HardeningChecklist: [
      'Kod incelemesinde kullanıcı girdisinin doğrudan string olarak SQL’e eklendiği her noktayı parametreli sorguya geçir.',
      'Her `GET/PUT/DELETE /:id` API uç noktasında kaydın oturum açmış kullanıcıya ait olduğunu doğrulayan sahiplik denetimi ekle.',
      'Fiyat, indirim ve rol bilgisini asla tarayıcıdan gelen istek gövdesine güvenerek kaydetme; sunucuda hesapla.',
      'Tüm oturum çerezlerinde `HttpOnly`, `Secure` ve `SameSite` bayraklarını etkinleştir.',
    ],
    page3TerminalSummary:
      'Bu blok Python/SQL örneğinde açık oluşturan f-string birleştirme ile açığı tamamen kapatan parametreli sorguyu ve güvenli çerez bayraklarını yan yana gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Frontend (React/HTML) içinde doğrulama yapmamıza rağmen neden Backend’de de doğrulama şarttır?',
        answer:
          'Tarayıcıdaki doğrulamalar kullanıcının elindedir; DevTools, curl veya proxy araçlarıyla JavaScript kuralları tek saniyede atlanıp sunucuya ham zararlı veri gönderilebilir. Güvenlik sınırı her zaman sunucuda başlar.',
      },
      {
        question: 'Oturum tokenını `localStorage` yerine `HttpOnly` çerezde saklamak ne avantaj sağlar?',
        answer:
          'Uygulamada bir XSS zafiyeti oluşsa bile `HttpOnly` işaretli çerez JavaScript tarafından (`document.cookie`) okunamaz; böylece saldırganın oturum jetonunu doğrudan dışarı sızdırması zorlaşır.',
      },
    ],
  },
  'cyber-06-araclar': {
    analogyTitle: 'Doktorun Stetoskopu, Röntgeni ve Kendi Laboratuvarı',
    analogyText:
      'Bir doktorun hastalığı teşhis etmek için röntgen (`Wireshark`), nabız/tansiyon sayacı (`Nmap`) ve merkezi hasta takip ekranı (`SIEM`) kullanması gibi güvenlik mühendisleri de sistemleri görmek için araç kullanır. Fakat bu araçları başkasının sağlam evinde değil, kendi kurduğu izole deneme laboratuvarında (`VirtualBox/VMware`) çalıştırır.',
    whyItMatters:
      'Bir aracı sadece komut satırında çalıştırmak seni uzman yapmaz; aracın arkasındaki protokolü (TCP/IP, HTTP, Log yapısı) bilip çıktıyı doğru yorumlayabilmek gerçek mühendislik farkıdır.',
    page1DeepTheory: [
      'Siber güvenlik araçları genellikle iki kategoride düşünülür: **Pasif Gözlem / Savunma Araçları** ve **Aktif Denetim Araçları**. `Wireshark` gibi paket analizörleri ve `Wazuh/Splunk` gibi SIEM yazılımları akan trafiği ve sunucu günlüklerini pasif olarak toplayıp anormallikleri yakalar. Öte yandan `Nmap` ve `Burp Suite`, ağdaki servisleri ve web formlarını aktif olarak sorguladığı için **asla** izin alınmamış dış sistemlerde denenmemelidir.',
      'Öğrenme sürecinde en güvenli ortam kendi bilgisayarının içinde oluşturacağın **İzole Sanal Laboratuvar**dır. `VirtualBox` veya `VMware` içinde kurduğun bir Linux hedef sunucuyu ve bir analiz makinesini `Internal Network` (yalnızca kendi aralarında konuşan kapalı ağ) moduna aldığında, internete tek bir paket bile taşmadan her türlü denemeyi özgürce ve güvenle yapabilirsin.',
      'Modern Blue Team ve SOC operasyonlarında ayrıca **Otomasyon** kritik yer tutar. Binlerce satırlık web erişim logunda gece `03:00`’te hangi IP’nin 5.000 kez `401` hatası aldığını tek tek gözle okumak imkânsızdır; küçük bir `Python` veya `Bash` betiği bu raporu bir saniyede çıkarır.',
    ],
    page1SystemFlowSteps: [
      'İzole Laboratuvar Kurulumu: `VirtualBox/VMware` ile sanal makineler kapalı `Internal/Host-Only` test ağına alınır.',
      'Trafik & Yüzey Gözlemi: `Wireshark` ile paket akışı, `Nmap` ile yerel test makinesindeki açık portlar ve `Burp` ile kendi uygulamanın HTTP istekleri incelenir.',
      'Merkezi Alarm ve Otomasyon: Sunucu logları `SIEM (Wazuh/Splunk)` üzerinde birleşir; `Python/Bash` betikleri tekrarlayan kontrolleri otomatikleştirir.',
    ],
    page2GlossaryRows: [
      {
        term: 'VirtualBox / VMware',
        mechanismOrCommand: 'Internal / Host-Only Ağ Modu',
        howItWorksPlain:
          'Ana işletim sistemini riske atmadan izole test makineleri çalıştırmanı sağlayan sanallaştırma platformlarıdır.',
        defenseOrWarningNote:
          'Deneme laboratuvarında makineleri dış internete değil kapalı test ağına bağlamak en güvenli yöntemdir.',
      },
      {
        term: 'Wireshark',
        mechanismOrCommand: 'dns / tls.handshake / http filtreleri',
        howItWorksPlain:
          'Ağ kartından geçen paketleri katman katman (`Ethernet/IP/TCP/Uygulama`) çözerek ağ hatalarını ve sızıntıları gösterir.',
        defenseOrWarningNote:
          'Şüpheli bir durum incelemesinde "Capture Filter" ve "Display Filter" ayrımını bilmek büyük dosyalarda hız kazandırır.',
      },
      {
        term: 'Burp Suite Community',
        mechanismOrCommand: 'Yerel HTTP/HTTPS Vekil (Proxy)',
        howItWorksPlain:
          'Tarayıcıdan çıkan her web isteğini kendi sunucuna gitmeden önce yakalayıp parametreleri, başlıkları ve yetki kontrollerini görmeni sağlar.',
        defenseOrWarningNote:
          'Kendi geliştirdiğin web uygulamalarında gizli inputların veya IDOR açıklarının kalmadığını test etmek için birebirdir.',
      },
      {
        term: 'SIEM (Wazuh / Splunk)',
        mechanismOrCommand: 'Log Toplama & Korelasyon',
        howItWorksPlain:
          'Onlarca sunucu, güvenlik duvarı ve bilgisayardan gelen logları tek panelde birleştirip saldırı kurallarına göre alarm üretir.',
        defenseOrWarningNote:
          'Aynı IP’den art arda gelen başarısız giriş + ardından başarılı giriş deseni SIEM korelasyon kuralına klasik bir örnektir.',
      },
    ],
    page2AttackVector: {
      title: 'Doğrudan Canlı Sistemde Araç Deneme ve Kör Tarama Riski',
      explanation:
        'Yeni öğrenen biri araçları öğrenmek için internetteki rastgele bir kurumsal siteye tarama veya otomatik web isteği başlattığında hem hukuki suç işlemiş olur hem de hedef sunucunun erişilebilirliğini bozabilir.',
      exampleScenario:
        'Örnek: İzin alınmadan çalıştırılan agresif bir web tarayıcısı küçük bir e-ticaret sitesinin formuna binlerce kayıt ekleyip sistemi kilitleyebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Güvenli Sanal Laboratuvar + Pasif Tespit Kültürü',
      explanation:
        'Tüm öğrenme ve doğrulama çalışmaları kendi bilgisayarındaki izole sanal makinelerde (`127.0.0.1` veya kapalı `10.x` sanal ağı) yapılır; üretimde ise pasif log izleme ve düzenli yama taramaları çalıştırılır.',
      mitigationSummary:
        'İzole Lab + Protokol Bilgisi + Otomasyon (`Python/Bash`) = Etik ve etkili mühendislik.',
    },
    page2HardeningChecklist: [
      'Kendi bilgisayarında `VirtualBox` ile biri savunma (Ubuntu + Wazuh/Nginx), biri analiz için iki izole sanal makine kur.',
      'Wireshark’ta `dns`, `tls.handshake` ve `tcp.port == 443` görüntüleme filtrelerini kendi tarayıcı trafiğin üzerinde test et.',
      'Geliştirdiğin kendi web uygulamanda `Burp Suite` ile yetki kontrollerini denetleyerek IDOR/XSS bırakmadığından emin ol.',
      'Küçük bir Python betiğiyle örnek bir `access.log` dosyasındaki `404` ve `401` isteklerini IP bazında saydırma alıştırması yap.',
    ],
    page3TerminalSummary:
      'Bu komutlar kendi yerel makineni (`127.0.0.1`) Nmap ile kontrol etmeni ve Wireshark içinde en sık kullanılan güvenli görüntüleme filtrelerini tanımını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'SIEM (örneğin Wazuh veya Splunk) ile klasik bir antivirüs yazılımı arasındaki fark nedir?',
        answer:
          'Antivirüs tek bir bilgisayar üzerindeki zararlı dosyaları engellemeye odaklanır. SIEM ise kurum genelindeki tüm sunuculardan, güvenlik duvarlarından, veritabanlarından ve uç noktalardan gelen günlükleri (logları) toplayıp ilişkilendirerek (korelasyon) büyük resmi ve çok aşamalı saldırıları ortaya çıkarır.',
      },
      {
        question: 'Neden siber güvenlik öğrenirken VirtualBox/VMware içinde "Internal Network" kullanmak önerilir?',
        answer:
          'Saldırı ve savunma testlerinin ana işletim sistemine veya dış internetteki sistemlere taşmasını önleyerek hem tam hukuki güven hem de sistemin anlık yedeğini (`Snapshot`) alıp geri dönebilme konforu sağlar.',
      },
    ],
  },
  'cyber-07-gunluk-savunma': {
    analogyTitle: 'Ev Kapısında İki Kilit, Her Kapıda Farklı Anahtar ve Banka Kasası Kopyası',
    analogyText:
      'Ev, ofis, araba ve kasanın hepsi tek bir anahtarla açılıyorsa o anahtarı düşürdüğün an her şeyini kaybedersin (**Aynı Parolayı Kullanmak**). Her kapıya ayrı benzersiz anahtar vermek **Parola Yöneticisi**, kapıyı açtıktan sonra telefonuna gelen onay sorması **2FA/Passkey**, değerli belgelerin bir kopyasını ev dışındaki kasada saklamak ise **3-2-1 Yedekleme**dir.',
    whyItMatters:
      'Dünyadaki en büyük siber olayların büyük çoğunluğu karmaşık sıfırıncı gün (`0-day`) açıklarından değil; sızdırılmış aynı parolaların yeniden kullanılmasından, 2FA eksikliğinden veya oltalama tuzağına düşülmesinden kaynaklanır.',
    page1DeepTheory: [
      'En güçlü şifreleme algoritmalarını kullansan bile bir kişi başka bir sitede kullandığı parolayı e-posta veya banka hesabında tekrarlıyorsa (**Credential Stuffing**), o tek sitenin sızması tüm dijital hayatını riske atar. İnsan beyni 50 farklı `16` karakterli rastgele parolayı ezberleyemeyeceği için **Parola Yöneticisi** (`Bitwarden`, `KeePassXC`) kullanmak bir lüks değil, modern güvenliğin zorunlu temelidir.',
      'İkinci kalkan **Çok Faktörlü Doğrulama (`2FA`/`MFA`)**dır; ancak tüm 2FA yöntemleri eşit güçte değildir! SMS ile gelen kodlar `SIM Swap` (hat kopyalama) veya operatör yönlendirmesiyle ele geçirilebilir. Bunun yerine internet olmadan telefonda üretilen **TOTP doğrulayıcı uygulamaları** veya oltalama sitelerinde bile çalışmayı reddeden donanım/cihaz tabanlı **Passkey (FIDO2)** en güvenli yöntemdir.',
      'Operasyonel güvenliğin son ama hayati ayağı **3-2-1 Yedekleme Kuralı**dır. Fidye yazılımı sadece senin diskini değil, o anda bilgisayarına takılı olan USB diski ve eşzamanlı (`sync`) bulut klasörünü de şifreleyebilir. Bu nedenle en az 1 kopya bilgisayarından ve canlı ağdan kopuk (`offline` / sürüm korumalı) saklanmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Kimlik Koruması: Parola yöneticisi her siteye uzun, rastgele ve benzersiz parola üretir; sahte alan adında parolayı otomatik doldurmaz (otaltama sinyali!).',
      'İkinci Katman Doğrulama: Giriş sırasında `TOTP` veya alan adına kriptografik bağlı `Passkey (FIDO2)` onaylanır.',
      'Kurtarma Güvencesi: Otomatik sistem yamaları açık tutulur ve kritik projeler/veriler `3-2-1` kuralıyla çevrimdışı veya Git üzerinde yedeklenir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Parola Yöneticisi',
        mechanismOrCommand: 'Bitwarden / KeePassXC',
        howItWorksPlain:
          'Tek bir güçlü ana parola ile korunan şifreli bir kasada her hesap için benzersiz karmaşık parolalar üretir ve saklar.',
        defenseOrWarningNote:
          'Sahte (`phishing`) alan adına girdiğinde parola yöneticisi alanı tanımaz ve parolayı otomatik doldurmaz — bu harika bir erken uyarıdır!',
      },
      {
        term: 'SMS 2FA vs TOTP vs Passkey',
        mechanismOrCommand: 'Güven Seviyesi Sıralaması',
        howItWorksPlain:
          'SMS `SIM Swap` riskine açıktır; TOTP uygulama kodları çevrimdışı ve güvenlidir; `Passkey (FIDO2)` ise oltalama sitelerine karşı kriptografik bağışıklık sunar.',
        defenseOrWarningNote:
          'E-posta, GitHub ve finans hesaplarında mümkün olan her yerde `Passkey` veya `Authenticator (TOTP)` kullan.',
      },
      {
        term: 'Oltalama (Phishing) Sinyalleri',
        mechanismOrCommand: 'Aciliyet + Taklit Alan Adı',
        howItWorksPlain:
          '"Hesabınız askıya alındı", "Acil onaylayın" gibi panik dili kullanarak taklit linke tıklatmayı amaçlayan saldırılardır.',
        defenseOrWarningNote:
          'Hiçbir zaman maildeki linkten giriş yapma; tarayıcıya resmi adresi kendin yaz veya yer iminden aç.',
      },
      {
        term: '3-2-1 Yedekleme Stratejisi',
        mechanismOrCommand: '3 Kopya · 2 Ortam · 1 Dış/Offline',
        howItWorksPlain:
          'Verinin 3 kopyasını, 2 farklı depolama türünde ve en az 1 kopyasını ayrı fiziksel konumda/çevrimdışı tutma disiplinidir.',
        defenseOrWarningNote:
          'Alınan yedeğin yılda en az birkaç kez gerçekten geri yüklenebildiğini test et.',
      },
    ],
    page2AttackVector: {
      title: 'Credential Stuffing ve Sahte Giriş Ekranıyla 2FA Kodu Çalma',
      explanation:
        'Eski bir oyun sitesinden sızan parola tüm sitelerde otomatik denenir. Eğer kullanıcı 2FA’yı SMS ile alıyorsa ve sahte bir banka linkine parolasıyla birlikte SMS kodunu da girerse saldırgan anlık olarak hesaba erişir.',
      exampleScenario:
        'Örnek: Parola yöneticisi + `Passkey` kullanan bir kişiye aynı sahte link gönderildiğinde hem alan adı eşleşmediği için parola dolmaz hem de Passkey sahte alan adını imzalamayı reddeder.',
    },
    page2DefenseArchitecture: {
      title: 'Kişisel Sıfır Güven (Zero Trust) Alışkanlık Seti',
      explanation:
        'Ana e-posta hesabı diğer tüm hesapların kurtarma anahtarı olduğu için en yüksek korumaya (`Passkey`/donanım anahtar) alınır; cihaz diskleri (`BitLocker`/`FileVault`/`LUKS`) şifrelenir ve yamalar ertelenmez.',
      mitigationSummary:
        'Benzersiz Parola + `Passkey/TOTP` + Güncel Yama + `3-2-1` Yedek = Bireysel ve mühendislik güvenliği.',
    },
    page2HardeningChecklist: [
      'Ana e-posta, GitHub ve okul/iş hesaplarının tamamında SMS yerine Authenticator uygulaması veya `Passkey` aktifleştir.',
      'Aynı parolayı kullandığın eski hesapları kontrol edip bir parola yöneticisiyle tek tek benzersiz hâle getir.',
      'Bilgisayarının ve telefonunun tam disk şifrelemesinin açık olduğundan emin ol.',
      'Kişisel projelerini hem Git deposuna (`remote`) hem de harici bir yedek diske düzenli kaydet.',
    ],
    page3TerminalSummary:
      'Bu 5 maddelik günlük kontrol listesi hem bir yazılım geliştiricinin hem de son kullanıcının hesabını ve verilerini güvende tutan temel refleksleri özetler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Neden FIDO2 / Passkey doğrulaması klasik 6 haneli TOTP kodlarından bile daha güvenlidir?',
        answer:
          'Kullanıcı sahte bir oltalama sitesine (`banka-giris-tr.com`) girip 6 haneli TOTP kodunu el ile yazarsa araya giren proxy saldırganı (`Evilginx`) bu kodu gerçek siteye iletip oturumu çalabilir. Passkey ise tarayıcı tarafından gerçek alan adına kriptografik olarak bağlanır; sahte alan adında yanıt üretmeyi otomatik reddeder.',
      },
      {
        question: 'Bulut senkronizasyonu (Google Drive / OneDrive) tek başına fidye yazılımına karşı yeterli yedek midir?',
        answer:
          'Hayır! Bilgisayardaki dosyalar fidye yazılımıyla şifrelendiğinde senkronizasyon uygulaması bozuk şifreli dosyaları anında buluta da yükleyebilir. Bu yüzden sürüm geçmişi (`version history`) korumalı veya tamamen ağdan kopuk (`offline`) 3-2-1 yedeği şarttır.',
      },
    ],
  },
  'cyber-08-yol-haritasi': {
    analogyTitle: 'Bina Tesisatını Bilmeyen Müfettiş Kaçağı Bulamaz',
    analogyText:
      'Bir binadaki su kaçağını bulmak veya güçlendirme yapmak için önce boruların duvarın içinden nasıl geçtiğini, basıncın nerede arttığını bilmen gerekir. Siber güvenlikte de **Ağ, Linux ve Programlama** boru tesisatının kendisidir; sistemin normal çalışmasını bilen mühendis anormal davranışı hemen görür.',
    whyItMatters:
      'Yeni başlayanlar bazen "Hangi hacking aracını kurmalıyım?" diye sorup temeli atladığında tıkanır. Sağlam bir öğrenme sırası kurmak yıllar boyu her yeni teknolojiye hızla uyum sağlamanı garantiler.',
    page1DeepTheory: [
      'Siber güvenlikte kalıcı ve aranan bir mühendis olmanın sırrı üç basamaklı sağlam merdivendir. **1. Basamak: Bilgisayar ve Ağ Temeli.** Bir HTTP isteği tarayıcıdan çıktığında DNS nasıl çalışır, TCP bağlantısı nasıl kurulur, Linux’ta süreçler ve izinler nasıl işler? Bu soruları ezbersiz yanıtlayabilen biri güvenlik duvarından buluta kadar her konuyu çabucak kavrar.',
      '**2. Basamak: Kod Okuma ve Yazma Becerisi.** Güvenlik uzmanları her gün büyük uygulamalar yazmasa bile bir backend kodunu (`Python`, `JS`, `Java/C#`), bir `SQL` sorgusunu veya bir `C` bellek yapısını okuyabilmelidir. Örneğin `C` dilinde işaretçi (`pointer`) ve dizi sınırı görmüş biri bellek taşması (`Buffer Overflow`) mantığını ezberlemeden anlar; `SQL` yazmış biri `SQL Injection` savunmasını içselleştirir.',
      '**3. Basamak: İlgi Alanına Göre Uzmanlaşma.** Temel oturduktan sonra yönünü seçebilirsin: Saldırı izlerini sürüp savunma kurmayı seviyorsan **Blue Team / SOC Analisti**; kod ve API güvenliği ilgini çekiyorsa **AppSec (Uygulama Güvenliği)**; ağ ve sistemlerin dayanıklılığını test etmek istiyorsan **Sızma Testi / Red Team**; bulut ve otomasyon seviyorsan **Cloud / DevSecOps** yoluna ilerlersin.',
    ],
    page1SystemFlowSteps: [
      'Aşama 1 (Sistem & Ağ): TCP/IP, DNS, HTTP/HTTPS ve Linux terminal komutlarıyla sistemlerin normal çalışma mantığını kavra.',
      'Aşama 2 (Kodlama & Veri): Python ile otomasyon, SQL ile veritabanı, JS ile web akışını, C ile bellek düzenini öğren.',
      'Aşama 3 (Savunma & Uzmanlık): Seçtiğin alanda (SOC, AppSec, Pentest, DevSecOps) izole laboratuvar projeleri ve teknik notlar üret.',
    ],
    page2GlossaryRows: [
      {
        term: 'Blue Team / SOC Analisti',
        mechanismOrCommand: 'SIEM · EDR · Olay Müdahale',
        howItWorksPlain:
          'Kurum sistemlerini 7/24 izler, şüpheli alarmları analiz eder, tehdit avcılığı (`Threat Hunting`) yapar ve olayları durdurur.',
        defenseOrWarningNote:
          'Başlangıç ve kurumsal kariyer için en yüksek talep gören alanlardan biridir.',
      },
      {
        term: 'AppSec & DevSecOps',
        mechanismOrCommand: 'Güvenli Kod · SAST/DAST · CI/CD',
        howItWorksPlain:
          'Yazılım geliştirme yaşam döngüsünün her adımına otomatik güvenlik kontrolleri ve güvenli mimari tasarım ekler.',
        defenseOrWarningNote:
          'Yazılım geliştirme (`Python/JS/Java/C#`) altyapısı güçlü olanlar için mükemmel bir uzmanlık yoludur.',
      },
      {
        term: 'Pentester / Red Team',
        mechanismOrCommand: 'Yetkili Güvenlik Testi & Simülasyon',
        howItWorksPlain:
          'Kurumların yazılı izniyle gerçekçi saldırı yollarını deneyerek savunma ekibinin göremediği açıkları raporlar.',
        defenseOrWarningNote:
          'Başarılı bir sızma testi uzmanı aynı zamanda harika bir rapor yazarı ve etik kural savunucusudur.',
      },
      {
        term: 'İzole Lab + Not Tutma',
        mechanismOrCommand: 'Kalıcı Mühendislik Alışkanlığı',
        howItWorksPlain:
          'Öğrenilen her komutu ve saldırı/savunma mekanizmasını kendi sanal laboratuvarında deneyip kendi cümlelerinle özetlemektir.',
        defenseOrWarningNote:
          'KodAtölyesi’ndeki Not Defteri ve Pomodoro araçlarını haftalık düzenli tekrar için kullan.',
      },
    ],
    page2AttackVector: {
      title: '"Sadece Araç Ezberleme" Kariyer Tuzağı',
      explanation:
        'Temel ağ, Linux ve programlama öğrenmeden doğrudan hazır sızma testi araçları çalıştıran biri, araç beklenmedik bir hata verdiğinde veya yeni bir sistemle karşılaştığında tamamen tıkanır.',
      exampleScenario:
        'Örnek: Bir aracın "SQL Injection var" dediği raporu kodun içine bakarak doğrulayamayan kişi yanlış pozitif rapor yazıp geliştirici ekibin güvenini kaybeder.',
    },
    page2DefenseArchitecture: {
      title: 'T-Tipi Mühendislik: Geniş Altyapı + Derin Uzmanlık',
      explanation:
        'T harfinin yatay çizgisi Ağ + Linux + Programlama + Hukuk/Etik bilgisini, dikey çizgisi ise seçtiğin uzmanlık alanındaki (`Blue Team`, `AppSec`, `Pentest`, `Cloud`) derin pratiğini temsil eder.',
      mitigationSummary:
        'Normali Öğren (`Ağ + Linux + Kod`) → Anormali Yakala (`Savunma + Test`) → Düzenli Pratik Yap.',
    },
    page2HardeningChecklist: [
      'Haftalık çalışma planında sadece teori değil mutlaka uygulama (terminal, Wireshark, güvenli kod yazımı) saatleri ayır.',
      'KodAtölyesi’ndeki `Python`, `SQL`, `C` ve `JavaScript` derslerini güvenlik bakış açısıyla paralel takip et.',
      'Öğrendiğin her konu sonunda kendini sesli veya yazılı olarak "Bunu 12 yaşındaki birine nasıl anlatırdım?" diye test et.',
      'Resmî kaynakları (OWASP, NIST, USOM bültenleri) düzenli takip ederek güncel tehditlere karşı bilginini taze tut.',
    ],
    page3TerminalSummary:
      'Haftalık çalışma ritmi; Ağ, Linux, Python, SQL/Web ve tekrar çalışmalarını dengeli dağıtarak bilgi birikiminin dağılmasını önler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Siber güvenlik mühendisi olmak isteyen biri neden programlama (örneğin Python ve C/SQL) öğrenmelidir?',
        answer:
          'Çünkü açıklar kodun içinde doğar; Python tekrarlayan log ve güvenlik analizlerini otomatikleştirmeni sağlar, SQL veritabanı açıklarını kökten çözmeni öğretir, C ise işletim sistemi ve bellek güvenliğinin gerçek mekanizmasını görmeni sağlar.',
      },
      {
        question: 'İlk iş veya staj başvurusu için en ikna edici çalışma şekli nedir?',
        answer:
          'Sadece araç isimleri sıralamak yerine, kendi sanal laboratuvarında kurduğun bir savunma/izleme senaryosunu (örneğin log izleme kurulumu veya OWASP zafiyeti kapatma) adım adım belgeleyip anlatabilmektir.',
      },
    ],
  },
};
