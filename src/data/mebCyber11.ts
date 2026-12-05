import type { CyberModule } from './cyberSecurity';

export const MEB_CYBER_11_MODULES: CyberModule[] = [
  {
    id: 'meb11-01-giris',
    number: 1,
    shortTitle: '1. Siber Güvenliğe Giriş & Zararlı Yazılımlar',
    title: 'Ünite 1: Siber Güvenliğe Giriş, Hacker Türleri ve Zararlı Yazılımlar',
    focusTag: 'Temel Eğitim · Ünite 01',
    whatItDoes:
      'Siber güvenliğin temel kavramlarını, etik kuralları, hacker sınıflandırmalarını, arka kapı (backdoor) ve zararlı yazılım (malware) türlerinin sistemlere nasıl etki ettiğini öğretir.',
    howSystemWorks:
      'Zararlı yazılımlar genellikle sosyal mühendislik, güvensiz indirmeler veya güncellenmemiş sistem açıkları üzerinden bilgisayara girer. Savunma tarafında işletim sistemi güncellemeleri, en az yetki ilkesi, antivirüs/EDR yazılımları ve düzenli yedekleme ile bu tehditler durdurulur.',
    concepts: [
      {
        heading: 'Hacker Kavramı ve Şapka Türleri (Etik Ayrım)',
        body: 'Beyaz Şapkalı (White Hat) uzmanlar sistem sahibinin yazılı izniyle güvenlik açıklarını bulup kapatır. Siyah Şapkalı (Black Hat) kişiler izinsiz ve kötü niyetle sistemlere zarar verir veya veri çalar. Gri Şapkalı (Gray Hat) kişiler ise izin almadan açık arayıp sonradan bildiren, yasal sınırları aşan gruptur.',
        example: 'Etik İlke: Bilişim hukuku gereği (TCK 243–245) yalnızca yazılı izin alınan sistemlerde veya kendi kurduğun izole sanal laboratuvarda test yapılabilir.',
      },
      {
        heading: 'Başlıca Zararlı Yazılım (Malware) Türleri',
        body: 'Virüs (Virus) meşru dosyalara bulaşarak kullanıcı çalıştırdığında yayılır. Solucan (Worm) kullanıcı müdahalesi olmadan ağ üzerinden kendini kopyalar. Truva Atı (Trojan) faydalı bir program gibi görünüp arka planda yetkisiz erişim (Backdoor) açar. Fidye Yazılımı (Ransomware) dosyaları şifreleyerek erişimi kilitler; Casus Yazılım (Spyware) ve Keylogger kullanıcı hareketlerini gizlice izler.',
      },
      {
        heading: 'Arka Kapı (Backdoor) ve İşletim Sistemi Temel Savunması',
        body: 'Arka kapı, normal kimlik doğrulama adımlarını atlayarak sisteme gizlice yeniden bağlanmayı sağlayan mekanizmadır. İşletim sisteminde çalışan servisleri, başlangıç uygulamalarını ve açık ağ bağlantılarını düzenli kontrol etmek bu tür sızmaları erken fark etmeyi sağlar.',
      },
    ],
    terminalTitle: 'İşletim Sisteminde Şüpheli Süreç ve Başlangıç Kontrolü (Savunma)',
    terminalLines: [
      '# Windows: Çalışan işlemleri ve aktif ağ bağlantılarını listeleme',
      'tasklist /svc',
      'netstat -ano',
      '',
      '# Linux: Çalışan süreçler ve dinleyen portları denetleme',
      'ps aux --sort=-%cpu | head -n 10',
      'ss -tulnp',
    ],
    keyTakeaways: [
      'Etik siber güvenlik (Beyaz Şapka) daima yasal izin, gizlilik ve sistemi koruma prensibine dayanır.',
      'Virüs dosya çalıştırmaya ihtiyaç duyarken, Solucan (Worm) ağ açıkları üzerinden kendi kendine yayılır.',
      'Ransomware saldırılarına karşı en güçlü son savunma hattı çevrimdışı (offline) ve düzenli yedeklemedir.',
    ],
    quiz: {
      question:
        'Faydalı bir yazılım gibi görünüp kullanıcı kurduktan sonra arka planda sisteme gizli erişim (backdoor) açan zararlı yazılım türü hangisidir?',
      options: ['Truva Atı (Trojan)', 'Güvenlik Duvarı (Firewall)', 'Dijital Sertifika'],
      correctIndex: 0,
      explanation:
        'Truva Atları (Trojan) zararsız bir uygulama kılığına girerek sisteme sızar ve arka kapı açabilir.',
    },
  },
  {
    id: 'meb11-02-bilgi-toplama',
    number: 2,
    shortTitle: '2. Bilgi Toplama Teknikleri (OSINT)',
    title: 'Ünite 2: Bilgi Güvenliği, ISO 27001 ve Bilgi Toplama Teknikleri',
    focusTag: 'Temel Eğitim · Ünite 02',
    whatItDoes:
      'Kurumsal bilgi güvenliği standartlarını (ISO 27001), bilişim hukuku çerçevesini ve yetkili güvenlik testlerinin ilk adımı olan pasif/aktif bilgi toplama (keşif) yöntemlerini açıklar.',
    howSystemWorks:
      'Bilgi toplama ikiye ayrılır: Pasif bilgi toplamada (OSINT) hedef sunucuya doğrudan paket gönderilmeden kamuya açık kayıtlar (WHOIS, DNS, arama motorları, sertifika kayıtları) incelenir. Aktif bilgi toplamada ise izinli hedef sistemle doğrudan iletişim kurularak çalışan servisler ve ağ topolojisi belirlenir.',
    concepts: [
      {
        heading: 'Bilgi Güvenliği ve ISO/IEC 27001 Standardı',
        body: 'ISO 27001, kurumların bilgi varlıklarını korumak için kurduğu Bilgi Güvenliği Yönetim Sistemi (BGYS) uluslararası standardıdır. Risk değerlendirmesi, erişim politikaları, olay müdahale planları ve sürekli denetim (PUKÖ döngüsü) süreçlerini sistemli hâle getirir.',
      },
      {
        heading: 'Pasif Bilgi Toplama (OSINT — Açık Kaynak İstihbaratı)',
        body: 'Hedef sistemde iz bırakmadan alan adı kayıtları (WHOIS), DNS kayıtları (A, MX, TXT, NS), SSL sertifika şeffaflık günlükleri ve kamuya açık kurum sayfaları incelenir. Savunma ekipleri kendi kurumlarının dışarıya gereksiz bilgi (sunucu sürümü, çalışan e-posta listesi) sızdırıp sızdırmadığını bu yolla denetler.',
        example: 'Örnek: Bir kurumun DNS TXT kayıtlarında yanlış yapılandırılmış SPF/DMARC ayarları, o alan adı adına sahte e-posta gönderilmesine zemin hazırlayabilir.',
      },
      {
        heading: 'Aktif Bilgi Toplama ve Yasal Sınırlar',
        body: 'Hedef ağa doğrudan sorgu (ping, traceroute, banner grabbing, port taraması) gönderilerek canlı cihazlar ve servis sürümleri tespit edilir. Bu adım hedef sistemin loglarında kayıt oluşturur ve mutlaka yazılı test izni gerektirir.',
      },
    ],
    terminalTitle: 'Temel DNS ve Alan Adı Keşif Komutları (Eğitim / Savunma)',
    terminalLines: [
      '# Alan adı kayıt bilgilerini inceleme (Pasif OSINT)',
      'whois example.com',
      '',
      '# Alan adının IP, posta (MX) ve isim sunucusu (NS) kayıtları',
      'nslookup -type=MX example.com',
      'dig example.com ANY +noall +answer',
      '',
      '# Paketlerin hedefe ulaşana kadar geçtiği yönlendiricileri görme',
      'tracert example.com   # Windows  |  traceroute example.com  # Linux',
    ],
    keyTakeaways: [
      'Pasif bilgi toplama hedefe doğrudan temas etmez; aktif bilgi toplama hedef sistemle doğrudan paket alışverişi yapar.',
      'ISO 27001 yalnızca teknik araç değil; insan, süreç ve teknolojiyi kapsayan bir yönetim sistemidir.',
      'Kurumlar kendi dijital ayak izlerini düzenli tarayarak gereksiz sürüm ve personel bilgilerini gizlemelidir.',
    ],
    quiz: {
      question:
        'Hedef sunucuya doğrudan tarama paketi göndermeden WHOIS ve açık DNS kayıtları üzerinden veri inceleme yöntemine ne ad verilir?',
      options: ['Aktif istismar (Exploit)', 'Pasif bilgi toplama (OSINT)', 'Kaba kuvvet saldırısı'],
      correctIndex: 1,
      explanation:
        'Kamuya açık kaynaklardan hedefe doğrudan paket yollamadan bilgi toplama işlemine pasif bilgi toplama (OSINT) denir.',
    },
  },
  {
    id: 'meb11-03-sizma-testi',
    number: 3,
    shortTitle: '3. Sızma Testi (Pentest) & Tarama',
    title: 'Ünite 3: Sızma Testi Teknikleri, Kutu Modelleri ve Port Taramaları',
    focusTag: 'Temel Eğitim · Ünite 03',
    whatItDoes:
      'Kurum sistemlerindeki güvenlik açıklarını kötü niyetli kişilerden önce tespit etmek amacıyla yapılan planlı sızma testlerinin (Penetration Testing) türlerini, aşamalarını ve ağ tarama mantığını öğretir.',
    howSystemWorks:
      'Sızma testi 5 temel aşamada yürütülür: (1) Kapsam ve İzin Belirleme, (2) Bilgi Toplama, (3) Tarama ve Zafiyet Tespiti (Host/Port/Servis keşfi), (4) Kontrollü Doğrulama, (5) Raporlama ve Açıkların Kapatılması.',
    concepts: [
      {
        heading: 'Siyah Kutu, Beyaz Kutu ve Gri Kutu Sızma Testleri',
        body: 'Siyah Kutu (Black Box) testinde uzmana sistem hakkında hiçbir iç bilgi verilmez; dış saldırgan bakış açısı simüle edilir. Beyaz Kutu (White Box) testinde mimari şemalar, kaynak kod ve hesaplar paylaşılır; en derin denetim sağlanır. Gri Kutu (Gray Box) testinde ise sınırlı kullanıcı bilgisi verilerek yetki yükseltme riskleri ölçülür.',
      },
      {
        heading: 'Host ve Port Tarama Mantığı (Nmap)',
        body: 'Ağdaki hangi cihazların açık olduğu (Host Discovery) ve bu cihazlarda hangi portların (ör. 22 SSH, 80 HTTP, 443 HTTPS, 3389 RDP) hizmet verdiği taranır. Açık bırakılan gereksiz bir veritabanı veya yönetim portu, saldırı yüzeyini (Attack Surface) doğrudan büyütür.',
        example: 'Savunma Kuralı: Sunucuda dış dünyaya gerçekten gerek olmayan tüm portlar güvenlik duvarı (Firewall) ile kapatılmalıdır.',
      },
      {
        heading: 'Zafiyet, Exploit ve Payload Kavramları',
        body: 'Zafiyet (Vulnerability) yazılımdaki güvenlik kusurudur (ör. eski bir sunucu sürümündeki bellek hatası). Exploit, bu zafiyeti tetikleyen kod parçasıdır. Payload ise zafiyet doğrulandıktan sonra çalıştırılan görev yüküdür. Güvenlik uzmanları bu kavramları yamaların gerçekten işe yaradığını kanıtlamak için bilir.',
      },
    ],
    terminalTitle: 'Kendi Yerel Laboratuvarında Güvenli Port & Servis Denetimi (Nmap)',
    terminalLines: [
      '# Yalnızca kendi yerel makineni (localhost) tarayarak açık portları gör',
      'nmap -sT 127.0.0.1',
      '',
      '# Açık portlarda çalışan servis sürümlerini kontrol et (kendi test VM’in)',
      'nmap -sV 127.0.0.1',
      '',
      '# Hedef: Gereksiz açık portları tespit edip servisi kapatmak / firewall eklemek',
    ],
    keyTakeaways: [
      'Sızma testinin en kritik çıktısı istismar değil; geliştiricilerin açığı kapatmasını sağlayan net raporlamadır.',
      'Black Box dış bakış açısını, White Box derin kod/mimari güvenliğini, Gray Box ise yetkili kullanıcı riskini ölçer.',
      'Açık port ve eski servis sürümü sayısını azaltmak saldırı yüzeyini doğrudan daraltır.',
    ],
    quiz: {
      question:
        'Test uzmanına ağ şeması, kaynak kod ve sistem ayrıntılarının tamamının verildiği en kapsamlı sızma testi modeli hangisidir?',
      options: ['Siyah Kutu (Black Box)', 'Beyaz Kutu (White Box)', 'Kör Tarama (Blind Scan)'],
      correctIndex: 1,
      explanation:
        'Beyaz Kutu (White Box) testinde uzman tüm iç bilgilere sahip olduğu için gizli mantık ve yapılandırma hatalarını en kapsamlı biçimde tespit eder.',
    },
  },
  {
    id: 'meb11-04-sniffing',
    number: 4,
    shortTitle: '4. Sniffing (Ağ Dinleme) & Tespiti',
    title: 'Ünite 4: Sniffing (Ağ Dinleme) Yöntemleri, Paket Analizi ve Korunma',
    focusTag: 'Temel Eğitim · Ünite 04',
    whatItDoes:
      'Ağ üzerinden akan veri paketlerinin nasıl incelendiğini (Sniffing), şifresiz protokollerin (HTTP, Telnet, FTP) neden tehlikeli olduğunu ve ağ dinleme saldırılarının nasıl tespit edilip engellendiğini anlatır.',
    howSystemWorks:
      'Ağ kartı normalde yalnızca kendi MAC adresine gelen paketleri işler. Promiscuous (karışık) mod etkinleştirildiğinde ise ağ arayüzünden geçen tüm paketler yakalanabilir. Modern anahtarlamalı (Switch) ağlarda izinsiz dinleme yapmak için saldırganlar ARP zehirlenmesi gibi aktif yöntemlere başvurur.',
    concepts: [
      {
        heading: 'Pasif ve Aktif Sniffing Farkı',
        body: 'Pasif sniffing, Hub tabanlı veya port aynalama (SPAN/Mirror) yapılan ağlarda trafiğe müdahale etmeden paketleri izlemektir; ağ yöneticileri arıza teşhisi için meşru biçimde kullanır. Aktif sniffing ise Switch ortamında trafiği kendi cihazına yönlendirmek için ARP/MAC tablolarına müdahale edilmesidir.',
      },
      {
        heading: 'Şifresiz Protokollerin Riski ve Wireshark Analizi',
        body: 'Wireshark veya tcpdump ile ağ paketleri incelendiğinde HTTP, FTP veya Telnet üzerinden gönderilen kullanıcı adı ve parolalar düz metin olarak okunabilir. Buna karşılık HTTPS (TLS) ve SSH trafiği şifreli olduğu için paket yakalansa bile içerik okunamaz.',
        example: 'Örnek: Wireshark’ta `http.request.method == "POST"` filtresi şifresiz form verilerini gösterirken, `tls` trafiğinde uygulama verisi şifreli görünür.',
      },
      {
        heading: 'Sniffing Tespiti ve Savunma Yöntemleri',
        body: 'Ağdaki ARP tablosunda aynı MAC adresinin birden fazla IP ile eşleşmesi (özellikle ağ geçidi / Gateway IP’si) ARP spoofing belirtisidir. Kurumsal ağlarda Switch üzerinde Dynamic ARP Inspection (DAI), Port Security, VLAN segmentasyonu ve uçtan uca HTTPS/SSH/VPN kullanımı sniffing riskini ortadan kaldırır.',
      },
    ],
    terminalTitle: 'ARP Tablosu Kontrolü ve Paket Yakalama Filtreleri (Savunma)',
    terminalLines: [
      '# Yerel ağdaki IP - MAC eşleşmelerini kontrol etme (çift MAC kontrolü)',
      'arp -a',
      '',
      '# Linux üzerinde yalnızca 443 (HTTPS) trafiğini gözlemleme (tcpdump)',
      'sudo tcpdump -i eth0 port 443 -n -c 10',
      '',
      '# Wireshark güvenli analiz filtreleri:',
      '# arp.duplicate-address-detected   -> Çakışan/şüpheli ARP tespiti',
      '# tls.handshake.type == 1          -> HTTPS el sıkışma incelemesi',
    ],
    keyTakeaways: [
      'Ağ dinlemeye karşı en temel ve evrensel koruma tüm iletişimde uçtan uca şifreleme (HTTPS, SSH, SFTP, VPN) kullanmaktır.',
      'ARP tablosunda iki farklı IP’nin (ör. modem ile başka bir bilgisayarın) aynı MAC adresine sahip olması aktif dinleme işaretidir.',
      'Wireshark savunma mühendisleri için ağ arızalarını ve anormal trafiği yakalamanın en güçlü mikroskobudur.',
    ],
    quiz: {
      question:
        'Aynı yerel ağda paket dinleme (sniffing) yapılsa bile iletilen verinin içeriğinin okunmasını engelleyen en etkili önlem hangisidir?',
      options: [
        'HTTP ve Telnet kullanmak',
        'HTTPS (TLS), SSH ve VPN gibi uçtan uca şifreli protokoller kullanmak',
        'Ekran parlaklığını düşürmek',
      ],
      correctIndex: 1,
      explanation:
        'Şifreli protokoller (TLS/SSH) paketler yakalansa dahi verinin içeriğini okunamaz hâle getirir.',
    },
  },
  {
    id: 'meb11-05-kriptografi',
    number: 5,
    shortTitle: '5. Kriptografi & Şifreleme Teknikleri',
    title: 'Ünite 5: Kriptografi, Simetrik/Asimetrik Şifreleme ve Dijital İmza',
    focusTag: 'Temel Eğitim · Ünite 05',
    whatItDoes:
      'Verinin gizliliğini, bütünlüğünü ve gönderici doğrulamasını sağlamak için doğru şifreleme (Encryption) ve özetleme (Hashing) algoritmalarının nasıl seçilip kullanıldığını öğretir.',
    howSystemWorks:
      'Düz metin (Plaintext) bir algoritma ve anahtar yardımıyla şifreli metne (Ciphertext) dönüştürülür. Büyük veriler hızlı olan simetrik şifreleme (AES) ile korunurken, anahtar paylaşımı ve kimlik doğrulama için açık/özel anahtarlı asimetrik şifreleme (RSA, ECC) kullanılır.',
    concepts: [
      {
        heading: 'Simetrik Şifreleme (Tek Gizli Anahtar)',
        body: 'Şifreleme ve çözme için aynı gizli anahtar kullanılır. Çok hızlıdır; disk şifreleme (BitLocker, LUKS), dosya arşivleme ve HTTPS oturum verisi için standart algoritma AES-256’dır. Tek zorluğu gizli anahtarın karşı tarafa güvenli iletilmesidir.',
      },
      {
        heading: 'Asimetrik Şifreleme (Açık ve Özel Anahtar Çifti)',
        body: 'Herkesle paylaşılabilen Açık Anahtar (Public Key) ile şifrelenen veri yalnızca sahibinde duran Özel Anahtar (Private Key) ile açılabilir. RSA ve Eliptik Eğri Kriptografisi (ECC), internet üzerinde güvenli anahtar değişimi ve dijital sertifikaların (SSL/TLS) temelidir.',
        example: 'Örnek: HTTPS bağlantısı başlarken tarayıcı ile sunucu asimetrik kriptografiyle güvenli bir oturum anahtarı üzerinde anlaşır, ardından tüm veriyi hızlı AES ile şifreler.',
      },
      {
        heading: 'Özetleme (Hash) ve Dijital İmza',
        body: 'Hash fonksiyonları (SHA-256) tek yönlüdür, geri çözülemez; dosyanın 1 biti bile değişse bambaşka bir özet üretir (Bütünlük kontrolü). Dijital imza ise verinin özetinin göndericinin özel anahtarıyla imzalanmasıdır; böylece verinin gerçekten o kişiden geldiği ve yolda değişmediği kanıtlanır.',
      },
    ],
    terminalTitle: 'SHA-256 Dosya Bütünlüğü ve OpenSSL Simetrik Şifreleme Pratiği',
    terminalLines: [
      '# Bir dosyanın SHA-256 parmak izini (bütünlük özetini) hesaplama',
      'sha256sum rapor.pdf                  # Linux / macOS',
      'certutil -hashfile rapor.pdf SHA256  # Windows',
      '',
      '# OpenSSL ile bir metin dosyasını AES-256-CBC ile şifreleme',
      'openssl enc -aes-256-cbc -salt -pbkdf2 -in notlar.txt -out notlar.enc',
      '',
      '# Şifreli dosyayı doğru parola ile geri çözme',
      'openssl enc -d -aes-256-cbc -pbkdf2 -in notlar.enc -out notlar_cozulmus.txt',
    ],
    keyTakeaways: [
      'AES-256 gibi simetrik algoritmalar büyük veriyi hızla şifrelemek; RSA/ECC gibi asimetrik algoritmalar anahtar paylaşımı ve dijital imza içindir.',
      'MD5 ve SHA-1 kriptografik olarak kırıldığı için güvenlik amaçlı kullanılmamalı; en az SHA-256 tercih edilmelidir.',
      'Güvenlik algoritmanın gizliliğine değil, anahtarın gizliliğine ve gücüne dayanır (Kerckhoffs İlkesi).',
    ],
    quiz: {
      question:
        'Aşağıdaki kriptografi yöntemlerinden hangisi tek yönlüdür (geri çözülemez) ve indirilen bir dosyanın bozulmadığını doğrulamak için kullanılır?',
      options: ['AES-256 Simetrik Şifreleme', 'SHA-256 Özetleme (Hash)', 'Sezar Şifrelemesi'],
      correctIndex: 1,
      explanation:
        'SHA-256 tek yönlü bir hash fonksiyonudur; dosyanın bütünlüğünü parmak izi karşılaştırmasıyla doğrular.',
    },
  },
  {
    id: 'meb11-06-parola-guvenligi',
    number: 6,
    shortTitle: '6. Parola Güvenliği & Saldırı Türleri',
    title: 'Ünite 6: Parola Güvenliği, Hash/Salt Yapısı ve Parola Saldırılarından Korunma',
    focusTag: 'Temel Eğitim · Ünite 06',
    whatItDoes:
      'Zayıf parolaların hangi tekniklerle kolayca ele geçirildiğini (Brute Force, Sözlük, Rainbow Table, Credential Stuffing) ve sistemlerde parolaların güvenli şekilde nasıl saklanması gerektiğini öğretir.',
    howSystemWorks:
      'Güvenli bir uygulama kullanıcının parolasını asla düz metin saklamaz. Parolaya kullanıcıya özel rastgele bir tuz (Salt) eklenir ve yavaş/maliyetli bir parola özetleme algoritmasıyla (Argon2id veya bcrypt) işlenerek veritabanına kaydedilir.',
    concepts: [
      {
        heading: 'Yaygın Parola Saldırı Yöntemleri',
        body: 'Kaba Kuvvet (Brute Force) tüm olası karakter kombinasyonlarını sırayla dener. Sözlük Saldırısı (Dictionary Attack) sık kullanılan kelimeler ve sızdırılmış parola listelerini test eder. Gökkuşağı Tablosu (Rainbow Table) önceden hesaplanmış tuzsuz hash listeleriyle hızlı eşleştirme yapar. Credential Stuffing ise başka bir siteden sızan e-posta/parola çiftlerinin diğer sitelerde denenmesidir.',
      },
      {
        heading: 'Salt (Tuzlama) ve Yavaş Hash (Argon2 / bcrypt) Neden Şarttır?',
        body: 'İki kullanıcı aynı parolayı seçse bile her kullanıcı için farklı rastgele Salt eklendiğinde üretilen hash değerleri tamamen farklı olur; bu da Rainbow Table saldırısını etkisizleştirir. SHA-256 çok hızlı olduğu için parola saklamada yetersizdir; saniyede milyarlarca denemeyi yavaşlatan Argon2id veya bcrypt kullanılmalıdır.',
        example: 'Kıyaslama: 8 karakterli yalnızca küçük harf bir parola modern GPU’larla dakikalarda denenebilirken, 14+ karakterli karmaşık bir parola cümlesi (passphrase) yüzyıllar alır.',
      },
      {
        heading: 'Hesap Kilitleme, Hız Sınırlama ve MFA',
        body: 'Giriş ekranlarında ardışık hatalı denemelerde gecikme/kilitleme (Rate Limiting / Lockout) uygulamak çevrimiçi kaba kuvvet saldırılarını durdurur. Çok Faktörlü Kimlik Doğrulama (2FA/MFA) ise parola sızsa bile hesabın ele geçirilmesini engeller.',
      },
    ],
    terminalTitle: 'Güvenli Parola Politikası ve Saklama Mimarisi Özeti',
    terminalLines: [
      '# YANLIŞ: Parolayı düz metin veya tuzsuz MD5/SHA-256 ile saklamak',
      '# password_hash = MD5("123456")  --> Saniyeler içinde eşleştirilir!',
      '',
      '# DOĞRU: Rastgele Salt + Argon2id / bcrypt kullanmak',
      '# 1) En az 12–16 karakter, benzersiz parola (Parola Yöneticisi kullan)',
      '# 2) Her kullanıcı için benzersiz Salt + Argon2id hash',
      '# 3) Giriş uç noktasında Rate Limiting + 2FA (TOTP / Passkey)',
    ],
    keyTakeaways: [
      'Aynı parolayı birden fazla sitede kullanmak bir sitedeki sızıntının tüm hesaplarını tehlikeye atmasına yol açar.',
      'Parola depolamada düz SHA-256 yerine mutlaka tuzlanmış (salted) Argon2id veya bcrypt tercih edilmelidir.',
      'Uzunluk (en az 12–16 karakter) parola gücünde karmaşıklıktan bile daha büyük üstel koruma sağlar.',
    ],
    quiz: {
      question:
        'Aynı parolayı kullanan iki kullanıcının veritabanında farklı hash değerlerine sahip olmasını sağlayan ve Rainbow Table saldırısını bozan teknik hangisidir?',
      options: ['Tuzlama (Salting)', 'Base64 kodlama', 'Düz metin saklama'],
      correctIndex: 0,
      explanation:
        'Her kullanıcı için rastgele üretilen Salt değeri parolaya eklenerek hash alındığında önceden hazırlanmış Gökkuşağı Tabloları işe yaramaz.',
    },
  },
  {
    id: 'meb11-07-dos-ddos',
    number: 7,
    shortTitle: '7. DoS & DDoS Saldırıları ve Savunma',
    title: 'Ünite 7: Servis Dışı Bırakma (DoS / DDoS) Saldırıları ve Engelleme',
    focusTag: 'Temel Eğitim · Ünite 07',
    whatItDoes:
      'CIA üçlüsündeki Erişilebilirlik (Availability) ilkesini hedef alan DoS ve DDoS saldırılarının nasıl gerçekleştiğini, katman bazlı türlerini ve sunucuları ayakta tutan savunma yöntemlerini açıklar.',
    howSystemWorks:
      'DoS saldırısında tek bir kaynak hedef sunucunun bant genişliğini veya işlemcisini doldurur. DDoS (Dağıtık Servis Dışı Bırakma) saldırısında ise zararlı yazılımla ele geçirilmiş binlerce cihazdan oluşan bir Botnet ağı aynı anda istek göndererek gerçek kullanıcıların hizmete ulaşmasını engeller.',
    concepts: [
      {
        heading: 'Hacimsel, Protokol ve Uygulama Katmanı Saldırıları',
        body: 'Hacimsel (Volumetric) saldırılar (UDP/DNS Amplification) internet hattının bant genişliğini doldurur. Protokol saldırıları (SYN Flood) TCP 3-yollu el sıkışmasını yarıda bırakarak sunucunun bağlantı tablosunu tüketir. Uygulama katmanı (Layer 7 — HTTP Flood) saldırıları ise gerçek kullanıcı gibi görünerek ağır veritabanı/arama sayfalarını sürekli tetikler.',
      },
      {
        heading: 'SYN Flood Mantığı ve SYN Cookie Savunması',
        body: 'Normalde istemci SYN gönderir, sunucu SYN-ACK ile yanıt verip bellek ayırır ve ACK bekler. Saldırgan sahte IP’lerle binlerce SYN gönderip ACK dönmezse bağlantı kuyruğu dolar. Linux/Windows çekirdeklerinde etkinleştirilen SYN Cookies, ACK gelmeden bellek ayırmayarak bu saldırıyı etkisizleştirir.',
      },
      {
        heading: 'Katmanlı DDoS Koruma Mimarisi',
        body: 'Tek bir sunucu dev bir DDoS trafiğini tek başına karşılayamaz. Savunma için CDN ve Anycast ağları (trafiği dünya geneline dağıtma), Web Uygulama Güvenlik Duvarı (WAF), IP başına hız sınırlama (Rate Limiting) ve anormal trafik algılayıcı sistemler (IDS/IPS) birlikte kullanılır.',
        example: 'Örnek: Bir API’de saniyede 100’den fazla istek atan istemciye HTTP 429 (Too Many Requests) yanıtı döndürmek uygulama katmanı yükünü korur.',
      },
    ],
    terminalTitle: 'Sunucuda Bağlantı Yoğunluğu ve SYN Cookie Savunma Kontrolü',
    terminalLines: [
      '# Linux sunucuda yarı açık (SYN_RECV) bağlantı sayısını izleme',
      'ss -tan state syn-recv | wc -l',
      '',
      '# Çekirdek seviyesinde SYN Cookie korumasının açık olduğunu doğrulama (1 = Aktif)',
      'sysctl net.ipv4.tcp_syncookies',
      '',
      '# Nginx örnek hız sınırlama (Rate Limit): IP başına saniyede 10 istek',
      '# limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;',
    ],
    keyTakeaways: [
      'DoS tek kaynaktan, DDoS ise botnet adı verilen çok sayıda dağıtık cihazdan yürütülür ve Erişilebilirliği hedefler.',
      'SYN Flood’a karşı çekirdek düzeyinde SYN Cookies, HTTP Flood’a karşı WAF ve Rate Limiting kullanılır.',
      'Yüksek hacimli DDoS saldırıları ağ kenarında (ISP / CDN / Anycast) filtrelenmelidir.',
    ],
    quiz: {
      question:
        'TCP 3-yollu el sıkışmasının son adımını (ACK) bilerek tamamlamayıp sunucunun bağlantı tablosunu dolduran saldırı türü hangisidir?',
      options: ['SYN Flood', 'SQL Injection', 'Phishing (Oltalama)'],
      correctIndex: 0,
      explanation:
        'SYN Flood, sunucuya çok sayıda SYN paketi gönderip yarı açık bağlantılarla kaynakları tüketir; SYN Cookies ile engellenir.',
    },
  },
  {
    id: 'meb11-08-sql-mitm',
    number: 8,
    shortTitle: '8. Veritabanı Açıkları (SQLi) & MitM',
    title: 'Ünite 8: SQL Veritabanı Açıkları ve Ortadaki Adam (MitM) Saldırıları',
    focusTag: 'Temel Eğitim · Ünite 08',
    whatItDoes:
      'Veritabanı sorgularına dışarıdan zararlı SQL ifadesi sızdırılması (SQL Injection) ile iletişim kuran iki tarafın arasına girme (Man-in-the-Middle) saldırılarının mantığını ve kesin savunma yöntemlerini açıklar.',
    howSystemWorks:
      'SQL Injection, kullanıcı girdisi doğrudan SQL metnine birleştirildiğinde ortaya çıkar; çözümü parametreli sorgular (Prepared Statements) ve ORM kullanımıdır. MitM saldırısında ise saldırgan istemci ile sunucu arasına girerek trafiği okuyup değiştirmeye çalışır; çözümü güçlü TLS/HTTPS, HSTS ve sertifika doğrulamasıdır.',
    concepts: [
      {
        heading: 'SQL Injection (SQLi) Nasıl Oluşur ve Nasıl Kapatılır?',
        body: 'Kullanıcıdan alınan metin doğrudan `"SELECT * FROM Users WHERE Name = \'" + input + "\'"` biçiminde sorguya eklenirse saldırgan tırnak ve mantıksal operatörlerle (`\' OR \'1\'=\'1`) sorgunun anlamını değiştirebilir. Parametreli sorgularda (`@name`) ise veritabanı motoru kullanıcı girdisini asla SQL komutu olarak değil yalnızca düz veri olarak işler.',
        example: 'Ek Önlem: Uygulamanın veritabanına bağlandığı kullanıcı hesabına yalnızca gereken tablolar için SELECT/INSERT/UPDATE izni verin; asla `sa` / `root` yetkisiyle bağlanmayın.',
      },
      {
        heading: 'Ortadaki Adam (Man-in-the-Middle — MitM) Saldırısı',
        body: 'Saldırgan, özellikle güvensiz herkese açık Wi-Fi ağlarında ARP zehirlenmesi, DNS yönlendirmesi veya sahte kablosuz erişim noktası (Rogue AP) kullanarak kurban ile hedef sunucu arasındaki trafiği kendi üzerinden geçirir. Trafik şifresizse oturum çerezleri ve parolalar doğrudan ele geçirilir.',
      },
      {
        heading: 'MitM Saldırılarına Karşı Güvenli İletişim',
        body: 'Tarayıcıda geçersiz sertifika uyarılarını asla yok saymamak, web sunucularında HSTS (HTTP Strict Transport Security) başlığını zorunlu kılmak, herkese açık ağlarda güvenilir VPN kullanmak ve mobil uygulamalarda sertifika doğrulaması yapmak MitM girişimlerini engeller.',
      },
    ],
    terminalTitle: 'SQL Injection Savunması: Güvensiz vs Güvenli Parametreli Sorgu',
    terminalLines: [
      '# TEHLİKELİ (String Birleştirme -> SQL Injection Açığı!)',
      'SELECT * FROM Kullanicilar WHERE KullaniciAdi = \'' + "' OR '1'='1" + '\';',
      '',
      '# GÜVENLİ (Parametreli Sorgu / Prepared Statement)',
      '# C# SqlCommand / Dapper / EF Core veya Python cursor.execute:',
      'SELECT Id, KullaniciAdi FROM Kullanicilar WHERE KullaniciAdi = @kullaniciAdi;',
      '',
      '# MitM Koruması (Web Sunucusu HTTP Yanıt Başlığı):',
      'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
    ],
    keyTakeaways: [
      'SQL Injection’ı kökten engellemenin tek güvenilir yolu parametreli sorgular (Prepared Statements) ve en az yetkili veritabanı hesabıdır.',
      'MitM saldırısında saldırgan iletişim kuran iki uç arasına girer; HTTPS + geçerli sertifika kontrolü + HSTS bu yolu keser.',
      'Tarayıcı "Bağlantınız gizli değil / Sertifika geçersiz" uyarısı verdiğinde kesinlikle devam etmeyin.',
    ],
    quiz: {
      question:
        'Bir web uygulamasında SQL Injection açığını kesin olarak önlemek için geliştirici aşağıdakilerden hangisini kullanmalıdır?',
      options: [
        'Kullanıcı girdisini artı (+) işaretiyle doğrudan SQL metnine eklemek',
        'Parametreli sorgular (Prepared Statements) kullanmak',
        'Veritabanı tablo adını gizlemek',
      ],
      correctIndex: 1,
      explanation:
        'Parametreli sorgular, kullanıcı verisi ile SQL komut yapısını birbirinden kesin olarak ayırdığı için SQL Injection’ı engeller.',
    },
  },
  {
    id: 'meb11-09-kablosuz-ag',
    number: 9,
    shortTitle: '9. Kablosuz Ağ (Wi-Fi) Güvenliği',
    title: 'Ünite 9: Kablosuz Ağ Güvenliği (WEP, WPA2, WPA3) ve Modem Yapılandırması',
    focusTag: 'Temel Eğitim · Ünite 09',
    whatItDoes:
      'Kablosuz ağ (Wi-Fi) verilerinin havadan radyo dalgalarıyla yayıldığı için neden özel koruma gerektirdiğini, güvenlik protokollerinin evrimini ve ev/kurum ağlarının nasıl güvenle yapılandırıldığını öğretir.',
    howSystemWorks:
      'Kablolu ağdan farklı olarak kablosuz sinyaller kapsama alanındaki her cihaz tarafından yakalanabilir. Bu nedenle Wi-Fi erişim noktaları (Access Point) cihazlarla kimlik doğrulaması yapar (4-Yollu El Sıkışma / SAE) ve havadan giden her çerçeveyi güçlü şifrelemeyle (AES-CCMP / GCMP) korur.',
    concepts: [
      {
        heading: 'Kablosuz Güvenlik Protokollerinin Evrimi: WEP → WPA → WPA2 → WPA3',
        body: 'WEP çok kısa anahtar ve zayıf RC4 algoritması nedeniyle dakikalar içinde kırılabilir; kesinlikle kullanılmamalıdır. WPA geçici bir çözümdü (TKIP zayıftır). WPA2 (AES-CCMP) uzun yıllar standart oldu ancak zayıf parolalarda çevrimdışı sözlük saldırısına açıktır. WPA3 ise SAE (Simultaneous Authentication of Equals) ile çevrimdışı parola kırmayı ve ileri gizlilik (Forward Secrecy) sorunlarını çözen güncel en güçlü standarttır.',
      },
      {
        heading: 'Sahte Erişim Noktası (Evil Twin / Rogue AP) Tehlikesi',
        body: 'Saldırganlar kafe veya havalimanlarında "Ucretsiz_WiFi" gibi güvenilir görünen sahte bir Wi-Fi ağı açarak bağlanan cihazların trafiğini izleyebilir. Kurumsal yapılarda Kablosuz Saldırı Tespit Sistemleri (WIDS) ve 802.1X sertifika tabanlı kimlik doğrulama (WPA3-Enterprise) bu tehdidi engeller.',
      },
      {
        heading: 'Güvenli Ev ve Kurum Modemi Kontrol Listesi',
        body: 'Modem yönetim panelinin varsayılan yönetici parolasını değiştirin, WPS (Wi-Fi Protected Setup) özelliğini mutlaka kapatın, şifreleme olarak WPA3-Personal (veya WPA2/WPA3 AES) seçin, misafirler için izole Misafir Ağı (Guest Network) açın ve modem yazılımını (Firmware) güncel tutun.',
        example: 'İpucu: WPS’in 8 haneli PIN mekanizması tasarım hatası nedeniyle kolayca kırılabilir; bu yüzden modem ayarlarından WPS’i devre dışı bırakmak temel güvenlik kuralıdır.',
      },
    ],
    terminalTitle: 'Güvenli Kablosuz Ağ Yapılandırma ve Durum Kontrolü',
    terminalLines: [
      '# Windows: Bağlı olunan Wi-Fi ağının şifreleme protokolünü (WPA2/WPA3) görme',
      'netsh wlan show interfaces',
      '',
      '# Linux: Çevredeki kablosuz ağların güvenlik standartlarını listeleme',
      'nmcli dev wifi list',
      '',
      '# Önerilen Modem Ayarı:',
      '# Güvenlik: WPA3-SAE (veya WPA2-AES) | WPS: Kapalı | Misafir Ağı: İzole',
    ],
    keyTakeaways: [
      'WEP ve WPA-TKIP güvensizdir; kablosuz ağlarda en az WPA2-AES, mümkünse WPA3-SAE kullanılmalıdır.',
      'WPS (PIN ile kolay bağlantı) özelliği ciddi güvenlik açığı barındırdığı için modemden kapatılmalıdır.',
      'Herkese açık ve şifresiz Wi-Fi ağlarında bankacılık veya hassas giriş işlemleri yapılmamalı, gerekirse VPN kullanılmalıdır.',
    ],
    quiz: {
      question:
        'Çevrimdışı parola kırma saldırılarına karşı SAE kimlik doğrulaması ve ileri gizlilik (Forward Secrecy) sunan en güncel Wi-Fi güvenlik standardı hangisidir?',
      options: ['WEP', 'WPA-TKIP', 'WPA3'],
      correctIndex: 2,
      explanation:
        'WPA3, SAE el sıkışması sayesinde çevrimdışı sözlük saldırılarını engeller ve mevcut en güçlü kablosuz güvenlik standardıdır.',
    },
  },
  {
    id: 'meb11-10-web-guvenligi',
    number: 10,
    shortTitle: '10. Web Güvenliği & Yaygın Açıklar',
    title: 'Ünite 10: Web Uygulama Güvenliği, XSS, CSRF ve Güvenlik Testleri',
    focusTag: 'Temel Eğitim · Ünite 10',
    whatItDoes:
      'Modern web uygulamalarının (Frontend + Backend + Cookie/Session) nasıl korunduğunu, XSS, CSRF ve yetki atlama gibi yaygın web açıklarının mekanizmasını ve güvenli geliştirme/test pratiklerini öğretir.',
    howSystemWorks:
      'Web güvenliği iki temel kural üzerine oturur: "Kullanıcıdan gelen hiçbir veriye körü körüne güvenme" (girdi doğrulama + çıktı kodlama) ve "Her istekte sunucu tarafında yetki kontrolü yap". Güvenlik başlıkları (CSP, HttpOnly, SameSite) tarayıcı tarafında ikinci bir kalkan sağlar.',
    concepts: [
      {
        heading: 'XSS (Cross-Site Scripting) Türleri ve Korunma',
        body: 'Saldırganın web sayfasına zararlı JavaScript enjekte etmesiyle oluşur. Reflected XSS URL parametresinden anlık yansır; Stored XSS veritabanına (ör. yorum alanına) kaydedilip sayfayı açan her kullanıcıda çalışır; DOM XSS ise istemci tarafı JavaScript’in güvensiz DOM manipülasyonundan doğar. Korunma: Çıktı kodlama (HTML Escaping), `innerHTML` yerine güvenli şablon bağlama ve Content-Security-Policy (CSP) başlığı.',
      },
      {
        heading: 'CSRF (Siteler Arası İstek Sahteciliği) ve Çerez Güvenliği',
        body: 'CSRF, oturumu açık bir kullanıcının tarayıcısına başka bir zararlı sayfa üzerinden farkında olmadan işlem (ör. parola değiştirme veya para transferi) yaptırılmasıdır. Korunma: Her hassas form/istekte benzersiz Anti-CSRF Token doğrulaması ve çerezlerde `SameSite=Lax/Strict`, `HttpOnly`, `Secure` bayraklarının kullanılması.',
      },
      {
        heading: 'Web Güvenliği Test Teknikleri (Güvenli Kontrol Listesi)',
        body: 'Web uygulamaları yayına alınmadan önce HTTP güvenlik başlıkları, kırık erişim kontrolleri (başka kullanıcının `/orders/102` kaydına erişim denemesi — IDOR), dosya yükleme sınırları ve hata mesajlarının detay sızdırmaması sistematik olarak test edilir.',
        example: 'Örnek Çerez Başlığı: `Set-Cookie: session=abc; HttpOnly; Secure; SameSite=Strict` → JavaScript çerezi okuyamaz (XSS koruması) ve başka siteden gönderilmez (CSRF koruması).',
      },
    ],
    terminalTitle: 'Örnek Güvenli HTTP Yanıt Başlıkları (Savunma Kontrolü)',
    terminalLines: [
      '# Bir web sitesinin güvenlik başlıklarını inceleme (yalnızca üst bilgi)',
      'curl -I https://example.com',
      '',
      '# Güçlü bir web uygulamasında bulunması önerilen yanıt başlıkları:',
      'Content-Security-Policy: default-src \'self\'',
      'X-Content-Type-Options: nosniff',
      'X-Frame-Options: DENY',
      'Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Strict',
    ],
    keyTakeaways: [
      'XSS’i önlemek için kullanıcı girdilerini asla ham HTML olarak sayfaya basmayın; çıktı kodlama ve CSP kullanın.',
      'Oturum çerezlerini mutlaka `HttpOnly`, `Secure` ve `SameSite` bayraklarıyla koruyun.',
      'Yetki kontrolü (IDOR / Broken Access Control) asla yalnızca arayüzde gizlenerek değil, her zaman sunucu tarafında doğrulanmalıdır.',
    ],
    quiz: {
      question:
        'Bir web sayfasındaki yorum kutusuna zararlı JavaScript kodu kaydedilip sayfayı ziyaret eden diğer kullanıcıların tarayıcısında çalışmasına yol açan açık hangisidir?',
      options: ['Stored XSS (Kalıcı XSS)', 'SYN Flood', 'ARP Zehirlenmesi'],
      correctIndex: 0,
      explanation:
        'Veritabanına kaydedilerek sayfayı açan her kullanıcıda tetiklenen betik enjeksiyonu Stored XSS olarak adlandırılır.',
    },
  },
];
