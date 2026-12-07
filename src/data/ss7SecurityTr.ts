import type { CyberModule } from './cyberSecurity';

/**
 * Türkçe SS7 (Signaling System 7) Mimarisi, Protokol Katmanları,
 * Konum Takibi, Ağ Manipülasyonu ve Savunma Müfredatı + Bilgi Bankası Üreticileri.
 */

export const SS7_SECURITY_MODULES: CyberModule[] = [
  {
    id: 'ss7-01-mimari-baglantilar',
    number: 1,
    shortTitle: '1. SS7 Mimarisi & Bağlantı Türleri',
    title: 'Bölüm 1: SS7 Nedir? Bant Dışı Sinyalleşme, Ağ Elemanları (SSP, STP, SCP) ve Bağlantı Türleri',
    focusTag: 'SS7 Telekom · Bölüm 01',
    whatItDoes:
      'Genel Anahtarlamalı Telefon Ağı (PSTN) ve mobil şebekelerde çağrı kurulumu, yönlendirme, ücretlendirme ve veri tabanı sorgularını ses kanallarından bağımsız (bant dışı) yürüten SS7 mimarisinin temel yapı taşlarını öğretir.',
    howSystemWorks:
      'Geleneksel bant içi (in-band) sinyalleşmede kontrol tonları konuşmanın aktığı aynı kablo/hat üzerinden giderdi. SS7 ise 56 kbps veya 64 kbps hızındaki ayrı dijital sinyalleşme kanalları üzerinden paket anahtarlamalı mesaj birimleri taşır; böylece hem çağrı sırasında sürekli sinyal iletilir hem de aralarında doğrudan ses hattı (trunk) olmayan düğümler birbirleriyle haberleşebilir.',
    concepts: [
      {
        heading: 'Sinyalleşme ve Bant Dışı (Out-of-Band) İletişimin Avantajları',
        body: 'Sinyalleşme, bir çağrıyı başlatmak ve sürdürmek için ağ bileşenleri arasında yapılan bilgi alışverişidir ("212-555-1234 çağrısını trunk 067 üzerinden gönderiyorum", "800 numarası nereye yönlendirilecek?", "Trunk 11 meşgul, serbest bırak", "Yön yoğun, öncelik 2 altı mesaj gönderme", "Trunk 143 bakıma alınıyor"). Bant içi MF (çok frekanslı) tonların aksine bant dışı SS7: (1) 56/64 kbps ile çok daha yüksek hızda veri taşır, (2) yalnızca çağrı başında değil görüşmenin her anında sinyalleşmeye izin verir, (3) doğrudan ses trunk bağlantısı olmayan ağ düğümlerine erişim sağlar. Abone tarafında ISDN D kanalı bu mantığı kullanıcı-santral arasına taşırken B kanalları ses/veri taşır.',
      },
      {
        heading: 'İlişkili (Associated) vs Yarı İlişkili (Quasi-Associated) Mimariler',
        body: 'İlişkili sinyalleşmede (Associated Signaling), iki santral arasındaki hatlardan biri sinyalleşme bağlantısı olarak ayrılır ve yalnızca doğrudan trunk bulunan santraller haberleşir. Yarı ilişkili mimaride ise tamamen ayrı bir paket anahtarlamalı sinyalleşme ağı kurulur; böylece aralarında doğrudan ses hattı olmayan herhangi iki SS7 düğümü ara yönlendiriciler üzerinden dolaylı mesajlaşabilir.',
      },
      {
        heading: 'Üç Temel Ağ Bileşeni: SSP, STP ve SCP',
        body: '1) SSP (Signal Switching Point): SS7 yazılımlı telefon santralidir; çağrıları başlatır, sonlandırır veya anahtarlar (daire simgesi). 2) STP (Signal Transfer Point): SS7 ağının paket yönlendiricisidir; gelen mesajları hedefe yönlendirir ve özel yönlendirme yapar (köşegen çizgili kare). 3) SCP (Signal Control Point): Gelişmiş çağrı işleme için veri sağlayan merkezi veri tabanıdır (silindir simgesi). Yüksek erişilebilirlik için STP ve SCP birimleri genellikle eşleştirilmiş çiftler (Mated Pair) hâlinde kurulur; iki eşli STP çiftini birbirine bağlayan 4 bağlantılık kümeye "Quad" denir.',
      },
      {
        heading: 'SS7 Bağlantı Türleri (A, B, C, D, E, F Links)',
        body: 'Tüm bağlantılar fiziksel olarak 56/64 kbps çift yönlü veri hatlarıdır ancak ağdaki görevlerine göre adlandırılır: A (Access) bağlantısı STP ile uç nokta (SSP veya SCP) arasındadır. C (Cross) bağlantısı eşli (mated) iki STP’yi birbirine bağlayarak yedeklilik sağlar. B (Bridge) bağlantısı aynı seviyedeki iki farklı STP çiftini bağlayan quad kümesidir. D (Diagonal) bağlantısı farklı hiyerarşik katmanlardaki STP çiftlerini birleştirir (ağlar arası bağlantılara genel olarak B/D denir). E (Extended) bağlantısı bir SSP’den ikinci bir yedek STP çiftine çekilen opsiyonel yedek hattır. F (Fully Associated) bağlantısı iki uç noktayı STP güvenlik denetimlerini baypas ederek doğrudan bağlar; güvenlik nedeniyle farklı operatörler arasında genellikle kullanılmaz.',
      },
    ],
    terminalTitle: 'SS7 Ağ Topolojisi & Bağlantı Rolleri Özeti',
    terminalLines: [
      '# Temel SS7 Sinyalleşme Akışı (Yarı İlişkili Mimari)',
      'Abone Santrali (SSP A) --[A Link]--> Yönlendirici Çift (STP W / STP X)',
      'STP W <---[C Link (Cross)]---> STP X   (Eşli STP içi yedeklilik)',
      'STP Çifti 1 ===[B/D Quad (4 Bağlantı)]===> STP Çifti 2 (Operatörler arası)',
      'STP --[A Link]--> Veri Tabanı (SCP M / SCP L)  (800/HLR sorgusu)',
      'SSP A --[E Link]--> İkincil STP Çifti (Opsiyonel yüksek erişilebilirlik)',
    ],
    keyTakeaways: [
      'Bant dışı sinyalleşme ses ve kontrol yolunu ayırarak 56/64 kbps hızında kesintisiz veri iletimi sunar.',
      'SSP santral, STP paket yönlendirici, SCP ise veri tabanıdır; STP ve SCP yüksek erişilebilirlik için eşli (mated pair) çalışır.',
      'F bağlantıları STP güvenlik kontrollerini atladığı için operatörler arası şebekelerde tercih edilmez.',
    ],
    quiz: {
      question:
        'SS7 ağında sinyalleşme paketlerini okuyup uygun hedefe yönlendiren paket anahtarlama düğümü hangisidir?',
      options: ['SSP (Signal Switching Point)', 'STP (Signal Transfer Point)', 'SCP (Signal Control Point)'],
      correctIndex: 1,
      explanation:
        'STP (Signal Transfer Point) SS7 ağının paket anahtarıdır; gelen sinyalleşme mesajlarını yönlendirir ve GTT işlemlerini yürütür.',
    },
  },
  {
    id: 'ss7-02-cagri-katmanlar-cerceve',
    number: 2,
    shortTitle: '2. Çağrı Akışı, Katmanlar & Sinyal Birimi',
    title: 'Bölüm 2: Çağrı Kurulumu (IAM/ACM/ANM/REL), 800 SCP Sorgusu, Protokol Katmanları ve MSU Yapısı',
    focusTag: 'SS7 Telekom · Bölüm 02',
    whatItDoes:
      'İki santral arasında gerçek bir telefon çağrısının hangi SS7 mesajlarıyla kurulup sonlandırıldığını, sanal 800 numara sorgusunu, SS7 protokol katmanlarını (MTP, SCCP, GTT, ISUP, TCAP, OMAP), Point Code adreslemesini ve sinyal birimlerinin (FISU, LSSU, MSU) bit düzeyindeki çerçeve yapısını açıklar.',
    howSystemWorks:
      'Çağrı kurulumunda ISUP mesajları (IAM, ACM, ANM, REL, RLC) doğrudan MTP üzerinde hedef düğüme giderken; veri tabanı ve uygulama sorguları TCAP üzerinden SCCP ile taşınır. SCCP, Global Title Translation (GTT) sayesinde kaynak santralin tüm hedef adreslerini bilme zorunluluğunu ortadan kaldırır ve eşli SCP’ler arasında yük paylaşımı yapar.',
    concepts: [
      {
        heading: 'Adım Adım Çağrı Kurulumu (ISUP: IAM, ACM, ANM, REL, RLC) ve 800 Sorgusu',
        body: '1) A santrali boş bir ses trunk’ı seçer ve STP üzerinden B santraline IAM (Initial Address Message — arayan, aranan, seçilen trunk) yollar. 2) B aranan hattın boş olduğunu doğrulayıp ACM (Address Complete Message) döner, geriye doğru çalma tonu gönderir; A santrali arayanın çalma sesini duymasını sağlar. 3) Aranan açtığında B santrali ANM (Answer Message) yollar ve her iki uç trunk’ı çift yönlü bağlar. 4) Görüşme bitince A santrali REL (Release Message) ile hattı bırakır, B ise trunk’ı boşa alıp RLC (Release Complete) döner. 800/888 sanal numaralarında ise santral çağrıyı askıya alır, STP üzerinden SCP veri tabanına sorgu atar; SCP arayan numaraya, saate veya güne göre gerçek telefon numarası veya taşıyıcı ağ bilgisini döner ve ardından IAM ile çağrı başlatılır.',
      },
      {
        heading: 'SS7 Protokol Yığını: MTP 1–3, SCCP (GTT), ISUP, TCAP, OMAP & SIGTRAN',
        body: 'Fiziksel Katman DS-0 kanallarıdır (56/64 kbps). MTP Level 2 bağlantı katmanıdır (hata kontrolü, akış ve sıra denetimi). MTP Level 3 ağ katmanıdır (düğüm adresleme, alternatif yönlendirme, tıkanıklık kontrolü; klasik TDM yerine IP üzerinde Ethernet/IP/SCTP kullanan SIGTRAN yığınıyla da taşınır). Radyo arayüzü tarafında BSSAP (DTAP + BSSMAP) yer alırken, veri tabanı destekli uygulamalarda MAP, CAP/WIN ve INAP/AIN protokolleri TCAP ve SCCP üzerinde çalışır. SCCP iki kritik eksiği kapatır: düğüm içi alt sistemlere (Subsystem Number - SSN: ör. 800, AIN, CLASS, MAP) adresleme ve Global Title Translation (ara/son GTT, yedekli SCP arasında Primary Backup veya Load Sharing; ör. SEP A -> STP B UDT/RI=0 -> SEP C SSN=12). Çağrı kontrolünde ISUP (ve klasik TUP) çalışır. ISUP IAM kapasite DoS’una (Capacity DoS), REL mesajı (Cause 16 normal kapanış / Cause 17 meşgul) ise seçici DoS’a (Selective DoS) karşı sıkı denetlenmelidir. OMAP ise yönlendirme tablosu doğrulama ve hat arıza teşhisi (TFA, TFP, TFR, RSP, RSR) sağlar.',
      },
      {
        heading: 'Adresleme (ITU-T 14-Bit vs ANSI 24-Bit Point Code), SIO ve Yönlendirme Etiketi',
        body: 'Her SS7 düğümü Point Code ile tanımlanır: Avrupa/ITU-T C7 şebekelerinde 14 bitlik Point Code, Kuzey Amerika ANSI SS7 şebekelerinde ise 24 bitlik (üç seviyeli 8’er bit: Network-Cluster-Member, 0–255; 0 atanmaz, 255 ayrılmıştır) Point Code kullanılır. MSU içindeki Service Information Octet (SIO, 8 bit): ilk 4 bit Service Indicator (0: ağ yönetimi, 1: test/bakım, 3: SCCP, 5: ISUP), 2 bit alt servis/ağ türü (2: ulusal), 2 bit mesaj önceliği (0–3 arası, 3 en yüksek — yalnızca yoğunluk anında paket düşürme kararı için). Yönlendirme Etiketi (Routing Label) DPC (Hedef Point Code), OPC (Kaynak Point Code), SLS/SLC (yük dağıtımı) ve ISUP paketlerinde ses devresini belirten CIC (Circuit Identification Code) alanlarını içerir; dış denetimlerde DPC, GTT ve SSN taramalarına karşı sıkı erişim denetimi uygulanmalıdır.',
      },
      {
        heading: 'Sinyal Birimleri: FISU, LSSU, MSU ve Çerçeve Alanları',
        body: 'Tüm iletişim 8 bitlik oktetlerden oluşur ve "01111110" Flag baytıyla ayrılır (veri içinde flag oluşmaması için bit doldurma uygulanır). Ortak MTP2 alanları: Flag (1) + BSN/BIB (1, onay ve geri sıra) + FSN/FIB (1, 7 bit = onaylanmamış en fazla 128 SU) + Length Indicator (1, alt 6 bit uzunluğu tutar; >63 için 63 yazılır) + Payload + Checksum (1, 8-bit hata denetimi). FISU (Length=0): Boş hatta gönderilir, hat kalitesini izler ve BSN ile önceki mesajları onaylar. LSSU (Length=1–2): Yalnızca iki uç işlemci arasındaki hat hizalama/durum bilgisini taşır, ağ adresi içermez. MSU (Length>2, SIF 8–272 oktet): Tüm çağrı, veri tabanı ve yönetim yükünü taşır.',
      },
    ],
    terminalTitle: 'MSU Paket Yapısı & İleti Akışı Özeti',
    terminalLines: [
      '# 1) ISUP Çağrı Yaşam Döngüsü',
      'SSP A ---> IAM (trunk=067, caller, callee) ---> SSP B',
      'SSP A <--- ACM (hat boş, çalma tonu)       <--- SSP B',
      'SSP A <--- ANM (telefon açıldı, 2 yön ses) <--- SSP B',
      'SSP A ---> REL ---> SSP B  |  SSP A <--- RLC <--- SSP B',
      '',
      '# 2) MSU Çerçeve Anatomisi (Oktet Sırası)',
      '[Flag: 01111110][BSN/BIB][FSN/FIB][Len>2][SIO: SI=3/5][SIF: DPC(3)+OPC(3)+SLS(1)+Veri][Checksum]',
    ],
    keyTakeaways: [
      'IAM çağrıyı başlatır, ACM hedefin ulaşıldığını bildirir, ANM çift yönlü sesi açar, REL/RLC hattı kapatır.',
      'MTP düğüm geneline, SCCP ise düğüm içindeki alt uygulamalara (Global Title Translation ile) teslimat yapar.',
      'FISU hattı canlı tutup onay taşırken, LSSU hat durumunu, MSU ise asıl sinyalleşme verisini taşır.',
    ],
    quiz: {
      question:
        'Bir SS7 düğümünün içindeki belirli yazılımsal alt sistemlere (800 servisi, MAP, TCAP) teslimat yapan ve Global Title Translation (GTT) sağlayan katman hangisidir?',
      options: ['ISUP (ISDN User Part)', 'SCCP (Signaling Connection Control Part)', 'FISU (Fill-In Signal Unit)'],
      correctIndex: 1,
      explanation:
        'MTP yalnızca düğümün tamamına adresleme yapabilir; SCCP ise alt sistem adreslemesi ve Global Title Translation (GTT) ile artımlı yönlendirme sağlar.',
    },
  },
  {
    id: 'ss7-03-konum-takibi-lcs',
    number: 3,
    shortTitle: '3. Konum Takibi, ATI Bypass & LCS Spoofing',
    title: 'Bölüm 3: SS7 Güven Modeli Zafiyeti, Hücre Konum Takibi ve mlc-Number Sahteciliği',
    focusTag: 'SS7 Saldırı · Bölüm 03',
    whatItDoes:
      '1980’lerin "kapalı bahçe" güven varsayımı nedeniyle kimlik doğrulaması bulunmayan mobil SS7 (MAP/CAP) ağında, yalnızca bir telefon numarası (MSISDN) bilerek baz istasyonu (Cell ID) veya doğrudan GPS koordinatı elde etme yöntemlerini inceler.',
    howSystemWorks:
      'Mobil çekirdek ağda HLR abonenin güncel MSC/VLR adresini tutar. Saldırgan HLR’nin engellediği `anyTimeInterrogation (ATI)` sorgusunu aşmak için önce `sendRoutingInfoForSM` ile IMSI ve MSC/VLR Global Title’ını alır; ardından hedef MSC/VLR’a doğrudan `provideSubscriberInfo` veya `provideSubscriberLocation` gönderir. Birçok MSC/VLR düğümü mantıksal kaynak doğrulaması (plausibility check) yapmadığı için konumu ve IMEI bilgisini yanıtlar.',
    concepts: [
      {
        heading: 'Kapalı Bahçe Trust Modeli ve SS7 Erişim Yolları',
        body: 'SS7 yalnızca birkaç devlet veya büyük telekom operatörünün bulunduğu dönemde tasarlandığı için yerleşik kimlik doğrulaması içermez; 1990–2000’lerde eklenen GSM MAP (dolaşım, SMS, veri) ve CAP katmanları da kimlik doğrulama eklemeden mevcut güven modelini devraldı. Günümüzde ise dolaşım (roaming) merkezlerinden kiralanan bağlantılar, alt lisanslanan Global Title’lar, internete açık korumasız SIGTRAN/SS7 uç noktaları veya çekirdek ağa bağlı ele geçirilmiş femtocell cihazları üzerinden SS7 ağına erişmek mümkündür.',
      },
      {
        heading: 'Hücre Düzeyinde Konum Takibi: anyTimeInterrogation ve İki Aşamalı Bypass',
        body: 'Şehir merkezlerinde baz istasyonu hücre ID’si (Cell Global ID) herkese açık veya ticari kule veri tabanlarıyla eşleştirildiğinde kişiyi sokak düzeyinde konumlandırır. Doğrudan HLR’ye gönderilen `MAP anyTimeInterrogation (ATI)` mesajı, HLR’nin ilgili MSC/VLR’a `provideSubscriberInfo` yollamasını ve telefonun `Paging` ile hücre/IMEI bilgisini döndürmesini tetikler. Operatörler `ati-not-allowed` hatasıyla ATI’yi kapatsa bile saldırgan önce HLR’ye SMS yönlendirme sorgusu (`MAP sendRoutingInfoForSM`) atarak abonenin IMSI ve güncel MSC/VLR Global Title bilgisini alır; ikinci adımda doğrudan bu MSC/VLR’a `provideSubscriberInfo` göndererek aynı hücre konumu ve cihaz IMEI bilgisini elde eder.',
      },
      {
        heading: 'Gerçek Ağ Gözlemleri: Sınır Filtreleme ve Saldırı Trafiği Dağılımı',
        body: 'Operatör sınırlarında yalnızca şirket içi kullanıma özgü mesajların engellenmesi ve SMS Home Routing uygulanması sonucunda basit konum takibi girişimlerinin tamamen durduğu, toplam şüpheli SS7 trafiğinin ise %80’in üzerinde azaldığı gözlemlenmiştir. Kalan trafiğin bir bölümünü yanlış yapılandırılmış ağlar, ticari takip servisleri ve son dönem SIM değişimi olup olmadığını anlamak için `MAP sendIMSI` kullanan bankacılık mTAN/SMS sağlayıcıları; diğer bölümünü ise yabancı ağlar üzerinden IMSI/VLR kaba kuvvet taraması yapan gelişmiş aktörler oluşturur.',
      },
      {
        heading: 'Yüksek Hassasiyetli LCS Konumlandırma ve mlc-Number Sahteciliği',
        body: 'Acil durum (ör. E911) düzenlemeleri operatörlerin 6 dakika içinde 300 metre hassasiyetle enlem/boylam sunmasını gerektirir; bu amaçla GMLC (Gateway Mobile Location Center) ve cihazdan doğrudan GPS/üçgenleme verisi alan RRLP protokolü kullanılır. GMLC harici istemcileri doğrular ancak MSC/VLR üzerindeki `provideSubscriberLocation` sorgusunda kriptografik doğrulama yoktur. Eğer MSC/VLR `unauthorizedRequestingNetwork (52)` hatası verirse, saldırgan ağ yönlendirmesini sağlayan `SCCP Calling Party Address` alanını kendi gerçek Global Title’ında bırakır (böylece yanıt kendisine döner), fakat MAP yükünün içindeki yinelenen `mlc-Number` alanına hedef operatörün kendi Global Title’larından birini yazar. MSC/VLR yalnızca MAP içindeki `mlc-Number` değerine baktığı için tam GPS koordinatı (`locationEstimate`) ve metre cinsinden belirsizlik yarıçapını saldırgana iletir.',
      },
    ],
    terminalTitle: 'Konum Takibi Bypass & mlc-Number Spoofing Akışı',
    terminalLines: [
      '# Adım 1: HLR üzerinden IMSI ve aktif MSC/VLR adresini öğrenme',
      'Saldırgan ---> MAP sendRoutingInfoForSM (MSISDN: +90555...) ---> Hedef HLR',
      'Saldırgan <--- { IMSI: 286..., MSC_VLR_GT: +90530... }      <--- Hedef HLR',
      '',
      '# Adım 2: Hücre (Cell ID + IMEI) veya GPS (LCS) Sorgusu',
      'Saldırgan ---> MAP provideSubscriberInfo (IMSI) -----------> Hedef MSC/VLR',
      'Saldırgan <--- { cellGlobalId, IMEI, ageOfLocation }       <--- Hedef MSC/VLR',
      '',
      '# Adım 3: MAP Katmanı Gönderici Sahteciliği (GMLC Bypass)',
      'SCCP Calling Party : Saldırgan_GT (Yanıtın yönleneceği gerçek adres)',
      'MAP  mlc-Number    : Hedef_Operatör_GT (Doğrulamayı atlatan sahte kimlik)',
      'TCAP Invoke        : provideSubscriberLocation -> Yanıt: Lat/Lon + Yarıçap(m)',
    ],
    keyTakeaways: [
      'ATI engellense dahi sendRoutingInfoForSM + doğrudan provideSubscriberInfo kombinasyonu birçok ağda hücre ve IMEI bilgisini döndürür.',
      'SCCP ve MAP katmanlarındaki adres ayrışması nedeniyle mlc-Number sahteciliğiyle tam GPS koordinatları sızdırılabilir.',
      'İç mesajların ağ sınırında filtrelenmesi ve SMS Home Routing saldırı trafiğini %80’in üzerinde azaltır.',
    ],
    quiz: {
      question:
        'MAP provideSubscriberLocation sorgusunda "unauthorizedRequestingNetwork" hatasını aşmak için saldırgan yanıtın kendisine dönmesini nasıl sağlar?',
      options: [
        'Hem SCCP Calling Party hem MAP mlc-Number alanını silerek',
        'SCCP Calling Party adresinde kendi GT’sini bırakıp MAP mlc-Number alanına hedef ağın GT’sini yazarak',
        'HLR veri tabanına ICMP ping paketi göndererek',
      ],
      correctIndex: 1,
      explanation:
        'SCCP yönlendirmeden sorumlu olduğu için yanıt SCCP Calling Party adresine (saldırgana) döner; MSC/VLR doğrulaması ise MAP katmanındaki mlc-Number alanını kontrol eder.',
    },
  },
  {
    id: 'ss7-04-dos-hlr-ekservis',
    number: 4,
    shortTitle: '4. DoS, HLR Abone Çalma & Ek Servisler',
    title: 'Bölüm 4: Hizmet Engelleme (DoS), HLR Güncelleme ile mTAN Çalma ve USSD/Yönlendirme Suistimali',
    focusTag: 'SS7 Saldırı · Bölüm 04',
    whatItDoes:
      'SS7 ağında bireysel abone hatlarını tamamen devre dışı bırakan DoS komutlarını, HLR kaydını sahte bir dolaşım güncellemesiyle (`updateLocation`) devralarak gelen SMS/mTAN kodlarını çalmayı ve ek servislerin (USSD, çağrı yönlendirme, Multi-SIM) suistimalini öğretir.',
    howSystemWorks:
      'Normal dolaşımda yabancı bir MSC/VLR, abonenin bağlı olduğu HLR’ye `updateLocation` gönderir ve HLR bundan sonra tüm gelen çağrı/SMS’leri o VLR’a yönlendirir. Bu mesajda kimlik doğrulama bulunmadığı için saldırgan kendi GT’sini göndererek tüm gelen iletişimi kendi sanal düğümüne çekebilir.',
    concepts: [
      {
        heading: 'Hizmet Engelleme (Denial of Service) Komutları',
        body: 'Saldırgan `sendRoutingInfoForSM` ile abonenin IMSI ve bağlı olduğu MSC/VLR adresini öğrendikten sonra, ziyaretçi kaydı tutan MSC/VLR’a doğrudan yönetim mesajları gönderebilir. `insertSubscriberData` veya `deleteSubscriberData` ile abonenin gelen/giden arama, SMS veya veri profili kapatılabilir; `cancelLocation` gönderilerek abonenin VLR kaydı tamamen silinebilir ve cihaz şebeke dışı bırakılabilir.',
      },
      {
        heading: 'HLR Manipülasyonu: updateLocation ile Abone ve mTAN Ele Geçirme',
        body: 'Abone başka bir ağa geçtiğinde yeni MSC/VLR ana HLR’ye `MAP updateLocation` (IMSI, `msc-Number`, `vlr-Number` ve `vlr-Capability`: CAMEL/LCS destek setleri) yollar; HLR yeni VLR GT’sini `insertSubscriberData` mesajlarıyla profile yazar ve eski hizmet veren VLR’a `MAP cancelLocation` göndererek abonenin kaydını oradan siler. Saldırı etkisinin oluşması için tüm `UL -> ISD -> ISDack -> ULack` döngüsünün tamamlanmasına bile gerek yoktur. Ardından arama veya SMSC mesajı geldiğinde HLR arayanlara saldırganın VLR adresini verir; bankacılık mTAN SMS şifreleri dahil gelen çağrı ve mesajlar saldırganın sanal düğümüne akar.',
      },
      {
        heading: 'USSD, Çağrı Yönlendirme ve Multi-SIM Suistimalleri',
        body: 'HLR’deki ek servis (Supplementary Services) komutlarının birçoğu saldırganın önce `updateLocation` göndermesini bile gerektirmez çünkü HLR isteği yapan düğümün gerçekten aboneye hizmet verip vermediğini doğrulamaz: (1) Kurban adına USSD kodları (`processUnstructuredSS-Request`) çalıştırılarak bakiye sorgulanabilir veya ön ödemeli bakiye transfer edilebilir. (2) Kurbanın numarası için gizli çağrı yönlendirme (Call Forwarding) tanımlanıp saldırganın ücretli/katma değerli numarasına yönlendirilebilir; ardından kurban arandığında yüksek fatura kurbana yansır. (3) Çoklu SIM (Multi-SIM) profillerinde aktif SIM kartı uzaktan değiştirilebilir.',
      },
    ],
    terminalTitle: 'HLR Abone Devralma (mTAN) & DoS Komut Akışı',
    terminalLines: [
      '# 1) DoS: Aboneyi aktif MSC/VLR üzerinden devreden çıkarma',
      'Saldırgan ---> MAP deleteSubscriberData / cancelLocation ---> Hedef MSC/VLR',
      '',
      '# 2) mTAN & Gelen SMS/Çağrı Ele Geçirme',
      'Saldırgan ---> MAP updateLocation (IMSI, VLR_GT=Saldırgan) ---> Hedef HLR',
      'Banka SMSC ---> sendRoutingInfoForSM ---> HLR (Yanıt: VLR_GT=Saldırgan)',
      'Banka SMSC ---> forwardSM (mTAN Kodu) ---> Saldırganın Sanal MSC/VLR Düğümü',
      '',
      '# 3) Doğrulamasız HLR Ek Servis Çağrısı',
      'Saldırgan ---> processUnstructuredSS-Request (USSD Bakiye/Transfer) ---> HLR',
    ],
    keyTakeaways: [
      'updateLocation mesajı kimlik doğrulaması içermediği için gelen SMS (mTAN) ve çağrılar saldırganın sahte VLR düğümüne yönlendirilebilir.',
      'insertSubscriberData, deleteSubscriberData ve cancelLocation komutları tekil aboneler üzerinde hedefli DoS oluşturur.',
      'USSD yürütme ve çağrı yönlendirme ek servisleri HLR üzerinde doğrudan çalıştırılabilir.',
    ],
    quiz: {
      question:
        'Bir saldırganın bankacılık SMS onay kodlarını (mTAN) kendi sanal düğümüne çekmek için hedef HLR kaydını üzerine yazdığı MAP mesajı hangisidir?',
      options: ['updateLocation', 'provideSubscriberInfo', 'initialDP'],
      correctIndex: 0,
      explanation:
        'MAP updateLocation mesajı doğrulama içermediğinden saldırgan kendi Global Title’ını abonenin güncel VLR’ı olarak HLR’ye kaydedip gelen SMS/çağrıları devralabilir.',
    },
  },
  {
    id: 'ss7-05-camel-ve-tmsi-hibrit',
    number: 5,
    shortTitle: '5. CAMEL Dinleme & TMSI Hibrit Saldırı',
    title: 'Bölüm 5: CAMEL ile Aktif Çağrı Dinleme ve Radyo/SS7 Hibrit Saldırıları (TMSI & Oturum Anahtarı)',
    focusTag: 'SS7 Saldırı · Bölüm 05',
    whatItDoes:
      'Giden çağrıları fark ettirmeden bir kayıt sunucusu üzerinden geçiren CAMEL `gsmSCF` yönlendirme saldırısını ve radyo arayüzünden (Over-the-Air) yakalanan geçici TMSI kimliğini SS7 `sendIdentification` sorgusuyla birleştirip şifreli ses görüşmelerini pasif olarak çözme tekniğini açıklar.',
    howSystemWorks:
      'CAMEL (3GPP TS 23.078), abonenin MSC/VLR’ına Detection Point kuralları ekleyerek arama yapıldığında kontrolü harici bir `gsmSCF` düğümüne devreder. Hibrit saldırıda ise havada şifresiz yayınlanan `Paging Request` içindeki TMSI yakalanır; MSC/VLR’a sorulan `sendIdentification` yalnızca kalıcı IMSI’yı değil şifreleme oturum anahtarını da döndürebilir.',
    concepts: [
      {
        heading: 'CAMEL (3GPP TS 23.078) ve Normal Operatör Kullanımı',
        body: 'CAMEL, operatörlerin standart MAP dışındaki özel servisleri (ön ödemeli ücretlendirme, kısa numara/alan kodu tamamlama) yürütmesi için MAP üzerine eklenmiş bir katmandır. `gsmSCF (GSM Service Control Function)`, abonenin MSC/VLR’ına `insertSubscriberData` ile tespit noktaları (Detection Points) yükler. Normal senaryoda kullanıcı başına alan kodu koymadan `0317...` aradığında MSC `initialDP` ile `gsmSCF`’ye sorar, `gsmSCF` ise `connect` mesajıyla numarayı `+49317...` biçimine dönüştürüp yönlendirir.',
      },
      {
        heading: 'CAMEL ile Fark Ettirmeden Giden Çağrı Dinleme (Proxy Yönlendirme)',
        body: 'Saldırgan hedefin MSC/VLR’ına kendi Global Title’ını `gsmSCF` adresi olarak gösteren sahte bir `MAP insertSubscriberData` paketi gönderir. Kurban `+345678...` numarasını aradığında MSC tespit noktasına takılıp saldırgana `CAP initialDP` gönderir. Saldırgan `CAP connect` yanıtıyla hedef numarayı kendi kayıt/PBX sunucusunun numarasıyla (`+210987...`) değiştirir. Çağrı saldırganın sunucusuna gelir; sunucu sesi kaydederken aynı anda arka planda gerçek `+345678...` numarasına çıkış yapar ve iki taraf normal şekilde konuştuğu için dinlendiğini fark etmez.',
      },
      {
        heading: 'Hibrit Saldırı 1: TMSI Anonimliğini Bozma (Havadan -> IMSI -> MSISDN)',
        body: 'Radyo arayüzünde `Paging Request` şifrelenemez; operatörler kimliği gizlemek için kalıcı IMSI yerine geçici `TMSI` yayınlar. Saldırgan yakın çevrede havadan geçen şifresiz bir `TMSI` değerini (uyumlu bir GSM radyo alıcısıyla) yakalayabilir ve hedef MSC/VLR’a `MAP sendIdentification (TMSI)` sorgusu gönderebilir. Normalde dolaşımda yeni santralin eski santralden kimlik alması için tasarlanan bu mesaj doğrulamasızdır ve abonenin kalıcı `IMSI` numarasını döner; ardından HLR sorgularıyla gerçek telefon numarası (MSISDN) açığa çıkarılabilir.',
      },
      {
        heading: 'Hibrit Saldırı 2: Pasif GSM/UMTS Şifreli Görüşme Çözme',
        body: 'Çok az bilinen kritik bir ayrıntı olarak, MSC/VLR’a gönderilen `MAP sendIdentification (TMSI)` yanıtı yalnızca `IMSI` bilgisini değil, aynı zamanda o anki şifreli iletişimde kullanılan **oturum anahtarlarını (Session Keys)** da içerebilir. Saldırgan havadan radyo frekansındaki şifreli GSM veya UMTS ses trafiğini pasif biçimde kaydedip SS7 üzerinden elde ettiği oturum anahtarıyla birleştirdiğinde, IMSI catcher gibi aktif baz istasyonu taklidi yapmadan geçmiş veya anlık görüşmeleri çözebilir.',
      },
    ],
    terminalTitle: 'CAMEL Dinleme & Hibrit TMSI Oturum Anahtarı Akışı',
    terminalLines: [
      '# A) CAMEL Çağrı Dinleme',
      '1) Saldırgan ---> MAP insertSubscriberData (gsmSCF=Saldırgan_GT) ---> Kurban MSC',
      '2) Kurban (+345678 arar) -> MSC ---> CAP initialDP ---> Saldırgan gsmSCF',
      '3) Saldırgan ---> CAP connect (Dest=+210987 Kayıt Proxy) ---> Kurban MSC',
      '4) Proxy (+210987) sesi kaydedip gerçek +345678 hattına köprü kurar.',
      '',
      '# B) Radyo + SS7 Hibrit Şifre Çözme',
      'Havadan Paging (TMSI) ---> MAP sendIdentification(TMSI) ---> Hedef MSC/VLR',
      'MSC Yanıtı: { IMSI, KC/CK/IK Oturum Anahtarları } ---> Pasif GSM/UMTS Decryption',
    ],
    keyTakeaways: [
      'Sahte gsmSCF kaydı içeren insertSubscriberData ile kurbanın giden çağrıları bir kayıt sunucusuna köprülenebilir.',
      'Radyodan yakalanan TMSI için MSC/VLR’a sendIdentification sormak hem IMSI’yı hem aktif oturum anahtarlarını sızdırabilir.',
      'Bu hibrit teknik aktif IMSI catcher olmadan tamamen pasif çağrı çözümüne imkân tanır.',
    ],
    quiz: {
      question:
        'Radyo arayüzünden yakalanan geçici TMSI kimliği üzerinden hem kalıcı IMSI hem de GSM/UMTS oturum anahtarlarının elde edilebildiği MAP mesajı hangisidir?',
      options: ['sendIdentification', 'anyTimeInterrogation', 'updateLocation'],
      correctIndex: 0,
      explanation:
        'Dolaşım sırasında yeni VLR’ın eski VLR’dan kimlik ve şifreleme anahtarı istemesi için tasarlanan sendIdentification mesajı, dışarıdan doğrulamasız çağrıldığında IMSI ve oturum anahtarını döndürebilir.',
    },
  },
  {
    id: 'ss7-06-diameter-ve-savunma',
    number: 6,
    shortTitle: '6. LTE/Diameter & Operatör Savunması',
    title: 'Bölüm 6: LTE/Diameter Geçiş Riskleri, Telekom Güvenlik Özeti ve Karşı Önlemler',
    focusTag: 'SS7 Savunma · Bölüm 06',
    whatItDoes:
      '4G LTE’de kullanılan Diameter protokolünün SS7 mimari zafiyetlerini nasıl devraldığını özetler; operatörlerin sınır güvenliği, SMS Home Routing ve SS7 Firewall katmanlarıyla saldırıları nasıl engelleyebileceğini net biçimde ortaya koyar.',
    howSystemWorks:
      'LTE’de sinyalleşme SS7 yerine Diameter (ör. 3GPP TS 29.272) üzerinden taşınır ancak uçtan uca abone kimlik doğrulaması eksikliği ve SS7-Diameter arası ağ geçidi uyumluluğu nedeniyle saldırı yüzeyi tamamen kaybolmaz. Savunmanın anahtarı ise abonenin gerçek IMSI ve MSC bilgisini dış ağlardan saklayan SMS Home Routing ve sınır mesaj filtrelemesidir.',
    concepts: [
      {
        heading: 'LTE / Diameter Geçişi Neden Sorunu Tek Başına Çözmez?',
        body: 'LTE şebekeleri çekirdek sinyalleşme için SS7 yerine IP tabanlı Diameter protokolünü (ör. 3GPP TS 29.272) kullanır. Ancak mimari tasarımda SS7 yaklaşımı — abone bazlı uçtan uca yetkilendirme eksikliği dahil — büyük ölçüde korunmuştur. Üstelik SS7 ve Diameter birbirine bağlı ara yüzler (interworking) üzerinden konuşur; SS7 zafiyetleri Diameter’a aktarılabilir ve GSM/UMTS şebekeleri uzun yıllar devrede kalacağı için saldırganlar hedefi eski nesle düşürme veya SS7 üzerinden sorgulama imkanını sürdürür.',
      },
      {
        heading: 'Telekom Saldırı Yüzeyinin Tam Özeti',
        body: 'Yalnızca SS7 ağına erişim, SCCP dolaşım bağlantısı ve hedefin telefon numarasıyla yapılabilecekler: hücre/GPS konum takibi, gelen/giden çağrı ve SMS (mTAN) dinleme, hat üzerinde hizmet engelleme (DoS), USSD ve ücretli çağrı yönlendirme suistimali. Ek olarak kurbanın yakınındaki havadan geçici TMSI yakalandığında: kalıcı IMSI/MSISDN kimliğinin açığa çıkarılması ve GSM/UMTS görüşmelerinin pasif olarak şifre çözümü mümkün hâle gelir.',
      },
      {
        heading: 'Operatör Karşı Önlemleri: SMS Home Routing ve Sınır Filtreleme (SS7 Firewall)',
        body: 'Operatörler için en kritik iki savunma adımı şunlardır: (1) **SMS Home Routing** mimarisini devreye almak — yabancı ağlardan gelen `sendRoutingInfoForSM` sorgularına abonenin gerçek `MSC/VLR` adresi ve kalıcı `IMSI`’sı yerine operatörün merkezi SMS yönlendiricisinin Global Title’ı ile geçici bir korelasyon kimliği (Correlation ID) döndürülür; böylece dış dünyadan MSC konumu takip edilemez. (2) Ağ sınırlarında yalnızca şirket içi/yetkili kullanıma ayrılmış MAP ve CAP mesajlarını (`anyTimeInterrogation`, `provideSubscriberLocation`, `insertSubscriberData`, `deleteSubscriberData`, `sendIdentification`, ayrıca Optimal Routing kullanılmıyorsa ses `sendRoutingInfo`) sıkı biçimde filtrelemek.',
      },
      {
        heading: 'Aboneler Ne Yapabilir?',
        body: 'Hücresel şebeke sinyalleşmesi tamamen operatör çekirdek ağları arasında gerçekleştiği için son kullanıcıların telefon ayarlarından SS7 saldırılarını doğrudan engellemesi neredeyse imkânsızdır. Aboneler kritik hesaplarda SMS mTAN yerine donanım/uygulama tabanlı TOTP doğrulama kullanmalı, ses/mesajlaşmada uçtan uca şifreli kanalları tercih etmeli ve operatörlerinden SMS Home Routing ile aktif SS7/Diameter güvenlik duvarı (firewall) devreye almalarını talep etmelidir.',
      },
    ],
    terminalTitle: 'Operatör Sınır Politikası & SMS Home Routing Kontrol Listesi',
    terminalLines: [
      '# 1) SMS Home Routing Davranışı (Güvenli Yanıt)',
      'Dış Ağ ---> MAP sendRoutingInfoForSM (+90555...) ---> Operatör SMS Router',
      'Operatör <--- { MSC_GT: SMS_Router_GT, IMSI: Geçici_Korelasyon_ID }',
      '=> Gerçek MSC/VLR Global Title ve gerçek IMSI dış ağa sızmaz!',
      '',
      '# 2) Sınır SS7/Diameter Firewall Kuralları (Engellenecek Dış Mesajlar)',
      'DROP FROM external_trunk IF op IN [ATI, provideSubscriberInfo, provideSubscriberLocation]',
      'DROP FROM external_trunk IF op IN [insertSubscriberData, deleteSubscriberData, cancelLocation]',
      'DROP FROM external_trunk IF op == sendIdentification AND !trusted_roaming_partner',
      'VERIFY SCCP.CallingParty == MAP.mlc-Number (Sahte gönderici tutarsızlığını reddet)',
    ],
    keyTakeaways: [
      'SMS Home Routing, sendRoutingInfoForSM yanıtında gerçek IMSI ve MSC adresini gizleyerek konum takibinin temel kapısını kapatır.',
      'Operatör sınırlarında dahili MAP/CAP mesajlarının filtrelenmesi ve SCCP/MAP adres tutarlılığı kontrolü zorunludur.',
      'Son kullanıcılar SMS (mTAN) yerine uygulama tabanlı 2FA ve uçtan uca şifreli iletişim kullanmalıdır.',
    ],
    quiz: {
      question:
        'Dış ağların sendRoutingInfoForSM sorgusuyla abonenin gerçek IMSI ve aktif MSC/VLR adresini öğrenmesini engelleyen temel operatör mekanizması hangisidir?',
      options: ['SMS Home Routing', 'Associated F-Link Bağlantısı', 'Bant İçi MF Tonlama'],
      correctIndex: 0,
      explanation:
        'SMS Home Routing, dış sorgulara gerçek MSC/VLR ve IMSI yerine merkezi SMS yönlendirici GT’si ve geçici bir korelasyon kimliği döndürerek konum ve IMSI sızıntısını önler.',
    },
  },
  {
    id: 'ss7-07-sigtran-femto-sip',
    number: 7,
    shortTitle: '7. SIGTRAN, Femtocell & SIP Çevreleri',
    title: 'Bölüm 7: SIGTRAN (M2PA/M3UA/SUA), SCTP Güvenliği, 3G Femtocell, SIP-to-SS7 ve Sürekli Denetim',
    focusTag: 'SS7 Altyapı · Bölüm 07',
    whatItDoes:
      'SS7 sinyalleşmesinin IP ağlarına taşınmasını sağlayan SIGTRAN (MGW, MGC, SGW, M2PA, M3UA, SUA) mimarisini, SCTP 4-yönlü el sıkışma ve peering port güvenliğini, 3G Femtocell ile SIP-üzerinden-SS7 yeni saldırı sınırlarını ve sürekli güvenlik denetimi yaklaşımını açıklar.',
    howSystemWorks:
      'IP telefon şebekelerinde Signaling Gateway (SGW) devre anahtarlamalı SS7 ile IP ağı arasında köprü kurar ve SCTP üzerinde M2PA, M3UA veya SUA adaptasyon katmanlarıyla MTP/SCCP işlevlerini emüle eder. Ancak ev tipi Femtocell’lerin IPsec/SIGTRAN üzerinden çekirdek ağa bağlanması ve SIP başlıklarına SS7/ISUP bilgisinin gömülmesi, kapalı bahçe sınırını telekom dışı IP çevrelerine kadar genişletmiştir.',
    concepts: [
      {
        heading: 'IP Telefon Bileşenleri (MGW, MGC, SGW) ve SIGTRAN Adaptasyon Katmanları',
        body: '1) Media Gateway (MGW): PSTN ses trunk’larını sonlandırır, sesi sıkıştırıp IP paketlerine böler ve ISDN Q.931 bilgisini MGC’ye iletir. 2) Media Gateway Controller (MGC / Softswitch): MGW’leri yönetir ve SGW üzerinden klasik santrallerle ISUP mesajlaşır. 3) Signaling Gateway (SGW): Devre anahtarlamalı SS7 ile IP ağı arasında şeffaf dönüşüm yapar. SIGTRAN adaptasyon katmanları yerel SS7 katmanının altını IP/SCTP üzerinde emüle eder: `M2PA` yerel `MTP3` için `MTP2` sağlar; `M3UA` yerel `ISUP/SCCP` için `MTP2 + MTP3` sağlar; `SUA` ise yerel `TCAP` için bağlantısız `SCCP + MTP2 + MTP3` (SGW’de Interworking Function - IWF ile) sunar.',
      },
      {
        heading: 'SCTP 4-Yönlü El Sıkışma ve M3UA/M2UA Peering Güvenliği',
        body: 'SIGTRAN trafiğini taşıyan SCTP protokolü TCP’den farklı olarak 4-yönlü el sıkışma kullanır: `INIT -> INIT-ACK -> COOKIE-ECHO -> COOKIE-ACK` (bu nedenle taramalar gizli/stealth değildir). Standart peering portlarında (ör. M3UA için port `2905`, M2UA için port `2904`) yalnızca yetkili karşı uç (peer) IP adreslerine izin verilmelidir; yetkisiz kaynaklardan gelen `INIT` istekleri port bazında `ABORT` ile reddedilmeli ve IP tabanlı eşleşme zorunlu tutulmalıdır.',
      },
      {
        heading: 'Yeni Tehdit Çevreleri: 3G Femtocell ve SIP Üzerinden SS7 (SIP-I / SIP-T)',
        body: 'SS7 kapalı bahçesi üç temel girişle açılmıştır: operatörler arası peering, katma değerli servisler (SMSC/IN) ve yeni erişim çevreleri. (1) **3G Femtocell Riski**: Abonenin evindeki ARM donanımlı Node B cihazı IPsec tüneli ve SIGTRAN (RANAP) üzerinden operatör çekirdek ağına bağlanır. Denetlenmemiş eski Linux çekirdeği/kapalı yazılımlar, genel (paylaşımlı) IPsec tünel ayarları ve çekirdek ağda RANAP/SS7 filtrelemesinin eksikliği hâlinde sınır erişimi ve çekirdek ağa doğrudan `RANAP/SS7` enjeksiyonu riski doğar. (2) **SIP-to-SS7 Riski**: İki SS7 bulutunu IP üzerinden bağlamak için standart SIP başlıklarına SS7/ISUP bağlamı gömüldüğünde telekom dışı VoIP/SIP altyapıları dahi yeni bir SS7 saldırı çevresine dönüşür.',
      },
      {
        heading: 'Sürekli Telekom Güvenliği Stratejisi ve İkili Kod Denetimi',
        body: 'Kapalı kaynak telekom yığınları ve gömülü ağ ekipmanları için tek seferlik sızma testleri artık yetersizdir. Güncel savunma stratejisi şu beş çevrenin tamamında sürekli donanım/operasyon denetimi gerektirir: (1) SS7 Ara Bağlantı (Interconnect) ve GTT tabloları, (2) VAS sistemleri (SMSC/IN), (3) Çekirdek Ağ vs Kurumsal Intranet ayrımı, (4) Femtocell erişim ağı ve IPsec sonlandırma, (5) SIP/Yakınsak servisler. Ayrıca gömülü cihaz yazılımlarında düzenli ikili dosya zafiyet denetimi (binary vulnerability audit) ve Tüketici Kabul Testleri (CAT) uygulanmalıdır.',
      },
    ],
    terminalTitle: 'SIGTRAN Katman Eşlemesi & SCTP Peering Kontrolü',
    terminalLines: [
      '# 1) SIGTRAN Adaptasyon Yığınları',
      'M2PA : TCAP -> SCCP -> MTP3 -> M2PA -> SCTP -> IP',
      'M3UA : TCAP -> SCCP (veya ISUP) -> M3UA -> SCTP -> IP   (Varsayılan Port: 2905)',
      'SUA  : TCAP -> SUA -> SCTP -> IP  (SGW üzerinde IWF ile SCCP/MTP dönüşümü)',
      '',
      '# 2) SCTP 4-Yönlü El Sıkışma & Sınır Politikası',
      'Yetkili Peer  ---> SCTP INIT (Port 2905) ---> SGW ---> INIT-ACK / COOKIE-ECHO / COOKIE-ACK',
      'Yetkisiz IP   ---> SCTP INIT (Port 2904/2905) ---> SGW ---> ABORT (IP Allowlist Zorunlu)',
    ],
    keyTakeaways: [
      'SIGTRAN; M2PA (MTP2 emülasyonu), M3UA (MTP2/3 emülasyonu) ve SUA (SCCP/MTP emülasyonu) ile SS7’yi IP/SCTP üzerine taşır.',
      'SCTP 4-yönlü el sıkışma (INIT/INIT-ACK/COOKIE-ECHO/COOKIE-ACK) kullanır; peering portlarında sıkı IP doğrulaması şarttır.',
      'Femtocell IPsec/RANAP tünelleri ve SIP-to-SS7 köprüleri yeni saldırı çevreleridir; tüm katmanlarda sürekli denetim uygulanmalıdır.',
    ],
    quiz: {
      question:
        'SIGTRAN mimarisinde ISUP veya SCCP katmanları için MTP Level 2 ve MTP Level 3 işlevlerini IP/SCTP üzerinde emüle eden adaptasyon protokolü hangisidir?',
      options: ['M3UA (MTP3 User Adaptation)', 'SUA (SCCP User Adaptation)', 'ISUP Cause 16'],
      correctIndex: 0,
      explanation:
        'M3UA, üzerindeki SCCP veya ISUP katmanlarına MTP Level 2 ve Level 3 hizmeti sunar; SUA ise doğrudan TCAP için bağlantısız SCCP + MTP emülasyonu sağlar.',
    },
  },
];

