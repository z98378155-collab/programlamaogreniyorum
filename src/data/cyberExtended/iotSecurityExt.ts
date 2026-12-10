import type { CyberModuleExtended } from './types';

export const IOT_SECURITY_EXTENDED: Record<string, CyberModuleExtended> = {
  'iot-01-temeller-vaka-yuzey': {
    analogyTitle: 'Evin Kapısı Sağlamken Pencerede Kilit Unutulan Akıllı Termostat',
    analogyText:
      'Bir evin ana kapısına en güçlü kilitleri taksanız da duvardaki akıllı kamera ya da ısıtma termostatı varsayılan şifreyle internete açık duruyorsa bütün evin güvenliği o küçük cihazın zayıf halkasına iner.',
    whyItMatters:
      'Akıllı kameralar, yönlendiriciler, tıbbi cihazlar ve endüstriyel sensörler donanım, yazılım ve radyo katmanlarının birleşimidir; tek bir varsayılan şifre küresel botnetlere (Mirai) dönüşebilir.',
    page1DeepTheory: [
      'Geleneksel bilgisayarların aksine **IoT (Nesnelerin İnterneti)** cihazları sınırlı bellek/işlemciyle düşük maliyetli üretilir ve çoğunlukla otomatik güvenlik yaması almaz. Mirai botneti, Nest Termostat, Philips Hue ve akıllı kilit vakaları küçük gömülü hataların fiziksel dünyayı veya dev internet sitelerini nasıl durdurabildiğini kanıtlamıştır.',
      'Bir IoT ekosistemini doğru denetlemek için **3 Katmanlı Saldırı Yüzeyi Haritalaması** yapılır: (1) **Donanım & Radyo Katmanı** (PCB üzerindeki UART/JTAG/SPI pinleri, BLE/ZigBee/Sub-GHz radyo yayını), (2) **Firmware & Yerel Cihaz Katmanı** (gömülü Linux dosya sistemi, sabit kodlanmış şifreler, yerel web sunucusu) ve (3) **Bulut & Mobil Uygulama Katmanı** (Android/iOS uygulaması, şifreli/şifresiz API ve OTA güncelleme mekanizması).',
      'Savunma tasarımında CRA ve OWASP IoT Top 10 kuralları gereği **cihaz başına benzersiz kimlik**, açık debug portlarının (UART/JTAG) üretimde kapatılması, kriptografik **Secure Boot** ve **imzalı OTA güncellemesi** zorunludur.',
    ],
    page1SystemFlowSteps: [
      'Saldırı yüzeyi haritası: Cihazın fiziksel portları, kablosuz arayüzleri, firmware’i ve bulut/mobil API’si ayrı ayrı envanterlenir.',
      'Katmanlar arası köprü analizi: Mobil uygulamadan veya PCB çipinden çıkarılan anahtarın bulut/yerel web servisinde nereyi açtığı test edilir.',
      'Üç katmanlı sertleştirme: Donanım debug kilidi + güvenli OTA + TLS ve ağ VLAN yalıtımı ile tüm zincir korunur.',
    ],
    page2GlossaryRows: [
      {
        term: '3 Katmanlı IoT Yüzeyi',
        mechanismOrCommand: 'Donanım/Radyo · Firmware · Mobil/Bulut',
        howItWorksPlain: 'Bir IoT cihazının fiziksel devre kartından mobil uygulamadaki API ucuna kadar uzanan tüm açık noktalarının haritasıdır.',
        defenseOrWarningNote: 'Sadece web API’yi test edip UART/BLE’yi atlamak büyük açık bırakır.',
      },
      {
        term: 'Mirai Botnet Dersi',
        mechanismOrCommand: 'Varsayılan Telnet/SSH Şifreleri',
        howItWorksPlain: 'Milyonlarca IP kameranın değiştirilmemiş fabrika şifreleriyle ele geçirilip dev DDoS ordusuna dönüştürülmesidir.',
        defenseOrWarningNote: 'Fabrikasyon ortak parola kesinlikle yasaktır; Telnet üretimde kapalı olmalıdır.',
      },
      {
        term: 'OTA (Over-The-Air) Güvenliği',
        mechanismOrCommand: 'Kriptografik İmzalı Güncelleme',
        howItWorksPlain: 'Cihaz yazılımının internet üzerinden uzaktan güncellenirken sahte/zararlı dosya yüklenmesini engelleyen imza doğrulamasıdır.',
        defenseOrWarningNote: 'İmzasız HTTP OTA güncellemesi cihaza kalıcı arka kapı yüklenmesine yol açar.',
      },
      {
        term: 'IoT Ağ İzolasyonu',
        mechanismOrCommand: 'Ayrı IoT VLAN + ACL',
        howItWorksPlain: 'Akıllı cihazları kurumsal iş bilgisayarlarından ve kritik sunuculardan ayrı bir ağ segmentine yerleştirme pratiğidir.',
        defenseOrWarningNote: 'Bir akıllı priz veya kamera düşse bile kurumsal dosya sunucusuna ulaşamamalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Kapatılmamış Telnet & Varsayılan Parola Üzerinden Botnet’e Katılım',
      explanation:
        'Bir güvenlik kamerası kurulumda varsayılan şifre değişimini zorunlu tutmazsa ve Telnet/SSH açıksa internet tarayıcı botları dakikalar içinde cihaza bağlanıp botnet yazılımını yükler.',
      exampleScenario:
        'Ofis ağına takılan akıllı TV veya IP kameranın dışarıdan SSH brute-force ile ele geçirilip iç ağda port taraması başlatması.',
    },
    page2DefenseArchitecture: {
      title: 'Benzersiz İlk Şifre + İmzalı OTA + Donanım Kilidi + IoT VLAN',
      explanation:
        'Her cihaz benzersiz QR/seri numaralı ilk kurulum şifresiyle çıkar, debug pinleri üretimde kapatılır, OTA imzalanır ve cihaz ayrı VLAN’da çalışır.',
      mitigationSummary:
        'Telnet kapalı + benzersiz kimlik + imzalı OTA + ayrı IoT VLAN.',
    },
    page2HardeningChecklist: [
      'Tüm IoT cihazlarında varsayılan Telnet servisini kapat ve fabrika çıkışı ortak yönetici parolasını kaldır.',
      'Ev ve şirket ağında akıllı cihazları ayrı bir Misafir/IoT VLAN’ına alıp iç sunuculara erişimini yasakla.',
      'Cihaz firmware güncellemelerinin HTTPS üzerinden indiğini ve kriptografik imza doğruladığını garanti et.',
      'Üretim baskı kartlarında JTAG/SWD debug arayüzlerini sigorta (eFuse) veya yazılımsal kilitle devre dışı bırak.',
    ],
    page3TerminalSummary:
      'Bu denetim örnekleri yerel ağdaki akıllı cihazları keşfetmeyi, açık Telnet/HTTP portlarını kontrol etmeyi ve IoT segmentasyon kurallarını doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Klasik bir web uygulamasına kıyasla IoT cihazı güvenliği neden üç ayrı katmanda ele alınmalıdır?',
        answer:
          'Çünkü saldırgan yalnız web üzerinden değil, cihazı fiziksel olarak söküp devre kartından (UART/SPI) veya havadan radyo protokollerinden (BLE/ZigBee) de sisteme erişebilir.',
      },
      {
        question: 'Mirai botnet saldırısından IoT üreticilerinin çıkardığı en temel ders nedir?',
        answer:
          'Cihazları internete açık Telnet portuyla ve tüm cihazlarda aynı olan sabit fabrika parolasıyla (`admin/admin`, `root/xc3511`) asla piyasaya sürmemek.',
      },
    ],
  },
  'iot-02-donanim-fcc-uart': {
    analogyTitle: 'Devre Kartının Gizli Servis Penceresini (UART) Bulup Çipin Kimlik Kartını Okumak',
    analogyText:
      'Her elektronik cihazın kasasını açmadan bile devlet kurumuna verdiği resmi iç fotoğraflar (`FCC ID`) ile devre şemasını görürsünüz. Kartın üzerinde ise mühendislerin arıza anında sisteme konsoldan bağlanması için bıraktığı `UART` adlı seri port penceresi bulunur.',
    whyItMatters:
      'Eğer donanım üreticisi seri konsolu (`UART`) şifresiz ve aktif bırakmışsa, cihazı eline geçiren kişi 4 pinlik ucuz bir USB-TTL kablosuyla doğrudan root kabuğuna düşebilir.',
    page1DeepTheory: [
      'Donanım incelemesinin ilk adımı **Pasif FCC ID İstihbaratıdır**: ABD veya uluslararası radyo onayı almış her kablosuz cihazın üzerindeki FCC ID numarası internet veritabanında cihazın iç PCB fotoğraflarını, kullanılan işlemci/Wi-Fi çiplerini ve blok şemasını cihazı sökmeden görmeyi sağlar. Kart açıldığında **SOIC, QFN, BGA** çip kılıf kodları veri sayfalarını (Datasheet) buldurur.',
      'Devre kartındaki **UART (Universal Asynchronous Receiver/Transmitter)** arayüzü `VCC`, `GND`, `TX` ve `RX` olmak üzere 4 pinden oluşur. Multimetre süreklilik/voltaj testiyle önce `GND` (0V) ve sabit `VCC` (3.3V veya 5V), ardından açılış sırasında voltajı dalgalanan `TX` ve sabit yüksek kalan `RX` pini bulunur.',
      'Doğru baud hızı (yaygın `115200` veya `9600`, `8N1`: 8 veri biti, Eşlik yok, 1 dur biti) ile USB-to-TTL dönüştürücü bağlandığında (VCC pini bağlanmaz!) Linux çekirdeğinin açılış logları (U-Boot / Kernel Boot) ekrana akar; eğer güvenlik kapatılmamışsa doğrudan root komut satırı açılır.',
    ],
    page1SystemFlowSteps: [
      'Çip & FCC ID analizi: Cihaz üzerindeki işlemci, Flash bellek kodları ve FCC ID açık belgeleri incelenerek mimari (ARM/MIPS) belirlenir.',
      'Multimetre ile pin tespiti: Süreklilik moduyla GND, voltaj ölçümüyle 3.3V VCC ve açılışta dalgalanan TX/RX pinleri ayırt edilir.',
      'Seri konsol denetimi (`screen`/`minicom`): `115200 8N1` ayarlarıyla bağlantı kurulur; üretim cihazında konsolun kilitli olup olmadığı test edilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'FCC ID İstihbaratı',
        mechanismOrCommand: 'fccid.io Açık Donanım Verisi',
        howItWorksPlain: 'Kablosuz cihazların yasal onay dosyalarındaki yüksek çözünürlüklü iç devre fotoğrafları ve frekans özelliklerini incelemektir.',
        defenseOrWarningNote: 'Donanım mimarisini kasa açmadan tanımak için en temiz yoldur.',
      },
      {
        term: 'UART (TX / RX / GND / VCC)',
        mechanismOrCommand: '115200 baud · 8N1 Asenkron Seri',
        howItWorksPlain: 'İşlemci ile bilgisayar arasında açılış mesajlarını ve seri konsol komutlarını aktaran basit 2 yönlü veri hattıdır.',
        defenseOrWarningNote: 'USB-UART adaptöründe VCC pini asla cihazın VCC’sine bağlanmamalı; cihaz kendi adaptörüyle beslenmelidir.',
      },
      {
        term: '3.3V vs 5V Lojik Uyumu',
        mechanismOrCommand: 'Multimetre Ölçüm Güvenliği',
        howItWorksPlain: 'Modern IoT çipleri genellikle 3.3V çalışır; yanlışlıkla 5V TTL bağlamak çipin pinlerini yakabilir.',
        defenseOrWarningNote: 'Her zaman önce multimetre ile pin voltajını ölç.',
      },
      {
        term: 'Üretimde UART Kilidi',
        mechanismOrCommand: 'Bootloader & getty Devre Dışı',
        howItWorksPlain: 'Son kullanıcıya giden ürünlerde U-Boot tuş durdurmasının ve şifresiz seri konsol girişinin kapatılmasıdır.',
        defenseOrWarningNote: 'Geliştirme aşamasındaki açık seri root kabuğu üretimde mutlaka kaldırılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Üretim Cihazında Açık Bırakılan Şifresiz UART Root Konsolu & U-Boot Durdurma',
      explanation:
        'Bir yönlendirici veya akıllı ev merkezi üretildikten sonra geliştirme amaçlı UART seri portu açık unutulursa, cihazı eline geçiren kişi önyüklemede `Space` tuşuna basıp U-Boot’tan şifresiz root kabuğu açabilir.',
      exampleScenario:
        'İkinci el veya kurumsal bir ağ kamerasının arka kapağındaki 4 boş lehim deliğinden UART bağlanıp doğrudan `/etc/shadow` dosyasının okunması.',
    },
    page2DefenseArchitecture: {
      title: 'Kilitli U-Boot + Kapatılmış Seri `getty` + 3.3V Pin İzolasyonu',
      explanation:
        'Üretim yazılımında `CONFIG_BOOTDELAY=0` ile bootloader duraklatması kapatılır, seri konsol `/etc/inittab` üzerinden kaldırılır ve mümkünse devre kartında ilgili seri dirençler takılmaz.',
      mitigationSummary:
        'U-Boot gecikmesi sıfırlama + seri login kaldırma + Secure Boot.',
    },
    page2HardeningChecklist: [
      'Üretim donanımında seri konsol girişini (`getty`/`ttyS0`) devre dışı bırak veya güçlü parola/kimlik doğrulamaya bağla.',
      'Önyükleyici (U-Boot) menüsünün açılışta kesilmesini (`bootdelay=0`) ve bellek okuma komutlarını kilitle.',
      'Laboratuvarda UART bağlarken adaptörün VCC ucunu boşta bırak ve voltaj seviyesini (3.3V/1.8V) önceden ölç.',
      'Cihaz seri üretiminde PCB test pedlerini kaldır veya erişimi zorlaştır.',
    ],
    page3TerminalSummary:
      'Bu Linux seri iletişim komutları bağlı USB-UART adaptörünü tespit etmeyi, `screen`/`minicom` ile `115200 8N1` bağlantısı açmayı ve baud hızını doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'UART bağlantısı yaparken USB-to-TTL dönüştürücünün `VCC` pini neden genellikle bağlanmaz?',
        answer:
          'Çünkü hedef IoT cihazı zaten kendi güç adaptörüyle beslenmektedir; iki farklı güç kaynağını birbirine bağlamak ters akım veya voltaj uyuşmazlığıyla bilgisayara ve karta zarar verebilir. Yalnız `GND`, `TX` ve `RX` (çapraz TX->RX, RX->TX) bağlanır.',
      },
      {
        question: 'Açılışta `115200` yerine yanlış bir baud hızı seçildiğinde ekranda ne görülür?',
        answer:
          'Anlamsız karışık karakterler (Garbled text) akar; standart değerler (`9600`, `38400`, `57600`, `115200`) veya lojik analizörle doğru bit süresi bulununca metin netleşir.',
      },
    ],
  },
  'iot-03-i2c-spi-eeprom': {
    analogyTitle: 'UART Kapısı Kilitliyse Çipin Hafıza Kartını (Flash/EEPROM) Doğrudan Okuyucuya Takmak',
    analogyText:
      'Bilgisayar açılmıyorsa ya da konsol şifreliyse nasıl diski söküp başka bilgisayarda okuyabiliyorsanız, gömülü sistemlerde de işletim sisteminin ve şifrelerin durduğu **SPI Flash / I2C EEPROM** çipini lehim sökmeden **SOIC Klips** ile kıstırıp birebir kopyasını (`Firmware Dump`) alabilirsiniz.',
    whyItMatters:
      'UART konsolu kapatılmış bir cihazda bile harici Flash bellek şifrelenmemişse içindeki tüm yazılım, kök dosya sistemi ve gizli sertifika anahtarları donanımdan doğrudan okunabilir.',
    page1DeepTheory: [
      'Gömülü kartlarda iki kısa mesafe çip protokolü yaygındır: **I2C** yalnızca iki kablo kullanır (**SDA** veri ve **SCL** saat) ve genellikle küçük ayar/seri no tutan **24xx EEPROM** çiplerinde bulunur; **SPI** ise yüksek hızlı **4 hatlı (`SCK`, `MOSI`, `MISO`, `#CS`)** mimariyle tam işletim sistemi imajlarını saklayan **25xx NOR Flash** belleklerde kullanılır.',
      'Donanım denetiminde **SOIC-8 Test Klipsi**, `Bus Pirate` veya `CH341A` + açık kaynak **`flashrom`** yazılımı ile lehim sökmeden çip kimliği okunur ve tüm bellek içeriği `.bin` imajı olarak diske alınır (`flashrom -r dump.bin`). Okuma sırasında ana işlemcinin çiple aynı anda konuşmasını engellemek için bazen cihazın RESET pini topraklanır.',
      'Üreticiler için temel savunma kuralı şudur: Kritik cihazlarda harici SPI Flash yerine **dahili şifreli Flash**, **Flash Okuma Koruması (RDP/Readout Protection)** ve **tam disk/kök dosya sistemi şifrelemesi (dm-crypt / TEE anahtarı)** kullanılmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Bellek çipi tanıma: PCB üzerindeki 8 bacaklı 24xx (I2C) veya 25xx (SPI) çipin model kodu okunup pin dizilimi (Pin 1 noktası) doğrulanır.',
      'Klipsle imaj alma: SOIC-8 klips doğru yönde takılıp `flashrom` ile çipin eksiksiz ikili dökümü (`.bin`) iki kez okunup SHA-256 kıyaslanır.',
      'Şifreleme ve koruma denetimi: Çıkan dosyada `strings` veya `binwalk` ile düz metin parolalar/anahtarlar kalıp kalmadığı incelenip savunma önerilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'I2C (SDA / SCL)',
        mechanismOrCommand: '2 Hatlı Senkron Veri Yolu',
        howItWorksPlain: 'Aynı iki kablo üzerinde adresleme yaparak düşük hızlı sensör ve küçük EEPROM konfigürasyon çipleriyle konuşan protokoldür.',
        defenseOrWarningNote: 'Ayar EEPROM’larında düz metin parola veya lisans anahtarı tutulmamalıdır.',
      },
      {
        term: 'SPI Flash (SCK/MOSI/MISO/#CS)',
        mechanismOrCommand: '4 Hatlı Yüksek Hızlı Bellek',
        howItWorksPlain: 'Ayrı gönderme/alma hatları ve çip seçme (`#CS`) pini sayesinde megabaytlarca firmware imajını hızlı aktaran arayüzdür.',
        defenseOrWarningNote: 'Harici şifresiz SPI Flash çiplerindeki her bayt fiziksel erişimle doğrudan kopyalanabilir.',
      },
      {
        term: 'flashrom & SOIC-8 Klips',
        mechanismOrCommand: 'flashrom -p ch341a_spi -r fw.bin',
        howItWorksPlain: 'Çipi sıcak havayla sökmeden üzerine mandallanan test klipsiyle SPI Flash belleğini okuyup yazan açık kaynak araçtır.',
        defenseOrWarningNote: 'Güvenilir imaj için okumanın iki kez yapılıp hashlerin eşit olduğu doğrulanır.',
      },
      {
        term: 'Flash Şifreleme & RDP',
        mechanismOrCommand: 'AES Flash Encryption / eFuse',
        howItWorksPlain: 'Flash içeriğini çip içindeki donanım anahtarıyla şifreleyerek dışarıdan klipsle okunmasını anlamsız kılan donanım özelliğidir.',
        defenseOrWarningNote: 'Kritik anahtarlar harici çipte düz metin yerine işlemcinin güvenlik bölgesinde (OTP/HSM) tutulmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Şifresiz Harici SPI Flash Çipinden Tüm Firmware ve Özel Anahtarları Çekmek',
      explanation:
        'Bir akıllı kilit veya kurumsal erişim noktasında UART konsolu kilitli olsa bile SOIC-8 klips 30 saniyede Flash çipine tutturularak cihazdaki tüm kök dosya sistemi ve bulut sertifika özel anahtarı düz olarak kopyalanabilir.',
      exampleScenario:
        'Eski bir şifresiz SPI Flash belleğinden çıkarılan imajda tüm cihaz ailesinde ortak kullanılan statik TLS `.key` dosyasının bulunması.',
    },
    page2DefenseArchitecture: {
      title: 'Donanımsal Flash Şifreleme + Benzersiz Cihaz Anahtarı + TEE/TPM',
      explanation:
        'Harici depolama kullanılıyorsa hassas bölümler donanım türetmeli anahtarla şifrelenir; özel sertifika anahtarları asla dışarı çıkarılamayan güvenli unsurda (Secure Element / TPM) saklanır.',
      mitigationSummary:
        'Flash şifreleme + Secure Element / TPM + benzersiz cihaz sertifikası.',
    },
    page2HardeningChecklist: [
      'Cihaza özgü TLS özel anahtarlarını veya API sırlarını şifresiz harici SPI Flash / EEPROM içinde saklama.',
      'Mikrodenetleyici tabanlı ürünlerde Flash okuma korumasını (**RDP Level 2 / Flash Encryption**) üretimde aç.',
      'Kritik kimlik doğrulama anahtarlarını donanımsal **Secure Element (ör. ATECC608)** veya **TPM** içine taşı.',
      'Kendi ürününü seri üretime almadan önce SOIC klipsle okunan dökümde hassas `strings` kalmadığını doğrula.',
    ],
    page3TerminalSummary:
      'Bu komutlar `flashrom` ile SPI Flash çipini algılamayı, iki aşamalı SHA-256 doğrulamalı imaj almayı ve ilk başlık baytlarını kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'SPI Flash dökümü alırken neden dosyanın iki kez okunup SHA-256 özetlerinin karşılaştırılması önerilir?',
        answer:
          'SOIC klips temasındaki ufacık bir gevşeklik veya devre kartındaki parazit okuma sırasında tek bir bitin bile hatalı gelmesine yol açabilir; iki ayrı okumanın özeti birebir aynıysa döküm güvenilirdir.',
      },
      {
        question: 'UART kapalıyken neden SPI/I2C Flash dump işlemi hâlâ mümkün olabilir?',
        answer:
          'Çünkü UART işlemcinin çalıştırdığı yazılımsal bir konsolken, SPI Flash okuma doğrudan işlemciyi baypas edip depolama çipinin bacaklarından ham veriyi okumaktır.',
      },
    ],
  },
  'iot-04-jtag-openocd-gdb': {
    analogyTitle: 'Çalışan Motorun İçindeki Her Dişliyi Adım Adım Durdurup İzleyen Mühendis Tezgâhı',
    analogyText:
      'UART yalnızca ekrana dökülen mesajı okumaya, SPI ise kapalı diski kopyalamaya benzer. **JTAG** ise doğrudan işlemcinin beynine bağlanıp çalışan programı milisaniyesinde dondurmanıza (`Breakpoint`), işlemci yazmaçlarını ve RAM’i canlı okumanıza izin veren en derin donanım hata ayıklama portudur.',
    whyItMatters:
      'Üretim cihazında unutulan açık bir JTAG/SWD arayüzü, tüm bellek şifrelemelerini çalışma anında RAM üzerinden okunabilir kılarak cihaz güvenliğini tamamen sıfırlar.',
    page1DeepTheory: [
      '**IEEE 1149.1 JTAG**, başlangıçta devre kartı lehim hatalarını test etmek (**Boundary Scan**) için tasarlanmış 4–5 hatlı (**TCK, TMS, TDI, TDO** ve opsiyonel `TRST`) donanım test standardıdır (ARM çiplerde 2 hatlı **SWD** eşdeğeri yaygındır).',
      'Kart üzerinde etiketsiz 10–20’li pin dizileri görüldüğünde hangi pinin `TCK`/`TMS`/`TDI`/`TDO` olduğunu bulmak için **JTAGulator** veya Arduino tabanlı **JTAGenum** ile otomatik pin taraması yapılır. Pinout bulunduktan sonra bilgisayar ile hedef işlemci arasına **OpenOCD (Open On-Chip Debugger)** köprüsü kurulur.',
      'OpenOCD arka planda bir TCP hata ayıklama portu açar; mühendis **`gdb-multiarch`** ile bu porta bağlanarak işlemciyi durdurabilir, RAM’deki açık anahtarları okuyabilir veya Flash yazabilir. Üretim cihazlarında güvenlik için JTAG mutlaka **eFuse / OTP sigortası** ile kalıcı olarak yakılmalı veya kriptografik kimlik doğrulamalı debug kilidine alınmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Pinout keşfi: Karttaki boş pedler tespit edilip JTAGulator/JTAGenum ile TCK, TMS, TDI ve TDO pinleri belirlenir.',
      'OpenOCD + GDB bağlantısı: Çip yapılandırma dosyasıyla OpenOCD başlatılır ve `gdb-multiarch` üzerinden işlemci durdurulup RAM/Flash incelenir.',
      'Üretim kilidi doğrulama: Seri üretime gidecek cihazda JTAG arayüzünün donanımsal sigorta (eFuse) veya parola ile kapalı olduğu kanıtlanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'JTAG Sinyal Pinleri',
        mechanismOrCommand: 'TCK · TMS · TDI · TDO · (TRST)',
        howItWorksPlain: 'Test Saati (TCK), Durum Makinesi Seçici (TMS), Veri Giriş (TDI) ve Veri Çıkış (TDO) hatlarından oluşan donanım debug portudur.',
        defenseOrWarningNote: 'Üretim kartlarında eFuse ile devre dışı bırakılmazsa işlemci üzerinde tam kontrol verir.',
      },
      {
        term: 'JTAGulator / JTAGenum',
        mechanismOrCommand: 'Otomatik Pinout Keşfi',
        howItWorksPlain: 'Kart üzerindeki etiketsiz pin kombinasyonlarını sistematik tarayarak hangi ucun JTAG veya UART olduğunu otomatik bulan araçlardır.',
        defenseOrWarningNote: 'Pinleri kazıyıp isimlerini silmek (Security by Obscurity) JTAGulator’a karşı koruma sağlamaz.',
      },
      {
        term: 'OpenOCD',
        mechanismOrCommand: 'openocd -f interface.cfg -f target.cfg',
        howItWorksPlain: 'FTDI/J-Link adaptörü ile ARM/MIPS çip arasındaki JTAG iletişimini yöneten ve GDB sunucusu açan köprüdür.',
        defenseOrWarningNote: 'Kendi cihazınızda JTAG kilidinin çalışıp çalışmadığını test etmek için kullanılır.',
      },
      {
        term: 'gdb-multiarch',
        mechanismOrCommand: 'target remote :3333',
        howItWorksPlain: 'Bilgisayarınızdan farklı mimarideki (ARM, MIPS, RISC-V) gömülü işlemcinin yazmaçlarını ve belleğini canlı incelemenizi sağlar.',
        defenseOrWarningNote: 'Secure Boot anahtarlarını korumak için debug erişimi kapatılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Pin İsimleri Silinmiş Kartta JTAGulator ile Debug Portu Bulup RAM’den Anahtar Okuma',
      explanation:
        'Bir üretici JTAG pinlerinin yanındaki yazıyı silip üzerini siyah boyayla kapatsa bile JTAGulator pinleri dakikalar içinde keşfeder ve açık kalmış debug portu üzerinden çalışma anındaki şifreleri RAM’den okur.',
      exampleScenario:
        'Diski şifreli olan gömülü bir ödemeli cihazda çalışan açık JTAG üzerinden açılış sonrası RAM içindeki şifre çözme anahtarının çekilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Kalıcı eFuse JTAG Kilidi + Authenticated Debug + Secure Boot',
      explanation:
        'Sadece pin gizlemek yerine doğrudan çipin donanım sigortaları yakılarak JTAG erişimi üretimde kapatılır; servis gerekirse yalnız fabrika imzalı sertifikayla açılır.',
      mitigationSummary:
        'eFuse debug disable + imzalı servis kilidi + pin gizlemeye güvenmeme.',
    },
    page2HardeningChecklist: [
      'Seri üretim öncesi her mikrodenetleyici/SoC üzerinde donanımsal JTAG/SWD kapatma sigortasını (eFuse / RDP2) etkinleştir.',
      'PCB üzerindeki pin yazılarını silmenin bir güvenlik önlemi olmadığını bil; donanımsal kilidi OpenOCD ile bizzat sına.',
      'Arıza analizi için JTAG gerekliyse tüm üretim cihazlarında aynı anahtar yerine cihaza özgü **Authenticated Debug** kullan.',
      'Açılış sırasında RAM ve debug tamponlarının önceki oturum izlerinden temizlendiğini doğrula.',
    ],
    page3TerminalSummary:
      'Bu `openocd` ve `gdb-multiarch` komutları hedef gömülü çipe bağlanmayı, debug sunucusuyla işlemciyi durdurup bellek bölgesini güvenli lab ortamında incelemeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Sadece SPI Flash dökümüne göre JTAG/OpenOCD erişimi mühendise ne ekstra güç verir?',
        answer:
          'SPI yalnızca statik diski okurken, JTAG işlemcinin çalışmasını canlı durdurup (Halt) adım adım ilerletme, yazmaçları değiştirme ve sadece çalışma anında RAM’de çözülen anahtarları görme imkânı verir.',
      },
      {
        question: 'PCB kartından JTAG pin etiketlerini ve konnektörü kaldırmak yeterli bir güvenlik midir?',
        answer:
          'Hayır. JTAGulator gibi araçlar ve lojik analizörler doğrudan bakır pedler üzerinden birkaç saniyede pin eşleşmesini otomatik olarak tespit eder; gerçek koruma çip içindeki eFuse kilididir.',
      },
    ],
  },
  'iot-05-firmware-tersine-emulasyon': {
    analogyTitle: 'Bilinmeyen Bir Kargo Konteynerinin İçinden İşletim Sistemini Tek Parça Çıkarmak',
    analogyText:
      'İndirdiğiniz veya Flash’tan okuduğunuz bir `.bin` firmware dosyası tek bir yekpare bloktur; içinde sırasıyla önyükleyici (Bootloader), sıkıştırılmış çekirdek (Kernel) ve tüm web/ayar dosyalarının durduğu **Squashfs / JFFS2** dosya sistemi paketlidir. `binwalk` bu paketlerin sınırlarını röntgen gibi görüp ayırır.',
    whyItMatters:
      'Bir cihazın güvenlik açıklarını bulmak için çoğu zaman cihazı elinizde tutmanıza bile gerek yoktur; üretici sitesindeki firmware imajını açıp inceleyerek parolaları, arka kapıları ve web hatalarını görebilirsiniz.',
    page1DeepTheory: [
      'Gömülü cihaz firmware imajları genellikle özel bir işletim sistemi dosya biçimi kullanır: Salt okunur yüksek sıkıştırmalı **Squashfs** (sistem dosyaları için) ve yazılabilir Flash bölümü için **JFFS2 / UBIFS**. `binwalk firmware.bin` komutu dosya içindeki sihirli imzaları (Magic Bytes: LZMA, uImage, Squashfs, ELF) tarayıp imajın anatomisini çıkarır; `binwalk -Me` ise bunları otomatik olarak klasöre ayırır.',
      'Eğer üretici imajı basitçe şifrelemişse ya da obfuscation uygulamışsa `binwalk -E` (**Entropi Analizi**) bunu hemen ele verir: Düz metin ve kodların entropisi 0.4–0.75 arasında dalgalanırken, güçlü şifrelenmiş veya yüksek sıkıştırılmış bloklar dümdüz **1.0 sınırına yapışır**. Zayıf **XOR** maskelemeleri ise sık tekrarlanan `0x00` baytları sayesinde anahtar uzunluğunu açığa çıkarır.',
      'Dosya sistemi (`squashfs-root`) açıldıktan sonra **`firmwalker`** benzeri otomatik avcılıkla `/etc/shadow` sabit parolaları, `*.pem`/`*.key` özel anahtarları, `telnetd` başlatan `/etc/init.d` betikleri ve web sunucusu CGI/API kodları saniyeler içinde incelenir.',
    ],
    page1SystemFlowSteps: [
      'İmaj ve entropi incelemesi: `binwalk` ve `binwalk -E` ile imajın şifreli mi sıkıştırılmış mı olduğu ve bölüm ofsetleri belirlenir.',
      'Bölüm çıkarma (`dd` / `binwalk -Me`): Squashfs/JFFS2 kök dosya sistemi klasöre açılır.',
      'Statik güvenlik taraması: `/etc/shadow`, özel anahtarlar, başlangıç betikleri ve gömülü web sunucusu dosyaları taranır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Squashfs vs JFFS2',
        mechanismOrCommand: 'Salt-Okunur vs Yazılabilir Flash',
        howItWorksPlain: 'Squashfs cihaz işletim sistemini küçük boyutta sıkıştırıp korur; JFFS2 ise Flash üzerinde kullanıcı ayarlarının yazıldığı bölümdür.',
        defenseOrWarningNote: 'Firmware analizi çoğunlukla Squashfs bölümünün çıkarılmasıyla başlar.',
      },
      {
        term: 'binwalk -E (Entropi Grafiği)',
        mechanismOrCommand: 'Rastgelelik Seviyesi (0.0 – 1.0)',
        howItWorksPlain: 'İmajdaki verinin karmaşıklığını ölçerek hangi bölümün şifreli (düz 1.0 çizgisi) hangisinin açık kod olduğunu gösterir.',
        defenseOrWarningNote: 'Şifreli firmware’lerde imaj içi şifre çözme anahtarını aramak yerine önyükleyici (Bootloader) incelenir.',
      },
      {
        term: 'Zayıf XOR Gizlemesi',
        mechanismOrCommand: 'Gizleme != Güçlü Şifreleme',
        howItWorksPlain: 'Veriyi sabit bir anahtarla XOR’layarak gizlemeye çalışma yöntemidir; bol sıfırlı (padding) bölgelerde anahtar kendiliğinden görünür.',
        defenseOrWarningNote: 'Özel gizleme yerine daima standart AES-GCM / AES-CBC + HMAC kullanılmalıdır.',
      },
      {
        term: 'Firmwalker Taraması',
        mechanismOrCommand: 'Statik Firmware Sır Avcısı',
        howItWorksPlain: 'Açılmış kök dosya sisteminde parola dosyalarını, SSL özel anahtarlarını, `dropbear` ayarlarını ve web CGI açıklarını otomatik listeler.',
        defenseOrWarningNote: 'Kendi ürünümüzü çıkarmadan önce temizlik testi olarak çalıştırılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Firmware İçinde Ortak Özel SSL Anahtarı ve Sabit Root Parolası Bırakmak',
      explanation:
        'Bir üretici firmware içine destek ekibi için sabit `root` parolası (`/etc/shadow`) veya tüm cihazların paylaştığı aynı HTTPS `.key` dosyasını gömerse bunu indiren herkes tüm dünyadaki cihazların parolasını kırabilir.',
      exampleScenario:
        'Üretici web sitesinden indirilen güncelleme dosyasının `binwalk -Me` ile açılıp içinden bakım arka kapısı betiğinin çıkarılması.',
    },
    page2DefenseArchitecture: {
      title: 'Cihaza Özel Kimlik + Statik Arka Kapı Temizliği + AES İmzalı Firmware',
      explanation:
        'Firmware imajında hiçbir sabit parola, test özel anahtarı veya `telnetd` bırakılmaz; güncelleme paketi şifrelenir ve yalnız donanım imzalı önyükleyici tarafından açılır.',
      mitigationSummary:
        'Sabit şifre/anahtar sıfırlama + Firmwalker CI kontrolü + AES-GCM imzalı imaj.',
    },
    page2HardeningChecklist: [
      'Derlenen her firmware imajında yayın öncesi otomatik `binwalk` + sır/parola taraması çalıştır.',
      'İmajın içinde tüm cihazlarda ortak kullanılan statik `.pem` / `.key` dosyaları veya gizli root şifresi bırakma.',
      'Gizlilik gerekiyorsa basit XOR yerine güçlü AES-256 ve kurcalamaya karşı dijital imza kullan.',
      'Üretim kök dosya sisteminden `gdbserver`, `nc`, `telnetd` ve `tcpdump` gibi gereksiz hata ayıklama araçlarını çıkar.',
    ],
    page3TerminalSummary:
      'Bu terminal komutları `binwalk` ile bir firmware görüntüsünü tarayıp Squashfs kök sistemini çıkarmayı, entropiyi ölçmeyi ve hassas dosyaları aramayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: '`binwalk -E` entropi grafiğinde neredeyse dümdüz `1.0` seviyesinde giden bir bölge neye işaret eder?',
        answer:
          'Bölgenin yüksek entropili veriden oluştuğunu; yani güçlü bir şekilde sıkıştırılmış (LZMA/gzip) veya kriptografik olarak şifrelenmiş olduğunu gösterir.',
      },
      {
        question: 'Neden yazılım güvenliğinde “kendi icadımız XOR şifrelemesi” yerine standart AES kullanılması zorunludur?',
        answer:
          'XOR şifrelemesinde dosya içindeki uzun `0x00` boşlukları doğrudan XOR anahtarını açık metin gibi ortaya çıkarır; bilinen metin saldırısıyla saniyeler içinde kırılır.',
      },
    ],
  },
  'iot-06-mobil-web-ag-diffing': {
    analogyTitle: 'Yeni Güncelleme ile Eski Sürümü Yan Yana Koyup Nerenin Tamir Edildiğini Görmek (Diffing)',
    analogyText:
      'Bir kapının dün eski hâli ve bugün tamir edilmiş hâli yan yana konursa, tamircinin tam olarak hangi gevşek vidayı sıktığı hemen ortaya çıkar. **Firmware Diffing** de eski ve yeni sürümü kıyaslayıp sessizce yamalanan kritik güvenlik açığını ortaya çıkarır; ancak asıl ders, üreticinin yamayı şeffaf ve hızlı dağıtmasıdır.',
    whyItMatters:
      'IoT cihazları artık tek başına değil bir Android/iOS eşlikçi uygulaması ve gömülü Web arayüzü üzerinden yönetilir; uygulamadaki sabit anahtar veya web arayüzündeki komut enjeksiyonu cihazı anında ele geçirir.',
    page1DeepTheory: [
      '**IoT Mobil Uygulama Analizi**: Akıllı ev uygulamaları (`APKTool`, `JADx-GUI`) tersine çevrildiğinde geliştiricilerin sıkça kaynak kod içine veya yerel C/C++ (`.so`) kütüphanesine gömdüğü sabit **AES-ECB** anahtarları, bulut API sırları veya SSL Pinning olmayan HTTP çağrıları görülebilir.',
      '**Gömülü Web Komut Enjeksiyonu**: Router veya kamera arayüzündeki “Ping Testi” ya da “NTP Sunucu Ayarı” kutusu arkada C `system("ping " + ip)` çağrısı yapıyorsa `; id` veya `$(...)` ile doğrudan root komut enjeksiyonu doğar; bunun ilacı `system()` yerine `execve()` argüman dizisi ve katı IP whitelist doğrulamasıdır.',
      '**Firmware Diffing (kdiff3 / BinDiff)**: İki firmware sürümünün dosya ağaçlarını ve ikili fonksiyonlarını kıyaslayarak hangi CVE’nin nerede kapatıldığını gösterir. Bu nedenle kullanıcıların eski sürümde kalmaması için otomatik güvenlik güncellemesi büyük önem taşır.',
    ],
    page1SystemFlowSteps: [
      'Mobil APK incelemesi: `apktool`/`jadx` ile kodda ve `.so` kütüphanelerinde sabit şifre/anahtar veya sertifika kontrolü eksiği aranır.',
      'Gömülü web denetimi: Yerel kontrol panelindeki ağ araçları, kimlik doğrulama çerezleri ve `system()` çağrıları güvenli alternatifle değiştirilir.',
      'Yama kıyaslama ve otomatik dağıtım: Sürümler arası kritik güvenlik yamaları kullanıcı cihazlarına hızlı OTA ile ulaştırılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'APKTool & JADx',
        mechanismOrCommand: 'Android APK -> Smali / Java Kaynağı',
        howItWorksPlain: 'Android uygulamasını decompile ederek kaynak kodunu, manifest izinlerini ve gömülü API adreslerini incelemeye yarayan araçlardır.',
        defenseOrWarningNote: 'Geliştiriciler APK içine asla sabit gizli anahtar veya AES anahtarı gömmemelidir.',
      },
      {
        term: 'Yerel `.so` Kütüphanesi & AES-ECB',
        mechanismOrCommand: 'JNI Native Kodu',
        howItWorksPlain: 'Anahtarı Java’da gizlemek yerine C/C++ `.so` dosyasına gömmek olsa da Ghidra/strings ile hâlâ çıkarılabilir.',
        defenseOrWarningNote: 'Şifreleme anahtarları sunucudan oturum bazlı müzakere (ECDH) edilmeli, sabit kodlanmamalıdır.',
      },
      {
        term: 'Gömülü Web `system()` Enjeksiyonu',
        mechanismOrCommand: 'system() Yerine execve() + Whitelist',
        howItWorksPlain: 'Yönlendirici panelindeki ping/saat formundan kabuk metakarakteri (`;`, `|`, `$()`) geçirilerek root komutu çalıştırılmasıdır.',
        defenseOrWarningNote: 'Gömülü C kodunda `system()` tamamen yasaklanmalı, doğrulama + `execv` kullanılmalıdır.',
      },
      {
        term: 'Firmware Diffing (kdiff3 / BinDiff)',
        mechanismOrCommand: 'Eski vs Yeni Sürüm Karşılaştırması',
        howItWorksPlain: 'Yama notlarında gizli kalsa bile iki sürüm arasındaki kod farklarından tam olarak hangi güvenlik açığının düzeltildiğini gösterir.',
        defenseOrWarningNote: 'Yama yayınlandığı gün eski sürümlü cihazlar saldırıya açık hedef hâline gelir; hızlı OTA şarttır.',
      },
    ],
    page2AttackVector: {
      title: 'Router Ping Panelinde Komut Enjeksiyonu ve APK İçindeki Sabit Bulut Anahtarı',
      explanation:
        'Bir kamera üreticisi bulut şifrelemesi için tüm mobil uygulamalara aynı `.so` içi AES-ECB anahtarını gömerse, bu anahtarı JADx/Ghidra ile alan biri diğer kullanıcıların trafiğini çözebilir.',
      exampleScenario:
        'Modem arayüzündeki teşhis sayfasına `8.8.8.8; telnetd -l /bin/sh` yazılarak kök erişimi alınması.',
    },
    page2DefenseArchitecture: {
      title: 'Anahtarsız İstemci (ECDH/TLS) + `execve()` Gömülü Web + Güvenli OTA',
      explanation:
        'Mobil uygulama sabit sır taşımaz (OAuth2 + ECDH + Pinning), gömülü web formu `system()` çağırmaz ve OTA tüm filoyu hızla yamalar.',
      mitigationSummary:
        'Sıfır sabit anahtar + `execve()` argüman güvenliği + AES-GCM + hızlı OTA.',
    },
    page2HardeningChecklist: [
      'Android/iOS IoT uygulamalarını yayınlamadan JADx/strings ile kontrol edip sabit parola, API secret ve AES anahtarlarını kaldır.',
      'Gömülü web servislerinde dış komut çağıran `system()`/`popen()` fonksiyonlarını kaldırıp `execve()` + katı regex kullan.',
      'Mobil uygulamadan buluta ve cihaza giden isteklerde TLS + Sertifika Sabitleme (Pinning) ve ECB yerine GCM modu kullan.',
      'Güvenlik yamasını duyururken kullanıcıların otomatik OTA ile hızla güncellendiğinden emin ol.',
    ],
    page3TerminalSummary:
      'Bu uygulama komutları `jadx`/`apktool` yapısını incelemeyi, gömülü web kaynak kodunda tehlikeli `system()` çağrılarını taramayı ve iki sürüm arası `diff` almayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Anahtarı Java katmanı yerine C/C++ `.so` yerel kütüphanesine saklamak güvenli midir?',
        answer:
          'Hayır. Yalnızca incelemeyi biraz yavaşlatır; `strings`, Ghidra veya `radare2` ile yerel `.so` ikilisinin içindeki sabit anahtarlar da kolayca çıkarılır. Anahtar istemcide statik durmamalıdır.',
      },
      {
        question: 'Gömülü C/Linux cihazlarında neden `system()` yerine `execve()` önerilir?',
        answer:
          '`system()` girdiyi bir kabuk (`/bin/sh -c`) üzerinden yorumladığı için `;`, `&&` veya `` ` `` karakterleri ekstra komut çalıştırır; `execve()` ise kabuk açmadan doğrudan tek programı verilen argüman dizisiyle çalıştırır.',
      },
    ],
  },
  'iot-07-sdr-zigbee-ble': {
    analogyTitle: 'Sabit Telsiz Frekansı Yerine Bilgisayarla Her Radyo Kanalını Dinleyen Dijital Kulak (SDR)',
    analogyText:
      'Eski radyolar yalnızca fabrikada ayarlanan FM istasyonunu dinlerdi. **SDR (Yazılım Tanımlı Radyo)** ise antenden gelen ham dalgayı doğrudan bilgisayara aktarıp yazılımla isterseniz araba anahtarını, isterseniz akıllı ampulü veya uydu hava durumu verisini çözebilen evrensel bir dijital alıcıdır.',
    whyItMatters:
      'Akıllı evler, araç anahtarları, alarm sistemleri ve medikal sensörler kablodan değil havadan haberleşir; modülasyon ve radyo güvenliğini bilmeden kablosuz dünyayı koruyamazsınız.',
    page1DeepTheory: [
      '**SDR (Software-Defined Radio)** donanımı geleneksel analog filtre ve demodülatörlerin işini yazılıma taşır. Yalnız dinleme yapabilen ucuz **RTL-SDR** (24 MHz – 1.7 GHz) alıcıları radyo analizi için mükemmelken; **HackRF One**, **BladeRF** ve **USRP** hem dinleme (RX) hem kontrollü laboratuvar yayını (TX) yapabilir.',
      'Kablosuz verinin havadaki alfabesi **Modülasyondur**: Analog dünyada Genlik (**AM**) ve Frekans (**FM**) modülasyonları vardır. Dijital dünyada ise bitler genliği değiştirerek (**ASK / OOK** — garaj kapıları ve ucuz prizler), frekansı kaydırarak (**FSK** — telsizler, bazı araç sensörleri) veya fazı kaydırarak (**PSK / QAM** — Wi-Fi, 4G/5G ve yüksek hızlı modemler) taşınır.',
      'Radyo analizinde her zaman **yasal RF yayın kuralları** esastır: Pasif dinleme eğitici olmakla birlikte izinsiz lisanslı frekanslarda veya kamusal alanda TX yayın yapmak (Jamming / Replay) ağır telekom suçu doğurur; tüm TX deneyleri yalnız Faraday kafesi / kablo zayıflatıcı içinde yapılmalıdır.',
    ],
    page1SystemFlowSteps: [
      'Spektrum keşfi (`GQRX` / `SDR#`): Cihazın yayın yaptığı merkez frekans (ör. 433.92 MHz veya 868 MHz) şelale (Waterfall) grafiğinde görülür.',
      'Modülasyon teşhisi: Sinyalin genlik aç-kapa (`OOK/ASK`) mı yoksa iki ayrı frekans tepesi (`2-FSK`) mi ürettiği incelenir.',
      'Güvenli protokol tasarımı: Düz sabit kodlu OOK yerine kriptografik rolling code veya AES-CCM (ZigBee/BLE) kullanıldığı doğrulanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'RTL-SDR vs HackRF One',
        mechanismOrCommand: 'Yalnız Alıcı (RX) vs Alıcı+Verici (TX)',
        howItWorksPlain: 'RTL-SDR çok ucuz yalnızca dinleme (RX) yapan cihazdır; HackRF daha geniş bantta (1 MHz–6 GHz) hem RX hem TX yapabilir.',
        defenseOrWarningNote: 'TX özelliği yasal yetki olmadan ve Faraday yalıtımı dışında kullanılmamalıdır.',
      },
      {
        term: 'ASK / OOK Modülasyonu',
        mechanismOrCommand: 'Genlik Anahtarlamalı İletim',
        howItWorksPlain: 'Taşıyıcı sinyali açıp kapatarak (var=1, yok=0) basit veri ileten, eski garaj kumandası ve kablosuz zillerde yaygın yöntemdir.',
        defenseOrWarningNote: 'Genellikle şifreleme içermediği için sabit kodlu olanlar kolayca tekrarlanabilir.',
      },
      {
        term: 'FSK & PSK / QAM',
        mechanismOrCommand: 'Frekans & Faz Tabanlı Modülasyon',
        howItWorksPlain: '0 ve 1 bitlerini frekans veya faz açısı değişimleriyle daha gürültüye dayanıklı ve hızlı biçimde taşıyan modülasyonlardır.',
        defenseOrWarningNote: 'GQRX ve Inspectrum araçlarıyla kolayca görselleştirilebilir.',
      },
      {
        term: 'Faraday Kafesi / RF Zayıflatıcı',
        mechanismOrCommand: 'İzole Lab Yayın Güvenliği',
        howItWorksPlain: 'Laboratuvar TX sinyallerinin oda dışına ve gerçek çevre cihazlarına taşmasını önleyen fiziksel koruma kutusudur.',
        defenseOrWarningNote: 'RF laboratuvarlarında yasal uyum için zorunludur.',
      },
    ],
    page2AttackVector: {
      title: 'Şifresiz Sabit Kodlu 433 MHz Kapı Kumandasının Dinlenip Tekrarlanması',
      explanation:
        'Bir fabrika kapısı veya alarmı her basışta aynı sabit OOK bit dizisini yayınlıyorsa RTL-SDR ile otopark dışından dinlenen sinyal birebir çoğaltılabilir.',
      exampleScenario:
        'Sabit kodlu 433.92 MHz kablosuz alarm kumandasının tek seferlik sinyali kaydedilip daha sonra uzaktan kapının açılması.',
    },
    page2DefenseArchitecture: {
      title: 'Kriptografik Değişken Kod (Rolling Code) + Sayaçlı AES-CCM + RF Kalkan',
      explanation:
        'Her basışta tek kullanımlık kriptografik sayaçlı kod (KeeLoq/AES tabanlı modern değişken kod) veya ZigBee/BLE şifrelemesi zorunlu kılınır.',
      mitigationSummary:
        'Sabit OOK yasağı + kriptografik Rolling Code + sayaç penceresi + RF lab izolasyonu.',
    },
    page2HardeningChecklist: [
      'Fiziksel erişim veya alarm sistemlerinde ASLA sabit kodlu OOK/ASK radyo kumandası kullanma.',
      'Her pakette artan sayaç (Replay Protection) ve güçlü simetrik şifreleme (AES-128/256) doğrulaması ara.',
      'SDR TX (yayın) deneylerini yalnız RF kalkanlı kapalı alanda (Faraday) veya doğrudan koaksiyel zayıflatıcıyla yap.',
      'Cihaz üzerindeki anten ve FCC/CE spektrum etiketlerinden çalışma frekans bandını envantere kaydet.',
    ],
    page3TerminalSummary:
      'Bu SDR komutları bağlı RTL-SDR / HackRF cihazını kontrol etmeyi, belirli ISM frekansında güvenli pasif örnek kaydetmeyi ve spektrum bileşenini doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Modülasyon türlerinden `ASK/OOK` ile `FSK` şelale/zaman grafiğinde nasıl ayırt edilir?',
        answer:
          '`ASK/OOK` aynı tek frekans çizgisinde sinyalin tamamen kesilip geri gelmesiyle görünürken; `2-FSK` bir bit için biraz soldaki, diğer bit için biraz sağdaki iki ayrı paralel frekans tepesi arasında zıplar.',
      },
      {
        question: 'Neden RF güvenlik testlerinde HackRF ile doğrudan açık havada yayın (`TX`) yapmak risklidir?',
        answer:
          'Çünkü komşuların tıbbi cihazlarını, araç kumandalarını veya lisanslı haberleşme bantlarını bozabilir ve ulusal telekomünikasyon yasalarını ihlal eder.',
      },
    ],
  },
  'iot-08-firmware-emulasyon-fat-radare2': {
    analogyTitle: 'Fiziksel Cihaz Elinde Yokken İşlemciyi ve Ağ Kartını Bilgisayarında Canlandırmak',
    analogyText:
      'Çıkardığınız ARM veya MIPS firmware programı x86 dizüstünüzde doğrudan çalışamaz; ancak **QEMU** ile sanal bir işlemci, **Firmadyne / FAT** ile cihazın eksik donanım/NVRAM ayarlarını taklit ederek cihazın yönetim web arayüzünü kendi bilgisayarınızda çalıştırıp **radare2** ile kodun içine girebilirsiniz.',
    whyItMatters:
      'Cihazları bozmadan (Brick etmeden) ve yalnızca tek bir fiziksel cihaza bağlı kalmadan yüzlerce paralel dinamik web/ikili güvenlik testi yapmanın yolu emülasyondan geçer.',
    page1DeepTheory: [
      'Gömülü cihazlardan çıkan çalıştırılabilir dosyalar (`httpd`, `upnpd`) çoğunlukla **ARM**, **MIPS Little-Endian (`mipsel`)** veya **MIPS Big-Endian (`mipseb`)** mimarilerindedir. Statik analizde açık kaynak **`radare2` (veya Ghidra)**: fonksiyon listeleme (`afl`), assembly okuma (`pdf`), çağrı çapraz referansları (`axt`) ve string aramalarıyla (`izz`) gizli parolaları veya `strcpy` taşmalarını bulur.',
      'Dinamik test için iki yöntem vardır: **QEMU Kullanıcı Modu (`qemu-arm-static` / `chroot`)** tek bir ikili dosyayı kendi bilgisayarınızda hızlıca çalıştırır; ancak çoğu IoT web sunucusu açılışta donanım sürücüsü (`/dev/...`) ve **NVRAM** ayarlarını bekleyip çöker.',
      'İşte **FAT (Firmware Analysis Toolkit)** ve **Firmadyne** tam bu noktada devreye girer: Tam sistem QEMU çekirdeğini, sahte bir `libnvram` kütüphanesini ve sanal ağ köprüsünü otomatik kurarak firmware’in web arayüzünü canlı ağda ayağa kaldırır.',
    ],
    page1SystemFlowSteps: [
      'Mimari ve statik analiz: `file` ile CPU mimarisi (ARM/MIPSEL) tespit edilip `radare2` / Ghidra ile kritik fonksiyonlar (`system`, `strcpy`) incelenir.',
      'Tekil ikili emülasyonu: `chroot` içine kopyalanan `qemu-<arch>-static` ile basit ikililer ve kütüphane bağımlılıkları hızlıca sınanır.',
      'Tam sistem FAT/Firmadyne emülasyonu: NVRAM sahteleme ve sanal köprü ile gömülü web sunucusu ayağa kaldırılıp dinamik test (Fuzzing/ZAP) koşulur.',
    ],
    page2GlossaryRows: [
      {
        term: 'radare2 (`aaa`, `afl`, `pdf`, `axt`)',
        mechanismOrCommand: 'Terminal İkili Tersine Mühendislik',
        howItWorksPlain: 'Derlenmiş ikili dosyanın makine kodunu assembly’ye çevirip tehlikeli fonksiyon çağrılarını ve gizli dizgeleri inceler.',
        defenseOrWarningNote: 'Geliştiriciler `strcpy`/`sprintf` yerine sınır denetimli `strncpy`/`snprintf` kullanmalıdır.',
      },
      {
        term: 'QEMU User-Mode (`chroot`)',
        mechanismOrCommand: 'qemu-mipsel-static /bin/sh',
        howItWorksPlain: 'Yalnızca tek bir yabancı mimari ikili dosyasını kendi Linux çekirdeğiniz üzerinde anlık tercüme ederek çalıştırır.',
        defenseOrWarningNote: 'Donanım/NVRAM isteyen tam sistem açılışlarında yetersiz kalabilir.',
      },
      {
        term: 'FAT / Firmadyne + NVRAM Hook',
        mechanismOrCommand: 'Tam Sistem IoT Emülasyonu',
        howItWorksPlain: 'Cihazın donanım flash belleğindeki (NVRAM) eksik ayar çağrılarını `LD_PRELOAD` ile yanıtlayarak tam firmware’i çalıştırır.',
        defenseOrWarningNote: 'Cihazı fiziksel satın almadan veya yakmadan dinamik tarama yapmayı sağlar.',
      },
      {
        term: 'ELF Endianness (MIPSEL vs MIPSEB)',
        mechanismOrCommand: 'file httpd',
        howItWorksPlain: 'Baytların bellekte küçükten büyüğe mi (Little-Endian) büyükten küçüğe mi (Big-Endian) sıralandığını belirler; yanlış QEMU seçilirse dosya çalışmaz.',
        defenseOrWarningNote: 'Her zaman önce `file` komutuyla tam mimariyi doğrula.',
      },
    ],
    page2AttackVector: {
      title: 'Emüle Edilen Web İkilisinde `strcpy` Bellek Taşması ve Gizli Bakım Fonksiyonu',
      explanation:
        'Bir ağ geçidinin `httpd` ikilisi emüle edilip `radare2` ile `HTTP Authorization` fonksiyonu incelendiğinde yalnızca belirli bir gizli başlıkta çalışan yönetici arka kapısı keşfedilebilir.',
      exampleScenario:
        'FAT üzerinde ayağa kaldırılan eski bir router imajının yönetim API’sinde sınır kontrolsüz `strcpy` yüzünden DoS/RCE tetiklenmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Bellek Güvenli Derleme (RELRO/NX/Canary) + Güvenli C Fonksiyonları + CI Fuzzing',
      explanation:
        'Gömülü C/C++ ikilileri `-fstack-protector-strong`, `-D_FORTIFY_SOURCE=2` ve Full RELRO bayraklarıyla derlenir; `strcpy`/`sprintf` yasaklanır ve üretim öncesi emülasyon ortamında fuzzing’den geçirilir.',
      mitigationSummary:
        'Hardened derleme bayrakları + `snprintf`/`strncpy` + emülasyon fuzz testi.',
    },
    page2HardeningChecklist: [
      'Gömülü ELF dosyalarını derlerken Stack Canary, NX ve PIE/RELRO bellek korumalarını mutlaka aktif et.',
      'Kaynak kodda `strcpy`, `strcat`, `gets` ve `sprintf` kullanımını yasaklayıp boyut sınırlı sürümlere geç.',
      'Yayın öncesi firmware’i Firmadyne/QEMU içinde ayağa kaldırıp dinamik web/API güvenlik taraması uygula.',
      'Üretim cihazında gizli test, bakım veya arka kapı API uç noktası bırakmadığını `radare2`/Ghidra ile kontrol et.',
    ],
    page3TerminalSummary:
      'Bu komutlar `file` ile mimari öğrenmeyi, `qemu-arm-static` ile güvenli kullanıcı modu emülasyonunu ve `radare2` içinde fonksiyon/string incelemesini gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'IoT firmware analizinde tek başına `qemu-user-static` ne zaman yetmez ve neden FAT/Firmadyne gerekir?',
        answer:
          'İncelenen servis çalışırken cihazdaki fiziksel NVRAM çipinden ağ ayarlarını veya özel çekirdek modüllerini okumaya çalışıyorsa çöker; Firmadyne/FAT bu NVRAM çağrılarını taklit eden sahte sürücüyle tam sistemi çalıştırır.',
      },
      {
        question: '`radare2` içinde `axt` komutu güvenlik analistine ne kazandırır?',
        answer:
          'Bulunan bir gizli parola dizgesinin veya `system` fonksiyonunun kodun tam olarak hangi fonksiyonlarından çağrıldığını (Cross-Reference) göstererek zafiyete giden yolu saniyeler içinde buldurur.',
      },
    ],
  },
  'iot-09-sdr-gnuradio-rolling-code': {
    analogyTitle: 'Sabit Anahtarlı Eski Asma Kilit vs Her Basışta Değişen Tek Kullanımlık Şifreli Kumanda',
    analogyText:
      'Basit bir OOK kumandayı kaydedip ertesi gün çalmak (`Replay Attack`), aynı sabit anahtarın sesini teybe kaydetmek gibidir. Modern **Rolling Code (Değişken Kod)** sistemlerinde ise kumanda ile kapı arasında her basışta ileri atlayan senkronize bir şifreli sayaç vardır — eski kayıt ertesi saniye geçersizdir.',
    whyItMatters:
      'Araç kapılarından endüstriyel garaj sistemlerine kadar milyonlarca kablosuz kontrolcü ya sabit kod kullanmakta ya da **RollJam** (eşzamanlı bozma ve kaydetme) saldırısına karşı eksik zaman/sayaç doğrulaması taşımaktadır.',
    page1DeepTheory: [
      '**GNURadio Companion (GRC)** grafik blokları (`Osmocom Source` -> Alçak Geçiren Filtre -> `Complex to Mag` -> Dosya Havuzu) birleştirerek havadaki radyo dalgasını temiz temel bant sinyal (Baseband) olarak yakalamayı sağlar. Ardından yakalanan dosya ses düzenleyici **Audacity** veya **Inspectrum** içine açıldığında dikdörtgen darbeler gözle okunarak manuel **1 ve 0 bit dizisine** çözülebilir.',
      'Sabit kodlu bir OOK sistemde `hackrf_transfer` ile yakalanan sinyalin tekrar oynatılması (**Replay Attack**) alıcıyı açmaya yeter. Buna karşı geliştirilen **Rolling Code (Değişken Kod / KeeLoq)** mimarisinde verici ile alıcı paylaşılan bir gizli anahtar ve artan bir **Sayaç (Counter)** tutar; kullanılan eski kod kara listeye alınır.',
      'Ancak zayıf değişken kodlarda bile **RollJam Saldırısı** tehlikelidir: Saldırgan ilk basışta dar bantla alıcıyı kör edip (Jamming) geçerli 1. kodu kaydeder; kullanıcı tekrar basınca 2. kodu da yakalayıp yalnızca 1. kodu kapıya iletir, böylece elinde henüz hiç kullanılmamış **taze 2. kod** kalır. Kesin çözüm kısa zaman penceresi (Time Window) ile bayatlayan çift yönlü **Challenge-Response** kriptografisidir.',
    ],
    page1SystemFlowSteps: [
      'GRC ile sinyal yakalama: GNURadio akış grafiğinde gürültü filtrelenip genlik zarfı (`Complex to Mag`) kaydedilir.',
      'Darbe bit çözme: Audacity / Inspectrum’da geniş ve dar darbeler `1` / `0` bitlerine ve ön başlık (Preamble) yapısına çevrilir.',
      'Rolling Code ve Challenge-Response savunması: Tek kullanımlık sayaç + kısa geçerlilik süresi + çift yönlü doğrulama uygulanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'GNURadio Companion (GRC)',
        mechanismOrCommand: 'Source -> LPF -> Demod -> Sink',
        howItWorksPlain: 'Sürükle-bırak DSP bloklarıyla ham RF sinyallerini filtreleyen, çözen ve görselleştiren açık kaynak radyo stüdyosudur.',
        defenseOrWarningNote: 'Örnekleme hızı ve alçak geçiren filtre doğru ayarlanmazsa sinyalde taşma olur.',
      },
      {
        term: 'Bit Çözme (Pulse Width / Manchester)',
        mechanismOrCommand: 'Audacity / Inspectrum Analizi',
        howItWorksPlain: 'Yakalanan OOK sinyalindeki yüksek/alçak süre oranlarına bakarak ikili 0-1 bitlerini manuel çıkarma yöntemidir.',
        defenseOrWarningNote: 'Geliştiriciler veriyi kodlarken şifreleme kullanmadıkça özel bit dizilimi gizlilik sağlamaz.',
      },
      {
        term: 'Replay vs RollJam Saldırısı',
        mechanismOrCommand: 'Kayıt Tekrarı vs Geciktirilmiş Kod',
        howItWorksPlain: 'Replay eski sabit kodu aynen gönderir; RollJam ise ilk kodu bozup kullanılmamış ikinci kodu elinde tutarak tek yönlü Rolling Code’u aşar.',
        defenseOrWarningNote: 'Tek yönlü eski Rolling Code yerine çift yönlü Challenge-Response gerekir.',
      },
      {
        term: 'Çift Yönlü Challenge-Response',
        mechanismOrCommand: 'Alıcıdan Anlık Rastgele Nonce',
        howItWorksPlain: 'Kapı veya araç kumanda basılınca önce rastgele sayı (Challenge) yollar; kumanda bunu gizli anahtarla imzalayıp geri döner.',
        defenseOrWarningNote: 'Zaman sınırlı ve mesafe (UWB) doğrulamalı sistemler RollJam ve Relay’i kökten çözer.',
      },
    ],
    page2AttackVector: {
      title: 'Tek Yönlü Rolling Code Üzerinde RollJam / Sabit Kod Replay',
      explanation:
        'Kullanıcı arabasının veya garajının kapısını açmak için düğmeye bastığında alıcıya giden sinyal kesilir ve iki kod arka arkaya kaydedilirse, sonradan tek başına kapıyı açacak taze kod elde edilir.',
      exampleScenario:
        'Eski tek yönlü garaj kumandasında ilk basışta kapı açılmayıp ikinci basışta açılması durumunda elde kalan yedek kodun gece kullanılması.',
    },
    page2DefenseArchitecture: {
      title: 'Çift Yönlü AES Challenge-Response + Sıkı Zaman Penceresi + UWB Mesafe Ölçümü',
      explanation:
        'Tek yönlü şifresiz ve sabit/basit sayaçlı vericiler terk edilir; çift yönlü anlık rastgele Nonce doğrulaması ve zaman/mesafe kısıtı getirilir.',
      mitigationSummary:
        'AES Challenge-Response + tek kullanımlık Nonce + zaman/UWB sınırı.',
    },
    page2HardeningChecklist: [
      'Yeni RF kontrol ürünlerinde Replay ve RollJam’e karşı çift yönlü **Challenge-Response** (AES-128/ECC) protokolü tasarla.',
      'Alıcı tarafında daha önce kullanılmış sayaç/Nonce değerlerini kesinlikle reddet ve eski kod penceresini daralt.',
      'Modern araç ve yüksek güvenlik kapılarında röle (Relay) saldırısına karşı **UWB Time-of-Flight** mesafe kilidi kullan.',
      'Tüm SDR laboratuvar kayıt ve analizlerini yalnızca izole kendi cihazların üzerinde yürüt.',
    ],
    page3TerminalSummary:
      'Bu `hackrf_transfer` / GRC / Python örnekleri bir temel bant sinyal kaydının yalnızca pasif spektrum incelemesini ve güvenli Rolling Code sayaç mantığını doğrular.',
    page3ExamAndInterviewQA: [
      {
        question: 'Rolling Code kullanılmasına rağmen RollJam saldırısı teorik olarak nasıl mümkün olur?',
        answer:
          'Çünkü klasik tek yönlü Rolling Code’da alıcı ile verici arasında önceden belirlenmiş artan bir liste vardır; saldırgan ilk kodu bozup kullanılmamış ikinci kodu yakalayarak elinde geçerli bir sonraki bileti bekletebilir.',
      },
      {
        question: 'Challenge-Response (Sorgu-Yanıt) mimarisi hem Replay hem RollJam’i nasıl çözer?',
        answer:
          'Alıcı her işlem anında yepyeni tek kullanımlık rastgele bir sayı (`Challenge`) gönderir ve yanıtı yalnız birkaç yüz milisaniye içinde kabul eder; önceden kaydedilen hiçbir kod tekrar kullanılamaz.',
      },
    ],
  },
  'iot-10-zigbee-ble-gatt-mitm-sertlestirme': {
    analogyTitle: 'Ortak Akıllı Ev Ağı Anahtarını Postayla Açık Göndermek vs Cihazla Cihazı Gizli Eşleştirmek',
    analogyText:
      'ZigBee akıllı ampul/sensör ağları eğer kurulum anında tüm cihazların bildiği standart “varsayılan bağlantı anahtarıyla” (`Trust Center Link Key`) ağ anahtarını havada paylaşırsa etraftan dinleyen biri o anahtarı yakalar. Bluetooth LE (BLE) dünyasında ise **Just Works** eşleşmesi tıpkı şifre sormadan kapıyı açmak gibidir.',
    whyItMatters:
      'Akıllı evler, giyilebilir sağlık sensörleri ve endüstriyel otomasyonların neredeyse tamamı **ZigBee** veya **BLE (Bluetooth Low Energy)** üzerinde çalışır; doğru eşleştirme ve GATT yazma yetkisi olmadan veri gizliliği sağlanamaz.',
    page1DeepTheory: [
      '**ZigBee (IEEE 802.15.4)** 2.4 GHz bandında düşük güçle Mesh ağlar kurar ve **AES-128** şifrelemesi destekler; ancak en zayıf anı **Ağa Katılım (Pairing / Transport Key)** anıdır. Standart ZLL/ZHA cihazları ağ anahtarını havaya gönderirken herkesçe bilinen evrensel `ZigBeeAlliance09` anahtarıyla korursa o anda **KillerBee** (`zbdump` / `Wireshark`) ile dinleyen biri tüm ağ anahtarını ele geçirebilir. Çözüm cihaz özel **Install Code** tabanlı anahtar paylaşımıdır.',
      '**Bluetooth Low Energy (BLE)** ise cihaz işlevlerini **GATT (Generic Attribute Profile)** içinde **Servisler (Services)** ve **Özellikler (Characteristics)** ağacında sunar (Read, Write, Notify). `Ubertooth One`, `nRF Connect` veya `gatttool` ile keşfedilen bir kilidin “Kapıyı Aç” karakteristiği **şifreli ve kimlik doğrulamalı eşleşme (Pairing)** istemiyorsa yakındaki herkes yazma (`Write`) komutu yollayabilir.',
      'Ayrıca BLE’de **Just Works** modu MitM (Ortadaki Adam — `BTLEJuice` / `Gattacker`) saldırılarına açıktır. Gerçek güvenlik **LE Secure Connections (ECDH P-256)** + **Numeric Comparison veya Passkey** eşleştirmesi gerektirir.',
    ],
    page1SystemFlowSteps: [
      'GATT ve ZigBee keşfi: nRF Connect / gatttool ile BLE servis/karakteristikleri veya KillerBee ile ZigBee kanalı (11–26) pasif gözlemlenir.',
      'Yetki ve eşleştirme sınaması: Kritik GATT yazma işlemlerinin eşleşme/bağlanma (Bonding + Encryption) gerektirip gerektirmediği test edilir.',
      'Sertleştirme: ZigBee’de benzersiz Install Code zorunlu tutulur; BLE’de Just Works yerine ECDH Passkey/Numeric Comparison ve GATT izin koruması açılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'ZigBee Transport Key & Install Code',
        mechanismOrCommand: 'ZigBee 3.0 Cihaz Özel Anahtar',
        howItWorksPlain: 'Eski evrensel link anahtarı yerine her cihazın kutusundaki QR/Install Code ile ağ anahtarını güvenli teslim etmektir.',
        defenseOrWarningNote: '`ZigBeeAlliance09` varsayılan anahtarına düşen cihazlar ilk katılımda dinlenebilir.',
      },
      {
        term: 'BLE GATT (Service & Characteristic)',
        mechanismOrCommand: 'Read · Write · Notify UUID Ağacı',
        howItWorksPlain: 'BLE cihazındaki sensör verilerinin (Nabız) ve kontrol komutlarının (Kilit Aç) UUID ile adreslendiği veri modelidir.',
        defenseOrWarningNote: 'Kritik `Write` karakteristikleri mutlaka “Authenticated + Encrypted” izin seviyesine çekilmelidir.',
      },
      {
        term: 'Just Works vs LE Secure Connections',
        mechanismOrCommand: 'ECDH P-256 + Passkey/Numeric',
        howItWorksPlain: 'Just Works MitM doğrulaması yapmazken; LE Secure Connections Eliptik Eğri ECDH ve kullanıcı onaylı PIN/sayı doğrulaması kullanır.',
        defenseOrWarningNote: 'Kilit, ödeme ve sağlık cihazlarında `Just Works` kesinlikle yasaklanmalıdır.',
      },
      {
        term: 'Ubertooth One & BTLEJuice',
        mechanismOrCommand: 'BLE Dinleme & MitM Çerçevesi',
        howItWorksPlain: 'BLE reklam/bağlantı kanallarını izlemek ve kimlik doğrulamasız GATT trafiğine proxy olarak girmek için kullanılan test araçlarıdır.',
        defenseOrWarningNote: 'ECDH + Passkey eşleşmesi ve uygulama katmanı şifreleme MitM riskini keser.',
      },
    ],
    page2AttackVector: {
      title: 'Eşleştirme İstemeyen BLE GATT Yazma Karakteristiği & Just Works MitM',
      explanation:
        'Bir akıllı bisiklet kilidi veya tıbbi pompa BLE GATT “Aç/Kapat” karakteristiğinde bağlantı şifrelemesi zorunlu tutmazsa yakındaki herhangi bir telefon `gatttool` ile komutu doğrudan yazabilir.',
      exampleScenario:
        'Just Works modunda eşleşen bir sağlık bilekliği ile telefon arasına giren test vekilinin gelen kalp/glikoz verisini okuyup değiştirebilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'ZigBee 3.0 Install Code + BLE LE Secure Connections + Yetkili GATT',
      explanation:
        'ZigBee ağında yalnız Install Code ile katılım kabul edilir; BLE tarafında ise `Just Works` kapatılır, `Security Mode 1 Level 4` (ECDH + MITM korumalı eşleşme) ve rastgele BLE MAC adresleme açılır.',
      mitigationSummary:
        'ZigBee Install Code + BLE Mode 1 Level 4 (ECDH+MITM) + MAC Privacy.',
    },
    page2HardeningChecklist: [
      'ZigBee ağlarında ZigBee 3.0 **Install Code** zorunlu tut; eski ortak `ZigBeeAlliance09` açık katılımını kapat.',
      'BLE cihazlarında hassas tüm GATT Okuma/Yazma karakteristiklerini **Encryption + MITM Authentication (Mode 1 Level 4)** ile koru.',
      'Mümkün olan her cihazda `Just Works` yerine 6 haneli Passkey, Numeric Comparison veya NFC OOB eşleştirmesi kullan.',
      'Cihaz izlemeyi (Tracking) önlemek için BLE reklamlarında statik MAC yerine **Resolvable Private Address (MAC Randomization)** etkinleştir.',
    ],
    page3TerminalSummary:
      'Bu `bluetoothctl` / `gatttool` / KillerBee komutları yerel BLE cihazlarının GATT karakteristik izinlerini incelemeyi ve ZigBee güvenliğini doğrulamayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'BLE eşleştirmesinde `Just Works` modu neden akıllı kapı kilidi veya insülin pompası için kabul edilemez?',
        answer:
          'Çünkü `Just Works` hiçbir PIN, sayı doğrulaması veya dış kanal (OOB) kanıtı sormaz; ortadaki bir saldırgan (`BTLEJuice`) kendini cihaza telefon, telefona ise cihaz gibi tanıtarak şifreleme anahtarını iki tarafla ayrı ayrı kurup trafiği okuyabilir.',
      },
      {
        question: 'ZigBee ağlarında katılım anında neden özellikle `Install Code` önerilir?',
        answer:
          'Install Code her cihazın üretimi sırasında kutusuna basılan benzersiz bir anahtardır; böylece ağ anahtarı havadan gönderilirken bilinen genel bir anahtar yerine sadece o cihaza özel şifrelenerek teslim edilir.',
      },
    ],
  },
};
