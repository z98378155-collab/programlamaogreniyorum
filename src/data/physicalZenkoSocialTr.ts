import type { CyberModule } from './cyberSecurity';

/**
 * Fiziksel Sızma Testi & Kilit Mekaniği (Deviant Ollam — Practical Lock Picking),
 * Kurumsal Red Team Düşünce Yapısı & Yapısal Analiz (Micah Zenko — Red Team),
 * ve Sosyal Medya Hesap Güvenliği & Savunma Mimarisi (Facebook, WhatsApp, Instagram, X)
 * Sıralı, Anlaşılır, Analitik ve Savunma Odaklı Türkçe Müfredat (10 Modül) + 3 Bilgi Bankası Üreticisi.
 */

export const PHYSICAL_ZENKO_SOCIAL_MODULES: CyberModule[] = [
  {
    id: 'phys-01-pin-tumbler-anatomisi',
    number: 1,
    shortTitle: '1. Fiziksel Güvenlik & Kilit Anatomisi',
    title: 'Bölüm 1: Fiziksel Sızma Testi İlkeleri ve Pin Tumbler Kilit Mekaniğinin İç Anatomisi',
    focusTag: 'Fiziksel Güvenlik · Ollam Bölüm 01',
    whatItDoes:
      'Dijital güvenlik ne kadar güçlü olursa olsun fiziksel erişim sağlandığında sistemlerin nasıl riske girdiğini, fiziksel sızma testinin etik kurallarını (asla izin dışı veya kullanımda olan kilide müdahale etmeme) ve dünya genelinde en yaygın kullanılan Pin Tumbler (pimli silindir) kilitlerin iç mühendislik yapısını öğretir.',
    howSystemWorks:
      'Pin Tumbler kilitte dönen iç silindir (**Plug / Çekirdek**) ile onu çevreleyen sabit gövde (**Housing / Kovan**) arasında küçük yaylı pim sütunları bulunur. Her sütunda altta anahtara temas eden **Key Pin (Anahtar Pimi)**, üstte ise kilidi bloke eden **Driver Pin (Sürücü Pimi)** ve üzerinde bir yay yer alır. Doğru anahtar takıldığında tüm Key Pin ve Driver Pin birleşim noktaları tam olarak çekirdek ile kovan arasındaki **Shear Line (Kesme Çizgisi)** hizasına gelir ve çekirdek serbestçe döner.',
    concepts: [
      {
        heading: 'Fiziksel Sızma Testinde İki Altın Etik Kural',
        body: 'Fiziksel güvenlik araştırmacısı Deviant Ollam’ın vurguladığı iki değişmez kural vardır: (1) **Yalnızca sahip olduğun veya yazılı izin aldığın kilitler üzerinde çalış**, (2) **Asla günlük kullanımda olan (kapıda aktif takılı) bir kilidi deneme tahtasına çevirme**; çünkü hassas yaylar veya pimleri sıkıştırıp gerçek kapıyı bozabilirsin. Tüm eğitim pratikleri masaüstü test silindirleri (practice locks) üzerinde yürütülür.',
      },
      {
        heading: 'Pin Tumbler Bileşenleri: Housing, Plug, Bible, Key Pin, Driver Pin & Shear Line',
        body: 'Dış gövdeye **Housing (Kovan)**, içindeki dönen silindire **Plug (Çekirdek)**, yay ve üst pimlerin oturduğu çıkıntılı üst hazneye **Bible (Kule/Hazine)** denir. Her pim yuvasında (stack/chamber) en altta sivri uçlu **Key Pin**, ortada düz silindirik **Driver Pin** ve en üstte itici **Yay (Spring)** bulunur. Çekirdek ile kovanın birleştiği silindirik sınıra **Shear Line (Kesme Çizgisi)** denir. Yanlış anahtarda bazı pimler kesme çizgisini aşar veya altında kalır ve çekirdeğin dönmesini kilitler.',
      },
      {
        heading: 'Anahtar Profili (Keyway/Warding), Bitting ve MACS Mühendislik Kuralı',
        body: 'Anahtarın girdiği kanal **Keyway**, içindeki çıkıntılı kanatçıklar ise **Warding** olarak adlandırılır; amacı yalnızca uyumlu profildeki anahtarın girmesini sağlamaktır. Anahtar üzerindeki diş derinliklerine **Bitting** denir (ör. Schlage anahtarda 0–9 arası derinlikler). Komşu iki diş arasında çok keskin yükseklik farkı olursa anahtar takılırken pimler takılacağı veya anahtar bıçağı zayıflayacağı için üreticiler **MACS (Maximum Adjacent Cut Specification)** sınırı uygular.',
        example: 'Örnek Bitting Kodu: 5-3-7-2-8 (5 pimli silindirde önden arkaya doğru kesim derinlik kodları).',
      },
    ],
    terminalTitle: 'Pin Tumbler Mekanik Durum Özeti',
    terminalLines: [
      '# Kilit Durumu 1 — Kilitli (Anahtar Yok veya Yanlış Anahtar):',
      'Driver Pin [Kovan <---> Çekirdek sınırını keser] -> Plug DÖNEMEZ',
      '',
      '# Kilit Durumu 2 — Doğru Anahtar Takılı:',
      'Tüm pim birleşimleri == Shear Line (Kesme Çizgisi) -> Plug SERBESTÇE DÖNER',
      '',
      '# Kritik Tasarım Kısıtı (MACS):',
      'Komşu iki Key Pin derinlik farkı <= MACS (ör. Schlage için max fark = 7)',
    ],
    keyTakeaways: [
      'Fiziksel sızma testi pratikleri asla aktif kullanılan kapılarda değil, yazılı izinli veya masaüstü eğitim kilitlerinde yapılır.',
      'Bir Pin Tumbler kilidin açılması için her sütundaki Key Pin – Driver Pin ayrımının tam Shear Line hizasına oturması gerekir.',
      'Keyway/Warding profili kilit mekanizmasını daraltarak hem yanlış anahtarları hem kaba müdahale aletlerini sınırlar.',
    ],
    quiz: {
      question:
        'Pin Tumbler (pimli silindir) bir kilidin açılabilmesi için tüm anahtar pimleri (Key Pin) ile sürücü pimlerinin (Driver Pin) birleşim noktalarının hizalanması gereken kritik sınır hattına ne ad verilir?',
      options: ['Warding Line', 'Shear Line (Kesme Çizgisi)', 'MACS Profile'],
      correctIndex: 1,
      explanation:
        'Shear Line, dönen çekirdek (Plug) ile sabit dış gövde (Housing) arasındaki sınır hattıdır; tüm pim ayrım noktaları bu hatta geldiğinde çekirdek dönebilir.',
    },
  },
  {
    id: 'phys-02-diger-kilitler-baglanma',
    number: 2,
    shortTitle: '2. Wafer, Tubular, Ward & Binding Order',
    title: 'Bölüm 2: Wafer, Tubular ve Ward Kilit Mimarileri ile İmalat Toleransı (Binding Defect)',
    focusTag: 'Fiziksel Güvenlik · Ollam Bölüm 02',
    whatItDoes:
      'Klasik pimli kilitlerin dışındaki yaygın fiziksel kilit türlerini (Wafer/Diskli, Tubular/Dairesel, Ward/Sakallı) ve mekanik kilitlerin neden tek tek analiz edilebildiğini açıklayan temel fizik ilkesini (**Binding Order / Bağlanma Kusuru**) öğretir.',
    howSystemWorks:
      'Mükemmel bir dünyada tüm pim delikleri mikroskobik olarak kusursuz düz bir çizgide olurdu ve aynı anda sıkışırdı. Gerçek üretimde mikron düzeyinde tolerans sapmaları (manufacturing tolerances) vardır. Çekirdeğe hafif bir döndürme torku uygulandığında, kesme çizgisine en yakın sıkışan pim diğer tüm pimlerden önce yükü taşır (**Binding Pin**); bu tek pim hizalandığında çekirdek milimetrenin kesri kadar döner ve yük bir sonraki pime geçer.',
    concepts: [
      {
        heading: 'Wafer (Yassı Yaprak), Tubular (Dairesel) ve Ward (Sakallı) Kilitler',
        body: '**Wafer (Yaprak) Kilitler**: Çelik dolaplar, masa çekmeceleri ve eski araçlarda görülür; silindirik pimler yerine ortası oyuk düz metal yapraklar kullanır ve iki yönde de kesme çizgisi verebilir (çift taraflı wafer). **Tubular Kilitler**: Otomatlar, sunucu kabinleri ve bazı bisiklet kilitlerinde bulunur; 7 veya 8 pim yatay değil dairesel eksende sıralanır ve içi oyuk silindirik anahtarla itilir. **Ward Kilitler**: En eski ve en basit tiptir; hareketli pim yoktur, yalnızca içerideki sabit engelleri (wards) aşabilen iskelet anahtar engeli geçerse sürgüyü iter.',
      },
      {
        heading: 'Bağlanma Kusuru (Binding Defect) ve Sıralı Tepki Fiziği',
        body: 'Bir kilide anahtar olmadan hafifçe döndürme kuvveti (torque/tension) verildiğinde tüm pimler aynı anda sıkışmaz. İmalat toleransları nedeniyle delik merkezlerinden biri diğerlerinden mikron düzeyde kaymıştır; ilk olarak o sütundaki sürücü pimi (Driver Pin) kovan ile çekirdek arasında sıkışır (**Binding Pin**). Diğer pimler ise yay altında serbestçe aşağı-yukarı hareket eder (**Springy Pins**). Sıkışan pim kesme çizgisine oturduğunda çekirdek mikro düzeyde dönerek onu kilitler ve yük sıradaki pime aktarılır.',
      },
      {
        heading: 'Doğru vs Aşırı Gerilim (Tension) Mekaniği',
        body: 'Fiziksel kilit denetiminde yapılan en büyük hata aşırı döndürme kuvveti uygulamaktır. Aşırı tork hem Key Pin hem Driver Pin’i tamamen kilitleyerek hiçbir pimin hareket etmemesine ve ince çelik uçların eğilmesine yol açar; buna karşın ideal "tüy hafifliğinde" (feather-light) gerilim yalnızca tek bir binding pimi hissetmeyi sağlar.',
      },
    ],
    terminalTitle: 'Binding Order (Bağlanma Sırası) Mekanik Teşhis Akışı',
    terminalLines: [
      '# Gerçek dünya kilitlerinde mikroskobik delik eksen sapması (Binding Defect):',
      'Hafif Tork Uygula -> Pimleri Yokla:',
      '  Pim 1: Yaylı/Serbest  |  Pim 2: Yaylı/Serbest  |  Pim 3: SIKIŞMIŞ (Binding!)',
      '  -> Pim 3 hizalanır (hafif "klik" + çekirdekte mikro dönüş)',
      '  -> Artık Pim 3 kesme çizgisinde tutulur, yük Pim 5\'e geçer!',
      '# Savunma Sonucu: Yüksek hassasiyetli CNC toleransı + güvenlik pimleri',
      '# bu mekanik geri bildirimi karmaşıklaştırarak direnci artırır.',
    ],
    keyTakeaways: [
      'Wafer kilitler dosya/sunucu dolaplarında çok yaygındır ancak standart Pin Tumbler kilitlere göre çok daha düşük mekanik direnç sunar.',
      'Mikron düzeyindeki üretim toleransı farkı nedeniyle çekirdeğe tork verildiğinde pimler sırayla (tek tek) sıkışır.',
      'Hassas sunucu rafları (rack) ve kritik kabinler asla basit wafer veya ward kilitlerle korunmamalıdır.',
    ],
    quiz: {
      question:
        'Bir kilidin çekirdeğine hafif döndürme kuvveti uygulandığında tüm pimlerin aynı anda değil, üretim toleransı farkı nedeniyle tek tek sırayla sıkışması olgusuna ne denir?',
      options: ['MACS Sınırı', 'Binding Defect (Bağlanma Kusuru / Sırası)', 'Warding'],
      correctIndex: 1,
      explanation:
        'İmalattaki mikronluk eksen sapmaları sebebiyle döndürme kuvveti altında ilk olarak tek bir pim sıkışır (Binding Pin); bu temel fiziksel olguya Binding Defect denir.',
    },
  },
  {
    id: 'phys-03-teknikler-guvenlik-pimleri',
    number: 3,
    shortTitle: '3. Denetim Teknikleri, Güvenlik Pimleri & Master Key',
    title: 'Bölüm 3: Mekanik Kilit Denetim Teknikleri, Güvenlik Pimleri (Spool/Serrated) ve Master-Key Zafiyeti',
    focusTag: 'Fiziksel Güvenlik · Ollam Bölüm 03',
    whatItDoes:
      'Fiziksel sızma testlerinde kullanılan gerilim anahtarları (BOK/TOK) ve profil uçlarını, Single Pin Picking / Raking / Key Bumping mekaniklerini, bu teknikleri zorlaştıran **Güvenlik Pimlerini (Spool, Serrated, Mushroom)** ve kurumsal binalardaki **Master-Key** mimarisinin neden kilidi zayıflattığını açıklar.',
    howSystemWorks:
      'Düz silindirik sürücü pimleri yerine makara şekilli (**Spool**), tırtıklı (**Serrated**) veya mantar (**Mushroom**) sürücü pimleri kullanıldığında, pim kesme çizgisine tam oturmadan çekirdekte sahte bir dönüş hissi (**False Set**) oluşturur ve pimi açmak için gerilimi gevşeten ters yönlü itme (**Counter-Rotation**) gerektirir. Buna karşılık, aynı kilidi hem kullanıcı anahtarının hem genel yönetici (Master) anahtarının açabilmesi için araya eklenen **Master Wafer** halkaları kesme çizgisi sayısını ikiye katlayarak kilidin mekanik güvenliğini düşürür.',
    concepts: [
      {
        heading: 'Araçlar ve Metodoloji: Tension Wrenches (BOK/TOK), SPP, Raking ve Key Bumping',
        body: '**Gerilim Anahtarları**: Anahtar kanalının altına takılan BOK (Bottom of Keyway) ve üstüne takılan TOK (Top of Keyway) modelleri vardır; TOK dar kanallarda çalışma alanını genişletir. **Profiller**: Tekil pim için Hook ve Half-Diamond; hızlı tarama için Rake (Snake, Bogota, City Rake). **Yöntemler**: Single Pin Picking (SPP) her pimi tek tek analiz ederken, Raking ve Snap Gun/Bump Key kinetik darbe enerjisi (Newton’un beşiği momentum aktarımı) ile Driver Pimleri geçici olarak kesme çizgisinin üzerine sıçratmayı hedefler.',
      },
      {
        heading: 'Güvenlik Pimleri: Spool (Makara), Serrated (Tırtıklı) ve Mushroom (Mantar)',
        body: '**Spool Pin**: Ortası daralmış makara gibidir; dar boğaz kesme çizgisine girdiğinde çekirdek hafifçe döner (**False Set**) ama tamamen açılmaz — aşmak için çekirdeğin hafifçe geri dönmesine (**Counter-Rotation**) izin veren kontrollü denge gerekir. **Serrated Pin**: Gövdesinde ince tırtıklar vardır; her tırtık gerçek oturma gibi sahte "klik" sesi verir. **Mushroom Pin**: Konik/mantar başlığıyla kesme çizgisinde sıkışmayı zorlaştırır.',
      },
      {
        heading: 'Master-Keyed Sistemlerin Mekanik Güvenlik Riski',
        body: 'Büyük binalarda hem oda kullanıcısının anahtarı hem kat görevlisinin Master anahtarı aynı kapıyı açsın diye her pim sütununa ekstra ince **Master Wafer** diskleri konur. Sonuç olarak her pim sütununda 1 yerine 2 (veya daha fazla) geçerli Shear Line oluşur! Ayrıca aynı bina içindeki basit oda anahtarlarından birden fazlası analiz edilip Master anahtarın olası diş kodları matematiksel olarak daraltılabilir (**Rights Amplification / Master Key Decoding**).',
      },
    ],
    terminalTitle: 'Güvenlik Pimi Davranışı & Master-Key Risk Özeti',
    terminalLines: [
      '# 1. Standart Pim vs Güvenlik Pimi:',
      'Standart Driver Pin : Tek düz silindir -> Tek gerçek Shear Line',
      'Spool / Mushroom    : Dar boğaz -> False Set + Counter-Rotation direnci',
      'Serrated Pin        : Çoklu tırtık -> Sahte "klik" geri bildirimi (Yüksek koruma)',
      '',
      '# 2. Master-Keyed Silindir Mekanik Trade-Off:',
      'Normal Sütun : [Key Pin] + [Driver Pin]              = 1 Shear Line (2^5 olasılık yok)',
      'Master Sütun : [Key Pin] + [Wafer] + [Driver Pin]    = 2 Shear Line (Yarı yarıya kolaylaşma!)',
      '# Savunma: Kritik sunucu odalarında Master-Key hiyerarşisi KULLANMA; ayrı anahtar veya kartlı sistem kur.',
    ],
    keyTakeaways: [
      'Spool, Serrated ve Mushroom güvenlik pimleri düşük maliyetle raking ve amatör müdahalelere karşı büyük direnç ekler.',
      'Master-Key sistemleri yönetim kolaylığı sağlasa da ekstra kesme çizgileri ekleyerek tekil kilit güvenliğini zayıflatır.',
      'Sunucu odası veya kasa kapılarında asla bina genel Master-Key sistemine bağlı silindir bırakılmamalıdır.',
    ],
    quiz: {
      question:
        'Bir binadaki tüm kapıların hem kendi anahtarıyla hem de tek bir genel Master anahtarla açılması için pim yuvalarına eklenen küçük `Master Wafer` diskleri mekanik güvenliği nasıl etkiler?',
      options: [
        'Her sütunda birden fazla geçerli Shear Line (kesme çizgisi) oluşturarak kilidin çözülmesini kolaylaştırır',
        'Kilidi tamamen kilitler ve bir daha açılmaz',
        'Tüm güvenlik pimlerini otomatik olarak sertleştirilmiş çeliğe çevirir',
      ],
      correctIndex: 0,
      explanation:
        'Master Wafer diskleri her pim sütununda iki ayrı kesme çizgisi oluşturduğu için kilit mekanik olarak zayıflar ve Master Key decoding riskine açık hâle gelir.',
    },
  },
  {
    id: 'phys-04-bypass-yuksek-guvenlik-savunma',
    number: 4,
    shortTitle: '4. Fiziksel Bypass, Yüksek Güvenlik & Savunma',
    title: 'Bölüm 4: Kilit Dışı Fiziksel Bypass (Latch/REX/Padlock), Yüksek Güvenlikli Kilitler ve Fiziksel Savunma',
    focusTag: 'Fiziksel Güvenlik · Ollam Bölüm 04',
    whatItDoes:
      'Fiziksel sızma testlerinde yalnızca kilidin içine odaklanmanın neden yetersiz kaldığını, kapı mandalı (latch) / asma kilit / REX sensörü bypass risklerini, Medeco/Assa/Mul-T-Lock/Disc Detainer gibi yüksek güvenlikli kilit mimarilerini ve kurumsal fiziksel savunma sertleştirmelerini anlatır.',
    howSystemWorks:
      'En pahalı yüksek güvenlikli kilit bile yanlış takılmış bir kapı mandalını (**Deadlatch** düzgün oturmamışsa kredi kartı/shim mandalı iter), kapı altındaki boşluğu (**Under-Door Tool** iç kolu çeker) veya kapının iç tarafındaki **REX (Request-to-Exit)** kızılötesi hareket sensörünü (kapı altından üflenen sıcak hava/kağıt parçasıyla içeriden çıkış sinyali üretilmesi) engelleyemez. Gerçek fiziksel güvenlik bütünsel kapı, çerçeve ve erişim kontrolü mühendisliği gerektirir.',
    concepts: [
      {
        heading: 'Kilit Dışı Fiziksel Bypass Vektörleri: Latch, Shimming, Padlock ve REX Sensörü',
        body: '1) **Mandal (Latch) & Deadlatch Hizalaması**: Kapı kapalıyken yaylı büyük mandalın yanındaki küçük **Deadlatch** pimi mutlaka kapı karşılığının (strike plate) dışındaki metal yüzeye basılı durmalıdır; içine düşerse mandal ince bir plastik/metal şim (shim) ile kilit açılmadan itilir. 2) **Asma Kilit (Padlock) Zayıflıkları**: Ucuz yaylı mandallı asma kilitler kanca kenarından şimlenebilir; mutlaka **Ball-Bearing (Çelik Bilyalı)** kilitleme tercih edilmelidir. 3) **Under-Door & REX Sensörleri**: Kapı altı boşlukları iç kapı kolunun çekilmesine veya **REX (Request-to-Exit)** hareket sensörünün kapı aralığından tetiklenip elektronik manyetik kilidi açmasına yol açabilir.',
      },
      {
        heading: 'Yüksek Güvenlikli Kilit Mimarileri: Medeco, Mul-T-Lock, Assa & Disc Detainer',
        body: '**Medeco (Biaxial/M3)**: Pimler yalnız yukarı kalkmakla kalmaz, açılı kesilmiş anahtar dişleri sayesinde belirli yönlere dönerek bir **Sidebar (Yan Çubuk)** oluğunu hizalar + sertleştirilmiş çelik delinme önleyici ekler içerir. **Mul-T-Lock / Dimple (İç İçe Teleskopik Pim)**: Çukur delikli anahtarlarla her noktada iç ve dış iki pimi birden hizalar. **Disc Detainer (Abloy)**: Yaysız dönen metal disklerden oluşur (raking ve bumping’e tam dirençlidir).',
      },
      {
        heading: 'Kurumsal Fiziksel Savunma Sertleştirme Kontrol Listesi',
        body: '1) Dışa açılan kapılarda tam boy **Anti-Shim Latch Guard** plakaları ve sökülemez menteşe pimleri kullan. 2) Deadlatch’in strike plate üzerinde doğru bastığını test et. 3) Kapı altı boşluklarını süpürgelik/contayla kapat ve REX sensör açısını kapı aralığından tetiklenmeyecek şekilde daralt. 4) Elektrikli/manyetik kilitlerin yanında fiziksel kart okuyucu + kamera + kapı açık kalma (forced/held open) alarmlarını SIEM’e bağla.',
      },
    ],
    terminalTitle: 'Kurumsal Fiziksel Kapı & Kilit Sertleştirme Denetimi',
    terminalLines: [
      '[✓] Strike Plate & Deadlatch : Deadlatch pimi karşılık deliğine DÜŞMEMELİ (anti-shim aktif)',
      '[✓] Kapı Boşluğu & Menteşe  : Dışa açılan kapıda Latch Guard + sabit menteşe pimleri',
      '[✓] REX Hareket Sensörü     : Görüş alanı (masking) kapı altı/kenar aralığını görmemeli',
      '[✓] Asma Kilit Standardı    : Yaylı mandal YASAK -> Çift Bilyalı (Dual Ball-Bearing) + kapalı halka',
      '[✓] Kritik Odalar           : Master-Key dışı yüksek güvenlikli kilit + Kart + Kamera + Alarm',
    ],
    keyTakeaways: [
      'Güçlü bir silindir takmak tek başına yetmez; yanlış hizalanmış Deadlatch veya açık REX sensörü tüm yatırımı boşa çıkarır.',
      'Yaysız Disc Detainer (Abloy) ve Sidebar destekli Medeco kilitler bumping ile klasik raking yöntemlerine karşı yüksek koruma sağlar.',
      'Fiziksel sızma testi bulguları (kapı aralığı, açık dolap, kopyalanabilir kart) mutlaka bilgi güvenliği ekibinin risk listesine girmelidir.',
    ],
    quiz: {
      question:
        'İçeriden dışarı çıkışta elektronik kilidi otomatik açan **REX (Request-to-Exit)** kızılötesi sensörlerinin dışarıdan kapı aralığı/altı kullanılarak yanlışlıkla tetiklenmesini önlemek için ne yapılmalıdır?',
      options: [
        'Sensörün görüş açısını maskeleyerek kapı altı/kenar boşluklarından uzaklaştırmak ve kapı altı contası eklemek',
        'Sensörü tamamen söküp kapıyı sürekli açık bırakmak',
        'Kapının dış tarafına sensörün şifresini yazmak',
      ],
      correctIndex: 0,
      explanation:
        'REX sensörleri görüş alanı maskelenerek yalnız içeride kapıya yaklaşan kişiyi görecek şekilde daraltılmalı ve kapı aralığı fiziksel contalarla kapatılmalıdır.',
    },
  },
  {
    id: 'phys-05-zenko-tarih-onyargilar',
    number: 5,
    shortTitle: '5. Red Team Tarihi & Bilişsel Önyargılar',
    title: 'Bölüm 5: Kurumsal Red Teaming Tarihi, Grup Düşüncesi ve Bilişsel Önyargılar (Micah Zenko)',
    focusTag: 'Red Team Strateji · Zenko Bölüm 01',
    whatItDoes:
      'Micah Zenko’nun *Red Team* eserindeki temel felsefeyi — kurumların kendi strateji, varsayım ve savunmalarını "düşman/rakip gibi düşünerek" neden içeriden sınamak zorunda olduğunu, tarihî kökenleri ve başarısızlıklara yol açan bilişsel önyargıları öğretir.',
    howSystemWorks:
      'İnsan beyni ve hiyerarşik kurumlar doğal olarak mevcut planları doğrulama eğilimindedir (**Confirmation Bias**) ve ekip içi uyumu korumak için aykırı sesleri bastırır (**Groupthink**). Tarihî olarak Katolik Kilisesi’nin *Advocatus Diaboli* (Şeytanın Avukatı) kurumundan ABD Deniz Piyadeleri, RAND, CIA Red Cell ve modern teknoloji/siber şirketlerine uzanan Red Teaming disiplini, bu kör noktaları felaket gerçekleşmeden önce gün ışığına çıkarır.',
    concepts: [
      {
        heading: 'Red Teaming’in Tarihî Evrimi: Advocatus Diaboli’den CIA & Siber Dünyaya',
        body: 'Kavramın kökeni 16. yüzyılda azizlik adaylarının mucizelerini sorgulamak için atanan *Advocatus Diaboli* (Şeytanın Avukatı) rolüne dayanır. Modern anlamda Soğuk Savaş’ta RAND ve ABD ordusu nükleer/askeri planları sınamak için "Red Team" (karşıt kuvvet) ve "Blue Team" (kendi kuvveti) kavramını kurumsallaştırdı. 1973 Yom Kippur Savaşı sonrası İsrail istihbaratının "10. Adam" kuralı, 11 Eylül sonrası kurulan **CIA Red Cell** birimi ve NASA Columbia kazası sonrası kurumsal sorgulama kültürü bugün siber güvenlik ve iş dünyasına taşınmıştır.',
      },
      {
        heading: 'Kurumları Körleştiren 4 Bilişsel Tuzak',
        body: '1) **Groupthink (Grup Düşüncesi)**: Ekip içi uyum ve lideri memnun etme uğruna kritik şüphelerin dile getirilmemesi. 2) **Confirmation Bias (Doğrulama Önyargısı)**: Yalnız mevcut inancı destekleyen verileri görüp uyarıcı sinyalleri görmezden gelme. 3) **Mirror Imaging (Ayna Görüntüleme)**: Saldırganın veya rakibin de bizim gibi rasyonel, aynı değerlerle ve aynı kurallarla hareket edeceğini sanma. 4) **Sunk Cost & Hindsight Bias**: Batık maliyet yüzünden hatalı mimariye devam etme.',
      },
      {
        heading: 'NASA Challenger & Columbia Dersleri: "Sapmanın Normalleşmesi"',
        body: 'Diane Vaughan’ın tanımladığı **Normalization of Deviance (Sapmanın Normalleşmesi)**, küçük güvenlik uyarılarının başlangıçta felaket doğurmadığı için zamanla "normal kabul edilmesidir" (ör. yazılım projelerinde "bu test sunucusunda hep hata verir ama önemli değil" alışkanlığı). Etkili bir Red Team tam olarak bu normalleşmiş tehlikeleri erken aşamada sarsmak için vardır.',
      },
    ],
    terminalTitle: 'Kurumsal Bilişsel Körlük vs Red Team Sorgulama Matrisi',
    terminalLines: [
      '# Kurumsal Kör Noktalar -> Red Team Karşılığı:',
      'Groupthink ("Herkes aynı fikirde")       -> Yapısal Muhalefet (Devil\'s Advocacy)',
      'Mirror Imaging ("Rakip bizim gibi düşünür") -> Rakip Perspektifi (Threat Modeling)',
      'Sapmanın Normalleşmesi ("Hep böyle çalışır") -> Habersiz Saha Denetimi (Probe)',
      'Confirmation Bias ("Planımız kusursuz")    -> Premortem ("Bu proje neden çöktü?")',
    ],
    keyTakeaways: [
      'Red Teaming yalnız teknik sızma testi değil, kurumsal varsayımları ve karar alma kör noktalarını sınayan bir düşünce disiplinidir.',
      'Mirror Imaging ("saldırgan bizim kullandığımız yolu denemez") savunma mimarilerindeki en tehlikeli yanılgılardan biridir.',
      'Küçük hataların zamanla görmezden gelinmesi (Normalization of Deviance) büyük sistem krizlerinin temel habercisidir.',
    ],
    quiz: {
      question:
        'Bir güvenlik ekibinin "Saldırganlar da bizim gibi kurumsal e-posta veya standart kurallarla hareket eder, fiziksel kapıyı ya da yedek hattı denemez" diye düşünmesi hangi bilişsel hatadır?',
      options: ['Mirror Imaging (Ayna Görüntüleme)', 'Premortem Analizi', 'ACH Yöntemi'],
      correctIndex: 0,
      explanation:
        'Mirror Imaging, karşı tarafın kendi değerlerimiz, kısıtlarımız ve mantığımızla hareket edeceğini varsayma yanılgısıdır.',
    },
  },
  {
    id: 'phys-06-zenko-uc-sutun',
    number: 6,
    shortTitle: '6. Red Team 3 Sütunu: Simülasyon & Denetim',
    title: 'Bölüm 6: Red Teaming’in Üç Ana Sütunu: Simülasyonlar, Zafiyet Denetimleri ve Alternatif Analiz',
    focusTag: 'Red Team Strateji · Zenko Bölüm 02',
    whatItDoes:
      'Micah Zenko’nun Red Team uygulamalarını sınıflandırdığı 3 temel sütunu (Simülasyonlar, Zafiyet Denetimleri/Probes ve Alternatif Analiz) gerçek dünya örnekleriyle — havacılık/TSA denetimleri, nükleer tesis testleri, Pentagon Millennium Challenge ve siber savunma tatbikatları — inceler.',
    howSystemWorks:
      'Kağıt üzerindeki mükemmel güvenlik prosedürleri gerçek stres altında çoğu zaman çöker. **Simülasyonlar** (masa başı veya canlı tatbikatlar) ekiplerin kriz anındaki tepkisini ölçer; **Zafiyet Denetimleri (Probes)** ise çalışanların haberi olmadan gerçek fiziksel, sosyal veya siber engelleri sınayarak "teorik uyumluluk" ile "gerçek direnç" arasındaki uçurumu ölçer.',
    concepts: [
      {
        heading: '1. Sütun: Gerçekçi Simülasyonlar (Simulations / Wargames)',
        body: 'İki veya daha fazla tarafın gerçekçi kısıtlar altında karar aldığı oyunlaştırma ve tatbikatlardır. Ünlü **Millennium Challenge 2002** örneğinde Red Team komutanı Paul Van Riper, ileri teknoloji donanmaya karşı motosiklet kuryeleri ve ışık sinyalleri gibi asimetrik yöntemler kullanıp sürpriz başarı elde etmiştir; ancak tatbikat senaryosunun sonradan Red Team’i kısıtlayacak şekilde sıfırlanması ("hilesiz/kısıtlı oyun" hatası) Red Team’in gerçekçi tutulması gerektiğini kanıtlamıştır.',
      },
      {
        heading: '2. Sütun: Habersiz Zafiyet Denetimleri (Vulnerability Probes)',
        body: 'ABD **TSA Red Team** taramaları, nükleer santral koruma testleri ve siber/fiziksel sızma testleri bu kategoriye girer. Amaç çalışanları utandırmak değil, gerçek koşullar altında prosedürlerin çalışıp çalışmadığını ölçmektir. Kuruluşlar "kağıt üzerinde %100 uyumlu" olduklarını düşünseler bile habersiz saha denetimlerinde sahte rozetler, açık bırakılan kapılar veya oltalama e-postalarıyla gerçek başarı oranının çok daha düşük olabildiği görülür.',
      },
      {
        heading: '3. Sütun: Alternatif Analiz (Alternative Analysis)',
        body: 'Bir planın veya istihbarat değerlendirmesinin tek bir senaryoya kilitlenmesini önlemek için yapılandırılmış analitik yöntemlerle karşıt senaryolar üretmektir. Siber güvenlikte buna tehdit modelleme, mimari risk senaryoları ve "en kötü gün" kriz planlaması eşlik eder.',
      },
    ],
    terminalTitle: 'Red Team 3 Sütun Uygulama Haritası',
    terminalLines: [
      '# Sütun 1 — Simülasyon (Wargame / Purple Team Tatbikatı):',
      '  Soru: "Olay müdahale ekibi gerçekçi bir fidye yazılımı krizinde kaç dakikada karar alır?"',
      '',
      '# Sütun 2 — Zafiyet Denetimi (Vulnerability Probe):',
      '  Soru: "Yetkisiz bir ziyaretçi veya oltalama e-postası mevcut kontrolleri aşabiliyor mu?"',
      '',
      '# Sütun 3 — Alternatif Analiz (Alternative Analysis):',
      '  Soru: "Mimaride güvendiğimiz temel varsayımlardan biri çökerse ne olur?"',
    ],
    keyTakeaways: [
      'Kağıt üzerindeki uyumluluk (Compliance) ile gerçek operasyonel direnç (Resilience) farklı şeylerdir; bunu yalnız gerçekçi denetimler gösterir.',
      'Simülasyonlarda Red Team’in yaratıcılığı yönetim tarafından "biz böyle oynamıyoruz" diyerek yapay biçimde kısıtlanmamalıdır.',
      'Zafiyet denetimlerinin amacı bireysel çalışanları cezalandırmak değil, sistemdeki süreç ve mimari açıklarını kapatmaktır.',
    ],
    quiz: {
      question:
        'Bir havaalanı güvenlik noktasının veya kurumsal resepsiyonun gerçek çalışma ortamında, personelin haberi olmadan sahte senaryolarla test edilmesi Micah Zenko’nun 3 sütunundan hangisine girer?',
      options: [
        'Zafiyet Denetimi (Vulnerability Probe)',
        'Doğrulama Önyargısı',
        'Premortem Çalışması',
      ],
      correctIndex: 0,
      explanation:
        'Zafiyet Denetimleri (Probes), mevcut fiziksel, sosyal veya siber savunmaların gerçek operasyonel şartlarda gerçekten işe yarayıp yaramadığını sahada sınar.',
    },
  },
  {
    id: 'phys-07-zenko-analitik-teknikler',
    number: 7,
    shortTitle: '7. Yapısal Analiz Teknikleri (ACH, Premortem)',
    title: 'Bölüm 7: Yapısal Analiz Teknikleri: Devil’s Advocacy, Team A/B, Premortem, KAC ve ACH',
    focusTag: 'Red Team Strateji · Zenko Bölüm 03',
    whatItDoes:
      'Karar alma ve mühendislik tasarım süreçlerinde kör noktaları bilimsel olarak açığa çıkaran 7 yapısal analiz aracını (**Devil’s Advocacy, Team A/B, Premortem, Red Cell, Key Assumptions Check, ACH, Structured Analogies**) adım adım öğretir.',
    howSystemWorks:
      'Rastgele "beyin fırtınası" yapmak yerine yapılandırılmış metodoloji kullanmak ekibin egosunu denklemden çıkarır. Örneğin **Premortem** tekniğinde ekip daha proje başlamadan 1 yıl sonra projenin tamamen battığını varsayarak geçmişe dönük hata nedenlerini yazar; **ACH (Analysis of Competing Hypotheses)** ise kanıtları desteklemek yerine her hipotezi **çürütmeye (disconfirm)** çalışarak en az çürütülebilen hipotezi öne çıkarır.',
    concepts: [
      {
        heading: 'Devil’s Advocacy, Team A / Team B ve Red Cell',
        body: '**Devil’s Advocacy (Şeytanın Avukatı)**: Bir kişiye veya alt gruba resmi olarak mevcut planın en zayıf noktalarını savunma görevi verilir; ancak ekip dışlanmış gibi hissetmemesi için rol dönüşümlü olmalıdır. **Team A / Team B**: İki bağımsız ekip aynı veriden yola çıkarak rekabetçi iki farklı mimari/tehdit modeli hazırlar ve yöneticiler önünde tartışır. **Red Cell**: Kurum içinde sürekli "rakip aktör" gözüyle erken uyarı senaryoları yazan küçük uzman birimdir.',
      },
      {
        heading: 'Premortem Analizi ve Key Assumptions Check (KAC)',
        body: '**Premortem (Gary Klein)**: Proje yayına girmeden önce ekip toplanır ve şu senaryo verilir: *"Bir yıl ileri gittik ve bu sistem tamamen başarısız oldu/hacklendi. Bunun nedenlerini 10 dakika içinde herkes tek başına yazsın."* Psikolojik baskıyı kaldırdığı için kimsenin sesli söyleyemediği riskler ortaya çıkar. **Key Assumptions Check (KAC)**: "Bulut sağlayıcımız her zaman erişilebilir", "Kimse admin token’ı paylaşmaz" gibi gizli varsayımlar tek tek listelenip kırılganlıkları test edilir.',
      },
      {
        heading: 'Analysis of Competing Hypotheses (ACH) ve Structured Analogies',
        body: '**ACH (Richards Heuer)**: Tüm olası açıklamaları (H1, H2, H3...) ve eldeki kanıtları bir matrise koyar; doğrulama önyargısını kırmak için en uygun kanıtı aramak yerine **her hipotezi çürüten kanıtları** işaretler. En az kırmızı/çürütücü kanıta sahip hipotez en güçlü adaydır. **Structured Analogies (Yapısal Benzetmeler)** ve **What-If Analizi** ise geçmiş krizlerden ders çıkararak düşük olasılıklı ama yıkıcı senaryolara (High-Impact / Low-Probability) hazırlık yapar.',
      },
    ],
    terminalTitle: 'ACH (Rakip Hipotezler Analizi) & Premortem Uygulama Şablonu',
    terminalLines: [
      '# 1. ACH Matrisi (Doğrulamak değil, ÇÜRÜTMEK esas alınır):',
      'Kanıt / Gözlem          | H1: İç Hata | H2: API Token Sızıntısı | H3: Dış Brute-Force',
      'Loglarda tek IP yok     |     U       |           U             |     Ç (Çürütür!)',
      'Geçerli JWT kullanılmış |     U       |           U             |     Ç (Çürütür!)',
      '-> H3 elendi! Odak H1 ve H2 üzerine derinleştirilir.',
      '',
      '# 2. 15 Dakikalık Yazılım/Güvenlik Premortem Adımı:',
      'Adım 1: "Sistem 6 ay sonra büyük veri ihlali yaşadı" varsayımı -> Herkes sessizce listeler',
      'Adım 2: En kritik 3 kök nedenmimari tasarım belgesine zorunlu kontrol maddesi olarak girer.',
    ],
    keyTakeaways: [
      'Premortem analizi, "Bu tasarımda ne yanlış gidebilir?" sorusundan çok daha fazla gizli riski gün yüzüne çıkarır.',
      'ACH metodolojisinde hipotezleri destekleyen değil, ÇÜRÜTEN kanıtları saymak doğrulama önyargısını kırar.',
      'Key Assumptions Check (KAC) yapılmayan projelerde gizli varsayımlar beklenmedik krizlerin ana kaynağıdır.',
    ],
    quiz: {
      question:
        'Bir projenin henüz tasarım aşamasındayken "1 yıl sonra tamamen başarısız olduğunu varsayıp neden başarısız olduğunu geriye dönük yazma" esasına dayanan analiz tekniği hangisidir?',
      options: ['Premortem Analizi', 'Sniper Fuzzing', 'Warding'],
      correctIndex: 0,
      explanation:
        'Premortem Analizi, olası felaketi gerçekleşmiş kabul ederek ekip üyelerinin çekinmeden zayıf noktaları ortaya koymasını sağlayan yapısal tekniktir.',
    },
  },
  {
    id: 'phys-08-zenko-basari-ilkeleri',
    number: 8,
    shortTitle: '8. Başarılı Red Team İlkeleri & Yönetişim',
    title: 'Bölüm 8: Red Team’ler Neden Başarısız Olur? Kurumsal Bağımsızlık, Etik Çerçeve ve Etkili Raporlama',
    focusTag: 'Red Team Strateji · Zenko Bölüm 04',
    whatItDoes:
      'Bir Red Team programının kurum içinde kağıt üzerinde kalmayıp gerçek iyileşme sağlaması için gereken yönetişim kurallarını, bağımsızlık ilkesini, kapsam sınırlarını (Rules of Engagement) ve yapıcı raporlama kültürünü öğretir.',
    howSystemWorks:
      'Zenko’nun araştırmasına göre Red Team’lerin başarısız olmasının bir numaralı nedeni teknik yetersizlik değil, **kurumsal siyaset ve takip eksikliğidir**. Eğer Red Team, denetlediği birimin yöneticisine bağlıysa bulgular yumuşatılır; üst yönetim desteği yoksa bulgular rafa kaldırılır; ekip sadece "bakın sizi nasıl yendik" tavrıyla hareket ederse savunma ekibi (Blue Team) iş birliğini keser.',
    concepts: [
      {
        heading: 'Red Team’lerin Başarısız Olmasının 4 Temel Nedeni',
        body: '1) **Liderlik Kalkanı Eksikliği**: Üst yönetim Red Team’in rahatsız edici bulgularını korumazsa ekip otosansür uygular. 2) **Bağımsızlık İhlali**: Test ekibinin, güvenliğini test ettiği departmana rapor vermesi çıkar çatışması doğurur. 3) **Sürekli Aynı Kişilerin Kalması**: Uzun süre kurum içinde kalan ekip bir süre sonra kurumun kör noktalarını paylaşmaya başlar (rotasyon şarttır). 4) **Uygulanmayan Tavsiyeler**: Test sonrası düzeltme takibi (remediation tracking) yapılmazsa aynı açık yıllarca açık kalır.',
      },
      {
        heading: 'Başarılı Bir Red Team Programının 5 Altın Kuralı',
        body: '1) **Net Yetki ve Kapsam (Charter & RoE)**: Nelerin test edileceği, acil durdurma (kill-switch) şartları ve sınırlar yazılı belirlenir. 2) **Üst Düzey Sponsorluk**: Raporlar doğrudan karar alıcıya (CISO/CTO/Yönetim Kurulu) gider. 3) **"Gotcha!" (Yakaladım!) Tuzakçılığından Kaçın**: Amaç Blue Team’i küçük düşürmek değil, ortak düşmana karşı kurumu güçlendirmektir. 4) **Önceliklendirilmiş Çözüm Önerileri**: Her bulgu somut mühendislik iyileştirmesiyle birlikte sunulur. 5) **Tekrar Doğrulama (Retest)**: İyileştirme sonrası kapanış testi yapılır.',
      },
    ],
    terminalTitle: 'Kurumsal Red Team Charter & Raporlama Döngüsü',
    terminalLines: [
      '1. Yetkilendirme (Charter) : Bağımsız raporlama hattı + Yazılı RoE + Acil İletişim (White Cell)',
      '2. Yürütme                : Gerçekçi tehdit modeli + Yapısal analiz + Kanıt toplama',
      '3. Ortak Değerlendirme    : Red + Blue Team birlikte zaman çizelgesini çıkarır (Purple Team)',
      '4. Kapatma & Takip        : Mimari kök neden çözümü -> Jira/Takip -> 60-90 gün sonra Retest',
    ],
    keyTakeaways: [
      'Red Team, test ettiği ekibin veya ürünün doğrudan yöneticisine bağlı olmamalıdır; kurumsal bağımsızlık şarttır.',
      'Başarının ölçüsü "kaç kez sızıldığı" değil, "kurumun kaç gerçek kör noktasının ve zafiyetinin kalıcı olarak kapatıldığıdır."',
      'Raporlar bireyleri suçlamak yerine süreç, mimari ve algılama boşluklarına odaklanmalıdır.',
    ],
    quiz: {
      question:
        'Micah Zenko’ya göre bir Red Team programının kurumda gerçek değişim yaratamamasının en yaygın yapısal nedeni hangisidir?',
      options: [
        'Üst yönetim desteği/bağımsızlık eksikliği ve bulguların düzeltilip düzeltilmediğinin takip edilmemesi',
        'Ekibin çok fazla veri analizi yapması',
        'Testlerin hafta içi mesai saatlerinde yürütülmesi',
      ],
      correctIndex: 0,
      explanation:
        'Üst düzey koruma/bağımsızlık olmayan ve tavsiyeleri takip edilmeyen Red Team bulguları raflarda tozlanır ve kurumsal güvenlik iyileşemez.',
    },
  },
  {
    id: 'phys-09-sosyal-medya-vektorleri',
    number: 9,
    shortTitle: '9. Sosyal Medya Saldırı Vektörleri & Analizi',
    title: 'Bölüm 9: Sosyal Medya Hesaplarına Yönelik Tehdit Vektörleri (Oltalama, Tabnapping, Oturum Çalma & MitM)',
    focusTag: 'Hesap Güvenliği · Bölüm 09',
    whatItDoes:
      'Facebook, WhatsApp, Instagram ve Twitter/X gibi sosyal medya platformlarında kullanıcı hesaplarını hedef alan teknik ve sosyal mühendislik tehdit vektörlerini (Oltalama, Tabnapping, Keylogger, Oturum Ele Geçirme, MitM ve Kötü Amaçlı Uygulama Yetkileri) savunma farkındalığı için analiz eder.',
    howSystemWorks:
      'Sosyal medya hesap ele geçirmelerinin büyük çoğunluğu platform sunucularını kırmaktan değil, kullanıcının tarayıcısını veya dikkatsizliğini hedeflemekten geçer: sahte giriş sayfaları (**Phishing**), açık sekmeyi sessizce değiştiren **Tabnapping**, şifresiz Wi-Fi ağında oturum çerezini yakalayan **Session Hijacking / MitM**, tüm sitelerde aynı parolayı kullanma (**Credential Stuffing**) ve zararlı üçüncü taraf OAuth uygulama izinleri. Her vektör doğru teknik katmanla tamamen önlenebilir.',
    concepts: [
      {
        heading: 'Oltalama (Phishing), Tabnapping ve Sahte Uygulama İzinleri',
        body: '1) **Phishing (Kimlik Avı)**: Resmi giriş ekranının görsel olarak birebir kopyası (`login-faceb00k...`) üzerinden kullanıcı adı/parola toplanması. 2) **Tabnapping**: Kullanıcının açık bıraktığı arka plandaki bir tarayıcı sekmesinin JavaScript ile sessizce sahte sosyal medya oturum zaman aşımı sayfasına yönlendirilip kullanıcı sekmeye döndüğünde tekrar şifre istenmesi. 3) **Sahte OAuth / Uygulama Yetkisi**: "Profiline kim baktı?" veya sahte test uygulamalarının kullanıcıdan geniş API/mesaj okuma yetkisi alması.',
      },
      {
        heading: 'Oturum Çalma (Cookie/Session Hijacking), MitM ve Zararlı Yazılım Riskleri',
        body: '1) **Oturum Ele Geçirme**: Geçmişte HTTP üzerinden iletilen oturum çerezlerinin herkese açık Wi-Fi’da (Firesheep vb. araçlarla) yakalanmasıyla parolaya gerek kalmadan oturuma girilebiliyordu; günümüzde zorunlu **HTTPS + HSTS + HttpOnly/Secure** çerezleri bu yüzeyi büyük ölçüde kapatmıştır. 2) **Keylogger & Bilgi Çalan Zararlılar (Infostealers)**: Crackli yazılım veya şüpheli e-posta ekleriyle bulaşan zararlılar tarayıcıda kayıtlı çerez ve parolaları toplar. 3) **Parola Tekrarı**: Başka bir forumdan sızan aynı e-posta/parola ikilisinin sosyal medya hesaplarında denenmesi.',
      },
      {
        heading: 'Savunma Mimarisi: HSTS, Passkey/FIDO2 ve Oturum Hijyeni',
        body: 'Her platformda benzersiz 16+ karakter parola (parola yöneticisi), donanım/Passkey veya uygulama tabanlı 2FA (TOTP), DNS/alan adı doğrulama alışkanlığı, herkese açık Wi-Fi’da VPN + HTTPS kullanımı ve düzenli aktif oturum / bağlı uygulama temizliği hesapları bu tüm vektörlere karşı korur.',
      },
    ],
    terminalTitle: 'Sosyal Medya Tehdit Vektörü -> Kesin Teknik Savunma Eşlemesi',
    terminalLines: [
      'Tehdit Vektörü                ->  Kesin Savunma Önlemi',
      'Phishing / Tabnapping         ->  Passkey / FIDO2 (alan adını kriptografik doğrular!) + URL kontrolü',
      'Session Hijacking / MitM      ->  Zorunlu HTTPS/HSTS + Herkese açık Wi-Fi\'da VPN + Çıkışta oturum kes',
      'Credential Stuffing           ->  Her hesap için Parola Yöneticisiyle benzersiz 16+ karakter parola',
      'Keylogger / Infostealer       ->  Lisanslı yazılım + Güncel OS + TOTP/Donanım 2FA',
      'Kötü Amaçlı Uygulama İzinleri ->  Ayarlar > Bağlı Uygulamalar / OAuth yetkilerini düzenli iptal et',
    ],
    keyTakeaways: [
      'Passkey / FIDO2 donanım anahtarları alan adını kriptografik olarak doğruladığı için Phishing ve Tabnapping’e karşı en güçlü korumadır.',
      'Şifresiz herkese açık Wi-Fi ağlarında tarayıcı oturumları için her zaman HTTPS + VPN kullanılmalıdır.',
      'Parola yöneticisi ile her sosyal medya platformuna farklı parola atamak Credential Stuffing riskini sıfırlar.',
    ],
    quiz: {
      question:
        'Kullanıcının açık bıraktığı arka plandaki bir tarayıcı sekmesinin içeriğini sessizce sahte bir "Oturumunuz sona erdi, tekrar giriş yapın" sayfasına dönüştüren oltalama tekniğine ne ad verilir?',
      options: ['Tabnapping', 'DNS Tunneling', 'Deadlatching'],
      correctIndex: 0,
      explanation:
        'Tabnapping, kullanıcının dikkat etmediği arka plan sekmesini sahte giriş sayfasına çevirerek geri döndüğünde parolasını girmesini hedefler.',
    },
  },
  {
    id: 'phys-10-platform-sertlestirme',
    number: 10,
    shortTitle: '10. Facebook, WhatsApp, Instagram & X Savunması',
    title: 'Bölüm 10: Platform Bazlı Hesap Sertleştirme: Facebook, WhatsApp, Instagram ve Twitter/X Güvenliği',
    focusTag: 'Hesap Güvenliği · Bölüm 10',
    whatItDoes:
      'En yaygın dört sosyal medya ve mesajlaşma platformu (Facebook, WhatsApp, Instagram, Twitter/X) için platforma özgü ele geçirme senaryolarını (SIM Swap, WhatsApp Web/QR Linked Devices riski, kurtarma e-postası zafiyeti) ve adım adım sertleştirme ayarlarını öğretir.',
    howSystemWorks:
      'Her platformun kendine özgü kritik kontrol yüzeyi vardır: WhatsApp’ta **6 haneli İki Adımlı Doğrulama PIN’i** ve **Bağlı Cihazlar (Linked Devices)** listesi; Facebook ve Instagram’da Meta Accounts Center içindeki **Authenticator App (TOTP) / Güvenlik Anahtarı** ve **Giriş Uyarıları**; X (Twitter)’da **SMS yerine Uygulama/Donanım 2FA** ve **Şifre Sıfırlama Koruması**. Kurtarma e-postası da aynı derecede 2FA ile korunmalıdır.',
    concepts: [
      {
        heading: 'WhatsApp Güvenliği: E2EE, Bağlı Cihazlar (QR) ve 6 Haneli PIN',
        body: 'WhatsApp sohbetleri Signal Protokolü ile uçtan uca şifrelidir (E2EE); ancak hesap iki yolla riske girebilir: (1) Telefon kısa süre açık bırakıldığında **Linked Devices (Bağlı Cihazlar)** üzerinden gizlice WhatsApp Web QR kodu okutulması, (2) **SIM Swap** veya sesli mesaj kutusu (voicemail) üzerinden SMS doğrulama kodunun çalınması. **Kesin Savunma**: Ayarlar > Hesap > İki Adımlı Doğrulama’da 6 haneli özel PIN tanımla, Bağlı Cihazlar menüsünü düzenli kontrol et, Güvenlik Bildirimlerini (Güvenlik kodu değiştiğinde uyar) aç ve operatöründe SIM kilidi (PIN/Port Freeze) kullan.',
      },
      {
        heading: 'Facebook & Instagram Sertleştirme: TOTP/Passkey, Oturum & Uygulama İzinleri',
        body: 'Meta Hesaplar Merkezi’nde: (1) SMS tabanlı 2FA yerine **Kimlik Doğrulama Uygulaması (Authenticator App)** veya fiziksel güvenlik anahtarı seç. (2) "Giriş yaptığın yerler" listesinden tanımadığın tüm cihazları kapat ve **Giriş Uyarıları**’nı aç. (3) "Uygulamalar ve Web Siteleri" bölümünden artık kullanmadığın tüm üçüncü taraf OAuth izinlerini kaldır. (4) Eski klasik kurtarma hatalarından biri olan ele geçirilebilir ikincil e-posta/eski telefon numaralarını profilden temizle.',
      },
      {
        heading: 'Twitter / X Güvenliği ve Kurtarma E-postası Zinciri',
        body: 'X hesabında: (1) Uygulama tabanlı 2FA veya Donanım Güvenlik Anahtarı aç (SMS’ten kaçın). (2) "Şifre sıfırlama koruması" (Password Reset Protect — sıfırlama için hem e-posta hem telefon veya ek doğrulama isteme) özelliğini etkinleştir. (3) Bağlı uygulamalar listesini düzenli denetle. **Altın Kural**: Sosyal medya hesaplarının bağlı olduğu birincil e-posta hesabı (Gmail/Outlook) ele geçirilirse tüm şifre sıfırlamalar saldırganın eline geçer; bu yüzden önce kurtarma e-postasını donanım/TOTP 2FA ile kilitle!',
      },
    ],
    terminalTitle: '4 Platform İçin Kişisel Güvenlik Sertleştirme Kontrol Listesi',
    terminalLines: [
      '[✓] Kurtarma E-postası : TOTP/Passkey aktif + Benzersiz parola (tüm zincirin kökü!)',
      '[✓] WhatsApp           : 6 haneli 2FA PIN + Bağlı Cihazlar kontrolü + E2EE Güvenlik Bildirimi',
      '[✓] Facebook/Instagram : Meta Accounts Center > Authenticator 2FA + OAuth Uygulama temizliği',
      '[✓] Twitter / X        : Authenticator/Key 2FA + Password Reset Protect + Aktif Oturum kontrolü',
      '[✓] GSM / SIM Güvenliği: Operatör SIM PIN + Voicemail PIN + SIM Swap taşıma kilidi',
    ],
    keyTakeaways: [
      'WhatsApp’ta 6 haneli İki Adımlı Doğrulama PIN’i ayarlamak, SIM Swap veya SMS kodu sızıntısında dahi hesabın açılmasını durdurur.',
      'SMS tabanlı 2FA yerine her zaman TOTP (Authenticator App) veya FIDO2/Passkey tercih edilmelidir.',
      'Sosyal medya hesabının kilidi, o hesabın bağlı olduğu e-posta adresinin güvenliği kadardır.',
    ],
    quiz: {
      question:
        'Bir saldırganın SIM Swap veya SMS yönlendirme yoluyla WhatsApp aktivasyon kodunu ele geçirmesi durumunda bile yeni cihazda hesabı açmasını engelleyen yerleşik WhatsApp güvenlik özelliği hangisidir?',
      options: [
        '6 Haneli İki Adımlı Doğrulama PIN’i (Two-Step Verification)',
        'Okundu Bilgisi (Mavi Tik) kapatma',
        'Profil fotoğrafını gizleme',
      ],
      correctIndex: 0,
      explanation:
        'WhatsApp İki Adımlı Doğrulama aktif edildiğinde, SMS doğrulama kodunun ardından kullanıcının belirlediği 6 haneli gizli PIN sorulur.',
    },
  },
];

