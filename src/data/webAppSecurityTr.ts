import type { CyberModule } from './cyberSecurity';

/**
 * Dafydd Stuttard & Marcus Pinto — "The Web Application Hacker's Handbook (2nd Edition)" (Chapters 1–21)
 * Tam Kapsamlı, Sıralı ve Savunma/Mühendislik Odaklı Türkçe Web Uygulama Güvenliği Müfredatı (10 Modül)
 * + 3 Adet Geniş Bilgi Bankası İçerik Üreticisi.
 */

export const WEB_APP_SECURITY_MODULES: CyberModule[] = [
  {
    id: 'webapp-01-temel-mimari-savunma',
    number: 1,
    shortTitle: '1. Çekirdek Savunma & HTTP/TLS',
    title: 'Bölüm 1: Web Uygulama Güvenliğinin Evrimi, Çekirdek Savunma Mekanizmaları ve HTTP/TLS Temelleri',
    focusTag: 'Web Güvenliği · WAHH Bölümler 1–3',
    whatItDoes:
      'Modern web uygulamalarının neden kurumsal ağlardaki en kritik saldırı yüzeyi olduğunu, "İstemciden Gelen Hiçbir Veriye Güvenme" temel aksiyomunu, dört çekirdek savunma mekanizmasını ve HTTP/HTTPS, Same-Origin Policy (SOP), REST/JSON/XML katmanlarının güvenlik mimarisini öğretir.',
    howSystemWorks:
      'Tarayıcı ile sunucu arasındaki tüm iletişim metin/JSON/XML tabanlı HTTP mesajlarıyla akar. Saldırgan istemci tarafındaki her başlığı, çerezi, gizli form alanını ve JavaScript kodunu doğrudan değiştirebildiği için güvenlik duvarları (TCP 80/443’e izin verdiklerinden) uygulama katmanı hatalarını durduramaz; koruma bizzat sunucu tarafı doğrulama, erişim kontrolü ve hata/log yönetiminden doğar.',
    concepts: [
      {
        heading: 'Temel Güven Sınırı: "Kullanıcı Her Şeyi Değiştirebilir"',
        body: 'Klasik ağ güvenlik duvarları portları kapatarak koruma sağlarken, web uygulamaları 80/443 portlarından dünyaya açık olmak zorundadır. Tarayıcı kullanıcının kontrolündedir; araya giren bir vekil (intercepting proxy) aracılığıyla HTTP yöntemleri, URL parametreleri, çerezler, JSON yükleri ve `Referer`/`User-Agent` başlıkları saniyeler içinde manipüle edilebilir.',
      },
      {
        heading: 'Çekirdek Savunma Mekanizmaları (4 Ana Sütun)',
        body: '1) Kullanıcı Erişimi Yönetimi: Kimlik Doğrulama (Authentication), Oturum Yönetimi (Session Management) ve Yetkilendirme/Erişim Kontrolü (Access Control). 2) Kullanıcı Girdisi İşleme: Bilinen Kötüyü Reddetme (Kara Liste — kolay aşılır), Bilinen İyiyi Kabul Etme (Beyaz Liste — en güvenli), Temizleme (Sanitization), Güvenli Veri İşleme (Prepared Statement / Output Encoding) ve Semantik Kontroller. 3) Saldırganla Başa Çıkma: Genel hata mesajları, merkezi denetim kayıtları (Audit Logs), gerçek zamanlı alarmlar ve otomatik hız sınırlama/engelleme. 4) Uygulama Yönetimi: Ayrı yetkili yönetim arayüzleri ve sertleştirme.',
      },
      {
        heading: 'HTTP/HTTPS Anatomisi, Kodlama Türleri ve Same-Origin Policy (SOP)',
        body: 'HTTP istekleri Yöntem (`GET, POST, PUT, DELETE, HEAD, OPTIONS, TRACE`), Yol, Başlıklar (`Host, Cookie, Authorization, Content-Type`) ve Gövde içerir. URL Kodlama (`%XX`), HTML Kodlama (`&lt;`), Base64 ve Unicode normalizasyon farkları güvenlik filtrelerinin atlatılmasına (double encoding) yol açabilir. Tarayıcıdaki **Same-Origin Policy (SOP)**, yalnızca Şema + Alan Adı + Port (Origin) birebir eşleştiğinde bir sayfanın diğerinin DOM ve yanıtını okumasına izin vererek farklı siteler arası veri sızıntısını sınırlar.',
        example: 'Örnek SOP Kontrolü: https://app.site.com:443 ile http://app.site.com:80 veya https://api.site.com:443 FARKLI Origin sayılır.',
      },
    ],
    terminalTitle: 'HTTP Güvenlik Başlıkları ve TLS Katmanı İncelemesi',
    terminalLines: [
      '# 1. Hedef uygulamanın desteklediği HTTP yöntemlerini ve güvenlik başlıklarını incele',
      'curl -i -s -X OPTIONS https://app.example.local/api/v1/users',
      'curl -I -s https://app.example.local | grep -iE "strict-transport|content-security|x-frame|set-cookie"',
      '',
      '# 2. Üretimde mutlaka bulunması gereken temel HTTP savunma başlıkları:',
      'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
      'Content-Security-Policy: default-src \'self\'; frame-ancestors \'none\'',
      'X-Content-Type-Options: nosniff',
    ],
    tools: [
      {
        name: 'Burp Suite / OWASP ZAP',
        purpose: 'Tarayıcı ile sunucu arasındaki HTTP/HTTPS trafiğini inceleyen yerel güvenlik vekilidir.',
        howUsed: 'Kendi test uygulamanın ürettiği her isteği yakalayıp başlık, çerez ve parametre doğrulamasını denetlersin.',
      },
    ],
    keyTakeaways: [
      'Ağ güvenlik duvarı ve HTTPS şifrelemesi, uygulama kodundaki SQLi, XSS veya yetki aşımı hatalarını engellemez.',
      'Girdi doğrulamada kara liste yerine izin listesi (Whitelist) + güvenli API’ler (Prepared Statements, Encoding) kullanılmalıdır.',
      'Same-Origin Policy (SOP) tarayıcı güvenliğinin temel taşıdır; Şema + Alan Adı + Port üçlüsüne dayanır.',
    ],
    quiz: {
      question:
        'Tarayıcıda çalışan Same-Origin Policy (SOP) mekanizmasına göre aşağıdaki iki adresten hangileri "aynı köken" (same-origin) kabul edilir?',
      options: [
        'https://site.com/app ve https://api.site.com/v1',
        'https://site.com:443/giris ve https://site.com/profil',
        'http://site.com/panel ve https://site.com/panel',
      ],
      correctIndex: 1,
      explanation:
        'Aynı köken (Same Origin) için protokol (https), alan adı (site.com) ve port (443 varsayılan) birebir aynı olmalıdır; alt alan adı veya HTTP/HTTPS farkı kökeni değiştirir.',
    },
  },
  {
    id: 'webapp-02-haritalama-yuzey',
    number: 2,
    shortTitle: '2. Uygulama Haritalama & Yüzey Analizi',
    title: 'Bölüm 2: Uygulama Haritalama, İçerik Keşfi ve Saldırı Yüzeyi Envanteri',
    focusTag: 'Web Güvenliği · WAHH Bölüm 4',
    whatItDoes:
      'Bir web uygulamasını körlemesine taramak yerine tüm sayfalarını, API uç noktalarını, gizli dizinlerini, kullandığı teknoloji yığınını ve girdi/çıkış noktalarını sistematik olarak haritalamayı öğretir.',
    howSystemWorks:
      'Önce tarayıcıyla uygulamanın tüm işlevleri adım adım gezilerek site haritası (pasif örümcekleme) çıkarılır. Ardından `robots.txt`, `sitemap.xml`, yedek dosyalar (`.bak`, `.swp`), kaynak kod kalıntıları (`.git`, `.DS_Store`) ve yayınlanan JavaScript dosyalarındaki gizli API yolları taranır; son olarak tüm parametreler ve sunucu davranışları sınıflandırılır.',
    concepts: [
      {
        heading: 'Pasif & Kullanıcı Güdümlü Haritalama vs Otomatik Örümcek (Spidering)',
        body: 'Tam otomatik tarayıcılar çok adımlı formları, JavaScript tabanlı SPA rotalarını ve anti-CSRF token gerektiren işlemleri eksik geçebilir ya da tehlikeli "Sil" bağlantısına tıklayabilir. En sağlıklı keşif, proxy arkasında uygulamayı bir kullanıcı gibi tüm rolleriyle (misafir, standart üye, yönetici) gezerek canlı iş akışlarını kaydetmektir.',
      },
      {
        heading: 'Gizli İçerik, Yedek Dosyalar ve JavaScript Uç Noktası Keşfi',
        body: 'Üretim sunucularında unutulan `config.php.bak`, `.env`, `.git/HEAD`, `robots.txt` içindeki `/admin-panel` satırları ve derlenmemiş source map (`.js.map`) dosyaları uygulamanın harici kullanıcılara gizli kalması gereken uç noktalarını ele verir. Savunmada yayın öncesi CI/CD hattında `.git`, `.map` ve yedek dosyalar temizlenmelidir.',
        example: 'Örnek Keşif Yolu: JS bundle içindeki `/api/internal/exportUsers` yolunu bulup yetkilendirme kontrolünün eksik olup olmadığını denetlemek.',
      },
      {
        heading: 'Uygulama Parmak İzi ve Saldırı Yüzeyi Sınıflandırması',
        body: 'Çerez adları (`JSESSIONID`, `PHPSESSID`, `ASP.NET_SessionId`), hata sayfaları, HTTP yanıt sırası ve URL şemaları arka uç teknolojisini ortaya çıkarır. Haritalama sonunda her uç nokta ve girdi vektörü (URL query, POST gövdesi, JSON, XML, dosya yükleme, `Cookie`, `X-Forwarded-For`) gruplanarak hangi testlerin uygulanacağı planlanır.',
      },
    ],
    terminalTitle: 'Üretim Öncesi Açık Yüzey ve Sızıntı Denetimi (Savunma)',
    terminalLines: [
      '# 1. Web sunucusunda kazara dışa açılmış hassas dosyaları denetle',
      'curl -s -o /dev/null -w "%{http_code}\\n" https://app.example.local/.git/HEAD',
      'curl -s -o /dev/null -w "%{http_code}\\n" https://app.example.local/.env',
      '',
      '# 2. Nginx’te gizli dosya ve yedek dosyaları kök düzeyinde engelleme kuralı:',
      'location ~* /\\.(?!well-known).*|(\\.(bak|config|sql|fla|psd|ini|log|sh|inc|swp|dist))$ {',
      '    deny all; return 404;',
      '}',
    ],
    keyTakeaways: [
      'Uygulama haritası eksiksiz çıkarılmadan yapılan güvenlik testi, uygulamanın kritik yönetici modüllerini gözden kaçırır.',
      'JavaScript bundle ve `.js.map` dosyaları gizli API uç noktalarını ifşa edebilir; üretimde source map erişimi kısıtlanmalıdır.',
      '`robots.txt` bir güvenlik önlemi değildir; aksine gizlenmek istenen yönetim yollarını listeleyen kamuya açık bir rehberdir.',
    ],
    quiz: {
      question:
        'Bir web uygulamasında `.git/HEAD` veya `.js.map` dosyalarının üretim sunucusunda erişilebilir kalması ne tür bir risk oluşturur?',
      options: [
        'Yalnızca sayfa yüklenme hızını 10 ms yavaşlatır',
        'Kaynak kodun, gizli API uç noktalarının ve yapılandırma geçmişinin dışarı sızmasına yol açar',
        'Tarayıcı çerezlerini otomatik olarak siler',
      ],
      correctIndex: 1,
      explanation:
        'Açıkta kalan `.git` dizini tüm kaynak kod ve commit geçmişini, `.js.map` dosyaları ise orijinal ön yüz kaynak kodunu ve gizli API rotalarını ifşa edebilir.',
    },
  },
  {
    id: 'webapp-03-istemci-kimlik',
    number: 3,
    shortTitle: '3. İstemci Kontrolleri & Kimlik Doğrulama',
    title: 'Bölüm 3: İstemci Tarafı Kontrollerini Aşma Riskleri ve Kimlik Doğrulama Güvenliği',
    focusTag: 'Web Güvenliği · WAHH Bölümler 5–6',
    whatItDoes:
      'Fiyat, rol, `maxlength` veya JavaScript doğrulamalarının neden sunucuda mutlaka yeniden doğrulanması gerektiğini ve modern kimlik doğrulama sistemlerindeki en kritik tasarım açıklarını (kullanıcı sayma, parola sıfırlama, çok aşamalı atlama) inceler.',
    howSystemWorks:
      'İstemciden sunucuya aktarılan veriler (`<input type="hidden" name="price" value="100">`, `disabled` alanlar, JS doğrulamaları) kullanıcı tarafından kolayca değiştirilebilir. Güvenli tasarımda sunucu ürün fiyatını yalnızca ürün ID’sine bakarak kendi veritabanından çeker. Kimlik doğrulamada ise kullanıcı adından bağımsız tek tip hata mesajı, zaman sabitli karşılaştırma, hız sınırlama ve kriptografik olarak rastgele, tek kullanımlık sıfırlama tokenları kullanılır.',
    concepts: [
      {
        heading: 'İstemci Tarafı Kontrollerine Güvenmenin Çöküşü',
        body: 'HTML gizli alanları (`hidden`), salt okunur (`readonly`/`disabled`) kutular, `<select>` listeleri ve JavaScript form doğrulamaları yalnızca kullanıcı deneyimini iyileştirir; güvenlik sağlamaz. Benzer şekilde istemcideki opak/şifreli veri aktarımları veya kalın istemci (thick-client) bileşenleri tersine mühendislik veya proxy ile değiştirilebilir; bu yüzden tüm iş kuralları sunucuda yeniden doğrulanmalıdır.',
      },
      {
        heading: 'Kimlik Doğrulama Hataları: Username Enumeration & Brute Force',
        body: 'Giriş veya "Şifremi Unuttum" formlarında "Böyle bir kullanıcı yok" vs "Parola hatalı" gibi farklı metin, HTTP kodu veya yanıt süresi dönmesi saldırganın geçerli e-posta/kullanıcı adlarını doğrulamasına (Username Enumeration) yol açar. Savunmada mesajlar tek tip tutulmalı, IP + hesap bazlı hız sınırlama (Rate Limiting) uygulanmalı ve parolalar Argon2id/bcrypt ile özetlenmelidir.',
      },
      {
        heading: 'Parola Sıfırlama, "Beni Hatırla" ve Çok Aşamalı Akış Hataları',
        body: 'Sıfırlama bağlantısında öngörülebilir artan ID (`token=1042`) veya zaman damgası hash’i kullanılması, token’ın ilk kullanımdan sonra geçersiz kılınmaması ve `Host` başlığı zehirlenmesi (Host Header Poisoning) hesap ele geçirmeye yol açar. Çok aşamalı girişlerde (Adım 1 Parola -> Adım 2 2FA) sunucu kullanıcının Adım 1’i geçip geçmediğini oturum durumundan doğrulamazsa doğrudan Adım 3’e atlayarak kimlik doğrulamayı aşmak mümkün olur.',
        example: 'Güvenli Sıfırlama: 256-bit `crypto.randomBytes(32)`, veritabanında SHA-256 hash saklama, 15 dk TTL ve tek kullanım.',
      },
    ],
    terminalTitle: 'Güvenli Parola Sıfırlama Token Üretimi & Host Başlığı Savunması',
    terminalLines: [
      '// ❌ GÜVENSİZ: Host başlığından sıfırlama bağlantısı üretmek (Host Header Poisoning)',
      'const resetLink = `https://${req.headers.host}/reset?token=${seqId}`;',
      '',
      '// ✅ GÜVENLİ: Sabit yapılandırılmış DOMAIN + 256-bit kriptografik rastgele token',
      'const rawToken = crypto.randomBytes(32).toString("hex");',
      'const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");',
      '// DB\'ye yalnız tokenHash ve expiresAt (15 dk) yaz; ilk kullanımda hemen sil.',
      'const safeLink = `${process.env.APP_PUBLIC_ORIGIN}/reset?token=${rawToken}`;',
    ],
    keyTakeaways: [
      'İstemci doğrulamaları (JS, hidden input, maxlength) kullanıcı dostudur; ancak tek başına hiçbir güvenlik değeri taşımaz.',
      'Giriş ve şifre sıfırlama uç noktaları her zaman aynı yanıt mesajı ve tutarlı yanıt süresi vermelidir.',
      'Çok aşamalı kimlik doğrulama ve şifre sıfırlama akışlarında önceki adımın tamamlandığı sunucu tarafı oturumundan zorunlu kılınmalıdır.',
    ],
    quiz: {
      question:
        'Bir e-ticaret uygulamasında sepet toplamı tarayıcıdaki gizli HTML alanından (`<input type="hidden" name="total">`) okunuyorsa hangi güvenlik hatası vardır?',
      options: [
        'İstemci tarafı verisine güvenme (Client-Side Trust) — kullanıcı fiyatı proxy ile 1 TL yapabilir',
        'DNS zehirlenmesi',
        'Buffer Overflow',
      ],
      correctIndex: 0,
      explanation:
        'Fiyat, indirim oranı ve kullanıcı rolü gibi kritik değerler asla istemciden alınmamalı; sunucudaki yetkili veri tabanından yeniden hesaplanmalıdır.',
    },
  },
  {
    id: 'webapp-04-oturum-erisim',
    number: 4,
    shortTitle: '4. Oturum Yönetimi & Erişim Kontrolü',
    title: 'Bölüm 4: Oturum Yönetimi (Session) ve Erişim Kontrolü (AuthZ / IDOR) Mimarisi',
    focusTag: 'Web Güvenliği · WAHH Bölümler 7–8',
    whatItDoes:
      'Kimlik doğrulama sonrası kullanıcının kim olduğunu takip eden oturum tokenlarının üretim/koruma kurallarını (Session Fixation, Hijacking, Cookie Bayrakları) ve dikey/yatay erişim kontrolü zafiyetlerini (IDOR, çok adımlı atlama) derinlemesine açıklar.',
    howSystemWorks:
      'Her başarılı girişten sonra sunucu eski oturum kimliğini iptal edip yüksek entropili (en az 128 bit) yeni bir Session ID üretmeli (`session.regenerate`) ve bunu `HttpOnly; Secure; SameSite=Lax` çerezine yazmalıdır. Her korunan API rotası ise tek merkezî yetkilendirme katmanından geçerek hem rolü (Vertical) hem de kaynağın sahipliğini (Horizontal — `ownerId === currentUser.id`) denetlemelidir.',
    concepts: [
      {
        heading: 'Oturum Token Üretim ve Yaşam Döngüsü Hataları',
        body: 'Zayıf oturum tokenları üç temel şekilde bozulur: (1) Token içinde kullanıcı adı/zaman damgası gibi anlamlı veri taşıma, (2) Zayıf PRNG veya kısa artan sayılar nedeniyle token tahmini, (3) Giriş öncesi verilen oturum kimliğinin giriş sonrasında yenilenmemesi (**Session Fixation**). Ayrıca token’ların URL’de taşınması (`?sid=...`) tarayıcı geçmişine, proxy loglarına ve `Referer` başlığıyla üçüncü taraflara sızmasına yol açar.',
      },
      {
        heading: 'Dikey, Yatay ve Bağlama Dayalı Erişim Kontrolü Açıkları',
        body: '**Dikey Yetki Yükseltme (Vertical)**: Standart kullanıcının `/admin/deleteUser` uç noktasına doğrudan istek atabilmesi. **Yatay Yetki Aşımı (Horizontal / IDOR)**: `/api/invoices/1052` isteğindeki ID’yi `1053` yaparak başka kullanıcının faturasını görmesi. **Bağlama Dayalı (Context-Dependent)**: Ödeme adımını atlayıp doğrudan `/order/confirm` çağrısı yapabilmesi. Ayrıca bazı uygulamalar `Referer` başlığına, URL parametrelerine (`?admin=true`) veya HTTP yöntemine (`GET` engelli ama `HEAD`/`POST` açık) güvenerek yetki kontrolünü deldirir.',
      },
      {
        heading: 'Merkezî ve Varsayılan Olarak Reddeden (Deny-by-Default) AuthZ Mimarisi',
        body: 'Güvenli erişim kontrolünde tüm uç noktalar varsayılan olarak erişime kapalı olmalıdır. İstek önce kimliği doğrular, ardından programatik olarak kullanıcının hem rol yetkisini hem de işlem yapacağı veritabanı kaydının sahipliğini (`WHERE id = ? AND owner_id = ?`) kontrol eder.',
        example: 'Savunma Kuralı: "Kullanıcı ID’yi tahmin edemez" düşüncesiyle yalnız sıralı ID gizlemek yerine sahiplik + UUID birlikte kullanılmalıdır.',
      },
    ],
    terminalTitle: 'Güvenli Oturum Çerezi ve Sahiplik Denetimli API Örneği',
    terminalLines: [
      '// 1. Giriş anında Session Fixation\'ı önlemek için oturumu mutlaka yenile:',
      'req.session.regenerate(() => {',
      '  req.session.userId = user.id;',
      '  res.setHeader("Set-Cookie", `sid=${token}; Path=/; HttpOnly; Secure; SameSite=Lax`);',
      '});',
      '',
      '// 2. IDOR Önleme — Sorguda mutlaka authenticated ownerId filtresi zorunlu kıl:',
      'SELECT id, total, pdf_url FROM invoices WHERE id = $1 AND owner_id = $2;',
      '// Kayıt dönmezse 403 Forbidden veya 404 Not Found döndür; asla sadece id = $1 ile çekme!',
    ],
    keyTakeaways: [
      'Giriş sonrası Session ID yenilenmezse Session Fixation saldırısı mümkün olur; çıkışta oturum sunucu belleğinden/Redis’ten silinmelidir.',
      'Oturum çerezlerinde `HttpOnly`, `Secure` ve `SameSite` bayrakları zorunlu standarttır.',
      'Her API çağrısında hem rol hem de nesne sahipliği (IDOR kontrolü) sunucu tarafında sorgu düzeyinde doğrulanmalıdır.',
    ],
    quiz: {
      question:
        'Bir kullanıcının giriş yapmadan önce edindiği oturum kimliğini (Session ID) giriş yaptıktan sonra da aynen koruması hangi güvenlik açığına zemin hazırlar?',
      options: [
        'Session Fixation (Oturum Sabitleme)',
        'Clickjacking',
        'DNS Cache Poisoning',
      ],
      correctIndex: 0,
      explanation:
        'Session Fixation saldırısında saldırgan önceden bildiği bir oturum kimliğini kurbana yerleştirir; sunucu giriş anında oturumu yenilemezse saldırgan aynı kimlikle yetkili oturuma erişir.',
    },
  },
  {
    id: 'webapp-05-veri-depolari-sqli',
    number: 5,
    shortTitle: '5. SQL, NoSQL, XPath & LDAP Enjeksiyonu',
    title: 'Bölüm 5: Veri Depolarına Yönelik Enjeksiyonlar: SQL, NoSQL, XPath ve LDAP Güvenliği',
    focusTag: 'Web Güvenliği · WAHH Bölüm 9',
    whatItDoes:
      'Kullanıcı girdisinin veri sorgu dillerine karıştırılmasından doğan SQL Injection (In-band, Error-based, UNION, Blind Boolean/Time, Out-of-band), NoSQL operatör enjeksiyonu, XPath ve LDAP enjeksiyonlarının mekaniğini ve kesin savunma yöntemlerini anlatır.',
    howSystemWorks:
      'Sorgu şablonu ile kullanıcı girdisi metin birleştirme (`+` veya `${}`) yoluyla birleştiğinde veritabanı motoru kullanıcı verisini komut sözdizimi olarak yorumlar. Parametreli sorgularda (Prepared Statements) ise SQL ağacı önce derlenir, kullanıcı girdisi yalnızca değişmez veri (literal) yuvasına bağlanır; böylece tek tırnak (`\'`), `--` veya `UNION` ifadeleri asla komut olarak çalışmaz.',
    concepts: [
      {
        heading: 'SQL Injection Türleri ve Veritabanı Etki Derinliği',
        body: '1) **In-Band (Klasik & UNION)**: Hata mesajlarından veya aynı sorguya `UNION SELECT` eklenerek verilerin doğrudan ekrana dökülmesi. 2) **Hata Tabanlı (Error-Based)**: Veritabanının hata metni içinde sorgu sonucunu sızdırması. 3) **Kör (Blind — Boolean & Time-Based)**: Ekranda veri/hata görünmese bile doğru/yanlış sayfa farkı ya da `WAITFOR DELAY` / `pg_sleep()` gecikmesiyle verinin bit bit çıkarılması. 4) **OAST (Out-of-Band)**: DB’nin DNS/HTTP isteği başlatması (`xp_dirtree`, `UTL_HTTP`). Ayrıca ikinci derece (Second-Order) SQLi, ilk kayıtta güvenli tutulup başka bir modülde güvensiz birleştirilen veride tetiklenir.',
      },
      {
        heading: 'NoSQL, XPath ve LDAP Enjeksiyonları',
        body: '**NoSQL Enjeksiyonu**: MongoDB gibi JSON tabanlı sorgularda `{"email": {"$ne": null}, "password": {"$ne": null}}` gönderilerek veya `$where` JS bağlamı kullanılarak kimlik doğrulama aşılabilir. **XPath Enjeksiyonu**: XML veri tabanlarında `\' or \'1\'=\'1` ile tüm düğümler okunur. **LDAP Enjeksiyonu**: Kurumsal dizin sorgularında `*` veya `)(|(uid=*))` eklenerek filtre mantığı bozulur.',
      },
      {
        heading: 'Kesin Savunma: Parametreli Sorgular, Dinamik Sıralama ve En Az Yetki',
        body: 'Tüm SQL sorgularında (Stored Procedure içindeki dinamik `EXEC` dâhil) istisnasız **Prepared Statements** kullanılmalıdır. `ORDER BY` sütun adı veya tablo adı gibi parametre kabul etmeyen alanlarda ise kesinlikle **sıkı beyaz liste (Whitelist)** uygulanmalıdır. NoSQL için girdi tipleri (`typeof input === "string"`) ve şema doğrulama (Zod/Joi) zorunlu tutulmalı; ayrıca uygulama DB kullanıcısına yalnız gereken tablolar üzerinde SELECT/INSERT/UPDATE yetkisi verilmelidir.',
        example: 'Whitelist Sıralama: const allowedCols = { name: "full_name", date: "created_at" }; const sortCol = allowedCols[req.query.sort] ?? "created_at";',
      },
    ],
    terminalTitle: 'SQL & NoSQL Enjeksiyonundan Korunmuş Güvenli Kod Örnekleri',
    terminalLines: [
      '// ✅ 1. SQL: Parametreli Sorgu + ORDER BY için Beyaz Liste',
      'const SORT_MAP = { date: "created_at", price: "unit_price" };',
      'const col = SORT_MAP[req.query.sort] ?? "created_at";',
      'const rows = await db.query(`SELECT id, title FROM products WHERE category = $1 ORDER BY ${col} DESC`, [cat]);',
      '',
      '// ✅ 2. MongoDB / NoSQL: Operatör nesnelerini reddetmek için tip + şema doğrulama',
      'if (typeof req.body.email !== "string" || typeof req.body.password !== "string") {',
      '  return res.status(400).json({ error: "Geçersiz veri tipi" });',
      '}',
    ],
    keyTakeaways: [
      'Tırnak kaçış fonksiyonları (escaping) yerine daima Parametreli Sorgular (Prepared Statements) kullanılmalıdır.',
      'Prepared Statement’ların desteklenmediği `ORDER BY` ve tablo adlarında kesinlikle sabit Beyaz Liste eşlemesi yapılmalıdır.',
      'NoSQL veritabanları SQLi’den bağışık değildir; gelen JSON’un nesne (`$ne`, `$gt`) yerine beklenen skaler tipte (string/number) olduğu doğrulanmalıdır.',
    ],
    quiz: {
      question:
        'Bir SQL sorgusunda sıralama yönünü/sütununu (`ORDER BY ...`) kullanıcı seçimine göre dinamik belirlemek gerektiğinde en güvenli yaklaşım hangisidir?',
      options: [
        'Kullanıcı girdisini `replace("\'", "")` ile temizleyip sorguya eklemek',
        'Yalnızca izin verilen sütun adlarını içeren sabit bir Beyaz Liste (Whitelist / Map) kullanmak',
        'Sütun adını Base64 ile kodlayıp göndermek',
      ],
      correctIndex: 1,
      explanation:
        'Parametreli sorgular sütun ve tablo adlarını bağlayamaz; bu yüzden dinamik `ORDER BY` alanlarında yalnızca önceden tanımlı sabit bir beyaz listeden eşleme yapılmalıdır.',
    },
  },
  {
    id: 'webapp-06-arka-uc-komut-ssrf',
    number: 6,
    shortTitle: '6. OS Komut, Path Traversal, SSRF & XXE',
    title: 'Bölüm 6: Arka Uç Bileşen Güvenliği: OS Komut Enjeksiyonu, Path Traversal, SSRF ve XXE',
    focusTag: 'Web Güvenliği · WAHH Bölüm 10',
    whatItDoes:
      'Web sunucusunun işletim sistemi komutlarına, dosya sistemine, iç ağ HTTP kaynaklarına (SSRF) ve XML ayrıştırıcılarına (XXE) köprü kurduğu noktalarda doğan kritik arka uç zafiyetlerini ve güvenli mühendislik desenlerini öğretir.',
    howSystemWorks:
      'Uygulama kullanıcı girdisini kabuk (shell) yorumlayıcısına, dosya yolu birleştirmesine, sunucu tarafı `fetch()` çağrısına veya DTD’si açık XML ayrıştırıcısına doğrudan gönderdiğinde sunucu tam kontrolü veya bulut kimlik bilgilerini kaybedebilir. Çözüm: kabuksuz (`shell: false`) argüman dizisi API’leri, kanonik kök yol doğrulaması, URL/IP bloklama + DNS kontrolü ve DTD’nin tamamen kapatılmasıdır.',
    concepts: [
      {
        heading: 'OS Komut Enjeksiyonu ve Kabuksuz API Kullanımı',
        body: 'Uygulama `system("ping -c 1 " + host)` veya Node `exec()` gibi bir kabuk çağrısı yaptığında `; | && $(...)` karakterleri keyfi sistem komutu çalıştırır (çıktı yoksa `sleep` veya DNS ile kör enjeksiyon tespit edilir). Savunmada mümkünse yerleşik kütüphaneler kullanılmalı; harici süreç şartsa `execFile(bin, [arg1], { shell: false })` ile kabuk yorumlaması devre dışı bırakılmalı ve girdi sıkı regex ile doğrulanmalıdır.',
      },
      {
        heading: 'Path Traversal (Dizin Gezinmesi) ve Güvenli Dosya Yükleme',
        body: 'Dosya adında `../../etc/passwd` veya URL/çift kodlama (`%2e%2e%2f`) kullanıldığında uygulama web kökünün dışındaki dosyaları okuyabilir veya üzerine yazabilir. Doğru savunma: `path.basename()` veya `path.resolve(BASE_DIR, userFile)` sonrasında oluşan tam yolun `resolvedPath.startsWith(BASE_DIR + path.sep)` şartını sağladığını kontrol etmektir. Dosya yüklemelerde ise gerçek MIME/magic-bytes doğrulanmalı, dosyalar rastgele UUID adıyla web kökünden ayrı/çalıştırılamaz bir nesne deposunda (S3) tutulmalıdır.',
      },
      {
        heading: 'SSRF (Server-Side Request Forgery) ve XXE (XML External Entity)',
        body: '**SSRF**: Sunucunun kullanıcıdan aldığı URL’ye (`webhook`, PDF üretici, görsel indirme) istek atması sırasında saldırganın `http://127.0.0.1:8080/admin` veya bulut metadata servisini (`http://169.254.169.254/latest/meta-data/`) sorgulamasıdır. Savunmada yönlendirmeler (redirects) kapatılmalı, DNS çözümlemesi sonrası IP’nin özel/loopback/link-local aralıkta (`10/8`, `127/8`, `169.254/16`, `172.16/12`, `192.168/16`, `::1`) olmadığı doğrulanmalıdır. **XXE**: XML’deki `<!DOCTYPE ... [ <!ENTITY xxe SYSTEM "file:///etc/passwd"> ]>` tanımı yerel dosyaları okur veya SSRF başlatır. Çözüm XML ayrıştırıcıda DTD ve harici varlık çözümlemeyi (`disallow-doctype-decl = true`) tamamen kapatmaktır.',
      },
    ],
    terminalTitle: 'Path Traversal, OS Komutu, SSRF ve XXE Sertleştirme Desenleri',
    terminalLines: [
      '// 1. Path Traversal Kesin Koruma (Canonical Path Verification)',
      'const safePath = path.resolve(UPLOAD_ROOT, path.basename(requestedName));',
      'if (!safePath.startsWith(UPLOAD_ROOT + path.sep)) throw new Error("Yetkisiz dosya yolu");',
      '',
      '// 2. OS Komutu: exec() yerine kabuksuz execFile() kullan',
      'execFile("/usr/bin/convert", [inputFile, "-resize", "800x600", outputFile], { shell: false });',
      '',
      '// 3. Java DocumentBuilderFactory için XXE Kapatma:',
      'dbf.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);',
      'dbf.setXIncludeAware(false); dbf.setExpandEntityReferences(false);',
    ],
    keyTakeaways: [
      'Kullanıcı girdisini asla `/bin/sh` veya `cmd.exe` kabuk yorumlayıcısına geçirme; kabuksuz (`shell: false`) argüman dizisi kullan.',
      'Dosya yollarını kara listeyle (`../` silmek) değil, `path.resolve` sonrası kök dizin önek doğrulamasıyla koru.',
      'SSRF’ye karşı yalnız URL şemasını değil, çözümlenen IP’nin özel/metadata bloklarına düşmediğini doğrula ve XXE için DTD’yi kapat.',
    ],
    quiz: {
      question:
        'Bulut ortamında çalışan bir SSRF zafiyetinde saldırganların sıklıkla hedef aldığı bulut örnek meta veri (instance metadata) IP adresi hangisidir?',
      options: ['169.254.169.254', '8.8.8.8', '255.255.255.0'],
      correctIndex: 0,
      explanation:
        '169.254.169.254 link-local adresi AWS, GCP ve Azure gibi bulut ortamlarında geçici IAM kimlik bilgilerini ve ortam meta verilerini barındırır; SSRF koruması ve IMDSv2 ile korunmalıdır.',
    },
  },
  {
    id: 'webapp-07-is-mantigi-bilgi-sizintisi',
    number: 7,
    shortTitle: '7. İş Mantığı & Bilgi Sızıntısı',
    title: 'Bölüm 7: Uygulama İş Mantığı (Business Logic) Zafiyetleri ve Bilgi Sızıntısı Kontrolü',
    focusTag: 'Web Güvenliği · WAHH Bölümler 11 & 15',
    whatItDoes:
      'Otomatik tarayıcıların bulamadığı gerçekçi olmayan iş akışı varsayımlarını, negatif değer/kupon hilelerini, eşzamanlılık yarış koşullarını (Race Conditions / TOCTOU) ve hata mesajları ile debug uç noktalarından kaynaklanan bilgi sızıntılarını inceler.',
    howSystemWorks:
      'İş mantığı hataları teknik bir sözdizimi hatasından değil, geliştiricinin "kullanıcı bu adımı normal sırayla izler" veya "adet pozitif olur" varsayımından doğar. Yarış koşullarında ise aynı bakiye kontrolü ve düşüm işlemi atomik olmayan iki ayrı adımda yapılırsa paralel HTTP istekleri tek bakiyeyi birden fazla kez harcar; çözüm veritabanı atomik güncellemesi veya kilitlerdir.',
    concepts: [
      {
        heading: 'İş Mantığı Varsayımlarının İhlali (Negatif Değer, Adım Atlama, Sınır)',
        body: 'E-ticarette ürün adedine `-5` yazıldığında toplam tutarın düşmesi, indirim kuponunun birden fazla kez uygulanması, sigorta/banka teklif formunda yüksek değer girip sınırların kırılması veya çok adımlı ödeme sürecinde son aşamaya doğrudan atlanması tipik iş mantığı hatalarıdır. Her alanın etki alanı (domain boundary: `quantity >= 1 && Number.isInteger(quantity)`) ve durum makinesi (State Machine) geçişleri sunucuda zorlanmalıdır.',
      },
      {
        heading: 'Yarış Koşulları (Race Conditions / TOCTOU — Time-of-Check to Time-of-Use)',
        body: 'Uygulama önce `SELECT balance` ile bakiyeyi okuyup ardından `UPDATE balance = balance - 100` yaparsa, aynı milisaniyede gönderilen 10 paralel istek "bakiye yeterli" onayını aynı anda geçebilir. Kesin savunma, kontrol ile güncellemeyi tek atomik SQL ifadesinde birleştirmek (`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1`) veya `SERIALIZABLE` işlem/dağıtık kilit kullanmaktır.',
      },
      {
        heading: 'Bilgi Sızıntısı ve Sabit Zamanlı (Constant-Time) Karşılaştırma',
        body: 'Üretim ortamında açık bırakılan stack trace, SQL sorgu metinleri, `/swagger` / `/actuator/env` / `phpinfo()` uç noktaları, HTML içi geliştirici yorumları ve API anahtarı/HMAC kontrollerinde erken dönen (`===`) karakter karşılaştırmaları saldırganlara sistem haritası ve zamanlama yan kanalı (Timing Attack) sunar. Üretimde hata ayrıntıları yalnızca dahili loga yazılmalı, istemciye yalnızca Korelasyon ID’li genel hata dönülmeli ve gizli imzalar `crypto.timingSafeEqual` ile karşılaştırılmalıdır.',
      },
    ],
    terminalTitle: 'Atomik Bakiye Güncelleme (Race Condition Önleme) & Sabit Zamanlı Doğrulama',
    terminalLines: [
      '-- ❌ GÜVENSİZ (TOCTOU): Okuma ve yazma arasında yarış koşulu var',
      '-- SELECT balance FROM wallets WHERE user_id = 42; -- -> 100 TL',
      '-- UPDATE wallets SET balance = balance - 100 WHERE user_id = 42;',
      '',
      '-- ✅ GÜVENLİ (Atomik Koşullu Güncelleme): Tek SQL kilidi içinde doğrula & düş',
      'UPDATE wallets SET balance = balance - $1 WHERE user_id = $2 AND balance >= $1 RETURNING balance;',
      '',
      '// ✅ HMAC / Token Karşılaştırmasında Timing Attack Önlemi:',
      'const isValid = crypto.timingSafeEqual(Buffer.from(sigA, "hex"), Buffer.from(sigB, "hex"));',
    ],
    keyTakeaways: [
      'Otomatik tarayıcılar iş mantığı açıklarını anlamaz; durum makinesi geçişleri ve sayısal sınırlar manuel gözden geçirilmelidir.',
      'Bakiye düşme, kupon kullanımı ve stok rezervasyonu mutlaka atomik veritabanı kısıtları/işlemleri içinde yapılmalıdır.',
      'Üretim ortamında ayrıntılı istisna yığınları (stack trace) kullanıcıya değil, yalnız merkezi sunucu günlüklerine yazılmalıdır.',
    ],
    quiz: {
      question:
        'Bir kupon kodunun veya cüzdan bakiyesinin paralel gönderilen eşzamanlı HTTP istekleriyle birden fazla kez kullanılmasını (Race Condition) önleyen en sağlam yöntem nedir?',
      options: [
        'HTML butonuna tıklanınca JavaScript ile `disabled = true` yapmak',
        'Kontrol ve güncellemeyi veritabanında tek atomik koşullu sorgu (`WHERE balance >= amount`) veya işlem kilidi içinde yürütmek',
        'Sayfaya 1 saniyelik CSS animasyonu eklemek',
      ],
      correctIndex: 1,
      explanation:
        'İstemci taraflı buton kilitleme paralel HTTP isteklerini engellemez; gerçek koruma kontrol ve güncellemenin veritabanında atomik olarak birleştirilmesidir.',
    },
  },
  {
    id: 'webapp-08-istemci-xss-csrf-cors',
    number: 8,
    shortTitle: '8. XSS, CSRF, Clickjacking & CORS Savunması',
    title: 'Bölüm 8: Kullanıcılara Yönelik Saldırılar: Reflected/Stored/DOM XSS, CSRF, Clickjacking ve CORS',
    focusTag: 'Web Güvenliği · WAHH Bölümler 12–13',
    whatItDoes:
      'Kullanıcıların tarayıcılarını hedef alan Reflected, Stored ve DOM-tabanlı XSS vektörlerini, bağlama duyarlı çıktı kodlamasını, Content-Security-Policy (CSP) tasarımını, CSRF ve Clickjacking korumalarını, hatalı CORS yapılandırmalarını ve Open Redirect / HTTP Header Injection açıklarını öğretir.',
    howSystemWorks:
      'XSS, güvenilmeyen kullanıcı verisinin HTML, nitelik, JavaScript veya URL bağlamına uygun biçimde kodlanmadan DOM’a yazılmasıyla oluşur. CSRF ise kurbanın başka bir sekmedeki açık oturum çerezinin tarayıcı tarafından otomatik gönderilmesini suistimal eder. Sağlam savunma; framework içi varsayılan kaçış + bağlama özel encoding + DOMPurify + Strict CSP + `SameSite`/Anti-CSRF token + `frame-ancestors` + sıkı CORS beyaz listesi katmanlarından oluşur.',
    concepts: [
      {
        heading: 'XSS Türleri (Reflected, Stored, DOM-Based) ve Bağlama Duyarlı Kodlama',
        body: '1) **Reflected XSS**: HTTP isteğindeki parametre hemen yanıta yansıtılır. 2) **Stored XSS**: Yorum/profil verisi veritabanına kaydedilip tüm ziyaretçilerin tarayıcısında çalışır. 3) **DOM-Based XSS**: Sunucuya hiç gitmeden tarayıcı JS kodunun `location.hash` / `location.search` kaynağını (`source`) doğrudan `innerHTML`, `document.write` veya `eval()` alıcısına (`sink`) yazmasıyla oluşur. Savunmada `innerHTML` yerine `textContent`, `javascript:` URL’lerine karşı protokol doğrulaması (`https:`/`http:`) ve zengin metin gerekiyorsa güncel DOMPurify + sıkı CSP uygulanmalıdır.',
      },
      {
        heading: 'CSRF (Cross-Site Request Forgery) ve Clickjacking Korumaları',
        body: 'CSRF, kurbanın tarayıcısını kendi iradesi dışında yetkili bir istek (`POST /transfer`) göndermeye zorlar. Korumak için: durum değiştiren işlemlerde tahmin edilemez kriptografik **Anti-CSRF Token**, çerezlerde `SameSite=Lax/Strict`, kritik işlemlerde parola/2FA yeniden doğrulama ve durum değiştirmeyen `GET` kurallarına sıkı uyum şarttır. **Clickjacking** (görünmez `<iframe>` tuzağı) ise `X-Frame-Options: DENY` ve modern `Content-Security-Policy: frame-ancestors \'none\'` başlıklarıyla tamamen önlenir.',
      },
      {
        heading: 'CORS Hataları, HTTP Header/CRLF Enjeksiyonu ve Open Redirect',
        body: 'Sunucunun gelen her `Origin` başlığını körlemesine `Access-Control-Allow-Origin` içine yansıtması (`+ Access-Control-Allow-Credentials: true`) SOP’yi tamamen devre dışı bırakır; yalnız güvenilen sabit Origin listesi kabul edilmelidir. Kullanıcı girdisinin doğrudan HTTP yanıt başlığına yazılması `\r\n` (CRLF) enjeksiyonuna, doğrulanmamış `?next=https://evil.com` yönlendirmesi ise Open Redirect oltalama riskine yol açar.',
      },
    ],
    terminalTitle: 'Sıkı CSP, CORS Beyaz Listesi ve Güvenli DOM/URL Kontrolleri',
    terminalLines: [
      '# 1. XSS + Clickjacking için Modern HTTP Yanıt Başlıkları:',
      'Content-Security-Policy: default-src \'self\'; script-src \'self\' \'nonce-R4nd0m\'; object-src \'none\'; frame-ancestors \'none\'',
      'X-Frame-Options: DENY',
      '',
      '// 2. DOM XSS Önleme: textContent & URL Protokol Kontrolü',
      'el.textContent = userComment; // ASLA el.innerHTML = userComment kullanma',
      'const u = new URL(rawHref, window.location.origin);',
      'if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error("Güvensiz URL şeması");',
      '',
      '// 3. CORS: Asla gelen Origin başlığını kontrolsüz yansıtma — sabit whitelist kullan',
      'const ALLOWED_ORIGINS = new Set(["https://app.example.com"]);',
    ],
    keyTakeaways: [
      'HTML kaçışı yalnız HTML gövdesinde yeterlidir; JS içi veya `href` bağlamında mutlaka bağlama özel doğrulama/kodlama gerekir.',
      'DOM XSS tamamen tarayıcı içinde gerçekleşebileceğinden `innerHTML`, `outerHTML`, `document.write` ve `eval` kullanımları denetlenmelidir.',
      'CORS yapılandırmasında `Access-Control-Allow-Credentials: true` ile birlikte rastgele `Origin` yansıtmak tüm hesap verilerini açığa çıkarır.',
    ],
    quiz: {
      question:
        'Bir web sayfasının kötü amaçlı bir başka site içinde görünmez `<iframe>` içine gömülerek kullanıcıya gizli tıklama yaptırılmasını (Clickjacking) en kesin biçimde engelleyen CSP yönergesi hangisidir?',
      options: [
        'frame-ancestors \'none\'',
        'Access-Control-Allow-Origin: *',
        'img-src *',
      ],
      correctIndex: 0,
      explanation:
        'CSP `frame-ancestors \'none\'` yönergesi (ve eski tarayıcılar için `X-Frame-Options: DENY`) sayfanın hiçbir site tarafından çerçeve (`<iframe>`) içine alınmasına izin vermez.',
    },
  },
  {
    id: 'webapp-09-otomasyon-mimari-kaynak-kod',
    number: 9,
    shortTitle: '9. Otomasyon, Mimari, Sunucu & Kod Denetimi',
    title: 'Bölüm 9: Güvenlik Testi Otomasyonu, Derlenmiş İstemciler, Sunucu Mimarisi ve Kaynak Kod İncelemesi',
    focusTag: 'Web Güvenliği · WAHH Bölümler 14 & 16–20',
    whatItDoes:
      'Çoklu parametre fuzzing stratejilerini, oturum/CSRF makrolarını, derlenmiş istemci bileşenlerini, ters vekil/WAF tutarsızlıklarını (HTTP Request Smuggling), uygulama sunucusu sertleştirmesini ve beyaz kutu (White-Box) kaynak kod inceleme yöntemlerini özetler.',
    howSystemWorks:
      'Karmaşık uygulamalarda her parametreyi elle test etmek yerine şablonlu yük enjeksiyonu (Sniper, Battering Ram, Pitchfork, Cluster Bomb) ve otomatik oturum yenileme makroları kullanılır. Mimari düzeyde ise ön uç CDN/Proxy ile arka uç sunucu arasındaki HTTP ayrıştırma farkları (Content-Length vs Transfer-Encoding) ortadan kaldırılır; kod düzeyinde ise tehlikeli "Source -> Sink" veri akışları SAST araçları ve manuel denetimle takip edilir.',
    concepts: [
      {
        heading: 'Test Otomasyonu ve Yük Konumlandırma Stratejileri',
        body: 'Otomatik fuzzer mekanizmalarında dört temel strateji vardır: **Sniper** (tek yük listesini sırayla her konuma dener), **Battering Ram** (aynı yükü tüm konumlara eşzamanlı koyar), **Pitchfork** (konumları paralel listelerle 1-1 eşler) ve **Cluster Bomb** (tüm liste kombinasyonlarının Kartezyen çarpımını dener). Anti-CSRF token içeren formlarda otomatik makro önce taze token’ı çekip sonraki isteğe yerleştirir.',
      },
      {
        heading: 'Derlenmiş İstemciler, Mimari Hatalar ve Sunucu Sertleştirme',
        body: 'Web içine gömülü derlenmiş ikili bileşenler (yerel yardımcılar, eski eklentiler, WebAssembly/Native köprüler) bellek güvenliği ve imza bütünlüğü açısından incelenmelidir. Mimari katmanda **Paylaşılan Barındırma (Shared Hosting)** izolasyon eksikleri, **Ters Vekil/WAF Tutarsızlıkları** (HTTP Request Smuggling — `CL.TE` / `TE.CL` uyuşmazlıkları) ve varsayılan sunucu yönetici panelleri/parolaları en yaygın zafiyet kaynaklarıdır.',
      },
      {
        heading: 'Kaynak Kod İnceleme (White-Box / SAST) Metodolojisi',
        body: 'Kaynak kod denetiminde iki yönlü çalışılır: (1) **Geriye Doğru İzleme (Sink -> Source)**: `exec`, `eval`, `innerHTML`, ham SQL sorguları ve dosya açma çağrılarını bulup girdinin kullanıcıdan gelip gelmediğini kontrol etmek. (2) **İleriye Doğru İzleme (Source -> Sink)**: `req.body`, `req.query`, `$_POST` girişlerinin tüm uygulama katmanlarından geçerken doğrulanıp temizlendiğini doğrulamak. Semgrep/CodeQL gibi SAST araçları manuel mimari/iş mantığı incelemesiyle tamamlanır.',
      },
    ],
    terminalTitle: 'SAST Hızlı Kontrol & Mimari Sertleştirme İlkeleri',
    terminalLines: [
      '# 1. Kaynak kodda tehlikeli "sink" çağrılarını tarama örneği (Semgrep / grep)',
      'grep -rnE "innerHTML\\s*=|dangerouslySetInnerHTML|eval\\(|child_process\\.exec\\(" src/',
      '',
      '# 2. Ters Vekil (Nginx/ALB) & Arka Uç Mimari Sertleştirme Kuralları:',
      '# - Çift Content-Length veya belirsiz Transfer-Encoding + Content-Length başlıklarını reddet (HTTP/2 -> HTTP/1.1 downgrade riskine dikkat)',
      '# - Yönetim portlarını (/admin, /actuator, /metrics) yalnızca dahili VPN / mTLS ağına aç',
      '# - Varsayılan sunucu örnek uygulamalarını (/examples, /manager) kaldır ve sürüm bilgisini gizle',
    ],
    keyTakeaways: [
      'Otomatik güvenlik araçları yalnız tekrarlı yük denemelerini hızlandırır; mantıksal bağlamı mühendis belirler.',
      'Ters vekil (Reverse Proxy/WAF) ile uygulama sunucusunun HTTP başlıklarını aynı kurallarla ayrıştırması Request Smuggling’i önler.',
      'Kaynak kod incelemesi (Source-to-Sink takibi) kara kutu testlerde görünmeyen derin zafiyetleri yakalamanın en etkili yoludur.',
    ],
    quiz: {
      question:
        'Fuzzer testlerinde kullanıcı adı ve parola gibi iki farklı parametrenin her olası kombinasyonunu (Kartezyen çarpım) sınamak için hangi konumlandırma modu kullanılır?',
      options: ['Cluster Bomb', 'Sniper', 'Battering Ram'],
      correctIndex: 0,
      explanation:
        'Cluster Bomb modu her konum için ayrı yük listesi alır ve tüm kombinasyonları (liste1 × liste2) dener; Sniper tek listeyi sırayla her konuma uygular.',
    },
  },
  {
    id: 'webapp-10-tam-metodoloji-kontrol',
    number: 10,
    shortTitle: '10. Uçtan Uca Denetim Metodolojisi',
    title: 'Bölüm 10: 12 Adımlı Sıralı Web Uygulaması Güvenlik Denetim Metodolojisi',
    focusTag: 'Web Güvenliği · WAHH Bölüm 21',
    whatItDoes:
      'Önceki 9 bölümdeki tüm teknikleri tek bir sıralı, tekrarlanabilir, eksik bırakmayan 12 adımlı profesyonel web uygulaması güvenlik denetim kontrol listesinde birleştirir.',
    howSystemWorks:
      'Profesyonel bir AppSec mühendisi rastgele payload denemek yerine önce uygulamanın içeriğini ve mimarisini haritalar; ardından sırayla İstemci Kontrolleri -> Kimlik Doğrulama -> Oturum Yönetimi -> Erişim Kontrolü -> Girdi Enjeksiyonları -> İş Mantığı -> Mimari/Sunucu Yapılandırması -> Bilgi Sızıntısı adımlarını yürütüp bulguları CVSS önceliğiyle kapatır.',
    concepts: [
      {
        heading: 'Adım 1–4: Haritalama, Analiz, İstemci Kontrolleri ve Kimlik Doğrulama',
        body: '1) **İçeriği Haritala**: Tüm URL, API, JS bundle ve gizli uç noktaları listele. 2) **Uygulamayı Analiz Et**: Teknolojileri, girdi noktalarını, rolleri ve veri akışını çıkar. 3) **İstemci Kontrollerini Test Et**: Gizli alanlar, JS doğrulamaları, opak veriler ve kalın istemci bileşenlerinin sunucuda da zorlandığını doğrula. 4) **Kimlik Doğrulamayı Test Et**: Brute-force, kullanıcı sayma, şifre sıfırlama, çok aşamalı atlama ve MFA dayanıklılığını denetle.',
      },
      {
        heading: 'Adım 5–8: Oturum, Erişim Kontrolü, Girdi Doğrulama ve İş Mantığı',
        body: '5) **Oturumu Test Et**: Token entropisi, Session Fixation, çıkış imhası, `HttpOnly/Secure/SameSite`. 6) **Erişim Kontrolünü Test Et**: Dikey (admin uç noktaları), yatay (IDOR sahiplik kontrolü) ve çok adımlı iş akışı izinleri. 7) **Girdileri Test Et**: SQLi, NoSQLi, XSS (Reflected/Stored/DOM), OS Komutu, Path Traversal, SSRF, XXE, CSRF, CORS, CRLF, Open Redirect. 8) **İş Mantığını Test Et**: Negatif değerler, sınırlar, Race Condition (TOCTOU) ve kural atlama.',
      },
      {
        heading: 'Adım 9–12: Mimari, Sunucu Yapılandırması, Bilgi Sızıntısı ve İyileştirme',
        body: '9) **Paylaşılan Ortam / Mimariyi Test Et**: Tenant izolasyonu, WAF/Proxy ayrıştırma tutarlılığı. 10) **Uygulama Sunucusunu Test Et**: Varsayılan hesaplar, açık yönetim konsolları, yamalar, TLS şifre paketleri. 11) **Bilgi Sızıntısını Test Et**: Hata mesajları, `.git`/`.env`, kaynak yorumları, debug uç noktaları. 12) **Doğrulama & Regresyon Testi**: Düzeltilen her açığı CI/CD güvenlik testine (birim/entegrasyon testi) dönüştürerek tekrar oluşmasını engelle.',
      },
    ],
    terminalTitle: '12 Adımlı AppSec Denetim & CI/CD Kalite Kapısı Özeti',
    terminalLines: [
      '[01] Haritalama & Saldırı Yüzeyi   -> Tüm API + Rol + Parametre envanteri',
      '[02] İstemci Kontrolleri           -> Fiyat/Rol sunucu yeniden doğrulaması',
      '[03] Kimlik Doğrulama & MFA        -> Argon2id + Tek tip hata + Rate limit',
      '[04] Oturum & Erişim Kontrolü      -> Session regenerate + HttpOnly + IDOR WHERE owner_id',
      '[05] Girdi & Arka Uç Enjeksiyonu   -> Prepared Statements + Shell=false + Path/SSRF/XXE',
      '[06] Kullanıcı & İş Mantığı        -> Encoding/CSP + Anti-CSRF + Atomik Race Condition',
      '[07] Sunucu, Sızıntı & Regresyon   -> .git/.env kapalı + Stack trace gizli + Otomatik SAST',
    ],
    keyTakeaways: [
      'Sıralı bir metodoloji izlemek, karmaşık bir uygulamada kritik bir modülün veya yetkilendirme hatasının atlanmasını önler.',
      'Bulunan her güvenlik hatası için yalnızca anlık yama değil, aynı hata sınıfının tüm uygulamada tekrarlanmamasını sağlayan kök çözüm üretilmelidir.',
      'Güvenlik testlerini CI/CD süreçlerine (SAST + DAST + birim güvenlik testleri) bağlamak kalıcı yazılım kalitesi sağlar.',
    ],
    quiz: {
      question:
        'Profesyonel web uygulaması güvenlik denetimi metodolojisinde en baştaki ilk iki zorunlu adım hangileridir?',
      options: [
        'Hemen tüm formlara rastgele SQLi yükleri fırlatmak',
        'Uygulamanın tüm içeriğini haritalamak (Mapping) ve teknoloji/işlevsel yapıyı analiz etmek',
        'Sadece ana sayfanın SSL sertifikasını kontrol edip bitirmek',
      ],
      correctIndex: 1,
      explanation:
        'Kapsamlı haritalama ve işlevsel analiz yapılmadan doğrudan testlere geçmek gizli uç noktaların, farklı kullanıcı rollerinin ve iş akışlarının gözden kaçmasına neden olur.',
    },
  },
];

