import type { CyberModuleExtended } from './types';

export const WEB_APP_SEC_EXTENDED: Record<string, CyberModuleExtended> = {
  'webapp-01-temel-mimari-savunma': {
    analogyTitle: 'Her Misafir Mektubunu Şüpheyle Açan Güvenlikli Posta Dağıtım Merkezi',
    analogyText:
      'Modern web uygulamaları herkese açık internetten saniyede binlerce HTTP isteği alır; gelen mektuptaki ad, adres, çerez ve dosya içeriği temizlenip doğrulanmadan doğrudan iç mutfağa verilirse uygulamanın çekirdek savunma duvarları çöker.',
    whyItMatters:
      'Tüm web saldırılarının %90’ı tek bir temel ilkenin ihlalinden doğar: **İstemciden gelen hiçbir veriye (URL, Header, Cookie, JSON, Dosya) asla körü körüne güvenilmez.**',
    page1DeepTheory: [
      'Web uygulamalarının evrimi statik HTML sayfalarından dinamik çok katmanlı API ve tek sayfa uygulamalara (SPA) dönüştükçe saldırı yüzeyi de genişledi. Modern bir web uygulamasının çekirdek savunma mimarisi üç ana sütuna oturur: **Kullanıcı Erişimi Yönetimi** (Kimlik Doğrulama + Oturum + Yetkilendirme), **Kullanıcı Girdisi İşleme** (Bağlamsal Doğrulama + Enjeksiyon Önleme) ve **Saldırgan Yönetimi & Gözlem** (Hata gizleme, Hız sınırı ve SIEM/Audit kayıtları).',
      'HTTP doğası gereği **Durumsuz (Stateless)** ve açık metin bir protokoldür; bu yüzden gizlilik ve bütünlük mutlaka **TLS 1.2/1.3 (HTTPS)** ile sağlanmalı ve tarayıcılar **HSTS (`Strict-Transport-Security`)** başlığıyla şifresiz HTTP düşüşüne kapatılmalıdır.',
      'Girdileri işlerken tek başına kara liste (`"SELECT"`, `"<script>"` yasaklama) daima bypass edilir; kalıcı savunma **katı beyaz liste doğrulama + katman sınırlandırma + çıktı kodlama** üçlüsüne dayanır.',
    ],
    page1SystemFlowSteps: [
      'TLS ve sınır geçidi: İstemci HTTPS (TLS 1.3) üzerinden bağlanır, WAF/Reverse Proxy hız sınırı ve temel protokol bütünlüğünü kontrol eder.',
      'Kimlik ve yetki kapısı: Sunucu her istekte oturum/JWT doğrular ve kullanıcının istenen kaynağa erişim hakkını kontrol eder.',
      'Güvenli işleme ve cevap: Doğrulanan girdi parametreli sorguya gider, hata detayı gizlenir ve çıktı güvenlik başlıklarıyla (`CSP`, `X-Content-Type-Options`) döner.',
    ],
    page2GlossaryRows: [
      {
        term: 'Stateless HTTP & HTTPS/HSTS',
        mechanismOrCommand: 'Strict-Transport-Security: max-age=31536000',
        howItWorksPlain: 'HTTP her isteği bağımsız görür; HTTPS kanalı şifreler, HSTS ise tarayıcıyı bir daha şifresiz HTTP’ye düşmemeye zorlar.',
        defenseOrWarningNote: 'Giriş ve API trafiği asla şifresiz HTTP’den akmamalıdır.',
      },
      {
        term: 'Çekirdek Savunma 3 Sütunu',
        mechanismOrCommand: 'Erişim · Girdi · Denetim & Hata Gizleme',
        howItWorksPlain: 'Kimin girdiğini yönetmek, dış veriyi güvenle işlemek ve saldırı belirtilerini loglayıp ayrıntıları kullanıcıya sızdırmamaktır.',
        defenseOrWarningNote: 'Üç sütundan biri çöktüğünde diğerleri telafi edecek derinlemesine savunma kurulmalıdır.',
      },
      {
        term: 'Kara Liste vs Beyaz Liste',
        mechanismOrCommand: 'Allowlist Regex / Enum Doğrulama',
        howItWorksPlain: 'Kötü kelimeleri engellemek (kara liste) kolayca aşılır; yalnızca beklenen karakter/değer kümesine izin vermek (beyaz liste) güvenlidir.',
        defenseOrWarningNote: 'Sıralama, dil veya tarih alanları daima enum/desen ile sınırlandırılmalıdır.',
      },
      {
        term: 'HTTP Güvenlik Başlıkları',
        mechanismOrCommand: 'CSP · X-Frame-Options · nosniff',
        howItWorksPlain: 'Tarayıcıya hangi betiklerin çalışabileceğini, sayfanın çerçeveye alınıp alınmayacağını söyleyen ek kalkan başlıklarıdır.',
        defenseOrWarningNote: 'Helmet veya Reverse Proxy üzerinden her yanıta otomatik eklenmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'İstemci Verisine Güvenme ve Hata Sayfasında Stack Trace Sızdırma',
      explanation:
        'Bir uygulama güvenlik için yalnız basit bir kara liste kullanıp hata oluştuğunda veritabanı sorgusu ve dosya yollarını ekrana basarsa hem enjeksiyon hem de iç yapı keşfi kolaylaşır.',
      exampleScenario:
        'HSTS olmayan bir portalda kullanıcının önce HTTP üzerinden yakalanıp sahte giriş sayfasına yönlendirilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Katmanlı Web Savunması + Beyaz Liste Girdi + Tam TLS/HSTS + Güvenli Başlıklar',
      explanation:
        'Kullanıcı girdisi sınırda tip ve uzunluk süzgecinden geçer, sunucuda kullanıcıya genel hata mesajı dönülürken detay yalnız iç loga yazılır.',
      mitigationSummary:
        'Beyaz liste doğrulama + HSTS/TLS + güvenlik başlıkları + maskeli hata yanıtları.',
    },
    page2HardeningChecklist: [
      'Tüm uygulamalarda HTTPS + `Strict-Transport-Security` (HSTS) başlığını zorunlu kıl.',
      'Kullanıcı girdilerinde kötü kelime silmek (kara liste) yerine beklenen tip/aralık (beyaz liste) doğrula.',
      'Üretim ortamında ayrıntılı Stack Trace ve SQL hatalarını kullanıcıya kapat; yalnız Correlation ID dön.',
      'Her yanıta `Content-Security-Policy`, `X-Content-Type-Options: nosniff` ve `Referrer-Policy` başlıklarını ekle.',
    ],
    page3TerminalSummary:
      'Bu `curl` denetim komutları bir web uygulamasının TLS ve güvenlik başlıklarını (`HSTS`, `CSP`, `X-Content-Type-Options`) hızlıca kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Web uygulamalarında neden “istemciden gelen her veri güvenilmezdir” kuralı mutlak kabul edilir?',
        answer:
          'Çünkü tarayıcı kullanıcının tamamen kontrolündedir; bir saldırgan geliştirici araçları veya Proxy kullanarak HTML gizli alanlarını, çerezleri, HTTP başlıklarını (`Referer`, `X-Forwarded-For`) ve JavaScript kontrollerini dilediği gibi değiştirebilir.',
      },
      {
        question: 'HSTS (`Strict-Transport-Security`) başlığı ilk bağlantı veya yönlendirme anında neyi önler?',
        answer:
          'Tarayıcının bir kullanıcı yanlışlıkla `http://` yazsa bile hiç ağ isteği atmadan doğrudan `https://` üzerinden bağlanmasını sağlayarak SSL-Stripping saldırılarını önler.',
      },
    ],
  },
  'webapp-02-haritalama-yuzey': {
    analogyTitle: 'Bir Alışveriş Merkezinin Sadece Ana Kapılarını Değil Acil Çıkışlarını ve Depo Yollarını da Saymak',
    analogyText:
      'Yeni vitrininiz tertemiz olabilir; ama arka tarafta unutulmuş eski bir `v1/admin` test API’si, açık bırakılmış bir `.git` klasörü veya herkese açık `swagger.json` dosyası varsa tüm güvenliğiniz o unutulmuş kapıdan delinir.',
    whyItMatters:
      'Saldırı yüzeyini göremediğiniz bir uygulamayı koruyamazsınız; haritalama, gizli dizin/dosya ve unutulmuş API uçlarını erkenden tespit edip kapatmanın ilk adımıdır.',
    page1DeepTheory: [
      '**Uygulama Haritalama**, bir web sitesinin tüm sayfalarını, API uç noktalarını (`/api/v1/*`, `/graphql`), parametrelerini, çerezlerini ve kullandığı üçüncü parti kütüphaneleri envanterlemektir. Pasif taramada (Spidering / Site Haritası) linkler ve JS dosyaları taranırken, aktif içerik keşfinde (`ffuf`/`gobuster`) bağlantısı menüde olmayan unutulmuş `.bak`, `.env`, `/actuator`, `/swagger-ui` yolları aranır.',
      'Modern SPA (React/Vue/Angular) uygulamalarında tüm JavaScript kodları tarayıcıya indirildiği için geliştiricinin gizli sandığı yönetici rotaları (`/internal-audit`), sabit test API anahtarları veya gelecek özellik bayrakları doğrudan `.js` bundle dosyalarının içinde görünebilir.',
      'Bu yüzden **Teknoloji Parmak İzi ve Gizli Dosya Koruması** kritik önem taşır: Üretim sunucusunda `.git`, `.env`, `.DS_Store`, `phpinfo.php`, yedek `.sql`/`.zip` arşivleri asla bulunmamalı; açık Swagger/GraphQL Introspection arayüzleri ise canlıda kapatılmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Uç nokta ve JS analizi: Tüm aktif API rotaları ve ön yüz JS paketlerindeki gizli endpoint/konfigürasyon referansları çıkarılır.',
      'Unutulmuş dosya denetimi: Web sunucusunda `.git`, `.env`, yedek dosyalar ve açık yönetim/actuator yollarının 403/404 döndüğü sınanır.',
      'Yüzey daraltma: Eski v1/test uç noktaları kaldırılır, Swagger/GraphQL içe bakış (Introspection) üretimde kapatılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Saldırı Yüzeyi Envanteri',
        mechanismOrCommand: 'API · Formlar · Çerezler · Yüklemeler',
        howItWorksPlain: 'Uygulamanın dış dünyadan girdi aldığı tüm kapıların ve aktif servis uçlarının tam listesidir.',
        defenseOrWarningNote: 'Kullanılmayan her özellik veya test ucu üretimden kaldırılmalıdır.',
      },
      {
        term: 'Açık `.git` & `.env` Sızıntısı',
        mechanismOrCommand: 'Sunucuda Gizli Dosya Engeli',
        howItWorksPlain: 'Dağıtım sırasında web kök dizininde bırakılan `.git` klasöründen tüm kaynak kodun ve `.env`’den şifrelerin indirilmesidir.',
        defenseOrWarningNote: 'Nginx/Apache’de nokta ile başlayan (`/.`) dosya erişimi tamamen reddedilmelidir.',
      },
      {
        term: 'JS Bundle Sırları',
        mechanismOrCommand: 'VITE_ / NEXT_PUBLIC_ Sınırı',
        howItWorksPlain: 'Ön yüz JavaScript dosyaları herkese açık olduğu için içine yazılan her API anahtarı veya dahili rota okunabilir.',
        defenseOrWarningNote: 'Özel anahtarlar asla ön yüze konmaz; sunucu tarafı `/api/*` vekili kullanılır.',
      },
      {
        term: 'Swagger / Actuator / Introspection',
        mechanismOrCommand: 'Üretimde Devre Dışı',
        howItWorksPlain: 'Geliştirmede API’leri listeleyen dokümantasyon/tanı uçlarının üretimde tüm gizli API haritasını açık etmesidir.',
        defenseOrWarningNote: 'Üretimde kapatılmalı veya yalnız VPN + kimlik doğrulama arkasına alınmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Web Kökünde Unutulmuş `/.git` Klasörü veya Eski Test Alt Alan Adı',
      explanation:
        'Bir geliştirici canlı sunucuya `git pull` ile kod çekip Nginx’te `/.git` klasörünü yasaklamazsa, saldırgan tüm commit geçmişi ve arka uç mantığını saniyeler içinde bilgisayarına indirebilir.',
      exampleScenario:
        'Spring Boot uygulamasında `/actuator/env` veya `/actuator/heapdump` ucunun internete açık unutulmasıyla bellekteki DB şifrelerinin okunması.',
    },
    page2DefenseArchitecture: {
      title: 'Temiz Dağıtım (Build Artifacts Only) + Nokta Dosya Engeli + API Envanteri',
      explanation:
        'Sunucuya yalnızca derlenmiş dağıtım dosyaları çıkarılır, `.git`/`.env` asla web kökünde durmaz ve eski test API sürümleri kapatılır.',
      mitigationSummary:
        'Zero .git/.env in webroot + kapalı Swagger/Actuator + temiz API yaşam döngüsü.',
    },
    page2HardeningChecklist: [
      'Web sunucusunda `location ~ /\\. { deny all; }` kuralıyla `.git`, `.env` ve `.htaccess` erişimlerini kapat.',
      'Ön yüz (React/Vue) build çıktılarını tarayarak içine yanlışlıkla gizli backend anahtarı girmediğini doğrula.',
      'Üretim ortamında Spring `/actuator/*`, `/phpinfo.php`, `/swagger-ui` ve GraphQL Introspection’ı kapat veya VPN arkasına al.',
      'Kullanımdan kaldırılan eski `/api/v1` veya test uç noktalarını yayından tamamen sil.',
    ],
    page3TerminalSummary:
      'Bu denetim komutları bir uygulamanın kendi web kökünde yanlışlıkla erişilebilir `.git`/`.env` dosyası veya dizin listeleme açığı kalıp kalmadığını kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Frontend (tarayıcı) kodunda bir gizli API anahtarı veya yönetim şifresi saklamak neden asla güvenli değildir?',
        answer:
          'Çünkü tarayıcıda çalışan HTML/JS kodlarının tamamı kullanıcının bilgisayarına indirilir; kod obfuscation/minification yapılsa bile DevTools Network veya Sources sekmesinden saniyeler içinde okunur.',
      },
      {
        question: 'Web sunucusunda `/.git` dizininin erişilebilir kalması neden en yüksek riskli bulgulardan biridir?',
        answer:
          'Saldırgan tüm kaynak kodu, veri tabanı yapısını ve geçmiş commitlerdeki sırları doğrudan indirerek White-Box düzeyinde kaynak kod denetimi yapabilir.',
      },
    ],
  },
  'webapp-03-istemci-kimlik': {
    analogyTitle: 'Üyelik Kartı Kontrolünü Sadece Kapıdaki Kartona Yazıp İçeride Hiç Sormamak',
    analogyText:
      'İstemci tarayıcıdaki kontroller (`disabled`, gizli alan, JavaScript kilidi) mağaza vitrinindeki kâğıt uyarı gibidir. Gerçek kimlik doğrulama ise kasa görevlisinin arka odada parolanızı, brute-force sayacınızı ve tek kullanımlık şifre kodunuzu bizzat sınamasıdır.',
    whyItMatters:
      'Hatalı kimlik doğrulama akışları (kullanıcı adı sızdıran hata mesajları, zayıf parola sıfırlama, hız sınırı olmayan login ve istemci kontrolüne güvenmek) hesap ele geçirmelerin ana sebebidir.',
    page1DeepTheory: [
      '**İstemci Tarafı Kontrollerini Aşma**: HTML `maxlength`, `readonly`, gizli alanlar (`<input type="hidden" name="role" value="user">`) veya tarayıcı JavaScript doğrulaması güvenlik sağlamaz; Proxy veya basit bir `curl` çağrısıyla her parametre değiştirilebilir. Bu yüzden fiyat, rol, indirim ve yetki verileri sunucuda veri tabanından okunmalıdır.',
      '**Güçlü Kimlik Doğrulama Tasarımı**: Giriş ve parola sıfırlamada hesap varlığını belli eden (“Böyle bir e-posta bulunamadı” vs “Parola hatalı”) mesajlar **Username Enumeration** doğurur; daima genel (“E-posta veya parola hatalı”) yanıtı ve sabit zamanlı işlem (**Constant-Time**) kullanılmalıdır.',
      'Parolalar **Argon2id** / **bcrypt** ile özetlenmeli, giriş ekranında IP+hesap bazlı **Rate Limiting & Hesap Kilitleme / Gecikme**, parola sıfırlamada ise en az 128-bit kriptografik rastgele, kısa ömürlü (15 dk) ve **tek kullanımlık** bağlantı/token + hassas hesaplarda **MFA (TOTP/FIDO2)** zorunlu olmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Sunucu tarafı doğrulama: İstemciden gelen fiyat/rol/limit alanları yoksayılır, tüm değerler sunucudaki kaynaktan hesaplanır.',
      'Kimlik kalkanı: Giriş uç noktasında hız sınırı, genel hata mesajı (Enumeration önleme) ve Argon2id/bcrypt karşılaştırması yapılır.',
      'Sıfırlama & MFA güvenliği: Parola sıfırlama tokenları `crypto.randomBytes(32)` ile üretilip veritabanında yalnız hash’i tutulur ve MFA ile korunur.',
    ],
    page2GlossaryRows: [
      {
        term: 'Username Enumeration',
        mechanismOrCommand: 'Genel Hata Mesajı + Sabit Süre',
        howItWorksPlain: 'Giriş veya “Şifremi Unuttum” ekranının farklı yanıt ya da sürede dönerek kayıtlı e-posta listesinin çıkarılmasıdır.',
        defenseOrWarningNote: 'Tüm hatalı denemelerde birebir aynı mesaj ve yanıt süresi sağlanmalıdır.',
      },
      {
        term: 'Credential Stuffing & Brute Force',
        mechanismOrCommand: 'Rate Limit + MFA + Sızıntı Kontrolü',
        howItWorksPlain: 'Başka sitelerden sızmış e-posta/parola çiftlerinin otomatik botlarla giriş ekranında denenmesidir.',
        defenseOrWarningNote: 'Hem hesap hem IP bazlı hız sınırı ve HaveIBeenPwned tarzı sızıntı kontrolü eklenmelidir.',
      },
      {
        term: 'Güvensiz Parola Sıfırlama',
        mechanismOrCommand: 'Öngörülebilir Token / Host Header Poison',
        howItWorksPlain: 'Sıfırlama kodunun 4 haneli tahmin edilebilir olması veya sıfırlama linkinin `Host` başlığından saldırgan sitesine yönlendirilmesidir.',
        defenseOrWarningNote: 'Link alan adı sabit yapılandırmadan (`APP_URL`) okunmalı ve token 256-bit rastgele olmalıdır.',
      },
      {
        term: 'İstemci Gizli Alan Güvenliği',
        mechanismOrCommand: 'Sunucu Tarafı Fiyat/Rol Hesabı',
        howItWorksPlain: 'Sepet tutarı, yetki veya kupon oranını HTML formundan okumak yerine veritabanından hesaplamaktır.',
        defenseOrWarningNote: 'Asla istemciden gelen `price` veya `isAdmin` alanına güvenme.',
      },
    ],
    page2AttackVector: {
      title: 'Sızdırılmış `Host` Başlığı ile Parola Sıfırlama Linkini Çalma ve 4 Haneli OTP Brute-Force',
      explanation:
        'Parola sıfırlama e-postası oluştururken `req.headers.host` kullanılırsa saldırgan sahte `Host: saldirgan.com` göndererek sıfırlama linkinin kendi sunucusuna düşmesini sağlayabilir.',
      exampleScenario:
        '4 haneli SMS/e-posta doğrulama kodunda hız sınırı unutulduğu için 10.000 olasılığın 30 saniyede denenip hesabın devralınması.',
    },
    page2DefenseArchitecture: {
      title: 'Sabit APP_URL + 256-bit Tek Kullanımlık Sıfırlama + Argon2id + Katı Rate Limit',
      explanation:
        'E-posta bağlantıları sabit ortam değişkeninden üretilir, 4 haneli kodlarda 5 hatalı denemede kod iptal edilir ve tüm kritik hesaplarda MFA zorlanır.',
      mitigationSummary:
        'Sunucu doğrulaması + Argon2id + sabit APP_URL + sıkı Rate Limit + FIDO2/TOTP MFA.',
    },
    page2HardeningChecklist: [
      'Giriş, kayıt ve şifremi unuttum uç noktalarında aynı genel hata mesajını ve sabit zamanlı yanıtı dön.',
      'Parola sıfırlamada `Host` başlığı yerine sabit sunucu `APP_URL` değerini kullan ve token özetini veritabanında tek kullanımlık sakla.',
      'Login ve OTP doğrulama uçlarına sıkı Rate Limit ve 5 başarısız denemede geçici kilitleme/iptal koy.',
      'Fiyat, rol ve bakiye gibi tüm iş verilerini her zaman sunucudan hesapla; istemci form verisine asla güvenme.',
    ],
    page3TerminalSummary:
      'Bu uygulama testleri kimlik doğrulama uç noktalarında hız sınırı davranışını ve `Host` başlığı enjeksiyonuna karşı APP_URL sabitlemesini doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Parola sıfırlama e-postası üretirken `req.headers.host` kullanmak neden tehlikelidir?',
        answer:
          'Saldırgan isteğin `Host` başlığını kendi alan adıyla değiştirerek kurbanın e-postasına gizli sıfırlama tokenını taşıyan bağlantının `https://saldirgan.com/reset?token=...` şeklinde gitmesine sebep olabilir.',
      },
      {
        question: '4 veya 6 haneli tek kullanımlık doğrulama kodlarında yalnız IP bazlı hız sınırı neden yetersiz kalabilir?',
        answer:
          'Saldırgan dağıtık proxy IP’leri kullanarak binlerce farklı IP üzerinden tek bir kurban hesabı için deneme yapabilir; bu yüzden hız sınırı mutlaka **hem IP hem hedeflenen hesap/token ID** bazında uygulanmalı ve 5 yanlışta kod yakılmalıdır.',
      },
    ],
  },
  'webapp-04-oturum-erisim': {
    analogyTitle: 'Otel Kapısında Oda Kartını Alıp Başkasının Oda Numarasını Kapıya Okutmaya Çalışmak (IDOR)',
    analogyText:
      'Otel resepsiyonundan kendi adınıza geçerli bir oda kartı (Oturum / Session) almanız **Kimlik Doğrulamadır (AuthN)**. Ancak elinizdeki kartla koridordaki 402 numaralı odanın kapısını da açabiliyorsanız orada **Yetkilendirme / Erişim Kontrolü (AuthZ / IDOR)** tamamen bozulmuş demektir.',
    whyItMatters:
      'OWASP API Security Top 10 listesinin 1 numaralı zafiyeti BOLA/IDOR (Bozuk Nesne Düzeyinde Yetkilendirme) ve zayıf oturum yönetimidir; neredeyse her veri sızıntısında başrol oynar.',
    page1DeepTheory: [
      '**Oturum Yönetimi (Session Security)**: Rastgele, yüksek entropili (en az 128-bit CSPRNG) oturum kimliği üretilmeli ve çerez üçlü bayrakla sertleştirilmelidir: **`HttpOnly`** (JavaScript `document.cookie` ile okuyamaz — XSS çalmasını önler), **`Secure`** (yalnız HTTPS’te gönderilir) ve **`SameSite=Lax/Strict`** (CSRF korumasını güçlendirir). Ayrıca giriş yapıldığı an eski oturum ID yenilenmelidir (**Session Fixation** önleme). Çıkışta oturum sunucu tarafında da kesinlikle silinmelidir.',
      'JWT kullanılıyorsa `alg: none` ve zayıf HMAC sırları yasaklanmalı, kısa ömür (`15 dk`), token iptal listesi ve sunucu imzası doğrulaması sağlanmalıdır.',
      '**Erişim Kontrolü (AuthZ) & IDOR/BOLA**: Çoğu uygulama kullanıcının giriş yapıp yapmadığını (`if (!req.user)`) kontrol eder ama **“Bu kullanıcı gerçekten bu faturanın/profilin sahibi mi?”** sorusunu sormayı unutur (**IDOR / BOLA**). Güvenli tasarımda varsayılan kural **Deny by Default**, her sorguda `WHERE id = ? AND owner_id = currentUser.id` sahiplik kontrolü ve tahmin edilebilir sıralı ID (`101, 102`) yerine **UUIDv4 + sunucu sahiplik doğrulaması**dır.',
    ],
    page1SystemFlowSteps: [
      'Güvenli oturum başlangıcı: Giriş anında yeni rastgele session ID üretilir (`HttpOnly; Secure; SameSite=Lax`) ve JWT kullanılıyorsa güçlü algoritma doğrulanır.',
      'Merkezi AuthZ ara katmanı: İstek işlenmeden önce kullanıcının rolü (RBAC) ve istenen kaydın sahibi olup olmadığı (ABAC/Ownership) denetlenir.',
      'Oturum sonlandırma: Çıkışta veya parola değişiminde sunucu tarafındaki tüm aktif oturum ve refresh tokenlar geçersiz kılınır.',
    ],
    page2GlossaryRows: [
      {
        term: 'HttpOnly · Secure · SameSite',
        mechanismOrCommand: 'Set-Cookie Güvenlik Bayrakları',
        howItWorksPlain: 'Çerezin JS ile okunmasını (HttpOnly), şifresiz HTTP’de taşınmasını (Secure) ve yabancı siteden otomatik gönderimini (SameSite) kısıtlar.',
        defenseOrWarningNote: 'Tüm oturum çerezlerinde üçü birlikte bulunmalıdır.',
      },
      {
        term: 'Session Fixation & Logout',
        mechanismOrCommand: 'req.session.regenerate()',
        howItWorksPlain: 'Giriş sonrasında eski oturum kimliğini yenilemezseniz saldırganın önceden verdiği oturum ID yetkilendirilmiş olur.',
        defenseOrWarningNote: 'Login ve yetki değişiminde oturum ID mutlaka yenilenmelidir.',
      },
      {
        term: 'IDOR / BOLA (Nesne Yetki Açığı)',
        mechanismOrCommand: 'WHERE id = $1 AND user_id = $2',
        howItWorksPlain: 'URL veya JSON’daki `invoiceId=501` değerini `502` yaparak başka bir müşterinin verisini okuma/silme zafiyetidir.',
        defenseOrWarningNote: 'Yalnız UUID kullanmak yetmez; mutlaka sunucu tarafında `owner_id === req.user.id` kontrol edilmelidir.',
      },
      {
        term: 'Privilege Escalation (Dikey/Yatay)',
        mechanismOrCommand: 'Role & Ownership Doğrulama',
        howItWorksPlain: 'Yatayda başka normal kullanıcının verisine, dikeyde ise yönetici işlemlerine yetkisiz erişebilme açığıdır.',
        defenseOrWarningNote: 'Admin rotaları tek bir merkezi yetki middleware’i üzerinden korunmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Yetki Kontrolü Olmadan `/api/invoices/1045` Çekmek ve Çıkışta Silinmeyen Token',
      explanation:
        'Bir API sadece `verifyToken()` yapıp tokendaki kullanıcının bu faturanın sahibi olup olmadığını kontrol etmezse, herhangi bir kayıtlı üye tüm müşterilerin faturalarını sırayla indirebilir.',
      exampleScenario:
        'Kullanıcı çıkış (`Logout`) butonuna bastığında ön yüz sadece çerezi temizleyip sunucu oturumu/JWT’yi iptal etmezse çalınmış eski token süresince hâlâ çalışmaya devam eder.',
    },
    page2DefenseArchitecture: {
      title: 'Sahiplik Tabanlı Veri Sorgusu + Yenilenen Çerez + Sunucu Oturum İptali',
      explanation:
        'Her veri erişim katmanı mutlaka `currentUserId` filtresini zorlar; oturum ID login’de yenilenir ve çıkış/parola değişiminde sunucu tarafında silinir.',
      mitigationSummary:
        'HttpOnly/Secure/SameSite + Session Regenerate + sorguda owner_id kontrolü.',
    },
    page2HardeningChecklist: [
      'Tüm oturum çerezlerine `HttpOnly`, `Secure` ve `SameSite=Lax` (hassas işlemlerde `Strict`) bayraklarını ekle.',
      'Kullanıcı giriş yaptığında veya parola değiştirdiğinde mevcut oturum ID’sini mutlaka sıfırdan yenile; çıkışta sunucu kaydını sil.',
      'Her tekil kayıt okuma/güncelleme/silme API’sinde sorguya `AND owner_id = req.user.id` sahiplik kontrolünü ekle.',
      'Yönetici uç noktalarında (`POST /admin/*`) yalnız menüde gizlemekle yetinme; sunucu middleware’inde rolü kontrol et.',
    ],
    page3TerminalSummary:
      'Bu `curl` ve Express yetkilendirme örnekleri yanıt başlıklarında çerez bayraklarını (`HttpOnly/Secure/SameSite`) görmeyi ve güvenli sahiplik sorgu yapısını doğrular.',
    page3ExamAndInterviewQA: [
      {
        question: 'Sıralı sayısal ID (`1, 2, 3`) yerine tahmin edilemez `UUIDv4` kullanmak tek başına IDOR zafiyetini kapatır mı?',
        answer:
          'Hayır! UUID tahmin etmeyi zorlaştırsa da başka bir ekran, e-posta, referer veya logdan bir UUID sızdığında sunucu sahiplik kontrolü (`owner_id === req.user.id`) yapmıyorsa veri yine erişilebilir kalır.',
      },
      {
        question: 'Oturum çerezine `HttpOnly` koymak hangi saldırı zincirinin etkisini doğrudan azaltır?',
        answer:
          'Uygulamada bir XSS açığı çıksa bile saldırganın JavaScript içinden `document.cookie` okuyarak kullanıcının oturum çerezini doğrudan çalmasını engeller.',
      },
    ],
  },
  'webapp-05-veri-depolari-sqli': {
    analogyTitle: 'Boşluk Doldurma Formunda Kullanıcının Cümlesini Emir Saymak vs Kutu İçine Mühürlemek',
    analogyText:
      "Metin birleştirmeyle SQL yazmak (\"SELECT * FROM users WHERE name='\" + ad + \"'\"), formdaki boşluğa kişinin `' OR '1'='1` yazıp tüm kütüphane kartlarını masaya dökmesine izin vermektir. **Parametreli Sorgu (Prepared Statement)** ise kullanıcının yazdığını ayrı bir kutuya mühürler — ne yazarsa yazsın asla SQL komutuna dönüşemez.",
    whyItMatters:
      'SQL, NoSQL, XPath ve LDAP enjeksiyonları tek bir sorguda bütün kurumsal veritabanının boşaltılmasına ve kimlik doğrulamanın tamamen atlatılmasına yol açar.',
    page1DeepTheory: [
      '**SQL Enjeksiyonu (SQLi)** kullanıcı verisi ile SQL komutunun aynı metin dizesinde birleştirilmesiyle ortaya çıkar. Saldırgan **`UNION SELECT`** ile başka tablolardan veri çekebilir, **Error-Based** ile hata mesajlarından şema okuyabilir veya hiçbir şey ekranda dönmeyen **Blind (Boolean / Time-Based `SLEEP(5)`)** tekniklerle tek harf tek harf veri çıkarabilir.',
      'Aynı mantık diğer tüm veri depoları için de geçerlidir: MongoDB’de JSON operatör nesnesi geçirilmesi (**NoSQLi**), Active Directory kullanıcı aramalarında `*)(uid=*))` kaçışsız birleştirmesi (**LDAP Injection**) ve XML sorgularında **XPath Injection**.',
      '**Kesin ve Kalıcı Çözüm — Parametreli Sorgular (Prepared Statements)**: Sorgunun yapısı (`SELECT id, role FROM users WHERE email = ?`) veritabanına önceden derlenerek gönderilir; ardından parametre yalnızca **saf veri** olarak bağlanır. `ORDER BY` gibi parametre bağlanamayan sütun adlarında ise **sıkı beyaz liste (Allowlist)** sözlüğü (`const ALLOWED_SORTS = { date: "created_at", name: "full_name" }`) kullanılmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Yapı ve verinin ayrılması: SQL şablonu parametre yer tutucularıyla (`$1`, `?`, `@p`) derlenip gönderilir; girdi hiçbir zaman SQL grameriyle birleşmez.',
      'Dinamik alanlar için Allowlist: `ORDER BY` yönü ve sütun adı haritası kesin tanımlı sözlükten eşlenir.',
      'DB en az yetki ve hata gizleme: Uygulama hesabı yalnız gereken tablolara erişir ve DB hata ayrıntıları kullanıcıya basılmaz.',
    ],
    page2GlossaryRows: [
      {
        term: 'Prepared Statement / Bind Params',
        mechanismOrCommand: 'WHERE email = $1 · SqlParameter',
        howItWorksPlain: 'SQL kodunu ve kullanıcı verisini veri tabanı sürücüsüne iki ayrı kanaldan göndererek verinin komut olarak yorumlanmasını imkânsız kılar.',
        defenseOrWarningNote: 'ORM kullansanız bile `.raw()` veya string interpolasyonu yapıldığında SQLi geri döner.',
      },
      {
        term: 'Blind SQLi (Boolean & Time)',
        mechanismOrCommand: 'SLEEP(5) / Farklı Sayfa Yanıtı',
        howItWorksPlain: 'Veritabanı hatası ekrana basılmasa bile sayfanın geç cevap vermesi veya doğru/yanlış yanıtından bit bit veri çekilmesidir.',
        defenseOrWarningNote: 'Hata mesajlarını gizlemek SQLi’yi kapatmaz; tek çözüm parametreli sorgudur.',
      },
      {
        term: 'ORDER BY & Tablo Adı Allowlist',
        mechanismOrCommand: 'ALLOWED_COLS[input] ?? "id"',
        howItWorksPlain: 'Sütun ve tablo adları SQL’de bind parametresi olamadığı için güvenli değerler sözlüğünden seçilerek korunur.',
        defenseOrWarningNote: 'Tablo/sıralama sütununu doğrudan `req.query.sort` ile sorguya eklemek tehlikelidir.',
      },
      {
        term: 'LDAP & NoSQL Enjeksiyonu',
        mechanismOrCommand: 'ldapEscape · Zod String Zorunluluğu',
        howItWorksPlain: 'SQL dışında dizin servisleri (LDAP `*`) ve belge veritabanlarında (Mongo `$where`/`$ne`) oluşan enjeksiyon türleridir.',
        defenseOrWarningNote: 'LDAP girdileri RFC4515’e göre kaçışlanmalı, NoSQL girdileri katı ilkel tipe doğrulanmalıdır.',
      },
    ],
    page2AttackVector: {
      title: '`ORDER BY ${req.query.sort}` ve `UNION`-Sız Blind SQL Enjeksiyonu',
      explanation:
        'Geliştirici `WHERE` kısmında parametreli sorgu kullansa bile sayfalama için `ORDER BY ` + `req.query.sort` eklediğinde tüm tablo yine enjeksiyona açılır.',
      exampleScenario:
        'Bir e-ticaret sıralama kutusundaki dinamik alan birleştirmesi üzerinden zaman tabanlı Blind SQLi ile yönetici özetinin çekilmesi.',
    },
    page2DefenseArchitecture: {
      title: '%100 Prepared Statements + Dinamik Alan Allowlist + En Az Yetkili DB Rolü',
      explanation:
        'Tüm katmanlarda string birleştirme lint/SAST ile yasaklanır, dinamik sıralama sabit sözlüğe bağlanır ve DB rolü kısıtlanır.',
      mitigationSummary:
        'Prepared Statements + ORDER BY Allowlist + Zod tip kontrolü + minimum DB yetkisi.',
    },
    page2HardeningChecklist: [
      'Kod tabanındaki tüm SQL sorgularında (`.query()`, ORM raw kısımları dahil) yalnızca parametreli sorgu (`$1`, `?`) kullan.',
      '`ORDER BY` veya sütun seçimi gibi parametre bağlanamayan alanlarda yalnız sabit beyaz liste (Allowlist) eşleşmesi kullan.',
      'LDAP aramalarında özel karakterleri (`*`, `(`, `)`, `\\`, `NUL`) kaçışla; Mongo/NoSQL’de `$` ile başlayan operatör nesnelerini reddet.',
      'Veri tabanı hatalarını kullanıcıya kapat ve CI/CD’de Semgrep/SAST kuralıyla SQL string birleştirmeyi engelle.',
    ],
    page3TerminalSummary:
      'Bu SQL/Node/Python örnekleri string birleştirmenin neden savunmasız olduğunu ve `Prepared Statement` + `ORDER BY Allowlist` deseninin enjeksiyonu nasıl sıfırladığını yan yana gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: '“Girdideki tek tırnak (`\'`) ve `UNION` kelimesini temizliyorum, Prepared Statement’a gerek yok” düşüncesi neden yanlıştır?',
        answer:
          'Çünkü tamsayı parametrelerde tek tırnağa bile gerek olmadan enjeksiyon yapılabilir (`id=1 OR 1=1`), ayrıca `UnIoN`, yorum satırları (`/**/`) ve farklı karakter kodlamalarıyla kara liste temizleyicileri kolayca aşılır. Prepared Statement veriyi ayrıştırdığı için %100 korur.',
      },
      {
        question: 'SQLi kapatıldıktan sonra neden yine de veri tabanı kullanıcısına kısıtlı hak verilmelidir?',
        answer:
          'Derinlemesine savunma gereği: uygulamadaki unutulmuş bir üçüncü parti eklenti açığında dahi en az yetki (`App Role`) sistem dosyalarına veya diğer şemalara erişimi sınırlar.',
      },
    ],
  },
  'webapp-06-arka-uc-komut-ssrf': {
    analogyTitle: 'Garsonun Siparişi Mutfakta Tekil Malzeme Yerine Genel Mutfak Emri Olarak Okuması',
    analogyText:
      'Bir kullanıcıya dosya adı, URL veya araç argümanı sorduğunuzda bunu doğrudan işletim sistemi kabuğuna (`sh -c`), dosya sistemine (`../../etc/passwd`) veya iç ağ istemcisine (`169.254.169.254`) geçirirseniz arka uç sunucu sizin yerinize saldırganın uşağına dönüşür.',
    whyItMatters:
      'OS Komut Enjeksiyonu, Path Traversal, SSRF ve XXE zafiyetleri doğrudan uygulama sunucusunun dosya sistemine ve kurumsal iç ağa tam erişim sağlar.',
    page1DeepTheory: [
      '**OS Komut Enjeksiyonu**: Uygulama bir sistem aracını (ImageMagick, ffmpeg, git, ping) `exec("convert " + filename)` gibi kabuk yorumlayıcı üzerinden çalıştırdığında `;`, `|`, `&&`, `$(...)` metakarakterleri keyfi sunucu komutu yürütür. Çözüm kabuksuz argüman dizisi (`execFile("convert", [safeName])` / Python `subprocess.run(..., shell=False)`) ve katı karakter beyaz listesidir.',
      '**Path Traversal (Dizin Gezintisi)**: `GET /download?file=../../../../etc/passwd` isteğinde dosya adı doğrudan temel dizine eklendiğinde dışarı çıkılır. Çözüm kullanıcının girdisinden yalnızca saf dosya adını almak (`path.basename`) veya çözümlenmiş tam yolun (`path.resolve`) izinli klasör ön ekiyle (`resolved.startsWith(SAFE_DIR + path.sep)`) başladığını doğrulamaktır.',
      '**SSRF & XXE**: SSRF’te kullanıcıdan alınan URL ile sunucunun iç ağ (`127.0.0.1`, `10.0.0.0/8`, `169.254.169.254`) veya `file://` şemasına istek atması önlenmeli (DNS çözümleme sonrası IP doğrulaması + yönlendirme kapatma + IMDSv2); XXE’de ise XML ayrıştırıcısında harici varlıklar (DTD) kapatılmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Kabuksuz çalıştırma (`shell=False`): Harici araçlar asla `/bin/sh -c` ile değil argüman dizisi (`execFile`) ve güvenli dosya ID’leriyle çağrılır.',
      'Kanonik yol kilidi: `path.resolve` sonrası dosya yolunun izinli temel klasörün içinde kaldığı doğrulanır; sembolik linkler engellenir.',
      'Dış URL ve XML izolasyonu: SSRF için şema (`https:`) + alan adı beyaz listesi + çözümlenmiş özel IP reddi uygulanır; XML DTD kapatılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'OS Komut Enjeksiyonu',
        mechanismOrCommand: 'shell=False / execFile(cmd, [arg])',
        howItWorksPlain: 'Kullanıcı girdisinin işletim sistemi kabuğuna gönderilip metakarakterlerle ikinci bir komut çalıştırmasıdır.',
        defenseOrWarningNote: 'Mümkünse dış komut yerine dil içi kütüphane kullan; şartsa daima `shell=False` ve argüman dizisi kullan.',
      },
      {
        term: 'Path Traversal (`../`)',
        mechanismOrCommand: 'path.resolve() + startsWith(BASE)',
        howItWorksPlain: 'Dosya adı parametresiyle üst dizinlere çıkarak `/etc/shadow` veya `.env` dosyalarını okuma/üzerine yazma açığıdır.',
        defenseOrWarningNote: 'Sadece string içinden `"../"` silmek `....//` ile atlatılır; mutlaka `path.resolve` ile kök kontrolü yapılmalıdır.',
      },
      {
        term: 'SSRF (DNS Rebinding Dahil)',
        mechanismOrCommand: 'Allowlist + Çözümlenen IP Kontrolü',
        howItWorksPlain: 'Sunucuyu iç ağdaki yönetim panellerine veya bulut metadata servisine istek yapmaya zorlayan açıktır.',
        defenseOrWarningNote: 'HTTP Redirect (`302 -> 127.0.0.1`) takip edilmemeli ve DNS sonrası IP tekrar kontrol edilmelidir.',
      },
      {
        term: 'XXE (XML External Entity)',
        mechanismOrCommand: 'disallow-doctype-decl = true',
        howItWorksPlain: 'XML dosyası içine yazılan `<!ENTITY xxe SYSTEM "file:///...">` bildirimiyle sunucu dosyalarının okunmasıdır.',
        defenseOrWarningNote: 'JSON tercih edin; XML zorunluysa parser ayarlarında DTD tamamen kapatılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: '`replace("../", "")` ile Yarım Yamalak Path Kontrolü & Redirect Tabanlı SSRF',
      explanation:
        'Geliştirici dosya adından `../` metnini bir kez silerse saldırgan `....//....//` yazar ve silme sonrası yeniden `../` oluşur. SSRF’te ise dış domain kontrolü geçildikten sonra sunucunun `302 Found -> http://169.254.169.254/` yönlendirmesini takip etmesi tüm kilidi açar.',
      exampleScenario:
        'Avatar yükleme servisinde SVG dosyası yüklenip arka uca XML parserla okutularak XXE üzerinden sunucu `/etc/passwd` içeriğinin sızdırılması.',
    },
    page2DefenseArchitecture: {
      title: 'Kanonik Yol Doğrulama + `execFile` + Egress Proxy + DTD Kapalı XML',
      explanation:
        'Dosya indirmelerinde veri tabanındaki UUID üzerinden eşleştirme yapılır, sistem çağrılarında kabuk açılmaz ve sunucunun dış URL istekleri sıkı bir Egress proxy üzerinden yalnız özel olmayan IP’lere izin verir.',
      mitigationSummary:
        'UUID dosya eşleme + shell=False + redirect-kapalı SSRF filtresi + DTD kapatma.',
    },
    page2HardeningChecklist: [
      'Kodda `exec()`, `system()`, `os.system()` ve `shell=True` kullanımını yasakla; yerine dil içi API veya `execFile` kullan.',
      'Dosya indirme/yüklemede kullanıcının verdiği dosya adını disk yolu yapma; `path.resolve` kök doğrulaması veya rastgele UUID ad kullan.',
      'Dış URL çeken her serviste `https://` zorunlu tut, HTTP yönlendirmeyi kapat ve DNS çözümü sonrası özel/loopback IP’leri engelle.',
      'XML/SVG/DOCX işleyen ayrıştırıcılarda DTD ve External Entities özelliklerini devre dışı bırak.',
    ],
    page3TerminalSummary:
      'Bu TypeScript/Python güvenlik denetim örnekleri güvenli `path.resolve` kök sınırlandırmasını, `execFile` kullanımını ve özel IP engelleyen SSRF doğrulayıcısını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Path Traversal saldırısını önlemek için neden `filename.replace("../", "")` yaklaşımı güvensizdir?',
        answer:
          'Çünkü tek geçişli temizlemede `....//` metni ortadaki `../` silindikten sonra yeniden `../` oluşturur veya URL/Unicode kodlamalarıyla atlatılır. Güvenli yöntem `path.resolve` sonrası yolun hedef klasör ön ekiyle başlayıp başlamadığını kontrol etmektir.',
      },
      {
        question: 'SSRF kontrolünde neden yönlendirmeleri (HTTP 301/302 Redirect) takip etmek tehlikelidir?',
        answer:
          'Çünkü saldırgan kontrolü geçen meşru dış adresine istek attırıp, kendi sunucusundan `302 Location: http://127.0.0.1:8080/admin` yanıtı dönerek IP filtresini ikinci adımda atlatabilir.',
      },
    ],
  },
  'webapp-07-is-mantigi-bilgi-sizintisi': {
    analogyTitle: 'Aynı Hediye Kuponunu İki Kasada Aynı Anda Okutup Ücretsiz Alışveriş Yapmak',
    analogyText:
      'Otomatik güvenlik tarayıcıları “eksi `-5` adet ürün sepete eklenir mi?” ya da “aynı anda atılan iki paralel çekim isteği bakiyeyi eksiye düşürür mü?” (`Race Condition`) gibi insan kurallarına aykırı iş mantığı hatalarını anlayamaz; bunları yalnız mantıklı düşünme görür.',
    whyItMatters:
      'İş mantığı zafiyetleri (Business Logic Flaws) ve Race Condition hataları tek bir SQLi veya XSS olmadan doğrudan finansal kayba yol açar.',
    page1DeepTheory: [
      '**İş Mantığı Zafiyetleri** kod sözdiziminde değil, uygulamanın gerçek dünya kurallarını eksik modellemesinden doğar: Eksi ürün adediyle toplam tutarı düşürme, çok adımlı ödeme sihirbazında 2. adımı atlayıp doğrudan 3. onay adımını çağırma, tek kullanımlık indirim kuponunu ikinci hesapta veya ikinci kez kullanma.',
      '**Race Condition (Yarış Durumu / TOCTOU)**: “Önce bakiyeyi kontrol et (`SELECT balance`), sonra düş (`UPDATE`)” mantığında iki paralel istek milisaniyeler içinde aynı anda gelirse ikisi de bakiyeyi yeterli görüp iki kez para çekebilir. Çözüm veri tabanı düzeyinde **Atomik Güncelleme (`UPDATE wallets SET balance = balance - 100 WHERE id = ? AND balance >= 100`)** veya `SERIALIZABLE` işlem kilididir (`SELECT ... FOR UPDATE`).',
      '**Bilgi Sızıntısı Kontrolü**: Hata ayıklama mesajları, `X-Powered-By` başlıkları, zaman farkları ve yedek dosyalar kapatılmalı; kritik akışlarda durum makinesi (State Machine) adımları sunucuda zorlanmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Durum makinesi (State Machine): Çok adımlı ödeme/kayıt akışlarında bir adım sunucuda tamamlanmadan sonraki adıma geçilemez.',
      'Sınır ve atomiklik: Miktar/tutar alanları pozitif tamsayıya zorlanır; bakiye/stok/kupon düşümleri tek atomik SQL transaction kilidinde (`FOR UPDATE` veya koşullu `UPDATE`) yapılır.',
      'Bilgi hijyeni: Yanıtlardan sunucu versiyonu, iç IP ve hata yığın izi tamamen kaldırılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Race Condition (TOCTOU)',
        mechanismOrCommand: 'Atomik UPDATE / SELECT ... FOR UPDATE',
        howItWorksPlain: 'Kontrol ile kullanım arasındaki mikrosaniyelik boşlukta paralel isteklerle kupon/bakiye/stok sınırının aşılmasıdır.',
        defenseOrWarningNote: 'Uygulama kodunda `if (balance >= X)` yazmak yeterli değildir; kilit DB katmanında olmalıdır.',
      },
      {
        term: 'Adım Atlama (Workflow Bypass)',
        mechanismOrCommand: 'Sunucu Tarafı State Machine',
        howItWorksPlain: 'Ödeme onay sayfası yerine doğrudan sipariş tamamlama uç noktasını çağırarak ödeme adımını atlamaktır.',
        defenseOrWarningNote: 'Her işlem durumu sunucuda saklanıp geçiş kuralları zorlanmalıdır.',
      },
      {
        term: 'Negatif Miktar / Taşma',
        mechanismOrCommand: 'qty >= 1 && Number.isSafeInteger',
        howItWorksPlain: 'Sepete `-10` adet pahalı ürün ekleyerek toplam ödenecek tutarı sıfıra veya eksiye indirme mantık hatasıdır.',
        defenseOrWarningNote: 'Miktar ve fiyat alanları kesin alt/üst sınırla doğrulanmalıdır.',
      },
      {
        term: 'Bilgi Sızıntısı (Info Leak)',
        mechanismOrCommand: 'Genel Hata + Header Temizliği',
        howItWorksPlain: 'Hata mesajlarından veri tabanı tablo adlarını, kullanılan framework sürümünü veya dahili IP adreslerini sızdırmaktır.',
        defenseOrWarningNote: 'Hata kimliği (`requestId`) dönülüp teknik detay yalnız merkezi loga yazılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Paralel Bakiye Çekimi (Race Condition) ve Kupon Tekrar Kullanımı',
      explanation:
        'Bir cüzdan uygulamasında 100 TL varken aynı anda 5 paralel 100 TL çekme isteği (`Promise.all` / HTTP/2 single-packet) atıldığında işlem kilidi yoksa bakiye 500 TL çekim onaylayabilir.',
      exampleScenario:
        'Sipariş miktarına `-3` girilerek toplam sepet bedelinin düşürülmesi veya ödeme adımı atlanarak ücretsiz kargo/sipariş oluşturulması.',
    },
    page2DefenseArchitecture: {
      title: 'Atomik DB Koşullu Güncelleme + Idempotency Key + Durum Makinesi',
      explanation:
        'Tüm stok/bakiye düşümleri tek atomik SQL satır kilidi ve benzersiz `Idempotency-Key` ile yürütülür; çok adımlı formlar sunucuda durum makinesi doğrulamasından geçer.',
      mitigationSummary:
        'Atomik DB transaction + pozitif sayı sınırları + State Machine + temiz hatalar.',
    },
    page2HardeningChecklist: [
      'Bakiye, stok ve tek kullanımlık kupon düşümlerinde daima veritabanı `TRANSACTION` + `FOR UPDATE` veya koşullu atomik `UPDATE ... WHERE balance >= amount` kullan.',
      'Ödeme ve transfer isteklerinde mükerrer işlem riskine karşı `Idempotency-Key` ve benzersiz kısıt (`UNIQUE`) uygula.',
      'Miktar, tutar ve sayfalama alanlarında negatif ve aşırı büyük sayıları kesin şema doğrulamasıyla reddet.',
      'Çok adımlı iş akışlarında önceki adımın sunucuda `COMPLETED` olduğunu kontrol etmeden sonraki aşamaya izin verme.',
    ],
    page3TerminalSummary:
      'Bu SQL transaction ve TypeScript mantık örnekleri güvensiz okuma-sonra-yazma (`TOCTOU`) deseni ile atomik kilitlemeli güvenli deseni yan yana gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Klasik otomatik güvenlik tarayıcıları (DAST) iş mantığı açıklarını neden yakalayamaz?',
        answer:
          'Çünkü tarayıcı hangi işlemin iş dünyasında mantıksız olduğunu bilemez; örneğin bir hediye kuponunun iki kez uygulanması veya adım 2’nin atlanması teknik bir syntax hatası değil tasarım kuralı eksikliğidir.',
      },
      {
        question: 'Bakiye düşümünde `SELECT balance` ardından JavaScript içinde `if` kontrolü yapmak neden Race Condition doğurur?',
        answer:
          'İki eşzamanlı istek aynı milisaniyede `SELECT` çalıştırdığında ikisi de eski `100 TL` bakiyesini okur ve ikisi de `if` şartını geçip bakiyeyi iki kez düşer; kilit (`FOR UPDATE` / atomik `UPDATE`) veritabanında olmak zorundadır.',
      },
    ],
  },
  'webapp-08-istemci-xss-csrf-cors': {
    analogyTitle: 'Biri Tarayıcının İçine Gizli Mektup Sokuşturuyor (`XSS`), Diğeri İmzanı Kullanıp Kartla İşlem Yaptırıyor (`CSRF`)',
    analogyText:
      '**XSS**, sitenin kendi içine yabancı bir JavaScript sokup tarayıcıyı içeriden ele geçirmektir. **CSRF** ise açık kalan banka sekmenizin yanındaki sahte bir sitenin, tarayıcının otomatik gönderdiği çereze güvenerek sizin adınıza banka sunucusuna gizlice “havale yap” isteği attırmasıdır.',
    whyItMatters:
      'Kullanıcıyı doğrudan hedef alan istemci saldırıları (`XSS`, `CSRF`, `Clickjacking`, hatalı `CORS`) hem oturum çalmaya hem de yönetici yetkisiyle zararlı işlem tetiklemeye olanak tanır.',
    page1DeepTheory: [
      '**XSS (Cross-Site Scripting)** üç biçimde görülür: URL parametresinden o an dönen **Reflected XSS**, veri tabanına kaydedilip her ziyaretçide çalışan **Stored XSS** ve sunucuya gitmeden tarayıcı JS kodunda `innerHTML` ile tetiklenen **DOM XSS**. Savunması üç katmandır: Bağlamsal çıktı kodlama (React JSX otomatik escape eder; `dangerouslySetInnerHTML` ve `javascript:` linkleri yasaklanmalıdır), `HttpOnly` çerezler ve güçlü **Content Security Policy (CSP)**.',
      '**CSRF (Cross-Site Request Forgery)** tarayıcıların oturum çerezlerini başka siteden tetiklenen isteklere bile otomatik eklemesi özelliğini kullanır. Kesin çözümü **Anti-CSRF Token (Synchronizer Token)**, çerezde **`SameSite=Lax/Strict`** ve JSON API’lerde özel başlık zorunluluğudur.',
      '**Clickjacking** sitenizi görünmez `<iframe>` içine koyup kullanıcıya farkında olmadan “Hesabı Sil” butonuna tıklatmaktır; **`Content-Security-Policy: frame-ancestors \'none\'`** (ve `X-Frame-Options: DENY`) ile önlenir. **CORS** yapılandırmasında ise asla `Access-Control-Allow-Origin: *` (veya gelen `Origin`’i körü körüne yansıtma) ile `Allow-Credentials: true` birlikte verilmemelidir.',
    ],
    page1SystemFlowSteps: [
      'XSS kalkanı: Girdiler `innerHTML` yerine güvenli DOM (`textContent`/JSX) ile yazılır, URL’ler `https:` kontrolünden geçer ve CSP kısıtlanır.',
      'CSRF ve çerçeve koruması: Durum değiştiren formlar Anti-CSRF token + `SameSite=Lax/Strict` taşır; `frame-ancestors \'none\'` Clickjacking’i keser.',
      'Sıkı CORS politikası: Yalnız güvenilen sabit alan adları (Tam eşleşme) beyaz listeye alınır; wildcard + credentials yasaklanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Reflected / Stored / DOM XSS',
        mechanismOrCommand: 'textContent · JSX · CSP · DOMPurify',
        howItWorksPlain: 'Saldırgan betiğinin arama parametresi (Reflected), veritabanı (Stored) veya istemci JS (DOM) yoluyla kurban tarayıcıda çalışmasıdır.',
        defenseOrWarningNote: '`dangerouslySetInnerHTML` zorunluysa mutlaka DOMPurify ile temizle ve `javascript:` URI’ları engelle.',
      },
      {
        term: 'CSRF (Siteler Arası İstek Sahteciliği)',
        mechanismOrCommand: 'SameSite=Lax/Strict + Anti-CSRF Token',
        howItWorksPlain: 'Kullanıcı oturumu açıkken başka bir sekmedeki kötü sitenin tarayıcı üzerinden gizli form/istek göndermesidir.',
        defenseOrWarningNote: 'GET istekleri asla veri silme/değiştirme yapmamalıdır.',
      },
      {
        term: 'Clickjacking',
        mechanismOrCommand: 'CSP: frame-ancestors \'none\'',
        howItWorksPlain: 'Hedef siteyi şeffaf iframe içine gizleyip kullanıcının başka bir oyuna/butona tıklarken kritik onay vermesini sağlamaktır.',
        defenseOrWarningNote: 'Modern CSP `frame-ancestors` eski `X-Frame-Options`’tan daha esnek ve güçlüdür.',
      },
      {
        term: 'Hatalı CORS (Origin Yansıtma)',
        mechanismOrCommand: 'Katı Origin Allowlist Kontrolü',
        howItWorksPlain: 'Sunucunun gelen her `Origin` başlığını kopyalayıp `Allow-Credentials: true` dönmesiyle tüm sitelere özel API okuma izni vermesidir.',
        defenseOrWarningNote: 'Origin kontrolünde regex `includes("sirket.com")` hatasına düşmeyin (`sirket.com.evil.com` atlatır); tam eşleşme kullanın.',
      },
    ],
    page2AttackVector: {
      title: 'Gelen `Origin` Başlığını Körü Körüne Yansıtan CORS ve `javascript:` Profil Linki',
      explanation:
        'Bir API sunucusu CORS hatasını çözmek için `res.setHeader("Access-Control-Allow-Origin", req.headers.origin)` + `Credentials: true` yazarsa internetteki herhangi bir kötü site kullanıcının tüm özel API verilerini okuyabilir.',
      exampleScenario:
        'Kullanıcının web sitesi alanına `javascript:fetch(...)` yazmasına izin verilen profil kartına tıklayan yöneticinin oturumunun tetiklenmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Güvenli DOM + Sıkı CSP + SameSite/CSRF Token + Tam Eşleşmeli CORS',
      explanation:
        'Render katmanında raw HTML enjeksiyonu kapatılır, URL protokolleri `http/https` filtrelenir, durum değişimleri CSRF korumalı yapılır ve CORS yalnız sabit beyaz listeden döner.',
      mitigationSummary:
        'Safe JSX/textContent + CSP/frame-ancestors + Anti-CSRF + strict CORS allowlist.',
    },
    page2HardeningChecklist: [
      'React/JS kodlarında `innerHTML`, `dangerouslySetInnerHTML`, `document.write` ve `eval` kullanmaktan kaçın; zorunluysa DOMPurify kullan.',
      'Kullanıcı tarafından girilen linklerin `href` değerini render etmeden önce yalnız `https://` veya `http://` ile başladığını doğrula (`javascript:` yasakla).',
      'CORS ayarında asla gelen `Origin` başlığını koşulsuz yansıtma; sabit tam alan adı kümesinden (`Set.has(origin)`) kontrol et.',
      'Her yanıta `Content-Security-Policy` (`frame-ancestors \'none\'` dahil) ve oturum çerezlerine `SameSite=Lax/Strict` ekle.',
    ],
    page3TerminalSummary:
      'Bu `curl` ve Express/CSP örnekleri yanlış CORS yapılandırmasını tespit etmeyi, `frame-ancestors` Clickjacking kalkanını ve güvenli URL şema filtresini gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Bir uygulamada zaten Güçlü `XSS` koruması varsa yine de `CSRF` ve `Clickjacking` koruması gerekir mi?',
        answer:
          'Evet, çünkü CSRF ve Clickjacking hedef sitenin içinde kod çalıştırmaya (XSS’e) ihtiyaç duymadan tamamen dışarıdaki başka bir siteden tarayıcının çerez gönderme ve iframe açma özelliklerini kullanır.',
      },
      {
        question: 'CORS’ta `origin.endsWith("example.com")` kontrolü neden tek başına tehlikelidir?',
        answer:
          'Saldırgan `notexample.com` alan adını satın alıp istek attığında `endsWith("example.com")` doğru döner ve tüm yetkili verileri çalabilir; doğrusu ya kesin tam eşleşme (`=== "https://app.example.com"`) ya da `.example.com` nokta başlangıcı kontrolüdür.',
      },
    ],
  },
  'webapp-09-otomasyon-mimari-kaynak-kod': {
    analogyTitle: 'Manuel Ekspertiz Yerine Üretim Hattında Otomatik X-Ray ve Kaynak Kod Taraması',
    analogyText:
      'Her yeni sürümü tek tek elle tıklayıp denemek yüzlerce mühendisin hızına yetişemez. **SAST** kaynak kodu fabrika bandında tararken, **DAST** çalışan uygulamayı dışarıdan dener, **SCA** ise kullandığınız açık kaynak kütüphanelerin bozuk parçalarını yakalar.',
    whyItMatters:
      'DevSecOps yaklaşımında güvenlik son dakika denetimi değil; her Pull Request’te otomatik çalışan SAST, SCA, DAST ve mimari güvenlik incelemesidir.',
    page1DeepTheory: [
      'Uygulama güvenliği otomasyonu üç tamamlayıcı yöntem üzerine kurulur: **SAST (Static Application Security Testing)** kodu çalıştırmadan kaynak kodda SQL birleştirme, komut enjeksiyonu ve sabit anahtar arar (Semgrep, SonarQube, CodeQL); **DAST (Dynamic AST)** çalışan web sitesine istek atarak eksik başlıkları ve çalışma zamanı açıklarını bulur (OWASP ZAP); **SCA (Software Composition Analysis)** ise `package.json`/NuGet/pip bağımlılıklarındaki bilinen CVE zafiyetlerini yakalar (`npm audit`, Trivy, Dependabot).',
      '**Sunucu Mimarisi ve Segmentasyon**: Web uygulamasının önündeki ters vekil (Nginx/Cloudflare), uygulama sunucusu ve veritabanı katmanları birbirinden ayrı izole ağlarda yaşamalıdır; ortak paylaşımlı hostinglerde diğer kiracıların dosya okuma riski (Symlink/open_basedir) kapatılmalıdır.',
      '**Kaynak Kod İnceleme Metodolojisi (Source Code Review)**: En kritik açıklar daima “Source (kullanıcı girdisinin girdiği yer) -> Sink (tehlikeli fonksiyonun çağrıldığı nokta)” akışını izleyerek bulunur.',
    ],
    page1SystemFlowSteps: [
      'CI/CD güvenlik kapısı: Her Pull Request’te sırasıyla Sır Taraması (Gitleaks), SCA (`trivy`/`npm audit`) ve SAST (`semgrep`) otomatik koşar.',
      'Staging dinamik tarama: Derlenen sürüm test ortamına çıktığında OWASP ZAP baseline DAST taraması çalıştırılır.',
      'Mimari & Source-to-Sink inceleme: Kritik kimlik/ödeme modülleri manuel kod incelemesi ve mimari tehdit modellemesiyle onaylanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'SAST (Statik Kod Analizi)',
        mechanismOrCommand: 'Semgrep · CodeQL · ESLint Security',
        howItWorksPlain: 'Kaynak kodu çalıştırmadan AST (Soyut Sözdizimi Ağacı) üzerinde tehlikeli fonksiyon ve veri akışını tarar.',
        defenseOrWarningNote: 'Geliştiriciye daha kod birleştirilmeden IDE veya PR içinde anında uyarı verir.',
      },
      {
        term: 'DAST (Dinamik Test)',
        mechanismOrCommand: 'OWASP ZAP Baseline / Full Scan',
        howItWorksPlain: 'Çalışan uygulamaya dışarıdan gerçek HTTP istekleri göndererek güvenlik başlıklarını, çerezleri ve çalışma zamanı açıklarını test eder.',
        defenseOrWarningNote: 'Kimlik doğrulama arkası sayfaları da taraması için Auth Context ile çalıştırılmalıdır.',
      },
      {
        term: 'SCA (Bağımlılık Analizi)',
        mechanismOrCommand: 'npm audit · Trivy · Snyk',
        howItWorksPlain: 'Projedeki yüzlerce açık kaynak kütüphane ve konteyner imajında bilinen CVE açıklarını listeler.',
        defenseOrWarningNote: 'Lockfile (`package-lock.json`) mutlaka commit edilmeli ve güncellemeler otomasyona bağlanmalıdır.',
      },
      {
        term: 'Source-to-Sink Taint Analysis',
        mechanismOrCommand: 'Girdi Noktası -> Tehlikeli Çağrı',
        howItWorksPlain: 'Kullanıcı isteğinin (`req.body`) yol boyunca doğrulanmadan `sql.query` veya `eval` noktasına ulaşıp ulaşmadığını izler.',
        defenseOrWarningNote: 'Manuel güvenlik kod incelemesinin en etkili tekniğidir.',
      },
    ],
    page2AttackVector: {
      title: 'Kendi Kodun Temizken Eski Bir Açık Kaynak Paketten Gelen Kritik Zafiyet',
      explanation:
        'Uygulamanın kendi yazdığı kod satırları hatasız olsa bile 2 yıl önce yüklenmiş ve hiç güncellenmemiş bir XML/JWT/PDF npm veya pip kütüphanesi kritik RCE açığı barındırabilir.',
      exampleScenario:
        'CI/CD hattında SCA ve SAST kapısı olmayan bir ekibin kritik CVE içeren bir paketi fark etmeden aylarca canlıda çalıştırması.',
    },
    page2DefenseArchitecture: {
      title: 'DevSecOps CI Kapısı (Gitleaks + Semgrep + Trivy + ZAP) + Katmanlı Mimari',
      explanation:
        'Güvenlik araçları geliştirme hattına erken yerleştirilir (Shift-Left); kritik bulgu çıktığında sürüm otomatik durdurulur.',
      mitigationSummary:
        'Shift-Left DevSecOps: SAST + SCA + Gitleaks + Staging DAST.',
    },
    page2HardeningChecklist: [
      'GitHub Actions / GitLab CI içine **Gitleaks**, **Semgrep (SAST)** ve **Trivy / npm audit (SCA)** adımlarını ekle.',
      'Staging ortamında her büyük yayın öncesi OWASP ZAP ile otomatik DAST taraması çalıştır.',
      'Kaynak kod incelemesinde her `Source -> Sink` hattının doğrulama ve yetkilendirme katmanından geçtiğini kontrol et.',
      'Üretim web, uygulama ve veritabanı sunucularını ayrı ağ katmanlarına ayırıp konteynerleri `non-root` çalıştır.',
    ],
    page3TerminalSummary:
      'Bu DevSecOps komutları `npm audit`, konteyner/kod tarayıcı (`trivy` / `semgrep`) ve kaynak kodda tehlikeli `Source -> Sink` kalıplarını taramanın pratik yollarını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'SAST, DAST ve SCA araçları arasındaki temel farklar nelerdir, neden üçü birlikte kullanılır?',
        answer:
          'SAST yalnızca sizin kaynak kodunuzdaki mantığı çalıştırmadan inceler; DAST çalışan canlı/test uygulamanın gerçek HTTP davranışını ve başlıklarını test eder; SCA ise dışarıdan kullandığınız üçüncü parti paketlerin bilinen CVE açıklarını bulur. Birinin gördüğünü diğeri göremez.',
      },
      {
        question: 'Kaynak kod incelemesinde “Taint (Source-to-Sink) Analizi” neyi arar?',
        answer:
          'Güvenilmeyen bir dış girdinin (`Source`, ör. `req.params.id`) arada herhangi bir temizleme/parametreleme işleminden geçmeden doğrudan tehlikeli bir sisteme (`Sink`, ör. `exec()` veya ham SQL) ulaşıp ulaşmadığını izler.',
      },
    ],
  },
  'webapp-10-tam-metodoloji-kontrol': {
    analogyTitle: 'Pilotun Uçuş Öncesi 12 Maddelik Çift Kontrol Listesini Tek Tek İşaretlemesi',
    analogyText:
      'En tecrübeli pilot bile “ben bu uçağı ezbere biliyorum” deyip kontrol listesini atlamaz. **12 Adımlı Sıralı Web Güvenlik Metodolojisi**, haritalamadan iş mantığına, oturumdan sunucu yapılandırmasına kadar hiçbir kör nokta bırakmamanızı sağlayan mühendislik pusulasıdır.',
    whyItMatters:
      'Rastgele araç çalıştırmak tek tük hata bulur ama sistematik metodoloji uygulamanın tamamını güvence altına alır ve kurumsal uyumluluğu kanıtlar.',
    page1DeepTheory: [
      'OWASP WSTG (Web Security Testing Guide) ve *The Web Application Hacker’s Handbook* yaklaşımını birleştiren **12 Adımlı Sıralı Metodoloji**, keşiften kapanışa kadar her katmanı eksiksiz denetler: (1) İçerik & Yüzey Haritalama, (2) İstemci Verisi & JS İnceleme, (3) Kimlik Doğrulama (AuthN), (4) Oturum Yönetimi (Session/JWT), (5) Erişim Kontrolü (AuthZ/IDOR), (6) Enjeksiyonlar (SQL/NoSQL/LDAP).',
      'İkinci yarıda ise uygulama derinliğine inilir: (7) Arka Uç Komut/Dosya/SSRF/XXE, (8) İş Mantığı ve Race Condition, (9) Kullanıcıya Yönelik XSS/CSRF/CORS/Clickjacking, (10) Dosya Yükleme & Deserialization, (11) Sunucu/TLS/Bulut Yapılandırması ve (12) **Kanıtlı Raporlama & Yama Sonrası Re-Test**.',
      'Her adımın ardından yalnız “açık var” demek yetmez: Bulgunun kök nedeni mimari düzeyde çözülür, aynı hatanın kod tabanının diğer modüllerinde tekrarlanmaması için **ekip içi güvenli kod şablonu ve CI testi** eklenir.',
    ],
    page1SystemFlowSteps: [
      'Adım 1–6 (Kapı ve Veri Katmanı): Yüzey haritası, kimlik, oturum bayrakları, her uçta IDOR/BOLA kontrolü ve veri deposu enjeksiyon testleri tamamlanır.',
      'Adım 7–11 (Derin Mantık ve Altyapı): Arka uç komut/SSRF, yarış durumu, XSS/CSRF/CORS ve TLS/güvenlik başlıkları sırayla denetlenir.',
      'Adım 12 (Kalıcı İyileştirme): Kök neden yamaları, regresyon birim testleri ve Re-Test onayıyla denetim döngüsü kapatılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'OWASP WSTG & ASVS',
        mechanismOrCommand: 'Test Rehberi & Doğrulama Standardı',
        howItWorksPlain: 'WSTG web uygulamasının nasıl test edileceğini, ASVS ise geliştiricinin hangi güvenlik gereksinimlerini sağlaması gerektiğini tanımlar.',
        defenseOrWarningNote: 'Geliştirme ekibinin tasarım aşamasında ASVS Seviye 1–2 listesini benimsemesi en düşük maliyetli korumadır.',
      },
      {
        term: 'Regresyon Güvenlik Testi',
        mechanismOrCommand: 'Bir Kez Bulunan Açık Bir Daha Dönmez',
        howItWorksPlain: 'Kapatılan bir IDOR veya SQLi açığının sonraki aylarda yanlış bir kod değişikliğiyle geri gelmemesi için yazılan otomatik testtir.',
        defenseOrWarningNote: 'Her kritik güvenlik düzeltmesinin yanına mutlaka otomatik test eklenmelidir.',
      },
      {
        term: 'Dosya Yükleme Güvenliği',
        mechanismOrCommand: 'Magic Byte + S3/CDN Ayrı Alan Adı',
        howItWorksPlain: 'Kullanıcıların yüklediği dosyaların uzantı ve gerçek başlık baytlarını kontrol edip yürütülemez izole depoda saklamaktır.',
        defenseOrWarningNote: 'Yüklenen dosyalar asla uygulamanın çalıştığı sunucuda web kökünden doğrudan çalıştırılmamalıdır.',
      },
      {
        term: 'Re-Test Doğrulaması',
        mechanismOrCommand: 'Kapatma Kanıtı Döngüsü',
        howItWorksPlain: 'Geliştirici yamayı yayınladıktan sonra aynı senaryonun artık kesin olarak engellendiğinin yeniden denenerek onaylanmasıdır.',
        defenseOrWarningNote: 'Re-Test yapılmamış hiçbir güvenlik bulgusu kapatılmış sayılmaz.',
      },
    ],
    page2AttackVector: {
      title: 'Kapsamlı Kontrol Listesi Olmadığı İçin Tek Bir Katmana Odaklanıp Başka Açığı Kaçırmak',
      explanation:
        'Bir ekip sadece XSS ve SQLi’yi test edip uygulamayı canlıya aldığında, hiç bakılmayan dosya yükleme veya IDOR/CORS katmanı tüm korumayı tek başına boşa çıkarır.',
      exampleScenario:
        'Giriş ekranı kusursuz korunan bir portalda fatura PDF’i indirilirken Path Traversal veya başka üyenin faturasını görme (IDOR) açığının gözden kaçması.',
    },
    page2DefenseArchitecture: {
      title: '12 Adımlı Sıralı Metodoloji + OWASP ASVS + Otomatik Regresyon + Re-Test',
      explanation:
        'Sıralı 12 adım her büyük sürümde checklist ile doğrulanır, kritik işlevlere otomatik güvenlik testleri yazılır ve tüm bulgular Re-Test ile kapatılır.',
      mitigationSummary:
        '12 Adım OWASP kontrolü + izole dosya yükleme + regresyon testi + Re-Test.',
    },
    page2HardeningChecklist: [
      'Her yeni web/API projesini canlıya çıkarmadan önce 12 adımlı OWASP kontrol listesinin tamamından geçir.',
      'Kullanıcı dosya yüklemelerinde yalnız `Content-Type` başlığına değil gerçek dosya Magic Byte + boyut + antivirüs + ayrı CDN alan adına güven.',
      'Bulunan ve yamalanan her kritik açık için CI test paketine mutlaka bir güvenlik regresyon testi ekle.',
      'Tüm yamalar canlıya çıkmadan önce Re-Test yaparak açıklığın kesin kapandığını doğrula.',
    ],
    page3TerminalSummary:
      'Bu birleşik uçtan uca denetim betiği güvenlik başlıklarını, çerez bayraklarını, CORS sınırını ve `.git`/`.env` temizliğini tek seferde sınamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Sıralı bir web güvenlik denetimi yapmanın rastgele araç çalıştırmaktan ne üstünlüğü vardır?',
        answer:
          'Sıralı metodoloji önce uygulamanın tüm haritasını ve veri akışını anlamanızı sağlar, sonra her modülü atlamadan denetler; böylece otomatik tarayıcıların görmediği IDOR, iş mantığı ve Race Condition açıkları gözden kaçmaz.',
      },
      {
        question: 'Bir güvenlik bulgusu geliştirici tarafından kapatıldıktan sonra neden mutlaka **Re-Test** yapılmalıdır?',
        answer:
          'Çünkü geliştirici açığı yalnızca hatalı yolla (ör. zayıf kara liste ile) kapatmış veya benzer başka bir uç noktada unutmuş olabilir; Re-Test yamanın hem çalıştığını hem bypass edilemediğini kanıtlar.',
      },
    ],
  },
};
