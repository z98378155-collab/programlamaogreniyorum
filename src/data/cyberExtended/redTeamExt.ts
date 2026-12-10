import type { CyberModuleExtended } from './types';

export const RED_TEAM_EXTENDED: Record<string, CyberModuleExtended> = {
  'redteam-01-c2-altyapisi-ttd-ttm': {
    analogyTitle: 'Bina Güvenliğini Sınayan Gerçekçi Tatbikat Ekibi ve Kronometre Tutulan Alarm',
    analogyText:
      'Klasik sızma testi “binada kaç açık pencere var?” diye bakarken Red Team tatbikatı “gerçek bir ekip gizlice içeri girse güvenlik görevlileri kaç dakikada fark eder (`TTD`) ve kaç dakikada yakalar (`TTM`)?” sorusunu yanıtlar.',
    whyItMatters:
      'Modern savunma yalnızca açık sayısını azaltmayı değil, tespit süresini (Mean Time to Detect) dakikalara indirmeyi hedefler.',
    page1DeepTheory: [
      '**Red Team vs PTES Sızma Testi**: PTES sızma testi belirli bir hedef kapsamındaki tüm zafiyetleri bulmaya odaklanırken; Red Team operasyonu **Assumed Breach** (zaten bir noktanın ihlal edildiği varsayımıyla) gerçek tehdit aktörlerinin taktiklerini (MITRE ATT&CK) kullanarak kurumun Blue Team / SOC tespit ve müdahale kaslarını ölçer.',
      'Gerçekçi tatbikatlarda **Katmanlı C2 (Komuta Kontrol) Altyapısı** kurulur: Asıl yönetim sunucusu (Teamserver) internete doğrudan açılmaz; araya farklı alan adlarında **Redirector (Yönlendirici)** katmanları konur ve yalnızca belirli HTTP profil imzalarına (Malleable C2) yanıt verilir.',
      'Tatbikatın asıl başarısı ele geçirilen sistem sayısı değil, Blue Team’in **TTD (Time to Detect — Tespit Süresi)** ve **TTM (Time to Mitigate — Müdahale Süresi)** metriklerinin bir önceki tatbikata göre kısalmasıdır.',
    ],
    page1SystemFlowSteps: [
      'Assumed Breach başlangıcı: Belirlenen senaryo ve hedef bayraklar (Flag) doğrultusunda kontrollü ilk tutunma sağlanır.',
      'Katmanlı yönlendirme: Beacon trafiği Malleable profil üzerinden Redirector katmanına akar; anormal davranış SOC tarafında izlenir.',
      'TTD/TTM ölçümü: Blue Team’in alarm üretme ve makineyi izole etme dakikaları ölçülüp ortak iyileştirme (Purple Team) planı çıkarılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Assumed Breach Yaklaşımı',
        mechanismOrCommand: 'İçeriden Başlayan Tatbikat',
        howItWorksPlain: 'Dış sınırı aşmakla haftalar kaybetmek yerine standart bir çalışan bilgisayarına sızılmış gibi varsayıp iç ağ savunmasını ölçer.',
        defenseOrWarningNote: 'Yanal hareketi ve Active Directory savunmasını sınamanın en gerçekçi yoludur.',
      },
      {
        term: 'Redirector & Teamserver',
        mechanismOrCommand: 'Apache/Nginx Reverse Proxy C2',
        howItWorksPlain: 'Dış taramalarda masum görünen ön yönlendiricinin arkasında asıl operasyon sunucusunu saklama mimarisidir.',
        defenseOrWarningNote: 'Blue Team giden beaconing periyotlarını (Jitter) ve TLS JA3/JARM izlerini aramalıdır.',
      },
      {
        term: 'TTD & TTM Metrikleri',
        mechanismOrCommand: 'Tespit & Müdahale Süreleri',
        howItWorksPlain: 'İlk şüpheli eylemden alarm oluşmasına kadar geçen süre (TTD) ile tehdidin ağdan kesilmesine kadar geçen süredir (TTM).',
        defenseOrWarningNote: 'Amaç ikisini de günlerden dakikalara çekmektir.',
      },
      {
        term: 'Purple Team Döngüsü',
        mechanismOrCommand: 'Saldırı + Tespit Ortak Çalışması',
        howItWorksPlain: 'Red ve Blue ekiplerinin yan yana oturup her tekniğin SIEM’de hangi logu ürettiğini canlı doğrulamasıdır.',
        defenseOrWarningNote: 'Tatbikat değerini iki katına çıkaran en verimli modeldir.',
      },
    ],
    page2AttackVector: {
      title: 'Şirketin Çevre Güvenliğine Güvenip İç Ağda Kör Kalması',
      explanation:
        'Bir kurum dış güvenlik duvarı ve WAF kurduktan sonra iç ağda hiç tatbikat yapmazsa, tek bir çalışanın açtığı oltalama belgesi haftalarca fark edilmeden dolaşır.',
      exampleScenario:
        'İç ağda periyodik HTTPS beacon gönderen test aracının 10 gün boyunca SOC’ta tek bir alarm üretmemesi.',
    },
    page2DefenseArchitecture: {
      title: 'Purple Team Tatbikatı + Giden Ağ Anomali & Beaconing Tespiti',
      explanation:
        'Proxy ve firewall giden TLS parmak izlerini (JA3), yeni kayıtlı alan adlarını ve düzenli aralıklarla dışarı vuran periyodik beacon akışlarını işaretler.',
      mitigationSummary:
        'Egress TLS inceleme + Jitter/Beacon analitiği + Purple Team TTD/TTM takibi.',
    },
    page2HardeningChecklist: [
      'Güvenlik testlerine yalnız dış tarama değil yılda en az bir Assumed Breach / Purple Team tatbikatı ekle.',
      'Her saldırı simülasyonu tekniği için TTD (tespit) ve TTM (müdahale) dakikalarını ölçüp iyileştir.',
      'Giden web trafiğinde (Egress) kategorisiz yeni domainlere erişimi ve düzenli periyodik bağlantıları izle.',
      'C2 testlerinde yalnızca izinli sözleşmeli alan adları ve temiz Redirector izole altyapısı kullan.',
    ],
    page3TerminalSummary:
      'Bu denetim örnekleri giden ağ bağlantılarında periyodik beacon şablonlarını taramayı ve TTD/TTM tatbikat metrik kayıtlarını doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Red Team tatbikatı ile klasik bir Sızma Testi (Pentest) arasındaki temel amaç farkı nedir?',
        answer:
          'Pentest kapsam içindeki tüm güvenlik açıklarını bulmayı hedeflerken; Red Team gerçekçi bir saldırı senaryosuyla kurumun tespit (Blue Team), alarm ve müdahale hızını (TTD/TTM) ölçer.',
      },
      {
        question: 'Mavi Ekip (Blue Team) dışarıya giden gizli bir C2 iletişimini nasıl tespit edebilir?',
        answer:
          'Düzenli aralıklarla tekrarlanan bağlantı sürelerini (Beacon/Jitter analizi), nadir TLS parmak izlerini (JA3) ve yeni/kategorisiz alan adlarına yapılan DNS sorgularını korele ederek.',
      },
    ],
  },
  'redteam-02-surekli-kesif-bulut-sirlari': {
    analogyTitle: 'Balkon Kapısını Her Gece Kilitleyip Ev Anahtarını İnternetteki Fotoğrafta Unutmak',
    analogyText:
      'Kurumlar ana web sitesini sıkıca korurken geliştiricilerin bulutta bıraktığı halka açık bir S3 kovası (`s3.amazonaws.com`), silinmiş bir alt alan adının eski CNAME kaydı (`Subdomain Takeover`) veya GitHub geçmişine (`git log`) karışmış bir API anahtarı tüm kaleyi arka bahçeden açar.',
    whyItMatters:
      'Modern bulut ortamlarında saldırı yüzeyi her hafta yeni alt alan adları, konteynerler ve kod commitleriyle değiştiği için tek seferlik yıllık keşif artık yetersizdir.',
    page1DeepTheory: [
      '**Sürekli Dış Saldırı Yüzeyi Keşfi (ASM)** hafta hafta yeni açılan portları ve alt alan adlarını takip eder; örneğin `ndiff` dün açık olmayan yeni bir portun bugün açıldığını otomatik bildirir. `Sublist3r` veya sertifika şeffaflığı loglarıyla bulunan eski alt alan adları dikkatle incelenmelidir.',
      '**Subdomain Takeover (Alt Alan Adı Devralma)** klasik ama yıkıcı bir bulut hatasıdır: Şirket `kampanya.sirket.com` için `CNAME -> eski-saas.herokuapp.com` DNS kaydı bırakıp bulut tarafındaki uygulamayı silerse, herhangi biri aynı isimle yeni bulut uygulaması açıp şirketin resmi alt alan adını ele geçirebilir.',
      '**Bulut S3/Blob ACL ve GitHub Sır Sızıntısı** ise gizli verinin kapısıdır: `TruffleHog` veya `Gitleaks` gibi araçlar yalnızca son commit’e değil tüm Git commit geçmişine bakarak silindiği sanılan `.env`, AWS/GCP anahtarı ve veritabanı şifrelerini bulur.',
    ],
    page1SystemFlowSteps: [
      'Sürekli tarama ve fark analizi: Haftalık DNS/Nmap çıktıları `ndiff` ile kıyaslanıp yeni açılan servisler hemen incelenir.',
      'Asılı DNS (Dangling CNAME) kontrolü: Hedefi artık var olmayan bulut kaynaklarına bakan tüm alt alan adlarının DNS kayıtları temizlenir.',
      'Git geçmişi ve S3 kilitleri: `gitleaks`/`trufflehog` ile commit öncesi (Pre-Commit) anahtar engellemesi ve S3 `Block Public Access` açılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'ndiff (Zaman Bazlı Port Farkı)',
        mechanismOrCommand: 'ndiff tarama_dun.xml tarama_bugun.xml',
        howItWorksPlain: 'İki farklı güne ait ağ tarama çıktısını kıyaslayarak yalnızca yeni eklenen veya değişen açık portları raporlar.',
        defenseOrWarningNote: 'Geliştiricilerin test amaçlı dışarı açtığı unutulmuş portları aynı gün yakalar.',
      },
      {
        term: 'Subdomain Takeover',
        mechanismOrCommand: 'Dangling CNAME Kaydı',
        howItWorksPlain: 'Silinmiş bir S3 kovasına, GitHub Pages veya PaaS uygulamasına hâlâ işaret eden aktif DNS CNAME kaydının başkası tarafından sahiplenilmesidir.',
        defenseOrWarningNote: 'Bulut kaynağı silinmeden önce mutlaka DNS CNAME kaydı kaldırılmalıdır.',
      },
      {
        term: 'S3 / Object Storage ACL',
        mechanismOrCommand: 'Block All Public Access',
        howItWorksPlain: 'Bulut depolama kovalarının yanlışlıkla herkese listelenebilir veya yazılabilir (Public Read/Write) bırakılmasıdır.',
        defenseOrWarningNote: 'Hesap düzeyinde “Block Public Access” varsayılan kilit olmalıdır.',
      },
      {
        term: 'Git Geçmişi Sır Avcılığı',
        mechanismOrCommand: 'TruffleHog / Gitleaks',
        howItWorksPlain: 'Sonradan silinse bile `.git` geçmişinde kalmış gizli API anahtarlarını ve özel sertifikaları tarar.',
        defenseOrWarningNote: 'Git geçmişine düşmüş her anahtar silinmiş olsa bile hemen iptal (Revoke/Rotate) edilmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'Silinen SaaS Alan Adına İşaret Eden CNAME ve Git Commitindeki AWS Anahtarı',
      explanation:
        'Bir geliştirici yanlışlıkla AWS Secret Key’i commit edip bir sonraki commit’te siler; ancak `.git` tarihçesinde anahtar ömür boyu yaşamaya devam eder ve botlar saniyeler içinde bulur.',
      exampleScenario:
        'Terk edilmiş `dev-promo.kurum.com` CNAME kaydının saldırgan tarafından devralınıp kurumun kendi alan adı altında oltalama sayfası açılması.',
    },
    page2DefenseArchitecture: {
      title: 'Pre-Commit Sır Engelleme + Hesap Çapı S3 Kilidi + Haftalık `ndiff` ASM',
      explanation:
        'Gitleaks CI/CD ve yerel git hook’larında anahtarların depoya girmesini daha ilk anda durdurur; bulut hesaplarında açık kova politikası yasaklanır ve asılı DNS kayıtları taranır.',
      mitigationSummary:
        'Pre-commit gitleaks + S3 Block Public Access + asılı CNAME temizliği + ndiff.',
    },
    page2HardeningChecklist: [
      'Git depolarında `gitleaks` veya GitHub Secret Scanning aktif et; geçmişe sızmış tüm anahtarları hemen döndür (Rotate).',
      'Bulut depolama hesaplarında (AWS S3, GCP GCS, Azure Blob) “Block Public Access” politikasını hesap genelinde aç.',
      'DNS bölgelerindeki tüm CNAME kayıtlarını tarayarak NXDOMAIN veya sahipsiz PaaS servisine bakanları hemen sil.',
      'Haftalık otomatik yüzey taramalarını `ndiff` ile kıyaslayıp beklenmedik port açılışlarını ekibe bildir.',
    ],
    page3TerminalSummary:
      'Bu komutlar iki tarama arasındaki port değişimlerini `ndiff` ile yakalamayı, yerel Git deposunda unutulmuş sırları taramayı ve DNS CNAME durumunu doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Yanlışlıkla Git’e yüklenen bir API anahtarını yeni bir commit ile silmek neden yeterli değildir?',
        answer:
          'Çünkü Git sürüm geçmişini saklar; `git log -p` veya TruffleHog/Gitleaks geçmişteki o ilk commit’ten anahtarı kolayca geri okur. Anahtar mutlaka sağlayıcıdan iptal edilip yenilenmelidir.',
      },
      {
        question: 'Subdomain Takeover zafiyetinden korunmanın kesin kuralı nedir?',
        answer:
          'Bir bulut hizmeti (S3, Heroku, Vercel, Azure) kapatılmadan önce veya kapatılırken mutlaka ona işaret eden DNS A/CNAME kaydı silinmelidir.',
      },
    ],
  },
  'redteam-03-modern-web-nodejs-api': {
    analogyTitle: 'JSON Sipariş Formuyla Sistemin Mutfağına Doğrudan Kod Enjekte Etmek',
    analogyText:
      'Eski web uygulamaları yalnızca düz metin formlar alırken modern Node.js ve API mimarileri doğrudan karmaşık JSON nesneleri ve şablon motorları (SSTI) işler; gelen nesnenin tipi doğrulanmazsa `$gt` gibi NoSQL operatörleri veya sunucu şablonları mutfakta komut çalıştırır.',
    whyItMatters:
      'Modern SPA + Node.js/API uygulamalarında klasik SQLi dışında NoSQLi, SSTI, Deserialization, SSRF ve XXE zafiyetleri doğrudan tam sunucu ele geçirmeye yol açar.',
    page1DeepTheory: [
      'Modern web yığınlarında (Node.js/Express, MongoDB, şablon motorları, PDF/XML üreticiler) beş tehlikeli zafiyet sınıfı öne çıkar: **Bağlamsal XSS** (HTML gövdesi, öznitelik veya `javascript:` URI bağlamına göre doğru kaçış yapılmaması), **NoSQL Enjeksiyonu** (JSON içinde string beklenen yere `{"$ne": null}` veya `{"$gt": ""}` nesnesi yollanması) ve **Güvensiz Serileştirme/Deserialization** (`node-serialize` veya `eval` ile nesne yüklenirken kod çalıştırma).',
      '**SSTI (Server-Side Template Injection)** kullanıcı girdisinin şablon motoruna (Handlebars/EJS/Pug/Jinja2) doğrudan şablon metni olarak verilmesidir (`{{7*7}}` yerine sistem nesnelerine tırmanıp RCE elde etmek).',
      '**SSRF (Server-Side Request Forgery)** ise sunucunun kullanıcının verdiği URL’ye kendi ağından istek atmasıdır (`http://169.254.169.254/latest/meta-data/` bulut meta verisi veya iç ağ taraması). **XXE** de XML ayrıştırıcısında harici varlık çözümlemesinin kapatılmamasından doğar.',
    ],
    page1SystemFlowSteps: [
      'Katı şema doğrulama (Zod/Joi): API gövdesinden gelen her alan yalnızca beklenen ilkel tipe (`string`, `number`) zorlanır; nesne (`$gt`) reddedilir.',
      'Bağlamsal çıktı ve şablon kilidi: Kullanıcı metinleri hiçbir zaman ham şablon dizgesine gömülmez; `eval`/`unserialize` yasaklanır.',
      'Giden istek & XML kilidi: Sunucunun dış URL çektiği yerlerde iç IP aralıkları (127.0.0.1, 169.254.x.x, 10.x) engellenir (IMDSv2) ve XML DTD kapatılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'NoSQL Injection ($ne / $gt)',
        mechanismOrCommand: 'req.body İçinde Nesne Enjeksiyonu',
        howItWorksPlain: 'MongoDB API’sine parola yerine JSON operatör nesnesi (`{"$ne":""}`) göndererek kimlik doğrulamayı atlatmaktır.',
        defenseOrWarningNote: 'Girdi Zod/Joi ile `z.string()` doğrulamasından geçirilmeli ve `mongo-sanitize` uygulanmalıdır.',
      },
      {
        term: 'SSTI (Şablon Enjeksiyonu)',
        mechanismOrCommand: 'Kullanıcı Verisi != Şablon Kodu',
        howItWorksPlain: 'E-posta veya sayfa şablonu derlenirken kullanıcının metnini veri yerine çalıştırılabilir şablon kodu gibi işleme hatasıdır.',
        defenseOrWarningNote: 'Kullanıcı girdisini daima şablonun içine parametre/context nesnesi olarak geçir.',
      },
      {
        term: 'SSRF (Bulut Metadata Hedefi)',
        mechanismOrCommand: '169.254.169.254 · IMDSv2',
        howItWorksPlain: 'Sunucunun profil resmi veya önizleme indirirken saldırganın verdiği dahili bulut metadata/iç ağ IP’sine istek atmasıdır.',
        defenseOrWarningNote: 'DNS çözümlemesi sonrası özel/link-local IP’leri blokla ve bulutta IMDSv2 zorunlu kıl.',
      },
      {
        term: 'XXE (XML Harici Varlık)',
        mechanismOrCommand: 'DOCTYPE / External Entity',
        howItWorksPlain: 'XML yüklemelerinde (SVG, DOCX, SOAP) tanımlanan harici varlık üzerinden sunucu dosyalarının okunmasıdır.',
        defenseOrWarningNote: 'XML ayrıştırıcıda DTD ve harici varlık çözümlemeyi tamamen kapat.',
      },
    ],
    page2AttackVector: {
      title: 'PDF Ön İzleme URL’si Üzerinden SSRF ile Bulut IAM Anahtarı Çalma',
      explanation:
        'Bir fatura veya avatar yükleme servisi verilen URL’yi doğrulamadan `fetch(req.body.url)` yaparsa saldırgan `http://169.254.169.254/...` yazarak sunucunun bulut rol anahtarını okuyabilir.',
      exampleScenario:
        'Express uygulamasında `req.body.password` string sanıldığı için JSON ile `{"$gt": ""}` gönderen saldırganın ilk yönetici hesabıyla şifresiz giriş yapması.',
    },
    page2DefenseArchitecture: {
      title: 'Zod Tip Zorunluluğu + IMDSv2 + İç IP SSRF Filtresi + Güvenli Şablon',
      explanation:
        'Tüm API uçlarında Zod şeması ile ilkel tip zorlanır, XML/DTD kapatılır, URL indirmeleri izinli alan adı listesi ve IMDSv2 ile güvenceye alınır.',
      mitigationSummary:
        'Zod katı tip doğrulama + IMDSv2 + SSRF özel IP engeli + XML DTD kapatma.',
    },
    page2HardeningChecklist: [
      'Node.js / Express API’lerinde tüm `req.body` ve `req.query` girdilerini Zod/Joi ile katı tip (`string` vb.) olarak doğrula.',
      'Asla `JSON` dışı `node-serialize` / `eval` / `Function()` ile güvenilmeyen veri çalıştırma.',
      'Kullanıcı URL’si alan servislerde özel IP bloklarını (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`) engelle ve AWS IMDSv2 aç.',
      'SVG/DOCX/XML işleyen her kütüphanede `DOCTYPE` ve `External Entity` çözümlemesini kapat.',
    ],
    page3TerminalSummary:
      'Bu uygulama adımları NoSQL tip enjeksiyonunun Zod ile nasıl engellendiğini ve SSRF/IMDSv2 meta veri korumasının nasıl test edildiğini gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Express.js + MongoDB’de `{"password": {"$ne": null}}` gönderildiğinde login neden atlatılabilir?',
        answer:
          'Çünkü geliştirici `req.body.password` değerinin mutlaka `string` olduğunu kontrol etmezse Express JSON parser bunu doğrudan bir MongoDB sorgu operatörü nesnesi olarak Mongo’ya iletir.',
      },
      {
        question: 'AWS IMDSv2, klasik SSRF saldırılarına karşı neden etkili bir korumadır?',
        answer:
          'Çünkü IMDSv2 metadata okumak için önce `PUT` isteği ve özel bir başlık (`X-aws-ec2-metadata-token-ttl-seconds`) ile oturum jetonu ister; basit `GET` tabanlı SSRF açıkları bu adımı aşamaz.',
      },
    ],
  },
  'redteam-04-kurumsal-ag-active-directory': {
    analogyTitle: 'Ofiste Herkesin “Kargo Kimde?” Diye Bağırdığı Açık Koridorda Yabancının “Bende” Demesi',
    analogyText:
      'Windows ağlarında DNS cevap veremediğinde bilgisayar “bu sunucu nerede?” diye etrafa bağırır (**LLMNR / NBT-NS**). Koridordaki kötü niyetli biri hemen “o benim, kimliğini bana ver” derse çalışanların NTLMv2 parolaları anında toplanır.',
    whyItMatters:
      'Kurumsal şirketlerin %90’ı Active Directory üzerinde döner; tek bir zayıf AD ayarı (`LLMNR`, `Password Spraying`, aynı yerel yönetici parolası) tüm şirketin dakikalar içinde düşmesine yol açar.',
    page1DeepTheory: [
      'Kurumsal ağda ilk tutunma çoğunlukla **Password Spraying** (tek hesabı kilitlemek yerine tüm kullanıcılara 1-2 yaygın mevsim/şirket parolası denemek) veya yerel ağ zehirlenmesi olan **LLMNR / NBT-NS / mDNS Spoofing** üzerinden gerçekleşir. Bir kullanıcı yanlış yazılmış bir ağ paylaşımına (`\\\\dosya-sunucu\\...`) tıkladığında Windows yayın yapar ve saldırgan (`Responder` vb.) NTLMv2 özetini yakalar.',
      'İçeri girildikten sonra **Yerel Yetki Yükseltme (Privesc)** taranır: Windows’ta yanlış izinli servis yolları (`Unquoted Service Path`), servis hesabı tokenları (`SeImpersonate`), düz metin bırakılan `Unattend.xml` kurulum dosyaları; Linux’ta ise gereksiz `sudo -l` hakları, SUID ikilileri ve yazılabilir cron betikleri en hızlı tırmanma noktalarıdır.',
      'Bu katmanın kesin savunması üç sütuna dayanır: GPO ile **LLMNR ve NetBIOS tamamen kapatılır**, tüm makinelerde ortak yerel yönetici şifresi yerine her makineye ayrı otomatik değişen **Windows LAPS** kurulur ve **En Az Yetki + MFA’lı Passwordless/Uzun Parola Politikası** uygulanır.',
    ],
    page1SystemFlowSteps: [
      'Yayın protokollerini kapatma: GPO üzerinden `Turn off multicast name resolution (LLMNR)` açılır ve NetBIOS over TCP/IP kapatılır.',
      'Benzersiz yerel yönetici (LAPS): Her iş istasyonunun yerel `Administrator` parolası Windows LAPS tarafından farklı ve otomatik yenilenir yapılır.',
      'Sertleştirilmiş servis ve sudo denetimi: Unquoted service paths temizlenir, `sudo -l` ve SUID izinleri minimuma indirilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'LLMNR / NBT-NS Zehirlenmesi',
        mechanismOrCommand: 'GPO: Turn off Multicast Name Res.',
        howItWorksPlain: 'DNS çözümleyemeyince yerel ağda broadcast sorusu soran Windows makinelerine sahte yanıt verip NTLMv2 hash toplamaktır.',
        defenseOrWarningNote: 'GPO ile LLMNR/NBT-NS ve mümkünse SMB Signing zorunlu tutulmalıdır.',
      },
      {
        term: 'Password Spraying',
        mechanismOrCommand: 'Çok Hesap · Az Deneme',
        howItWorksPlain: 'Hesap kilitleme eşiğini tetiklememek için binlerce kullanıcıya sadece 1 veya 2 tahmin edilen yaygın parolayı denemektir.',
        defenseOrWarningNote: 'Sızdırılmış/yaygın parola kara listesi (AD Password Protection) ve MFA zorunludur.',
      },
      {
        term: 'Windows LAPS',
        mechanismOrCommand: 'Benzersiz Yerel Admin Parolası',
        howItWorksPlain: 'Her bilgisayarın yerel yönetici parolasını birbirinden bağımsız belirleyip güvenli biçimde AD/Entra ID’de saklar ve döndürür.',
        defenseOrWarningNote: 'Aynı imajla kurulan makineler arası “Pass-the-Hash” yanal hareketini tamamen keser.',
      },
      {
        term: 'Unquoted Service Path & sudo -l',
        mechanismOrCommand: 'Windows & Linux Privesc Vektörü',
        howItWorksPlain: 'Boşluk içeren tırnaksız Windows servis yolları veya kısıtlanmamış `sudo` kuralları üzerinden SYSTEM/root alma hatasıdır.',
        defenseOrWarningNote: 'Servis yolları tırnak (`"..."`) içine alınmalı ve `sudo` yalnız tam güvenli yola verilmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'Aynı Yerel Admin Parolası + LLMNR ile Tüm Ofis Bilgisayarlarına Sıçrama',
      explanation:
        'Şirkette tüm bilgisayarlar aynı imajdan kurulup yerel yönetici şifresi aynı bırakıldıysa, tek bir bilgisayarı ele geçiren saldırgan o tek şifreyle diğer yüzlerce makineye rahatça geçer.',
      exampleScenario:
        'Bir çalışanın yanlış yazdığı paylaşım yoluna ağda yanıt veren sahte cihazın NTLMv2 hash yakalayıp zayıf parolayı kırarak tüm ağda LAPS yokluğundan yanal hareket yapması.',
    },
    page2DefenseArchitecture: {
      title: 'LLMNR/NBT-NS Kapalı + SMB Signing + Windows LAPS + Parola Kara Listesi',
      explanation:
        'Ağ içi sahtecilik protokolleri GPO’dan kapatılır, SMB imzalama açılır (Relay engeli) ve LAPS ile tek makinedeki erişimin diğer makineleri açması imkânsızlaştırılır.',
      mitigationSummary:
        'LLMNR/NBT-NS kapalı + SMB Signing + LAPS + MFA + yaygın parola yasağı.',
    },
    page2HardeningChecklist: [
      'Active Directory GPO ile tüm cihazlarda **LLMNR**, **NetBIOS over TCP/IP** ve **mDNS** yanıtlarını kapat.',
      'Tüm sunucu ve istemcilerde **SMB Signing** zorunlu kıl ve NTLMv1’i tamamen yasakla.',
      'Tüm iş istasyonlarına ve üye sunuculara **Windows LAPS** kurarak ortak yerel yönetici parolası riskini sıfırla.',
      'Linux ve Windows uç noktalarında `sudo` haklarını, SUID ikililerini ve tırnaksız servis yollarını düzenli denetle.',
    ],
    page3TerminalSummary:
      'Bu denetim komutları Linux üzerinde `sudo`/SUID yetki yükseltme yüzeyini, Windows ağında ise SMB Signing ve LLMNR politikalarını kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Klasik Brute-Force yerine Password Spraying saldırısı neden güvenlik alarmlarını kolayca atlatabilir?',
        answer:
          'Çünkü klasik brute-force tek bir hesaba yüzlerce parola deneyip hesabı kilitler; Password Spraying ise bin kullanıcıya yalnızca 1–2 yaygın parola dener ve hiçbir hesabı kilitlemeden içeri sızabilir.',
      },
      {
        question: 'Windows LAPS yanal hareketi (Lateral Movement) nasıl durdurur?',
        answer:
          'Her bilgisayarın yerel Yönetici şifresini farklı ve otomatik değişen bir değer yaptığı için bir bilgisayardan çalınan yerel yönetici parolası/hash’i diğer hiçbir bilgisayarda çalışmaz.',
      },
    ],
  },
  'redteam-05-sosyal-muhendislik-fiziksel-edr-lab': {
    analogyTitle: 'Kapıda Geçiş Kartını Kopyalamak veya Gerçek Giriş Ekranının Önüne Cam Kabin Kurmak',
    analogyText:
      'SMS veya uygulama şifre kodu olsa bile saldırgan kullanıcıyla gerçek site arasına şeffaf bir vekil kabini (`Evilginx`) kurarsa giriş yapan kullanıcının oturum kartını anlık çalabilir. Fizikselde ise şifresiz eski RFID kartları (`Mifare Classic`) kapının yanından geçerken bile klonlanabilir.',
    whyItMatters:
      'Klasik 6 haneli OTP’lerin neden artık tek başına yetmediğini (FIDO2 zorunluluğu) ve ofis girişindeki RFID + ağ prizi (802.1X NAC) + kurumsal Wi-Fi (EAP-TLS) savunmasını birleştirir.',
    page1DeepTheory: [
      '**2FA-Uyumlu Oltalama (AiTM — Adversary-in-the-Middle)**: Ters vekil araçları (`Evilginx`) gerçek Microsoft 365 / Google / banka giriş sayfasını canlı olarak yansıtır; kullanıcı parola ve 6 haneli OTP kodunu girdiğinde vekil bunu gerçek siteye iletir ve geri dönen **oturum çerezini (Session Cookie)** çalar. Bunun tek kriptografik çözümü alan adını donanımdan doğrulayan **FIDO2 / WebAuthn (Passkey)** kullanmaktır.',
      '**Belge & Makro Güvenliği**: E-postadan gelen Word/Excel dosyalarında Office Makroları varsayılan olarak internetten gelen işaretle (**Mark-of-the-Web — MotW**) engellenmelidir. Ayrıca PDF/belge içine gömülü dış bağlantı ve sahte güncelleme uyarıları son kullanıcı farkındalığıyla durdurulmalıdır.',
      '**Fiziksel & Wi-Fi Sınır Savunması**: Bina kapılarında şifresiz eski düşük frekanslı (125 kHz EM4100 / Mifare Classic) kartlar yerine kriptografik **DESFire EV2/EV3** kullanılmalı; bina içindeki her RJ-45 Ethernet prizi **802.1X NAC** ile kimlik sormalı; kurumsal Wi-Fi ise herkesin ortak şifre bildiği PSK yerine kişi/cihaz sertifikalı **WPA2/WPA3-Enterprise (EAP-TLS)** olmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Oltalama ve alan adı koruma: `dnstwist` ile benzer sahte alan adları izlenir; kritik hesaplarda zorunlu FIDO2/Passkey devreye alınır.',
      'Ofis ağ prizi ve Wi-Fi kilidi: Tüm ethernet prizleri 802.1X NAC, tüm kurumsal Wi-Fi bağlantıları sertifikalı EAP-TLS ile korunur.',
      'Belge ve kart sertleştirme: Internetten inen Office makroları (MotW) bloklanır ve eski klonlanabilir RFID kartlar DESFire’a yükseltilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'AiTM & FIDO2 (WebAuthn)',
        mechanismOrCommand: 'Origin-Bound Donanım Doğrulama',
        howItWorksPlain: 'AiTM proxy oturum çerezini çalabilirken, FIDO2 anahtarı imzayı yalnızca tarayıcıdaki gerçek resmi alan adı için üretir.',
        defenseOrWarningNote: 'Yönetici ve tüm uzaktan erişim hesaplarında FIDO2/Passkey kullanılmalıdır.',
      },
      {
        term: 'MotW (Mark-of-the-Web)',
        mechanismOrCommand: 'İnternetten İnen Makroları Blokla',
        howItWorksPlain: 'İnternetten indirilen dosyalara eklenen bölge etiketidir; modern Office internetten gelen belgede makroları otomatik kilitler.',
        defenseOrWarningNote: 'GPO ile “Block macros from running in Office files from the Internet” açık olmalıdır.',
      },
      {
        term: '802.1X NAC (Ağ Erişim Kontrolü)',
        mechanismOrCommand: 'Port Bazlı Cihaz Sertifikası',
        howItWorksPlain: 'Ofis duvarındaki bir ağ prizine yabancı dizüstü veya sahte cihaz takıldığında sertifikası yoksa IP/ağ erişimi vermeyen mekanizmadır.',
        defenseOrWarningNote: 'Fiziksel ziyaretçinin şirketin iç ağına kablo takmasını etkisizleştirir.',
      },
      {
        term: 'WPA-Enterprise (EAP-TLS)',
        mechanismOrCommand: 'Ortak Parola Yerine Sertifika',
        howItWorksPlain: 'Her cihaza özel sertifika vererek Evil Twin (sahte Wi-Fi) tuzaklarını ve ortak Wi-Fi şifresi sızıntısını bitirir.',
        defenseOrWarningNote: 'İstemci cihazı sahte erişim noktasının RADIUS sunucu sertifikasını doğrulamalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Klonlanabilir RFID Kart + 802.1X Olmayan Toplantı Odası Prizi',
      explanation:
        'Bir misafir veya kurye bekleme alanındaki duvar prizine küçük bir ağ kutusu takar ve switch’te 802.1X NAC kapalıysa uzaktan şirketin iç ağına doğrudan tünel açabilir.',
      exampleScenario:
        'Birebir şirket alan adına benzeyen (`s1rket.com`) AiTM bağlantısına tıklayan çalışanın SMS kodunu girse dahi oturumunun çalınması.',
    },
    page2DefenseArchitecture: {
      title: 'FIDO2/Passkey + MotW Makro Engeli + DESFire + 802.1X/EAP-TLS',
      explanation:
        'Dijital kimlik FIDO2’ya, belgeler MotW kilidine, fiziksel prizler 802.1X NAC’a, kablosuz ağ EAP-TLS’e ve giriş kartları kriptografik DESFire’a bağlanır.',
      mitigationSummary:
        'FIDO2 WebAuthn + MotW makro engeli + 802.1X NAC + EAP-TLS + DESFire.',
    },
    page2HardeningChecklist: [
      'Ayrıcaklı kullanıcılar ve kritik uygulamalarda SMS/TOTP yerine oltalama dirençli FIDO2 / Passkey zorunlu kıl.',
      'Ofisteki tüm fiziksel ağ prizlerinde 802.1X NAC aktifleştir; misafir prizlerini yalnız internete çıkar.',
      'Kurumsal Wi-Fi’da ortak PSK parola yerine RADIUS + cihaz sertifikalı EAP-TLS kullan.',
      '`dnstwist` ile markana benzeyen yeni kaydedilen sahte alan adlarını otomatik takip et.',
    ],
    page3TerminalSummary:
      'Bu denetim adımları kurumsal alan adına benzer typosquatting domainlerini `dnstwist` tarzı kalıplarla kontrol etmeyi ve Wi-Fi/ağ güvenlik doğrulamasını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Neden 125 kHz eski RFID bina giriş kartları ciddi bir güvenlik zafiyetidir?',
        answer:
          'Çünkü kriptografik karşılıklı kimlik doğrulama yapmazlar ve yalnızca düz bir seri numarası yayınlarlar; yakından geçen bir okuyucu saniyeler içinde kartı boş bir anahtarlığa kopyalayabilir.',
      },
      {
        question: '802.1X Ağ Erişim Kontrolü (NAC) fiziksel sızmaları nasıl durdurur?',
        answer:
          'Binaya gizlice girip toplantı odasındaki ethernet prizine kendi cihazını takan bir saldırgan, geçerli bir cihaz/kullanıcı sertifikası sunamadığı için ağ anahtarı portu açmaz veya izole karantina VLAN’ına atar.',
      },
    ],
  },
  'redteam-06-kerberos-bloodhound-savunma': {
    analogyTitle: 'Büyük Bir Şirketin Tüm Yetki ve Anahtar Haritasını Graf Veritabanına Dökmek',
    analogyText:
      'Active Directory yıllar içinde biriken yüzlerce grup, vekalet ve dosya paylaşımı yüzünden yöneticilerin bile gözle göremediği gizli kısa yollara dönüşür. `BloodHound` bu gizli yolu tek grafikte çizer; **AD Tiering** ise patron katının anahtarının asla giriş kattaki bilgisayarda kullanılmaması kuralıdır.',
    whyItMatters:
      'Active Directory ortamlarında sızmaların büyük bölümü tek bir yazılımsal exploit yüzünden değil, hatalı delegasyon, `Kerberoasting`, `DCSync` ve AD grup ilişkileri yüzünden yaşanır.',
    page1DeepTheory: [
      '**BloodHound (Saldırı Yolu Grafiği)** Active Directory içindeki kullanıcıları, grupları, bilgisayarları ve `GenericAll`, `WriteDacl`, `AdminTo` gibi ACL ilişkilerini Neo4j grafında analiz eder; herhangi bir sıradan kullanıcıdan `Domain Admins` hedefine giden en kısa yolu (Attack Path) çıkarır. Bu yüzden hem saldırganlar hem de savunmacılar kendi AD kör noktalarını kapatmak için BloodHound çalıştırmalıdır.',
      '**Kerberos Saldırıları (Kerberoasting & AS-REP Roasting)**: SPN (`Service Principal Name`) tanımlı bir servis hesabının TGS bileti istemcide o servis hesabının parola özetiyle şifrelenir; servis hesabı zayıf parolalı ise çevrimdışı kırılabilir (**Kerberoasting**). Ön kimlik doğrulama kapatılmışsa (**Pre-Auth Disabled**) hiç parola bilmeden bilet çekilebilir (**AS-REP Roasting**).',
      '**DCSync ve AD Tiering Modeli**: `Replicating Directory Changes All` hakkına sahip bir hesap doğrudan Domain Controller gibi davranıp tüm etki alanının parolalarını çekebilir (`DCSync`). Savunma için **AD Tiering** şarttır: Tier-0 yöneticisi (Domain Admin) ASLA Tier-2 (son kullanıcı bilgisayarı) veya Tier-1 (uygulama sunucusu) makinesinde oturum açmaz; tüm servis hesapları **gMSA** olur ve kritik yöneticiler **Protected Users** grubuna konur.',
    ],
    page1SystemFlowSteps: [
      'Kendi AD grafını denetleme: Savunma ekibi BloodHound (SharpHound) çalıştırıp `Domain Admins` hedefine giden gereksiz `WriteDacl` / `GenericAll` yollarını temizler.',
      'Kerberos ve servis sertleştirme: Tüm servis hesapları 120 karakterli otomatik değişen **gMSA** yapısına taşınır ve `AES-256` zorlanır.',
      'Tiering ve DCSync kilidi: Tier-0 hesapların alt katmanlara oturum açması GPO ile yasaklanır ve DCSync hakları yalnız Domain Controller’lara bırakılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'BloodHound Attack Path',
        mechanismOrCommand: 'ACL & Grup İlişki Analizi',
        howItWorksPlain: 'Kullanıcıdan yöneticiye kadar uzanan dolaylı grup üyelikleri ve ACL yetki zincirlerini görselleştirir.',
        defenseOrWarningNote: 'Blue Team yılda en az iki kez kendi AD grafındaki kısa yolları temizlemelidir.',
      },
      {
        term: 'Kerberoasting & gMSA',
        mechanismOrCommand: 'Group Managed Service Account',
        howItWorksPlain: 'SPN tanımlı servis hesaplarının biletlerinin kırılmasını önlemek için parolası AD tarafından otomatik yönetilen 120 byte’lık gMSA hesapları kullanılır.',
        defenseOrWarningNote: 'Elle verilen kısa parolalı servis hesapları tamamen terk edilmelidir.',
      },
      {
        term: 'DCSync Hakkı',
        mechanismOrCommand: 'Replicating Directory Changes',
        howItWorksPlain: 'Domain Controller çoğaltma hakkını kullanarak AD veri tabanından tüm kullanıcı karma özetlerini uzaktan çekme yetkisidir.',
        defenseOrWarningNote: 'Yalnız gerçek DC’ler ve sıkı denetlenen sync hesapları bu izne sahip olmalıdır.',
      },
      {
        term: 'AD Tiering & Protected Users',
        mechanismOrCommand: 'Tier-0 / Tier-1 / Tier-2 İzolasyonu',
        howItWorksPlain: 'En üst yöneticilerin asla sıradan kullanıcı bilgisayarında oturum açıp bellekte kimlik bırakmamasını sağlayan mimaridir.',
        defenseOrWarningNote: '`Protected Users` grubu NTLM ve eski DES/RC4 kullanımını da otomatik engeller.',
      },
    ],
    page2AttackVector: {
      title: 'Zayıf Parolalı Servis Hesabına Kerberoasting + Tier-0 Oturum İzini Çalma',
      explanation:
        'Bir Domain Admin sorun gidermek için sıradan bir çalışanın bilgisayarına RDP yapınca kendi Kerberos/NTLM bileti o makinenin belleğinde kalır; saldırgan belleği okuyup tüm Domain’i alır.',
      exampleScenario:
        'Bir SQL servis hesabının 10 karakterli eski parolasının Kerberoasting ile kırılıp hesabın unutulmuş `Domain Admins` üyeliği sayesinde tüm şirketin ele geçirilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'gMSA + AES-256 Kerberos + AD Tiering + Protected Users + BloodHound Audit',
      explanation:
        'İnsan servis hesapları gMSA’ya döner, Domain Admin hesapları `Protected Users` grubuna alınır, alt katmanlara RDP/giriş GPO ile engellenir ve `DCSync` ACL’leri temizlenir.',
      mitigationSummary:
        'gMSA servisleri + AD Tiering + Protected Users + RC4 kapatma + ACL temizliği.',
    },
    page2HardeningChecklist: [
      'Tüm SPN sahibi uygulama/veritabanı servis hesaplarını **gMSA** veya 25+ karakter rastgele parolaya geçir; RC4 bilet şifrelemesini kapat.',
      'Domain Admins ve eşdeğer Tier-0 hesapları `Protected Users` grubuna ekle ve Tier-1/Tier-2 makinelerde oturum açmalarını yasakla.',
      'Hiçbir hesapta “Do not require Kerberos preauthentication” (`AS-REP`) seçeneğini açık bırakma.',
      'AD üzerinde kendi BloodHound analizini yapıp tehlikeli `GenericAll`, `WriteDacl` ve `DCSync` ACL izinlerini kaldır.',
    ],
    page3TerminalSummary:
      'Bu AD ve PowerShell denetim komutları Pre-Auth kapalı hesapları, SPN’li kırılabilir insan servis hesaplarını ve DCSync ACL yetkilerini güvenli şekilde listeler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Kerberoasting saldırısını kalıcı olarak durduran en temiz Microsoft çözümü nedir?',
        answer:
          'Servis hesaplarını **gMSA (Group Managed Service Accounts)** yapısına taşımak (otomatik 120 karakter karmaşık şifre ve 30 günde bir değişim) ve AES-256 Kerberos şifrelemesini zorlamaktır.',
      },
      {
        question: '`Protected Users` güvenlik grubuna bir yönetici eklendiğinde neler değişir?',
        answer:
          'Hesabın kimliği WDigest/CredSSP belleğinde saklanamaz, NTLM doğrulaması kapatılır, zayıf DES/RC4 Kerberos yerine yalnız AES kullanılır ve TGT bileti yenileme süresi kısıtlanır.',
      },
    ],
  },
  'redteam-07-edr-lolbins-etw-tespit': {
    analogyTitle: 'Hırsızın Evdeki Bıçak ve Merdiveni Kullanması (LOLBins) vs Akıllı Hareket Sensörü (EDR)',
    analogyText:
      'Klasik antivirüs yalnız kapıda “arşivi sabıkalı dosya var mı?” diye fotoğrafa bakar; dosya adını değiştirince geçersiniz. Modern **EDR** ise evin kendi mutfak bıçağını veya pencere merdivenini (`powershell`, `msbuild`, `certutil` = **LOLBins**) gece yarısı garip bir sırayla kullanan davranışı yakalar.',
    whyItMatters:
      'Saldırganlar artık diske bilinen virüs exe’si bırakmak yerine doğrudan Windows’un kendi imzalı araçlarını ve bellek içi yürütmeyi kullanır; tespit mühendisliği bu davranışları yakalamak zorundadır.',
    page1DeepTheory: [
      'Klasik imza tabanlı AV sistemleri dosya hash’i veya sabit byte kalıbı değiştirilince kör kalır. Saldırganlar günümüzde iki ana kaçış tekniğine yönelir: Diske hiç dosya yazmadan çalışan **Bellek İçi Yürütme (In-Memory / Fileless)** ve işletim sisteminin zaten içinde bulunan güvenilir Microsoft ikililerini kötüye kullanan **LOLBins (Living Off the Land Binaries)** — örneğin `certutil`, `mshta`, `regsvr32`, `msbuild`, `rundll32`.',
      'Modern savunmada Windows çekirdeği iki güçlü görünürlük sensörü sunar: Komut ve betik içeriğini çalışmadan hemen önce inceleyen **AMSI (Antimalware Scan Interface)** ve çekirdek/kullanıcı süreçlerini detaylı olay olarak yayınlayan **ETW (Event Tracing for Windows)**.',
      'Saldırganlar bellekteki AMSI/ETW tamponlarını yamayarak körleştirmeye çalışsa da iyi yapılandırılmış bir **EDR + Sysmon + Çekirdek ETW-Ti** sensörü yalnızca dosya adına değil **Ebeveyn-Çocuk Süreç İlişkisine** (ör. `WINWORD.EXE` altından `cmd.exe` veya `powershell.exe` açılması!), bellek koruma değişikliklerine (`VirtualAlloc` RWX) ve beklenmedik ağ çağrılarına odaklanır.',
    ],
    page1SystemFlowSteps: [
      'Süreç soy ağacı takibi: `Sysmon Event ID 1` ile beklenmedik ebeveyn-çocuk zincirleri (`winword -> powershell`, `w3wp -> cmd`) anlık izlenir.',
      'AMSI & Script Block Logging: PowerShell içinde çalıştırılan çözülmüş gizli komutlar (`Event ID 4104`) merkezi günlüğe düşer.',
      'LOLBins ve bellek engellemesi: AppLocker / WDAC ile gereksiz LOLBins (`mshta`, `msbuild`, `wscript`) kısıtlanır ve bellek içi imzasız enjeksiyonlar EDR tarafından durdurulur.',
    ],
    page2GlossaryRows: [
      {
        term: 'LOLBins (Living Off the Land)',
        mechanismOrCommand: 'certutil · mshta · msbuild · regsvr32',
        howItWorksPlain: 'Windows ile birlikte gelen dijital imzalı standart sistem araçlarının dosya indirme veya kod çalıştırma için kullanılmasıdır.',
        defenseOrWarningNote: 'Gerekli olmayan LOLBins araçları AppLocker / ASR kurallarıyla kısıtlanmalıdır.',
      },
      {
        term: 'AMSI & PowerShell 4104',
        mechanismOrCommand: 'Script Block Logging',
        howItWorksPlain: 'Betikler şifreli veya Base64 kodlu gönderilse bile çalışma anında çözülmüş son hâlini antivirüse ve olay günlüğüne iletir.',
        defenseOrWarningNote: 'GPO’dan PowerShell Script Block Logging ve Constrained Language Mode açılmalıdır.',
      },
      {
        term: 'ETW & Sysmon Telemetrisi',
        mechanismOrCommand: 'Event ID 1 (Process) · 3 (Net) · 10',
        howItWorksPlain: 'Hangi sürecin kimi başlattığını, hangi DLL’i yüklediğini ve hangi LSASS belleğine eriştiğini ayrıntılı kaydeden sensörlerdir.',
        defenseOrWarningNote: 'Sysmon SwiftOnSecurity veya Olaf Hartong modüler yapılandırmasıyla kurulmalıdır.',
      },
      {
        term: 'WDAC / AppLocker & ASR',
        mechanismOrCommand: 'Uygulama İzin Listesi',
        howItWorksPlain: 'Yalnızca onaylı imzalı yazılımların çalışmasına izin verip Office’in alt süreç doğurmasını engelleyen kurallardır.',
        defenseOrWarningNote: 'Attack Surface Reduction (ASR) kuralları LOLBins ve makro saldırılarının çoğunu anında keser.',
      },
    ],
    page2AttackVector: {
      title: 'Word Makrosunun `cmd.exe` ve `certutil.exe` ile Bellek İçi Yük İndirmesi',
      explanation:
        'Hiçbir zararlı `.exe` diske kaydedilmeden Word içinden çağrılan `mshta` veya `powershell -enc` ile uzaktan payload belleğe alınabilir.',
      exampleScenario:
        'Bir web sunucusu (`w3wp.exe`) sürecinin birdenbire alt süreç olarak `powershell` ve `whoami` başlatması — klasik antivirüs görmese bile ebeveyn-çocuk süreç kuralı hemen alarm verir.',
    },
    page2DefenseArchitecture: {
      title: 'Sysmon + PowerShell 4104 + Defender ASR / WDAC + EDR Davranış Kuralları',
      explanation:
        'İmza peşinde koşmak yerine davranış kuralları yazılır: Office ve tarayıcıların alt kabuk başlatması ASR ile yasaklanır, PowerShell Constrained Mode’a alınır ve Sysmon ile süreç ağaçları izlenir.',
      mitigationSummary:
        'Sysmon telemetrisi + PowerShell 4104 + ASR/WDAC kuralları + süreç ağacı korelasyonu.',
    },
    page2HardeningChecklist: [
      'Tüm Windows uç noktalarında **PowerShell Script Block Logging (Event 4104)** ve mümkünse **Constrained Language Mode** aç.',
      'Standart kullanıcılarda `mshta.exe`, `msbuild.exe`, `cscript.exe` ve `regsvr32.exe` çalışmasını AppLocker/WDAC/ASR ile engelle.',
      'Office uygulamalarının ve PDF okuyucuların alt süreç (`cmd`, `powershell`) başlatmasını Defender ASR kuralıyla durdur.',
      'Sysmon veya EDR üzerinde `LSASS` bellek erişimlerini (Event ID 10) ve anormal ebeveyn-çocuk süreçleri yüksek öncelikli alarm yap.',
    ],
    page3TerminalSummary:
      'Bu tespit mühendisliği komutları PowerShell 4104 kayıtlarını, şüpheli süreç soy ağaçlarını (`winword -> cmd`) ve temel Sigma/KQL tespit sorgu mantığını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: '“Living off the Land (LOLBins)” saldırılarını geleneksel antivirüs neden yakalamakta zorlanır?',
        answer:
          'Çünkü çalıştırılan dosya (`certutil.exe`, `powershell.exe`, `msbuild.exe`) zararlı bir virüs değil, doğrudan Microsoft tarafından dijital imzalanmış meşru sistem dosyasıdır; asıl anomali bu aracın kim tarafından ve hangi parametrelerle çağrıldığıdır.',
      },
      {
        question: 'Ebeveyn-çocuk süreç korelasyonu tespit mühendisliğinde nasıl çalışır?',
        answer:
          '`WINWORD.EXE` veya `w3wp.exe` (IIS web sunucusu) gibi doküman/web süreçlerinin normalde altından `cmd.exe` veya `powershell.exe` başlatmaması gerekir; bu zincir görüldüğünde imza olmadan dahi anında yüksek güvenlikli alarm üretilir.',
      },
    ],
  },
  'redteam-08-detectionlab-splunk-raporlama': {
    analogyTitle: 'Her Alarmı ve Olayı Tek Kontrol Ekranında Canlı Test Eden Uçuş Simülatörü',
    analogyText:
      'Yeni bir tespit kuralı yazıp hiç test etmeden “sistem artık güvenli” demek, yangın alarmı takıp çakmakla denemeden binadan çıkmaya benzer. **DetectionLab** kendi makinenizde küçük bir kurumsal ağ kurup hem saldırıyı çalıştırdığınız hem Splunk ekranında alarmın gerçekten yanıp yanmadığını gördüğünüz laboratuvardır.',
    whyItMatters:
      'Tespit mühendisliği tahmine değil ölçülebilir kanıta dayanır; telemetri toplama (WEF + Sysmon -> Splunk) ve eyleme dönük Post-Game raporlama güvenlik operasyonunun olgunluk zirvesidir.',
    page1DeepTheory: [
      '**DetectionLab Mimarisi** dört sanal makinenin uyumlu çalışmasını örnekler: Active Directory **Domain Controller (DC)**, olay toplama merkezi **WEF + Win10/Server + Sysmon**, uç nokta sorgulama ajanı **osquery / Kolide Fleet** ve tüm günlüklerin indekslenip korele edildiği **SIEM (Splunk / ELK)** sunucusu.',
      'Bir tek Windows makinede log bırakmak yetmez; saldırgan yerel logu silebileceği için **Windows Event Forwarding (WEF)** ile olaylar anlık olarak Logger makinesine aktarılır. **Atomic Red Team** gibi açık kaynak testlerle Kerberoasting veya LOLBins çalıştırılıp yazılan Sigma/Splunk kuralının gerçekten tetiklenip tetiklenmediği doğrulanır.',
      'Operasyon sonunda hazırlanan **Post-Game Red Team Raporu** klasik pentest raporundan farklıdır: Her bulgunun yanına yalnız “yamala” yazılmaz; her adımın **MITRE ATT&CK TTP ID’si**, Blue Team’in o dakikada görüp göremediği log, tam **TTD/TTM zaman çizelgesi** ve kopyalanabilir **tespit kuralı (Sigma/SPL)** eklenir.',
    ],
    page1SystemFlowSteps: [
      'Telemetri boru hattı: Uç noktadaki Sysmon + Security olayları WEF üzerinden Logger’a toplanır ve Splunk / SIEM’e aktarılır.',
      'Kural doğrulama (Atomic test): Belirlenen MITRE ATT&CK tekniği simüle edilip SIEM’de yanlış pozitif üretmeyen doğru alarm kuralı test edilir.',
      'Post-Game TTD/TTM raporu: Zaman çizelgesi, eksik log kör noktaları ve hazır tespit sorguları Purple Team iyileştirme planına dönüştürülür.',
    ],
    page2GlossaryRows: [
      {
        term: 'WEF (Windows Event Forwarding)',
        mechanismOrCommand: 'Push/Pull Merkezi Log Toplama',
        howItWorksPlain: 'Etki alanındaki tüm bilgisayarlardan ekstra ağır ajan kurmadan yerel Windows/Sysmon olaylarını güvenli tek sunucuya toplar.',
        defenseOrWarningNote: 'Olay anında saldırgan yerel logu temizlese bile kopyası Logger’da güvendedir.',
      },
      {
        term: 'Kolide Fleet / osquery',
        mechanismOrCommand: 'SELECT * FROM processes;',
        howItWorksPlain: 'İşletim sistemindeki süreçleri, açık portları, cron/servisleri ve hashleri canlı SQL tablosu gibi sorgulamayı sağlar.',
        defenseOrWarningNote: 'Tehdit avcılığında yüzlerce makinede aynı anda IoC aramanın en hızlı yoludur.',
      },
      {
        term: 'Sigma Kuralları',
        mechanismOrCommand: 'SIEM Bağımsız Tespit Standardı',
        howItWorksPlain: 'Saldırı tespit mantığını YAML biçiminde tanımlayıp Splunk, Elastic veya QRadar sorgusuna otomatik çevirmeyi sağlar.',
        defenseOrWarningNote: 'Topluluk imzalı Sigma kurallarını mutlaka kendi ortamına göre uyarlayıp test et.',
      },
      {
        term: 'Post-Game Timeline & TTD/TTM',
        mechanismOrCommand: 'MITRE ATT&CK Bazlı Kapanış',
        howItWorksPlain: 'Operasyondaki her saldırı dakikasını tespit edilen/kaçırılan loglarla eşleştirip savunmaya net kör nokta haritası verir.',
        defenseOrWarningNote: 'Suçlama değil sürekli ölçülebilir iyileşme kültürü oluşturur.',
      },
    ],
    page2AttackVector: {
      title: 'Kör Noktalı Log Toplama: Sadece Düşük Gürültülü Olayları İzlemek',
      explanation:
        'Birçok SIEM yalnız varsayılan Windows Security loglarını toplar ancak Sysmon ve PowerShell 4104 kapalıysa proses parametreleri ve bellek içi betikler tamamen görünmez kalır.',
      exampleScenario:
        'Saldırı sonrası incelenen Splunk sunucusunda “kim oturum açtı” bilgisi varken “o oturumda hangi komut çalıştırıldı” logunun hiç toplanmadığının fark edilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'WEF + Sysmon + osquery + Test Edilmiş Sigma/Splunk + Post-Game Geri Bildirim',
      explanation:
        'Doğru log kaynakları merkezi toplanır, her yeni kural Atomic testle doğrulanır ve Post-Game raporundaki her kör nokta kalıcı yeni kurala dönüştürülür.',
      mitigationSummary:
        'Sysmon/4104 WEF toplama + osquery + Atomic kural testi + MITRE ATT&CK zaman çizelgesi.',
    },
    page2HardeningChecklist: [
      'Merkezi SIEM’e yalnızca login loglarını değil mutlaka **Sysmon (süreç/ağ/LSASS)** ve **PowerShell 4104** olaylarını da akıt.',
      'Yazdığın her yeni SIEM/Sigma alarm kuralını mutlaka izole bir DetectionLab veya Atomic Red Team senaryosuyla test et.',
      'Filodaki tüm uç noktalarda anlık süreç ve kalıcılık sorgusu için `osquery` veya EDR canlı sorgu (Live Response) kullan.',
      'Her tatbikat sonunda MITRE ATT&CK teknik haritası ve somut TTD/TTM zaman çizelgesi ile Post-Game raporu çıkar.',
    ],
    page3TerminalSummary:
      'Bu Splunk (SPL), osquery ve Sigma örnekleri DetectionLab içinde süreç izleme, şüpheli PowerShell/komut avcılığı ve kural doğrulamanın pratik yapısını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Neden bir SIEM alarm kuralı yazdıktan sonra mutlaka kontrollü tatbikat/Atomic test ile doğrulanmalıdır?',
        answer:
          'Çünkü kural alan adları yanlış yazılmışsa veya beklenen Sysmon/Security logu sunucudan hiç gelmiyorsa kural kâğıt üzerinde aktif görünse bile gerçek saldırıda tek bir alarm üretmez.',
      },
      {
        question: 'osquery / Kolide Fleet güvenlik analistine olay anında nasıl bir hız sağlar?',
        answer:
          'Makineye tek tek RDP/SSH ile bağlanmak yerine tüm ağdaki binlerce bilgisayara aynı anda standart SQL sorgusu göndererek belirli bir zararlı süreç veya kalıcılık anahtarı aramayı saniyeler içinde bitirir.',
      },
    ],
  },
};