export function buildWahhPart1MappingAuthAccessContent(): string {
  return `## 1. Web Uygulama Güvenliği Temelleri ve Çekirdek Savunma Mekanizmaları (WAHH Bölümler 1–2)
- Saldırı Yüzeyi Gerçeği: Kurum ağlarını koruyan klasik güvenlik duvarları ve IDS sistemleri, 80/443 portlarından gelen meşru HTTP/HTTPS trafiğine izin vermek zorundadır; bu yüzden saldırıların ana hedefi uygulama mantığıdır.
- Temel Aksiyom ("Kullanıcıya Asla Güvenme"): Tarayıcıdaki HTML, JavaScript, çerez, URL parametresi, JSON gövdesi ve HTTP başlıkları son kullanıcının tam kontrolündedir.
- Çekirdek Savunma Mekanizmaları (4 Katman):
  1. **Kullanıcı Erişimi Yönetimi**: Kimlik Doğrulama (Authentication), Oturum Yönetimi (Session Management) ve Yetkilendirme / Erişim Kontrolü (Access Control).
  2. **Kullanıcı Girdisi İşleme**: Bilinen Kötüyü Reddetme (Kara Liste — kolay atlanır), Bilinen İyiyi Kabul Etme (Beyaz Liste — tercih edilen), Temizleme (Sanitization), Güvenli Veri İşleme (Prepared Statement, Output Encoding) ve Semantik Kontroller (ör. transfer edilen hesap gerçekten kullanıcıya mı ait?).
  3. **Saldırganla Başa Çıkma**: Hataları kullanıcıya sızdırmadan yakalama, merkezi denetim kayıtları (Audit Logs), anomali uyarıları ve otomatik engelleme/hız sınırlama.
  4. **Uygulama Yönetimi**: Yönetim panellerinin ağ/mTLS izolasyonu ve ayrı sertleştirilmiş arayüzlerle çalıştırılması.

## 2. Web Uygulama Teknolojileri: HTTP, Kodlama ve Tarayıcı Güvenlik Modeli (Bölüm 3)
- HTTP İstek/Yanıt Anatomisi:
  - Yöntemler: \`GET\`, \`POST\`, \`HEAD\`, \`OPTIONS\`, \`PUT\`, \`DELETE\`, \`TRACE\` (TRACE sunucuda gereksizse XST riskine karşı kapatılmalıdır).
  - Kritik Başlıklar: \`Host\` (sanal sunucu yönlendirme; zehirlenmeye dikkat), \`Cookie\`, \`Authorization\`, \`Referer\` (gizli token sızdırmamalı), \`X-Forwarded-For\` (istemci tarafından sahtelenebilir), \`Content-Type\` ve \`Content-Length\`.
  - Durum Kodları: \`2xx\` Başarılı, \`3xx\` Yönlendirme, \`4xx\` İstemci Hatası (\`401\` Kimliksiz, \`403\` Yetkisiz, \`404\` Bulunamadı), \`5xx\` Sunucu Hatası.
- Veri Kodlama (Encoding) Biçimleri: URL Encoding (\`%3C\`), Unicode/UTF-8, HTML Entity (\`&lt;\`), Base64, JSON/XML kaçışları. Farklı katmanların aynı veriyi iki kez veya farklı kurallarla çözmesi (double decoding) filtre atlama riskine yol açar.
- Tarayıcı **Same-Origin Policy (SOP)**: Bir JavaScript kodunun başka bir kaynağın DOM ve HTTP yanıtlarını okuyabilmesi için **Protokol (Scheme) + Alan Adı (Host) + Port** üçlüsünün birebir aynı olması gerekir.

## 3. Uygulama Haritalama ve Saldırı Yüzeyi Analizi (Bölüm 4)
- Kullanıcı Güdümlü Haritalama: Vekil sunucu (Burp/ZAP) arkasında uygulamanın tüm sayfalarını her kullanıcı rolüyle adım adım gezerek site ağacını çıkarmak, kör otomatik örümceklemeden çok daha eksiksizdir.
- Gizli İçerik ve Sızıntı Keşfi: \`robots.txt\`, \`sitemap.xml\`, unutulmuş yedek dosyalar (\`.bak\`, \`.old\`, \`.swp\`), versiyon kontrol kalıntıları (\`.git\`, \`.svn\`), ortam dosyaları (\`.env\`), JS source map (\`.js.map\`) ve derlenmiş JS içindeki dahili API rotaları üretim ortamında kesinlikle kapatılmalıdır.
- Saldırı Yüzeyi Envanteri: Her uç noktadaki girdi kanalları (URL parametreleri, POST form alanları, JSON/XML gövde, dosya yükleme, çerezler, HTTP başlıkları) ve sunucunun kullandığı teknoloji parmak izi sıralı tabloya dökülür.

## 4. İstemci Kontrollerini Aşma Analizi ve Kimlik Doğrulama Savunması (Bölümler 5–6)
- İstemci Tarafı Kontrolleri:
  - HTML \`<input type="hidden">\`, \`maxlength\`, \`readonly/disabled\`, \`<select>\` seçenekleri, istemci JavaScript doğrulamaları ve kalın istemci (thick-client) verileri proxy ile kolayca değiştirilebilir.
  - Kesin Mühendislik Kuralı: Fiyat, indirim, rol, bakiye ve doğrulama kuralları **her zaman sunucuda** yeniden hesaplanmalıdır.
- Kimlik Doğrulama (Authentication) Zafiyetleri & Koruma:
  - **Kaba Kuvvet ve Parola Politikası**: IP + Kullanıcı adı bazlı artan gecikme / hız sınırlama + Argon2id/bcrypt özetleme + yaygın ihlal edilmiş parola listesi engeli.
  - **Kullanıcı Sayma (Username Enumeration)**: Giriş, kayıt ve şifre sıfırlama uç noktalarında aynı genel mesaj ve sabit yanıt süresi sağlanmalıdır.
  - **Şifre Sıfırlama & Beni Hatırla**: Tahmin edilebilir sıfırlama tokenları, \`Host\` başlığı zehirlenmesi ve zayıf "Remember Me" çerezleri yerine en az 256-bit kriptografik rastgele, kısa ömürlü (15 dk) ve veritabanında SHA-256 hash’li saklanan tek kullanımlık tokenlar kullanılmalıdır.
  - **Çok Aşamalı Akış & Fail-Open Riski**: Çok adımlı girişlerde her aşamanın tamamlandığı sunucu oturumundan doğrulanmalı; istisna durumlarında yetkilendirme her zaman **Fail-Closed (Reddet)** yönünde çalışmalıdır.

## 5. Oturum Yönetimi ve Erişim Kontrolü Mimarisi (Bölümler 7–8)
- Oturum Token Güvenliği:
  - Tokenlar yüksek entropili CSPRNG ile üretilmeli (en az 128-bit rastgelelik), içinde açık veya zayıf şifreli kullanıcı adı/tarih anlamı taşımamalıdır.
  - **Session Fixation Önlemi**: Giriş ve yetki yükseltme anında \`session.regenerate()\` ile mutlaka yeni Session ID üretilmelidir.
  - **İletim ve Yaşam Döngüsü**: Tokenlar asla URL’de taşınmamalı, çerezlerde \`HttpOnly; Secure; SameSite=Lax\` kullanılmalı, boşta kalma (idle) ve mutlak (absolute) zaman aşımı tanımlanmalı ve çıkışta (logout) sunucu tarafı oturumu anında imha edilmelidir.
- Erişim Kontrolü (Authorization / AuthZ):
  - **Dikey (Vertical)**: Standart kullanıcının yönetici uç noktalarına ulaşamaması.
  - **Yatay (Horizontal / IDOR)**: Kullanıcının yalnız kendi ID’sine ait kayıtları görüp güncelleyebilmesi (\`WHERE id = ? AND owner_id = ?\`).
  - **Bağlama Dayalı (Context-Dependent)**: İş akışı adımlarının sırayla tamamlanması.
  - **Merkezî Deny-by-Default Katmanı**: Erişim kontrolü \`Referer\` başlığına veya istemci parametresine (\`?role=admin\`) bırakılmamalı; tüm rotaları kapsayan tek bir merkezî yetkilendirme middleware’i ile uygulanmalıdır.`;
}

