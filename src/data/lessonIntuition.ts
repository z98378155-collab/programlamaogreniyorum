export interface ModuleIntuition {
  analogyTitle: string;
  analogy: string;
  whyItExists: string;
  logicSteps: [string, string, string];
  thinkPrompt: string;
}

export const LESSON_INTUITION: Record<string, ModuleIntuition> = {
  // ==================== C ====================
  'c-ch1': {
    analogyTitle: 'Tarifi Pişirmeden Önce Çevirmek',
    analogy:
      'Yabancı dildeki bir yemek tarifini mutfağa girmeden önce baştan sona Türkçeye çevirip önüne koyduğunu düşün. Derleyici (compiler) de yazdığın C kodunu program çalışmadan önce bilgisayarın anladığı 0 ve 1 diline tamamen çevirir.',
    whyItExists:
      'Bilgisayar işlemcisi insan dilini doğrudan anlamaz. C dili, az bellek ve yüksek hız gereken yerlerde makineye en yakın ve en net talimatları vermek için tasarlanmıştır.',
    logicSteps: [
      'Kodunu `#include` ile hazır araçları ekleyip `main()` başlangıç kapısının içine yazarsın.',
      'Derleyici tüm satırları tek tek kontrol eder; yazım hatası yoksa hızlı çalışan bir programa dönüştürür.',
      'Program çalıştığında `printf` sonucu ekrana yazar ve `return 0` ile "her şey yolunda bitti" mesajı verir.',
    ],
    thinkPrompt: 'Bir tarifte malzeme listesi eksikse yemek yarım kalır; C’de `#include <stdio.h>` olmadan `printf` neden çalışmaz?',
  },
  'c-ch2': {
    analogyTitle: 'Farklı Boyutlarda Etiketli Saklama Kutuları',
    analogy:
      'Mutfakta baharat için küçük kavanoz, un için büyük kap kullanırsın. Değişken türleri (`char`, `int`, `double`) de bilgisayara "bu bilgi için bellekte ne kadar yer ayır ve içinde ne tür veri duracak" demenin yoludur.',
    whyItExists:
      'Her veriye rastgele dev kutular ayırsaydık bellek hemen dolardı. Doğru türü seçmek hem belleği verimli kullanır hem de ondalık kesilmesi gibi hesap hatalarını önler.',
    logicSteps: [
      'Önce kutunun türünü ve adını söylersin (`int adet = 5;`).',
      'İki tam sayıyı böldüğünde (`5 / 2`) C bunu tam sayı kutusuna sığdıracağı için küsüratı atıp `2` yapar.',
      'Küsüratı korumak istediğinde sayılardan birini `(double)` ile ondalık kutuya yükseltirsin.',
    ],
    thinkPrompt: '5 elmayı 2 kişiye tam sayı olarak paylaştırırsan kişi başı kaç tam elma düşer? Küsüratı görmek için hangi türü seçmelisin?',
  },
  'c-ch3': {
    analogyTitle: 'Yol Ayrımı ve Tekrarlayan Band',
    analogy:
      'Kavşağa geldiğinde "yağmur yağıyorsa şemsiye al, yoksa devam et" kararını verirsin (`if-else`). Bir fabrikada 100 kutuyu tek tek etiketlemek yerine dönen banda bırakırsın (`for` / `while`).',
    whyItExists:
      'Aynı satırı 1000 kez elle kopyalamak yerine bilgisayara "şu şart sağlanana kadar tekrar et" demek programlamaya asıl gücünü verir.',
    logicSteps: [
      '`if` veya `switch` elindeki veriyi bir şarta göre sınar ve yalnızca doğru olan yolu çalıştırır.',
      'Döngüler başlangıç değeri, bitiş şartı ve her turda artış adımıyla kontrollü tekrar yapar.',
      'Bitiş şartı yanlış olduğu anda döngü durur ve program bir sonraki satırdan devam eder.',
    ],
    thinkPrompt: 'Bir `while` döngüsünde sayacı artırmayı unutursan ne olur?',
  },
  'c-ch4': {
    analogyTitle: 'İç İçe Rus Matruşka Bebekleri ve Mini Makineler',
    analogy:
      'Bir kahve makinesine su ve kahve koyarsın, sana hazır kahve verir; içindeki boruları her seferinde yeniden kurmazsın. Fonksiyonlar bu mini makinelerdir; özyineleme (recursion) ise büyük bir problemi en küçük parçaya ulaşana kadar kendi içine açan matruşka gibidir.',
    whyItExists:
      'Tüm kodu tek bir uzun sayfaya yazmak hatayı bulmayı imkansızlaştırır. İşi küçük, anlamlı parçalara bölmek kodu hem okunur hem tekrar kullanılabilir yapar.',
    logicSteps: [
      'Fonksiyon dışarıdan ihtiyacı olan girdileri (parametre) alır.',
      'Kendi içinde tek bir net görevi hesaplar ve `return` ile sonucu geri gönderir.',
      'Özyinelemeli fonksiyonlarda durma noktası (taban durum) gelince çağrılar geri sarılarak nihai sonucu birleştirir.',
    ],
    thinkPrompt: 'Her fonksiyona tek bir görev vermek neden büyük projelerde hata bulmayı kolaylaştırır?',
  },
  'c-ch5': {
    analogyTitle: 'Evin Kendisi ile Posta Kutusundaki Adres',
    analogy:
      'Bir arkadaşının evini sırtında taşıyamazsın ama evinin adresini bir kağıda yazıp paylaşabilirsin. İşte işaretçi (pointer) verinin kendisini değil, bellekte tam olarak nerede durduğunu gösteren o adres kağıdıdır.',
    whyItExists:
      'Büyük dizileri veya yapıları kopyalamadan doğrudan yerinde değiştirmek ve program çalışırken ihtiyacın kadar bellek istemek için adreslerle çalışmak gerekir.',
    logicSteps: [
      '`&sayi` diyerek değişkenin bellekteki oda numarasını (adresini) öğrenirsin.',
      'Bu adresi bir işaretçide (`int *p`) saklarsın.',
      '`*p` yazdığında o adresteki odaya gidip içindeki gerçek değeri okuyabilir veya değiştirebilirsin.',
    ],
    thinkPrompt: 'Bir fonksiyonun dışarıdaki bir sayıyı gerçekten değiştirebilmesi için sayının kopyasını mı, adresini mi göndermelisin?',
  },
  'c-ch6': {
    analogyTitle: 'Öğrenci Kimlik Kartı ve Kalıcı Arşiv Defteri',
    analogy:
      'Bir öğrencinin adı, numarası ve ortalamasını üç ayrı dağınık kağıda yazmak yerine tek bir kimlik kartında (`struct`) toplarsın. Program kapandığında unutulmasın diye de bu kartları kalıcı bir arşiv defterine (dosyaya) kaydedersin.',
    whyItExists:
      'Elektrik kesildiğinde veya program kapandığında RAM bellekteki her şey silinir. Verileri düzenli paketlemek ve diske yazmak gerçek yazılımların temelidir.',
    logicSteps: [
      '`struct` ile birbiriyle ilgili farklı türdeki bilgileri tek bir şablonda birleştirirsin.',
      '`fopen` ile diskteki dosyayı açar ve açılıp açılmadığını `NULL` kontrolüyle doğrularsın.',
      'Veriyi okuduktan veya yazdıktan sonra `fclose` ile dosyayı güvenle kapatırsın.',
    ],
    thinkPrompt: 'Bir dosyayı açtıktan sonra kapatmayı unutursan işletim sisteminde ne gibi sorunlar yaşanabilir?',
  },

  // ==================== C++ ====================
  'cpp-ch1': {
    analogyTitle: 'Otomatik Kapanan Kütüphane Kapısı',
    analogy:
      'C dilinde elinle açtığın her kapıyı unutmadan kendin kapatman gerekir. Modern C++ ise odadan çıktığın anda ışığı ve kapıyı senin yerine otomatik kapatan akıllı sistemler (RAII) ve daha güvenli veri akışları sunar.',
    whyItExists:
      'Hem C kadar hızlı çalışmak hem de büyük projelerde daha düzenli, güvenli ve okunabilir kod yazmak için C++ geliştirilmiştir.',
    logicSteps: [
      'Ekrana çıktı verirken `std::cout <<`, kullanıcıdan veri alırken `std::cin >>` akış yönünü ok gibi takip edersin.',
      'Metinlerle uğraşırken karakter dizisi saymak yerine otomatik büyüyen `std::string` kullanırsın.',
      'İsim çakışmalarını önlemek için standart araçların başına `std::` ön ekini koyarsın.',
    ],
    thinkPrompt: '`std::cout <<` ve `std::cin >>` işaretlerindeki okların yönü verinin nereye aktığını nasıl hatırlatıyor?',
  },
  'cpp-ch2': {
    analogyTitle: 'Esnek Akordeon Dosya ve Satranç Tahtası',
    analogy:
      'Klasik bir kutunun boyutu sabittir, yeni eşya gelince sığmaz. `std::vector` ise içine yeni veri koydukça kendiliğinden genişleyen akordeon klasör gibidir; 2 boyutlu matrisler de satır ve sütunlardan oluşan bir satranç tahtasıdır.',
    whyItExists:
      'Gerçek hayatta kaç kullanıcının veya kaç ölçümün geleceğini önceden bilmezsin. Esnek diziler bellek taşması riskini ortadan kaldırır.',
    logicSteps: [
      '`std::vector<int>` ile boş veya başlangıç değerli dinamik bir liste açarsın.',
      '`push_back` ile sona yeni eleman eklersin; bellek yönetimini vektör kendi halleder.',
      'Elemanları gezerken indeks karıştırmamak için temiz `for (int x : dizi)` döngüsünü kullanırsın.',
    ],
    thinkPrompt: 'Sabit 10 elemanlık bir dizi yerine `std::vector` kullanmak yeni veriler eklendiğinde seni hangi dertten kurtarır?',
  },
  'cpp-ch3': {
    analogyTitle: 'Mimarın Çizdiği Plan ve O Plandan Yapılan Evler',
    analogy:
      'Bir ev planı (sınıf / `class`) tek başına içinde yaşanacak bir bina değildir; ama o plandan yüzlerce farklı renkte gerçek ev (nesne / object) üretebilirsin. Kurucu fonksiyon (constructor) ise evin anahtarını teslim etmeden önce tüm tesisatını hazırlar.',
    whyItExists:
      'Veri ve o veriyi işleyen kuralları bir arada tutarak dışarıdan yanlış değer girilmesini engellemek (örneğin bir yaşın -5 olmasını yasaklamak) için nesne yönelimli yaklaşım kullanılır.',
    logicSteps: [
      'Özel verileri `private` bölümüne saklayarak doğrudan yanlış müdahaleyi engellersin.',
      'Nesne oluşturulurken kurucu fonksiyon ilk geçerli değerleri güvenli biçimde atar.',
      'Dış dünya nesneyle yalnızca izin verdiğin `public` metotlar üzerinden konuşur.',
    ],
    thinkPrompt: 'Bir banka hesabının `bakiye` alanını neden `private` tutup yalnızca `paraYatir()` / `paraCek()` metotlarıyla değiştirmeliyiz?',
  },
  'cpp-ch4': {
    analogyTitle: 'Her Boyutta Malzemeye Uyan Kalıp ve Hazır Alet Çantası',
    analogy:
      'Aynı kurabiye tarifini hem çikolatalı hem fındıklı yapmak için iki ayrı mutfak kurmazsın; malzemeyi parametre olarak değiştirirsin. Şablonlar (`template`) aynı algoritmanın hem tam sayılarla hem ondalıklarla çalışmasını sağlar; STL ise hazır sıralama ve arama alet çantasıdır.',
    whyItExists:
      'Aynı sıralama veya maksimum bulma kodunu her veri türü için tekrar tekrar yazmak hem zaman kaybı hem hata kaynağıdır.',
    logicSteps: [
      '`template <typename T>` yazarak "buraya hangi tür gelirse ona uyum sağla" dersin.',
      'Derleyici fonksiyonu çağırdığın türe göre senin yerine en hızlı sürümü otomatik üretir.',
      '`std::sort` gibi hazır STL algoritmalarıyla tekerleği yeniden icat etmeden güvenilir sonuç alırsın.',
    ],
    thinkPrompt: 'Kendi sıralama algoritmanı sıfırdan yazmak yerine `std::sort` kullanmak sana neden hem hız hem güven kazandırır?',
  },
  'cpp-ch5': {
    analogyTitle: 'Tek Anahtarlı Emanet Dolabı ve Etiketli Dönüşüm',
    analogy:
      'Bir emanet dolabının yalnızca tek bir anahtarı varsa (`unique_ptr`), anahtarı bıraktığın anda dolap otomatik boşaltılır; eşya unutma derdi kalmaz. `static_cast` ise "bu dönüşümü bilerek ve kontrol ederek yapıyorum" diyen şeffaf etikettir.',
    whyItExists:
      'Belleği geri vermeyi unutmak (memory leak) uzun süre çalışan programları kilitler. Modern C++ akıllı işaretçilerle bu hatayı yapısal olarak ortadan kaldırır.',
    logicSteps: [
      'Ham `new / delete` yerine `std::make_unique` ile otomatik yönetilen bellek oluşturursun.',
      'Nesnenin yaşadığı blok bittiğinde bellek tek satır ekstra kod yazmadan güvenle temizlenir.',
      'Sayısal tür dönüşümlerinde niyetini net göstermek için `static_cast<HedefTur>(deger)` kullanırsın.',
    ],
    thinkPrompt: 'İki farklı yer aynı belleği el ile silmeye çalışsa ne olurdu? Akıllı işaretçiler bunu nasıl önler?',
  },

  // ==================== C# ====================
  'csharp-ch1': {
    analogyTitle: 'Kendi Değerini Taşıyan Kart ile Ortak Not Defteri',
    analogy:
      'Bir fotokopiyi arkadaşına verirsen onun üzerine çizdikleri senin kağıdını değiştirmez (değer türü: `int`, `double`). Ama ortak bir Google Dokümanı linki paylaşırsan (referans türü: `class`, dizi) birinizin yaptığı değişiklik ikinizde de görünür.',
    whyItExists:
      'Bir değişkeni değiştirdiğinde başka bir yerdeki verinin neden değiştiğini veya neden değişmediğini anlamak C# programlamanın temel taşıdır.',
    logicSteps: [
      'Sayı ve mantıksal değerler doğrudan kendi kutusunda saklanır ve kopyalanır.',
      'Nesneler ve diziler bellekteki ortak bir adresi işaret eder.',
      'C# çöp toplayıcısı (Garbage Collector) artık kullanılmayan nesneleri arka planda kendisi temizler.',
    ],
    thinkPrompt: 'Bir `int` kopyalandığında orijinali değişmezken, bir nesne referansı kopyalandığında neden ikisi aynı veriyi görür?',
  },
  'csharp-ch2': {
    analogyTitle: 'Kırılmadan Kapıyı Çalmak (TryParse)',
    analogy:
      'Karanlık bir odaya kapıyı tekmeleyip dalarsan (`int.Parse`) içeride engel varsa düşersin (program çöker). Önce kapıyı nazikçe çalıp "içerisi uygun mu?" diye sorarsan (`int.TryParse`) güvenli şekilde devam edersin.',
    whyItExists:
      'Kullanıcı yaş kutusuna yanlışlıkla "yirmi" yazabilir. Gerçek uygulamalar tek bir hatalı kullanıcı girdisiyle asla çökmemelidir.',
    logicSteps: [
      'Kullanıcıdan gelen metni doğrudan `int.TryParse(girdi, out int sayi)` içine verirsin.',
      'Metin geçerli sayıysa metot `true` döner ve sonucu `sayi` içine koyar.',
      'Geçersizse program çökmez, `false` döner ve kullanıcıya nazik bir uyarı gösterirsin.',
    ],
    thinkPrompt: 'Bir alışveriş sitesinde adet kutusuna yanlışlıkla harf yazıldığında sitenin çökmesi mi, yoksa kibarca uyarı vermesi mi doğru olur?',
  },
  'csharp-ch3': {
    analogyTitle: 'Süzgeçten Geçirip Sıralayan Mutfak Tezgahı (LINQ)',
    analogy:
      'Bir sepet meyveden önce yalnızca olgun olanları ayırıp (`Where`), sonra büyüklüğüne göre dizip (`OrderBy`), ardından isim listesini çıkardığını (`Select`) düşün. LINQ uzun döngüler yazmadan veriyi tam bu doğal sırayla işlemeni sağlar.',
    whyItExists:
      'İç içe 3-4 `for` ve `if` bloğu yazmak yerine veriye ne yapmak istediğini cümle kurar gibi okunaklı biçimde yazmak hataları dramatik biçimde azaltır.',
    logicSteps: [
      'Veri listeni `Where(...)` ile istediğin şarta göre süzersin.',
      '`OrderBy(...)` veya `Select(...)` ile sıralayıp istediğin biçime dönüştürürsün.',
      'Sonuçları `ToList()` veya `FirstOrDefault()` ile net bir çıktıya çevirirsin.',
    ],
    thinkPrompt: 'Uzun bir döngü yazmak yerine `notlar.Where(x => x >= 70)` okumak neden ilk bakışta daha anlaşılır?',
  },
  'csharp-ch4': {
    analogyTitle: 'Evrensel Elektrik Prizi Sözleşmesi (Interface)',
    analogy:
      'Duvarındaki priz, ona takacağın cihazın ütü mü bilgisayar mı olduğunu bilmek zorunda değildir; yalnızca fişin ucu standarda uyuyor mu ona bakar. Arayüz (`interface`) de sınıfların uyması gereken ortak sözleşmedir.',
    whyItExists:
      'Ödeme sistemini veya veritabanını yarın değiştirmek istediğinde tüm uygulamayı sil baştan yazmamak için bağımlılıklar somut sınıflara değil arayüzlere bağlanır.',
    logicSteps: [
      '`interface` ile "bu işi yapacak her sınıf şu metotlara sahip olmalı" kuralını koyarsın.',
      'Farklı sınıflar aynı sözleşmeyi kendi yöntemiyle uygular.',
      'Ana kod yalnızca arayüzle konuştuğu için yeni bir özellik eklemek mevcut kodu bozmaz.',
    ],
    thinkPrompt: 'Bir bildirimi bugün e-posta, yarın SMS olarak göndermek istersen ortak bir `IBildirim` arayüzü işini nasıl kolaylaştırır?',
  },
  'csharp-ch5': {
    analogyTitle: 'Kafede Sipariş Verip Masada Beklemek (async / await)',
    analogy:
      'Kahve sipariş edip makinenin başında donup kalırsan arkandaki tüm sıra kilitlenir. Sipariş fişini alıp (`async`) kahven hazırlanırken başka işini halleder, hazır olunca alırsan (`await`) akış hiç durmaz.',
    whyItExists:
      'Veritabanı veya internetten veri beklerken ekranın donmaması ve sunucunun aynı anda binlerce kullanıcıya cevap verebilmesi için asenkron çalışma şarttır.',
    logicSteps: [
      'Bekleme gerektiren metodu `async Task` olarak işaretlersin.',
      'Uzun süren çağrının başına `await` koyarak "hazır olunca buradan devam et, o sırada sistemi kilitleme" dersin.',
      'Hata olursa `try-catch` ile tıpkı normal kod gibi temiz biçimde yakalarsın.',
    ],
    thinkPrompt: 'Bir dosyayı indirirken uygulamanın tüm butonlarının donmaması için neden `await` kullanırız?',
  },
  'csharp-ch6': {
    analogyTitle: 'Havalimanı Güvenlik Kontrolü ve Pasaport Çevirmeni',
    analogy:
      'Bir API’ye gelen isteği uçağa binmek isteyen yolcu gibi düşün: FluentValidation güvenlik kapısıdır (eksik veya hatalı bagajı 400 hatasıyla geri çevirir), AutoMapper ise yolcunun dışarıdan getirdiği formu (DTO) sistemin iç kayıt kartına (Entity) düzenli biçimde aktaran görevlidir.',
    whyItExists:
      'Veritabanı tablolarını doğrudan dış dünyaya açmamak, her uç noktada onlarca dağınık `if` bloğu yazmamak ve veritabanına yalnızca geçerli, temiz veri ulaşmasını garantilemek için bu katmanlar kullanılır.',
    logicSteps: [
      'İstemciden gelen veri önce `CreateProductDto` kalıbıyla alınır.',
      'FluentValidation tüm kuralları denetler; hata varsa anlaşılır 400 JSON listesi döner.',
      'AutoMapper geçerli DTO’yu `Product` varlığına dönüştürür ve EF Core / Dapper ile veritabanına işlenir.',
    ],
    thinkPrompt: 'Bir kullanıcının API isteğine gizlice `"isAdmin": true` eklemesini DTO kullanmak nasıl engeller?',
  },
  'csharp-ch7': {
    analogyTitle: 'Bina Çıkışındaki Ana Güvenlik ve Kara Kutu Kayıt Cihazı',
    analogy:
      'Her odada ayrı ayrı acil durum görevlisi bekletmek yerine tüm binayı saran tek bir ana güvenlik ağı düşünün: herhangi bir katta beklenmeyen bir arıza olursa `GlobalExceptionHandler` devreye girer, Serilog olayı tüm ayrıntısıyla kara kutuya yazar, dışarıdaki misafire ise yalnızca sakin, düzenli ve güvenli bir bilgi kartı (`TraceId` ile) verir.',
    whyItExists:
      'Onlarca Controller metoduna tekrar tekrar `try/catch` yazmamak, istemciye daima aynı JSON yapısını sunmak ve sunucu iç hatalarının dışarı sızmasını önlemek için kullanılır.',
    logicSteps: [
      'İstek `GlobalExceptionHandler` içinden geçerek Controller’a ulaşır.',
      'Herhangi bir katmanda yakalanmayan hata fırlatıldığında kontrol otomatik olarak `catch` bloğuna düşer.',
      'Serilog hatayı `TraceId` ve istek yoluyla kaydeder; istemciye standart `ApiErrorResponse` JSON gönderilir.',
    ],
    thinkPrompt: 'Bir kullanıcı ekranında gördüğü `traceId` kodunu destek ekibine ilettiğinde Serilog kayıtları sorunu bulmayı nasıl hızlandırır?',
  },

  // ==================== JAVA ====================
  'java-ch1': {
    analogyTitle: 'Her Ülkede Çalışan Evrensel Tercüman (JVM)',
    analogy:
      'Yazdığın kitabı her ülkenin kendi diline ayrı ayrı çevirmek yerine ortak bir ara dile çevirip her bilgisayardaki tercümana (JVM) okuttuğunu düşün. Java’nın "bir kez yaz, her yerde çalıştır" mantığı tam olarak budur.',
    whyItExists:
      'Windows, macOS veya Linux fark etmeksizin aynı programın güvenli ve tutarlı biçimde çalışabilmesi için Java Sanal Makinesi (JVM) kullanılır.',
    logicSteps: [
      'Kodunu dosya adıyla aynı olan bir `class` içine ve `main` başlangıç metoduna yazarsın.',
      '`javac` kodunu evrensel ara koda (bytecode) çevirir.',
      'JVM bu ara kodu bulunduğu işletim sisteminde güvenli biçimde çalıştırır.',
    ],
    thinkPrompt: 'Java’da dosya adının sınıf adıyla birebir aynı olması düzen açısından ne sağlar?',
  },
  'java-ch2': {
    analogyTitle: 'Taş Üzerine Yazılmış Metin (Immutable String)',
    analogy:
      'Java’da `String` taş tablet gibidir; üzerine ekleme yaptığında eski tablet değişmez, her seferinde yeni bir tablet oyulur. Çok fazla metin birleştireceksen bunun yerine silinebilir beyaz tahta gibi çalışan `StringBuilder` kullanırsın.',
    whyItExists:
      'Metinlerin değişmez olması güvenlik ve paylaşım kolaylığı sağlar; ancak döngü içinde `+` kullanmak gereksiz bellek harcar. İçerik karşılaştırmasında ise adres değil metnin kendisi önemlidir.',
    logicSteps: [
      'İki metnin aynı yazıyı taşıyıp taşımadığını `==` yerine daima `.equals()` ile kontrol edersin.',
      'Küçük birleştirme işlerinde `+` yeterlidir, ama döngü içinde metin büyütürken `StringBuilder` kullanırsın.',
      'Sayısal dönüşümlerde `Integer.parseInt` veya `String.valueOf` ile türleri açıkça çevirirsin.',
    ],
    thinkPrompt: 'İki ayrı deftere aynı kelimeyi yazsan yazılar eşit midir (`equals`), yoksa iki defter aynı fiziksel defter midir (`==`)?',
  },
  'java-ch3': {
    analogyTitle: 'Ortak Aile Özellikleri ve Her Çocuğun Kendi Yeteneği',
    analogy:
      'Tüm araçların tekerleği ve hızı vardır (üst sınıf), ama elektrikli araba şarj olurken bisiklet pedalla gider (alt sınıfların kendine özgü davranışı). Kalıtım ortak olanı tek yerde toplar, çok biçimlilik ise her alt türün işi kendi gibi yapmasını sağlar.',
    whyItExists:
      'Aynı temel özellikleri on farklı sınıfa kopyalayıp yapıştırmaktan kurtulmak ve kodu düzenli bir aile ağacı gibi büyütmek için OOP temel ilkeleri kullanılır.',
    logicSteps: [
      'Ortak özellik ve metotları üst sınıfta tanımlarsın.',
      'Alt sınıf `extends` ile ortak yapıyı devralır, farklılaşan davranışı `@Override` ile yeniler.',
      'Ortak bir üst tür listesinde tüm alt nesneleri tek bir döngüyle yönetebilirsin.',
    ],
    thinkPrompt: 'Bir oyun yaparken 20 farklı karakterin ortak `hareketEt()` davranışını tek üst sınıfta toplamak ne kazandırır?',
  },
  'java-ch4': {
    analogyTitle: 'Etiketli Raf, Tekrar Etmeyen Sepet ve Telefon Rehberi',
    analogy:
      'Sıra önemliyse numaralı raf (`ArrayList`), aynı elemanı iki kez koymak istemiyorsan benzersiz sepet (`HashSet`), isimden anında numaraya ulaşmak istiyorsan telefon rehberi (`HashMap`) kullanırsın.',
    whyItExists:
      'Doğru veri yapısını seçmek bir aramayı 1 milyon adımdan tek 1 adıma indirebilir. Koleksiyonlar bu hazır ve test edilmiş yapıları sunar.',
    logicSteps: [
      'Verine nasıl erişeceğine karar verirsin: sıra numarasıyla mı, anahtarla mı, tekrarsız mı?',
      'Koleksiyonu `<String>` veya `<Integer>` gibi kesin tür etiketiyle tanımlarsın.',
      '`add`, `get`, `contains` gibi anlaşılır metotlarla verini hızla işlersin.',
    ],
    thinkPrompt: '10.000 öğrencinin numarasından adını anında bulmak için liste mi yoksa `HashMap` mi çok daha hızlıdır?',
  },
  'java-ch5': {
    analogyTitle: 'Emniyet Kemeri ve Otomatik Kapanan Çeşme',
    analogy:
      'Kaza beklemezsin ama emniyet kemeri takarsın (`try-catch`). Elini yıkayıp gittiğinde sensörlü çeşmenin suyu kendiliğinden kapatması gibi `try-with-resources` da dosya ve bağlantıları hata olsa bile otomatik kapatır.',
    whyItExists:
      'Dosya bulunamayabilir, internet kopabilir veya sıfıra bölme oluşabilir. Hata yönetimi programın aniden kapanmak yerine kontrollü davranmasını sağlar.',
    logicSteps: [
      'Riskli işlemi `try { ... }` bloğunun içine alırsın.',
      'Olası hatayı `catch` bloğunda yakalayıp kullanıcıya anlaşılır bir mesaj verirsin.',
      'Dosya açarken `try (var okuyucu = ...)` yazarak iş bitince otomatik kapanmasını garantilersin.',
    ],
    thinkPrompt: 'Bir dosya okunurken hata oluşursa `catch` bloğunu boş bırakmak neden tehlikelidir?',
  },
  'java-ch6': {
    analogyTitle: 'Bant Üzerinden Akan Parçalar (Stream) ve Çift Kontrol',
    analogy:
      'Fabrika bandında geçen ürünlerden kusurluları ayırıp (`filter`), boyayıp (`map`), paketlemek (`toList`) tek bir akış gibidir. Birim testleri ise ürünü müşteriye vermeden önce otomatik kontrol eden kalite masasıdır.',
    whyItExists:
      'Modern yazılımlarda kodun yalnızca bugün çalışması yetmez; gelecekte değişiklik yaptığında eski özellikleri bozmadığından emin olmalısın.',
    logicSteps: [
      'Koleksiyonunu `.stream()` ile akışa çevirir, adım adım süzüp dönüştürürsün.',
      'Dönüş değerinin boş olabileceği durumlarda `null` sürprizi yerine `Optional` kullanırsın.',
      'Kritik hesaplamaları küçük test fonksiyonlarıyla doğrulayarak güvenle ilerlersin.',
    ],
    thinkPrompt: 'Bir metot hiçbir sonuç bulamadığında `null` döndürmek yerine `Optional.empty()` döndürmek seni hangi klasik hatadan korur?',
  },

  // ==================== PYTHON ====================
  'python-ch1': {
    analogyTitle: 'Süslü Parantezsiz Temiz Defter Düzeni',
    analogy:
      'Bir defterde ana başlığın altındaki maddeleri biraz içeri kaydırarak yazarsın ya, Python da tam bu doğal girinti düzenini kullanır. Karmaşık noktalı virgül ve parantezler yerine okunaklı boşluklarla blokları anlar.',
    whyItExists:
      'Yeni başlayanların sözdizimi karmaşasında boğulmadan doğrudan algoritmanın ve problemin mantığına odaklanabilmesi için Python sade tasarlanmıştır.',
    logicSteps: [
      'Değişkenin türünü önceden yazmadan doğrudan değer atarsın (`ad = "Zehra"`).',
      '`input()` ile aldığın her bilginin metin (`str`) geldiğini bilir, hesap yapacaksan `int()` veya `float()` ile çevirirsin.',
      'Girintileri (4 boşluk) tutarlı kullanarak hangi satırın hangi bloğa ait olduğunu netleştirirsin.',
    ],
    thinkPrompt: '`input()` ile alınan `"10"` ile sayı olan `10` arasında bilgisayar açısından nasıl bir fark vardır?',
  },
  'python-ch2': {
    analogyTitle: 'Günlük Plan Akışı ve Sayaçlı Tekrar',
    analogy:
      'Sabah hava durumuna bakıp kıyafet seçmek (`if / elif / else`), merdiveni 1’den 10’a kadar basamak basamak çıkmak (`for i in range(1, 11)`) günlük hayattaki karar ve tekrar mantığının birebir koddaki halidir.',
    whyItExists:
      'Bilgisayara farklı durumlara göre akıllı kararlar aldırmak ve sıkıcı tekrarları saniyeler içinde yaptırmak için kontrol akışı temel taştır.',
    logicSteps: [
      '`if`, `elif`, `else` sırasıyla şartları yoklar; ilk doğru olan bloğu çalıştırıp diğerlerini atlar.',
      '`range(1, 6)` yazdığında başlangıç (1) dahil, bitiş (6) hariçtir; yani 1, 2, 3, 4, 5 üretilir.',
      '`while` döngüsü şart doğru kaldıkça döner, bu yüzden içeride şartı değiştiren bir adım bulunmalıdır.',
    ],
    thinkPrompt: '`range(1, 5)` neden 5’i değil de 1, 2, 3, 4 sayılarını üretir?',
  },
  'python-ch3': {
    analogyTitle: 'Alışveriş Listesi, Mühürlü Zarf, Tekrarsız Kutu ve Sözlük',
    analogy:
      'Değiştirebildiğin alışveriş listesi `list`, mühürlü değiştirilemez zarf `tuple`, her eşyadan yalnızca bir tane alan kutu `set`, kelimenin karşılığını anında bulduğun sözlük ise `dict` yapısıdır.',
    whyItExists:
      'Her veriyi aynı kutuya koymak yerine işin doğasına uygun veri yapısını seçmek kodu hem kısaltır hem de kat kat hızlandırır.',
    logicSteps: [
      'Sıralı ve değişebilir veriler için köşeli parantezle `list` (`[10, 20]`) kullanırsın.',
      'Anahtar-değer eşleştirmeleri için süslü parantezle `dict` (`{"ad": "Ali"}`) kurarsın.',
      'Olmayan anahtarda programın hata vermemesi için `sozluk.get("anahtar", 0)` yöntemini tercih edersin.',
    ],
    thinkPrompt: 'Bir sınıftaki benzersiz şehir isimlerini bulmak için `list` yerine `set` kullanmak işi nasıl tek satıra indirir?',
  },
  'python-ch4': {
    analogyTitle: 'Makasla Şerit Kesmek (Dilimleme) ve Şablonlu Mektup',
    analogy:
      'Bir kurdelenin 2. santimetresinden 5. santimetresine kadar olan kısmını tek hamlede kesmek Python’da `metin[2:5]` dilimlemesidir. `f-string` ise boşlukları otomatik dolduran akıllı mektup şablonudur.',
    whyItExists:
      'Gerçek verilerin neredeyse yarısı metindir (isimler, e-postalar, raporlar). Metinleri zahmetsizce temizleyip biçimlendirmek her mühendisin günlük işidir.',
    logicSteps: [
      '`strip()` ile metnin başındaki ve sonundaki görünmez boşlukları temizlersin.',
      'Dilimleme (`metin[::-1]` gibi) ile metnin istediğin parçasını veya tersini tek ifadede alırsın.',
      '`f"Merhaba {ad}, puanın: {puan}"` ile değişkenleri metnin içine okunaklı biçimde yerleştirirsin.',
    ],
    thinkPrompt: 'Kullanıcı adını girerken sonuna yanlışlıkla boşluk koyarsa `strip()` kullanmamak giriş ekranında nasıl bir soruna yol açar?',
  },
  'python-ch5': {
    analogyTitle: 'Yemek Tarifi Kartı ve İhtiyaç Anında Üreten Musluk',
    analogy:
      'Bir tarifi bir kez karta yazıp (`def`) her gerektiğinde adını söyleyerek çağırırsın. Üreteç (`yield`) ise 1 milyon bardak suyu masaya dizmek yerine, her susadığında musluktan tek bardak doldurmak gibidir; belleği hiç yormaz.',
    whyItExists:
      'Kod tekrarını önlemek için fonksiyonlar, çok büyük verilerde bilgisayarın RAM belleğini doldurmamak için üreteçler kullanılır.',
    logicSteps: [
      '`def` ile fonksiyona açıklayıcı bir ad ve girdi parametreleri verirsin.',
      'Varsayılan parametre verirken boş liste `=[]` yerine `=None` kullanarak gizli paylaşım tuzağından kaçınırsın.',
      'Büyük serilerde tüm listeyi bellekte biriktirmek yerine `yield` ile değerleri sırayla üretirsin.',
    ],
    thinkPrompt: '10 milyon satırlık bir dosyayı tek seferde RAM’e yüklemek mi, satır satır okumak mı daha sağlıklıdır?',
  },
  'python-ch6': {
    analogyTitle: 'Mutfak Kalıbı (Class) ve Güvenli Defter Kapatma (`with`)',
    analogy:
      'Kurabiye kalıbı (`class`) bir şablondur, ondan çıkardığın her kurabiye bir nesnedir (`self` o anki kurabiyenin kendisidir). `with open(...)` ise defteri okuyup işin bitince kapağını kendi kendine kapatan akıllı kılıftır.',
    whyItExists:
      'Karmaşık sistemleri gerçek dünyadaki varlıklar gibi (Öğrenci, Kitap, Sensör) modellemek ve dosyaları sızıntısız yönetmek için kullanılır.',
    logicSteps: [
      '`__init__` metodu yeni bir nesne doğarken başlangıç özelliklerini (`self.ad = ad`) yerleştirir.',
      'Hata verebilecek dosya veya sayı işlemlerini `try / except` ile güvenceye alırsın.',
      '`with open(..., encoding="utf-8")` ile Türkçe karakterleri bozmadan dosyayı güvenle okuyup yazarsın.',
    ],
    thinkPrompt: 'Bir sınıf içindeki metotlarda ilk parametre olarak neden hep `self` yazılır?',
  },
  'python-ch7': {
    analogyTitle: 'Her Proje İçin Ayrı Çalışma Çantası (venv) ve Hazır Aletler',
    analogy:
      'Resim dersi malzemeleriyle kimya deney tüplerini aynı çantaya atmazsın; sanal ortam (`venv`) her Python projesinin kendi kütüphane çantasını ayrı tutar. Standart kütüphane ise çantada zaten hazır gelen cetvel ve hesap makinesidir.',
    whyItExists:
      'Bir projede güncellediğin paketin başka bir projeni bozmaması ve zaman/matematik/JSON işlerini sıfırdan yazmamak için bu araçlar kullanılır.',
    logicSteps: [
      '`math`, `datetime`, `json`, `collections.Counter` gibi yerleşik modülleri `import` ile projene dahil edersin.',
      'Kendi büyük projeni tek dosya yerine anlamlı `.py` modüllerine bölersin.',
      'Her proje için ayrı bir sanal ortam açarak temiz ve tekrarlanabilir bir çalışma düzeni kurarsın.',
    ],
    thinkPrompt: 'Kelime sayma işlemini sıfırdan döngüyle yazmak yerine `Counter` kullanmak sana nasıl zaman kazandırır?',
  },

  // ==================== JAVASCRIPT ====================
  'js-ch1': {
    analogyTitle: 'Web Sayfasına Hayat Veren Beyin',
    analogy:
      'Bir web sayfasında HTML binanın duvarları, CSS boyası ve dekorasyonu ise JavaScript de düğmeye bastığında ışıkları yakan elektrik ve hareket sistemidir. Kullanıcı butona bastığında sayfayı canlı tepki verir hale getirir.',
    whyItExists:
      'Tarayıcıların doğrudan anladığı tek programlama dili JavaScript’tir; etkileşimli web uygulamaları, animasyonlar ve anlık doğrulamalar onunla kurulur.',
    logicSteps: [
      'Değişmeyen değerler için `const`, sonradan güncellenecek sayaçlar için `let` kullanırsın (eski `var` yerine).',
      'İki değeri karşılaştırırken tür sürprizlerini önlemek için daima üç eşittir (`===`) yazarsın.',
      'Tarayıcıda çalışan bu kod kullanıcıya anında geri bildirim verir.',
    ],
    thinkPrompt: '`5 == "5"` doğru çıkarken `5 === "5"` neden yanlış çıkar? Hangisi daha güvenlidir?',
  },
  'js-ch2': {
    analogyTitle: 'Bozmadan Kopyalayan Akıllı Dizi Dönüşümü',
    analogy:
      'Orijinal fotoğrafının üstünü kalemle çizmek yerine fotokopisi üzerinde düzenleme yaparsın. JavaScript’te `map`, `filter` ve `...` (spread) orijinal diziyi bozmadan yepyeni, temiz sonuçlar üretir.',
    whyItExists:
      'Modern web arayüzlerinde (React gibi) veriyi yerinde bozmadan yeni kopya üretmek, ekranın hangi değişikliğin olduğunu şaşmadan anlamasını sağlar.',
    logicSteps: [
      '`filter` şarta uyan elemanları ayıklar, `map` her elemanı yeni biçime dönüştürür.',
      '`reduce` tüm listeyi tek bir toplam veya özet değere indirger.',
      'Nesne ve dizilerden gereken alanları `{ ad, puan } = ogrenci` şeklinde tek satırda çıkarırsın.',
    ],
    thinkPrompt: 'Bir ürün listesinde sadece indirimli ürünleri seçip fiyatlarını ekrana hazırlamak için `filter` ve `map` hangi sırayla kullanılır?',
  },
  'js-ch3': {
    analogyTitle: 'Kendi Sırt Çantasını Taşıyan Fonksiyon (Closure)',
    analogy:
      'Bir fonksiyon oluşturulduğu odadan dışarı çıksa bile o odadaki değişkenleri küçük bir sırt çantasında yanında taşımaya devam eder. İşte closure (kapsam kapanışı) bu hatırlama yeteneğidir.',
    whyItExists:
      'Sayaçlar, özel (dışarıdan değiştirilemeyen) durumlar ve buton tıklama olayları JavaScript’te bu hatırlama mekanizmasıyla çalışır.',
    logicSteps: [
      'Fonksiyonları da tıpkı sayılar gibi değişkenlere atayabilir veya başka fonksiyonlara verebilirsin.',
      'İçteki fonksiyon dış fonksiyondaki değişkeni referans aldığı sürece o değer bellekte canlı kalır.',
      'Ok fonksiyonları (`(x) => x * 2`) kısa ve okunaklı sözdizimiyle özellikle dizi işlemlerinde kolaylık sağlar.',
    ],
    thinkPrompt: 'Bir sayacın değerini dışarıdan kimsenin bozamaması için neden bir fonksiyonun içine saklarız?',
  },
  'js-ch4': {
    analogyTitle: 'Restoran Çağrı Cihazı (Promise & async/await)',
    analogy:
      'Sipariş verdiğinde eline verilen çağrı cihazı (`Promise`) "yemeğin hazır olunca öteceğim" sözüdür. O sırada masada oturup sohbet edebilirsin (sayfa donmaz); `await` ise sipariş geldiğinde masaya alıp devam etmektir.',
    whyItExists:
      'Sunucudan veri çekmek milisaniyeler veya saniyeler sürer. JavaScript tek şeritli çalıştığı için beklerken sayfayı kilitlememek adına asenkron yapı zorunludur.',
    logicSteps: [
      '`fetch(url)` sunucuya istek gönderir ve hemen bir `Promise` (gelecekteki sonuç sözü) döndürür.',
      '`await` ile yanıtın gelmesini sayfayı dondurmadan beklersin ve `res.ok` ile başarı durumunu kontrol edersin.',
      'Ağ kopması gibi durumlara karşı işlemi `try / catch` bloğu içinde güvenceye alırsın.',
    ],
    thinkPrompt: 'Sunucudan gelen yanıtı beklerken kullanıcı sayfayı kaydırmaya devam edebiliyorsa bu hangi özellik sayesindedir?',
  },
  'js-ch5': {
    analogyTitle: 'Sayfanın Canlı Ağacı (DOM) ve Kulak Kabartan Dinleyiciler',
    analogy:
      'Bir web sayfası gövdeden dallara ayrılan bir ağaç (DOM) gibidir. JavaScript bu ağaçtaki herhangi bir dalı (başlığı, butonu, kutuyu) seçer ve üzerine "tıklanınca haber ver" diyen bir dinleyici (`addEventListener`) takar.',
    whyItExists:
      'Kullanıcının tıklamasını, form doldurmasını veya klavyeye basmasını algılayıp ekranda gerçek değişiklik yapmak DOM etkileşimiyle olur.',
    logicSteps: [
      '`querySelector` ile sayfadaki hedef HTML elemanını bulursun.',
      '`addEventListener("click", ...)` ile kullanıcı hareketini dinlersin.',
      'Ekrana kullanıcı metni yazarken güvenlik için `innerHTML` yerine her zaman `textContent` kullanırsın.',
    ],
    thinkPrompt: 'Kullanıcının yazdığı bir yorumu ekrana basarken `innerHTML` yerine neden `textContent` kullanmak güvenlidir?',
  },

  // ==================== PHP ====================
  'php-ch1': {
    analogyTitle: 'Restoran Mutfağı (Sunucu) ve Yemek Masası (Tarayıcı)',
    analogy:
      'Müşteri masada yalnızca tabaktaki hazır yemeği görür; mutfaktaki tencereleri ve gizli tarifleri görmez. Web’de tarayıcı yemek masası, sunucuda çalışan PHP ise mutfaktır: PHP kodu mutfakta pişer, tarayıcıya yalnızca hazır HTML/veri gider.',
    whyItExists:
      'Veritabanı şifreleri, kullanıcı giriş kontrolleri ve hesaplamalar tarayıcıda görünmemelidir. PHP tüm bu işleri güvenli biçimde sunucuda çalıştırır.',
    logicSteps: [
      'Kodunu `<?php ... ?>` etiketleri içine yazar, her komutun sonuna noktalı virgül (`;`) koyarsın.',
      'Değişken adlarının başına her zaman `$` koyarsın; değişmeyecek değerleri `const` ile sabitlersin.',
      '`echo` ile sunucuda ürettiğin sonucu tarayıcıya gönderir, metinleri nokta (`.`) ile birleştirirsin.',
    ],
    thinkPrompt: 'Tarayıcıda "Sayfa Kaynağını Görüntüle" dediğinde HTML kodlarını görürsün ama PHP kodlarını neden göremezsin?',
  },
  'php-ch6': {
    analogyTitle: 'Trafik Işığı Kuralları ve Kontrol Listesi',
    analogy:
      'Trafik ışığında kırmızıysa durur, sarıysa hazırlanır, yeşilse geçersin (`if / elseif / else`). Bir sınıftaki 30 öğrencinin yoklamasını tek tek okumak ise döngü (`for` / `foreach`) mantığının ta kendisidir.',
    whyItExists:
      'Web siteleri herkese aynı sabit sayfayı göstermek yerine "giriş yaptıysa profilini, yapmadıysa giriş ekranını göster" diyebilmek için karar ve döngü yapılarını kullanır.',
    logicSteps: [
      'Karşılaştırmalarda sürpriz tür dönüşümlerinden kaçınmak için `==` yerine sıkı `===` kullanırsın.',
      'Koşul dallarını `if / elseif / else` ile sadeleştirir, varsayılan değerlerde `??` operatöründen faydalanırsın.',
      'Tekrarlayan işlemleri `for`, `while` veya `foreach` döngüleriyle tek blokta toplarsın.',
    ],
    thinkPrompt: 'Bir alışveriş sepetindeki ürün sayısı her kullanıcıda farklıyken, toplam tutarı hesaplamak için neden döngü şarttır?',
  },
  'php-ch2': {
    analogyTitle: 'İsim Etiketli Posta Kutuları (Anahtar => Değer)',
    analogy:
      'Posta kutularını sadece 0, 1, 2 diye numaralamak yerine üzerlerine `"Algoritma" => 90`, `"Veritabani" => 96` diye isim etiketi yapıştırdığını düşün. PHP’deki `=>` işareti tam olarak "bu etiketin içinde şu değer var" demektir.',
    whyItExists:
      'Form alanları, kullanıcı profilleri ve veritabanı satırları hep etiket-değer çiftlerinden oluşur. İlişkisel diziler bu verileri son derece doğal yönetir.',
    logicSteps: [
      'Köşeli parantez içinde `"anahtar" => deger` çiftleriyle düzenli veri tablosu oluşturursun.',
      '`foreach ($dizi as $anahtar => $deger)` ile tüm kayıtları tek tek dolaşırsın.',
      'Türkçe karakterli metinlerde doğru uzunluk için `mb_strlen`, eksik anahtarda güvenli varsayılan için `??` kullanırsın.',
    ],
    thinkPrompt: 'Bir öğrencinin notlarını `$not[0]` diye mi, yoksa `$not["Matematik"]` diye okumak daha anlaşılır ve hatasızdır?',
  },
  'php-ch8': {
    analogyTitle: 'Kendi Mutfak Robotun (Fonksiyon) ve Hazır Sayfa Kalıpları',
    analogy:
      'Her defasında limonları elle sıkmak yerine mutfak robotunu bir kez kurup (`function`) malzemeyi verip sonucu almak (`return`) hem hız hem düzen sağlar. Ortak menü veya altbilgiyi her sayfaya kopyalamak yerine `require_once` ile tek yerden çağırmak da aynı mantıktır.',
    whyItExists:
      'Sayfalar büyüdüğünde aynı kodu 10 farklı yere yapıştırmak tek bir düzeltmede 10 yerin bozulmasına yol açar. Fonksiyonlar ve şablon parçaları kodu tertipli tutar.',
    logicSteps: [
      'Tekrarlayan hesaplamayı `function ad($girdi)` içine alır, sonucu `return` ile geri döndürürsün.',
      'Fonksiyon içindeki değişkenin yerel olduğunu bilir; dışarıdan veri gerekiyorsa `global` yerine parametre ile taşırsın.',
      'HTML tasarımını bozmamak için hesaplamayı sayfanın üstünde yapıp HTML içine sadece `<?= htmlspecialchars($sonuc) ?>` yazarsın.',
    ],
    thinkPrompt: 'Bir sitenin üst menüsü 20 sayfada birden kullanılıyorsa, bunu tek bir `header.php` dosyasından çağırmak sana ne kazandırır?',
  },
  'php-ch7': {
    analogyTitle: 'Sipariş Fişi (HTML Form + POST), Oda Kartı (Session) ve Arşiv Defteri',
    analogy:
      'HTML formunu doldurup "Gönder" dediğinde kapalı zarfla mutfağa giden sipariş fişi `$_POST` gibidir (`isset` zarfın gelip gelmediğine bakar). Otelde her kapıda yeniden kimlik sormayan oda kartı `$_SESSION`, kalıcı kayıt tutulan arşiv defteri ise dosya işlemleridir.',
    whyItExists:
      'Web sunucusu normalde bir sonraki sayfada seni hatırlamaz. HTML formlarıyla kullanıcıdan veri almak, oturumlarla giriş durumunu korumak ve dosyaya kaydetmek gerçek web sitelerinin temelidir.',
    logicSteps: [
      'HTML’de `<form action="kayit.php" method="POST">` kurar, PHP’de `isset()` ve `empty()` ile alanın geldiğini doğrularsın.',
      'Gelen metni `trim()` ve `htmlspecialchars()` ile temizleyip `session_start()` sonrası `$_SESSION` içine saklarsın.',
      'Metin kaydı için `file_put_contents()`, dosya yüklemek için `$_FILES` yapısını kullanırsın.',
    ],
    thinkPrompt: 'Bir form gönderilmeden doğrudan `$_POST["ad"]` okumaya çalışırsan neden önce `isset()` ile kontrol etmek gerekir?',
  },
  'php-ch3': {
    analogyTitle: 'Mimari Proje Çizimi (Sınıf) ve O Çizimden Yapılan Evler (Nesneler)',
    analogy:
      'Tek bir mimari proje çizimi (`class`) ile yüzlerce ev (`new`) üretebilirsin; her evin kendi boya rengi ve adresi (`$this->ad`) vardır. Çizimin kilitli tesisat odası `private`, ortak bahçe `public`, çizimi geliştirip teras eklemek ise kalıtımdır (`extends`).',
    whyItExists:
      'Büyük projelerde dağınık yüzlerce değişken yerine veriyi ve o veriyi yöneten fonksiyonları (metotları) anlamlı tek bir paket halinde toplamak kodu anlaşılır ve güvenli tutar.',
    logicSteps: [
      '`class` ile şablonu ve `__construct()` ile nesne doğarken verilecek başlangıç bilgilerini tanımlarsın.',
      'Sınıfın içinde kendi özelliklerine `$this->ozellik` ile ulaşır, gizli alanları `private` veya `protected` ile korursun.',
      '`new SinifAdi(...)` diyerek gerçek nesneler üretir, ortak özellikleri `extends` ile alt sınıflara aktarırsın.',
    ],
    thinkPrompt: 'Bir sınıftan 3 farklı öğrenci nesnesi ürettiğinde, her nesnenin kendi adını şaşırmadan bilmesini sağlayan `$this` tam olarak neyi gösterir?',
  },
  'php-ch4': {
    analogyTitle: 'Havaalanı Güvenlik Kontrolü ve Ayrı Bölmeli Kargo',
    analogy:
      'Dışarıdan gelen her paketi kontrol etmeden içeri almazsın (`filter_var`). PDO parametreli sorgular ise veritabanı komutunu kullanıcı girdisinden çelik camla ayırır; böylece kötü niyetli metinler asla SQL komutuna dönüşemez.',
    whyItExists:
      'Gerçek bir web sitesi internete açıldığı anda hatalı veya kötü niyetli girdilerle karşılaşır. Temel güvenlik refleksleri en başından kazanılmalıdır.',
    logicSteps: [
      'Kullanıcı girdisini `filter_var` ile beklenen türe (sayı, e-posta) göre doğrularsın.',
      'Veritabanına değer gönderirken metin birleştirmek yerine `$pdo->prepare(... ?)` kullanırsın.',
      'Parolaları asla açık metin saklamaz, `password_hash()` ile tek yönlü özetlersin.',
    ],
    thinkPrompt: 'Bir giriş formunda kullanıcı adının içine SQL komutu yazıldığında parametreli sorgu bunu neden zararsız bir metin olarak görür?',
  },
  'php-ch5': {
    analogyTitle: 'Kütüphane Katalog Sistemi ve Standart Mutfak Servisi',
    analogy:
      'Yüzlerce dosyanın yerini tek tek ezberleyip çağırmak yerine kütüphane katalog numarasıyla anında bulmak PSR-4 / Composer mantığıdır. REST API ise her istemcinin (web, mobil) aynı standart JSON tabağından beslenmesini sağlar.',
    whyItExists:
      'Tek dosyalık küçük örneklerden gerçek ekip projelerine geçerken dosya düzeni ve standart API yanıtları projeyi yönetilebilir kılar.',
    logicSteps: [
      'Sınıflarını klasör yapısıyla uyumlu ad alanlarına (`namespace`) ayırırsın.',
      'Doğru HTTP durum kodları (`200`, `201`, `400`, `404`) ve temiz JSON yapısıyla tutarlı yanıtlar üretirsin.',
      'Gizli bağlantı anahtarlarını kodun içine yazmak yerine ortam değişkenlerinden (`getenv`) okursun.',
    ],
    thinkPrompt: 'Bir API’nin başarıda `200`, bulunamayan kayıtta `404` kodu dönmesi ön yüz geliştiricinin işini nasıl kolaylaştırır?',
  },

  // ==================== SQL ====================
  'sql-ch6': {
    analogyTitle: 'Okul Arşiv Dolabı (Veritabanı), Dosya Klasörleri (Tablolar) ve Kimlik Numarası',
    analogy:
      'Tek başına "85" rakamı anlamsız bir ham veridir; "Zehra’nın Algoritma notu 85" ise bilgidir. Bir okulun düzenli arşiv odası veritabanı, arşiv memuru VTYS (DBMS), her dosya klasörü bir Varlık (Tablo), klasördeki her satır bir kayıt ve her öğrencinin benzersiz numarası da `PRIMARY KEY` anahtarıdır.',
    whyItExists:
      'Binlerce kullanıcı ve siparişi düz metin dosyasında tutarsan aramak imkânsızlaşır ve veriler bozulur. Veritabanı, bilgileri ilişkili, güvenli ve hızlı yönetmek için vardır.',
    logicSteps: [
      'Önce sistemdeki varlıkları (`Bölüm`, `Öğrenci`, `Ders`) ve bunların niteliklerini (sütunlarını) belirlersin.',
      'Her tabloya tekrar etmeyen bir `PRIMARY KEY` verir, tablolar arası bağları `FOREIGN KEY` ile kurarsın.',
      'İlişkilerin `1:1`, `1:N` veya köprü tablo isteyen `M:N` olmasına göre temiz şemanı çizersin.',
    ],
    thinkPrompt: 'Bir öğrencinin adını her aldığı ders satırında tekrar yazmak yerine ayrı bir `ogrenciler` tablosunda tutup sadece `ogrenci_id` ile bağlamak neden çok daha akıllıdır?',
  },
  'sql-ch7': {
    analogyTitle: 'Raf Kurmak (DDL) ve Rafa Kitap Koyup Güncellemek (DML)',
    analogy:
      'Kütüphaneye yeni boş raflar monte etmek (`CREATE TABLE`, `ALTER TABLE`) yapıyı kuran DDL komutlarıdır. O raflara kitap eklemek (`INSERT`), kitabın etiketini düzeltmek (`UPDATE`) veya eski kitabı çıkarmak (`DELETE`) ise veriyle oynayan DML komutlarıdır.',
    whyItExists:
      'Veritabanı sadece okuma yapmak için değildir; yeni üye kaydı, profil güncelleme ve sipariş silme gibi her günlük hareket DDL ve DML komutlarıyla gerçekleşir.',
    logicSteps: [
      '`CREATE TABLE` ile sütun adlarını, veri türlerini ve `NOT NULL` gibi güvenlik kurallarını tanımlarsın.',
      '`INSERT INTO tablo (...) VALUES (...)` ile yeni satırlar eklersin.',
      '`UPDATE` ve `DELETE` yazarken her zaman hedef satırı daraltan `WHERE` şartını eklemeyi asla unutmazsın.',
    ],
    thinkPrompt: '`DELETE FROM ogrenciler;` komutunda `WHERE id = 5` kısmını yazmayı unutursan tabloya ne olur?',
  },
  'sql-ch1': {
    analogyTitle: 'Akıllı Filtrelerle Düzenli Tablolardan Soru Sormak',
    analogy:
      'SQL’de bilgisayara "önce 1. satıra bak, sonra 2. satıra geç" diye döngü yazmazsın. Kütüphaneciye "puanı 80 ile 100 arasında (`BETWEEN`), adı Z ile başlayan (`LIKE`) öğrencileri yüksekten düşüğe getir" dersin; veritabanı en hızlı yolu kendi bulur.',
    whyItExists:
      'Milyonlarca satır arasından tam aradığın 5 kaydı saniyenin binde biri sürede bulmak, filtrelemek ve sıralamak için `SELECT` ve `WHERE` operatörleri kullanılır.',
    logicSteps: [
      '`FROM` ile hangi tablodan veri bakacağını, `WHERE` ile (`BETWEEN`, `IN`, `LIKE`, `IS NULL`) satırları nasıl süzeceğini yazarsın.',
      '`SELECT` (gerekirse `DISTINCT`) ile yalnızca ihtiyacın olan sütunları seçersin.',
      '`ORDER BY` ile artan (`ASC`) veya azalan (`DESC`) sıralayıp `LIMIT` ile kaç kayıt istediğini belirlersin.',
    ],
    thinkPrompt: 'Bir tabloda 1 milyon kayıt varken neden `SELECT *` yerine sadece ihtiyacın olan 3 sütunu ve `LIMIT` yazmalısın?',
  },
  'sql-ch2': {
    analogyTitle: 'İki Ayrı Defteri Öğrenci Numarasıyla Eşleştirmek (JOIN)',
    analogy:
      'Bir defterde öğrencilerin adı ve numarası, diğer defterde ise öğrenci numaraları ve aldıkları ders notları durur. `JOIN` bu iki defteri ortak öğrenci numarasından yan yana getirir.',
    whyItExists:
      'Her öğrencinin adresini ve bölümünü her not satırında tekrar yazarsan veri şişer ve tutarsızlaşır. Bilgileri ayrı tablolarda tutup `JOIN` ile birleştirmek temiz tasarımın özüdür.',
    logicSteps: [
      'İki tablo arasındaki ortak kimlik sütununu `ON a.id = b.ogrenci_id` ile eşleştirirsin.',
      'Eşleşmeyen sol kayıtları da görmek istersen `INNER JOIN` yerine `LEFT JOIN` seçersin.',
      'Gruplama sonrası toplam/ortalama filtresi için `WHERE` değil `HAVING` kullanırsın.',
    ],
    thinkPrompt: 'Hiç sipariş vermemiş müşterileri de listede görmek istiyorsan `INNER JOIN` mi yoksa `LEFT JOIN` mi kullanmalısın?',
  },
  'sql-ch9': {
    analogyTitle: 'Sorgu İçi Karar Etiketi (CASE WHEN) ve İki Listeyi Birleştirmek (UNION)',
    analogy:
      'Sınav kağıtlarının yanına doğrudan "Pekiyi / İyi" damgası basmak `CASE WHEN`, boş bırakılan kutuya otomatik `0` yazmak `COALESCE` (`NVL`) gibidir. İki ayrı sınıfın listesini tek liste yapmak `UNION`, iki sınıfta da ortak olan isimleri bulmak ise `INTERSECT` küme işlemidir.',
    whyItExists:
      'Ham veriyi önce başka bir dile çekip tek tek döngüyle düzenlemek yerine, doğrudan SQL içinde temizleyip sınıflandırmak hem hız hem sadelik kazandırır.',
    logicSteps: [
      'Boş (`NULL`) gelme ihtimali olan sütunları `COALESCE(puan, 0)` (veya `NVL`) ile güvenceye alırsın.',
      '`CASE WHEN ... THEN ... ELSE ... END` bloğuyla sayısal puanları anlamlı kategorilere çevirirsin.',
      'Aynı sütun yapısındaki iki sorguyu `UNION ALL` (hızlı, tüm satırlar) veya `UNION` (tekrarsız) ile birleştirirsin.',
    ],
    thinkPrompt: 'İki farklı şubenin müşteri listesinde tekrar eden kayıtların olmadığından eminsen `UNION` yerine neden `UNION ALL` seçmek daha hızlıdır?',
  },
  'sql-ch3': {
    analogyTitle: 'Veriyi Adım Adım Hazırlayan Ara Tablolar (CTE) ve Sıra Cetveli',
    analogy:
      'Karmaşık bir matematik problemini tek devasa satırda çözmek yerine önce ara sonucu temiz bir kağıda (`WITH ... AS`) yazıp sonra kullanırsın. Pencere fonksiyonları (`RANK() OVER`) ise öğrencileri gruplara bölmeden kendi bölümündeki sırasını yanına yazar.',
    whyItExists:
      'İç içe geçmiş okunmaz alt sorgular yerine adım adım okunan, raporlama ve analizlerde son derece güçlü sorgular kurmak için kullanılır.',
    logicSteps: [
      '`WITH gecici_tablo AS (...)` bloğuyla ilk hesaplamayı temiz bir isim altında toplarsın.',
      'Ana `SELECT` sorgusunda bu geçici tabloyu sanki gerçek bir tabloymuş gibi kullanırsın.',
      '`PARTITION BY ... ORDER BY ...` ile satırları kaybetmeden grup içi sıralama ve kümülatif toplam alırsın.',
    ],
    thinkPrompt: '`GROUP BY` satırları tek satıra indirirken `OVER (PARTITION BY ...)` her öğrencinin kendi satırını nasıl korur?',
  },
  'sql-ch4': {
    analogyTitle: 'Kitap Sonu İndeksi ve "Ya Hep Ya Hiç" Havale Paketi (ACID)',
    analogy:
      '600 sayfalık bir kitapta bir konuyu sayfa sayfa aramak yerine arkadaki indeksten 2 saniyede bulmak `CREATE INDEX` mantığıdır. Bir hesaptan para düşüp diğerine yatarken yarıda elektrik giderse işlemi tamamen geri almak ise `TRANSACTION` güvencesidir.',
    whyItExists:
      'Gerçek uygulamalarda hem hız hem veri tutarlılığı hem de kullanıcı mahremiyeti (RLS) şarttır; bu üç mekanizma sistemi milyonlarca işlemde ayakta tutar.',
    logicSteps: [
      'Birbirine bağlı yazma işlemlerini `BEGIN;` ve `COMMIT;` arasına alarak yarım kalmasını engellersin.',
      'Sık filtrelenen sütunlara B-Tree indeks tanımlayarak aramayı hızlandırırsın.',
      'Tabloda `ENABLE ROW LEVEL SECURITY` açarak her kullanıcının yalnızca kendi verisine erişmesini sağlarsın.',
    ],
    thinkPrompt: 'Bir e-ticaret siparişinde stok düşüp ödeme kaydı başarısız olursa `ROLLBACK` neden hayat kurtarır?',
  },
  'sql-ch5': {
    analogyTitle: 'Tekrarı Önleyen Arşiv Kuralları (1NF–3NF) ve Akıllı UPSERT',
    analogy:
      'Aynı öğrencinin telefon numarasını 5 ayrı deftere yazarsan numara değiştiğinde 4 defter eski kalır; normalizasyon her bilgiyi tek doğru yerde tutma sanatıdır. `UPSERT` ise defterde kayıt yoksa açan, varsa üstünü güncelleyen tek hamledir.',
    whyItExists:
      'Tekrarlayan ve çelişen veriler bir süre sonra uygulamanın güvenilirliğini yok eder. Temiz normalizasyon ve atomik `ON CONFLICT` kuralları veriyi her zaman tutarlı tutar.',
    logicSteps: [
      'Her hücreye tek atomik değer koyar (1NF) ve virgülle ayrılmış listeleri ayrı ilişki tablosuna taşırsın.',
      'Benzersiz kuralları (`UNIQUE`) veritabanı katmanında tanımlayarak mükerrer kayıtları önlersin.',
      '`INSERT ... ON CONFLICT DO UPDATE` ile kayıt ekleme ve güncellemeyi tek güvenli sorguda birleştirirsin.',
    ],
    thinkPrompt: 'Bir öğrencinin aldığı 4 dersi tek hücrede `"C, Python, PHP, SQL"` diye yazmak neden arama ve silme işlerini bozar?',
  },
  'sql-ch8': {
    analogyTitle: 'Vitrin Penceresi (VIEW), Otomatik Alarm (TRIGGER) ve Kapı Kartı Yetkisi (GRANT)',
    analogy:
      'Mağazanın arka deposunu göstermeden yalnızca seçili ürünleri sergileyen cam vitrin `VIEW` (Görünüm) gibidir. Bir kayıt silindiğinde otomatik kayıt defterine not düşen sensör `TRIGGER`, hangi çalışanın hangi odaya girebileceğini belirleyen kart izni ise `GRANT / REVOKE` yetkisidir.',
    whyItExists:
      'Büyük projelerde her çalışana tüm tabloları açmak tehlikelidir; karmaşık sorguları sadeleştirmek, otomatik denetim kurmak ve yetkileri sınırlamak için bu VTYS araçları kullanılır.',
    logicSteps: [
      'Sık tekrarlanan veya hassas sütunları gizleyen sorguları `CREATE VIEW` ile sanal bir tablo gibi kaydedersin.',
      'Otomatik stok/günlük denetimleri için tabloya olay bazlı `TRIGGER` bağlarsın.',
      'Her role yalnızca işini görecek kadar izin vermek için `GRANT` ve fazla yetkiyi almak için `REVOKE` kullanırsın.',
    ],
    thinkPrompt: 'Bir çalışana yalnızca öğrenci adlarını ve bölümlerini görmesi için tüm tabloyu açmak yerine neden bir `VIEW` oluşturup ona `GRANT SELECT` vermek daha güvenlidir?',
  },
  'python-ch8': {
    analogyTitle: 'Yol Ayrımındaki Trafik Levhaları',
    analogy:
      'Kavşağa geldiğinde "Yağmur yağıyorsa şemsiye al, değilse güneş gözlüğü tak" diye karar verirsin. Python’daki `if / elif / else` blokları da programın gelen veriye göre hangi yoldan ilerleyeceğini belirleyen akıllı levhalardır.',
    whyItExists:
      'Hep aynı satırları çalıştıran bir program esnek değildir. Kullanıcı seçimine göre toplama yapan, hata durumunda uyaran gerçek uygulamalar karar yapılarıyla hayat bulur.',
    logicSteps: [
      'Önce `if` ile ilk koşulu sorarsın (örneğin `islem == "+"`).',
      'İlk koşul tutmazsa `elif` ile diğer olasılıkları sırayla kontrol edersin.',
      'Hiçbiri uymazsa `else` bloğu güvenli bir varsayılan mesaj verir.',
    ],
    thinkPrompt: 'Bir hesap makinesinde bölme yaparken kullanıcı bölen olarak `0` yazarsa bunu neden `if` ile önceden yakalamak gerekir?',
  },
  'python-ch9': {
    analogyTitle: 'Kilit Açılana Kadar Denemeye Devam Etmek',
    analogy:
      'Elinde anahtarlık var ve kapıyı açacak doğru anahtarı arıyorsun: "Kapı açılmadığı sürece sonraki anahtarı dene, açıldığında dur!" İşte `while` döngüsü tam olarak bir koşul sağlanana kadar çalışan bu mantıktır.',
    whyItExists:
      'Kullanıcının doğru veriyi kaçıncı denemede gireceğini veya menüden ne zaman çıkacağını önceden bilemezsin; `while` döngüsü esnek tekrar akışı kurar.',
    logicSteps: [
      'Döngüden önce sayaç veya durum değişkenini başlangıç değerine ayarlarsın.',
      '`while kosul:` satırında döngünün ne zamana kadar süreceğini yazarsın.',
      'Döngü içinde sayacı mutlaka günceller ya da hedefe ulaşınca `break` ile çıkarsın.',
    ],
    thinkPrompt: '`while sayac < 5:` döngüsünün içinde `sayac += 1` satırını yazmayı unutursan program neden hiç durmaz?',
  },
  'python-ch10': {
    analogyTitle: 'Mühendisin Alet Çantası ve Sigorta Kutusu (Kütüphaneler & Try-Except)',
    analogy:
      'Her vida için sıfırdan tornavida üretmezsin; alet çantasından hazır uç (`math`, `random`, `re`, `os`) seçersin. Evdeki sigorta kutusu (`try-except`) ise tek bir cihaz kısa devre yaptığında (`ValueError`, `ZeroDivisionError`) tüm binanın elektriğinin kesilmesini önler.',
    whyItExists:
      'Standart kütüphaneler tekerleği yeniden icat etmeni önler; 12 hata sınıfını tanıyan `try-except` yapısı ise kullanıcı yanlış tuşa bastığında programın çökmesini engeller.',
    logicSteps: [
      'İhtiyacın olan hazır modülü dosya başında `import math, random, re` ile çağırırsın.',
      'Hata çıkarabilecek kullanıcı girdisini veya dosya okumasını `try:` bloğuna alırsın.',
      'Oluşabilecek spesifik hatayı (`except ValueError:`) yakalayıp kullanıcıya anlaşılır mesaj verirsin.',
    ],
    thinkPrompt: 'Tüm hataları tek bir `except Exception:` ile gizlemek yerine neden `ValueError` ve `ZeroDivisionError` gibi spesifik hataları ayrı ayrı yakalamak daha güvenlidir?',
  },
  'python-ch11': {
    analogyTitle: 'Sıraya Dizilen Kartlar ve Akıllı Oyun Hakemi (Bubble Sort & Oyun Döngüsü)',
    analogy:
      'Elindeki karışık numaralı kartları yan yana ikişerli karşılaştırıp büyük olanı sağa kaydırarak sıraya dizmek Kabarcık Sıralamadır (Bubble Sort). Taş-Kağıt-Makas oyunundaki `while True` döngüsü ise oyuncular "çık" diyene kadar her turu yöneten ve skor tablosunu tutan hakemdir.',
    whyItExists:
      'Ham kullanıcı verilerini doğrulayıp sıralamak ve durum (skor/deneme sayısı) koruyan etkileşimli döngüler kurmak algoritma tasarımının omurgasıdır.',
    logicSteps: [
      'Döngüyle alınan girdileri `try-except` ile doğrulayıp listeye (`append`) eklersin.',
      'İç içe döngü ve `a, b = b, a` takasıyla listeyi küçükten büyüğe sıralarsın.',
      'Oyun döngüsünde hedefe ulaşılınca veya `"q"` girilince `break` ile güvenli çıkış yaparsın.',
    ],
    thinkPrompt: 'Sayı tahmin oyununda bilgisayar her tahminde "Daha büyük" veya "Daha küçük" ipucu verdiğinde 1–100 arasındaki bir sayıyı en fazla kaç tahminde garantili bulabilirsin?',
  },
  'python-ch12': {
    analogyTitle: 'Laboratuvar Mikroskobu ve Akıllı Veri Tablosu (NumPy, Pandas & IQR)',
    analogy:
      'Ham veri dağınık bir not defteri gibidir: NumPy binlerce sayıyı tek hamlede işleyen yüksek hızlı bir hesap matrisi, Pandas ise satır ve sütunları etiketleriyle (`loc`/`iloc`) süzebildiğin akıllı bir laboratuvar tablosudur. IQR filtresi ise hatalı ölçümle tabloya karışmış aşırı uç değerleri tespit edip hizaya getirir.',
    whyItExists:
      'Yapay zekâ modellerine kirli, eksik (`NaN`) veya ölçeği bozuk veri verirsen model yanlış öğrenir; veri bilimi ve manipülasyon veriyi modele hazırlar.',
    logicSteps: [
      'Veriyi `pd.read_csv()` ile okuyup `info()` ve `describe()` ile röntgenini çekersin.',
      'Eksik değerleri `fillna(median)` ile doldurur, IQR sınırları dışındaki aykırı değerleri `np.where` ile baskılarsın.',
      'Kategorik sütunları `get_dummies` / `LabelEncoder` ile sayısallaştırıp `StandardScaler` ile ölçeklersin.',
    ],
    thinkPrompt: 'Bir sınıftaki 29 öğrencinin harçlığı 100–200 TL arasındayken 1 öğrencinin harçlığı 50.000 TL ise, sınıfı temsil etmek için Ortalama (`mean`) mı yoksa Medyan (`median`) mı daha doğru bilgi verir?',
  },
  'python-ch13': {
    analogyTitle: 'Verinin Hikâyesini Çizmek ve Geleceği Tahmin Etmek (Grafikler & Scikit-Learn)',
    analogy:
      'Binlerce satırlık tabloya bakmak sisli havada yürümeye benzer; Matplotlib ve Seaborn grafikleri sisi dağıtan haritadır. Scikit-Learn modelleri ise geçmiş örneklerin %80’inden kuralları öğrenip, daha önce hiç görmediği %20’lik sınav sorularında (test verisi) başarısını kanıtlayan öğrenci gibidir.',
    whyItExists:
      'Verideki gizli örüntüleri görselleştirmek ve geçmiş veriden yeni durumlar için sayısal tahmin (regresyon) veya kategori kararı (sınıflandırma) üretmek için kullanılır.',
    logicSteps: [
      'Değişkenler arası ilişkiyi saçılma/kutu grafiği ve korelasyon (`df.corr()`) ile incelersin.',
      'Veriyi `train_test_split` ile %80 eğitim ve %20 test olarak ayırıp modeli `.fit(x_train, y_train)` ile eğitirsin.',
      'Test tahminlerini Karmaşıklık Matrisi (`DP, YP, DN, YN`), Doğruluk ve $F_1$ Skoru ile değerlendirirsin.',
    ],
    thinkPrompt: 'Dondurma satışları ile denizde boğulma vakaları arasında pozitif korelasyon çıkması, dondurmanın boğulmaya sebep olduğunu mu gösterir yoksa gizli üçüncü bir değişken (yaz sıcaklığı) mı vardır?',
  },
  'python-ch14': {
    analogyTitle: 'Satranç Ustası NPC ve İnsanı Anlayan Dijital Asistan (Minimaks & NLP)',
    analogy:
      'Oyunlardaki bir bekçi NPC’nin "Devriye → Şüphe → Takip" geçişleri bir trafik lambası (Sonlu Durum Makinesi) gibidir. Tic-Tac-Toe oynayan Minimaks yapay zekâsı ise "Ben buraya oynarsam rakibim en iyi nereye oynar?" diye tüm hamle ağacını zihninde canlandıran bir satranç ustasıdır.',
    whyItExists:
      'Oyunlarda zeki rakipler (NPC) oluşturmak ve insan dilindeki duyguyu/niyeti anlayıp doğal yanıt veren sohbet robotları geliştirmek için kullanılır.',
    logicSteps: [
      'Oyun durumlarını FSM veya özyinelemeli `minimax(board, depth, is_maximizing)` ağacıyla kurarsın.',
      'Kullanıcı mesajını kelimelere ayırıp pozitif/negatif duygu sözlüğüyle puanlarsın.',
      'Kural tabanlı (`match-case`), örüntü eşleştirme veya `ChatterBot` (`ListTrainer`) ile bağlama uygun yanıt üretirsin.',
    ],
    thinkPrompt: 'Minimaks algoritması Tic-Tac-Toe gibi 9 karelik bir tahtada tüm olasılıkları sonuna kadar tarayabilirken, satrançta neden belirli bir derinlikte durup Alpha-Beta budaması yapmak zorundadır?',
  },
  'sql-ch10': {
    analogyTitle: 'Doğru Boyutta Arşiv Kutuları ve Toplu Taşıma',
    analogy:
      'Kütüphanede kitapları, faturaları ve kimlik kartlarını kendi ölçülerine uygun raflara koyarsın; binlerce kitabı tek tek elde taşımak yerine koliyle aktarırsın. SQL veri tipleri doğru rafı, Excel/CSV aktarımı ise toplu yüklemeyi sağlar.',
    whyItExists:
      'Yanlış veri tipi (örneğin fiyat için metin veya `FLOAT` seçmek) hem hesap hatalarına hem de yavaş sorgulara yol açar; düzenli veri aktarımı gerçek iş hayatının temelidir.',
    logicSteps: [
      'Her sütun için verinin doğasına uygun tipi seçersin (`INT`, `DECIMAL`, `VARCHAR`, `DATE`).',
      'Kısıtlamalarla (`NOT NULL`, `CHECK`) hatalı kaydın kapıdan girmesini engellersin.',
      'Eldeki Excel listesini CSV’ye çevirip sütunları eşleştirerek tek hamlede tabloya yüklersin.',
    ],
    thinkPrompt: 'Telefon numarası veya 11 haneli TC kimlik numarası üzerinde toplama-çıkarma yapmadığımıza göre neden `INT` yerine `CHAR`/`VARCHAR` tutmak daha doğrudur?',
  },
  'sql-ch11': {
    analogyTitle: 'Bir Klasörü Silerken İçindeki Belgelerin Kaderine Karar Vermek',
    analogy:
      'Bir yazarın blog hesabını kapattığında yazdığı makaleler de silinsin mi (`CASCADE`), yoksa "Anonim Yazar" olarak kalsın mı (`SET NULL`), yoksa makalesi varken hesap silinmesin mi (`RESTRICT`)? Referans kuralları tam olarak bu kararı veritabanına öğretir.',
    whyItExists:
      'Gerçek uygulamalarda tablolar birbirine bağlıdır; bu kurallar tanımlanmazsa bir kaydı sildiğinde diğer tablolarda sahipsiz (yetim) ve bozuk kayıtlar kalır.',
    logicSteps: [
      'Önce uygulamadaki ana varlıkları ve `1:N` / `M:N` ilişkilerini netleştirirsin.',
      'Alt tablolara `FOREIGN KEY` ekleyerek üst tabloya sağlam bağ kurarsın.',
      'İş kuralına göre her bağlantıya `ON DELETE CASCADE`, `SET NULL` veya `RESTRICT` atarsın.',
    ],
    thinkPrompt: 'Bir ürünün geçmiş satış faturaları varsa, o ürünü katalogdan silmeye çalışırken `CASCADE` mı yoksa `RESTRICT` mi daha güvenli olur?',
  },
  'sql-ch12': {
    analogyTitle: 'Dağınık Defterler Yerine Merkezi Kütüphane Sistemi (VTYS & ER)',
    analogy:
      'Her çalışanın kendi masasında ayrı bir adres defteri tutması dosya sistemidir; bir müşterinin telefonu değişince dört defter eski kalır. VTYS tek bir merkezi kayıt defteridir; ER modeli ise o defterin hangi bölümlerden oluşacağını çizdiğin mimari kroki gibidir.',
    whyItExists:
      'Büyüyen yazılımlarda verinin çelişmeden, bozulmadan ve yüzlerce kullanıcı tarafından aynı anda güvenle işlenebilmesi için dosya sistemleri yerine VTYS ve ER modellemesi kullanılır.',
    logicSteps: [
      'Önce sistemdeki ana varlıkları (`Ogrenci`, `Ders`) ve niteliklerini belirlersin.',
      'Varlıklar arasındaki ilişkiyi (`1:1`, `1:N`, `N:M`) işaretlersin.',
      'Her `N:M` ilişkinin ortasına bir ara tablo (`kayitlar`) ekleyerek ilişkisel şemaya hazır hâle getirirsin.',
    ],
    thinkPrompt: 'Bir doktorun çok hastası ve bir hastanın da çok doktoru olabiliyorsa araya nasıl bir tablo (ör. `randevular`) koyman gerekir?',
  },
  'sql-ch13': {
    analogyTitle: 'Her Kavramı Kendi Çekmecesinde Tutmak (Anahtarlar & Anomaliler)',
    analogy:
      'Hem öğrenci kimliğini hem bölüm binasının adresini aynı kartta tutarsan, bina taşındığında yüzlerce öğrenci kartını tek tek silip yeniden yazman gerekir (Güncelleme Anomalisi). Bölümü kendi çekmecesine koyup öğrenci kartına yalnızca bölüm kodunu yazmak bu kaosu bitirir.',
    whyItExists:
      'Süper/Aday/Birincil anahtarlar her kaydın şaşmaz kimliğini belirler; normalizasyon ise veri eklerken, güncellerken veya silerken oluşacak sessiz veri bozulmalarını önler.',
    logicSteps: [
      'Satırı tekilleştiren en küçük aday anahtarları belirleyip birini `PRIMARY KEY` seçersin.',
      'Hangi sütunun hangi sütuna bağımlı olduğunu (`bolum_kodu → bolum_adi`) çıkarırsın.',
      'Tekrarlayan bağımsız varlıkları ayrı tabloya taşıyıp `FOREIGN KEY` ile bağlarsın.',
    ],
    thinkPrompt: 'Bir tabloda hem `ogr_no` hem de `tc_no` her öğrenci için tekilse ikisine birden ne ad verilir?',
  },
  'sql-ch14': {
    analogyTitle: 'SQL’in Arkasındaki Matematiksel Makine (İlişkisel Cebir)',
    analogy:
      'İlişkisel cebir, tablo üzerindeki her hareketi net bir sembolle tarif eder: `σ` elindeki listeden yalnızca şarta uyan satırları ayıklar (`WHERE`), `π` yalnızca ihtiyacın olan sütunları kesip alır (`SELECT`), `⋈` ise iki listeyi ortak numaradan yan yana birleştirir (`JOIN`).',
    whyItExists:
      'Veritabanı motoru senin yazdığın SQL’i arka planda ilişkisel cebir ifadelerine çevirip en hızlı çalıştırma planını (Query Plan) bu matematikle hesaplar.',
    logicSteps: [
      'Satırları daraltmak için Seçme (`σ` → `WHERE`) uygularsın.',
      'İki tabloyu ortak anahtardan birleştirmek için `⋈` (`INNER JOIN`) kurarsın.',
      'Sonuçta yalnızca gereken sütunları almak için Projeksiyon (`π` → `SELECT`) seçersin.',
    ],
    thinkPrompt: 'İki tabloyu birleştirirken `ON` koşulunu unutursan neden `INNER JOIN` yerine dev bir Kartezyen çarpımı (`CROSS JOIN`) oluşur?',
  },
};

