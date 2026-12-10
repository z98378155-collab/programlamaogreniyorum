import type { CyberModuleExtended } from './types';

export const PHYSICAL_ZENKO_SOCIAL_EXTENDED: Record<string, CyberModuleExtended> = {
  'phys-01-pin-tumbler-anatomisi': {
    analogyTitle: 'Bölünmüş İki Parçalı Yaylı Çivilerin Tam Aynı Çizgide Hizalanması (Shear Line)',
    analogyText:
      'Klasik bir silindir kapı kilidinin içinde yukarıdan aşağıya doğru birbirine bastırılmış 5–6 çift küçük metal pim durur (`Driver Pin` + `Key Pin`). Doğru anahtarı soktuğunuzda her çiftin ayrım çizgisi tam silindirin dönme sınırına (`Shear Line`) oturur ve kilit serbestçe döner.',
    whyItMatters:
      'Fiziksel sızma testi sunucu odası kapılarıyla başlar; kilitlerin iç mekaniğini bilmek yüksek güvenlikli kilit seçmenin ve fiziksel sınamanın temelidir.',
    page1DeepTheory: [
      'En yaygın kapı kilitleri **Pin Tumbler (Pimli Silindir)** mekanizmasına dayanır: Sabit dış gövde (**Bible/Shell**), dönen iç silindir (**Plug**), yaylar (**Springs**), üstteki sürücü pimleri (**Driver Pins**) ve alttaki anahtar pimleri (**Key Pins**). Kapalı durumda sürücü pimleri kesme çizgisini (Shear Line) keserek iç silindirin dönmesini mekanik olarak bloke eder.',
      'Fiziksel güvenlikte **Key Bitting** (anahtar diş derinliği kodları) kritik bir gizlilik bilgisidir: Yüksek güvenlikli binaların kapı anahtarlarının net bir fotoğrafının çekilmesi veya masada açık bırakılması, 3D yazıcı ya da anahtar kesim kodu çözümüyle kopyalanmasına yol açabilir.',
      'Fiziksel sızma testinde (Lock Bypass & Audit) etik kural kesindir: Asla kullanılmakta olan canlı bir kilide veya izin belgeniz olmayan bir kapıya müdahale edilmez; tüm mekanik çalışma yalnız **kendinize ait eğitim/şeffaf kilitler** ve yazılı yetki kapsamındaki denetim kapıları üzerinde yapılır.',
    ],
    page1SystemFlowSteps: [
      'Mekanik yapı incelemesi: Kapı kilidindeki pim sayısı, anahtar kanalı profili (Keyway) ve fiziksel kapı boşlukları envanterlenir.',
      'Shear Line (Kesme Çizgisi) dengesi: Her bir pim yuvasındaki üst ve alt pim birleşim noktasının dönme sınırıyla hizalanma mekaniği analiz edilir.',
      'Fiziksel kilit iyileştirmesi: Kritik sunucu/sistem odası kapıları güvenlik pimli, kartlı + biyometrik çok faktörlü kilitlere geçirilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Plug & Bible (Shell)',
        mechanismOrCommand: 'İç Silindir vs Dış Gövde',
        howItWorksPlain: 'Anahtarın girdiği dönen silindir parçası Plug, onu saran ve yayları barındıran sabit dış kasa ise Bible’dır.',
        defenseOrWarningNote: 'Dar koridorlu (Paracentric) keyway profilleri mekanik müdahaleyi zorlaştırır.',
      },
      {
        term: 'Driver Pin & Key Pin',
        mechanismOrCommand: 'Çift Pim Mimarisi',
        howItWorksPlain: 'Yayın ittiği üst pim (Driver) ile anahtar dişine temas eden alt pimin (Key) toplam boyu her odacıkta farklı kombinasyon yaratır.',
        defenseOrWarningNote: 'Standart düz silindir pimleri yerine Spool/Serrated güvenlik pimleri tercih edilmelidir.',
      },
      {
        term: 'Shear Line (Kesme Çizgisi)',
        mechanismOrCommand: 'Plug–Bible Ayrım Yüzeyi',
        howItWorksPlain: 'Tüm sürücü ve anahtar pimlerinin arasındaki ayrım noktasının silindir dönüşüne izin verdiği hayali sınırdır.',
        defenseOrWarningNote: 'Her pimin kesme çizgisi yüksek hassasiyetle işlenmelidir.',
      },
      {
        term: 'Key Bitting Gizliliği',
        mechanismOrCommand: 'Anahtar Fotoğrafı Riski',
        howItWorksPlain: 'Anahtarın üzerindeki diş derinliklerinden oluşan mekanik şifredir; tek bir yüksek çözünürlüklü fotoğraftan kopyalanabilir.',
        defenseOrWarningNote: 'Personel kartları ve kritik sunucu anahtarları masada açık veya sosyal medya fotoğrafında bırakılmamalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Masaüstünde Bırakılan Anahtarın Fotoğraflanması & Zayıf Düz Pimli Kilit',
      explanation:
        'Bir sistem odası anahtarı ortak alanda açık bırakıldığında akıllı telefonla çekilen tek fotoğraftan bitting kodu hesaplanıp anahtar kesilebilir; düz pimli ucuz kilitler ise ek koruma sunmaz.',
      exampleScenario:
        'Sunucu kabinetinde yalnız standart tek sıralı ucuz bir kam/pin kilidi kullanılması nedeniyle bakım kapısının korumasız kalması.',
    },
    page2DefenseArchitecture: {
      title: 'Çok Faktörlü Kapı Erişimi (Kart + PIN/Biyometri) + Yüksek Güvenlik Silindiri',
      explanation:
        'Kritik odalar yalnız mekanik anahtarla değil kriptografik erişim kartı + PIN + kamera kaydı ile korunur; mekanik acil anahtarları mühürlü kasada tutulur.',
      mitigationSummary:
        'DESFire kart + PIN kapı kilidi + güvenlik pimli silindir + anahtar fotoğraf gizliliği.',
    },
    page2HardeningChecklist: [
      'Sunucu ve ağ dolaplarını standart ucuz silindirler yerine güvenlik pimli ve yüksek güvenlikli kilitlerle değiştir.',
      'Kritik kapı anahtarlarının fotoğrafının çekilmemesi ve boyun askısında açık taşınmaması için kural koy.',
      'Sistem odası girişlerinde mekanik kilide ek olarak **Erişim Kartı + Biyometri/PIN + Kapı Sensörü** (Tailgating alarmı) uygula.',
      'Tüm fiziksel denetimleri yalnızca yazılı sözleşme (RoE) ve kapı sahibinin refakatinde gerçekleştir.',
    ],
    page3TerminalSummary:
      'Bu fiziksel güvenlik envanter ve anahtar kontrol adımları sunucu odası kilit standartlarını, bitting gizlilik kontrolünü ve kapı erişim log denetimini özetler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Pin Tumbler kilitte kapının kapalı kalmasını sağlayan fiziksel mekanizma tam olarak nedir?',
        answer:
          'Doğru anahtar yokken yayların ittiği üst `Driver Pin`’lerin silindir sınırını (Shear Line) geçerek içteki dönen `Plug` parçasının içine sarkması ve dönüşü mekanik olarak kilitlemesidir.',
      },
      {
        question: 'Kritik sunucu odası anahtarlarını masa üzerinde veya sosyal medya fotoğraflarında göstermek neden tehlikelidir?',
        answer:
          'Anahtarın profili ve diş derinlikleri (`Key Bitting`) fotoğraftan optik olarak ölçülüp birebir çalışan fiziksel kopyasının üretilmesine imkân verir.',
      },
    ],
  },
  'phys-02-diger-kilitler-baglanma': {
    analogyTitle: 'Üretimdeki Milyonda Bir Hatanın (“Binding Defect”) Her Kilitte Sırayı Ele Vermesi',
    analogyText:
      'Matematikte aynı hizada açıldığı sanılan beş metal delik, gerçek fabrikada mikron düzeyinde kusursuz aynı merkezde delinemez. Bu minicik eksen kayması yüzünden silindire hafif dönme kuvveti (`Tension`) verildiğinde pimlerin hepsi birden değil, **önce tek biri sıkışır (Binding Pin)**.',
    whyItMatters:
      'Farklı kilit mimarilerini (Wafer, Tubular, Ward) ve üretim toleransı kusurunu bilmek fiziksel güvenlik ürünleri satın alırken gerçek dayanıklı kilitleri seçmenizi sağlar.',
    page1DeepTheory: [
      'Pin Tumbler dışında sahada üç yaygın mekanik mimari daha bulunur: Dosya dolapları ve eski otomotivlerde görülen yaylı düz plakalı **Wafer (Disk/Yaprak) Kilitler**; otomat, eski bisiklet kilidi ve asansör panellerinde dairesel dizilmiş **Tubular (Boru Tipi) Kilitler** ve iç engellere göre yalnız belirli iskelet anahtarı geçiren ilkel **Warded Kilitler**.',
      'Mekanik kilitlemenin evrensel fizik gerçeği **İmalat Toleransı Kusurudur (Binding Defect)**: Silindire hafif bir burulma kuvveti uygulandığında ideal dünyada tüm pimlerin aynı anda sürtünmesi gerekir; ancak gerçek üretimde pim yuvaları mikron farklarla kaçık olduğu için her seferinde en dışarıda/dar kalan **tek bir pim (Binding Pin)** önce yük taşır.',
      'Savunma mühendisliğinde düşük toleranslı ucuz kilitler ve Warded/basit Wafer kabinet kilitleri asla veri merkezi veya kasa koruması için kullanılmaz; yüksek hassasiyetli CNC işçilikli, çok eksenli (Multiaxial) pimli ve yan çubuklu (**Sidebar**) kilitler seçilir.',
    ],
    page1SystemFlowSteps: [
      'Kilit mimarisi sınıflandırma: Kabinet, asansör, otomotiv veya dış kapıdaki kilidin Pin, Wafer, Tubular veya Warded türü belirlenir.',
      'Tolerans & Sidebar analizi: Basit tek eksenli sürtünmeye dayalı zayıf kilitler ile Sidebar/manyetik ek kilitli profesyonel modeller ayrılır.',
      'Donanım yükseltme: Kritik bilişim kabinetlerindeki basit Wafer kilitler yüksek güvenlikli elektromekanik veya Sidebar’lı kilitlerle değiştirilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Wafer (Yaprak) Kilit',
        mechanismOrCommand: 'Sunucu Kabineti & Çekmece Kilidi',
        howItWorksPlain: 'Pim yerine ortası delikli düz metal plakaların kullanıldığı ucuz ve geniş toleranslı kilit mekanizmasıdır.',
        defenseOrWarningNote: 'Tek başına hiçbir kritik sunucu rafı (Rack) ucuz Wafer kilide emanet edilmemelidir.',
      },
      {
        term: 'Tubular Kilit',
        mechanismOrCommand: 'Dairesel Pim Dizilimi',
        howItWorksPlain: 'Pimlerin düz çizgi yerine dairesel halka şeklinde yerleştiği, otomat ve kiosk panellerinde sık görülen kilittir.',
        defenseOrWarningNote: 'Kiosk ve POS cihazlarında sadece Tubular kilide güvenilmemeli, alarm switchi eklenmelidir.',
      },
      {
        term: 'Warded Kilit',
        mechanismOrCommand: 'Sabit İç Çıkıntılı İlkel Kilit',
        howItWorksPlain: 'İçindeki sabit metal bölmelere çarpmayan herhangi bir iskelet anahtarla açılabilen eski mekanizmadır.',
        defenseOrWarningNote: 'Günümüzde fiziksel güvenlik amacıyla kullanılmamalıdır.',
      },
      {
        term: 'Binding Defect (Sıkışma Sırası)',
        mechanismOrCommand: 'İmalat Toleransı Fiziği',
        howItWorksPlain: 'Delik hizalamasındaki mikroskobik fark nedeniyle burulma altında pimlerin sırayla tek tek sıkışmasıdır.',
        defenseOrWarningNote: 'Sıkı üretim toleransı ve yan çubuk (Sidebar) mekanizması bu etkiyi ciddi ölçüde azaltır.',
      },
    ],
    page2AttackVector: {
      title: 'Milyonluk Sunucu Rafını 2 Dolarlık Ortak Anahtarlı Wafer Kilide Emanet Etmek',
      explanation:
        'Veri merkezlerinde bile birçok sunucu kabineti fabrikadan tüm dünyada aynı olan tek tip CH751 Wafer kilidiyle gelir; aynı model anahtar tüm kabinetleri açar.',
      exampleScenario:
        'Ortak veri merkezi kafesinde sunucu rafının ön kapısındaki standart fabrika Wafer kilidinin başka müşterinin ortak anahtarıyla açılması.',
    },
    page2DefenseArchitecture: {
      title: 'Sidebar / Disk Detainer Kilitleme + Kişiye Özel Kabinet + Kapı Tamper Sensörü',
      explanation:
        'Varsayılan fabrika kabinet kilitleri daha ilk gün değiştirilir, yüksek toleranslı Sidebar veya Disk Detainer kilitler takılır ve kapı açılışları SIEM’e alarm gönderir.',
      mitigationSummary:
        'Fabrika CH751 kilidini değiştirme + Disk Detainer/Sidebar + kapı tamper sensörü.',
    },
    page2HardeningChecklist: [
      'Yeni alınan tüm sunucu kabineti ve ağ dolaplarındaki varsayılan ortak fabrika (`CH751` vb.) Wafer kilitlerini hemen değiştir.',
      'Kritik ekipman muhafazalarında Warded ve basit Wafer yerine **Disk Detainer** veya **Sidebar** mekanizmalı kilitler kullan.',
      'Kiosk, ATM ve ağ rafı kapaklarına açıldığında merkeze uyarı atan fiziksel **Tamper (Kapak Açılma) Anahtarı** bağla.',
      'Kilit seçiminde fiyat değil **UL 437 / EN 1303** yüksek güvenlik sertifikasını şart koş.',
    ],
    page3TerminalSummary:
      'Bu fiziksel donanım kontrol listesi kabinet kilit envanterini doğrulamayı ve tamper sensör olaylarının sistem loguna yansımasını sınamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: '“Binding Defect” (Bağlanma Kusuru) kilit mühendisliğinde neden kaçınılmaz olarak ortaya çıkar?',
        answer:
          'Hiçbir seri üretim makinesi pim yuvalarını sıfır mikron hatayla tamamen aynı eksende delemez; bu minik kaçıklık silindir hafif döndürüldüğünde pimlerin hep birden değil sırayla tek tek takılmasına yol açar.',
      },
      {
        question: 'Sunucu kabinetleri satın alındığında neden üzerindeki varsayılan kilidi mutlaka değiştirmek gerekir?',
        answer:
          'Çünkü üreticilerin çoğu tüm müşterilere aynı ortak seri anahtar kodunu (`CH751` veya `EK333`) gönderir; dışarıdan birinin elinde aynı anahtardan zaten bulunma ihtimali çok yüksektir.',
      },
    ],
  },
  'phys-03-teknikler-guvenlik-pimleri': {
    analogyTitle: 'Sahte Duraklama Noktası Koyan Tırtıklı ve Mantar Pimlerle Yanıltıcı Tuzak Kurmak',
    analogyText:
      'Düz pimli bir kilidi sınamak düz koridorda yürümek gibidir. Kilidin içine **Mantar (Spool)** veya **Tırtıklı (Serrated)** güvenlik pimleri konduğunda silindir kesme çizgisine gelmeden “sahte oturma (False Set)” verir ve mekanizmayı kilitler; ayrıca **Master-Key** sistemleri ise tek kilitte ikinci bir zayıf ayrım çizgisi ekleyerek güvenliği düşürebilir.',
    whyItMatters:
      'Fiziksel denetimde kullanılan standart teknikleri tanımak, neden Spool/Serrated güvenlik pimlerinin şart olduğunu ve Master-Key hiyerarşisinin gizli riskini anlamayı sağlar.',
    page1DeepTheory: [
      'Fiziksel kilit denetiminde üç temel değerlendirme yaklaşımı bilinir: Tek tek pim hassasiyeti (`SPP` mantığı), toplu pim yoklaması (`Raking` / `Bumping` direnci) ve bu yöntemlere karşı kilit üreticilerinin geliştirdiği **Güvenlik Pimleri (Security Pins)**. **Spool (Makaralı) Pim** ortası ince bellidir; kesme çizgisinde takılıp silindirin hafif dönmesine (**False Set**) yol açarak sahte açılma hissi verir.',
      '**Serrated (Tırtıklı) Pim** üzerinde çok sayıda ince diş taşır ve her milimetre harekette sahte kesme çizgisine takılır. **Mushroom** ve **T-Pin** tasarımları da benzer direnç katar.',
      '**Master-Key Zafiyeti**: Büyük kampüs veya otellerde hem her oda anahtarı hem yöneticinin tek **Master Key** anahtarı aynı kapıyı açsın diye pimin ortasına üçüncü bir küçük disk (**Master Wafer**) konur. Bu ek disk her odacıkta iki ayrı geçerli `Shear Line` yarattığı için kilidin açılma kombinasyon direncini matematiksel olarak düşürür ve bir oda anahtarından tüm binanın Master anahtarı hesaplanabilir (Rights Amplification).',
    ],
    page1SystemFlowSteps: [
      'Güvenlik pimi analizi: Kilidin içinde düz pim yerine Spool, Serrated veya Mushroom güvenlik pimleri bulunup bulunmadığı kontrol edilir.',
      'Master-Key risk değerlendirmesi: Birleşik Master-Key sisteminde oda anahtarlarından üst anahtarın türetilme riski gözden geçirilir.',
      'Elektronik veya ayrık kilit çözümü: Yüksek gizlilik gerektiren odalar Master-Key hiyerarşisinden çıkarılıp bağımsız anahtara veya kartlı erişime alınır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Spool (Makaralı) Pim',
        mechanismOrCommand: 'False Set Direnci',
        howItWorksPlain: 'Ortası daraltılmış kum saati biçimli üst pimdir; silindir hafif dönerken kenara sıkışıp mekanik kilitleme direnci üretir.',
        defenseOrWarningNote: 'Kaliteli her kapı silindirinde birden fazla Spool ve Serrated pim bulunmalıdır.',
      },
      {
        term: 'Serrated (Tırtıklı) Pim',
        mechanismOrCommand: 'Çoklu Sahte Kesme Çizgisi',
        howItWorksPlain: 'Üzerindeki ince yatay oluklar sayesinde pim hareket ettiğinde gerçek kesme çizgisi sanılan onlarca sahte duraklama noktası yaratır.',
        defenseOrWarningNote: 'Bumping ve Raking saldırılarına karşı yüksek direnç sunar.',
      },
      {
        term: 'Master-Key & Master Wafer',
        mechanismOrCommand: 'Çift Shear Line Zaafı',
        howItWorksPlain: 'Aynı odacıkta hem kullanıcı hem yönetici anahtarı için iki ayrı ayrım çizgisi yaratan küçük ek ara puldur.',
        defenseOrWarningNote: 'Hassas BT ve finans odaları asla genel bina temizlik/kat Master-Key ağacına dahil edilmemelidir.',
      },
      {
        term: 'Bump Key Direnci',
        mechanismOrCommand: 'Anti-Bump Pimler & Kenar Çubuk',
        howItWorksPlain: 'Darbe enerjisiyle tüm düz pimlerin zıplamasını engelleyen farklı yay sertliği ve yan çubuk tasarımlarıdır.',
        defenseOrWarningNote: 'Anti-bump sertifikalı silindir seçimi zorunlu kılınmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'BT Sistem Odasının Genel Bina Master-Key Ağacına Dahil Edilmesi',
      explanation:
        'Bir ofis katındaki sıradan bir depo kilidi ve veri merkezi kilidi aynı Master-Key ağacındaysa, ele geçirilen sıradan bir oda anahtarı analiz edilerek üst Master anahtar diş kodu çıkarılabilir.',
      exampleScenario:
        'Temizlik veya stajyer oda anahtarındaki bitting kodunun diğer kilit toleranslarıyla birleştirilip bina geneli Master-Key kodunun tahmin edilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Master-Key Dışı İzole Sunucu Odası + Spool/Serrated + Anti-Bump Silindir',
      explanation:
        'Kritik alanlarda Master-Wafer kullanılmaz; güvenlik pimli, anti-bump özellikli ve yalnızca yetkili ekibin eriştiği ayrı kilit + elektronik erişim kontrolü kurulur.',
      mitigationSummary:
        'Sunucu odası Master-Key’den ayırma + Spool/Serrated pim + Anti-Bump silindir.',
    },
    page2HardeningChecklist: [
      'BT, finans ve güvenlik odalarının kapı kilitlerini bina geneli mekanik Master-Key sisteminden tamamen çıkar.',
      'Kapı silindirlerinde en az Spool + Serrated güvenlik pimi ve Anti-Bump koruması bulunan marka/model seç.',
      'Eski çalışan veya yüklenici ayrıldığında mekanik anahtar riskini bitirmek için silindiri değiştir veya elektronik kartı iptal et.',
      'Master-Key kullanım zorunluluğu varsa mekanik wafer yerine yetkileri anlık yönetilebilen elektronik akıllı silindir tercih et.',
    ],
    page3TerminalSummary:
      'Bu denetim adımları fiziksel bina erişim hiyerarşisinde Master-Key bağımlılıklarını haritalamayı ve elektronik erişim kontrol kurallarını sınamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Mekanik bir kilitte Master-Key özelliği eklemek güvenliği neden zayıflatır?',
        answer:
          'Her pim yuvasına eklenen `Master Wafer` pulu yüzünden kilit artık 1 yerine 2 farklı pozisyonda açılabilir hâle gelir; ayrıca düşük seviyeli bir oda anahtarından Master anahtarın diş kodları parça parça çözülebilir.',
      },
      {
        question: 'Spool ve Serrated güvenlik pimleri kilit güvenliğini nasıl artırır?',
        answer:
          'Gerçek kesme çizgisine ulaşmadan önce silindiri sahte kilitlenme (False Set) veya tırtık takılmalarına düşürerek standart kolay açılma ve darbe (Bumping) tekniklerini başarısızlığa uğratır.',
      },
    ],
  },
  'phys-04-bypass-yuksek-guvenlik-savunma': {
    analogyTitle: 'Çelik Asma Kilidi Kırmak Yerine Kapı Mandalı Boşluğundan Geçmek (Bypass)',
    analogyText:
      'Kapıya 5000 liralık en iyi silindiri taksanız da kapının dili ile kasa arasında geniş bir boşluk varsa ya da içerideki hareket sensörü (`REX`) kapı altından uzanan sıcak hava/kâğıtla tetiklenebiliyorsa, saldırgan kilide hiç dokunmadan **Bypass** eder.',
    whyItMatters:
      'Fiziksel savunmada en zayıf nokta çoğunlukla kilidin kendisi değil kapının montajı (`Latch`, `REX` sensörü, menteşe pimi, boşluklar) olur.',
    page1DeepTheory: [
      '**Kilit Dışı Fiziksel Bypass Vektörleri**: (1) **Kapı Dili (Latch) & Kilit Koruma Plakası Eksikliği**: Kapı çekildiğinde kendiliğinden oturan eğimli dilin karşısında koruma plakası (Latch Guard) yoksa kredi kartı veya bükülü tel ile dil itilebilir (Ölü Sürgü — `Deadbolt` / `Deadlatch` mutlaka çalışıyor olmalıdır). (2) **REX (Request-to-Exit) Sensörü Suistimali**: Manyetik kilitli ofis kapılarında içeriden çıkanları algılayan kızılötesi/hareket sensörü kapı altındaki boşluktan uzatılan sprey veya kâğıtla tetiklenirse kapı kendiliğinden açılır.',
      '(3) **Asma Kilit (Padlock) Zafiyetleri**: Şifreli tekerlekli asma kilitlerde çentik hissi veya yaylı sürgü boşluğu (`Shim`) açıkları görülür; dışa dönük menteşe pimleri ise çıkarılabilir.',
      '**Yüksek Güvenlikli Kilitler ve Derinlemesine Fiziksel Savunma**: Biçki ve delmeye dirençli sertleştirilmiş çelik pimli **Medeco, Abloy Protec2, Mul-T-Lock** sınıfı kilitler, doğru ayarlanmış `Deadlatch` karşılığı, kapı altı süpürgeleri/eşikleri, güvenlik camı filmi ve çoklu algılama (Kart + PIN + Kamera + Kapı Kontağı) gerçek fiziksel savunmayı kurar.',
    ],
    page1SystemFlowSteps: [
      'Kapı ve çevre denetimi: Kapının kilidi kadar menteşeleri, Deadlatch pimi, kilit koruma plakası, kapı altı boşluğu ve REX sensör görüş açısı incelenir.',
      'Montaj hatası giderme: Kilit karşılığı (Strike Plate) ayarlanarak Deadlatch’in gerçekten kilitlendiği ve kapı altından erişim olmadığı doğrulanır.',
      'Çok katmanlı fiziksel kalkan: Yüksek güvenlikli kilit (Abloy/Medeco vb.) + kapı tamper alarmı + dar açılı REX sensörü kurulur.',
    ],
    page2GlossaryRows: [
      {
        term: 'Deadlatch (Ölü Mandal Pimi)',
        mechanismOrCommand: 'Kapı Dili Yanındaki Küçük Pim',
        howItWorksPlain: 'Kapı kapandığında çerçeve plakasına basılı kalarak ana eğimli kapı dilinin dışarıdan kartla itilmesini mekanik olarak kilitleyen pimdir.',
        defenseOrWarningNote: 'Karşılık plakası yanlış kesilmişse Deadlatch içeri düşer ve koruma tamamen devre dışı kalır.',
      },
      {
        term: 'REX (Request-to-Exit) Sensörü',
        mechanismOrCommand: 'Dar Görüş Açısı + Mekanik Kol',
        howItWorksPlain: 'Manyetik kilitli kapılarda içeriden yaklaşan kişiyi görüp elektrik akımını kesen kızılötesi/PIR çıkış sensörüdür.',
        defenseOrWarningNote: 'Görüş açısı kapı altı veya cam boşluğundan tetiklenemeyecek şekilde daraltılmalı veya fiziksel buton kullanılmalıdır.',
      },
      {
        term: 'Latch Guard & Güvenlik Menteşesi',
        mechanismOrCommand: 'Metal Koruma Çıtası',
        howItWorksPlain: 'Dışarı açılan kapılarda dil aralığını kapatan çelik koruma şeridi ve yerinden çıkarılamayan sabit menteşe pimidir.',
        defenseOrWarningNote: 'Dışa açılan tüm sistem odası kapılarında zorunludur.',
      },
      {
        term: 'Yüksek Güvenlikli Kilitler',
        mechanismOrCommand: 'Abloy Protec2 · Medeco · EN 1303',
        howItWorksPlain: 'Dönen disk veya açılı pim + sertleştirilmiş delinmez çelik ve patentli kopyalanamaz anahtar profili kullanan profesyonel kilitlerdir.',
        defenseOrWarningNote: 'Tek başına kilide güvenilmemeli, elektronik erişimle birleştirilmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'Yanlış Ayarlı Deadlatch & Kapı Altı Boşluğundan REX Tetiklemesi',
      explanation:
        'Çok pahalı elektronik kartlı geçiş kurulan bir kapıda montaj ekibi REX sensörünü kapının tam üstüne geniş açıyla bakacak şekilde takarsa, dışarıdan kapının altındaki 2 cm boşluktan uzatılan nesne kapıyı otomatik açar.',
      exampleScenario:
        'Bir ofis kapısında Deadlatch piminin karşılık deliğinin içine düşmesi nedeniyle güvenlik kapısının dışarıdan basit bir plastik şeritle açılması.',
    },
    page2DefenseArchitecture: {
      title: 'Doğru Deadlatch + Latch Guard + Daraltılmış REX/Acil Çıkış + Kapı Alarmı',
      explanation:
        'Tüm kapılarda mekanik koruma plakası ve eşik kapaması uygulanır; REX sensörleri yalnız içeriden basılan buton veya dar iç koridor açısına kilitlenir.',
      mitigationSummary:
        'Çalışan Deadlatch + Latch Guard + dar açılı/butonlu REX + kapı kontak alarmı.',
    },
    page2HardeningChecklist: [
      'Kurumdaki tüm kritik kapılarda **Deadlatch** piminin kapı kapalıyken deliğe düşmediğini, basılı kalıp dili kilitlediğini tek tek kontrol et.',
      'Dışarıya doğru açılan tüm kritik kapılara çelik **Latch Guard** plakası ve çıkarılamaz güvenlik menteşesi tak.',
      'Manyetik kilitli kapılarda kapı altını kapat (süpürgelik/eşik) ve **REX** sensör açısını dışarıdan tetiklenemeyecek şekilde daralt veya el sensörü/buton kullan.',
      'Asma kilit gereken kafeslerde örtülü gövdeli (**Shrouded Shackle**) ve **Shielded/Ball-Bearing** kilitler tercih et.',
    ],
    page3TerminalSummary:
      'Bu fiziksel güvenlik denetim matrisi her kapı noktası için mekanik boşluk, Deadlatch, REX sensörü ve erişim kaydı kontrollerini tek yapıda doğrular.',
    page3ExamAndInterviewQA: [
      {
        question: 'Manyetik kilitli bir ofis kapısında `REX` (Request-to-Exit) sensörü neden dışarıdan istismar edilebilir?',
        answer:
          'Sensörün algılama konisi kapının altındaki veya iki cam kanat arasındaki boşluğa kadar ulaşıyorsa, dışarıdan uzatılan bir nesne veya hava/ısı akımı sensörü içeriden biri çıkıyormuş gibi tetikleyerek mıknatıs kilidini anında açar.',
      },
      {
        question: '“Deadlatch” piminin düzgün çalışması için montajda neye dikkat edilmelidir?',
        answer:
          'Kapı çerçevesindeki karşılık deliğinin (Strike Plate) yalnızca ana büyük dili içeri alacak boyutta olması, yanındaki küçük Deadlatch piminin ise metal plakaya basılı kalarak dışarıda beklemesi gerekir.',
      },
    ],
  },
  'phys-05-zenko-tarih-onyargilar': {
    analogyTitle: 'Bütün Kurulun Aynı Fikre Baş Salladığı Masada Yanlış Kararı İlk Günden Yakalamak',
    analogyText:
      'Micah Zenko’nun *Red Team* eserinde anlattığı gibi tarihteki en büyük kurumsal ve stratejik felaketler bilgi eksikliğinden değil; herkesin aynı iyimser varsayıma inandığı **Grup Düşüncesi (Groupthink)** ve “şimdiye kadar sorun çıkmadı” diyen **Bilişsel Önyargılardan** doğar.',
    whyItMatters:
      'Kurumsal siber ve operasyonel güvenliğin en büyük düşmanı yazılımdaki hata değil, “bize bir şey olmaz” veya “liderimizin planı kusursuzdur” diyen psikolojik körlüktür.',
    page1DeepTheory: [
      'Micah Zenko’nun çalışmalarında modern kurumsal Red Teaming yalnızca siber saldırı simülasyonu değil; karar alma süreçlerindeki kör noktaları ortaya çıkaran bağımsız bir **eleştirel düşünce mekanizmasıdır**. Kökleri askeri harp oyunları ve istihbarat analizine uzanır.',
      'Kurumları felakete sürükleyen üç temel bilişsel tuzak vardır: **Grup Düşüncesi (Groupthink)** ekipte uyum bozulmasın diye kimsenin “bu mimaride kritik açık var” diyememesi; **Doğrulama Önyargısı (Confirmation Bias)** yalnız kendi tasarımımızın güvenli olduğunu destekleyen kanıtları arayıp aksi uyarıları görmezden gelme; ve **Normalcy Bias (Normallik Önyargısı)** “20 yıldır saldırı almadık, bundan sonra da almayız” rahatlığı.',
      'Gerçek bir kurumsal Red Team, bu psikolojik duvarları kırabilmek için karar vericilerden hiyerarşik olarak bağımsız olmalı ve tartışmalı kararlarda kasıtlı olarak “bu sistem nasıl başarısız olur?” sorusunu sormalıdır.',
    ],
    page1SystemFlowSteps: [
      'Önyargı teşhisi: Proje karar toplantılarında yalnız başarı senaryosunun değil en kötü başarısızlık senaryosunun da konuşulup konuşulmadığı ölçülür.',
      'Bağımsız meydan okuma: Ürünü geliştiren ekipten tamamen ayrı bir ekip varsayımları veriyle sorgular.',
      'Önleyici düzeltme: Lansman veya büyük yatırım öncesi yakalanan kör noktalar henüz maliyet küçükken düzeltilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Groupthink (Grup Düşüncesi)',
        mechanismOrCommand: 'Sahte Fikir Birliği Tuzağı',
        howItWorksPlain: 'Ekip içi uyumu korumak adına üyelerin tehlikeli riskleri ve muhalif teknik çekinceleri dile getirmekten çekinmesidir.',
        defenseOrWarningNote: 'Toplantılarda anonim risk oylaması ve resmi muhalefet görevi açılmalıdır.',
      },
      {
        term: 'Confirmation Bias (Doğrulama)',
        mechanismOrCommand: 'Sadece Haklı Çıkan Veriyi Görmek',
        howItWorksPlain: 'Mühendisin kendi yazdığı güvenlik katmanının sağlam olduğuna inanıp aksi test sonuçlarını istisna saymasıdır.',
        defenseOrWarningNote: 'Güvenlik testini asla sistemi yazan aynı kişi yapmamalıdır.',
      },
      {
        term: 'Normalcy Bias (Normallik)',
        mechanismOrCommand: '“Hiç Başıma Gelmedi” Yanılgısı',
        howItWorksPlain: 'Geçmişte büyük bir fidye veya veri sızıntısı yaşanmadığı için gelecekte de yaşanmayacağını varsaymaktır.',
        defenseOrWarningNote: 'Tehdit ortamı her yıl değişir; geçmiş sükunet gelecek garantisi değildir.',
      },
      {
        term: 'Sunk Cost & Hindsight',
        mechanismOrCommand: 'Batık Maliyet Israrı',
        howItWorksPlain: 'Çok bütçe harcandığı için güvensiz olduğu anlaşılan bir mimariyi durdurup düzeltmek yerine devam ettirme ısrarıdır.',
        defenseOrWarningNote: 'Erken aşama iptali veya yeniden mimari daima kriz sonrası bedelden ucuzdur.',
      },
    ],
    page2AttackVector: {
      title: '“Yayına Çıkmak Zorundayız” Baskısıyla Güvenlik İtirazlarını Susturmak',
      explanation:
        'Bir ürün lansmanı öncesi güvenlik ekibinin “ödeme adımında yetki kontrolü eksik” uyarısı Groupthink baskısıyla “sonraki sprintte bakarız” denerek ertelenirse ilk gün veri ihlali yaşanır.',
      exampleScenario:
        'Yönetim kurulunun “kullanıcı dostu olsun” diyerek MFA zorunluluğunu kaldırması ve hiçbir ekibin karara veriyle itiraz edememesi.',
    },
    page2DefenseArchitecture: {
      title: 'Kurumsal Bağımsız Red Team + Güvenlik Veto Hakkı + Psikolojik Güvenlik',
      explanation:
        'Mühendislerin risk bildirmesi ödüllendirilir, yayın kararında bağımsız güvenlik onayı yer alır ve her büyük mimari bağımsız gözle sınanır.',
      mitigationSummary:
        'Bağımsız inceleme + Groupthink karşıtı kültür + önyargı denetimi.',
    },
    page2HardeningChecklist: [
      'Kritik sistemlerin güvenlik ve mimari onayını asla sadece o sistemi yazan/tasarlayan aynı ekibe bırakma.',
      'Tasarım incelemelerinde “Neden çalışır?” kadar “Saldırgan ya da doğa şartları bunu nasıl bozar?” sorusunu zorunlu kıl.',
      'Ekip içinde risk uyarısı yapan mühendisleri sorun çıkaran değil kurumu kurtaran kişi olarak ödüllendir.',
      '“Şimdiye kadar hiç saldırı almadık” argümanını risk kararlarında geçersiz say.',
    ],
    page3TerminalSummary:
      'Bu kurumsal karar ve tehdit modelleme şablonu yeni bir proje yayına alınmadan önce bilişsel önyargıların ve varsayımların nasıl yazılı olarak sınandığını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Micah Zenko’ya göre Groupthink (Grup Düşüncesi) bir güvenlik ekibine nasıl zarar verir?',
        answer:
          'Ekip üyeleri yöneticiyle veya çoğunlukla ters düşmemek için şüphe duydukları açıkları dile getirmez ve bütün grup yanlış bir güvenlik varsayımının arkasına dizilerek büyük zafiyeti gözden kaçırır.',
      },
      {
        question: 'Bir yazılımcının kendi yazdığı API’yi kendisinin sızma testine sokması neden Confirmation Bias üretir?',
        answer:
          'Çünkü kodu yazan kişi farkında olmadan yalnız beklediği mutlu yolları dener ve bilinçsizce sistemin kırılgan köşelerinden kaçınır; bağımsız ikinci bir göz şarttır.',
      },
    ],
  },
  'phys-06-zenko-uc-sutun': {
    analogyTitle: 'Savaş Tatbikatı (`Simülasyon`), Kilit Denetimi (`Vulnerability Probe`) ve Alternatif Senaryo (`Masa Başı Analiz`)',
    analogyText:
      'Micah Zenko Red Teaming’in yalnızca sahada sızmaktan ibaret olmadığını söyler; üç ayrı sütun birlikte çalışır: Canlı **Simülasyonlar** (Tatbikat), hedefe yönelik **Zafiyet Denetimleri** (Probing) ve masada yapılan **Alternatif Analiz** (Stratejik sorgulama).',
    whyItMatters:
      'Yalnızca tek bir test yöntemine bağlanmak ya pratik saha körlüğü ya da stratejik karar körlüğü bırakır; üç sütun tüm kurumu kapsar.',
    page1DeepTheory: [
      'Micah Zenko’nun modelinde kurumsal Red Teaming üç ana sütun üzerinde yükselir: (1) **Simülasyonlar (Simulations & Exercises)** — kurumun kriz, fidye yazılımı veya siber saldırı anında gerçek ekiplerinin nasıl tepki vereceğini sınayan canlı veya masa başı (Tabletop) tatbikatlar.',
      '(2) **Zafiyet Denetimleri (Vulnerability Probes)** — belirli bir kapının, yazılım modülünün, çalışanın veya tedarik zinciri sürecinin gerçek saldırgan teknikleriyle sınanarak zayıf halkaların ortaya çıkarılması.',
      '(3) **Alternatif Analiz (Alternative Analysis)** — teknik test başlamadan bile yöneticinin stratejik planındaki, bulut mimarisindeki veya kriz varsayımlarındaki gizli mantık hatalarını yapılandırılmış tekniklerle çürütmeye çalışma pratiğidir.',
    ],
    page1SystemFlowSteps: [
      'Sütun 1 — Alternatif Analiz: Mimari ve karar varsayımları henüz kâğıt üzerindeyken yapısal sorgulamadan geçirilir.',
      'Sütun 2 — Zafiyet Denetimi: Teknik ekip ve fiziksel giriş noktaları hedefli saldırı senaryolarıyla sınanır.',
      'Sütun 3 — Simülasyon Tatbikatı: Kurumun iletişim, hukuk, yönetim ve SOC ekiplerinin bir bütün olarak kriz tepkisi ölçülür.',
    ],
    page2GlossaryRows: [
      {
        term: 'Simülasyon & Tabletop Tatbikat',
        mechanismOrCommand: 'Canlı veya Masa Başı Kriz Provası',
        howItWorksPlain: 'Gerçek bir siber olay olmadan ekiplerin karar verme, iletişim ve teknik kurtarma koordinasyonunu ölçer.',
        defenseOrWarningNote: 'Yalnızca BT değil; Hukuk, İK, İletişim ve Üst Yönetim de katılmalıdır.',
      },
      {
        term: 'Zafiyet Denetimi (Probe)',
        mechanismOrCommand: 'Hedefli Teknik & Fiziksel Test',
        howItWorksPlain: 'Seçilen kritik bir varlığın veya sürecin (ör. yedekleme sunucusu, kapı kartı) gerçek dünya koşullarında sınanmasıdır.',
        defenseOrWarningNote: 'Sonuçlar anlık iyileştirme aksiyonlarına bağlanmalıdır.',
      },
      {
        term: 'Alternatif Analiz',
        mechanismOrCommand: 'Varsayım Çürütme Çalışması',
        howItWorksPlain: 'Mevcut planın tek doğru olmadığını gösterip rakibin veya sistemin üretebileceği alternatif senaryoları masaya koymaktır.',
        defenseOrWarningNote: 'Stratejik körlükleri milyonlar harcanmadan önce önler.',
      },
      {
        term: 'Bütüncül Hazırlık (Resilience)',
        mechanismOrCommand: '3 Sütun Sinerjisi',
        howItWorksPlain: 'Üç sütun düzenli uygulandığında kurumun hem teknik hem yönetsel reflekslerinin keskinleşmesidir.',
        defenseOrWarningNote: 'Yılda bir kez tüm 3 sütunu kapsayan takvim çıkarılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Teknik Sızma Testini Geçip Kriz Anında Yasal/İletişim Koordinasyonundan Çökmek',
      explanation:
        'Şirket her yıl teknik pentest yaptırıp açıkları kapatsa da hiç simülasyon tatbikatı yapmadığı için bir veri ihlali sabahı kimin basın açıklaması yapacağını ve sunucuları kimin izole edeceğini 6 saat boyunca kararlaştıramaz.',
      exampleScenario:
        'Bir bulut göçü kararında Alternatif Analiz yapılmadığı için tek bulut bölgesine bağlı kalınması ve bölgesel kesintide tüm hizmetlerin durması.',
    },
    page2DefenseArchitecture: {
      title: 'Üç Sütunlu Yıllık Güvenlik & Dayanıklılık Takvimi',
      explanation:
        'Mimari kararlarda Alternatif Analiz, uygulama katmanında Zafiyet Denetimleri ve yönetim/SOC katmanında çeyreklik Masa Başı + Canlı Simülasyonlar işletilir.',
      mitigationSummary:
        'Alternatif Analiz + Hedefli Probe + Çok Disiplinli Kriz Simülasyonu.',
    },
    page2HardeningChecklist: [
      'Güvenlik programını yalnızca teknik zafiyet taramasına hapsetme; kriz iletişimi simülasyonlarını ekle.',
      'Her yıl en az 1 kez teknik ekip + hukuk + yönetimin katıldığı Masa Başı (Tabletop) fidye/sızıntı tatbikatı düzenle.',
      'Yeni büyük mimari/tedarikçi kararlarında alternatif senaryoları masaya yatıran yazılı inceleme yap.',
      'Her tatbikat ve probe bulgusunu sorumlu kişi ve bitiş tarihiyle takip et.',
    ],
    page3TerminalSummary:
      'Bu yapısal tatbikat ve probing planı örneği kurumsal bir kriz simülasyonunun aşamalarını, başarı ölçütlerini ve aksiyon takip yapısını özetler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Micah Zenko’nun tanımladığı Red Teaming’in 3 ana sütunu nelerdir?',
        answer:
          '1) Simülasyonlar ve Tatbikatlar (Simulations), 2) Zafiyet Denetimleri (Vulnerability Probes) ve 3) Alternatif Analiz (Alternative Analysis).',
      },
      {
        question: 'Masa Başı (Tabletop) tatbikatına teknik BT ekibi dışında kimlerin katılması zorunludur ve neden?',
        answer:
          'Üst Yönetim, Hukuk/KVKK ekibi, Kurumsal İletişim ve İK katılmalıdır; çünkü gerçek bir siber krizde 72 saatlik KVKK/USOM bildirimi, müşteri bilgilendirmesi ve iş durdurma kararları yalnız BT tarafından alınamaz.',
      },
    ],
  },
  'phys-07-zenko-analitik-teknikler': {
    analogyTitle: 'Projeyi Yayına Almadan Önce Cenaze Törenini Düşünmek (`Premortem`) ve İki Rakip Takım Kurmak',
    analogyText:
      'Bir plan hakkında “hata çıkabilir mi?” diye sormak genelde kibar cevaplar getirir. Ancak **Premortem** tekniğinde masaya oturup “1 yıl sonradayız ve bu sistem tamamen çöktü — sebep neydi?” dediğinizde herkes gizli riskleri şaşırtıcı bir netlikle sıralar.',
    whyItMatters:
      'Devil’s Advocacy, Team A/B, Premortem, Key Assumptions Check (KAC) ve ACH yöntemleri karmaşık siber tehditleri ve mimari riskleri bilimsel olarak çözmenin evrensel araçlarıdır.',
    page1DeepTheory: [
      'Zenko’nun tanımladığı yapılandırılmış analitik teknikler önyargıları disipline sokar: **Key Assumptions Check (KAC)** bir güvenlik kararının altında gizlenen “VPN kullanan herkes güvenilirdir” gibi sorgulanmamış temel varsayımları listeleyip çürütür. **Premortem Analizi** ise projeye başlamadan “Proje felaketle sonuçlandı” varsayımından geriye dönerek kör noktaları keşfeder.',
      '**Devil’s Advocacy (Şeytanın Avukatlığı)** resmi olarak atanmış bir analistin çoğunluk kararına kanıtlarla karşı çıkmasını sağlar; **Team A / Team B** ise aynı problemi birbirinden tamamen bağımsız iki takımın farklı varsayımlarla analiz edip tartışmasıdır.',
      '**ACH (Analysis of Competing Hypotheses — Rakip Hipotezlerin Analizi)** özellikle siber olay müdahale ve istihbaratta çok değerlidir: Analist en sevdiği teoriyi doğrulamaya çalışmak yerine tüm rakip hipotezleri matrise koyar ve hangi hipotezin **en az çelişen kanıta** sahip olduğunu (çürütme mantığıyla!) seçer.',
    ],
    page1SystemFlowSteps: [
      'Varsayım çıkarma (KAC & Premortem): Tasarım veya kriz planındaki örtük varsayımlar listelenir ve olası başarısızlık kökleri yazılır.',
      'Çoklu perspektif (Devil’s Advocacy & Team A/B): Alternatif mimari veya olay yorumu bağımsız bir karşıt ekipçe sınanır.',
      'Kanıt matrisi (ACH): Olay müdahalesinde “İç tehdit mi, dış sızma mı, yanlış alarm mı?” hipotezleri çürütücü kanıtlarla matriste puanlanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Premortem Analizi',
        mechanismOrCommand: '“Gelecekte Sistem Çöktü, Neden?”',
        howItWorksPlain: 'Proje hayata geçmeden önce felaketle sonuçlandığını varsayıp o felakete yol açabilecek sebepleri geriye dönük bulma tekniğidir.',
        defenseOrWarningNote: 'Grup içi çekinmeyi kırarak risklerin özgürce konuşulmasını sağlar.',
      },
      {
        term: 'KAC (Key Assumptions Check)',
        mechanismOrCommand: 'Örtük Varsayım Denetimi',
        howItWorksPlain: 'Bir stratejinin ayakta durmak için dayandığı görünmez ön kabulleri tek tek çıkarıp geçerliliğini sınamaktır.',
        defenseOrWarningNote: 'Örneğin “İç ağ güvenli olduğu için şifrelemeye gerek yok” yanlış varsayımını hemen yakalar.',
      },
      {
        term: 'ACH (Rakip Hipotez Analizi)',
        mechanismOrCommand: 'Çürütme Odaklı Kanıt Matrisi',
        howItWorksPlain: 'Sezgisel ilk tahmine bağlanmak yerine tüm alternatif açıklamaları kanıtlarla çürütmeye çalışarak en sağlam olanı seçer.',
        defenseOrWarningNote: 'Siber olaylarda yanlış atıf (Attribution) veya yanlış kök neden bulma hatasını önler.',
      },
      {
        term: 'Devil’s Advocacy & Team A/B',
        mechanismOrCommand: 'Kurumsal Yapıcı İtiraz',
        howItWorksPlain: 'Bir mimariyi veya kriz kararını resmen atanmış karşıt görüşle sınayıp zayıf noktalarını güçlendirme yöntemidir.',
        defenseOrWarningNote: 'Kişisel tartışma değil yapısal güvenlik testi olarak işletilmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'Siber Olayda İlk Hipoteze Saplanıp Gerçek Sızıntıyı Gözden Kaçırmak',
      explanation:
        'SOC analisti sunucu yavaşlığını görünce ilk akla gelen “veritabanı yükü arttı” hipotezine tutunursa, arka planda yaşanan veri sızdırma saldırısını saatlerce fark edemez.',
      exampleScenario:
        'Yeni bir ödeme servisi devreye alınırken KAC/Premortem yapılmadığı için “üçüncü parti API asla çökmez” varsayımının canlıda kesinti yaratması.',
    },
    page2DefenseArchitecture: {
      title: 'KAC + Premortem Tasarım Kapısı + SOC Olaylarında ACH Matrisi',
      explanation:
        'Her büyük sistem tasarımı öncesi 30 dakikalık Premortem/KAC oturumu yapılır; belirsiz SOC olaylarında analistler tek tahmine atlamak yerine ACH matrisi doldurur.',
      mitigationSummary:
        'Premortem + KAC varsayım testi + ACH olay matrisi + Team A/B.',
    },
    page2HardeningChecklist: [
      'Yeni bir kritik proje veya bulut mimarisi başlamadan önce ekiple 30 dakikalık **Premortem** ve **KAC** toplantısı yap.',
      'Olay müdahalesinde “ilk akla gelen” sebebi kanıt sayma; tüm olasılıkları **ACH** matrisinde çürütücü kanıtlarla ele.',
      'Mimari karar incelemelerinde bir mühendisi yapıcı **Şeytanın Avukatı** rolüyle görevlendir.',
      'Kritik güvenlik tasarımlarında tek kaynağa güvenmek yerine iki bağımsız görüş (Team A/B) al.',
    ],
    page3TerminalSummary:
      'Bu yapısal analiz kontrol çıktısı bir siber olay veya mimari karar için KAC varsayım listesi ve ACH rakip hipotez matrisinin mantıksal yapısını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'ACH (Rakip Hipotezlerin Analizi) yöntemi neden doğrulayıcı değil “çürütücü” kanıtlara odaklanır?',
        answer:
          'Çünkü doğrulayıcı bir kanıt aynı anda birden fazla senaryoyla uyumlu olabilir; ancak tek bir sağlam çürütücü kanıt yanlış bir hipotezi kesin olarak eleyip gerçeğe ulaşmamızı sağlar.',
      },
      {
        question: 'Premortem analizi ile klasik risk listesi toplantısı arasındaki psikolojik fark nedir?',
        answer:
          'Risk toplantısında insanlar iyimser kalıp “sorun çıkmaz” diyebilirken; Premortem’de “proje zaten batmış, neden battı?” diye sorulduğu için insanlar meşru şekilde tüm zayıflıkları söylemeye başlar.',
      },
    ],
  },
  'phys-08-zenko-basari-ilkeleri': {
    analogyTitle: 'Yöneticinin Duymak İstediğini Söyleyen Değil Gerçeği Onurlandıran Hakem Takımı',
    analogyText:
      'Bir Red Team eğer yalnızca yönetimi kızdırmamak için bulguları yumuşatır ya da tam tersine çözümü imkânsız abartılı şovlar sunarsa kısa sürede dikkate alınmaz olur. Başarılı bir ekip bağımsız kalır, etik sınırları korur ve her bulguya uygulanabilir iyileştirme ekler.',
    whyItMatters:
      'Siber güvenlik ekipleri sadece teknik açık buldukları için değil, bulguyu kurum kültürüne zarar vermeden kalıcı değişime dönüştürdükleri için başarılı olur.',
    page1DeepTheory: [
      'Micah Zenko Red Team’lerin neden başarısız olduğunu açıkça sıralar: (1) **Üst yönetim desteğinin göstermelik olması** (liderlik eleştiri istemiyorsa bulgular sümen altı edilir), (2) **Kurumsal bağımsızlık eksikliği** (kendi amirinin projesini test eden ekip gerçeği yazamaz), (3) **Kuralları büküp “haksız kazanma” sendromu** (gerçekçi olmayan test veya kapsam dışı yıkıcı hileler Blue Team güvenini öldürür).',
      'Başarılı Red Team İlkeleri dört temel taş üzerine kurulur: **Net Bağımsızlık ve Üst Yönetime Doğrudan Raporlama**, **Kesin Etik ve RoE Sınırları** (müdahale edilen sistemlerin bütünlüğünü koruma), **Savunmacıyla Empati (Suçlama Yok — Blameless Culture)** ve **Eyleme Dönük Raporlama**.',
      'Özellikle **Suçlamasız Kültür (Blameless Post-Mortem)** hayati önem taşır: Amaç bir çalışanı veya BT personelini utandırmak değil, o hataya izin veren sistemik kontrol eksikliğini kapatmaktır.',
    ],
    page1SystemFlowSteps: [
      'Bağımsız yetki: Güvenlik test ekibi doğrudan üst yönetime/CISO’ya raporlar ve test ettiği birimle çıkar çatışması yaşamaz.',
      'Yapıcı yürütme: Test boyunca yazılı RoE sınırlarına sadık kalınır ve savunma ekibini küçük düşürmek yerine eksikler belgelenir.',
      'Kapanış ve iyileştirme: Rapor her bulgu için somut çözüm önerisi ve bir sonraki tatbikat ölçütü ile birlikte teslim edilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Kurumsal Bağımsızlık',
        mechanismOrCommand: 'Çıkar Çatışmasız Raporlama Hattı',
        howItWorksPlain: 'Testi yapan ekibin değerlendirdiği BT veya ürün yöneticisinin hiyerarşik baskısı altında olmamasıdır.',
        defenseOrWarningNote: 'Bağımsızlık yoksa yüksek riskli bulgular sansürlenir.',
      },
      {
        term: 'Suçlamasız Kültür (Blameless)',
        mechanismOrCommand: 'Kişiyi Değil Sistemi Düzelt',
        howItWorksPlain: 'Oltalama veya hata sonrası bireyi cezalandırmak yerine teknik korumayı (MFA, uyarı, yetkilendirme) güçlendirmektir.',
        defenseOrWarningNote: 'Suçlama kültürü çalışanların olayları gizlemesine yol açar.',
      },
      {
        term: 'Yapıcı Raporlama İlkeleri',
        mechanismOrCommand: 'Kök Neden + Uygulanabilir Çözüm',
        howItWorksPlain: 'Yalnızca “sisteminiz ele geçirildi” demek yerine hangi tekniğin neden çalıştığını ve en pratik yamanın ne olduğunu sunmaktır.',
        defenseOrWarningNote: 'Mühendislerin anlayacağı netlikte örnek kod/ayar verilmelidir.',
      },
      {
        term: 'Etik Tatbikat Sınırları',
        mechanismOrCommand: 'Kapsam Sadakati & Veri Gizliliği',
        howItWorksPlain: 'Test sırasında ulaşılan gerçek müşteri verilerini kopyalamadan yalnızca yetki kanıtı (Proof of Concept) alıp durmaktır.',
        defenseOrWarningNote: 'Gerçek PII verisi test ekibinin bilgisayarında saklanamaz.',
      },
    ],
    page2AttackVector: {
      title: 'Test Bulgusunu Raporlamak Yerine Gizlemek veya Olayı Kişiselleştirmek',
      explanation:
        'Bir test ekibi savunma ekibini rencide edici bir dil kullanırsa ya da gerçek çalışanı açıkça hedef gösterip cezalandırılmasını isterse güvenlik ekipleri arasında işbirliği biter.',
      exampleScenario:
        'Ölçülen zayıf noktayı kapatmak yerine “sorumlu stajyer uyarıldı” denerek MFA eksikliği gibi yapısal açığın aynen bırakılması.',
    },
    page2DefenseArchitecture: {
      title: 'Bağımsız CISO Hattı + Blameless Kültür + Somut İyileştirme Raporu',
      explanation:
        'Denetim ekipleri doğrudan üst yönetime bağlı çalışır, bulgular sistemsel iyileştirme odağıyla yazılır ve takip oturumlarında Purple Team işbirliği kurulur.',
      mitigationSummary:
        'Bağımsızlık + etik sınır + Blameless kültür + eyleme dönük iyileştirme.',
    },
    page2HardeningChecklist: [
      'Güvenlik denetim ekibinin test ettiği sistem yöneticisinden bağımsız raporlama hattına sahip olduğunu garanti et.',
      'Rapor ve post-mortem toplantılarında kişi isimlerini suçlamaktan kaçın; sistemsel kök nedene odaklan.',
      'Test esnasında gerçek hassas veriye ulaşıldığında dosyaları indirme, minimum zararsız kanıt alıp dur.',
      'Her bulgunun kapanışını somut ayar/kod değişikliği ve sonraki ölçüm tarihiyle takip et.',
    ],
    page3TerminalSummary:
      'Bu etik denetim ve post-mortem şablonu bulgu raporunda kök neden, etki, minimum kanıt ve sistemsel iyileştirme adımlarının nasıl yapılandırıldığını gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Micah Zenko’ya göre Red Team çalışmalarının başarısız olmasının en yaygın kurumsal nedeni nedir?',
        answer:
          'Üst yönetimin gerçek eleştiri ve değişime hazır olmaması, bağımsızlık eksikliği yüzünden ekip bulgularının görmezden gelinmesi veya raporların savunmayla işbirliği yerine çatışma yaratmasıdır.',
      },
      {
        question: 'Siber güvenlikte “Blameless (Suçlamasız)” kültür neden güvenlik düzeyini yükseltir?',
        answer:
          'Çalışanlar yanlışlıkla şüpheli bir linke tıkladıklarında kovulmaktan veya azarlanmaktan korkmazlarsa olayı saniyeler içinde SOC’a bildirirler; erken bildirim de saldırının yayılmasını durdurur.',
      },
    ],
  },
  'phys-09-sosyal-medya-vektorleri': {
    analogyTitle: 'Biri Posta Kutuna Sahte Davetiye Atıyor (`Oltalama`), Diğeri Açık Bıraktığın Sekmeyi Değiştiriyor (`Tabnapping`)',
    analogyText:
      'Sosyal medya ve bireysel dijital hesaplar sadece teknik açıklarla değil; gerçek görünümlü sahte telif/onay mesajları (**Oltalama**), arka planda açık bıraktığın sekmenin kendini sahte giriş sayfasına çevirmesi (**Tabnapping**) ve aynı parolayı her sitede kullanma alışkanlığıyla düşürülür.',
    whyItMatters:
      'Bireysel sosyal medya hesaplarının ele geçirilmesi kurumsal itibar zedelenmesine, takipçilere sahte kripto/dolandırıcılık linki atılmasına ve şantaja yol açar.',
    page1DeepTheory: [
      'Bireysel ve kurumsal sosyal medya hesaplarına yönelik başlıca 4 tehdit vektörü vardır: (1) **Hedefli Oltalama (Phishing)** — “Mavi Tik / Telif İhlali / Hesabınız 24 Saat İçinde Kapanacak” temalı DM veya e-postalarla kullanıcıyı sahte alan adına çekmek. (2) **Reverse Tabnapping** — `target="_blank"` ile açılan dış sitede `rel="noopener noreferrer"` eksikse eski sekmenin arka planda sessizce sahte giriş ekranına yönlendirilmesi.',
      '(3) **Oturum Çalma (Session Hijacking / InfoStealer)**: Kırık veya korsan yazılım indirildiğinde bilgisayara giren bilgi hırsızı zararlılar (Infostealer) tarayıcıdaki tüm aktif çerezleri çekip **parolaya ve 2FA’ya bile ihtiyaç duymadan** doğrudan sosyal medya hesabına giriş yapabilir.',
      '(4) **Ortadaki Adam (MitM) & Şifresiz Wi-Fi**: Halka açık ağlarda DNS sahteciliği veya sahte giriş sayfalarıyla oturum tokenlarının yakalanması. Savunmada HTTPS, benzersiz uzun parola + parola yöneticisi ve mümkünse uygulama/donanım MFA şarttır.',
    ],
    page1SystemFlowSteps: [
      'Yem veya Infostealer girişi: Kullanıcı sahte bir telif DM’ine tıklar ya da güvenilmeyen korsan yazılımla tarayıcı çerezlerini kaptırır.',
      'Oturum veya şifre ele geçirme: Saldırgan çalınan aktif oturum çerezini veya şifreyi kullanarak hesaba girip e-posta ve MFA ayarlarını değiştirir.',
      'Savunma ve koruma: Şüpheli DM linkleri asla açılmaz, korsan yazılım kullanılmaz, parola yöneticisi + uygulama/donanım 2FA aktif edilir ve geliştirici `rel="noopener"` ekler.',
    ],
    page2GlossaryRows: [
      {
        term: 'Telif / Doğrulama Oltalaması',
        mechanismOrCommand: 'Sahte Mavi Tik & Destek DM’i',
        howItWorksPlain: 'Resmi platform ekibi kılığına girerek “hak ihlali itiraz formu” linki üzerinden parola ve 2FA kodu çalma tuzaklarıdır.',
        defenseOrWarningNote: 'Hiçbir platform DM üzerinden parola veya destek formu istemez; bildirimleri yalnız resmi uygulama ayarlarından kontrol et.',
      },
      {
        term: 'Tabnapping (`noopener`)',
        mechanismOrCommand: 'rel="noopener noreferrer"',
        howItWorksPlain: 'Yeni sekmede açılan sitenin `window.opener` üzerinden ana sekmeyi sahte login sayfasına çevirmesidir.',
        defenseOrWarningNote: 'Modern tarayıcılar `target="_blank"` için bunu varsayılan yapsa da tüm linklere eklemek en iyi pratiktir.',
      },
      {
        term: 'Infostealer (Çerez Çalma)',
        mechanismOrCommand: 'Korsan Yazılım / Sahte PDF Riski',
        howItWorksPlain: 'Bilgisayarda Chrome/Edge profilindeki kayıtlı parolaları ve aktif oturum çerezlerini (Session Cookies) tek pakette çalan zararlıdır.',
        defenseOrWarningNote: 'Bilgisayara güvensiz kaynaktan `.exe`/`.dmg`/crack indirmeyin; şüphede tüm oturumlardan çıkıp parola değiştirin.',
      },
      {
        term: 'Credential Stuffing (Aynı Parola)',
        mechanismOrCommand: 'Parola Yöneticisi (Bitwarden vb.)',
        howItWorksPlain: 'Başka bir forumdan sızmış eski şifrenizin doğrudan Instagram/X/e-posta hesabınızda denenerek girilmesidir.',
        defenseOrWarningNote: 'Her hesap için birbirinden tamamen farklı rastgele parolalar üretilmelidir.',
      },
    ],
    page2AttackVector: {
      title: 'Korsan Programla Çerez Çalınması ve “Telif İhlali” DM Oltalaması',
      explanation:
        'Bir kullanıcı ücretsiz video düzenleyici indirdiğini sanıp Infostealer çalıştırdığında 2FA açık olsa dahi aktif tarayıcı oturum çereziyle hesabı devralınır.',
      exampleScenario:
        'Kurumsal Instagram hesabına gelen “Marka İhlali — İtiraz Et” mesajına tıklayan sosyal medya uzmanının giriş kodlarını sahte sayfaya girmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Benzersiz Parola Yöneticisi + Donanım/TOTP MFA + Korsan Yazılım Yasağı',
      explanation:
        'Her hesap benzersiz 16+ karakterli parola taşır, resmi uygulama içi bildirimler dışında hiçbir DM bağlantısından giriş yapılmaz ve kurumsal cihazlarda EDR aktif tutulur.',
      mitigationSummary:
        'Her hesapta farklı parola + TOTP/FIDO2 + sıfır korsan yazılım + `noopener`.',
    },
    page2HardeningChecklist: [
      'Her sosyal medya ve e-posta hesabı için parola yöneticisiyle tamamen benzersiz 16+ karakter parola belirle.',
      'Korsan/crack yazılım ve kaynağı belirsiz tarayıcı eklentilerinden uzak dur (Infostealer bir numaralı sebebidir).',
      'Gelen “Telif/Kapanma” mesajlarındaki linke tıklama; doğrudan resmi uygulamadan Ayarlar > Hesap Durumu ekranına bak.',
      'Web geliştiriyorsan tüm harici `target="_blank"` linklerine `rel="noopener noreferrer"` ekle.',
    ],
    page3TerminalSummary:
      'Bu güvenlik doğrulama kontrolü web linklerinde `rel="noopener noreferrer"` eksikliğini taramayı ve aktif oturum güvenliği ilkelerini özetler.',
    page3ExamAndInterviewQA: [
      {
        question: 'İki Aşamalı Doğrulama (2FA) açıkken bile bir Infostealer zararlısı hesabı nasıl ele geçirebilir?',
        answer:
          'Çünkü kullanıcı zaten daha önce giriş yapmış olduğu için tarayıcıda geçerli bir **Oturum Çerezi (Session Cookie)** saklıdır; zararlı bu çerezi kopyaladığında sunucu onu zaten doğrulanmış oturum sanıp 2FA sormaz. Bu nedenle güvenilmeyen dosya indirmemek kritiktir.',
      },
      {
        question: 'Farklı sitelerde aynı parolayı kullanmanın en büyük tehlikesi nedir?',
        answer:
          'Güvenliği zayıf küçük bir alışveriş veya forum sitesi hacklendiğinde oradaki şifreniz sızar ve botlar aynı e-posta + şifreyi otomatik olarak tüm sosyal medya ve banka hesaplarınızda dener (Credential Stuffing).',
      },
    ],
  },
  'phys-10-platform-sertlestirme': {
    analogyTitle: 'Her Dijital Evin İçindeki Güvenlik Panosunu Tek Tek Kilitleyip Yedek Anahtarları Ayırmak',
    analogyText:
      'Her platformun (Instagram, WhatsApp, X, Google/Facebook) ayarlar menüsü bir evin sigorta ve kilit panosudur. Tek bir yerde iki adımlı kilidi açık bırakmak veya “Tanımadığın E-posta Hesabını” zayıf bırakmak, ana kilidi açık bırakmak gibidir.',
    whyItMatters:
      'Kullanıcıların %80’i güvende olduğunu düşünse de platform içi iki adımlı doğrulama, kurtarma e-postası güvenliği, WhatsApp PIN’i ve aktif oturum temizliği yapılmadıkça hesaplar savunmasızdır.',
    page1DeepTheory: [
      'Platform bazlı sertleştirmenin altın kuralı şudur: **Kurtarma Zincirindeki En Zayıf Halka Bütün Hesapları Düşürür!** Instagram veya X hesabınızda FIDO2/TOTP açık olsa bile bağlı **Kurtarma E-postanız (Gmail/Outlook)** güvensizse saldırgan önce e-postayı alıp sonra sosyal medya şifresini sıfırlar.',
      'Platformlara özgü kritik ayarlar: **WhatsApp** için mutlaka 6 haneli **İki Adımlı Doğrulama PIN’i** (eklendiğinde SIM çalınsa bile başka cihazda sohbet açılamaz!) ve uçtan uca **Şifreli Yedekleme** açılmalıdır. **Instagram / Facebook**’ta SMS 2FA yerine **Kimlik Doğrulama Uygulaması (TOTP)** seçilmeli ve “Giriş Yaptığın Yerler” kontrol edilmelidir.',
      '**X (Twitter) ve Google Hesapları** için en güçlü seçenek donanımsal **Security Key / Passkey (FIDO2)**, üçüncü parti uygulama izinlerinin (`OAuth Apps`) düzenli temizlenmesi ve yedek kurtarma kodlarının çevrimdışı güvenli bir kasada saklanmasıdır.',
    ],
    page1SystemFlowSteps: [
      'Kök E-posta Kilidi: Öncelikle tüm sosyal medya hesaplarının bağlı olduğu Gmail/Outlook hesabına güçlü benzersiz parola + TOTP/Passkey konur.',
      'Platform 2FA yükseltme: WhatsApp 6 haneli PIN, Instagram/Facebook/X üzerinde SMS yerine Authenticator (TOTP) veya Passkey açılır.',
      'Oturum & Eklenti temizliği: Aktif cihaz listesi ve bağlı üçüncü parti uygulamalar gözden geçirilip tanınmayan bağlantılar sonlandırılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'WhatsApp 6 Haneli 2FA PIN',
        mechanismOrCommand: 'Ayarlar > Hesap > İki Adımlı Doğrulama',
        howItWorksPlain: 'Telefon numaranız başka bir telefonda yeniden kaydedilmeye çalışıldığında SMS koduna ek olarak bu gizli PIN’i zorunlu tutar.',
        defenseOrWarningNote: 'SIM Swap ve sesli mesaj (Voicemail) ele geçirmelerine karşı WhatsApp’ın en önemli kalkanıdır.',
      },
      {
        term: 'Authenticator (TOTP) vs SMS 2FA',
        mechanismOrCommand: '6 Haneli Zaman Tabanlı Kod',
        howItWorksPlain: 'Kodu GSM operatörü yerine telefonundaki Authenticator uygulamasında üreterek SIM kopyalama ve SS7 saldırılarını devre dışı bırakır.',
        defenseOrWarningNote: 'SMS yerine mutlaka TOTP uygulaması veya FIDO2 Passkey tercih et.',
      },
      {
        term: 'Bağlı Üçüncü Parti Uygulamalar',
        mechanismOrCommand: 'OAuth İzin Denetimi',
        howItWorksPlain: 'Geçmişte “... ile giriş yap” diyerek takipçi analizi veya oyunlara verdiğiniz kalıcı erişim yetkileridir.',
        defenseOrWarningNote: 'Kullanılmayan tüm üçüncü parti uygulama erişimleri 3 ayda bir iptal edilmelidir.',
      },
      {
        term: 'Uçtan Uca Şifreli Yedek & Yedek Kodlar',
        mechanismOrCommand: 'Recovery Codes Güvenli Saklama',
        howItWorksPlain: 'Telefon kaybolduğunda hesaba girebilmek için verilen tek kullanımlık kurtarma kodları ile şifreli sohbet yedeğidir.',
        defenseOrWarningNote: 'Yedek kodları asla ekran görüntüsü olarak galeride bırakma; parola kasasında tut.',
      },
    ],
    page2AttackVector: {
      title: 'WhatsApp PIN’i Olmadan Gece Saatinde SIM/Sesli Mesajla Hesap Alma & Unutulan OAuth Uygulaması',
      explanation:
        'Bir kullanıcı WhatsApp 2FA PIN’ini açmazsa, operatör hatası veya çağrı yönlendirme yoluyla SMS/arama doğrulamasını yakalayan kişi dakikalar içinde numarayı kendi telefonuna taşır.',
      exampleScenario:
        'Yıllar önce bağlanmış terk edilmiş bir takipçi analizi uygulamasının X veya Instagram hesabı adına spam linkler paylaşması.',
    },
    page2DefenseArchitecture: {
      title: 'Kök E-posta Kalkanı + TOTP/Passkey + WhatsApp PIN + Çeyreklik OAuth Denetimi',
      explanation:
        'E-posta köküne Passkey/TOTP konur, tüm sosyal platformlar SMS’ten TOTP’ye taşınır, WhatsApp PIN ve şifreli yedek aktif edilir, bağlı eski uygulamalar silinir.',
      mitigationSummary:
        'Kök e-posta MFA + SMS yerine TOTP/Passkey + WhatsApp PIN + OAuth temizliği.',
    },
    page2HardeningChecklist: [
      'Ana e-posta hesabına (Gmail/Outlook) mutlaka benzersiz parola ve Authenticator/Passkey MFA tanımla.',
      'WhatsApp içinde **İki Adımlı Doğrulama (6 Haneli PIN)** ve **Uçtan Uca Şifreli Yedekleme** özelliğini aktif et.',
      'Instagram, Facebook, X ve LinkedIn hesaplarında 2FA yöntemini SMS yerine **Kimlik Doğrulama Uygulaması (TOTP)** veya **Security Key** yap.',
      'Tüm hesaplarında “Giriş Yapılan Cihazlar” ve “İzin Verilen Üçüncü Parti Uygulamalar” listesini temizle; yedek kodları parola kasasına kaydet.',
    ],
    page3TerminalSummary:
      'Bu kişisel ve kurumsal hesap sertleştirme kontrol listesi tüm platformlardaki 2FA, yedekleme, kurtarma e-postası ve OAuth temizlik adımlarını doğrulamanı sağlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'WhatsApp’ta 6 haneli İki Adımlı Doğrulama PIN’i açık olması SIM Swap saldırısını nasıl durdurur?',
        answer:
          'Saldırgan telefon numaranızı veya SMS doğrulama kodunu ele geçirse dahi WhatsApp sunucusu yeni cihazda kurulumu tamamlamak için cihaz dışı belirlediğiniz gizli 6 haneli PIN’i ister ve bilmediği için hesabı açamaz.',
      },
      {
        question: 'Sosyal medya hesaplarınızı korurken neden işe önce **e-posta hesabınızdan** başlamalısınız?',
        answer:
          'Çünkü e-posta adresi tüm sosyal medya ve banka hesaplarının “Şifremi Unuttum” kurtarma merkezidir; ana e-postanız düşerse diğer hesapların kontrolü de tehlikeye girer.',
      },
    ],
  },
};