export function buildSs7ArchitectureContent(): string {
  return `## 1. SS7 Nedir ve Bant Dışı (Out-of-Band) Sinyalleşme
- Tanım: Signaling System 7 (SS7), Genel Anahtarlamalı Telefon Ağı (PSTN) ve mobil şebekelerde çağrı kurulumu, yönlendirme, ücretlendirme ve veri tabanı bilgi alışverişini gerçekleştiren bant dışı sinyalleşme mimarisi ve protokol takımıdır.
- Taşıdığı Örnek Bilgiler: "212-555-1234 -> 718-555-5678 çağrısını trunk 067 üzerinden gönderiyorum", "800 numarası nereye yönlendirilecek?", "Trunk 11 aranan meşgul, çağrıyı sonlandır", "XXX rotası yoğun, öncelik 2 altı mesaj gönderme", "Trunk 143 bakıma alınıyor".
- Bant İçi vs Bant Dışı: Geleneksel sistemlerde çağrı kurulumu ses trunk’ı üzerinden çok frekanslı (MF) tonlarla yapılırdı. SS7 ise 56 kbps veya 64 kbps hızında ayrı bir dijital sinyalleşme kanalı (Signaling Link) kullanır; ISDN’de D kanalı abone tarafında bant dışı sinyalleşmeyi sürdürürken B kanalları ses/veri taşır.
- Bant Dışı Sinyalleşmenin 3 Avantajı:
  1. MF tonlamadan çok daha yüksek hızda ve daha fazla veri aktarır (56/64 kbps).
  2. Yalnızca çağrı başında değil, görüşmenin tüm süresi boyunca sinyalleşmeye izin verir.
  3. Aralarında doğrudan ses trunk bağlantısı bulunmayan ağ elemanlarıyla da iletişim kurmayı sağlar.

## 2. Sinyalleşme Ağ Mimarisi ve Temel Bileşenler (SSP, STP, SCP)
- İlişkili (Associated) Sinyalleşme: Doğrudan trunk bağlı iki santral arasında bir hattın sinyalleşmeye ayrılmasıdır; yalnızca doğrudan bağlı düğümler arasında sinyalleşme yeterliyse basittir.
- Yarı İlişkili (Quasi-Associated) Sinyalleşme: Tüm SS7 düğümlerinin doğrudan bağlantı olmadan birbirine ulaşabildiği ayrı bir paket sinyalleşme ağıdır.
- SSP (Signal Switching Point): SS7 yazılımlı telefon santralidir; çağrı başlatır, sonlandırır veya anahtarlar (ör. end office / tandem).
- STP (Signal Transfer Point): SS7 ağının paket anahtarıdır; gelen mesajları hedefe yönlendirir ve GTT işlemlerini yürütür.
- SCP (Signal Control Point): Gelişmiş çağrı işleme bilgisi (ör. 800 yönlendirme, ön ödemeli hatlar, HLR) sunan merkezi veri tabanıdır.
- Yedeklilik ve Güvenilirlik: STP ve SCP birimleri eşli çiftler (Mated Pair) hâlinde kurulur (eşli STP’ler arası hatla bağlıdır; eşli SCP’ler birbirine doğrudan bağlı değildir). İki STP çiftini bağlayan 4 bağlantılı gruba Quad denir; yerleşik hata kurtarma ve LSSU durum mesajlarıyla kesinti önlenir.

## 3. SS7 Bağlantı Türleri (A, B, C, D, E, F Links)
- A (Access) Links: Bir STP ile bir uç nokta (SSP veya SCP) arasını bağlar; sinyali ağa sokar veya uç noktaya teslim eder.
- C (Cross) Links: Aynı eşli çiftteki iki STP’yi birbirine bağlayarak hat kesintilerinde güvenilirliği artırır.
- B (Bridge) & D (Diagonal) Links: B bağlantıları aynı seviyedeki iki farklı STP çiftini bağlayan quad kümesidir; D bağlantıları farklı hiyerarşik katmanlardaki STP çiftlerini bağlar. Şebekeler arası bağlantılara genel olarak B, D veya B/D Links denir.
- E (Extended) Links: Bir SSP’nin ana STP çiftine ek olarak ikinci bir yedek STP çiftine bağlandığı opsiyonel yedek hatlardır.
- F (Fully Associated) Links: İki uç noktayı STP güvenlik denetimlerini atlayarak doğrudan bağlar; güvenlik nedeniyle şebekeler arasında genellikle kullanılmaz.

## 4. Temel Çağrı Kurulumu (ISUP) ve 800 Veri Tabanı Sorgusu
- Çağrı Kurulum Adımları (Voice Circuit CIC=5):
    A Santrali ---> IAM (Initial Address Message: boş trunk, aranan zorunlu / arayan opsiyonel) ---> STP W ---> B Santrali
    B Santrali ---> ACM (Address Complete Message: devre ayrıldı, geri zil tonu) ---> STP X ---> A Santrali
    (Aranan telefonu açar) -> B Santrali ---> ANM (Answer Message: çift yönlü ses bağla) ---> A Santrali
    (Görüşme biter / meşgul) -> REL (Cause=16 normal kapanış / Cause=17 meşgul) ---> RLC (devre serbest ve ücretlendirme sonu)
- 800/888 Sanal Numara Sorgusu: Sanal numara doğrudan abone hattına atanmaz. Santral çağrıyı duraklatıp A linki üzerinden STP’ye, oradan SCP veri tabanına sorgu atar. SCP arayan numaraya, gün/saat bilgisine göre gerçek hedef numarayı veya taşıyıcı ağı döner; santral ardından standart IAM ile çağrıyı kurar.

## 5. SS7 Protokol Katmanları, Adresleme (Point Code) ve SIGTRAN Yığını
- Fiziksel Katman: DS-0 kanalları üzerinde 56 kbps veya 64 kbps hız.
- MTP Level 2 (Bağlantı Katmanı): İki uç arasında hata kontrolü, akış kontrolü ve sıra denetimi.
- MTP Level 3 (Ağ Katmanı): Düğüm adresleme, mesaj ayrıştırma/dağıtım, alternatif yönlendirme ve tıkanıklık kontrolü.
- Radyo & Uygulama Katmanları: Radyo arayüzü tarafında BSSAP (DTAP + BSSMAP); veri tabanı uygulamalarında MAP, CAP/WIN, INAP/AIN üzerinde TCAP; çağrı kontrolünde ise ISUP ve TUP yer alır.
- SCCP (Signaling Connection Control Part): Bağlantısız/bağlantılı veri aktarımıyla düğüm içindeki alt sistemlere (SSN: Subsystem Number) teslimat yapar ve Global Title Translation (GTT: ör. SEP PC=A -> UDT/RI=0 GT=800... -> STP PC=B GTT -> SEP PC=C SSN=12; ayrıca Primary Backup veya Load Sharing) sağlar.
- OMAP: Yönlendirme tablosu doğrulama ve hat sorun giderme (TFA, TFP, TFR, RSP, RSR; MTP ve SCCP kullanır).
- Adresleme (Point Code): ITU-T C7 şebekelerinde 14 bit, ANSI SS7 şebekelerinde ise 24 bit (3 seviye x 8 bit: Network - Cluster - Member, 0–255; 0 atanmaz, 255 ayrılmıştır).
- IP Telefon & SIGTRAN Adaptasyonu: MGW (ses paketleme ve Q.931), MGC (Softswitch) ve SGW (sinyalleşme ağ geçidi) üzerinde IP/SCTP katmanı kullanılır: M2PA (MTP3 için MTP2 sağlar), M3UA (ISUP/SCCP için MTP2/3 sağlar, varsayılan port 2905; M2UA port 2904), SUA (TCAP için IWF destekli bağlantısız SCCP/MTP sağlar).

## 6. Sinyal Birimleri (FISU, LSSU, MSU) ve Çerçeve Anatomisi
- Flag Sınırlayıcı: Tüm birimler 8 bitlik oktetlerden oluşur ve "01111110" flag deseniyle ayrılır (veri içinde oluşmaması için bit manipülasyonu yapılır).
- Ortak MTP2 Alanları:
  - Flag (1 oktet) ve Checksum / FCS (1 veya 2 oktet, bozulma doğrulaması).
  - Length Indicator (1 oktet, alt 6 bit): FISU=0, LSSU=1 veya 2, MSU>2 (63’ten büyük yüklerde 63 kodu yazılır).
  - BSN/BIB ve FSN/FIB (2 oktet): 7 bitlik Forward Sequence Number aynı anda onaylanmamış en fazla 128 SU’ya izin verir; Backwards Sequence Number alınan son hatasız paketi onaylar.
- Sinyal Birimi Görevleri:
  - FISU (Fill-In SU): Trafik yokken hattı doldurur, hat kalitesini sürekli denetler ve BSN/BIB ile onay taşır.
  - LSSU (Link Status SU): Status Field (8 veya 16 bit) ile yalnızca iki uç işlemci arası hat hizalamasını bildirir; ağ adresi gerektirmez.
  - MSU (Message SU): SIF (8–272 oktet) içinde tüm çağrı, veri tabanı ve yönetim yükünü taşır.
- MSU Service Information Octet (SIO, 1 oktet): 4 bit Service Indicator (0: Ağ yönetimi, 1: Test/bakım, 3: SCCP, 5: ISUP) + 2 bit Alt Servis/Ağ (2: Ulusal) + 2 bit Öncelik (0–3, 3 en yüksek — yalnızca yoğunlukta düşürme kararı için).
- Yönlendirme Etiketi ve Uygulama Bilgisi: DPC + OPC + SLS/SLC + (ISUP’ta CIC) + Uygulama Verisi (ISUP/TUP/TCAP zorunlu ve isteğe bağlı parametreler).

## 7. Ayrıntılı SS7 Paket Alanları ve Terimler Sözlüğü (OMAP & ISUP)
- Ağ Numarası Tahsisi (ANSI): Bölgesel taşıyıcılar (RBOC), bağımsız telefon şirketleri ve şehirlerarası operatörler özel ağ numaralarına sahiptir; küçük ağlara 1–4 arası ağ numaralarında küme (cluster), en küçük ağlara ise ağ 5 altında eyalet bazlı küme numarası verilir.
- ISUP Mesaj Başlık Alanları:
  - IAM: Nature of Connection Indicators, Forward Call Indicators (H..A, P..I), Calling Party Category, Transmission Medium, Called Party Number (zorunlu) ve Calling Party Name/Number (opsiyonel).
  - ACM: Backward Call Indicators (H..A, P..I) + Optional Parameters (devre rezervasyonu ve geri zil tonu).
  - REL & RLC: REL Cause Indicator (Cause=16 normal kapanış, Cause=17 aranan meşgul); RLC ise devrenin serbest bırakıldığını onaylayıp ücretlendirme döngüsünü sonlandırır.
- OMAP Yönetim & Test Kısaltmaları:
  - TFA (Transfer Allowed): Yönlendirmenin yeniden izinli olduğunu bildirir.
  - TFP (Transfer Prohibited): Belirli hedefe rota erişiminin yasaklandığını bildirir.
  - TFR (Transfer Restricted): Belirli hedefe rotanın kısıtlandığını bildirir.
  - RSP (Route Set Prohibited Test) & RSR (Route Set Restricted Test): Yasaklı veya kısıtlı rota setlerinin durumunu sınayan bakım mesajlarıdır.`;
}