export function explainCodeLineInTurkish(rawLine: string, langName: string): string {
  const line = rawLine.trim();
  if (!line) {
    return 'Kodun farklı bölümlerini birbirinden ayırmak ve okumayı kolaylaştırmak için bırakılmış boş satır.';
  }
  if (
    line.startsWith('//') ||
    line.startsWith('# ') ||
    line.startsWith('--') ||
    line.startsWith('/*') ||
    line.startsWith('*')
  ) {
    return 'Yorum (açıklama) satırı: Bilgisayar bu satırı hiç çalıştırmaz; yalnızca kodu okuyan insana ne yapıldığını açıklayan nottur.';
  }
  if (line === '<?php') {
    return 'Sunucuya buradan itibaren PHP komutlarının başladığını bildirir.';
  }
  if (line.startsWith('declare(strict_types=1)')) {
    return 'Katı tür denetimini açar: Fonksiyonlara yanlış türde veri gelirse PHP sessizce çevirmek yerine anında hata verip uyarır.';
  }
  if (line.startsWith('session_start(')) {
    return 'Sunucuda kullanıcı oturumunu başlatır veya mevcut oturumu açarak giriş yapan kullanıcı bilgilerini (`$_SESSION`) okunabilir kılar.';
  }
  if (line.includes('PDO') || line.includes('prepare(') || line.includes('execute(')) {
    return 'Veritabanıyla güvenli bağlantı kurar ve parametreli sorgu çalıştırarak SQL Injection (kod enjeksiyonu) saldırılarını tamamen engeller.';
  }
  if (
    line.startsWith('#include') ||
    line.startsWith('import ') ||
    line.startsWith('from ') ||
    line.startsWith('using ')
  ) {
    return `Hazır kütüphane çağırma satırı: ${langName} içinde başkalarının önceden yazıp test ettiği araçları (matematik, dosya, veri analizi gibi) bu dosyaya dahil eder.`;
  }
  if (/^(int|void|public\s+static\s+void)\s+main\b/.test(line) || line.includes('if __name__ == "__main__"')) {
    return 'Programın başlangıç kapısı (`main`): Bilgisayar programı çalıştırdığında kod okumaya ilk olarak bu bloğun içinden başlar.';
  }
  if (line.includes('np.') || line.includes('numpy')) {
    return 'NumPy vektör/matris işlemi: Sayı dizileri üzerinde klasik döngülere kıyasla çok daha hızlı toplu matematiksel hesaplama yapar.';
  }
  if (line.includes('pd.') || line.includes('.loc[') || line.includes('.iloc[') || line.includes('fillna') || line.includes('quantile')) {
    return 'Pandas tablo (DataFrame) işlemi: Satır ve sütunlardan oluşan veri tablosunu filtreler, dilimler, eksik değerleri doldurur veya istatistik hesaplar.';
  }
  if (line.includes('plt.') || line.includes('sns.')) {
    return 'Görselleştirme komutu (Matplotlib / Seaborn): Sayısal verileri okuyup çizgi, dağılım, kutu veya saçılma grafiğine dönüştürür.';
  }
  if (line.includes('.fit(') || line.includes('.predict(') || line.includes('train_test_split') || line.includes('KMeans') || line.includes('LinearRegression')) {
    return 'Makine öğrenmesi adımı (Scikit-Learn): Veriyi eğitim/test olarak böler, modelin veriden kural öğrenmesini (`.fit`) sağlar veya yeni tahmin (`.predict`) üretir.';
  }
  if (line.includes('malloc(') || line.includes('calloc(') || line.includes('free(')) {
    return 'Dinamik bellek yönetimi (Heap): Çalışma anında RAM üzerinden tam ihtiyaç kadar yer ayırır (`malloc`) veya işi biten belleği sisteme geri iade eder (`free`).';
  }
  if (line.includes('std::vector') || line.includes('make_unique') || line.includes('unique_ptr') || line.includes('std::sort')) {
    return 'Modern C++ standart kütüphane aracı: Bellek taşması veya sızıntısı riski olmadan güvenli dizi, akıllı işaretçi veya hızlı sıralama uygular.';
  }
  if (line.includes('TryParse') || line.includes('.Where(') || line.includes('.Select(') || line.includes('.OrderBy(')) {
    return 'Güvenli C# kalıbı: Ya kullanıcı girdisini programı çökertmeden sayıya çevirmeye çalışır (`TryParse`), ya da LINQ ile listeyi tek adımda süzer/sıralar.';
  }
  if (line.includes('async ') || line.includes('await ') || line.includes('Promise')) {
    return 'Asenkron akış satırı: Ağ veya veritabanı cevabı beklenirken programın donmasını önler; veri hazır olduğunda kaldığı satırdan devam eder.';
  }
  if (line.includes('assert ')) {
    return 'Doğrulama kontrolü (`assert`): Belirtilen şart doğru değilse programı hemen uyarı vererek durdurur ve hatalı verinin ilerlemesini engeller.';
  }
  if (line.startsWith('SELECT ')) {
    return 'Sorgunun ilk adımı: Veritabanındaki tablodan hangi sütunların veya hesaplanmış sonuçların ekrana getirileceğini seçer.';
  }
  if (line.startsWith('FROM ') || line.includes(' JOIN ')) {
    return 'Veri kaynağını belirtir: Bilgilerin hangi tablodan okunacağını ve varsa iki tablonun hangi ortak alan üzerinden birleştirileceğini söyler.';
  }
  if (line.startsWith('WHERE ') || line.startsWith('AND ') || line.startsWith('OR ')) {
    return 'Filtreleme şartı: Yalnızca yazdığın kurala uyan satırları seçer; uymayan kayıtları sonuçtan dışarıda bırakır.';
  }
  if (line.startsWith('CASE') || line.startsWith('WHEN ') || line.startsWith('ELSE ') || line.startsWith('END')) {
    return 'SQL içi koşullu etiketleme: Her satır için belirlenen şarta göre farklı bir metin veya sonuç değeri üretir.';
  }
  if (line.startsWith('UNION') || line.startsWith('INTERSECT') || line.startsWith('EXCEPT')) {
    return 'Küme operatörü: Aynı sütun yapısındaki iki sorgunun sonucunu alt alta birleştirir, kesişimini alır veya farkını çıkarır.';
  }
  if (line.startsWith('GROUP BY') || line.startsWith('HAVING ') || line.startsWith('ORDER BY') || line.startsWith('LIMIT ')) {
    return 'Özetleme ve sıralama: Kayıtları ortak özelliğe göre gruplar, grupları süzer, baştan sona sıralar veya gösterilecek satır sayısını sınırlar.';
  }
  if (line.startsWith('WITH ')) {
    return 'Geçici ara tablo (CTE) tanımı: Karmaşık uzun bir sorguyu okunaklı küçük parçalara ayırmak için isimlendirilmiş bir ön sorgu hazırlar.';
  }
  if (line.startsWith('GRANT ') || line.startsWith('REVOKE ')) {
    return 'Yetkilendirme komutu (DCL): Veritabanı kullanıcısına tablo okuma/yazma izni verir (`GRANT`) veya mevcut izni geri alır (`REVOKE`).';
  }
  if (line.startsWith('CREATE ') || line.startsWith('ALTER ') || line.startsWith('DROP ')) {
    return 'Yapı tanımlama komutu (DDL): Veritabanında yeni tablo kurar (`CREATE`), mevcut sütunu günceller (`ALTER`) veya tabloyu kaldırır (`DROP`).';
  }
  if (line.startsWith('INSERT ') || line.startsWith('VALUES')) {
    return 'Kayıt ekleme komutu (DML): Belirtilen tablonun içine yeni bir veri satırı kaydeder.';
  }
  if (line.startsWith('UPDATE ') || line.startsWith('SET ')) {
    return 'Kayıt güncelleme komutu (DML): Tablodaki seçili satırların değerini yenisiyle değiştirir (mutlaka `WHERE` ile sınırlandırılmalıdır).';
  }
  if (line.startsWith('DELETE ')) {
    return 'Kayıt silme komutu (DML): `WHERE` şartına uyan satırları tablodan kalıcı olarak siler.';
  }
  if (line.startsWith('BEGIN') || line.startsWith('COMMIT') || line.startsWith('ROLLBACK')) {
    return 'İşlem bütünlüğü (Transaction): Birden fazla adımı "ya hepsi başarılı olsun ya da hiçbiri uygulanmasın" kuralıyla güvenceye alır.';
  }
  if (/^(def |function |public |private |static |readonly class |class |interface |struct |typedef |record )/.test(line)) {
    return 'Yeni bir fonksiyon, sınıf veya veri şablonu başlatır; böylece aynı kodu tekrar tekrar yazmadan isimle çağırabiliriz.';
  }
  if (/^(for\b|while\b|do\b|foreach\b)/.test(line)) {
    return 'Tekrar (döngü) başlatır: Belirtilen koşul doğru kaldığı sürece veya listedeki elemanlar bitene kadar içindeki satırları tekrarlar.';
  }
  if (/^(if\b|else\b|elif\b|switch\b|match\b|case\b)/.test(line)) {
    return 'Karar noktası: Verilen şartın doğru olup olmadığına bakar; doğruysa bu yolu, değilse alternatif yolu çalıştırır.';
  }
  if (/^(try\b|catch\b|except\b|finally\b)/.test(line)) {
    return 'Hata koruma kalkanı: İçindeki kod çalışırken beklenmedik bir hata çıkarsa programın aniden çökmesini engelleyip kontrollü tepki verir.';
  }
  if (line.startsWith('return ') || line === 'return;' || line.startsWith('yield ')) {
    return 'Fonksiyonun hesapladığı sonucu kendisini çağıran yere geri teslim eder ve bu fonksiyonun çalışmasını bitirir.';
  }
  if (/(printf|std::cout|Console\.Write|System\.out|print\(|console\.log|echo )/.test(line)) {
    return 'Ekrana yazdırma komutu: Hesaplanan değeri veya bilgi mesajını kullanıcının görebileceği çıktı ekranına basar.';
  }
  if (/(scanf|std::cin|ReadLine|Scanner|input\(|fgets)/.test(line)) {
    return 'Veri okuma komutu: Kullanıcının klavyeden girdiği veya dosyadan gelen veriyi alıp bir değişkenin içine kaydeder.';
  }
  if (/^(const |let |var |int |double |float |char |bool |string |String |auto |\$[a-zA-Z_])/.test(line) || line.includes(' = ')) {
    return 'Değişken oluşturma veya atama: Bellekte isimli bir kutu açar ya da mevcut kutunun içine yeni değeri yerleştirir.';
  }
  if (line === '}' || line === '};' || line === ');' || line === '];') {
    return 'Yukarıda açılmış olan kod bloğunun, fonksiyonun veya listenin bittiğini gösterir.';
  }
  return `${langName} akışında bu satırdaki işlemi gerçekleştirir ve bir sonraki adım için veriyi hazır hâle getirir.`;
}