export function buildPhysicalLockPickingDefenseContent(): string {
  return `## 1. Fiziksel Sızma Testi Etiği ve Pin Tumbler Kilit Anatomisi (Deviant Ollam)
- Değişmez İki Etik Kural:
  1. Yalnızca kendi sahip olduğun veya yazılı yetkilendirme aldığın kilitler üzerinde çalış.
  2. Günlük kullanımda olan aktif bir kapı kilidini asla test/deneme amaçlı kullanma (mekanik hasar/sıkışma riski).
- Pin Tumbler İç Bileşenleri:
  - **Housing (Kovan)**: Sabit dış gövde. **Plug (Çekirdek)**: Anahtarla birlikte dönen iç silindir. **Bible**: Üst yay ve sürücü pimlerinin bulunduğu kule haznesi.
  - **Key Pin (Anahtar Pimi)**: Altta duran, ucu konik ve uzunluğu anahtar diş derinliğine göre değişen pim.
  - **Driver Pin (Sürücü Pimi)**: Üstte duran, kesme çizgisini bloke eden pim. **Spring (Yay)**: Üstten tüm pim sütununu aşağı iter.
  - **Shear Line (Kesme Çizgisi)**: Plug ile Housing arasındaki silindirik sınır; tüm pim ayrım noktaları bu hatta oturduğunda kilit döner.
- Keyway, Warding, Bitting & MACS:
  - **Warding**: Anahtar kanalındaki girinti-çıkıntılar yanlış profilde anahtarı ve kalın aletleri engeller.
  - **Bitting**: Anahtar dişlerinin sayısal derinlik kodu (ör. \`5-3-7-2-8\`). **MACS (Maximum Adjacent Cut Specification)** yan yana iki diş arasındaki izin verilen azami derinlik farkını belirler.

## 2. Diğer Kilit Türleri ve Binding Defect (Bağlanma Kusuru) Fiziği
- Kilit Mimarileri:
  - **Wafer (Yassı Yaprak) Kilitler**: Dolap/çekmece ve eski araçlarda kullanılır; pim yerine düz metal yapraklar içerir, mekanik direnci düşüktür.
  - **Tubular (Dairesel) Kilitler**: Sunucu kabini ve otomatlarda görülür; pimler dairesel dizilmiştir ve oyuk silindirik anahtarla itilir.
  - **Ward (Sakallı) Kilitler**: Hareketli pim yoktur; sabit iç engelleri (wards) aşabilen iskelet anahtarla açılır.
- **Binding Defect (Bağlanma Kusuru)**: İmalattaki mikronluk tolerans sapmaları yüzünden çekirdeğe hafif tork verildiğinde tüm pimler aynı anda sıkışmaz; kesme çizgisine en yakın eksen sapmalı tek pim ilk sıkışır (**Binding Pin**), diğerleri yaylı/serbest kalır. Bu tek pim hizalandığında çekirdek milimetrik dönerek pimi kesme çizgisinde tutar ve yük sıradaki pime geçer.

## 3. Denetim Yöntemleri, Güvenlik Pimleri ve Master-Key Zafiyeti
- Gerilim ve Denetim Teknikleri:
  - **Gerilim Anahtarları (Tension Wrenches)**: BOK (Bottom of Keyway) ve TOK (Top of Keyway). Aşırı tork tüm pimleri kilitler; tüy hafifliğinde gerilim mekanik geri bildirimi korur.
  - **Teknikler**: Single Pin Picking (SPP — tekil pim analizi), Raking (Snake/Bogota/City Rake), Key Bumping & Snap Guns (kinetik darbe / momentum aktarımı).
- **Güvenlik Pimleri (Security Pins)**:
  - **Spool (Makara) Pim**: Ortası daraltılmıştır; çekirdekte sahte dönüş (**False Set**) yaratır ve açmak için geri dönüş (**Counter-Rotation**) gerektirir.
  - **Serrated (Tırtıklı) Pim**: Çoklu tırtıkları sahte oturma sesi vererek raking ve SPP’yi zorlaştırır.
  - **Mushroom (Mantar) Pim**: Eğimli başlığıyla kesme çizgisinde tutulmayı güçleştirir.
- **Master-Keyed Sistem Zafiyeti**:
  - Tek kilidi hem oda anahtarının hem genel Master anahtarının açabilmesi için araya **Master Wafer** halkaları yerleştirilir. Bu ek diskler her pim yuvasında iki veya daha fazla geçerli Shear Line yaratarak tekil kilit güvenliğini düşürür ve **Master Key Decoding** riskine kapı açar.

## 4. Kilit Dışı Fiziksel Bypass, Yüksek Güvenlikli Kilitler ve Savunma
- Kilit Dışı Fiziksel Bypass Riskleri:
  - **Latch / Deadlatch Hizalaması**: Kapalı kapıda yaylı mandalın yanındaki küçük **Deadlatch** pimi mutlaka strike plate kenarına basmalıdır; deliğe düşerse ince metal/plastik şim (shim) ile kilit açılmadan mandal itilebilir.
  - **Asma Kilit (Padlock)**: Yaylı mandallı ucuz kilitler kanca kenarından şimlenebilir; çift çelik bilyalı (**Dual Ball-Bearing**) ve kapalı halkalı modeller seçilmelidir.
  - **Under-Door & REX Sensörü**: Kapı altı boşlukları iç kapı kolu çekilmesine veya içerideki **REX (Request-to-Exit)** hareket sensörünün dışarıdan tetiklenmesine yol açabilir.
- Yüksek Güvenlikli Kilit Mimarileri:
  - **Medeco (Biaxial/M3)**: Açılı bitting ile pimleri döndürerek **Sidebar** oluğunu hizalar + delinmeye karşı sertleştirilmiş çelik koruma içerir.
  - **Mul-T-Lock (Dimple / Teleskopik Pim)**: İç içe çift pimi aynı anda hizalar.
  - **Disc Detainer (Abloy)**: Yaysız dönen metal disklerden oluşur; raking ve key bumping’e karşı yüksek direnç sunar.
- Kurumsal Fiziksel Savunma Kontrol Listesi:
  1. Dışa açılan kapılara tam boy **Anti-Shim Latch Guard** ve sökülemez menteşe pimi tak.
  2. Deadlatch’in strike plate üzerine oturduğunu tüm kritik kapılarda doğrula.
  3. Kapı altı boşluğunu kapat ve REX sensör görüş açısını daralt.
  4. Kritik sunucu odalarında Master-Key kullanma; kartlı geçiş + yüksek güvenlikli kilit + kamera + zorla açma alarmını (SIEM) birleştir.`;
}

