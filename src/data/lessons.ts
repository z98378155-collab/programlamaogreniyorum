import type { LanguageId } from './languages';

export interface LessonChapter {
  id: string;
  languageId: LanguageId;
  chapterNumber: number;
  title: string;
  readMinutes: number;
  subtitle: string;
  paragraphs: string[];
  keyTakeaways: string[];
  codeExample: string;
  expectedOutput: string;
}

export const LESSON_CHAPTERS: LessonChapter[] = [
  // ==================== C ====================
  {
    id: 'c-ch1',
    languageId: 'c',
    chapterNumber: 1,
    title: 'C Program Yapısı, Değişkenler ve Veri Tipleri',
    readMinutes: 4,
    subtitle: 'Bellek boyutları, biçim belirleyiciler ve sabitler',
    paragraphs: [
      'Her C programı `main()` fonksiyonundan çalışmaya başlar. Standart giriş-çıkış komutlarını (`printf`, `scanf`) kullanabilmek için dosya başında `#include <stdio.h>` ön işlemci yönergesi eklenir.',
      'C statik türlü bir dildir; her değişkenin bellekte kaplayacağı alan derleme anında bilinir. `int` (genellikle 4 bayt tamsayı), `double` (8 bayt yüksek hassasiyetli ondalık) ve `char` (1 bayt ASCII karakter) en temel yapı taşlarıdır. Değerinin değişmemesi gereken sabitler `const` ile korunur.',
    ],
    keyTakeaways: [
      '`printf` içinde `int` için `%d`, `double` için `%.2f`, `char` için `%c` biçim belirleyicileri kullanılır.',
      '`scanf("%d", &sayi)` çağrısında `&` (adres operatörü) unutulursa bellek erişim hatası oluşur.',
      'Başlangıç değeri atanmayan yerel (stack) değişkenler rastgele çöp değer (garbage value) taşır.',
    ],
    codeExample: `#include <stdio.h>

int main(void) {
    const double PI = 3.14159;
    int yaricap = 5;
    double alan = PI * yaricap * yaricap;

    printf("Yaricap: %d, Alan: %.2f\\n", yaricap, alan);
    return 0;
}`,
    expectedOutput: 'Yaricap: 5, Alan: 78.54',
  },
  {
    id: 'c-ch2',
    languageId: 'c',
    chapterNumber: 2,
    title: 'Karar Yapıları, Operatörler ve Döngüler',
    readMinutes: 4,
    subtitle: 'if-else, switch-case, for, while ve mantıksal kısa devre',
    paragraphs: [
      'C dilinde `0` yanlış (false), sıfırdan farklı her tamsayı doğru (true) olarak değerlendirilir. Karşılaştırma yaparken `==` (eşitlik) ile `=` (atama) operatörlerini karıştırmamak en önemli reflekslerden biridir.',
      'Tekrar sayısı baştan biliniyorsa `for`, bir koşul sağlandığı sürece tekrarlanacaksa `while`, gövdenin en az bir kez çalışması gerekiyorsa `do-while` döngüsü seçilir.',
    ],
    keyTakeaways: [
      '`&&` (VE) ve `||` (VEYA) operatörleri kısa devre (short-circuit) yapar; ilk terim sonucu belirlerse ikinci terim çalıştırılmaz.',
      '`switch-case` bloklarında her `case` sonuna `break;` yazılmazsa akış alttaki duruma geçer (fall-through).',
      'İki `int` bölündüğünde ondalık kısım atılır; kesirli sonuç için `(double)a / b` kullanılmalıdır.',
    ],
    codeExample: `#include <stdio.h>

int main(void) {
    int toplam = 0;
    for (int i = 1; i <= 5; i++) {
        if (i % 2 == 0) continue; // Cift sayilari atla
        toplam += i;
    }
    printf("Tek sayilar toplami: %d\\n", toplam);
    return 0;
}`,
    expectedOutput: 'Tek sayilar toplami: 9',
  },
  {
    id: 'c-ch3',
    languageId: 'c',
    chapterNumber: 3,
    title: 'Fonksiyonlar, Kapsam ve Özyineleme (Recursion)',
    readMinutes: 5,
    subtitle: 'Fonksiyon prototipi, değer/adres aktarımı ve özyinelemeli çağrı',
    paragraphs: [
      'Yapısal programlamanın çekirdeğini oluşturan fonksiyonlar, karmaşık problemleri tekrar kullanılabilir alt modüllere ayırır. `main()` öncesinde fonksiyon prototipi bildirmek derleyicinin parametre türlerini ve geri dönüş değerini doğrulamasını sağlar.',
      'C’de parametreler varsayılan olarak değerle (call-by-value) kopyalanır; dış değişkeni değiştirmek için bellek adresi (`int *p`) gönderilir. Özyinelemeli (recursive) fonksiyonlar ise bir temel durdurma koşuluna (base case) ulaşana kadar kendi kendini çağırarak faktöriyel veya Fibonacci gibi problemleri çözer.',
    ],
    keyTakeaways: [
      'Her özyinelemeli fonksiyonda mutlaka bir durdurma koşulu (ör. `if (n <= 1) return 1;`) bulunmalıdır; aksi halde yığın taşması (stack overflow) oluşur.',
      'Yerel (local) değişkenler yalnızca tanımlandıkları blok içinde yaşar; `static` yerel değişken ise çağrılar arasında değerini korur.',
      'Değişkenin değerini fonksiyon içinde kalıcı güncellemek için adres (`&x`) gönderilip işaretçi (`*x`) üzerinden yazılır.',
    ],
    codeExample: `#include <stdio.h>

long faktoriyel(int n) {
    if (n <= 1) return 1; // Durdurma kosulu (base case)
    return n * faktoriyel(n - 1);
}

int main(void) {
    printf("5! = %ld\\n", faktoriyel(5));
    return 0;
}`,
    expectedOutput: '5! = 120',
  },
  {
    id: 'c-ch4',
    languageId: 'c',
    chapterNumber: 4,
    title: 'Diziler, Matrisler ve Karakter Katarları (<string.h>)',
    readMinutes: 5,
    subtitle: 'Tek/çok boyutlu diziler, 0-tabanlı indeks ve null sonlandırıcı',
    paragraphs: [
      'C dizileri aynı türdeki verileri bellekte ardışık hücrelerde saklar. İki boyutlu diziler (`int matris[2][3]`) satır-öncelikli (row-major) düzende yerleşir ve iç içe iki `for` döngüsüyle taranır.',
      'C’de karakter katarları (strings) sonunda gizli `\'\\0\'` (null) karakteri taşıyan `char` dizileridir. Katar uzunluğu için `strlen`, güvenli kopyalama için `strncpy`, sözlük sırasına göre karşılaştırma için `strcmp` fonksiyonları `<string.h>` başlığından kullanılır.',
    ],
    keyTakeaways: [
      'Dizi sınırını aşmak (`dizi[n]`) C’de otomatik hata vermez; bellekteki komşu verileri bozar (undefined behavior).',
      'Fonksiyona gönderilen dizi ilk elemanın adresine dönüşür; bu yüzden dizi boyutu `int n` ayrı parametre olarak verilir.',
      'İki C metnini `a == b` ile karşılaştırmak içeriği değil bellek adreslerini kıyaslar; doğrusunu `strcmp(a, b) == 0` yapar.',
    ],
    codeExample: `#include <stdio.h>
#include <string.h>

int main(void) {
    int matris[2][2] = {{10, 20}, {30, 40}};
    int kosegenToplam = matris[0][0] + matris[1][1];
    char bolum[] = "Muhendislik";

    printf("Kosegen: %d, Uzunluk: %zu\\n", kosegenToplam, strlen(bolum));
    return 0;
}`,
    expectedOutput: 'Kosegen: 50, Uzunluk: 11',
  },
  {
    id: 'c-ch5',
    languageId: 'c',
    chapterNumber: 5,
    title: 'İşaretçiler (Pointers), Yapılar ve Dinamik Bellek',
    readMinutes: 5,
    subtitle: 'Adres aritmetiği, struct ve malloc / free disiplini',
    paragraphs: [
      'İşaretçi (pointer), doğrudan bir değişkenin RAM üzerindeki adresini saklayan özel bir değişkendir. `int *p = &x;` ifadesiyle `p`, `x` değişkeninin adresini tutar ve `*p` ile o adresteki değere okuma/yazma yapılabilir.',
      'Boyutu çalışma zamanında belli olan veriler için `<stdlib.h>` içindeki `malloc` veya sıfırlayarak ayıran `calloc` kullanılır. Ayrıca `struct` ile farklı türdeki alanlar (örneğin proje kodu ve puanı) tek bir mantıksal tipte birleştirilir.',
    ],
    keyTakeaways: [
      'Her `malloc` / `calloc` çağrısından sonra işaretçinin `NULL` olmadığı mutlaka kontrol edilmelidir.',
      'Dinamik ayrılan bellek iş bitince `free(ptr)` ile sisteme iade edilmeli ve ardından `ptr = NULL;` yapılmalıdır.',
      'Yapı işaretçisinden alan okumak için `(*p).puan` yerine okunabilir `p->puan` operatörü kullanılır.',
    ],
    codeExample: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int kod; double puan; } Proje;

int main(void) {
    Proje *p = (Proje *)malloc(sizeof(Proje));
    if (p == NULL) return 1;
    p->kod = 101; p->puan = 94.5;
    printf("Proje #%d -> %.1f\\n", p->kod, p->puan);
    free(p); p = NULL;
    return 0;
}`,
    expectedOutput: 'Proje #101 -> 94.5',
  },
  {
    id: 'c-ch6',
    languageId: 'c',
    chapterNumber: 6,
    title: 'Temel G/Ç, Standart Kütüphaneler ve Dosya İşlemleri',
    readMinutes: 4,
    subtitle: 'getchar / fgets, <math.h>, <ctype.h> ve FILE akışları',
    paragraphs: [
      'C dili çekirdeği sade tutulmuştur; matematik, karakter denetimi ve giriş-çıkış işlevleri standart başlık dosyalarından gelir. `<stdio.h>` içinde `printf`/`scanf` yanında güvenli satır okuma için `fgets`, tek karakter için `getchar`/`putchar` kullanılır.',
      'Matematiksel hesaplamalar için `<math.h>` (`sqrt`, `pow`, `fabs`), karakter sınıflandırması ve büyük-küçük harf dönüşümü için `<ctype.h>` (`isdigit`, `isalpha`, `toupper`) büyük kolaylık sağlar. Kalıcı veri kayıtları ise `FILE *` işaretçisiyle `fopen`, `fprintf` ve `fclose` üzerinden yürütülür.',
    ],
    keyTakeaways: [
      'Boşluk içeren metinleri okurken taşma riskli `gets()` yerine her zaman boyut sınırlı `fgets(buf, sizeof(buf), stdin)` kullanın.',
      '`<ctype.h>` fonksiyonlarına (`toupper`, `isdigit`) argüman verirken negatif işaret taşmasını önlemek için `(unsigned char)` dönüşümü yapmak güvenli mühendislik alışkanlığıdır.',
      '`fopen` ile açılan her dosya `NULL` kontrolünden geçirilmeli ve işlem bitince mutlaka `fclose` ile kapatılmalıdır.',
    ],
    codeExample: `#include <ctype.h>
#include <math.h>
#include <stdio.h>

int main(void) {
    double hipotenus = sqrt(pow(3.0, 2.0) + pow(4.0, 2.0));
    char harf = (char)toupper((unsigned char)'c');
    printf("Dil: %c | Hipotenus: %.1f\\n", harf, hipotenus);
    return 0;
}`,
    expectedOutput: 'Dil: C | Hipotenus: 5.0',
  },

  // ==================== C++ ====================
  {
    id: 'cpp-ch1',
    languageId: 'cpp',
    chapterNumber: 1,
    title: 'C++ Çalışma Ortamı, Derleme Süreci ve Veri Tipleri',
    readMinutes: 5,
    subtitle: 'Ön işlemci-derleyici-bağlayıcı aşamaları, cin/cout akışları ve veri tipleri',
    paragraphs: [
      'Bjarne Stroustrup tarafından C dilinin donanım performansını nesne yönelimli ve jenerik programlamayla birleştirmek üzere geliştirilen C++ kaynak kodu çalıştırılmadan önce dört temel aşamadan geçer: Ön İşleme (`#include` başlıklarının eklenmesi), Derleme (nesne koduna çevirme), Bağlama (kütüphanelerle birleştirme) ve Belleğe Yükleyip Çalıştırma.',
      'Her program `main()` fonksiyonundan başlar ve komutlar noktalı virgül (`;`) ile biter. Konsol giriş-çıkışları tür güvenli `std::cin >>` ve `std::cout <<` akışlarıyla, satır sonu ve sekme kaçış karakterleri (`\\n`, `\\t`) kullanılarak yapılır. Modern C++’ta süslü parantez başlatması (`int x{10};`) veri kayıplı daraltıcı dönüşümleri derleme anında yakalar.',
    ],
    keyTakeaways: [
      'Derleme aşamalarını bilmek (Ön işlemci → Derleyici → Bağlayıcı) sözdizimi hataları ile bağlama (linker) hatalarını hızla ayırt etmeni sağlar.',
      '`std::string` C-tipi `char[]` dizilerine göre bellek taşmasına karşı çok daha güvenlidir; `constexpr` derleme zamanı sabitlerini tanımlar.',
      'Açık tür dönüşümünde C tarzı `(int)x` yerine `static_cast<int>(x)` kullanmak modern C++ standardıdır.',
    ],
    codeExample: `#include <iostream>
#include <string>

int main() {
    constexpr double KDV = 0.20;
    std::string urun{"Sensör Kiti"};
    double fiyat{250.0};
    std::cout << urun << ": " << fiyat * (1.0 + KDV) << " TL\\n";
    return 0;
}`,
    expectedOutput: 'Sensör Kiti: 300 TL',
  },
  {
    id: 'cpp-ch2',
    languageId: 'cpp',
    chapterNumber: 2,
    title: 'Karar Yapıları, Döngüler ve Çok Boyutlu Diziler',
    readMinutes: 5,
    subtitle: 'if-else, switch-case, for / while / do-while ve matris erişimi',
    paragraphs: [
      'Program akışını koşullara göre dallandırmak için ilişkisel (`==`, `!=`, `<`, `>=`) ve mantıksal (`&&`, `||`, `!`) operatörlerle kurulan `if-else if-else` ile sabit değer eşleştirmesi yapan `switch-case` blokları kullanılır.',
      'Tekrarlayan hesaplamalarda adım sayısı belli ise `for`, koşula bağlı tekrarda `while`, kullanıcı girdisi doğrulaması gibi en az bir kez çalışması gereken durumlarda `do-while` tercih edilir. Tek ve çok boyutlu diziler bellekte ardışık tutulur ve döngülerle satır-sütun üzerinden işlenir.',
    ],
    keyTakeaways: [
      '`switch-case` içinde her durumun sonuna `break;` yazmak yanlışlıkla sonraki dala akmayı (fall-through) önler.',
      'Range-based `for (int x : dizi)` sözdizimi indeks taşması riskini ortadan kaldırarak temiz okuma sağlar.',
      'İki boyutlu bir dizide (`int m[2][3]`) ilk indeks satırı, ikinci indeks sütunu temsil eder.',
    ],
    codeExample: `#include <iostream>

int main() {
    int puanlar[2][3] = {{80, 90, 85}, {75, 95, 100}};
    int enYuksek = puanlar[0][0];
    for (int i = 0; i < 2; ++i) {
        for (int j = 0; j < 3; ++j) {
            if (puanlar[i][j] > enYuksek) enYuksek = puanlar[i][j];
        }
    }
    std::cout << "En yuksek puan: " << enYuksek << "\\n";
    return 0;
}`,
    expectedOutput: 'En yuksek puan: 100',
  },
  {
    id: 'cpp-ch3',
    languageId: 'cpp',
    chapterNumber: 3,
    title: 'Referanslar, Fonksiyonlar ve Aşırı Yükleme',
    readMinutes: 4,
    subtitle: 'const referanslar, varsayılan parametreler ve overloading',
    paragraphs: [
      'C++ referansları (`int& ref = x;`), mevcut bir değişkene verilen güvenli takma adlardır; işaretçilerin aksine `NULL` olamazlar ve sonradan başka adrese yönlendirilemezler.',
      'Büyük nesneleri (`std::string`, `std::vector`) fonksiyonlara `const T&` biçiminde geçirmek hem kopyalama maliyetini sıfırlar hem de fonksiyonun veriyi kazara değiştirmesini engeller.',
    ],
    keyTakeaways: [
      'Aynı isimli fakat farklı parametre listeli fonksiyonlar tanımlamaya aşırı yükleme (function overloading) denir.',
      'Okuma amaçlı büyük parametreleri daima `const std::vector<int>&` şeklinde referansla alın.',
      'Kısa tek kullanımlık fonksiyonlar için lambda ifadeleri (`[](int x){ return x * 2; }`) kullanılır.',
    ],
    codeExample: `#include <iostream>
#include <vector>

int toplamBul(const std::vector<int>& v) {
    int t = 0;
    for (int x : v) t += x;
    return t;
}

int main() {
    std::vector<int> olcumler{12, 18, 25};
    std::cout << "Toplam: " << toplamBul(olcumler) << "\\n";
}`,
    expectedOutput: 'Toplam: 55',
  },
  {
    id: 'cpp-ch4',
    languageId: 'cpp',
    chapterNumber: 4,
    title: 'Nesne Yönelimli Programlama (Sınıf, Kalıtım, Polimorfizm)',
    readMinutes: 5,
    subtitle: 'Kapsülleme, kurucu listeleri ve sanal metotlar',
    paragraphs: [
      'C++’ta sınıflar (`class`) verileri varsayılan olarak `private` koruyarak kapsülleme sağlar. Üye alanlar kurucu (constructor) başlatma listesiyle (`: kenar(k)`) ilk değerini alır.',
      'Kalıtım sayesinde ortak arayüz bir üst sınıfta tanımlanır; `virtual` ve `override` anahtar kelimeleriyle çalışma zamanı çok biçimliliği (runtime polymorphism) elde edilir.',
    ],
    keyTakeaways: [
      'Polimorfik üst sınıflarda yıkıcı metot mutlaka `virtual ~Sinif() = default;` olarak tanımlanmalıdır.',
      'Nesnenin iç durumunu değiştirmeyen üye fonksiyonlar `const` ile işaretlenmelidir.',
      'Alt sınıfta metot ezerken `override` yazmak imza hatalarını derleme anında yakalar.',
    ],
    codeExample: `#include <iostream>

class Sekil {
  public:
    virtual double alan() const = 0;
    virtual ~Sekil() = default;
};

class Kare : public Sekil {
    double kenar;
  public:
    explicit Kare(double k) : kenar(k) {}
    double alan() const override { return kenar * kenar; }
};`,
    expectedOutput: 'Kare(5).alan() -> 25.0',
  },
  {
    id: 'cpp-ch5',
    languageId: 'cpp',
    chapterNumber: 5,
    title: 'STL Konteynerleri ve RAII Bellek Yönetimi',
    readMinutes: 5,
    subtitle: 'vector, unordered_map, algorithm ve unique_ptr',
    paragraphs: [
      'Standart Şablon Kütüphanesi (STL), test edilmiş ve yüksek performanslı veri yapıları sunar. Ham diziler yerine `std::vector`, anahtar-değer eşlemeleri için `std::unordered_map`, sıralama için `std::sort` kullanılır.',
      'RAII (Resource Acquisition Is Initialization) ilkesine göre bellek ve dosyalar nesne ömrüne bağlanır. Ham `new` / `delete` yerine `std::unique_ptr` kullanmak kapsam dışına çıkıldığında belleğin otomatik temizlenmesini garanti eder.',
    ],
    keyTakeaways: [
      'Modern C++’ta manuel `delete` neredeyse hiç yazılmaz; akıllı işaretçiler bellek sızıntısını önler.',
      '`std::sort(v.begin(), v.end())` O(n log n) sürede çalışan optimize bir sıralama algoritmasıdır.',
      '`std::ifstream` / `std::ofstream` dosya nesneleri blok bittiğinde dosyayı kendiliğinden kapatır.',
    ],
    codeExample: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{42, 8, 23, 15};
    std::sort(v.begin(), v.end());
    for (int x : v) std::cout << x << " ";
}`,
    expectedOutput: '8 15 23 42',
  },

  // ==================== C# ====================
  {
    id: 'csharp-ch1',
    languageId: 'csharp',
    chapterNumber: 1,
    title: 'C# ve .NET Temelleri: Değer vs Referans Türleri',
    readMinutes: 4,
    subtitle: 'Stack/Heap ayrımı, var, nullable ve string interpolation',
    paragraphs: [
      'C# (.NET) hem güçlü statik tür güvenliği hem de otomatik çöp toplayıcı (Garbage Collector) sunar. `int`, `double`, `bool` ve `struct` değer türleridir (kopyalanır); `class`, `string` ve diziler referans türleridir.',
      'Modern C#’ta boş olabilecek türler açıkça `?` ile (`string? ad = null;`) belirtilir; bu sayede en yaygın çalışma zamanı hatalarından biri olan `NullReferenceException` derleme aşamasında önlenir.',
    ],
    keyTakeaways: [
      'Finansal ve kesin ondalık hesaplarda `double` yerine `decimal` (`19.95m`) kullanılmalıdır.',
      'Metin biçimlendirmede `$"Merhaba {ad}, puan: {puan:F1}"` (string interpolation) hem hızlı hem okunaklıdır.',
      'Kullanıcı girdilerini metinden sayıya çevirirken `int.Parse` yerine daima `int.TryParse` tercih edin.',
    ],
    codeExample: `string ad = "Zeynep";
