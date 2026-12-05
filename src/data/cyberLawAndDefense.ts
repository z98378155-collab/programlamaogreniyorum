import type { CyberModule } from './cyberSecurity';

export const CYBER_LAW_DEFENSE_MODULES: CyberModule[] = [
  // ==================== BÖLÜM A: FINTECH & KURUMSAL SİBER GÜVENLİK 101 ====================
  {
    id: 'cld-01-fintech-ransomware',
    number: 1,
    shortTitle: 'FinTech: Fidye Yazılımları & İş Sürekliliği',
    title: 'FinTech & Kurumsal Güvenlik: Fidye Yazılımları (Ransomware) ve Korunma',
    focusTag: 'FinTech Güvenlik 101',
    whatItDoes:
      'Finansal sistemleri ve kurumları hedef alan fidye yazılımlarının (Ransomware) nasıl bulaştığını, verileri nasıl kilitlediğini ve fidye ödemeden iş sürekliliğinin nasıl sağlandığını açıklar.',
    howSystemWorks:
      'Fidye yazılımı genellikle sahte fatura/kargo eki veya açık bırakılan uzak masaüstü (RDP) bağlantısıyla ağa girer; önce paylaşımlı klasör ve yedeklere yayılır, ardından güçlü şifreleme ile dosyaları kilitleyerek fidye ister. Kurumlar ağ segmentasyonu, değişmez (immutable) çevrimdışı yedekler ve EDR korumasıyla saldırıyı büyümeden durdurur.',
    concepts: [
      {
        heading: 'Çift Şantaj (Double Extortion) Yöntemi',
        body: 'Modern fidye yazılımı grupları yalnızca dosyaları şifrelemekle kalmaz; şifrelemeden önce hassas müşteri ve finans kayıtlarını gizlice dışarı sızdırır. Kurum yedeklerinden dönse bile verileri internette yayımlamakla tehdit eder. Bu nedenle hem şifrelemeyi önlemek hem de anormal veri çıkışını (DLP) izlemek zorunludur.',
      },
      {
        heading: '3-2-1-1-0 Yedekleme Stratejisi',
        body: 'Kritik verinin en az 3 kopyası, 2 farklı ortamda, 1 kopyası kurum dışında (offsite), 1 kopyası ağdan tamamen kopuk veya değiştirilemez (offline/immutable) biçimde tutulmalı ve düzenli geri yükleme testiyle 0 hata doğrulanmalıdır.',
        example: 'Örnek: Banka veya e-ticaret veritabanının günlük şifreli yedeğinin yalnızca okunabilir (WORM) depolamada saklanması, fidye yazılımının yedekleri silmesini engeller.',
      },
      {
        heading: 'Olay Anında İlk 3 Müdahale Adımı',
        body: 'Şüpheli şifreleme başladığında cihazın ağ kablosu/Wi-Fi bağlantısı hemen kesilerek (kapatmadan izole ederek) ağdaki diğer bilgisayarlara yayılım durdurulur; güvenlik ekibine (SOME/SOC) bildirim yapılır ve adli inceleme sonrası temiz yedekten dönüş başlatılır.',
      },
    ],
    terminalTitle: 'Ransomware Önleme & İş Sürekliliği Kontrol Listesi',
    terminalLines: [
      '# 1. Uzak Masaüstü (RDP: 3389) portunu asla doğrudan internete açma (VPN + MFA kullan)',
      '# 2. E-posta eklerinde makro çalıştırmayı (.docm / .xlsm) varsayılan olarak engelle',
      '# 3. Ağ segmentasyonu uygula: Muhasebe, sunucu ve misafir ağlarını VLAN ile ayır',
      '# 4. 3-2-1-1-0 kuralıyla değiştirilemez (immutable) yedek al ve ayda bir geri yükleme test et',
      '# 5. Çalışan bilgisayarlarına yönetici (Administrator) yetkisi verme (Least Privilege)',
    ],
    keyTakeaways: [
      'Fidye ödemek verilerin geri geleceğini garanti etmez ve kurumu tekrar hedef hâline getirir; asıl çözüm değiştirilemez yedeklemedir.',
      'Ağ segmentasyonu, bir bilgisayara bulaşan fidye yazılımının tüm kuruma yayılmasını engeller.',
      'E-posta güvenliği, yama yönetimi ve MFA birlikte fidye yazılımı giriş yollarının büyük çoğunluğunu kapatır.',
    ],
    quiz: {
      question:
        'Bir fidye yazılımının kurum yedeklerini de şifreleyip silememesi için yedekleme mimarisinde hangi özellik kritik önem taşır?',
      options: [
        'Yedekleri masaüstünde açık bir klasörde tutmak',
        'Ağdan izole (offline) veya değiştirilemez (immutable) kopya saklamak',
        'Yedek dosya adını gizlemek',
      ],
      correctIndex: 1,
      explanation:
        'Ağdan kopuk veya değiştirilemez (immutable) yedeklere zararlı yazılım erişip değişiklik yapamadığı için güvenli geri dönüş sağlanır.',
    },
  },
  {
    id: 'cld-02-fintech-sosyal-muhendislik',
    number: 2,
    shortTitle: 'FinTech: Sosyal Mühendislik & Oltalama',
    title: 'Sosyal Mühendislik, Oltalama (Phishing) Teknikleri ve İnsan Faktörü',
    focusTag: 'FinTech Güvenlik 101',
    whatItDoes:
      'En güçlü güvenlik duvarlarını bile aşabilen insan odaklı manipülasyon saldırılarını (Phishing, Spear Phishing, Vishing, Smishing, BEC) ve bunlara karşı pratik doğrulama reflekslerini öğretir.',
    howSystemWorks:
      'Sosyal mühendislik teknik bir yazılım açığından ziyade aciliyet, korku, otorite veya merak duygularını tetikler. Saldırgan banka, yönetici veya kargo firması kılığına girerek kurbanı sahte giriş sayfasına yönlendirir ya da tek kullanımlık SMS onay kodunu paylaşmaya ikna eder.',
    concepts: [
      {
        heading: 'Oltalama (Phishing) Çeşitleri',
        body: 'Klasik Phishing binlerce kişiye toplu sahte e-posta gönderir. Hedefli Oltalama (Spear Phishing) belirli bir çalışanı veya finans yöneticisini sosyal medya/kurum bilgilerini toplayarak kişiselleştirilmiş mesajla hedefler. Smishing SMS üzerinden, Vishing ise telefon aramasıyla (sahte çağrı merkezi) kimlik bilgisi toplar.',
      },
      {
        heading: 'İş E-Postası Ele Geçirme (BEC) ve Sahte Ödeme Talepleri',
        body: 'Finans departmanlarında en maliyetli saldırılardan biri BEC (Business Email Compromise) yöntemidir. Saldırgan, genel müdür veya tedarikçi adresine çok benzeyen bir alan adından ("fatura IBAN’ımız değişti, acil ödeme yapın") e-posta gönderir. Korunma yolu: IBAN veya yüksek tutarlı transfer değişikliklerini mutlaka önceden bilinen telefon numarasından sesli teyit etmektir.',
        example: 'Dikkat: `banka-guvenlik-tr.com` gibi taklit alan adları veya `l` (küçük L) yerine `I` (büyük i) kullanılan karakter oyunları (Typosquatting) sıkça kullanılır.',
      },
      {
        heading: 'E-Posta Kimlik Doğrulama Kalkanı (SPF, DKIM, DMARC)',
        body: 'Kurumlar kendi alan adları adına sahte e-posta gönderilmesini teknik olarak engellemek için DNS kayıtlarında SPF (yetkili gönderici sunucular), DKIM (kriptografik e-posta imzası) ve DMARC (doğrulanmayan mailleri reddetme politikası) standartlarını yapılandırır.',
      },
    ],
    terminalTitle: 'Şüpheli Mesajı 10 Saniyede Analiz Etme Kontrol Listesi',
    terminalLines: [
      '# 1. Gönderen adresinin görünen adına değil, gerçek alan adına (@ sonrası) bak',
      '# 2. Bağlantıya tıklamadan üzerine gelerek hedef URL’yi kontrol et',
      '# 3. "Hesabınız 1 saat içinde kapanacak / Acil havale" gibi panik dilinden şüphelen',
      '# 4. Banka ve kurumlar asla SMS onay kodunu, kart PIN’ini veya parolanı istemez',
      '# 5. Kritik finansal talepleri mutlaka farklı bir kanaldan (kayıtlı telefon) doğrula',
    ],
    keyTakeaways: [
      'Sosyal mühendislik teknolojiyi değil, acele karar verme ve otoriteye güvenme psikolojisini hedefler.',
      'IBAN değişikliği ve acil para transferi talepleri daima ikinci bir bağımsız kanaldan sesli doğrulanmalıdır.',
      'SPF, DKIM ve DMARC kayıtları kurum alan adının oltalama e-postalarında taklit edilmesini önler.',
    ],
    quiz: {
      question:
        'Bir kurumun finans çalışanına, yöneticisinin e-posta adresine çok benzeyen sahte bir adresten "acil IBAN değişikliği" mesajı gönderilmesi hangi saldırı türüne örnektir?',
      options: ['BEC / Hedefli Oltalama (Spear Phishing)', 'UDP Flood', 'Disk Şifreleme'],
      correctIndex: 0,
      explanation:
        'Kişiye ve kuruma özel hazırlanan, finansal transferi manipüle eden sahte yönetici/tedarikçi e-postaları BEC ve hedefli oltalama kapsamındadır.',
    },
  },
  {
    id: 'cld-03-fintech-etik-standartlar',
    number: 3,
    shortTitle: 'FinTech: Bilişim Etiği, PCI-DSS & Uyum',
    title: 'Finansal Teknolojilerde Siber Suçlar, Bilişim Etiği ve Uyum Standartları',
    focusTag: 'FinTech Güvenlik 101',
    whatItDoes:
      'Ödeme sistemleri, açık bankacılık ve FinTech uygulamalarında uygulanan uluslararası güvenlik standartlarını (PCI-DSS, ISO 27001, BDDK kuralları) ve bilişim etiği ilkelerini açıklar.',
    howSystemWorks:
      'Finansal teknolojilerde güvenlik yalnızca "iyi niyetle" değil, zorunlu denetimler ve teknik standartlarla yürütülür. Kart verilerinin saklanmasından API token güvenliğine kadar her katman şifreleme, güçlü kimlik doğrulama (SCA / 3D Secure) ve düzenli sızma testiyle denetlenir.',
    concepts: [
      {
        heading: 'PCI-DSS (Ödeme Kartı Sektörü Veri Güvenliği Standardı)',
        body: 'Kredi veya banka kartı bilgisini işleyen, ileten veya saklayan her e-ticaret ve FinTech şirketi PCI-DSS kurallarına uymak zorundadır. CVV güvenlik kodu hiçbir koşulda saklanamaz; kart numarası (PAN) ise yalnızca güçlü şifreleme veya tokenizasyon (Tokenization) ile korunur.',
      },
      {
        heading: 'Güçlü Müşteri Doğrulaması (SCA) ve Açık Bankacılık API Güvenliği',
        body: 'Ödeme işlemlerinde en az iki bağımsız faktör (bildiğin: parola + sahip olduğun: mobil onay / olduğun: biyometri) istenir. Açık bankacılık API’lerinde OAuth 2.0, karşılıklı TLS (mTLS) ve kısa ömürlü erişim jetonları ile veriler korunur.',
      },
      {
        heading: 'Bilişim Etiği ve Sorumlu Zafiyet Bildirimi',
        body: 'Bilişim etiği; başkalarının mahremiyetine saygı duymayı, sistem kaynaklarını izinsiz kullanmamayı ve tespit edilen güvenlik açıklarını kötüye kullanmadan ilgili kuruma veya USOM’a sorumlu biçimde bildirmeyi (Responsible Disclosure) gerektirir.',
        example: 'Örnek: Birçok banka ve teknoloji şirketi, etik araştırmacıların izinli kapsamda bulduğu açıkları ödüllendirdiği Bug Bounty (Ödül Avcılığı) programları yürütür.',
      },
    ],
    terminalTitle: 'FinTech Uygulaması Güvenlik & Uyum Çekirdek Kuralları',
    terminalLines: [
      '# 1. Kart CVV/CVC kodunu asla veritabanına veya log dosyasına yazma',
      '# 2. Kart bilgisi yerine ödeme sağlayıcısından dönen Token değerini sakla',
      '# 3. Tüm ödeme ve açık bankacılık API’lerinde TLS 1.3 + OAuth 2.0 / mTLS kullan',
      '# 4. Anormal işlem saatleri ve tutarları için gerçek zamanlı Fraud (Dolandırıcılık) kuralı işlet',
      '# 5. Yıllık bağımsız sızma testi ve ISO 27001 / PCI-DSS denetimlerini tamamla',
    ],
    keyTakeaways: [
      'PCI-DSS, ödeme kartı verilerinin güvenli işlenmesini zorunlu kılan küresel standarttır; CVV asla saklanmaz.',
      'Tokenizasyon, gerçek kart numarası yerine tek başına anlamsız bir jeton saklayarak veri sızıntısı riskini azaltır.',
      'Bilişim etiği ve sorumlu bildirim, siber güvenlik mesleğinin temel güvenilirlik ölçütüdür.',
    ],
    quiz: {
      question:
        'Ödeme kartı verilerini işleyen bir FinTech veya e-ticaret uygulamasında PCI-DSS kurallarına göre kesinlikle saklanmaması gereken veri hangisidir?',
      options: ['Sipariş tarihi', 'Kartın arkasındaki CVV/CVC güvenlik kodu', 'Fatura numarası'],
      correctIndex: 1,
      explanation:
        'PCI-DSS standartları gereği yetkilendirme sonrası kartın CVV/CVC güvenlik kodunun veritabanında veya loglarda saklanması kesinlikle yasaktır.',
    },
  },

  // ==================== BÖLÜM B: SİBER GÜVENLİK HUKUKU & MEVZUAT ====================
  {
    id: 'cld-04-turk-siber-hukuku',
    number: 4,
    shortTitle: 'Hukuk: 7545 Sayılı Kanun, SGB & USOM',
    title: 'Türk Siber Güvenlik Hukuku: 7545 Sayılı Kanun, SGB ve USOM Yapısı',
    focusTag: 'Siber Güvenlik Hukuku',
    whatItDoes:
      'Türkiye’de ulusal siber güvenliği düzenleyen 7545 sayılı Siber Güvenlik Kanunu’nun amaçlarını, Siber Güvenlik Başkanlığı (SGB), Siber Güvenlik Kurulu ve USOM/SOME kurumsal mimarisini özetler.',
    howSystemWorks:
      'Ulusal siber güvenlik; politika belirleme (Siber Güvenlik Kurulu), düzenleme/denetleme/koordinasyon (Siber Güvenlik Başkanlığı — SGB) ve teknik olay müdahalesi (USOM ve kurumsal/sektörel SOME’ler) katmanlarıyla bütüncül olarak yönetilir.',
    concepts: [
      {
        heading: '7545 Sayılı Siber Güvenlik Kanunu’nun Temel Çerçevesi',
        body: 'Kanun; Türkiye Cumhuriyeti’nin siber uzaydaki milli gücünü korumayı, kritik altyapıları ve kamu/özel sektör bilişim sistemlerini siber saldırılara karşı dayanıklı kılmayı, yerli ve milli siber güvenlik ürünlerini teşvik etmeyi ve olaylara hızlı müdahale mekanizmaları kurmayı amaçlar.',
      },
      {
        heading: 'Siber Güvenlik Başkanlığı (SGB) ve Siber Güvenlik Kurulu',
        body: '177 sayılı Cumhurbaşkanlığı Kararnamesi ve 7545 sayılı Kanun çerçevesinde kurulan Siber Güvenlik Başkanlığı (SGB), siber güvenlik stratejilerini yürütür, standartları belirler, zafiyet/olay koordinasyonunu sağlar ve denetim yetkisini kullanır. Siber Güvenlik Kurulu ise üst düzey ulusal politika ve strateji kararlarını alır.',
      },
      {
        heading: 'USOM ve SOME (Siber Olaylara Müdahale Ekipleri)',
        body: 'USOM (Ulusal Siber Olaylara Müdahale Merkezi) ülke genelindeki siber tehditleri 7/24 izler, zararlı bağlantıları ve zafiyet bildirimlerini yayımlar. Kurumlar bünyesinde kurulan Kurumsal SOME’ler ve sektör bazlı Sektörel SOME’ler (enerji, bankacılık, sağlık vb.) olayları yerelde yönetip ulusal merkeze raporlar.',
        example: 'Örnek: Bir kamu kurumunda veya bankada kritik bir zafiyet ya da siber olay tespit edildiğinde Kurumsal SOME teknik müdahaleyi başlatır ve belirlenen süre içinde bildirim yükümlülüğünü yerine getirir.',
      },
    ],
    terminalTitle: 'Türkiye Siber Güvenlik Kurumsal Mimari Özeti',
    terminalLines: [
      '# Üst Politika & Strateji  -> Siber Güvenlik Kurulu',
      '# Düzenleme & Denetim      -> Siber Güvenlik Başkanlığı (SGB)',
      '# Ulusal Teknik Koordinasyon -> USOM (Ulusal Siber Olaylara Müdahale Merkezi)',
      '# Sektörel & Kurumsal Müdahale -> Sektörel SOME & Kurumsal SOME Ekipleri',
      '# Temel Yasal Dayanak      -> 7545 Sayılı Siber Güvenlik Kanunu & 177 Sayılı CBK',
    ],
    keyTakeaways: [
      '7545 sayılı Siber Güvenlik Kanunu, ulusal siber güvenlikte yetki, sorumluluk, denetim ve yaptırımları tek çatı altında toplar.',
      'USOM ve SOME ağı, siber saldırılara karşı yalnızca tek bir kurumun değil tüm ülkenin koordineli savunma yapmasını sağlar.',
      'Kritik altyapı işleten kurumlar olay bildirimi, denetim ve teknik standartlara uyum yükümlülüğüne tabidir.',
    ],
    quiz: {
      question:
        'Türkiye’de ulusal düzeyde siber tehditleri izleyen, zararlı bağlantıları ve zafiyet uyarılarını koordine eden teknik merkez hangisidir?',
      options: ['USOM (Ulusal Siber Olaylara Müdahale Merkezi)', 'DNS Kök Sunucusu', 'HTML Konsorsiyumu'],
      correctIndex: 0,
      explanation:
        'USOM, ulusal ölçekte tehdit istihbaratı, uyarılar ve SOME koordinasyonunu yürüten teknik merkezdir.',
    },
  },
  {
    id: 'cld-05-ab-nis2-cra',
    number: 5,
    shortTitle: 'Hukuk: AB NIS 2 Direktifi & CRA Yasası',
    title: 'Uluslararası ve AB Siber Güvenlik Regülasyonları: NIS 2, CRA ve Budapeşte',
    focusTag: 'Siber Güvenlik Hukuku',
    whatItDoes:
      'Avrupa Birliği’nin kritik sektörler için zorunlu tuttuğu NIS 2 Direktifi, dijital ürünler için çıkardığı Siber Dayanıklılık Yasası (CRA) ve uluslararası siber suç iş birliği sözleşmelerini açıklar.',
    howSystemWorks:
      'Siber saldırılar ülke sınırlarını tanımadığı için modern hukuk, güvenlik önlemlerini gönüllülükten çıkarıp yasal zorunluluğa dönüştürmüştür. Hem hizmet sağlayıcılar (NIS 2) hem de yazılım/donanım üreticileri (CRA) tasarım aşamasından itibaren güvenlik (Security by Design) sağlamak zorundadır.',
    concepts: [
      {
        heading: 'AB NIS ve NIS 2 Direktifi (Ağ ve Bilgi Güvenliği)',
        body: 'NIS 2 Direktifi; enerji, ulaşım, bankacılık, sağlık, içme suyu, dijital altyapı ve bulut sağlayıcıları gibi kritik sektörlerde risk yönetimi, tedarik zinciri güvenliği, üst yönetim sorumluluğu ve aşamalı olay bildirimi (24 saat erken uyarı, 72 saat detaylı bildirim) zorunluluğu getirir.',
      },
      {
        heading: 'Siber Dayanıklılık Yasası (CRA — Cyber Resilience Act)',
        body: 'AB pazarına sunulan tüm "dijital öğe içeren ürünler" (IoT cihazları, modemler, yazılımlar, işletim sistemleri) için yaşam döngüsü boyunca güvenlik güncellemesi sunmayı, bilinen kritik açıklarla ürün satmamayı ve güvenlik açığı bildirim mekanizması kurmayı zorunlu kılar.',
        example: 'Mühendislik Etkisi: Yazılım mühendisleri artık ürün çıktıktan sonra değil, geliştirme aşamasında (SBOM — Yazılım Malzeme Listesi ile) tüm bağımlılıkların güvenliğini belgelemek zorundadır.',
      },
      {
        heading: 'Avrupa Konseyi Budapeşte Sözleşmesi ve BM Çerçevesi',
        body: 'Türkiye’nin de taraf olduğu Budapeşte Siber Suçlar Sözleşmesi, sınır ötesi siber suçların soruşturulması, dijital delillerin hızlı korunması ve ülkeler arası adli iş birliği için temel uluslararası hukuk zeminidir.',
      },
    ],
    terminalTitle: 'NIS 2 & CRA Uyum Mühendisliği Temel Gereksinimleri',
    terminalLines: [
      '# 1. Security by Design  -> Ürün varsayılan olarak güvenli ayarlarla gelmeli',
      '# 2. SBOM Yönetimi       -> Kullanılan tüm açık kaynak paketlerin listesi ve zafiyet takibi',
      '# 3. Hızlı Olay Bildirimi -> Kritik siber olayda 24 saat içinde erken uyarı, 72 saatte rapor',
      '# 4. Tedarik Zinciri     -> Üçüncü parti API ve yazılım sağlayıcılarının güvenlik denetimi',
      '# 5. Yaşam Boyu Yama     -> Destek süresi boyunca ücretsiz ve hızlı güvenlik yaması yayınlama',
    ],
    keyTakeaways: [
      'NIS 2 kritik sektör kurumlarına risk yönetimi ve 24/72 saat içinde siber olay bildirimi zorunluluğu getirir.',
      'CRA, yazılım ve IoT üreticilerini varsayılan güvenli tasarım ve düzenli güvenlik yaması sunmakla yükümlü kılar.',
      'Budapeşte Sözleşmesi sınır ötesi siber suçlarda uluslararası delil paylaşımını düzenler.',
    ],
    quiz: {
      question:
        'AB pazarında satılan yazılım ve bağlantılı donanım (IoT) ürünlerinin varsayılan güvenli tasarlanmasını ve destek süresince güvenlik yaması almasını zorunlu kılan düzenleme hangisidir?',
      options: ['Siber Dayanıklılık Yasası (CRA)', 'HTTP 1.1 Protokolü', 'ASCII Standardı'],
      correctIndex: 0,
      explanation:
        'AB Siber Dayanıklılık Yasası (Cyber Resilience Act — CRA), dijital ürün üreticilerine tasarım ve yaşam döngüsü güvenliği zorunluluğu getirir.',
    },
  },
  {
    id: 'cld-06-siber-ceza-kvkk',
    number: 6,
    shortTitle: 'Hukuk: Siber Suçlar, Denetim & KVKK',
    title: 'Siber Ceza Hukuku, Kişisel Verilerin Korunması (KVKK) ve İdari Yaptırımlar',
    focusTag: 'Siber Güvenlik Hukuku',
    whatItDoes:
      'Bilişim sistemine yetkisiz girme, veriyi bozma, siber güvenlik yükümlülüklerinin ihlali, kişisel veri ihlali bildirimi (KVKK 6698) ve idari/cezai yaptırımları sade bir dille öğretir.',
    howSystemWorks:
      'Hukuk sistemi iki koldan yaptırım uygular: Kasıtlı izinsiz erişim, sistemi engelleme veya veri çalma fiilleri ceza hukuku (hapis/adli para cezası) kapsamındadır; kurumların gerekli teknik tedbirleri almaması, denetim yükümlülüğünü aksatması veya veri ihlalini bildirmemesi ise ağır idari para cezalarına yol açar.',
    concepts: [
      {
        heading: 'Temel Bilişim ve Siber Güvenlik Suçları',
        body: 'Türk Ceza Kanunu (TCK 243–245) ve 7545 sayılı Siber Güvenlik Kanunu kapsamında; bir bilişim sistemine hukuka aykırı olarak girmek veya orada kalmak, sistemi engellemek/bozmak, verileri yok etmek/değiştirmek, yasak cihaz veya zararlı program üretip yaymak ve siber güvenlik verilerini izinsiz ifşa etmek ağır ceza yaptırımlarına tabidir.',
      },
      {
        heading: 'Siber Güvenlik Faaliyetlerinde Kişisel Verilerin Korunması (KVKK)',
        body: '6698 sayılı KVKK uyarınca veri sorumluları kişisel verilerin yetkisiz erişime karşı korunması için her türlü teknik ve idari tedbiri almak zorundadır. Siber saldırı sonucu kişisel veriler ele geçirilirse durumun en kısa sürede (en geç 72 saat içinde) Kişisel Verileri Koruma Kuruluna ve etkilenen kişilere bildirilmesi gerekir.',
        example: 'Önemli Denge: Loglama ve güvenlik izleme yapılırken dahi ölçülülük ilkesi gözetilmeli; gereksiz kişisel veri toplanmamalı ve loglar güvenli saklanmalıdır.',
      },
      {
        heading: 'Siber Güvenlik Ürün/Şirket Yükümlülükleri ve Denetim',
        body: 'Kritik altyapılara ürün veya hizmet sunan siber güvenlik şirketleri yetkilendirme, sertifikasyon, bildirim ve bağımsız denetim kurallarına tabidir. Yükümlülük ihlallerinde yüksek idari para cezaları ve faaliyet kısıtlamaları uygulanabilir.',
      },
    ],
    terminalTitle: 'Mühendisler İçin Hukuki Güvenlik & Uyum Hatırlatıcıları',
    terminalLines: [
      '# 1. Yazılı izin olmadan hiçbir siteye/ağa zafiyet taraması veya test aracı çalıştırma!',
      '# 2. KVKK: Kişisel veri sızıntısında Kurula en geç 72 saat içinde ihlal bildirimi yapılır',
      '# 3. Log kayıtları (5651 / kurumsal denetim) bütünlüğü bozulmadan zaman damgalı saklanmalıdır',
      '# 4. Siber güvenlik testlerinde bulguları yalnızca yetkili kurum muhatabıyla şifreli paylaş',
    ],
    keyTakeaways: [
      'İzinsiz bir sisteme "sadece denemek için" dahi girmek veya tarama yapmak hukuken suç teşkil eder.',
      'Kişisel veri sızıntısında teknik müdahalenin yanında KVKK kapsamında 72 saatlik yasal bildirim süreci işletilir.',
      'Siber güvenlik faaliyetleri yürütülürken de kişisel verilerin gizliliği ve ölçülülük ilkesine uyulmalıdır.',
    ],
    quiz: {
      question:
        'Bir kurumda siber saldırı sonucu müşterilerin kişisel verileri sızdırıldığında KVKK uyarınca Kurula bildirim için öngörülen üst süre sınırı nedir?',
      options: ['En geç 72 saat içinde', '1 yıl içinde', 'Bildirim zorunlu değildir'],
      correctIndex: 0,
      explanation:
        'Kişisel veri ihlali öğrenildiğinde veri sorumlusu durumu en kısa sürede ve en geç 72 saat içinde Kurula bildirmekle yükümlüdür.',
    },
  },

  // ==================== BÖLÜM C: SİBER GÜVENLİK VE SAVUNMA (BGD) ====================
  {
    id: 'cld-07-savunma-strateji',
    number: 7,
    shortTitle: 'Savunma: Temel Unsurlar & Karşı Koyma',
    title: 'Siber Güvenlik ve Savunma: Unsurlar, Karşı Koyma Adımları ve Strateji',
    focusTag: 'Siber Savunma & Strateji',
    whatItDoes:
      'Siber savunmayı tekil bir yazılım olarak değil; insan, süreç, teknoloji ve stratejinin birleşimi olarak ele alır ve bir saldırıya karşı koyma adımlarını sistematik biçimde öğretir.',
    howSystemWorks:
      'Etkin bir siber savunma mimarisi beş ardışık yetenek üzerine kurulur: Tanımla (varlık envanteri) → Koru (sıkılaştırma & erişim kontrolü) → Tespit Et (SIEM/IDS) → Müdahale Et (olay yönetimi) → Kurtar (yedeklerden dönüş ve ders çıkarma).',
    concepts: [
      {
        heading: 'Siber Güvenliğin Temel Unsurları: İnsan, Süreç, Teknoloji',
        body: 'En pahalı güvenlik duvarı bile yanlış yapılandırıldığında veya çalışanlar eğitilmediğinde tek başına yetersiz kalır. Sürdürülebilir savunma; nitelikli insan kaynağı (farkındalık ve uzmanlık), tanımlı iş süreçleri (politika, yama takvimi, kriz planı) ve doğru teknolojilerin uyumundan doğar.',
      },
      {
        heading: 'Saldırılara Karşı Koyma ve Olay Müdahale Adımları',
        body: 'Hazırlık → Tespit ve Analiz → Sınırlandırma (Containment: saldırıyı izole etme) → Temizleme (Eradication: zararlıyı ve kök açığı giderme) → İyileştirme (Recovery: sistemleri doğrulayarak açma) → Olay Sonrası Değerlendirme (Lessons Learned).',
        example: 'Örnek: Sadece virüslü dosyayı silip saldırganın girdiği güncel olmayan uygulama açığını kapatmamak, aynı saldırının ertesi gün tekrarlanmasına yol açar.',
      },
      {
        heading: 'Siber Güvenlik Farkındalığı ve Güvenlik Kültürü',
        body: 'Farkındalık tek seferlik bir sunum değil; düzenli oltalama tatbikatları, güncel tehdit bültenleri ve çalışanların şüpheli bir durumu çekinmeden bildirebildiği suçlayıcı olmayan bir güvenlik kültürüdür.',
      },
    ],
    terminalTitle: '5 Aşamalı Siber Savunma Döngüsü (Kurumsal Çerçeve)',
    terminalLines: [
      '# 1. TANIMLA (Identify) : Tüm sunucu, yazılım, kullanıcı ve kritik verileri envanterle',
      '# 2. KORU (Protect)     : Yama, şifreleme, MFA, en az yetki ve ağ segmentasyonu uygula',
      '# 3. TESPİT ET (Detect) : SIEM, IDS/IPS ve uç nokta (EDR) alarmlarıyla anomalileri yakala',
      '# 4. MÜDAHALE (Respond) : SOME ekibiyle etkilenen sistemleri izole et ve kök nedeni çöz',
      '# 5. KURTAR (Recover)   : Temiz yedeklerden ayağa kaldır ve olaydan öğrenilenlerle güçlen',
    ],
    keyTakeaways: [
      'Güvenlik yalnızca teknoloji satın almak değil; insan, süreç ve teknolojinin dengeli orkestrasyonudur.',
      'Olay müdahalesinde zararlıyı silmeden önce saldırının yayılımını izole etmek ve kök açığı bulmak şarttır.',
      'Sürekli farkındalık eğitimi, teknik savunma katmanlarının en kritik tamamlayıcısıdır.',
    ],
    quiz: {
      question:
        'Bir siber saldırı tespit edildiğinde zararlının kurum ağındaki diğer sunuculara sıçramasını durdurmak için uygulanan aşama hangisidir?',
      options: ['Sınırlandırma / İzolasyon (Containment)', 'Yalnızca şifre uzunluğunu değiştirmek', 'Sistemi incelemeden yeniden başlatmak'],
      correctIndex: 0,
      explanation:
        'Sınırlandırma (Containment) aşaması etkilenen cihaz veya hesapları ağdan izole ederek saldırının büyümesini engeller.',
    },
  },
  {
    id: 'cld-08-hibrit-savas-caydiricilik',
    number: 8,
    shortTitle: 'Savunma: Hibrit Savaş, Caydırıcılık & Kritik Altyapı',
    title: 'Hibrit Savaş, Siber Caydırıcılık ve Kritik Altyapıların Korunması',
    focusTag: 'Siber Savunma & Strateji',
    whatItDoes:
      'Siber uzayın kara, deniz, hava ve uzaydan sonra 5. harekât alanı olarak nasıl değerlendirildiğini, hibrit savaş ve siber caydırıcılık kavramlarını ve kritik altyapı güvenliğini anlatır.',
    howSystemWorks:
      'Kritik altyapılar (enerji santralleri, su şebekeleri, ulaşım, finans, sağlık ve haberleşme) endüstriyel kontrol sistemleri (SCADA / OT) ile yönetilir. Bu ağların internetten ve ofis ağlarından (IT) sıkı biçimde ayrılması (Air-Gap / DMZ) ve sürekli izlenmesi ulusal güvenlik düzeyinde önem taşır.',
    concepts: [
      {
        heading: 'Hibrit Savaş ve Siber Caydırıcılık Nedir?',
        body: 'Hibrit savaş; konvansiyonel yöntemlerin yanında siber saldırılar, dezenformasyon ve ekonomik baskıların eş zamanlı kullanılmasıdır. Siber caydırıcılık ise olası bir saldırgana, saldırının maliyetinin elde edeceği kazançtan çok daha yüksek olacağını güçlü savunma dayanıklılığı, hızlı tespit/atfetme (attribution) ve hukuki/stratejik karşılık kapasitesiyle göstermektir.',
      },
      {
        heading: 'Kritik Altyapılar ve IT / OT (SCADA) Güvenliği',
        body: 'Ofis bilgi sistemleri (IT) için ilk öncelik genelde Gizlilik iken; elektrik şebekesi, baraj veya fabrika kontrol sistemlerinde (OT/SCADA) fiziksel can güvenliği ve kesintisiz çalışma (Erişilebilirlik) hayati önceliktir. IT ile OT ağları arasına tek yönlü veri diyotları ve endüstriyel güvenlik duvarları yerleştirilir.',
        example: 'Örnek: Bir elektrik dağıtım şebekesindeki SCADA kontrol ağına ofis e-posta ağı üzerinden erişilememesi, olası bir oltalama saldırısının fiziksel enerji kesintisine dönüşmesini engeller.',
      },
      {
        heading: 'Ulusal Siber Güvenlik Stratejisi ve Yerli Teknoloji',
        body: 'Kritik sistemlerde kullanılan güvenlik duvarı, SIEM, kriptografik modül ve işletim sistemi bileşenlerinde dışa bağımlılığı azaltmak, ulusal tehdit istihbaratı paylaşımı yapmak ve düzenli ulusal siber tatbikatlar düzenlemek stratejik dayanıklılığı artırır.',
      },
    ],
    terminalTitle: 'Kritik Altyapı (IT / OT) Savunma Mimarisi İlkeleri',
    terminalLines: [
      '# 1. IT (Ofis) ve OT (SCADA/Endüstriyel) ağlarını fiziksel veya sıkı DMZ ile tamamen ayır',
      '# 2. Endüstriyel cihazlara USB bellek ve uzaktan kontrol erişimini sıkı politika ile sınırla',
      '# 3. Anormal PLC/SCADA komutlarını tespit eden pasif OT ağ izleme sensörleri kullan',
      '# 4. Enerji, sağlık, finans ve haberleşme sektörlerinde düzenli ulusal tatbikatlar yürüt',
    ],
    keyTakeaways: [
      'Siber caydırıcılık, yalnızca saldırı engellemek değil; hızlı toparlanma dayanıklılığı ve etkin tespit kapasitesi inşa etmektir.',
      'Kritik altyapılarda (OT/SCADA) ofis ağından kesin izolasyon, dijital bir olayın fiziksel zarara dönüşmesini önler.',
      'Ulusal tatbikatlar ve kurumlar arası tehdit istihbaratı paylaşımı kriz anında koordinasyon hızını katlar.',
    ],
    quiz: {
      question:
        'Enerji santrali veya su şebekesi gibi endüstriyel kontrol sistemlerinde (OT/SCADA) ofis ağıyla (IT) doğrudan bağlantının kesilmesi öncelikle neyi amaçlar?',
      options: [
        'İnternet hızını artırmayı',
        'Ofis ağındaki bir zararlının fiziksel kritik altyapı kontrol sistemlerine sıçramasını engellemeyi',
        'Ekran çözünürlüğünü yükseltmeyi',
      ],
      correctIndex: 1,
      explanation:
        'IT/OT izolasyonu, e-posta veya ofis kaynaklı bir siber saldırının hayati fiziksel altyapılara ulaşmasını engeller.',
    },
  },
  {
    id: 'cld-09-mobil-guvenlik',
    number: 9,
    shortTitle: 'Savunma: Mobil Cihazlarda Siber Güvenlik',
    title: 'Mobil Cihazlarda Siber Güvenlik: Uygulama İzinleri, Zararlılar ve Korunma',
    focusTag: 'Siber Savunma & Strateji',
    whatItDoes:
      'Akıllı telefon ve tabletlerin neden bankacılık, 2FA ve kişisel verilerin en kritik merkezi hâline geldiğini, mobil tehdit vektörlerini ve pratik koruma yöntemlerini öğretir.',
    howSystemWorks:
      'Modern mobil işletim sistemleri (Android ve iOS) her uygulamayı ayrı bir kum havuzunda (Sandbox) çalıştırır ve kamera, rehber, SMS, konum gibi kaynaklara erişimi izin (Permission) modeline bağlar. Güvenlik ihlalleri çoğunlukla resmi mağaza dışından yüklenen (APK/sideload) sahte uygulamalar, aşırı izinler ve güncellenmeyen sistemlerden doğar.',
    concepts: [
      {
        heading: 'Uygulama Kum Havuzu (Sandbox) ve İzin Yönetimi',
        body: 'Sandbox mekanizması bir uygulamanın başka bir uygulamanın (ör. bankacılık uygulamasının) verilerini doğrudan okumasını engeller. Ancak kullanıcı bir el feneri veya sahte oyuna SMS okuma, Erişilebilirlik (Accessibility) veya cihaz yöneticisi izni verirse saldırgan 2FA kodlarını ele geçirebilir.',
      },
      {
        heading: 'Root / Jailbreak Riskleri ve Resmi Mağaza Disiplini',
        body: 'Cihaza Root (Android) veya Jailbreak (iOS) işlemi yapmak işletim sisteminin çekirdek güvenlik sınırlarını kaldırır; zararlı yazılımların tam yönetici yetkisi almasını kolaylaştırır. Uygulamalar yalnızca resmi mağazalardan indirilmeli ve kurulum öncesi istenen izinler sorgulanmalıdır.',
      },
      {
        heading: 'Fiziksel Güvenlik, SIM Değiştirme (SIM Swap) ve Uzaktan Silme',
        body: 'Güçlü ekran kilidi (biyometri + uzun PIN), tam disk şifreleme, kayıp/çalıntı durumunda "Cihazımı Bul / Uzaktan Sil" özelliği ve operatör hattında SIM PIN + ek güvenlik kilidi kullanmak hem fiziksel hırsızlığa hem de SIM Swap dolandırıcılığına karşı koruma sağlar.',
        example: 'Altın Kural: SMS tabanlı 2FA yerine mümkün olan her hesapta doğrulayıcı uygulama (Authenticator) veya donanım/Passkey kullanmak SIM Swap riskini ortadan kaldırır.',
      },
    ],
    terminalTitle: 'Akıllı Telefon Güvenliği 6 Maddelik Hızlı Denetim',
    terminalLines: [
      '# 1. İşletim sistemi (Android/iOS) ve uygulama güvenlik yamalarını ertelemeden yükle',
      '# 2. Bilinmeyen kaynaklardan (.apk / yetkisiz profil) uygulama kurulumunu kapalı tut',
      '# 3. Ayarlar > İzinler bölümünden SMS, Erişilebilirlik, Konum ve Mikrofon izinlerini denetle',
      '# 4. Otomatik açık Wi-Fi ve kullanılmayan Bluetooth/NFC bağlantılarını kapalı tut',
      '# 5. Cihaz yedekleme + "Cihazımı Bul" (uzaktan kilitle/sil) özelliğini etkinleştir',
      '# 6. Bankacılık ve e-posta hesaplarında SMS yerine Authenticator / Passkey tercih et',
    ],
    keyTakeaways: [
      'Gereksiz Erişilebilirlik (Accessibility) ve SMS izinleri mobil bankacılık zararlılarının en sık kullandığı kapıdır.',
      'Root/Jailbreak işlemleri mobil işletim sisteminin kum havuzu (Sandbox) korumasını zayıflatır.',
      'Düzenli güncelleme, resmi mağaza kullanımı ve uygulama tabanlı 2FA mobil güvenliği üst seviyeye taşır.',
    ],
    quiz: {
      question:
        'Bir mobil cihazda basit bir hesap makinesi veya el feneri uygulamasının "SMS okuma ve Erişilebilirlik" izni istemesi neyin işaretidir?',
      options: [
        'Uygulamanın pil ömrünü uzatmak istediğinin',
        'Potansiyel casus yazılım / bankacılık truva atı riskinin',
        'Ekran parlaklığı optimizasyonunun',
      ],
      correctIndex: 1,
      explanation:
        'Göreviyle ilgisiz biçimde SMS veya Erişilebilirlik izni isteyen uygulamalar tek kullanımlık doğrulama kodlarını ve ekran girdilerini çalmayı hedefleyebilir.',
    },
  },
];
