import type { CyberModuleExtended } from './types';

export const KALI_EXTENDED: Record<string, CyberModuleExtended> = {
  'kali-01-hacking-temelleri': {
    analogyTitle: 'Bina Kilitlerini Çilingir Yetkisiyle Sınamak ile Hırsızlık Arasındaki Çizgi',
    analogyText:
      'Aynı tornavida bir hırsızın elinde haneye tecavüz aracıyken, bina yöneticisinin yazılı izniyle çalışan güvenlik denetçisinin elinde zayıf kapı menteşesini bulup güçlendirme aracıdır. Farkı belirleyen teknik komut değil, yazılı yetki ve etik amaçtır.',
    whyItMatters:
      'Etik hacking terminolojisini ve yasal sınırları net öğrenmeden yapılan her deneme, teknik niyet iyi olsa bile doğrudan suç kapsamına girer.',
    page1DeepTheory: [
      'Etik hacking, bir sistemin açıklarını gerçek saldırganlardan önce bulup kapatmak için aynı teknik düşünce tarzını **yazılı izin, belirlenmiş kapsam ve raporlama sorumluluğu** içinde uygulamaktır. Saldırgan zafiyeti gizlice istismar ederken etik uzman bulguyu kapatılabilir çözümlerle kurum yönetimine sunar.',
      'Hacker topluluğunda şapka renkleri niyet ve yasal izin üzerinden ayrılır: **Beyaz Şapka (White Hat)** sözleşmeli ve izinli savunmacıdır; **Siyah Şapka (Black Hat)** izinsiz zarar veren veya çıkar sağlayan saldırgandır; **Gri Şapka (Gray Hat)** izinsiz test yapıp sonra bildiren riskli alandır; **Hacktivist** ise siyasi/ideolojik amaçla siteleri hedef alır.',
      'Kurumsal savunma açısından hedefleri ve motivasyonları tanımak kritik önem taşır: İç tehditler (kızgın veya dikkatsiz çalışan), devlet destekli APT grupları, finansal amaçlı suç örgütleri ve otomatik tarama yapan deneyimsiz `Script Kiddie` aktörleri farklı alarm ve önlem seviyeleri gerektirir.',
    ],
    page1SystemFlowSteps: [
      'Yazılı izin ve kapsam (Scope): Test edilecek IP aralıkları, saatler ve yasaklı yıkıcı işlemler sözleşmeye bağlanır.',
      'Tehdit modeliyle yaklaşım: Kurumu hedefleyebilecek aktörlerin (iç tehdit, fidye grubu, web botu) muhtemel yolları çıkarılır.',
      'Kontrollü doğrulama ve raporlama: Zafiyet sisteme zarar vermeden kanıtlanır ve çözüm adımları yönetime sunulur.',
    ],
    page2GlossaryRows: [
      {
        term: 'Beyaz / Siyah / Gri Şapka',
        mechanismOrCommand: 'Yetki ve Etik Sınıflandırması',
        howItWorksPlain: 'Güvenlik testinin yazılı izin ve sözleşme kapsamında (Beyaz), izinsiz çıkar amacıyla (Siyah) veya izinsiz ama bildirim niyetiyle (Gri) yapılmasıdır.',
        defenseOrWarningNote: 'Gri şapkalı testler dahi çoğu ülkede bilişim suçu sayılır; her zaman yazılı onay alın.',
      },
      {
        term: 'APT (Gelişmiş Kalıcı Tehdit)',
        mechanismOrCommand: 'Devlet/Organize Uzun Süreli Sızma',
        howItWorksPlain: 'Aylar boyunca fark edilmeden ağda kalabilen, özel araçlar kullanan yüksek bütçeli tehdit gruplarıdır.',
        defenseOrWarningNote: 'Basit antivirüs yerine davranışsal EDR ve tehdit avcılığı gerektirir.',
      },
      {
        term: 'Script Kiddie',
        mechanismOrCommand: 'Hazır Araç Çalıştıran Acemi',
        howItWorksPlain: 'Arka plandaki mekaniği bilmeden internetten indirdiği otomatik tarama ve istismar araçlarını rastgele hedeflere atan kişidir.',
        defenseOrWarningNote: 'Gürültülü taramaları IDS/Fail2ban ile kolayca yakalanır ama yamasız sistemler için hâlâ tehlikelidir.',
      },
      {
        term: 'İç Tehdit (Insider Threat)',
        mechanismOrCommand: 'Yetkili Hesap Suistimali',
        howItWorksPlain: 'Kurum içindeki bir çalışanın bilerek veya oltalama/hata sonucu veri sızdırmasıdır.',
        defenseOrWarningNote: 'En az yetki ilkesi ve işten ayrılışta anlık hesap kapatma tek çözümdür.',
      },
    ],
    page2AttackVector: {
      title: 'Kapsam Dışına Çıkan Kontrolsüz Tarama ve Servis Kesintisi',
      explanation:
        'Test kapsamı ve saatleri net belirlenmeden agresif tarama veya stres testi başlatıldığında canlı müşteri veritabanı kilitlenebilir.',
      exampleScenario:
        'Sözleşmede yalnızca test alt alan adı yazılıyken yanlış IP bloğunun taranıp hastane veya ödeme portalının yavaşlatılması.',
    },
    page2DefenseArchitecture: {
      title: 'Yazılı Yetki Belgesi + İzole Test Alanı + Çoklu Aktör Savunması',
      explanation:
        'Her denetim öncesi RoE imzalanır; yıkıcı testler yalnız staging ortamında çalıştırılır ve canlı ağ iç/dış tehdit modellerine göre ayrıştırılır.',
      mitigationSummary:
        'İmzalı RoE + kapsamlı IP kontrolü + sürekli tehdit modelleme.',
    },
    page2HardeningChecklist: [
      'Test edeceğin her alan adı ve IP için yazılı, tarihli yetki belgesi (Authorization Letter) olmadan tek paket dahi gönderme.',
      'Kendi öğrenme çalışmalarını yalnız VirtualBox/VMware içindeki izole sanal makinelerde (DVWA, Metasploitable) yürüt.',
      'İşten ayrılan personelin VPN, e-posta ve bulut yetkilerini çıkış dakikasında iptal et.',
      'Dış ağa açık gereksiz portları kapatarak otomatik Script Kiddie botlarının yüzeyini sıfırla.',
    ],
    page3TerminalSummary:
      'Bu komutlar test öncesi kapsam doğrulaması yapmayı, hedefin IP adresinin izin verilen aralıkta olup olmadığını kontrol etmeyi ve çalışma günlüğü (script logging) başlatmayı gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Bir kurumun açık kapısını bulup sisteme girerek yöneticiye “açığınızı kapattım” diye mesaj atmak neden yasal değildir?',
        answer:
          'İyi niyetli olsa bile izinsiz erişim TCK 243 kapsamında suçtur ve kuruma ek risk ile sistem kesintisi maliyeti doğurabilir; resmi bug bounty veya yazılı izin şarttır.',
      },
      {
        question: 'Script Kiddie ile APT grubu arasındaki temel fark nedir?',
        answer:
          'Script Kiddie hazır araçlarla gürültülü ve rastgele hedeflere saldırırken; APT grubu sıfır gün veya özel yöntemlerle belirli bir hedefe sessizce ve aylarca kalıcı olacak şekilde sızar.',
      },
    ],
  },
  'kali-02-siber-saldirilar': {
    analogyTitle: 'Mahalle Postacısının Yerine Geçip Tüm Mektupları Kendi Kutuna Yönlendirmek',
    analogyText:
      'Yerel bir ağda ARP/DHCP sahteciliği yapmak, apartman girişindeki posta kutularının üzerindeki isim etiketlerini gizlice kendi numaranla değiştirmeye benzer; komşuların tüm fatura ve mektupları önce senin elinden geçer, sen okuyup sonra asıl kişiye bırakırsın.',
    whyItMatters:
      'Ağ saldırılarının temel mekaniğini (ARP, DHCP, DDoS, 12 zararlı yazılım türü) kavramadan ağ anahtarı sertleştirmesi ve zararlı tespiti doğru kurulamaz.',
    page1DeepTheory: [
      'Yerel ağda iletişim IP ile değil donanım (MAC) adresi üzerinden yürür; ARP protokolü kimlik doğrulama yapmadığı için saldırgan herkese “Modemin/Ağ Geçidinin MAC adresi benim” diyerek tüm trafiği kendi üzerinden geçirebilir (**ARP Spoofing / MitM**). Benzer şekilde **Rogue DHCP** saldırısında ağa sahte bir IP dağıtıcısı sokulup istemcilere sahte DNS sunucusu verilir.',
      'Zararlı yazılımlar (Malware) çalışma ve bulaşma biçimine göre 12 temel sınıfa ayrılır: Kendi kendini kopyalayan **Virüs** (konak dosya ister) ve **Solucan/Worm** (ağdan bağımsız yayılır), yararlı program kılığındaki **Truva Atı (Trojan)**, tuş okuyan **Keylogger**, şifreleyen **Ransomware**, gizlenen **Rootkit**, izinsiz reklam/izleme yapan **Adware/Spyware**, bot ordusu kuran **Botnet** ve bellek içi çalışan **Fileless Malware**.',
      '**DoS** tek kaynaktan, **DDoS** ise binlerce ele geçirilmiş zombi cihazdan (Botnet) hedefe kapasitesinin üzerinde bağlantı veya trafik yollayarak hizmeti ulaşılmaz kılar; SYN Flood, UDP Amplification (DNS/NTP) ve HTTP katmanı L7 taşmaları en yaygın türlerdir.',
    ],
    page1SystemFlowSteps: [
      'Ağ katmanı kandırması: Saldırgan yerel ağda sahte ARP yanıtı veya sahte DHCP teklifi yayınlayarak trafiği kendi kartına çeker.',
      'Zararlı bulaşması ve kalıcılık: Truva atı veya solucan üzerinden kurban cihaza inen yük (Payload) cihazı botnete dahil eder veya veri toplar.',
      'Savunma kalkanı: Switch portlarında DHCP Snooping + Dynamic ARP Inspection (DAI) açılır ve şifreli TLS + EDR ile ağ/uç nokta korunur.',
    ],
    page2GlossaryRows: [
      {
        term: 'ARP Spoofing (Zehirleme)',
        mechanismOrCommand: 'Sahte MAC-IP Eşlemesi',
        howItWorksPlain: 'Ağdaki cihazlara ağ geçidinin veya hedefin MAC adresinin kendi MAC adresi olduğunu bildirerek trafiği araya girip dinlemektir.',
        defenseOrWarningNote: 'Switch üzerinde Dynamic ARP Inspection (DAI) ve Port Security ile engellenir.',
      },
      {
        term: 'Rogue DHCP Saldırısı',
        mechanismOrCommand: 'Sahte Ağ Geçidi & DNS Dağıtımı',
        howItWorksPlain: 'Ağa yeni katılan bilgisayarlara gerçek yönlendiriciden hızlı yanıt verip sahte DNS adresi atama yöntemidir.',
        defenseOrWarningNote: 'Yönetilebilir switchlerde yalnız uplink portuna izin veren DHCP Snooping açılmalıdır.',
      },
      {
        term: 'Virüs vs Solucan (Worm)',
        mechanismOrCommand: 'Konak Dosya vs Ağ Yayılımı',
        howItWorksPlain: 'Virüs çalışmak için kullanıcının açtığı bir dosyaya tutunurken, solucan açık ağ portlarından insan müdahalesi olmadan yayılır.',
        defenseOrWarningNote: 'Ağ segmentasyonu ve SMB/RDP portlarının kapatılması solucanları durdurur.',
      },
      {
        term: 'DDoS & Amplifikasyon',
        mechanismOrCommand: 'Botnet + DNS/NTP Yansıtma',
        howItWorksPlain: 'Küçük istekleri sahte kaynak IP ile açık DNS/NTP sunucularına yollayıp dev yanıtları kurban IP’ye yönlendirmektir.',
        defenseOrWarningNote: 'BCP 38 IP spoofing filtresi ve Anycast CDN/WAF koruması kullanılmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Korumasız Ofis Switchinde Sahte DHCP ile DNS Yönlendirmesi',
      explanation:
        'DHCP Snooping kapalıysa ağa bağlanan tek bir zararlı cihaz kendisini ana DHCP sunucusu ilan edip tüm çalışanların internet trafiğini sahte DNS üzerinden geçirebilir.',
      exampleScenario:
        'Kafede veya ofiste Rogue DHCP çalıştıran bir cihazın bankacılık alan adını sahte yerel web sunucusuna çözmesi.',
    },
    page2DefenseArchitecture: {
      title: 'L2 Switch Sertleştirmesi (DAI + DHCP Snooping) + HTTPS/HSTS',
      explanation:
        'Switch üzerindeki tüm kullanıcı portları `untrusted` işaretlenir, yalnız gerçek yönlendirici portu `trusted` bırakılır; tüm web bağlantılarında HSTS ve sertifika kontrolü zorunlu tutulur.',
      mitigationSummary:
        'DHCP Snooping + Dynamic ARP Inspection + HTTPS/HSTS + Anycast DDoS kalkanı.',
    },
    page2HardeningChecklist: [
      'Kurumsal switchlerde tüm istemci portlarında DHCP Snooping ve Dynamic ARP Inspection (DAI) aktif et.',
      'Kullanılmayan ağ prizlerini port bazlı olarak kapat (Admin Shutdown) ve 802.1X NAC uygula.',
      'Web uygulamalarında DNS zehirlenmesine karşı HSTS ve TLS doğrulaması zorunlu kıl.',
      'DDoS riskine karşı SYN Cookies aç, hız sınırlandırma (Rate Limit) ve CDN arkası gizli origin IP uygula.',
    ],
    page3TerminalSummary:
      'Bu komutlar Linux ağında ARP tablosunu inceleyip aynı MAC’e sahip sahte IP çakışmalarını yakalamayı, ağ arayüzündeki DHCP yanıtlarını dinlemeyi ve paket sayımlarını izlemeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Aynı ağda ARP zehirlemesi yapıldığını kendi bilgisayarınızdan basitçe nasıl fark edebilirsiniz?',
        answer:
          '`arp -a` çıktısında varsayılan ağ geçidi IP’si ile başka bir makinenin IP’sinin birebir aynı MAC adresine eşlendiği görülür.',
      },
      {
        question: 'DDoS saldırısına karşı güvenlik duvarının önüne neden CDN veya bulut temizleme merkezi konur?',
        answer:
          'Kurumun fiziksel internet hattı dolduğunda şirket içi güvenlik duvarı ne kadar güçlü olursa olsun paketler zaten içeri giremeden hat tıkanır; trafik internet omurgasında CDN/Anycast tarafından emilmelidir.',
      },
    ],
  },
  'kali-03-linux-ve-kali-kurulumu': {
    analogyTitle: 'Kaputu Mühürlü Otomobil Yerine Her Vidası Açık Yarış Atölyesi',
    analogyText:
      'Standart masaüstü işletim sistemleri kullanıcı hata yapmasın diye motor kapağını kilitler; Linux ve özellikle Kali Linux ise ağ kartından çekirdek modüllerine kadar her parçayı doğrudan yönetebildiğin, hafif ve şeffaf bir mühendislik atölyesidir.',
    whyItMatters:
      'Güvenlik araçlarının çoğu Linux çekirdeğindeki ham soket (Raw Socket) ve ağ izleme yeteneklerine dayanır; doğru sanal makine izolasyonu kuramayan bir uzman kendi bilgisayarını da riske atar.',
    page1DeepTheory: [
      'Güvenlik uzmanlarının Linux tercih etmesinin temel nedeni yalnızca ücretsiz olması değil; **açık kaynak denetlenebilirliği**, **güçlü Bash komut satırı otomasyonu**, **ham ağ paketi oluşturma ve Wi-Fi monitör modu desteği** ve **modüler paket yönetimidir**. Kaynak kodu herkesçe incelenebildiği için gizli arka kapı riski minimumdur.',
      'Kali Linux günlük masaüstü işletim sistemi olarak değil, **sızma testi ve dijital adli tıp amaçlı uzman dağıtımı** olarak tasarlanmıştır. Bu yüzden ilk kurulumda mutlaka standart yetkili (`kali`) hesabı korunmalı, eski varsayılan `root/toor` alışkanlığından kaçınılmalı ve güçlü parola ile SSH anahtarı belirlenmelidir.',
      'Laboratuvar kurulumunda **Sanal Ağ Modu (NAT vs Host-Only vs Bridged)** hayati bir ayrımdır: Başkalarının cihazlarını görmeden güvenli alıştırma yapmak için saldırgan ve hedef sanal makineler aynı **Host-Only / Internal Network** içine konur; böylece tek bir paket bile gerçek dış ağa sızmaz.',
    ],
    page1SystemFlowSteps: [
      'İmaj doğrulama: İndirilen Kali ISO veya sanal makine imajının resmi SHA-256 özeti kontrol edilerek imajın kurcalanmadığından emin olunur.',
      'Sanal ağ yalıtımı: Hypervisor içinde izole bir dahili ağ (Host-Only/Internal) oluşturulup hedef zafiyetli makineler (Metasploitable vb.) aynı ağa alınır.',
      'Anlık görüntü (Snapshot) ve güncelleme: Temiz kurulum tamamlanır tamamlanmaz ilk anlık görüntü alınır ve depolar güncellenir.',
    ],
    page2GlossaryRows: [
      {
        term: 'SHA-256 İmza Doğrulaması',
        mechanismOrCommand: 'sha256sum kali-linux.iso',
        howItWorksPlain: 'İndirilen ISO dosyasının resmi Kali sitesindeki orijinal parmak iziyle birebir eşleşip eşleşmediğini kontrol eder.',
        defenseOrWarningNote: 'Doğrulanmamış ISO dosyası içinde arka kapılı sahte sürüm bulunabilir.',
      },
      {
        term: 'NAT vs Host-Only vs Bridged',
        mechanismOrCommand: 'Sanal Makine Ağ Mimarisi',
        howItWorksPlain: 'NAT VM’yi host IP’sinin arkasında gizler; Bridged gerçek ağa bağlar; Host-Only sadece sanal makineler arasında dış dünyadan kopuk lab kurar.',
        defenseOrWarningNote: 'Zafiyetli hedef makineleri (Metasploitable) ASLA Bridged moda alıp ev/okul ağına açma.',
      },
      {
        term: 'Snapshot (Anlık Görüntü)',
        mechanismOrCommand: 'VM Geri Yükleme Noktası',
        howItWorksPlain: 'Sanal makinenin o anki disk ve ayar durumunu kaydedip bozulduğunda saniyeler içinde eski hâline dönmeyi sağlar.',
        defenseOrWarningNote: 'Her büyük araç veya çekirdek değişikliği öncesinde yeni snapshot al.',
      },
      {
        term: 'Non-Root Varsayılan İlkesi',
        mechanismOrCommand: 'sudo + En Az Yetki',
        howItWorksPlain: 'Masaüstünde her programı sürekli root olarak açmak yerine yalnız ihtiyaç duyulan komutları sudo ile yükseltmektir.',
        defenseOrWarningNote: 'Tarayıcıda gezerken root yetkisi taşımak her XSS/dosya açığını tam sistem ele geçirmesine dönüştürür.',
      },
    ],
    page2AttackVector: {
      title: 'Kasten Zafiyetli Hedef Makineyi Bridged Ağda Çalıştırmak',
      explanation:
        'Öğrenmek için kurulan Metasploitable veya DVWA sanal makinesi yanlışlıkla Bridged ağ modunda çalıştırılırsa okuldaki/kafedeki herkes zafiyetli makineden içeri girip ana bilgisayara ulaşmaya çalışabilir.',
      exampleScenario:
        'Varsayılan `msfadmin/msfadmin` parolalı test makinesinin ortak Wi-Fi ağından IP alıp saniyeler içinde dış botlar tarafından ele geçirilmesi.',
    },
    page2DefenseArchitecture: {
      title: 'SHA-256 İmaj Kontrolü + Çift İzole Host-Only Laboratuvar',
      explanation:
        'İmaj bütünlüğü kontrol edilir, saldırgan ve kurban makineler izole iç ağa konur, internete erişim gerekiyorsa yalnız saldırgan VM’nin ikinci arayüzünde NAT açılır.',
      mitigationSummary:
        'SHA-256 doğrulama + Host-Only lab ağı + temiz Snapshot + sudo kullanımı.',
    },
    page2HardeningChecklist: [
      'İndirdiğin Kali kurulum dosyasının SHA-256 özetini resmi değerle mutlaka karşılaştır.',
      'İlk açılışta `passwd` ile güçlü bir parola belirle ve SSH açık ise şifre girişini kapat.',
      'Zafiyetli lab makinelerini yalnızca Host-Only / Internal ağ kartına bağla.',
      'Araç yüklemeye başlamadan önce ilk “Temiz Kurulum” snapshot’ını kaydet.',
    ],
    page3TerminalSummary:
      'Bu komutlar Kali sürüm ve çekirdek bilgisini doğrulamayı, ISO SHA-256 bütünlüğünü sınamayı ve ağ arayüzlerinin sanal ağ moduna göre IP dağılımını kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Sızma testi laboratuvarında Bridged ağ yerine neden Host-Only veya Internal Network tercih edilir?',
        answer:
          'Çünkü kasten güvensiz bırakılmış hedef makinelerin veya çalıştırılan zararlı/tarama paketlerinin gerçek ev, okul ya da şirket ağına sızmasını tamamen önler.',
      },
      {
        question: 'Kali Linux neden eski sürümlerdeki gibi doğrudan root oturumu açmak yerine standart kullanıcı + sudo yapısına geçmiştir?',
        answer:
          'Güvenlik araştırmacılarının internet tarayıcısı veya harici araç çalıştırırken tek bir hatada tüm sistemi riske atmaması ve en az yetki ilkesine uyulması için.',
      },
    ],
  },
  'kali-04-kali-temelleri-komutlar': {
    analogyTitle: 'Büyük Kütüphanede Tek Tuşla İlgili Sayfayı Çeken Arşiv Sistemi',
    analogyText:
      'Binlerce klasörü fareyle tek tek tıklayıp açmak saatler sürerken Linux komut satırı (`find`, `grep`, `|` boru hattı) tıpkı arşiv görevlisine “son 24 saatte değişen tüm günlük dosyalarını bul, içinde hata yazan satırları süz ve bana özetle” demek gibidir.',
    whyItMatters:
      'Siber güvenlik olaylarında sunucularda grafik arayüz bulunmaz; log analizi, paket kurulumu ve şüpheli dosya arama yalnızca terminal hızıyla çözülebilir.',
    page1DeepTheory: [
      'Linux dosya sistemi kök dizinden (`/`) başlayan tek bir ters ağaç yapısına sahiptir: Yapılandırmalar `/etc`, günlük dosyaları `/var/log`, kullanıcı ev dizinleri `/home`, çalışan sistem metrikleri sanal `/proc` altında toplanır. `pwd`, `ls -la`, `cd` ve `tree` komutları bu haritada yön bulmanın temelidir.',
      'Komut satırının gerçek gücü **Boru Hattı (`|`) ve Yönlendirme (`>`, `>>`)** mekanizmasından gelir: Bir komutun çıktısı başka bir komutun girdisine aktarılır (`cat auth.log | grep "Failed" | wc -l`). Böylece gigabaytlarca günlük dosyası saniyeler içinde filtrelenebilir.',
      '**APT (Advanced Package Tool)** ise Kali sisteminin güncel ve temiz kalmasını sağlar (`apt update && apt full-upgrade`). Yeni bir araç kurarken resmi Kali depoları dışındaki rastgele internet betiklerini körü körüne çalıştırmak güvenlik açığı doğurur.',
    ],
    page1SystemFlowSteps: [
      'Dizin ve dosya keşfi: `find` ve `locate` ile istenen uzantı, boyut veya değişim tarihine göre sistemdeki dosyalar bulunur.',
      'İçerik filtreleme ve borulama: `grep -rnE` ve `awk`/`sort`/`uniq` zinciriyle loglar içindeki kritik satırlar ve tekrar sayıları ayıklanır.',
      'Güvenli paket yönetimi: `apt update` paket dizinini tazeler, `apt upgrade` imzalı depolar üzerinden güvenlik yamalarını yükler.',
    ],
    page2GlossaryRows: [
      {
        term: 'find & locate',
        mechanismOrCommand: 'find /var/log -name "*.log" -mtime -1',
        howItWorksPlain: 'find diskte gerçek zamanlı ad, boyut, tarih ve izin araması yaparken; locate önceden indekslenmiş veritabanından anında sonuç döner.',
        defenseOrWarningNote: 'Yeni oluşan dosyaları görmek için `updatedb` çalıştır veya doğrudan `find` kullan.',
      },
      {
        term: 'grep & Boru Hattı (|)',
        mechanismOrCommand: 'grep -i "error" dosya | sort | uniq -c',
        howItWorksPlain: 'Dosya veya komut çıktısı içinde metin/regex kalıbını arar ve sonuçları bir sonraki komuta aktarır.',
        defenseOrWarningNote: 'Brute-force saldırılarını en hızlı yakalayan log analiz kombinasyonudur.',
      },
      {
        term: 'Yönlendirme (> ve >>)',
        mechanismOrCommand: '> Üzerine Yaz · >> Sona Ekle',
        howItWorksPlain: 'Standart çıktıyı (`stdout`) ekrana basmak yerine belirtilen dosyaya yazar.',
        defenseOrWarningNote: 'Tek `>` var olan önemli bir log dosyasını sıfırlayabileceği için dikkatle kullanılmalıdır.',
      },
      {
        term: 'APT Paket Yönetimi',
        mechanismOrCommand: 'apt update && apt install',
        howItWorksPlain: 'GPG imzalı resmi depolardan bağımlılıklarıyla birlikte yazılım kurar ve günceller.',
        defenseOrWarningNote: 'Güvenilmeyen üçüncü parti PPA/depo eklemek sisteme zararlı sokabilir.',
      },
    ],
    page2AttackVector: {
      title: 'Kök Dizinde Yanlış Yönlendirme veya Yetkisiz Betik Çalıştırma',
      explanation:
        'İnternetten kaynağı doğrulanmadan indirilen bir bash betiğini `curl ... | sudo bash` ile çalıştırmak gizli bir arka kapıyı root yetkisiyle sisteme kurabilir.',
      exampleScenario:
        'Sahte bir güvenlik aracı deposunu `/etc/apt/sources.list` içine ekleyip güncellemeyle birlikte sisteme kripto madenci/arka kapı yüklenmesi.',
    },
    page2DefenseArchitecture: {
      title: 'Yalnız İmza Doğrulamalı APT + Salt Okunur Log İnceleme',
      explanation:
        'Depolar `/etc/apt/sources.list.d` içinde GPG anahtarlarıyla doğrulanır; log incelemelerinde orijinal dosyaya asla yazılmaz (`less`, `grep`, `uniq`).',
      mitigationSummary:
        'GPG imzalı APT + kaynak kod incelemesi + salt-okunur log analizi.',
    },
    page2HardeningChecklist: [
      'İnternetten indirdiğin kurulum betiklerini çalıştırmadan önce mutlaka `less` ile okuyup içeriğini gör.',
      'Paket güncellemesinde `apt update && apt full-upgrade` sonrası `apt autoremove` ile eski kalıntıları temizle.',
      'Şüpheli kimlik doğrulama denemelerini görmek için `/var/log/auth.log` incelemesini `grep` ve `uniq -c` ile prova et.',
      'Önemli çıktı dosyalarını yönlendirirken mevcut dosyanın üzerine yazmamak için `>>` tercih et.',
    ],
    page3TerminalSummary:
      'Bu temel terminal pratikleri dosya bulma, `/var/log/auth.log` içinde başarısız oturum denemelerini gruplama ve Kali depolarını güvenle güncellemeyi adım adım gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: '`apt update` ile `apt upgrade` arasındaki fark nedir?',
        answer:
          '`apt update` yalnızca depolardaki güncel paket ve sürüm listesini indirir; `apt upgrade` ise kurulu paketlerin yeni sürümlerini indirip sistemde uygular.',
      },
      {
        question: 'Tek büyüktür (`>`) ile çift büyüktür (`>>`) arasındaki kritik fark nedir?',
        answer:
          'Tek büyüktür (`>`) hedef dosyanın içindeki eski veriyi silip sıfırdan yazar; çift büyüktür (`>>`) ise eski veriyi koruyarak yeni çıktıyı dosyanın sonuna ekler.',
      },
    ],
  },
  'kali-05-ag-tarama-kablosuz-bluetooth': {
    analogyTitle: 'Karanlık Odada Her Kapıyı Çalıp Hangisinin Cevap Verdiğini Dinlemek',
    analogyText:
      'Bir ağda keşif yapmak elindeki feneri her odaya tutup içeriden ses gelip gelmediğini kontrol etmeye, kablosuz ağ ve Bluetooth taraması ise havadaki radyo anonslarını dinleyen alıcıyla hangi cihazların yayın yaptığını saptamaya benzer.',
    whyItMatters:
      'Kurum ağında unutulmuş açık portları, zayıf Wi-Fi şifrelemesini veya sürekli açık Bluetooth keşif modunu kendiniz tarayıp kapatmazsanız saldırganlar dakikalar içinde bulur.',
    page1DeepTheory: [
      'Ağ yönetimi ve tarama **IP, Ağ Maskesi, Ağ Geçidi ve DNS** sorgularıyla başlar: `ip a` (veya eski `ifconfig`) arayüzün IP/MAC bilgisini, `ip route` paketlerin hangi geçitten çıkacağını, `dhclient` otomatik IP talebini ve `dig` / `nslookup` alan adı-IP çözümlemesini (A, MX, TXT/SPF kayıtları) gösterir.',
      'Kablosuz ağ (Wi-Fi) güvenliğinde klasik ağ kartları yalnız kendi MAC adresine gelen paketleri işler; güvenlik denetiminde ise kart **Monitör Moduna (`airmon-ng`)** alınarak havadaki tüm yönetim çerçeveleri (`Beacon`, `Probe Request`) pasif olarak incelenir. Zayıf WEP ve eski WPA-TKIP artık saniyeler içinde kırılabildiği için minimum **WPA2-AES (CCMP)** veya **WPA3-SAE** kullanılmalıdır.',
      'Bluetooth (`BlueZ`, `hciconfig`, `hcitool`, `bluetoothctl`) tarafında ise **Discoverable (Keşfedilebilir)** modu gereksiz yere açık bırakılan kulaklık, yazıcı veya araç kitleri cihaz MAC takibine (Bluejacking/Bluesnarfing) ve zayıf eşleştirme saldırılarına açık kalır.',
    ],
    page1SystemFlowSteps: [
      'Yerel ağ ve DNS teşhisi: `ip a` ve `dig` ile ağ arayüzü, alt ağ maskesi, yönlendirici ve DNS kayıtları incelenir.',
      'Aktif ve pasif keşif: İzinli ağda `nmap` veya `arp-scan` ile canlı hostlar ve açık portlar haritalanır.',
      'Kablosuz/Bluetooth sertleştirme: Monitör/tarama ile tespit edilen eski şifreleme (WEP/WPS) ve açık Bluetooth görünürlüğü kapatılır.',
    ],
    page2GlossaryRows: [
      {
        term: 'ip a / ifconfig & dhclient',
        mechanismOrCommand: 'Ağ Arayüzü & DHCP Yönetimi',
        howItWorksPlain: 'Ağ kartının IP/MAC adresini, link durumunu görüntüler ve DHCP sunucusundan yeni IP kiralamayı tetikler.',
        defenseOrWarningNote: 'Statik sunucularda IP değişimini önlemek için Netplan/NetworkManager sabit yapılandırılır.',
      },
      {
        term: 'dig & DNS Kayıtları',
        mechanismOrCommand: 'dig example.com ANY +short',
        howItWorksPlain: 'Alan adının A (IPv4), AAAA (IPv6), MX (E-posta) ve TXT (SPF/DMARC) DNS kayıtlarını doğrudan sorgular.',
        defenseOrWarningNote: 'Eksik TXT/SPF kayıtları kurum adına sahte e-posta atılmasına izin verir.',
      },
      {
        term: 'Wi-Fi Monitör Modu',
        mechanismOrCommand: 'airmon-ng / iwconfig',
        howItWorksPlain: 'Kablosuz ağ kartının bir ağa bağlanmadan ortamdaki tüm 802.11 çerçevelerini pasif olarak yakalama modudur.',
        defenseOrWarningNote: 'WPS PIN özelliği modemlerde mutlaka kapatılmalı, WPA2/WPA3 kullanılmalıdır.',
      },
      {
        term: 'BlueZ Bluetooth Denetimi',
        mechanismOrCommand: 'bluetoothctl / hcitool scan',
        howItWorksPlain: 'Linux üzerinde Bluetooth bağdaştırıcılarını yöneten resmi yığınla yakındaki keşfedilebilir cihazları listeler.',
        defenseOrWarningNote: 'Kullanılmadığında Bluetooth kapatılmalı ve “Görünürlük” kapalı tutulmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'WPS Özelliği Açık WPA2 Modem ve Sürekli Görünür Bluetooth Cihazı',
      explanation:
        'Birçok yönlendirici güçlü WPA2 parolası kullansa bile varsayılan açık bırakılan 8 haneli WPS PIN özelliği birkaç saatlik brute-force denemesiyle gerçek parolayı ele verir.',
      exampleScenario:
        'Ofis yönlendiricisinde WPS açık bırakıldığı için bina dışından 4 saatte Wi-Fi parolasının kırılıp iç ağa sızılması.',
    },
    page2DefenseArchitecture: {
      title: 'WPA2-AES / WPA3-SAE + WPS Kapalı + Misafir VLAN İzolasyonu',
      explanation:
        'Yönlendiricilerde WPS tamamen devre dışı bırakılır, kurumsal Wi-Fi için mümkünse 802.1X EAP-TLS kullanılır ve Bluetooth keşif modu kapalı tutulur.',
      mitigationSummary:
        'WPS kapatma + WPA3/WPA2-AES + misafir Wi-Fi izolasyonu + gizli Bluetooth.',
    },
    page2HardeningChecklist: [
      'Modem ve erişim noktalarında WPS (Wi-Fi Protected Setup) buton/PIN özelliğini tamamen kapat.',
      'Şifreleme protokolü olarak eski WEP ve TKIP yerine yalnızca AES (CCMP) veya WPA3 seç.',
      'Misafir Wi-Fi ağını iç ofis/sunucu ağından ayrı VLAN içine alıp İstemci İzolasyonu (AP Isolation) aç.',
      'Sunucu ve dizüstü cihazlarda kullanılmayan Bluetooth ve Wi-Fi bağdaştırıcılarını kapalı tut.',
    ],
    page3TerminalSummary:
      'Bu terminal komutları ağ arayüzünü doğrulamayı, DNS kayıtlarını sorgulamayı, kablosuz arayüz modunu kontrol etmeyi ve Bluetooth tarama durumunu görmeyi öğretir.',
    page3ExamAndInterviewQA: [
      {
        question: '`iwconfig` ile `ifconfig` (veya `ip a`) arasındaki fark nedir?',
        answer:
          '`ifconfig`/`ip a` tüm kablolu ve kablosuz ağ kartlarının IP/MAC ayarlarını yönetirken; `iwconfig` özellikle kablosuz (Wi-Fi) kartların SSID, frekans kanalı, sinyal gücü ve çalışma modunu (Managed/Monitor) ayarlar.',
      },
      {
        question: 'Yüksek karmaşıklıkta bir Wi-Fi parolası varken WPS neden mutlaka kapatılmalıdır?',
        answer:
          'Çünkü WPS PIN mekanizması 8 haneli (pratikte 11.000 olasılığa indirgenebilen) sayısal bir koddur ve kırıldığında uzun Wi-Fi parolasını doğrudan ele verir.',
      },
    ],
  },
  'kali-06-dosya-izinleri-surecler-ssh-mysql': {
    analogyTitle: 'Her Çalışana Yalnız Kendi Masasının Anahtarını ve Çalışma İzni Kartını Vermek',
    analogyText:
      'Bir hastanede herkesin ameliyat odasının anahtarını taşıması ne kadar tehlikeliyse, Linux sunucuda her dosyanın `777` iznine sahip olması veya gereksiz programların root yetkisiyle çalışması da aynı ölçüde tehlikelidir.',
    whyItMatters:
      'Sunucu sızmalarının büyük çoğunluğu hatalı dosya izinleri (`chmod 777` / `SUID`), açık parola tabanlı SSH ve zayıf veritabanı hesapları yüzünden tam yetki ele geçirmeye (Privilege Escalation) dönüşür.',
    page1DeepTheory: [
      'Linux dosya izinleri üç grup (**Sahip/User, Grup/Group, Diğerleri/Others**) ve üç hak (**Okuma `r=4`, Yazma `w=2`, Çalıştırma `x=1`**) üzerinden hesaplanır. Örneğin `750` sahibi tam yetkili, grubu okuyup çalıştırabilir, diğer herkesi tamamen yetkisiz kılar. Özel bitler olan **SUID** (dosya sahibinin yetkisiyle çalışır) ve **SGID** yanlış dosyalara verilirse yetki yükseltme kapısına dönüşür.',
      'Çalışan programları (`ps aux`, `top`) izlemek, gerektiğinde işlem önceliğini değiştirmek (`nice`, `renice`), sorunlu veya şüpheli süreci durdurmak (`kill -9 PID`) ve zamanlanmış görevleri (`/etc/crontab`) denetlemek sistem yöneticisinin günlük güvenlik rutinidir.',
      'Uzaktan yönetim için **OpenSSH** ve veri katmanında **MySQL** sertleştirmesi kritik önem taşır: SSH’ta `PermitRootLogin no` ve parola girişi kapatılıp yalnız Ed25519 SSH anahtarı kullanılmalı; MySQL’de `mysql_secure_installation` ile test veritabanları ve uzaktan root girişi kaldırılmalıdır.',
    ],
    page1SystemFlowSteps: [
      'İzin ve SUID denetimi: Kritik sistem dosyalarında `chmod` değerleri ve beklenmedik SUID bitleri düzenli olarak taranır.',
      'Süreç ve Cron gözlemi: Anormal CPU kullanan süreçler ve `/etc/cron*` içindeki zamanlanmış komutlar kontrol edilir.',
      'Servis sertleştirme: OpenSSH anahtar tabanlı doğrulamaya geçirilir ve MySQL yalnızca `127.0.0.1` arayüzünden uygulama kullanıcısıyla dinletilir.',
    ],
    page2GlossaryRows: [
      {
        term: 'r (4) · w (2) · x (1) İzinleri',
        mechanismOrCommand: 'chmod 640 / chmod 750',
        howItWorksPlain: 'Dosya ve dizinlerde Sahip, Grup ve Diğerlerinin okuma, değiştirme ve çalıştırma haklarını ikili/sekizli sayılarla belirler.',
        defenseOrWarningNote: 'Üretim ortamında asla kolaylık olsun diye `chmod 777` kullanma.',
      },
      {
        term: 'SUID / SGID Özel Biti',
        mechanismOrCommand: 'find / -perm -4000 2>/dev/null',
        howItWorksPlain: 'Çalıştırılabilir bir dosyanın, komutu çalıştıran kullanıcının değil dosya sahibinin (çoğunlukla root) yetkisiyle yürütülmesini sağlar.',
        defenseOrWarningNote: 'Metin düzenleyiciler veya yorumlayıcılara SUID verilmesi anında root ele geçirmeye yol açar.',
      },
      {
        term: 'Süreç & Zamanlama Yönetimi',
        mechanismOrCommand: 'ps aux / kill / crontab -l',
        howItWorksPlain: 'Çalışan arka plan süreçlerini listeler, durdurur ve belirli aralıklarla otomatik tetiklenecek görevleri yönetir.',
        defenseOrWarningNote: 'Saldırganlar kalıcılık için sıkça gizli `crontab` satırları ekler.',
      },
      {
        term: 'OpenSSH & MySQL Sertleştirme',
        mechanismOrCommand: 'sshd_config & bind-address',
        howItWorksPlain: 'SSH üzerinden doğrudan root ve parola girişini engelleyip MySQL portunun (3306) dış internete kapatılmasını sağlar.',
        defenseOrWarningNote: 'SSH anahtar çifti Ed25519 + parola korumalı özel anahtar ile saklanmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'SUID Biti Unutulmuş Yardımcı Araç veya 777 Cron Betiği Üzerinden Root Olma',
      explanation:
        'Root kullanıcısının her dakika çalıştırdığı bir yedekleme betiği `chmod 777` ise düşük yetkili bir kullanıcı betiğin sonuna kendi eklediği komutla saniyeler içinde tam sistem yöneticisi olabilir.',
      exampleScenario:
        'Bir web uygulamasındaki basit dosya okuma/yazma hatasından sunucuya giren saldırganın herkese yazılabilir `/opt/backup.sh` cron görevini değiştirerek root shell alması.',
    },
    page2DefenseArchitecture: {
      title: 'Sıkı İzin Politikası + SUID Beyaz Listesi + SSH Anahtar Doğrulaması',
      explanation:
        'Yapılandırma dosyaları `640`, çalıştırılabilir betikler `750` (root sahipli) tutulur; SSH yalnızca anahtarla çalışır ve MySQL yerel soketten hizmet verir.',
      mitigationSummary:
        'Sıfır 777 izni + SUID denetimi + SSH anahtar doğrulaması + 127.0.0.1 DB kilidi.',
    },
    page2HardeningChecklist: [
      '`find / -perm -4000` çıktısını düzenli inceleyip gereksiz SUID dosyalarını (`chmod u-s`) temizle.',
      '`/etc/ssh/sshd_config` içinde `PermitRootLogin no` ve `PasswordAuthentication no` ayarını aktif et.',
      'MySQL içinde `mysql_secure_installation` çalıştır ve `bind-address = 127.0.0.1` ile dış erişimi kapat.',
      'Tüm cron görevlerinin ve betik dosyalarının yalnız `root` tarafından yazılabilir (`700`/`750`) olduğundan emin ol.',
    ],
    page3TerminalSummary:
      'Bu uygulama komutları dosya izinlerini okumayı, tehlikeli SUID dosyalarını ve tüm kullanıcıların yazabileceği dizinleri tespit etmeyi, SSH ve süreç kontrolünü gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Bir yapılandırma dosyasına `chmod 600 gizli.env` vermek ne anlama gelir?',
        answer:
          'Yalnızca dosyanın sahibi okuyup yazabilir (`4+2=6`); aynı gruptaki veya sistemdeki diğer hiçbir kullanıcı dosyayı okuyamaz ve çalıştıramaz (`0`, `0`).',
      },
      {
        question: 'SSH hizmetinde parola yerine neden SSH Anahtar Çifti (Public/Private Key) önerilir?',
        answer:
          'Kısa parolalar kaba kuvvet (Brute-Force) ile tahmin edilebilirken, Ed25519 veya 4096-bit RSA anahtar çiftleri matematiksel olarak tahmin edilemez ve otomasyonla güvenle yönetilebilir.',
      },
    ],
  },
  'kali-07-siber-guvenlik-cia-iot-yedeklilik': {
    analogyTitle: 'Kapalı Zarf (Gizlilik), Mühür (Bütünlük), Nöbetçi (Erişilebilirlik) ve Yedek Jeneratör',
    analogyText:
      'Bir hastanenin hasta dosyasını kilitli dolaba koyması Gizlilik, sayfaların değiştirilmediğini ıslak imza ile doğrulaması Bütünlük, elektrik kesilse bile acil jeneratörle sisteme erişebilmesi ise Erişilebilirlik ve Tek Hata Noktasını (SPOF) ortadan kaldırmaktır.',
    whyItMatters:
      'Büyük veri ve IoT çağında sistemler yalnız siber saldırılara değil donanım arızalarına ve elektrik/ağ kesintilerine karşı da ayakta kalacak şekilde yedekli tasarlanmalıdır.',
    page1DeepTheory: [
      'Bilgi güvenliğinin evrensel pusulası **CIA (Türkçe GBK) Üçlüsüdür**: **Gizlilik (Confidentiality)** veriye yalnız yetkili kişilerin erişebilmesi (şifreleme, RBAC); **Bütünlük (Integrity)** verinin yolda veya diskte izinsiz değiştirilmediğinin garantisi (SHA-256 hash, dijital imza); **Erişilebilirlik (Availability)** ise meşru kullanıcının ihtiyaç duyduğunda sisteme kesintisiz ulaşabilmesidir (RAID, Load Balancer, Yedeklilik).',
      '**IoT (Nesnelerin İnterneti)** ve **Büyük Veri (Big Data)** bu üçlüyü zorlar; çünkü milyonlarca sensör sınırlı işlemci gücüyle veri toplar ve çoğu zaman şifresiz protokolle buluta gönderir. Tek bir akıllı kamera veya termostat ağdaki diğer sistemlere açılan kapı hâline gelebilir.',
      'Mühendislikte **SPOF (Single Point of Failure — Tek Hata Noktası)** arızalandığında tüm sistemi çökerten tekil bileşendir (tek güç kaynağı, tek disk, tek veritabanı). Yedekli güç (UPS), RAID disk dizisi, çok bölgeli sunucu ve düzenli yedekleme SPOF riskini yok eder.',
    ],
    page1SystemFlowSteps: [
      'CIA denge analizi: Verinin en hassas gereksinimi (gizlilik mi, kesintisiz çalışma mı, değişmezlik mi) belirlenir.',
      'IoT ve Büyük Veri izolasyonu: Akıllı cihazlar ayrı IoT VLAN’ına konur ve kişisel veriler toplanırken anonimleştirilir.',
      'SPOF eliminasyonu: Tek sunucu/tek hat yapıları yük dengeleyici (Load Balancer), aktif-pasif yedeklilik ve test edilmiş yedeklerle desteklenir.',
    ],
    page2GlossaryRows: [
      {
        term: 'Gizlilik (Confidentiality)',
        mechanismOrCommand: 'AES-256 + TLS 1.3 + RBAC',
        howItWorksPlain: 'Bilginin yetkisiz gözlerden şifreleme ve sıkı erişim denetimi ile saklanmasıdır.',
        defenseOrWarningNote: 'Hem disk üzerinde (at-rest) hem ağda (in-transit) sağlanmalıdır.',
      },
      {
        term: 'Bütünlük (Integrity)',
        mechanismOrCommand: 'SHA-256 / HMAC / Dijital İmza',
        howItWorksPlain: 'Verinin tek bir bitinin bile yetkisiz veya hatalı biçimde değişmediğini kanıtlama özelliğidir.',
        defenseOrWarningNote: 'İndirilen yazılımlar ve log kayıtları mutlaka özet değeriyle doğrulanmalıdır.',
      },
      {
        term: 'Erişilebilirlik (Availability)',
        mechanismOrCommand: 'HA Cluster · RAID · DDoS Kalkanı',
        howItWorksPlain: 'Hizmetin donanım arızası veya saldırı altında bile yetkili kullanıcılara zamanında yanıt vermesidir.',
        defenseOrWarningNote: 'Yedek alma kadar geri dönme süresi (RTO) de ölçülmelidir.',
      },
      {
        term: 'SPOF (Tek Hata Noktası)',
        mechanismOrCommand: 'Redundancy & Failover',
        howItWorksPlain: 'Sistemdeki tek bir disk, kablo, sunucu veya uzmanın devre dışı kalmasıyla her şeyin durması riskidir.',
        defenseOrWarningNote: 'Kritik her bileşende en az N+1 yedeklilik planlanmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Varsayılan Parolalı Akıllı Kamera Üzerinden Şirket Ağını Çökertme',
      explanation:
        'Kurumsal ağa takılan IoT cihazlarının varsayılan şifresi değiştirilmezse ve ağ ayrımı yoksa cihaz hem botnet saldırısına katılır hem de tek merkezî yönlendiriciyi kilitleyerek erişilebilirliği bozar.',
      exampleScenario:
        'Varsayılan şifreli bir ağ kamerasının Mirai benzeri bir solucanla enfekte olup şirketin tek internet çıkış hattını DDoS trafiğiyle tıkaması.',
    },
    page2DefenseArchitecture: {
      title: 'CIA Dengeli Mimari + IoT VLAN + N+1 Yedeklilik',
      explanation:
        'IoT cihazları kurumsal ağdan izole VLAN’da tutulur; veriler SHA-256/TLS ile korunur ve kritik sunucularda SPOF yaratmayacak aktif-pasif yedeklilik kurulur.',
      mitigationSummary:
        'CIA uyumlu şifreleme/özetleme + izole IoT ağı + N+1 SPOF önleme.',
    },
    page2HardeningChecklist: [
      'Her kritik sistem için gizlilik, bütünlük ve erişilebilirlik gereksinimlerini ayrı ayrı derecelendir.',
      'Tüm IoT cihazlarını kendi özel VLAN’ında internete çıkar ve şirket içi sunuculara erişimini yasakla.',
      'Mimari şemadaki tüm Tek Hata Noktalarını (tek disk, tek firewall, tek anahtar kişi) işaretle ve yedekle.',
      'Dosya ve veritabanı yedeklerinin SHA-256 özetlerini ayrı tutarak sessiz bozulmaları erkenden yakala.',
    ],
    page3TerminalSummary:
      'Bu komutlar dosya bütünlüğünü SHA-256 ile doğrulamayı, disk kullanım ve RAID sağlığını kontrol etmeyi ve kritik servislerin erişilebilirliğini izlemeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Bir fidye yazılımı saldırısı CIA üçlüsünden hangilerini ihlal eder?',
        answer:
          'Dosyaları kilitleyip erişilemez kıldığı için Erişilebilirliği; çifte şantajla verileri dışarı sızdırdığı için Gizliliği; yetkisiz değişiklik yaptığı için ise Bütünlüğü — yani üçünü birden ihlal eder.',
      },
      {
        question: 'RAID 1 veya RAID 10 kullanmak tek başına yedekleme (Backup) yerine geçer mi?',
        answer:
          'Hayır. RAID yalnızca fiziksel disk arızasına karşı erişilebilirlik sağlar; yanlışlıkla silinen veriyi veya fidye yazılımının şifrelediği dosyaları tüm disklere anında kopyaladığından harici yedek yerine geçmez.',
      },
    ],
  },
  'kali-08-guvenli-ve-anonim-kalma': {
    analogyTitle: 'Şeffaf Posta Kartı Yerine Mührü Kapalı Çok Katlı Zarflarla Haberleşme',
    analogyText:
      'Normal internette gezinmek herkesin okuduğu açık bir kartpostal göndermek gibidir. VPN veriyi tek bir şifreli tünelden geçirir; Tor ise mektubu 3 ayrı kapalı zarfa (Soğan Yönlendirme) koyar ve her istasyon yalnız bir sonraki adresi görür.',
    whyItMatters:
      'Siber güvenlik uzmanları, gazeteciler ve uzaktan çalışan mühendisler güvensiz ağlarda kimliklerini ve kurumsal trafiği korumak için VPN, Tor, Proxy ve IPsec farklarını net bilmelidir.',
    page1DeepTheory: [
      'İnternette bir siteye bağlandığınızda yalnızca IP adresiniz değil; DNS sorgularınız, `User-Agent` tarayıcı parmak iziniz, çerezleriniz ve yönlendirici sıçrama yolunuz (`traceroute`) görünür olur. **HTTPS** içerik verisini şifrelese de klasik düz DNS sorguları hangi alan adına girdiğinizi açık edebilir (**DoH / DoT** ile çözülmelidir).',
      '**VPN (Virtual Private Network)** tüm cihaz trafiğini şifreli bir tünel içinde VPN sunucusuna taşır; kurumsal uzaktan erişimde ve halka açık Wi-Fi’da mükemmel gizlilik sağlar ancak VPN sağlayıcısı hem kaynağınızı hem hedefinizi görebilir. **IPsec** ise ağ katmanında (`AH` bütünlük + `ESP` şifreleme + `IKE` anahtar değişimi) kurumsal siteden siteye tüneller kurar.',
      '**Tor (The Onion Router)** ve **Proxychains** ise trafiği şifreli 3 farklı gönüllü düğümden (Entry, Middle, Exit) geçirerek kaynak ile hedef arasında tek bir noktanın tüm resmi görmesini engeller. Ancak Tor **Çıkış Düğümü (Exit Node)** şifresiz HTTP trafiğini görebileceği için son uçta daima HTTPS zorunludur.',
    ],
    page1SystemFlowSteps: [
      'İz ve rota analizi: `traceroute` ve DNS sızıntı testi ile paketin hangi ağ geçitlerinden ve hangi DNS üzerinden çıktığı görülür.',
      'Şifreli tünel seçimi: Kurumsal ağ için IPsec/WireGuard VPN, anonim araştırma için Tor veya Tor üstü `proxychains` seçilir.',
      'Sızıntı önleme: DoH/DoT DNS şifrelemesi açılır, WebRTC ve çerez parmak izi sınırlandırılır ve Kill-Switch devrede tutulur.',
    ],
    page2GlossaryRows: [
      {
        term: 'VPN vs Tor Ağı',
        mechanismOrCommand: 'Tek Güvenilen Tünel vs 3 Katmanlı Soğan',
        howItWorksPlain: 'VPN trafiği tek bir şifreli sunucudan yönlendirir (hızlıdır); Tor ise trafiği 3 farklı ülke düğümünden sırayla geçirir (anonimliği artırır ama yavaştır).',
        defenseOrWarningNote: 'VPN seçerken kayıt tutmayan (No-Log) ve WireGuard/IPsec gibi güncel protokoller seçilmelidir.',
      },
      {
        term: 'IPsec (IKE · ESP · AH)',
        mechanismOrCommand: 'Ağ Katmanı Tünel Protokolü',
        howItWorksPlain: 'IKE ile anahtarları anlaşır, ESP ile veriyi şifreler/doğrular ve AH ile paket bütünlüğünü korur.',
        defenseOrWarningNote: 'Şube ofisleri ile merkez bulut ağını bağlamada endüstri standardıdır.',
      },
      {
        term: 'Proxychains + Tor',
        mechanismOrCommand: 'proxychains4 nmap ...',
        howItWorksPlain: 'Kendi başına proxy desteği olmayan terminal araçlarının TCP trafiğini SOCKS5 (9050) üzerinden Tor veya zincirli proxy’lere yönlendirir.',
        defenseOrWarningNote: 'ICMP ping ve UDP paketleri SOCKS proxy üzerinden akmadığından DNS sızıntısına dikkat edilmelidir (`proxy_dns`).',
      },
      {
        term: 'DNS Sızıntısı (DNS Leak)',
        mechanismOrCommand: 'DoH (DNS over HTTPS) / DoT',
        howItWorksPlain: 'Trafik VPN veya tünel içinden akarken DNS isim çözümleme isteklerinin yanlışlıkla yerel ISS sunucusuna düz metin gitmesidir.',
        defenseOrWarningNote: 'Tor/VPN yapılandırmasında DNS’in de tünel içinden veya şifreli aktığı doğrulanmalıdır.',
      },
    ],
    page2AttackVector: {
      title: 'Tor Çıkış Düğümünde Şifresiz HTTP Trafiğinin Dinlenmesi ve DNS Sızıntısı',
      explanation:
        'Kullanıcı Tor kullanarak kendini tamamen gizli sansa da ziyaret ettiği site HTTPS değilse Exit Node operatörü gönderilen tüm form ve parolaları okuyabilir.',
      exampleScenario:
        'Halka açık kafe ağında VPN bağlantısı koptuğunda Kill-Switch yoksa cihazın arka planda kurumsal belirteçleri açık Wi-Fi üzerinden göndermesi.',
    },
    page2DefenseArchitecture: {
      title: 'HTTPS-Only + Şifreli DNS (DoH) + VPN Kill-Switch + IPsec',
      explanation:
        'Tüm tarayıcılarda yalnız HTTPS modu zorunlu tutulur, VPN istemcilerinde Kill-Switch aktif edilir ve `proxychains` dosyasında `proxy_dns` açılır.',
      mitigationSummary:
        'HTTPS-Only + DNS-over-HTTPS + Kill-Switch + güncel WireGuard/IPsec.',
    },
    page2HardeningChecklist: [
      'VPN kullanırken bağlantı koptuğunda interneti durduran Kill-Switch ve DNS Leak Protection ayarını aç.',
      'Tor çıkış düğümü riskine karşı her zaman uçtan uca HTTPS bağlantısı olduğundan emin ol.',
      '`/etc/proxychains4.conf` dosyasında `proxy_dns` satırını açarak DNS sızıntısını önle.',
      'Tarayıcıda üçüncü parti çerezleri engelle ve `DoH` (DNS over HTTPS) şifrelemesini etkinleştir.',
    ],
    page3TerminalSummary:
      'Bu komutlar hedefe giden ağ sıçramalarını `traceroute` ile görmeyi, Tor servis durumunu ve `proxychains4` DNS yönlendirmesini kontrol etmeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Tor kullanırken ziyaret ettiğimiz sitede neden hâlâ HTTPS kilidi aramalıyız?',
        answer:
          'Çünkü Tor yalnızca Tor ağı içindeki 3 düğüm arasında şifreleme sağlar; son çıkış düğümünden (Exit Node) hedef sunucuya giden son adım eğer HTTP ise veriler açık metin okunabilir.',
      },
      {
        question: 'Kurumsal VPN tünellerinde sık kullanılan IPsec mimarisinde IKE ve ESP’nin rolleri nelerdir?',
        answer:
          'IKE iki taraf arasında kimlik doğrulama ve şifreleme anahtarlarını anlaşmayı sağlar; ESP ise asıl veri paketlerini şifreleyerek gizlilik ve bütünlük sunar.',
      },
    ],
  },
  'kali-09-kriptografi-ve-sonuc': {
    analogyTitle: 'Ortak Kilitli Sandık (Simetrik) vs Asma Kilit & Özel Anahtar (Asimetrik)',
    analogyText:
      'Simetrik şifreleme iki arkadaşın aynı anahtardan iki kopya yaptırıp mektup kutusunu kilitlemesi gibidir — çok hızlıdır ama ilk anahtarı güvenli gönderemezseniz sorun çıkar. Asimetrik şifrelemede ise herkesin sandığı kilitleyebileceği açık asma kilitler dağıtılır ama sandığı yalnızca sizdeki özel anahtar açabilir.',
    whyItMatters:
      'HTTPS, SSH, VPN, e-imza ve blokzincir dahil tüm modern güvenlik mimarileri simetrik, asimetrik ve özet (Hash) kriptografinin uyumlu birleşimi üzerine kuruludur.',
    page1DeepTheory: [
      'Kriptografi üç ana direğe ayrılır: **Simetrik Şifreleme (AES-256, ChaCha20)** şifreleme ve çözmede aynı gizli anahtarı kullanır; gigabaytlarca veriyi işlemci hızında şifrelediği için disk ve ağ akışı şifrelemede tercih edilir. **Asimetrik Şifreleme (RSA, ECC/Ed25519)** ise bir **Açık Anahtar (Public Key)** ve yalnız sahibinde duran **Özel Anahtar (Private Key)** çiftiyle çalışır.',
      'Günlük internette (**TLS/HTTPS**) bu iki dünya el ele verir: Bağlantının başında **Asimetrik** yöntem (ECDHE/RSA) güvenli şekilde ortak bir oturum anahtarı üretmek ve sunucuyu doğrulamak için kullanılır; ardından asıl veri akışı yüksek hızlı **Simetrik (AES-GCM)** ile akar.',
      '**Özet Fonksiyonları (SHA-256)** geri döndürülemez tek yönlü parmak izi üretir (bütünlük kontrolü). **X.509 Dijital Sertifikaları** ise bu açık anahtarın gerçekten o bankaya veya siteye ait olduğunu güvenilir **Sertifika Otoritesi (CA)** imzasıyla garanti eder.',
    ],
    page1SystemFlowSteps: [
      'Sertifika ve kimlik doğrulama: Sunucu X.509 sertifikasını gönderir; tarayıcı CA imzasını ve geçerlilik tarihini doğrular.',
      'Asimetrik anahtar anlaşması: ECDHE ile iki taraf dışarıdan dinleyen birinin hesaplayamayacağı ortak bir oturum anahtarı türetir.',
      'Simetrik veri ve bütünlük akışı: Tüm uygulama trafiği AES-GCM veya ChaCha20-Poly1305 ile hem şifrelenir hem doğrulanır.',
    ],
    page2GlossaryRows: [
      {
        term: 'Simetrik Şifreleme (AES / ChaCha20)',
        mechanismOrCommand: 'Tek Gizli Anahtar · Yüksek Hız',
        howItWorksPlain: 'Veriyi şifrelemek ve çözmek için aynı anahtarı kullanan çok hızlı kriptografik algoritmalardır.',
        defenseOrWarningNote: 'DES ve 3DES kırıldığı için asla seçilmemeli; AES-256-GCM veya ChaCha20 kullanılmalıdır.',
      },
      {
        term: 'Asimetrik Şifreleme (RSA / ECC)',
        mechanismOrCommand: 'Public Key + Private Key Çifti',
        howItWorksPlain: 'Açık anahtarla şifrelenen veriyi yalnız özel anahtar çözer; özel anahtarla atılan imzayı herkes açık anahtarla doğrular.',
        defenseOrWarningNote: 'Private key sunucudan çıkarsa tüm kimlik taklit edilebilir.',
      },
      {
        term: 'Özet Fonksiyonu (Hash)',
        mechanismOrCommand: 'SHA-256 vs Eski MD5/SHA-1',
        howItWorksPlain: 'Herhangi boyuttaki girdiden sabit uzunlukta benzersiz dijital parmak izi üreten tek yönlü işlemdir.',
        defenseOrWarningNote: 'MD5 ve SHA-1 çakışma (Collision) zafiyetleri nedeniyle güvensizdir.',
      },
      {
        term: 'X.509 Sertifika & CA',
        mechanismOrCommand: 'PKI Güven Zinciri',
        howItWorksPlain: 'Bir alan adı ile o alan adına ait açık anahtarı Sertifika Otoritesi (CA) imzasıyla bağlayan dijital kimlik kartıdır.',
        defenseOrWarningNote: 'Kendinden imzalı (Self-Signed) sertifikalar canlı internette güven zinciri sağlamaz.',
      },
    ],
    page2AttackVector: {
      title: 'Zayıf ECB Modu veya Süresi Dolmuş/Kendinden İmzalı Sertifika Riski',
      explanation:
        'Simetrik şifrelemede `AES-ECB` modu seçilirse aynı girdi blokları aynı şifreli çıktıyı ürettiği için verideki örüntüler dışarıdan görünür kalır; MD5 imzalı sertifikalar ise sahteciliğe açıktır.',
      exampleScenario:
        'Bir dahili serviste TLS sertifikası doğrulaması (`verify=False`) kapatıldığı için ortadaki saldırganın sahte sertifika sunarak tüm API anahtarlarını çalması.',
    },
    page2DefenseArchitecture: {
      title: 'TLS 1.3 + AES-GCM/ChaCha20 + Otomatik X.509 Sertifika Yenileme',
      explanation:
        'Tüm servisler yalnızca TLS 1.2+ / TLS 1.3, ileri gizlilik (Perfect Forward Secrecy) sağlayan ECDHE ve otomatik ACME/Let’s Encrypt sertifika yenilemesi ile çalıştırılır.',
      mitigationSummary:
        'TLS 1.3 + ECDHE + AES-GCM/ChaCha20 + SHA-256 + sıfır verify=False.',
    },
    page2HardeningChecklist: [
      'Kodlarında ve konfigürasyonlarında `MD5`, `SHA-1`, `DES`, `RC4` ve `AES-ECB` kullanımını tamamen yasakla.',
      'Web ve API sunucularında TLS 1.0 ve 1.1’i kapatıp yalnız TLS 1.2 (güçlü takımlar) ve TLS 1.3 aç.',
      'HTTP istemcilerinde asla `SSL verify=false` veya sertifika hatası yoksayma bırakma.',
      'Özel anahtarları (`*.key`, `.pem`) kod deposundan (Git) uzak tut ve düzenli yenile.',
    ],
    page3TerminalSummary:
      'Bu `openssl` komutları yerel sistemde güvenli simetrik dosya şifrelemeyi, SHA-256 özeti almayı ve uzak bir sunucunun X.509 TLS sertifika zincirini incelemeyi gösterir.',
    page3ExamAndInterviewQA: [
      {
        question: 'HTTPS bağlantılarında neden baştan sona sadece asimetrik (RSA) şifreleme kullanılmaz?',
        answer:
          'Asimetrik işlemler çok büyük asal/eliptik matematik gerektirdiği için yavaştır; bu yüzden yalnız ilk oturum anahtarını güvenle anlaşmak için asimetrik, veri akışı için ise yüzlerce kat hızlı simetrik (AES-GCM) şifreleme kullanılır.',
      },
      {
        question: 'İleri Gizlilik (Perfect Forward Secrecy — PFS) neyi korur?',
        answer:
          'Sunucunun uzun ömürlü özel anahtarı yıllar sonra çalınsa bile geçmişte ECDHE ile kurulmuş eski şifreli oturum trafiklerinin sonradan çözülememesini sağlar.',
      },
    ],
  },
};
