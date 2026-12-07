export type ModuleLevel = 'Temel' | 'Orta' | 'İleri';

export interface ConceptRow {
  term: string;
  syntax: string;
  detail: string;
}

export interface CommonMistake {
  wrong: string;
  right: string;
  reason: string;
}

export interface ModuleMiniCheck {
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface LessonModuleDetail {
  level: ModuleLevel;
  deepDive: string;
  concepts: ConceptRow[];
  commonMistake: CommonMistake;
  miniCheck: ModuleMiniCheck;
}

export const LESSON_MODULE_DETAILS: Record<string, LessonModuleDetail> = {
  // ==================== C ====================
  'c-ch1': {
    level: 'Temel',
    deepDive:
      'C derleyicisi kaynak kodu doğrudan hedef işlemcinin makine komutlarına çevirir; bu nedenle tanımladığın her değişkenin bayt boyutu (`sizeof(int)`, `sizeof(double)`) RAM üzerinde sabit bir adres aralığına yerleşir. Küçük tamsayılar, büyük sayaçlar (`long long`) ve ondalıklı ölçümler (`double`) arasında doğru tür seçimi hem taşmayı (overflow) önler hem de önbellek (cache) verimliliğini belirler.',
    concepts: [
      { term: 'Ön İşlemci', syntax: '#include <stdio.h>', detail: 'Derleme öncesinde standart giriş/çıkış bildirimlerini dosyaya ekler.' },
      { term: 'Değişmez Sabit', syntax: 'const double PI = 3.14159;', detail: 'Değerin program boyunca yanlışlıkla değiştirilmesini derleme hatasıyla engeller.' },
      { term: 'Biçimli Çıktı', syntax: 'printf("%.2f", alan);', detail: 'Ondalık sayıyı virgülden sonra tam 2 basamak yuvarlayarak yazdırır.' },
    ],
    commonMistake: {
      wrong: 'int x; scanf("%d", x);',
      right: 'int x = 0; scanf("%d", &x);',
      reason: '`scanf` değişkenin değerini değil bellek adresini ister; `&` unutulduğunda geçersiz bellek erişimi (segmentation fault) oluşur.',
    },
    miniCheck: {
      question: 'C dilinde başlangıç değeri atanmamış yerel bir `int` değişkeninin bellekteki ilk içeriği nedir?',
      options: ['Her zaman 0 olur', 'Rastgele çöp değer (garbage value) taşır', 'Otomatik olarak NULL olur'],
      correctIndex: 1,
      explanation: 'Yığın (stack) üzerinde oluşturulan yerel değişkenler C tarafından sıfırlanmaz; kullanmadan önce mutlaka ilk değer atanmalıdır.',
    },
  },
  'c-ch2': {
    level: 'Temel',
    deepDive:
      'Kontrol yapıları işlemcinin dallanma (branching) komutlarına karşılık gelir. Kısa devre değerlendirmesi (`a != 0 && b / a > 2`) soldaki koşul yanlışsa sağdaki bölmeyi hiç çalıştırmadığı için sıfıra bölme hatasına karşı güvenli bir koruma duvarı görevi görür. Döngülerde sayaç sınırının `< n` mı `<= n` mi olduğu (off-by-one hatası) her zaman başlangıç ve bitiş sınırlarıyla test edilmelidir.',
    concepts: [
      { term: 'Çoklu Dal', syntax: 'switch (kod) { case 1: ... break; }', detail: 'Sabit tamsayı veya karakter değerlerini temiz biçimde dallandırır.' },
      { term: 'En Az Bir Tur', syntax: 'do { ... } while (kosul);', detail: 'Koşul gövdenin sonunda sınandığı için kullanıcı menü doğrulamalarında idealdir.' },
      { term: 'Akış Kontrolü', syntax: 'break / continue', detail: '`break` döngüden tamamen çıkar; `continue` yalnızca mevcut adımı atlar.' },
    ],
    commonMistake: {
      wrong: 'if (not = 100) { ... }',
      right: 'if (not == 100) { ... }',
      reason: 'Tek `=` atama operatörüdür; `not` değerini 100 yapar ve sıfırdan farklı olduğu için koşul her zaman doğru çalışır.',
    },
    miniCheck: {
      question: '`switch-case` bloğunda bir `case` sonunda `break;` yazılmazsa ne olur?',
      options: ['Derleyici hata verip durur', 'Program otomatik olarak sonraki case bloğunu da çalıştırır', 'Döngü başa döner'],
      correctIndex: 1,
      explanation: 'C dilinde `break;` unutulduğunda fall-through davranışı devreye girer ve alttaki `case` gövdeleri koşula bakılmaksızın yürütülür.',
    },
  },
  'c-ch3': {
    level: 'Orta',
    deepDive:
      'Her fonksiyon çağrıldığında RAM’deki Çağrı Yığını (Call Stack) üzerinde o fonksiyona özel bir yığın çerçevesi (stack frame) açılır; yerel değişkenler ve dönüş adresi burada tutulur. Özyinelemeli (recursive) fonksiyonlar problemi daha küçük alt problemlere bölerken her çağrıda yeni bir çerçeve eklediği için durdurma koşulu (base case) hayati önem taşır.',
    concepts: [
      { term: 'Prototip', syntax: 'long faktoriyel(int n);', detail: 'Derleyiciye fonksiyonun imzasını çağrıdan önce tanıtarak tür güvenliği sağlar.' },
      { term: 'Adresle Aktarım', syntax: 'void artir(int *p) { (*p)++; }', detail: 'Kopya yerine bellek adresini göndererek dış değişkeni günceller.' },
      { term: 'Özyineleme', syntax: 'if (n <= 1) return 1;', detail: 'Kendi kendini çağıran fonksiyonun sonlanmasını sağlayan temel durdurma koşulu.' },
    ],
    commonMistake: {
      wrong: 'void sifirla(int x) { x = 0; }',
      right: 'void sifirla(int *x) { *x = 0; }',
      reason: 'C varsayılan olarak değerle (pass-by-value) kopya gönderir; çağıran taraftaki değişkeni değiştirmek için işaretçi gerekir.',
    },
    miniCheck: {
      question: 'Özyinelemeli bir C fonksiyonunda durdurma koşulu (base case) eksik bırakılırsa hangi hata oluşur?',
      options: ['Sözdizimi hatası', 'Yığın taşması (Stack Overflow)', 'Sıfıra bölme hatası'],
      correctIndex: 1,
      explanation: 'Fonksiyon sonsuza kadar yeni çağrı çerçeveleri açarak ayrılan stack belleğini tüketir ve program çöker.',
    },
  },
  'c-ch4': {
    level: 'Orta',
    deepDive:
      'Tek boyutlu ve çok boyutlu diziler RAM üzerinde kesintisiz (ardışık) bloklar halinde yerleşir. `matris[i][j]` erişimi arka planda `*(base + i * sutunSayisi + j)` adres hesaplamasına dönüşür. Karakter katarlarının sonundaki `\'\\0\'` baytı ise `printf("%s")` ve `strlen` gibi işlevlere metnin nerede bittiğini bildirir; bu bayt unutulursa okuma komşu bellek alanlarına taşar.',
    concepts: [
      { term: 'İki Boyutlu Dizi', syntax: 'int m[2][3] = {{1,2,3},{4,5,6}};', detail: 'Satır-öncelikli (row-major) düzende ardışık 6 tamsayı saklar.' },
      { term: 'Katar Uzunluğu', syntax: 'strlen(metin)', detail: 'Null sonlandırıcı `\\0` hariç karakter sayısını `size_t` türünde döndürür.' },
      { term: 'İçerik Kıyaslama', syntax: 'strcmp(a, b) == 0', detail: 'İki karakter katarını karakter karakter karşılaştırır; eşitse 0 döner.' },
    ],
    commonMistake: {
      wrong: 'if (ad == "Ali") { ... }',
      right: 'if (strcmp(ad, "Ali") == 0) { ... }',
      reason: '`ad == "Ali"` metin içeriğini değil iki işaretçinin RAM adresini kıyaslar.',
    },
    miniCheck: {
      question: '`"Kod"` metnini C’de `char` dizisinde saklamak için en az kaç baytlık alan gerekir?',
      options: ['3 bayt', '4 bayt (sonunda \\0 dahil)', '8 bayt'],
      correctIndex: 1,
      explanation: '3 karakter (`K`, `o`, `d`) artı 1 baytlık null sonlandırıcı (`\\0`) toplam 4 bayt gerektirir.',
    },
  },
  'c-ch5': {
    level: 'İleri',
    deepDive:
      'Yığın (stack) belleği sınırlı ve derleme zamanında sabit boyutludur; çalışma zamanında boyutu kullanıcıdan veya dosyadan belirlenen büyük veri yapıları Yığın yerine Öbek (Heap) belleğinde `malloc`/`calloc` ile tahsis edilir. `struct` ile işaretçilerin birleşimi bağlı listeler (linked list), ağaçlar ve dinamik tamponlar gibi tüm sistem veri yapılarının temelini oluşturur.',
    concepts: [
      { term: 'Adres ve Dereference', syntax: 'int *p = &x; *p = 42;', detail: '`&` adresi alır, `*` o adresteki bellek hücresine okuma/yazma yapar.' },
      { term: 'Yapı Üye Erişimi', syntax: 'projePtr->puan', detail: 'Bir `struct` işaretçisi üzerinden alanlara doğrudan erişim operatörü.' },
      { term: 'Dinamik Tahsis', syntax: 'malloc(n * sizeof(int))', detail: 'Heap üzerinde bayt cinsinden bellek ayırır; başarısız olursa `NULL` döner.' },
    ],
    commonMistake: {
      wrong: 'int *d = malloc(10 * sizeof(int)); /* free edilmedi */',
      right: 'int *d = malloc(10 * sizeof(int)); if (d) { ... free(d); d = NULL; }',
      reason: 'Serbest bırakılmayan bellek uzun çalışan sistemlerde bellek sızıntısına (memory leak), `NULL` yapılmayan serbest işaretçi ise sarkan işaretçi (dangling pointer) hatasına yol açar.',
    },
    miniCheck: {
      question: '`malloc` ile bellek ayrıldıktan sonra ilk olarak ne kontrol edilmelidir?',
      options: ['Döndürülen işaretçinin NULL olup olmadığı', 'İşaretçinin 0’dan büyük olduğu', 'Hiçbir kontrol gerekmez'],
      correctIndex: 0,
      explanation: 'Sistemde yeterli bellek yoksa `malloc` `NULL` döndürür; kontrol etmeden yazma yapmak programı anında çökertir.',
    },
  },
  'c-ch6': {
    level: 'Orta',
    deepDive:
      'Standart C kütüphanesi taşma güvenliği ve platform bağımsızlığı için katmanlı bir G/Ç modeli sunar. `FILE *` akışları hem klavye/ekran (`stdin`/`stdout`) hem de disk dosyaları için aynı mantıkla çalışır; tamponlama (buffering) sayesinde diske her karakterde değil toplu yazım yaparak performansı korur.',
    concepts: [
      { term: 'Güvenli Satır Okuma', syntax: 'fgets(buf, sizeof(buf), stdin);', detail: 'Tampon sınırını aşmadan boşluklu metin satırlarını güvenle okur.' },
      { term: 'Matematik Kütüphanesi', syntax: '#include <math.h> // sqrt, pow', detail: 'Karekök, üs alma ve trigonometrik fonksiyonları yüksek hassasiyetle sunar.' },
      { term: 'Dosya Akışı', syntax: 'FILE *f = fopen("veri.txt", "w");', detail: 'Dosyayı yazma/okuma modunda açar; bitince `fclose(f)` ile tamponu diske yazar.' },
    ],
    commonMistake: {
      wrong: 'gets(ad);',
      right: 'fgets(ad, sizeof(ad), stdin);',
      reason: '`gets()` tampon uzunluğunu kontrol etmediği için bellek taşması güvenlik açığına yol açar ve C11 standardından tamamen kaldırılmıştır.',
    },
    miniCheck: {
      question: '`fopen` ile açılan bir dosyanın işlem bitiminde `fclose` ile kapatılmasının en kritik nedeni nedir?',
      options: ['Sadece kodun güzel görünmesi için', 'Tampondaki verilerin diske yazılması ve sistem kaynağının serbest kalması için', 'Dosya adını değiştirmek için'],
      correctIndex: 1,
      explanation: '`fclose` bellekteki yazma tamponunu (buffer) diske boşaltır (flush) ve işletim sistemi dosya tanıtıcısını geri verir.',
    },
  },

  // ==================== C++ ====================
  'cpp-ch1': {
    level: 'Temel',
    deepDive:
      'Bir C++ kaynak dosyasının çalıştırılabilir programa dönüşümü dört belirgin adımdan geçer: Ön işlemci `#include` başlıklarını yerleştirir, derleyici kodu hedef mimari için nesne dosyasına (`.o`/`.obj`) çevirir, bağlayıcı (linker) standart kütüphanelerle birleştirir ve işletim sistemi programı RAM’e yükler. Süslü parantez başlatması (`int n{42};`) ise gizli veri kaybını daha derleme aşamasında durdurur.',
    concepts: [
      { term: 'Akış G/Ç', syntax: 'std::cin >> x; std::cout << x;', detail: 'Tür güvenli giriş-çıkış akışları; biçim belirleyici uyuşmazlığı riski yoktur.' },
      { term: 'Daraltma Koruması', syntax: 'int adet{10};', detail: '`int adet{3.9};` gibi veri kayıplı atamalarda derleme hatası verir.' },
      { term: 'Derleme Sabiti', syntax: 'constexpr double PI = 3.14159;', detail: 'Değeri derleme anında hesaplanarak çalışma zamanı maliyeti sıfırlanır.' },
    ],
    commonMistake: {
      wrong: 'int x = (int)fiyat;',
      right: 'int x = static_cast<int>(fiyat);',
      reason: 'C tarzı cast tehlikeli dönüşümleri gizlice geçirebilir; `static_cast` yalnızca mantıksal olarak geçerli dönüşümlere izin verir ve kodda kolay aranır.',
    },
    miniCheck: {
      question: 'C++ derleme zincirinde harici kütüphaneler ile nesne dosyalarını tek çalıştırılabilir dosyada birleştiren aşama hangisidir?',
      options: ['Ön İşlemci (Preprocessor)', 'Bağlayıcı (Linker)', 'Yorumlayıcı (Interpreter)'],
      correctIndex: 1,
      explanation: 'Linker, derlenmiş nesne dosyalarını ve standart kütüphane sembollerini birleştirerek son çalıştırılabilir dosyayı üretir.',
    },
  },
  'cpp-ch2': {
    level: 'Temel',
    deepDive:
      'Karar yapıları ve döngüler C++’ta sıfır ek maliyetle (zero-overhead) makine koduna indirgenir. Çok boyutlu diziler bellekte satır satır ardışık yerleştiğinden dış döngünün satır (`i`), iç döngünün sütun (`j`) üzerinde gezmesi işlemci önbelleğini (CPU cache) en verimli biçimde kullanır.',
    concepts: [
      { term: 'Aralık Tabanlı Döngü', syntax: 'for (int x : dizi) { ... }', detail: 'İndeks sınır taşması riski olmadan koleksiyon elemanlarını okur.' },
      { term: 'İki Boyutlu Matris', syntax: 'int m[2][3] = {{1,2,3},{4,5,6}};', detail: 'İlk indeks satırı, ikinci indeks sütunu belirtir (0 tabanlı).' },
      { term: 'Mantıksal Operatörler', syntax: '&& (VE) · || (VEYA) · ! (DEĞİL)', detail: 'Bileşik koşulları kısa devre kuralıyla değerlendirir.' },
    ],
    commonMistake: {
      wrong: 'for (int i = 0; i <= 3; ++i) sum += arr[i]; // boyut 3',
      right: 'for (int i = 0; i < 3; ++i) sum += arr[i];',
      reason: '3 elemanlı dizinin geçerli indeksleri 0, 1 ve 2’dir; `i <= 3` sınır dışı belleğe erişir.',
    },
    miniCheck: {
      question: 'Kullanıcıdan geçerli bir değer alınana kadar gövdenin en az bir kez çalışması gereken durumda hangi döngü seçilir?',
      options: ['while', 'do-while', 'range-based for'],
      correctIndex: 1,
      explanation: '`do-while` döngüsü önce gövdeyi yürütür, ardından koşulu kontrol ettiği için en az bir çalışmayı garanti eder.',
    },
  },
  'cpp-ch3': {
    level: 'Orta',
    deepDive:
      'C++’ta değerle parametre göndermek büyük `std::string` veya `std::vector` nesnelerinin tamamını kopyalar. `const T&` (sabit referans) kullanımı hem sıfır kopyalama maliyeti sağlar hem de fonksiyonun gelen veriyi değiştirmeyeceğini derleyici güvencesine alır. Aşırı yükleme (overloading) ise aynı mantıksal işlemi farklı veri tipleri için temiz tek bir isim altında toplar.',
    concepts: [
      { term: 'Sabit Referans', syntax: 'void yaz(const std::string& s);', detail: 'Kopyalama yapmadan güvenli, salt okunur erişim sunar.' },
      { term: 'Aşırı Yükleme', syntax: 'int topla(int,int); double topla(double,double);', detail: 'Aynı fonksiyon adını farklı parametre imzalarıyla tanımlar.' },
      { term: 'Lambda İfadesi', syntax: '[](int x) { return x * 2; }', detail: 'Sıralama ve algoritmalarda satır içi kısa isimsiz fonksiyon oluşturur.' },
    ],
    commonMistake: {
      wrong: 'int toplam(std::vector<int> v) { ... }',
      right: 'int toplam(const std::vector<int>& v) { ... }',
      reason: 'Referans (`&`) unutulduğunda her fonksiyon çağrısında tüm vektör bellekte gereksiz yere kopyalanır.',
    },
    miniCheck: {
      question: 'C++ referansı (`int& r = x;`) ile işaretçi (`int* p = &x;`) arasındaki temel fark nedir?',
      options: ['Referans NULL olamaz ve sonradan başka değişkene bağlanamaz', 'Referans sadece tamsayılarla çalışır', 'İşaretçi daha yavaştır'],
      correctIndex: 0,
      explanation: 'Referans tanımlandığı anda geçerli bir nesneye bağlanmak zorundadır ve ömrü boyunca o nesnenin takma adı olarak kalır.',
    },
  },
  'cpp-ch4': {
    level: 'Orta',
    deepDive:
      'C++ sınıflarında sanal metotlar (`virtual`) vtable (sanal metot tablosu) mekanizmasıyla çalışma zamanında doğru alt sınıf metodunun çağrılmasını sağlar. Saf sanal metot (`= 0`) içeren sınıflar soyut arayüz görevi görür ve büyük mühendislik sistemlerinde gevşek bağlı (loosely coupled) mimariler kurmayı mümkün kılar.',
    concepts: [
      { term: 'Başlatma Listesi', syntax: 'Kare(double k) : kenar(k) {}', detail: 'Üye alanları gövdeden önce doğrudan inşa ederek ekstra atamayı önler.' },
      { term: 'Sanal Yıkıcı', syntax: 'virtual ~Sekil() = default;', detail: 'Üst sınıf işaretçisiyle silinen alt sınıf nesnelerinde bellek sızıntısını önler.' },
      { term: 'const Üye Metot', syntax: 'double alan() const override;', detail: 'Metodun nesnenin durumunu değiştirmediğini derleyiciye garanti eder.' },
    ],
    commonMistake: {
      wrong: 'class Ust { public: ~Ust() {} }; // virtual yok',
      right: 'class Ust { public: virtual ~Ust() = default; };',
      reason: 'Polimorfik taban sınıfta yıkıcı `virtual` olmazsa alt sınıf kaynakları temizlenmeden tanımsız davranış oluşur.',
    },
    miniCheck: {
      question: 'Alt sınıfta üst sınıfın sanal metodunu ezerken `override` yazmanın avantajı nedir?',
      options: ['Kodu hızlandırır', 'Metot adı veya parametre uyuşmazlığını derleme anında yakalar', 'Bellek kullanımını yarıya indirir'],
      correctIndex: 1,
      explanation: '`override` kullanıldığında imzada küçük bir yazım hatası bile derleyici tarafından anında bildirilir.',
    },
  },
  'cpp-ch5': {
    level: 'İleri',
    deepDive:
      'Modern C++’ın en güçlü felsefesi RAII’dir: her kaynak (heap belleği, dosya, kilit) bir nesnenin kurucusunda alınır ve yıkıcısında otomatik serbest bırakılır. İstisna (exception) fırlatılsa bile kapsam dışına çıkıldığında yıkıcılar çalıştığı için `std::unique_ptr` ve `std::vector` sızıntısız sistem yazılımı yazmayı garanti eder.',
    concepts: [
      { term: 'Dinamik Dizi', syntax: 'std::vector<int> v{1, 2, 3};', detail: 'Belleğini otomatik büyüten ve kapsam bitince temizleyen standart dizi.' },
      { term: 'Akıllı İşaretçi', syntax: 'auto p = std::make_unique<int>(42);', detail: 'Tek sahiplikli dinamik bellek yönetimi; manuel `delete` gerektirmez.' },
      { term: 'STL Algoritma', syntax: 'std::sort(v.begin(), v.end());', detail: 'O(n log n) karmaşıklıkta yüksek optimizasyonlu sıralama sunar.' },
    ],
    commonMistake: {
      wrong: 'int* p = new int(10); /* erken return olursa sızıntı */',
      right: 'auto p = std::make_unique<int>(10);',
      reason: 'Ham `new`/`delete` erken dönüşlerde veya istisnalarda kolayca unutulur; `unique_ptr` belleği her koşulda iade eder.',
    },
    miniCheck: {
      question: 'RAII ilkesine göre `std::unique_ptr` tuttuğu belleği ne zaman serbest bırakır?',
      options: ['Çöp toplayıcı (GC) çalıştığında', 'İşaretçi tanımlandığı kapsam (scope) bittiğinde anında', 'Program yeniden başlatıldığında'],
      correctIndex: 1,
      explanation: 'RAII deterministiktir; nesne kapsam dışına çıktığı anda yıkıcı çalışır ve kaynak anında iade edilir.',
    },
  },

  // ==================== C# ====================
  'csharp-ch1': {
    level: 'Temel',
    deepDive:
      'C# kodu .NET CLR (Common Language Runtime) üzerinde JIT derleyici ile çalıştırılır. Değer tipleri (`int`, `decimal`, `struct`) doğrudan yığında veya gömülü olarak kopyalanırken referans tipleri (`string`, `class`) yönetilen heap üzerinde tutulur. Finansal ve mühendislik hassasiyeti gereken para/ölçüm hesaplarında ikili tabanlı `double` yerine onluk tabanlı `decimal` kesin sonuç verir.',
    concepts: [
      { term: 'Hassas Ondalık', syntax: 'decimal fiyat = 19.95m;', detail: '128-bit onluk hassasiyet ile `0.1 + 0.2` yuvarlama hatalarını ortadan kaldırır.' },
      { term: 'Güvenli Çevrim', syntax: 'int.TryParse(metin, out int n)', detail: 'Hatalı metinlerde istisna fırlatmadan `bool` sonuç döndürür.' },
      { term: 'Metin Enterpolasyonu', syntax: '$"{ad}: {puan:F1}"', detail: 'Değişkenleri ve biçimleyicileri okunabilir biçimde metne yerleştirir.' },
    ],
    commonMistake: {
      wrong: 'int x = int.Parse(kullaniciGirdisi);',
      right: 'if (int.TryParse(kullaniciGirdisi, out int x)) { ... }',
      reason: 'Kullanıcı sayı yerine metin girdiğinde `int.Parse` `FormatException` fırlatarak akışı keser.',
    },
    miniCheck: {
      question: 'C#’ta finansal hesaplamalarda `double` yerine hangi tür tercih edilmelidir?',
      options: ['float', 'decimal', 'long'],
      correctIndex: 1,
      explanation: '`decimal` onluk (base-10) gösterim kullandığı için kuruş ve vergi hesaplarında yuvarlama sapması oluşturmaz.',
    },
  },
  'csharp-ch2': {
    level: 'Temel',
    deepDive:
      'C# desen eşleştirme (pattern matching) yalnızca sabit eşitlikleri değil aralık (`>= 85`), tür ve özellik desenlerini tek ifadede değerlendirerek derin `if-else` merdivenlerini ortadan kaldırır. Koleksiyonlarda `Dictionary<TKey, TValue>` hash tablosu mimarisiyle milyonlarca kayıt arasında ortalama O(1) arama sunar.',
    concepts: [
      { term: 'Switch İfadesi', syntax: 'puan switch { >= 90 => "AA", _ => "BB" }', detail: 'Aralık desenleriyle doğrudan değer döndüren modern karar ifadesi.' },
      { term: 'Güvenli Sözlük', syntax: 'dict.TryGetValue(key, out var val)', detail: 'Tek hash aramasıyla hem varlık kontrolü hem değer okuma yapar.' },
      { term: 'Null Birleştirme', syntax: 'ad ?? "Misafir"', detail: 'Sol taraf `null` ise sağdaki varsayılan değeri döndürür.' },
    ],
    commonMistake: {
      wrong: 'if (dict.ContainsKey(k)) { var v = dict[k]; }',
      right: 'if (dict.TryGetValue(k, out var v)) { ... }',
      reason: '`ContainsKey` + indeksleme aynı anahtar için hash aramasını iki kez yapar; `TryGetValue` tek adımda ve güvenle okur.',
    },
    miniCheck: {
      question: 'Döngü içinde yüzlerce metni birleştirirken bellek verimliliği için hangisi kullanılmalıdır?',
      options: ['+ operatörü', 'StringBuilder', 'string.Split'],
      correctIndex: 1,
      explanation: 'C# stringleri değişmez (immutable) olduğu için döngüde `+` her adımda yeni kopya üretir; `StringBuilder` tek tampon kullanır.',
    },
  },
  'csharp-ch3': {
    level: 'Orta',
    deepDive:
      'C# özellik (property) sistemi kapsüllemeyi sadeleştirir: `{ get; private set; }` veya `{ get; init; }` ile alanlar yalnızca kontrollü noktalardan değiştirilebilir. `record` türleri ise değer bazlı eşitlik, `with` ifadesiyle kopyalayarak güncelleme ve temiz `ToString()` çıktısını otomatik üreterek veri aktarım nesnelerini (DTO) kusursuzlaştırır.',
    concepts: [
      { term: 'Değişmez Kayıt', syntax: 'public record Ogrenci(string Ad, double Gno);', detail: 'Değer eşitliğine sahip özlü veri modeli.' },
      { term: 'Özellik Kapsülleme', syntax: 'public int Bakiye { get; private set; }', detail: 'Dışarıya salt okunur, içeride kontrollü güncellemeye açık alan.' },
      { term: 'Arayüz Sözleşmesi', syntax: 'public interface IHesaplayici', detail: 'Davranış sözleşmesi tanımlayarak çoklu uygulama ve test edilebilirlik sağlar.' },
    ],
    commonMistake: {
      wrong: 'public double bakiye; // Doğrudan açık alan',
      right: 'public double Bakiye { get; private set; }',
      reason: 'Doğrudan açık alanlar negatif değer gibi geçersiz atamaların denetlenmesini imkânsız kılar.',
    },
    miniCheck: {
      question: 'C#’ta iki `record` örneği `==` ile karşılaştırıldığında neye göre eşit sayılır?',
      options: ['Bellek adreslerine göre', 'Taşıdıkları tüm özellik değerlerinin eşitliğine göre', 'Oluşturulma zamanına göre'],
      correctIndex: 1,
      explanation: 'Sınıflar varsayılan olarak referans eşitliği kullanırken `record` türleri değer eşitliği (value equality) uygular.',
    },
  },
  'csharp-ch4': {
    level: 'Orta',
    deepDive:
      'LINQ sorguları gecikmeli yürütme (deferred execution) kullanır: `Where` ve `Select` çağrıları veriyi hemen bellekte kopyalamaz, yalnızca iterasyon başladığında (`foreach`, `ToList`, `Average`) tek geçişte akışı işler. `async/await` ise I/O bekleme süresinde iş parçacığını (thread) serbest bırakarak uygulamanın binlerce eşzamanlı isteği verimli karşılamasını sağlar.',
    concepts: [
      { term: 'LINQ Filtreleme', syntax: 'liste.Where(x => x > 10).OrderBy(x => x)', detail: 'Koleksiyonlar üzerinde bildirimsel veri işleme hattı kurar.' },
      { term: 'Asenkron Bekleme', syntax: 'var veri = await servis.GetirAsync();', detail: 'Arayüzü veya sunucu thread’ini kilitlemeden I/O tamamlanmasını bekler.' },
      { term: 'Kaynak Temizliği', syntax: 'using var akis = new StreamReader(yol);', detail: 'Kapsam bitiminde `Dispose()` çağrısını otomatik güvenceye alır.' },
    ],
    commonMistake: {
      wrong: 'var sonuc = servis.GetirAsync().Result;',
      right: 'var sonuc = await servis.GetirAsync();',
      reason: '`.Result` veya `.Wait()` çağırmak iş parçacığını bloke eder ve arayüz/web ortamlarında kilitlenmeye (deadlock) yol açabilir.',
    },
    miniCheck: {
      question: '`Where(...)` ile kurulan bir LINQ sorgusu ne zaman gerçekten yürütülür?',
      options: ['Tanımlandığı satırda hemen', 'Üzerinde foreach, ToList() veya Count() gibi sonlandırıcı çağrıldığında', 'Program kapanırken'],
      correctIndex: 1,
      explanation: 'LINQ gecikmeli yürütme (deferred execution) prensibiyle çalışır; veriye gerçekten erişildiğinde hesaplanır.',
    },
  },
  'csharp-ch5': {
    level: 'İleri',
    deepDive:
      'Kurumsal yazılım mühendisliğinde bağımlılıkların somut sınıflar yerine arayüzlere bağlanması (Dependency Inversion) değişime dayanıklı sistemler kurar. Birim testleri iş mantığını veritabanı veya ağ olmadan milisaniyeler içinde doğrulayarak güvenle yeniden düzenleme (refactoring) yapmanı sağlar.',
    concepts: [
      { term: 'Kurucu Enjeksiyonu', syntax: 'public class Servis(IRepo repo)', detail: 'Bağımlılığı dışarıdan arayüz olarak alarak sıkı bağlılığı kaldırır.' },
      { term: 'AAA Test Deseni', syntax: 'Arrange → Act → Assert', detail: 'Her birim testini hazırlık, çalıştırma ve doğrulama aşamalarına ayırır.' },
      { term: 'Tek Sorumluluk', syntax: 'Service ≠ Repository', detail: 'İş kuralları ile veri erişim kodunu ayrı katmanlarda tutar.' },
    ],
    commonMistake: {
      wrong: 'public class SiparisServis { private SqlDb _db = new SqlDb(); }',
      right: 'public class SiparisServis(IDbRepo db) { ... }',
      reason: 'İçeride doğrudan `new SqlDb()` oluşturmak servisi veritabanı olmadan test etmeyi engeller.',
    },
    miniCheck: {
      question: 'Bağımlılık Enjeksiyonu (Dependency Injection) kullanmanın temel mühendislik faydası nedir?',
      options: ['Daha fazla kod satırı yazmak', 'Bileşenleri gevşek bağlı ve kolay test edilebilir kılmak', 'Tüm değişkenleri global yapmak'],
      correctIndex: 1,
      explanation: 'Arayüz üzerinden enjekte edilen bağımlılıklar testte sahte (mock) nesnelerle kolayca değiştirilebilir.',
    },
  },
  'csharp-ch6': {
    level: 'İleri',
    deepDive:
      'Modern ASP.NET Core Web API projelerinde güvenlik ve sürdürülebilirlik üç sütun üzerinde yükselir: DTO izolasyonu (AutoMapper/Mapster), merkezi doğrulama (FluentValidation) ve hibrit MS SQL erişimi (EF Core + Dapper). Bu ayrım sayesinde Controller yalnızca HTTP akışını yönetir; iş kuralları, doğrulama ve SQL performansı birbirini kirletmeden bağımsız ölçeklenir.',
    concepts: [
      { term: 'Hibrit ORM', syntax: 'EF Core (Write) + Dapper (Read)', detail: 'Migrations ve CRUD kolaylığını ham T-SQL okuma hızıyla birleştirir.' },
      { term: 'AutoMapper Profili', syntax: 'CreateMap<CreateProductDto, Product>()', detail: 'DTO ve Entity arasındaki alan eşlemesini merkezi ve temiz tutar.' },
      { term: 'FluentValidation', syntax: 'RuleFor(x => x.Price).GreaterThan(0)', detail: 'Doğrulama kurallarını Controller dışına çıkarır ve kolayca birim test edilir kılar.' },
    ],
    commonMistake: {
      wrong: '[HttpPost] public IActionResult Create(Product entity) { _db.Add(entity); }',
      right: '[HttpPost] public async Task<IActionResult> Create(CreateProductDto dto) { /* Validate + Map */ }',
      reason: 'Veritabanı Entity sınıfını doğrudan API parametresi yapmak Over-Posting (istemsiz alan güncelleme) açığına yol açar.',
    },
    miniCheck: {
      question: 'Büyük bir .NET + MS SQL projesinde EF Core ile Dapper birlikte neden tercih edilir?',
      options: [
        'EF Core SQL Server desteklemediği için',
        'Yazma/Migrations işlemlerinde EF Core kolaylığı, yoğun okuma/raporlamada Dapper hızı kazanmak için',
        'Dapper sadece frontend tarafında çalıştığı için',
      ],
      correctIndex: 1,
      explanation: 'Hibrit yaklaşımda EF Core değişiklik takibi ve şema yönetimini üstlenirken, Dapper ağır rapor sorgularında minimum bellek maliyeti sunar.',
    },
  },
  'csharp-ch7': {
    level: 'İleri',
    deepDive:
      'ASP.NET Core istek hattı soğan katmanları gibi çalışır: en dıştaki middleware (`GlobalExceptionHandler`) bir `try { await next(context); } catch (Exception ex)` bloğu kurduğunda içerideki tüm controller, servis ve veritabanı hataları bu ağa takılır. Serilog `TraceId` ile log kaydını mühendislere saklarken, istemci daima aynı JSON alanlarını (`statusCode`, `errorCode`, `message`, `traceId`, `timestampUtc`) görür.',
    concepts: [
      { term: 'Middleware Sırası', syntax: 'app.UseMiddleware<GlobalExceptionHandler>()', detail: 'Hattın en başında tanımlanmalıdır; aksi halde kendinden önceki hataları yakalayamaz.' },
      { term: 'Yapısal Serilog Kaydı', syntax: 'Log.ForContext("TraceId", traceId).Error(ex, ...)', detail: 'İstemcinin gördüğü TraceId ile sunucu logundaki hata satırını birebir eşleştirir.' },
      { term: 'Güvenli Hata Yanıtı', syntax: 'env.IsDevelopment() ? ex.Message : null', detail: 'Üretim ortamında SQL tablo adı veya stack trace gibi hassas iç bilgilerin sızmasını engeller.' },
    ],
    commonMistake: {
      wrong: 'catch (Exception ex) { return StatusCode(500, ex.ToString()); }',
      right: 'Log.Error(ex, "TraceId: {TraceId}", traceId); // İstemciye yalnızca güvenli ApiErrorResponse dön',
      reason: '`ex.ToString()` yanıtı dosya yollarını, SQL sorgularını ve yığın izini saldırganlara ifşa eder.',
    },
    miniCheck: {
      question: '`GlobalExceptionHandler` middleware’i `Program.cs` içinde nereye eklenmelidir?',
      options: [
        '`app.Run()` çağrısından sonra',
        'İstek hattının en başına, `app.MapControllers()` çağrısından önce',
        'Yalnızca `ProductsController` kurucusunun içine',
      ],
      correctIndex: 1,
      explanation: 'Middleware yalnızca kendinden sonra çağrılan (`next(context)`) bileşenlerdeki hataları yakalayabilir; bu yüzden hattın en başında yer almalıdır.',
    },
  },

  // ==================== JAVA ====================
  'java-ch1': {
    level: 'Temel',
    deepDive:
      'Java’nın "Bir kez yaz, her yerde çalıştır" yaklaşımı `.class` bytecode ara katmanına dayanır; JVM bu ara kodu çalışma anında sıcak kod yollarını tespit ederek JIT (Just-In-Time) ile yerel makine koduna derler. İlkel türler (`int`, `double`) bellek maliyeti sıfıra yakın değerlerdir; sarmalayıcılar (`Integer`, `Double`) ise `List<Integer>` gibi jenerik yapılarda nesne gerektiğinde devreye girer.',
    concepts: [
      { term: 'İlkel Türler', syntax: 'int, long, double, boolean, char', detail: 'Doğrudan değer tutar, `null` alamaz ve çok hızlı işlenir.' },
      { term: 'Değer Eşitliği', syntax: 'a.equals(b)', detail: '`String` ve nesnelerin bellek adresini değil gerçek içeriğini kıyaslar.' },
      { term: 'Değişmezlik', syntax: 'final double G = 9.81;', detail: 'Değişkene ilk atamadan sonra yeniden değer verilmesini engeller.' },
    ],
    commonMistake: {
      wrong: 'if (girdi == "evet") { ... }',
      right: 'if ("evet".equals(girdi)) { ... }',
      reason: '`==` referans adresini kıyaslar; ayrıca `"evet".equals(girdi)` yazımı `girdi` `null` olsa bile `NullPointerException` fırlatmaz.',
    },
    miniCheck: {
      question: 'Java’da `"merhaba".equals(x)` yazımının `x.equals("merhaba")` yazımına göre avantajı nedir?',
      options: ['x null olsa bile NullPointerException fırlatmaz', 'Daha kısa yazılır', 'Büyük/küçük harfi yok sayar'],
      correctIndex: 0,
      explanation: 'Sabit metin üzerinden `.equals()` çağırmak `x` null olduğunda güvenle `false` döndürür.',
    },
  },
  'java-ch2': {
    level: 'Temel',
    deepDive:
      'Java’da `String` nesneleri String Pool içinde paylaşılır ve değiştirilemez (immutable) tasarlanır; bu sayede çok iş parçacıklı ortamlarda güvenlidir. Ancak döngü içinde `s = s + parca` yazıldığında her adımda yeni bir karakter dizisi tahsis edilip kopyalanır. `StringBuilder` değiştirilebilir iç tamponuyla bu maliyeti doğrusal O(n) süreye indirir.',
    concepts: [
      { term: 'Modern Switch', syntax: 'switch (gun) { case 6, 7 -> "Tatil"; default -> "Hafta"; }', detail: '`break` gerektirmeyen ve doğrudan değer döndüren güvenli ifade.' },
      { term: 'Gelişmiş Döngü', syntax: 'for (int x : dizi) { ... }', detail: 'İndeks yönetmeden tüm elemanlar üzerinde güvenle gezinir.' },
      { term: 'Tampon Metin', syntax: 'new StringBuilder().append(x)', detail: 'Döngü içi metin üretiminde gereksiz nesne tahsisini engeller.' },
    ],
    commonMistake: {
      wrong: 'String s = ""; for (int i=0; i<1000; i++) s += i;',
      right: 'StringBuilder sb = new StringBuilder(); for (int i=0; i<1000; i++) sb.append(i);',
      reason: 'Döngüde `+=` kullanmak 1000 ara `String` nesnesi üreterek bellek ve işlemci israfına yol açar.',
    },
    miniCheck: {
      question: 'Java’da `var` anahtar kelimesi nerede kullanılabilir?',
      options: ['Sadece ilk değeri atanmış yerel değişkenlerde', 'Metot parametrelerinde ve dönüş türlerinde', 'Sadece sabitlerde'],
      correctIndex: 0,
      explanation: '`var` yalnızca yerel değişkenlerde derleme zamanı tür çıkarımı sağlar; tür güvenliği yine tamamen statiktir.',
    },
  },
  'java-ch3': {
    level: 'Orta',
    deepDive:
      'Java’nın nesne yönelimli mimarisi üç temel sütun üzerine oturur: `private` alanlarla kapsülleme, `extends` ile davranış ve durum paylaşımı, `interface` ile çoklu yetenek sözleşmeleri. Bir sınıf yalnızca tek bir üst sınıftan kalıtım alabilirken birden çok arayüzü `implements` ederek elmas kalıtım (diamond problem) karmaşası olmadan çok biçimlilik kazanır.',
    concepts: [
      { term: 'Kalıtım', syntax: 'class Muhendis extends Calisan', detail: 'Üst sınıfın ortak özellik ve metotlarını devralır; `super(...)` ile kurucu çağırır.' },
      { term: 'Arayüz', syntax: 'class Daire implements Olculebilir', detail: 'Sınıfa zorunlu metot sözleşmesi kazandırır; çoklu uygulanabilir.' },
      { term: 'Üzerine Yazma', syntax: '@Override public double alan()', detail: 'Üst sınıf veya arayüz metodunun doğru imzayla ezildiğini derleyicide doğrular.' },
    ],
    commonMistake: {
      wrong: 'class A extends B, C { } // Java çoklu sınıf kalıtımını desteklemez',
      right: 'class A extends B implements C, D { }',
      reason: 'Java’da bir sınıf yalnızca tek sınıftan `extends` alabilir; çoklu yetenekler arayüzlerle (`implements`) modellenir.',
    },
    miniCheck: {
      question: 'Bir Java sınıfı aynı anda kaç farklı arayüzü (`interface`) `implements` edebilir?',
      options: ['En fazla 1', 'En fazla 2', 'İstenildiği kadar birden fazla'],
      correctIndex: 2,
      explanation: 'Java tekli sınıf kalıtımı ama çoklu arayüz uygulaması (`implements A, B, C`) destekler.',
    },
  },
  'java-ch4': {
    level: 'Orta',
    deepDive:
      'Collections çerçevesi algoritma performansını veri yapısından ayırır: rastgele indeks erişiminde `ArrayList` O(1), benzersizlik denetiminde `HashSet` O(1), frekans sayımında `HashMap` O(1) ortalama süre verir. Jenerikler (`<T>`) derleme anında tür güvenliğini garanti ederek çalışma zamanı `ClassCastException` hatalarını önler.',
    concepts: [
      { term: 'Arayüzle Tanım', syntax: 'List<String> adlar = new ArrayList<>();', detail: 'Somut implementasyona bağımlılığı ortadan kaldırır.' },
      { term: 'Frekans Haritası', syntax: 'map.getOrDefault(k, 0) + 1', detail: 'Eksik anahtar kontrolünü tek satırda temiz biçimde çözer.' },
      { term: 'Yığın ve Kuyruk', syntax: 'Deque<Integer> q = new ArrayDeque<>();', detail: 'Modern, hızlı ve senkronizasyon yükü olmayan yığın/kuyruk yapısı.' },
    ],
    commonMistake: {
      wrong: 'ArrayList liste = new ArrayList(); // Ham (raw) tip',
      right: 'List<Integer> liste = new ArrayList<>();',
      reason: 'Ham tipler jenerik tür kontrolünü kapatır; yanlış tür eklendiğinde hata ancak çalışma zamanında ortaya çıkar.',
    },
    miniCheck: {
      question: 'Özel bir Java sınıfını `HashMap` anahtarı olarak kullanacaksan hangi iki metot birlikte ezilmelidir?',
      options: ['toString() ve clone()', 'equals() ve hashCode()', 'compareTo() ve finalize()'],
      correctIndex: 1,
      explanation: 'İki nesne `equals()` ile eşitse mutlaka aynı `hashCode()` değerini üretmelidir; aksi halde `HashMap` anahtarı bulamaz.',
    },
  },
  'java-ch5': {
    level: 'İleri',
    deepDive:
      'İstisna yönetimi hata yollarını ana iş mantığından ayırır. `try-with-resources` bloğu `AutoCloseable` uygulayan dosya ve veritabanı kaynaklarını hata çıksa bile otomatik kapatır. Stream API ise filtreleme, dönüştürme ve toplulaştırma adımlarını yan etkisiz bir veri hattı (pipeline) olarak ifade etmeyi sağlar.',
    concepts: [
      { term: 'Otomatik Kapatma', syntax: 'try (var r = Files.newBufferedReader(p))', detail: 'Blok bitince kaynağı hata durumunda bile kesin kapatır.' },
      { term: 'Optional Güvenliği', syntax: 'Optional<User> u = bul(id);', detail: 'Boş sonuç olasılığını tip sisteminde açıkça ifade eder.' },
      { term: 'Akış Hattı', syntax: 'list.stream().filter(...).map(...).toList()', detail: 'Orijinal listeyi bozmadan bildirimsel veri dönüşümü üretir.' },
    ],
    commonMistake: {
      wrong: 'catch (Exception e) { } // Hatayı sessizce yutmak',
      right: 'catch (IOException e) { logger.error("Okuma hatasi", e); }',
      reason: 'Boş `catch` blokları arızaları gizleyerek hata ayıklamayı neredeyse imkânsız hale getirir.',
    },
    miniCheck: {
      question: '`try-with-resources` bloğunun klasik `try-finally` yapısına göre temel üstünlüğü nedir?',
      options: ['Dosya ve akış kaynaklarını manuel close() yazmadan garantiyle kapatması', 'İstisna oluşmasını tamamen engellemesi', 'Daha az bellek kullanması'],
      correctIndex: 0,
      explanation: 'Kaynak kapanışı derleyici tarafından üretilen güvenli mekanizmayla otomatik yürütülür ve kaynak sızıntısı önlenir.',
    },
  },
  'java-ch6': {
    level: 'Temel',
    deepDive:
      'Java geliştirme akışında `.java` kaynak dosyası önce `javac` ile platformdan bağımsız `.class` bytecode dosyasına derlenir. Birden fazla sınıf ve paketten oluşan projeler dağıtım aşamasında tek bir `.jar` arşivinde paketlenir; manifest içindeki `Main-Class` bilgisi JVM’ye başlangıç noktasını gösterir.',
    concepts: [
      { term: 'Derleme', syntax: 'javac Uygulama.java', detail: 'Kaynak kodu sözdizimi/tür denetiminden geçirip `.class` üretir.' },
      { term: 'Yürütme', syntax: 'java Uygulama', detail: 'Derlenen sınıfı JVM üzerinde `main` metodundan başlatır.' },
      { term: 'JAR Paketi', syntax: 'java -jar uygulama.jar', detail: 'Tüm sınıfları ve manifesti içeren çalıştırılabilir arşivi açar.' },
    ],
    commonMistake: {
      wrong: 'java Uygulama.class // Uzantı yazılmaz',
      right: 'java Uygulama',
      reason: '`java` komutu dosya adını değil tam sınıf adını bekler; `.class` uzantısı eklendiğinde sınıf bulunamaz.',
    },
    miniCheck: {
      question: 'Java kaynak kodunu yazıp derlemek için bilgisayarda hangisinin kurulu olması gerekir?',
      options: ['Yalnızca JRE', 'JDK (Java Development Kit)', 'Yalnızca tarayıcı'],
      correctIndex: 1,
      explanation: 'JRE yalnızca derlenmiş uygulamaları çalıştırır; `javac` derleyicisi ve `jar` paketleyicisi JDK içinde yer alır.',
    },
  },

  // ==================== PYTHON ====================
  'python-ch1': {
    level: 'Temel',
    deepDive:
      'Python yorumlayıcısı kodu önce dahili bayt koduna (`.pyc`) çevirir ve CPython sanal makinesinde yürütür. Her değer aslında bir nesnedir ve değişken isimleri bu nesnelere işaret eden etiketlerdir. Güçlü dinamik tür sistemi sayesinde değişken türleri çalışma anında esnek atanırken uyumsuz tür işlemleri sessiz bozulma yerine anında `TypeError` ile durdurulur.',
    concepts: [
      { term: 'Girintileme', syntax: '4 boşluk (PEP 8)', detail: 'Süslü parantez yerine kod bloklarının sınırını belirler.' },
      { term: 'Tip İpuçları', syntax: 'def hesapla(x: int) -> float:', detail: 'Büyük projelerde IDE ve statik analiz araçlarına kesin tür bilgisi verir.' },
      { term: 'Biçimli Metin', syntax: 'f"Sonuç: {ort:.2f}"', detail: 'Değişken ve ifadeleri doğrudan metin içinde hızlı biçimlendirir.' },
    ],
    commonMistake: {
      wrong: 'sonuc = "Puan: " + 95',
      right: 'sonuc = f"Puan: {95}"',
      reason: 'Python güçlü türlüdür; `str` ile `int` değerini `+` ile otomatik birleştirmez ve `TypeError` üretir.',
    },
    miniCheck: {
      question: 'Python 3’te `10 / 2` işleminin sonucu ve türü nedir?',
      options: ['5 (int)', '5.0 (float)', '"5" (str)'],
      correctIndex: 1,
      explanation: 'Python 3’te `/` operatörü her zaman kayan noktalı (`float`) döndürür; tamsayı bölmesi için `//` kullanılır.',
    },
  },
  'python-ch2': {
    level: 'Temel',
    deepDive:
      'Python’da algoritma hızının sırrı doğru yerleşik koleksiyonu seçmektir. `list` dinamik bir dizi olduğu için sona ekleme `append` amortize O(1) ama `x in liste` araması O(n) sürer; oysa `set` ve `dict` hash tablosu kullandığından milyonlarca elemanda bile üyelik kontrolü ortalama O(1) zamanda tamamlanır.',
    concepts: [
      { term: 'List Comprehension', syntax: '[x * 2 for x in d if x > 0]', detail: 'Filtreleme ve dönüştürmeyi tek okunabilir ifadede hızla gerçekleştirir.' },
      { term: 'Dilimleme (Slicing)', syntax: 'liste[1:4] · metin[::-1]', detail: 'Başlangıç, bitiş ve adım vererek yeni alt kopya oluşturur.' },
      { term: 'Güvenli Sözlük', syntax: 'sozluk.get("anahtar", 0)', detail: 'Anahtar yoksa `KeyError` yerine varsayılan değer döndürür.' },
    ],
    commonMistake: {
      wrong: 'if aranan in buyuk_liste: # 100.000 elemanda O(n)',
      right: 'kume = set(buyuk_liste)\nif aranan in kume: # O(1)',
      reason: 'Sık üyelik sorgusu yapılan büyük verilerde `set` kullanımı algoritmayı binlerce kat hızlandırabilir.',
    },
    miniCheck: {
      question: 'Bir elemanın varlığını (`x in yapi`) ortalama O(1) sabit sürede kontrol eden Python yapıları hangileridir?',
      options: ['list ve tuple', 'dict ve set', 'str ve list'],
      correctIndex: 1,
      explanation: '`dict` ve `set` hash tablosu mimarisine sahip oldukları için anahtar/eleman araması ortalama O(1) sürer.',
    },
  },
  'python-ch3': {
    level: 'Orta',
    deepDive:
      'Python’da fonksiyon tanımlandığı anda varsayılan parametre değerleri **yalnızca bir kez** değerlendirilir; bu nedenle değiştirilebilir bir liste (`def ekle(x, liste=[])`) yazılırsa tüm çağrılar aynı listeyi paylaşır. Nesne yönelimli modellemede `@dataclass` tekrar eden kurucu kodunu ortadan kaldırırken çoklu dönüş değerleri tuple açılımıyla (`en_kucuk, en_buyuk = ...`) son derece akıcı okunur.',
    concepts: [
      { term: 'Güvenli Varsayılan', syntax: 'def ekle(x, liste=None):', detail: 'Fonksiyon içinde `liste = [] if liste is None else liste` ile izole liste kurar.' },
      { term: 'Veri Sınıfı', syntax: '@dataclass class Ders: ad: str', detail: '`__init__`, `__repr__` ve `==` metotlarını otomatik üretir.' },
      { term: 'Paralel Gezinme', syntax: 'for i, v in enumerate(liste):', detail: 'Hem indeksi hem elemanı manuel sayaç tutmadan verir.' },
    ],
    commonMistake: {
      wrong: 'def kaydet(x, depo=[]): depo.append(x); return depo',
      right: 'def kaydet(x, depo=None): depo = [] if depo is None else depo; depo.append(x); return depo',
      reason: 'Varsayılan `[]` her çağrıda sıfırlanmaz, önceki çağrılardan kalan elemanları biriktirir.',
    },
    miniCheck: {
      question: 'Python fonksiyonlarında varsayılan parametre olarak neden boş liste (`[]`) yazılmamalıdır?',
      options: ['Sözdizimi hatası verir', 'Aynı liste nesnesi tüm çağrılar arasında paylaşılarak yan etki oluşturur', 'Listeler parametre olamaz'],
      correctIndex: 1,
      explanation: 'Varsayılan değer yalnızca fonksiyon tanımlanırken bir kez oluşturulduğu için her çağrıda aynı listeye ekleme yapılır.',
    },
  },
  'python-ch4': {
    level: 'Orta',
    deepDive:
      'Python’da "İzin istemek yerine af dilemek daha kolaydır" (EAFP) yaklaşımı yaygındır: önce işlemi dene, beklenen istisna (`ValueError`, `FileNotFoundError`) çıkarsa kontrollü yakala. Bağlam yöneticileri (`with`) arka planda `__enter__` ve `__exit__` protokolünü çalıştırarak dosya, soket veya veritabanı bağlantılarının sızıntısız kapanmasını kesinleştirir.',
    concepts: [
      { term: 'Spesifik Yakalama', syntax: 'except ValueError as e:', detail: 'Yalnızca öngörülen hata türünü yakalar, beklenmedik bug’ları gizlemez.' },
      { term: 'Bağlam Yöneticisi', syntax: 'with open(yol, encoding="utf-8") as f:', detail: 'Hata olsa bile dosya kaynağını blok bitiminde otomatik kapatır.' },
      { term: 'Standart Modüller', syntax: 'from collections import Counter', detail: 'Frekans sayımı, kuyruk ve kombinasyon problemlerini hızlı çözer.' },
    ],
    commonMistake: {
      wrong: 'try: ... except: pass',
      right: 'try: ... except ValueError: return None',
      reason: 'Çıplak `except:` klavye kesmelerini ve yazım hatalarını bile yakalayıp gizler.',
    },
    miniCheck: {
      question: 'Python’da `with open("veri.txt", encoding="utf-8") as f:` kullanmanın en önemli yararı nedir?',
      options: ['Dosyayı daha hızlı sıkıştırır', 'Hata oluşsa bile bloğun sonunda dosyayı otomatik kapatır', 'Dosyayı otomatik şifreler'],
      correctIndex: 1,
      explanation: '`with` bağlam yöneticisi dosya tanıtıcısının her senaryoda güvenle kapanmasını garanti eder.',
    },
  },
  'python-ch5': {
    level: 'İleri',
    deepDive:
      'Büyük veri mühendisliğinde tüm veriyi tek seferde listeye almak belleği doldurabilir. `yield` kullanan üreteç fonksiyonları tembel değerlendirme (lazy evaluation) ile her seferinde yalnızca bir sonraki öğeyi hesaplar. Proje kalitesini korumak için sanal ortamlar (`venv`) ve otomatik birim testleri (`pytest`) profesyonel Python iş akışının ayrılmaz parçasıdır.',
    concepts: [
      { term: 'Üreteç Fonksiyon', syntax: 'def uret(n): yield i', detail: 'Değerleri tek tek üreterek RAM kullanımını O(1) düzeyinde tutar.' },
      { term: 'Üreteç İfadesi', syntax: 'sum(x * x for x in range(10**6))', detail: 'Ara liste oluşturmadan milyonlarca öğeyi anında toplar.' },
      { term: 'Sanal Ortam', syntax: 'python -m venv .venv', detail: 'Her projenin paket sürümlerini birbirinden tamamen izole eder.' },
    ],
    commonMistake: {
      wrong: 'toplam = sum([x * x for x in range(10_000_000)])',
      right: 'toplam = sum(x * x for x in range(10_000_000))',
      reason: 'Köşeli parantez önce 10 milyon elemanlı koca bir liste oluşturur; üreteç ifadesi sıfır ara liste belleğiyle aynı sonucu verir.',
    },
    miniCheck: {
      question: '`yield` anahtar kelimesi içeren bir Python fonksiyonu çağrıldığında ne döndürür?',
      options: ['Tüm sonuçları içeren bir liste', 'Değerleri istendikçe üreten bir generator (üreteç) nesnesi', 'Sadece ilk değeri'],
      correctIndex: 1,
      explanation: 'Üreteç nesnesi `next()` veya `for` ile ilerletildikçe bir sonraki `yield` noktasına kadar çalışır.',
    },
  },
  'python-ch6': {
    level: 'Temel',
    deepDive:
      'Kullanıcı etkileşimli programlarda `input()` klavyeden okunan her veriyi `str` olarak verir; `int()` veya `float()` dönüşümü yapılmadan `"5" + "3"` yazılırsa `8` değil `"53"` birleştirmesi gerçekleşir. İşlem önceliğinde parantez `()`, üs alma `**`, çarpma/bölme/mod `* / // %` ve toplama/çıkarma `+ -` sırasını bilmek hesaplama hatalarını önler.',
    concepts: [
      { term: 'Girdi Dönüşümü', syntax: 'yas = int(input("Yaş: "))', detail: 'Metin girdisini matematiksel işlem yapılabilir tamsayıya çevirir.' },
      { term: 'Tamsayı Bölme & Mod', syntax: '17 // 5 == 3 · 17 % 5 == 2', detail: 'Bölümün tam kısmını ve kalanını ayrı ayrı elde eder.' },
      { term: 'Doğruluk (Truthiness)', syntax: 'bool(0) == False · bool("0") == True', detail: 'Boş olmayan tüm metinler içerik ne olursa olsun `True` değerlendirilir.' },
    ],
    commonMistake: {
      wrong: 'sayi = input("Sayı: "); print(sayi + 10)',
      right: 'sayi = int(input("Sayı: ")); print(sayi + 10)',
      reason: '`input()` her zaman `str` döndürdüğü için `int()` dönüşümü olmadan tamsayıyla toplanamaz.',
    },
    miniCheck: {
      question: 'Python’da `bool("False")` ifadesinin sonucu nedir?',
      options: ['False', 'True', 'Hata verir'],
      correctIndex: 1,
      explanation: '`"False"` boş olmayan 5 karakterli bir metin olduğu için Python’da `True` olarak değerlendirilir.',
    },
  },
  'python-ch7': {
    level: 'Temel',
    deepDive:
      '`range(baslangic, bitis, adim)` bellek dostu bir aralık nesnesidir; bitiş değerini dahil etmemesi (yarı-açık aralık `[baslangic, bitis)`) 0-tabanlı indekslemeyle birebir uyumludur. Metin işleme metotları (`strip`, `split`, `join`, `replace`) orijinal metni değiştirmez, yeni bir metin döndürür; bu nedenle sonucu yeni bir değişkene atamak gerekir.',
    concepts: [
      { term: 'Adımlı Aralık', syntax: 'range(0, 10, 2) -> 0, 2, 4, 6, 8', detail: 'Üst sınırı hariç tutarak belirlenen artışla sayar.' },
      { term: 'Metin Parçalama', syntax: '"a,b,c".split(",")', detail: 'Ayırıcıya göre metni listeye böler; tersi `",".join(liste)` olur.' },
      { term: 'Standart Modüller', syntax: 'import math, random', detail: '`math.sqrt`, `math.ceil` ve `random.randint(1, 10)` araçlarını sunar.' },
    ],
    commonMistake: {
      wrong: 'ad = "  elif  "; ad.strip(); print(ad)',
      right: 'ad = "  elif  ".strip(); print(ad)',
      reason: 'Stringler değişmezdir; `ad.strip()` yeni temizlenmiş metni döndürür, atama yapılmazsa `ad` eski boşluklu halinde kalır.',
    },
    miniCheck: {
      question: '`for i in range(1, 5):` döngüsü hangi değerleri üretir?',
      options: ['1, 2, 3, 4', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4'],
      correctIndex: 0,
      explanation: '`range(1, 5)` 1’den başlar ve bitiş değeri olan 5 hariç tutulduğu için 4’te durur.',
    },
  },

  // ==================== JAVASCRIPT ====================
  'js-ch1': {
    level: 'Temel',
    deepDive:
      'JavaScript motorları (V8 gibi) dinamik kodu JIT derleyicisiyle hızlandırır ancak gevşek tür dönüşümü (coercion) kuralları dikkatsiz kodlarda gizli hatalar doğurabilir (`"" == 0` -> `true`). Modern ES6+ projelerinde yalnızca blok kapsamlı `const` / `let` ve katı karşılaştırma `===` kullanmak bu risklerin tamamını ortadan kaldırır.',
    concepts: [
      { term: 'Blok Kapsamı', syntax: 'const PI = 3.14; let sayac = 0;', detail: '`var`’ın aksine yalnızca tanımlandığı `{ ... }` bloğu içinde yaşar.' },
      { term: 'Sıkı Eşitlik', syntax: 'a === b && a !== c', detail: 'Örtülü dönüşüm yapmadan hem değerin hem türün eşitliğini sınar.' },
      { term: 'Şablon Metin', syntax: '`${ad}: ${puan}`', detail: 'Çok satırlı metin ve gömülü ifade desteği sunar.' },
    ],
    commonMistake: {
      wrong: 'if ("0" == false) { ... } // true döner!',
      right: 'if ("0" === false) { ... } // false döner',
      reason: '`==` iki tarafı sayıya çevirerek beklenmedik eşleşmeler üretir; her zaman `===` kullanılmalıdır.',
    },
    miniCheck: {
      question: '`const liste = [1, 2]; liste.push(3);` kodu JavaScript’te nasıl davranır?',
      options: ['Hata verir çünkü const değişmez', 'Başarıyla çalışır ve liste [1, 2, 3] olur', 'Yeni bir dizi oluşturur'],
      correctIndex: 1,
      explanation: '`const` değişkenin başka bir referansa yeniden atanmasını engeller; dizi veya nesnenin iç içeriği değiştirilebilir.',
    },
  },
  'js-ch2': {
    level: 'Orta',
    deepDive:
      'Closure (kapanış), bir iç fonksiyonun dış fonksiyon tamamlandıktan sonra bile dış kapsamdaki değişkenlere erişebilmesidir; özel sayaçlar, önbellekleme (memoization) ve React hook’ları bu mekanizmayla çalışır. Dizi metotlarında `.sort()`’un varsayılan olarak elemanları metne çevirdiğini unutmamak en kritik JS mühendislik reflekslerinden biridir.',
    concepts: [
      { term: 'Dönüşüm Hattı', syntax: 'dizi.filter(...).map(...)', detail: 'Orijinal diziyi bozmadan yeni filtrelenmiş/dönüştürülmüş dizi üretir.' },
      { term: 'Sayısal Sıralama', syntax: '[...dizi].sort((a, b) => a - b)', detail: 'Kopya üzerinde gerçek sayısal artan sıralama yapar.' },
      { term: 'Kapanış (Closure)', syntax: 'function sayac() { let n=0; return () => ++n; }', detail: 'İç durumu dış erişimden koruyarak kapsülleme sağlar.' },
    ],
    commonMistake: {
      wrong: '[100, 9, 25].sort() // [100, 25, 9] üretir!',
      right: '[100, 9, 25].sort((a, b) => a - b)',
      reason: 'Karşılaştırıcı verilmezse `.sort()` elemanları UTF-16 metin sırasına göre dizer.',
    },
    miniCheck: {
      question: 'JavaScript’te `[10, 2, 30].sort()` ifadesi hangi sonucu verir?',
      options: ['[2, 10, 30]', '[10, 2, 30]', '[30, 10, 2]'],
      correctIndex: 1,
      explanation: 'Alfabetik sıralamada `"10"` karakteri `"2"`’den önce gelir; sayısal sıralama için `(a, b) => a - b` şarttır.',
    },
  },
  'js-ch3': {
    level: 'Orta',
    deepDive:
      'Destructuring ve nullish operatörleri (`?.`, `??`) derin JSON yanıtlarını çözerken satırlarca `if (a && a.b && a.b.c)` yazma ihtiyacını bitirir. `??` operatörünün `||`’dan farkı yalnızca `null` ve `undefined` durumlarında varsayılanı seçmesi, yani `0`, `false` ve `""` gibi geçerli değerleri korumasıdır.',
    concepts: [
      { term: 'Nullish Coalescing', syntax: 'puan ?? 100', detail: 'Sadece `null`/`undefined` ise `100` döner; `0` değerini korur.' },
      { term: 'Opsiyonel Zincir', syntax: 'ogr?.bolum?.ad', detail: 'Ara özellik eksikse hata fırlatmak yerine `undefined` döner.' },
      { term: 'Benzersiz Küme', syntax: '[...new Set(dizi)]', detail: 'Tekrarlanan değerleri O(n) sürede temizler.' },
    ],
    commonMistake: {
      wrong: 'const skor = kullanici.skor || 50; // skor=0 ise 50 olur!',
      right: 'const skor = kullanici.skor ?? 50;',
      reason: '`||` tüm falsy değerleri (`0`, `""`, `false`) ezer; sayısal `0` geçerli bir değer olduğunda `??` kullanılmalıdır.',
    },
    miniCheck: {
      question: '`const x = 0 ?? 10;` ifadesinde `x`’in değeri ne olur?',
      options: ['0', '10', 'undefined'],
      correctIndex: 0,
      explanation: '`??` yalnızca `null` ve `undefined` için sağ tarafı seçer; `0` geçerli bir değer olduğu için korunur.',
    },
  },
  'js-ch4': {
    level: 'İleri',
    deepDive:
      'Event Loop (Olay Döngüsü), çağrı yığını (Call Stack) boşaldığında önce Mikro Görev Kuyruğu’ndaki (`Promise.then`, `await` devamları) işleri, ardından Makro Görev Kuyruğu’ndaki (`setTimeout`, UI olayları) işleri sıraya alır. Bağımsız API isteklerini ardışık `await` ile beklemek yerine `Promise.all` ile paralel yürütmek toplam gecikmeyi dramatik biçimde azaltır.',
    concepts: [
      { term: 'Paralel İstek', syntax: 'await Promise.all([a(), b()])', detail: 'Bağımsız asenkron görevleri aynı anda çalıştırıp birlikte bekler.' },
      { term: 'HTTP Denetimi', syntax: 'if (!res.ok) throw new Error(...)', detail: '`fetch` 404/500 yanıtlarında hata fırlatmadığı için zorunlu kontroldür.' },
      { term: 'Hata Yönetimi', syntax: 'try { await ... } catch (e) { ... }', detail: 'Reddedilen (rejected) Promise’leri senkron görünümle yakalar.' },
    ],
    commonMistake: {
      wrong: 'const a = await fetchA(); const b = await fetchB(); // Gereksiz sıralı bekleme',
      right: 'const [a, b] = await Promise.all([fetchA(), fetchB()]);',
      reason: 'Birbirine bağlı olmayan iki ağ isteğini sırayla beklemek toplam süreyi ikiye katlar.',
    },
    miniCheck: {
      question: 'JavaScript Event Loop’ta `Promise.resolve().then(...)` ile `setTimeout(..., 0)` aynı anda kuyruğa girerse hangisi önce çalışır?',
      options: ['setTimeout', 'Promise.then (Mikro görev)', 'Rastgele biri'],
      correctIndex: 1,
      explanation: 'Mikro görev kuyruğu (Promise) her zaman makro görev kuyruğundan (`setTimeout`) önce boşaltılır.',
    },
  },
  'js-ch5': {
    level: 'İleri',
    deepDive:
      'ES Modülleri (`import`/`export`) statik analiz edilebilir olduğu için Vite gibi paketleyiciler kullanılmayan kodları (tree-shaking) üretim çıktısından otomatik çıkarır. İstemci güvenliğinde kullanıcı girdilerinin asla ham HTML olarak enjekte edilmemesi ve değişmez veri güncellemeleri (immutability) modern frontend mimarisinin temel kurallarıdır.',
    concepts: [
      { term: 'ES Modül', syntax: 'export function hesapla() {}', detail: 'Kod tabanını kapsüllü ve yeniden kullanılabilir dosyalara böler.' },
      { term: 'XSS Koruması', syntax: 'el.textContent = girdi;', detail: 'Kullanıcı metnini HTML olarak yorumlamadan güvenle ekrana yazar.' },
      { term: 'İptal Kontrolü', syntax: 'new AbortController()', detail: 'Sayfa değiştiğinde eski ağ isteklerini temiz biçimde iptal eder.' },
    ],
    commonMistake: {
      wrong: 'kutu.innerHTML = kullaniciMetni;',
      right: 'kutu.textContent = kullaniciMetni;',
      reason: '`innerHTML` kullanıcı girdisindeki `<script>` veya zararlı HTML etiketlerini çalıştırarak XSS açığı oluşturur.',
    },
    miniCheck: {
      question: 'Kullanıcıdan alınan metni tarayıcı DOM elemanına güvenli biçimde yazdırmak için hangi özellik kullanılmalıdır?',
      options: ['innerHTML', 'textContent', 'outerHTML'],
      correctIndex: 1,
      explanation: '`textContent` gelen metni düz karakter olarak işler ve HTML/JavaScript enjeksiyonunu önler.',
    },
  },

  // ==================== PHP ====================
  'php-ch1': {
    level: 'Temel',
    deepDive:
      'İstemci-sunucu mimarisinde tarayıcı (istemci) yalnızca HTML, CSS ve JavaScript görür; PHP kaynak kodları sunucuda yorumlanarak çıktısı istemciye iletilir. Bu sayede iş mantığı ve veritabanı bağlantıları kullanıcıdan gizli kalır. Dosyanın başına `declare(strict_types=1);` eklemek ise skaler türlerde sessiz dönüşümleri engelleyerek güvenilirliği artırır.',
    concepts: [
      { term: 'Değişken ve Sabit', syntax: '$ad = "Zehra"; const PI = 3.14;', detail: 'Değişkenler `$` ile başlar ve harf duyarlıdır; sabitlerde `$` kullanılmaz.' },
      { term: 'Yorum Satırları', syntax: '// tek satir  |  # alternatif  |  /* cok satir */', detail: 'Kodun nedenini açıklar, çalışma zamanında tamamen yok sayılır.' },
      { term: 'Metin Birleştirme', syntax: '$tam = $ad . " " . $soyad;', detail: 'PHP’de metinler `+` değil nokta (`.`) operatörüyle birleştirilir.' },
    ],
    commonMistake: {
      wrong: 'echo "10" + "20"; // 30 (toplama yapar, birleştirmez!)',
      right: 'echo "10" . "20"; // "1020"',
      reason: 'PHP’de `+` her zaman aritmetik toplama yapar ve metinleri sayıya çevirir; metin birleştirme `.` ile yapılır.',
    },
    miniCheck: {
      question: 'PHP kodları web mimarisinde nerede çalışır?',
      options: ['Yalnızca kullanıcının tarayıcısında', 'Web sunucusunda çalışır, tarayıcıya yalnızca üretilen çıktı gider', 'Yalnızca CSS dosyası içinde'],
      correctIndex: 1,
      explanation: 'PHP sunucu taraflı (server-side) bir dildir; tarayıcı kaynak PHP kodunu değil yalnızca sunucunun ürettiği HTML/JSON çıktısını alır.',
    },
  },
  'php-ch6': {
    level: 'Temel',
    deepDive:
      'PHP’de karar yapıları ve döngüler algoritmanın akışını yönetir. En kritik nokta gevşek (`==`) ile sıkı (`===`) eşitlik farkıdır: gevşek eşitlik otomatik tür dönüşümü (type juggling) yaptığı için `0 == "merhaba"` veya `"0" == false` gibi tuzaklar doğurabilir. Modern PHP’de daima `===` ve `!==` kullanılır.',
    concepts: [
      { term: 'Sıkı Karşılaştırma', syntax: 'if ($rol === "admin" && $aktif === true)', detail: 'Hem değerin hem veri türünün birebir eşleşmesini şart koşar.' },
      { term: 'Null Birleştirme', syntax: '$sayfa = $_GET["sayfa"] ?? 1;', detail: 'Anahtar tanımlı değilse veya `null` ise varsayılan değeri güvenle atar.' },
      { term: 'Döngü Yapıları', syntax: 'for ($i = 0; $i < $n; $i++) / foreach ($d as $x)', detail: 'Sayaçlı tekrarlar için `for`, dizi gezintileri için `foreach` kullanılır.' },
    ],
    commonMistake: {
      wrong: 'if ("0" == false) { /* true olur ve beklenmedik dala girer! */ }',
      right: 'if ($girdi === false) { /* yalnızca gerçek false değeri eşleşir */ }',
      reason: 'Gevşek `==` operatörü `"0"` metnini `false` ile eşit sayar; sıkı `===` bu belirsizliği tamamen ortadan kaldırır.',
    },
    miniCheck: {
      question: 'PHP’de hem değerin hem de veri türünün eşit olduğunu kontrol eden operatör hangisidir?',
      options: ['==', '===', '='],
      correctIndex: 1,
      explanation: '`===` (sıkı eşitlik) örtülü tür dönüşümü yapmadan hem türü hem değeri kontrol eder.',
    },
  },
  'php-ch2': {
    level: 'Temel',
    deepDive:
      'PHP dizileri arka planda sıralı hash tablosu (ordered hash map) olarak uygulanır; yani hem indeksli liste hem anahtar-değer sözlüğü gibi çalışır ve ekleme sırasını korur. Çok baytlı UTF-8 Türkçe karakterler (`ğ`, `ş`, `ü`, `İ`) için standart `strlen` bayt sayısını döndürürken `mb_strlen` gerçek karakter sayısını verir.',
    concepts: [
      { term: 'Anahtarlı Gezinme', syntax: 'foreach ($dizi as $k => $v)', detail: 'İlişkisel dizilerde hem anahtara hem değere temiz erişim sunar.' },
      { term: 'Null Coalescing', syntax: '$not = $puanlar["Fizik"] ?? 0;', detail: 'Anahtar yoksa uyarı üretmeden varsayılan değer döndürür.' },
      { term: 'UTF-8 Metin', syntax: 'mb_strlen("Mühendis", "UTF-8")', detail: 'Türkçe karakterleri 2 bayt yerine 1 karakter olarak doğru sayar.' },
    ],
    commonMistake: {
      wrong: 'strlen("şeker") // 6 döner (ş = 2 bayt)',
      right: 'mb_strlen("şeker", "UTF-8") // 5 döner',
      reason: 'UTF-8 kodlamasında Türkçe karakterler 2 bayt kaplar; metin uzunluğu ve kesme işlemlerinde `mb_*` fonksiyonları kullanılmalıdır.',
    },
    miniCheck: {
      question: 'Türkçe karakter içeren bir metnin gerçek karakter sayısını PHP’de hangi fonksiyon doğru verir?',
      options: ['strlen()', 'mb_strlen()', 'count()'],
      correctIndex: 1,
      explanation: '`mb_strlen()` çok baytlı (multi-byte) UTF-8 karakterleri doğru sayar.',
    },
  },
  'php-ch8': {
    level: 'Temel',
    deepDive:
      'Fonksiyonlar büyük PHP sayfalarını küçük, test edilebilir parçalara böler. Varsayılan olarak parametreler değerle (kopya olarak) aktarılır; orijinal değişkenin doğrudan güncellenmesi için `&$degisken` (referansla aktarım) kullanılır. HTML şablonlarında `require_once` ile ortak parçaları ayırmak ve çıktıyı `<?= htmlspecialchars(...) ?>` ile basmak hem okunabilirliği hem güvenliği artırır.',
    concepts: [
      { term: 'Varsayılan Parametre', syntax: 'function kdv(float $fiyat, float $oran = 0.2): float', detail: 'İkinci argüman verilmezse belirlenen varsayılan değer devreye girer.' },
      { term: 'Referansla Aktarım', syntax: 'function artir(int &$sayi): void { $sayi++; }', detail: 'Kopya yerine çağrılan yerdeki orijinal değişkeni günceller.' },
      { term: 'HTML–PHP Şablonu', syntax: '<h1><?= htmlspecialchars($baslik) ?></h1>', detail: 'Hesaplamayı üstte tutup HTML içinde kısa ve güvenli çıktı üretir.' },
    ],
    commonMistake: {
      wrong: 'function selam($unvan = "Mühendis", $ad) { ... } // Varsayılan parametre solda!',
      right: 'function selam(string $ad, string $unvan = "Mühendis"): string { ... }',
      reason: 'Zorunlu parametreler her zaman solda, varsayılan değerli isteğe bağlı parametreler en sağda yer almalıdır.',
    },
    miniCheck: {
      question: 'Bir PHP fonksiyonu içinde dışarıdaki değişkenin kopyasını değil kendisini değiştirmek için parametre başına hangi sembol konur?',
      options: ['$', '&', '@'],
      correctIndex: 1,
      explanation: '`&` işareti parametrenin değerle değil referansla (bellek adresiyle) aktarılmasını sağlar.',
    },
  },
  'php-ch7': {
    level: 'Temel',
    deepDive:
      'HTML formları `action` niteliğiyle hedef PHP dosyasını, `method` niteliğiyle taşıma yöntemini (`GET` / `POST`) belirler. PHP sunucusu `isset()` ve `empty()` ile gelen alanları doğrular, `$_SESSION` ile kullanıcı oturumunu sunucuda saklar, dosya yüklemelerinde `$_FILES` dizisini ve kalıcı metin kayıtlarında `file_put_contents()` / `fopen()` akışlarını kullanır.',
    concepts: [
      { term: 'Form Denetimi', syntax: 'if (isset($_POST["ad"]) && !empty(trim($_POST["ad"])))', detail: 'Alan gönderilmiş ve boş değilse güvenle işleme alır.' },
      { term: 'Oturum ve Çerez', syntax: 'session_start(); $_SESSION["uye"] = $ad;', detail: 'Sayfalar arası geçişte giriş yapan kullanıcıyı sunucuda hatırlar.' },
      { term: 'Dosya İşlemleri', syntax: 'file_put_contents("kayit.txt", $satir, FILE_APPEND);', detail: 'Sunucu üzerindeki dosyaya güvenli ekleme veya `$_FILES` ile yükleme yapar.' },
    ],
    commonMistake: {
      wrong: 'echo $_POST["ad"]; // Temizlemeden ve varlığını kontrol etmeden yazdırmak',
      right: 'echo htmlspecialchars(trim($_POST["ad"] ?? ""), ENT_QUOTES, "UTF-8");',
      reason: 'Doğrudan `$_POST` yazdırmak hem boş anahtar uyarısına hem de zararlı HTML/script (XSS) saldırısına yol açar.',
    },
    miniCheck: {
      question: 'Kullanıcı parolası gönderen bir giriş formunda hangi HTTP yöntemi kullanılmalıdır?',
      options: ['GET (adres çubuğunda görünür)', 'POST (istek gövdesinde gizli gider)', 'COOKIE'],
      correctIndex: 1,
      explanation: 'GET verileri tarayıcı adres çubuğuna ve geçmişine yazılır; parola ve hassas form verileri her zaman POST ile gönderilmelidir.',
    },
  },
  'php-ch3': {
    level: 'Orta',
    deepDive:
      'Sınıf ve nesne mimarisinde `$this` o anki nesne örneğini işaret eder; `public`, `protected` ve `private` erişim belirleyicileri kapsüllemeyi (encapsulation) kurar, `extends` ise alt sınıfların üst sınıf davranışlarını devralmasını sağlar. Modern PHP 8.1+ sürümleri Constructor Property Promotion, `readonly` ve sıkı `match` ile bu nesne yönelimli kodu daha temiz hale getirir.',
    concepts: [
      { term: 'Nesne ve $this', syntax: '$m = new Muhendis("Ayse", "Yazilim"); $this->ad', detail: 'Sınıftan yeni nesne üretir ve sınıf içinden kendi alanlarına erişir.' },
      { term: 'Erişim ve Kalıtım', syntax: 'public / protected / private · class Alt extends Ust', detail: 'İç veriyi gizler ve ortak özellikleri üst sınıftan miras alır.' },
      { term: 'Match İfadesi', syntax: '$r = match ($kod) { 200 => "OK", default => "Hata" };', detail: 'Sıkı `===` karşılaştırması yapar ve `break` gerektirmeden değer döndürür.' },
    ],
    commonMistake: {
      wrong: 'public function tanit() { return $ad; } // $this-> unutulmuş!',
      right: 'public function tanit(): string { return $this->ad; }',
      reason: 'Sınıf içindeki metotlarda nesnenin kendi özelliğine erişmek için `$this->` öneki zorunludur; aksi halde tanımsız yerel değişken aranır.',
    },
    miniCheck: {
      question: 'Bir PHP sınıfının kendi özelliğine metot içinden erişmek için hangi ifade kullanılır?',
      options: ['self.ad', '$this->ad', 'this::ad'],
      correctIndex: 1,
      explanation: 'PHP’de mevcut nesnenin özelliklerine ve metotlarına ok operatörüyle `$this->ozellik` şeklinde erişilir.',
    },
  },
  'php-ch4': {
    level: 'Orta',
    deepDive:
      'Sunucu taraflı web güvenliği üç katmanda sağlanır: girdi doğrulama (`filter_var`), veritabanı sorgularında PDO Prepared Statements ile komut-veri ayrımı ve HTML çıktısında `htmlspecialchars` kaçışlaması. Parolalar ise yavaş ve tuzlu (salted) `password_hash` (bcrypt/Argon2) ile saklanır.',
    concepts: [
      { term: 'Prepared Statement', syntax: '$stmt = $pdo->prepare("SELECT * FROM u WHERE id = ?");', detail: 'SQL komutunu kullanıcı verisinden tamamen ayırarak SQL Injection’ı önler.' },
      { term: 'Girdi Doğrulama', syntax: 'filter_var($girdi, FILTER_VALIDATE_INT)', detail: 'Tam geçerli tamsayı değilse `false` döndürür.' },
      { term: 'XSS Kaçışlama', syntax: 'htmlspecialchars($metin, ENT_QUOTES, "UTF-8")', detail: 'HTML özel karakterlerini zararsız varlıklara dönüştürür.' },
    ],
    commonMistake: {
      wrong: '$pdo->query("SELECT * FROM users WHERE id = " . $_GET["id"]);',
      right: '$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?"); $stmt->execute([$_GET["id"]]);',
      reason: 'Kullanıcı girdisini SQL metnine doğrudan eklemek SQL Injection saldırısına doğrudan zemin hazırlar.',
    },
    miniCheck: {
      question: 'PHP’de veritabanı sorgularında SQL Injection saldırısını kesin olarak önleyen yöntem nedir?',
      options: ['Metni büyük harfe çevirmek', 'PDO Prepared Statements (parametreli sorgular)', 'MD5 kullanmak'],
      correctIndex: 1,
      explanation: 'Parametreli sorgularda veritabanı motoru sorgu planını önce derler, parametreleri asla SQL komutu olarak yorumlamaz.',
    },
  },
  'php-ch5': {
    level: 'İleri',
    deepDive:
      'PSR-4 otomatik yükleme standardı dosya yapısını ad alanlarıyla (`App\\Services\\NotServisi` -> `src/Services/NotServisi.php`) birebir eşleyerek büyük projeleri düzenli tutar. Temiz bir REST API tasarımında doğru HTTP durum kodları, tek biçimli JSON yanıt yapısı ve gizli anahtarların `.env` ortam değişkenlerinden okunması temel mühendislik standartlarıdır.',
    concepts: [
      { term: 'PSR-4 Ad Alanı', syntax: 'namespace App\\Services;', detail: 'Composer otomatik yükleyiciyle dosya çakışmalarını engeller.' },
      { term: 'JSON Güvenliği', syntax: 'json_encode($veri, JSON_THROW_ON_ERROR)', detail: 'Kodlama hatasında sessiz `false` yerine yakalanabilir istisna üretir.' },
      { term: 'Ortam Değişkeni', syntax: 'getenv("DB_HOST")', detail: 'Gizli bağlantı bilgilerini kaynak kodun dışında tutar.' },
    ],
    commonMistake: {
      wrong: 'ini_set("display_errors", "1"); // Üretim sunucusunda açık bırakmak',
      right: 'ini_set("display_errors", "0"); ini_set("log_errors", "1");',
      reason: 'Üretimde ekrana hata basmak dosya yolları ve veritabanı ayrıntılarını saldırganlara sızdırır.',
    },
    miniCheck: {
      question: 'Modern PHP projelerinde sınıfları manuel `require` yazmadan otomatik yükleyen standart hangisidir?',
      options: ['PSR-4 (Composer Autoload)', 'HTML5', 'FTP'],
      correctIndex: 0,
      explanation: 'PSR-4 ad alanlarını klasör yollarıyla eşleyerek sınıfların ihtiyaç anında otomatik yüklenmesini sağlar.',
    },
  },

  // ==================== SQL ====================
  'sql-ch6': {
    level: 'Temel',
    deepDive:
      'Veritabanı tasarımı kod yazmadan önce varlık-ilişki (ER) diyagramıyla başlar: her varlık bir tabloya, her nitelik bir sütuna dönüşür. Bire-Bir (1:1), Bire-Çok (1:N) ve köprü tablo gerektiren Çok-Çok (M:N) ilişkiler, Birincil Anahtar (`PRIMARY KEY`) ve Yabancı Anahtar (`FOREIGN KEY`) kısıtlamalarıyla tutarlı hale getirilir. Yapılandırılmış ilişkisel veride RDBMS (PostgreSQL, MySQL, SQL Server), şemasız esnek yapılarda NoSQL tercih edilir.',
    concepts: [
      { term: 'Birincil Anahtar', syntax: 'id INTEGER PRIMARY KEY', detail: 'Her satırı benzersiz tanımlar; boş (`NULL`) veya tekrarlı olamaz.' },
      { term: 'Yabancı Anahtar', syntax: 'bolum_id INTEGER REFERENCES bolumler(id)', detail: 'İki tablo arasında bütünlüğü koruyan ilişki bağlantısı kurar.' },
      { term: 'İlişki Türleri', syntax: '1:1 · 1:N · M:N (köprü tablo)', detail: 'Varlıklar arasındaki sayısal bağlantı kurallarını belirler.' },
    ],
    commonMistake: {
      wrong: 'bolum_id INTEGER -- REFERENCES (Foreign Key) tanımlamadan ilişki kurmak',
      right: 'bolum_id INTEGER REFERENCES bolumler(id)',
      reason: 'Yabancı anahtar kısıtlaması olmazsa var olmayan bir bölüm numarasına (örneğin `9999`) sahip sahipsiz kayıtlar oluşur.',
    },
    miniCheck: {
      question: 'Bir öğrencinin birden çok ders alabildiği ve bir derse birden çok öğrencinin kaydolabildiği ilişki türü nedir?',
      options: ['Bire-Bir (1:1)', 'Bire-Çok (1:N)', 'Çok-Çok (M:N — ara bağlantı tablosu gerekir)'],
      correctIndex: 2,
      explanation: 'İki tarafın da birbirinden birden fazla kayda bağlandığı durumlar M:N (Çok-Çok) ilişkidir ve araya bir köprü tablo kurularak çözülür.',
    },
  },
  'sql-ch7': {
    level: 'Temel',
    deepDive:
      'SQL iki temel görev kümesine ayrılır: DDL (`CREATE`, `ALTER`, `DROP`) veritabanı şemasını ve tablo yapısını belirlerken, DML (`INSERT`, `UPDATE`, `DELETE`, `SELECT`) tablo içindeki gerçek kayıtlar üzerinde işlem yapar. Özellikle `UPDATE` ve `DELETE` komutlarında `WHERE` koşulu veritabanı güvenliği açısından kritik önem taşır.',
    concepts: [
      { term: 'DDL (Yapı)', syntax: 'CREATE TABLE / ALTER TABLE / DROP TABLE', detail: 'Tablo, sütun ve kısıtlama iskeletini oluşturur veya değiştirir.' },
      { term: 'DML (Ekleme)', syntax: 'INSERT INTO tablo (ad, puan) VALUES (\'Ada\', 95);', detail: 'Tabloya belirtilen sütun sırasıyla yeni satır ekler.' },
      { term: 'DML (Güncelle/Sil)', syntax: 'UPDATE tablo SET puan = 98 WHERE id = 1;', detail: 'Yalnızca `WHERE` şartına uyan hedef satırları günceller veya siler.' },
    ],
    commonMistake: {
      wrong: 'UPDATE ogrenciler SET puan = 100; -- WHERE koşulu unutulmuş!',
      right: 'UPDATE ogrenciler SET puan = 100 WHERE id = 101;',
      reason: '`WHERE` olmadan çalıştırılan `UPDATE` veya `DELETE` tablodaki TÜM satırları kalıcı olarak değiştirir ya da siler.',
    },
    miniCheck: {
      question: 'Mevcut bir tabloya yeni bir sütun eklemek için hangi DDL komutu kullanılır?',
      options: ['INSERT INTO', 'ALTER TABLE', 'UPDATE'],
      correctIndex: 1,
      explanation: 'Tablonun yapısını değiştirmek (sütun eklemek/düzenlemek) bir DDL işlemidir ve `ALTER TABLE` ile yapılır.',
    },
  },
  'sql-ch1': {
    level: 'Temel',
    deepDive:
      'SQL bildirimsel bir dildir: döngü yazmaz, hangi veriyi istediğini tanımlarsın; sorgu planlayıcı (Query Optimizer) istatistiklere bakarak en hızlı tarama stratejisini seçer. Sorgunun mantıksal yürütme sırası yazım sırasından farklıdır: önce `FROM`, sonra `WHERE` (`BETWEEN`, `IN`, `LIKE`, `IS NULL`), sonra `SELECT` / `DISTINCT`, en son `ORDER BY` ve `LIMIT` uygulanır.',
    concepts: [
      { term: 'Kalıp ve Aralık', syntax: "WHERE puan BETWEEN 80 AND 100 AND ad LIKE 'Z%'", detail: 'Aralık ve joker karakterli (`%`, `_`) metin filtrelemesi yapar.' },
      { term: 'Liste ve Tekilleştirme', syntax: "SELECT DISTINCT bolum FROM ogr WHERE bolum IN ('C', 'SQL')", detail: 'Tekrarları kaldırır ve birden çok değerle eşleştirir.' },
      { term: 'NULL Denetimi', syntax: 'WHERE puan IS NOT NULL ORDER BY puan DESC LIMIT 5', detail: '`NULL` bilinmezliktir; `=` ile değil `IS NULL` / `IS NOT NULL` ile sınanır.' },
    ],
    commonMistake: {
      wrong: 'SELECT * FROM ogrenciler WHERE telefon = NULL;',
      right: 'SELECT ad, bolum FROM ogrenciler WHERE telefon IS NULL;',
      reason: 'SQL’de `telefon = NULL` sonucu her zaman `UNKNOWN` döner ve hiç satır getirmez.',
    },
    miniCheck: {
      question: 'SQL’de bir sütunun boş (`NULL`) olup olmadığını kontrol eden doğru ifade hangisidir?',
      options: ['kolon == NULL', 'kolon IS NULL', 'kolon = ""'],
      correctIndex: 1,
      explanation: '`NULL` üç değerli mantıkta bilinmeyen anlamındadır; yalnızca `IS NULL` / `IS NOT NULL` ile sınanır.',
    },
  },
  'sql-ch2': {
    level: 'Temel',
    deepDive:
      'İlişkisel veritabanlarının gücü tablolar arası bağlantılardan gelir. `INNER JOIN` yalnızca iki tabloda da karşılığı olan satırları döndürürken, `LEFT JOIN` sol tablodaki tüm kayıtları (örneğin henüz hiç ders seçmemiş öğrencileri bile) korur ve sağ tarafta eşleşme yoksa `NULL` yerleştirir.',
    concepts: [
      { term: 'İç Birleştirme', syntax: 'INNER JOIN kayitlar k ON k.ogr_id = o.id', detail: 'Her iki tabloda eşleşen kayıtların kesişimini getirir.' },
      { term: 'Sol Birleştirme', syntax: 'LEFT JOIN kayitlar k ON k.ogr_id = o.id', detail: 'Sol tablodaki tüm satırları korur; eşleşmeyenler `NULL` olur.' },
      { term: 'Eşleşmeyen Bulma', syntax: 'LEFT JOIN ... WHERE k.id IS NULL', detail: 'Henüz ilişkili kaydı olmayan varlıkları verimli biçimde bulur.' },
    ],
    commonMistake: {
      wrong: 'SELECT * FROM a JOIN b; -- ON koşulu eksik!',
      right: 'SELECT a.ad, b.ders FROM a INNER JOIN b ON b.ogr_id = a.id;',
      reason: '`ON` koşulu olmadan iki tablo Kartezyen çarpıma girer (1000 × 1000 = 1.000.000 hatalı satır).',
    },
    miniCheck: {
      question: 'Hiç kaydı olmayan öğrenciler dahil tüm öğrencilerin ders sayısını (0 dahil) göstermek için hangi birleştirme seçilir?',
      options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN'],
      correctIndex: 1,
      explanation: '`LEFT JOIN` sol tablodaki tüm öğrencileri korur ve `COUNT(k.id)` eşleşmeyenler için 0 döndürür.',
    },
  },
  'sql-ch9': {
    level: 'Orta',
    deepDive:
      'Metin/sayı/NULL fonksiyonları (`SUBSTR`, `UPPER`, `ROUND`, `TRUNC`, `COALESCE`/`NVL`) ve `CASE WHEN` ifadeleri, veriyi uygulama katmanına taşımadan doğrudan veritabanı motorunda sınıflandırmanı sağlar. Küme operatörleri (`UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`/`MINUS`) ise aynı sütun sayısı ve uyumlu türlere sahip iki sorgu sonucunu matematiksel küme kurallarıyla birleştirir.',
    concepts: [
      { term: 'Koşullu Etiket', syntax: "CASE WHEN puan >= 85 THEN 'Pekiyi' ELSE 'Diger' END", detail: 'SQL sorgusu içinde `if-else` benzeri sınıflandırma üretir.' },
      { term: 'NULL ve Metin', syntax: "COALESCE(puan, 0) · NVL(puan, 0) · SUBSTR(ad, 1, 3)", detail: 'Boş değerlere varsayılan atar ve 1 tabanlı indeksle alt metin alır.' },
      { term: 'Küme Birleşimi', syntax: 'SELECT ... UNION [ALL] / INTERSECT SELECT ...', detail: 'İki uyumlu sorgunun birleşimini veya kesişimini tek sonuçta toplar.' },
    ],
    commonMistake: {
      wrong: 'SELECT ad, bolum FROM a UNION SELECT ad FROM b; -- Sütun sayıları farklı!',
      right: 'SELECT ad, bolum FROM a UNION ALL SELECT ad, bolum FROM b;',
      reason: '`UNION`, `UNION ALL` ve `INTERSECT` operatörlerinde her iki `SELECT` sorgusu birebir aynı sayıda ve uyumlu türde sütun döndürmelidir.',
    },
    miniCheck: {
      question: 'İki `SELECT` sorgusunun sonuçlarını tekrar eden satırları elemeden en hızlı biçimde alt alta birleştiren operatör hangisidir?',
      options: ['UNION', 'UNION ALL', 'INTERSECT'],
      correctIndex: 1,
      explanation: '`UNION` tekrarları temizlemek için ek sıralama/tekilleştirme yapar; `UNION ALL` tüm satırları doğrudan birleştirir ve daha hızlıdır.',
    },
  },
  'sql-ch3': {
    level: 'Orta',
    deepDive:
      'Gruplama sorgularında `WHERE` gruplama öncesi tek tek satırları, `HAVING` ise gruplama sonrası toplulaştırılmış (`AVG`, `COUNT`, `SUM`) sonuçları filtreler. Pencere fonksiyonları (`OVER (PARTITION BY ...)`) ise satırları özetleyip kaybetmeden her satırın yanına bölüm ortalaması veya sıralama derecesi eklemeni sağlar.',
    concepts: [
      { term: 'Grup Filtresi', syntax: 'GROUP BY bolum HAVING AVG(puan) >= 80', detail: 'Toplulaştırma fonksiyonları üzerinden grupları süzer.' },
      { term: 'CTE (WITH)', syntax: 'WITH ozet AS (SELECT ...) SELECT * FROM ozet;', detail: 'Karmaşık sorguları okunabilir adımlara böler.' },
      { term: 'Pencere Fonksiyonu', syntax: 'ROW_NUMBER() OVER (PARTITION BY bolum ORDER BY puan DESC)', detail: 'Satır detayını koruyarak grup içi sıralama üretir.' },
    ],
    commonMistake: {
      wrong: 'SELECT bolum, AVG(puan) FROM ogr WHERE AVG(puan) > 80 GROUP BY bolum;',
      right: 'SELECT bolum, AVG(puan) FROM ogr GROUP BY bolum HAVING AVG(puan) > 80;',
      reason: '`WHERE` aşamasında henüz gruplar oluşmadığı için toplulaştırma fonksiyonları kullanılamaz.',
    },
    miniCheck: {
      question: 'Satırları tek satıra indirmeden her öğrencinin yanına kendi bölümünün ortalama puanını yazmak için ne kullanılır?',
      options: ['Pencere fonksiyonu: AVG(puan) OVER (PARTITION BY bolum)', 'LIMIT 1', 'DISTINCT'],
      correctIndex: 0,
      explanation: 'Pencere fonksiyonları satır sayısını koruyarak grup bazlı hesaplamaları her satırın yanında gösterir.',
    },
  },
  'sql-ch4': {
    level: 'İleri',
    deepDive:
      'B-Tree indeksler büyük tablolarda tam taramayı (Sequential Scan) indeks aramasına (Index Scan) çevirerek sorgu süresini saniyelerden milisaniyelere indirir. İşlemler (`BEGIN ... COMMIT / ROLLBACK`) çok adımlı yazmalarda yarım kalmış tutarsız veri oluşmasını engeller; RLS ise güvenliği uygulama katmanından veritabanı çekirdeğine taşır.',
    concepts: [
      { term: 'Atomik İşlem', syntax: 'BEGIN; ... COMMIT; / ROLLBACK;', detail: 'Tüm adımlar ya birlikte onaylanır ya da hata halinde tamamen geri alınır.' },
      { term: 'B-Tree İndeks', syntax: 'CREATE INDEX idx_ogr_bolum ON ogrenciler(bolum);', detail: 'Eşitlik ve aralık sorgularını O(log n) düzeyine hızlandırır.' },
      { term: 'Yürütme Planı', syntax: 'EXPLAIN ANALYZE SELECT ...;', detail: 'Sorgunun indeks kullanıp kullanmadığını gerçek süreyle ölçer.' },
    ],
    commonMistake: {
      wrong: 'WHERE LOWER(email) = ... -- İndeksli kolonu fonksiyona sarmak',
      right: 'CREATE INDEX idx_email_lower ON users (LOWER(email));',
      reason: 'Sütunu fonksiyon içine almak düz indeksi devre dışı bırakır; ifade indeksi veya doğrudan eşleşme gerekir.',
    },
    miniCheck: {
      question: 'İki hesap arasında para transferi yapılırken ikinci `UPDATE` başarısız olursa sistemin tutarlı kalması için ne yapılmalıdır?',
      options: ['İlk UPDATE olduğu gibi bırakılır', 'Transaction içinde ROLLBACK ile tüm işlem geri alınır', 'Tablo silinir'],
      correctIndex: 1,
      explanation: 'ACID ilkelerinden Atomiklik gereği işlem ya tamamen gerçekleşir ya da `ROLLBACK` ile başlangıç durumuna döner.',
    },
  },
  'sql-ch5': {
    level: 'İleri',
    deepDive:
      'Normalizasyon veri tekrarını ve güncelleme anormalliklerini önler: 1NF atomik hücreleri, 2NF bileşik anahtar bağımlılıklarını, 3NF ise anahtar olmayan sütunlar arası geçişli bağımlılıkları düzenler. Modern PostgreSQL/Supabase uygulamalarında bileşik `UNIQUE` kısıtlamalarıyla eşleştirilen `ON CONFLICT DO UPDATE` (UPSERT) yarış durumlarını (race condition) engeller.',
    concepts: [
      { term: 'Atomik UPSERT', syntax: 'INSERT ... ON CONFLICT (a, b) DO UPDATE SET ...', detail: 'Kayıt yoksa ekler, varsa tek atomik adımda günceller.' },
      { term: 'Normalizasyon', syntax: '1NF → 2NF → 3NF', detail: 'Veri tekrarını azaltarak güncelleme tutarlılığı sağlar.' },
      { term: 'Saat Dilimi', syntax: 'TIMESTAMPTZ DEFAULT NOW()', detail: 'Tüm kayıt zamanlarını UTC saat dilimi bilgisiyle hatasız saklar.' },
    ],
    commonMistake: {
      wrong: 'dersler TEXT -- "Matematik, Fizik, C" tek hücrede virgülle tutmak',
      right: 'Ayrı bir `ogrenci_dersleri (ogrenci_id, ders_id)` ilişki tablosu kurmak',
      reason: 'Tek hücrede virgüllü liste tutmak 1NF kuralını ihlal eder; arama, silme ve indekslemeyi bozar.',
    },
    miniCheck: {
      question: 'Bir öğrencinin aldığı dersleri tek sütunda `"C, Python, SQL"` şeklinde saklamak hangi normalizasyon kuralını ihlal eder?',
      options: ['1NF (Birinci Normal Form — atomik değer ilkesi)', 'İndeks kuralı', 'RLS kuralı'],
      correctIndex: 0,
      explanation: '1NF her hücrenin bölünmez tek bir atomik değer taşımasını şart koşar.',
    },
  },
  'sql-ch8': {
    level: 'İleri',
    deepDive:
      'Veritabanı nesneleri yalnızca tablolardan ibaret değildir: `VIEW` karmaşık sorguları gizleyen sanal bir pencere sunar, `PROCEDURE` iş mantığını merkezileştirip ağ trafiğini azaltır, `TRIGGER` veri değişikliklerinde otomatik denetim/arşivleme yürütür ve DCL (`GRANT` / `REVOKE`) rol tabanlı erişim sınırlarını belirler.',
    concepts: [
      { term: 'Görünüm (VIEW)', syntax: 'CREATE VIEW vw_ozet AS SELECT ...;', detail: 'Fiziksel veri kopyalamadan güncel özet tablo sunar ve hassas sütunları gizler.' },
      { term: 'Tetikleyici (TRIGGER)', syntax: 'AFTER DELETE ON tablo FOR EACH ROW', detail: 'Ekleme, güncelleme veya silme anında otomatik log veya kural çalıştırır.' },
      { term: 'DCL Yetkilendirme', syntax: 'GRANT SELECT ON tablo TO rol; / REVOKE ...', detail: 'Kullanıcı ve rollere yalnızca gerekli veritabanı izinlerini verir veya geri alır.' },
    ],
    commonMistake: {
      wrong: 'GRANT ALL PRIVILEGES ON ALL TABLES TO rapor_kullanicisi;',
      right: 'GRANT SELECT ON vw_aktif_ogrenciler TO rapor_rolu;',
      reason: 'Yalnızca rapor okuyacak bir kullanıcıya tüm yetkileri vermek kazara `DROP` veya `DELETE` riskini doğurur; en az yetki ilkesi uygulanmalıdır.',
    },
    miniCheck: {
      question: 'Bir veritabanında kullanıcıya verilmiş bir yetkiyi geri almak için hangi DCL komutu kullanılır?',
      options: ['GRANT', 'REVOKE', 'DROP'],
      correctIndex: 1,
      explanation: 'DCL komutlarından `GRANT` yetki verir, `REVOKE` ise verilmiş yetkiyi geri alır.',
    },
  },
  'python-ch8': {
    level: 'Temel',
    deepDive:
      'Python yorumlayıcısı kodu yukarıdan aşağıya çalıştırırken `if / elif / else` dallarında girintileme (4 boşluk) ile hangi satırların o koşula ait olduğunu belirler. İki koşulun aynı anda sağlanması için `and`, en az birinin sağlanması için `or`, tersini almak için `not` kullanılır.',
    concepts: [
      { term: 'Koşul Zinciri', syntax: 'if kosul1: ... elif kosul2: ... else: ...', detail: 'Birden çok olası durumdan yalnızca ilk doğru olan bloğu çalıştırır.' },
      { term: 'Mantıksal Bağlaçlar', syntax: 'yas >= 18 and mezun == True', detail: 'Birden çok karşılaştırmayı tek bir karar ifadesinde birleştirir.' },
      { term: 'Üçlü İfade (Ternary)', syntax: 'durum = "Geçti" if notu >= 50 else "Kaldı"', detail: 'Basit iki durumlu atamaları tek satırda okunaklı biçimde yazar.' },
    ],
    commonMistake: {
      wrong: 'if islem = "+":\n    print(a + b)',
      right: 'if islem == "+":\n    print(a + b)',
      reason: 'Tek `=` atama operatörüdür ve `if` koşulunda `SyntaxError` verir; eşitlik kontrolü için `==` kullanılmalıdır.',
    },
    miniCheck: {
      question: 'Bir hesap makinesi programında kullanıcı bölme (`/`) seçip ikinci sayıyı `0` girerse programın çökmemesi için ne yapılmalıdır?',
      options: [
        'İkinci sayıyı `if sayi2 == 0:` ile önceden kontrol edip uyarı vermek',
        'Sadece `int()` dönüşümü yapmak',
        'Bölme yerine `*` operatörü yazmak',
      ],
      correctIndex: 0,
      explanation: 'Sıfıra bölme `ZeroDivisionError` üretir; bölme işleminden önce `sayi2 != 0` kontrolü güvenli savunma sağlar.',
    },
  },
  'python-ch9': {
    level: 'Temel',
    deepDive:
      '`while` döngüsü her turun başında koşul ifadesini yeniden değerlendirir. Koşul `True` kaldığı sürece blok tekrarlanır. Kullanıcı etkileşimli uygulamalarda (menü, parola deneme hakkı, oyun turu) sayaç artışı ve `break` çıkış noktaları doğru kurulduğunda sonsuz döngü riski ortadan kalkar.',
    concepts: [
      { term: 'Koşullu Döngü', syntax: 'while sayac < 5:', detail: 'Koşul doğru olduğu sürece gövdeyi tekrar tekrar yürütür.' },
      { term: 'Erken Çıkış (break)', syntax: 'if komut == "q": break', detail: 'Döngü koşulunun bitmesini beklemeden döngüden anında çıkar.' },
      { term: 'Adım Atlama (continue)', syntax: 'if x < 0: continue', detail: 'Döngünün o turundaki kalan satırları atlayıp sonraki tura geçer.' },
    ],
    commonMistake: {
      wrong: 'i = 1\nwhile i <= 5:\n    print(i)',
      right: 'i = 1\nwhile i <= 5:\n    print(i)\n    i += 1',
      reason: 'Sayaç (`i`) döngü içinde artırılmazsa `i <= 5` sonsuza dek doğru kalır ve program kilitlenir.',
    },
    miniCheck: {
      question: 'Kullanıcı doğru komutu girene kadar soru sormaya devam eden bir akışta hangi döngü yapısı en uygundur?',
      options: ['while döngüsü', 'Tek seferlik if bloğu', 'Sadece print()'],
      correctIndex: 0,
      explanation: 'Kaç deneme yapılacağı önceden bilinmediği için koşula bağlı `while` döngüsü en doğru seçimdir.',
    },
  },
  'sql-ch10': {
    level: 'Temel',
    deepDive:
      'Veritabanı motoru her sütunun tipine göre sabit veya değişken bellek ayırır ve indeksleme stratejisini belirler. Parasal değerlerde `DECIMAL(10, 2)` ikili kayan nokta yuvarlama hatasını sıfırlar. Excel veya CSV dosyalarını tabloya aktarırken önce hedef şemayı doğru veri tipleriyle kurmak veri kirlenmesini önler.',
    concepts: [
      { term: 'Kesin Ondalık', syntax: 'DECIMAL(10, 2) / NUMERIC(10, 2)', detail: 'Toplam 10 basamak, virgülden sonra tam 2 basamak kesin finansal hassasiyet sağlar.' },
      { term: 'Metin Türleri', syntax: 'VARCHAR(100) / NVARCHAR(100)', detail: 'Değişken uzunluklu metin saklar; `NVARCHAR` SQL Server’da tam Unicode/Türkçe desteği sunar.' },
      { term: 'Toplu Veri Aktarımı', syntax: "COPY tablo FROM 'dosya.csv' CSV HEADER;", detail: 'Excel’den CSV olarak dışa aktarılan binlerce satırı saniyeler içinde tabloya yükler.' },
    ],
    commonMistake: {
      wrong: 'CREATE TABLE fatura (tutar FLOAT, tc INT);',
      right: 'CREATE TABLE fatura (tutar DECIMAL(10, 2), tc CHAR(11));',
      reason: '`FLOAT` kuruş yuvarlama hatası yapabilir; 11 haneli TC kimlik numarası ise 32-bit `INT` sınırını aşar ve üzerinde aritmetik yapılmadığı için `CHAR(11)` tutulmalıdır.',
    },
    miniCheck: {
      question: 'Bir e-ticaret tablosunda ürün fiyatlarını kuruş sapması olmadan saklamak için hangi SQL veri tipi seçilmelidir?',
      options: ['FLOAT', 'DECIMAL(10, 2)', 'VARCHAR(20)'],
      correctIndex: 1,
      explanation: '`DECIMAL(10, 2)` (veya `NUMERIC`) taban-10 kesin hassasiyet sunduğu için parasal tutarlarda standarttır.',
    },
  },
  'sql-ch11': {
    level: 'Orta',
    deepDive:
      'Gerçek projelerde şema tasarımı varlıklar arasındaki bağımlılıkları (Fonksiyonel Bağımlılık) temizlemekle başlar. Yabancı anahtar kısıtlamalarına eklenen `ON DELETE` ve `ON UPDATE` davranışları, üst tabloda yapılan değişikliklerin alt tablolardaki veriyi bozmadan yönetilmesini sağlar.',
    concepts: [
      { term: 'ON DELETE CASCADE', syntax: 'REFERENCES yazilar(id) ON DELETE CASCADE', detail: 'Üst kayıt (yazı) silindiğinde ona bağlı tüm alt kayıtlar (yorumlar) otomatik silinir.' },
      { term: 'ON DELETE SET NULL', syntax: 'REFERENCES kullanicilar(id) ON DELETE SET NULL', detail: 'Üst kayıt silindiğinde alt kayıt korunur, yalnızca yabancı anahtar sütunu `NULL` yapılır.' },
      { term: 'ON DELETE RESTRICT', syntax: 'REFERENCES bolumler(id) ON DELETE RESTRICT', detail: 'Alt tabloda bağlı kayıt varsa üst kaydın kazara silinmesini veritabanı hatasıyla engeller.' },
    ],
    commonMistake: {
      wrong: 'yazar_id INT REFERENCES kullanicilar(id) ON DELETE CASCADE -- yazar silinince tüm makaleler uçar!',
      right: 'yazar_id INT REFERENCES kullanicilar(id) ON DELETE SET NULL',
      reason: 'Bir yazar hesabını kapattığında platformdaki tüm blog yazılarının silinmesini istemiyorsan `SET NULL` ile yazıları korumalısın.',
    },
    miniCheck: {
      question: 'Bir blog yazısı silindiğinde o yazıya ait yorumların da otomatik olarak silinmesi için yabancı anahtara hangi kural eklenir?',
      options: ['ON DELETE CASCADE', 'ON DELETE RESTRICT', 'ORDER BY DESC'],
      correctIndex: 0,
      explanation: '`ON DELETE CASCADE`, üst tablodaki kayıt silindiğinde ona bağlı alt kayıtların da otomatik temizlenmesini sağlar.',
    },
  },
  'sql-ch12': {
    level: 'Temel',
    deepDive:
      'İyi bir veritabanı mühendisi SQL yazmadan önce problemi Varlık-İlişki (ER) diyagramıyla modeller. Dosya sistemlerinde yaşanan tekrar, tutarsızlık ve eşzamanlılık kilitlenmeleri VTYS ile çözülürken; `1:1`, `1:N` ve `N:M` ilişkilerin doğru tespiti ileride sorgu karmaşasını tamamen önler.',
    concepts: [
      { term: 'Dosya Sistemi vs VTYS', syntax: 'Merkezi Bütünlük + ACID', detail: 'Tekrarlı dağınık dosyalar yerine tek doğruluk kaynağı ve eşzamanlı güvenli erişim sağlar.' },
      { term: 'Kardinalite (1:1, 1:N, N:M)', syntax: 'Ogrenci (N) ── (M) Ders', detail: 'İki varlığın birbirine en az/en fazla kaç kayıtla bağlanabileceğini tanımlar.' },
      { term: 'Ara Tablo (Junction Table)', syntax: 'kayitlar(ogr_id, ders_id)', detail: 'Çoktan çoka (`N:M`) ilişkiyi iki adet `1:N` ilişkisine çevirerek tabloya aktarır.' },
    ],
    commonMistake: {
      wrong: 'CREATE TABLE ogrenciler (id INT, dersler VARCHAR(255)); -- "Mat, Fizik, SQL" tek sütunda!',
      right: 'CREATE TABLE kayitlar (ogr_id INT, ders_id INT, PRIMARY KEY (ogr_id, ders_id));',
      reason: 'Birden çok dersi virgülle tek hücreye yazmak 1NF’yi bozar ve SQL ile raporlamayı imkânsızlaştırır.',
    },
    miniCheck: {
      question: 'Bir öğrencinin birden fazla ders alabildiği, bir derse de birden fazla öğrencinin kayıt olabildiği (`N:M`) ilişki ilişkisel veritabanında nasıl kurulur?',
      options: [
        'Ders adlarını virgülle tek sütuna yazarak',
        'İki tablonun anahtarlarını tutan bir ara tablo (junction table) oluşturarak',
        'İki tabloyu silip tek tablo yaparak',
      ],
      correctIndex: 1,
      explanation: 'İlişkisel veritabanlarında `N:M` ilişkiler her zaman iki tablonun birincil anahtarlarını yabancı anahtar olarak taşıyan bir ara tablo ile kurulur.',
    },
  },
  'sql-ch13': {
    level: 'Orta',
    deepDive:
      'Anahtar kuramı ve fonksiyonel bağımlılık, normalizasyonun matematiksel omurgasıdır. Süper Anahtar fazlalık içerebilir; Aday Anahtar gereksiz hiçbir sütun barındırmayan en küçük benzersiz kümedir. Doğru normalizasyon Ekleme, Güncelleme ve Silme anomalilerini kökten ortadan kaldırır.',
    concepts: [
      { term: 'Süper & Aday Anahtar', syntax: 'Super Key ⊇ Candidate Key ⊇ PK', detail: 'Satırı benzersiz yapan minimal sütun kümesi Aday Anahtardır; seçileni Primary Key olur.' },
      { term: 'Anomaliler', syntax: 'Insert / Update / Delete Anomaly', detail: 'Tekrarlı veride tek bir değişikliğin tutarsızlığa veya istenmeyen veri kaybına yol açmasıdır.' },
      { term: 'Fonksiyonel Bağımlılık', syntax: 'bolum_kodu → bolum_adi', detail: 'Bir sütunun değeri bilindiğinde diğer sütunun tek bir değere kesin olarak karşılık gelmesidir.' },
    ],
    commonMistake: {
      wrong: '-- Tek tabloda: (ogr_no, ad, bolum_kodu, bolum_adi, bolum_binasi)',
      right: '-- bolumler(bolum_kodu, bolum_adi, bolum_binasi) + ogrenciler(ogr_no, ad, bolum_kodu)',
      reason: 'Bölüm binasını her öğrencinin satırında tekrarlamak güncelleme ve silme anomalisi oluşturur (3NF ihlali).',
    },
    miniCheck: {
      question: 'Bir bölümdeki son öğrenci silindiğinde o bölümün adı ve iletişim bilgisinin de veritabanından tamamen kaybolması hangi anomali türüdür?',
      options: ['Silme Anomalisi (Delete Anomaly)', 'Sıralama Hatası', 'Derleme Hatası'],
      correctIndex: 0,
      explanation: 'Bağımsız bir varlığa ait bilginin başka bir kayıt silinince kazara yok olması Silme Anomalisidir.',
    },
  },
  'sql-ch14': {
    level: 'İleri',
    deepDive:
      'İlişkisel Cebir, veritabanı sorgu optimize edicilerinin SQL sorgusunu arka planda hangi sırayla çalıştıracağını hesapladığı biçimsel dildir. `σ` (Seçme) işlemini `⋈` (Join) öncesine çekmek, milyonlarca satırlık tablolarda performansı katlarca artırır.',
    concepts: [
      { term: 'Seçme (σ) & Projeksiyon (π)', syntax: 'σ_koşul(R) -> WHERE | π_sütun(R) -> SELECT', detail: 'Seçme satırları yatayda süzer, Projeksiyon sütunları dikeyde daraltır.' },
      { term: 'Cross Join (×) vs Inner Join (⋈)', syntax: 'A × B vs A ⋈_(A.id=B.a_id) B', detail: 'Kartezyen çarpım tüm ikilileri üretir; Inner Join yalnızca eşleşen anlamlı satırları birleştirir.' },
      { term: 'Join vs Union & Bölme (÷)', syntax: 'JOIN (yatay) ≠ UNION (dikey)', detail: 'Bölme (`÷`) bir kümedeki tüm elemanlarla ilişkili kayıtları (`HAVING COUNT(DISTINCT ...)`) bulur.' },
    ],
    commonMistake: {
      wrong: 'SELECT * FROM ogrenciler, kayitlar; -- ON koşulu yok, Kartezyen çarpım (M × N satır)!',
      right: 'SELECT * FROM ogrenciler o INNER JOIN kayitlar k ON o.ogr_id = k.ogr_id;',
      reason: 'Birleştirme koşulu yazılmadığında Cross Join oluşur ve 1000 × 1000 = 1.000.000 anlamsız satır üretilir.',
    },
    miniCheck: {
      question: 'İlişkisel cebirde yalnızca belirli bir koşulu sağlayan satırları filtreleyen Seçme (`σ`) operatörünün SQL karşılığı hangisidir?',
      options: ['WHERE', 'ORDER BY', 'CREATE TABLE'],
      correctIndex: 0,
      explanation: 'Seçme (`σ`, Selection) operatörü satır bazlı filtreleme yapar ve SQL’de `WHERE` cümlesine karşılık gelir.',
    },
  },
  'python-ch10': {
    level: 'Orta',
    deepDive:
      'Öğr. Gör. Ali Çetinkaya’nın Python Programlama Dili Rehberi’nde sınıflandırıldığı üzere Python kütüphaneleri genel amaçlı (`time`, `sys`, `os`, `math`, `random`, `builtins`) ve özel amaçlı (`string`, `re`, `assert`, `locale`, `errno`) modüller olarak ikiye ayrılır. Çalışma zamanında ise 12 temel istisna türü (`ValueError`, `TypeError`, `ZeroDivisionError`, `IndexError`, `KeyError`, `NameError`, `AttributeError`, `FileNotFoundError`, `ImportError`, `IndentationError`, `SyntaxError`, `Exception`) program akışını güvenceye alır.',
    concepts: [
      { term: 'Genel Kütüphaneler', syntax: 'time · sys · os · math · random · builtins', detail: 'Zaman damgası/bekleme, sistem argümanları, dizin yönetimi, matematik ve rastgele sayı üretir.' },
      { term: 'Özel Kütüphaneler', syntax: 'string · re · assert · locale · errno', detail: 'Hazır karakter kümeleri, Regex arama/değiştirme, hata ayıklama doğrulaması ve yerel ayar yönetimi sağlar.' },
      { term: '12 Hata Sınıfı', syntax: 'ValueError · TypeError · KeyError · IndexError · Exception', detail: 'Her hata türünü kendi spesifik `except` dalında yakalayarak sessiz hataları önler.' },
    ],
    commonMistake: {
      wrong: 'sayi = int(input("Sayı: ")) # Kullanıcı "merhaba" yazarsa program çöker!',
      right: 'try:\n    sayi = int(input("Sayı: "))\nexcept ValueError:\n    print("Geçersiz karakter girişi yaptınız.")',
      reason: '`int("merhaba")` çağrısı `ValueError` fırlatır; kullanıcı girdileri daima `try-except ValueError` ile korunmalıdır.',
    },
    miniCheck: {
      question: 'Bir sözlükte (`{"ad": "Ali"}`) var olmayan `"soyad"` anahtarına köşeli parantezle erişildiğinde Python hangi hatayı fırlatır?',
      options: ['KeyError', 'IndexError', 'ZeroDivisionError'],
      correctIndex: 0,
      explanation: 'Sözlükte (dict) bulunmayan bir anahtara doğrudan erişim `KeyError`, listede sınır dışı indekse erişim ise `IndexError` üretir.',
    },
  },
  'python-ch11': {
    level: 'Orta',
    deepDive:
      'Kullanıcıdan alınan verilerin doğrulanıp listeye eklenmesi, tek/çift sayımı, ortalama hesabı ve Bubble Sort ile sıralanması temel algoritma pratiğini oluşturur. `random.randint` ve `random.choice` ile birleştirilen `while` döngüleri ise Sayı Tahmin ve Taş-Kağıt-Makas gibi durum takipli etkileşimli oyunların temelini kurar.',
    concepts: [
      { term: 'Bubble Sort Takası', syntax: 'sayilar[j], sayilar[j+1] = sayilar[j+1], sayilar[j]', detail: 'Yan yana duran iki elemandan soldaki büyükse yerlerini değiştirerek en büyüğü sona taşır.' },
      { term: 'Eksik/Fazla Giriş Kontrolü', syntax: 'if istenen_adet > len(sayilar): ...', detail: 'Hatalı girişler (`ValueError`) yüzünden listeye eklenemeyen sayı adedini tespit eder.' },
      { term: 'Skor Takipli Oyun Döngüsü', syntax: 'while True: ... if secim in ["çık", "q"]: break', detail: 'Kullanıcı çıkış isteyene kadar tur skorlarını biriktiren oyun döngüsü kurar.' },
    ],
    commonMistake: {
      wrong: 'for j in range(len(sayilar)):\n    if sayilar[j] > sayilar[j + 1]: ...',
      right: 'for j in range(len(sayilar) - 1):\n    if sayilar[j] > sayilar[j + 1]: ...',
      reason: 'İç döngüde `j + 1` indeksine bakıldığı için üst sınır `len(sayilar) - 1` olmalıdır; aksi hâlde son elemanda `IndexError` oluşur.',
    },
    miniCheck: {
      question: 'Taş-Kağıt-Makas oyununda kullanıcı `"taş"`, `"kağıt"`, `"makas"` dışında geçersiz bir kelime yazdığında skoru değiştirmeden yeni tura geçmek için hangi komut kullanılır?',
      options: ['continue', 'break', 'return'],
      correctIndex: 0,
      explanation: '`continue` mevcut turdaki kalan kodları atlayıp doğrudan `while` döngüsünün başına döner.',
    },
  },
  'python-ch12': {
    level: 'Orta',
    deepDive:
      'MEB Yapay Zekâ Uygulamaları kitabının 1, 2, 3 ve 6. ünitelerinde ele alındığı üzere NumPy çok boyutlu vektör ve matris işlemlerini (`reshape`, `concatenate`, `vsplit`/`hsplit`), Pandas ise tablo verisi üzerinde etiket (`loc`) ve tam sayı (`iloc`) indekslemeyi, eksik veri doldurmayı (`fillna`) ve IQR tabanlı aykırı değer baskılamayı sağlar.',
    concepts: [
      { term: 'Pandas loc vs iloc', syntax: 'df.loc[2:4, "Ad":"Yaş"] vs df.iloc[2:5, 0:2]', detail: '`loc` etiket tabanlıdır ve bitiş sınırını dahil eder; `iloc` 0-tabanlı tam sayı indeks kullanır ve bitişi hariç tutar.' },
      { term: 'IQR Aykırı Değer Formülü', syntax: 'IQR = Q3 - Q1 · Alt = Q1 - 1.5*IQR · Üst = Q3 + 1.5*IQR', detail: 'Alt ve üst sınırların dışına taşan uç değerleri tespit edip `np.where` ile eşik değerlere baskılar.' },
      { term: 'Kategorik & Ölçek Dönüşümü', syntax: 'pd.get_dummies() · LabelEncoder() · StandardScaler()', detail: 'Nitel verileri makine öğrenmesi için 0-1 sütunlarına çevirir ve sayısal verileri ort=0, std=1 ölçeğine getirir.' },
    ],
    commonMistake: {
      wrong: 'df[df["Yaş"] > 25 and df["Maas"] > 30000]',
      right: 'df[(df["Yaş"] > 25) & (df["Maas"] > 30000)]',
      reason: 'Pandas serilerinde eleman bazlı mantıksal filtreleme yaparken `and`/`or` yerine parantez içinde `&` ve `|` operatörleri kullanılmalıdır.',
    },
    miniCheck: {
      question: 'İlk çeyrekliği $Q_1 = 10$ ve üçüncü çeyrekliği $Q_3 = 20$ olan bir veri setinde çeyrekler açıklığı ($IQR$) ve üst aykırı değer sınırı ($Q_3 + 1.5 \\times IQR$) kaçtır?',
      options: ['IQR = 10, Üst Sınır = 35', 'IQR = 30, Üst Sınır = 50', 'IQR = 5, Üst Sınır = 25'],
      correctIndex: 0,
      explanation: '$IQR = Q_3 - Q_1 = 20 - 10 = 10$ ve $\\text{Üst Sınır} = 20 + 1.5 \\times 10 = 35$ olur.',
    },
  },
  'python-ch13': {
    level: 'İleri',
    deepDive:
      'Veri görselleştirme (`matplotlib`, `seaborn`) değişkenlerin dağılımını ve korelasyonunu ortaya çıkarır. Scikit-Learn (`sklearn`) ile kurulan denetimli regresyon/sınıflandırma modelleri `train_test_split` (%80 eğitim, %20 test) ile sınanır; sınıflandırma kalitesi yalnızca Doğruluk (Accuracy) ile değil Karmaşıklık Matrisi üzerinden Kesinlik, Duyarlılık ve $F_1$ Skoru ile değerlendirilir.',
    concepts: [
      { term: 'Eğitim / Test Ayrımı', syntax: 'train_test_split(x, y, test_size=0.2, random_state=42)', detail: 'Modelin ezberlemesini (overfitting) önlemek için verinin %20’sini hiç görülmemiş test kümesi olarak ayırır.' },
      { term: 'Karmaşıklık Matrisi', syntax: 'DP (Doğru Pozitif) · YP · DN · YN -> F1 Skoru', detail: 'Sınıflandırma modelinin pozitif ve negatif sınıflardaki isabetini ve hata türlerini ayrıntılı ölçer.' },
      { term: 'K-Means Görüntü Sıkıştırma', syntax: 'KMeans(n_clusters=16).fit(img_np.reshape(-1, 3))', detail: '24-bit RGB görüntüdeki pikselleri 16 baskın renk kümesi merkezine kuantize ederek boyutu küçültür.' },
    ],
    commonMistake: {
      wrong: 'model.fit(x, y)\nskor = model.score(x, y) # Eğitim verisiyle test etmek!',
      right: 'x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42)\nmodel.fit(x_train, y_train)\nskor = model.score(x_test, y_test)',
      reason: 'Modeli eğittiğin aynı veri kümesi üzerinde test etmek gerçek dünya başarısını ölçmez; daima ayrılmış `x_test, y_test` kullanılmalıdır.',
    },
    miniCheck: {
      question: 'Bir hastalık teşhis modelinde gerçekte hasta olan kişileri kaçırmamak (Yanlış Negatif `YN` sayısını en aza indirmek) hangi metriğin yüksek olmasına bağlıdır?',
      options: ['Duyarlılık (Recall = DP / (DP + YN))', 'Sadece Eğitim Süresi', 'K-Means Küme Sayısı'],
      correctIndex: 0,
      explanation: 'Duyarlılık ($\\frac{DP}{DP + YN}$), gerçek pozitif vakaların ne kadarının başarıyla yakalandığını ölçer.',
    },
  },
  'python-ch14': {
    level: 'İleri',
    deepDive:
      'MEB 9. Ünitede işlenen oyun yapay zekâsı, NPC’lerin durum geçişlerini Sonlu Durum Makinesi (FSM) ile, sıra tabanlı strateji hamlelerini ise özyinelemeli Minimaks (`minimax`) ağacıyla çözer. Doğal Dil İşleme (NLP) tarafında ise Kural Tabanlı (`match-case`), Örüntü Eşleştirme, Duygu Analizi (`+1/-1/0` kelime puanlama) ve `ChatterBot` (`ListTrainer`) mimarileri kullanılır.',
    concepts: [
      { term: 'Sonlu Durum Makinesi (FSM)', syntax: 'Durum (State) · Geçiş (Transition) · Eylem (Action)', detail: 'NPC karakterin Devriye, Takip ve Saldırı gibi sonlu durumlar arasında olaylara göre geçiş yapmasını sağlar.' },
      { term: 'Minimaks & Budama', syntax: 'minimax(board, depth, is_maximizing)', detail: 'AI kazancını maksimize, rakip kazancını minimize eden oyun ağacını özyinelemeli tarar.' },
      { term: 'Duygu Analizi & ChatterBot', syntax: 'duygu_puani_hesapla(cumle) · ListTrainer(chatbot)', detail: 'Metindeki pozitif/negatif kelimelerden duygu skoru üretir ve JSON/liste diyaloğuyla sohbet botu eğitir.' },
    ],
    commonMistake: {
      wrong: 'board[row][col] = "O"\nskor = minimax(board, depth + 1, False)\n# Hamleyi geri almayı (board[row][col] = " ") unutmak!',
      right: 'board[row][col] = "O"\nskor = minimax(board, depth + 1, False)\nboard[row][col] = " "',
      reason: 'Minimaks simülasyonunda denenen hamle geri alınmazsa (`" "` yapılmazsa) oyun tahtası kalıcı olarak bozulur.',
    },
    miniCheck: {
      question: 'İki oyunculu sıfır toplamlı bir oyunda yapay zekânın kendi kazancını en üst düzeye çıkarırken rakibin olası en iyi hamlesini en alt düzeye indirmeye çalıştığı algoritma hangisidir?',
      options: ['Minimaks (Minimax) Algoritması', 'One-Hot Encoding', 'Kabarcık Sıralama (Bubble Sort)'],
      correctIndex: 0,
      explanation: 'Minimaks algoritması maksimize eden (AI) ve minimize eden (rakip) katmanları sırayla değerlendirerek en uygun hamleyi bulur.',
    },
  },
};
