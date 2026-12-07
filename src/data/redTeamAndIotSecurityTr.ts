import type { CyberModule } from './cyberSecurity';

/**
 * Red Team Operasyonları, Sürekli Keşif, AD & Tespit Mühendisliği (8 Modül) ve
 * IoT Donanım, Firmware, Mobil/Web & Radyo (SDR/ZigBee/BLE) Güvenliği (10 Modül)
 * Kapsamlı Türkçe Müfredat + Derinlemesine Bilgi Bankası Üreticileri.
 */

export const RED_TEAM_DETECTION_MODULES: CyberModule[] = [
  {
    id: 'redteam-01-c2-altyapisi-ttd-ttm',
    number: 1,
    shortTitle: '1. Red Team, TTD/TTM & C2 Mimarisi',
    title: 'Bölüm 1: Red Team vs PTES Sızma Testi, Assumed Breach, Katmanlı C2 Altyapısı ve TTD/TTM Metrikleri',
    focusTag: 'Red Team · Bölüm 01',
    whatItDoes:
      'Geleneksel sızma testi (PTES) ile hedef ve tespit odaklı Red Team simülasyonları arasındaki farkı, "İhlal Varsayımı" (Assumed Breach) modelini, Red Baron/Lightsail ile kurulan katmanlı Komuta ve Kontrol (C2) yönlendirici (Redirector) mimarisini, Malleable C2 profillerini, SMB Beacon zincirlerini, Domain Fronting mekanizmasını ve SOC performansını ölçen TTD/TTM metriklerini ayrıntılı biçimde açıklar.',
    howSystemWorks:
      'Red Team, savunma ekibinin (SOC/Blue Team) gerçek bir gelişmiş tehdit aktörünün MITRE ATT&CK TTP’lerini ne kadar hızlı tespit edip (TTD: Time To Detect) durdurduğunu (TTM: Time To Mitigate) sınar. Operasyonel güvenlik için asıl C2 sunucusu doğrudan kurum ağına açılmaz; önüne HTTP/HTTPS veya DNS ters vekil yönlendiriciler (Apache mod_rewrite, socat) konur, trafik meşru web isteklerine benzetilir (Malleable C2 + jitter) ve çıkış (egress) denetimleri ölçülür.',
    concepts: [
      {
        heading: 'Red Team vs Sızma Testi (PTES) ve "Crown Jewels" Hedefleme',
        body: 'Klasik bir PTES sızma testinde amaç belirli bir ağ veya uygulama kapsamındaki mümkün olan tüm güvenlik açıklarını bulup listelemektir. Red Team operasyonunda ise amaç kurumun en kritik varlıklarına ("Crown Jewels": kaynak kodu deposu, müşteri/finans veritabanı, Active Directory Domain Admin) gerçekçi bir saldırgan gibi düşük gürültüyle ulaşıp **insan + süreç + teknoloji** üçlüsünün dayanıklılığını ölçmektir. Bir tek açık üzerinden tüm hedefe ulaşılabiliyorsa yüzlerce başka açığı taramaya gerek duyulmaz.',
      },
      {
        heading: 'Assumed Breach (İhlal Varsayımı) Simülasyon Modeli',
        body: 'Gerçek hayatta sıfırıncı gün açıkları veya tek bir çalışanın dikkatsizliği nedeniyle başlangıç erişimi er ya da geç gerçekleşebilir. Assumed Breach modelinde haftalar süren dış sınır deneme-yanılması atlanır; Red Team ekibine doğrudan iç ağda standart yetkili bir iş istasyonu verilerek iç ağ segmentasyonu, EDR telemetrisi, yanal hareket koruması ve SOC müdahale hızı doğrudan test edilir.',
      },
      {
        heading: 'TTD (Tespit Süresi) ve TTM (Müdahale/İyileştirme Süresi) Mühendislik Metrikleri',
        body: 'Red Team başarısı kırılan sistem sayısıyla değil, Mavi Takımın TTD ve TTM metriklerini ne kadar iyileştirdiğiyle ölçülür. **TTD (Time To Detect)**: İlk şüpheli tekniğin (ör. PowerShell karartma veya LSASS erişimi) çalıştırılması ile SOC ekranında doğrulanabilir alarm oluşması arasındaki süredir. **TTM (Time To Mitigate)**: Alarmın analiz edilip hesabın kilitlenmesi, makinenin ağdan izole edilmesi ve C2 çıkışının kesilmesine kadar geçen süredir.',
      },
      {
        heading: 'Katmanlı C2 Altyapısı: Red Baron, Terraform, Lightsail ve Redirector İzolasyonu',
        body: 'Profesyonel Red Team altyapıları (AWS Lightsail, DigitalOcean ve Red Baron Terraform otomasyonu) tek bir C2 sunucusunu doğrudan hedefe açmaz; çünkü hedef Blue Team IP’yi engellediğinde tüm operasyon durur ve sunucu analiz edilir. Bunun yerine öne birden fazla **Redirector** (Apache `mod_rewrite` veya `socat` yönlendirici) yerleştirilir. Yönlendirici yalnızca beklenen User-Agent ve URI kalıplarına uyan trafiği arka plandaki C2 sunucusuna aktarır; diğer tüm güvenlik araştırmacısı veya tarayıcı isteklerini meşru bir web sitesine (`302` / `ProxyPass`) yönlendirir.',
        example: '# Apache mod_rewrite Redirector mantığı (kavramsal savunma analizi):\nRewriteEngine On\nRewriteCond %{HTTP_USER_AGENT} "^Mozilla/5\\.0 \\(Windows NT 10\\.0\\).*$" [NC]\nRewriteRule ^/api/v1/telemetry$ http://10.99.0.10:8080%{REQUEST_URI} [P,L]\nRewriteRule ^.*$ https://meşru-referans-site.example/ [R=302,L]',
      },
      {
        heading: 'Malleable C2 Profilleri, Jitter, SMB Beacon ve Domain Fronting Analizi',
        body: 'Cobalt Strike Malleable C2 profilleri ağ trafiğini meşru SaaS servislerine (ör. jQuery CDN veya Amazon sorguları) benzetmek için HTTP URI, başlıklar, çerezler ve uyku/sapma (`sleeptime`, `jitter`) değerlerini özelleştirir. İç ağda çıkış kısıtlı olduğunda **SMB Beacon**’lar adlandırılmış borular (`\\\\.\\pipe\\...`) üzerinden başka bir iç düğüme zincirlenir. **Domain Fronting** ise TLS Handshake’teki `SNI` alanına CDN’in izin verdiği yüksek itibarlı alan adını yazıp içteki şifreli HTTP `Host` başlığında kendi sunucusunu gösterme tekniğidir (modern Cloudflare/AWS CloudFront sıkı SNI-Host tutarlılığı ile bunu artık engeller).',
      },
      {
        heading: 'Çeşitli C2 Çerçeveleri (Empire, Merlin, PoshC2, dnscat2) ve Blue Team Çıkış Savunması',
        body: 'Değerlendirmelerde PowerShell Empire, p0wnedShell (tek binary C#), Python tabanlı Pupy, PoshC2, HTTP/2 destekli Go tabanlı **Merlin** ve HTTP çıkışının kapalı olduğu yerlerde UDP/53 üzerinden tünel kuran **dnscat2** izleri analiz edilir. Mavi Takım savunması: (1) İstemcilerin doğrudan dış UDP/53 ve 80/443 çıkışını zorunlu kurumsal DNS/Proxy arkasına almak; (2) Proxy’de uzun süreli sabit aralıklı beacon/jitter istatistiklerini (RITA gibi araçlarla) tespit etmek; (3) Named Pipe oluşturma olaylarını (Sysmon Event ID 17/18) izlemektir.',
      },
    ],
    tools: [
      {
        name: 'Red Baron / Terraform & Apache mod_rewrite',
        purpose: 'İzole, yeniden üretilebilir katmanlı C2 yönlendirici (Redirector) altyapısı kurar.',
        howUsed: 'Blue Team yönlendirici farklarını ve ters vekil filtreleme mantığını inceleyerek çıkış (egress) kurallarını sıkılaştırır.',
      },
      {
        name: 'Cobalt Strike / Merlin / PoshC2 / dnscat2',
        purpose: 'Malleable C2, HTTP/2, Named Pipe SMB zinciri ve DNS tünel davranışlarını modeller.',
        howUsed: 'Savunma ekipleri Sysmon 17/18, TLS SNI-Host eşleştirme ve DNS entropi alarmlarını bu profillere göre doğrular.',
      },
    ],
    terminalTitle: 'Red Team C2 Mimarisi, Redirector İzolasyonu & Egress Savunma Kontrolleri',
    terminalLines: [
      '# 1. Katmanlı C2 Altyapısı Topolojisi',
      '# [İç İstemci] --(HTTPS :443 / DNS :53)--> [Redirector 1 / 2] --(Güvenlik Duvarı İzinli)--> [İç C2]',
      '# Kural: C2 sunucusu portları internete tamamen kapalıdır; yalnızca Redirector IP’lerinden erişilir.',
      '',
      '# 2. Blue Team Egress (Çıkış) & Beacon Tespit Kuralları',
      '# - Firewall: İstemci VLAN’ından doğrudan dış UDP/53 ve TCP/53’ü BLOKLA (Sadece iç DNS resolver)',
      '# - Proxy/TLS: SNI != HTTP Host başlığı uyuşmazlığını reddet (Domain Fronting koruması)',
      '# - DNS İzleme: Uzun, yüksek Shannon entropili TXT/A/CNAME alt alan adlarını (dnscat2) alarmla',
      '# - Sysmon Event 17/18 (PipeEvent): Standart dışı Named Pipe SMB beacon zincirlerini izle',
      '# - SIEM Korelasyonu: Sabit aralıklı (%10-20 jitter) periyodik HTTPS oturumlarını RITA/Zeek ile tara',
      '',
      '# 3. Hedef: TTD (İlk tespitten alarma) < 15 dk | TTM (Alarmdan izolasyona) < 30 dk',
    ],
    keyTakeaways: [
      'Red Team’in temel amacı kurumun TTD (tespit) ve TTM (müdahale) sürelerini ölçmek ve azaltmaktır.',
      'Redirector + Malleable C2 + Domain Fronting mimarisini anlamak, proxy SNI-Host kontrolü ve DNS çıkış engellemesini doğru yapılandırmayı sağlar.',
      'İstemcilerden doğrudan dış UDP/53 çıkışını kesmek ve named pipe / beacon periyodikliğini izlemek C2 kanallarının çoğunu yakalar.',
    ],
    quiz: {
      question:
        'Bir Red Team simülasyonunda ana C2 sunucusunun doğrudan internete açılmayıp önüne yalnızca belirli User-Agent ve URI kalıplarını ileten Apache `mod_rewrite` katmanı konmasının temel amacı nedir?',
      options: [
        'İstemci bilgisayarların CPU hızını artırmak',
        'Operasyonel izolasyon sağlamak, yalnızca meşru simülasyon trafiğini C2’ye iletip tarayıcı/analist isteklerini başka yöne saptırmak',
        'Active Directory şifrelerini otomatik silmek',
      ],
      correctIndex: 1,
      explanation:
        'Redirector katmanı asıl C2 altyapısını gizler, savunma/tarayıcı problarını meşru sitelere yönlendirir ve bir yönlendirici engellendiğinde tüm altyapının yanmasını önler.',
    },
  },
  {
    id: 'redteam-02-surekli-kesif-bulut-sirlari',
    number: 2,
    shortTitle: '2. Sürekli Keşif, Bulut (S3) & Sır Taraması',
    title: 'Bölüm 2: Sürekli Dış Saldırı Yüzeyi Keşfi, ndiff, Subdomain Takeover, S3 ACL & GitHub Sır Avcılığı',
    focusTag: 'Red Team · Bölüm 02',
    whatItDoes:
      'Tek seferlik yıllık taramaların neden yetersiz kaldığını; periyodik Nmap/Masscan taramalarını `ndiff` ile kıyaslayarak yeni açılan servisleri yakalamayı, EyeWitness/HTTPScreenshot ile görsel triyajı, ASN/SSL (`sslScrape`, Shodan, Censys), MassDNS/Sublist3r envanterini, sahipsiz CNAME (`tko-subs`) ile Subdomain Takeover’ı, açık AWS S3 kovalarını (`Slurp`) ve GitHub commit geçmişindeki sır sızıntılarını (`TruffleHog`, `git-all-secrets`) adım adım öğretir.',
    howSystemWorks:
      'Kurumsal bulut ortamlarında geliştiriciler her gün yeni sunucu, alt alan adı veya S3 kovası açar. Sürekli keşif (Continuous Recon) otomasyonu tüm ASN IP bloklarını ve DNS kayıtlarını düzenli aralıklarla tarayıp önceki günkü durumla karşılaştırır (`ndiff`). Açık kalan bir yönetim paneli, silinmiş servise bakan dangling CNAME veya Git geçmişinde kalmış bir AWS anahtarı anında savunma ekibine bildirilir.',
    concepts: [
      {
        heading: 'Nmap + `ndiff` Fark Analizi, Masscan ve Görsel Triyaj (EyeWitness / HTTPScreenshot)',
        body: 'Büyük ağlarda `Masscan` saniyede milyonlarca SYN paketiyle canlı portları hızlıca çıkarır; ardından `Nmap` (`-sV -sC -oX`) detaylı servis parmak izi alır. Günlük tarama XML dosyaları `ndiff dun.xml bugun.xml` ile kıyaslandığında dün kapalı olup bugün açılan tek bir geliştirme portu bile anında fark edilir. Yüzlerce HTTP/HTTPS uç noktasına tek tek bakmak yerine `HTTPScreenshot` veya `EyeWitness` tüm portların ekran görüntüsünü alıp tek bir HTML raporunda toplar; varsayılan şifreli Jenkins/Tomcat/Grafana panelleri saniyeler içinde görülür.',
        example: 'nmap -sS -p 80,443,8080,8443 -oX tarama_$(date +%F).xml 10.20.0.0/22\nndiff tarama_dun.xml tarama_bugun.xml',
      },
      {
        heading: 'ASN, BGP Blokları ve SSL/TLS Sertifika İstihbaratı (`sslScrape`, Shodan, Censys)',
        body: 'Bir kurumun gerçek dış yüzeyini bilmek için yalnızca alan adına değil **ARIN / RIPE WHOIS** ve **BGP ASN** kayıtlarına bakılarak tüm IPv4 blokları çıkarılır. Ardından `sslScrape`, `Shodan` ve `Censys` üzerinden bu IP aralıklarındaki TLS sertifikalarının `Common Name (CN)` ve `Subject Alternative Name (SAN)` alanları taranarak resmi DNS listesinde görünmeyen iç/gizli alt alan adları ortaya çıkarılır.',
      },
      {
        heading: 'Alt Alan Adı Keşfi (`Sublist3r`, `Knockpy`, `SubBrute`, `MassDNS`)',
        body: 'Pasif kaynaklardan (Sertifika Şeffaflığı crt.sh, arama motorları, VirusTotal) `Sublist3r` ve `Discover` ile alt alan adları toplanır. Aktif kaba kuvvet aşamasında ise `Knockpy`, `SubBrute` ve yüksek hızlı çözümleyici **`MassDNS`** kullanılarak milyonlarca DNS kaydı saniyeler içinde doğrulanır ve unutulmuş `dev-`, `staging-`, `vpn-` alt alan adları tespit edilir.',
      },
      {
        heading: 'Subdomain Takeover (`tko-subs`) ve AWS S3 Kova Misconfig (`Slurp`, `Bucket Finder`)',
        body: '**Subdomain Takeover**: Kurum `blog.kurum.com` için Heroku, S3, GitHub Pages veya Azure üzerine bir `CNAME` kaydı açıp daha sonra bulut kaynağını siler ancak DNS’teki `CNAME` kaydını silmeyi unutursa (`Dangling CNAME`), başka bir aktör aynı bulut alt adını kendi hesabıyla tescil ederek kurumun resmi alt alan adı üzerinde sayfa ve çerez kontrolü kazanabilir (`tko-subs` ile denetlenir). **S3 Denetimi**: `Slurp` veya `Bucket Finder` kurum adına göre türetilen AWS S3 kovalarında `READ`/`WRITE`/`READ_ACP` izinlerini kontrol eder. Savunma: Tüm hesapta **S3 Block Public Access** açmak ve kaynak silinince DNS CNAME kaydını derhal kaldırmaktır.',
      },
      {
        heading: 'GitHub Sır Avcılığı (`TruffleHog`, `git-all-secrets`) ve Pastebin/E-posta OSINT',
        body: 'Bir geliştirici API anahtarını, veritabanı parolasını veya özel SSH anahtarını commit edip sonraki commit’te silse bile Git tarihçesinde sonsuza kadar kalır. **`TruffleHog`** tüm commit diff’lerini yüksek Shannon entropisi ve bilinen anahtar regex’leriyle (AWS `AKIA...`, Slack, GitHub PAT) tarar; **`git-all-secrets`** kurum çalışanlarının herkese açık depolarını inceler. `SimplyEmail` ve Pastebin izleyicileri ise kurum çalışanlarının e-posta formatlarını ve sızan parolaları izler. Savunma: `gitleaks`/`trufflehog` pre-commit kancası, sızan her anahtarın **derhal iptali (revoke/rotate)** ve HashiCorp Vault / bulut Secrets Manager kullanımıdır.',
      },
    ],
    tools: [
      {
        name: 'Nmap + ndiff + EyeWitness',
        purpose: 'Periyodik port tarama farklarını yakalar ve yüzlerce web arayüzünün ekran görüntüsünü triyaj eder.',
        howUsed: 'Cron/CI üzerinden günlük `ndiff` çalıştırılıp yeni açılan portlar SOC/DevSecOps kanalına alarm olarak düşülür.',
      },
      {
        name: 'TruffleHog & tko-subs & Slurp',
        purpose: 'Git geçmişindeki gizli anahtarları, sahipsiz CNAME (Subdomain Takeover) ve açık S3 kovalarını denetler.',
        howUsed: 'CI/CD hattında sır taraması ve haftalık DNS/bulut hijyen taramasında beyaz şapkalı kontrol aracı olarak kullanılır.',
      },
    ],
    terminalTitle: 'Sürekli Saldırı Yüzeyi & Bulut / Git Sır Denetimi Akışı',
    terminalLines: [
      '# 1. Periyodik Nmap Taraması & Fark Raporu (Shadow IT / Yeni Açılan Portlar)',
      'nmap -sS -T4 -Pn --top-ports 1000 -oX today.xml -iL kurum_asn_ipleri.txt',
      'ndiff yesterday.xml today.xml | grep -E "^\\+|^-"',
      '',
      '# 2. Görsel Web Arayüzü Triyajı (Yönetim Panelleri & Varsayılan Sayfalar)',
      'eyewitness --web -x today.xml -d ./eyewitness_rapor',
      '',
      '# 3. DNS Hijyen (Subdomain Takeover) & S3 Kontrolü',
      'dig +short CNAME eski-test.kurum.com   # Eğer NXDOMAIN/404 bulut hatası veriyorsa CNAME’i SİL!',
      'aws s3api put-public-access-block --bucket kurum-veri \\',
      '  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true',
      '',
      '# 4. Git Geçmişi Sır Taraması & Doğrulama',
      'trufflehog git file://./kurum-repo --only-verified --fail',
    ],
    keyTakeaways: [
      'Sürekli keşif (`ndiff` + görsel triyaj) yalnızca yıllık denetimlerde değil her gün yeni açılan gölge BT servislerini yakalar.',
      'Bulut kaynağı silindiğinde DNS `CNAME` kaydı temizlenmezse Subdomain Takeover doğar; AWS S3’te Block Public Access hesap düzeyinde kilitlenmelidir.',
      'Git geçmişine giren sır yeni commit ile silinmiş olsa bile ifşa olmuş sayılır; anahtar derhal iptal edilip yenilenmelidir.',
    ],
    quiz: {
      question:
        'Bir kurum daha önce `promo.kurum.com` alt alan adını `kurum-promo.herokuapp.com` adresine CNAME ile yönlendirip daha sonra Heroku uygulamasını siler ama DNS kaydını bırakırsa hangi zafiyet oluşur?',
      options: [
        'DNS Cache Poisoning',
        'Subdomain Takeover (Dangling CNAME üzerinden alt alan adının başkasınca ele geçirilmesi)',
        'ARP Spoofing',
      ],
      correctIndex: 1,
      explanation:
        'Hedef bulut hizmeti boşta kaldığı için başka bir kullanıcı aynı Heroku/S3 adını alıp kurumun resmi alt alan adı üzerinde içerik yayınlayabilir; çözüm kullanılmayan CNAME’i DNS’ten silmektir.',
    },
  },
  {
    id: 'redteam-03-modern-web-nodejs-api',
    number: 3,
    shortTitle: '3. Modern Web, Node.js, SSTI, SSRF & XXE',
    title: 'Bölüm 3: Modern Web & Node.js Güvenliği — Bağlamsal XSS, NoSQLi, Deserialization, SSTI, SSRF ve XXE',
    focusTag: 'Red Team · Bölüm 03',
    whatItDoes:
      'Modern JavaScript/Node.js (Express, Pug/Jade, MongoDB) yığınlarında ortaya çıkan karmaşık uygulama zafiyetlerini — bağlama duyarlı XSS (`#{}` vs `!{}`), Polyglot/Blind/DOM XSS, NoSQL operatör enjeksiyonu (`$ne`/`$gt`/Express `qs`), güvensiz `node-serialize` RCE (CVE-2017-5941), Pug SSTI (`%0a=`), dosya yükleme + yol gezintisi ve SSRF (`169.254.169.254`) ile XXE/OOB-XXE açıklarını — teknik sömürü mantığı ve kesin savunma kodlarıyla öğretir.',
    howSystemWorks:
      'Modern web çerçeveleri geleneksel SQLi’yi azaltsa da geliştiricilerin JSON nesnelerini doğrudan veritabanı sorgusuna vermesi (NoSQLi), kaçışsız şablon operatörleri (`!{}`) veya dinamik şablon derlemesi (SSTI) kullanması, güvensiz serileştirme yapması ya da sunucu tarafında kullanıcı URL’sini/XML’ini doğrulamadan işlemesi (SSRF/XXE) tam sunucu ele geçirmesine yol açar.',
    concepts: [
      {
        heading: 'Bağlamsal XSS (Pug `#{}` vs `!{}`), Polyglot, Blind XSS ve DOM XSS',
        body: 'Pug şablonlarında `#{deger}` HTML varlıklarını güvenli biçimde kodlar; ancak `!{deger}` veya `!=` kaçışsız ham HTML basar ve XSS açar. Üstelik `#{deger}` güvenli görünse bile doğrudan `<script>var x = "#{deger}";</script>` gibi bir JS string bağlamına konursa tırnak kaçışıyla yine XSS oluşur! Çoklu bağlamlarda çalışan **Polyglot** yükler, yönetici destek ekranında patlayan **Blind XSS** (`XSSHunter`), `BeEF` tarayıcı kanca riski ve tarayıcı içi `location.hash`/`innerHTML` **DOM XSS** vakalarına karşı **bağlam-duyarlı çıktı kodlama + sıkı CSP (`script-src \'nonce-...\'`) + `HttpOnly` çerez** zorunludur.',
        example: '// Pug GÜVENSİZ: p !{userBio}  veya  script. var u = "#{user}";\n// GÜVENLİ: Sunucuda veriyi güvenli JSON/attribute olarak bağla, inline script içine raw metin gömme.',
      },
      {
        heading: 'NoSQL Enjeksiyonu (`$ne`, `$gt`) ve Express `qs` Köşeli Parantez Riski',
        body: 'MongoDB/Mongoose API’sinde `db.users.findOne({ email: req.body.email, pass: req.body.pass })` yazıldığında, Express `body-parser` JSON içindeki `{"pass": {"$ne": ""}}` nesnesini olduğu gibi MongoDB’ye geçirir ve parola bilmeden giriş yapılabilir. Aynı hata URL query parser (`qs`) üzerinden `GET /login?pass[$ne]=1` şeklinde de tetiklenir! Savunma: Tüm API girdilerini **Zod/Joi** gibi şema doğrulayıcılarla kesin ilkel `string` tipine zorlamak ve anahtar adlarında `$` veya `.` karakterlerini reddetmektir.',
        example: '// Zod ile Kesin NoSQLi Koruması:\nconst LoginSchema = z.object({ email: z.string().email(), password: z.string().min(8) });\nconst parsed = LoginSchema.safeParse(req.body);',
      },
      {
        heading: 'Güvensiz Deserialization (`node-serialize`) ve Pug SSTI Uzaktan Kod Yürütme',
        body: 'Eski `node-serialize` kütüphanesi (CVE-2017-5941) `_$$ND_FUNC$$_` işaretli dizeleri `eval()` benzeri mekanizmayla seriden çıkarırken anında IIFE (`()`) olarak çalıştırır; bu nedenle çerez veya gövdede serileştirilmiş JS nesnesi kabul etmek doğrudan RCE’dir (yalnızca `JSON.parse()` kullanılmalıdır). Benzer biçimde kullanıcının gönderdiği metin doğrudan `pug.render(userTemplate)` içine verilirse satır sonu + değerlendirme (`%0a= global.process.mainModule.require(...)`) ile **Sunucu Taraflı Şablon Enjeksiyonu (SSTI)** oluşur. Ayrıca kullanıcı dosya yüklemesinde yol gezintisi (`../`) dosya adları temizlenmezse şablonların üzerine yazılarak RCE tetiklenebilir.',
      },
      {
        heading: 'SSRF (Server-Side Request Forgery) ve Bulut Metadata (`169.254.169.254`) Riski',
        body: 'Uygulama kullanıcıdan aldığı URL’ye sunucu içinden HTTP isteği atıyorsa (ör. PDF dönüştürücü, webhook, önizleme getirici) saldırgan `http://127.0.0.1:8080/admin` veya AWS/GCP bulut metadata uç noktası `http://169.254.169.254/latest/meta-data/iam/security-credentials/` adresini verip sunucunun IAM rol kimlik bilgilerini çalabilir. Kesin savunma: (1) AWS’de oturum token’ı gerektiren **IMDSv2** zorunlu tutmak (`HttpTokens=required`), (2) İzin verilen dış alan adlarını beyaz listeyle sınırlamak, (3) DNS çözümlemesi sonrası IP’nin loopback/private/link-local aralıkta (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.0.0/16`) olmadığını bağlanmadan önce doğrulamaktır.',
      },
      {
        heading: 'XXE (XML External Entity) ve Bant Dışı OOB-XXE Savunması',
        body: 'XML ayrıştırıcılar DTD (`<!DOCTYPE ...>`) ve harici varlıkları (`<!ENTITY xxe SYSTEM "file:///etc/passwd">`) açık bıraktığında yerel dosyalar okunabilir, `php://filter/convert.base64-encode/resource=...` ile kaynak kodu çıkarılabilir veya yanıt dönmeyen uç noktalarda harici DTD dosyaları üzerinden Bant Dışı (**OOB-XXE**) HTTP/FTP isteğiyle veri dışarı akıtılabilir. Savunma: Tüm XML kütüphanelerinde `disallow-doctype-decl = true` ayarlamak veya mümkünse XML yerine `JSON` kullanmaktır.',
      },
    ],
    tools: [
      {
        name: 'Zod / Joi + Helmet CSP + express-mongo-sanitize',
        purpose: 'Express API’lerinde gelen JSON/query nesnelerini tip düzeyinde doğrular ve XSS/NoSQLi vektörlerini keser.',
        howUsed: 'Tüm route’larda `Schema.safeParse(req.body)` zorunlu tutulur ve `Helmet` ile nonce tabanlı CSP gönderilir.',
      },
      {
        name: 'Burp Suite Collaborator / XSSHunter / AWS IMDSv2',
        purpose: 'Blind XSS, SSRF ve OOB-XXE gibi bant dışı etkileşimleri test eder ve bulutta IAM meta verisini korur.',
        howUsed: 'Güvenlik testinde OOB geri bildirimleri yakalanır; savunmada IMDSv2 ve çıkış beyaz listesi uygulanır.',
      },
    ],
    terminalTitle: 'Node.js / Express Savunma Kodlama & Altyapı Sertleştirme Örneği',
    terminalLines: [
      '// 1. NoSQL Injection Koruması (Express + Zod)',
      'const body = z.object({ username: z.string().max(64), password: z.string().max(128) }).parse(req.body);',
      '',
      '// 2. Deserialization & SSTI Kuralı',
      '// YANLIŞ: const data = serialize.unserialize(req.cookies.profile);',
      '// YANLIŞ: const html = pug.render("p " + req.query.name);',
      '// DOĞRU : const data = JSON.parse(raw);  |  res.render("profile", { name: req.query.name });',
      '',
      '// 3. Dosya Yükleme Yol Gezintisi (Path Traversal) Koruması',
      'const safeName = path.basename(uploadedFile.name).replace(/[^a-zA-Z0-9._-]/g, "_");',
      '',
      '# 4. Bulut SSRF Savunması (AWS EC2 IMDSv2 Zorunluluğu)',
      'aws ec2 modify-instance-metadata-options --instance-id i-0123456789 --http-tokens required',
    ],
    keyTakeaways: [
      'Express + MongoDB uygulamalarında şema/tip doğrulaması (`z.string()`) yapılmazsa `$ne`/`$gt` operatör enjeksiyonu doğar.',
      'Asla kod çalıştıran serileştiriciler (`node-serialize`) veya kullanıcı girdisinden şablon derleme (`pug.render(input)`) kullanmayın.',
      'SSRF’ye karşı bulutta IMDSv2 ve özel IP engellemesi, XXE’ye karşı ise DTD/harici varlıkların tamamen kapatılması zorunludur.',
    ],
    quiz: {
      question:
        'Bir bulut sunucusunda SSRF (Server-Side Request Forgery) zafiyeti üzerinden `169.254.169.254` metadata adresine gidilerek sunucunun geçici IAM erişim anahtarlarının çalınmasını engelleyen temel AWS sertleştirmesi nedir?',
      options: [
        'Sadece Pug şablonlarında `!{}` kullanmak',
        'IMDSv2 (`--http-tokens required`) zorunlu kılmak ve sunucu tarafında özel/link-local IP aralıklarına çıkışı engellemek',
        'JSON yerine XML DTD ayrıştırıcı kullanmak',
      ],
      correctIndex: 1,
      explanation:
        'IMDSv2, metadata erişimi için özel bir `PUT` isteğiyle `X-aws-ec2-metadata-token` başlığı alınmasını şart koşarak klasik `GET` tabanlı SSRF saldırılarını tek başına durdurur.',
    },
  },
  {
    id: 'redteam-04-kurumsal-ag-active-directory',
    number: 4,
    shortTitle: '4. Kurumsal Ağ, Spraying, Responder & Privesc',
    title: 'Bölüm 4: Kurumsal Ağda İlk Tutunma, Password Spraying, LLMNR/NBT-NS Zehirlenmesi ve Windows/Linux Privesc',
    focusTag: 'Red Team · Bölüm 04',
    whatItDoes:
      'Active Directory ortamlarında hesap kilitlemeden yapılan Password Spraying (`Spray`, `Ruler`), yerel ağda yayın isim çözümlemesini hedefleyen LLMNR/NBT-NS/WPAD zehirlenmesi (`Responder`, `Inveigh`, `MultiRelay.py`) ve tek bir istasyona eriştikten sonra uygulanan Windows (`PowerUp`, unquoted service path, WDigest, `Mimikatz`, `SessionGopher`) ile Linux (`LinEnum`, SSH tunneling `-D`/`-L`, `mimipenguin`, çekirdek yamaları) yetki yükseltme/kimlik koruma kontrollerini kapsar.',
    howSystemWorks:
      'İç ağa giren bir tehdit aktörü dışarıdan tek bir standart kullanıcı hesabına ulaşmak için yüksek kilit eşiği olan hesaplarda Password Spraying dener veya yerel alt ağda yanlış yazılmış paylaşımlara (`\\\\dosya_sunucus`) yapılan LLMNR/NBT-NS yayınlarına sahte yanıt vererek NTLMv2 hash / SMB Relay yakalar. Ardından makine içindeki zayıf servis izinleri veya önbellekteki LSASS kimlik bilgileri üzerinden yerel yönetici haklarına sıçrar.',
    concepts: [
      {
        heading: 'Password Spraying (`Spray`) ve Exchange/Outlook (`Ruler`) Güvenliği',
        body: 'Klasik kaba kuvvet tek bir hesaba binlerce parola dener ve hesabı kilitler; **Password Spraying** ise tüm Active Directory kullanıcı listesine (`net user /domain`) 1 veya 2 yaygın parola (ör. `Yaz2026!`) dener ve kilitleme eşiğine takılmaz. Ayrıca tek faktörlü Exchange Web Services / MAPI uç noktalarında **`Ruler`** aracı Global Address List (GAL) çekebilir veya kurbanın Outlook gelen kutusuna gizli kural/form enjekte edebilir. Savunma: Tüm dış servislerde MFA, AD’de Yasaklı Parola Listesi (Azure AD Password Protection) ve EWS/legacy auth kapatmadır.',
      },
      {
        heading: 'LLMNR / NBT-NS / WPAD Zehirlenmesi (`Responder`, `Inveigh`, `MultiRelay.py`)',
        body: 'Bir Windows istemcisi DNS üzerinden bulamadığı bir sunucu adı için yerel ağa broadcast/multicast **LLMNR (UDP 5355)**, **NBT-NS (UDP 137)** ve **WPAD** sorgusu atar. `Responder` veya PowerShell tabanlı `Inveigh` bu sorguya "o sunucu benim" yanıtını dönerek kurbanın NTLMv2 meydan okumalı özetini yakalar; dahası SMB Signing kapalıysa `MultiRelay.py` bu kimlik doğrulamasını başka bir makineye aktararak (SMB Relay) doğrudan kod çalıştırabilir. **Kesin Savunma**: GPO ile LLMNR ve NetBIOS over TCP/IP’yi kapatmak, DNS’te sahte WPAD kaydı önlemek ve **tüm makinelerde SMB Signing’i zorunlu (Always) yapmaktır**.',
        example: '# GPO Savunma Kontrol Listesi:\n# 1. Computer Config -> Admin Templates -> Network -> DNS Client -> Turn off multicast name resolution = Enabled\n# 2. DHCP / NIC -> Disable NetBIOS over TCP/IP\n# 3. GPO: Microsoft network client/server: Digitally sign communications (always) = Enabled',
      },
      {
        heading: 'Windows Yerel Yetki Yükseltme (`PowerUp`, Servis Yolları, `AlwaysInstallElevated`)',
        body: 'Makine üzerinde düşük yetkili kabuk elde edildiğinde `systeminfo` ile eksik yamalar, `PowerUp.ps1` ile de yapılandırma hataları taranır: (1) Tırnaksız servis yolları (`C:\\Program Files\\My App\\svc.exe` içinde boşluk varsa `C:\\Program.exe` aranır), (2) Kullanıcıların yazabildiği servis dizin/ikilileri veya kayıt defteri anahtarları, (3) `AlwaysInstallElevated` kayıt defteri ayarı (`1` ise sıradan kullanıcı `.msi` paketini SYSTEM yetkisiyle kurabilir).',
      },
      {
        heading: 'LSASS Kimlik Sızıntısı: WDigest, `Mimikatz`, `Mimikittenz` ve `SessionGopher`',
        body: 'Eski Windows sistemlerinde `UseLogonCredential=1` ayarı parolaları LSASS belleğinde düz metin tutar (`Mimikatz` `sekurlsa::logonpasswords`). Ayrıca `Mimikittenz` süreç belleklerinden düzenli ifadeyle parola arar; `SessionGopher` ise PuTTY, WinSCP ve RDP dosyalarında saklanmış uzak sunucu kimlik bilgilerini bulur. Savunma: **Windows Defender Credential Guard** (VBS sanallaştırma izolasyonu), **`RunAsPPL = 1`** (LSASS Protected Process Light), `WDigest` devre dışı bırakma ve parola kasası hijyenidir.',
      },
      {
        heading: 'Linux Pivot & Yerel Yetki Analizi (`LinEnum`, `mimipenguin`, SSH Tüneli)',
        body: 'Karma kurumsal ağlarda Linux makineler köprü (pivot) olarak kullanılır: `ssh -D 9050` dinamik SOCKS vekili kurarken, `ssh -L` yerel port yönlendirir. İçeride `LinEnum.sh` ile SUID ikililer, yazılabilir `/etc/passwd` veya cron betikleri denetlenir; `mimipenguin` gnome-keyring/sshd belleğini test eder; eski çekirdeklerde DirtyCOW (CVE-2016-5195) gibi yarış durumu (race condition) hataları kontrol edilir. Savunma: Düzenli çekirdek yaması, SSH `AllowTcpForwarding` kısıtlaması ve SUID temizliğidir.',
      },
    ],
    tools: [
      {
        name: 'Responder / Inveigh / MultiRelay.py',
        purpose: 'Ağdaki LLMNR/NBT-NS/WPAD zehirlenme ve imzasız SMB Relay saldırı yüzeyini test eder.',
        howUsed: 'İç ağ denetiminde zehirlenebilir istemciler tespit edilir; ardından GPO üzerinden LLMNR/NBT-NS kapatılıp SMB Signing zorlanır.',
      },
      {
        name: 'PowerUp / LinEnum / Credential Guard (RunAsPPL)',
        purpose: 'Windows ve Linux makinelerdeki yanlış servis/dosya izinlerini tarar ve LSASS belleğini korur.',
        howUsed: 'Sistem imajları (Golden Image) yayına alınmadan önce `PowerUp`/`LinEnum` ile sıfır bulguya düşürülür.',
      },
    ],
    terminalTitle: 'İç Ağ & Uç Nokta Yetki Sertleştirme Kontrolleri',
    terminalLines: [
      '# 1. Windows: LSASS PPL Koruması ve WDigest Düz Metin Önbelleği Kapatma',
      'reg add HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa /v RunAsPPL /t REG_DWORD /d 1 /f',
      'reg add HKLM\\SYSTEM\\CurrentControlSet\\Control\\SecurityProviders\\WDigest /v UseLogonCredential /t REG_DWORD /d 0 /f',
      '',
      '# 2. Tırnaksız Servis Yollarını (Unquoted Service Paths) Denetleme',
      'wmic service get name,displayname,pathname,startmode | findstr /i "Auto" | findstr /i /v "C:\\Windows\\\\" | findstr /i /v """',
      '',
      '# 3. SMB Signing Durumunu Doğrulama (PowerShell)',
      'Get-SmbServerConfiguration | Select EnableSecuritySignature, RequireSecuritySignature',
      'Get-SmbClientConfiguration | Select EnableSecuritySignature, RequireSecuritySignature',
      '',
      '# 4. Linux: Gereksiz SUID Dosyalarını ve Çekirdek Sürümünü Kontrol Et',
      'find / -perm -4000 -type f 2>/dev/null && uname -r',
    ],
    keyTakeaways: [
      'GPO ile LLMNR/NBT-NS/WPAD’ı kapatmak ve tüm ağda SMB Signing’i zorunlu yapmak Responder/Relay saldırılarını kökünden keser.',
      'WDigest kapatılmalı ve LSASS bellek okumasını durdurmak için Credential Guard + `RunAsPPL=1` etkinleştirilmelidir.',
      'Servis yollarının tırnak içine alınması (`"C:\\...\\svc.exe"`) ve `AlwaysInstallElevated=0` yerel yetki yükseltmeyi önler.',
    ],
    quiz: {
      question:
        'Bir Windows iş istasyonunda DNS çözümleyemediği için ağa yayılan LLMNR/NBT-NS isteklerinin `Responder` ile zehirlenmesini ve `MultiRelay.py` ile başka sunucuya SMB üzerinden aktarılmasını birlikte durduran iki GPO ayarı hangisidir?',
      options: [
        'Telnet servisini açmak ve AlwaysInstallElevated=1 yapmak',
        'LLMNR ve NetBIOS over TCP/IP’yi devre dışı bırakmak + tüm makine ve sunucularda SMB Signing’i zorunlu (Always) yapmak',
        'WDigest UseLogonCredential ayarını 1 yapmak',
      ],
      correctIndex: 1,
      explanation:
        'LLMNR/NetBIOS’u kapatmak yayın zehirlenmesini, SMB Signing’i zorunlu yapmak ise ele geçirilen kimlik doğrulamanın başka bir makineye aktarılmasını (SMB Relay) tamamen engeller.',
    },
  },
  {
    id: 'redteam-05-sosyal-muhendislik-fiziksel-edr-lab',
    number: 5,
    shortTitle: '5. Sosyal Müh., 2FA Oltalama & Fiziksel Erişim',
    title: 'Bölüm 5: Sosyal Mühendislik, 2FA-Uyumlu Oltalama (Evilginx), Belge Güvenliği ve Fiziksel/Wi-Fi Riskleri',
    focusTag: 'Red Team · Bölüm 05',
    whatItDoes:
      'Görsel ikiz alan adlarının (`dnstwist`) ve ters vekil oltalamanın (`ReelPhish`, `evilginx`) TOTP/SMS 2FA kodlarını nasıl atlattığını, Office belge/makro/DDE/HTML Smuggling ve iç ağ CSRF vektörlerini, ayrıca RFID kart klonlama (`Proxmark3`), ağ prizi donanımları (`LAN Turtle`, `Packet Squirrel`), USB `Bash Bunny` ve kurumsal Wi-Fi (`Wifite2`, `eaphammer`) riskleri ile kalıcı savunmaları öğretir.',
    howSystemWorks:
      'Teknoloji sertleştirildiğinde saldırganlar insan faktörüne ve fiziksel çevreye yönelir. Ters vekil oltalama kurban ile gerçek oturum açma sayfası arasına oturarak yalnızca şifreyi değil 2FA kodunu ve oturum çerezini de alır. Fiziksel katmanda ise korumasız bir ethernet prizi veya rozet kartı tüm dış güvenlik duvarlarını anlamsızlaştırabilir; buna karşı FIDO2/WebAuthn, 802.1X NAC ve EAP-TLS devreye alınır.',
    concepts: [
      {
        heading: 'Doppelganger Alan Adları (`dnstwist`) ve 2FA-Uyumlu Oltalama (`ReelPhish` / `evilginx`)',
        body: 'Saldırganlar kurumsal alan adına görsel olarak benzeyen ikiz (typosquatted / IDN homograph) alan adları tescil eder (`dnstwist` ile proaktif izlenir). Klasik oltalama 2FA’ya takılırken, **`evilginx`** ve **`ReelPhish`** gerçek giriş portalının önünde şeffaf bir ters vekil (AiTM — Adversary-in-the-Middle) gibi çalışır; kurban SMS/TOTP kodunu girdiğinde vekil bu kodu gerçek sunucuya iletip dönen aktif oturum çerezini (session cookie) çalar. **Kesin Savunma**: Alan adına (origin) kriptografik olarak bağlı **FIDO2 / WebAuthn (Passkey veya donanım güvenlik anahtarı)** kullanmaktır; sahte alan adında imza üretilmez.',
        example: '# Proaktif Marka & İkiz Alan Adı İzleme:\ndnstwist --registered --mxcheck kurumunuz.com',
      },
      {
        heading: 'Office Belge Vektörleri (`VBad`, `LuckyStrike`, `DDEAUTO`), HTML Smuggling & İç Ağ CSRF',
        body: 'Ekli belgelerde `VBad`/`LuckyStrike` VBA makroları veya makrosuz `DDEAUTO` alanları Word/Excel açıldığında komut çağırabilir; `EmbedInHTML` ve `demiguise` ise zararlı dosyayı HTML/JS içinde dinamik üretip (`HTML Smuggling`) e-posta ağ geçidi imzalarını aşmaya çalışır. İç ağa sızıldığında geliştiricilerin unuttuğu kimlik doğrulamasız Jenkins Script Console üzerinde WebRTC destekli CSRF riskleri bile bulunabilir. Savunma: Office Makro Engelleme (Internet’ten gelen dosyalarda Mark-of-the-Web makro bloku), Attack Surface Reduction (ASR) ve DDE kapatmadır.',
      },
      {
        heading: 'Fiziksel Kartlı Geçiş (RFID) Klonlama (`Proxmark3`) ve DESFire Savunması',
        body: 'Eski 125 kHz (EM410x/HID Prox) ve şifresiz/zayıf 13.56 MHz Mifare Classic kartlar okuma mesafesinden **`Proxmark3`** ile birkaç saniyede okunup boş bir karta kopyalanabilir. Fiziksel güvenlik tasarımında kimlik doğrulamalı AES kriptografisi kullanan **Mifare DESFire EV2/EV3** kartlar, kart okuyucuyla sunucu arasında şifreli iletişim ve yüksek güvenlikli alanlarda biyometrik/PIN ikinci faktör zorunludur.',
      },
      {
        heading: 'Fiziksel Ağ Cihazları (`LAN Turtle`, `Packet Squirrel`) ve USB `Bash Bunny`',
        body: 'Ziyaretçi alanlarındaki veya açık toplantı odalarındaki ağ prizlerine takılan **`LAN Turtle`** (ters OpenVPN/SSH tüneli) veya inline **`Packet Squirrel`**, binayı terk ettikten sonra bile iç ağa uzaktan erişim kapısı açabilir. Kilitli iş istasyonlarına takılan **`Bash Bunny`** ise kendini ağ kartı (RNDIS/ECM) gibi tanıtıp `QuickCreds`/`BunnyTap` ile makinenin kilit ekranı arkasından NTLMv2 hash çekmeye çalışabilir. Savunma: Tüm ağ portlarında **802.1X NAC (Network Access Control)**, kullanılmayan prizleri kapatma ve USB port/HID/Ethernet cihaz kısıtlama politikasıdır.',
      },
      {
        heading: 'Kablosuz Ağ Güvenliği (`Wifite2`, `eaphammer` Evil Twin) ve EAP-TLS',
        body: 'PSK (ortak parola) kullanan Wi-Fi ağlarında `Wifite2` el sıkışma (4-way handshake / PMKID) yakalayıp çevrimdışı sözlük saldırısı deneyebilir. Kurumsal WPA2-Enterprise ağlarda ise `eaphammer` gibi araçlar aynı SSID ile sahte Evil Twin erişim noktası açıp istemcilerin MSCHAPv2 kimlik bilgilerini toplamaya çalışır; hatta sertifika doğrulamasını dikkate almayan cihazlar bağlanır. Kesin Savunma: İstemci cihazların **sunucu sertifikasını sıkı doğrulaması** (Radius CA sabitlenmesi) veya daha iyisi parolasız **EAP-TLS (karşılıklı istemci + sunucu sertifikası)** ile WPA3-Enterprise kullanmaktır.',
      },
    ],
    tools: [
      {
        name: 'dnstwist & FIDO2 / WebAuthn',
        purpose: 'Taklit alan adlarını erken tespit eder ve AiTM (ters vekil) oltalamasını kriptografik olarak imkânsız kılar.',
        howUsed: 'Günlük `dnstwist` taramaları alan adı ekibine düşer; kritik tüm çalışan hesapları Passkey/FIDO2 ile korunur.',
      },
      {
        name: '802.1X NAC & EAP-TLS + ASR Kuralları',
        purpose: 'Yetkisiz dropbox (LAN Turtle) cihazlarını ve sahte Enterprise Wi-Fi / Office makro saldırılarını önler.',
        howUsed: 'Switch portlarında 802.1X kimlik doğrulaması ve uç noktalarda Microsoft Defender ASR kuralları etkinleştirilir.',
      },
    ],
    terminalTitle: 'Sosyal Mühendislik, Fiziksel Erişim (NAC) & Wi-Fi Sertleştirme Akışı',
    terminalLines: [
      '# 1. İkiz Alan Adı (Typosquatting) Proaktif Tespiti',
      'dnstwist --registered --format json kurum.com > ikiz_alan_adlari.json',
      '',
      '# 2. Switch Port Güvenliği (LAN Turtle / Packet Squirrel Önleme)',
      'dot1x system-auth-control',
      'interface GigabitEthernet1/0/12',
      '  authentication port-control auto   # Sertifikasız cihaz ağa IP/VLAN alamaz!',
      '',
      '# 3. Microsoft Defender ASR (Office Makro & DDE Engelleme)',
      'Add-MpPreference -AttackSurfaceReductionRules_Ids D4F940AB-401B-4EFC-AADC-AD5F3C50688A -AttackSurfaceReductionRules_Actions Enabled',
      '',
      '# 4. Kimlik & Wi-Fi Altın Kuralı',
      '# - TOTP/SMS yerine Phishing-Resistant MFA: FIDO2 / WebAuthn Passkey',
      '# - Kurumsal Wi-Fi: WPA2/3-Enterprise EAP-TLS + Radius Sunucu Sertifika Doğrulama',
    ],
    keyTakeaways: [
      'Ters vekil oltalama (Evilginx/ReelPhish) SMS ve TOTP kodlarını aktarabilir; yalnızca FIDO2/WebAuthn origin doğrulaması kesindir.',
      'Fiziksel kartlarda Mifare Classic yerine DESFire EV2/EV3, ağ prizlerinde 802.1X NAC, USB’lerde cihaz sınıfı kısıtlaması uygulanmalıdır.',
      'Kurumsal Wi-Fi’da Evil Twin (`eaphammer`) riskine karşı sunucu sertifika doğrulaması zorunlu kılınmalı ve EAP-TLS tercih edilmelidir.',
    ],
    quiz: {
      question:
        'Bir ofis toplantı odasındaki ethernet prizine gizlice takılan `LAN Turtle` veya `Packet Squirrel` donanımının iç ağa erişmesini engelleyen en etkili ağ mimarisi kontrolü hangisidir?',
      options: [
        'Sadece duvar prizinin üzerine uyarı etiketi yapıştırmak',
        'Tüm erişim switch portlarında sertifika/kimlik doğrulamalı 802.1X Network Access Control (NAC) uygulamak ve boş portları kapatmak',
        'Yalnızca HTTP portunu 8080’e taşımak',
      ],
      correctIndex: 1,
      explanation:
        '802.1X NAC doğrulanmış makine sertifikası veya kimlik bilgisi sunamayan yabancı bir donanım kutusunun ağa bağlanmasını daha 2. katmanda engeller.',
    },
  },
  {
    id: 'redteam-06-kerberos-bloodhound-savunma',
    number: 6,
    shortTitle: '6. AD BloodHound, Kerberoasting & DCSync',
    title: 'Bölüm 6: Active Directory Saldırı Yolu Grafiği (BloodHound), Yanal Hareket, Kerberoasting, DCSync ve AD Tiering',
    focusTag: 'Red Team · Bölüm 06',
    whatItDoes:
      'Active Directory ortamlarında `PowerView` ve `BloodHound`/`SharpHound` ile ACL/ACE yetki zincirlerinin (GenericAll, WriteDacl, ForceChangePassword) nasıl grafikleştirildiğini, `CrackMapExec`, WMI, DCOM (`ShellBrowserWindow`) ve Pass-the-Hash ile yanal hareketi, Kerberoasting (`setspn` + Hashcat maske/kural saldırıları), `DCSync`/`VSS`/`NinjaCopy` ile `krbtgt` risklerini ve bunları tamamen kapatan LAPS, gMSA, AES-256 ile AD Tiering mimarisini öğretir.',
    howSystemWorks:
      'Büyük Active Directory yapılarında Domain Admin yetkisi her zaman doğrudan bir zafiyetle alınmaz; bir iş istasyonunda oturumu açık bir BT destekçisinin üye olduğu grubun başka bir OU üzerinde `WriteDacl` hakkına sahip olması zincirleme geçiş yaratır. BloodHound bu gizli yolları görselleştirir; Kerberoasting ise herhangi bir domain kullanıcısının servis hesapları (SPN) için istediği TGS biletinin çevrimdışı kırılmasına dayanır.',
    concepts: [
      {
        heading: 'Durumsal Farkındalık: `PowerView`, `BloodHound` ve SharpHound Graf Analizi',
        body: 'Active Directory kullanıcıları varsayılan olarak nesnelerin çoğunu okuyabilir. `PowerView` ve **`BloodHound`** (`SharpHound` veri toplayıcısı) bilgisayar oturumlarını (`HasSession`), yerel yönetici haklarını (`AdminTo`) ve ACL/ACE yetkilerini (`GenericAll`, `WriteOwner`, `WriteDacl`, `AddMember`) Neo4j graf veri tabanında birleştirerek en kısa "Domain Admin Yolu"nu hesaplar. **Mavi Takım Kullanımı**: Savunma ekipleri BloodHound’u kendi ağlarında düzenli çalıştırarak gereksiz `GenericAll`/`WriteDacl` izinlerini ve yüksek yetkili hesapların standart iş istasyonlarına oturum açmasını temizler.',
        example: '# SharpHound ile Mavi Takım İç Denetim Veri Toplama:\nSharpHound.exe -c All --ZipFileName ad_audit.zip\n# BloodHound sorgusu: "Shortest Paths to Domain Admins from Owned Principals"',
      },
      {
        heading: 'Yanal Hareket Vektörleri: `CrackMapExec`, WMI, DCOM, `PSInject` ve Pass-the-Hash',
        body: 'Birden çok bilgisayarda aynı yerel yönetici parolası kullanıldığında bir makineden elde edilen NTLM hash ile şifre çözmeye bile gerek kalmadan ağdaki diğer tüm makinelerde oturum açılabilir (**Pass-the-Hash** — `CrackMapExec` ile hızlı doğrulama). Hareket yöntemleri arasında SMB/PsExec dışında WMI (`wmic /node:... process call create`), DCOM (`ShellBrowserWindow` / `MMC20.Application`) ve bellekteki başka bir sürece enjekte olan **`PSInject`** bulunur. **Kesin Savunma**: Her makineye otomatik benzersiz, düzenli dönen yerel Admin parolası veren **Windows LAPS** ve uzak yönetimde WMI/WinRM için yönetim ağı (Jump Host) kısıtlamasıdır.',
      },
      {
        heading: 'Kerberoasting Mimarisi (`setspn`, TGS Biletleri & Hashcat)',
        body: 'Kerberos’ta Hizmet Asıl Adı (**SPN**) atanmış bir kullanıcı hesabının (ör. SQL veya IIS servis hesabı) sunduğu servise erişmek için herhangi bir domain kullanıcısı Domain Controller’dan **TGS (Ticket Granting Service)** bileti isteyebilir. Bu bilet hedef servis hesabının NTLM/AES anahtarıyla şifrelenip istemciye geri gönderildiğinden saldırgan hiçbir servisle iletişim kurmadan bileti belleğe alıp (**Kerberoasting**) çevrimdışı GPU’da `Hashcat` (`-m 13100` RC4 veya `-m 19700` AES, maske/kural saldırıları) ile kırabilir. **Kesin Savunma**: Kullanıcı servis hesaplarını 120 karakterlik otomatik dönen **gMSA (Group Managed Service Accounts)** hesaplarına geçirmek ve hesaplarda yalnızca **AES-256** Kerberos şifrelemesini zorlamaktır.',
      },
      {
        heading: 'DCSync, `krbtgt`, VSS/NinjaCopy ve Active Directory Tiering Savunması',
        body: 'Domain Controller (DC) üzerinde `DS-Replication-Get-Changes` ve `DS-Replication-Get-Changes-All` yetkilerine sahip bir hesap, kendi makinesini başka bir DC gibi göstererek (**DCSync** — `lsadump::dcsync`) `krbtgt` dahil tüm domain kullanıcılarının parola özetlerini ağ üzerinden çekebilir (benzer şekilde DC’de yerel erişimle `VSS`/`NinjaCopy` `ntds.dit` kopyalayabilir). **Savunma**: (1) Replikasyon yetkilerini yalnızca gerçek DC nesneleriyle sınırla; (2) SIEM’de Event ID **4662** (`1131f6aa...` / `1131f6ad...` GUID’leri) için DC-dışı kaynak IP alarmları kur; (3) **AD Tiering Modeli** (Tier-0 DC/PKI hesapları asla Tier-1 sunucuda veya Tier-2 kullanıcı PC’sinde oturum açmaz) ve **Protected Users** grubunu uygula.',
      },
    ],
    tools: [
      {
        name: 'BloodHound / SharpHound (Mavi Takım Denetimi)',
        purpose: 'Active Directory içindeki gizli ACL/ACE ve oturum geçiş yollarını görselleştirir.',
        howUsed: 'Aylık düzenli çalıştırılarak `Domain Admins` hedefine giden kısa yollar ve aşırı yetkilendirilmiş servis hesapları budanır.',
      },
      {
        name: 'Windows LAPS & gMSA + Protected Users',
        purpose: 'Paylaşılan yerel Admin parolası riskini (PtH) ve kırılabilir SPN servis parolalarını (Kerberoasting) ortadan kaldırır.',
        howUsed: 'Tüm iş istasyonlarında LAPS, tüm servislerde gMSA ve Tier-0 yöneticilerde `Protected Users` güvenlik grubu devreye alınır.',
      },
    ],
    terminalTitle: 'Active Directory Savunma: SPN/gMSA, LAPS & DCSync Event 4662 Denetimi',
    terminalLines: [
      '# 1. Kerberoasting Yüzeyi Denetimi (Kullanıcı tabanlı SPN hesaplarını bul)',
      'Get-ADUser -Filter {ServicePrincipalName -ne "$null"} -Properties ServicePrincipalName,PasswordLastSet |',
      '  Select-Object SamAccountName, ServicePrincipalName, PasswordLastSet',
      '# Eylem: Bu hesapları 120-karakterli gMSA (New-ADServiceAccount) hesabına taşı & AES256 aç.',
      '',
      '# 2. Tehlikeli DCSync Yetkisine Sahip DC-Dışı Hesapları Tespit Et (PowerShell)',
      '# Replicating Directory Changes (1131f6aa-9c07-11d1-f79f-00c04fc2dcd2)',
      '# Replicating Directory Changes All (1131f6ad-9c07-11d1-f79f-00c04fc2dcd2)',
      '# Eylem: Domain Controllers ve Enterprise Domain Controllers dışındaki tüm izinleri kaldır.',
      '',
      '# 3. Tier-0 Hesaplar için Protected Users (Credential Delegation & DES/RC4 yasaklar)',
      'Add-ADGroupMember -Identity "Protected Users" -Members "tier0_admin1"',
    ],
    keyTakeaways: [
      'BloodHound ile Mavi Takımın kendi AD grafiğini sürekli denetlemesi, görünmeyen ACL/ACE sıçrama yollarını kapatır.',
      'Pass-the-Hash’i durdurmak için Windows LAPS, Kerberoasting’i durdurmak için gMSA + AES-256 zorunludur.',
      'DCSync yalnızca Domain Controller’lara ait olmalıdır; DC dışından gelen her `4662` replikasyon isteği kritik alarmdır.',
    ],
    quiz: {
      question:
        'Herhangi bir domain kullanıcısının SPN tanımlı bir servis hesabı için TGS bileti isteyip çevrimdışı GPU (`Hashcat`) ile kırmasını (Kerberoasting) kalıcı olarak engelleyen en güçlü Microsoft çözümü nedir?',
      options: [
        'Tüm servis hesaplarının parolasını 6 haneli sayı yapmak',
        'Servis hesaplarını 120+ karakterli otomatik dönen gMSA (Group Managed Service Accounts) olarak yapılandırıp AES-256 zorlamak',
        'LLMNR protokolünü zorunlu açmak',
      ],
      correctIndex: 1,
      explanation:
        'gMSA hesaplarının 120+ baytlık rastgele parolaları Active Directory tarafından otomatik yönetilir ve döndürülür; ayrıca AES-256 kullanımı TGS biletinin çevrimdışı kırılmasını pratik olarak imkânsız kılar.',
    },
  },
  {
    id: 'redteam-07-edr-lolbins-etw-tespit',
    number: 7,
    shortTitle: '7. AV/EDR Atlatma Analizi & LOLBins Tespit',
    title: 'Bölüm 7: İmza Atlatma, Bellek İçi Yürütme, LOLBins (MSBuild/Regsvr32), ETW/AMSI & Davranışsal Tespit Mühendisliği',
    focusTag: 'Tespit Mühendisliği · Bölüm 07',
    whatItDoes:
      'Klasik imza tabanlı antivirüslerin neden aşılabildiğini (`SetWindowsHookEx`, ROT/XOR karartma, dinamik `GetProcAddress`, bellek içi `thpDropper`/Stage 0 PIC), `SharpShooter` ve `Invoke-Obfuscation` karartmasını, `NPS`/`SharpPick` ile `powershell.exe` çağırmadan `System.Management.Automation.dll` çalıştırmayı, `MSBuild`/`Regsvr32` ile AppLocker atlatmayı, ETW günlük körleştirmeyi ve bunların her birini yakalayan modern WDAC/AMSI/Sysmon davranışsal tespit kurallarını öğretir.',
    howSystemWorks:
      'Saldırganlar diske zararlı `.exe` yazıp `powershell.exe` çalıştırdığında kolayca yakalandıkları için tamamen bellekte (fileless) veya Windows’un kendi imzalı sistem araçları (**LOLBins**: Living Off the Land Binaries) üzerinden çalışmayı dener. Savunma mühendisliği, statik dosya imzası yerine süreç soy ağacını, belleğe .NET CLR yüklenmesini, ETW/AMSI bütünlüğünü ve AppLocker/WDAC katı kurallarını izler.',
    concepts: [
      {
        heading: 'Statik İmza Atlatma Mekanizmaları: Dinamik API, Karartma ve Bellek İçi Yükleme',
        body: 'Klasik AV imzalarını aşmak için kullanılan teknikler şunlardır: (1) Sabit stringleri gizlemek (ör. ROT6/XOR kodlama), (2) PE Import Address Table (IAT) içinde şüpheli API’leri açıkça listelemek yerine çalışma zamanında **`GetProcAddress` / `LoadLibrary`** ile dinamik çözmek, (3) `SetWindowsHookEx` gibi meşru Windows API’lerini incelemek, (4) Diske hiç dosya bırakmadan bellek içi enjeksiyon (`thpDropper`, Stage 0 PIC). **Savunma Sonucu**: Yalnızca dosya hash/imzası yeterli değildir; EDR davranış sensörleri ve bellek taraması şarttır.',
      },
      {
        heading: 'PowerShell Karartma (`Invoke-Obfuscation`) ve Unmanaged PowerShell (`NPS` / `SharpPick`)',
        body: 'Yöneticiler `powershell.exe` yürütmesini izlemeye aldığında saldırganlar iki yol dener: `Invoke-Obfuscation` ile komutları tanınmaz hâle getirmek ya da **`Not PowerShell (NPS)` / `SharpPick`** ile `powershell.exe` sürecini hiç başlatmadan doğrudan .NET alt katmanı olan **`System.Management.Automation.dll`**’i başka bir süreç içine yükleyip çalıştırmak. **Tespit Kuralı**: `powershell.exe` dışı bir sürecin (ör. `rundll32.exe` veya `notepad.exe`) `System.Management.Automation.ni.dll` yüklemesini (Sysmon Event ID **7 — ImageLoad**) ve **Script Block Logging (Event ID 4104)** olaylarını yakalamaktır.',
        example: '# Tespit Mantığı (Sysmon Event ID 7 - ImageLoad):\n# ImageLoaded endswith "System.Management.Automation.ni.dll"\n# AND Image NOT IN ("powershell.exe", "pwsh.exe", "sdiagnhost.exe") -> YÜKSEK ÖNCELİKLİ ALARM!',
      },
      {
        heading: 'LOLBins & AppLocker Atlatma (`MSBuild.exe`, `Regsvr32`, `SharpShooter`)',
        body: 'Standart AppLocker yol kuralları `C:\\Windows` altındaki Microsoft imzalı araçlara izin verdiğinde `MSBuild.exe` (C# satır içi görev XML dosyası derleyip çalıştırır), `Regsvr32.exe` (Squiblydoo `.sct` betik nesnesi) veya `SharpShooter` (HTA/JS/VBS/XSL) beyaz listeyi aşmaya çalışır. **Savunma**: (1) Klasik AppLocker yerine çekirdek tabanlı **WDAC (Windows Defender Application Control)** kullanmak, (2) Geliştirici olmayan iş istasyonlarında `MSBuild.exe` ve `csc.exe` çalıştırmayı engellemek, (3) Süreç ebeveyn-çocuk ilişkilerini (`WINWORD.EXE -> msbuild.exe` / `regsvr32.exe`) izlemektir.',
      },
      {
        heading: 'AMSI ve ETW Bütünlük İzleme ile "Internal Monologue" Tespiti',
        body: 'Gelişmiş yükler Windows’un Antimalware Scan Interface (**AMSI**) veya Event Tracing for Windows (**ETW**) işlevlerini kendi süreç belleğinde (`NtTraceEvent` yama) susturmaya çalışabilir; ayrıca `Internal Monologue` yerel NTLM yanıtlarını SSPI üzerinden elde etmeye çalışır. **Savunma**: Çekirdek tabanlı EDR (ETW Threat Intelligence sağlayıcısı — kullanıcı modu bellek müdahalesiyle kapatılamaz!), korunan süreçler (PPL) ve süreç belleğindeki şüpheli `PAGE_EXECUTE_READWRITE` (RWX) anonim bellek bölgelerini alarmla izlemektir.',
      },
    ],
    tools: [
      {
        name: 'Sysmon (Event ID 1, 7, 8, 10, 17)',
        purpose: 'Süreç oluşturma, DLL yükleme (Unmanaged PS), bellek enjeksiyonu ve Named Pipe olaylarını detaylı loglar.',
        howUsed: 'SwiftOnSecurity veya Olaf Hartong `sysmon-modular` yapılandırmasıyla tüm uç noktalara kurulur.',
      },
      {
        name: 'WDAC (Windows Defender Application Control) & AMSI',
        purpose: 'Onaylı olmayan kod ve LOLBins/script tabanlı yüklerin yürütülmesini çekirdek seviyesinde engeller.',
        howUsed: 'Gereksiz derleyici/script motorları (MSBuild, HTA, WSH) standart kullanıcı iş istasyonlarında bloklanır.',
      },
    ],
    terminalTitle: 'Sysmon, PowerShell 4104 & LOLBins Tespit Mühendisliği Kuralları',
    terminalLines: [
      '# 1. PowerShell Script Block Logging (4104) & Module Logging Aktifleştirme (GPO / Registry)',
      'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging" /v EnableScriptBlockLogging /t REG_DWORD /d 1 /f',
      '',
      '# 2. Yüksek Güvenli Davranışsal Tespit Kuralları (SIEM / Sigma Mantığı)',
      '# KURAL A (LOLBin Parent-Child): parent_image IN [winword.exe, excel.exe, outlook.exe]',
      '#          AND image IN [powershell.exe, cmd.exe, msbuild.exe, regsvr32.exe, mshta.exe]',
      '# KURAL B (Unmanaged PowerShell): Sysmon ID=7 ImageLoaded="*System.Management.Automation*"',
      '#          AND Image!="powershell.exe"',
      '# KURAL C (LSASS Erişim / Internal Monologue): Sysmon ID=10 TargetImage="*lsass.exe"',
      '#          AND GrantedAccess IN [0x1010, 0x1410, 0x1FFFFF]',
      '# KURAL D (Obfuscation): PowerShell 4104 içinde yüksek özel karakter oranı / `-enc` / `AmsiUtils`',
    ],
    keyTakeaways: [
      'Unmanaged PowerShell (`NPS`/`SharpPick`), `powershell.exe` çağırmadan `System.Management.Automation.dll` yüklediği için Sysmon ImageLoad (Event ID 7) ile yakalanır.',
      'Standart kullanıcılarda `MSBuild.exe` ve `Regsvr32` gibi LOLBins yürütmeleri WDAC ile kısıtlanmalı ve parent-child anomalileri izlenmelidir.',
      'Kullanıcı modunda AMSI/ETW yamalamaya karşı çekirdek seviyesi ETW-TI sensörleri ve Event ID 4104 birlikte kullanılmalıdır.',
    ],
    quiz: {
      question:
        'Saldırganların `powershell.exe` çalıştırmadan C# içinden doğrudan PowerShell motorunu bellekte yüklediği (`NPS` / `SharpPick`) tekniği yakalamak için hangi Sysmon telemetri olayı kritik önem taşır?',
      options: [
        'Sadece dosya adı değişikliği',
        'Sysmon Event ID 7 (ImageLoad): `powershell.exe` dışındaki bir sürecin `System.Management.Automation.ni.dll` yüklemesi',
        'DHCP IP yenileme kaydı',
      ],
      correctIndex: 1,
      explanation:
        'Unmanaged PowerShell araçları `.exe` sürecini başlatmasa bile .NET PowerShell kütüphanesini (`System.Management.Automation`) belleğe yüklemek zorundadır; bu da Event ID 7 ile net biçimde görülür.',
    },
  },
  {
    id: 'redteam-08-detectionlab-splunk-raporlama',
    number: 8,
    shortTitle: '8. DetectionLab, Splunk/osquery & Red Team Raporu',
    title: 'Bölüm 8: DetectionLab Kurulum Mimarisi, WEF + Sysmon + Splunk + Kolide Fleet ve Post-Game Red Team Raporlaması',
    focusTag: 'Tespit Mühendisliği · Bölüm 08',
    whatItDoes:
      'Red Team ile Blue Team’in birlikte çalışması (Purple Teaming) için standart açık kaynak test laboratuvarı olan **DetectionLab** topolojisini (`dc`, `wef`, `win10`, `logger` — Windows Event Forwarding, Sysmon, Splunk, osquery/Kolide Fleet), tespit kuralı geliştirme döngüsünü ve kurumsal Red Team operasyonunun çıktısı olan Post-Game Raporlama (IOC/IOA, Attack Timeline, TTD/TTM iyileştirme planı) standardını öğretir.',
    howSystemWorks:
      'Tespit kuralı yazıp hiç test etmemek kör uçuş yapmaktır. DetectionLab Vagrant/Packer veya bulut şablonlarıyla dakikalar içinde gerçek bir Active Directory + Windows 10 + merkezi günlük toplayıcı (WEF + Splunk + osquery) kurar. Mühendisler tek bir tekniği bu laboratuvarda çalıştırıp Splunk’ta tam olarak hangi Event ID ve alanların oluştuğunu görür ve yanlış pozitif oranı düşük kalıcı kurallar üretir.',
    concepts: [
      {
        heading: 'DetectionLab Topolojisi ve Bileşenleri (`dc`, `wef`, `win10`, `logger`)',
        body: 'Chris Long tarafından geliştirilen **DetectionLab**, savunma mühendisleri için önceden sertleştirilmiş izleme altyapısı sunar: (1) **`dc.windomain.local`**: Active Directory Domain Controller ve GPO sunucusu. (2) **`wef.windomain.local` / `logger`**: Tüm makinelerden Windows Event Forwarding (WEF) ile olayları toplayan, **Splunk** SIEM ve **Kolide Fleet (`osquery`)** barındıran merkez. (3) **`win10.windomain.local`**: Üzerinde **Sysmon**, PowerShell 4104, Gelişmiş Denetim Politikası (4688 komut satırı dahil) ve `osquery` ajanı yüklü uç nokta.',
      },
      {
        heading: 'Hipotez -> Simülasyon -> Telemetri -> Kural (Detection Engineering) Döngüsü',
        body: 'Modern tespit mühendisliği 4 adımda işler: (1) MITRE ATT&CK’ten bir teknik seç (ör. T1558.003 Kerberoasting veya T1003.006 DCSync). (2) DetectionLab’de izole biçimde tekniği çalıştır. (3) Splunk’ta `index=wineventlog` veya `source="XmlWinEventLog:Microsoft-Windows-Sysmon/Operational"` üzerinden oluşan Event ID’leri (ör. `4769` RC4 ticket encryption `0x17`, `4662` DS-Replication) incele. (4) Gürültüyü filtreleyip yüksek doğruluklu uyarı kuralı (Sigma/SPL) yaz.',
        example: '# Splunk SPL — Kerberoasting RC4 Şifreleme Şüphesi (Event ID 4769):\nindex=wineventlog EventCode=4769 Ticket_Encryption_Type=0x17 Service_Name!="*$" Service_Name!="krbtgt"\n| stats count by Account_Name, Service_Name, Client_Address',
      },
      {
        heading: 'Kolide Fleet & `osquery` ile Proaktif Tehdit Avcılığı (Threat Hunting)',
        body: 'Loglar geçmişte ne olduğunu söylerken **`osquery`** ve yönetim arayüzü Fleet, filodaki tüm uç noktaları anlık bir SQL veri tabanı gibi sorgular (`SELECT name, path FROM processes WHERE on_disk = 0;` — diskteki dosyası silinmiş çalışan süreçler veya `SELECT * FROM listening_ports;` — yetkisiz açık portlar). Böylece geçmiş logda yakalanmamış kalıcılık mekanizmaları bile avlanabilir.',
      },
      {
        heading: 'Post-Game Red Team Raporlama Standardı ve Purple Team Geri Bildirimi',
        body: 'Red Team raporu klasik sızma testi gibi sadece açık listesi vermez; 5 zorunlu bölüm içerir: (1) **Yönetici Özeti & Hedef Başarı Durumu** (Crown Jewels erişimi ve iş etkisi); (2) **TTD / TTM Zaman Çizelgesi (Attack Timeline)** — her TTP’nin UTC saati, kaynak/hedef IP ve SOC’un görüp görmediği tablo; (3) **IOC ve IOA Listesi** (kullanılan alan adları, hash’ler, komut kalıpları); (4) **Blue Team / IR Boşluk Analizi** (neden alarm üretilmediği); (5) **Adım Adım Tespit & Sertleştirme Reçetesi**.',
      },
    ],
    tools: [
      {
        name: 'DetectionLab (Vagrant / Splunk / WEF / Sysmon)',
        purpose: 'Gerçekçi AD + uç nokta telemetrisini tek komutla ayağa kaldırarak tespit kurallarını doğrulamayı sağlar.',
        howUsed: 'Her yeni savunma kuralı üretime alınmadan önce DetectionLab’de çalıştırılıp telemetri doğrulaması yapılır.',
      },
      {
        name: 'osquery & Kolide Fleet',
        purpose: 'Tüm uç noktaların süreç, zamanlanmış görev, açık soket ve kayıt defteri durumunu SQL ile sorgular.',
        howUsed: 'Anlık tehdit avcılığı ve kalıcılık (persistence) taramalarında filodaki tüm bilgisayarlara sorgu gönderilir.',
      },
    ],
    terminalTitle: 'DetectionLab Splunk SPL & osquery Tehdit Avcılığı Sorguları',
    terminalLines: [
      '# 1. Splunk — Şüpheli PowerShell & EncodedCommand İzleme (Event 4688 + Sysmon 1)',
      'index=wineventlog (EventCode=4688 OR EventCode=1) Image="*\\powershell.exe"',
      '| search CommandLine="*-enc*" OR CommandLine="*FromBase64String*" OR CommandLine="*DownloadString*"',
      '| table _time, host, User, ParentImage, CommandLine',
      '',
      '# 2. osquery — Diskten Silinmiş Ama Bellekte Hâlâ Çalışan Süreçleri Bul (Linux/Mac/Win)',
      'SELECT pid, name, path, cmdline FROM processes WHERE on_disk = 0;',
      '',
      '# 3. osquery — Zamanlanmış Kalıcılık (Scheduled Tasks / Services) Denetimi',
      'SELECT name, action, next_run_time, enabled FROM scheduled_tasks WHERE enabled = 1;',
      '',
      '# 4. Post-Game Rapor Çıktısı: Timeline + TTD/TTM + IOC/IOA + Sigma Kuralı',
    ],
    keyTakeaways: [
      'DetectionLab (DC + WEF + Sysmon + Splunk + Fleet), her yeni saldırı tekniği için sıfırdan tespit kuralı yazıp doğrulamanın en pratik yoludur.',
      'osquery filodaki makineleri SQL gibi sorgulayarak diskte olmayan süreçleri ve gizli kalıcılık mekanizmalarını anında ortaya çıkarır.',
      'Red Team raporunun değeri bulduğu zafiyetlerden çok zaman çizelgesi (Attack Timeline) ve SOC kör noktalarını kapatan tespit önerileridir.',
    ],
    quiz: {
      question:
        'Active Directory ortamında Kerberoasting şüphesini Splunk üzerinden yakalamak için Event ID `4769` kayıtlarında hangi zayıf şifreleme tipinin ve filtrelemenin aranması en yüksek doğruluk sağlar?',
      options: [
        'Event ID 4624 başarılı oturum açma ve AES-256 kullanımı',
        '`Ticket_Encryption_Type=0x17` (RC4) olan ve makine hesabı (`*$`) ya da `krbtgt` olmayan TGS istekleri',
        'Sadece ICMP ping paketleri',
      ],
      correctIndex: 1,
      explanation:
        'Kerberoasting araçları genellikle çevrimdışı kırması çok daha hızlı olan RC4 (`0x17`) şifrelemesini talep eder; makine hesapları ve `krbtgt` hariç tutulduğunda güçlü bir anomali göstergesi verir.',
    },
  },
];