export function buildSs7SecurityAndDefenseContent(): string {
  return `## 1. SS7 Güven Modeli, Giriş Noktaları ve Çekirdek Yığın
- Tarihsel Zafiyet: 1980’lerde kapalı bahçe (Walled Garden) modeliyle az sayıda operatör için tasarlanan SS7’de kimlik doğrulama yoktu; 1990–2000’lerde eklenen MAP ve CAP katmanları da kimlik doğrulamasız çalıştı.
- SS7 Ağ Giriş Noktaları: Operatörler arası peering ilişkileri, STP bağlantıları, SIGTRAN protokolleri, VAS sistemleri (SMSC, IN), SGW/MGW ağ geçitleri, SS7 servis sağlayıcıları, GTT çevirileri, SIP kapsülleme (SIP-to-SS7), ISDN terminalleri, 3G Femtocell cihazları ve GSM telefonlar.
- Mobil & IP Yığını: MTP 1–3 (veya IP üzerinde SIGTRAN: SCTP + M2PA/M3UA/SUA) -> SCCP (Global Title E.164 numara yönlendirmesi) -> TCAP -> MAP / CAP (ve çağrılar için ISUP).
- Çekirdek Ağ Elemanları: HLR (abone veri tabanı: MSISDN, tarife, yönlendirme, aktif MSC/VLR adresi) ve MSC/VLR (abonenin yerel kopyası ve çağrı/SMS anahtarlama).

## 2. Hücre Düzeyinde Konum Takibi, Tarama Yüzeyleri ve İki Aşamalı Bypass
- Temel Yöntem (ATI & SRI): HLR’ye ` + '`MAP anyTimeInterrogation (ATI)`' + ` gönderildiğinde HLR aktif MSC/VLR’a ` + '`provideSubscriberInfo`' + ` yollar; baz istasyonu ` + '`Paging`' + ` yanıtıyla ` + '`cellGlobalId`' + ` ve ` + '`IMEI`' + ` döner. Ayrıca standart ` + '`MAP sendRoutingInfo (SRI)`' + ` sorgusu bile aboneye hizmet veren MSC adresini döndürerek ülke/bölge tespiti ve SPAM hedefleme riski yaratır.
- Bypass Tekniği: ATI kapalıysa (` + '`ati-not-allowed`' + `), saldırgan önce HLR’ye ` + '`MAP sendRoutingInfoForSM`' + ` göndererek kalıcı ` + '`IMSI`' + ` ve aktif ` + '`MSC/VLR GT`' + ` adresini alır; ardından doğrudan MSC/VLR’a ` + '`provideSubscriberInfo`' + ` yollar.
- Altyapı Tarama Yüzeyleri: DPC taraması (MTP-3), GTT taraması (SCCP), SSN taraması (uygulama alt sistemleri) ve SCTP 4-yönlü el sıkışma (` + '`INIT / INIT-ACK / COOKIE-ECHO / COOKIE-ACK`' + `, varsayılan M3UA port 2905 / M2UA port 2904) denetimi olmayan ağlarda keşif yüzeyi oluşturur.
- Savunma Gözlemleri: Sınır filtrelemesi ve SMS Home Routing uygulanması basit takibi sıfırlamış ve saldırı trafiğini %80’in üzerinde düşürmüştür.

## 3. Konum Servisleri (LCS) ve mlc-Number Gönderici Sahteciliği
- Yüksek Hassasiyetli Konum (GPS/Üçgenleme): Acil servis standartları (ör. E911: 6 dakikada 300 m) için GMLC üzerinden el cihazıyla RRLP protokolü çalıştırılır. GMLC dış istemcileri doğrular ancak MSC/VLR ` + '`provideSubscriberLocation`' + ` mesajı kriptografik doğrulama yapmaz.
- GMLC Bypass ve mlc-Number Sahteciliği: Saldırgan ` + '`sendRoutingInfoForSM`' + ` sonrası doğrudan MSC/VLR’a ` + '`provideSubscriberLocation`' + ` gönderir. Eğer ` + '`unauthorizedRequestingNetwork (52)`' + ` hatası alırsa:
    SCCP Calling Party Address = Saldırganın gerçek GT’si (yanıtın geri yönlenmesi için)
    MAP  mlc-Number            = Hedef operatörün kendi GT’lerinden biri (MAP doğrulamasını atlatmak için)
- Sonuç: MSC/VLR yanıtında tam enlem/boylam (` + '`locationEstimate`' + `) ve metre cinsinden belirsizlik yarıçapı saldırgana döner.

## 4. Hizmet Engelleme (DoS), HLR Abone Çalma ve Ek Servisler
- ISUP ve Abone Düzeyi DoS: ISUP ` + '`IAM`' + ` ile kapasite DoS, ` + '`REL`' + ` (Cause 16 / 17) ile seçici DoS riskleri doğar. Abone bazında MSC/VLR’a gönderilen ` + '`insertSubscriberData`' + `, ` + '`deleteSubscriberData`' + ` veya ` + '`cancelLocation`' + ` komutları çağrı/SMS/veri yetkilerini siler veya VLR kaydını sonlandırır.
- Abone & mTAN Ele Geçirme: Saldırgan hedef HLR’ye kendi GT’sini (` + '`msc-Number / vlr-Number`' + `) içeren sahte ` + '`MAP updateLocation`' + ` yollar; HLR doğrulama yapmadan konumu günceller ve eski VLR’a ` + '`cancelLocation`' + ` gönderir (tüm ` + '`UL-ISD-ISDack-ULack`' + ` döngüsü tamamlanmadan bile etki oluşabilir). Sonuçta gelen aramalar ve bankacılık mTAN SMS kodları saldırganın sanal düğümüne yönlenir.
- Doğrudan HLR Ek Servis Suistimali: ` + '`processUnstructuredSS-Request`' + ` ile kurban adına USSD bakiye sorgulama/transferi, ücretli numaralara çağrı yönlendirme tanımlama ve Multi-SIM anahtarlama işlemleri çoğu zaman ` + '`updateLocation`' + ` bile olmadan HLR üzerinde doğrudan çalıştırılabilir.

## 5. CAMEL Çağrı Dinleme, Hibrit TMSI ve Yeni Çevreler (Femtocell & SIP)
- CAMEL (` + '`3GPP TS 23.078`' + `) Çağrı Köprüleme:
    1. Saldırgan MSC/VLR’a kendi adresini gsmSCF olarak tanımlayan sahte insertSubscriberData gönderir.
    2. Kurban dış arama yaptığında MSC saldırgana CAP initialDP yollar.
    3. Saldırgan CAP connect ile hedef numarayı kendi kayıt sunucusuna yönlendirir; kayıt sunucusu sesi kaydedip asıl aranan numaraya çıkış yapar.
- Hibrit TMSI & Oturum Anahtarı Saldırısı:
    1. Havada şifresiz yayınlanan Paging Request üzerinden geçici TMSI yakalanır.
    2. MSC/VLR’a MAP sendIdentification (TMSI) gönderilir -> kalıcı IMSI (ve HLR ile MSISDN) açığa çıkar.
    3. Aynı sendIdentification yanıtı abonenin aktif GSM/UMTS oturum anahtarlarını da döndürebilir; böylece havadan kaydedilen şifreli ses trafiği aktif IMSI catcher olmadan pasif şekilde çözülür.
- Yeni Saldırı Çevreleri (Femtocell & SIP-to-SS7): Ev tipi 3G Femtocell (ARM/RANAP) cihazları denetlenmemiş eski Linux çekirdeği veya korumasız IPsec tünelleri nedeniyle çekirdek ağa RANAP/SS7 enjeksiyonu riski taşır; ayrıca iki SS7 bulutunu bağlamak için SIP başlıklarına SS7 bilgisi eklenmesi VoIP/SIP sistemlerini de SS7 saldırı sınırına dâhil eder.

## 6. LTE/Diameter Riski, Sürekli Denetim ve Karşı Önlemler
- Diameter (` + '`3GPP TS 29.272`' + `) Durumu: LTE sinyalleşmesi SS7 tasarımının uçtan uca abone doğrulama eksikliğini devralmıştır; ayrıca SS7-Diameter ara ağ geçitleri ve uzun süreli GSM/UMTS uyumluluğu nedeniyle açıklar sürer.
- Operatör Savunması & Sürekli Test:
  - SMS Home Routing: Dış ` + '`sendRoutingInfoForSM`' + ` isteklerine gerçek IMSI ve MSC GT yerine merkezi SMS yönlendirici GT’si ve geçici korelasyon ID’si dönmek.
  - Sınır & SIGTRAN Filtrelemesi (SS7 Firewall): Dış ağlardan gelen ` + '`ATI`' + `, ` + '`provideSubscriberLocation`' + `, ` + '`insertSubscriberData`' + `, ` + '`deleteSubscriberData`' + `, ` + '`cancelLocation`' + `, ` + '`sendIdentification`' + ` ve gereksiz ses ` + '`sendRoutingInfo`' + ` paketlerini engellemek; SCCP/MAP gönderici adres tutarlılığını, SCTP peering IP izin listelerini ve Femtocell/SIP ağ geçitlerini doğrulamak.
  - Sürekli Donanım & Yazılım Denetimi: SS7 ara bağlantısı, VAS, Çekirdek Ağ/Intranet, Femtocell ve SIP çevrelerinde düzenli ikili yazılım güvenlik denetimi (binary audit) ile sürekli sızma testi yürütmek.
- Abone Savunması: Operatörlerden Home Routing ve SS7 güvenlik duvarı talep etmek, SMS mTAN yerine uygulama tabanlı 2FA ve uçtan uca şifreli iletişim tercih etmek.

## 7. Denetim Alanları & MAP Protokol Parametreleri
- Ek Giriş Çevresi: Lawful Interception Gateway (LIG) ve mesaj aktarma ara yüzleri telekom denetimlerinde yetkisiz erişime karşı izole edilmelidir.
- MAP UpdateLocation & InsertSubscriberData Parametreleri:
  - ` + '`updateLocation`' + `: ` + '`imsi (TBCD)`' + `, ` + '`msc-Number / vlr-Number`' + ` (ITU-T E.164 uluslararası numara planı ` + '`0x01`' + `), ` + '`vlr-Capability`' + ` (` + '`supportedCamelPhases`' + ` Phase 1/2, ` + '`supportedLCS-CapabilitySets`' + `).
  - ` + '`insertSubscriberData`' + `: ` + '`msisdn`' + `, ` + '`subscriberStatus (serviceGranted)`' + `, ` + '`teleserviceList`' + ` (` + '`telephony (17)`' + `, ` + '`emergencyCalls (18)`' + `, ` + '`shortMessageMT-PP (33)`' + `, ` + '`shortMessageMO-PP (34)`' + `) ve ` + '`provisionedSS (forwardingInfo)`' + `.`;
}