decimal butce = 1250.50m;
int adet = 4;
decimal birim = butce / adet;

Console.WriteLine($"{ad} -> Birim maliyet: {birim:F2} TL");`,
    expectedOutput: 'Zeynep -> Birim maliyet: 312.63 TL',
  },
  {
    id: 'csharp-ch2',
    languageId: 'csharp',
    chapterNumber: 2,
    title: 'Desen Eşleştirme, Koşullar ve Koleksiyonlar',
    readMinutes: 4,
    subtitle: 'switch expression, List<T> ve Dictionary<TKey, TValue>',
    paragraphs: [
      'C#’ta modern `switch` ifadeleri aralık ve tür desenlerini (pattern matching) tek ifadede okunaklı biçimde değerlendirir. `foreach` döngüsü indeks hatası riski olmadan tüm koleksiyonlar üzerinde güvenle gezinir.',
      'Sabit boyutlu diziler (`int[]`) yanında dinamik büyüyen `List<T>` ve O(1) arama sunan `Dictionary<string, int>` günlük yazılım mühendisliğinin temel veri yapılarıdır.',
    ],
    keyTakeaways: [
      '`Dictionary` içinde güvenli okuma için `TryGetValue(anahtar, out var deger)` kullanın.',
      '`??` (null birleştirme) operatörü boş değerlere tek satırda varsayılan atar.',
      'Metinleri döngü içinde birleştirirken `StringBuilder` kullanmak bellek tahsisini ciddi ölçüde azaltır.',
    ],
    codeExample: `var notlar = new Dictionary<string, int> { ["Algoritma"] = 92, ["Veritabani"] = 88 };
if (notlar.TryGetValue("Algoritma", out int puan)) {
    string seviye = puan switch { >= 90 => "AA", >= 80 => "BA", _ => "BB" };
    Console.WriteLine($"Algoritma: {seviye}");
}`,
    expectedOutput: 'Algoritma: AA',
  },
  {
    id: 'csharp-ch3',
    languageId: 'csharp',
    chapterNumber: 3,
    title: 'Sınıflar, Kayıtlar (Record) ve Arayüzler (Interface)',
    readMinutes: 5,
    subtitle: 'OOP sütunları, property kapsüllemesi ve record türleri',
    paragraphs: [
      'C#’ta kapsülleme alanları (fields) doğrudan açmak yerine özellikler (`get; private set;`) üzerinden kurulur. Sınıflar tek bir üst sınıftan kalıtım alabilir ancak birden çok arayüzü (`interface`) uygulayabilir.',
      'Veri taşıyan değişmez (immutable) modeller için C# `record` yapısı eşitlik kontrolünü ve okunabilir çıktıyı otomatik üretir.',
    ],
    keyTakeaways: [
      'Arayüz (`interface`) kullanmak bağımlılıkları azaltır ve birim testlerinde sahte (mock) nesne kullanımını kolaylaştırır.',
      '`record` türleri referans yerine değer eşitliğiyle karşılaştırılır.',
      'Sınıf alanlarını mümkün olduğunca `readonly` veya `init` ile koruyun.',
    ],
    codeExample: `public record Ogrenci(string Ad, double Ortalama);

var ogr = new Ogrenci("Elif", 3.82);
Console.WriteLine($"{ogr.Ad} - GNO: {ogr.Ortalama}");`,
    expectedOutput: 'Elif - GNO: 3.82',
  },
  {
    id: 'csharp-ch4',
    languageId: 'csharp',
    chapterNumber: 4,
    title: 'LINQ Sorguları ve Asenkron Programlama (async / await)',
    readMinutes: 5,
    subtitle: 'Veri akışı işleme ve bloklamayan I/O mimarisi',
    paragraphs: [
      'LINQ (Language Integrated Query), listeler ve veritabanı sorguları üzerinde `Where`, `Select`, `OrderBy` ve `GroupBy` gibi bildirimsel işlemler yazmayı sağlar.',
      'Veritabanı veya ağ istekleri sırasında arayüzün ya da sunucu iş parçacığının donmaması için `async` / `await` modeli kullanılır; kaynaklar `using` bloğuyla güvenle serbest bırakılır.',
    ],
    keyTakeaways: [
      'LINQ sorguları gecikmeli (deferred) çalışır; `ToList()` veya `foreach` ile yürütülür.',
      'Asenkron metotlar `Task` veya `Task<T>` döndürür; `.Result` ile kilitlemek yerine `await` kullanın.',
      '`try / catch / finally` bloklarıyla yalnızca beklenen özel istisnaları yakalayın.',
    ],
    codeExample: `int[] olcumler = { 18, 26, 31, 22, 29 };
double ustOrtalama = olcumler.Where(x => x >= 25).Average();
Console.WriteLine($"Yuksek olcum ortalamasi: {ustOrtalama:F2}");`,
    expectedOutput: 'Yuksek olcum ortalamasi: 28.67',
  },
  {
    id: 'csharp-ch5',
    languageId: 'csharp',
    chapterNumber: 5,
    title: 'Bağımlılık Enjeksiyonu, Birim Testi ve Temiz Mimari',
    readMinutes: 5,
    subtitle: 'Dependency Injection, xUnit test disiplini ve SOLID',
    paragraphs: [
      'Ölçeklenebilir .NET projelerinde sınıflar bağımlılıklarını içeride `new` ile üretmek yerine kurucu üzerinden arayüz (`interface`) olarak alır. Bu yaklaşım (Dependency Injection) bileşenleri birbirinden ayırır ve test edilebilir kılar.',
      'Her iş kuralı fonksiyonu için Arrange-Act-Assert (Hazırla-Çalıştır-Doğrula) düzeninde birim testleri yazmak, kod büyüdükçe yeni değişikliklerin eski özellikleri bozmasını engeller.',
    ],
    keyTakeaways: [
      'Arayüz üzerinden bağımlılık almak veritabanı veya harici servisleri değiştirmeyi tek satıra indirir.',
      'Sınır değerlerini (`0`, negatif, boş metin, maksimum) mutlaka ayrı test senaryolarıyla doğrulayın.',
      'Tek sorumluluk ilkesi (SRP) gereği iş mantığı ile veri erişim katmanını ayrı sınıflarda tutun.',
    ],
    codeExample: `public interface IBildirim { string Gonder(string mesaj); }

public class Servis(IBildirim bildirim) {
    public string Tamamla(string gorev) => bildirim.Gonder($"{gorev} bitti");
}`,
    expectedOutput: 'Tamamla("Derleme") -> "Derleme bitti"',
  },
  {
    id: 'csharp-ch6',
    languageId: 'csharp',
    chapterNumber: 6,
    title: 'ASP.NET Core Web API: EF Core, Dapper, AutoMapper ve FluentValidation',
    readMinutes: 7,
    subtitle: 'MS SQL hibrit veri erişimi, DTO eşleme ve temiz doğrulama katmanı',
    paragraphs: [
      'Kurumsal C# (.NET) ve MS SQL Server projelerinde en verimli veri erişim deseni hibrit yaklaşımdır: tablo şemalarını kodla yönetmek (Migrations) ve veri ekleme/güncelleme işlemleri için Entity Framework Core, yüksek hacimli raporlama ve karmaşık T-SQL okuma sorguları için ise mikro-ORM olan Dapper tercih edilir.',
      'Web API geliştirirken veritabanı varlıklarını (Entity) doğrudan istemciye açmak yerine DTO (Data Transfer Object) sınıfları kullanılır. AutoMapper, `CreateProductDto` ile `Product` arasındaki alan eşlemesini tek satırda otomatikleştirir; FluentValidation ise fiyat, stok ve uzunluk kurallarını Controller içine `if` yığınları yazmadan ayrı, test edilebilir sınıflara taşır.',
    ],
    keyTakeaways: [
      'Yazma ve şema yönetimi (Migrations) için EF Core, yoğun okuma/raporlama için Dapper kullanın.',
      'AutoMapper profili (`CreateMap<CreateProductDto, Product>()`) tekrar eden atama kodlarını ortadan kaldırır.',
      'FluentValidation ile kuralları `AbstractValidator<T>` içinde toplayıp geçersiz isteklerde tutarlı `400 Bad Request` JSON dönün.',
      'Program.cs içinde `AddAutoMapper(...)` ve `AddValidatorsFromAssemblyContaining<...>()` çağrılarıyla bağımlılıkları otomatik kaydedin.',
    ],
    codeExample: `public record CreateProductDto(string Name, decimal Price, int Stock);

public class CreateProductValidator : AbstractValidator<CreateProductDto> {
    public CreateProductValidator() {
        RuleFor(x => x.Name).NotEmpty().MinimumLength(3);
        RuleFor(x => x.Price).GreaterThan(0).WithMessage("Fiyat 0'dan buyuk olmalidir.");
        RuleFor(x => x.Stock).GreaterThanOrEqualTo(0);
    }
}