export const IOT_SECURITY_MODULES: CyberModule[] = [
  {
    id: 'iot-01-temeller-vaka-yuzey',
    number: 1,
    shortTitle: '1. IoT Güvenliği, Vakalar & Saldırı Yüzeyi',
    title: 'Bölüm 1: IoT Ekosistemi, 8 Gerçek Dünya Vaka Analizi ve 3 Katmanlı Saldırı Yüzeyi Haritalama',
    focusTag: 'IoT Güvenliği · Bölüm 01',
    whatItDoes:
      'Nesnelerin İnterneti (IoT) cihazlarının neden klasik BT sistemlerinden çok farklı tehdit modellerine sahip olduğunu, tarihsel 8 büyük gerçek dünya IoT güvenlik vakasının kök nedenlerini ve herhangi bir akıllı cihazı incelerken ya da tasarlarken izlenen 3 katmanlı saldırı yüzeyi haritalama metodolojisini kapsamlı biçimde öğretir.',
    howSystemWorks:
      'Bir IoT çözümü tek başına plastik bir kutu değildir; gömülü PCB donanımı, flash bellekteki aygıt yazılımı (firmware), mobil/web kontrol arayüzü, bulut MQTT/REST API’si ve yerel radyo protokollerinden (Wi-Fi, BLE, ZigBee, 6LoWPAN, Sub-GHz) oluşan birleşik bir ekosistemdir. Saldırgan cihazı doğrudan satın alıp fiziksel olarak söktüğü için en zayıf tek bir halka (ör. açık UART, sabit BLE parolası veya şifresiz OTA) tüm ürünü etkisiz hâle getirir.',
    concepts: [
      {
        heading: 'IoT Ekosisteminde 4 Yapısal Güvenlik Sorunu',
        body: 'IoT cihazlarının sık sık temel açıklarla çıkmasının 4 ana nedeni vardır: (1) **Hızlı Pazara Çıkış Baskısı**: Güvenli tasarım (Security by Design) aşamalarının maliyet/süre gerekçesiyle atlanması. (2) **Tedarik Zinciri Parçalanması**: Tek bir üründe üçüncü taraf SoC SDK’sı, kapalı kaynak Wi-Fi sürücüsü, açık kaynak Linux ve dışarıdan alınmış mobil uygulamanın güvenlik denetimi olmadan birleştirilmesi. (3) **Donanım & Güç Kısıtları**: Düşük RAM/CPU nedeniyle tam TLS, Secure Boot veya imzalı OTA mekanizmalarının eksik bırakılması. (4) **Fiziksel Erişilebilirlik**: Saldırganın ürünü mağazadan alıp kendi laboratuvarında günlerce fiziksel olarak inceleyebilmesi.',
      },
      {
        heading: 'Gerçek Vaka Analizleri I: Mirai Botneti, Nest Termostat, Philips Hue ve Lifx',
        body: '**Mirai Botneti**: Yüz binlerce IP kamera ve yönlendiricide değiştirilemeyen/varsayılan Telnet (port 23/2323) kimlik bilgileri üzerinden küresel DDoS saldırıları düzenlendi. **Nest Termostat**: Geliştirici modunda `sys_boot5`/USB arayüzü üzerinden tam kontrol ve BLE yığınında uzun SSID kaynaklı bellek taşması ortaya çıktı. **Philips Hue**: ZigBee Light Link (ZLL) anahtar mekanizmasındaki zafiyetle uzaktan ışıklar ele geçirildi ve yerel köprüdeki MD5-MAC zayıflığıyla tekrar saldırıları görüldü. **Lifx Akıllı Ampul**: PCB üzerindeki açık JTAG portundan tüm firmware ve ağdaki tüm ampullerin paylaştığı 6LoWPAN AES anahtarı okundu.',
      },
      {
        heading: 'Gerçek Vaka Analizleri II: Jeep Uconnect, Belkin Wemo, İnsülin Pompası, BLE Kilit & Akıllı Tüfek',
        body: '**Jeep Cherokee (Uconnect)**: Hücresel arayüzden açık bırakılan `6667` numaralı D-Bus portu üzerinden CAN bus’a müdahale edilerek direksiyon ve fren sistemleri etkilendi. **Belkin Wemo**: Firmware güncellemelerini imzalamakta kullanılan özel GPG anahtarı ve parolası korumasız bırakıldı. **OneTouch Ping İnsülin Pompası**: Sub-GHz radyo komutlarında şifreleme ve tekrar koruması (replay protection) olmadığı için uzaktan sahte doz komutu gönderilebildi. **BLE Akıllı Kilitler & TrackingPoint Akıllı Tüfek**: Kilitlerin mobil/radyo kodunda `thisisthesecret` gibi sabit parolalar ve şifresiz komutlar; akıllı tüfekte ise Wi-Fi üzerinden nişangâh yazılımını değiştirebilen API açıkları bulundu.',
      },
      {
        heading: '3 Katmanlı IoT Saldırı Yüzeyi Haritalaması (Attack Surface Mapping)',
        body: 'Herhangi bir IoT ürününün güvenlik testi veya mimari tasarımı 3 katmanlı diyagram çıkarılarak başlar: **(1) Gömülü Donanım Katmanı**: İşlemci (SoC), PCB yolları, UART, SPI, I2C, JTAG/SWD hata ayıklama portları, harici Flash/EEPROM ve RF modülleri. **(2) Firmware, Yazılım, Mobil & Bulut Katmanı**: Bootloader, kök dosya sistemi, sabit sırlar, gömülü Web arayüzü, Android/iOS uygulaması ve bulut HTTP/MQTT/CoAP API’leri. **(3) Radyo & Ağ İletişim Katmanı**: Ethernet/Wi-Fi, Bluetooth Low Energy (BLE GATT), ZigBee (802.15.4), Sub-GHz RF (315/433/868 MHz) ve NFC.',
        example: '# Saldırı Yüzeyi Envanter Şablonu:\n# 1. Cihaz -> [UART?] [SPI Flash?] [JTAG?] [FCC ID?]\n# 2. Yazılım -> [Firmware URL/Dump?] [APK/iOS?] [Web UI?] [Bulut API/MQTT?]\n# 3. Radyo -> [Wi-Fi WPA?] [BLE GATT Auth?] [ZigBee ZLL?] [Sub-GHz Rolling Code?]',
      },
      {
        heading: 'IoT Güvenlik Tasarımının 5 Altın İlkesi (OWASP IoT Top 10 Perspektifi)',
        body: 'Tüm vakalardan çıkarılan temel savunma kuralları: (1) Hiçbir üründe evrensel veya tahmin edilebilir varsayılan parola bırakma. (2) Üretim donanımında UART konsolu ve JTAG/SWD portlarını kriptografik veya fiziksel olarak kilitle. (3) Tüm güncellemeleri cihaz içi donanım kök güveniyle (Secure Boot) doğrulanmış dijital imzalı OTA ile yap. (4) İstemci/firmware içinde asla sabit simetrik AES anahtarı veya özel anahtar saklama. (5) Tüm radyo protokollerinde (BLE, ZigBee, Sub-GHz) şifreleme + tek kullanımlık sayaç/nonce (replay koruması) zorunlu tut.',
      },
    ],
    tools: [
      {
        name: 'Threat Modeling & Attack Surface Map (3 Katmanlı)',
        purpose: 'Cihazın donanım, yazılım/bulut ve radyo arayüzlerindeki tüm güven sınırlarını sistematik olarak listeler.',
        howUsed: 'Donanımı açmadan önce FCC ID, uygulama ve radyo spektrumu birlikte haritalanarak test ve sertleştirme kapsamı çıkarılır.',
      },
      {
        name: 'OWASP IoT Security Verification Standard (ISVS)',
        purpose: 'Gömülü donanım, firmware, OTA, kriptografi ve radyo iletişimini doğrulayan kontrol listesi sunar.',
        howUsed: 'Ürün üretime geçmeden önce her katmandaki güvenlik gereksinimi ISVS maddeleriyle ölçülür.',
      },
    ],
    terminalTitle: 'IoT 3 Katmanlı Saldırı Yüzeyi Haritalama & Tasarım Kontrol Matrisi',
    terminalLines: [
      '# === KATMAN 1: GÖMÜLÜ DONANIM (Hardware) ===',
      '# [ ] FCC ID / Yonga Veri Sayfaları (Datasheet) incelendi mi?',
      '# [ ] UART seri konsolu üretimde kapalı veya parolalı mı?',
      '# [ ] Harici I2C EEPROM / SPI Flash üzerinde hassas anahtar düz metin mi?',
      '# [ ] JTAG / SWD hata ayıklama portları eFuse / CRP ile kilitlendi mi?',
      '',
      '# === KATMAN 2: FIRMWARE, MOBİL & BULUT ===',
      '# [ ] Firmware imzalı OTA (Secure Boot) ve şifreli mi?',
      '# [ ] Kök dosya sisteminde varsayılan parola / sabit özel anahtar var mı?',
      '# [ ] Android APK / .so kütüphanelerinde sabit API/AES anahtarı var mı?',
      '',
      '# === KATMAN 3: RADYO & İLETİŞİM ===',
      '# [ ] BLE JustWorks yerine Numeric Comparison / OOB kullanılıyor mu?',
      '# [ ] Sub-GHz / ZigBee komutları Replay Attack’a karşı Rolling Code / Nonce kullanıyor mu?',
    ],
    keyTakeaways: [
      'Mirai, Lifx, Philips Hue ve Jeep vakaları varsayılan parolalar, açık donanım debug portları ve zayıf kriptografinin doğrudan sonucudur.',
      'Her IoT değerlendirmesi Donanım, Yazılım/Bulut ve Radyo olmak üzere 3 katmanlı saldırı yüzeyi haritasıyla başlar.',
      'Fiziksel erişilebilirlik nedeniyle "cihazı kimse açmaz" varsayımı IoT tasarımında tamamen geçersizdir.',
    ],
    quiz: {
      question:
        'Lifx akıllı ampul vakasında saldırganların tüm cihazlar arasında paylaşılan 6LoWPAN AES ağ şifreleme anahtarını ele geçirmesine yol açan temel donanım hatası neydi?',
      options: [
        'Bulutta HTTPS sertifikasının süresinin dolması',
        'Üretim cihazında JTAG hata ayıklama portunun açık bırakılması ve tüm ampullerde aynı paylaşımlı AES anahtarının kullanılması',
        'Ampulün çok parlak ışık vermesi',
      ],
      correctIndex: 1,
      explanation:
        'Üretim cihazında kilitlenmeyen JTAG portundan bellek dökülerek hem firmware hem paylaşımlı 6LoWPAN AES anahtarı doğrudan okunabilmişti.',
    },
  },
  {
    id: 'iot-02-donanim-fcc-uart',
    number: 2,
    shortTitle: '2. PCB, FCC ID & UART Seri Konsol Analizi',
    title: 'Bölüm 2: PCB Bileşen & IC Paketi Tanıma, FCC ID İstihbaratı, Multimetre ile Pin Tespiti ve UART (8N1) Analizi',
    focusTag: 'IoT Donanım · Bölüm 02',
    whatItDoes:
      'Bir IoT cihazının devre kartını (PCB) mühendislik gözüyle okumayı; DIL ve SMD (BGA, QFP, SOIC, TSOP) entegre devre paketlerini ayırt etmeyi, cihaz kasasındaki **FCC ID** üzerinden cihazı sökmeden iç fotoğraf ve çalışma frekanslarına ulaşmayı, multimetreyle **UART** (`TX`, `RX`, `GND`, `Vcc`) pinlerini güvenli biçimde tespit etmeyi, `8N1` parametreleri + `baudrate.py` ile hız saptamayı ve USB-UART dönüştürücülerle (Attify Badge) seri konsol/U-Boot denetimini öğretir.',
    howSystemWorks:
      'Gömülü cihazlarda geliştirme ve arıza teşhisi için PCB üzerinde genellikle 3 veya 4’lü küçük bir pin dizisi (header/test pad) bırakılır. Bu arayüz işlemci ile terminal arasında saat sinyali olmadan asenkron seri veri taşır (UART). Multimetreyle ortak toprak (`GND`) ve sabit besleme (`Vcc`) belirlendikten sonra açılışta voltajı dalgalanan `TX` pini bulunur ve USB-UART köprüsüne çapraz (`TX <-> RX`) bağlanarak açılış günlükleri veya root kabuğu incelenir.',
    concepts: [
      {
        heading: 'PCB Bileşenleri ve Entegre Devre (IC) Paketleri (DIL vs BGA/QFP/SOIC/TSOP)',
        body: 'PCB açıldığında temel odak noktası **SoC (System on Chip)**, harici **Flash/EEPROM** bellek yongası, voltaj regülatörleri, kristal osilatörler ve RF anten/yongalarıdır. Entegre paketleri iki ana gruptadır: Pinleri kartı delip geçen eski **DIL (Dual In-line)** paketler ve yüzey montajlı (**SMD**) paketler. Yaygın SMD paketleri: Pinleri altında gizli **BGA** (yüksek yoğunluklu SoC/RAM — doğrudan klips takılmaz), dört kenarlı **QFP** (mikrodenetleyiciler), iki kenarlı küçük **SOIC** (8-pin SPI Flash/EEPROM — SOIC klipi takılabilir!) ve ince **TSOP** (NAND Flash).',
      },
      {
        heading: 'Kasayı Açmadan İstihbarat: FCC ID ve Yonga Veri Sayfaları (Datasheet)',
        body: 'ABD pazarına sunulan her kablosuz cihazın kasasında benzersiz bir **FCC ID** (ör. `GranteeCode-ProductCode`) bulunur. `fccid.io` veya FCC OET veri tabanında bu kimlik aratıldığında ürünün **dahili PCB yüksek çözünürlüklü fotoğrafları**, radyo test raporları, frekans bantları (2.4 GHz, 433 MHz vb.), anten kazancı ve bazen blok şemaları yasal olarak görüntülenir. Fotoğraflardaki yonga numaraları (ör. `RTL8196E`, `W25Q64`) okunarak tüm pin şeması önceden çıkarılır.',
        example: '# Örnek İstihbarat Akışı:\n# 1. Cihaz etiketinden FCC ID oku -> fccid.io/XXXX-YYYY\n# 2. "Internal Photos" PDF’inden SoC ve Flash model numarasını oku\n# 3. "<Yonga Kodu> datasheet pdf" ile Pinout & Çalışma Voltajını (1.8V vs 3.3V vs 5V) doğrula',
      },
      {
        heading: 'UART Protokolü, `8N1` Çerçeve Yapısı ve `baudrate.py` ile Hız Saptama',
        body: 'UART (Universal Asynchronous Receiver-Transmitter) saat kablosu kullanmadığı için iki tarafın aynı hız (**Baud Rate**: bit/saniye) ve çerçeve biçiminde anlaşması gerekir. Standart ayar **`8N1`**’dir: 1 Başlangıç biti (0) + **8** Veri biti + Eşlik biti yok (**N**one) + **1** Durdurma biti (1). Gömülü Linux cihazlarında yaygın baud hızları `9600`, `38400`, `57600` ve en sık `115200` bps’dir. Yanlış baud hızında ekrana bozuk karakterler gelir; bilinmeyen hızlarda lojik analizör veya `baudrate.py` otomatik deneme yaparak okunabilir ASCII çıktıyı bulur.',
      },
      {
        heading: 'Multimetre ile Pin Tespiti ve Güvenli Bağlantı (Voltaj Uyumu & Vcc Kuralı)',
        body: 'Etiketsiz 4 pini ayırt etmek için: (1) **Süreklilik (Continuity / Buzzer)** modunda bir prob metal USB kalkanına dokundurulur, diğer prob ile `0 Ohm` / bip sesi veren pin **`GND`**’dir. (2) Cihaz açıkken DC Voltaj modunda sabit `3.3V` (veya `5V` / `1.8V`) okunan pin **`Vcc`**’dir — **KRİTİK KURAL: USB-UART adaptörünün Vcc pini hedef cihaza ASLA bağlanmaz; cihaz kendi güç kaynağından beslenir, yalnızca ortak GND bağlanır!** (3) Açılışta voltajı `0V–3.3V` arası hızla dalgalanan (boot log basan) pin hedefin **`TX`** pinidir. (4) Sabit yüksek veya hafif düşen boşta pin hedefin **`RX`** pinidir. Attify Badge (FTDI2232H) veya benzeri adaptörde `D0=TX -> Hedef RX`, `D1=RX -> Hedef TX` şeklinde çapraz bağlanır (1.8V sistemlerde logic level shifter şarttır).',
      },
      {
        heading: 'Seri Konsol (`screen`/`minicom`), U-Boot Kesme Riski ve Üretim Savunması',
        body: '`screen /dev/ttyUSB0 115200` veya `minicom -D /dev/ttyUSB0 -b 115200` ile bağlanıldığında bazı ürünlerde doğrudan parola sormayan `#` **root shell** gelir ya da açılışta `Hit any key to stop autoboot` yazan **U-Boot** menüsüne düşülür (U-Boot üzerinden `init=/bin/sh` veya `md` bellek okuma yapılabilir). **Üretim Savunması**: Çekirdek komut satırında seri konsolu kapatmak (`console=null`), U-Boot `bootdelay=0` yapmak ve PCB’de UART seri dirençlerini üretim öncesi kaldırmak veya şifreli kimlik doğrulama eklemektir.',
      },
    ],
    tools: [
      {
        name: 'Multimetre & Logic Analyzer (Saleae)',
        purpose: 'Pinlerin GND, Vcc, TX ve RX rollerini ve kesin voltaj/baud seviyesini ölçer.',
        howUsed: 'Süreklilik testiyle GND, DC voltajla sabit Vcc (3.3V/1.8V) ve açılış dalgalanmasıyla TX pini güvenli biçimde saptanır.',
      },
      {
        name: 'Attify Badge (FTDI USB-UART) + screen / minicom',
        purpose: 'PCB’deki UART seri portunu bilgisayardaki `/dev/ttyUSB0` terminaline köprüler.',
        howUsed: '`D0(TX)->RX`, `D1(RX)->TX`, `GND->GND` bağlanır (Vcc bağlanmaz!) ve `screen /dev/ttyUSB0 115200` çalıştırılır.',
      },
    ],
    terminalTitle: 'UART Pinout Doğrulama, Baud Tespiti & Savunma Yapılandırması',
    terminalLines: [
      '# 1. Güvenli Fiziksel Bağlantı Şeması (Vcc ASLA Bağlanmaz!)',
      '#    Hedef PCB  [GND] <---------> [GND]  USB-UART (Attify Badge)',
      '#    Hedef PCB  [TX]  ----------> [D1/RX] USB-UART',
      '#    Hedef PCB  [RX]  <---------- [D0/TX] USB-UART',
      '#    Hedef PCB  [Vcc]   (BOŞTA — Cihaz kendi adaptörüyle beslenir, voltaj 1.8V/3.3V kontrol edilir!)',
      '',
      '# 2. Aygıt Düğümünü Kontrol Et & Seri Konsolu Aç (8N1, 115200 bps)',
      'dmesg | grep -i ttyUSB',
      'screen /dev/ttyUSB0 115200',
      '# Çıkış: Ctrl+A ardından k | Farklı hız denemesi: python baudrate.py',
      '',
      '# 3. Üretim IoT Savunması (U-Boot & Linux Çekirdek Sertleştirme)',
      '# - U-Boot config: CONFIG_BOOTDELAY=-2 (autoboot durdurulamaz)',
      '# - Kernel bootargs: console=null quiet (seri konsoldan kabuk ve günlük kapatma)',
      '# - Donanım: PCB üzerindeki UART TX/RX seri yollarını veya pull-up dirençlerini üretimde kaldır',
    ],
    keyTakeaways: [
      'FCC ID (`fccid.io`) incelemesi cihazı fiziksel olarak sökmeden önce iç PCB fotoğraflarını ve yonga setini görmeyi sağlar.',
      'UART’ta `GND` süreklilikle, `Vcc` sabit 3.3V/5V ile (adaptöre bağlanmaz!), `TX` açılış voltaj dalgalanmasıyla bulunur.',
      'Üretim IoT cihazlarında `console=null` ve U-Boot kilidi olmadan UART bırakılması anında root/bellek erişimi riski doğurur.',
    ],
    quiz: {
      question:
        'Bir IoT cihazının UART pinlerini USB-UART dönüştürücüsüne (Attify Badge) bağlarken donanımın yanmasını veya kısa devre olmasını önlemek için uyulması gereken en kritik kural nedir?',
      options: [
        'Adaptörün Vcc pinini mutlaka hedefin Vcc pinine lehimlemek',
        'Hedef kendi güç kaynağıyla açıkken adaptörün Vcc pinini BAĞLAMAMAK; yalnızca çapraz TX/RX ve ortak GND bağlamak',
        'GND pinini boşta bırakmak',
      ],
      correctIndex: 1,
      explanation:
        'İki farklı güç kaynağının (USB ve cihaz adaptörü) Vcc hatlarını birbirine bağlamak voltaj çakışmasına ve kart hasarına yol açar; ortak referans için sadece GND ile çapraz TX/RX bağlanır.',
    },
  },
  {
    id: 'iot-03-i2c-spi-eeprom',
    number: 3,
    shortTitle: '3. I2C, SPI EEPROM & Flash Firmware Dökümü',
    title: 'Bölüm 3: I2C (SDA/SCL) ve SPI (SCK/MOSI/MISO/#CS) Bellek Protokolleri, SOIC Klip & Firmware Dökümü',
    focusTag: 'IoT Donanım · Bölüm 03',
    whatItDoes:
      'Gömülü sistemlerde yapılandırma, kalibrasyon, Wi-Fi anahtarları ve tam Linux firmware’ini depolayan harici bellek yongalarının (EEPROM ve NOR Flash) haberleşme protokollerini — yarı çift yönlü **I2C** (`24LC256`) ile tam çift yönlü **SPI** (`Winbond W25Q80DV`) farklarını, SPI işlem kodlarını (`0x9F`, `0x03`, `0x06`, `0x02`), SOIC-8 klipsiyle yongayı sökmeden devre içi (in-circuit) okuma tekniğini ve donanımsal koruma önlemlerini öğretir.',
    howSystemWorks:
      'SoC içindeki ROM küçük olduğundan tüm kök dosya sistemi ve çekirdek PCB üzerindeki 8 bacaklı bir SOIC-8 SPI NOR Flash yongasında saklanır. UART ve JTAG tamamen kapalı olsa bile harici Flash yonga ile işlemci arasındaki veriyolu şifrelenmemişse, test klipsi doğrudan Flash bacaklarına tutturulup `0x9F` (JEDEC ID) ile doğrulandıktan sonra `0x03` komutuyla tüm bellek bayt bayt bilgisayara çekilebilir.',
    concepts: [
      {
        heading: 'I2C Protokolü (SDA, SCL) ve Microchip `24LC256` EEPROM Analizi',
        body: 'I2C (Inter-Integrated Circuit) **yarı çift yönlü (half-duplex)**, çoklu yönetici (multi-master) destekleyen ve `100 kHz / 400 kHz / 3.4 MHz` hızlarda çalışan 2 kablolu veri yoludur: **`SDA`** (Serial Data) ve **`SCL`** (Serial Clock). Her iki hat pull-up dirençleriyle yukarı çekilir ve cihazlar 7-bit veya 10-bit adreslerle (A0/A1/A2 pinleriyle seçilen donanım adresi) seçilir. Microchip **`24LC256`** gibi 256-Kbit EEPROM’lar sıkça kullanıcı ayarlarını veya cihaz seri/parola bilgilerini tutar ve `i2ceeprom.py` / Bus Pirate ile okunur.',
      },
      {
        heading: 'SPI Protokolü (`SCK`, `MOSI`, `MISO`, `#CS`) ve Winbond `W25Q80DV` Flash',
        body: 'SPI (Serial Peripheral Interface) **tam çift yönlü (full-duplex)** ve tek yönetici (single-master) mimarisiyle I2C’den çok daha hızlıdır; bu yüzden büyük firmware imajları SPI Flash’ta tutulur. 4 ana sinyali vardır: **`SCK`** (Saat), **`MOSI`** (Master Out Slave In), **`MISO`** (Master In Slave Out) ve **`#CS` / `SS`** (Active-Low Chip Select — düşük voltajda yongayı aktifleştirir). Winbond **`W25Q80DV`** (8-Mbit / 1 MB) gibi 8-pinli yongalarda ayrıca `#WP` (Write Protect) ve `#HOLD` pinleri bulunur.',
      },
      {
        heading: 'Standart SPI Flash İşlem Kodları (Opcodes)',
        body: 'SPI Flash yongalarıyla iletişim belirli tek baytlık işlem kodlarıyla (opcodes) yürütülür: **`0x9F` (Read JEDEC ID)** yongadan üretici ID (ör. Winbond `0xEF`) ve kapasite kodunu döndürerek bağlantıyı doğrular; **`0x03` (Read Data)** verilen 24-bit başlangıç adresinden itibaren kesintisiz bellek okur; **`0x06` (Write Enable)** yazma veya silme öncesi zorunlu kilit açma komutudur; **`0x02` (Page Program)** Flash sayfasına (tipik 256 bayt) veri yazar.',
        example: '# SPI Flash 8-Pin (SOIC-8) Standart Pin Sırası (Çentik/Nokta = Pin 1):\n# Pin 1: #CS  | Pin 8: Vcc (3.3V)\n# Pin 2: MISO | Pin 7: #HOLD\n# Pin 3: #WP  | Pin 6: SCK\n# Pin 4: GND  | Pin 5: MOSI',
      },
      {
        heading: 'SOIC-8 Test Klipsi ile Devre İçi (In-Circuit) Okuma ve SoC Reset Kuralı',
        body: 'Yonga lehimden sökülmeden Pomona **SOIC-8 test klipsi** doğrudan yonganın bacaklarına oturtulur ve FTDI/Attify Badge/Bus Pirate üzerinden `spiflash.py` veya `flashrom` ile okunur. **Kritik Mühendislik Ayrıntısı**: Kart açıkken SoC de SPI hatlarını sürmeye çalışırsa veri bozulur (bus contention). Bu nedenle devre içi okumada hedef SoC’un `RESET` pini toprağa (GND) çekilerek işlemci bekletilir veya yalnızca harici klips yeterli güç veriyorsa kart enerjisizken dikkatle okuma yapılır; aksi durumda sıcak hava istasyonuyla yonga sökülüp (desolder) adaptörde okunur.',
      },
      {
        heading: 'Harici Bellek Savunması: Şifreli Flash & SoC İçi Güvenli Depolama',
        body: 'Bir cihazın fiziksel Flash yongasının okunmasını önlemek tek başına lehim/epoksi ile imkânsızdır; bu nedenle savunma veri gizliliği üzerine kurulmalıdır: (1) Özel anahtarlar ve sertifikalar asla harici SPI/I2C bellekte düz metin tutulmamalı; SoC içi OTP (One-Time Programmable) bellek, **ARM TrustZone** veya harici güvenli eleman (**TPM / ATECC608A**) içinde saklanmalıdır. (2) Harici Flash üzerindeki hassas bölümler cihaza özgü donanım anahtarıyla (ör. AES-XTS) şifrelenmelidir.',
      },
    ],
    tools: [
      {
        name: 'Pomona SOIC-8 Klip + Attify Badge / Flashrom / spiflash.py',
        purpose: '8 bacaklı I2C EEPROM veya SPI NOR Flash yongalarını lehim sökmeden bilgisayara okur.',
        howUsed: 'Önce `0x9F` (JEDEC ID) yanıtı doğrulanır, ardından tüm Flash boyutu kadar okuma alınıp SHA-256 ile iki kez tutarlılık test edilir.',
      },
      {
        name: 'TPM / Secure Element (ATECC608A) & Inline Flash Encryption',
        purpose: 'Harici bellek döküldüğünde dahi kimlik ve anahtarların okunmasını önler.',
        howUsed: 'Gizli anahtarlar kriptografik yongadan asla dışarı çıkarılmaz; imza ve şifreleme işlemleri donanım içinde yapılır.',
      },
    ],
    terminalTitle: 'I2C / SPI Flash Okuma, Doğrulama & Donanım Koruma İş Akışı',
    terminalLines: [
      '# 1. SPI Flash JEDEC ID (0x9F) Doğrulama ve İki Aşamalı Tutarlılık Okuması',
      'python spiflash.py -s 1048576 -r dump_1.bin',
      'python spiflash.py -s 1048576 -r dump_2.bin',
      'sha256sum dump_1.bin dump_2.bin   # İki hash BİREBİR aynı olmalı (gürültüsüz okuma!)',
      '',
      '# 2. Alternatif Standart Araç (flashrom + FT2232H)',
      'flashrom -p ft2232_spi:type=2232H,port=A -r firmware_flash.bin',
      '',
      '# 3. I2C EEPROM (ör. Microchip 24LC256) Okuma',
      'python i2ceeprom.py --read i2c_config.bin',
      'strings i2c_config.bin | grep -iE "pass|ssid|key|admin"',
      '',
      '# 4. Savunma Kontrolü: Harici SPI Flash döküldüğünde Firmware içinde gizli anahtar çıkmamalı!',
    ],
    keyTakeaways: [
      'I2C 2 hatla (`SDA/SCL`) düşük hızlı ayar EEPROM’larında; SPI 4 hatla (`SCK/MOSI/MISO/#CS`) yüksek hızlı tam firmware Flash’larda kullanılır.',
      'Devre içi SPI okumasında iki kez döküm alıp `sha256sum` karşılaştırmak hatasız okumanın zorunlu kanıtıdır.',
      'Fiziksel bellek dökümüne karşı tek gerçek savunma anahtarları OTP/TPM/TrustZone’da tutmak ve harici Flash’ı cihaz-özgü anahtarla şifrelemektir.',
    ],
    quiz: {
      question:
        'Bir IoT anakartındaki harici Winbond `W25Q80DV` SPI Flash yongasından SOIC-8 test klipsiyle firmware dökümü alırken yonga okumasının hatasız ve gürültüsüz olduğunu kanıtlamak için hangi mühendislik adımı uygulanır?',
      options: [
        'Sadece dosya adına `.bin` eklemek',
        'İlk olarak `0x9F` JEDEC ID’yi doğrulamak, ardından iki ayrı okuma alıp `sha256sum` özetlerinin birebir eşleştiğini kontrol etmek',
        'Yonganın Vcc bacağını kesmek',
      ],
      correctIndex: 1,
      explanation:
        'SOIC klipslerinde temassızlık veya işlemci veriyolu çakışması bayt bozulmasına yol açabilir; arka arkaya iki okumanın aynı SHA-256 özetini vermesi temiz okumanın kanıtıdır.',
    },
  },
  {
    id: 'iot-04-jtag-openocd-gdb',
    number: 4,
    shortTitle: '4. JTAG Boundary Scan, OpenOCD & GDB',
    title: 'Bölüm 4: IEEE 1149.1 JTAG, Boundary Scan, JTAGulator/JTAGEnum Pinout Keşfi ve OpenOCD + gdb-multiarch',
    focusTag: 'IoT Donanım · Bölüm 04',
    whatItDoes:
      'Üretim kartlarında lehim ve devre hatalarını test etmek amacıyla geliştirilen **IEEE 1149.1 (JTAG)** standardının Sınır Tarama (Boundary Scan) mimarisini, 5 TAP sinyalini (`TCK`, `TMS`, `TDI`, `TDO`, `TRST`) ve 16 durumlu sonlu durum makinesini (FSM), PCB üzerinde etiketsiz bırakılmış pinlerin **JTAGulator** ve Arduino **JTAGEnum** ile tespitini, ayrıca **OpenOCD** (Telnet `4444` & GDB Server `3333`) + **`gdb-multiarch`** ile canlı işlemci durdurma, bellek dökme ve donanım kesme noktası (`hbreak`) analizini öğretir.',
    howSystemWorks:
      'JTAG, çipin iç mantığı ile harici fiziksel I/O pinleri arasına seri kaydırma yazmaçları (Boundary Scan Cells) yerleştirir. Hata ayıklama aktifken geliştirici veya analist tek bir ara kablo üzerinden işlemci çekirdeğini anında durdurabilir (`halt`), RAM/Flash içeriğini okuyabilir, donanım kesme noktaları koyabilir ve yazmaçları (`$r0..$pc`) canlı değiştirebilir. Bu muazzam güç nedeniyle üretim ürünlerinde donanım kilidi (eFuse / Code Read Protection) şarttır.',
    concepts: [
      {
        heading: 'IEEE 1149.1, Boundary Scan Hücreleri (BSR) ve TAP Sinyalleri',
        body: 'JTAG, her çip pinine bağlı Sınır Tarama Kayıtçıları (**BSR**) ve komut kayıtçısı (**IR**) üzerinden çalışır; standart komutlar `BYPASS`, `SAMPLE/PRELOAD`, `EXTEST` ve `IDCODE`’dur. Fiziksel **TAP (Test Access Port)** 5 sinyal içerir: **`TCK`** (Test Clock — saat sinyali), **`TMS`** (Test Mode Select — 16 durumlu TAP sonlu durum makinesinde geçişleri yönetir), **`TDI`** (Test Data In — cihaza veri girişi), **`TDO`** (Test Data Out — cihazdan seri veri çıkışı) ve opsiyonel **`TRST`** (Test Reset). (Modern ARM yongalarda 2-pinli **SWD: SWDIO + SWCLK** da yaygın alternatif arayüzdür.)',
      },
      {
        heading: 'Etiketsiz Pinlerin Keşfi: `JTAGulator` ve Arduino `JTAGEnum`',
        body: 'Üreticiler çoğu zaman PCB üzerindeki 10–20 adet yuvarlak test pedinin (test pads) yanına `TCK/TMS` etiketi basmaz. **JTAGulator** donanımı veya Arduino üzerindeki **JTAGEnum** yazılımı bu pedlere bağlanır; tüm olası pin permütasyonlarına `IDCODE` (`0x1`) ve `BYPASS` tarama desenleri göndererek `TDO` üzerinden tutarlı JTAG cihaz kimliği (ör. `0x4ba00477` ARM CoreSight) döndüren kombinasyonu otomatik olarak tespit eder.',
        example: '# JTAGulator Tipik Komut Akışı:\n> V   (Hedef voltajı ayarla: ör. 3.3V)\n> I   (IDCODE taraması: kanal sayısı ör. 8 -> geçerli TCK/TMS/TDO/TDI listesi döner)\n> B   (BYPASS taraması ile sonucu doğrula)',
      },
      {
        heading: 'OpenOCD Mimarisi ve Telnet (`4444`) ile Flash / RAM Yönetimi',
        body: '**OpenOCD (Open On-Chip Debugger)**, bilgisayardaki USB-JTAG adaptörü (`interface/ftdi/attify_badge.cfg`) ile hedef işlemci (`target/stm32f1x.cfg` veya `target/hedef_soc.cfg`) arasında köprü kurar. Çalıştığında iki ağ portu açar: `4444` (Telnet konsolu) ve `3333` (GDB Server). Telnet’ten `halt` ile CPU durdurulur, `flash banks` ile flash adres alanı görülür, `dump_image jtag_dump.bin 0x08000000 0x40000` ile tüm Flash diske çekilir, `mdw` (memory display word) ve `mww` ile RAM okunup/yazılır.',
      },
      {
        heading: '`gdb-multiarch` Bağlantısı (`3333`) ve Donanım Kesme Noktaları (`hbreak`)',
        body: 'x86 bilgisayarda ARM veya MIPS makine kodunu çözümlemek için `gdb-multiarch` kullanılır: `target remote localhost:3333` ile OpenOCD’ye bağlanılır. Flash (ROM) alanındaki kod yazılımsal `break` (belleğe `0xCC`/trap yazma) kabul etmediğinden **`hbreak *0x08001234`** (donanım kesme noktası) kullanılır. Program durduğunda `info registers`, `disassemble`, `x/16xw $sp` ve `x/s $r0` ile çalışma zamanı parola/sertifika kontrolleri analiz edilir.',
      },
      {
        heading: 'Üretim Donanımı Sertleştirme: eFuse, CRP ve Authenticated Debug',
        body: 'Açık JTAG/SWD bırakılan bir ürünün Flash okuma koruması, imza denetimi veya çalışma zamanı anahtarları fiziksel erişimle baypas edilebilir. Üretim bandından çıkan her IoT ürününde: (1) SoC içindeki tek kullanımlık **eFuse / OTP** bitleri yakılarak JTAG/SWD kalıcı kapatılmalı veya (2) **Code Read Protection (CRP Level 2)** etkinleştirilmeli veya (3) Fabrika arıza analizi için açık kalması gerekiyorsa **kriptografik imzalı (Authenticated Debug)** kilidi kullanılmalıdır.',
      },
    ],
    tools: [
      {
        name: 'JTAGulator / Arduino JTAGEnum',
        purpose: 'PCB üzerinde etiketsiz bırakılmış test pedlerinin JTAG (`TCK/TMS/TDI/TDO`) veya UART rollerini otomatik çözer.',
        howUsed: 'Kanallar test pedlerine lehimlenir, hedef voltaj seçilir ve IDCODE/BYPASS permütasyon taraması çalıştırılır.',
      },
      {
        name: 'OpenOCD + gdb-multiarch',
        purpose: 'JTAG/SWD arayüzü üzerinden bellek dökme (`dump_image`) ve canlı işlemci hata ayıklama (`hbreak`) sağlar.',
        howUsed: 'OpenOCD 4444 Telnet portu ile bellek/flash yönetilir, 3333 portu üzerinden `gdb-multiarch` bağlanır.',
      },
    ],
    terminalTitle: 'OpenOCD (4444 Telnet) & gdb-multiarch (3333) JTAG Denetim Akışı',
    terminalLines: [
      '# 1. OpenOCD Başlatma (Arayüz + Hedef Yonga Yapılandırması)',
      'openocd -f interface/ftdi/attify_badge.cfg -f target/stm32f1x.cfg',
      '',
      '# 2. Telnet Yönetim Oturumu (Port 4444 — Flash & RAM Dökümü)',
      'telnet localhost 4444',
      '> halt                                           # İşlemciyi durdur',
      '> flash banks                                    # Başlangıç adresi & boyutu gör',
      '> dump_image jtag_firmware.bin 0x08000000 0x40000  # Tüm Flash belleği dışa aktar',
      '> mdw 0x20000000 32                              # RAM bölgesinden 32 word oku',
      '> resume                                         # Yürütmeye devam et',
      '',
      '# 3. gdb-multiarch Oturumu (Port 3333 — Canlı Donanım Breakpoint)',
      'gdb-multiarch -q',
      '(gdb) set architecture arm',
      '(gdb) target remote localhost:3333',
      '(gdb) hbreak *0x08001420                         # Flash içinde donanım breakpoint',
      '(gdb) continue && info registers && x/s $r0',
    ],
    keyTakeaways: [
      'JTAG `TCK`, `TMS`, `TDI`, `TDO` (ve `TRST`) sinyalleriyle 16 durumlu TAP FSM üzerinden tüm çipi ve belleği kontrol eder.',
      'Etiketsiz test pedlerinde `JTAGulator`/`JTAGEnum` IDCODE taramasıyla kesin pin eşlemesini çıkarır.',
      'Üretim cihazlarında JTAG/SWD eFuse veya Code Read Protection (CRP) ile kilitlenmezse bellek korumalarının tümü aşılabilir.',
    ],
    quiz: {
      question:
        'Gömülü cihazın Flash belleğindeki (salt okunur bölge) bir adreste işlemciyi `gdb-multiarch` + OpenOCD kullanarak durdurmak için neden normal `break` yerine `hbreak` tercih edilir?',
      options: [
        'Normal `break` komutu Flash’a yazılabilir breakpoint komutu yerleştirmeye çalışıp başarısız olabileceği için donanım yazmaçlarını kullanan `hbreak` gerekir',
        '`hbreak` sadece Wi-Fi şifresini kırar',
        'Normal `break` yalnızca Intel x86 içindir',
      ],
      correctIndex: 0,
      explanation:
        'Yazılımsal breakpoint bellek içeriğini geçici bir trap yönergesiyle değiştirir; yazma korumalı Flash’ta bu çalışmadığı için CPU’nun donanım hata ayıklama karşılaştırıcılarını kullanan `hbreak` gereklidir.',
    },
  },
  {
    id: 'iot-05-firmware-tersine-emulasyon',
    number: 5,
    shortTitle: '5. Firmware Yapısı, Binwalk & XOR Çözme',
    title: 'Bölüm 5: Firmware Anatomisi, Dosya Sistemleri (Squashfs/JFFS2), Manuel Çıkarma, Binwalk `-E` ve XOR Analizi',
    focusTag: 'Firmware Analizi · Bölüm 05',
    whatItDoes:
      'SPI Flash’tan veya üretici sitesinden elde edilen bir IoT firmware `.bin` imajının iç anatomisini (Bootloader, Device Tree, Kernel, Rootfs), gömülü dosya sistemlerinin (`Squashfs`, `Cramfs`, `JFFS2`, `YAFFS2`, `ext2`) ve sıkıştırma formatlarının (LZMA/Gzip/Zlib) yapısını, `hexdump`/`dd`/`unsquashfs` ile manuel çıkarmayı, **`binwalk`** (`-t`, `-e`, `-E` entropi analizi) kullanımını ve zayıf XOR şifreli imajların çözülmesini öğretir.',
    howSystemWorks:
      'Bir firmware dosyası genellikle birden fazla başlık, sıkıştırılmış Linux çekirdeği ve bir kök dosya sisteminin ardışık birleşiminden (blob) oluşur. `binwalk` dosya içindeki sihirli baytları (magic signatures) tarayıp ofsetleri çıkarır; şifreli veya bilinmeyen bölümler varsa `binwalk -E` entropi grafiği çizerek yüksek rastgelelik (~1.0) gösteren blokları tespit eder. Bazı üreticiler AES yerine tekrar eden XOR anahtarı kullandığından bilinen `0x00` dolgu blokları XOR anahtarını anında ele verir.',
    concepts: [
      {
        heading: 'Gömülü Firmware Anatomisi ve Dosya Sistemi Türleri',
        body: 'Tipik bir IoT firmware imajı sırayla şu bileşenleri taşır: (1) **Bootloader** (U-Boot / RedBoot), (2) **Device Tree (DTB)** (donanım donatı haritası), (3) **Linux Çekirdeği** (`uImage`/`zImage` + LZMA/Gzip/Zlib sıkıştırma), (4) **Kök Dosya Sistemi (Rootfs)**. En yaygın gömülü dosya sistemleri: Salt okunur yüksek sıkıştırmalı **`Squashfs`** (magic bytes `hsqs` little-endian veya `shsq` big-endian) ve `Cramfs`; doğrudan Flash yazma/aşınma dengelemeli **`JFFS2`** ve **`YAFFS2`**; ayrıca standart `ext2/ext4`.',
      },
      {
        heading: 'Manuel Firmware Çıkarma (`hexdump`, `dd`, `unsquashfs`)',
        body: 'Otomatik araçlar başarısız olduğunda veya ofset doğrulamak için manuel çıkarma yapılır: `hexdump -C firmware.bin | grep -iE "hsqs|shsq"` ile Squashfs başlangıç ofseti bulunur (ör. `0x140080` = 1310848 onluk bayt). Ardından `dd if=firmware.bin bs=1 skip=1310848 of=rootfs.sqfs` ile kesilir ve `unsquashfs rootfs.sqfs` (veya `jefferson` JFFS2 için) çalıştırılarak tüm `/etc`, `/bin`, `/www` klasörleri çıkarılır.',
        example: 'hexdump -C firmware.bin | grep -E "hsqs|shsq"\ndd if=firmware.bin bs=1 skip=$((0x140080)) of=rootfs.sqfs\nunsquashfs -d squashfs-root rootfs.sqfs',
      },
      {
        heading: 'Binwalk İmza Analizi (`-t`), Özyinelemeli Çıkarma (`-e`) ve Entropi (`-E`)',
        body: '**`binwalk -t firmware.bin`** imaj içindeki başlıkları (uImage, LZMA, Squashfs, ELF, sertifikalar) tablo hâlinde gösterir. **`binwalk -e firmware.bin`** (veya `-Me` matryoshka özyinelemeli) sıkıştırılmış katmanların hepsini otomatik açar. Eğer `binwalk` hiçbir imza bulamıyorsa **`binwalk -E firmware.bin`** ile Shannon entropi grafiği çizilir: düz metin/boş alanlar düşük (~0.0–0.4), sıkıştırılmış veriler dalgalı yüksek (~0.85–0.98), gerçek güçlü şifreleme (AES/ChaCha20) ise baştan sona düz ~**1.0** çizgisi verir.',
      },
      {
        heading: 'Zayıf XOR Gizlemeli Firmware Analizi ve Gerçek Şifreleme Savunması',
        body: 'Bazı üreticiler gerçek şifreleme yerine firmware’i sabit 4–32 baytlık bir anahtarla **XOR**’lar. Bir veriyi `0x00` baytı ile XOR’lamak anahtarın kendisini verdiği için (`0x00 ⊕ K = K`), firmware içindeki uzun `0x00` dolgu blokları XORlandığında anahtar doğrudan düz metin olarak ortaya çıkar (`xortool` veya Python betiğiyle). **Savunma**: Firmware gizliliği gerekiyorsa rastgele IV + **AES-256-CBC/GCM** kullanılmalı, üstelik imaj mutlaka asimetrik **RSA/ECDSA dijital imzasıyla (Secure Boot)** doğrulanmalıdır.',
      },
    ],
    tools: [
      {
        name: 'Binwalk (-t / -e / -E) + unsquashfs / jefferson',
        purpose: 'Firmware imajlarındaki dosya sistemlerini tanımlar, çıkarır ve entropi ile şifreleme varlığını tespit eder.',
        howUsed: 'İlk olarak `binwalk -E` ile şifreleme kontrolü yapılır, ardından `binwalk -Me` ile tüm alt katmanlar çıkarılır.',
      },
      {
        name: 'xortool & hexdump / dd',
        purpose: 'Sabit anahtarlı XOR gizlemelerini analiz eder ve özel ofsetlerdeki bölümleri elle kesip çıkarır.',
        howUsed: '`xortool -l <uzunluk>` tekrar eden sıfır bloklarından anahtarı kestirir; `dd` ham kesit alır.',
      },
    ],
    terminalTitle: 'Firmware İnceleme, Entropi Analizi & Manuel Squashfs Çıkarma',
    terminalLines: [
      '# 1. İmajdaki Başlıkları & Ofsetleri Listele + Tüm Alt Bölümleri Otomatik Çıkar',
      'binwalk -t firmware.bin',
      'binwalk -Me firmware.bin         # Matryoshka: sıkıştırılmış iç içe her şeyi açar',
      '',
      '# 2. Şifreleme Kontrolü: Entropi Grafiği Çiz',
      'binwalk -E firmware.bin          # Düz 1.0 plato = AES/Güçlü Şifre | Sıfırlar yoksa XOR şüphesi',
      '',
      '# 3. Çıkarılan Dosya Sisteminde Hızlı İlk Sır & Parola Taraması',
      'ls -la _firmware.bin.extracted/squashfs-root/',
      'cat _firmware.bin.extracted/squashfs-root/etc/passwd',
      'cat _firmware.bin.extracted/squashfs-root/etc/shadow',
      'grep -rnE "password|secret|telnetd|BEGIN RSA PRIVATE KEY" _firmware.bin.extracted/',
    ],
    keyTakeaways: [
      'Gömülü firmware imajları genellikle Bootloader + Device Tree + Kernel + Squashfs/JFFS2 katmanlarından oluşur.',
      '`binwalk -E` entropi grafiği imajın şifreli mi yoksa yalnızca sıkıştırılmış mı olduğunu hemen gösterir.',
      'Firmware gizlemesinde tekrar eden XOR anahtarları `0x00` bloklarından anında kırılır; mutlaka AES + dijital imza kullanılmalıdır.',
    ],
    quiz: {
      question:
        'Bir IoT firmware dosyasını `binwalk` ile taradığınızda dosya sistemi imzası bulunamıyor ve `binwalk -E` grafiği dosyanın tamamında ~1.0 seviyesinde dümdüz bir çizgi gösteriyorsa bu durum neye işaret eder?',
      options: [
        'Dosya tamamen boş sıfırlardan oluşmaktadır',
        'Firmware bölümü yüksek olasılıkla güçlü bir algoritmayla şifrelenmiş veya yüksek oranda rastgeleleştirilmiştir',
        'Dosya doğrudan düz metin HTML sayfasıdır',
      ],
      correctIndex: 1,
      explanation:
        'Maksimum entropiye (~1.0) yakın düz bir çizgi her bayt değerinin eşit olasılıkta dağıldığını gösterir; bu da sıkıştırmadan ziyade güçlü şifreleme (AES vb.) belirtisidir.',
    },
  },
  {
    id: 'iot-06-mobil-web-ag-diffing',
    number: 6,
    shortTitle: '6. Android APK, .so AES Anahtarı & Web/Diffing',
    title: 'Bölüm 6: IoT Mobil Uygulama (APKTool/JADx), .so AES-ECB Anahtarı, Gömülü Web Komut Enjeksiyonu & Firmware Diffing',
    focusTag: 'Uygulama & Ağ · Bölüm 06',
    whatItDoes:
      'IoT ürünlerini kontrol eden Android mobil uygulamalarının **APKTool** (Smali/Manifest) ve **JADx** (Java kaynak kodu) ile analizini, yerel C/C++ `.so` kütüphanelerinden sabit AES-ECB anahtarlarının çıkarılıp yakalanan ağ trafiğinin çözülmesini (`SmartWifi` vakası), yerel ağ keşfi + gömülü PHP/CGI web arayüzlerinde (`boardDataWW.php`) kör komut enjeksiyonunu ve iki firmware sürümü arasında **Firmware Diffing** (`kdiff3`, `Bindiff`) ile yama/regresyon analizini öğretir.',
    howSystemWorks:
      'Birçok IoT üreticisi mobil uygulama ile cihaz arasındaki UDP/TCP trafiğini "şifreli" diye pazarlar ancak aynı sabit AES anahtarını hem cihaz firmware’ine hem mobil APK’nın Java veya `lib/armeabi/*.so` dosyasına gömer. Tersine mühendislik bu sabit anahtarı ortaya çıkarır. Web tarafında ise kısıtlı gömülü Linux’ta PHP/CGI betikleri kullanıcı girdisini doğrudan `exec()` kabuğuna verdiği için arayüz üzerinden komut çalıştırma zafiyetleri doğar.',
    concepts: [
      {
        heading: 'Android APK Analizi: `APKTool` (Smali & Manifest) vs `JADx` (Java Kaynak Kodu)',
        body: 'IoT kontrol `.apk` dosyası incelenirken iki tamamlayıcı araç kullanılır: **`APKTool`** (`apktool d app.apk`) APK’yı açarak `AndroidManifest.xml` izinlerini, dışa açık Activity/Service/BroadcastReceiver bileşenlerini, `res/values/strings.xml` ve Smali bayt kodunu çıkarır. **`JADx`** (`jadx-gui app.apk`) ise DEX kodunu doğrudan okunabilir Java kaynak koduna çevirir. `SmartWifi` benzeri uygulamalarda bu analizle sabit firmware güncelleme URL’leri, yerel SQLite veritabanlarındaki şifresiz cihaz kayıtları ve ağa atılan UDP keşif/kontrol komutları görülür.',
      },
      {
        heading: 'Yerel Kütüphanelerden (`.so`) Sabit AES-ECB Anahtarı Çıkarma ve PCAP Çözme',
        body: 'Geliştiriciler anahtarın Java kodunda kolayca bulunmasını engellemek için JNI üzerinden C/C++ yerel paylaşımlı kütüphanelere (`lib/armeabi/*.so`) taşır. Ancak `.apk` zipten çıkarılıp `.so` dosyası `strings` veya Ghidra/radare2 ile incelendiğinde gömülü sabit **AES-ECB** anahtarı yine okunabilir! Üstelik **ECB modu** aynı düz metin bloklarını aynı şifreli bloğa çevirdiği için mesaj örüntülerini gizlemez; çıkan anahtarla Wireshark PCAP dosyası çözülür. **Savunma**: İstemciye asla sabit simetrik anahtar gömmemek; TLS + ECDHE oturum anahtarı ve Certificate Pinning kullanmaktır.',
        example: 'unzip SmartWifi.apk "lib/armeabi/*.so" -d ./so_libs\nstrings ./so_libs/lib/armeabi/libcrypto_helper.so | grep -E "^[A-Za-z0-9]{16,32}$"',
      },
      {
        heading: 'Yerel Ağ Taraması, Zayıf Parolalar ve Gömülü Web UI (`boardDataWW.php`)',
        body: 'Yerel test ağında `arp -a` ve `nmap -sS -p- <cihaz_ip>` ile cihazın açık portları (HTTP 80, Telnet 23, SSH 22, UPnP 1900, MQTT 1883) belirlenir; firmware içindeki `/etc/passwd` + `/etc/shadow` dosyaları `unshadow` + `john` ile zayıf veya sabit üretici parolalarına karşı denetlenir. Gömülü web yönetim panelinde **Burp Suite Repeater** ile yakalanan `boardDataWW.php` gibi uç noktalara giden `macAddress` veya `pingIP` parametreleri temizlenmeden PHP `exec()` / C `system()` çağrısına bağlandığında kör komut enjeksiyonu (Blind Command Injection) doğar.',
      },
      {
        heading: 'Firmware Diffing (`kdiff3` ve `Bindiff`) ile Yama Doğrulama',
        body: 'Üretici bir güvenlik açığı için yeni firmware yayınladığında eski ve yeni rootfs dizinleri çıkarılıp **`kdiff3`** ile satır satır kıyaslanır (ikili dosyalarda ise IDA/Ghidra + **`Bindiff`** kontrol akışı grafiğini karşılaştırır). Bu teknikle geliştiricinin örneğin `boardDataWW.php`’deki açığı kapatıp aynı kodu kopyaladığı `diagnostics.php`’de bırakıp bırakmadığı (eksik yama) hemen tespit edilir.',
      },
    ],
    tools: [
      {
        name: 'JADx & APKTool',
        purpose: 'Android IoT kontrol uygulamalarının kaynak kodunu, izinlerini, URL’lerini ve yerel `.so` anahtarlarını denetler.',
        howUsed: '`jadx-gui` ile Java akışı okunur; `apktool d` ile Manifest bileşenleri ve `assets` incelenir.',
      },
      {
        name: 'Burp Suite + kdiff3 / Bindiff',
        purpose: 'Gömülü web API’lerinde komut enjeksiyonu/CSRF test eder ve firmware sürümleri arasındaki yama farklarını inceler.',
        howUsed: 'İki çıkarılmış firmware klasörü `kdiff3` ile kıyaslanarak tüm kopya uç noktalarda yamanın tam uygulandığı doğrulanır.',
      },
    ],
    terminalTitle: 'APK Tersine Mühendislik, Gömülü Web Denetimi & Firmware Diffing',
    terminalLines: [
      '# 1. Android APK Parçalama & Java Kaynak Analizi',
      'apktool d IoTControl.apk -o ./apk_decoded',
      'jadx -d ./jadx_src IoTControl.apk',
      'grep -rnE "http://|AES/ECB|SecretKeySpec|jdbc:|sqlite" ./jadx_src',
      '',
      '# 2. Gömülü Web & Sistem Parolası Hijyen Kontrolü',
      'unshadow rootfs/etc/passwd rootfs/etc/shadow > /tmp/iot_hashes.txt',
      'john --wordlist=rockyou.txt /tmp/iot_hashes.txt',
      '',
      '# 3. Firmware Diffing (v1.0 vs v1.1 Yama Kalitesi Kontrolü)',
      'kdiff3 firmware_v1/squashfs-root/www firmware_v1.1/squashfs-root/www',
      '# Savunma: PHP/CGI içinde exec("ping -c 1 " . $ip) yerine escapeshellarg() veya yerleşik soket API!',
    ],
    keyTakeaways: [
      'Simetrik AES anahtarını Android `.apk` veya C/C++ `.so` kütüphanesi içine saklamak güvenli değildir; tersine mühendislikle çıkarılır.',
      'Gömülü IoT web sunucularında kabuk çalıştıran `exec()`/`system()` çağrıları komut enjeksiyonunun bir numaralı kaynağıdır.',
      'Firmware Diffing (`kdiff3`/`Bindiff`) yayınlanan güvenlik yamalarının benzer tüm uç noktalara eksiksiz uygulandığını doğrular.',
    ],
    quiz: {
      question:
        'Bir IoT cihazının mobil uygulamasında hem sabit AES anahtarı gizlenemiyorsa hem de ECB modu veri örüntülerini sızdırıyorsa doğru mimari değişiklik hangisidir?',
      options: [
        'Anahtarı yalnızca Base64 ile kodlayıp `.so` dosyasına koymak',
        'İstemci içinde sabit anahtar tutmayı bırakıp sunucu/cihaz sertifikası doğrulamalı TLS (ECDHE + AES-GCM) oturum şifrelemesi kullanmak',
        'Sadece dosya adını gizlemek',
      ],
      correctIndex: 1,
      explanation:
        'Her oturumda geçici anahtar üreten ECDHE + kimlik doğrulamalı AES-GCM (TLS 1.2/1.3) sabit anahtar sızıntısını ve ECB blok örüntüsü açığını birlikte ortadan kaldırır.',
    },
  },
  {
    id: 'iot-07-sdr-zigbee-ble',
    number: 7,
    shortTitle: '7. SDR Temelleri, Modülasyon & GQRX',
    title: 'Bölüm 7: Yazılım Tanımlı Radyo (SDR) Temelleri, AM/FM/ASK/FSK/PSK/QAM Modülasyonları ve Donanım Ekosistemi',
    focusTag: 'Radyo Güvenliği · Bölüm 07',
    whatItDoes:
      'IoT radyo analizinin temeli olan RF fiziğini ve **SDR (Software Defined Radio)** mimarisini; dalga boyu, genlik/frekans/faz, analog (AM/FM/PM) vs dijital (**ASK/OOK**, **FSK**, **PSK**, **QAM**) modülasyonları, Nyquist örnekleme teoremi ile ADC dönüşümünü, **FFT şelale (Waterfall)** ekranını, donanım seçimini (**RTL-SDR**, **HackRF One**, **Yardstick One**, **LimeSDR**) ve **`GQRX`** + **`rtl_433`** analizini açıklar.',
    howSystemWorks:
      'Geleneksel telsizlerde filtreleme ve modülasyon çözme donanım devreleriyle sabitlenirdi. SDR’da ise antenin topladığı radyo frekansı doğrudan analogdan dijitale (ADC — I/Q örnekleri) çevrilir ve tüm sinyal işleme yazılımla (GQRX, GNURadio, `rtl_433`) yapılır. Böylece 315/433/868/915 MHz bandındaki akıllı priz, alarm sensörü veya garaj kumandası spektrumda görülüp bit düzeyinde analiz edilebilir.',
    concepts: [
      {
        heading: 'RF Temelleri: Frekans, Dalga Boyu, Kazanç (Gain) ve Nyquist Örnekleme',
        body: 'Radyo dalgaları frekans ($f$) ve dalga boyu ($\lambda = c / f$) ile tanımlanır; ISM lisanssız bantları 315/433/868/915 MHz ve 2.4 GHz yaygındır. SDR alıcısı sinyali **I/Q (In-phase / Quadrature)** bileşenlerine ayırıp ADC ile örnekler. **Nyquist Teoremi** gereği bilgi kaybetmeden örneklemek için ADC örnekleme hızı ($f_s$) sinyalin en yüksek bant genişliğinin en az **2 katı** olmalıdır (ör. 2 MHz bant için 2 MSPS I/Q). Alıcı zincirinde LNA kazancı (Gain) ve alçak/yüksek/bant geçiren filtreler gürültüyü ayırır.',
      },
      {
        heading: 'Analog vs Dijital Modülasyonlar (ASK/OOK, FSK, PSK, QAM)',
        body: 'IoT sensör ve kumandaları ikili `0` ve `1` bitlerini üç fiziksel özellikle kodlar: (1) **ASK / OOK (Amplitude Shift Keying / On-Off Keying)**: Taşıyıcı dalganın genliğini açıp kapatarak (ucuz 433 MHz priz/kapı zili/kumandalarda çok yaygın). (2) **FSK (Frequency Shift Keying)**: `0` ve `1` için iki farklı frekans kayması kullanır (gürültüye daha dayanıklı; TPMS lastik sensörü, insülin pompası). (3) **PSK & QAM**: Faz ve genlik kombinasyonuyla yüksek veri hızı taşır (Wi-Fi, ZigBee O-QPSK).',
      },
      {
        heading: 'SDR Donanım Ekosistemi: RTL-SDR, HackRF One, Yardstick One ve LimeSDR',
        body: '**RTL-SDR** (~25-1750 MHz, yalnızca alıcı/RX, ~2.4 MSPS): İlk keşif, `GQRX` ve `rtl_433` dinleme için en ekonomik standarttır. **HackRF One** (1 MHz–6 GHz, Half-Duplex RX/TX, 20 MSPS): Geniş spektrum kaydı ve tekrar oynatma testleri için endüstri standardıdır. **Yardstick One** (Sub-1 GHz <1 GHz, `rfcat` Python kütüphanesi): ASK/FSK paket oluşturma ve doğrudan bit gönderimi için uzmanlaşmıştır. **LimeSDR** (100 kHz–3.8 GHz, Full-Duplex MIMO): GSM/LTE ve eşzamanlı al-gönder laboratuvarları içindir.',
      },
      {
        heading: '`GQRX` Waterfall Spektrum Analizi ve `rtl_433` Sensör Çözümleme',
        body: '**`GQRX`** yazılımı merkez frekans etrafında anlık **FFT (Fast Fourier Transform)** güç grafiğini ve zaman eksenli **Waterfall (şelale)** görünümünü verir; kumandaya basıldığında şelalede parlayan turuncu/kırmızı enerji izi tam çalışma frekansını (ör. `433.92 MHz`) gösterir. Ardından **`rtl_433`** çalıştırıldığında yüzlerce akıllı ev termometresi, kapı sensörü ve akıllı prizin modülasyonu otomatik çözülüp kimlik/veri alanları şifresizse ekrana basılır.',
        example: '# GQRX ile frekans saptama sonrası rtl_433 otomatik dekoder:\nrtl_433 -f 433920000 -A   # Analiz modunda bit ve darbe genişliklerini ölç',
      },
    ],
    tools: [
      {
        name: 'RTL-SDR / HackRF One + GQRX',
        purpose: 'Havadan RF spektrumunu FFT Waterfall üzerinde görselleştirip IoT cihazının tam frekansını bulur.',
        howUsed: 'GQRX merkez frekansı FCC ID’den alınan banda ayarlanır ve iletim anındaki enerji tepeciği kaydedilir.',
      },
      {
        name: 'rtl_433',
        purpose: '433/868/915 MHz bandındaki yüzlerce IoT sensörü ve OOK/FSK protokolünü otomatik çözümler.',
        howUsed: '`rtl_433 -f 433.92M` çalıştırılarak şifresiz yayın yapan cihazların kimlik ve veri sızıntıları denetlenir.',
      },
    ],
    terminalTitle: 'SDR Spektrum Keşfi & rtl_433 Protokol Çözümleme Akışı',
    terminalLines: [
      '# 1. SDR Donanımını Doğrula (RTL-SDR veya HackRF)',
      'rtl_test -t                      # RTL-SDR algılama testi',
      'hackrf_info                      # HackRF seri no ve firmware sürümü',
      '',
      '# 2. GQRX ile Canlı Spektrum & Waterfall Analizi',
      'gqrx                             # 433.92 MHz / 868.3 MHz ISM bantlarını tara',
      '',
      '# 3. Otomatik ISM Sensör & Kumanda Çözümleyici (rtl_433)',
      'rtl_433 -f 433920000             # 433.92 MHz yayınlarını canlı JSON/metin çöz',
      'rtl_433 -f 868300000 -S unknown  # Tanınmayan bilinmeyen sinyalleri .cu8 olarak kaydet',
    ],
    keyTakeaways: [
      'SDR donanımı antenden gelen radyo dalgasını I/Q örneklerine dönüştürerek tüm filtreleme ve dekodlamayı yazılıma taşır.',
      'Ucuz IoT cihazları genellikle `ASK/OOK`, tıbbi/otomotiv sensörleri ise gürültüye dayanıklı `FSK` modülasyonu kullanır.',
      '`RTL-SDR` yalnız alıcı (RX) iken `HackRF One` hem alıcı hem verici (half-duplex), `LimeSDR` ise tam çift yönlüdür.',
    ],
    quiz: {
      question:
        'Bir IoT uzaktan kumandasının 433 MHz bandında gönderdiği sinyali bozulmadan sayısallaştırmak için ADC örnekleme hızı hakkında Nyquist Teoremi ne söyler?',
      options: [
        'Örnekleme hızı sinyal bant genişliğinin yarısı olmalıdır',
        'Örnekleme hızı sinyalin en yüksek frekans/bant genişliğinin en az 2 katı olmalıdır',
        'Örnekleme hızı daima 9600 bps sabitidir',
      ],
      correctIndex: 1,
      explanation:
        'Nyquist örnekleme kriterine göre aliasing (bilgi bozulması) oluşmaması için örnekleme frekansı ilgilenilen bant genişliğinin en az iki katı olmalıdır.',
    },
  },
  {
    id: 'iot-08-firmware-emulasyon-fat-radare2',
    number: 8,
    shortTitle: '8. radare2, QEMU, FAT Emülasyonu & Firmwalker',
    title: 'Bölüm 8: Firmware İkili Tersine Mühendislik (`radare2`), QEMU Kullanıcı Modu, FAT/Firmadyne NVRAM Emülasyonu & FMK',
    focusTag: 'Firmware Analizi · Bölüm 08',
    whatItDoes:
      'Çıkarılan firmware kök dosya sistemi içindeki MIPS/ARM ELF ikili dosyalarının **`radare2`** ile statik analizini (`r2 -a mips -b 32`, `aaa`, `afl~`, `pdf`), tekil ikililerin **`qemu-mipsel-static`** + `chroot` ile x86 makinede çalıştırılmasını, donanım NVRAM bağımlılıklarını aşarak tüm yönlendirici/IoT web arayüzünü ayağa kaldıran **FAT (Firmware Analysis Toolkit)** + Firmadyne mimarisini, **`Firmwalker`** otomatik sır taramasını ve **`Firmware Mod Kit (FMK)`** / `BuildRoot` yeniden paketleme derslerini öğretir.',
    howSystemWorks:
      'IoT ikili dosyaları genellikle MIPS (Little/Big Endian) veya ARM mimarisinde derlendiği için standart x86/x64 Linux bilgisayarında doğrudan çalışmaz. Kullanıcı modu QEMU (`qemu-mipsel-static`) tek bir ikiliyi tercüme edip çalıştırabilir; ancak gömülü HTTP sunucuları açılışta donanım NVRAM yongasından ağ ayarlarını okumaya çalışıp çöker. **FAT/Firmadyne** bu NVRAM çağrılarını yakalayan (`LD_PRELOAD` `libnvram.so`) bir çekirdek/kullanıcı katmanı ve TAP ağ köprüsü ekleyerek sanal cihazı tarayıcıdan erişilebilir hâle getirir.',
    concepts: [
      {
        heading: '`radare2` ile MIPS/ARM İkili Tersine Mühendislik',
        body: 'Çıkarılan `/bin/httpd` veya `/usr/bin/check_auth` gibi ikililer `file` komutuyla mimari ve endianness (`MIPS32 MSB/LSB` veya `ARM EABI5`) kontrol edildikten sonra **`radare2`** ile açılır (`r2 -a mips -b 32 ./httpd`). `aaa` komutu tüm fonksiyonları ve çapraz referansları (xrefs) analiz eder; `afl~system` veya `izz~password` ile tehlikeli `system()`/`popen()`/`strcpy()` çağrıları ve sabit metinler bulunur; `s sym.login; pdf` ile fonksiyon akışı incelenir.',
        example: 'file squashfs-root/bin/httpd\nr2 -a mips -b 32 squashfs-root/bin/httpd\n[0x00401000]> aaa\n[0x00401000]> axt @ sym.imp.system   # system() çağrısı yapan tüm yerleri listele',
      },
      {
        heading: 'QEMU Kullanıcı Modu (`qemu-mipsel-static` + `chroot`) ile Tekil İkili Emülasyonu',
        body: 'Dinamik analiz için hedef mimariye uygun statik QEMU ikilisi (`qemu-mips-static`, `qemu-mipsel-static` veya `qemu-arm-static`) çıkarılmış rootfs klasörüne kopyalanır. Ardından `sudo chroot . ./qemu-mipsel-static ./bin/ikili` çalıştırıldığında QEMU MIPS talimatlarını anında x86 talimatlarına ve Linux sistem çağrılarına çevirir; böylece GDB (`-g 1234`) bağlanarak fiziksel donanım olmadan hata ayıklama yapılır.',
      },
      {
        heading: 'FAT (Firmware Analysis Toolkit) & Firmadyne ile Tam Sistem + NVRAM Emülasyonu',
        body: 'Tekil QEMU’da `httpd` sunucusu genellikle donanım aygıt düğümleri (`/dev/nvram`, `/dev/mtd0`) eksik olduğu için hemen kapanır. **FAT** (Firmadyne altyapısını otomatize eden Python betiği) imajı analiz edip uygun Linux çekirdeğini seçer, sanal bir `libnvram` kancasıyla sahte NVRAM değerleri sağlar ve sanal bir ağ arayüzü (`192.168.0.1`) ayağa kaldırır. Artık analist gerçek fiziksel cihazı bozmadan (bricking riski olmadan) gömülü web sunucusunu Burp Suite ile tarayabilir.',
      },
      {
        heading: '`Firmwalker` Otomatik Denetimi & `Firmware Mod Kit (FMK)` / `BuildRoot` Dersleri',
        body: '**`Firmwalker`** çıkarılmış rootfs içinde `/etc/shadow`, özel `.pem`/`.key` SSL dosyaları, `sshd_config`, Dropbear anahtarları, web betikleri ve tehlikeli komutları tek raporda listeler. Diğer yandan **`Firmware Mod Kit` (`extract-firmware.sh` / `build-firmware.sh`)** ve **`BuildRoot`** çapraz derleme ortamı bir firmware’in açılıp içine yeni bir ikili eklenip tekrar `.bin` olarak paketlenebildiğini gösterir. **Savunma Zorunluluğu**: Cihaz Bootloader’ının yüklediği her firmware’in **RSA/ECDSA dijital imzasını doğrulaması (Secure Boot)** ve imzasız/değiştirilmiş imajları kesinlikle reddetmesidir.',
      },
    ],
    tools: [
      {
        name: 'radare2 / Ghidra',
        purpose: 'MIPS ve ARM gömülü ikili dosyaları söküp sabit parola ve komut enjeksiyonu çağrılarını analiz eder.',
        howUsed: '`r2 -a mips -b 32` ile `aaa` analizi yapılıp `axt @ sym.imp.system` çapraz referansları incelenir.',
      },
      {
        name: 'QEMU + FAT (Firmware Analysis Toolkit) + Firmwalker',
        purpose: 'Donanım bağımlılıklarını taklit ederek tüm firmware’i sanal ortamda çalıştırır ve otomatik sır taraması yapar.',
        howUsed: '`./firmwalker.sh squashfs-root/` statik taramayı, `sudo ./fat.py firmware.bin` tam ağ emülasyonunu yürütür.',
      },
    ],
    terminalTitle: 'QEMU Chroot, FAT Tam Emülasyon, radare2 & Firmwalker Akışı',
    terminalLines: [
      '# 1. Firmwalker ile Hızlı Statik Zafiyet & Sır Envanteri',
      './firmwalker.sh _firmware.bin.extracted/squashfs-root/',
      '',
      '# 2. QEMU Kullanıcı Modu + Uzaktan GDB Dinleme (Port 1234)',
      'cp $(which qemu-mipsel-static) squashfs-root/',
      'sudo chroot squashfs-root ./qemu-mipsel-static -g 1234 /bin/hedef_ikili',
      '# Başka terminalde: gdb-multiarch -> target remote localhost:1234',
      '',
      '# 3. FAT (Firmware Analysis Toolkit) ile NVRAM + Web Arayüzü Tam Emülasyonu',
      'sudo python3 fat.py firmware.bin',
      '# Çıktı IP adresi üzerinden (ör. http://192.168.0.1) sanal cihaza ağ taraması/Burp bağlanır.',
      '',
      '# 4. Savunma: FMK (build-firmware.sh) değiştirme riskine karşı Secure Boot + İmzalı OTA zorunlu!',
    ],
    keyTakeaways: [
      '`file` komutu ile çıkarılan ikilinin CPU mimarisi (ARM/MIPS) ve endianness’i (LSB/MSB) belirlenmeden doğru QEMU/radare2 seçilemez.',
      'FAT/Firmadyne `libnvram` taklidi yaparak fiziksel cihazı bozma (bricking) riski olmadan tam gömülü web sunucusunu ayağa kaldırır.',
      'Firmware Mod Kit ile imajların kolayca değiştirilebilmesi, tüm IoT ürünlerinde Secure Boot ve imzalı OTA doğrulamasını zorunlu kılar.',
    ],
    quiz: {
      question:
        'Bir IoT router firmware’ini x86 bilgisayarda çalıştırırken donanım NVRAM yongası olmadığı için çöken gömülü web sunucusunu sanal NVRAM taklidi ve sanal ağ arayüzüyle ayağa kaldıran araç seti hangisidir?',
      options: [
        'Minicom',
        'FAT (Firmware Analysis Toolkit) / Firmadyne',
        'JTAGulator',
      ],
      correctIndex: 1,
      explanation:
        'FAT ve altındaki Firmadyne altyapısı `libnvram` kancası ve özel çekirdek ile donanım bağımlılıklarını taklit ederek tüm cihazın ağ arayüzünü emüle eder.',
    },
  },
  {
    id: 'iot-09-sdr-gnuradio-rolling-code',
    number: 9,
    shortTitle: '9. GNURadio, Audacity & RF Tekrar Saldırıları',
    title: 'Bölüm 9: GNURadio Companion Akış Grafikleri, Audacity ile Bit Çözme, `hackrf_transfer` Replay & Rolling Code Savunması',
    focusTag: 'Radyo Güvenliği · Bölüm 09',
    whatItDoes:
      'Yakalanan ham RF I/Q sinyallerinin **GNURadio Companion (GRC)** bloklarıyla (`Osmocom Source` / `File Source`, `Complex to Mag^2`, `Multiply Const`, `Wav Sink`) nasıl demodüle edilip **Audacity** zaman çizelgesinde `0` ve `1` bitlerine dönüştürüldüğünü, `hackrf_transfer` ile sabit kodlu Sub-GHz cihazlarda tekrar oynatma (Replay) mekanizmasını ve bu açığı kesin biçimde kapatan **Rolling Code (KeeLoq / kriptografik challenge-response)** tasarımını öğretir.',
    howSystemWorks:
      'Birçok garaj kapısı, araç anahtarı veya kablosuz priz 433.92 MHz üzerinden her basışta **birebir aynı** bit dizisini (`Fixed Code` — genellikle 24-bit) OOK modülasyonuyla yayınlar. GNURadio bu ham karmaşık I/Q örneklerinin genliğini (`|I + jQ|^2`) çıkarıp ses dosyasına (`.wav`) yazar; Audacity’de uzun darbe `1`, kısa darbe `0` olarak okunur. Aynı paket `hackrf_transfer` ile geri gönderildiğinde alıcı bunu gerçek kumanda sanır. Rolling Code mimarisinde ise her basışta sayaç artar ve şifrelenir; eski kod bir daha kabul edilmez.',
    concepts: [
      {
        heading: 'GNURadio Companion (GRC) Demodülasyon Hattı (`Complex to Mag^2` -> `Wav Sink`)',
        body: 'GNURadio Companion, sinyal işleme bloklarını görsel olarak birbirine bağlayan açık kaynak SDR geliştirme ortamıdır. Bir OOK/ASK sinyalini çözmek için kurulan temel akış şeması şöyledir: `File Source` (veya `Osmocom Source`, I/Q karmaşık veri) -> **`Low Pass Filter`** (yalnız hedef dar bandı geçirip gürültüyü atar) -> **`Complex to Mag^2`** (karmaşık I/Q vektörünün karesel genliğini hesaplayarak AM/OOK zarfını çıkarır) -> **`Multiply Const`** (genliği ses aralığına ölçekler) -> **`Wav Sink`** (zaman alanı dalga formunu `.wav` kaydeder).',
        example: '# Tipik OOK GNURadio Akışı:\n[File Source (433M.iq)] -> [Throttle] -> [Low Pass Filter] -> [Complex to Mag^2] -> [Multiply Const] -> [Wav Sink]',
      },
      {
        heading: 'Audacity Zaman Çizelgesi ile Darbe Genişliği (PWM/Manchester) Bit Çözme',
        body: 'Üretilen `.wav` dosyası **Audacity** veya **Inspectrum** ile açıldığında dijital kare dalgalar net biçimde görülür. Öncelikle paketin başındaki senkronizasyon ön eki (Preamble) belirlenir; ardından darbe genişliği modülasyonu (**PWM**: ör. geniş darbe = `1`, dar darbe = `0`) veya **Manchester kodlaması** (düşen kenar = `0`, yükselen kenar = `1`) okunarak 24/32-bitlik komut kelimesi ikili ve hex biçimde çıkarılır.',
      },
      {
        heading: '`hackrf_transfer` ile Sabit Kod (Fixed Code) Tekrar Oynatma (Replay) Riski',
        body: 'Eğer bir akıllı priz, kapı zili veya garaj alıcısı her seferinde aynı sabit bit dizisini bekliyorsa **`hackrf_transfer -r kayit.iq -f 433920000 -s 2000000`** ile yakalanan sinyal daha sonra **`hackrf_transfer -t kayit.iq -f 433920000 -s 2000000`** şeklinde tekrar yayınlandığında alıcı komutu tekrar çalıştırır (bu risk tıbbi OneTouch Ping insülin pompasında kritik hasta güvenliği açığı olarak görülmüştür).',
      },
      {
        heading: 'Rolling Code, RollJam Farkındalığı ve AES Challenge-Response Savunması',
        body: 'Replay saldırılarını önlemek için iki aşamalı savunma uygulanır: (1) **Rolling Code (Dönen Kod)**: Verici ve alıcı paylaşımlı bir gizli anahtar ve senkronize bir sayaç (`counter`) tutar; her basışta sayaç artar ve şifrelenerek gönderilir. Alıcı kabul ettiği en son sayaçtan küçük/eşit hiçbir paketi kabul etmez. (2) **RollJam Riskine Karşı Çift Yönlü Challenge-Response**: Tek yönlü Rolling Code’larda saldırgan alıcının yanını bozarak (jamming) iki kodu biriktirebilir; yüksek güvenlikli sistemlerde (modern araçlar/kilitler) alıcı her seferinde rastgele bir **Nonce** gönderir ve verici bu Nonce’u AES/HMAC ile imzalayıp döner.',
      },
    ],
    tools: [
      {
        name: 'GNURadio Companion (GRC) & Inspectrum / Audacity',
        purpose: 'Ham I/Q radyo kayıtlarını demodüle eder ve zaman ekseninde OOK/FSK bit dizilerine dönüştürür.',
        howUsed: '`Complex to Mag^2` ile zarf çıkarılıp Inspectrum/Audacity’de sembol hızı ve ikili çerçeve yapısı analiz edilir.',
      },
      {
        name: 'HackRF One (`hackrf_transfer`)',
        purpose: 'İzole laboratuvarda Sub-GHz RF spektrumunu I/Q olarak kaydeder ve replay dayanıklılığını test eder.',
        howUsed: 'Testte bir cihazın sabit kod kullanıp kullanmadığını doğrulamak için `-r` (kayıt) ve `-t` (yayın) ile replay koruması sınanır.',
      },
    ],
    terminalTitle: 'HackRF I/Q Kayıt, GNURadio Demodülasyon & Rolling Code Kontrolü',
    terminalLines: [
      '# 1. 433.92 MHz Bandında 2 MSPS Örnekleme ile Ham I/Q Sinyal Kaydı (İzole Lab)',
      'hackrf_transfer -r kapi_sinyali.iq -f 433920000 -s 2000000 -l 32 -g 24',
      '',
      '# 2. Inspectrum veya GNURadio -> Audacity ile Bit Akışını İncele',
      'inspectrum kapi_sinyali.iq -r 2000000',
      '',
      '# 3. Replay Dayanıklılık Testi (Sabit Kodlu mu? Rolling Code var mı?)',
      'hackrf_transfer -t kapi_sinyali.iq -f 433920000 -s 2000000 -x 20',
      '# Beklenen Güvenli Davranış: Alıcı eski sayaca/nonce’a sahip tekrarı KESİNLİKLE reddetmeli!',
      '',
      '# 4. Güvenli RF Protokol Tasarımı',
      '#    Payload = AES-GCM / HMAC(Key, DeviceID || MonotonicCounter || RandomNonce)',
    ],
    keyTakeaways: [
      'GNURadio’da `Complex to Mag^2` bloğu karmaşık I/Q verisinden ASK/OOK sinyalinin ikili kare dalgasını çıkarır.',
      'Sabit kodlu (Fixed-Code) her Sub-GHz cihaz `hackrf_transfer` replay testinde başarısız olur.',
      'Tek yönlü sayaçlar yerine zaman aşımına sahip çift yönlü kriptografik Challenge-Response (Nonce + AES/HMAC) en dayanıklı RF savunmasıdır.',
    ],
    quiz: {
      question:
        'Bir garaj kumandası veya kablosuz insülin pompası her tetiklemede şifrelenmemiş veya aynı bit dizisini yayınlıyorsa hangi RF saldırısına açıktır ve temel savunma nedir?',
      options: [
        'SQL Injection; savunması `snprintf` kullanmaktır',
        'Tekrar Oynatma (Replay Attack); savunması sayaç tabanlı Rolling Code veya çift yönlü Nonce doğrulamalı kriptografik Challenge-Response’tur',
        'DNS AXFR; savunması BIND9 güncellemesidir',
      ],
      correctIndex: 1,
      explanation:
        'Aynı bit dizisi her zaman kabul edildiğinde yakalanan sinyal sonradan tekrar yayınlanabilir; tek kullanımlık sayaçlar ve Nonce imzalama tekrarı tamamen geçersiz kılar.',
    },
  },
  {
    id: 'iot-10-zigbee-ble-gatt-mitm-sertlestirme',
    number: 10,
    shortTitle: '10. ZigBee (KillerBee) & BLE (GATT / Ubertooth)',
    title: 'Bölüm 10: ZigBee (IEEE 802.15.4 / KillerBee) ve Bluetooth Low Energy (BLE GATT, Pairing, Ubertooth One & BTLEJuice)',
    focusTag: 'Radyo Güvenliği · Bölüm 10',
    whatItDoes:
      'Akıllı ev ve endüstriyel sensörlerin iki ana düşük enerjili protokolünü — **ZigBee (IEEE 802.15.4)** ağ rolleri (Coordinator, Router, End Device), XBee/XCTU, **KillerBee** (`zbid`, `zbstumbler`, `zbdump`, `zbwireshark`) ve Attify ZigBee Framework ile anahtar değişim risklerini; ayrıca **BLE (Bluetooth Low Energy)** protokol yığınını (`HCI -> L2CAP -> ATT/GATT -> GAP`), Profiles/Services/Characteristics/UUID yapısını, 4 eşleştirme kipini (`JustWorks`, `Numeric Comparison`, `Passkey`, `OOB`), `gatttool` komutlarını ve **Ubertooth One** + **BTLEJuice** analizini öğretir.',
    howSystemWorks:
      'ZigBee 2.4 GHz’de 16 kanal üzerinden örgü (mesh) ağ kurar ancak yeni bir cihaz ağa katılırken ağ anahtarının (Network Key) şifresiz veya bilinen varsayılan anahtarla (`ZigBeeAlliance09`) gönderilmesi havadan tüm ağın dinlenmesine yol açar. BLE ise akıllı kilit ve saatlerde GATT özellikleri (Characteristics) üzerinden veri alışverişi yapar; eşleştirme aşamasında `JustWorks` seçilmişse veya kritik karakteristiğe yazma (`char-write-req`) öncesi bağlantı şifrelemesi zorunlu tutulmamışsa yakındaki herhangi bir cihaz kilidi açabilir.',
    concepts: [
      {
        heading: 'ZigBee (IEEE 802.15.4) Rolleri, Kanallar ve `KillerBee` Denetim Araçları',
        body: 'ZigBee ağında 3 rol vardır: **Coordinator** (ağı başlatan ve Trust Center rolünü üstlenen kök düğüm), **Router** (paket ileten ara düğümler) ve **End Device** (uykuya geçebilen pil beslemeli sensörler); 2.4 GHz’de **11–26 arası 16 kanal** kullanır. Donanım testinde `XBee` + `XCTU` veya **ApiMote / RZUSBSTICK** ile çalışan **KillerBee** araç takımı kullanılır: `zbid` adaptörü tanır, `zbstumbler` aktif ZigBee ağlarını (PAN ID, Kanal) keşfeder, `zbdump` trafiği `.pcap` olarak kaydeder ve `zbwireshark` canlı çözümler. Attify ZigBee Framework ise paket manipülasyon ve replay denetimini kolaylaştırır.',
        example: '# KillerBee Temel Keşif ve Kayıt:\nzbid\nzbstumbler -c 15          # Kanal 15’te Beacon taraması\nzbdump -f 15 -w zigbee_traffic.pcap',
      },
      {
        heading: 'ZigBee Anahtar Değişimi Zafiyeti ve Install Code Savunması',
        body: 'Birçok eski ZigBee akıllı ev ürünü yeni cihaz eşleştirilirken NWK (Network) anahtarını herkesin bildiği varsayılan Trust Center Link Anahtarı (`5A:69:67:42:65:65:41:6C:6C:69:61:6E:63:65:30:39` — `"ZigBeeAlliance09"`) ile şifreleyip havadan yollar. O an ortamda `zbdump` dinleme yapıyorsa tüm ağın şifresi sonsuza kadar açığa çıkar! **Savunma**: ZigBee 3.0 standardında her cihaz için benzersiz fiziksel **Install Code** kullanmak ve aktif eşleştirme penceresini (`PermitJoin`) yalnızca birkaç saniyelik fiziksel buton basımıyla açmaktır.',
      },
      {
        heading: 'BLE Protokol Yığını ve GATT (`Services` -> `Characteristics` -> `UUID` / `Handle`)',
        body: 'BLE mimarisi alttan üste Controller (PHY/LL) -> **HCI** -> **L2CAP** -> **ATT / GATT** (Attribute / Generic Attribute Profile) ve **GAP** (reklam/bağlantı) katmanlarından oluşur. Bir BLE cihazındaki tüm işlevler **Profiles -> Services -> Characteristics** hiyerarşisinde tutulur; her özelliğin bir **UUID**’si (ör. standart `0x2A37` kalp atışı veya özel 128-bit UUID), bir **Handle** numarası (`0x002a`) ve izinleri (`Read`, `Write`, `Notify`) vardır.',
      },
      {
        heading: 'BLE Eşleştirme Kipleri ve `hciconfig` / `hcitool` / `gatttool` İncelemesi',
        body: 'BLE’de 4 eşleştirme (Pairing) yöntemi vardır: (1) **JustWorks** (kullanıcı onayı yok, MITM koruması sıfır), (2) **Passkey Entry** (6 haneli PIN girişi), (3) **Numeric Comparison** (LE Secure Connections — iki ekranda aynı 6 haneli sayı onayı, çok güvenli), (4) **Out-of-Band / OOB** (NFC gibi ayrı kanaldan anahtar paylaşımı, en yüksek koruma). Linux’ta `hciconfig hci0 up`, `hcitool lescan` ve `gatttool -b <MAC> -I` (`connect`, `primary`, `char-desc`, `char-read-hnd`, `char-write-req`) ile bir kilidin kimlik doğrulama istemeden yazma izni verip vermediği test edilir.',
        example: '# gatttool İnteraktif GATT İzin Denetimi:\n[AA:BB:CC:DD:EE:FF][LE]> connect\n[AA:BB:CC:DD:EE:FF][LE]> primary\n[AA:BB:CC:DD:EE:FF][LE]> char-desc\n[AA:BB:CC:DD:EE:FF][LE]> char-read-hnd 0x0021',
      },
      {
        heading: 'Ubertooth One PDU Analizi, BTLEJuice MITM ve BLE Sertleştirme Mimarisi',
        body: 'Standart Bluetooth adaptörleri mevcut bir BLE bağlantısını havadan pasif dinleyemez; bunun için **Ubertooth One** (`ubertooth-btle -f -c ble.pcap`) kullanılır ve Wireshark’ta `btl2cap.cid == 0x0004` filtresiyle tüm ATT/GATT okuma-yazma paketleri görülür. Çift adaptörlü **BTLEJuice** ise kurban telefon ile IoT cihazı arasına girerek MITM ve replay testi yapar. **Kesin BLE Savunması**: (1) Hassas tüm GATT karakteristiklerinde `Authenticated Encryption (Security Mode 1 Level 4)` zorunlu tutmak, (2) JustWorks yerine **LE Secure Connections (Numeric Comparison / OOB)** uygulamak, (3) Uygulama katmanında her komuta cihaz-içi Nonce + HMAC-SHA256 ekleyerek replay’i önlemektir.',
      },
    ],
    tools: [
      {
        name: 'KillerBee (zbstumbler / zbdump) & XCTU',
        purpose: 'IEEE 802.15.4 / ZigBee kanallarını tarar, paket yakalar ve varsayılan ağ anahtarı sızıntılarını denetler.',
        howUsed: '`zbstumbler` ile kanal/PAN ID bulunur, `zbdump` ile eşleştirme sırasındaki anahtar değişimi analiz edilir.',
      },
      {
        name: 'gatttool / Ubertooth One / BTLEJuice',
        purpose: 'BLE GATT karakteristik izinlerini test eder, ATT PDU’larını pasif koklar ve MITM/replay dayanıklılığını ölçer.',
        howUsed: '`gatttool` ile kimliksiz yazma kontrolü yapılır; `ubertooth-btle` ve Wireshark (`btl2cap.cid == 0x0004`) ile trafik incelenir.',
      },
    ],
    terminalTitle: 'ZigBee (KillerBee) & BLE (hcitool / gatttool / Ubertooth) Analiz Akışı',
    terminalLines: [
      '# === ZIGBEE (IEEE 802.15.4) ===',
      'zbid                                       # Uyumlu ZigBee dongle (ApiMote/RZUSBSTICK) kontrolü',
      'zbstumbler -c 15                           # Aktif PAN ID ve Coordinator keşfi',
      'zbdump -f 15 -w zigbee_pair.pcap           # Eşleştirme anındaki anahtar değişimini kaydet',
      '# Savunma: ZigBee 3.0 benzersiz Install Code zorunlu tut; default ZigBeeAlliance09 anahtarını reddet!',
      '',
      '# === BLUETOOTH LOW ENERGY (BLE) ===',
      'sudo hciconfig hci0 up && sudo hcitool lescan',
      'gatttool -b AA:BB:CC:DD:EE:FF -t random -I',
      '> connect -> primary -> characteristics -> char-read-hnd 0x0012',
      'ubertooth-btle -f -c ble_capture.pcap      # Wireshark: btl2cap.cid == 0x0004',
      '# Savunma: LE Secure Connections (Numeric Comparison / OOB) + Encrypted GATT + Command Nonce!',
    ],
    keyTakeaways: [
      'ZigBee ağlarında eşleştirme sırasında varsayılan `"ZigBeeAlliance09"` anahtarıyla NWK anahtarı göndermek tüm ağı dinlemeye açar; Install Code şarttır.',
      'BLE’de kritik GATT karakteristiklerine yazma izni mutlaka kimlik doğrulamalı ve şifreli bağlantıya (Mode 1 Level 3/4) bağlanmalıdır.',
      'JustWorks MITM’e açıktır; fiziksel güvenlik cihazlarında Numeric Comparison veya OOB + uygulama katmanı Nonce kullanılmalıdır.',
    ],
    quiz: {
      question:
        'Bir ZigBee akıllı ev ağında yeni bir cihaz eklenirken paylaşılan ağ anahtarının (Network Key) havada herkesçe bilinen `"ZigBeeAlliance09"` link anahtarıyla şifrelenip ele geçirilmesini önleyen ZigBee 3.0 mekanizması hangisidir?',
      options: [
        'Cihazı daima 11. kanalda açık bırakmak',
        'Her cihaza özel önceden paylaşılan Install Code kullanarak bireysel Link Key türetmek',
        'Şifrelemeyi tamamen kapatmak',
      ],
      correctIndex: 1,
      explanation:
        'ZigBee 3.0 Install Code her cihazın kutusunda/etiketinde benzersiz olarak bulunur ve Trust Center ile yalnızca o cihaza özel bir Link Key türeterek ağ anahtarının havadan dinlenmesini önler.',
    },
  },
];