export function buildRedTeamZenkoAnalysisContent(): string {
  return `## 1. Red Teaming Nedir? Tarihçe ve Bilişsel Kör Noktalar (Micah Zenko)
- Tanım ve Amaç: Red Teaming; kurumların kendi stratejilerini, ürünlerini, varsayımlarını ve güvenlik savunmalarını "rakip veya düşman gibi düşünerek" bağımsız ve yapısal biçimde sınama disiplinidir.
- Tarihsel Evrim:
  - **Advocatus Diaboli (16. yy)**: Katolik Kilisesi’nde azizlik sürecinde karşıt argümanları üretmekle görevli resmi muhalif.
  - **Soğuk Savaş & Askerî Kökler**: ABD Ordusu, USMC ve RAND kurumlarında Blue Team (kendi planı) karşısına gerçekçi Red Team çıkarılarak nükleer ve konvansiyonel savaş planları sınandı.
  - **İstihbarat & Havacılık/Uzay**: 1973 sonrası İsrail "10. Adam" ilkesi, 11 Eylül sonrası **CIA Red Cell**, NASA Challenger/Columbia kazalarından çıkan kurumsal körlük dersleri.
- Kurumları Körleştiren Bilişsel Önyargılar:
  1. **Groupthink (Grup Düşüncesi)**: Ekip uyumunu bozmamak adına kritik itirazların bastırılması.
  2. **Confirmation Bias (Doğrulama Önyargısı)**: Yalnız kendi hipotezimizi doğrulayan kanıtları görüp aksini yok sayma.
  3. **Mirror Imaging (Ayna Görüntüleme)**: Rakibin/saldırganın da bizim kurallarımız ve mantığımızla hareket edeceğini sanma.
  4. **Normalization of Deviance (Sapmanın Normalleşmesi)**: Küçük hata ve uyarıların başlangıçta kaza üretmediği için zamanla "normal" kabul edilmesi.

## 2. Red Teaming’in Üç Ana Sütunu
1. **Simülasyonlar (Simulations / Wargames)**:
   - Çok taraflı canlı veya masa başı kriz tatbikatlarıdır.
   - *Millennium Challenge 2002 Dersi*: Red Team komutanının asimetrik iletişim/taktiklerle üstün teknolojiyi şaşırtmasının ardından tatbikat kurallarının Red Team aleyhine kısıtlanması, tatbikatların yapay olarak yumuşatılmaması gerektiğini kanıtlamıştır.
2. **Zafiyet Denetimleri (Vulnerability Probes)**:
   - Habersiz gerçek saha testleridir (TSA havaalanı kontrolleri, nükleer tesis sızma tatbikatları, fiziksel/sosyal/siber sızma testleri).
   - "Kağıt üzerindeki uyumluluk (%100 politika)" ile "gerçek operasyonel direnç" arasındaki farkı ortaya koyar.
3. **Alternatif Analiz (Alternative Analysis)**:
   - Tek bir ana varsayıma sıkışmış karar mekanizmalarını yapısal tekniklerle sarsar.

## 3. Yapısal Analiz Teknikleri (Structured Analytic Techniques)
- **Devil’s Advocacy (Şeytanın Avukatı)**: Mevcut plana yönelik resmi, kanıta dayalı karşıt tez sunumu (ekip içinde döngüsel uygulanmalıdır).
- **Team A / Team B**: İki bağımsız ekibin aynı veri setinden rekabetçi iki farklı analiz/mimari üretmesi.
- **Premortem Analizi (Gary Klein)**: Proje başlamadan "1 yıl sonra bu proje tamamen çöktü/hacklendi; nedenleri nelerdir?" sorusunu ekibin bireysel olarak yazması — grup baskısını aşar.
- **Key Assumptions Check (KAC)**: Görünmez temel varsayımları listeleyip ("API sunucusu her zaman dahili ağda kalır") her birinin çökme olasılığını sınama.
- **Analysis of Competing Hypotheses (ACH — Richards Heuer)**: Tüm hipotezleri matrise dizip doğrulayan değil **çürüten (disconfirming)** kanıtları işaretleme; en az çürütülebilen hipotez en güvenilir olanıdır.
- **Structured Analogies & What-If Analysis**: Tarihsel kriz benzetmeleri ve Düşük Olasılık / Yüksek Etki senaryoları üretme.

## 4. Red Team’ler Neden Başarısız Olur? Başarı İçin Yönetişim İlkeleri
- Başarısızlık Nedenleri: Bağımsızlık eksikliği (test edilen birime raporlama), üst yönetim koruması olmaması, uzun süre aynı ekipte kalarak kurumsal körlüğe kapılma ve bulguların düzeltilip düzeltilmediğinin takip edilmemesi.
- Başarı İlkeleri:
  1. Net **Charter & Rules of Engagement (Kapsam, Kill-Switch, White Cell)**.
  2. Üst düzey sponsorluk ve örgütsel bağımsızlık.
  3. "Bakın sizi nasıl yakaladık (Gotcha!)" tavrı yerine Blue Team ile ortak kök neden iyileştirme (Purple Team iş birliği).
  4. Eyleme geçirilebilir öncelikli mühendislik tavsiyeleri ve belirli gün sonunda zorunlu **Retest (Doğrulama Testi)**.`;
}

