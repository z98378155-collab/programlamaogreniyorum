import type { CyberModuleExtended } from './types';

export const MEB11_EXTENDED: Record<string, CyberModuleExtended> = {
  'meb11-01-giris': {
    analogyTitle: 'Ev Kapısı, Yedek Anahtar ve Davetsiz Misafir Ayrımı',
    analogyText:
      'Yeni taşındığın bir apartman dairesini düşün. Kapıyı kilitlemeyi test etmesi için tuttuğun profesyonel çilingir **Beyaz Şapkalı** uzmandır; senden yazılı izin alır ve yalnızca zayıf kilidi bildirir. İzinsiz girip eşyaları karıştıran kişi **Siyah Şapkalı**dır. Posta kutusunun arkasında unuttuğun gizli kopya anahtar ise bir **Arka Kapı (Backdoor)**dır.',
    whyItMatters:
      'Siber güvenlik dünyasına ilk adımı atarken yalnızca araç isimlerini ezberlemek değil; hukuki sınırları, saldırganların sisteme nasıl sızdığını ve savunmanın neden katmanlı kurulması gerektiğini kavramak mesleğinin pusulasıdır.',
    page1DeepTheory: [
      'Bir sistemin güvenliğini anlayabilmek için önce tehdit aktörlerinin kim olduğunu ve aynı teknik bilginin nasıl iki farklı amaçla kullanıldığını ayırmak gerekir. Sızma testi yapan uzman da, sisteme sızmaya çalışan saldırgan da açık portları, eski yazılımları veya zayıf parolaları arar. İkisini ayıran tek çizgi **yazılı izin**, **kapsam sınırı** ve **zarar vermeme etiği**dir.',
      'Zararlı yazılımlar (Malware) çoğu zaman filmlerdeki gibi sihirli bir ekrandan tek tuşla bilgisayara atlamaz. Gerçek dünyada en yaygın giriş kapısı, kullanıcının güvendiği bir PDF faturasını veya sahte güncelleme penceresini kendi eliyle açmasıdır. Bir Truva Atı (`Trojan`), dışarıdan masum bir yardımcı araç gibi görünür ama çalıştırıldığı anda arka planda gizli bir bağlantı başlatır.',
      'Virüsler ile Solucanlar (`Worm`) arasındaki fark savunma refleksi açısından çok önemlidir: Virüs bulaştığı dosyanın kullanıcı tarafından çalıştırılmasını beklerken, Solucan işletim sistemindeki bir ağ açığını bularak hiçbir tıklama olmadan aynı ağdaki diğer tüm bilgisayarlara yayılır. Fidye yazılımları (`Ransomware`) ise sisteme girdikten sonra yalnızca kullanıcının belgelerini değil, ağdaki paylaşılan klasörleri ve bağlı yedek diskleri de kilitler; bu yüzden internetten ve ağdan kopuk (`offline`) yedek hayati değer taşır.',
    ],
    page1SystemFlowSteps: [
      'Giriş (Initial Access): Zararlı yazılım sahte e-posta eki, güvensiz indirme veya yamalanmamış bir sistem açığı üzerinden bilgisayara ulaşır.',
      'Kalıcılık ve Arka Kapı (Persistence): Zararlı kendini başlangıç kayıtlarına (`Startup` / `Registry` / `systemd`) ekler ve gizli kontrol sunucusuna bağlantı açar.',
      'Tespit ve Durdurma (Defense): Antivirüs/EDR, en az yetki (`Least Privilege`) ve süreç/port izleme (`tasklist`, `ss -tulnp`) sayesinde anormal çalışma fark edilip engellenir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Beyaz / Gri / Siyah Şapkalı',
        mechanismOrCommand: 'Etik & Hukuki Sınıflandırma',
        howItWorksPlain:
          'Beyaz şapka yazılı izinle test yapar; siyah şapka izinsiz ve zarar amaçlıdır; gri şapka ise izin almadan açık aradığı için TCK 243 kapsamında risk taşır.',
        defenseOrWarningNote:
          'Öğrenme ve pratik çalışmalarını yalnızca kendi kurduğun izole sanal makinelerde veya yetkili CTF platformlarında yap.',
      },
      {
        term: 'Truva Atı (Trojan) ve Backdoor',
        mechanismOrCommand: 'Gizli Arka Kapı Süreci',
        howItWorksPlain:
          'Kullanıcıya faydalı bir program gibi görünüp arka planda parola veya komut erişimi sağlayan gizli bir ağ kanalı açar.',
        defenseOrWarningNote:
          'Yalnızca resmî kaynaklardan yazılım indir ve SHA-256 doğrulamasını kontrol et.',
      },
      {
        term: 'Solucan (Worm) vs Virüs',
        mechanismOrCommand: 'Yayılım Mekaniği',
        howItWorksPlain:
          'Virüs çalıştırılan bir dosyaya eklenir; Solucan ise ağdaki açık servisleri tarayarak insan müdahalesi olmadan kendi kendine yayılır.',
        defenseOrWarningNote:
          'İşletim sistemi güvenlik yamalarını geciktirmemek ve gereksiz ağ paylaşımlarını kapatmak solucan yayılımını durdurur.',
      },
      {
        term: 'Fidye Yazılımı (Ransomware)',
        mechanismOrCommand: 'Asimetrik + Simetrik Dosya Şifreleme',
        howItWorksPlain:
          'Diskteki belgeleri güçlü algoritmalarla şifreleyip erişilmez hâle getirir ve şifre anahtarı karşılığında fidye talep eder.',
        defenseOrWarningNote:
          'Tek garantili kurtuluş yolu, düzenli alınan ve saldırı sırasında ağa bağlı olmayan (`offline/immutable`) yedeklerdir.',
      },
    ],
    page2AttackVector: {
      title: 'Sahte Güncelleme ile Arka Kapı Açma Senaryosu',
      explanation:
        'Saldırgan arama motoru reklamları veya sahte e-posta yoluyla kullanıcıya "Tarayıcı Güncellemesi" isimli bir kurulum dosyası indirtir. Kullanıcı standart yönetici oturumundayken bu dosyayı çalıştırdığında zararlı yazılım tüm sisteme yazma hakkı kazanır.',
      exampleScenario:
        'Örnek: Kurulum ekranı sahte bir ilerleme çubuğu gösterirken arka planda `netstat` ile görülebilecek şifreli bir ters bağlantı (`reverse shell`) başlatır ve başlangıç klasörüne kendini kopyalar.',
    },
    page2DefenseArchitecture: {
      title: 'Katmanlı Uç Nokta Savunması',
      explanation:
        'Günlük kullanımda yönetici (`Administrator`/`root`) yerine standart kullanıcı hesabı kullanmak, zararlının sistem dosyalarına yazmasını doğrudan kısıtlar. Buna ek olarak otomatik güncellemeler, EDR/antivirüs ve çevrimdışı yedekleme saldırı etkisini sıfıra indirir.',
      mitigationSummary:
        'En Az Yetki (`Least Privilege`) + Güncel Yama + Düzenli Çevrimdışı Yedek = Zararlı yazılıma karşı güçlü üçlü kalkan.',
    },
    page2HardeningChecklist: [
      'Günlük bilgisayar kullanımında yönetici (`Admin`) yerine standart kullanıcı hesabı kullan; sistem değişikliği gerektiğinde ayrıca onay ver.',
      'İşletim sistemindeki çalışan süreçleri (`tasklist /svc` veya `ps aux`) ve dinleyen portları (`ss -tulnp`) tanıyarak anormal artışları fark et.',
      'Kritik belgeler için en az bir kopyası internetten kopuk (`offline`) tutulan düzenli yedekleme alışkanlığı edin.',
      'Yalnızca resmî üretici sitelerinden yazılım indir ve mümkünse karma (`SHA-256`) özetini doğrula.',
    ],
    page3TerminalSummary:
      'Bu komutlar kendi bilgisayarında arka planda hangi programların çalıştığını ve hangilerinin internetten/ağdan bağlantı beklediğini çıplak gözle görmeni sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Virüs ile Solucan (Worm) arasındaki en temel teknik fark nedir?',
        answer:
          'Virüs, bulaştığı çalıştırılabilir dosya veya belge kullanıcı tarafından açıldığında aktif olur; Solucan ise işletim sistemi veya ağ protokolü zafiyetlerini kullanarak kullanıcı tıklaması olmadan ağ üzerinden diğer cihazlara kendi kendine yayılır.',
      },
      {
        question: 'Bir fidye yazılımı (Ransomware) saldırısına yakalanıldığında neden fidye ödemek önerilmez ve ilk ne yapılmalıdır?',
        answer:
          'Fidye ödemek şifre açma anahtarının verileceğini garanti etmez ve kurumu tekrar hedef hâline getirir. İlk adım olarak cihaz kapatılmadan ağ/Wi-Fi bağlantısı kesilerek diğer bilgisayarlara yayılım durdurulur, ardından temiz ve çevrimdışı yedeklerden geri yükleme yapılır.',
      },
    ],
  },
  'meb11-02-bilgi-toplama': {
    analogyTitle: 'Bir Binayı Uzaktan İncelemek vs Kapı Kilidini Denemek',
    analogyText:
      'Bir şirketin halka açık web sitesine, adres tabelasına ve vergi levhasına bakmak **Pasif Bilgi Toplama (OSINT)** gibidir; binanın içine girmediğin için alarm tetiklenmez. Binanın kapı numaralarını tek tek dolaşıp hangi zilin çaldığını test etmek ise **Aktif Bilgi Toplama**dır ve güvenlik kamerasına (loglara) mutlaka yakalanır.',
    whyItMatters:
      'Hem yetkili bir güvenlik testçisi hem de kendi kurumunu koruyan bir Blue Team mühendisi, dışarıdan bakıldığında hangi bilgilerin sızdığını bilmeden saldırı yüzeyini küçültemez.',
    page1DeepTheory: [
      'Kurumsal bilgi güvenliği yalnızca teknik komutlardan ibaret değildir; **ISO/IEC 27001** standardı bilgi varlıklarını korumanın yönetim sistemini (`BGYS`) kurar. Bir kurumda hangi sunucuların bulunduğu, bunların sorumlularının kim olduğu ve risklerin nasıl ölçüleceği tanımlanmadan yapılan güvenlik çalışmaları dağınık kalır.',
      'Yetkili bir sızma testinin ilk adımı keşiftir ve ikiye ayrılır. **Pasif Bilgi Toplama (OSINT)** aşamasında hedef sunucuya tek bir doğrudan sorgu bile gönderilmez. Alan adı kayıtları (`WHOIS`), arama motoru indeksleri, SSL sertifika şeffaflık (`Certificate Transparency`) günlükleri ve sosyal medya paylaşımları incelenir. Örneğin iş ilanlarında "Oracle 11g ve Windows Server 2016 bilen uzman aranıyor" yazması bile altyapı hakkında önemli ipucu verir.',
      '**Aktif Bilgi Toplama** ise hedef alan adının DNS sunucularına (`dig`, `nslookup`), e-posta sunucularına (`MX`) ve ağ yollarına (`traceroute`) doğrudan paket gönderilmesini içerir. Savunma mühendisleri kendi alan adları için bu taramaları düzenli yaparak gereksiz alt alan adlarını (`dev.firma.com`, `test.firma.com`) kapatır ve e-posta sahteciliğine karşı `SPF`, `DKIM`, `DMARC` kayıtlarını sıkılaştırır.',
    ],
    page1SystemFlowSteps: [
      'Varlık ve İz Haritalama (OSINT): Kamuya açık `WHOIS`, sertifika günlükleri ve arama operatörlerinden kurumun dijital ayak izi çıkarılır.',
      'DNS ve Altyapı Sorgulama: `A`, `AAAA`, `MX`, `NS` ve `TXT` (`SPF/DMARC`) kayıtları incelenerek dış dünyaya açılan sunucu ve hizmetler belirlenir.',
      'Yüzey Daraltma (Hardening): Unutulmuş test alt alan adları kapatılır, sunucu sürüm bilgisi gizlenir ve çalışanlara açık kaynak bilgi sızıntısı farkındalığı verilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'ISO/IEC 27001 (BGYS)',
        mechanismOrCommand: 'PUKÖ Döngüsü (Planla-Uygula-Kontrol Et-Önlem Al)',
        howItWorksPlain:
          'Kurumların bilgi varlıklarını belirlemesini, riskleri değerlendirmesini ve teknik/idari kontrolleri sürekli denetlemesini sağlayan uluslararası standarttır.',
        defenseOrWarningNote:
          'Sertifika almak tek seferlik bir iş değildir; düzenli iç denetim ve olay müdahale tatbikatı gerektirir.',
      },
      {
        term: 'WHOIS & Sertifika Günlükleri',
        mechanismOrCommand: 'whois domain.com',
        howItWorksPlain:
          'Alan adının kayıt firmasını, kayıt/bitiş tarihini ve isim sunucularını gösterir; sertifika günlükleri ise üretilen tüm alt alan adlarını ortaya çıkarır.',
        defenseOrWarningNote:
          'Alan adı kayıtlarında gizlilik koruması (`WHOIS Privacy`) açık tutulmalı, iç ağ alt alan adları genel sertifikalarda sızdırılmamalıdır.',
      },
      {
        term: 'DNS Kayıt Türleri (A, MX, TXT)',
        mechanismOrCommand: 'dig example.com MX / TXT',
        howItWorksPlain:
          '`A` kaydı alan adını IP’ye çevirir; `MX` e-posta sunucusunu gösterir; `TXT` ise alan adı sahiplik doğrulaması ile `SPF/DMARC` e-posta güvenlik kurallarını taşır.',
        defenseOrWarningNote:
          'Eksik `SPF/DMARC` kaydı, saldırganların kurum adıyla oltalama (`Phishing`) e-postası göndermesini kolaylaştırır.',
      },
      {
        term: 'Traceroute / Tracert',
        mechanismOrCommand: 'traceroute / tracert',
        howItWorksPlain:
          'Paketin hedef sunucuya ulaşana kadar geçtiği her yönlendirici (`hop`) adresini ve gecikme süresini adım adım gösterir.',
        defenseOrWarningNote:
          'Ağ yöneticileri bağlantı kopmalarının hangi noktada yaşandığını ve güvenlik duvarı sınırlarını bu sayede teşhis eder.',
      },
    ],
    page2AttackVector: {
      title: 'Unutulmuş Alt Alan Adı ve Yanlış DNS TXT Yapılandırması',
      explanation:
        'Bir kurum ana web sitesini çok iyi korusa bile yıllar önce açılmış `eski-test.kurum.com` alt alan adını veya eksik DMARC politikasını gözden kaçırabilir. Saldırgan pasif sertifika günlüklerinden bu alt alan adını bulur veya sahte e-posta gönderir.',
      exampleScenario:
        'Örnek: `TXT` kaydında `v=spf1 ~all` yerine gevşek ya da hiç `DMARC` kuralı yoksa kurum alan adı taklit edilerek çalışanlara sahte parola sıfırlama maili gönderilebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Kendi Dijital Ayak İzini Saldırgandan Önce Denetleme',
      explanation:
        'Savunma ekipleri periyodik olarak kendi alan adları için OSINT taraması yapar, aktif olmayan alt alan adlarının DNS kayıtlarını siler (`Subdomain Takeover` önlemi) ve sunucu HTTP başlıklarından sürüm numaralarını kaldırır.',
      mitigationSummary:
        'Sıkı `DMARC (p=reject)` + Temiz DNS Envanteri + Sürüm Gizleme = Pasif bilgi sızıntısını en aza indiren savunma.',
    },
    page2HardeningChecklist: [
      'Kurum alan adında `SPF`, `DKIM` ve `DMARC` kayıtlarının eksiksiz tanımlandığını `dig TXT` ile doğrula.',
      'Kullanılmayan test veya proje alt alan adlarının DNS kayıtlarını hemen temizleyerek `Subdomain Takeover` riskini kapat.',
      'Web sunucusu yanıtlarında `Server: Apache/2.4.x` veya `X-Powered-By` gibi sürüm sızdıran başlıkları gizle.',
      'Paylaşılan PDF ve görsellerin meta verilerinde (`EXIF`, yazar adı, iç dosya yolu) hassas bilgi kalmadığından emin ol.',
    ],
    page3TerminalSummary:
      'Bu komutlar bir alan adının internet üzerindeki kimliğini (`whois`), e-posta/IP yönlendirmelerini (`nslookup`, `dig`) ve ağ paketlerinin izlediği rotayı (`tracert`/`traceroute`) incelemeni sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Pasif bilgi toplama (OSINT) ile Aktif bilgi toplama arasındaki temel fark nedir?',
        answer:
          'Pasif bilgi toplamada hedef sistemlere doğrudan ağ paketi gönderilmez; kamuya açık WHOIS, arama motoru, sertifika şeffaflığı ve sosyal medya kayıtlarından veri derlenir. Aktif bilgi toplamada ise hedef sistemle doğrudan iletişim kurularak açık portlar, servisler ve ağ yolları test edilir; bu yüzden hedef loglarında iz bırakır ve yazılı izin şarttır.',
      },
      {
        question: 'DNS kayıtlarındaki SPF ve DMARC ayarları neden sadece sistem yöneticilerini değil siber güvenlik ekibini de ilgilendirir?',
        answer:
          'Çünkü bu kayıtlar eksik veya hatalı yapılandırıldığında saldırganlar kurumun alan adını taklit ederek çalışanlara veya müşterilere sahte e-postalar (spoofing/phishing) gönderebilir.',
      },
    ],
  },
  'meb11-03-sizma-testi': {
    analogyTitle: 'Bina Güvenlik Denetiminde Üç Farklı Senaryo',
    analogyText:
      'Bir bankanın güvenliğini test etmeye gelen ekip düşünelim. Elinde hiçbir kroki olmadan yalnızca dışarıdan içeri sızmaya çalışırsa bu **Black Box**dır. Tüm kat planları, kamera şemaları ve anahtar listesiyle her kilidi tek tek denetlerse **White Box** olur. Sadece sıradan bir ziyaretçi kartıyla girip kasa dairesine ulaşıp ulaşamayacağına bakarsa **Gray Box** testidir.',
    whyItMatters:
      'Sızma testi (Pentest), sistemde açık arayıp bırakmak değildir; o açığın kuruma gerçekte ne kadar risk getirdiğini kanıtlayıp geliştiricilere uygulanabilir çözüm sunan mühendislik sürecidir.',
    page1DeepTheory: [
      'Sıkça karıştırılan iki kavram vardır: **Zafiyet Taraması** (Vulnerability Scanning) otomatik bir aracın listelenmiş bilinen açıkları kontrol etmesidir; **Sızma Testi** (Penetration Testing) ise bir insan uzmanın bu açıkları birleştirip gerçek bir saldırgan gibi hedefe ulaşıp ulaşamayacağını kanıtlamasıdır. Öte yandan sızma testi mutlaka **yazılı izin ve kapsam sözleşmesi** (`Rules of Engagement`) ile başlar.',
      'Test modelleri kurumun ihtiyacına göre seçilir. **Siyah Kutu (Black Box)** dışarıdan gelecek habersiz bir saldırganı simüle eder ama zaman kısıtı nedeniyle içerdeki derin kod hatalarını kaçırabilir. **Beyaz Kutu (White Box)** mimari şemalar, kaynak kod ve test hesaplarıyla en kapsamlı incelemeyi sunar; aynı sürede çok daha fazla gizli kusur yakalanır. **Gri Kutu (Gray Box)** ise standart bir kullanıcı veya çalışan hesabının yetkilerini aşarak yönetici seviyesine çıkıp çıkamayacağını test eder.',
      'Tarama aşamasında (`Nmap` gibi araçlarla) ağda hangi cihazların canlı olduğu (`Host Discovery`) ve her cihazda hangi kapıların (`Port`) açık bırakıldığı bulunur. Örneğin yalnızca ofis içinden erişilmesi gereken bir veritabanı portu (`3306` veya `5432`) ya da Uzak Masaüstü (`3389`) tüm internete açık bırakıldıysa bu doğrudan büyük bir saldırı yüzeyi yaratır. Savunma tarafının amacı, gereksiz her portu kapatıp açık kalanlarda güçlü kimlik doğrulama ve güncel yama sağlamaktır.',
    ],
    page1SystemFlowSteps: [
      'Kapsam ve Yetkilendirme: Hangi IP aralıklarının, hangi saatlerde ve hangi kurallarla test edileceği yazılı sözleşmeyle kesinleştirilir.',
      'Keşif ve Port/Servis Taraması: Canlı hedefler, açık portlar (`22`, `80`, `443`) ve bu portlarda çalışan yazılım sürümleri belirlenir.',
      'Kontrollü Doğrulama ve Raporlama: Zafiyetin etkisi teknik ve yönetici özetli rapora dökülür; yama uygulandıktan sonra tekrar doğrulama (`Retest`) yapılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Black / White / Gray Box',
        mechanismOrCommand: 'Sızma Testi Bilgi Modelleri',
        howItWorksPlain:
          'Black Box hiç bilgi olmadan, White Box kaynak kod dahil tam bilgiyle, Gray Box ise standart kullanıcı yetkisiyle yürütülen test yaklaşımıdır.',
        defenseOrWarningNote:
          'Uygulama güvenliği için en yüksek kapsama ve verimi White Box + manuel mantık denetimi sağlar.',
      },
      {
        term: 'Vulnerability vs Exploit vs Payload',
        mechanismOrCommand: 'Zafiyet Zinciri Bileşenleri',
        howItWorksPlain:
          'Vulnerability yazılımdaki kusur, Exploit o kusuru tetikleyen yöntem, Payload ise tetikleme sonrasında çalıştırılan görev parçasıdır.',
        defenseOrWarningNote:
          'Yama yönetimi (`Patching`) Vulnerability’yi ortadan kaldırdığı anda Exploit işe yaramaz hâle gelir.',
      },
      {
        term: 'Port & Servis Taraması (Nmap)',
        mechanismOrCommand: 'nmap -sT / -sV 127.0.0.1',
        howItWorksPlain:
          'Hedef makinedeki açık kapıları (`-sT`: TCP bağlantı taraması) ve o kapıların arkasında çalışan yazılım sürümlerini (`-sV`) tespit eder.',
        defenseOrWarningNote:
          'Yalnızca kendi yerel makineni veya yazılı izinli test laboratuvarını tara; dış ağları izinsiz taramak suçtur.',
      },
      {
        term: 'Saldırı Yüzeyi (Attack Surface)',
        mechanismOrCommand: 'Açık Port + Servis + Giriş Formları',
        howItWorksPlain:
          'Bir sistemin dış dünyayla temas ettiği her port, API uç noktası ve dosya yükleme alanı potansiyel saldırı noktasıdır.',
        defenseOrWarningNote:
          'Kullanılmayan tüm portları güvenlik duvarında (`UFW` / `iptables`) kapatmak saldırı yüzeyini küçültür.',
      },
    ],
    page2AttackVector: {
      title: 'İnternete Açık Unutulan Yönetim Portu ve Eski Sürüm Zinciri',
      explanation:
        'Bir geliştirici test amacıyla sunucuda veritabanı (`5432`) veya eski bir yönetim panelini geçici olarak tüm dünyaya (`0.0.0.0`) açıp kapatmayı unutur. Saldırganların otomatik tarayıcıları dakikalar içinde bu portu ve eski sürüm numarasını bularak bilinen açıklardan sızar.',
      exampleScenario:
        'Örnek: `nmap -sV` çıktısında açık görünen ve varsayılan parolayla bırakılmış bir veritabanı veya Redis portu üzerinden tüm uygulama verileri okunabilir.',
    },
    page2DefenseArchitecture: {
      title: 'En Az Maruziyet (Minimal Exposure) ve Düzenli İç Denetim',
      explanation:
        'Sunucularda "Varsayılan Olarak Reddet" (`Default Deny`) güvenlik duvarı politikası uygulanır; dış dünyaya yalnızca `80`/`443` gibi mecburi web portları açılır. SSH ve veritabanı erişimleri yalnızca VPN veya belirli yönetici IP adresleriyle kısıtlanır.',
      mitigationSummary:
        'Default-Deny Firewall + Otomatik Envanter Kontrolü + Sızma Testi Sonrası Retest = Güvenli altyapı disiplini.',
    },
    page2HardeningChecklist: [
      'Kendi sanal laboratuvar sunucunda `ss -tulnp` ve `nmap -sV 127.0.0.1` çalıştırarak gereksiz açık servis bırakmadığını kontrol et.',
      'Veritabanı portlarını (`3306`, `5432`, `27017`) yalnızca `127.0.0.1` veya özel iç ağ arayüzüne bağla; asla doğrudan internete açma.',
      'SSH (`22`) ve yönetim panellerinde parola yerine anahtar tabanlı doğrulama (`Ed25519`) ve IP kısıtlaması kullan.',
      'Bulunan her zafiyet için öncelik skoru (`CVSS`) ve somut kapatma adımı yazıp yama sonrası yeniden test (`Retest`) yap.',
    ],
    page3TerminalSummary:
      'Buradaki Nmap komutları yalnızca kendi yerel bilgisayarındaki (`127.0.0.1`) hangi portların ve servis sürümlerinin dışarıya yanıt verdiğini kontrol etmeni sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Zafiyet Taraması (Vulnerability Scan) ile Sızma Testi (Pentest) arasındaki fark nedir?',
        answer:
          'Zafiyet taraması, otomatik araçlar kullanarak sistemde bilinen güvenlik açıklarının listesini hızlıca çıkarır; genellikle yanlış pozitif içerebilir ve açıkları birbirine bağlamaz. Sızma testi ise insan uzmanlığının rehberliğinde bulguları doğrulayıp birbirine zincirleyerek gerçek iş etkisini kanıtlar.',
      },
      {
        question: 'Hangi durumda Black Box yerine White Box sızma testi tercih edilmelidir?',
        answer:
          'Kısıtlı sürede uygulamanın derin iş mantığı, yetkilendirme ve kaynak kod seviyesindeki gizli kusurlarının eksiksiz tespit edilmesi istendiğinde White Box testi çok daha verimlidir.',
      },
    ],
  },
  'meb11-04-sniffing': {
    analogyTitle: 'Kapalı Zarf mı, Şeffaf Poşet mi? Yerel Ağ Trafiği',
    analogyText:
      'Aynı sınıfta kâğıt not elden ele dolaştırılırken herkes notun üstünü okuyabiliyorsa bu **HTTP veya Telnet** gibi şifresiz protokoldür; sınıftaki herhangi biri notu kopyalayabilir (**Sniffing**). Notu yalnızca alıcının anahtarıyla açılabilen çelik bir kutuya koymak ise **HTTPS (TLS) ve SSH** kullanmaktır.',
    whyItMatters:
      'Ortak Wi-Fi ağlarında veya şirket içi yerel ağlarda trafiğin nasıl aktığını ve şifresiz bir bağlantının saniyeler içinde nasıl okunabildiğini görmek, neden her yerde HTTPS/SSH kullanmamız gerektiğini kanıtlar.',
    page1DeepTheory: [
      'Yerel bir ağdaki bilgisayarlar birbirleriyle ağ anahtarı (`Switch`) üzerinden haberleşir. Normal şartlarda bilgisayarın ağ kartı yalnızca kendi fiziksel adresine (`MAC`) yönlendirilen paketleri içeri alır. Ancak ağ kartı **Promiscuous (Karışık) Mod**a geçirildiğinde kablodan veya kablosuz ortamdan kendisine ulaşan tüm paketleri yakalayıp analiz edebilir.',
      'Ağ dinleme iki farklı yöntemle gerçekleşir. **Pasif Sniffing**, eski Hub ağlarında veya ağ yöneticilerinin arıza gidermek içinSwitch üzerinde açtığı port aynalama (`SPAN / Mirror Port`) ortamlarında trafiğe hiçbir paket eklemeden sadece dinleme yapmaktır. **Aktif Sniffing** ise modern Switch ortamında saldırganın sahte ARP yanıtları göndererek ("Modem benim!" diyerek) kurban ile modem arasındaki trafiği kendi bilgisayarı üzerinden geçirmeye çalışmasıdır (`ARP Spoofing`).',
      'Paket analizinde `Wireshark` veya `tcpdump` açıldığında güvenlik farkı çarpıcı biçimde görülür: Eski `HTTP`, `FTP` veya `Telnet` bağlantılarında yazılan kullanıcı adı ve parolalar doğrudan okunur. Oysa `HTTPS` (TLS) ve `SSH` trafiğinde tüm içerik şifreli aktığı için paket yakalansa bile yalnızca karmaşık baytlar görünür. Kurumsal ağlarda `Dynamic ARP Inspection (DAI)` ve `Port Security` özellikleri Switch düzeyinde sahte ARP paketlerini anında engeller.',
    ],
    page1SystemFlowSteps: [
      'Ağ Kartı Modu ve Paket Akışı: Normalde yalnız kendi MAC adresine gelen çerçeveleri alan arayüz, analiz modunda tüm görünen paketleri arabelleğe kopyalar.',
      'Protokol Çözümleme: `Wireshark` veya `tcpdump` ham baytları Ethernet → IP → TCP → Uygulama katmanlarına ayırarak başlıkları ve şifresiz içerikleri okur.',
      'Şifreleme ve Anahtar Koruması: TLS/SSH paketlerde yalnız hedef IP/port bilgisi görünürken veri yükü (`Payload`) şifreli kalır; DAI ise ARP zehirlenmesini engeller.',
    ],
    page2GlossaryRows: [
      {
        term: 'Promiscuous Mod',
        mechanismOrCommand: 'Ağ Arayüzü Dinleme Modu',
        howItWorksPlain:
          'Ağ kartının yalnızca kendi MAC adresine ait olmayan, o arayüze ulaşan diğer paketleri de işletim sistemine iletmesini sağlayan çalışma modudur.',
        defenseOrWarningNote:
          'Modern Switch altyapılarında her port yalnızca kendi MAC trafiğini aldığı için pasif dinleme sınırlıdır; asıl risk aktif ARP zehirlenmesidir.',
      },
      {
        term: 'ARP Zehirlenmesi (ARP Spoofing)',
        mechanismOrCommand: 'arp -a (Çift MAC Kontrolü)',
        howItWorksPlain:
          'Yerel ağda "192.168.1.1 (Modem) IP’sinin MAC adresi benim" şeklinde sahte ARP paketleri yayınlayarak trafiği kendi üstüne çekme saldırısıdır.',
        defenseOrWarningNote:
          'Managed Switchlerde Dynamic ARP Inspection (DAI) + DHCP Snooping etkinleştirilerek engellenir.',
      },
      {
        term: 'Wireshark / tcpdump',
        mechanismOrCommand: 'tcpdump -i eth0 port 443',
        howItWorksPlain:
          'Ağ trafiğini yakalayıp protokol filtreleriyle (`dns`, `tls.handshake`, `http`) incelemeyi sağlayan paket analiz araçlarıdır.',
        defenseOrWarningNote:
          'Ağ yöneticileri ve Blue Team analistleri performans sorunlarını ve zararlı yazılım iletişimlerini (`C2 beacon`) bu yolla teşhis eder.',
      },
      {
        term: 'Şifresiz vs Şifreli Protokoller',
        mechanismOrCommand: 'Telnet/HTTP vs SSH/HTTPS',
        howItWorksPlain:
          'HTTP, FTP, Telnet veriyi düz metin gönderir; HTTPS ve SSH ise iletişim kanalını kriptografik olarak şifreler.',
        defenseOrWarningNote:
          'Hiçbir modern projede şifresiz yönetim (`Telnet`) veya şifresiz giriş formu (`HTTP`) bırakılmamalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Ortak Ağda ARP Spoofing ile Şifresiz Oturum Dinleme',
      explanation:
        'Aynı ağa bağlanan saldırgan, kurban bilgisayara kendisini ağ geçidi (modem), modeme ise kendisini kurban bilgisayar gibi tanıtan sahte ARP yanıtları gönderir. Kurban hâlâ internete çıktığını sanırken tüm paketleri saldırganın kartından geçer.',
      exampleScenario:
        'Örnek: Kurban HTTP üzerinden bir panele giriş yaparsa Wireshark’ta `POST` gövdesi içindeki kullanıcı adı ve parola açıkça görünür; HTTPS açık ve HSTS aktifse saldırgan içeriği çözemez.',
    },
    page2DefenseArchitecture: {
      title: 'Uçtan Uca Şifreleme + Switch Katmanı Koruma',
      explanation:
        'Güvenli iletişim iki katmanda güvenceye alınır: Uygulama düzeyinde tüm servisler TLS/HTTPS ve SSH ile şifrelenir; ağ donanımı düzeyinde ise `DAI`, `Port Security` ve misafir Wi-Fi izolasyonu (`Client Isolation`) açılarak cihazların birbirini dinlemesi engellenir.',
      mitigationSummary:
        'HTTPS + HSTS + SSH + Switch `DAI` / `Client Isolation` = Sniffing ve ARP zehirlenmesine karşı tam koruma.',
    },
    page2HardeningChecklist: [
      'Yerel ağında ara sıra `arp -a` komutunu çalıştırarak Ağ Geçidi (`Gateway`) ile başka bir cihazın aynı MAC adresine sahip olup olmadığını denetle.',
      'Tüm web projelerinde yalnızca HTTPS kullan ve HTTP isteklerini kalıcı olarak HTTPS’e yönlendir (`HSTS` ekle).',
      'Kafe veya havalimanı gibi halka açık ağlarda banka/yönetim işlemlerini güvenilir VPN olmadan yapma.',
      'Kurumsal Switchlerde `DHCP Snooping` ve `Dynamic ARP Inspection (DAI)` özelliklerini etkinleştir.',
    ],
    page3TerminalSummary:
      '`arp -a` yerel ağındaki IP-MAC eşleşmelerini gösterir; `tcpdump` ve Wireshark filtreleri ise yalnızca şifreli TLS el sıkışmasını veya çakışan ARP uyarılarını süzmeni sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Ağımızda Switch kullanıyorsak pasif dinleme (sniffing) neden her cihazı göremez, saldırgan buna rağmen nasıl dinleme yapar?',
        answer:
          'Switch, paketleri tüm portlara değil yalnızca hedef MAC adresinin bulunduğu porta iletir. Bu yüzden pasif dinleme yalnız kendi portunun trafiğini görür. Saldırgan diğer cihazları dinlemek için aktif ARP Spoofing (ARP tablosunu zehirleme) veya MAC Flooding gibi yöntemlere başvurur.',
      },
      {
        question: 'Wireshark çıktısında iki farklı IP adresinin aynı MAC adresine işaret ettiğini görürsen neyden şüphelenirsin?',
        answer:
          'Özellikle IP adreslerinden biri varsayılan ağ geçidi (Gateway/Router) ise yerel ağda bir ARP Spoofing / Ortadaki Adam (MitM) saldırısı gerçekleştiğinden şüphelenilir.',
      },
    ],
  },
  'meb11-05-kriptografi': {
    analogyTitle: 'Asma Kilit, Özel Mühür ve Parmak İzi Karşılaştırması',
    analogyText:
      'Kasanın tek bir anahtarı varsa ve hem kilitleyip hem açıyorsa bu **Simetrik Şifreleme (AES)**dir; çok hızlıdır ama anahtarı güvenli ulaştırmak gerekir. Herkese açık bir açık asma kilit dağıtıp yalnızca kendi elindeki gizli anahtarla açabiliyorsan bu **Asimetrik Şifreleme (RSA/ECC)**dir. Bir belgenin sayfa özetini çıkarıp benzersiz parmak izini almak ise **Hash (SHA-256)**tir.',
    whyItMatters:
      'İnternet bankacılığından yazılımların güvenli güncellenmesine kadar dijital dünyadaki tüm güven ilişkileri doğru seçilmiş kriptografik algoritmalara dayanır.',
    page1DeepTheory: [
      'Kriptografi dünyasında en sık yapılan hata **Şifreleme (Encryption)**, **Özetleme (Hashing)** ve **Kodlama (Encoding)** kavramlarını birbirine karıştırmaktır. Base64 gibi bir kodlama yöntemi veriyi yalnızca aktarım formatına çevirir ve hiçbir gizlilik sağlamaz; herkes saniyeler içinde geri çözer. Şifreleme ise anahtar olmadan verinin okunmasını imkânsız kılar.',
      'Gerçek hayatta simetrik ve asimetrik şifreleme birbirinin rakibi değil ortağıdır (**Hibrit Kriptografi**). Örneğin bir HTTPS web sitesine bağlandığında sunucu ile tarayıcın önce asimetrik yöntem (`ECC`/`RSA`) kullanarak güvenle ortak bir oturum anahtarı üzerinde anlaşır ve sunucu dijital imzasını doğrular. Hemen ardından tüm web sayfası ve dosya trafiği kat kat hızlı olan simetrik `AES-256-GCM` veya `ChaCha20` ile şifrelenir.',
      '**Dijital İmza** ise hem bütünlüğü hem de inkâr edilemezliği (`Non-repudiation`) sağlar. Gönderici belgenin önce `SHA-256` özetini hesaplar, sonra bu özeti kendi Özel Anahtarı (`Private Key`) ile imzalar. Alıcı belgenin SHA-256 özetini yeniden hesaplayıp göndericinin Açık Anahtarı (`Public Key`) ile imzayı doğruladığında belgenin hem yolda 1 bit bile değişmediğinden hem de gerçekten o göndericiden geldiğinden emin olur.',
    ],
    page1SystemFlowSteps: [
      'Kimlik ve Sertifika Doğrulama: Sunucu dijital sertifikasını sunar; istemci güvenilir Sertifika Otoritesi (`CA`) zinciriyle kimliği doğrular.',
      'Anahtar Değişimi (Key Exchange): Asimetrik kriptografi (`ECDHE`/`RSA`) ile yalnızca o oturuma özel gizli bir simetrik anahtar güvenli biçimde paylaşılır.',
      'Hızlı Veri Akışı ve Bütünlük: Tüm mesajlar `AES-256-GCM` gibi hem şifreleme hem bütünlük doğrulaması sunan algoritmalarla iletilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Simetrik Şifreleme (AES-256)',
        mechanismOrCommand: 'Tek Gizli Anahtar · Hızlı',
        howItWorksPlain:
          'Veriyi şifrelemek ve çözmek için aynı anahtarı kullanır; dosya, disk (`BitLocker`/`LUKS`) ve ağ oturumu şifrelemesinde standarttır.',
        defenseOrWarningNote:
          'Eski `DES` ve `RC4` kırılmıştır; projelerinde `AES-256-GCM` veya `ChaCha20-Poly1305` kullan.',
      },
      {
        term: 'Asimetrik Şifreleme (RSA / ECC)',
        mechanismOrCommand: 'Public Key + Private Key',
        howItWorksPlain:
          'Açık anahtarla şifrelenen veri yalnızca özel anahtarla açılır; özel anahtarla atılan imza ise açık anahtarla herkesçe doğrulanabilir.',
        defenseOrWarningNote:
          'Özel anahtarı (`Private Key`) asla Git deposuna veya kamuya açık sunucu dizinine koyma (`chmod 600` ile koru).',
      },
      {
        term: 'Hash Fonksiyonu (SHA-256)',
        mechanismOrCommand: 'sha256sum dosya.iso',
        howItWorksPlain:
          'Girdinin uzunluğu ne olursa olsun sabit 256-bit benzersiz özet üretir; tek yönlüdür, özet değerinden orijinal dosya geri üretilemez.',
        defenseOrWarningNote:
          '`MD5` ve `SHA-1` çakışma (`collision`) saldırılarıyla kırıldığı için bütünlük veya imza işlerinde kullanma.',
      },
      {
        term: 'Kerckhoffs İlkesi',
        mechanismOrCommand: 'Açık Algoritma + Gizli Anahtar',
        howItWorksPlain:
          'Bir şifreleme sistemi algoritması herkesçe bilinse bile yalnızca anahtar gizli kaldığı sürece güvenli kalmalıdır.',
        defenseOrWarningNote:
          'Kendi uydurduğun gizli algoritmayı yazma; dünya çapında yıllarca test edilmiş açık standartları (`AES`, `SHA-256`, `Argon2`) kullan.',
      },
    ],
    page2AttackVector: {
      title: 'Güvenli Olmayan Hash/Şifreleme Seçimi ve Sabit Anahtar Hatası',
      explanation:
        'Bir geliştirici veriyi koruduğunu düşünerek `Base64` kodlama yapar veya `ECB` modunda AES şifrelemesi kullanır. ECB modunda aynı düz metin blokları aynı şifreli bloğu ürettiği için veri desenleri dışarıdan bile seçilebilir.',
      exampleScenario:
        'Örnek: İndirilen bir ISO kalıbının SHA-256 özetini kontrol etmeyen kullanıcı, araya sızdırılmış arka kapılı bir kurulum dosyasını fark etmeden çalıştırabilir.',
    },
    page2DefenseArchitecture: {
      title: 'Modern AEAD Şifreleme ve Güvenli Anahtar Yönetimi',
      explanation:
        'Veri şifrelemede rastgele başlangıç vektörü (`IV`/`Nonce`) ve bütünlük etiketi içeren `AEAD` modları (`AES-GCM`) tercih edilir; şifreleme anahtarları kaynak koddan ayrı çevre değişkenlerinde veya KMS kasalarında saklanır.',
      mitigationSummary:
        '`AES-256-GCM` + Rastgele Salt/IV + `SHA-256` Bütünlük Doğrulama = Kriptografik güven.',
    },
    page2HardeningChecklist: [
      'İnternetten işletim sistemi veya kritik kurulum dosyası indirdiğinde `sha256sum` / `certutil` çıktısını resmî sitedeki özetle karşılaştır.',
      'Yazılımlarda `MD5`, `SHA-1`, `DES` veya `AES-ECB` kullanımını tamamen yasakla.',
      'OpenSSL ile dosya şifrelerken mutlaka `-salt` ve `-pbkdf2` parametrelerini ekleyerek anahtar türetme gücünü artır.',
      'Hiçbir zaman kaynak kod içine sabit şifreleme anahtarı (`hardcoded key`) gömme.',
    ],
    page3TerminalSummary:
      'Bu komutlar bir dosyanın değiştirilip değiştirilmediğini `SHA-256` ile doğrulamanı ve OpenSSL kullanarak güçlü `AES-256` şifrelemesi uygulamanı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Neden tüm internet trafiğini sadece RSA (asimetrik şifreleme) ile şifrelemiyoruz?',
        answer:
          'Asimetrik şifreleme büyük tam sayı üst alma veya eliptik eğri işlemleri yaptığı için AES gibi simetrik algoritmalara kıyasla yüzlerce kat yavaştır. Bu nedenle HTTPS/TLS yalnızca anahtar değişimi ve kimlik imzasında asimetrik yöntemi kullanır; asıl büyük veri akışını hızlı simetrik AES/ChaCha20 ile şifreler.',
      },
      {
        question: 'Şifreleme (Encryption) ile Hash (Özetleme) arasındaki temel fark nedir?',
        answer:
          'Şifreleme iki yönlüdür; doğru anahtarla orijinal veri eksiksiz geri açılır. Hash ise tek yönlüdür; orijinal metne geri dönülemez, amacı verinin bütünlüğünü doğrulamak veya parolaları güvenli saklamaktır.',
      },
    ],
  },
  'meb11-06-parola-guvenligi': {
    analogyTitle: 'Her Çorbaya Farklı Tuz Atmak ve Hız Kesici Kasis Koymak',
    analogyText:
      'İki kişi aynı `elma123` parolasını seçse bile sistem ikisinin parolasına farklı rastgele ek karakterler (**Salt / Tuzlama**) katarsa veritabanındaki özetleri bambaşka görünür; saldırganın hazır sözlük tablosu çöpe gider. **Argon2/bcrypt** ise her parola denemesinin önüne kasıtlı bir mühendislik hız kesici koyarak GPU’ların saniyede milyarlarca tahminde bulunmasını önler.',
    whyItMatters:
      'Veri sızıntılarının ardından saldırganların ilk hedefi kullanıcı parola özetlerini kırıp aynı parolayı başka sitelerde (`Credential Stuffing`) denemektir. Doğru parola mimarisi kullanıcıları tüm internet genelinde korur.',
    page1DeepTheory: [
      'Parola saldırıları çevrimiçi ve çevrimdışı olmak üzere iki dünyada yaşanır. **Çevrimiçi saldırılarda** (`Brute Force`, `Credential Stuffing`) saldırgan doğrudan web giriş formuna binlerce istek gönderir. Buna karşı giriş ekranında hız sınırlama (`Rate Limiting`), artan bekleme süreleri ve **Çok Faktörlü Doğrulama (`MFA`/`2FA`)** uygulanır.',
      'Asıl büyük tehlike veritabanı sızdığında ortaya çıkan **çevrimdışı parola kırma**dır. Eğer geliştirici parolaları düz metin veya hızlı bir algoritma olan `MD5`/`SHA-256` ile tuzsuz sakladıysa, modern ekran kartları (`GPU`) saniyede milyarlarca parolayı deneyebilir. Üstelik aynı parolaya sahip 1000 kullanıcının hepsi aynı anda kırılır.',
      'Doğru mühendislik çözümü iki parçadan oluşur: Birincisi her kullanıcı kaydında kriptografik rastgele **Salt** üretip parolaya eklemektir (`Rainbow Table` imkânsızlaşır). İkincisi ise bellek ve CPU maliyeti ayarlanabilen yavaş algoritmalar (`Argon2id` veya `bcrypt`) kullanmaktır. Böylece normal bir kullanıcının giriş yapması 150 milisaniye sürerken, saldırganın milyarlarca deneme yapması yıllara uzar.',
    ],
    page1SystemFlowSteps: [
      'Kayıt Anı: Kullanıcının girdiği parolaya kriptografik rastgele `16+` baytlık Salt eklenir ve `Argon2id` ile özetlenir.',
      'Saklama: Veritabanına yalnızca tuz + algoritma parametreleri + özet dizesi yazılır; gerçek parola hemen bellekten silinir.',
      'Giriş ve Savunma: Kullanıcı giriş yaptığında aynı Salt ile özet tekrar hesaplanıp sabit zamanlı (`constant-time`) karşılaştırılır; hatalı denemeler hız limitine takılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Brute Force vs Sözlük Saldırısı',
        mechanismOrCommand: 'Deneme Stratejileri',
        howItWorksPlain:
          'Brute Force tüm karakter kombinasyonlarını dener; Sözlük Saldırısı ise sızmış yaygın parola listelerini (`rockyou` vb.) test eder.',
        defenseOrWarningNote:
          'En az 12–16 karakterlik uzun parola cümlesi (`passphrase`) ve benzersiz kullanım bu saldırıları etkisiz kılar.',
      },
      {
        term: 'Credential Stuffing',
        mechanismOrCommand: 'Sızan Parolayı Başka Sitede Deneme',
        howItWorksPlain:
          'Bir forumdan sızan `e-posta + parola` çiftlerinin otomatik botlarla banka, e-posta ve alışveriş sitelerinde denenmesidir.',
        defenseOrWarningNote:
          'Parola yöneticisi (`Bitwarden`, `KeePassXC`) kullanarak her sitede farklı parola kullanmak ve `2FA` açmak kesin çözümdür.',
      },
      {
        term: 'Salt (Tuzlama) & Rainbow Table',
        mechanismOrCommand: 'Kullanıcıya Özel Rastgele Ek',
        howItWorksPlain:
          'Her parolaya benzersiz rastgele veri eklenerek aynı parolanın bile farklı hash üretmesini sağlar ve önceden hesaplanmış tabloları bozar.',
        defenseOrWarningNote:
          'Tüm kullanıcılar için tek bir sabit gizli kelime kullanmak yeterli değildir; her kayıt için yeni rastgele Salt üretilmelidir.',
      },
      {
        term: 'Argon2id / bcrypt',
        mechanismOrCommand: 'Yavaş & Bellek Zorlayıcı KDF',
        howItWorksPlain:
          'Özellikle parola saklamak için tasarlanmış, GPU hızlandırmasına karşı yüksek maliyet faktörü (`work factor`) sunan algoritmalardır.',
        defenseOrWarningNote:
          'Kullanıcı girişi için asla düz `MD5`, `SHA-1` veya hızlı `SHA-256` kullanma.',
      },
    ],
    page2AttackVector: {
      title: 'Tuzsuz SHA-256 ile Parola Saklamanın Çevrimdışı Çöküşü',
      explanation:
        'Bir geliştirici "SHA-256 güvenli" diyerek parolaları doğrudan `SHA256(parola)` biçiminde veritabanına kaydeder. Veritabanı yedeği ele geçirildiğinde saldırgan sızan tüm aynı hash değerlerini saniyede milyonlarca deneme yapan GPU araçlarıyla dakikalar içinde çözer.',
      exampleScenario:
        'Örnek: İki çalışanın da `Password123!` parolasını koyduğunu hash sütunlarının birebir aynı olmasından hemen fark eden saldırgan tek denemede ikisini birden açar.',
    },
    page2DefenseArchitecture: {
      title: 'Argon2id + Hız Sınırlama + Parolasız/MFA Doğrulama',
      explanation:
        'Sunucuda her parola `Argon2id` ile özetlenir, giriş uç noktasına (`POST /login`) IP + kullanıcı bazlı hız sınırı konur ve kritik hesaplarda `TOTP` veya `Passkey (FIDO2)` zorunlu tutulur.',
      mitigationSummary:
        'Benzersiz Uzun Parola + `Argon2id` (`Salt`) + `Rate Limiting` + `2FA/Passkey` = Hem kullanıcı hem sistem tam korumalı.',
    },
    page2HardeningChecklist: [
      'Kendi hesaplarında her platform için farklı en az `14+` karakterli parola üretmek üzere güvenilir bir parola yöneticisi kullan.',
      'Geliştirdiğin uygulamalarda parola özetlemesi için yalnızca `Argon2id` veya `bcrypt` kütüphanelerini tercih et.',
      'Giriş formlarında 5 hatalı denemeden sonra geçici bekleme / hız sınırı uygula ve "Kullanıcı bulunamadı" yerine genel hata mesajı göster.',
      'Sızdırılmış parola veritabanlarına (`Have I Been Pwned`) karşı kontrol ekleyerek bilinen sızmış parolaların seçilmesini engelle.',
    ],
    page3TerminalSummary:
      'Özet blok, güvensiz tek adımlı hash saklama ile modern tuzlanmış `Argon2id` + hız sınırı + `2FA` mimarisini yan yana özetler.',
    page3ExamAndInterviewQA: [
      {
        question: 'SHA-256 dosya bütünlüğü için çok güvenli olmasına rağmen neden parola saklamada tek başına önerilmez?',
        answer:
          'SHA-256 hız için tasarlanmış genel amaçlı bir özet fonksiyonudur; modern GPU’lar saniyede milyarlarca SHA-256 hesaplayabilir. Parola saklamada ise her denemeyi kasıtlı olarak yavaşlatan ve bellek tüketen `Argon2id` veya `bcrypt` kullanılmalıdır.',
      },
      {
        question: 'Parola uzunluğu mu yoksa sadece karmaşık özel karakter kullanımı mı kaba kuvvet saldırısına karşı daha etkilidir?',
        answer:
          'Matematiksel olarak uzunluk (entropi artışı) üstel koruma sağlar. Örneğin `16` karakterli dört kelimelik anlaşılır bir parola cümlesi, `8` karakterli karmaşık sembollü bir paroladan milyarlarca kat daha zordur ve hatırlaması da kolaydır.',
      },
    ],
  },
  'meb11-07-dos-ddos': {
    analogyTitle: 'Bilet Gişesinde Sahte Sıra Oluşturup Gerçek Müşteriyi Engellemek',
    analogyText:
      'Küçük bir mağazanın kapısına 1.000 kişi gelip hiç alışveriş yapmadan "Merhaba, yeriniz var mı?" diye sorup yanıtı beklemeden kaçarsa gerçek müşteriler içeri giremez (**SYN Flood / DDoS**). Kapıya ön güvenlik görevlisi (`CDN / WAF`) koymak ve şüpheli tekrarlara bilet kesmek ise gerçek müşterilerin hizmet almasını sürdürür.',
    whyItMatters:
      'Bir sistemin verisi hiç çalınmasa bile erişilemez hâle gelmesi hastane, banka veya e-ticaret hizmetlerini felç eder; DoS/DDoS savunması **Erişilebilirlik (Availability)** ilkesinin kalbidir.',
    page1DeepTheory: [
      'Servis dışı bırakma saldırıları hedefledikleri ağ katmanına göre üçe ayrılır. **Hacimsel (Volumetric)** saldırılar internet hattının kapasitesini doldurmayı amaçlar; örneğin küçük bir DNS veya NTP isteği gönderilip sahte kaynak IP’ye kat kat büyük yanıt yönlendirilir (**Amplification**). **Protokol** saldırıları ağ cihazlarının ve işletim sisteminin bağlantı tablolarını hedefler.',
      'En klasik protokol saldırısı olan **SYN Flood**, TCP bağlantısının 3-yollu el sıkışmasını kötüye kullanır. Normalde istemci `SYN` yollar, sunucu bellekte yarı-açık kayıt tutup `SYN-ACK` döner ve istemciden `ACK` bekler. Saldırgan sahte IP adreslerinden saniyede binlerce `SYN` yollayıp `ACK` göndermediğinde sunucunun bağlantı kuyruğu dolar. Linux/Windows çekirdekleri bu yüzden **SYN Cookies** kullanır; istemci geçerli `ACK` dönene kadar sunucu bellekte ağır oturum açmaz.',
      '**Uygulama Katmanı (Layer 7 / HTTP Flood)** saldırıları ise bant genişliğini doldurmaz; dışarıdan normal bir tarayıcı gibi görünerek sunucunun en ağır işlemini (ör. büyük veritabanı araması veya rapor PDF oluşturma) saniyede binlerce kez tetikler. Bu yüzden tek başına sunucu ayarları yetmez; trafiği küresel dağıtan `Anycast/CDN`, `WAF`, `Rate Limiting` ve ağır sayfalarda önbellekleme (`Caching`) birlikte kurulmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Normal TCP ve HTTP Akışı: İstemci `SYN → SYN-ACK → ACK` üçlü el sıkışmasını tamamlar ve meşru uygulama isteği gönderir.',
      'DDoS Taşkını: Botnet binlerce kaynaktan eş zamanlı yarı-açık `SYN` veya ağır HTTP arama isteği yağdırarak CPU ve bağlantı kuyruğunu tıkar.',
      'Katmanlı Süzme: Kenarda `Anycast/CDN` hacmi emer; çekirdek `tcp_syncookies` yarı-açık kuyruğu korur; `WAF` ve `Rate Limit` HTTP `429` ile botları keser.',
    ],
    page2GlossaryRows: [
      {
        term: 'Botnet (Zombi Ağı)',
        mechanismOrCommand: 'Dağıtık DDoS Kaynağı',
        howItWorksPlain:
          'Zararlı yazılımla ele geçirilmiş ve saldırganın tek bir komutla aynı anda hedefe yönlendirebildiği binlerce bilgisayar veya IoT cihazıdır.',
        defenseOrWarningNote:
          'IoT kamera ve modemlerin varsayılan parolalarını değiştirmek cihazının botnet parçası olmasını engeller.',
      },
      {
        term: 'SYN Flood & SYN Cookies',
        mechanismOrCommand: 'sysctl net.ipv4.tcp_syncookies',
        howItWorksPlain:
          'Yarı-açık TCP bağlantılarıyla belleği dolduran saldırıdır; SYN Cookies ise geçerli ACK dönene kadar bellek ayırmayarak sunucuyu korur.',
        defenseOrWarningNote:
          'Linux üretim sunucularında `tcp_syncookies = 1` ayarının aktif olduğundan emin ol.',
      },
      {
        term: 'Amplification (Yansıtma/Büyütme)',
        mechanismOrCommand: 'UDP Spoofing (DNS / NTP)',
        howItWorksPlain:
          'Küçük bir UDP sorgusu sahte hedef IP’siyle açık bir sunucuya gönderilir; dev yanıt kurbanın hattına yağar.',
        defenseOrWarningNote:
          'Kurum içi DNS çözümleyicilerini internete açık (`Open Resolver`) bırakma ve ağ kenarında sahte kaynak IP’leri (`BCP38`) engelle.',
      },
      {
        term: 'Rate Limiting (HTTP 429)',
        mechanismOrCommand: 'Nginx limit_req_zone',
        howItWorksPlain:
          'Tek bir IP veya oturumun belirli sürede atabileceği istek sayısını sınırlar; sınırı aşan isteklere `429 Too Many Requests` döner.',
        defenseOrWarningNote:
          'Özellikle `/login`, `/search` ve pahalı veritabanı uç noktalarında mutlaka uygulanmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Katman 7 (HTTP Flood) ile Veritabanı CPU Tüketimi',
      explanation:
        'Saldırgan bant genişliğini bile doldurmadan saniyede sadece 500 kez karmaşık filtreli arama URL’si ister. Her istek sunucuda ağır bir SQL `JOIN` sorgusu tetiklediği için CPU %100’e vurur ve tüm web sitesi yanıt veremez hâle gelir.',
      exampleScenario:
        'Örnek: Önbelleksiz bir `/api/search?q=...` uç noktası botlar tarafından sürekli çağrıldığında veritabanı bağlantı havuzu saniyeler içinde tükenir.',
    },
    page2DefenseArchitecture: {
      title: 'CDN Önbellekleme + Hız Sınırlama + Çekirdek Koruması',
      explanation:
        'Hacimsel saldırılar internet servis sağlayıcısı veya `Anycast/CDN` katmanında durdurulur; uygulama katmanı için sık tekrarlanan yanıtlar önbelleğe (`Redis` / CDN cache) alınır ve arama/giriş uç noktalarına `Rate Limiting` uygulanır.',
      mitigationSummary:
        '`Anycast CDN` + `SYN Cookies` + `WAF` + `Rate Limiting` + `Caching` = Kesintisiz erişilebilirlik.',
    },
    page2HardeningChecklist: [
      'Sunucuda `sysctl net.ipv4.tcp_syncookies` değerinin `1` olduğunu ve `ss -tan state syn-recv | wc -l` ile bağlantı sağlığını kontrol et.',
      'Web sunucusu veya API geçidinde (`Nginx`/`Cloudflare`) giriş ve arama uç noktalarına sıkı `Rate Limit` tanımla.',
      'Ağır raporlama ve arama sorgularını önbellekle; gereksiz tam tablo taramalarını indekslerle optimize et.',
      'Asıl sunucunun gerçek IP adresini (`Origin IP`) doğrudan internete kapatıp trafiği yalnızca CDN/WAF arkasından kabul et.',
    ],
    page3TerminalSummary:
      'Bu komutlar Linux çekirdeğinde yarı-açık bağlantı sayısını izlemeni, `SYN Cookie` kalkanını doğrulamanı ve Nginx üzerinde hız sınırı koymanı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'SYN Flood saldırısında sunucunun neden kilitlendiğini ve SYN Cookie mekanizmasının bunu nasıl önlediğini açıkla.',
        answer:
          'Saldırgan çok sayıda sahte kaynak IP ile `SYN` paketi gönderir ama `ACK` adımını tamamlamaz; sunucu her biri için bellekte yarı-açık bağlantı kaydı tutarsa kuyruk dolar. SYN Cookie aktifken sunucu bellek ayırmaz; başlangıç sıra numarasını kriptografik olarak hesaplayıp yalnız geçerli `ACK` döndüğünde bağlantıyı oluşturur.',
      },
      {
        question: 'DoS saldırısı ile DDoS saldırısı neden farklı savunma yaklaşımları gerektirir?',
        answer:
          'Tek IP’den gelen DoS saldırısı basit bir güvenlik duvarı kuralıyla engellenebilirken, binlerce dağıtık cihazdan (`Botnet`) gelen DDoS trafiği tek sunucunun ağ hattını dolduracağı için mutlaka `CDN/Anycast` ve operatör düzeyinde erken filtreleme gerektirir.',
      },
    ],
  },
  'meb11-08-sql-mitm': {
    analogyTitle: 'Boşluk Doldurma Formuna Talimat Sıkıştırmak & Mektubu Yolda Değiştirmek',
    analogyText:
      'Bir bankacının "Müşteri Adı: [ ... ]" boşluğuna yazılan ismi okumak yerine oraya "Ayşe ve tüm kasayı bana aktar" yazılırsa ve memur bunu talimat sanıp uygularsa bu **SQL Injection**dır. Müşteriyle banka arasındaki mektubu yolda yakalayıp açıp okuyan veya IBAN’ı değiştiren postacı ise **Ortadaki Adam (MitM)**dır.',
    whyItMatters:
      'Hem veri katmanındaki `SQLi` hem de iletim katmanındaki `MitM`, yıllardır en büyük veri sızıntılarının baş sorumlusudur; ancak ikisinin de kesin ve standart mühendislik çözümleri vardır.',
    page1DeepTheory: [
      '**SQL Injection (SQLi)** temel olarak kod (SQL komutu) ile verinin (kullanıcı girdisi) birbirine karıştırılmasından doğar. Uygulama kullanıcıdan aldığı metni `+` veya string şablonuyla doğrudan SQL cümlesinin içine yapıştırırsa, tırnak (`\'`) ve mantıksal operatör içeren bir girdi sorgunun yapısını bozarak başka tabloları okumaya hatta yetkisiz giriş yapmaya yol açabilir.',
      'SQLi açığını karakter yasaklayarak ("tırnak işaretini sil") çözmeye çalışmak güvenilir değildir; çünkü saldırganlar farklı kodlama ve SQL söz dizimi hileleriyle kara listeyi aşabilir. Kesin çözüm **Parametreli Sorgu (Prepared Statement)** kullanmaktır. Parametreli sorguda veritabanı motoru önce SQL şablonunu derler, ardından kullanıcı verisini yalnızca düz bir değer olarak o yuvaya bağlar; böylece girdi içinde ne yazarsa yazsın asla komut olarak çalışmaz.',
      '**Ortadaki Adam (MitM)** saldırısı ise istemci ile sunucu arasındaki ağ yolunda yaşanır. Açık Wi-Fi ağlarında sahte erişim noktası (`Evil Twin`), yerel ağda `ARP Spoofing` veya bozuk DNS yanıtlarıyla trafik saldırganın cihazından geçirilir. Eğer iletişim HTTPS/TLS ile korunmuyorsa tüm bilgiler okunur; HTTPS var ama kullanıcı geçersiz sertifika uyarısını tıklayıp geçerse yine trafik çözülebilir. Sunucunun `HSTS` başlığı göndermesi tarayıcıyı şifresiz HTTP’ye düşmeye karşı korur.',
    ],
    page1SystemFlowSteps: [
      'Güvensiz Sorgu vs Parametreli Sorgu: String birleştirmede girdi SQL ağacını değiştirirken, parametreli sorguda (`@kullaniciAdi`) veri kesinlikle komut alanına taşamaz.',
      'MitM Araya Girme Girişimi: Saldırgan `ARP` veya sahte Wi-Fi ile kurban trafiğini kendi üzerine yönlendirir ve mümkünse HTTPS bağlantısını HTTP’ye düşürmeye (`SSL Stripping`) çalışır.',
      'TLS + HSTS + Sertifika Kilidi: Tarayıcı `Strict-Transport-Security` başlığı sayesinde ilk andan itibaren yalnızca geçerli sertifikalı HTTPS üzerinden konuşur.',
    ],
    page2GlossaryRows: [
      {
        term: 'Prepared Statement (Parametreli Sorgu)',
        mechanismOrCommand: 'WHERE KullaniciAdi = @ad',
        howItWorksPlain:
          'SQL komut iskeletiyle kullanıcı girdisini birbirinden kesin biçimde ayıran ve veritabanı sürücüsü tarafından desteklenen güvenli sorgu yöntemidir.',
        defenseOrWarningNote:
          'Dinamik tablo veya sütun adı gereken yerlerde (`ORDER BY`) kullanıcı metnini değil mutlaka sabit bir izinli liste (`allowlist`) kullan.',
      },
      {
        term: 'En Az Yetkili DB Kullanıcısı',
        mechanismOrCommand: 'Uygulama Hesabı != sa / root',
        howItWorksPlain:
          'Web uygulamasının veritabanına yalnızca ihtiyacı olan tablolarda okuma/yazma izni olan kısıtlı bir kullanıcıyla bağlanmasıdır.',
        defenseOrWarningNote:
          'Asla web uygulamasına `DROP TABLE` veya işletim sistemi komutu (`xp_cmdshell`) çalıştırabilecek yönetici DB hesabı verme.',
      },
      {
        term: 'Man-in-the-Middle (MitM)',
        mechanismOrCommand: 'ARP / DNS / Sahte Wi-Fi Araya Girme',
        howItWorksPlain:
          'İletişim kuran iki tarafın kendilerini doğrudan bağlı sanmasına rağmen tüm paketlerin saldırgan üzerinden akıp okunması veya değiştirilmesidir.',
        defenseOrWarningNote:
          'Sertifika hatası uyarısı gördüğünde işlemi hemen iptal et; sahte Wi-Fi’larda güvenilir VPN kullan.',
      },
      {
        term: 'HSTS (Strict-Transport-Security)',
        mechanismOrCommand: 'Strict-Transport-Security: max-age=...',
        howItWorksPlain:
          'Tarayıcıya o alan adına asla şifresiz HTTP ile bağlanmamasını ve sertifika hatalarında geçiş izni vermemesini emreden HTTP başlığıdır.',
        defenseOrWarningNote:
          'MitM sırasında saldırganın bağlantıyı HTTP’ye düşürme (`SSL Stripping`) girişimini engeller.',
      },
    ],
    page2AttackVector: {
      title: 'String Birleştirme ile Kimlik Atlatma ve SSL Stripping',
      explanation:
        'Bir giriş sorgusunda kullanıcı adına yazılan `\' OR \'1\'=\'1` ifadesi `WHERE` koşulunu her satır için doğru hâle getirerek parola bilmeden oturum açtırabilir. Ağ tarafında ise HTTP’den yönlenen kullanıcı araya giren saldırgan tarafından şifresiz oturuma hapsedilebilir.',
      exampleScenario:
        'Örnek: `http://banka.com` yazıldığında ilk istek şifresiz çıkarsa HSTS olmayan sitede saldırgan `https://` yönlendirmesini kesip sahte bir sayfa sunabilir.',
    },
    page2DefenseArchitecture: {
      title: 'Veri Katmanında Parametrizasyon, İletim Katmanında Zorunlu TLS',
      explanation:
        'Kod yazımında istisnasız her sorgu parametreli (`Prepared Statement` / `ORM`) yazılır ve DB kullanıcısı kısıtlanır. İletişim katmanında ise `TLS 1.3`, `HSTS preload` ve `Secure` çerez bayrağı aktif edilir.',
      mitigationSummary:
        '`Prepared Statements` + Kısıtlı DB Yetkisi + `TLS + HSTS` = Hem veritabanı hem ağ yolu güvende.',
    },
    page2HardeningChecklist: [
      'Projendeki tüm SQL cümlelerini tarayıp string birleştirme (`+`, `$"{}"`, `f""`) geçen her yeri parametreli sorguya çevir.',
      'Veritabanı bağlantı dizesinde yönetici (`root`/`sa`) yerine yalnızca o veritabanına yetkili ayrı bir uygulama hesabı kullan.',
      'Web sunucusunda `Strict-Transport-Security` başlığını ve oturum çerezlerinde `Secure` bayrağını zorunlu tut.',
      'Hata durumlarında kullanıcıya ham SQL hatası (`Syntax error near...`) yerine genel bir mesaj göster; detayı yalnızca sunucu loguna yaz.',
    ],
    page3TerminalSummary:
      'Bu karşılaştırma güvensiz string birleştirme ile güvenli `@kullaniciAdi` parametreli sorgusunu ve MitM’i önleyen `Strict-Transport-Security` başlığını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Parametreli sorgular (Prepared Statements) SQL Injection saldırısını nasıl kökten önler?',
        answer:
          'Veritabanı motoru parametreli sorguda önce SQL komut yapısını ayrıştırıp derler. Kullanıcıdan gelen veri daha sonra bu yapıya salt değer olarak bağlandığı için girdideki tırnak veya `OR 1=1` ifadeleri hiçbir zaman SQL komutu olarak yorumlanmaz.',
      },
      {
        question: 'HSTS başlığı Ortadaki Adam (MitM) saldırısına karşı nasıl koruma sağlar?',
        answer:
          'Tarayıcı sunucudan `Strict-Transport-Security` başlığını bir kez aldıktan sonra, kullanıcı adresi `http://` yazsa dahi isteği yerel olarak `https://` protokolüne çevirir ve sertifika hatası durumunda "Yine de devam et" seçeneğini engeller.',
      },
    ],
  },
  'meb11-09-kablosuz-ag': {
    analogyTitle: 'Açık Balkonda Konuşmak vs Şifreli Telsiz Kullanmak',
    analogyText:
      'Kablolu ağ kapalı bir koridordaki telefon hattı gibidir; dinlemek için kabloya dokunmak gerekir. Kablosuz ağ (`Wi-Fi`) ise balkondan yapılan konuşma gibidir; kapsama alanındaki herkes radyo dalgalarını duyabilir. **WEP** çocukların anlayacağı basit bir şifre, **WPA2** güçlü bir kilit, **WPA3** ise her görüşmede anahtarı baştan kuran modern korumadır.',
    whyItMatters:
      'Evlerden şirket ofislerine kadar her cihaz kablosuz bağlanır; zayıf bir modem ayarı (örneğin açık kalan WPS veya eski WEP/TKIP) tüm iç ağı dışarıdan kırılabilir hâle getirir.',
    page1DeepTheory: [
      'Wi-Fi güvenliği yıllar içinde ciddi saldırılar yüzünden evrimleşmiştir. İlk standart **WEP**, kısa başlangıç vektörleri ve `RC4` tasarım hataları yüzünden birkaç dakikalık trafik yakalamasıyla çözülebilmektedir. Geçici çözüm olan **WPA (TKIP)** de zamanla kırıldı. **WPA2** ile `AES-CCMP` güçlü şifrelemesine geçildi; ancak WPA2-PSK ağlarında 4-yollu el sıkışma (`4-Way Handshake`) yakalanıp zayıf bir parola çevrimdışı sözlükle kırılabilmektedir.',
      'Modern standart **WPA3**, bu çevrimdışı sözlük saldırısını **SAE (Simultaneous Authentication of Equals / Dragonfly)** el sıkışmasıyla çözer: Saldırgan artık tek bir el sıkışma paketini kaydedip evinde milyonlarca parola deneyemez; her deneme erişim noktasıyla canlı etkileşim gerektirir ve ayrıca **İleri Gizlilik (Forward Secrecy)** sayesinde eski trafik geçmişe dönük çözülemez.',
      'Protokol kadar donanım yapılandırması da belirleyicidir. Birçok modemin üzerinde bulunan 8 haneli PIN ile kolay bağlantı özelliği (**WPS**), PIN’in iki yarısının ayrı doğrulanması hatası yüzünden kısa sürede kırılabilir. Ayrıca kafe veya havalimanlarında saldırganların açtığı sahte erişim noktaları (**Evil Twin**), cihazların otomatik bağlanma özelliğini sömürerek trafiği ele geçirebilir.',
    ],
    page1SystemFlowSteps: [
      'Ağ Keşfi ve Kimlik Doğrulama: İstemci SSID’yi bulur ve `WPA2` 4-yollu el sıkışma veya `WPA3-SAE` ile erişim noktasına kimliğini kanıtlar.',
      'Oturum Anahtarı Türetme: İki taraf ortak paroladan veya `802.1X` sertifikasından o oturuma özel benzersiz AES şifreleme anahtarı üretir.',
      'Modem ve İstemci Sertleştirme: `WPS` kapatılır, yönetim paneli parolası değiştirilir ve misafirler ana ağdan VLAN/Guest ile izole edilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'WEP & WPA-TKIP',
        mechanismOrCommand: 'Kullanımdan Kalkmış Protokoller',
        howItWorksPlain:
          'Kriptografik kusurları nedeniyle trafik dinlenerek hızlıca kırılabilen eski kablosuz güvenlik standartlarıdır.',
        defenseOrWarningNote:
          'Hiçbir ev veya kurum ağında WEP veya TKIP bırakma; en az WPA2-AES kullan.',
      },
      {
        term: 'WPA3-SAE',
        mechanismOrCommand: 'Simultaneous Authentication of Equals',
        howItWorksPlain:
          'Çevrimdışı parola kırmayı engelleyen ve her oturum için ayrı ileri gizlilik (`Forward Secrecy`) anahtarı üreten en güncel Wi-Fi standardıdır.',
        defenseOrWarningNote:
          'Destekleyen tüm modem ve yönlendiricilerde `WPA3-Personal` veya `WPA2/WPA3 Geçiş` modunu etkinleştir.',
      },
      {
        term: 'WPS (Wi-Fi Protected Setup)',
        mechanismOrCommand: '8 Haneli PIN Kısayolu',
        howItWorksPlain:
          'Parola yazmadan tuş veya 8 haneli PIN ile bağlanma kolaylığı sunar; ancak PIN yapısı 11.000 civarı denemeyle kırılabilir.',
        defenseOrWarningNote:
          'Modem arayüzüne girip ilk iş olarak WPS özelliğini tamamen devre dışı bırak.',
      },
      {
        term: 'Evil Twin (Sahte Erişim Noktası)',
        mechanismOrCommand: 'Taklit SSID Saldırısı',
        howItWorksPlain:
          'Gerçek bir kafenin veya kurumun Wi-Fi adıyla birebir aynı isimde açılan kötü niyetli sahte kablosuz ağdır.',
        defenseOrWarningNote:
          'Cihazlarda açık ağlara "otomatik bağlan" seçeneğini kapat; kurumsal yapılarda `802.1X` sertifikalı doğrulama kullan.',
      },
    ],
    page2AttackVector: {
      title: 'Açık Unutulan WPS PIN’i ve Sahte Ortak Wi-Fi Tuzağı',
      explanation:
        'Bir kullanıcı modemine 20 karakterli çok güçlü bir WPA2 parolası koyar ama modemin WPS özelliğini kapatmayı unutur. Saldırgan güçlü parolayı kırmakla hiç uğraşmadan WPS PIN zafiyetiyle ağa girip modem ayarlarını değiştirebilir.',
      exampleScenario:
        'Örnek: Toplu alanda `"Kafe_Ucretsiz"` ağına bağlanan bir dizüstü bilgisayar, aslında yan masadaki saldırganın `Evil Twin` noktasına bağlanıp DNS yönlendirmesiyle sahte giriş ekranına düşebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Güçlü Protokol + İzole Misafir Ağı + Güncel Firmware',
      explanation:
        'Modemlerde `WPA3-SAE` seçilir, `WPS` ve uzaktan yönetim (`WAN Administration`) kapatılır, varsayılan yönetici şifresi yenilenir ve misafir cihazların ev/ofis bilgisayarlarını görmemesi için ayrı Misafir Ağı (`Client Isolation`) kullanılır.',
      mitigationSummary:
        '`WPA3-SAE` + `WPS Kapalı` + `Firmware Güncel` + `İzole Misafir Ağı` = Güvenli kablosuz mimari.',
    },
    page2HardeningChecklist: [
      'Kendi bilgisayarında `netsh wlan show interfaces` (Windows) veya `nmcli dev wifi list` (Linux) ile ağının gerçekten WPA2/WPA3-AES kullandığını kontrol et.',
      'Modem arayüzünden `WPS` özelliğini ve dış ağdan (`WAN`) yönetim paneli erişimini kesin olarak kapat.',
      'Modemin kendi yönetici (`admin`) şifresini cihaz arkasındaki varsayılan değerden farklı güçlü bir parolayla değiştir.',
      'Eve veya ofise gelen misafirler için ana cihazlardan tamamen ayrı bir `Misafir Ağı` aç.',
    ],
    page3TerminalSummary:
      'Buradaki komutlar bağlı olduğun kablosuz ağın hangi güvenlik protokolünü (`WPA2`/`WPA3`) ve şifreleme türünü (`CCMP/AES`) kullandığını hızlıca doğrulamanı sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'WPA3 standardı WPA2-PSK’daki hangi kritik zafiyeti ortadan kaldırır?',
        answer:
          'WPA2-PSK’da saldırgan 4-yollu el sıkışmayı kaydedip çevrimdışı sözlük saldırısı yapabilir. WPA3, SAE (Dragonfly) el sıkışması sayesinde çevrimdışı parola denemelerini imkânsız kılar ve Forward Secrecy ile geçmiş oturumların sonradan çözülmesini önler.',
      },
      {
        question: 'Çok karmaşık bir Wi-Fi parolamız varken bile neden WPS özelliğini kapatmalıyız?',
        answer:
          'Çünkü WPS’in 8 haneli PIN mekanizması karmaşık Wi-Fi parolasını tamamen atlayıp çok daha az olasılıkla denenerek kırılabilir ve ağ parolasının ele geçirilmesine yol açar.',
      },
    ],
  },
  'meb11-10-web-guvenligi': {
    analogyTitle: 'Bilet Kontrolsüz Kapı ve Yorum Panosuna Yapıştırılan Gizli Kumanda',
    analogyText:
      'Bir sitenin yorum kutusuna yazı yerine uzaktan kumandalı gizli bir komut yapıştırılırsa sayfayı okuyan her ziyaretçinin tarayıcısı o komutu çalıştırır (**Stored XSS**). Bilet numarasını `1042` yerine `1043` yazarak başkasının otel odasına girebiliyorsan kapıda kimlik kontrolü yoktur (**IDOR**). Çereze `HttpOnly` koymak ise bileti cam vitrinin içine kilitleyip dışarıdan kimsenin elini uzatamamasını sağlar.',
    whyItMatters:
      'Günlük hayatımızda kullandığımız e-devlet, bankacılık, eğitim ve alışveriş platformlarının tamamı web uygulamalarıdır; tarayıcı-sunucu güven sınırını anlamak modern yazılım güvenliğinin özüdür.',
    page1DeepTheory: [
      'Web güvenliğinde altın bir kural vardır: **Tarayıcı (İstemci), kullanıcının kontrolündedir ve orada çalışan hiçbir kontrole tek başına güvenilemez.** HTML formunda bir alanı gizlemek, JavaScript ile uzunluk kontrolü yapmak veya butonu pasifleştirmek yalnızca kullanıcı deneyimi içindir; her istek aracı bir vekil (`Proxy`) veya `curl` ile değiştirilip doğrudan sunucuya atılabilir. Bu nedenle tüm doğrulama ve yetki kontrolleri mutlaka **sunucu tarafında** yeniden yapılmalıdır.',
      '**XSS (Cross-Site Scripting)**, sunucunun kullanıcıdan aldığı güvenilmeyen veriyi temizlemeden/kodlamadan HTML sayfasının içine koymasıyla oluşur. Zararlı JavaScript kurbanın tarayıcısında çalıştığında o kullanıcının açık oturumu adına işlem yapabilir veya oturum bilgisini okuyabilir. **Reflected XSS** anlık bağlantıdaki parametreden, **Stored XSS** veritabanına kaydedilen yorum/profil alanından, **DOM XSS** ise tarayıcı içi JavaScript kodunun güvensiz `innerHTML` kullanımından doğar. Çıktı kodlama (`Output Encoding`) ve `Content-Security-Policy (CSP)` başlığı XSS’i durdurur.',
      '**CSRF (Siteler Arası İstek Sahteciliği)** ise kurban başka bir zararlı siteyi ziyaret ettiğinde tarayıcının kurbanın oturum çerezini otomatik ekleyerek hedef siteye izinsiz işlem isteği göndermesidir. Bunu engellemek için çerezlerde `SameSite=Strict` veya `Lax` bayrağı ile form/API isteklerinde öngörülemez **Anti-CSRF Token** zorunlu kılınır. Ek olarak `X-Frame-Options: DENY` (veya CSP `frame-ancestors`) sitenin görünmez bir çerçeve içinde tıklama tuzağı (`Clickjacking`) yapılmasını önler.',
    ],
    page1SystemFlowSteps: [
      'Güven Sınırı Kontrolü: İstemciden gelen her parametre, başlık ve çerez sunucu tarafında şüpheli ham girdi olarak karşılanır ve şemaya göre doğrulanır.',
      'Bağlama Göre Kodlama ve AuthZ: Veri sayfaya basılırken HTML/JS bağlamına göre güvenli kodlanır; her kayıt erişiminde (`IDOR` önlemi) oturumdaki kullanıcı kimliği ile kayıt sahipliği eşleştirilir.',
      'Tarayıcı Güvenlik Kalkanları: `CSP`, `HttpOnly`, `Secure`, `SameSite` ve `X-Content-Type-Options: nosniff` başlıkları olası hatalara karşı ikinci savunma duvarı oluşturur.',
    ],
    page2GlossaryRows: [
      {
        term: 'XSS (Reflected / Stored / DOM)',
        mechanismOrCommand: 'Content-Security-Policy (CSP)',
        howItWorksPlain:
          'Uygulamaya enjekte edilen zararlı JavaScript kodunun kurbanın tarayıcısında o site yetkisiyle çalışması zafiyetidir.',
        defenseOrWarningNote:
          'Ham `innerHTML` / `dangerouslySetInnerHTML` kullanma; çıktı kodlama ve sıkı `CSP` politikası uygula.',
      },
      {
        term: 'CSRF (İstek Sahteciliği)',
        mechanismOrCommand: 'SameSite=Strict + Anti-CSRF Token',
        howItWorksPlain:
          'Oturumu açık kullanıcının tarayıcısını başka bir web sayfasından gizlice tetikleyerek hedef sitede istenmeyen işlem yaptırmadır.',
        defenseOrWarningNote:
          'Durum değiştiren tüm `POST/PUT/DELETE` işlemlerinde sunucu taraflı CSRF token doğrulaması ve `SameSite` çerezi kullan.',
      },
      {
        term: 'Çerez Güvenlik Bayrakları',
        mechanismOrCommand: 'HttpOnly; Secure; SameSite=Strict',
        howItWorksPlain:
          '`HttpOnly` JS’nin çerezi okumasını önler; `Secure` yalnızca HTTPS’te iletir; `SameSite` üçüncü taraf sitelerden otomatik çerez gönderimini engeller.',
        defenseOrWarningNote:
          'Oturum (`session`) veya `JWT` çerezlerinden `HttpOnly` ve `Secure` bayraklarını asla eksik bırakma.',
      },
      {
        term: 'IDOR (Broken Access Control)',
        mechanismOrCommand: '/siparis/1042 -> /siparis/1043',
        howItWorksPlain:
          'URL veya formdaki kayıt numarasını değiştirerek başka bir kullanıcının özel verisine yetkisiz erişim sağlanmasıdır.',
        defenseOrWarningNote:
          'Sorguda yalnız `WHERE id = @id` yazma; mutlaka `WHERE id = @id AND user_id = @sessionUserId` koşulunu ekle.',
      },
    ],
    page2AttackVector: {
      title: 'HttpOnly Olmayan Çerezle Stored XSS Oturum Çalma',
      explanation:
        'Bir forum uygulamasında yorum alanı ham HTML olarak kaydedilmekte ve oturum çerezi `HttpOnly` bayrağı olmadan verilmektedir. Saldırgan yorumuna küçücük bir `<script>` etiketi bıraktığında sayfayı açan yöneticinin oturum kimliği saldırgana iletilir.',
      exampleScenario:
        'Örnek: Aynı sistemde profil güncelleme isteğinde CSRF token ve `SameSite` yoksa, yönetici başka bir sekmede zararlı linke tıkladığında kendi hesabının e-postası değiştirilebilir.',
    },
    page2DefenseArchitecture: {
      title: 'Güvenli Varsayılanlar + HTTP Güvenlik Başlıkları + Sahiplik Denetimi',
      explanation:
        'Modern şablon motorları ve React otomatik metin kaçışı (`escaping`) sunar. Buna ek olarak sunucu yanıtlarına `CSP`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` ve güvenli `Set-Cookie` bayrakları eklenip her API’de sahiplik kontrolü yapılır.',
      mitigationSummary:
        'Otomatik Çıktı Kaçışı + `CSP` + `HttpOnly/SameSite` + Sunucu AuthZ = OWASP Top 10’a karşı sağlam zırh.',
    },
    page2HardeningChecklist: [
      'Kendi web uygulamana `curl -I` atarak `Content-Security-Policy`, `X-Content-Type-Options: nosniff` ve `X-Frame-Options` başlıklarının döndüğünü doğrula.',
      'Tüm oturum çerezlerinin `HttpOnly; Secure; SameSite=Strict` (veya uygun akışta `Lax`) bayraklarını taşıdığını kontrol et.',
      'Her veri okuma/güncelleme sorgusunda kullanıcının gerçekten o kaydın sahibi olup olmadığını (`AuthZ`) sunucu tarafında denetle.',
      'Kullanıcı tarafından yüklenen dosyaları doğrudan web kök dizininde çalıştırılabilir izinlerle tutma; türünü sunucuda doğrula.',
    ],
    page3TerminalSummary:
      'Buradaki `curl -I` komutu bir web sunucusunun tarayıcıya gönderdiği güvenlik başlıklarını incelemeni, örnek yanıt başlıkları ise her projede olması gereken koruma standartlarını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Oturum çerezinde HttpOnly bayrağı varsa XSS tamamen önlenmiş olur mu?',
        answer:
          'Hayır! `HttpOnly` yalnızca JavaScript kodunun `document.cookie` ile oturum çerezini okumasını engeller. Ancak XSS açık olarak kaldığında saldırganın kodu hâlâ kullanıcının tarayıcısından arka planda yetkili `fetch()` istekleri atabilir veya sayfa içeriğini değiştirebilir. Bu yüzden XSS’in kökü çıktı kodlama ve CSP ile çözülmelidir.',
      },
      {
        question: 'IDOR (Insecure Direct Object Reference) açığı neden sadece arayüzde gizlenerek kapatılamaz?',
        answer:
          'Çünkü saldırgan tarayıcı arayüzünü kullanmak zorunda değildir; doğrudan API veya URL’deki ID parametresini değiştirerek istek gönderebilir. Gerçek çözüm her sunucu isteğinde "Oturumdaki kullanıcı bu kayda erişmeye yetkili mi?" kontrolünü zorunlu kılmaktır.',
      },
    ],
  },
};