export const RED_TEAM_AND_IOT_MODULES: CyberModule[] = [
  ...RED_TEAM_DETECTION_MODULES,
  ...IOT_SECURITY_MODULES,
];

export function buildRedTeamOpsAndReconContent(): string {
  return `## 1. Red Team Felsefesi, Assumed Breach, TTD/TTM ve Katmanlı C2 Altyapısı
- Red Team vs Klasik Sızma Testi (PTES): PTES kapsamındaki tüm açıkları listeler; Red Team ise hedeflenen kritik kurumsal varlıklara ("Crown Jewels": kaynak kod deposu, müşteri veritabanı, Domain Admin) gerçekçi MITRE ATT&CK TTP’leriyle ulaşmaya çalışarak kurumun tespit (TTD) ve müdahale (TTM) kapasitesini ölçer.
- Assumed Breach Yaklaşımı: Başlangıç sızmasının er ya da geç yaşanacağını varsayıp haftalar süren dış sınır denemesini atlar; doğrudan iç ağda standart kullanıcı makinesinden yanal hareket, kimlik koruması ve SOC alarm tepkisini test eder.
- TTD (Time To Detect) ve TTM (Time To Mitigate): Red Team başarısı kırılan sistem sayısıyla değil, savunma ekibinin ilk şüpheden alarma (TTD) ve alarmdan izolasyona (TTM) kadar geçen süreleri dakikalara indirmesiyle ölçülür.
- Katmanlı C2 Mimarisi ve Redirector İzolasyonu: AWS Lightsail / DigitalOcean / Red Baron Terraform altyapısında ana C2 sunucusu internete kapatılır; öne HTTP/HTTPS/DNS ters vekil yönlendiriciler (Apache \`mod_rewrite\`, \`socat\`) konur. Yalnızca beklenen User-Agent ve URI kalıplarına uyan trafik C2’ye iletilir; araştırmacı ve tarayıcı istekleri meşru bir web sitesine yönlendirilir.
- Malleable C2, SMB Beacon, Domain Fronting ve Diğer C2 Araçları:
  - Cobalt Strike Malleable C2 profilleri URI, başlık ve \`jitter\` süresini meşru SaaS trafiğine benzetir; iç ağda çıkış kapalıysa SMB Beacon’lar Named Pipes üzerinden atlar.
  - Domain Fronting TLS SNI ile HTTP Host farkını kullanır (savunma: Proxy ve CDN üzerinde katı SNI-Host eşleştirme).
  - PowerShell Empire, p0wnedShell, Pupy, PoshC2, HTTP/2 tabanlı Merlin ve UDP/53 tüneli kuran \`dnscat2\` ağ izleri çıkarılır. Blue Team savunması: doğrudan dış UDP/53 çıkışını engellemek, proxy üzerinden beacon/jitter istatistiği (RITA/Zeek) analiz etmek ve Sysmon Event ID 17/18 ile Named Pipe izlemektir.

## 2. Sürekli Dış Saldırı Yüzeyi Keşfi (Continuous Recon), Bulut & Git Sırları
- Periyodik Fark Analizi & Görsel Triyaj: \`Masscan\` büyük IP aralıklarını hızla tarar, \`Nmap -sV -oX\` XML çıktısı günlük **\`ndiff dun.xml bugun.xml\`** ile karşılaştırılarak yeni açılan portlar anında yakalanır. \`HTTPScreenshot\` ve \`EyeWitness\` yüzlerce HTTP/HTTPS panelinin ekran görüntüsünü tek raporda toplar.
- ASN / BGP Blokları, SSL İstihbaratı ve Alt Alan Adı Envanteri: ARIN/RIPE WHOIS ve ASN sorguları kuruma ait tüm IP bloklarını ortaya koyar; \`sslScrape\`, Shodan ve Censys sertifika CN/SAN alanlarından gizli sunucuları bulur. \`Discover\`, \`Sublist3r\`, \`Knockpy\`, \`SubBrute\` ve yüksek hızlı \`MassDNS\` pasif/aktif alt alan adı envanterini çıkarır.
- Subdomain Takeover ve AWS S3 Denetimi: Silinen bulut uygulamalarına işaret etmeye devam eden sahipsiz CNAME kayıtları (\`Dangling CNAME\`) \`tko-subs\` ile tespit edilir (önlem: kullanılmayan DNS CNAME’leri derhal silmek). \`Slurp\` ve \`Bucket Finder\` yanlış yapılandırılmış herkese açık AWS S3 kovalarını denetler (önlem: hesap genelinde S3 Block Public Access kilitlemesi).
- GitHub Sır Avcılığı & OSINT: Geliştiricilerin sonraki commit’te sildiği anahtarlar Git geçmişinde yaşamaya devam eder. \`TruffleHog\` (yüksek Shannon entropisi + regex) ve \`git-all-secrets\` tüm depoları tarar; \`SimplyEmail\` ve Pastebin izleyicileri sızan hesapları denetler. Önlem: pre-commit sır taraması (\`gitleaks\`/\`trufflehog\`), sızan anahtarın derhal iptali (revoke/rotate) ve HashiCorp Vault kullanımı.

## 3. Modern Web ve Node.js Uygulama Güvenliği (XSS, NoSQLi, Deserialization, SSTI, SSRF, XXE)
- Bağlamsal XSS (Pug \`#{}\` vs \`!{}\`), Polyglot, Blind & DOM XSS: Pug’da \`!{}\` / \`!=\` kaçışsız çıktı verir; hatta kaçışlı \`#{}\` bile \`<script>\` içine gömüldüğünde XSS doğurur. Polyglot yükler, yönetici panelinde patlayan Blind XSS (XSSHunter), BeEF ve tarayıcı içi DOM XSS risklerine karşı bağlam-duyarlı çıktı kodlama, sıkı \`Content-Security-Policy (CSP)\` ve \`HttpOnly\` çerez şarttır.
- NoSQL Enjeksiyonu (\`$ne\`, \`$gt\` ve Express \`qs\`): MongoDB sorgusuna doğrudan \`req.body.password\` veya Express \`qs\` parametresi (\`?pass[$ne]=1\`) verildiğinde nesne operatörleri doğrulamayı atlatır. Kesin savunma: **Zod/Joi** ile her alanı kesin ilkel \`string\` olarak doğrulamak ve \`$\`/nokta anahtarlarını reddetmektir.
- Güvensiz Deserialization & Pug SSTI: Eski \`node-serialize\` (CVE-2017-5941) IIFE fonksiyonu çalıştırarak RCE üretir (yalnız \`JSON.parse\` kullanılmalı). Kullanıcı verisini doğrudan \`pug.render()\` içine vermek (\`%0a=\`, \`global.process.mainModule.require\`) Sunucu Taraflı Şablon Enjeksiyonu (SSTI) oluşturur; yüklenen dosyalarda yol gezintisi (\`path.basename\` kontrolü eksikliği) aynı riski taşır.
- SSRF ve Bulut Metadata Pivotu: Kullanıcı URL’sini sunucu içinden çeken uç noktalar \`127.0.0.1\` iç portlarına veya bulut metadata adresine (\`169.254.169.254\`) erişebilir. Kesin savunma: AWS’de **IMDSv2** (\`--http-tokens required\`), dış URL’ler için beyaz liste ve DNS çözümlemesi sonrası özel/loopback IP bloklamasıdır.
- XXE & OOB-XXE: XML ayrıştırıcıda DTD (\`<!DOCTYPE>\`) ve harici varlıklar (\`ENTITY\`, \`php://filter\`, OOB harici DTD) kapatılmalıdır (\`disallow-doctype-decl = true\`).

## 4. Kurumsal Ağ, Active Directory, BloodHound, Kerberoasting ve DCSync Savunması
- Password Spraying & İsim Çözümleme Zehirlenmesi: Hesap kilitlemeyen \`Spray\` ve Exchange \`Ruler\` saldırılarına karşı MFA ve yasaklı parola listesi gerekir. İç ağdaki DNS boşluklarında yayınlanan LLMNR/NBT-NS/WPAD isteklerini yakalayan \`Responder\`, \`Inveigh\` ve \`MultiRelay.py\` (SMB Relay) **GPO ile LLMNR/NetBIOS’u kapatıp tüm ağda SMB Signing’i zorunlu kılarak** kesin biçimde durdurulur.
- Windows/Linux Privesc & LSASS Koruması: Tırnaksız servis yolları, yazılabilir servis dizinleri, \`AlwaysInstallElevated\` (\`PowerUp\`), WDigest \`UseLogonCredential=1\`, \`Mimikatz\`/\`Mimikittenz\`, \`SessionGopher\` ve Linux’ta SSH \`-D\`/\`-L\`, \`LinEnum\`, \`mimipenguin\`, DirtyCOW yamaları düzenli denetlenir. Savunma: **Credential Guard + RunAsPPL=1** ve WDigest kapatmadır.
- BloodHound / SharpHound, Yanal Hareket & LAPS: \`PowerView\` ve \`BloodHound\` AD içindeki ACL/ACE (\`GenericAll\`, \`WriteDacl\`) ve oturum geçiş yollarını haritalar. \`CrackMapExec\`, \`PSInject\`, \`WMI\`, \`DCOM ShellBrowserWindow\` ve Pass-the-Hash hareketini durdurmak için her makineye benzersiz yerel Admin parolası atayan **Windows LAPS** uygulanır.
- Kerberoasting, DCSync & AD Tiering: Kullanıcı SPN hesaplarının TGS biletleri çevrimdışı Hashcat (RC4 \`-m 13100\`) ile kırılabilir — kesin çözüm 120+ karakterli otomatik **gMSA** + **AES-256**’dır. DC dışı makinelerden \`DCSync\` (\`Replicating Directory Changes\`) yetkileri kaldırılmalı, Event ID **4662** alarmları kurulmalı ve **AD Tiering + Protected Users** uygulanmalıdır.`;
}

