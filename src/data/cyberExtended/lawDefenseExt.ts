import type { CyberModuleExtended } from './types';

export const LAW_DEFENSE_EXTENDED: Record<string, CyberModuleExtended> = {
  'cld-01-fintech-ransomware': {
    analogyTitle: 'Banka Kasasını Kilitleyip Anahtarı Fidye Karşılığı Satmak',
    analogyText:
      'Bir banka şubesinin gece kasa kapısı içeriden değiştirilip hem tüm belgelerin bir kopyasının sokağa çıkarılması hem de kasanın ancak para ödenirse açılacağının söylenmesi fidye yazılımı saldırısının tam karşılığıdır. Ödeme yapılsa bile sızan verinin geri alınamayacağı gerçeği teknik korumanın tek gerçek çözüm olduğunu gösterir.',
    whyItMatters:
      'Finansal teknoloji kurumlarında dakikalar süren kesintiler bile ödeme sistemlerini kilitler, düzenleyici ağır cezalar doğurur ve müşteri güvenini kalıcı olarak zedeler.',
    page1DeepTheory: [
      'Modern fidye yazılımları (Ransomware) yalnızca diskteki dosyaları şifrelemekle yetinmez; Çifte Şantaj (Double Extortion) modeliyle önce sessizce hassas müşteri, kredi ve muhasebe verilerini dışarı çıkarır, ardından sistemleri kilitler. Bazı gruplar Üçlü Şantaj aşamasına geçerek DDoS saldırısı veya müşterilere doğrudan tehdit e-postaları da ekler.',
      'Saldırı zinciri genellikle çalınmış VPN/RDP kimlik bilgileri, hedefli oltalama e-postaları veya yamanmamış ağ geçidi zafiyetleriyle başlar. Saldırgan ağa girdikten sonra haftalarca fark edilmeden yanal hareket (Lateral Movement) yapar, Active Directory yönetici yetkilerini ele geçirir ve özellikle çevrimiçi yedekleri hedef alarak kurtarma yolunu kapatır.',
      'Gerçek kurtarma mimarisi `3-2-1-1-0` kuralına dayanır: verinin 3 kopyasını 2 farklı ortamda tut, 1 kopyayı coğrafi olarak dışarıda sakla, 1 kopyayı kesinlikle değiştirilemez (Immutable / Air-Gapped WORM) yapıda koru ve düzenli kurtarma testlerinde 0 hata hedefle.',
    ],
    page1SystemFlowSteps: [
      'İlk erişim ve keşif: Saldırgan oltalama veya açık port üzerinden ağa sızar ve kritik veri tabanları ile yedek sunucularını haritalar.',
      'Yedek imhası ve veri sızdırma: Gölge kopyalar (Shadow Copies) silinir ve sessiz kanaldan müşteri verileri dışarı aktarılır.',
      'Paralel şifreleme ve fidye notu: Ağdaki tüm kritik sunucular aynı anda asimetrik + simetrik hibrit şifreleme ile kilitlenir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Çifte Şantaj (Double Extortion)',
        mechanismOrCommand: 'Exfiltration + Encryption',
        howItWorksPlain: 'Dosyaları şifrelemeden önce çalıp ödeme yapılmazsa sızdırmakla tehdit etme yöntemidir.',
        defenseOrWarningNote: 'Giden ağ trafiğini (DLP / Egress Filtering) izlemek erken aşamada yakalar.',
      },
      {
        term: 'Değiştirilemez Yedek (Immutable)',
        mechanismOrCommand: 'WORM / Object Lock',
        howItWorksPlain: 'Yönetici yetkisi ele geçirilse bile belirlenen süre boyunca silinemeyen veya değiştirilemeyen yedek deposudur.',
        defenseOrWarningNote: 'Ağdan izole (Air-Gap) bir kopya olmadan fidye yazılımından tam korunma sağlanamaz.',
      },
      {
        term: '3-2-1-1-0 Yedekleme İlkesi',
        mechanismOrCommand: 'Kurtarma Standardı',
        howItWorksPlain: '3 kopya, 2 farklı medya, 1 tesis dışı, 1 değiştirilemez kopya ve 0 kurtarma hatası kuralıdır.',
        defenseOrWarningNote: 'Yedeklerin çalışıp çalışmadığı üç ayda bir gerçek geri yükleme tatbikatıyla test edilmelidir.',
      },
      {
        term: 'Yanal Hareket (Lateral Movement)',
        mechanismOrCommand: 'PsExec / WMI / SMB',
        howItWorksPlain: 'Saldırganın tek bir bilgisayardan ağdaki diğer sunuculara ve etki alanı denetleyicisine sıçramasıdır.',
        defenseOrWarningNote: 'Ağ segmentasyonu ve yönetici hesaplarının ayrıştırılması sıçramayı durdurur.',
      },
    ],
    page2AttackVector: {
      title: 'Çevrimiçi Yedekleri Silerek Şirketi Çaresiz Bırakma',
      explanation:
        'Saldırgan Domain Admin hesabını ele geçirdiğinde Windows VSS gölge kopyalarını siler ve aynı ağdaki yedek sunucusuna giriş yapıp tüm geçmiş yedekleri imha eder.',
      exampleScenario:
        'Yönetici şifrelerini aynı ağda ortak kullanan bir ödeme kuruluşunda hafta sonu gece saatlerinde tüm sanal makineler şifrelenir ve canlı POS akışı durur.',
    },
    page2DefenseArchitecture: {
      title: 'Sıfır Güven Ağ Segmentasyonu ve İzole Kurtarma Kasası',
      explanation:
        'Yedekleme altyapısı Active Directory etki alanından tamamen ayrı kimlik doğrulamaya alınır, MFA zorunlu tutulur ve sunucu-istemci iletişimi mikro segmentasyonla kısıtlanır.',
      mitigationSummary:
        'Immutable yedek + MFA korumalı VPN + EDR davranışsal durdurma + düzenli tatbikat.',
    },
    page2HardeningChecklist: [
      'Tüm uzaktan erişim (VPN/RDP) girişlerinde donanımsal veya uygulama tabanlı MFA zorunlu kıl.',
      'Yedekleme sunucularını ana Active Directory etki alanından ayır ve WORM Object Lock aç.',
      'Finansal veri tabanlarında anomali yaratan toplu dosya okuma ve yeniden adlandırma işlemlerini EDR ile otomatik durdur.',
      'Yıllık olay müdahale ve felaket kurtarma (DRP) tatbikatını süre ölçerek uygula.',
    ],
    page3TerminalSummary:
      'Bu denetim ve sertleştirme komutları Windows/Linux ortamında gölge kopya müdahalesini tespit etmeyi, yedek bütünlüğünü sınamayı ve ağ izolasyonunu doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Fidye yazılımı saldırısında fidye ödemek neden teknik ve hukuki bir çözüm değildir?',
        answer:
          'Fidye ödemek şifre çözme anahtarının eksiksiz çalışacağını garanti etmez, çalınan verilerin üçüncü taraflara satılmasını engellemez ve kurumu tekrar hedef hâline getirir.',
      },
      {
        question: '3-2-1-1-0 kuralındaki ikinci 1 ve sondaki 0 neyi ifade eder?',
        answer:
          'İkinci 1 değiştirilemez (Immutable) veya çevrimdışı hava boşluklu (Air-Gapped) kopyayı, sondaki 0 ise geri yükleme testlerinde sıfır hata olmasını ifade eder.',
      },
    ],
  },
  'cld-02-fintech-sosyal-muhendislik': {
    analogyTitle: 'Güvenlik Görevlisi Üniformasıyla Resepsiyondan Geçmek',
    analogyText:
      'En kalın çelik kapıyı kırmak yerine gece vardiyasında aceleyle kargo getiren telaşlı bir görevli kılığına girip danışma personeline kapıyı içeriden açtırmak sosyal mühendisliğin özüdür. Hedef sistemdeki yazılım açığı değil, insanın yardımseverliği, korkusu veya acelesidir.',
    whyItMatters:
      'Teknik güvenlik duvarları ne kadar gelişirse gelişsin, yetkili bir personelin kendi rızasıyla tek kullanımlık doğrulama kodunu veya parolasını paylaşması tüm savunma katmanlarını tek adımda baypas eder.',
    page1DeepTheory: [
      'Sosyal mühendislik teknik bir güvenlik açığını değil, insan psikolojisindeki altı temel tetikleyiciyi (otorite, aciliyet, korku, merak, kıtlık ve yardımseverlik) istismar eder. Özellikle finans ve muhasebe ekiplerinde yönetici taklidiyle yapılan BEC (Business Email Compromise) saldırıları yüksek maddi kayıplara yol açar.',
      'Gelişmiş oltalama (Phishing) saldırıları artık yazım hatalarıyla dolu basit maillerle sınırlı değildir; benzer alan adları (Typosquatting), gerçek oturum çerezini yakalayan ters vekil sunucular (AiTM) ve sahte SMS/sesli arama (Smishing & Vishing) zincirleri bir arada kullanılmaktadır.',
      'Kurumsal savunma yalnız çalışanları uyarmakla sağlanmaz; DMARC/DKIM/SPF e-posta doğrulaması, oltalama dirençli FIDO2 donanım anahtarları ve yüksek tutarlı para transferlerinde çift onaylı sesli/fiziksel teyit mekanizmaları teknik zorunluluk olmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Açık kaynak istihbaratı (OSINT): Saldırgan LinkedIn ve kurumsal duyurulardan yöneticilerin isimlerini, görev dağılımını ve kullanılan e-posta biçimini öğrenir.',
      'Sahte senaryo ve yem oluşturma: Benzer bir alan adı kaydedilerek acil ödeme veya parola sıfırlama talebi içeren inandırıcı mesaj gönderilir.',
      'Kimlik ve oturum ele geçirme: Kullanıcı sahte giriş ekranına bilgilerini ve geçici kodunu girdiğinde aktif oturum çerezi saldırgana geçer.',
    ],
    page2GlossaryRows: [
      {
        term: 'BEC (İş E-postası Ele Geçirme)',
        mechanismOrCommand: 'SPF / DKIM / DMARC p=reject',
        howItWorksPlain: 'Genel müdür veya tedarikçi kılığına girerek muhasebe biriminden acil havale/IBAN değişikliği isteme dolandırıcılığıdır.',
        defenseOrWarningNote: 'IBAN değişikliklerinde telefonla geri arayıp sözlü teyit zorunlu kılınmalıdır.',
      },
      {
        term: 'AiTM (Adversary-in-the-Middle)',
        mechanismOrCommand: 'Reverse Proxy Phishing',
        howItWorksPlain: 'Kullanıcı ile gerçek giriş sayfası arasına girip parola yanında SMS/uygulama OTP kodunu ve oturum çerezini anlık çalan proxy saldırısıdır.',
        defenseOrWarningNote: 'Yalnızca alan adına kriptografik bağlanan FIDO2/WebAuthn anahtarları AiTM’yi engeller.',
      },
      {
        term: 'Smishing & Vishing',
        mechanismOrCommand: 'SMS & Sesli Arama Tuzakları',
        howItWorksPlain: 'Banka veya kargo mesajı görünümlü SMS (Smishing) ya da sahte destek aramasıyla (Vishing) kod sızdırma yöntemidir.',
        defenseOrWarningNote: 'Hiçbir banka veya BT birimi sizden telefonla onay kodu veya parola istemez.',
      },
      {
        term: 'Pretexting (Bahane Üretme)',
        mechanismOrCommand: 'Sosyal Senaryo Kurma',
        howItWorksPlain: 'Saldırganın iç denetçi, teknik destek veya kurye kimliğine bürünerek kurbanın güvenini kazanmasıdır.',
        defenseOrWarningNote: 'Doğrulanmamış telefon veya mesaj üzerinden yetki/bilgi verilmemelidir.',
      },
    ],
    page2AttackVector: {
      title: 'SMS OTP Kodunu Ters Vekil Üzerinden Anlık Çalma',
      explanation:
        'Klasik 6 haneli SMS kodları alan adını doğrulayamaz; kullanıcı sahte giriş sayfasına kodu yazdığında saldırgan bu kodu milisaniyeler içinde gerçek bankaya/portal sunucusuna iletir.',
      exampleScenario:
        'Bir finans uzmanına gelen sahte kurumsal mesajdaki bağlantıya tıklayıp MFA onayı vermesiyle saldırgan kalıcı oturum belirtecini devralır.',
    },
    page2DefenseArchitecture: {
      title: 'FIDO2/Passkey + Katı DMARC + Çift Onaylı İş Akışı',
      explanation:
        'Kimlik doğrulama FIDO2 donanım/Passkey tabanına taşınır, dışarıdan gelen e-postalara uyarı etiketi ve p=reject politikası uygulanır, finansal transferlerde ikinci kişi onayı aranır.',
      mitigationSummary:
        'DMARC p=reject + FIDO2 WebAuthn + düzenli simülasyon + kanal dışı teyit.',
    },
    page2HardeningChecklist: [
      'Kurumsal alan adında SPF, DKIM imzalama ve `DMARC p=reject` politikasını devreye al.',
      'Finans ve BT yöneticileri için oltalama dirençli FIDO2/WebAuthn anahtarları tanımla.',
      'Dış ağdan gelen tüm e-postalarda görünür dış kaynak uyarı bandı göster.',
      'Para transferi ve yetki artırma taleplerinde e-posta dışı (ikinci kanal) sözlü doğrulama şartı koy.',
    ],
    page3TerminalSummary:
      'Bu doğrulama komutları bir kurum alan adının SPF/DMARC e-posta koruma kayıtlarının düzgün yayınlanıp yayınlanmadığını ve sahte gönderimlere açık olup olmadığını kontrol etmeyi öğretir.',
    page3ExamAndInterviewQA: [
      {
        question: 'SMS ile gelen doğrulama kodları modern oltalama saldırılarına karşı neden yetersiz kalabilir?',
        answer:
          'Çünkü ters vekil (AiTM) araçları kullanıcının girdiği SMS/uygulama kodunu anlık yakalayıp gerçek sunucuya iletebilir; FIDO2 ise tarayıcıdaki gerçek alan adını kriptografik olarak doğrular.',
      },
      {
        question: 'DMARC politikasında p=none ile p=reject arasındaki fark nedir?',
        answer:
          'p=none yalnızca raporlama yapar ve sahte e-postaları engellemez; p=reject ise SPF ve DKIM doğrulamasından geçmeyen sahte postaları alıcı kutusuna düşmeden reddeder.',
      },
    ],
  },
  'cld-03-fintech-etik-standartlar': {
    analogyTitle: 'Finansal Ameliyathanedeki Hijyen ve Lisans Kuralları',
    analogyText:
      'Kalp cerrahının elini yıkaması, doğru aleti steril kutudan alması ve ameliyat öncesi hasta onam formunu imzalatması nasıl isteğe bağlı bir tercih değilse; finans sistemlerinde kart verisi şifreleme (PCI-DSS), izin sınırları ve etik test yetkisi de zorunlu mühendislik kurallarıdır.',
    whyItMatters:
      'Finansal uygulamalarda kart numarası, CVV veya IBAN verisinin düz metin saklanması ya da yetkisiz güvenlik taraması yapılması büyük hukuki sorumluluk ve lisans iptali riski taşır.',
    page1DeepTheory: [
      'Finansal teknolojilerde güvenlik yalnızca yazılım hatasını kapatmak değil, uluslararası uyumluluk çerçevelerini (PCI-DSS, ISO 27001, BDDK Bilgi Sistemleri Tebliği, SOC 2) mimariye doğal olarak yerleştirmektir. Örneğin PCI-DSS 4.0 gereği kart sahibinin tam PAN numarası maskelenmeli, CVV/CVC kodu yetkilendirme sonrasında kesinlikle veritabanında tutulmamalıdır.',
      'Siber güvenlik çalışmalarında etik sınırların net çizilmesi yaşamsal önem taşır. Bir sistemi iyileştirmek amacıyla dahi olsa yazılı izin (Scope / Rules of Engagement) olmadan port taramak veya veri tabanına sorgu atmak Türk Ceza Kanunu ve uluslararası hukuk açısından suç teşkil eder.',
      'Ayrıca yazılım geliştirme yaşam döngüsünde (SSDLC) ödeme uç noktaları (Checkout, Webhook, Refund) mutlaka idempotency anahtarı, HMAC imza doğrulaması ve zaman aşımı koruması ile tasarlanmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Kapsam ve sınıflandırma: Ödeme akışında kart verisinin dokunduğu tüm sunucular CDE (Cardholder Data Environment) içine alınıp izole edilir.',
      'Tokenizasyon ve imzalama: Gerçek kart numarası yerine tek kullanımlık token saklanır; ödeme sağlayıcısı webhook çağrıları HMAC-SHA256 ile doğrulanır.',
      'Bağımsız denetim ve loglama: Tüm idari erişimler değiştirilemez denetim kayıtlarına (Audit Log) yazılır ve periyodik ASV taraması yapılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'PCI-DSS 4.0',
        mechanismOrCommand: 'Kartlı Ödeme Güvenlik Standardı',
        howItWorksPlain: 'Ödeme kartı verilerini işleyen, saklayan veya ileten tüm kurumların uyması gereken teknik ve operasyonel güvenlik standardıdır.',
        defenseOrWarningNote: 'CVV2 güvenlik kodu işlem onaylandıktan sonra hiçbir ortamda saklanamaz.',
      },
      {
        term: 'Tokenizasyon (Tokenization)',
        mechanismOrCommand: 'PAN -> Rastgele Belirteç',
        howItWorksPlain: 'Gerçek 16 haneli kart numarası yerine uygulama veritabanında yalnızca o işleme özgü anlamsız bir belirteç tutma tekniğidir.',
        defenseOrWarningNote: 'Uygulama sunucusu ele geçirilse dahi ham kart verisinin sızmasını önler.',
      },
      {
        term: 'ISO/IEC 27001 BGYS',
        mechanismOrCommand: 'Bilgi Güvenliği Yönetim Sistemi',
        howItWorksPlain: 'Risk analizi, varlık envanteri, erişim kontrolü ve sürekli iyileştirme döngüsüne (PUKÖ) dayalı kurumsal yönetim standardıdır.',
        defenseOrWarningNote: 'Tek seferlik belge değil yaşayan bir risk yönetim sürecidir.',
      },
      {
        term: 'Etik Yetki Çerçevesi (RoE)',
        mechanismOrCommand: 'Yazılı Kapsam & İzin Belgesi',
        howItWorksPlain: 'Sızma testi öncesinde hangi IP adreslerinin, hangi saatlerde ve hangi yöntemlerle test edileceğini bağlayıcı biçimde belirleyen sözleşmedir.',
        defenseOrWarningNote: 'Yazılı kapsam dışına çıkmak beyaz şapkalı testi suç sınırına taşır.',
      },
    ],
    page2AttackVector: {
      title: 'İmzalanmamış Ödeme Webhook Çağrısını Sahte İstekle Tetikleme',
      explanation:
        'Ödeme sağlayıcısından gelen başarılı ödeme bildirimi uç noktası kriptografik imza doğrulamazsa saldırgan sahte JSON isteği yollayarak ödeme yapmadan siparişi onaylatabilir.',
      exampleScenario:
        'E-ticaret arka ucundaki `/api/payment/callback` adresine `status: "PAID"` JSON gövdesi gönderip doğrulama başlığını atlayan açık üzerinden ücretsiz ürün alınması.',
    },
    page2DefenseArchitecture: {
      title: 'HMAC İmza Doğrulaması + Tokenizasyon + CDE İzolasyonu',
      explanation:
        'Tüm geri çağrılar paylaşılan gizli anahtar ve zaman damgası (Replay koruması) ile HMAC doğrulanır; kart formu doğrudan sağlayıcı iframe’i ile ayrıştırılır.',
      mitigationSummary:
        'Sıfır ham CVV depolama + Tokenizasyon + HMAC imza + yazılı etik denetim kapsamı.',
    },
    page2HardeningChecklist: [
      'Kart verisi (PAN) ve doğrulama kodu (CVV) asla uygulama loglarına veya hata mesajlarına yazdırılmamalı.',
      'Ödeme sağlayıcısı webhook uç noktalarında `X-Signature` (HMAC-SHA256) ve `Idempotency-Key` doğrula.',
      'Finansal veri tabanları ile normal web sunucularını ayrı ağ segmentlerine ayır.',
      'Her güvenlik testi öncesinde imzalı kapsam (RoE) ve acil iletişim kontağı oluştur.',
    ],
    page3TerminalSummary:
      'Bu denetim adımları loglarda yanlışlıkla maskelenmemiş hassas veri taramayı, TLS şifre takımlarını kontrol etmeyi ve ödeme imzalarının doğruluğunu sınamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Şifreleme (Encryption) ile Tokenizasyon (Tokenization) arasındaki temel fark nedir?',
        answer:
          'Şifreleme matematiksel bir algoritma ve anahtarla veriyi tersinir olarak gizler; tokenizasyon ise veriyi doğrudan başka bir kasada tutup yerine matematiksel bağı olmayan rastgele bir referans kodu verir.',
      },
      {
        question: 'Ödeme sisteminde Idempotency Key neden kritik bir güvenlik ve tutarlılık aracıdır?',
        answer:
          'Aynı ödeme veya iade isteğinin ağ kopması ya da tekrar saldırısı nedeniyle iki kez işlenip müşteriden mükerrer para çekilmesini engeller.',
      },
    ],
  },
  'cld-04-turk-siber-hukuku': {
    analogyTitle: 'Ülke Sınırlarında Hava Savunma ve Trafik Koordinasyon Merkezi',
    analogyText:
      'Bir ülkede uçakların nereye ineceği, acil alarmda kimin komutayı devralacağı ve kritik köprülerin nasıl korunacağı ulusal kanunla belirlenir. Türkiye’de 7545 sayılı Siber Güvenlik Kanunu, Siber Güvenlik Başkanlığı ve USOM/SOME ağı siber uzaydaki bu ulusal komuta ve koruma çatısını oluşturur.',
    whyItMatters:
      'Türkiye’de yazılım, altyapı veya kamu/özel kritik sektörlerde çalışan her mühendisin bildirim yükümlülüklerini, teknik denetim kurallarını ve yetkili kurum yapısını bilmesi yasal zorunluluktur.',
    page1DeepTheory: [
      'Türkiye’de siber güvenliğin kurumsal omurgası artık özel ve kapsamlı bir kanuni zemine (7545 sayılı Siber Güvenlik Kanunu) oturtulmuştur. Bu düzenleme kamu kurumları ile kritik altyapı işleten özel kuruluşların (enerji, finans, ulaşım, sağlık, su, haberleşme) siber olaylara karşı hazırlık, bildirim ve sertifika standartlarını bağlayıcı kurala bağlar.',
      'Operasyonel düzeyde üç katmanlı bir model işler: Ulusal strateji ve denetim otoritesi olarak Siber Güvenlik Başkanlığı; 7/24 ulusal tehdit izleme, uyarı bülteni yayını ve koordinasyon merkezi olarak USOM (Ulusal Siber Olaylara Müdahale Merkezi); kurum içindeki ilk müdahale birimleri olarak ise Kurumsal SOME ve Sektörel SOME yapıları görev yapar.',
      'Olay anında en kritik hukuki sorumluluklardan biri erken bildirim ve delil bütünlüğüdür. Saldırıya uğrayan sistemin fişini çekmek veya logları silmek hem teknik müdahaleyi körleştirir hem de yasal yükümlülüklerin ihlaline yol açar.',
    ],
    page1SystemFlowSteps: [
      'Kurumsal SOME tespiti: Kurum içindeki SIEM veya güvenlik ekibi anormal aktiviteyi doğrular ve ilk izolasyonu uygular.',
      'USOM ve Sektörel SOME bildirimi: Olayın kapsamı, etkilenen sistemler ve saldırı göstergeleri (IoC) gecikmeden resmi kanallara iletilir.',
      'Ulusal koordinasyon ve sertifikasyon: Benzer sektörlere proaktif uyarı yayınlanır ve kalıcı önlem adımları denetlenir.',
    ],
    page2GlossaryRows: [
      {
        term: '7545 Sayılı Siber Güvenlik Kanunu',
        mechanismOrCommand: 'Ulusal Siber Hukuk Çerçevesi',
        howItWorksPlain: 'Siber güvenliğin sağlanması, kritik altyapıların korunması, ürün/hizmet denetimi ve yaptırımları düzenleyen temel yasadır.',
        defenseOrWarningNote: 'Kritik altyapı kapsamındaki kurumlarda bildirim ve tedarik zinciri kuralları bağlayıcıdır.',
      },
      {
        term: 'USOM',
        mechanismOrCommand: 'Ulusal Siber Olaylara Müdahale',
        howItWorksPlain: 'Ülke genelindeki siber tehditleri izleyen, zararlı alan adı/IP listeleri ve zafiyet duyuruları yayımlayan merkezi koordinasyon birimidir.',
        defenseOrWarningNote: 'USOM zararlı bağlantılar (zararlı IP/domain) listeleri kurumsal güvenlik duvarlarına entegre edilmelidir.',
      },
      {
        term: 'Kurumsal & Sektörel SOME',
        mechanismOrCommand: 'Olay Müdahale Ekipleri',
        howItWorksPlain: 'Her kritik kurumda (Kurumsal) ve üst sektörde (Bankacılık, Enerji vb.) olaylara müdahale etmek üzere kurulan yetkili ekiplerdir.',
        defenseOrWarningNote: 'SOME iletişim ve tatbikat kayıtları düzenli güncellenmelidir.',
      },
      {
        term: 'Kritik Altyapı Sektörleri',
        mechanismOrCommand: 'Enerji · Finans · Ulaşım · Sağlık',
        howItWorksPlain: 'Devre dışı kaldığında can güvenliğini, kamu düzenini veya ulusal ekonomiyi ağır biçimde etkileyen temel hizmet sektörleridir.',
        defenseOrWarningNote: 'Standart işletmelerden daha yüksek yedeklilik ve denetim şartlarına tabidir.',
      },
    ],
    page2AttackVector: {
      title: 'Kritik Altyapıda Olayı Gizlemek ve Logları Temizlemek',
      explanation:
        'Bir sızma fark edildiğinde kurumsal itibar kaygısıyla resmi bildirim yapmamak veya sunucuyu formatlayıp delilleri yok etmek, saldırganın arka kapıyı açık bırakmasına ve yasal yaptırıma yol açar.',
      exampleScenario:
        'Bir enerji dağıtım şirketinde SCADA ağına dokunan şüpheli oturum tespit edilmesine rağmen SOME ekibine haber verilmeden makinelerin yeniden kurulması.',
    },
    page2DefenseArchitecture: {
      title: 'USOM Tehdit Beslemesi + Olay Müdahale Planı + Adli Log Saklama',
      explanation:
        'Kurumsal güvenlik duvarı USOM IoC listelerini otomatik çeker, merkezi SIEM logları değiştirilemez alanda saklanır ve SOME ekibi hazır müdahale oyun kitaplarıyla çalışır.',
      mitigationSummary:
        '7545 uyumlu SOME yapılanması + USOM entegrasyonu + zaman damgalı log bütünlüğü.',
    },
    page2HardeningChecklist: [
      'Kurum içi SOME iletişim listesini ve 7/24 nöbet eskalasyon akışını belgele.',
      'USOM zafiyet duyuruları ve zararlı bağlantı listeleri için günlük kontrol/otomatik besleme kur.',
      'Log sunucularını NTP ile senkronize et ve adli incelemeye uygun saklama süreleri belirle.',
      'Yıllık SOME olay müdahale tatbikatı yaparak bildirim sürelerini ölç.',
    ],
    page3TerminalSummary:
      'Bu uygulama adımları log sunucularında zaman senkronizasyonunu doğrulamayı, adli delil bütünlüğü için SHA-256 özeti almayı ve tehdit göstergelerini sorgulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'USOM ile Kurumsal SOME arasındaki görev paylaşımı nasıldır?',
        answer:
          'USOM ulusal düzeyde izleme, erken uyarı ve kurumlar arası koordinasyonu yürütürken; Kurumsal SOME kendi kurumunun ağındaki olayın tespitini, analizini ve ilk müdahalesini doğrudan uygular.',
      },
      {
        question: 'Bir siber olay anında sunucunun doğrudan fişini çekmek neden sakıncalıdır?',
        answer:
          'RAM içindeki geçici kanıtlar, aktif ağ bağlantıları ve çalışan kötü amaçlı süreçler kaybolur; bunun yerine önce bellek imajı ve ağ izolasyonu uygulanmalıdır.',
      },
    ],
  },
  'cld-05-ab-nis2-cra': {
    analogyTitle: 'Avrupa Pazarına Girerken Zorunlu Emniyet Kemeri ve Hava Yastığı Denetimi',
    analogyText:
      'Bir otomobil üreticisi fren sistemini test etmeden Avrupa yollarına nasıl araç çıkaramıyorsa; yazılım veya akıllı cihaz üreten firmalar da Siber Dayanıklılık Yasası (CRA) gereği varsayılan güvenli donanım/yazılım ve hızlı yama taahhüdü olmadan ürün satamaz.',
    whyItMatters:
      'Avrupa Birliği ile çalışan Türk yazılım şirketleri, SaaS ürünleri ve IoT/donanım üreticileri NIS 2 ve CRA kurallarına uymak zorundadır; uymamak sözleşme kaybı ve küresel ciro cezaları getirir.',
    page1DeepTheory: [
      'Avrupa Birliği’nin **NIS 2 Direktifi** yalnızca dev kamu kurumlarını değil, enerji, dijital altyapı, bulut hizmetleri, posta, gıda ve imalat gibi 18 kritik ve önemli sektörü, ayrıca bu kurumların yazılım tedarik zincirini de kapsar. Üst düzey yöneticilerin bizzat siber güvenlik eğitiminden ve gözetiminden sorumlu tutulması en dikkat çekici yeniliktir.',
      'NIS 2 olay bildiriminde çok sıkı bir zaman çizelgesi uygular: İlk erken uyarı **24 saat** içinde, kapsamlı olay değerlendirmesi **72 saat** içinde ve nihai kök neden raporu **1 ay** içinde yetkili otoriteye sunulmalıdır.',
      '**Cyber Resilience Act (CRA)** ise yazılımlı veya ağa bağlanan her türlü dijital ürünün (akıllı saat, router, masaüstü yazılım, gömülü sistem) tasarım aşamasından yaşam döngüsü sonuna kadar bilinen zafiyet içermeden piyasaya çıkmasını, varsayılan zayıf parolaların kaldırılmasını ve üreticinin SBOM (Yazılım Malzeme Listesi) ile otomatik güvenlik güncellemesi sunmasını zorunlu kılar.',
    ],
    page1SystemFlowSteps: [
      'Tasarımda güvenlik ve SBOM: Ürün geliştirilirken kullanılan tüm açık kaynak kütüphanelerin envanteri (SBOM) çıkarılır ve bilinen CVE taraması yapılır.',
      'Varsayılan sertleştirme: Cihaz veya yazılım ilk açılışta benzersiz güçlü parola, kapalı gereksiz port ve imzalı güncelleme kanalıyla gelir.',
      'Zamanında bildirim ve yama: Aktif istismar edilen bir zafiyet öğrenildiğinde 24 saat içinde bildirim ve hızlı güvenlik güncellemesi yayınlanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'NIS 2 Direktifi',
        mechanismOrCommand: '24s / 72s / 1 Ay Bildirim',
        howItWorksPlain: 'AB genelinde kritik ve önemli sektörlerin asgari risk yönetimi, tedarik zinciri ve olay bildirim standartlarını belirleyen direktiftir.',
        defenseOrWarningNote: 'Yönetim kurulu onayı ve kişisel yönetici sorumluluğu içerir.',
      },
      {
        term: 'CRA (Cyber Resilience Act)',
        mechanismOrCommand: 'CE Uyumlu Dijital Ürün Güvenliği',
        howItWorksPlain: 'Dijital ürünlerin varsayılan güvenli olması, güvenlik desteği süresi boyunca ücretsiz yama ve zafiyet bildirimi sağlamasını şart koşan AB tüzüğüdür.',
        defenseOrWarningNote: 'Varsayılan `admin/admin` parolaları CRA ile tamamen yasaklanmıştır.',
      },
      {
        term: 'SBOM (Software Bill of Materials)',
        mechanismOrCommand: 'CycloneDX / SPDX Envanteri',
        howItWorksPlain: 'Bir yazılımda kullanılan tüm üçüncü parti kütüphane ve bağımlılıkların resmi sürüm listesidir.',
        defenseOrWarningNote: 'Yeni bir Log4j benzeri zafiyet çıktığında etkilenip etkilenmediğinizi saniyeler içinde bulmanızı sağlar.',
      },
      {
        term: 'Tedarik Zinciri Riski',
        mechanismOrCommand: 'Vendor & Dependency Audit',
        howItWorksPlain: 'Kurumun doğrudan kendisinin değil, hizmet aldığı bulut, kütüphane veya taşeron yazılım firması üzerinden saldırıya uğramasıdır.',
        defenseOrWarningNote: 'Tedarikçi sözleşmelerine güvenlik ve olay bildirim maddeleri eklenmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'Güncelleme Almayan Üçüncü Parti Paketle Gelen Tedarik Zinciri İhlali',
      explanation:
        'Bir SaaS uygulaması SBOM tutmadığı için projenin derinliklerindeki eski bir PDF/XML ayrıştırıcı paketindeki kritik uzaktan kod çalıştırma açığını aylarca fark edemez.',
      exampleScenario:
        'Avrupa’ya ihraç edilen bir akıllı kapı kontrol ünitesinin fabrikasyon sabit parolayla satılması sonucu yüzlerce müşterinin cihazlarının botnete katılması ve AB satışının durdurulması.',
    },
    page2DefenseArchitecture: {
      title: 'Otomatik SBOM Üretimi + CI/CD Zafiyet Kapısı + CRA Destek Penceresi',
      explanation:
        'Her derlemede CycloneDX SBOM çıktısı üretilir, kritik CVE varsa dağıtım durdurulur, tüm cihazlara kriptografik imzalı OTA güvenlik yaması yayınlanır.',
      mitigationSummary:
        'CycloneDX SBOM + benzersiz ilk kurulum parolası + 24/72 saat bildirim süreci.',
    },
    page2HardeningChecklist: [
      'Tüm yazılım projelerinde CI/CD hattında otomatik SBOM (CycloneDX veya SPDX) üret.',
      'Hiçbir donanım veya yazılımda varsayılan ortak yönetici parolası (`admin/1234`) bırakma.',
      'NIS 2 için 24 saat erken uyarı, 72 saat teknik değerlendirme ve 1 ay kök neden şablonu hazırla.',
      'Ürün kutusunda ve dokümanda güvenlik güncelleme destek süresini şeffaf biçimde duyur.',
    ],
    page3TerminalSummary:
      'Bu komutlar proje bağımlılıklarından CycloneDX SBOM envanteri oluşturmayı, açık kaynak paketlerde bilinen zafiyet taramayı ve uyumluluk kontrolünü uygulamalı olarak gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'NIS 2 ile CRA arasındaki temel kapsam farkı nedir?',
        answer:
          'NIS 2 kritik ve önemli hizmet sunan kurumların ve tedarik zincirlerinin siber risk yönetimini düzenlerken; CRA doğrudan piyasaya sürülen dijital ürünlerin (yazılım ve bağlantılı donanım) güvenlik kalitesini düzenler.',
      },
      {
        question: 'SBOM bir mühendislik ekibine acil bir zafiyet anında nasıl zaman kazandırır?',
        answer:
          'Tüm depolardaki kodları tek tek taramak yerine merkezi SBOM envanterinden ilgili kütüphane ve sürümü saniyeler içinde sorgulayarak hangi ürünlerin yamalanması gerektiğini belirler.',
      },
    ],
  },
  'cld-06-siber-ceza-kvkk': {
    analogyTitle: 'Müşterinin Kapalı Zarfını İzinsiz Açmak ve Korumamak',
    analogyText:
      'Postaneye emanet edilen kapalı bir mektubu kurye izinsiz okursa bu ceza hukuku suçudur; postane kilitli çantayı otobüs durağında unutup hırsızlara kaptırırsa bu ise emanet sahibine karşı ağır idari veri ihlali sorumluluğudur.',
    whyItMatters:
      'Veri tabanı tasarlayan veya API yazan her geliştirici, KVKK 12. madde gereği veri güvenliğini teknik olarak sağlamak ve TCK 243–245 bilişim suçları sınırlarını bilmek zorundadır.',
    page1DeepTheory: [
      'Türk Ceza Kanunu’nun **Bilişim Alanında Suçlar** bölümü üç temel suçu net biçimde ayırır: **TCK 243** bilişim sistemine hukuka aykırı girme ve orada kalmayı; **TCK 244** sistemi engelleme, bozma, verileri yok etme veya değiştirmeyi; **TCK 245** ise başkasına ait banka veya kredi kartını izinsiz kullanmayı cezalandırır.',
      '**6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK)** tarafında ise veri sorumlusu (şirket/kurum) kişisel verilerin hukuka aykırı erişimini önlemek için gerekli tüm teknik ve idari tedbirleri almakla yükümlüdür (Madde 12). Veriler çalındığında Kurul’a en kısa sürede (uygulamada **72 saat** içinde) ve ilgili kişilere de bildirim yapılmalıdır.',
      'Teknik perspektiften veri minimizasyonu en ucuz ve en güçlü hukuki kalkandır: işin gerektirmedigi veriyi hiç toplamamak, parolaları Argon2/bcrypt ile karma özetlemek, PII (TC kimlik, telefon, sağlık bilgisi) alanlarını veri tabanında sütun bazlı veya disk düzeyinde şifrelemek veri ihlalinin etkisini doğrudan azaltır.',
    ],
    page1SystemFlowSteps: [
      'Veri minimizasyonu ve aydınlatma: Yalnızca amaçla orantılı alanlar toplanır ve açık rıza veya yasal işleme şartı doğrulanır.',
      'Teknik koruma (TCK/KVKK uyumu): İletimde TLS, depolamada AES şifreleme, parolada tuzlanmış Argon2/bcrypt ve rol tabanlı en az yetki uygulanır.',
      '72 saat ihlal yönetimi: Yetkisiz veri erişimi saptandığında deliller korunur, Kurul’a ve etkilenen kullanıcılara zamanında bildirim yapılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'TCK Madde 243',
        mechanismOrCommand: 'Sisteme İzinsiz Girme',
        howItWorksPlain: 'Bir bilişim sisteminin bütününe veya bir kısmına hukuka aykırı olarak giren veya orada kalmaya devam eden kişiyi cezalandırır.',
        defenseOrWarningNote: 'Parola tahmini veya açık bırakılmış yönetim paneline girmek dahi TCK 243 kapsamına girer.',
      },
      {
        term: 'TCK Madde 244',
        mechanismOrCommand: 'Sistemi Bozma & Veri Değiştirme',
        howItWorksPlain: 'Sistemi işleyemez hâle getirme (DoS/DDoS), verileri silme, şifreleme (fidye yazılımı) veya bozma suçudur.',
        defenseOrWarningNote: 'Erişim kontrolü ve değiştirilemez loglar olay failinin tespitini mümkün kılar.',
      },
      {
        term: 'KVKK Madde 12 (Veri Güvenliği)',
        mechanismOrCommand: 'Teknik & İdari Tedbir Yükümlülüğü',
        howItWorksPlain: 'Veri sorumlusunun kişisel verilerin sızmasını önleyecek erişim kontrolü, şifreleme, loglama ve personel eğitimi alma zorunluluğudur.',
        defenseOrWarningNote: 'İhlal hâlinde yüksek idari para cezaları doğar.',
      },
      {
        term: '72 Saat İhlal Bildirimi',
        mechanismOrCommand: 'KVKK Kurulu & İlgili Kişi Bildirimi',
        howItWorksPlain: 'Kişisel veriler yetkisiz kişilerin eline geçtiğinde gecikmeksizin Kurul’a ve makul sürede etkilenen bireylere haber verme yükümlülüğüdür.',
        defenseOrWarningNote: 'Olay müdahale planında hazır KVKK ihlal bildirim taslağı bulundurulmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'IDOR Açığı Üzerinden Başka Kullanıcıların Kişisel Verilerini Çekme',
      explanation:
        '`GET /api/users/1042/profile` isteğinde oturum sahibinin kimliği kontrol edilmezse tek bir döngüyle tüm müşterilerin ad, telefon ve adres verileri indirilebilir.',
      exampleScenario:
        'Yetki kontrolü unutulan bir randevu API’sinden sırayla ID artırarak binlerce hastanın bilgilerinin çekilmesi hem büyük bir KVKK ihlaline hem de TCK 243 kapsamında adli soruşturmaya yol açar.',
    },
    page2DefenseArchitecture: {
      title: 'Veri Minimizasyonu + Sahiplik Denetimi + Maskeli Loglama',
      explanation:
        'Her API isteğinde token içindeki kullanıcı ID ile istenen kaynak sahibi sunucu tarafında karşılaştırılır; loglara açık kimlik/kart bilgisi basılmaz ve yedekler şifreli tutulur.',
      mitigationSummary:
        'Sunucu tarafı yetki doğrulaması + sütun/disk şifreleme + 72 saat KVKK ihlal prosedürü.',
    },
    page2HardeningChecklist: [
      'Her API uç noktasında nesne düzeyinde yetkilendirme (BOLA/IDOR kontrolü) uygula.',
      'Parolaları ASLA düz metin veya MD5/SHA1 olarak tutma; Argon2id veya bcrypt kullan.',
      'Veri tabanında saklama süresi dolan kişisel verileri otomatik anonimleştir veya imha et.',
      'Güvenlik ekibi ve hukuk birimi arasında 72 saatlik KVKK ihlal bildirim köprüsü kur.',
    ],
    page3TerminalSummary:
      'Bu denetim adımları veri tabanı erişim kayıtlarını izlemeyi, parola özetleme gücünü doğrulamayı ve kişisel veri alanlarının maskelenip maskelenmediğini kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Sistemi kilitlemeden yalnızca izinsiz olarak içerideki kayıtları okuyup çıkmak suç sayılır mı?',
        answer:
          'Evet. TCK Madde 243 uyarınca bir bilişim sistemine hukuka aykırı girmek veya orada kalmaya devam etmek veri değiştirilmese bile başlı başına suçtur.',
      },
      {
        question: 'Bir veri tabanı çalındığında verilerin güçlü şifreli olması KVKK bildirim yükümlülüğünü nasıl etkiler?',
        answer:
          'Veriler güçlü biçimde şifrelenmiş ve şifreleme anahtarı ele geçirilmemişse sızma riski önemli ölçüde düşer; yine de risk değerlendirmesi yapılıp yasal danışmanlık ve olay raporu hazırlanmalıdır.',
      },
    ],
  },
  'cld-07-savunma-strateji': {
    analogyTitle: 'Kale Surları, Hendek, Nöbet Kulesi ve İç Kasa Zinciri',
    analogyText:
      'Bilgi Güvenliği Derneği (BGD) *Siber Güvenlik ve Savunma: Farkındalık ve Caydırıcılık* kitabında da vurgulandığı üzere tek bir kalın duvar hiçbir kaleyi korumaz; dış hendek, kapı kontrolü, nöbet kuleleri, iç avlu ve kilitli hazine odası birbirini tamamlamalıdır.',
    whyItMatters:
      'Antivirüs veya güvenlik duvarı tek başına satın alınarak güvenlik sağlanamaz; BGD çerçevesinde insan farkındalığı, önleme, tespit, müdahale ve kurtarma adımları bütünsel bir stratejiyle işletilmelidir.',
    page1DeepTheory: [
      'Prof. Dr. Şeref Sağıroğlu ve Prof. Dr. Mustafa Alkan editörlüğündeki **BGD Siber Güvenlik ve Savunma: Farkındalık ve Caydırıcılık** eserinde savunma stratejisi yalnızca teknik cihazlardan değil; **İnsan, Süreç ve Teknoloji** üçlüsünün uyumundan oluşur. Farkındalık olmadan teknoloji baypas edilir, süreç olmadan teknoloji yönetilemez.',
      '**Derinlemesine Savunma (Defense-in-Depth)** yaklaşımı dış çevreden en içteki veriye kadar katmanlı kalkanlar kurar: Ağ katmanı (WAF/Firewall/IDS), Uç nokta katmanı (EDR/Sertleştirme), Kimlik katmanı (MFA/IAM), Uygulama katmanı (Güvenli Kod) ve Veri katmanı (Şifreleme/Yedekleme).',
      'BGD yaklaşımında teknik savunma adımları **5 Evreli Karşı Koyma Döngüsü** ile yaşatılır: (1) Tanımla (Varlık ve risk envanteri), (2) Koru (Sertleştirme ve erişim kontrolü), (3) Tespit Et (SIEM/SOC sürekli izleme), (4) Müdahale Et (İzolasyon ve zararlı temizliği) ve (5) Kurtar (Güvenli yedekten dönüş ve ders çıkarma).',
    ],
    page1SystemFlowSteps: [
      'Varlık ve farkındalık temeli: Kurumdaki tüm kritik sistemler ve zayıf insan halkaları belirlenip sürekli farkındalık eğitimi verilir.',
      'Katmanlı koruma ve tespit: Güvenlik duvarı, WAF, MFA ve EDR aynı anda çalışır ve tüm günlükler SIEM ekranında korelasyonla izlenir.',
      'Hızlı müdahale ve ders çıkarma: Tespit edilen tehdit oyun kitabına (Playbook) göre izole edilir, güvenli yedekten dönülür ve yeni kural yazılarak döngü güçlendirilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Derinlemesine Savunma',
        mechanismOrCommand: 'Defense-in-Depth (Çok Katmanlı)',
        howItWorksPlain: 'Bir güvenlik katmanı aşılsa bile saldırganı hemen arkasındaki başka bir bağımsız kontrolün durdurması prensibidir.',
        defenseOrWarningNote: 'Tek noktaya güvenmek (Single Point of Security Failure) yasaktır.',
      },
      {
        term: 'Farkındalık ve Eğitim (BGD)',
        mechanismOrCommand: 'İnsan Güvenlik Duvarı',
        howItWorksPlain: 'Çalışan ve vatandaşların tehditleri tanıyıp refleks olarak güvenli karar verebilme düzeyini artıran sürekli programdır.',
        defenseOrWarningNote: 'Yılda bir slayt okutmak yerine uygulamalı oltalama tatbikatları yapılmalıdır.',
      },
      {
        term: 'SOC & SIEM',
        mechanismOrCommand: 'Merkezi İzleme & Korelasyon',
        howItWorksPlain: 'Tüm sistemlerden toplanan günlükleri tek noktada birleştirip 7/24 saldırı örüntülerini yakalayan güvenlik operasyon merkezidir.',
        defenseOrWarningNote: 'Log toplamak yetmez; doğru alarm kuralları (Use-Case) ve triyaj süresi gerekir.',
      },
      {
        term: 'Olay Müdahale Döngüsü',
        mechanismOrCommand: 'Hazırlık -> Tespit -> İzole -> Kurtar',
        howItWorksPlain: 'Bir saldırı gerçekleştiğinde panik yerine önceden prova edilmiş sırayla sistemi durdurma, temizleme ve ayağa kaldırma metodolojisidir.',
        defenseOrWarningNote: 'Saldırı sonrasında kök neden kapatılmazsa saldırgan aynı kapıdan geri girer.',
      },
    ],
    page2AttackVector: {
      title: 'Tek Katmanlı Çevre Güvenliğine Güvenip İç Ağı Açık Bırakma',
      explanation:
        'Kurum tüm bütçesini yalnızca dış güvenlik duvarına yatırır ancak iç ağda segmentasyon, MFA ve merkezi loglama olmadığı için tek bir çalışanın bilgisayarı üzerinden tüm sunucular düşürülür.',
      exampleScenario:
        'Yumuşak iç ağa (Flat Network) sızan zararlı yazılımın sunucu VLAN’larına kısıtsız erişerek 15 dakika içinde tüm veri tabanlarını şifrelemesi.',
    },
    page2DefenseArchitecture: {
      title: 'İnsan + Süreç + 5 Katmanlı Teknoloji Savunması',
      explanation:
        'BGD çerçevesinde varlık sınıflandırması, kullanıcı farkındalığı, katmanlı teknik sertleştirme ve SIEM/SOC sürekli izleme tek stratejide birleştirilir.',
      mitigationSummary:
        'Farkındalık eğitimi + 5 katmanlı teknik savunma + SIEM/EDR korelasyonu + kurtarma tatbikatı.',
    },
    page2HardeningChecklist: [
      'Kurumdaki kritik veri ve sistemlerin güncel varlık envanterini çıkar.',
      'Ağı kullanıcı, sunucu ve yönetim bölgelerine (VLAN) ayır ve aralarına güvenlik duvarı kuralı koy.',
      'Firewall, AD, VPN, DB ve Web sunucusu loglarını merkezi SIEM üzerinde korelasyona bağla.',
      'Yılda en az iki kez siber farkındalık tatbikatı ve olay müdahale masa başı simülasyonu yap.',
    ],
    page3TerminalSummary:
      'Bu uygulama adımları merkezi loglama servislerini kontrol etmeyi, açık ağ portlarını doğrulamayı ve savunma katmanlarının sağlık durumunu tek komutta görmeyi öğretir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Siber güvenlikte yalnızca en pahalı güvenlik duvarını almak neden tek başına yeterli değildir?',
        answer:
          'Çünkü saldırılar çoğu zaman şifreli web trafiğinden, çalınan kullanıcı parolalarından veya iç ağdaki yamasız yazılımlardan girer; kimlik, uç nokta, uygulama ve farkındalık katmanları da korunmalıdır.',
      },
      {
        question: 'BGD kitabındaki siber savunma stratejisinin üç temel bileşeni nedir?',
        answer:
          'İnsan (farkındalık ve yetkinlik), Süreç (politikalar, standartlar ve olay müdahale planları) ile Teknoloji (katmanlı önleme, tespit ve kurtarma araçları).',
      },
    ],
  },
  'cld-08-hibrit-savas-caydiricilik': {
    analogyTitle: 'Klasik Savunmanın Yanına Görünmez Caydırıcı Güç Koymak',
    analogyText:
      'Bir ülkenin sınır güvenliği yalnızca kurşunları durdurmaya çalışırsa düşman maliyet ödemeden sürekli yeni atış yapar; ancak saldırgan kimliğinin tespit edileceği (Atıf) ve ağır bir hukuki/teknik bedel ödeyeceği (Caydırıcılık) bilindiğinde saldırı motivasyonu kırılır.',
    whyItMatters:
      'Modern çatışmalar ve jeopolitik krizler artık doğrudan enerji santrallerini, hastaneleri ve finansal takas sistemlerini hedef alan hibrit operasyonlarla yürütülmektedir.',
    page1DeepTheory: [
      'BGD *Siber Güvenlik ve Savunma: Farkındalık ve Caydırıcılık* kitabında Mustafa Şenol ve diğer uzmanların incelediği **Hibrit Savaş** kavramı; geleneksel askeri veya ekonomik baskı araçlarının, koordineli siber saldırılar, dezenformasyon ve kritik altyapı sabotajlarıyla eşzamanlı yürütülmesidir.',
      'Siber dünyada **Caydırıcılık (Deterrence)** iki ana ayak üzerinde yükselir: **Engelleyerek Caydırıcılık (Deterrence by Denial)** sistemleri o kadar dirençli kılar ki saldırganın maliyeti elde edeceği kazancı aşar; **Cezalandırarak/Atıfla Caydırıcılık (Deterrence by Punishment & Attribution)** ise saldırının arkasındaki faili dijital adli tıp ve istihbaratla tespit edip hukuki, ekonomik ve diplomatik yaptırım uygulanmasını sağlar.',
      'Enerji (SCADA/ICS), su arıtma, hastane ve finans gibi kritik altyapılarda **OT (Operasyonel Teknoloji)** ve **IT (Bilgi Teknolojisi)** ağlarının fiziksel/mantıksal DMZ katmanıyla sıkıca ayrılması, ağ diyotları (Data Diode) kullanılması ve manuel güvenli kapanma (Fail-Safe) prosedürlerinin hazır tutulması hayati önem taşır.',
    ],
    page1SystemFlowSteps: [
      'Hibrit saldırı hazırlığı: Rakip aktör dezenformasyon kampanyasıyla eşzamanlı olarak kritik altyapının IT ağından OT/SCADA katmanına sızmaya çalışır.',
      'IT/OT izolasyonu ve adli izleme: Hava boşluklu/tek yönlü veri diyotu geçişi korur ve ağdaki anormal PLC komutları algılanır.',
      'Atıf ve caydırıcı yanıt: TTP ve zararlı yazılım imzalarıyla saldırgan atfı yapılır; diplomatik/hukuki yaptırım ve ağ sertleştirmesi uygulanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Hibrit Savaş',
        mechanismOrCommand: 'Siber + Dezenformasyon + Altyapı',
        howItWorksPlain: 'Konvansiyonel yöntemlerin, siber saldırılar ve toplumsal algı operasyonlarıyla birleştirilerek devlet/kurum direncinin kırılmasıdır.',
        defenseOrWarningNote: 'Tekil teknik ekipler değil ulusal sivil-askeri koordinasyon gerektirir.',
      },
      {
        term: 'Siber Caydırıcılık (BGD)',
        mechanismOrCommand: 'Denial + Attribution & Cost',
        howItWorksPlain: 'Saldırganı hem yüksek teknik dirençle umutsuzluğa düşürmek hem de yakalanma ve ağır bedel ödeme riskini artırarak saldırıdan vazgeçirmektir.',
        defenseOrWarningNote: 'Güçlü yedeklilik caydırıcılığın en sessiz ama en etkili parçasıdır.',
      },
      {
        term: 'OT / SCADA Güvenliği',
        mechanismOrCommand: 'Purdue Modeli & Data Diode',
        howItWorksPlain: 'Fiziksel valfleri, türbinleri ve üretim hatlarını yöneten endüstriyel kontrol ağlarının kurumsal ofis ağından yalıtılarak korunmasıdır.',
        defenseOrWarningNote: 'SCADA/PLC cihazları internete (Shodan’a) asla doğrudan açık bırakılmamalıdır.',
      },
      {
        term: 'Atıf (Attribution)',
        mechanismOrCommand: 'MITRE ATT&CK & Dijital Adli Tıp',
        howItWorksPlain: 'Kullanılan araçlar (TTP), derleme saat dilimi ve altyapı izlerinden saldırının arkasındaki tehdit aktörünü bilimsel olarak belirleme sürecidir.',
        defenseOrWarningNote: 'Acele ve kanıtsız atıf yanıltıcı bayrak (False Flag) tuzaklarına düşürebilir.',
      },
    ],
    page2AttackVector: {
      title: 'Ofis E-postası Üzerinden Endüstriyel SCADA Kontrol Ağına Sıçrama',
      explanation:
        'Kurumsal ofis ağı ile fabrika/santral OT ağı arasında tek yönlü geçiş veya güvenlik duvarı izolasyonu yoksa ofis bilgisayarına gelen oltalama makrosu doğrudan PLC cihazlarını durdurabilir.',
      exampleScenario:
        'Bir su veya elektrik tesisinde ofis muhasebe bilgisayarından paylaşımlı ağ köprüsü üzerinden kontrol bilgisayarına sıçrayan saldırının pompaları devre dışı bırakması.',
    },
    page2DefenseArchitecture: {
      title: 'Purdue Modeli ile Katı IT/OT Ayrımı + Tek Yönlü Veri Diyodu',
      explanation:
        'Endüstriyel ağ katmanlara (Level 0–5) bölünür; üretim verisi dışarıya izleme için yalnızca tek yönlü veri diyodu ile çıkar ve harici USB kullanımı donanımsal olarak kilitlenir.',
      mitigationSummary:
        'Purdue segmentasyonu + tek yönlü veri akışı + SCADA whitelist + manuel acil kontrol planı.',
    },
    page2HardeningChecklist: [
      'Kurumsal IT ağı ile üretim/SCADA OT ağını araya DMZ ve güvenlik duvarı koyarak fiziksel/mantıksal ayır.',
      'Endüstriyel kontrol sistemlerinde harici USB portlarını fiziksel ve yazılımsal olarak kilitle.',
      'SCADA/ICS protokolleri için (Modbus, DNP3) yalnızca bilinen beyaz liste komutlarına izin ver.',
      'Kritik tesislerde dijital kontrol devreden çıktığında devreye alınacak manuel güvenli işletim planını prova et.',
    ],
    page3TerminalSummary:
      'Bu uygulama adımları kritik ağ segmentlerinde açık endüstriyel port taramayı, zararlı yazılım adli izlerini doğrulamayı ve ağ bağlantılarının izolasyonunu kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Siber güvenlikte “Engelleyerek Caydırıcılık” (Deterrence by Denial) ne anlama gelir?',
        answer:
          'Sistemleri dayanıklı, yedekli ve hızlı kurtarılabilir kılıp saldırganın harcayacağı emeğin elde edeceği zarardan büyük olmasını sağlayarak saldırıyı anlamsız hâle getirmektir.',
      },
      {
        question: 'Endüstriyel kontrol (OT) sistemlerinde IT ortamındaki klasik “hemen otomatik yama geç” kuralı neden dikkatle uygulanır?',
        answer:
          '7/24 kesintisiz çalışan türbin veya tıbbi cihazların aniden yeniden başlatılması fiziksel hasara veya can güvenliği riskine yol açabilir; önce test ortamında denenip planlı bakım penceresinde uygulanır veya sanal yama (Virtual Patching) kullanılır.',
      },
    ],
  },
  'cld-09-mobil-guvenlik': {
    analogyTitle: 'Cebindeki Akıllı Cihazın Kapılarını Sadece İhtiyacın Kadar Açmak',
    analogyText:
      'El feneri uygulaması telefon rehberine, mikrofonuna ve arka planda SMS’lerine erişim istiyorsa bu durum yalnızca pil takmak için evin tüm anahtarlarını tamirciye bırakmaya benzer. Mobil güvenlikte her izin gereklilik süzgecinden geçmelidir.',
    whyItMatters:
      'Bankacılık, kimlik doğrulama (MFA), e-Devlet ve kurumsal yazışmaların çoğu artık akıllı telefonlardan yürütüldüğü için cihazın ele geçirilmesi tüm dijital kimliğinizin düşmesi demektir.',
    page1DeepTheory: [
      'Mobil cihaz güvenliği üç katmandan oluşur: **İşletim sistemi katmanı** (güncel Android/iOS yamaları, kilit ekranı şifrelemesi, Root/Jailbreak olmaması), **Uygulama ve izin katmanı** (resmi mağaza dışı APK kurulumunu kapatma, kamera/mikrofon/konum/SMS erişimlerini en aza indirme) ve **Ağ iletişim katmanı** (halka açık Wi-Fi riskleri ve sertifika sabitleme).',
      'Kötü amaçlı mobil yazılımlar özellikle **Erişilebilirlik Hizmeti (Accessibility Service)** veya sahte sistem güncellemesi maskesiyle ekranı okuyup bankacılık tek kullanımlık SMS/uygulama kodlarını otomatik çalabilir. Bu nedenle Google Play Protect dışında bilinmeyen kaynaklardan APK kurulumu ciddi bir risktir.',
      'Geliştirici tarafında ise OWASP MASVS rehberine göre hassas belirteçler `SharedPreferences` içinde düz metin tutulmamalı, Android Keystore / iOS Keychain donanım kasasında korunmalı ve kritik bankacılık çağrılarında SSL Pinning uygulanmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Tehlikeli izin veya sahte APK: Kullanıcı resmi mağaza dışından indirdiği sahte uygulamaya Erişilebilirlik veya SMS okuma izni verir.',
      'Ekran okuma ve oturum çalma: Zararlı yazılım gerçek bankacılık ekranı açıldığında üzerine sahte katman (Overlay) çizer veya gelen OTP’yi yakalar.',
      'Savunma ve yalıtım: İşletim sistemi güncelliği, izin denetimi, donanım anahtar deposu (Keystore) ve kurumsal MDM cihaz politikası riski keser.',
    ],
    page2GlossaryRows: [
      {
        term: 'Accessibility Abuse (Erişilebilirlik İstismarı)',
        mechanismOrCommand: 'Ekran Okuma & Otomatik Tıklama',
        howItWorksPlain: 'Engelli kullanıcılar için geliştirilen ekran okuma iznini bankacılık zararlılarının parola/OTP çalmak için kötüye kullanmasıdır.',
        defenseOrWarningNote: 'Güvenilmeyen hiçbir uygulamaya Erişilebilirlik izni verilmemelidir.',
      },
      {
        term: 'Keystore / iOS Keychain',
        mechanismOrCommand: 'Donanım Destekli Gizli Kasa',
        howItWorksPlain: 'Mobil uygulamanın şifreleme anahtarlarını ve oturum tokenlarını telefonun güvenli donanım alanında saklama mekanizmasıdır.',
        defenseOrWarningNote: 'Düz JSON/SharedPreferences içinde asla token tutulmamalıdır.',
      },
      {
        term: 'Root / Jailbreak Riski',
        mechanismOrCommand: 'Uygulama Kum Havuzu (Sandbox) Kırılması',
        howItWorksPlain: 'Cihazın varsayılan güvenlik sınırlarını kaldırarak bir uygulamanın diğer uygulamaların özel verilerini okuyabilmesine yol açmasıdır.',
        defenseOrWarningNote: 'Finans ve kurumsal MDM uygulamaları Root/Jailbreak tespitinde erişimi kısıtlar.',
      },
      {
        term: 'Juice Jacking & Açık Wi-Fi',
        mechanismOrCommand: 'USB Veri Hattı & MitM',
        howItWorksPlain: 'Havalimanı/kafe genel USB şarj noktaları veya şifresiz Wi-Fi ağları üzerinden cihaza yetkisiz erişim/trafik dinleme tehlikesidir.',
        defenseOrWarningNote: 'Kendi adaptörünü veya USB veri engelleyici (Data Blocker) kullan ve açık Wi-Fi’da VPN tercih et.',
      },
    ],
    page2AttackVector: {
      title: 'Resmi Mağaza Dışı APK ile Bankacılık Ekranını Taklit Etme (Overlay)',
      explanation:
        '“Kargo takip” veya “Vergi iadesi” linkiyle indirilen APK dosyası arka planda Erişilebilirlik izni alıp gerçek banka uygulamasının üzerine aynı tasarımda sahte bir giriş penceresi yerleştirir.',
      exampleScenario:
        'Kullanıcı gerçek banka ikonuna bastığını sanırken bilgilerini sahte katmana yazar ve uygulama aynı anda gelen SMS kodunu okuyup saldırgan sunucusuna iletir.',
    },
    page2DefenseArchitecture: {
      title: 'Katı Mağaza Politikası + Donanım Anahtar Kasası + SSL Pinning',
      explanation:
        'Son kullanıcı tarafında bilinmeyen kaynaklar kapalı tutulup izinler denetlenir; geliştirici tarafında ise Keystore/Keychain, Root kontrolü ve TLS sertifika sabitleme uygulanır.',
      mitigationSummary:
        'Bilinmeyen APK engeli + minimum izin + Keystore/Keychain + TLS Pinning.',
    },
    page2HardeningChecklist: [
      'Ayarlar > Güvenlik altından bilinmeyen kaynaklardan uygulama (APK) yüklemeyi kapalı tut.',
      'Mikrofon, kamera, konum ve rehber izinlerini yalnızca “Uygulamayı kullanırken” düzeyine çek.',
      'SIM kartına PIN kilidi koy ve mobil hat numarası üzerinden SMS yerine Authenticator/Passkey MFA tercih et.',
      'Uygulama geliştirirken hassas verileri loga yazma; Keystore/Keychain ve Certificate Pinning kullan.',
    ],
    page3TerminalSummary:
      'Bu ADB ve mobil denetim komutları Android cihazdaki yüklü paketlerin tehlikeli izinlerini listelemeyi, hata ayıklama (USB Debugging) durumunu kontrol etmeyi ve güvenlik doğrulaması yapmayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'SMS yerine uygulama tabanlı doğrulama (Authenticator) veya Passkey kullanmak SIM Swap saldırısına karşı neden daha güvenlidir?',
        answer:
          'SIM kopyalama saldırısında saldırgan telefon numarasını üzerine alsa bile Authenticator cihazdaki yerel gizli anahtara, Passkey ise donanım kasasına bağlı olduğu için başka cihazda üretilemez.',
      },
      {
        question: 'Mobil uygulama geliştiricisi kullanıcı oturum tokenını neden düz SharedPreferences içine yazmamalıdır?',
        answer:
          'Rootlu cihazlarda veya yedek alma süreçlerinde düz XML dosyaları kolayca okunabilir; donanım destekli EncryptedSharedPreferences / Keychain kullanmak zorunludur.',
      },
    ],
  },
};