// Program.cs:
// builder.Services.AddAutoMapper(typeof(MappingProfile));
// builder.Services.AddValidatorsFromAssemblyContaining<CreateProductValidator>();`,
    expectedOutput: 'HTTP 400 -> { "errors": [{ "field": "Price", "message": "Fiyat 0\'dan buyuk olmalidir." }] }',
  },
  {
    id: 'csharp-ch7',
    languageId: 'csharp',
    chapterNumber: 7,
    title: 'GlobalExceptionHandler Middleware ve Serilog ile Merkezi Hata Yönetimi',
    readMinutes: 6,
    subtitle: 'Yakalanmayan hataları tek merkezde yakalama, yapısal loglama ve tutarlı JSON yanıt',
    paragraphs: [
      'Her Controller metodunun içine ayrı ayrı `try / catch` yazmak kodu tekrara boğar ve hata formatlarının farklılaşmasına yol açar. ASP.NET Core’da HTTP istek hattının (pipeline) en başına yerleştirilen bir `GlobalExceptionHandler` middleware’i, uygulamanın herhangi bir katmanında fırlatılan tüm yakalanmayan hataları tek noktada yakalar.',
      'Yakalanan her istisna, istek yolu (`RequestPath`), HTTP metodu ve `TraceId` bilgisiyle birlikte Serilog üzerinden yapısal (structured) olarak konsola ve günlük dosyalarına kaydedilir. İstemciye ise üretim (Production) ortamında ham stack trace veya veritabanı ayrıntısı sızdırılmadan standart `ApiErrorResponse` JSON sözleşmesi (`statusCode`, `errorCode`, `message`, `traceId`, `timestampUtc`) döndürülür.',
    ],
    keyTakeaways: [
      '`app.UseMiddleware<GlobalExceptionHandler>()` satırını `Program.cs` içinde `MapControllers()` çağrısından önce, hattın en başına yerleştirin.',
      'Serilog ile `TraceId`, `RequestPath` ve `RequestMethod` bağlamını zenginleştirerek hataları log dosyasında saniyeler içinde bulun.',
      'İstisna türlerini (`KeyNotFoundException` -> 404, `ArgumentException` -> 400, diğerleri -> 500) tutarlı bir `ApiErrorResponse` JSON modeline eşleyin.',
      'Güvenlik için `ex.Message` veya yığın izini yalnızca `env.IsDevelopment()` ortamında gösterin; üretimde sızdırmayın.',
    ],
    codeExample: `public class GlobalExceptionHandler(RequestDelegate next, IHostEnvironment env) {
    public async Task InvokeAsync(HttpContext ctx) {
        try { await next(ctx); }
        catch (Exception ex) {
            var traceId = Activity.Current?.Id ?? ctx.TraceIdentifier;
            Log.ForContext("TraceId", traceId).Error(ex, "Unhandled error on {Path}", ctx.Request.Path);
            ctx.Response.StatusCode = ex is KeyNotFoundException ? 404 : 500;
            ctx.Response.ContentType = "application/json";
            await ctx.Response.WriteAsJsonAsync(new {
                statusCode = ctx.Response.StatusCode,
                errorCode = ex is KeyNotFoundException ? "RESOURCE_NOT_FOUND" : "INTERNAL_SERVER_ERROR",
                message = "Beklenmeyen bir hata olustu.",
                traceId,
                details = env.IsDevelopment() ? ex.Message : null
            });
        }
    }
}`,
    expectedOutput: 'HTTP 500 -> { "statusCode": 500, "errorCode": "INTERNAL_SERVER_ERROR", "traceId": "..." }',
  },

  // ==================== JAVA ====================
  {
    id: 'java-ch1',
    languageId: 'java',
    chapterNumber: 1,
    title: 'JVM Mimarisi, İlkel Türler ve Sarmalayıcı Sınıflar',
    readMinutes: 4,
    subtitle: 'Bytecode taşınabilirliği, primitive vs wrapper türler',
    paragraphs: [
      'Java kodu doğrudan işlemciye değil, JVM (Java Virtual Machine) tarafından çalıştırılan ara koda (bytecode) derlenir. Bu mimari sayesinde yazılan kod derlendikten sonra işletim sisteminden bağımsız çalışır.',
      'Java’da 8 ilkel tür (`int`, `long`, `double`, `boolean`, `char` vb.) doğrudan değer tutar. Koleksiyonlarda ve jenerik yapılarda kullanılmak üzere her birinin nesne karşılığı (wrapper: `Integer`, `Double`, `Boolean`) bulunur.',
    ],
    keyTakeaways: [
      'Metin (`String`) karşılaştırmasında asla `==` kullanmayın; daima `a.equals(b)` yazın.',
      '`final` anahtar kelimesi değişkenin yeniden atanmasını engeller ve niyeti açıkça belirtir.',
      'Genişletme (`int -> double`) otomatik, daraltma (`double -> int`) açık cast ile yapılır.',
    ],
    codeExample: `public class Main {
    public static void main(String[] args) {
        final double G = 9.81;
        double kutle = 4.0;
        System.out.printf("Agirlik: %.2f N%n", kutle * G);
    }
}`,
    expectedOutput: 'Agirlik: 39.24 N',
  },
  {
    id: 'java-ch2',
    languageId: 'java',
    chapterNumber: 2,
    title: 'Kontrol Yapıları, Metotlar ve String Yönetimi',
    readMinutes: 4,
    subtitle: 'Enhanced for, modern switch ve StringBuilder',
    paragraphs: [
      'Java’da tüm kod sınıfların içindeki metotlarda yer alır. Modern Java sürümleri (Java 17/21) okunaklı ok sözdizimli `switch` ifadelerini ve geliştirilmiş `for (int x : dizi)` döngüsünü destekler.',
      '`String` nesneleri değişmez (immutable) olduğu için döngü içinde `+` ile metin birleştirmek her adımda yeni nesne oluşturur. Döngü içi metin üretiminde mutlaka `StringBuilder` kullanılır.',
    ],
    keyTakeaways: [
      '`StringBuilder` ile O(n²) metin birleştirme maliyeti O(n)’e düşer.',
      'Metot imzaları açık dönüş türü ister; değer döndürmeyen metotlar `void` olarak tanımlanır.',
      '`var` anahtar kelimesi yalnızca yerel değişkenlerde tür çıkarımı için kullanılabilir.',
    ],
    codeExample: `StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 4; i++) {
    sb.append(i).append(i < 4 ? "-" : "");
}
System.out.println(sb.toString());`,
    expectedOutput: '1-2-3-4',
  },
  {
    id: 'java-ch3',
    languageId: 'java',
    chapterNumber: 3,
    title: 'Nesne Yönelimli Tasarım: Sınıflar, Kalıtım ve Arayüzler',
    readMinutes: 5,
    subtitle: 'Kapsülleme, paketler, extends, abstract class ve interface',
    paragraphs: [
      'Nesne Yönelimli Programlama yaklaşımı; veriyi ve davranışı sınıflarda (`class`) toplar, erişim belirleyicilerle (`private`, `protected`, `public`) kapsülleme sağlar ve ilgili sınıfları paketlerde (`package`) gruplar.',
      'Kalıtım (`extends`) ile ortak özellikler üst sınıftan devralınır ve `super(...)` ile üst kurucu çağrılır. Ortak sözleşmeleri tanımlamak için soyut sınıflar (`abstract class`) ve çoklu yetenek kazandıran arayüzler (`interface`) ile çok biçimlilik (polymorphism) kurulur.',
    ],
    keyTakeaways: [
      'Üst sınıf metodunu ezerken daima `@Override` ek açıklaması yazın; imza hatası derleme anında yakalanır.',
      'Java sınıfları yalnızca tek bir sınıftan `extends` ile kalıtım alabilir ancak birden fazla `interface` uygulayabilir (`implements`).',
      'Sınıf alanlarını `private` tutup dış erişimi kontrollü metotlarla sağlamak nesne tutarlılığını korur.',
    ],
    codeExample: `interface Olculebilir {
    double alan();
}

class Dikdortgen implements Olculebilir {
    private final double en, boy;
    Dikdortgen(double en, double boy) { this.en = en; this.boy = boy; }
    @Override public double alan() { return en * boy; }
}

Olculebilir sekil = new Dikdortgen(4.0, 6.5);
System.out.println("Alan: " + sekil.alan());`,
    expectedOutput: 'Alan: 26.0',
  },
  {
    id: 'java-ch4',
    languageId: 'java',
    chapterNumber: 4,
    title: 'Collections Çerçevesi ve Jenerik Türler (Generics)',
    readMinutes: 5,
    subtitle: 'List, Set, Map, ArrayDeque ve tür güvenli <T> parametreleri',
    paragraphs: [
      'Java Collections çerçevesi mühendislik problemleri için standart arayüzler sunar: sıralı liste için `List<T>` (`ArrayList`), benzersiz elemanlar için `Set<T>` (`HashSet`), anahtar-değer eşlemesi için `Map<K, V>` (`HashMap`).',
      'Jenerikler (`<T>`) koleksiyonlara yanlış tür eklenmesini derleme zamanında önler. Değişken tiplerini somut sınıf yerine arayüzle tanımlamak (`List<String> adlar = new ArrayList<>();`) ileride iç veri yapısını değiştirmeyi tek satıra indirir.',
    ],
    keyTakeaways: [
      'Yığın (Stack) ve kuyruk (Queue) gereksinimlerinde eski `Stack` yerine `ArrayDeque` tercih edin.',
      'Kendi sınıfınızı `HashMap` anahtarı yapacaksanız hem `equals()` hem `hashCode()` metotlarını birlikte ezin.',
      'Modern Java’da veri taşıyıcı sınıflar için `record` tanımı onlarca satır tekrar kodunu ortadan kaldırır.',
    ],
    codeExample: `Map<String, Integer> sayac = new HashMap<>();
for (String dil : List.of("Java", "C", "Java")) {
    sayac.put(dil, sayac.getOrDefault(dil, 0) + 1);
}
System.out.println(sayac);`,
    expectedOutput: '{Java=2, C=1}',
  },
  {
    id: 'java-ch5',
    languageId: 'java',
    chapterNumber: 5,
    title: 'İstisna Yönetimi, Stream API ve Dosya Güvenliği',
    readMinutes: 5,
    subtitle: 'try-with-resources, Optional ve fonksiyonel akışlar',
    paragraphs: [
      'Java’da hatalar denetlenen (checked) ve çalışma zamanı (unchecked) istisnalar olarak ayrılır. Dosya veya veritabanı bağlantıları `try-with-resources` bloğunda açıldığında hata oluşsa bile otomatik kapanır.',
      'Java Stream API (`stream().filter().map().toList()`) veri koleksiyonları üzerinde temiz, zincirlenebilir dönüşümler kurmayı sağlar.',
    ],
    keyTakeaways: [
      'Boş dönebilecek metot sonuçlarında `null` yerine `Optional<T>` dönmek güvenliği artırır.',
      '`try (var reader = Files.newBufferedReader(yol))` kaynak sızıntısını kesin olarak engeller.',
      '`catch (Exception e)` ile hataları sessizce yutmayın; daima anlamlı işlem veya kayıt yapın.',
    ],
    codeExample: `List<Integer> puanlar = List.of(65, 82, 91, 74);
List<Integer> gecenler = puanlar.stream()
    .filter(p -> p >= 80)
    .toList();
System.out.println(gecenler);`,
    expectedOutput: '[82, 91]',
  },
  {
    id: 'java-ch6',
    languageId: 'java',
    chapterNumber: 6,
    title: 'JDK Kurulumu, Derleme (javac) ve .jar Paketleme',
    readMinutes: 4,
    subtitle: 'JRE vs JDK, Eclipse/IDE iş akışı ve çalıştırılabilir JAR dağıtımı',
    paragraphs: [
      'Java uygulaması yalnızca çalıştırılacaksa JRE yeterlidir; kod derleyip geliştirmek için derleyici (`javac`) ve paketleyici (`jar`) araçlarını içeren JDK (Java Development Kit) kurulur. Kurulum uçbirimde `java -version` ve `javac -version` komutlarıyla doğrulanır.',
      'Eclipse veya IntelliJ gibi IDE’lerde geliştirilen `.java` kaynak dosyaları önce `.class` bytecode dosyalarına derlenir. Uygulamanın IDE dışındaki bilgisayarlarda tek dosya olarak dağıtılabilmesi için tüm sınıflar ve `Main-Class` manifest bilgisi çalıştırılabilir `.jar` (Java Archive) paketine dışa aktarılır.',
    ],
    keyTakeaways: [
      'Java’da `public class Merhaba` sınıfı mutlaka birebir aynı isimdeki `Merhaba.java` dosyasında bulunmalıdır.',
      '`javac Merhaba.java` kaynak kodu `Merhaba.class` ara koduna çevirir; `java Merhaba` komutu JVM üzerinde yürütür.',
      'Çalıştırılabilir paket oluşturulduğunda uygulama herhangi bir işletim sisteminde `java -jar uygulama.jar` komutuyla açılır.',
    ],
    codeExample: `// 1. Derleme: javac Uygulama.java
// 2. Paketleme: jar cfe uygulama.jar Uygulama Uygulama.class
// 3. Calistirma: java -jar uygulama.jar
public class Uygulama {
    public static void main(String[] args) {
        System.out.println("JAR paketi basariyla calisti.");
    }
}`,
    expectedOutput: 'JAR paketi basariyla calisti.',
  },

  // ==================== PYTHON ====================
  {
    id: 'python-ch1',
    languageId: 'python',
    chapterNumber: 1,
    title: 'Python Sözdizimi, Girintileme ve Güçlü Dinamik Türler',
    readMinutes: 4,
    subtitle: 'Kod blokları, snake_case isimlendirme, f-string ve tip ipuçları',
    paragraphs: [
      'Python süslü parantez yerine 4 boşlukluk girintileme (indentation) kullanarak tüm projelerde tek tip, son derece okunabilir bir kod yapısı zorunlu kılar.',
      'Değişkenler dinamik olarak tür alır ancak Python güçlü türlüdür: `"10" + 5` ifadesini sessizce birleştirmez, doğrudan `TypeError` üretir. Büyük projelerde okunabilirlik için tip ipuçları (`yas: int = 20`) kullanılır.',
    ],
    keyTakeaways: [
      'Python 3’te `/` her zaman `float` döndürür (`8 / 2 == 4.0`); tamsayı bölmesi için `//` kullanılır.',
      'Biçimli çıktı için `f"Ortalama: {ort:.2f}"` (f-string) en hızlı ve modern yöntemdir.',
      'Değer takası geçici değişken olmadan tek satırda `a, b = b, a` biçiminde yapılır.',
    ],
    codeExample: `ad: str = "Defne"
vize, final = 84, 92
ortalama = vize * 0.4 + final * 0.6
print(f"{ad} - Dönem Ortalaması: {ortalama:.1f}")`,
    expectedOutput: 'Defne - Dönem Ortalaması: 88.8',
  },
  {
    id: 'python-ch2',
    languageId: 'python',
    chapterNumber: 2,
    title: 'Temel Veri Yapıları: List, Tuple, Dict ve Set',
    readMinutes: 5,
    subtitle: 'Dilimleme (slicing), list comprehension ve O(1) arama',
    paragraphs: [
      'Python’un dört yerleşik koleksiyonu çoğu algoritma problemini doğal biçimde çözer: değiştirilebilir sıralı `list`, değiştirilemez `tuple`, anahtar-değer hash tablosu `dict` ve benzersiz eleman kümesi `set`.',
      'List comprehension (`[x * x for x in sayilar if x > 0]`) döngü ve filtreleme işlemini hem kısa hem de klasik `append` döngüsünden daha hızlı biçimde ifade eder.',
    ],
    keyTakeaways: [
      'Bir elemanın varlığını kontrol ederken (`x in yapi`) `list` O(n), `set` ve `dict` ortalama O(1) sürer.',
      'Dilimleme (`liste[::-1]`, `metin[:4]`) orijinal yapıyı bozmadan yeni alt dilim üretir.',
      'Sözlükte olmayan anahtar hatasını (`KeyError`) önlemek için `sozluk.get(anahtar, 0)` kullanın.',
    ],
    codeExample: `sayilar = [3, 6, 9, 12, 15]
cift_kareler = [x ** 2 for x in sayilar if x % 2 == 0]
print(cift_kareler)`,
    expectedOutput: '[36, 144]',
  },
  {
    id: 'python-ch3',
    languageId: 'python',
    chapterNumber: 3,
    title: 'Fonksiyonlar, Kapsam ve Nesne Yönelimli Python',
    readMinutes: 5,
    subtitle: 'Varsayılan parametre tuzağı, dataclass ve sınıflar',
    paragraphs: [
      'Python fonksiyonları `def` ile tanımlanır, birden çok değeri tuple olarak döndürebilir ve birinci sınıf nesne oldukları için başka fonksiyonlara parametre geçilebilir.',
      'Veri odaklı sınıflar yazarken `@dataclass` dekoratörü `__init__`, `__repr__` ve eşitlik metotlarını otomatik üreterek temiz mühendislik modelleri kurmanızı sağlar.',
    ],
    keyTakeaways: [
      'Varsayılan parametre olarak asla değiştirilebilir liste (`def f(x=[])`) yazmayın; `x=None` kullanın.',
      '`enumerate(liste)` hem indeksi hem elemanı, `zip(a, b)` iki listeyi paralel olarak dolaşır.',
      'Kapsülleme için tek alt çizgi (`_alan`) iç kullanım sözleşmesini ifade eder.',
    ],
    codeExample: `from dataclasses import dataclass

@dataclass
class Ders:
    ad: str
    kredi: int

d = Ders("Algoritmalar", 4)
print(d)`,
    expectedOutput: "Ders(ad='Algoritmalar', kredi=4)",
  },
  {
    id: 'python-ch4',
    languageId: 'python',
    chapterNumber: 4,
    title: 'Hata Yönetimi, Dosya İşlemleri ve Modülerlik',
    readMinutes: 4,
    subtitle: 'try-except, with bağlam yöneticisi ve standart kütüphane',
    paragraphs: [
      'Python’da beklenen hatalar (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`) belirli istisna sınıflarıyla `try / except` içinde yakalanır.',
      'Dosya açarken `with open(...) as f:` (context manager) kullanmak işlem ortasında hata oluşsa bile dosyanın güvenle kapatılmasını garanti eder.',
    ],
    keyTakeaways: [
      'Genel `except:` yerine daima spesifik hata türünü (`except ValueError:`) yakalayın.',
      'Türkçe karakter sorunlarını önlemek için dosya açarken `encoding="utf-8"` belirtin.',
      'Standart kütüphanedeki `collections.Counter`, `heapq` ve `itertools` karmaşık algoritmaları basitleştirir.',
    ],
    codeExample: `def guvenli_bol(a: float, b: float) -> float | None:
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(guvenli_bol(10, 4), guvenli_bol(10, 0))`,
    expectedOutput: '2.5 None',
  },
  {
    id: 'python-ch5',
    languageId: 'python',
    chapterNumber: 5,
    title: 'Üreteçler (Generators), Karmaşıklık ve Test Disiplini',
    readMinutes: 5,
    subtitle: 'yield ile bellek verimliliği, Big-O analizi ve pytest',
    paragraphs: [
      'Milyonlarca satırlık veri akışını tek seferde listeye yüklemek yerine `yield` kullanan üreteç (generator) fonksiyonları değerleri ihtiyaç anında tek tek üretir ve RAM tüketimini O(1) seviyesinde tutar.',
      'Profesyonel Python geliştiricisi sanal ortam (`venv`) kullanarak bağımlılıkları izole eder, tip ipuçlarıyla (`mypy`) erken hata yakalar ve `pytest` ile algoritmalarını otomatik doğrular.',
    ],
    keyTakeaways: [
      'Büyük veri akışlarında liste `[x for x in ...]` yerine üreteç ifadesi `(x for x in ...)` bellek tasarrufu sağlar.',
      'Sıralı listede arama için `bisect`, öncelikli kuyruk için `heapq` yerleşik modülleri C hızında çalışır.',
      'Her yeni projede bağımlılıkları `venv` içinde izole etmek sürüm çakışmalarını önler.',
    ],
    codeExample: `def cift_uret(sinir: int):
    for i in range(2, sinir + 1, 2):
        yield i

print(list(cift_uret(10)))`,
    expectedOutput: '[2, 4, 6, 8, 10]',
  },
  {
    id: 'python-ch6',
    languageId: 'python',
    chapterNumber: 6,
    title: 'Etkileşimli G/Ç (input / print), Operatörler ve Tür Dönüşümü',
    readMinutes: 4,
    subtitle: 'int() / float() / str() / bool(), **, //, % ve mantıksal operatörler',
    paragraphs: [
      'Python’da kullanıcıdan klavye verisi okumak için `input()` kullanılır; ancak `input()` her zaman metin (`str`) döndürür. Sayısal hesaplama yapmadan önce girdiyi açıkça `int(...)` veya `float(...)` ile dönüştürmek zorunludur.',
      'Aritmetik operatörlerde üs alma (`**`), tamsayı bölmesi (`//`) ve mod alma (`%`) sıkça kullanılır. Karar yapılarında ise `==`, `!=`, `<`, `>=` ilişkisel operatörleri `and`, `or`, `not` mantıksal bağlaçlarıyla birleştirilir.',
    ],
    keyTakeaways: [
      '`print("A", "B", sep="-", end="!\\n")` parametreleriyle çıktı ayırıcı ve satır sonu karakteri özelleştirilebilir.',
      'Python’da `bool("")`, `bool(0)` ve `bool([])` değerleri `False`, boş olmayan her metin (hatta `bool("False")`) `True` döner.',
      'Değişken isimleri rakamla başlayamaz ve boşluk içeremez; standart Python stili `ogrenci_notu` (`snake_case`) biçimindedir.',
    ],
    codeExample: `girdi = "17"
sayi = int(girdi)
bolum, kalan = sayi // 5, sayi % 5
print(f"{sayi} = 5 * {bolum} + {kalan} | 2^4 = {2 ** 4}")`,
    expectedOutput: '17 = 5 * 3 + 2 | 2^4 = 16',
  },
  {
    id: 'python-ch7',
    languageId: 'python',
    chapterNumber: 7,
    title: 'Döngüler (for / range, while), Metin Metotları ve Modüller',
    readMinutes: 4,
    subtitle: 'break / continue, split / join / replace ve math / random',
    paragraphs: [
      'Tekrarlayan işlemler Python’da `for i in range(baslangic, bitis, artis)` ve koşula bağlı `while` döngüleriyle kurulur. `range(1, 10, 2)` ifadesinde bitiş değeri (10) aralığa dahil edilmez; `break` döngüyü kırar, `continue` mevcut adımı atlar.',
      'Karakter dizileri üzerindeki yerleşik metotlar (`strip()`, `split(",")`, `join()`, `replace()`) veri temizlemeyi tek satıra indirir. Ayrıca `import math` ve `import random` ile karekök, trigonometrik işlemler ve rastgele sayı üretimi kolayca projeye eklenir.',
    ],
    keyTakeaways: [
      '`range(baslangic, bitis, adim)` üst sınırı hariç tutar; 1’den 5’e kadar saymak için `range(1, 6)` yazılır.',
      'Metin listesini tek metne çevirmek için `", ".join(liste)` kullanmak döngüde `+` eklemekten çok daha hızlıdır.',
      '`random.randint(1, 10)` her iki sınırı da (1 ve 10) dahil ederek rastgele tamsayı üretir.',
    ],
    codeExample: `import math

etiketler = "  c, python, sql  ".strip().split(", ")
temiz = " | ".join(e.upper() for e in etiketler)
print(f"{temiz} -> sqrt(81) = {int(math.sqrt(81))}")`,
    expectedOutput: 'C | PYTHON | SQL -> sqrt(81) = 9',
  },
  {
    id: 'python-ch8',
    languageId: 'python',
    chapterNumber: 8,
    title: 'Kurulum, Çalışma Mantığı ve Karar Yapıları (if / elif / else)',
    readMinutes: 5,
    subtitle: 'Python + IDE kurulumu, mantıksal koşullar ve adım adım hesap makinesi uygulaması',
    paragraphs: [
      'Python yorumlayıcı (interpreter) tabanlı bir dildir: yazdığın `.py` dosyasını satır satır okur ve anında çalıştırır. Kurulum aşamasında resmi Python sürümü yüklenirken Windows’ta "Add Python to PATH" kutucuğunun işaretlenmesi terminalden `python` komutunu her klasörde kullanabilmeni sağlar; kod yazımı için PyCharm veya VS Code gibi bir IDE tercih edilir.',
      'Gerçek hayat uygulamalarında programın farklı durumlara göre karar vermesi `if`, `elif` ve `else` bloklarıyla kurulur. Karşılaştırma operatörleri (`==`, `!=`, `<`, `>=`) ile mantıksal bağlaçlar (`and`, `or`, `not`) birleştirilerek yaş/koşul denetimi veya dört işlem hesap makinesi gibi etkileşimli programlar kolayca yazılır.',
    ],
    keyTakeaways: [
      'Koşullu zincirde (`if / elif / else`) üstten aşağıya doğru İLK doğru olan dal çalışır, diğerleri atlanır.',
      'Eşitlik kontrolünde tek `=` atama, çift `==` karşılaştırma yapar; koşul içinde daima `==` yazılır.',
      'Hesap makinesi veya bölme işlemlerinde sıfıra bölme (`b == 0`) durumunu mutlaka `if` ile kontrol et.',
    ],
    codeExample: `sayi1, sayi2 = 24.0, 6.0
islem = "/"

if islem == "+":
    sonuc = sayi1 + sayi2
elif islem == "-":
    sonuc = sayi1 - sayi2
elif islem == "*":
    sonuc = sayi1 * sayi2
elif islem == "/":
    sonuc = sayi1 / sayi2 if sayi2 != 0 else "Sıfıra bölünemez"
else:
    sonuc = "Geçersiz işlem"

print(f"{sayi1} {islem} {sayi2} = {sonuc}")`,
    expectedOutput: '24.0 / 6.0 = 4.0',
  },
  {
    id: 'python-ch9',
    languageId: 'python',
    chapterNumber: 9,
    title: 'while Döngüsü, Sayaç Mantığı ve İnteraktif Uygulama Akışı',
    readMinutes: 5,
    subtitle: 'Koşul tabanlı tekrar, sonsuz döngü koruması, break / continue ve menü tasarımı',
    paragraphs: [
      'Tekrar sayısı baştan belliyse `for` döngüsü, işlem belirli bir koşul sağlandığı sürece devam edecekse (örneğin kullanıcı "çıkış" yazana veya doğru parolayı girene kadar) `while` döngüsü kullanılır.',
      '`while` döngüsünde koşulu etkileyen değişken mutlaka döngü gövdesinde güncellenmelidir; aksi hâlde program sonsuz döngüye girer. Gerektiğinde `break` döngüyü anında sonlandırır, `continue` ise yalnızca o adımı atlayıp başa döner.',
    ],
    keyTakeaways: [
      'Her `while` döngüsünde mutlaka bir durma koşulu (sayaç artışı veya `break` çıkışı) bulunmalıdır.',
      'Kullanıcı girdisini doğrulayan uygulamalarda `while True:` açıp geçerli veri geldiğinde `break` ile çıkmak çok temiz bir kalıptır.',
      'Sayaç ve toplam değişkenlerini döngüden ÖNCE (`sayac = 0`, `toplam = 0`) sıfırlayarak başlat.',
    ],
    codeExample: `hedef = 7
denemeler = [3, 9, 7, 2]
sayac = 0

while sayac < len(denemeler):
    tahmin = denemeler[sayac]
    sayac += 1
    if tahmin == hedef:
        print(f"Doğru tahmin ({tahmin}) {sayac}. denemede bulundu!")
        break`,
    expectedOutput: 'Doğru tahmin (7) 3. denemede bulundu!',
  },
  {
    id: 'python-ch10',
    languageId: 'python',
    chapterNumber: 10,
    title: 'Standart & Özel Kütüphaneler ve 12 Try-Except Hata Türü',
    readMinutes: 6,
    subtitle: 'time, sys, os, math, random, string, re, assert, locale, errno ve 12 istisna sınıfı (Öğr. Gör. Ali Çetinkaya Rehberi)',
    paragraphs: [
      'Python zengin standart kütüphanesiyle ek kurulum gerektirmeden güçlü araçlar sunar: genel amaçlı `time` (`time()`, `localtime()`, `strftime()`, `sleep()`), `sys` (`argv`, `exit()`, `getsizeof()`), `os` (`mkdir()`, `remove()`, `system()`, `getcwd()`), `math` (`sqrt()`, `pow()`, `sin()`, `log()`, `ceil()`), `random` (`random()`, `randint()`, `choice()`, `shuffle()`) ve `builtins` (`len()`, `type()`, `input()`, `print()`); özel amaçlı olarak da `string` (`ascii_letters`, `digits`, `punctuation`), `re` (`match()`, `search()`, `findall()`, `sub()`), `assert`, `locale` (`setlocale()`, `localeconv()`) ve `errno` (`os.strerror()`) modülleri kullanılır.',
      'Kullanıcı girdisi veya dış kaynak hatalarında programın çökmesini önlemek için `try-except` bloğu içinde 12 temel hata türü hedef alınır: `ValueError` (`int("merhaba")`), `TypeError` (`"Ali" + 5`), `ZeroDivisionError` (`10 / 0`), `IndexError` (`[1,2,3][5]`), `KeyError` (`{"ad":"Ali"}["soyad"]`), `NameError`, `AttributeError` (`"Ali".append("x")`), `FileNotFoundError`, `ImportError`, `IndentationError`, `SyntaxError` ve tüm hataların üst sınıfı olan `Exception`.',
    ],
    keyTakeaways: [
      'Kullanıcıdan `int(input(...))` ile sayı okurken harf girilme ihtimaline karşı daima `except ValueError:` kullanın.',
      'Düzenli ifadeler (`re.findall`, `re.sub`) ve hazır karakter kümeleri (`string.digits`, `string.ascii_letters`) metin doğrulamayı tek satıra indirir.',
      '`assert kosul, "Hata mesajı"` geliştirme aşamasında varsayımları doğrulamak için C’deki `assert.h` gibi çalışır.',
    ],
    codeExample: `import re
import string

def guvenli_tamsayi_oku(metin: str) -> int | str:
    try:
        return int(metin)
    except ValueError:
        rakamlar = "".join(re.findall(r"\\d+", metin))
        return f"ValueError yakalandı -> Rakamlar: {rakamlar} (Havuz: {string.digits[:5]}...)"

print(guvenli_tamsayi_oku("42"))
print(guvenli_tamsayi_oku("Not: 95 puan"))`,
    expectedOutput: '42\nValueError yakalandı -> Rakamlar: 95 (Havuz: 01234...)',
  },
  {
    id: 'python-ch11',
    languageId: 'python',
    chapterNumber: 11,
    title: 'Uygulamalı Algoritma Örnekleri: Bubble Sort, Sayı Tahmin & Taş-Kağıt-Makas',
    readMinutes: 6,
    subtitle: 'Tek-çift sayacı, eksik/fazla veri kontrolü, kabarcık sıralama ve skor takipli oyun döngüleri',
    paragraphs: [
      'Kullanıcıdan döngüyle alınan sayıların `try-except ValueError` ile doğrulanıp listeye eklenmesi (`sayilar.append(sayi)`), istenen adetle girilen geçerli sayı adedinin (`len(sayilar)`) karşılaştırılması, `sum(sayilar) / len(sayilar)` ile ortalama hesabı ve `% 2 == 0` ile tek/çift sayaçlarının ayrıştırılması algoritma geliştirmenin temel taşlarıdır.',
      'Listeyi hazır metot kullanmadan küçükten büyüğe sıralamak için iç içe iki `for` döngüsüyle Kabarcık Sıralama (Bubble Sort: `if sayilar[j] > sayilar[j + 1]: sayilar[j], sayilar[j + 1] = sayilar[j + 1], sayilar[j]`) uygulanır. Etkileşimli oyunlarda ise `random.randint(1, 10)` ile Sayı Tahmin Oyunu ve `random.choice(["taş", "kağıt", "makas"])` ile skor takipli Taş-Kağıt-Makas döngüsü kurulur.',
    ],
    keyTakeaways: [
      'Python’da iki eleman takası geçici değişken gerektirmeden `sayilar[j], sayilar[j + 1] = sayilar[j + 1], sayilar[j]` ile tek satırda yapılır.',
      'Sayı tahmin oyununda `while tahmin != hedef_sayi:` döngüsü içinde `tahmin < hedef_sayi` ve `tahmin > hedef_sayi` yönlendirmeleriyle arama aralığı daraltılır.',
      'Taş-Kağıt-Makas oyununda `if oyuncu_secimi in ["çık", "q"]: break` ile güvenli çıkış, `if oyuncu_secimi not in secenekler: continue` ile hatalı giriş koruması sağlanır.',
    ],
    codeExample: `sayilar = [42, 15, 8, 99, 23, 4]
tek_sayac = sum(1 for s in sayilar if s % 2 != 0)
cift_sayac = sum(1 for s in sayilar if s % 2 == 0)

# Bubble Sort ile küçükten büyüğe sıralama
for i in range(len(sayilar)):
    for j in range(len(sayilar) - 1):
        if sayilar[j] > sayilar[j + 1]:
            sayilar[j], sayilar[j + 1] = sayilar[j + 1], sayilar[j]

print(f"Sıralı: {sayilar} | Tek: {tek_sayac}, Çift: {cift_sayac}, Ort: {sum(sayilar)/len(sayilar):.1f}")`,
    expectedOutput: 'Sıralı: [4, 8, 15, 23, 42, 99] | Tek: 3, Çift: 3, Ort: 31.8',
  },
  {
    id: 'python-ch12',
    languageId: 'python',
    chapterNumber: 12,
    title: 'Veri Bilimi: NumPy Dizileri, Pandas DataFrame, İstatistik ve Veri Manipülasyonu',
    readMinutes: 7,
    subtitle: 'MEB Yapay Zekâ Uygulamaları (Ünite 1–3 & 6): NumPy, Pandas loc/iloc, IQR aykırı değer ve One-Hot/StandardScaler',
    paragraphs: [
      'Veri bilimi döngüsü araştırma sorusu sorma, veri toplama/düzenleme, keşifçi veri analizi (EDA) ve çıkarım adımlarından oluşur. Python’da `import numpy as np` ile çok boyutlu diziler (`np.array`, `zeros`, `ones`, `full`, `arange`, `linspace`, `random.randint`, `reshape`, `concatenate`, `split`/`vsplit`/`hsplit`, `np.sort`) C hızında işlenir; `import pandas as pd` ile `DataFrame` üzerinde `head()`, `info()`, `describe()`, `query()`, `isin()`, etiket tabanlı `loc[satir, sutun]`, indeks tabanlı `iloc[satir, sutun]`, `pd.concat()` ve ortak anahtarlı `pd.merge()` kullanılır.',
      'Temel istatistikte merkezî eğilim ölçüleri (`mean()`, `mode()`, `median()`) ve yayılım ölçüleri (`var()`, `std()`, açıklık `max - min`, çeyrekler açıklığı `IQR = Q3 - Q1`) hesaplanır. Veri manipülasyonunda eksik veriler (`isnull()`, `dropna()`, `fillna(median/bfill/ffill)`) ve IQR sınırları (`Q1 - 1.5*IQR`, `Q3 + 1.5*IQR`) dışındaki aykırı değerler `np.where()` ile baskılanır; kategorik sütunlar `pd.get_dummies()` (One-Hot) veya `LabelEncoder` ile sayısallaştırılıp `StandardScaler` / `normalize` ile ölçeklenir.',
    ],
    keyTakeaways: [
      'Pandas’ta `loc[2:4, "Ad":"Puan"]` bitiş etiketini DAHİL ederken, tam sayı indeksli `iloc[2:5, 0:3]` Python dilimleme kuralıyla bitiş indeksini HARİÇ tutar.',
      'Örneklem varyansı ($S^2$) kareli sapmalar toplamını $n - 1$’e böler (`df.var()`); karekökü standart sapmayı (`df.std()`) verir.',
      'Aykırı değerleri veri setinden silmek yerine `np.where(df["x"] > ust, ust, df["x"])` ile alt/üst eşiklere baskılamak veri kaybını önler.',
    ],
    codeExample: `import numpy as np

veriler = np.array([12.0, 15.0, 14.0, 16.0, 15.0, 13.0, 95.0])  # 95.0 aykırı değer
q1, q3 = np.percentile(veriler, [25, 75])
iqr = q3 - q1
alt_sinir, ust_sinir = q1 - 1.5 * iqr, q3 + 1.5 * iqr
baskilanmis = np.where(veriler > ust_sinir, ust_sinir, np.where(veriler < alt_sinir, alt_sinir, veriler))
print(f"Q1={q1:.1f}, Q3={q3:.1f}, IQR={iqr:.1f}, Üst={ust_sinir:.1f} -> {np.round(baskilanmis, 1).tolist()}")`,
    expectedOutput: 'Q1=13.5, Q3=15.5, IQR=2.0, Üst=18.5 -> [12.0, 15.0, 14.0, 16.0, 15.0, 13.0, 18.5]',
  },
  {
    id: 'python-ch13',
    languageId: 'python',
    chapterNumber: 13,
    title: 'Veri Görselleştirme (Matplotlib/Seaborn) ve Makine Öğrenmesi (Scikit-Learn)',
    readMinutes: 7,
    subtitle: 'MEB Yapay Zekâ Uygulamaları (Ünite 4–5 & 8): Grafikler, Regresyon, Sınıflandırma, Karmaşıklık Matrisi & K-Means',
    paragraphs: [
      'Veri hikâyesi anlatıcılığında `matplotlib.pyplot as plt` ve `seaborn as sns` ile zaman serileri için Çizgi Grafiği (`plt.plot`, `linestyle="--"`), frekans dağılımı için Histogram (`plt.hist(bins=10)`), çeyreklikler ve aykırı değerler için Kutu Grafiği (`sns.boxplot`), kategorik kıyas için Bar Grafiği (`plt.bar`) ve iki sayısal değişken arasındaki korelasyon (`df.corr()`) için Saçılma Grafiği (`sns.scatterplot(hue=...)`) çizilir.',
      'Makine öğrenmesinde veriler `train_test_split(x, y, test_size=0.2, random_state=42)` ile %80 eğitim / %20 test olarak ayrılır. Tahmin (regresyon) için Basit/Çoklu Doğrusal Regresyon (`LinearRegression()`), `DecisionTreeRegressor` ve `RandomForestRegressor(n_estimators=100)`; sınıflandırma için `LogisticRegression`, `DecisionTreeClassifier`, `RandomForestClassifier`, `KNeighborsClassifier` (KNN), `SVC` (SVM) ve `GaussianNB` (Naive Bayes) kullanılır. Performans Karmaşıklık Matrisi (DP, YP, DN, YN), Doğruluk, Kesinlik, Duyarlılık ve $F_1$ Skoru ile ölçülür; denetimsiz öğrenmede ise `KMeans` kümeleme ve 16 renkli görüntü sıkıştırma uygulanır.',
    ],
    keyTakeaways: [
      'İki değişken arasında yüksek korelasyon ($r \\approx \\pm 1$) bulunması tek başına nedensellik (sebep-sonuç) kanıtı değildir.',
      '$F_1$ Skoru, Kesinlik ($\\frac{DP}{DP+YP}$) ve Duyarlılık ($\\frac{DP}{DP+YN}$) metriklerinin harmonik ortalamasıdır: $2 \\cdot \\frac{\\text{Kesinlik} \\cdot \\text{Duyarlılık}}{\\text{Kesinlik} + \\text{Duyarlılık}}$.',
      'K-Means görüntü sıkıştırmada $(Y \\times G, 3)$ boyutuna açılan RGB pikseller $k=16$ küme merkezine (`cluster_centers_`) atanarak $16.7$ milyon renkten 16 renge indirgenir.',
    ],
    codeExample: `dp, yp, dn, yn = 123, 9, 52, 8  # MEB Ünite 8 Diyabet Karmaşıklık Matrisi
dogruluk = (dp + dn) / (dp + yp + dn + yn)
kesinlik = dp / (dp + yp)
duyarlilik = dp / (dp + yn)
f1_skoru = 2 * (kesinlik * duyarlilik) / (kesinlik + duyarlilik)
print(f"Doğruluk: {dogruluk:.4f} | Kesinlik: {kesinlik:.4f} | Duyarlılık: {duyarlilik:.4f} | F1: {f1_skoru:.4f}")`,
    expectedOutput: 'Doğruluk: 0.9115 | Kesinlik: 0.9318 | Duyarlılık: 0.9389 | F1: 0.9354',
  },
  {
    id: 'python-ch14',
    languageId: 'python',
    chapterNumber: 14,
    title: 'Yapay Zekâ Tabanlı Oyun Geliştirme (FSM, Minimaks) ve NLP Sohbet Robotları',
    readMinutes: 7,
    subtitle: 'MEB Yapay Zekâ Uygulamaları (Ünite 9): Sonlu Durum Makinesi, Minimaks Tic-Tac-Toe, Duygu Analizi & ChatterBot',
    paragraphs: [
      'Oyunlarda yapay zekâ ve NPC (Oyuncu Olmayan Karakter) davranışları Sonlu Durum Makinesi (FSM: Durum, Geçiş, Eylem), Arama Ağaçları ve Minimaks (Minimax) algoritmasıyla modellenir. Sıfır toplamlı iki oyunculu Tic-Tac-Toe oyununda `minimax(board, depth, is_maximizing)` özyinelemeli (recursive) fonksiyonu AI (`O`) için puanı maksimize (`max`), rakip (`X`) için minimize (`min`) ederek yenilmez hamleyi seçer; Alpha-Beta budaması gereksiz dalları keser.',
      'Doğal Dil İşleme (NLP) tabanlı sohbet robotları 1950 Alan Turing Testi ("Taklitçilik Oyunu") vizyonuna dayanır: `match-case` ve `datetime` kullanan Kural Tabanlı botlar, karar ağacıyla arıza/uçuş çözen Örüntü Eşleştirme botları, pozitif (`+1`) / negatif (`-1`) / nötr (`0`) kelime sözlüğüyle çalışan Duygu Analizi algoritmaları ve özel JSON veri kümesiyle (`ListTrainer`) eğitilen `ChatterBot` asistanları geliştirilir.',
    ],
    keyTakeaways: [
      'Minimaks algoritmasında AI kazanırsa `+1`, insan kazanırsa `-1`, beraberlikte `0` döner; her olası hamleden sonra tahta hücresi `" "` olarak geri alınır (backtracking).',
      'Kullanıcı duygu analizinde cümle `.lower().split()` ile kelimelere ayrılır ve sözlükteki `+1 / -1 / 0` değerleri toplanarak genel duygu durumu belirlenir.',
      '`ChatterBot` eğitiminde `ListTrainer` sıralı soru-cevap çiftlerini öğrenir ve yeni sorulara en yakın örüntüyle yanıt üretir.',
    ],
    codeExample: `duygu_sozlugu = {"harika": 1, "hızlı": 1, "teşekkürler": 1, "kötü": -1, "yavaş": -1, "bozuk": -1}

def duygu_analizi(cumle: str) -> str:
    kelimeler = cumle.lower().replace(",", "").replace(".", "").split()
    puan = sum(duygu_sozlugu.get(k, 0) for k in kelimeler)
    durum = "Pozitif" if puan > 0 else ("Negatif" if puan < 0 else "Nötr")
    return f"Puan: {puan:+d} ({durum})"

print(duygu_analizi("Sistem harika ve çok hızlı çalışıyor, teşekkürler."))
print(duygu_analizi("Bağlantı çok yavaş ve ekran bozuk."))`,
    expectedOutput: 'Puan: +3 (Pozitif)\nPuan: -2 (Negatif)',
  },

  // ==================== JAVASCRIPT ====================
  {
    id: 'js-ch1',
    languageId: 'javascript',
    chapterNumber: 1,
    title: 'Değişken Kapsamı (const / let) ve Tür Sistemi',
    readMinutes: 4,
    subtitle: 'Blok kapsamı, ilkel türler ve === sıkı eşitliği',
    paragraphs: [
      'Modern JavaScript (ES6+) kodlarında eski `var` yerine blok kapsamlı `const` ve `let` kullanılır. Yeniden atanmayacak tüm referanslar varsayılan olarak `const` ile tanımlanır.',
      'JavaScript dinamik ve zayıf türlüdür; `==` operatörü karşılaştırma öncesi otomatik tür dönüşümü (coercion) yaparak beklenmedik sonuçlar (`"0" == false` -> `true`) üretebilir. Bu nedenle her zaman `===` kullanılır.',
    ],
    keyTakeaways: [
      '`const` nesnenin kendisini değil değişken bağlantısını sabitler; dizi içeriği hâlâ değiştirilebilir.',
      'Tüm sayılar 64-bit IEEE 754 kayan noktalıdır; `0.1 + 0.2 === 0.30000000000000004` davranışına dikkat edin.',
      'Değer eşitliğinde daima `===` ve `!==` operatörlerini tercih edin.',
    ],
    codeExample: `const proje = "Algoritma Lab";
let puan = 85;
puan += 10;
console.log(\`\${proje}: \${puan} (esit mi: \${"95" === puan})\`);`,
    expectedOutput: 'Algoritma Lab: 95 (esit mi: false)',
  },
  {
    id: 'js-ch2',
    languageId: 'javascript',
    chapterNumber: 2,
    title: 'Fonksiyonlar, Kapanışlar (Closures) ve Dizi Metotları',
    readMinutes: 5,
    subtitle: 'Ok fonksiyonları, map / filter / reduce ve closure mantığı',
    paragraphs: [
      'JavaScript’te fonksiyonlar değişkenlere atanabilir, parametre olarak geçilebilir ve tanımlandıkları dıştaki kapsamın değişkenlerini hatırlayabilir (Closure).',
      'Dizileri dönüştürürken klasik `for` döngüleri yanında orijinal diziyi bozmayan `map`, `filter`, `some`, `every` ve `reduce` yüksek mertebe metotları temiz veri akışları kurar.',
    ],
    keyTakeaways: [
      'Ok fonksiyonları (`x => x * 2`) kendi `this` bağlamını oluşturmaz, dış kapsamı korur.',
      '`Array.prototype.sort()` parametre verilmezse sayıları alfabetik sıralar! Sayısal sıralama için `.sort((a, b) => a - b)` yazın.',
      'Spread operatörü (`[...dizi]`, `{ ...nesne }`) sığ (shallow) kopya oluşturur.',
    ],
    codeExample: `const notlar = [100, 25, 9, 42];
const sirali = [...notlar].sort((a, b) => a - b);
console.log(sirali.filter(n => n >= 25));`,
    expectedOutput: '[25, 42, 100]',
  },
  {
    id: 'js-ch3',
    languageId: 'javascript',
    chapterNumber: 3,
    title: 'Nesneler, Map / Set ve Yapısal Parçalama (Destructuring)',
    readMinutes: 4,
    subtitle: 'Destructuring, optional chaining (?.) ve nullish coalescing (??)',
    paragraphs: [
      'Destructuring sözdizimi nesne ve dizi elemanlarını tek satırda anlamlı değişkenlere ayırır. İç içe nesnelerde `null`/`undefined` çökmesini önlemek için `?.` (optional chaining) ve varsayılan değer için `??` kullanılır.',
      'Sık ekleme/silme yapılan anahtar-değer eşlemelerinde düz nesne yerine `Map`, benzersiz eleman koleksiyonlarında `Set` daha güvenilir ve hızlıdır.',
    ],
    keyTakeaways: [
      '`??` yalnızca `null` ve `undefined` durumunda devreye girer; `0` veya `""` değerlerini korur (`||` ise ezer).',
      '`new Set(dizi)` ile yinelenen değerler tek satırda temizlenebilir.',
      'Anahtar varlığını kontrol etmek için `map.has(k)` kullanmak 0 indeks tuzağını önler.',
    ],
    codeExample: `const kullanici = { ad: "Selin", skor: 0 };
const { ad, skor } = kullanici;
const gosterilen = skor ?? 100; // 0 korunur!
console.log(ad, gosterilen);`,
    expectedOutput: 'Selin 0',
  },
  {
    id: 'js-ch4',
    languageId: 'javascript',
    chapterNumber: 4,
    title: 'Asenkron JavaScript: Event Loop, Promise ve async/await',
    readMinutes: 5,
    subtitle: 'Tek iş parçacıklı olay döngüsü ve ağ istekleri',
    paragraphs: [
      'JavaScript tek iş parçacıklı (single-threaded) çalışır; uzun süren ağ ve zamanlayıcı işlemleri Event Loop (Olay Döngüsü) üzerinden ana akışı kilitlemeden yönetilir.',
      '`Promise` nesnesi gelecekte tamamlanacak bir işlemin sonucunu temsil eder. `async / await` sözdizimi Promise zincirlerini senkron kod kadar okunaklı kılar; hatalar `try / catch` ile yakalanır.',
    ],
    keyTakeaways: [
      'Birbirinden bağımsız iki asenkron isteği sırayla beklemek yerine `Promise.all([a, b])` ile paralel çalıştırın.',
      '`fetch` HTTP 404/500 hatalarında otomatik reject etmez; `if (!res.ok)` kontrolü şarttır.',
      'Mikro görevler (`Promise.then`) makro görevlerden (`setTimeout`) önce yürütülür.',
    ],
    codeExample: `async function veriGetir() {
  const [a, b] = await Promise.all([
    Promise.resolve(12),
    Promise.resolve(18),
  ]);
  return a + b;
}
veriGetir().then(console.log);`,
    expectedOutput: '30',
  },
  {
    id: 'js-ch5',
    languageId: 'javascript',
    chapterNumber: 5,
    title: 'ES Modülleri, Değişmezlik ve Güvenli Web Mimarisi',
    readMinutes: 5,
    subtitle: 'import/export, saf fonksiyonlar ve XSS savunması',
    paragraphs: [
      'Modern JavaScript projeleri tek büyük dosya yerine ES Modülleri (`export` / `import`) ile sorumluluk bazlı parçalara bölünür. Her modül yalnızca kendi dışa aktardığı arayüzü paylaşır.',
      'Tarayıcı tarafında kullanıcıdan gelen metinler asla `innerHTML` ile doğrudan sayfaya basılmaz; `textContent` veya framework bağlamaları kullanılarak XSS saldırıları engellenir.',
    ],
    keyTakeaways: [
      'Orijinal diziyi değiştiren `push`/`sort`/`splice` yerine yeni kopya üreten `toSorted` ve spread sözdizimini tercih edin.',
      'Ağ isteklerinde zaman aşımı (`AbortController`) ve hata durumu (`try / catch`) her zaman yönetilmelidir.',
      'Tarayıcı `localStorage` hassas gizli anahtarları saklamak için uygun değildir; yalnızca güvenli istemci tercihlerini tutar.',
    ],
    codeExample: `export function ortalamaHesapla(degerler) {
  if (degerler.length === 0) return 0;
  return degerler.reduce((t, x) => t + x, 0) / degerler.length;
}
console.log(ortalamaHesapla([80, 90, 100]));`,
    expectedOutput: '90',
  },

  // ==================== PHP ====================
  {
    id: 'php-ch1',
    languageId: 'php',
    chapterNumber: 1,
    title: 'Sunucu-İstemci Mimarisi, Temel Sözdizimi, Değişkenler ve Sabitler',
    readMinutes: 5,
    subtitle: 'Sunucu taraflı çalışma, <?php etiketleri, yorum satırları, $ değişkenler, gettype / isset ve sabitler',
    paragraphs: [
      'PHP, tarayıcıda (istemcide) değil web sunucusunda çalışan sunucu taraflı bir dildir. Kullanıcı bir sayfayı istediğinde sunucu `<?php ... ?>` bloklarını (veya HTML içine gömülü kısa yazdırma etiketi `<?= ... ?>`) çalıştırır, hesaplamaları tamamlar ve tarayıcıya yalnızca oluşan saf HTML/JSON çıktısını gönderir.',
      'Tüm değişkenler `$` işaretiyle başlar, harf veya alt çizgiyle devam eder ve büyük-küçük harfe duyarlıdır (`$not` ile `$Not` farklıdır). Değişkenin türünü görmek için `gettype()`, tanımlı olup olmadığını kontrol etmek için `isset()`, bellekten silmek için `unset()` kullanılır; değişmeyecek değerler `const` veya `define()` ile sabitlenir.',
    ],
    keyTakeaways: [
      'Her PHP komutu noktalı virgül (`;`) ile sonlanır; tek satırlık yorumlar `//` veya `#`, çok satırlı yorumlar `/* ... */` ile yazılır.',
      'Dosya başına `declare(strict_types=1);` yazmak fonksiyon çağrılarında sessiz tür dönüşümlerini kapatır.',
      'Metin birleştirme `+` ile değil nokta (`.`) operatörüyle yapılır (`"Merhaba " . $ad`).',
    ],
    codeExample: `<?php
declare(strict_types=1);

const KDV_ORANI = 0.20;          // Sabit tanimi
$ogrenciAdi = "Zehra";           // Degisken ($)
$tutar = 150.0;                  // Ondalik sayi

/* Sunucuda hesaplanip cikti uretilir */
$toplam = $tutar * (1 + KDV_ORANI);
echo $ogrenciAdi . " - Toplam: " . number_format($toplam, 2);`,
    expectedOutput: 'Zehra - Toplam: 180.00',
  },
  {
    id: 'php-ch6',
    languageId: 'php',
    chapterNumber: 2,
    title: 'Operatörler, Karar Kontrol Yapıları ve Döngüler',
    readMinutes: 5,
    subtitle: 'if-elseif-else, switch-case, while, do-while, for, foreach ve break/continue',
    paragraphs: [
      'PHP’de aritmetik (`+`, `-`, `*`, `/`, `%`, `**`), atama (`=`, `+=`, `.=`) ve mantıksal (`&&`, `||`, `!`) operatörler karar akışını kurar. Karşılaştırmalarda gevşek eşitlik (`==`) yerine hem değer hem türü kontrol eden sıkı eşitlik (`===`) ve sıkı eşitsizlik (`!==`) kullanmak sürpriz hataları önler.',
      'Koşullu dallanma `if / elseif / else` ve sabit değer eşleştirmeleri `switch-case` ile kurulur. Tekrar sayısı belliyse `for`, koşula bağlıysa `while` (veya en az bir kez çalışacak `do-while`), diziler üzerinde gezmek içinse doğrudan `foreach` tercih edilir.',
    ],
    keyTakeaways: [
      '`"0" == false` gevşek karşılaştırmada `true` dönerken `"0" === false` sıkı karşılaştırmada güvenli biçimde `false` döner.',
      'Üçlü koşul (`$durum = $puan >= 50 ? "Geçti" : "Kaldı";`) ve null birleştirme (`$ad = $_GET["ad"] ?? "Misafir";`) kodu sadeleştirir.',
      '`break` döngüyü veya `switch` dalını sonlandırır; `continue` yalnızca mevcut adımı atlayıp sonraki tura geçer.',
    ],
    codeExample: `<?php
$notlar = [85, 42, 96, 70];
$gecenler = 0;

for ($i = 0; $i < count($notlar); $i++) {
    if ($notlar[$i] >= 50) {
        $gecenler++;
    }
}
echo "Gecen sayisi: " . $gecenler;`,
    expectedOutput: 'Gecen sayisi: 3',
  },
  {
    id: 'php-ch2',
    languageId: 'php',
    chapterNumber: 3,
    title: 'İlişkisel Diziler (=>) ve Veri İşleme',
    readMinutes: 4,
    subtitle: 'Sıralı hash haritası, anahtar => değer eşlemesi ve dizi fonksiyonları',
    paragraphs: [
      'PHP’de diziler hem 0 tabanlı indeksli liste hem de `anahtar => deger` çiftlerinden oluşan sıralı hash haritası (associative array) olarak çalışır. `=>` operatörü her anahtarı kendi değerine açıkça bağlar.',
      '`foreach ($dizi as $anahtar => $deger)` döngüsüyle anahtar ve değerlere aynı anda erişilebilir; `array_map`, `array_filter`, `array_reduce` ve `arsort` gibi yerleşik C tabanlı fonksiyonlar yüksek hızda veri işler.',
    ],
    keyTakeaways: [
      'Olmayan anahtara erişirken uyarı almamak için `$dizi["anahtar"] ?? 0` (null coalescing) kullanın.',
      '`arsort` değerlere göre azalan sıralarken anahtar-değer bağını korur.',
      'Türkçe karakter içeren metinlerde `strlen`/`strtolower` yerine `mb_strlen`/`mb_strtolower` seçin.',
    ],
    codeExample: `<?php
$puanlar = [
    "Algoritma"  => 90,
    "Veritabani" => 96,
];
arsort($puanlar);
foreach ($puanlar as $ders => $p) {
    echo "$ders: $p\\n";
}`,
    expectedOutput: 'Veritabani: 96\nAlgoritma: 90',
  },
  {
    id: 'php-ch8',
    languageId: 'php',
    chapterNumber: 4,
    title: 'Fonksiyonlar, Değişken Kapsamı ve HTML–PHP Entegrasyonu',
    readMinutes: 5,
    subtitle: 'Parametre aktarımı (değer / referans), varsayılan değer, yerel/global/static kapsam ve HTML şablonlama',
    paragraphs: [
      'Aynı hesaplamayı veya HTML kartını farklı sayfalarda tekrar tekrar yazmak yerine `function` ile kendi yeniden kullanılabilir bloklarını tanımlarsın. Fonksiyonlar varsayılan parametre (`float $kdv = 0.20`) alabilir ve `return` ile sonucu çağıran satıra geri gönderir; dışarıdaki değişkenin kendisini güncellemek gerektiğinde parametre başına `&` (referansla aktarım) konur.',
      'Bir fonksiyon içinde tanımlanan değişkenler yerel (local) kapsamdadır ve dışarıdan görünmez; fonksiyon çağrıları arasında değerini koruması istenen yerel sayaçlar `static` ile işaretlenir. Web sayfalarında ise PHP hesaplamasını üste yazıp HTML içinde `<?= htmlspecialchars($deger) ?>` ile temiz görünüm üretmek kodu düzenli tutar.',
    ],
    keyTakeaways: [
      'Dış değişkenlere `global` ile doğrudan bağlanmak yerine veriyi parametre olarak verip `return` ile geri almak kodu öngörülebilir kılar.',
      'Varsayılan parametreler her zaman parametre listesinin en sağına yazılır (`function selam($ad, $unvan = "Mühendis")`).',
      'HTML içine PHP gömerken `include` / `require_once` ile ortak başlık (header) ve altbilgi (footer) tek yerden yönetilir.',
    ],
    codeExample: `<?php
function ortalamaHesapla(float $vize, float $final, float $vizeOrani = 0.4): float {
    return ($vize * $vizeOrani) + ($final * (1 - $vizeOrani));
}

$sonuc = ortalamaHesapla(80, 90);
echo "Donem Ortalamasi: " . number_format($sonuc, 1);`,
    expectedOutput: 'Donem Ortalamasi: 86.0',
  },
  {
    id: 'php-ch7',
    languageId: 'php',
    chapterNumber: 5,
    title: 'HTML–PHP Formları ($_GET / $_POST), Oturumlar ve Dosya İşlemleri',
    readMinutes: 5,
    subtitle: '<form action/method>, isset / empty, $_SESSION, $_COOKIE ve dosya okuma-yazma',
    paragraphs: [
      'HTML sayfasındaki `<form action="kayit.php" method="POST">` etiketi kullanıcının `<input>`, `<select>` veya `<textarea>` alanlarına yazdığı veriyi sunucudaki PHP dosyasına gönderir. Adres çubuğunda görünen arama filtreleri için `$_GET`, parola ve kayıt bilgileri için `$_POST` kullanılır; formun gerçekten gönderilip gönderilmediği `isset()` ve alanın boş olup olmadığı `empty()` ile denetlenir.',
      'HTTP her istekte kullanıcıyı unuttuğu için giriş bilgisini korumak adına sunucuda `session_start()` ile `$_SESSION`, tarayıcıda ise `setcookie()` ile çerezler (`$_COOKIE`) kullanılır. Sunucuya dosya yükleme işlemleri `$_FILES` ile, metin/kayıt dosyası okuma-yazma işlemleri ise `fopen`/`fwrite`/`fclose` veya pratik `file_put_contents()` fonksiyonlarıyla yapılır.',
    ],
    keyTakeaways: [
      'Formdan gelen hiçbir veri doğrudan ekrana yazdırılmaz; önce `isset()`/`trim()` ile denetlenip `htmlspecialchars()` ile güvenli hale getirilir.',
      'Parola, kişisel bilgi veya dosya (`enctype="multipart/form-data"`) gönderen formlarda her zaman `method="POST"` kullanılır.',
      '`$_SESSION` kullanmadan önce sayfanın en üstünde mutlaka `session_start();` çağrılmalıdır.',
    ],
    codeExample: `<?php
session_start();
if (isset($_POST["ad"]) && !empty(trim($_POST["ad"]))) {
    $temizAd = htmlspecialchars(trim($_POST["ad"]), ENT_QUOTES, "UTF-8");
    $_SESSION["kullanici"] = $temizAd;
    echo "Hos geldin " . $_SESSION["kullanici"] . " (" . date("Y") . ")";
} else {
    echo "Lutfen adinizi giriniz.";
}`,
    expectedOutput: 'Hos geldin Zehra (2026)',
  },
  {
    id: 'php-ch3',
    languageId: 'php',
    chapterNumber: 6,
    title: 'Sınıf, Nesne, Kapsülleme ve Kalıtım (OOP Temelleri)',
    readMinutes: 5,
    subtitle: 'class, new, $this, __construct, public/private/protected, extends ve modern readonly',
    paragraphs: [
      'Nesne Yönelimli Programlamada (OOP) bir `class` (sınıf) taslak şablondur; `new` anahtar kelimesiyle bu şablondan üretilen her gerçek örnek bir nesnedir. Sınıf içindeki metotlar o nesnenin kendi özelliklerine `$this->ozellik` sözdizimiyle erişir; `__construct()` yapıcı metodu nesne oluşurken ilk değerleri atar.',
      'Veri güvenliği için erişim belirleyiciler kullanılır: `public` her yerden, `protected` yalnızca sınıf ve `extends` ile türetilen alt sınıflardan, `private` ise yalnızca o sınıfın içinden erişime izin verir. Modern PHP 8’de Constructor Property Promotion, `readonly` ve sıkı karşılaştırma yapan `match` ifadesi bu OOP yapısını çok daha kısa ve hatasız yazar.',
    ],
    keyTakeaways: [
      'Sınıf içindeki bir özellik veya metoda erişirken `$ad` değil `$this->ad` yazılır.',
      'Ortak özellikleri üst sınıfta toplayıp `class Yazilimci extends Muhendis` diyerek kod tekrarını önlersin (kalıtım).',
      '`readonly` özellikler ve `match` ifadesi nesne bütünlüğünü koruyup `switch`’teki `break` unutma hatalarını ortadan kaldırır.',
    ],
    codeExample: `<?php
class Muhendis {
    public function __construct(
        public readonly string $ad,
        protected string $alan
    ) {}
    public function tanit(): string {
        return "{$this->ad} - {$this->alan}";
    }
}
$m = new Muhendis("Ayse", "Yazilim");
echo $m->tanit();`,
    expectedOutput: 'Ayse - Yazilim',
  },
  {
    id: 'php-ch4',
    languageId: 'php',
    chapterNumber: 7,
    title: 'Güvenli Web ve Veritabanı Pratikleri (PDO & Doğrulama)',
    readMinutes: 5,
    subtitle: 'SQL Injection koruması, prepared statements ve filtreleme',
    paragraphs: [
      'Web uygulamalarında kullanıcıdan gelen her girdi güvenilmez kabul edilmelidir. Sayı doğrulaması için `filter_var($girdi, FILTER_VALIDATE_INT)`, HTML çıktısında XSS koruması için `htmlspecialchars()` kullanılır.',
      'Veritabanı sorgularında kullanıcı girdisi asla SQL metnine doğrudan eklenmez; PDO Prepared Statements (`?` veya `:parametre`) ile SQL Injection kesin olarak önlenir.',
    ],
    keyTakeaways: [
      'Parametreli sorgular (`$stmt->execute([$id])`) veriyi SQL komutundan tamamen ayırır.',
      'Parolalar asla düz metin veya MD5 ile saklanmaz; `password_hash()` ve `password_verify()` kullanılır.',
      'JSON API yanıtlarında `json_encode($veri, JSON_THROW_ON_ERROR)` ile hataları yakalayın.',
    ],
    codeExample: `<?php
$girdi = "42";
$sayi = filter_var($girdi, FILTER_VALIDATE_INT);
echo $sayi !== false ? "Gecerli: $sayi" : "Gecersiz";`,
    expectedOutput: 'Gecerli: 42',
  },
  {
    id: 'php-ch5',
    languageId: 'php',
    chapterNumber: 8,
    title: 'Composer, PSR-4 Otomatik Yükleme ve REST API Mimarisi',
    readMinutes: 5,
    subtitle: 'Katmanlı backend, HTTP durum kodları ve JSON yanıtları',
    paragraphs: [
      'Modern PHP projelerinde her dosyayı elle `require` etmek yerine Composer ve PSR-4 standardı ile sınıflar ad alanına (`App\\Services\\...`) göre otomatik yüklenir.',
      'REST API uç noktaları doğru HTTP durum kodları (`200`, `201`, `400`, `404`), `Content-Type: application/json` başlığı ve katmanlı doğrulama ile öngörülebilir sözleşmeler sunar.',
    ],
    keyTakeaways: [
      'Üretim ortamında `display_errors` kapalı tutulmalı, hatalar güvenli sunucu günlüklerine (log) yazılmalıdır.',
      'Ortam gizli bilgileri (`.env`) asla sürüm kontrolüne (Git) eklenmez; `getenv()` ile okunur.',
      'İş kurallarını HTTP yönlendiricisinden ayırıp ayrı servis sınıflarında tutmak testi kolaylaştırır.',
    ],
    codeExample: `<?php
declare(strict_types=1);

function apiYanit(int $kod, array $veri): string {
    http_response_code($kod);
    return json_encode(["durum" => $kod, "veri" => $veri], JSON_THROW_ON_ERROR);
}`,
    expectedOutput: '{"durum":200,"veri":{"ok":true}}',
  },

  // ==================== SQL ====================
  {
    id: 'sql-ch6',
    languageId: 'sql',
    chapterNumber: 1,
    title: 'Veri Tabanına Giriş: VTYS Mimarisi, ER Modeli ve İlişki Türleri',
    readMinutes: 5,
    subtitle: 'Veri vs Bilgi, RDBMS vs NoSQL, 3 Katmanlı Mimari, Varlık–Nitelik–İlişki (1:1, 1:N, M:N)',
    paragraphs: [
      'Tek başına ham bir sayı veya kelime "veri"dir (`85`); bu verinin anlamlı bir bağlama oturması ("Zehra’nın Algoritma notu 85") ise "bilgi" olur. Bu bilgileri düzenli saklayan yapıya Veritabanı (DB), onu güvenli yöneten yazılıma ise Veritabanı Yönetim Sistemi (VTYS / DBMS — örneğin PostgreSQL, MySQL, SQL Server) denir. Veritabanı mimarisi fiziksel (disk), kavramsal (tablolar) ve dış (kullanıcı görünümleri) katmanlarını birbirinden ayırarak veri bağımsızlığı sağlar; yapılandırılmış tablolarda İlişkisel (RDBMS), esnek belge/graf/anahtar-değer yapılarında NoSQL tercih edilir.',
      'Tablo oluşturmadan önce sistem ER (Varlık–İlişki) modeliyle tasarlanır: her nesne bir Varlık (örneğin `Ogrenci`, `Ders`), özellikleri Nitelik (sütun), aralarındaki bağ ise İlişkidir (Bire-Bir `1:1`, Bire-Çok `1:N`, Çok-Çok `M:N`). Her satırı benzersiz tanımlayan `PRIMARY KEY` (Birincil Anahtar) ve başka bir tabloya bağlanan `FOREIGN KEY` (Yabancı Anahtar) tüm ilişkisel düzenin omurgasıdır.',
    ],
    keyTakeaways: [
      'Bir bölümde birden çok öğrenci bulunması `1:N` (Bire-Çok), öğrencilerin birden çok ders alıp her derse birden çok öğrencinin kaydolması `M:N` (Çok-Çok) ilişkidir.',
      'Çok-Çok (`M:N`) ilişkiler veritabanında doğrudan tek tabloyla kurulmaz; araya bir bağlantı (köprü) tablosu (`ogrenci_ders`) eklenir.',
      '`PRIMARY KEY` boş (`NULL`) olamaz ve tekrar edemez; `FOREIGN KEY` yalnızca karşı tabloda gerçekten var olan kimliklere bağlanabilir.',
    ],
    codeExample: `CREATE TABLE bolumler (
  id INTEGER PRIMARY KEY,
  ad VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE ogrenciler (
  id INTEGER PRIMARY KEY,
  ad VARCHAR(80) NOT NULL,
  bolum_id INTEGER REFERENCES bolumler(id)
);`,
    expectedOutput: 'bolumler (1) ---> (N) ogrenciler ilişkisi kuruldu',
  },
  {
    id: 'sql-ch7',
    languageId: 'sql',
    chapterNumber: 2,
    title: 'Temel SQL Komutları: DDL (Tablo Kurma) ve DML (Ekleme, Güncelleme, Silme)',
    readMinutes: 5,
    subtitle: 'CREATE / ALTER / DROP ve INSERT INTO / UPDATE / DELETE güvenliği',
    paragraphs: [
      'SQL komutları görevlerine göre iki temel aileye ayrılır: Veritabanının iskeletini (tablo, sütun, kısıtlama) kuran DDL (Veri Tanımlama Dili: `CREATE`, `ALTER`, `DROP`) ve tabloların içindeki satırları yöneten DML (Veri İşleme Dili: `INSERT`, `UPDATE`, `DELETE`, `SELECT`).',
      'Yeni kayıt eklerken `INSERT INTO tablo (sutunlar) VALUES (...)` kullanılır. Mevcut veriyi değiştirirken `UPDATE ... SET ... WHERE ...` ve kayıt silerken `DELETE FROM ... WHERE ...` yazılır; `WHERE` koşulu unutulursa tablodaki TÜM satırlar birden güncellenir veya silinir!',
    ],
    keyTakeaways: [
      '`CREATE TABLE` yeni tablo kurar, `ALTER TABLE` mevcut tabloya sütun ekler/değiştirir, `DROP TABLE` tabloyu tüm verisiyle kaldırır.',
      '`UPDATE` ve `DELETE` çalıştırmadan önce aynı `WHERE` koşulunu bir `SELECT` ile test etmek veri kaybını önler.',
      '`NOT NULL`, `UNIQUE`, `CHECK (puan >= 0)` ve `DEFAULT` kısıtlamaları hatalı verinin tabloya girmesini en başta engeller.',
    ],
    codeExample: `INSERT INTO ogrenciler (id, ad, bolum_id)
VALUES (101, 'Zehra', 1);

UPDATE ogrenciler
SET ad = 'Zehra Nur'
WHERE id = 101;

DELETE FROM ogrenciler
WHERE id = 999;`,
    expectedOutput: '1 kayıt eklendi, id=101 güncellendi, güvenli silme tamamlandı',
  },
  {
    id: 'sql-ch1',
    languageId: 'sql',
    chapterNumber: 3,
    title: 'Veri Sorgulama ve Filtreleme (SELECT, WHERE, LIKE, BETWEEN, IN)',
    readMinutes: 5,
    subtitle: 'DISTINCT, LIKE kalıpları, BETWEEN, IN, IS NULL ve ORDER BY',
    paragraphs: [
      'SQL (Structured Query Language), veritabanından istediğin kayıtları çekmek için bildirimsel sorgular yazar. `SELECT` hangi sütunları istediğini, `DISTINCT` tekrar eden değerleri tekilleştirmeyi, `FROM` hangi tabloya bakılacağını, `WHERE` ise satır eleme koşullarını belirler.',
      'Metin aramalarında joker karakterli `LIKE \'A%\'` ("A ile başlayanlar"), aralık sorgularında `BETWEEN 70 AND 90`, liste eşleştirmelerinde `IN (\'Bilgisayar\', \'Yazılım\')`, boş değerlerde `IS NULL` ve sıralamada `ORDER BY ... ASC/DESC` günlük sorguların temel araçlarıdır.',
    ],
    keyTakeaways: [
      'Üretim kodunda `SELECT *` yerine yalnızca gerekli sütun adlarını yazmak performansı artırır.',
      '`NULL` bir değer değil bilinmezliktir; `= NULL` yerine daima `IS NULL` veya `IS NOT NULL` yazılır.',
      '`LIKE` deseninde `%` sıfır veya daha fazla karakteri, `_` ise tam bir tek karakteri temsil eder.',
    ],
    codeExample: `SELECT DISTINCT ad, bolum, puan
FROM ogrenciler
WHERE puan BETWEEN 80 AND 100
  AND bolum IN ('Bilgisayar', 'Yazilim')
  AND ad LIKE 'Z%'
ORDER BY puan DESC
LIMIT 5;`,
    expectedOutput: 'Puanı 80–100 arasında, adı Z ile başlayan en yüksek 5 öğrenci',
  },
  {
    id: 'sql-ch2',
    languageId: 'sql',
    chapterNumber: 4,
    title: 'Tablo Birleştirmeleri (JOIN) ve Veri İlişkileri',
    readMinutes: 5,
    subtitle: 'INNER JOIN, LEFT / RIGHT / FULL OUTER JOIN, SELF JOIN ve eşleştirme mantığı',
    paragraphs: [
      'İlişkisel tasarımda veriler tekrarı önlemek için ayrı tablolara bölünür (örneğin `ogrenciler` ve `ders_kayitlari`). Sorgu anında bu tablolar ortak anahtar üzerinden `JOIN` ile birleştirilir.',
      '`INNER JOIN` yalnızca her iki tabloda eşleşen satırları getirirken, `LEFT JOIN` sol tablodaki tüm kayıtları korur ve eşleşme yoksa sağ sütunları `NULL` olarak doldurur. Gerektiğinde `RIGHT JOIN`, her iki tarafı koruyan `FULL OUTER JOIN` ve aynı tabloyu kendiyle (örneğin çalışan–yönetici ilişkisi) eşleyen `SELF JOIN` de kullanılır.',
    ],
    keyTakeaways: [
      'Birleştirme koşulunu (`ON`) unutmak Kartezyen çarpım oluşturarak milyonlarca hatalı satır üretir.',
      'Yabancı anahtar (Foreign Key) sütunlarına indeks eklemek `JOIN` hızını katbekat artırır.',
      'Eşleşmeyen kayıtları bulmak için `LEFT JOIN ... WHERE sag.id IS NULL` kalıbı kullanılır.',
    ],
    codeExample: `SELECT o.ad, COUNT(k.id) AS ders_sayisi
FROM ogrenciler o
LEFT JOIN ders_kayitlari k ON k.ogrenci_id = o.id
GROUP BY o.id, o.ad;`,
    expectedOutput: 'Her öğrenci ve kayıtlı olduğu ders adedi (0 dahil)',
  },
  {
    id: 'sql-ch9',
    languageId: 'sql',
    chapterNumber: 5,
    title: 'Hazır Fonksiyonlar, CASE WHEN, Alt Sorgular ve Küme Operatörleri',
    readMinutes: 5,
    subtitle: 'SUBSTR / UPPER / COALESCE (NVL), CASE WHEN, Subquery ve UNION / INTERSECT',
    paragraphs: [
      'SQL sorgularında veriyi çekmeden önce anında biçimlendirmek için tek satırlık hazır fonksiyonlar kullanılır: `UPPER()`/`LOWER()` harf dönüşümü, `SUBSTR(metin, 1, 3)` (1 tabanlı indeksle) parça alma, `LENGTH()` uzunluk ölçme, `ROUND()`/`TRUNC()` sayı yuvarlama-kesme ve `COALESCE(prim, 0)` (Oracle SQL’de `NVL(prim, 0)`) boş `NULL` değerlere güvenli varsayılan atama sağlar.',
      'Sorgu içinde koşula göre etiket üretmek için `CASE WHEN ... THEN ... ELSE ... END` yapısı, sorgu içinde sorgu yazmak için Alt Sorgular (`WHERE id IN (SELECT ...)`) kullanılır. İki ayrı `SELECT` sonucunu alt alta eklemek için `UNION` (tekrarsız) veya `UNION ALL` (hızlı, tüm satırlar), ortak satırlar için `INTERSECT` ve fark için `EXCEPT` (`MINUS`) küme operatörleri devreye girer.',
    ],
    keyTakeaways: [
      '`UNION` tekrar eden satırları elemek için ek sıralama yapar; mükerrer kontrolüne gerek yoksa `UNION ALL` çok daha hızlıdır.',
      '`TRUNCATE TABLE` tüm satırları tek hamlede hızlıca boşaltan DDL komutudur; `DELETE FROM ... WHERE` ise seçili satırları silen DML komutudur.',
      'SQL’de `SUBSTR` metin indekslemesi programlama dillerinden farklı olarak 0’dan değil 1’den başlar.',
    ],
    codeExample: `SELECT ad,
       COALESCE(puan, 0) AS net_puan,
       CASE
         WHEN puan >= 85 THEN 'Pekiyi'
         WHEN puan >= 70 THEN 'Iyi'
         ELSE 'Gelistirilmeli'
       END AS seviye
FROM ogrenciler
UNION ALL
SELECT ad, 0, 'Yeni Kayit' FROM aday_ogrenciler;`,
    expectedOutput: 'Puanı derecelendirilmiş öğrenciler ve aday listesi birleştirilir',
  },
  {
    id: 'sql-ch3',
    languageId: 'sql',
    chapterNumber: 6,
    title: 'Gruplama, Toplulaştırma ve Pencere Fonksiyonları',
    readMinutes: 5,
    subtitle: 'COUNT / SUM / AVG / MIN / MAX, GROUP BY, HAVING, OVER ve CTE',
    paragraphs: [
      '`COUNT`, `SUM`, `AVG`, `MIN` ve `MAX` fonksiyonları satır gruplarını özetler. Ham satırlar gruplanmadan önce `WHERE` ile, gruplar oluşturulduktan sonra ise `HAVING` ile filtrelenir.',
      'Pencere fonksiyonları (`ROW_NUMBER()`, `DENSE_RANK()`, `SUM() OVER(...)`) satırları tek satıra indirmeden hem satır detayını hem grup istatistiğini aynı anda hesaplar.',
    ],
    keyTakeaways: [
      'Karmaşık iç içe alt sorgular yerine `WITH ozet AS (...)` (CTE) kullanmak sorguyu okunaklı kılar.',
      '`AVG` ve `SUM` hesaplarında eksik değerler için `COALESCE(kolon, 0)` kontrolü unutulmamalıdır.',
      'PostgreSQL’de iki tamsayı bölünürken ondalık için `::NUMERIC` dönüşümü yapılmalıdır.',
    ],
    codeExample: `WITH bolum_ozet AS (
  SELECT bolum, ROUND(AVG(puan::NUMERIC), 2) AS ort
  FROM ogrenciler
  GROUP BY bolum
)
SELECT * FROM bolum_ozet WHERE ort >= 80;`,
    expectedOutput: 'Ortalaması 80 ve üzeri bölümler listelenir',
  },
  {
    id: 'sql-ch4',
    languageId: 'sql',
    chapterNumber: 7,
    title: 'İndeksler, İşlemler (Transactions / ACID) ve Veri Güvenliği',
    readMinutes: 5,
    subtitle: 'ACID ilkeleri, B-Tree indeksler ve RLS politikaları',
    paragraphs: [
      'Bir bankacılık transferi veya çok tablolu kayıt gibi bölünmez işlemler `BEGIN ... COMMIT` (hata halinde `ROLLBACK`) içinde çalıştırılarak ACID bütünlüğü sağlanır.',
      'Sık filtrelenen sütunlara B-Tree indeks (`CREATE INDEX`) eklemek tam tablo taramasını O(n)’den O(log n)’e indirir. Supabase/PostgreSQL’de Satır Düzeyi Güvenlik (RLS) verinin yalnızca yetkili kullanıcıya görünmesini sağlar.',
    ],
    keyTakeaways: [
      'İndeksli bir sütunu `WHERE CAST(tarih AS TEXT) ...` şeklinde sarmalamak indeks kullanımını devre dışı bırakabilir.',
      'Sorgu performansını ölçmek için `EXPLAIN ANALYZE` ile gerçek yürütme planı incelenir.',
      'Her tabloda `ENABLE ROW LEVEL SECURITY` ile erişim politikalarını veritabanı katmanında koruyun.',
    ],
    codeExample: `BEGIN;
UPDATE hesaplar SET bakiye = bakiye - 100 WHERE id = 1;
UPDATE hesaplar SET bakiye = bakiye + 100 WHERE id = 2;
COMMIT;`,
    expectedOutput: 'İki güncelleme atomik olarak tek işlemde uygulanır',
  },
  {
    id: 'sql-ch5',
    languageId: 'sql',
    chapterNumber: 8,
    title: 'Normalizasyon (1NF–3NF) ve Supabase/PostgreSQL Şema Tasarımı',
    readMinutes: 5,
    subtitle: 'Veri tekrarı önleme, UPSERT (ON CONFLICT) ve JSONB',
    paragraphs: [
      'Sağlam bir veritabanı şeması normalizasyon kurallarına dayanır: 1NF her hücrenin tek atomik değer tutmasını, 2NF kısmi bağımlılıkların ayrılmasını, 3NF ise geçişli bağımlılıkların ayrı tablolara taşınmasını ister.',
      'PostgreSQL ve Supabase projelerinde mevcut kaydı güncelleyip yoksa ekleyen `INSERT ... ON CONFLICT DO UPDATE` (UPSERT) kalıbı, ilerleme takibi ve kullanıcı ayarları için en güvenilir desendir.',
    ],
    keyTakeaways: [
      'Aynı bilgiyi iki tabloda elle tutmak yerine yabancı anahtarla referans vererek tutarsızlığı önleyin.',
      'Benzersiz bileşik kısıtlamalar (`UNIQUE (learner_id, challenge_id)`) mükerrer kayıt oluşmasını veritabanı düzeyinde engeller.',
      'Tarih ve saat verilerinde saat dilimi kaymalarını önlemek için daima `TIMESTAMPTZ` kullanın.',
    ],
    codeExample: `INSERT INTO lesson_progress (learner_id, language_id, chapter_id, completed)
VALUES ('ogr_01', 'sql', 'sql-ch5', TRUE)
ON CONFLICT (learner_id, chapter_id)
DO UPDATE SET completed = EXCLUDED.completed, updated_at = NOW();`,
    expectedOutput: 'Kayıt yoksa eklenir, varsa güncellenir (atomik UPSERT)',
  },
  {
    id: 'sql-ch8',
    languageId: 'sql',
    chapterNumber: 9,
    title: 'Görünümler (VIEW), Saklı Yordamlar, Tetikleyiciler ve Yetkilendirme (DCL)',
    readMinutes: 5,
    subtitle: 'CREATE VIEW, Stored Procedure, TRIGGER ve GRANT / REVOKE',
    paragraphs: [
      'Büyük veritabanlarında sık kullanılan karmaşık `JOIN` sorgularını her seferinde yeniden yazmamak ve hassas sütunları gizlemek için `CREATE VIEW` ile sanal tablolar (Görünümler) oluşturulur; görünüm fiziksel veri kopyalamaz, çağrıldığında güncel veriyi üretir.',
      'Tekrarlayan iş kuralları Saklı Yordam (`PROCEDURE` / `FUNCTION`) içinde saklanır; bir tabloda `INSERT`/`UPDATE`/`DELETE` gerçekleştiğinde otomatik çalışan Tetikleyiciler (`TRIGGER`) ise denetim günlüğü (log) ve veri kuralı kontrolü sağlar. Kullanıcı yetkileri ise DCL (Veri Kontrol Dili) komutlarıyla yönetilir: `GRANT` yetki verir, `REVOKE` verilen yetkiyi geri alır.',
    ],
    keyTakeaways: [
      '`VIEW` kullanıcıya tablonun tamamı yerine yalnızca izin verilen özet sütunları sunarak ek bir güvenlik katmanı oluşturur.',
      '`TRIGGER` kuralları veritabanı düzeyinde çalıştığı için hangi uygulama bağlanırsa bağlansın otomatik tetiklenir.',
      'En az yetki (Least Privilege) ilkesi gereği okuma yapacak bir kullanıcıya yalnızca `GRANT SELECT` verilir, gereksiz `DELETE` yetkisi `REVOKE` ile kaldırılır.',
    ],
    codeExample: `CREATE VIEW vw_aktif_ogrenciler AS
SELECT ad, bolum, puan
FROM ogrenciler
WHERE aktif = TRUE;

GRANT SELECT ON vw_aktif_ogrenciler TO rapor_rolu;
REVOKE DELETE ON ogrenciler FROM rapor_rolu;`,
    expectedOutput: 'Sanal görünüm oluşturuldu ve rapor rolüne yalnızca okuma yetkisi verildi',
  },
  {
    id: 'sql-ch10',
    languageId: 'sql',
    chapterNumber: 10,
    title: 'SQL Veri Tipleri, Kurulum Mantığı ve Excel / CSV Veri Aktarımı',
    readMinutes: 5,
    subtitle: 'INT / DECIMAL / VARCHAR / NVARCHAR / DATE seçimi, SSMS & pgAdmin ve toplu veri içe aktarma',
    paragraphs: [
      'Bir tabloyu tasarlamadan önce her sütun için doğru SQL veri tipini seçmek hem disk alanından tasarruf eder hem de hatalı veriyi engeller: tamsayılarda `INT` / `BIGINT`, para ve hassas ondalıklarda kayan nokta (`FLOAT`) yerine daima kesin hassasiyetli `DECIMAL(10, 2)` / `NUMERIC`, metinlerde sabit uzunluk için `CHAR(n)` ve değişken uzunluk için `VARCHAR(n)` (SQL Server’da Türkçe/Unicode karakterler için `NVARCHAR(n)`), tarihlerde `DATE` / `TIMESTAMP` ve mantıksal değerlerde `BOOLEAN` (`BIT`) kullanılır.',
      'SQL Server (SSMS) veya PostgreSQL (pgAdmin) kurulduğunda önce bir Sunucu (Instance) bağlantısı açılır, içinde Veritabanı (`CREATE DATABASE`) ve ardından tablolar kurulur. Gerçek projelerde eldeki Excel veya CSV listeleri tek tek elle yazılmaz; içe aktarma sihirbazı (Import Flat File / Excel Wizard) ya da PostgreSQL `COPY` komutuyla sütun türleri eşleştirilerek saniyeler içinde tabloya aktarılır.',
    ],
    keyTakeaways: [
      'Ücret, maaş ve finans tutarlarında yuvarlama sapması yaşamamak için `FLOAT` değil `DECIMAL(10,2)` kullan.',
      '`CHAR(11)` her zaman 11 karakter yer ayırır (TC kimlik gibi sabit uzunluklar); ad-soyad için `VARCHAR` / `NVARCHAR` seçilir.',
      'Excel/CSV aktarımı yaparken sütun başlıklarının, tarih biçiminin (`YYYY-MM-DD`) ve UTF-8 karakter kodlamasının tabloyla eşleştiğini doğrula.',
    ],
    codeExample: `CREATE TABLE urunler (
  id INTEGER PRIMARY KEY,
  urun_adi VARCHAR(120) NOT NULL,
  fiyat DECIMAL(10, 2) NOT NULL CHECK (fiyat >= 0),
  stok INT DEFAULT 0,
  eklenme_tarihi DATE DEFAULT CURRENT_DATE,
  aktif BOOLEAN DEFAULT TRUE
);

-- PostgreSQL CSV / Excel (CSV olarak kaydedilmiş) toplu aktarım komutu:
-- COPY urunler(id, urun_adi, fiyat, stok) FROM '/veri/urunler.csv' CSV HEADER;`,
    expectedOutput: 'urunler tablosu kesin veri tipleri ve kısıtlamalarla oluşturuldu',
  },
  {
    id: 'sql-ch11',
    languageId: 'sql',
    chapterNumber: 11,
    title: 'Gerçek Vaka Veritabanı Tasarımı ve ON DELETE / ON UPDATE Kuralları',
    readMinutes: 6,
    subtitle: 'Blog & Uygulama şeması kurma, Fonksiyonel Bağımlılık ve CASCADE / SET NULL / RESTRICT',
    paragraphs: [
      'Gerçek bir uygulamanın (örneğin bir Blog veya Eğitim Platformu) veritabanını sıfırdan tasarlarken önce varlıklar çıkarılır: `kullanicilar`, `yazilar`, `yorumlar` ve `etiketler`. Bir kullanıcı birden çok yazı yazabilir (`1:N`), bir yazı birden çok etiket alabilir ve bir etiket birden çok yazıda geçebilir (`M:N` — araya `yazi_etiket` köprü tablosu girer). Bu sayede fonksiyonel bağımlılıklar temizlenir ve hiçbir veri iki yerde tekrarlanmaz.',
      'Tablolar `FOREIGN KEY` ile bağlandığında kritik soru şudur: "Bir kullanıcı veya yazı silindiğinde ona bağlı yorumlara ne olacak?" Bunu referans bütünlüğü kuralları belirler: `ON DELETE CASCADE` bağlı alt kayıtları da otomatik siler, `ON DELETE SET NULL` alt kaydı koruyup yabancı anahtarı `NULL` yapar, `ON DELETE RESTRICT` ise bağlı kayıt varken ana kaydın silinmesini güvenlik amacıyla engeller.',
    ],
    keyTakeaways: [
      'Önce kağıt üzerinde Varlıkları ve ilişkileri (`1:N`, `M:N`) çiz, ardından `CREATE TABLE` kodunu yaz.',
      'Kullanıcı silindiğinde eski yorumların tamamen kaybolmasını istemiyorsan `ON DELETE CASCADE` yerine `ON DELETE SET NULL` tercih et.',
      '`ON UPDATE CASCADE`, üst tablodaki anahtar güncellendiğinde alt tablodaki referansları otomatik senkronize eder.',
    ],
    codeExample: `CREATE TABLE kullanicilar (
  id INTEGER PRIMARY KEY,
  eposta VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE yazilar (
  id INTEGER PRIMARY KEY,
  yazar_id INTEGER REFERENCES kullanicilar(id) ON DELETE SET NULL,
  baslik VARCHAR(180) NOT NULL
);

CREATE TABLE yorumlar (
  id INTEGER PRIMARY KEY,
  yazi_id INTEGER NOT NULL REFERENCES yazilar(id) ON DELETE CASCADE,
  icerik TEXT NOT NULL
);`,
    expectedOutput: 'Blog şeması: yazı silinince yorumları temizlenir, yazar silinince yazılar korunur',
  },
  {
    id: 'sql-ch12',
    languageId: 'sql',
    chapterNumber: 12,
    title: 'Veri Tabanı Sistemleri Neden Gerekli? Dosya Sistemleri vs DBMS ve ER Modeli',
    readMinutes: 6,
    subtitle: 'Dosya sistemlerinin sınırları, VTYS bileşenleri ve 1:1 / 1:N / N:M Varlık-İlişki modellemesi',
    paragraphs: [
      'Klasik dosya sistemlerinde (ayrı Excel veya metin dosyaları) aynı müşteri adresi beş farklı yerde tutulur; birinde güncellendiğinde diğerleri eski kalır (veri tekrarı ve tutarsızlık), aynı anda iki kullanıcı yazmaya çalışınca veri bozulur ve ince yetki kontrolü yapılamaz. Veri Tabanı Yönetim Sistemleri (VTYS / DBMS) tüm veriyi merkezi bütünlük kuralları, eşzamanlılık denetimi ve yetkilendirme altında yöneterek bu sorunları kökten çözer.',
      'Kod yazmaya başlamadan önce gerçek dünyadaki problem Kavramsal Modelleme (ER — Entity-Relationship Modeli) ile çizilir: Varlıklar (`Ogrenci`, `Ders`), Nitelikler (`ogr_no`, `ad`), ve aralarındaki İlişki dereceleri belirlenir. Bire Bir (`1:1`), Bire Çok (`1:N`) ve Çoktan Çoka (`N:M`) ilişkiler analiz edilir; ilişkisel veritabanında doğrudan `N:M` kurulamayacağı için araya mutlaka bir köprü/ara tablo (`ogrenci_ders`) eklenir.',
    ],
    keyTakeaways: [
      'VTYS, dosya sistemlerindeki veri tekrarı, tutarsızlık, eşzamanlılık çakışması ve güvenlik zafiyetlerini çözer.',
      'ER modelinde Varlık (tablo adayı), Nitelik (sütun adayı) ve Kardinalite (`1:1`, `1:N`, `N:M`) netleştirilir.',
      'Çoktan çoka (`N:M`) ilişkiler ve çok değerli nitelikler her zaman ayrı bir ara tabloya dönüştürülür.',
    ],
    codeExample: `-- N:M ilişki (Öğrenci <-> Ders) ara tablo ile 1:N + N:1'e dönüştürülür
CREATE TABLE ogrenciler (
  ogr_id INT PRIMARY KEY,
  ad VARCHAR(80) NOT NULL
);

CREATE TABLE dersler (
  ders_id INT PRIMARY KEY,
  ders_adi VARCHAR(100) NOT NULL
);

CREATE TABLE kayitlar (
  ogr_id INT REFERENCES ogrenciler(ogr_id),
  ders_id INT REFERENCES dersler(ders_id),
  donem VARCHAR(20) NOT NULL,
  PRIMARY KEY (ogr_id, ders_id, donem)
);`,
    expectedOutput: 'N:M ilişki "kayitlar" ara tablosu ve bileşik Primary Key ile modellenir',
  },
  {
    id: 'sql-ch13',
    languageId: 'sql',
    chapterNumber: 13,
    title: 'Anahtar Türleri (Süper, Aday, PK, FK), Anomaliler ve Fonksiyonel Bağımlılık',
    readMinutes: 6,
    subtitle: 'Super Key, Candidate Key, Primary/Foreign Key ve Ekleme/Güncelleme/Silme anomalileri',
    paragraphs: [
      'İlişkisel veri modelinde her satırı benzersiz tanımlamak için anahtar hiyerarşisi kullanılır: Süper Anahtar (Super Key) satırı tekilleştiren herhangi bir sütun kümesidir (ör. `{tc_no, ad}`). İçindeki gereksiz sütunlar atıldığında geriye kalan en küçük benzersiz kümeler Aday Anahtar (Candidate Key: `{tc_no}`, `{ogr_no}`) olur; bunlar arasından seçilen asıl kimlik Birincil Anahtar (Primary Key), başka tabloya bağlanan sütun ise Yabancı Anahtardır (Foreign Key).',
      'Kötü tasarlanmış tek bir dev tabloda üç kritik anomali doğar: Ekleme Anomalisi (öğrenci olmadan yeni bölüm açılamaması), Güncelleme Anomalisi (bölüm adı değişince 500 satırın güncellenmesi gerekmesi) ve Silme Anomalisi (bölümdeki son öğrenci silinince bölüm bilgisinin de kaybolması). Fonksiyonel Bağımlılık (`A → B`) analiziyle 1NF, 2NF ve 3NF uygulanarak bu anomaliler tamamen yok edilir.',
    ],
    keyTakeaways: [
      'Her Aday Anahtar bir Süper Anahtardır, ancak gereksiz sütun içermez; Primary Key bu adaylar arasından seçilir.',
      'Kısmi bağımlılıkları ayırmak 2NF’yi, anahtar olmayan sütunlar arasındaki geçişli bağımlılıkları ayırmak 3NF’yi sağlar.',
      'Normalizasyonun amacı tabloları gereksiz bölmek değil; Ekleme, Güncelleme ve Silme anomalilerini ortadan kaldırmaktır.',
    ],
    codeExample: `-- Anomalisiz 3NF tasarım: Bölümler ayrı, Öğrenciler Foreign Key ile bağlı
CREATE TABLE bolumler (
  bolum_kodu VARCHAR(10) PRIMARY KEY, -- Aday anahtardan seçilen PK
  bolum_adi  VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE ogrenciler (
  ogr_no     CHAR(9) PRIMARY KEY,
  tc_no      CHAR(11) NOT NULL UNIQUE, -- Alternatif Aday Anahtar
  ad         VARCHAR(80) NOT NULL,
  bolum_kodu VARCHAR(10) NOT NULL REFERENCES bolumler(bolum_kodu)
);`,
    expectedOutput: 'Bölüm adı tek satırda güncellenir; öğrenci silinse de bölüm kaydı korunur',
  },
  {
    id: 'sql-ch14',
    languageId: 'sql',
    chapterNumber: 14,
    title: 'İlişkisel Cebir (σ, π, ⋈, ÷) ve SQL Sorgularının Matematiksel Temeli',
    readMinutes: 6,
    subtitle: 'Selection (σ), Projection (π), Cross Join (×), Inner Join (⋈), Union ve Division (÷)',
    paragraphs: [
      'SQL dili rastgele icat edilmemiştir; doğrudan Edgar F. Codd’un tanımladığı İlişkisel Cebir (Relational Algebra) üzerine kuruludur. Seçme operatörü (`σ`, Selection) satırları koşula göre süzer ve SQL’de `WHERE` cümlesine karşılık gelir. Projeksiyon (`π`, Projection) istenen sütunları seçer ve SQL’de `SELECT sütun1, sütun2` ifadesinin karşılığıdır.',
      'İki tabloyu tüm kombinasyonlarıyla çarpan Kartezyen Çarpım (`×`) SQL’de `CROSS JOIN`, ortak anahtar üzerinden anlamlı eşleştirme yapan Birleştirme (`⋈`) ise `INNER JOIN` ile yazılır. `JOIN` tabloları yatayda (sütun ekleyerek) birleştirirken `UNION` aynı şemadaki sonuçları dikeyde (satır ekleyerek) birleştirir. İlişkisel Bölme (`÷`, Division) ise "verilen tüm zorunlu dersleri başarıyla geçmiş öğrenciler" gibi evrensel sorguları çözer.',
    ],
    keyTakeaways: [
      '`σ` (Seçme) satır filtreler (`WHERE`), `π` (Projeksiyon) sütun seçer (`SELECT`), `⋈` (Join) tabloları anahtar üzerinden eşleştirir.',
      '`JOIN` tabloları yan yana (yatay), `UNION` ise uyumlu sonuç kümelerini alt alta (dikey) birleştirir.',
      'İlişkisel Bölme (`÷`) SQL’de genellikle `GROUP BY ... HAVING COUNT(DISTINCT ...) = (SELECT COUNT(*) ...)` kalıbıyla ifade edilir.',
    ],
    codeExample: `-- İlişkisel Cebir: π_ad(σ_puan>=80(Ogrenci ⋈ Kayit))
SELECT o.ad, k.ders_id
FROM ogrenciler o
INNER JOIN kayitlar k ON o.ogr_id = k.ogr_id
WHERE k.puan >= 80;

-- İlişkisel Bölme (÷): Tüm zorunlu dersleri alan öğrenciler
SELECT ogr_id
FROM kayitlar
GROUP BY ogr_id
HAVING COUNT(DISTINCT ders_id) = (SELECT COUNT(*) FROM dersler);`,
    expectedOutput: 'σ/π/⋈ ile filtrelenmiş eşleşmeler + tüm dersleri tamamlayan öğrenci kimlikleri',
  },
];