export function buildRedTeamSePhysicalEvasionDefenseContent(): string {
  return `## 1. Sosyal Mühendislik, 2FA-Uyumlu Oltalama ve Office Belge Güvenliği
- Doppelganger Alan Adları (\`dnstwist\`): Kurumsal alan adının harf benzeri (typosquatting / homograph) tescillerini erken fark etmek için \`dnstwist --registered\` günlük çalıştırılır.
- 2FA-Uyumlu Ters Vekil Oltalama (\`ReelPhish\`, \`evilginx\` / AiTM): Geleneksel oltalama 2FA kodunda dururken, ters vekil sunucu kullanıcı ile gerçek portal arasına girip TOTP/SMS kodunu ve oluşan aktif oturum çerezini anlık yakalar. **Tek kalıcı savunma**: Tarayıcıda gerçek alan adına (origin) kriptografik olarak bağlı **FIDO2 / WebAuthn (Passkey / donanım anahtarı)** kullanmaktır.
- Office Makroları, DDE, HTML Smuggling & İç Ağ CSRF: \`VBad\` / \`LuckyStrike\` VBA makroları, makrosuz \`DDEAUTO\` alanları, \`EmbedInHTML\` / \`demiguise\` HTML Smuggling teknikleri ve kimlik doğrulamasız iç ağ Jenkins WebRTC CSRF açıkları; Mark-of-the-Web makro engeli, Microsoft Defender Attack Surface Reduction (ASR) kuralları ve tüm iç servislerde zorunlu auth + CSRF koruması ile kapatılır.

## 2. Fiziksel Erişim Güvenliği ve Kurumsal Kablosuz Ağ Sertleştirme
- RFID Kart Klonlama Riski (\`Proxmark3\`): Eski 125 kHz ve Mifare Classic 13.56 MHz kartlar saniyeler içinde okunup klonlanabildiği için fiziksel geçiş sistemlerinde AES şifreli **Mifare DESFire EV2/EV3** ve yüksek güvenlikli kapılarda biyometrik/PIN ikinci faktör kullanılmalıdır.
- Ağ Cihazları (Dropbox) & USB Riskleri: Açık ağ prizlerine takılan \`LAN Turtle\` (ters OpenVPN), \`Packet Squirrel\` ve kilitli bilgisayardan QuickCreds/BunnyTap ile hash almaya çalışan USB \`Bash Bunny\` cihazlarına karşı tüm switch portlarında **802.1X Network Access Control (NAC)**, boş prizlerin kapatılması ve uç noktada USB HID/RNDIS cihaz kısıtlaması uygulanır.
- Kurumsal Wi-Fi Güvenliği (\`Wifite2\`, \`eaphammer\`): PSK parolalı ağlarda el sıkışma yakalanmasına ve WPA2-Enterprise ağlarda \`eaphammer\` sahte ikiz AP (Evil Twin) saldırılarına karşı tüm istemcilerde RADIUS sunucu sertifika doğrulaması zorlanmalı ve parolasız **EAP-TLS** (karşılıklı istemci + sunucu sertifikası) ile WPA3-Enterprise devreye alınmalıdır.

## 3. AV/EDR Atlatma Mekanizmaları, LOLBins & Davranışsal Tespit Mühendisliği
- Statik İmza Atlatma Teknikleri: C tabanlı \`SetWindowsHookEx\`, ROT6/XOR metin karartma, çalışma zamanı \`GetProcAddress\` API çözümleme, diske dokunmayan bellek içi yükleme (\`thpDropper\`) ve Stage 0 PIC mantığı klasik antivirüs imzalarını aşabilir.
- Unmanaged PowerShell & PowerShell Karartma: \`Invoke-Obfuscation\` yanı sıra \`NPS\` / \`SharpPick\` araçları \`powershell.exe\`’yi başlatmadan doğrudan \`System.Management.Automation.dll\`’i yükler. Savunma: **Sysmon Event ID 7 (ImageLoad)** ile \`powershell.exe\` dışı süreçlerin bu DLL’i yüklemesini alarm üretmek ve **PowerShell Script Block Logging (Event ID 4104)** açmaktır.
- LOLBins & AppLocker Atlatma: İmzalı sistem araçları (\`MSBuild.exe\`, \`Regsvr32.exe\`, \`SharpShooter\` HTA/JS) standart AppLocker yol kurallarını aşabilir. Savunma: Çekirdek seviyesi **WDAC (Windows Defender Application Control)** ile standart kullanıcılarda geliştirici araçlarını engellemek ve \`winword.exe -> msbuild.exe\` gibi parent-child süreç anomalilerini yakalamaktır.
- AMSI / ETW Bütünlüğü ve Internal Monologue: Kullanıcı modunda AMSI/ETW yamalamaya karşı çekirdek tabanlı **ETW Threat Intelligence (ETW-TI)** sensörleri, korunan LSASS (\`RunAsPPL=1\`) ve Sysmon Event ID 10 (LSASS bellek erişimi) alarmları zorunludur.

## 4. DetectionLab Mimarisi, osquery Threat Hunting ve Post-Game Red Team Raporlaması
- **DetectionLab Topolojisi**:
  - \`dc.windomain.local\`: Active Directory Domain Controller & GPO merkezi.
  - \`wef.windomain.local\` / \`logger\`: Windows Event Forwarding (WEF), **Splunk** SIEM ve **Kolide Fleet (osquery)** merkezi.
  - \`win10.windomain.local\`: **Sysmon**, Gelişmiş Süreç Oluşturma (4688 + komut satırı) ve PowerShell 4104 açık uç nokta.
- Tespit Mühendisliği Döngüsü: MITRE ATT&CK tekniğini seç -> DetectionLab’de çalıştır -> Splunk’ta oluşan Event ID’leri (ör. Kerberoasting \`4769 RC4 0x17\`, DCSync \`4662\`) analiz et -> düşük yanlış pozitifli Sigma/SPL kuralı üret.
- \`osquery\` & Fleet: Filodaki tüm cihazları SQL ile sorgulayarak diskten silinmiş ama bellekte çalışan süreçleri (\`WHERE on_disk = 0\`), gizli zamanlanmış görevleri ve beklenmeyen dinleme soketlerini anında bulur.
- Post-Game Red Team Raporlama Standardı: Yalnız zafiyet listesi değil; (1) Crown Jewels iş etkisi özeti, (2) Saat/IP bazlı **Attack Timeline** + ölçülen **TTD/TTM** metrikleri, (3) Tüm IOC/IOA göstergeleri, (4) SOC/IR kör nokta analizi ve (5) Somut tespit + sertleştirme kurallarını içerir.`;
}