export function buildSocialMediaAccountDefenseContent(): string {
  return `## 1. Sosyal Medya Hesaplarına Yönelik Ana Tehdit Vektörleri (Savunma Farkındalığı)
- **Kimlik Avı (Phishing)**: Sahte güvenlik uyarıları ("Hesabınız 24 saat içinde kapatılacak") ile kullanıcıyı platformun birebir kopyalanmış sahte giriş sayfasına yönlendirip kimlik bilgisi toplama.
- **Tabnapping**: Açık bırakılan bir arka plan tarayıcı sekmesinin JavaScript ile sessizce sahte sosyal medya oturum zaman aşımı giriş ekranına dönüştürülmesi.
- **Oturum Ele Geçirme (Session Hijacking) & MitM**: Şifresiz veya saldırgan kontrolündeki herkese açık Wi-Fi ağlarında tarayıcı oturum çerezlerinin dinlenmesi (HTTPS/HSTS ve ` + '`HttpOnly; Secure`' + ` çerez bayrakları olmadan oluşan risk).
- **Keylogger ve Bilgi Çalan Zararlı Yazılımlar (Infostealers)**: Güvenilir olmayan kaynaklardan indirilen korsan yazılımlar veya zararlı e-posta ekleri üzerinden klavye vuruşları ile tarayıcıdaki kayıtlı parolaların sızdırılması.
- **Parola Tekrar Kullanımı (Credential Stuffing)**: Başka bir siteden sızan e-posta/parola ikilisinin sosyal medya hesaplarında otomatik denenmesi.
- **Üçüncü Taraf Uygulama Yetkisi (OAuth App Abuse)**: Sahte oyun, test veya analiz uygulamalarına verilen kontrolsüz API/hesap erişim izinleri.

## 2. Çekirdek Savunma Katmanı (Tüm Platformlar İçin Ortak Standartlar)
1. **Parola Yöneticisi & Benzersiz Parola**: Her sosyal medya ve e-posta hesabında en az 16 karakterlik tamamen farklı, rastgele parola kullan.
2. **Güçlü 2FA (TOTP / Passkey / FIDO2)**: SMS doğrulaması SIM Swap ve SS7 riskleri taşıdığından mümkün olan her yerde Authenticator uygulaması veya alan adını kriptografik doğrulayan Passkey/donanım anahtarı kullan.
3. **Kurtarma E-postası & Telefon Hijyeni**: Hesabın bağlı olduğu birincil e-posta hesabını (Gmail/Outlook vb.) mutlaka 2FA ile kilitle; eski/kullanılmayan ikincil e-posta ve telefon numaralarını profilden kaldır.
4. **Ağ ve Cihaz Hijyeni**: Herkese açık Wi-Fi ağlarında tarayıcı/uygulama kullanırken HTTPS zorunluluğu + güvenilir VPN tercih et; işletim sistemi ve tarayıcı yamalarını geciktirme.

## 3. Platform Bazlı Sertleştirme Kontrol Listeleri (WhatsApp, Facebook, Instagram, X)
- **WhatsApp Güvenliği**:
  - Sohbetler Signal Protokolü ile uçtan uca şifrelidir (E2EE); ancak hesap fiziksel/SMS üzerinden hedeflenebilir.
  - *Ayarlar > Hesap > İki Adımlı Doğrulama* menüsünden mutlaka **6 haneli gizli PIN** ve kurtarma e-postası ekle (SIM Swap veya SMS kodu sızsa bile PIN olmadan hesap açılamaz).
  - *Bağlı Cihazlar (Linked Devices)* ekranını düzenli denetleyip tanımadığın WhatsApp Web / Masaüstü QR oturumlarını hemen kapat; *Güvenlik Bildirimlerini Göster* ayarını aç.
- **Facebook & Instagram (Meta Hesaplar Merkezi)**:
  - *Şifre ve Güvenlik > İki Faktörlü Kimlik Doğrulama* bölümünde SMS yerine **Kimlik Doğrulama Uygulaması (TOTP)** veya Güvenlik Anahtarı seç.
  - *Giriş Yaptığın Yerler* listesinde yabancı cihazları sonlandır ve **Giriş Uyarıları**’nı etkinleştir.
  - *Uygulamalar ve Web Siteleri* menüsünde eski/gereksiz üçüncü taraf bağlantılarının yetkilerini iptal et.
- **Twitter / X Güvenliği**:
  - Authenticator App veya Donanım Güvenlik Anahtarı tabanlı 2FA kullan.
  - *Ek Güvenlik > Parola Sıfırlama Koruması (Password Reset Protect)* ayarını açarak e-posta/telefon doğrulamasını zorunlu kıl.
  - *Bağlı Uygulamalar ve Oturumlar* listesini periyodik olarak temizle.
- **GSM / Operatör Katmanı**: Operatör müşteri hizmetlerinden **SIM Kilidi (Port-Out / SIM Swap Freeze)** talep et ve sesli mesaj kutusu (voicemail) varsayılan şifresini mutlaka değiştir.`;
}