export function buildIpAddressingAndPrivacyContent(): string {
  return `## 1. IP (Internet Protocol) Nedir ve Nasıl Çalışır?
- Tanım: Internet Protocol (IP), ağ sınırları boyunca veri paketlerini (datagram) kaynak cihazdan hedef cihaza yalnızca paket başlıklarındaki IP adreslerine bakarak yönlendiren temel iletişim protokolüdür.
- Kapsülleme: İletilecek veriyi başlık ve adres bilgileriyle paketleyerek farklı ağların birbirine bağlanmasını sağlar.

## 2. Dört Temel IP Adresi Türü
- Yerel (Local / Internal) IP: Ev veya iş yeri gibi özel yerel ağ (LAN) içindeki bilgisayar, telefon ve yazıcıları bulmak için kullanılır (ör. ` + '`192.168.1.2`' + `).
- Genel (Public / External) IP: İnternet genelinde yönlendiricilere ve sunuculara atanan, internet üzerinden erişilebilen küresel olarak benzersiz adrestir (ör. posta adresi gibi dış dünya iletişimi sağlar).
- Dinamik (Dynamic) IP: Cihaz ağa her bağlandığında DHCP sunucusu tarafından havuzdan otomatik atanan ve bağlantı sonlandığında başka cihazlarca tekrar kullanılmak üzere havuza dönen adrestir; ISS’lerin sınırlı IPv4 havuzunu verimli yönetmesini sağlar.
- Statik (Static / Fixed / Dedicated) IP: DHCP yerine yönlendirici veya cihaz ayarlarından elle atanan ve değişmeyen adrestir.

## 3. Statik vs Dinamik IP Kullanım Senaryoları ve Riskleri
- Statik IP Gerektiren Durumlar: Evden/yerelden web veya dosya sunucusu barındırma (FTP port yönlendirme), DNS sunucuları, ağ yazıcıları, uzak masaüstü (Remote Desktop) ve çevrimiçi sunucu barındırma (bağlantı kopmadan sabit erişim).
- Statik IP Dezavantajları:
  1. Elle cihaz ve yönlendirici (port yönlendirme) yapılandırması gerektirir.
  2. Farklı alt ağa (` + '`192.168.1.x`' + ` yerine ` + '`10.x.x.x`' + `) geçildiğinde cihaz DHCP’ye alınmazsa ağa bağlanamaz.
  3. Güvenlik Açısı: Hiç değişmeyen sabit IP adresi dış tarayıcılar için uzun süreli sabit hedef yüzeyi oluşturur; dinamik IP ise adresi yenileyerek bu sürekliliği azaltır.

## 4. DHCP Rezervasyonu ve Dinamik DNS (DDNS) Çözümleri
- DHCP Rezervasyonu (MAC Eşleştirme): Yönlendirici ayarlarında cihazın fiziksel MAC adresi belirli bir yerel IP adresine bağlanır; cihaz DHCP ile otomatik ayar alsa bile ağda her zaman aynı yerel IP’yi edinir.
- Dinamik DNS (DDNS): Ücretli statik genel IP satın almadan, değişen dinamik IP adresini sabit bir alan adına (hostname) yönlendirme servisidir; kurulu güncelleme istemcisi IP değiştikçe alan adı kaydını günceller.

## 5. Ağ Gizliliği İlkeleri (VPN & Tor Savunma Perspektifi)
- VPN (Sanal Özel Ağ): Açık internet üzerinde iki cihaz veya ağ arasında şifreli tünel kurarak gizli ağ trafiğini yerel ağ/ISS dinlemesine (snooping) karşı korur; şifreleme (AES) ve bütünlük doğrulaması (HMAC) içerir.
- Tor Ağı: İletişimi gönüllülerce işletilen dağıtık aktarma düğümleri (relay) üzerinden sekerek yönlendirir ve trafik analizi ile konum izlemeyi zorlaştırır.`;
}