export function buildIotHardwareFirmwareAuditContent(): string {
  return `## 1. IoT Güvenliği Kök Sorunları, 8 Gerçek Dünya Vakası ve 3 Katmanlı Saldırı Yüzeyi
- 4 Yapısal Kök Neden: Hızlı pazara çıkış baskısı, parçalanmış üçüncü taraf tedarik zinciri, işlemci/bellek kısıtları nedeniyle kriptografinin ihmal edilmesi ve saldırganın cihazı satın alıp fiziksel olarak açabilmesi.
- Kritik Tarihsel Vaka Dersleri:
  1. **Mirai Botneti**: Değiştirilemeyen/varsayılan Telnet (23/2323) kimlik bilgileriyle küresel DDoS botneti.
  2. **Nest Termostat**: \`sys_boot5\`/USB geliştirici erişimi ve BLE uzun SSID taşması.
  3. **Philips Hue**: ZigBee Light Link (ZLL) solucanı + yerel köprü MD5-MAC tekrar saldırısı.
  4. **Lifx Ampul**: Açık JTAG portundan tüm cihazların paylaştığı 6LoWPAN AES anahtarı sızıntısı.
  5. **Jeep Cherokee Uconnect**: Hücresel arabirimde açık ` + '`6667`' + ` D-Bus portu üzerinden CAN bus araç kontrolü.
  6. **Belkin Wemo**: Firmware imzalama özel GPG anahtarının korumasız bırakılması.
  7. **OneTouch Ping İnsülin Pompası**: Şifresiz ve replay korumasız Sub-GHz radyo doz komutları.
  8. **BLE Kilitler & Akıllı Tüfek**: Sabit \`thisisthesecret\` parolaları ve Wi-Fi API açıkları.
- 3 Katmanlı IoT Saldırı Yüzeyi Haritası: (1) Gömülü Donanım (PCB, UART, SPI, I2C, JTAG/SWD, Flash), (2) Firmware / Mobil / Web / Bulut API (MQTT/REST/CoAP), (3) Radyo İletişimi (Wi-Fi, BLE, ZigBee, Sub-GHz SDR, NFC).

## 2. PCB Bileşen Analizi, FCC ID İstihbaratı ve UART Seri Port (8N1)
- Entegre Devre (IC) Paketleri: Delikten montajlı **DIL** vs yüzey montajlı (**SMD**) **BGA** (pinler altta), **QFP** (dört taraf pinli SoC/MCU), **SOIC** (8-pin SPI Flash/EEPROM — SOIC klip uyumlu) ve **TSOP** (NAND Flash).
- FCC ID İstihbaratı: Cihaz etiketindeki FCC ID \`fccid.io\` üzerinden sorgulanarak kasa açılmadan dahili PCB fotoğrafları, çalışma frekansları ve yonga kodları (datasheet’ler) incelenir.
- UART Protokolü & Multimetre Pin Keşfi:
  - Çerçeve yapısı genellikle **\`8N1\`** (1 başlangıç, 8 veri, parity yok, 1 durdurma) ve tipik hızlar \`9600/38400/57600/115200\` bps’dir (\`baudrate.py\` ile doğrulanır).
  - **Pin Bulma**: (1) Süreklilik (0 Ohm) -> **GND**; (2) Açıkken sabit 3.3V/5V/1.8V -> **Vcc (USB-UART adaptöre ASLA bağlanmaz!)**; (3) Açılışta voltajı hızla dalgalanan -> **TX**; (4) Sabit yüksek/boşta -> **RX**.
  - Bağlantı: Attify Badge (FTDI \`D0=TX\`, \`D1=RX\`) hedefe çapraz bağlanır; \`screen /dev/ttyUSB0 115200\` veya \`minicom\` ile root konsolu / U-Boot autoboot kesilmesi kontrol edilir. Savunma: Üretimde \`console=null\`, ` + '`bootdelay=-2`' + ` ve donanım direnç kaldırma.

## 3. I2C, SPI EEPROM/Flash Dökümü ve IEEE 1149.1 JTAG / OpenOCD + gdb-multiarch
- **I2C vs SPI**:
  - **I2C** (Half-Duplex, 2 kablo: \`SDA\`, \`SCL\`; 7/10-bit slave adresleme — ör. Microchip \`24LC256\` ayar EEPROM’u, \`i2ceeprom.py\`).
  - **SPI** (Full-Duplex, 4 ana hat: \`SCK\`, \`MOSI\`, \`MISO\`, \`#CS\` + \`#WP\`, \`#HOLD\` — ör. Winbond \`W25Q80DV\` NOR Flash).
  - **SPI Opcodes**: \`0x9F\` (Read JEDEC ID), \`0x03\` (Read Data), \`0x06\` (Write Enable), \`0x02\` (Page Program). SOIC-8 test klipsi + \`spiflash.py\` / \`flashrom\` ile (SoC reset altında tutularak) iki kez okuma alınıp \`sha256sum\` ile doğrulanır. Savunma: Sırlar harici Flash’ta düz metin durmamalı; TPM/TrustZone veya cihaz-özgü şifreli Flash kullanılmalıdır.
- **IEEE 1149.1 JTAG & Boundary Scan**:
  - Pinleri test eden BSR (\`BYPASS\`, \`SAMPLE/PRELOAD\`, \`EXTEST\`, \`IDCODE\`) ve 5 TAP sinyali (**\`TCK\`**, **\`TMS\`**, **\`TDI\`**, **\`TDO\`**, **\`TRST\`**) 16 durumlu sonlu durum makinesiyle (FSM) çalışır. Etiketsiz pedler **\`JTAGulator\`** veya Arduino **\`JTAGEnum\`** ile IDCODE taramasıyla bulunur.
  - **OpenOCD + gdb-multiarch**: OpenOCD Telnet (**\`4444\`**) ile \`halt\`, \`flash banks\`, \`dump_image\`, \`mdw\`; GDB Server (**\`3333\`**) ile \`gdb-multiarch\` bağlanıp \`hbreak\` donanım kesme noktaları, \`disassemble\`, \`info registers\`, \`x/s $r0\` çalıştırılır. Üretimde JTAG/SWD **eFuse / Code Read Protection (CRP)** ile kilitlenmelidir.

## 4. Firmware Yapısı, Binwalk, XOR, radare2, QEMU/FAT Emülasyonu & Firmwalker
- Firmware Katmanları: Bootloader -> Device Tree (DTB) -> Linux Kernel -> Rootfs (**\`Squashfs\`** \`hsqs/shsq\`, \`Cramfs\`, \`JFFS2\`, \`YAFFS2\`, \`ext2\` + LZMA/Gzip/Zlib).
- Çıkarma & Entropi: Manuel (\`hexdump -C\` + \`dd\` + \`unsquashfs\`) ve otomatik (\`binwalk -t\` tablo, \`binwalk -Me\` özyinelemeli, **\`binwalk -E\`** entropi grafiği — düz ~1.0 çizgisi güçlü şifreleme işaretidir).
- XOR, \`radare2\`, QEMU & FAT: Sabit anahtarlı XOR gizlemesi \`0x00\` dolgu bloklarından (\`xortool\`) kırılır. \`radare2 -a mips -b 32\` (\`aaa\`, \`axt @ sym.imp.system\`) ikilileri söker. Tekil ikililer \`chroot . ./qemu-mipsel-static -g 1234 ./bin/servis\` ile; donanım NVRAM bağımlı tam yönlendirici web sunucuları ise **FAT (Firmware Analysis Toolkit) + Firmadyne** (\`libnvram\` taklidi + ağ köprüsü) ile fiziksel brick riski olmadan emüle edilir.
- \`Firmwalker\` & \`Firmware Mod Kit (FMK)\`: \`Firmwalker\` parola, SSL özel anahtarı ve şüpheli ikilileri raporlar; FMK (\`extract-firmware.sh\` / \`build-firmware.sh\`) ile imajın değiştirilebilmesi **Secure Boot ve dijital imzalı OTA** zorunluluğunu kanıtlar.`;
}