export function buildWahhPart2InjectionLogicUsersContent(): string {
  return `## 1. Veri Depolarına Yönelik Enjeksiyonlar: SQL, NoSQL, XPath ve LDAP (WAHH Bölüm 9)
- Kök Neden: Kullanıcı girdisinin veri sorgu komutlarıyla metin birleştirme yoluyla harmanlanması, veri ile kod arasındaki sınırın bozulmasına yol açar.
- SQL Injection (SQLi) Kategorileri:
  1. **In-Band & UNION SQLi**: Sütun sayısı ve veri tipi eşleştirilerek \`UNION SELECT\` ile diğer tablolardaki verilerin doğrudan yanıtta okunması.
  2. **Error-Based SQLi**: Veritabanı hata mesajlarının içinde alt sorgu çıktılarının sızdırılması.
  3. **Blind SQLi (Boolean & Time-Based)**: Doğru/yanlış sayfa davranış farkı veya \`WAITFOR DELAY\` / \`SLEEP()\` / \`pg_sleep()\` gecikmesi üzerinden verinin karakter karakter doğrulanması.
  4. **Out-of-Band (OAST)** ve **Second-Order SQLi**: DNS/HTTP geri çağrıları veya ilk kayıtta zararsız görünüp ikincil bir sorguda tetiklenen kalıcı veriler.
- NoSQL, XPath ve LDAP Enjeksiyonları:
  - MongoDB gibi NoSQL motorlarında beklenen \`string\` yerine JSON nesnesi (\`{"$ne": ""}\`) veya \`$where\` gönderilmesi kimlik doğrulamayı aşabilir.
  - XPath ve LDAP sorgularında joker karakterler (\`*\`) ve mantıksal parantezler (\`)(|(...\`) filtreyi bozabilir.
- Kesin Savunma: Tüm sorgularda **Parametreli Sorgular (Prepared Statements)** kullan; dinamik \`ORDER BY\` veya tablo adlarında kesin **Whitelist** uygula; NoSQL’de katı şema/tip doğrulaması yap ve veritabanı kullanıcısını En Az Yetki ilkesiyle sınırla.

## 2. Arka Uç Bileşenlerine Yönelik Saldırılar ve Savunmalar (Bölüm 10)
- **OS Komut Enjeksiyonu**: Kabuk (\`/bin/sh\`, \`cmd.exe\`) çağıran API’ler (\`system\`, \`exec\`) meta karakterlerle (\`; | && $()\`) keyfi sistem komutu çalıştırabilir. Savunma: Kabuksuz \`execFile(bin, [arg], { shell: false })\` kullan ve girdiyi sıkı karakter beyaz listesiyle denetle.
- **Path Traversal (Dizin Gezinmesi) & Dosya Yükleme**: \`../\`, URL/çift kodlama ile kök dizin dışına çıkma riski \`path.resolve(BASE_DIR, name)\` + önek doğrulamasıyla (\`startsWith(BASE_DIR + sep)\`) kesin önlenir. Yüklenen dosyalar rastgele UUID adıyla, çalıştırılamaz ayrı bir depolama alanında (veya S3) tutulmalıdır.
- **SSRF (Server-Side Request Forgery)**: Sunucunun kullanıcı URL’sine istek atarken iç ağ servislerini (\`127.0.0.1\`) veya bulut metadata adresini (\`169.254.169.254\`) okumasıdır. Savunma: Hedef şema/alan adı izin listesi, yönlendirmeleri kapatma, DNS çözümleme sonrası özel/loopback IP’leri engelleme ve bulutlarda IMDSv2 zorunluluğu.
- **XXE (XML External Entity)**: XML ayrıştırıcılarda DTD ve harici varlıkların açık kalması yerel dosya okuma ve SSRF doğurur. Savunma: Tüm XML ayrıştırıcılarda \`disallow-doctype-decl = true\` ile DTD’yi kapatmak veya JSON kullanmaktır.

## 3. Uygulama İş Mantığı (Business Logic) Zafiyetleri (Bölüm 11)
- Otomatik Tarayıcıların Kör Noktası: İş mantığı hataları teknik sözdiziminden değil, gerçekçi olmayan iş varsayımlarından doğar:
  - Negatif ürün adedi/tutarı göndererek bakiye artırma, sınır değer (integer overflow/underflow) hataları.
  - Çok adımlı iş akışında ara adımı (ör. ödeme onayı) atlayarak sonuç adımına geçme.
  - Kupon veya davet kodunun tekrar kullanılması.
  - **Yarış Koşulları (Race Conditions / TOCTOU)**: Kontrol ile güncelleme arasındaki milisaniyelik boşlukta paralel HTTP istekleriyle tek bakiyeden birden fazla harcama yapılması.
- Savunma: Sunucu tarafında açık Durum Makinesi (State Machine) geçişleri, alan sınır doğrulamaları ve finansal/stok işlemlerinde atomik SQL koşullu güncellemeler (\`WHERE balance >= amount\`) veya \`SERIALIZABLE\` işlemler.

## 4. Kullanıcılara Yönelik Saldırılar: XSS, CSRF, Clickjacking ve CORS (Bölümler 12–13)
- **Cross-Site Scripting (XSS)**:
  1. *Reflected XSS*: İstek parametresinin anında HTML/JS içine kaçışsız yansıtılması.
  2. *Stored XSS*: Zararlı betiğin veritabanına yazılıp tüm kullanıcıların oturumlarında çalışması.
  3. *DOM-Based XSS*: Tarayıcı JS’inin \`location.hash\` / \`document.URL\` gibi kaynakları (\`source\`) \`innerHTML\`, \`eval\`, \`document.write\` gibi tehlikeli alıcılara (\`sink\`) doğrudan aktarması.
  - Savunma: Bağlama özel çıktı kodlama (HTML gövde, nitelik, JS, CSS, URL), \`innerHTML\` yerine \`textContent\`, zengin metin için DOMPurify ve güçlü **Content-Security-Policy (CSP)** (\`script-src 'nonce-...'; object-src 'none'\`).
- **CSRF (Cross-Site Request Forgery)**: Tarayıcının başka siteden tetiklenen isteklerde oturum çerezini otomatik eklemesini suistimal eder. Savunma: Kriptografik **Anti-CSRF Token**, \`SameSite=Lax/Strict\` çerezler ve kritik işlemlerde parola/2FA yeniden doğrulama.
- **Clickjacking**: Görünmez \`<iframe>\` katmanıyla kullanıcıyı başka düğmeye tıklatma -> \`Content-Security-Policy: frame-ancestors 'none'\` ve \`X-Frame-Options: DENY\`.
- **CORS, CRLF & Open Redirect**: Güvenilmeyen \`Origin\` yansıtma (\`Credentials: true\` ile birleşirse tam hesap sızıntısı) yerine sabit Origin beyaz listesi; HTTP başlıklarında \`\\r\\n\` engeli; yönlendirme parametrelerinde yalnız göreli yol veya izinli alan adı listesi kullanılmalıdır.`;
}

