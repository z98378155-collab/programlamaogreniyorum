export interface CyberToolReference {
  name: string;
  purpose: string;
  howUsed: string;
}

export interface CyberConceptBlock {
  heading: string;
  body: string;
  example?: string;
}

export interface CyberQuizQuestion {
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface CyberModule {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  focusTag: string;
  whatItDoes: string;
  howSystemWorks: string;
  concepts: CyberConceptBlock[];
  terminalTitle: string;
  terminalLines: string[];
  tools?: CyberToolReference[];
  keyTakeaways: string[];
  quiz: CyberQuizQuestion;
}

export const CYBER_SECURITY_MODULES: CyberModule[] = [
  {
    id: 'cyber-01-temeller',
    number: 1,
    shortTitle: 'Siber Güvenlik & CIA Üçlüsü',
    title: 'Siber Güvenlik Nedir? CIA Üçlüsü ve Temel Kavramlar',
    focusTag: 'Başlangıç Altyapısı',
    whatItDoes:
      'Bilgisayar sistemlerini, ağları, veritabanlarını ve kullanıcı verilerini yetkisiz erişime, değiştirilmeye veya hizmet kesintisine karşı koruma mühendisliğidir.',
    howSystemWorks:
      'Her güvenlik kararı CIA (Gizlilik, Bütünlük, Erişilebilirlik) dengesi üzerine kurulur. Sistem önce kimliğini doğrular (Authentication), sonra yetkini kontrol eder (Authorization) ve her adımı kayıt altına alır (Logging/Auditing).',
    concepts: [
      {
        heading: 'CIA Üçlüsü (Confidentiality, Integrity, Availability)',
        body: 'Gizlilik (Confidentiality), veriyi yalnızca yetkili kişilerin görmesini sağlar (şifreleme, erişim kontrolü). Bütünlük (Integrity), verinin yolda veya diskte izinsiz değiştirilmediğini garanti eder (hash, dijital imza). Erişilebilirlik (Availability), sistemin yetkili kullanıcılara kesintisiz yanıt vermesidir (yedekleme, DDoS koruması).',
        example: 'Örnek: Bir hastane sisteminde hasta kaydının sızması Gizlilik, tahlil sonucunun değiştirilmesi Bütünlük, sistemin çökmesi Erişilebilirlik ihlalidir.',
      },
      {
        heading: 'Kimlik Doğrulama (AuthN) vs Yetkilendirme (AuthZ)',
        body: 'Kimlik doğrulama "Sen kimsin?" sorusunu yanıtlar (parola + 2FA). Yetkilendirme ise "Bu sistemde neleri yapmaya iznin var?" sorusunu belirler (öğrenci yalnızca kendi notunu görür, yönetici tüm listeyi düzenler).',
      },
      {
        heading: 'Red Team, Blue Team ve Purple Team Rolleri',
        body: 'Blue Team sistemleri savunur, logları izler ve zafiyetleri kapatır. Red Team kurumun yazılı izniyle gerçekçi saldırı simülasyonları yaparak zayıf noktaları bulur. Purple Team ise iki ekibin bulgularını birleştirerek savunmayı sürekli güçlendirir.',
      },
    ],
    terminalTitle: 'Temel Güvenlik Kavram Haritası (Risk Formülü)',
    terminalLines: [
      '# Siber Güvenlikte Temel Risk Denklemi:',
      'Risk = Tehdit (Threat) × Zafiyet (Vulnerability) × Etki (Impact)',
      '',
      '# Zafiyet (Vulnerability): Sistemdeki kodlama veya yapılandırma açığı',
      '# Tehdit (Threat)        : Bu açığı istismar edebilecek etken',
      '# Önlem (Control)        : Riski düşüren teknik veya idari tedbir',
      '',
      '# Altın Kural: "En Az Yetki İlkesi" (Least Privilege)',
      '# Her kullanıcı ve servis yalnızca görevini yapacak kadar yetkiye sahip olmalıdır.',
    ],
    keyTakeaways: [
      'Güvenlik tek bir program kurmak değil, katmanlı savunma (Defense in Depth) mimarisi kurmaktır.',
      'Etik siber güvenlik çalışmaları her zaman yazılı izinle veya kendi kurduğun izole sanal laboratuvarda yapılır.',
      'Authentication (kimlik kanıtlama) ve Authorization (yetki sınırları) birbirinden ayrı katmanlardır.',
    ],
    quiz: {
      question:
        'Bir e-ticaret sitesinde saldırgan sipariş tutarını veri tabanında 500 TL yerine 1 TL olarak değiştirirse CIA üçlüsünün öncelikle hangi ilkesi ihlal edilmiş olur?',
      options: [
        'Erişilebilirlik (Availability)',
        'Bütünlük (Integrity)',
        'Gizlilik (Confidentiality)',
      ],
      correctIndex: 1,
      explanation:
        'Verinin yetkisiz biçimde değiştirilmesi doğrudan Bütünlük (Integrity) ilkesinin ihlalidir. Gizlilik verinin izinsiz okunması, Erişilebilirlik ise sistemin kullanılamaz hâle gelmesidir.',
    },
  },
  {
    id: 'cyber-02-ag-temelleri',
    number: 2,
    shortTitle: 'Ağ Temelleri, IP, DNS & Portlar',
    title: 'Ağ Sistemleri Nasıl Çalışır? TCP/IP, DNS, HTTP/HTTPS ve Portlar',
    focusTag: 'Ağ Mühendisliği',
    whatItDoes:
      'İnternetteki cihazların birbirini bulmasını, veriyi güvenli paketler hâlinde taşımasını ve doğru uygulamaya (web, veritabanı, SSH) teslim etmesini sağlar.',
    howSystemWorks:
      'Tarayıcıya bir adres yazdığında önce DNS sunucusu alan adını IP adresine çevirir. Ardından istemci ile sunucu TCP 3-Yollu El Sıkışma (SYN → SYN-ACK → ACK) ile bağlantı kurar, HTTPS ise TLS şifrelemesi ekleyerek veriyi gizli tünelden iletir.',
    concepts: [
      {
        heading: 'IP Adresi, MAC Adresi ve Port Kavramı',
        body: 'IP adresi bir cihazın ağdaki posta adresi gibidir (ör. 192.168.1.15). Port numarası ise o cihazın içindeki hangi kapının çalındığını belirtir (ör. 443 numaralı kapı HTTPS web sunucusudur). MAC adresi yerel ağda donanımın benzersiz fiziksel kimliğidir.',
        example: 'Önemli Portlar: 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 3306 (MySQL), 5432 (PostgreSQL).',
      },
      {
        heading: 'Firewall (Güvenlik Duvarı) ve VPN Ne İşe Yarar?',
        body: 'Güvenlik duvarı, gelen ve giden ağ paketlerini belirlenen kurallara göre denetleyen kapı görevlisidir (gereksiz portları dış dünyaya kapatır). VPN ise cihazın ile hedef ağ arasında şifreli bir tünel kurarak özellikle herkese açık Wi-Fi ağlarında trafiğin dinlenmesini engeller.',
      },
      {
        heading: 'HTTP ile HTTPS Arasındaki Fark',
        body: 'HTTP veriyi düz metin (cleartext) gönderir; aynı ağdaki biri paketleri okuyabilir. HTTPS, HTTP üzerine TLS şifrelemesi ekler; böylece hem trafik şifrelenir hem de sertifika sayesinde gerçekten doğru sunucuyla konuştuğun doğrulanır.',
      },
    ],
    terminalTitle: 'Günlük Hayatta Ağ İnceleme Komutları (Teşhis)',
    terminalLines: [
      '# 1. Bir alan adının IP adresini ve DNS kayıtlarını sorgulama',
      'nslookup example.com',
      '',
      '# 2. Sunucunun ulaşılabilirliğini ve gecikmesini ölçme',
      'ping -c 4 example.com',
      '',
      '# 3. Kendi bilgisayarında açık/dinleyen portları ve servisleri görme (Linux)',
      'ss -tulnp',
      '',
      '# 4. Bir web adresinin HTTP güvenlik başlıklarını inceleme',
      'curl -I https://example.com',
    ],
    keyTakeaways: [
      'Ağ mantığını (IP, DNS, TCP/UDP, Portlar) kavramadan güvenlik duvarı veya trafik analizi yapılamaz.',
      'Sunucuda kullanılmayan her açık port, gereksiz bir saldırı yüzeyi (Attack Surface) oluşturur.',
      'HTTPS yalnızca parolaları değil, çerezleri (cookie) ve oturum belirteçlerini de dinlemeye karşı korur.',
    ],
    quiz: {
      question:
        'Bir sunucuya uzaktan şifreli komut satırı bağlantısı kurmak için standart olarak hangi port ve protokol kullanılır?',
      options: [
        'Port 80 — HTTP',
        'Port 22 — SSH',
        'Port 53 — DNS',
      ],
      correctIndex: 1,
      explanation:
        'SSH (Secure Shell) varsayılan olarak 22 numaralı TCP portunu kullanır ve uzaktan sunucu yönetimini şifreli biçimde gerçekleştirir.',
    },
  },
  {
    id: 'cyber-03-linux-os',
    number: 3,
    shortTitle: 'Linux & İşletim Sistemi Kullanımı',
    title: 'Linux Sistemi Nasıl Kullanılır? Dosya Yapısı, İzinler ve Süreçler',
    focusTag: 'Sistem Yönetimi',
    whatItDoes:
      'Dünyadaki web sunucularının, bulut altyapılarının ve güvenlik araçlarının büyük bölümü Linux üzerinde çalışır. Linux terminali, sisteme doğrudan, hızlı ve otomatikleştirilebilir erişim sunar.',
    howSystemWorks:
      'Linux’ta her şey bir dosya olarak temsil edilir ve kök dizin (/) altından dallanır. Her dosyanın bir sahibi, bir grubu ve okuma (r=4), yazma (w=2), çalıştırma (x=1) izinleri vardır. Yönetici işlemleri gerektiğinde "sudo" ile kontrollü olarak çalıştırılır.',
    concepts: [
      {
        heading: 'Önemli Linux Dizinleri Ne İşe Yarar?',
        body: '/etc klasörü sistem ve servis yapılandırma dosyalarını tutar. /var/log klasörü güvenlik ve sistem günlüklerinin (logların) evidir. /home kullanıcı dosyalarını, /tmp geçici dosyaları, /bin ise temel sistem komutlarını barındırır.',
      },
      {
        heading: 'Dosya İzinleri (rwx ve chmod) Mantığı',
        body: 'Bir dosyanın izni "-rw-r-----" (640) ise sahibi okuyup yazabilir (6), grup yalnızca okuyabilir (4), diğer kullanıcılar hiç erişemez (0). Hassas yapılandırma ve SSH anahtar dosyalarının "chmod 600" ile yalnızca sahibine açık olması kritik bir güvenlik kuralıdır.',
      },
      {
        heading: 'Süreç (Process) ve Servis İzleme',
        body: 'Bilgisayarda arka planda çalışan her programa süreç (process) denir. Güvenlik analizinde beklenmedik bir programın CPU harcayıp harcamadığı veya dışarıya bağlantı açıp açmadığı süreç listesi ve loglar üzerinden takip edilir.',
      },
    ],
    terminalTitle: 'Yeni Başlayanlar İçin Temel Linux Terminal Akışı',
    terminalLines: [
      '# Bulunduğun dizini gör ve tüm dosyaları izinleriyle listele',
      'pwd && ls -la',
      '',
      '# Bir log dosyasında "Failed password" geçen son satırları filtrele',
      'grep "Failed password" /var/log/auth.log | tail -n 10',
      '',
      '# Özel bir SSH anahtar dosyasını sadece kendi kullanıcına özel kilitle',
      'chmod 600 ~/.ssh/id_ed25519',
      '',
      '# Çalışan süreçleri ve kaynak kullanımını kontrol et',
      'ps aux | grep nginx',
    ],
    keyTakeaways: [
      'Her zaman "root" kullanıcısıyla gezmek yerine standart kullanıcı kullanıp yalnızca gereken komutta "sudo" kullan.',
      'Bir dosyaya asla gelişigüzel "chmod 777" verme; bu tüm kullanıcılara okuma/yazma/çalıştırma hakkı açar.',
      'Log okuma (grep, tail, less) becerisi, siber güvenlikte olay incelemenin temelidir.',
    ],
    quiz: {
      question:
        'Linux’ta sistem ve giriş günlüklerinin (log dosyalarının) standart olarak bulunduğu dizin hangisidir?',
      options: [
        '/var/log',
        '/home/logs',
        '/bin/system',
      ],
      correctIndex: 0,
      explanation:
        'Linux Dosya Sistemi Hiyerarşisi Standardına (FHS) göre sistem, uygulama ve kimlik doğrulama logları /var/log dizini altında saklanır.',
    },
  },
  {
    id: 'cyber-04-kriptografi',
    number: 4,
    shortTitle: 'Kriptografi, Şifreleme & Hash',
    title: 'Kriptografi Nasıl Çalışır? Şifreleme, Hashing ve Dijital Sertifikalar',
    focusTag: 'Veri Koruma',
    whatItDoes:
      'Hassas verilerin (parolalar, kart bilgileri, mesajlar) yetkisiz kişilerce okunmasını engeller, verinin bozulmadığını doğrular ve kimlik kanıtı sunar.',
    howSystemWorks:
      'Şifreleme (Encryption) iki yönlüdür ve doğru anahtarla geri açılabilir. Özetleme (Hashing) tek yönlüdür; parolalar veritabanında asla açık hâlde değil, tuzlanmış (salted) hash olarak tutulur. HTTPS ise iki yöntemi birleştirerek hem hızlı hem güvenli iletişim kurar.',
    concepts: [
      {
        heading: 'Simetrik vs Asimetrik Şifreleme',
        body: 'Simetrik şifrelemede (AES-256) hem kilitleme hem açma için aynı gizli anahtar kullanılır; çok hızlıdır. Asimetrik şifrelemede (RSA, ECC) bir Açık Anahtar (Public Key) ve bir Gizli Anahtar (Private Key) çifti vardır; açık anahtarla şifrelenen veriyi yalnızca gizli anahtar sahibi açabilir.',
      },
      {
        heading: 'Hashing (Özetleme) ve Salt (Tuzlama) Neden Gereklidir?',
        body: 'Hash fonksiyonu (SHA-256, Argon2, bcrypt) herhangi bir metni sabit uzunlukta benzersiz bir parmak izine dönüştürür ve geri çevrilemez. Her parolaya rastgele "salt" eklenmesi, iki kullanıcı aynı parolayı seçse bile veritabanında tamamen farklı özetler oluşmasını sağlar.',
        example: 'Kural: Parola saklarken MD5 veya düz SHA-1 kullanma; Argon2id veya bcrypt tercih et.',
      },
      {
        heading: 'TLS / SSL ve Tarayıcıdaki Güvenli Bağlantı',
        body: 'Bir HTTPS sitesine bağlandığında sunucu dijital sertifikasını sunar. Tarayıcı bu sertifikanın güvenilir bir otorite (CA) tarafından imzalandığını doğrular, asimetrik yöntemle ortak bir oturum anahtarı üzerinde anlaşır ve sonraki tüm veriyi hızlı simetrik şifrelemeyle taşır.',
      },
    ],
    terminalTitle: 'Dosya Bütünlüğü Doğrulama ve Güvenli Hash Mantığı',
    terminalLines: [
      '# 1. İndirdiğin bir yazılım dosyasının SHA-256 parmak izini hesaplama',
      'sha256sum ubuntu-server.iso',
      '# Çıktıyı resmi sitedeki SHA-256 değeriyle birebir karşılaştır!',
      '',
      '# 2. Bir web sitesinin TLS sertifika bilgilerini inceleme (OpenSSL)',
      'openssl s_client -connect example.com:443 -servername example.com </dev/null',
      '',
      '# 3. Python ile güvenli parola hashleme mantığı (Kavramsal)',
      '# bcrypt / argon2 -> Rastgele Salt + Yavaşlatılmış Maliyet Faktörü (Cost)',
    ],
    keyTakeaways: [
      'Encoding (Base64) şifreleme değildir! Herkes tek tıkla geri çözebilir; yalnızca veri taşımak içindir.',
      'Parolalar veritabanında asla şifrelenip geri açılabilir biçimde değil, tuzlanmış güçlü hash ile saklanır.',
      'İndirdiğin işletim sistemi veya araç dosyalarının SHA-256 bütünlüğünü doğrulamak iyi bir mühendislik alışkanlığıdır.',
    ],
    quiz: {
      question:
        'Kullanıcı parolalarını veritabanında güvenli biçimde saklamak için aşağıdakilerden hangisi en doğru yaklaşımdır?',
      options: [
        'Base64 ile kodlayıp metin sütununa yazmak',
        'Rastgele tuz (salt) ekleyip Argon2 veya bcrypt ile tek yönlü hashlemek',
        'Düz metin olarak saklayıp sadece veritabanı şifresine güvenmek',
      ],
      correctIndex: 1,
      explanation:
        'Argon2 ve bcrypt, parolalar için tasarlanmış yavaş ve tuzlu (salted) tek yönlü özetleme algoritmalarıdır. Base64 şifreleme değildir ve kolayca tersine çevrilebilir.',
    },
  },
  {
    id: 'cyber-05-web-owasp',
    number: 5,
    shortTitle: 'Web Güvenliği & OWASP Temelleri',
    title: 'Web Uygulamaları Nasıl Korunur? OWASP Temel Zafiyetleri ve Savunma',
    focusTag: 'Uygulama Güvenliği',
    whatItDoes:
      'Modern yazılımın neredeyse tamamı web API’leri ve tarayıcılar üzerinden çalışır. Web güvenliği bilgisi, yazdığın kodun SQL Injection, XSS ve yetki aşımı gibi saldırılara dirençli olmasını sağlar.',
    howSystemWorks:
      'Tarayıcıdan (istemciden) gelen her girdi güvenilmez kabul edilir. Sunucu her isteği doğrular, SQL sorgularında parametreli ifadeler (Prepared Statements) kullanır, ekrana basılan kullanıcı verisini temizler (escaping) ve oturum yetkisini her işlemde yeniden kontrol eder.',
    concepts: [
      {
        heading: 'SQL Injection (SQLi) ve Parametreli Sorgu Koruması',
        body: 'Kullanıcıdan gelen metin doğrudan SQL cümlesine string birleştirme ile eklenirse, girdi veritabanı komutuna dönüşebilir. Çözüm son derece nettir: Her zaman parametreli sorgu (Prepared Statement) veya güvenli ORM bağlaması kullanmak.',
      },
      {
        heading: 'XSS (Cross-Site Scripting) Nedir, Nasıl Önlenir?',
        body: 'Bir kullanıcının yorum alanına yazdığı zararlı JavaScript kodu başka kullanıcıların tarayıcısında çalışırsa XSS oluşur. Modern framework’lerin (React vb.) otomatik çıktı kaçışını korumak, ham HTML enjeksiyonundan kaçınmak ve Content-Security-Policy (CSP) başlığı kullanmak temel savunmadır.',
      },
      {
        heading: 'Broken Access Control (IDOR) Hatası',
        body: 'URL’deki `/siparis/1042` numarasını `/siparis/1043` yaptığında başka bir müşterinin faturası görünüyorsa yetki kontrolü eksiktir. Sunucu mutlaka "Bu kayıt gerçekten giriş yapmış kullanıcıya mı ait?" kontrolünü yapmalıdır.',
      },
    ],
    terminalTitle: 'Güvensiz vs Güvenli SQL Sorgusu Karşılaştırması',
    terminalLines: [
      '# ❌ GÜVENSİZ: Kullanıcı girdisini doğrudan sorguya yapıştırmak',
      'query = f"SELECT * FROM users WHERE email = \'{user_input}\'"',
      '',
      '# ✅ GÜVENLİ: Parametreli Sorgu (Prepared Statement)',
      'cursor.execute("SELECT id, name FROM users WHERE email = %s", (user_input,))',
      '',
      '# ✅ GÜVENLİ ÇEREZ (Cookie) Bayrakları:',
      'Set-Cookie: session_id=...; HttpOnly; Secure; SameSite=Strict',
      '# HttpOnly -> JS erişemez | Secure -> Sadece HTTPS | SameSite -> CSRF koruması',
    ],
    keyTakeaways: [
      'İstemci (tarayıcı/mobil) tarafındaki doğrulama kullanıcı deneyimi içindir; gerçek güvenlik her zaman sunucu tarafında yapılır.',
      'Prepared Statements (parametreli sorgular), SQL Injection zafiyetini kökünden çözer.',
      'Oturum çerezlerinde HttpOnly, Secure ve SameSite bayraklarını kullanmak standart bir savunma refleksidir.',
    ],
    quiz: {
      question:
        'Bir web uygulamasında SQL Injection açığını kesin ve standart biçimde önleyen en temel teknik nedir?',
      options: [
        'Sadece HTML formunda maxlength sınırı koymak',
        'Parametreli sorgular (Prepared Statements) kullanmak',
        'Veritabanı tablo adlarını gizli tutmak',
      ],
      correctIndex: 1,
      explanation:
        'Parametreli sorgular, SQL komut yapısıyla kullanıcı verisini birbirinden ayırır; böylece kullanıcı girdisi asla çalıştırılabilir SQL kodu olarak yorumlanmaz.',
    },
  },
  {
    id: 'cyber-06-araclar',
    number: 6,
    shortTitle: 'Güvenlik Araçları Ne İşe Yarar?',
    title: 'Siber Güvenlik Araçları Rehberi: Hangi Sistem Ne İşe Yarar?',
    focusTag: 'Araç Ekosistemi',
    whatItDoes:
      'Ağ trafiğini görmek, açık servisleri denetlemek, logları merkezî olarak analiz etmek ve kendi bilgisayarına zarar vermeden pratik yapabilmek için kullanılan temel yazılımları tanıtır.',
    howSystemWorks:
      'Güvenlik mühendisleri canlı sistemlere rastgele dokunmak yerine önce VirtualBox/VMware ile izole bir sanal laboratuvar kurar; Wireshark ile paket akışını izler, Nmap ile kendi ağındaki açık portları envanterler ve SIEM sistemleriyle olay alarmlarını toplar.',
    concepts: [
      {
        heading: 'İzole Laboratuvar Kurmadan Deneme Yapılmaz',
        body: 'Siber güvenlik öğrenirken kendi bilgisayarının içinde sanal makineler (Virtual Machine) çalıştırırsın. Böylece hem ana işletim sistemin güvende kalır hem de kendi oluşturduğun test ağı üzerinde yasal ve güvenli pratik yapabilirsin.',
      },
      {
        heading: 'Pasif Gözlem vs Aktif Denetim',
        body: 'Wireshark ve SIEM araçları trafiği ve kayıtları pasif biçimde gözlemleyip analiz eder. Nmap ve Burp Suite gibi denetim araçları ise yalnızca kendi sistemlerinde veya yazılı izinli hedeflerde güvenlik açığı tespiti için kullanılır.',
      },
    ],
    tools: [
      {
        name: 'VirtualBox / VMware',
        purpose: 'Ana bilgisayarın içinde izole sanal işletim sistemleri (Ubuntu, Kali vb.) çalıştırır.',
        howUsed: 'İki sanal makineyi "Internal Network" (İç Ağ) moduna alıp kendi güvenli deneme laboratuvarını kurarsın.',
      },
      {
        name: 'Wireshark',
        purpose: 'Ağ kartından geçen paketleri canlı yakalayan ve protokol katmanlarını gösteren paket analizcisidir.',
        howUsed: 'DNS, HTTP, TLS el sıkışması veya şüpheli ağ trafiğini filtreleyerek (ör. dns, tls, tcp.port == 443) incelersin.',
      },
      {
        name: 'Nmap (Network Mapper)',
        purpose: 'Yetkili olunan ağda hangi cihazların aktif olduğunu ve hangi port/servislerin açık kaldığını envanterler.',
        howUsed: 'Sunucu yöneticileri gereksiz açık portları tespit edip güvenlik duvarıyla kapatmak için periyodik tarama yapar.',
      },
      {
        name: 'Burp Suite Community',
        purpose: 'Tarayıcı ile sunucu arasındaki HTTP/HTTPS istek ve yanıtlarını inceleyen web güvenlik vekil (proxy) aracıdır.',
        howUsed: 'Kendi geliştirdiğin web uygulamasının başlıklarını, yetki kontrollerini ve form doğrulamalarını test edersin.',
      },
      {
        name: 'Wazuh / Splunk (SIEM)',
        purpose: 'Onlarca sunucu ve güvenlik duvarından gelen logları tek merkezde toplayıp şüpheli desenlerde alarm üretir.',
        howUsed: 'SOC analistleri kaba kuvvet giriş denemelerini veya yetkisiz dosya değişikliklerini gerçek zamanlı yakalar.',
      },
      {
        name: 'Git + Python / Bash',
        purpose: 'Tekrarlayan log analizlerini, dosya kontrollerini ve güvenlik denetimlerini otomatikleştiren temel araçlardır.',
        howUsed: 'Binlerce satırlık erişim logundan hatalı IP’leri saniyeler içinde raporlayan küçük Python veya Bash betikleri yazarsın.',
      },
    ],
    terminalTitle: 'Kendi Lokal Laboratuvarında Güvenli Envanter & Log Kontrolü',
    terminalLines: [
      '# 1. Sadece kendi bilgisayarındaki (localhost) açık servisleri kontrol et',
      'nmap -sV 127.0.0.1',
      '',
      '# 2. Wireshark içinde sık kullanılan temel görüntüleme filtreleri:',
      'dns                     # Yalnızca DNS isim çözümleme paketlerini gösterir',
      'tls.handshake           # HTTPS şifreli el sıkışma adımlarını gösterir',
      'http.request.method == "POST"  # Şifresiz form gönderimlerini yakalar',
    ],
    keyTakeaways: [
      'Bir aracı ezberlemekten önce o aracın incelediği protokolü (TCP/IP, HTTP, Linux) anlamak seni gerçek mühendis yapar.',
      'İzinsiz herhangi bir sisteme tarama veya test yapmak etik değildir ve suçtur; çalışmalarını her zaman kendi sanal laboratuvarında yap.',
      'VirtualBox + Ubuntu Server + Wireshark üçlüsü, sıfırdan başlamak için en temiz ve ücretsiz laboratuvardır.',
    ],
    quiz: {
      question:
        'Ağdan geçen veri paketlerini canlı olarak yakalayıp DNS veya TLS el sıkışması gibi protokol detaylarını incelemek için hangi araç kullanılır?',
      options: [
        'Wireshark',
        'Visual Studio Code',
        'PostgreSQL',
      ],
      correctIndex: 0,
      explanation:
        'Wireshark, ağ trafiğini paket düzeyinde yakalayıp protokol katmanlarına göre görselleştiren endüstri standardı ağ analiz aracıdır.',
    },
  },
  {
    id: 'cyber-07-gunluk-savunma',
    number: 7,
    shortTitle: 'Güvenli Kullanım, 2FA & Sosyal Mühendislik',
    title: 'Sistemler Güvenli Nasıl Kullanılır? 2FA, Sosyal Mühendislik ve Yedekleme',
    focusTag: 'Operasyonel Güvenlik',
    whatItDoes:
      'En güçlü teknik sistemler bile insan hatası veya zayıf parola alışkanlıkları yüzünden aşılabilir. Operasyonel güvenlik, günlük kullanım alışkanlıklarını sistematik hâle getirir.',
    howSystemWorks:
      'Her hesapta benzersiz uzun parola (parola yöneticisi), çok faktörlü kimlik doğrulama (2FA/Passkey), düzenli sistem güncellemeleri ve 3-2-1 yedekleme stratejisi birlikte uygulanarak risk minimuma indirilir.',
    concepts: [
      {
        heading: 'Sosyal Mühendislik ve Phishing (Oltalama) Belirtileri',
        body: 'Saldırganlar teknik açık aramak yerine aciliyet hissi ("Hesabınız 1 saat içinde kapanacak!") yaratarak sahte bağlantılara tıklatmayı dener. Gönderen alan adını karakter karakter incelemek, linke tıklamadan resmi adresi tarayıcıya elle yazmak en etkili kalkandır.',
      },
      {
        heading: 'Parola Yöneticisi ve 2FA (MFA) Nasıl Korur?',
        body: 'Aynı parolayı birden fazla sitede kullanmak (Credential Stuffing riski) en yaygın sızıntı nedenidir. Bitwarden/KeePassXC gibi parola yöneticileri her siteye 16+ karakterli benzersiz parola üretir. TOTP uygulaması veya Passkey tabanlı 2FA ise parolan ele geçse bile girişi engeller.',
      },
      {
        heading: '3-2-1 Yedekleme Kuralı (Fidye Yazılımlarına Karşı)',
        body: 'Kritik verinin her zaman 3 kopyası olmalı, bunlar en az 2 farklı ortamda (ör. bilgisayar + harici disk) tutulmalı ve en az 1 kopya çevrimdışı/farklı konumda saklanmalıdır.',
      },
    ],
    terminalTitle: 'Günlük Kişisel ve Mühendislik Güvenlik Kontrol Listesi',
    terminalLines: [
      '[✓] Her hesap için benzersiz parola (Parola Yöneticisi kullan)',
      '[✓] E-posta, GitHub ve banka hesaplarında uygulama tabanlı 2FA / Passkey aktif',
      '[✓] İşletim sistemi ve tarayıcı güvenlik yamaları güncel',
      '[✓] Şüpheli e-posta / SMS bağlantılarında alan adını (domain) elle doğrula',
      '[✓] Projeler Git deposunda + kritik belgeler 3-2-1 kuralıyla yedekli',
    ],
    keyTakeaways: [
      'SMS tabanlı doğrulama yerine Authenticator uygulaması (TOTP) veya donanım/Passkey anahtarı çok daha güvenlidir.',
      'Aciliyet, korku veya gerçek olamayacak kadar iyi teklif içeren her mesajı önce oltalama şüphesiyle değerlendir.',
      'Güncelleme (Patch Management) geciktirmek, bilinen açıkların en kolay istismar edilme sebebidir.',
    ],
    quiz: {
      question:
        'Fidye yazılımı (ransomware) veya disk arızasına karşı önerilen 3-2-1 yedekleme kuralındaki "1" neyi ifade eder?',
      options: [
        'Yedeklerin ayda sadece 1 kez alınmasını',
        'En az 1 kopyanın farklı konumda veya çevrimdışı (offsite/offline) saklanmasını',
        'Tüm dosyaların 1 tek klasörde birleştirilmesini',
      ],
      correctIndex: 1,
      explanation:
        '3-2-1 kuralı: 3 kopya, 2 farklı depolama ortamı ve 1 kopyanın ana sistemden bağımsız (farklı konum veya çevrimdışı) tutulması demektir.',
    },
  },
  {
    id: 'cyber-08-yol-haritasi',
    number: 8,
    shortTitle: 'Siber Güvenlik Öğrenme Yol Haritası',
    title: 'Geleceğin Siber Güvenlik Mühendisi İçin Adım Adım Altyapı Planı',
    focusTag: 'Kariyer & Strateji',
    whatItDoes:
      'Siber güvenlik bölümüne veya kariyerine başlamadan önce hangi sırayla, hangi konuları ve hangi dilleri öğrenmen gerektiğini netleştirerek dağınıklığı ortadan kaldırır.',
    howSystemWorks:
      'Sağlam bir siber güvenlik mühendisi önce sistemin normal hâlde nasıl çalıştığını (Ağ + İşletim Sistemi + Programlama) öğrenir; çünkü bir sistemin normal davranışını bilmeden anormal (saldırı) davranışını fark etmek mümkün değildir.',
    concepts: [
      {
        heading: '1. Aşama: Bilgisayar, Ağ ve Linux Temeli',
        body: 'TCP/IP, DNS, HTTP/HTTPS, portlar, Linux dosya sistemi ve temel terminal komutlarını rahatça kullanır hâle gel. Bu aşama tüm uzmanlık alanlarının ortak zeminidir.',
      },
      {
        heading: '2. Aşama: KodOkuma ve Otomasyon (Python, C, SQL, JavaScript)',
        body: 'Python ile log analiz ve otomasyon betikleri yaz; SQL ile veritabanı sorgu mantığını (ve SQLi savunmasını) kavra; JavaScript ile web tarafını, C ile bellek/işaretçi yapısını tanı. KodAtölyesi içindeki dersler tam olarak bu temeli destekler!',
      },
      {
        heading: '3. Aşama: Uzmanlık Alanını Keşfetmek',
        body: 'Savunma ve log analizi seviyorsan SOC Analisti / Blue Team; yazılım mimarisi ve kod inceleme seviyorsan AppSec (Uygulama Güvenliği); ağ ve sistem testi seviyorsan Etik Sızma Testi (Pentest); bulut altyapısı seviyorsan Cloud Security alanına yönelebilirsin.',
      },
    ],
    terminalTitle: 'Üniversite Öncesi ve 1. Sınıf İçin Dengeli Haftalık Çalışma Ritmi',
    terminalLines: [
      'Pazartesi - Salı    : Ağ Temelleri (IP, DNS, HTTP) + Wireshark gözlemi',
      'Çarşamba - Perşembe : Linux Terminal pratiği + Python ile küçük otomasyon',
      'Cuma                : SQL & Web Güvenliği (OWASP güvenli kod örnekleri)',
      'Hafta Sonu          : KodAtölyesi "Hata Avı" + Pomodoro ile haftalık tekrar',
    ],
    keyTakeaways: [
      'Acele edip araç ezberlemek yerine önce "bu sistem arka planda nasıl çalışıyor?" sorusuna odaklan.',
      'Kod okuyabilen bir siber güvenlikçi, yalnızca araç çalıştıran birinden her zaman birkaç adım öndedir.',
      'Küçük ama düzenli günlük çalışma (günde 1–2 Pomodoro), dağınık maratonlardan çok daha kalıcı bir altyapı kurar.',
    ],
    quiz: {
      question:
        'Siber güvenlik altyapısı kurarken neden önce Ağ, İşletim Sistemi ve temel Programlama öğrenmek önerilir?',
      options: [
        'Çünkü güvenlik araçları yalnızca Python ile yazılır',
        'Bir sistemin normal çalışma mantığını bilmeden güvenlik açığını veya anormal davranışı doğru analiz edemezsin',
        'Ağ bilgisi sadece donanım üreticileri için gereklidir',
      ],
      correctIndex: 1,
      explanation:
        'Siber güvenlik, sistemleri derinlemesine anlama disiplinidir. Ağ, Linux ve kodlama temeli olmadan ne zafiyetin kökü anlaşılabilir ne de sağlam savunma kurulabilir.',
    },
  },
];