export function buildIotMobileWebRadioContent(): string {
  return `## 1. IoT Mobil Uygulama (APK), .so AES Anahtarı, Gömülü Web & Firmware Diffing
- Android APK Tersine Mühendislik: \`APKTool\` (\`apktool d\`) \`AndroidManifest.xml\`, kaynaklar ve Smali kodunu; \`JADx\` (\`jadx-gui\`) ise okunabilir Java kaynak kodunu üretir. \`SmartWifi.apk\` benzeri denetimlerde sabit firmware güncelleme URL’leri, şifresiz SQLite veritabanları ve yerel UDP kontrol paketleri tespit edilir.
- Yerel \`.so\` Kütüphanelerinden Sabit AES-ECB Anahtarı Çıkarma: Java’dan saklanan anahtarlar \`lib/armeabi/*.so\` C/C++ kütüphanelerinde \`strings\` veya Ghidra ile okunabilir hâldedir; üstelik ECB modu blok örüntülerini gizlemez ve yakalanan PCAP trafiğinin çözülmesine neden olur. Savunma: İstemcide asla sabit anahtar tutmamak, sertifika doğrulamalı TLS (ECDHE + AES-GCM) kullanmaktır.
- Ağ Keşfi, Parola & Gömülü Web UI: \`arp -a\`, \`nmap -sS\`, \`unshadow\` + \`john\` ile zayıf parolalar denetlenir. Burp Suite Repeater ile test edilen \`boardDataWW.php\` gibi gömülü sayfalarda \`exec()\`/\`system()\` çağrılarına doğrudan kullanıcı parametresi geçirilmesi kör komut enjeksiyonuna yol açar.
- Firmware Diffing (\`kdiff3\` & \`Bindiff\`): Eski ve yeni firmware sürümleri karşılaştırılarak bir yamanın kopya uç noktalarda unutulup unutulmadığı ve yeni regresyon oluşup oluşmadığı doğrulanır.

## 2. Yazılım Tanımlı Radyo (SDR), Modülasyonlar, GNURadio & Rolling Code Savunması
- RF Fiziği & Modülasyon: Dalga boyu ($\\lambda = c/f$), kazanç, filtreler ve **Nyquist Teoremi** ($f_s \\ge 2 \\cdot BW$). Analog (AM/FM/PM) yanında IoT’de dijital **ASK/OOK** (genlik aç/kapa — akıllı priz/kumandalar), **FSK** (frekans kaydırmalı — sensörler/tıbbi cihazlar), **PSK** ve **QAM** kullanılır.
- SDR Donanımları & İlk Keşif: **\`RTL-SDR\`** (RX), **\`HackRF One\`** (1 MHz–6 GHz Half-Duplex RX/TX), **\`Yardstick One\`** (Sub-1 GHz \`rfcat\`) ve **\`LimeSDR\`** (Full-Duplex MIMO). **\`GQRX\`** FFT Waterfall ekranıyla çalışma frekansı saptanır; **\`rtl_433\`** 433/868 MHz ISM sensör yayınlarını otomatik çözer.
- GNURadio Companion & Audacity Bit Çözme: \`Osmocom/File Source\` -> \`Low Pass Filter\` -> **\`Complex to Mag^2\`** -> \`Multiply Const\` -> \`Wav Sink\` akışıyla OOK zarfı çıkarılır; Audacity veya Inspectrum üzerinde PWM/Manchester bit dizisi okunur.
- Tekrar Oynatma (Replay) & Rolling Code Savunması: \`hackrf_transfer -r/-t\` sabit kodlu cihazları tekrar tetikleyebilir. Savunma: Monotonik sayaçlı **Rolling Code** ve RollJam riskine karşı çift yönlü kriptografik **Challenge-Response (Nonce + AES-GCM/HMAC)**.

## 3. ZigBee (IEEE 802.15.4 / KillerBee) ve Bluetooth Low Energy (BLE) Güvenliği
- ZigBee Mimarisi & KillerBee: 2.4 GHz’de 16 kanal (11–26); **Coordinator**, **Router** ve **End Device** rolleri. \`XBee\`/\`XCTU\` ve **KillerBee** (\`zbid\`, \`zbstumbler\`, \`zbdump\`, \`zbwireshark\`) + Attify ZigBee Framework ile ağ keşfi ve trafik kaydı yapılır. Eşleştirmede varsayılan \`"ZigBeeAlliance09"\` anahtarı yerine ZigBee 3.0 cihaz-özgü **Install Code** kullanılmalıdır.
- BLE Protokol Yığını & GATT Yapısı: Controller -> **HCI** -> **L2CAP** -> **ATT/GATT** -> **GAP**. Veriler **Profiles -> Services -> Characteristics (UUID & Handle)** hiyerarşisindedir.
- BLE Eşleştirme Kipleri & Denetim Araçları:
  - **JustWorks** (MITM’e açık), **Passkey Entry**, **Numeric Comparison** (LE Secure Connections — güvenli), **OOB** (NFC gibi ayrı kanal — en güvenli).
  - Linux’ta \`hciconfig\`, \`hcitool lescan\` ve \`gatttool\` (\`primary\`, \`char-desc\`, \`char-read-hnd\`, \`char-write-req\`) ile yetkisiz GATT erişimi test edilir.
- Ubertooth One & BTLEJuice: **\`Ubertooth One\`** (\`ubertooth-btle\`, Wireshark filtre \`btl2cap.cid == 0x0004\`) BLE ATT PDU’larını pasif dinler; **\`BTLEJuice\`** çift adaptörlü MITM/replay testi yapar. **Kesin BLE Savunması**: Kritik GATT karakteristiklerinde şifreli ve kimlik doğrulamalı bağlantı (Security Mode 1 Level 4), JustWorks yerine Numeric Comparison/OOB ve uygulama katmanında tek kullanımlık Nonce + HMAC korumasıdır.`;
}