export function buildWahhPart3AutomationArchAuditContent(): string {
  return `## 1. Özelleştirilmiş Saldırı/Test Otomasyonu (WAHH Bölüm 14)
- Tekrarlı ve yüksek hacimli güvenlik testlerinde 4 temel yük yerleştirme stratejisi:
  1. **Sniper**: Tek bir yük listesini sırayla her parametre konumuna uygular (SQLi/XSS/ID taramaları).
  2. **Battering Ram**: Aynı yükü aynı anda birden çok konuma yazar.
  3. **Pitchfork**: Birden çok konum için paralel listeleri 1-1 eşler (kullanıcı-parola çifti doğrulama).
  4. **Cluster Bomb**: Birden çok listenin tüm kombinasyonlarını (Kartezyen çarpım) dener.
- Oturum Yönetimi Makroları: Her istekte değişen anti-CSRF token’ı veya kısa ömürlü oturum çerezini otomatik güncelleyerek test otomasyonunun oturum düşmeden çalışmasını sağlar.
- Hız ve Etki Sınırı: Otomatik testler yalnızca izinli/izole ortamlarda ve hedef servisi kilitlemeyecek iş parçacığı (thread) sınırlarıyla yürütülür.

## 2. Bilgi Sızıntısı ve Zamanlama Yan Kanalları (Bölüm 15)
- Ayrıntılı Hata Mesajları: Stack trace, SQL sözdizimi hataları, dosya yolları ve kütüphane sürümleri üretim ortamında asla HTTP yanıtına basılmamalı; yalnız sunucu tarafı günlüklerine Korelasyon ID’si ile kaydedilmelidir.
- Debug ve Yedek Kalıntıları: \`/phpinfo.php\`, \`/actuator\`, \`.git\`, \`.env\`, HTML içi geliştirici yorumları yayın öncesi temizlenmelidir.
- Zamanlama Farkları (Timing Attacks): Parola veya HMAC token karşılaştırmasında ilk hatalı karakterde dönen standart eşitlik yerine **sabit zamanlı karşılaştırma** (\`crypto.timingSafeEqual\`) kullanılmalıdır.

## 3. Derlenmiş İstemciler, Uygulama Mimarisi ve Sunucu Sertleştirme (Bölümler 16–18)
- Derlenmiş Bileşenler: Tarayıcı içi veya masaüstü yardımcı ikili bileşenler (Native/WASM/ActiveX/Applet) tersine mühendislik ve bellek bozulması açıklarına karşı ASLR/DEP/NX, kod imzalama ve minimum yetki ile sertleştirilmelidir.
- Uygulama Mimarisi Riskleri:
  - **Katmanlı Güven Sınırları**: Ön uç ters vekil (Reverse Proxy/CDN/WAF) ile arka uç uygulama sunucusu arasında HTTP istek sınırlarının farklı yorumlanması **HTTP Request Smuggling** riskine yol açar; tüm katmanlarda HTTP/1.1 ayrıştırma tutarlılığı veya uçtan uca HTTP/2 zorlanmalıdır.
  - **Paylaşılan Barındırma (Shared/Multi-Tenant)**: Aynı sunucudaki uygulamalar dosya sistemi, geçici dizinler (\`/tmp\`), veritabanı ve oturum depoları düzeyinde sıkı biçimde izole edilmelidir.
- Uygulama Sunucusu Sertleştirme: Varsayılan parolaları ve örnek yönetim uygulamalarını kaldırmak, yönetim konsollarını (Tomcat Manager, WebLogic, phpMyAdmin) yalnız iç VPN/mTLS ağına kısıtlamak ve düzenli yama yönetimi uygulamak temeldir.

## 4. Kaynak Kod İncelemesi (SAST / Code Review) İlkeleri (Bölüm 19)
- Çift Yönlü İnceleme:
  1. **Geriye Doğru (Sink -> Source)**: Tehlikeli fonksiyonları (\`eval\`, \`exec\`, \`innerHTML\`, ham SQL, dosya sistem çağrıları) tespit edip verinin kullanıcı kontrollü bir kaynaktan gelip gelmediğini geriye doğru izlemek.
  2. **İleriye Doğru (Source -> Sink)**: Tüm HTTP giriş noktalarından (\`req.query\`, \`req.body\`, başlıklar, çerezler) gelen verinin doğrulama ve kaçış adımlarını takip etmek.
- Otomatik SAST (Semgrep, CodeQL) araçları yaygın sözdizimi hatalarını hızla bulur; ancak erişim kontrolü ve iş mantığı açıkları mutlaka insan mühendis tarafından mimari bağlamda gözden geçirilmelidir.

## 5. 12 Adımlı Tam Web Uygulaması Güvenlik Denetim Metodolojisi (Bölüm 21)
1. **İçeriği Haritala**: Tüm uç noktalar, JS rotaları ve gizli dizinlerin tam envanterini çıkar.
2. **Uygulamayı Analiz Et**: Teknoloji yığınını, giriş noktalarını ve kullanıcı rollerini belirle.
3. **İstemci Kontrollerini Test Et**: Gizli alanlar, JS doğrulamaları ve kalın istemci varsayımlarının sunucuda zorlandığını kanıtla.
4. **Kimlik Doğrulamayı Test Et**: Brute-force, kullanıcı sayma, parola sıfırlama ve MFA atlama yollarını kapat.
5. **Oturum Yönetimini Test Et**: Token entropisi, Session Fixation, çıkış imhası ve çerez bayraklarını doğrula.
6. **Erişim Kontrollerini Test Et**: Dikey, yatay (IDOR) ve çok adımlı yetkilendirme sınırlarını doğrula.
7. **Girdi Tabanlı Zafiyetleri Test Et**: SQLi, NoSQLi, XSS (Reflected/Stored/DOM), OS Komutu, Path Traversal, SSRF, XXE, CSRF, CORS, CRLF, Open Redirect denetimlerini tamamla.
8. **İşlev Özgü İş Mantığını Test Et**: Negatif tutar, sınır ihlali, durum atlama ve Race Condition testlerini yürüt.
9. **Paylaşılan Ortamı & Mimariyi Test Et**: Tenant izolasyonu ve Reverse Proxy/WAF tutarlılığını kontrol et.
10. **Uygulama Sunucusunu Test Et**: Varsayılan yapılandırma, TLS şifreleri ve açık panelleri sertleştir.
11. **Bilgi Sızıntısını Test Et**: Hata sayfaları, \`.git\`/\`.env\`, yorum satırları ve zamanlama farklarını temizle.
12. **Doğrula ve Regresyon Testine Bağla**: Her kapatılan bulguyu otomatik güvenlik test paketiyle kalıcı güvenceye al.`;
}
