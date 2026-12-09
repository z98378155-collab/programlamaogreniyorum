import type { ExtendedChapterContent } from './types';

export const C_AND_CPP_EXTENDED: Record<string, ExtendedChapterContent> = {
  'c-ch1': {
    page1ExtendedTheory: [
      'C programlama dili, 1972 yılında Dennis Ritchie tarafından Bell Laboratuvarlarında işletim sistemleri (UNIX) geliştirmek üzere tasarlanmıştır. C’yi diğer pek çok yüksek seviyeli dilden ayıran en temel özellik, yazdığın kodun doğrudan işlemcinin anlayacağı makine komutlarına (0 ve 1’lere) derlenmesi ve bellekteki her bayt üzerinde sana tam söz hakkı tanımasıdır. Bir C dosyasını çalıştırdığında bilgisayar satırları yorumlayarak değil, önceden derlenmiş hazır bir çalıştırılabilir dosya (`.exe` veya Linux/macOS binary) üzerinden yürütür.',
      'Her C programının vazgeçilmez başlangıç kapısı `int main(void)` fonksiyonudur. Program başlatıldığında işletim sistemi ilk olarak `main` içindeki ilk satıra zıplar. Ancak `printf` (ekrana yazdırma) veya `scanf` (klavyeden okuma) gibi komutlar C dilinin çekirdek anahtar kelimeleri değildir; standart G/Ç kütüphanesi olan `<stdio.h>` başlık dosyasında tanımlıdırlar. Dosyanın en tepesine `#include <stdio.h>` yazdığında ön işlemci (Preprocessor) derleme başlamadan önce bu kütüphanenin bildirimlerini dosyana yapıştırır.',
      'Değişkenler bilgisayarda veri sakladığımız etiketli bellek kutularıdır. C dilinde her kutunun tipi ve boyutu daha program çalışmadan belirlenir: `char` karakterler ve çok küçük tamsayılar için 1 bayt (`-128..127` veya `0..255`), `int` tam sayılar için genellikle 4 bayt (yaklaşık ±2.14 milyar), `float` tek duyarlıklı ondalıklar için 4 bayt (6–7 basamak hassasiyet), `double` ise yüksek hassasiyetli bilimsel/mühendislik hesaplamaları için 8 bayt (15–16 basamak hassasiyet) yer kaplar. Hangi türün kendi sisteminde kaç bayt tuttuğunu `sizeof(double)` operatörüyle her an ölçebilirsin.',
      'Sabitler (`const double PI = 3.14159;` veya ön işlemci makrosu `#define KDV 0.20`), program boyunca yanlışlıkla değiştirilmesini istemediğin değerleri korur. `const` tip güvenli olduğu için derleyici hatayı satır numarasıyla yakalar. Ayrıca yerel bir değişkeni oluşturduğunda (`int x;`) C hız kazanmak adına o bellek hücresini sıfırlamaz; içinde o adresten kalan rastgele bir çöp değer (garbage value) bulunur. Bu yüzden "her değişkeni doğduğu satırda başlat" (`int x = 0;`) kuralı profesyonel C programcılığının altın kuralıdır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Bellek Yerleşimi ve Format Belirleyiciler: `printf` fonksiyonu bellekten okuyacağı verinin kaç baytlık ve hangi türde olduğunu yalnızca `%` belirleyicisine bakarak anlar. Örneğin `double` (8 bayt) olan bir sayıyı yanlışlıkla `%d` (4 bayt tamsayı) ile yazdırmaya çalışırsan `printf` belleği yanlış yorumlar ve ekrana tamamen anlamsız sayılar basar.',
      'Tamsayı Bölmesi ve Taşma (Overflow): C’de `5 / 2` ifadesinin sonucu `2.5` değil `2` olur; çünkü iki taraf da `int` türündedir ve virgülden sonrası kesilip atılır. Gerçek ondalık sonuç almak için `5.0 / 2` veya `(double)a / b` yazmalısın. Ayrıca 32-bit işaretli bir `int` sınırını (`2.147.483.647`) +1 ile aşmak Tanımsız Davranışa (Undefined Behavior) yol açar; büyük sayaçlarda `long long` (`%lld`) veya `<stdint.h>` içindeki `int64_t` kullanılmalıdır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Ön İşlemci Yönergesi',
        syntaxOrRule: '#include <stdio.h> · #define MAX 100',
        runtimeBehavior: 'Derleme öncesinde standart başlık dosyalarını ve sabit makroları kaynak koda yerleştirir.',
        engineeringNote: 'Başlık dosyası olmadan `printf`/`scanf` çağrısı derleme uyarısı veya hatası üretir.',
      },
      {
        item: 'Temel Veri Tipleri',
        syntaxOrRule: 'char (1B) · int (4B) · float (4B) · double (8B)',
        runtimeBehavior: 'RAM üzerinde değişkenin tutacağı bayt genişliğini ve sayısal/karakter yorumlama biçimini belirler.',
        engineeringNote: 'Mühendislik ve fizik formüllerinde yuvarlama hatasını azaltmak için `float` yerine `double` seçilir.',
      },
      {
        item: 'Biçimli Çıktı (printf)',
        syntaxOrRule: '%d (int) · %ld (long) · %.2f (double) · %c (char) · %s (string)',
        runtimeBehavior: 'Değişken değerlerini belirtilen biçim ve basamak duyarlılığıyla standart çıktıya (`stdout`) yazar.',
        engineeringNote: '`%.2f` sayıyı virgülden sonra tam 2 haneye yuvarlayarak gösterir.',
      },
      {
        item: 'Klavye Okuma (scanf)',
        syntaxOrRule: 'scanf("%d", &sayi); · scanf("%lf", &oran);',
        runtimeBehavior: 'Kullanıcıdan veri okur ve `&` (adres operatörü) ile gösterilen bellek adresine doğrudan yazar.',
        engineeringNote: '`double` okurken `scanf` içinde `%f` değil mutlaka `%lf` kullanılmalıdır.',
      },
      {
        item: 'Sabit Tanımlama',
        syntaxOrRule: 'const double PI = 3.14159;',
        runtimeBehavior: 'Değişkenin değerinin program yürütülürken yeniden atanmasını derleyici düzeyinde yasaklar.',
        engineeringNote: 'Tekrarlanan sihirli sayılar (magic numbers) yerine `const` kullanmak kodu okunaklı yapar.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`scanf` kullanırken `int`, `double` veya `char` değişkenlerinin önüne `&` adres operatörünü koymayı asla unutma (`char[]` dizisi hariç).',
      'Kullanmadan önce her yerel değişkene ilk değer (`int toplam = 0;`) ata ki çöp değer (garbage value) hesaplamayı bozmasın.',
      '`scanf("%c", &harf)` öncesinde tamponda kalan Enter (`\\n`) karakterini atlamak için `" %c"` şeklinde boşluk bırak.',
      '`main()` fonksiyonunun sonunda işletim sistemine her şeyin sorunsuz tamamlandığını bildirmek için `return 0;` yaz.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Silindir Hacmi ve Yüzey Alanı Mühendislik Hesaplayıcı',
    page3RealWorldScenarioBody: [
      'Bir kimya veya makine mühendisliği laboratuvarında yarıçapı ve yüksekliği verilen bir yakıt tankının hacmini (`V = π · r² · h`) ve toplam dış yüzey alanını (`A = 2 · π · r · (r + h)`) hesaplarken tamsayı bölmesi hatasına düşmemek ve çıktıyı tam 2 ondalık basamak hassasiyetiyle göstermek gerekir.',
      'Aşağıdaki örnekte `const double PI`, `sizeof` ile bellek doğrulaması ve `double` aritmetiği bir arada gösterilmiştir.',
    ],
    page3SecondaryCodeTitle: 'Sabitler, double Hassasiyeti ve sizeof Doğrulaması',
    page3SecondaryCode: `#include <stdio.h>

int main(void) {
    const double PI = 3.14159265;
    double r = 3.5;
    double h = 10.0;

    double hacim = PI * r * r * h;
    double yuzeyAlani = 2.0 * PI * r * (r + h);

    printf("Silindir Hacmi: %.2f m3\\n", hacim);
    printf("Yuzey Alani: %.2f m2\\n", yuzeyAlani);
    printf("double Bellek Boyutu: %zu bayt\\n", sizeof(double));
    return 0;
}`,
    page3SecondaryOutput: `Silindir Hacmi: 384.85 m3
Yuzey Alani: 296.88 m2
double Bellek Boyutu: 8 bayt`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: C dilinde `int a = 7, b = 2; double c = a / b;` satırı çalıştırıldığında `c` neden 3.5 yerine 3.00 olur? Nasıl düzeltilir?',
        answer: 'C’de bölme işlemi önce sağ taraftaki `a / b` üzerinde yapılır. İkisi de `int` olduğu için tamsayı bölmesi uygulanır ve sonuç `3` bulunur; ardından bu `3` değeri `double` türüne çevrilip `3.0` olarak atanır. Doğru sonuç için taraflardan en az biri `double` olmalıdır: `double c = (double)a / b;` veya `a / 2.0`.',
      },
      {
        question: 'Soru 2: `#define PI 3.14` ile `const double PI = 3.14;` arasındaki temel fark nedir?',
        answer: '`#define` ön işlemci tarafından derleme öncesi metin değişimi yapar; tipi yoktur ve hata ayıklayıcıda (debugger) adı görünmez. `const` ise gerçek bir tipli bellek sabitidir, kapsam (scope) kurallarına uyar ve derleyici tarafından tam tür denetimine tabi tutulur.',
      },
    ],
  },
  'c-ch2': {
    page1ExtendedTheory: [
      'Bir programın yalnızca yukarıdan aşağıya düz bir çizgi hâlinde çalışması gerçek dünya problemlerini çözmeye yetmez; kullanıcı notuna, sensör sıcaklığına veya menü seçimine göre farklı yollara ayrılması (karar yapıları) ve belirli işlemleri tekrar etmesi (döngüler) gerekir. C dilinde mantıksal doğruluk çok sade bir kurala bağlanmıştır: `0` değeri YANLIŞ (false), sıfır dışındaki pozitif veya negatif her sayı DOĞRU (true) kabul edilir.',
      'Karşılaştırma yaparken en sık yapılan hata tek eşittir (`=`) ile çift eşittiri (`==`) karıştırmaktır. `=` sağdaki değeri soldaki kutuya koyar (atama); `==` ise iki değer eşit mi diye sorar (karşılaştırma). `if (x = 5)` yazarsan program `x`’e 5 atar ve sonuç sıfır olmadığı için `if` bloğu koşulsuz çalışır! Mantıksal operatörlerde ise `&&` (VE — her iki taraf doğruysa doğru), `||` (VEYA — en az biri doğruysa doğru) ve `!` (DEĞİL — tersine çevirir) kısa devre (short-circuit) mantığıyla işler: `b != 0 && a / b > 2` yazıldığında eğer `b == 0` ise sağ taraftaki bölme işlemi hiç çalıştırılmaz, böylece sıfıra bölme çökmesi engellenir.',
      'Çok sayıda sabit seçeneği (`1, 2, 3` veya `\'A\', \'B\'`) kontrol ederken uzun `if-else if` merdivenleri yerine `switch-case` daha temizdir. Ancak her `case` bloğunun sonuna `break;` koymayı unutmamalısın; unutursan program alttaki `case` satırlarına da akmaya devam eder (fall-through).',
      'Döngülerde 3 ana yapı vardır: Tekrar sayısı baştan belliyse (örneğin `1’den 100’e kadar`) `for (baslat; kosul; artis)`, bir durum değişene kadar sürecekse `while (kosul)`, kullanıcıya menüyü en az bir kere gösterip ardından tekrar isteyip istemediğini soracaksan `do { ... } while (kosul);` kullanılır. Döngüyü tamamen durdurmak için `break`, yalnızca o turu atlayıp sıradaki tura geçmek için `continue` yazılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Kısa Devre Değerlendirmesi ve İşlemci Dallanması: `&&` operatöründe sol ifade yanlışsa sağdaki ifade (ve varsa içindeki fonksiyon çağrısı ya da `i++` artışı) hiç yürütülmez. Bu yüzden yan etkili (`++`) ifadeleri `&&` veya `||` sağına koymak sürpriz hatalar doğurabilir.',
      'Ön Artış (`++i`) vs Son Artış (`i++`) Farkı: Tek başına `i++;` veya `for` döngüsü sonunda ikisi aynı etkiyi yapar. Ama bir ifade içindeyken `int y = ++i;` önce `i`’yi 1 artırır sonra yeni değeri atar; `int y = i++;` ise önce eski değeri `y`’ye verir sonra `i`’yi artırır.',
    ],
    page2ReferenceRows: [
      {
        item: 'İlişkisel & Mantıksal Operatörler',
        syntaxOrRule: '== != < <= > >= · && || !',
        runtimeBehavior: 'Koşulu sınar ve sonuç olarak `1` (doğru) veya `0` (yanlış) üretir; `&&` ve `||` kısa devre yapar.',
        engineeringNote: 'Güvenli bölme veya NULL işaretçi kontrolünde `ptr != NULL && ptr->x > 0` kalıbı hayat kurtarır.',
      },
      {
        item: 'if - else if - else',
        syntaxOrRule: 'if (kosul1) { ... } else if (kosul2) { ... } else { ... }',
        runtimeBehavior: 'Yukarıdan aşağıya doğru ilk doğru olan koşulun bloğunu çalıştırır, kalan dalları atlar.',
        engineeringNote: 'Tek satır bile olsa süslü parantez `{}` kullanmak sonradan satır eklenince doğacak hataları önler.',
      },
      {
        item: 'switch - case - default',
        syntaxOrRule: 'switch (secim) { case 1: ... break; default: ... }',
        runtimeBehavior: 'Tamsayı veya karakter sabitini doğrudan eşleşen etikete sıçratır; `break` yoksa sonraki case’e akar.',
        engineeringNote: 'Beklenmedik değerler için her zaman `default:` dalı eklenmelidir.',
      },
      {
        item: 'for, while ve do-while',
        syntaxOrRule: 'for (i=0; i<n; i++) · while (c) · do { ... } while (c);',
        runtimeBehavior: '`for` ve `while` koşulu başta kontrol eder (0 kez çalışabilir); `do-while` sonda kontrol eder (en az 1 kez çalışır).',
        engineeringNote: '`do-while` sonunda noktalı virgül (`;`) zorunludur.',
      },
      {
        item: 'break ve continue',
        syntaxOrRule: 'if (bulundu) break; · if (gecersiz) continue;',
        runtimeBehavior: '`break` içindeki en yakın döngüden tamamen çıkar; `continue` turun kalanını atlayıp yeni tura geçer.',
        engineeringNote: 'Döngü içinde `while` kullanırken `continue` öncesi sayacı artırmayı unutmak sonsuz döngüye yol açar.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Döngü sınırlarında "bir eksik / bir fazla" (off-by-one) hatası yapmamak için `< n` ve `<= n` farkını ilk ve son sayıyla elle kontrol et.',
      'Bir `for` döngüsünün başlık parantezinden hemen sonra noktalı virgül (`for (i=0; i<10; i++);`) koyma; aksi halde gövde yalnızca 1 kez boşuna çalışır.',
      '`float` veya `double` sayıları `a == 0.3` diye kesin eşitlikle kıyaslama; ikili kayan nokta yuvarlaması yüzünden `fabs(a - 0.3) < 1e-6` kullan.',
      '`while` döngüsünde koşulu değiştirecek bir adım (`sayac++` veya `break`) olduğundan mutlaka emin ol.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Akıllı Sınav Notu ve Geçme Durumu Değerlendirici',
    page3RealWorldScenarioBody: [
      'Bir üniversite otomasyonunda öğrencilerin harf notunu aralıklara göre belirleyip, aynı anda sınıfın geçme sayısını hesaplayan bir akış kuralım. Burada hem `if-else if` aralık kontrolü, hem `switch-case` ile harf yorumu, hem de `for` + `continue` filtresi bir arada kullanılır.',
    ],
    page3SecondaryCodeTitle: 'Karar Yapıları ve Döngü Birlikte Kullanımı',
    page3SecondaryCode: `#include <stdio.h>

int main(void) {
    int notlar[] = {92, 45, 78, -1, 84}; // -1: sinava girmedi
    int gecen = 0;

    for (int i = 0; i < 5; i++) {
        int p = notlar[i];
        if (p < 0) continue; // Sinava girmeyeni atla
        char harf = (p >= 90) ? 'A' : (p >= 75) ? 'B' : (p >= 50) ? 'C' : 'F';
        if (harf != 'F') gecen++;
        printf("Ogrenci %d -> Puan: %d, Harf: %c\\n", i + 1, p, harf);
    }
    printf("Toplam Gecen: %d\\n", gecen);
    return 0;
}`,
    page3SecondaryOutput: `Ogrenci 1 -> Puan: 92, Harf: A
Ogrenci 2 -> Puan: 45, Harf: F
Ogrenci 3 -> Puan: 78, Harf: B
Ogrenci 5 -> Puan: 84, Harf: B
Toplam Gecen: 3`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `while` ile `do-while` döngüsü arasındaki fark nedir? Bir örnekle açıkla.',
        answer: '`while` döngüsü koşulu en başta kontrol eder; eğer koşul ilk anda yanlışsa gövde 0 kez çalışır (hiç girmez). `do-while` ise önce gövdeyi en az 1 kez çalıştırır, ardından sondaki koşula bakar. Örneğin kullanıcıya menü seçeneklerini en az bir kere ekranda gösterip `0` girene kadar tekrar sormak için `do-while` idealdir.',
      },
      {
        question: 'Soru 2: Kısa devre (Short-circuit) değerlendirmesi nasıl bir güvenlik avantajı sağlar?',
        answer: '`if (adet > 0 && toplam / adet >= 50)` yazdığında eğer `adet` 0 ise sol taraf yanlış çıkar ve `&&` kuralı gereği sağ taraftaki `toplam / adet` bölmesi hiç çalıştırılmaz. Böylece sıfıra bölme hatası önlenmiş olur.',
      },
    ],
  },
  'c-ch3': {
    page1ExtendedTheory: [
      'Yazdığımız kod 50 satırı geçmeye başladığında her şeyi `main()` fonksiyonunun içine yığmak hem okumayı imkansızlaştırır hem de aynı hesaplamayı farklı yerlerde tekrar tekrar yazmamıza neden olur. Yapısal programlamanın temel taşı olan **fonksiyonlar**, büyük bir problemi küçük, tek bir görev yapan, kolayca test edilebilir alt parçalara ayırır.',
      'C derleyicisi dosyayı yukarıdan aşağıya okur. Bu yüzden bir fonksiyonu `main()` içinden çağırabilmen için o fonksiyonun ya `main()`’den yukarıda tanımlanmış olması ya da dosya üstünde bir **fonksiyon prototipi** (`double alanHesapla(double r);`) bildirilmesi gerekir. Prototip derleyiciye "Bu fonksiyon ileride tanımlanacak; şu türde parametre alır ve şu türde değer döndürür, çağrıları buna göre kontrol et" bilgisini verir.',
      'C’de parametre aktarımının çalışma mantığını bilmek çok kritiktir: Varsayılan olarak **Değerle Aktarım (Pass-by-Value)** yapılır. Yani `artir(x)` dediğinde fonksiyon `x` değişkeninin kendisini değil, yalnızca bir fotokopi kopyasını alır; fonksiyon içinde yaptığı değişiklik `main()` içindeki gerçek `x`’i etkilemez. Eğer fonksiyonun dışarıdaki gerçek değişkeni değiştirmesini (örneğin `swap(int *a, int *b)` ile iki sayıyı yer değiştirmesini) istiyorsan, değer yerine değişkenin RAM adresini (`&x`) göndermeli ve fonksiyon içinde işaretçi (`*a`) kullanmalısın.',
      'Bir diğer güçlü teknik ise **Özyineleme (Recursion)** yani bir fonksiyonun kendi kendini çağırmasıdır. Her çağrıda bellekteki Çağrı Yığını (Call Stack) üzerinde o çağrıya özel yeni bir yerel çalışma alanı (stack frame) açılır. Özyinelemenin sonsuza gidip belleği doldurmaması (Stack Overflow) için mutlaka bir **durdurma koşulu (base case)** bulunmalıdır; örneğin `faktoriyel(n)` için `if (n <= 1) return 1;` yazıldığında çağrılar geriye sarılarak `1 * 2 * 3 * 4 * 5 = 120` sonucunu üretir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Değişken Ömürleri ve Kapsam (`local`, `global`, `static`): Bir fonksiyon gövdesi içinde açılan yerel değişkenler yalnızca o fonksiyon çalışırken yaşar ve `return` ile fonksiyon bittiği anda bellekten silinir. `static int sayac = 0;` şeklinde tanımlanan yerel değişken ise yalnızca o fonksiyon içinden görünür ama program kapanana kadar son değerini bir sonraki çağrıya taşır.',
      'Yineleme (Iteration) vs Özyineleme (Recursion): Özyineleme ağaç gezme, dosya klasörü tarama ve böl-yönet algoritmalarında (Merge Sort, Quick Sort) çok temiz kod üretir. Ancak basit toplam veya Fibonacci gibi tekrarlı dallanan hesaplarda düz döngü (`for`) hem bellek tüketmez (O(1) alan) hem de çağrı yığını maliyeti olmadan daha hızlı çalışır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Fonksiyon Prototipi',
        syntaxOrRule: 'int topla(int a, int b);',
        runtimeBehavior: 'Fonksiyonun dönüş tipi ve parametre imzasını derleyiciye tanıtır; gövdesi dosyanın altında veya başka `.c` dosyasında olabilir.',
        engineeringNote: 'Parametre sayısı veya türü tutmazsa derleyici hemen hata vererek sessiz bozulmaları önler.',
      },
      {
        item: 'Değerle Aktarım (Pass-by-Value)',
        syntaxOrRule: 'void f(int x) { x = 99; }',
        runtimeBehavior: 'Çağrılan değişkenin kopyası üzerinde çalışır; çağıran taraftaki orijinal değişken değişmez.',
        engineeringNote: 'Dış değişkeni korumak istediğinde doğal ve güvenli davranıştır.',
      },
      {
        item: 'Adresle Aktarım (Pass-by-Address)',
        syntaxOrRule: 'void takas(int *a, int *b)',
        runtimeBehavior: '`&degisken` adresini alır ve `*a` üzerinden doğrudan orijinal bellek hücresini günceller.',
        engineeringNote: 'Bir fonksiyondan birden fazla sonuç döndürmek gerektiğinde de işaretçi parametreleri kullanılır.',
      },
      {
        item: 'Özyineleme (Recursion)',
        syntaxOrRule: 'if (n <= 1) return 1; return n * f(n - 1);',
        runtimeBehavior: 'Durdurma koşuluna ulaşana kadar yığında yeni çağrı çerçeveleri açar, sonra geriye doğru çarparak döner.',
        engineeringNote: 'Durdurma koşulu eksik veya ulaşılamazsa Stack Overflow çökmesi yaşanır.',
      },
      {
        item: 'static Yerel Değişken',
        syntaxOrRule: 'static int cagriSayisi = 0;',
        runtimeBehavior: 'İlk çağrıda 1 kez başlatılır, fonksiyon bitse de değerini korur.',
        engineeringNote: 'Sadece o fonksiyona özel sayaç tutmak için `global` değişkenden çok daha güvenlidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Geriye değer döndüren bir fonksiyonun (`int`, `double`) tüm `if/else` dallarının mutlaka bir `return` satırıyla bittiğinden emin ol.',
      'Özyinelemeli fonksiyonda her adımda parametrenin durdurma koşuluna (`n - 1`) doğru küçüldüğünü doğrula.',
      'Fonksiyonun içi boşsa prototip ve tanımda parametre listesini `main()` yerine açıkça `main(void)` olarak yaz.',
      'Mümkün olduğunca `global` değişken kullanma; veriyi parametreyle verip `return` ile almak hataları azaltır.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: İki Değeri Takas Etme ve Özyinelemeli Üs Alma',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte C fonksiyonlarının iki temel gücünü bir arada görüyoruz: İlk fonksiyon adresle aktarım (`int *a, int *b`) kullanarak orijinal değişkenleri yerinde yer değiştiriyor; ikinci fonksiyon ise özyineleme (recursion) ve `static` sayaç ile çağrı sayısını takip ederek üs hesaplıyor.',
    ],
    page3SecondaryCodeTitle: 'Adresle Takas ve Özyinelemeli Üs Hesabı',
    page3SecondaryCode: `#include <stdio.h>

void takas(int *a, int *b) {
    int gecici = *a;
    *a = *b;
    *b = gecici;
}

long usAl(int taban, int us) {
    static int adim = 0;
    adim++;
    if (us == 0) {
        printf("(Toplam %d cagri yapildi) ", adim);
        return 1;
    }
    return taban * usAl(taban, us - 1);
}

int main(void) {
    int x = 10, y = 25;
    takas(&x, &y);
    printf("Takas sonrasi -> x=%d, y=%d\\n", x, y);
    printf("2^5 = %ld\\n", usAl(2, 5));
    return 0;
}`,
    page3SecondaryOutput: `Takas sonrasi -> x=25, y=10
2^5 = (Toplam 6 cagri yapildi) 32`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Bir fonksiyonda `void degistir(int a)` ile `void degistir(int *a)` arasında bellek düzeyinde ne fark vardır?',
        answer: '`int a` aldığında çağrı yığınında yeni bir kutu açılır ve içine değerin kopyası koyulur; dışarıdaki değişken etkilenmez. `int *a` aldığında ise dışarıdaki gerçek değişkenin RAM adresi gönderilir ve `*a = ...` komutu doğrudan o asıl adresteki veriyi değiştirir.',
      },
      {
        question: 'Soru 2: Fonksiyon içindeki bir yerel dizinin veya yerel değişkenin adresini `return &x;` ile dışarı döndürmek neden çok tehlikelidir?',
        answer: 'Yerel değişkenler fonksiyon bittiği anda yığından (stack) silinir. Geri döndürülen adres artık serbest kalmış geçersiz bir belleği (dangling pointer) gösterir ve okunması programın çökmesine ya da bozuk veri üretmesine yol açar.',
      },
    ],
  },
  'c-ch4': {
    page1ExtendedTheory: [
      'Aynı türden 50 öğrencinin notunu tutmak için `not1, not2, ..., not50` şeklinde 50 ayrı değişken tanımlamak imkansızdır. **Diziler (Arrays)** aynı türdeki verileri RAM üzerinde yan yana, kesintisiz (ardışık) hücrelerde tutan veri yapılarıdır. İlk elemana `dizi[0]`, son elemana `dizi[n - 1]` ile erişilir; çünkü indeks bilgisayarın başlangıç adresinden kaç adım ileri gideceğini (`baslangic + i * boyut`) söyler.',
      '**Çok boyutlu diziler** (`int matris[3][4]`) tablo veya görüntü pikselleri gibi 2 boyutlu verileri temsil eder. Bellekte satır-öncelikli (row-major) düzende, yani önce 0. satırın tüm sütunları, ardından 1. satırın sütunları yan yana dizilir. Matrisi gezerken dış döngünün satırı (`i`), iç döngünün sütunu (`j`) taraması işlemci önbelleğini (cache) en verimli şekilde kullanır.',
      'C dilinde ayrı bir `string` veri tipi yoktur! Bir metin (karakter katarı / string), aslında sonunda gizli bir sıfır baytı olan `\'\\0\'` (null terminator) taşıyan `char` dizisidir. Örneğin `"Kedi"` kelimesi 4 harf olmasına rağmen bellekte `\'K\', \'e\', \'d\', \'i\', \'\\0\'` olmak üzere tam 5 bayt yer kaplar. `printf("%s", ad)` yazdırdığında bilgisayar `\'\\0\'` işaretini görene kadar karakterleri okumaya devam eder.',
      'Metinler üzerinde işlem yapmak için `<string.h>` kütüphanesindeki fonksiyonları kullanırız: `strlen(s)` metnin `\'\\0\'` hariç uzunluğunu bulur; `strncpy` veya `snprintf` bir metni başka bir tampona taşma yapmadan güvenle kopyalar; `strcmp(a, b)` ise iki metni sözlük sırasıyla kıyaslar ve harf harf eşitse `0` döndürür. Asla iki C metnini `a == b` ile kıyaslama; çünkü `==` içerikleri değil bellek adreslerini karşılaştırır!',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Dizi Boyutu Kaybı (Array Decay): Bir diziyi fonksiyona `void yazdir(int d[])` diye gönderdiğinde, fonksiyon yalnızca ilk elemanın adresini alır (`sizeof(d)` dizinin toplam boyutunu değil, 8 baytlık işaretçi boyutunu verir!). Bu yüzden C’de diziyi gönderirken uzunluğunu (`size_t n`) ayrı bir parametre olarak göndermek zorunludur.',
      'Tampon Taşması (Buffer Overflow) Riski: C hız uğruna dizi sınırlarını kontrol etmez. `char ad[5]; strcpy(ad, "Bilgisayar");` yazarsan C durmaz ve komşu değişkenlerin belleğinin üzerine yazar. Bu yüzden her zaman boyut sınırlı `fgets(buf, sizeof(buf), stdin)` ve `snprintf(hedef, sizeof(hedef), "%s", kaynak)` kullanılmalıdır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Tek Boyutlu Dizi & İndeks',
        syntaxOrRule: 'int a[4] = {10, 20, 30, 40}; // a[0]..a[3]',
        runtimeBehavior: '4 tamsayıyı bellekte kesintisiz 16 baytlık tek blokta saklar ve her elemana O(1) sürede erişir.',
        engineeringNote: 'Eleman sayısı dinamik hesaplanacaksa `sizeof(a) / sizeof(a[0])` kullanılır (yalnızca aynı kapsamda).',
      },
      {
        item: 'İki Boyutlu Matris',
        syntaxOrRule: 'int m[2][3] = {{1,2,3}, {4,5,6}};',
        runtimeBehavior: 'Satır-öncelikli düzende belleğe yerleşir; `m[i][j]` i. satır j. sütun hücresidir.',
        engineeringNote: 'Fonksiyona 2B dizi geçirirken en azından sütun sayısı (`int m[][3]`) belirtilmelidir.',
      },
      {
        item: 'Null Sonlandırıcı Karakter',
        syntaxOrRule: "char s[5] = \"Kod\"; // 'K','o','d','\\0'",
        runtimeBehavior: 'Metnin nerede bittiğini `printf`, `strlen` ve `strcmp` fonksiyonlarına bildirir.',
        engineeringNote: 'N karakterlik metin için mutlaka en az `N + 1` boyutlu dizi ayrılmalıdır.',
      },
      {
        item: 'strlen, strcmp, strncat',
        syntaxOrRule: 'strlen(s) · strcmp(a, b) == 0 · snprintf(...)',
        runtimeBehavior: 'Metin uzunluğu ölçer, sözlük sırası karşılaştırır ve taşma korumalı biçimde metin birleştirir.',
        engineeringNote: '`strcmp(a, b) == 0` eşitlik, `< 0` ise `a`’nın alfabetik olarak önde olduğunu gösterir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'N elemanlı bir dizinin son geçerli indeksi `N` değil `N - 1`’dir; döngüde `i < N` şartını koru.',
      'İki metin eşit mi diye bakarken `if (s1 == s2)` yerine daima `if (strcmp(s1, s2) == 0)` yaz.',
      'Kendi elinle `char` dizisi dolduruyorsan sonuna `s[i] = \'\\0\';` koymayı asla unutma.',
      'Kısmi başlatılan dizilerde (`int d[5] = {1, 2};`) kalan elemanlar otomatik `0` yapılır; ama `int d[5];` yazarsan hepsi çöp değer olur.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: 3x3 Matris Transpozesi ve Güvenli Metin Arama',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte 2 boyutlu bir puan tablosunun satır toplamlarını ve ortalamalarını güvenli biçimde hesaplarken, aynı anda `<string.h>` fonksiyonlarıyla iki öğrenci/ders metnini nasıl güvenle karşılaştırıp birleştireceğimizi görüyoruz.',
    ],
    page3SecondaryCodeTitle: 'Matris İşleme ve Güvenli <string.h> Kullanımı',
    page3SecondaryCode: `#include <stdio.h>
#include <string.h>

int main(void) {
    int notlar[2][3] = {{80, 90, 100}, {70, 85, 95}};
    char bolum[32];
    snprintf(bolum, sizeof(bolum), "%s-%s", "Yazilim", "Muh");

    for (int i = 0; i < 2; i++) {
        int satirToplam = 0;
        for (int j = 0; j < 3; j++) {
            satirToplam += notlar[i][j];
        }
        printf("Ogrenci %d Ort: %.1f\\n", i + 1, satirToplam / 3.0);
    }
    printf("Bolum: %s (Esit mi: %s)\\n", bolum,
           strcmp(bolum, "Yazilim-Muh") == 0 ? "Evet" : "Hayir");
    return 0;
}`,
    page3SecondaryOutput: `Ogrenci 1 Ort: 90.0
Ogrenci 2 Ort: 83.3
Bolum: Yazilim-Muh (Esit mi: Evet)`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `"Merhaba"` metninin `strlen` çıktısı 7 iken `sizeof("Merhaba")` neden 8 döndürür?',
        answer: '`strlen` yalnızca görünür karakterleri sayar ve `\\0` işaretini gördüğünde durur (7). `sizeof` ise bellekte ayrılan toplam bayt sayısını ölçer; sonundaki görünmez `\\0` null sonlandırıcı dahil olduğu için 8 döner.',
      },
      {
        question: 'Soru 2: Neden `strcpy` ve `gets` yerine `snprintf` ve `fgets` tercih edilmelidir?',
        answer: '`strcpy` ve `gets` hedef dizinin kaç bayt olduğunu bilmez; kaynak metin daha uzunsa belleği taşırarak güvenlik açıklarına ve program çökmesine yol açar. `snprintf` ve `fgets` maksimum boyutu parametre olarak alıp güvenli sınırda durur.',
      },
    ],
  },
  'c-ch5': {
    page1ExtendedTheory: [
      'C dilinin kalbi ve ona efsanevi gücünü veren özelliği **işaretçiler (pointers)** ve **yapılar (`struct`)** mekanizmasıdır. Normal bir değişken doğrudan bir sayıyı (örneğin `42`) tutarken, işaretçi bir sayının değerini değil, o değişkenin RAM bellekte tam olarak hangi adreste (örneğin `0x7ffee4b8`) oturduğunu saklar. `int *p = &x;` dediğimizde `&x` "x’in adresi nedir?" diye sorar, `*p` (dereference) ise "p’nin gösterdiği adrese git ve içindeki değeri oku veya değiştir" komutunu verir.',
      'İşaretçi aritmetiği sayesinde diziler ile işaretçiler kardeş gibidir: `int arr[3] = {10, 20, 30}; int *p = arr;` yazıldığında `p + 1` bellekte 1 bayt değil, bir `int` boyutu (4 bayt) ileri atlayarak doğrudan `arr[1]` elemanının (`20`) adresine geçer. Aynı zamanda `NULL` (sıfır adresi) bir işaretçinin şu an geçerli hiçbir yeri göstermediğini belirtir; `NULL` kontrolü yapmadan `*p` okumaya çalışmak programı anında Segmentation Fault ile durdurur.',
      'Gerçek uygulamalarda kaç kullanıcı veya kaç sensör kaydı geleceğini programı derlerken bilemeyebiliriz. Yığın (stack) belleği sınırlıdır; bu yüzden boyutu çalışma anında belirlenen veriler **Heap (Öbek)** belleğinden `<stdlib.h>` içindeki `malloc` (ayırır ama temizlemez) veya `calloc` (ayırır ve tüm baytları sıfırlar) ile istenir; büyütmek için `realloc` kullanılır. C’de otomatik çöp toplayıcı olmadığından ayrılan bellek işi bitince **kesinlikle `free(ptr)` ile iade edilmeli** ve hemen ardından `ptr = NULL;` yapılmalıdır (dangling pointer koruması).',
      'Farklı türdeki bilgileri (örneğin bir öğrencinin numarası, adı ve not ortalaması) tek bir mantıksal pakette toplamak için `struct` (`typedef struct { ... } Ogrenci;`) kullanılır. Normal bir yapı değişkeninde alanlara nokta (`ogr.puan`) ile, bir yapı işaretçisinde ise doğrudan ok operatörü (`ptr->puan`) ile erişilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Bellek Sızıntısı (Memory Leak) vs Sarkan İşaretçi (Dangling Pointer): Bir döngü içinde sürekli `malloc` yapıp `free` etmeyi unutursan program zamanla sistemin tüm RAM’ini tüketir (Memory Leak). Tersine, bir belleği `free(p)` ile sildikten sonra `p = NULL;` yapmaz ve yanlışlıkla tekrar `*p` okur ya da ikinci kez `free(p)` yaparsan (Double Free) ciddi bellek bozulması oluşur.',
      'Yapı Hizalaması (Struct Padding): İşlemci belleğe 4 veya 8 baytlık bloklar halinde hızlı erişmek için `struct` üyelerinin arasına boş hizalama baytları koyabilir. Bu yüzden bir yapının toplam boyutunu asla alan boyutlarını elle toplayarak tahmin etme; her zaman `sizeof(Proje)` kullan.',
    ],
    page2ReferenceRows: [
      {
        item: '& ve * İşaretçi Operatörleri',
        syntaxOrRule: 'int *p = &x; *p = 50;',
        runtimeBehavior: '`&` değişkenin RAM adresini döndürür; `*` o adrese gidip veriyi okur veya günceller.',
        engineeringNote: 'Başlatılmamış işaretçiyi (`int *p;`) mutlaka `NULL` ile başlat: `int *p = NULL;`.',
      },
      {
        item: 'malloc / calloc / realloc / free',
        syntaxOrRule: 'int *d = calloc(n, sizeof(int)); ... free(d); d = NULL;',
        runtimeBehavior: 'Heap üzerinde dinamik bellek ayırır, boyutunu büyütür ve program bitmeden işletim sistemine geri verir.',
        engineeringNote: 'Her `malloc`/`calloc`/`realloc` sonrası `if (d == NULL)` kontrolü zorunludur.',
      },
      {
        item: 'typedef struct ve -> Operatörü',
        syntaxOrRule: 'typedef struct { int id; double ort; } Kayit; ptr->ort = 95.0;',
        runtimeBehavior: 'İlgili alanları tek veri tipinde birleştirir; işaretçi üzerinden `(*ptr).ort` yerine `ptr->ort` ile okunur.',
        engineeringNote: 'Büyük `struct` nesnelerini fonksiyona kopyalamak yerine `const Kayit *k` adresiyle geçirmek hız kazandırır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Her `malloc` veya `calloc` çağrısından hemen sonra işaretçinin `NULL` olup olmadığını kontrol et.',
      'Ayrılan belleği tek bir yerden `free(ptr)` ile temizle ve ardından hemen `ptr = NULL;` yaz.',
      'Bir fonksiyondan çıkan yerel (stack) değişkenin adresini asla geri döndürme; kalıcı veri gerekiyorsa `malloc` kullan.',
      '`sizeof(*ptr)` yazmak (`malloc(n * sizeof(*ptr))`) tür değiştiğinde hata çıkma ihtimalini sıfırlar.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Dinamik Boyutlu Öğrenci Kayıt Dizisi ve Güvenli Temizlik',
    page3RealWorldScenarioBody: [
      'Kaç adet ölçüm veya proje geleceği önceden bilinmeyen bir senaryoda `calloc` ile dinamik bir `struct` dizisi oluşturup, verileri doldurduktan sonra `realloc` ile büyütmeyi ve sonunda belleği sıfır sızıntıyla serbest bırakmayı inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'struct, calloc, realloc ve free Yaşam Döngüsü',
    page3SecondaryCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int id; double puan; } Proje;

int main(void) {
    int n = 2;
    Proje *liste = (Proje *)calloc(n, sizeof(Proje));
    if (liste == NULL) return 1;

    liste[0] = (Proje){101, 88.5};
    liste[1] = (Proje){102, 94.0};

    Proje *yeni = (Proje *)realloc(liste, 3 * sizeof(Proje));
    if (yeni == NULL) { free(liste); return 1; }
    liste = yeni;
    liste[2] = (Proje){103, 97.5};

    for (int i = 0; i < 3; i++) {
        printf("Proje #%d -> %.1f\\n", (liste + i)->id, (liste + i)->puan);
    }
    free(liste);
    liste = NULL;
    return 0;
}`,
    page3SecondaryOutput: `Proje #101 -> 88.5
Proje #102 -> 94.0
Proje #103 -> 97.5`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `malloc` ile `calloc` arasındaki fark nedir?',
        answer: '`malloc(bayt)` tek parametre alır ve ayırdığı belleğin içini sıfırlamaz (eski veriler/çöp değer durur). `calloc(adet, boyut)` iki parametre alır ve ayırdığı tüm alanı güvenli biçimde `0` baytlarıyla doldurarak başlatır.',
      },
      {
        question: 'Soru 2: `realloc` sonucunu neden doğrudan eski işaretçinin üzerine (`liste = realloc(liste, ...)`) yazmamalıyız?',
        answer: 'Eğer sistem yeni boyutu veremeyip `NULL` döndürürse ve biz sonucu doğrudan `liste` üzerine yazarsak, eski bellek bloğunun adresini de kaybederiz ve o belleği `free` edemeyiz (memory leak). Önce geçici bir `yeni` işaretçiye alıp `NULL` kontrolü yapmak şarttır.',
      },
    ],
  },
  'c-ch6': {
    page1ExtendedTheory: [
      'C dili çekirdeği mümkün olduğunca küçük ve sade tutulmuştur; dosya işlemleri, matematik hesapları, karakter inceleme ve rastgele sayı üretimi standart kütüphaneler üzerinden projeye eklenir. Örneğin kullanıcıdan boşluk içeren bir ad-soyad satırı okurken `scanf("%s")` ilk boşlukta durur ve güvenli değildir; bunun yerine `<stdio.h>` içindeki `fgets(buf, sizeof(buf), stdin)` komutu belirtilen sınırı aşmadan bütün satırı okur. Tek bir karakter okuyup yazmak içinse `getchar()` ve `putchar()` işlevleri kullanılır.',
      'Matematiksel hesaplamalar için `<math.h>` başlığı karekök (`sqrt`), üs alma (`pow`), mutlak değer (`fabs`), yukarı/aşağı yuvarlama (`ceil`, `floor`) ve trigonometrik (`sin`, `cos`) fonksiyonları yüksek duyarlılıkla sunar (Linux GCC’de derlerken `-lm` bayrağı gerekebilir). Karakterlerin rakam mı harf mi olduğunu elle `ch >= \'0\' && ch <= \'9\'` yazmak yerine `<ctype.h>` içindeki `isdigit`, `isalpha`, `isalnum`, `toupper` ve `tolower` fonksiyonları kodu çok daha okunaklı ve taşınabilir kılar.',
      'Program çalıştığı sürece ürettiğin sonuçlar RAM’de durur; bilgisayar kapandığında uçup gider. Verileri kalıcı olarak diske kaydetmek için `<stdio.h>` içindeki `FILE *` akışı kullanılır. `fopen("kayit.txt", "w")` dosyayı yazmak için açar (eski içeriği sıfırlar), `"a"` sona ekler, `"r"` yalnızca okuma yapar. İşlem bittiğinde `fclose(f)` çağırmak bellekte bekleyen tamponlanmış (buffered) verilerin diske gerçekten yazılmasını garantiler.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Tamponlu G/Ç (Buffered I/O) ve `fclose`: C disk performansını korumak için `fprintf` ile yazdığın veriyi hemen diske yazmaz; önce RAM’de küçük bir tamponda biriktirir. Eğer `fclose(f)` çağırmadan program aniden sonlanırsa veya elektrik kesilirse tampondaki son satırlar dosyaya yazılmadan kaybolur (`fflush(f)` da tamponu anında diske iter).',
      '`<ctype.h>` İşaretli `char` Tuzağı: Bazı sistemlerde `char` işaretli (signed: -128..127) olduğu için Türkçe veya özel karakterler negatif sayı gibi algılanıp `toupper`/`isdigit` içinde hataya yol açabilir. Standart C kuralı, argümanı `(unsigned char)ch` olarak vermektir.',
    ],
    page2ReferenceRows: [
      {
        item: 'Güvenli Satır ve Karakter G/Ç',
        syntaxOrRule: 'fgets(ad, sizeof(ad), stdin) · getchar() / putchar()',
        runtimeBehavior: 'Tampon taşması yapmadan boşluklu metin satırı okur veya tek karakter G/Ç yapar.',
        engineeringNote: '`fgets` satır sonundaki `\\n` karakterini de içine alabilir; gerekirse `ad[strcspn(ad, "\\n")] = \'\\0\';` ile temizlenir.',
      },
      {
        item: 'Matematik Fonksiyonları (<math.h>)',
        syntaxOrRule: 'sqrt(x) · pow(taban, us) · fabs(x) · ceil(x) / floor(x)',
        runtimeBehavior: '`double` türünde yüksek hassasiyetli mühendislik ve bilimsel matematik hesapları yapar.',
        engineeringNote: 'Tam sayı mutlak değer için `abs()`, ondalık (`double`) mutlak değer için `fabs()` kullanılır.',
      },
      {
        item: 'Karakter Denetimi (<ctype.h>)',
        syntaxOrRule: 'isdigit((unsigned char)c) · isalpha(...) · toupper(...)',
        runtimeBehavior: 'Karakterin rakam, harf veya boşluk olup olmadığını sınar ve büyük/küçük harf dönüştürür.',
        engineeringNote: 'Şifre gücü doğrulama veya metin ayrıştırma (parser) yazarken çok pratiktir.',
      },
      {
        item: 'Dosya Akışları (FILE *)',
        syntaxOrRule: 'FILE *f = fopen("a.txt", "w"); fprintf(f, ...); fclose(f);',
        runtimeBehavior: 'Disk dosyasını `r` (oku), `w` (yaz), `a` (sona ekle) modlarında açar, işler ve kapatır.',
        engineeringNote: 'Dosya açılamazsa (`f == NULL`) işlem yapmadan kullanıcıya hata bildirip çıkılmalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`fopen` çağrısından sonra mutlaka `if (f == NULL)` kontrolü yap; olmayan bir dosyayı `"r"` ile açmak `NULL` döndürür.',
      '`feof(f)` kontrolünü okuma döngüsünün şartı yapmak yerine doğrudan `while (fgets(...) != NULL)` veya `while (fscanf(...) == 1)` kullan.',
      '`fgets` sonrası kalan `\\n` karakterini temizlemek için `strcspn(buf, "\\n")` tekniğini bil.',
      'Asla `gets()` kullanma; güvenlik açığı nedeniyle C11 standardından tamamen kaldırılmıştır.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Metindeki Rakam/Harf Analizörü ve Geometrik Hesap',
    page3RealWorldScenarioBody: [
      'Kullanıcıdan veya dosyadan gelen bir ürün kodunun içindeki harf ve rakam sayısını `<ctype.h>` ile sayan, ardından `<math.h>` ile mesafe hesabı yapan temiz ve güvenli bir C programı inceleyelim.',
    ],
    page3SecondaryCodeTitle: '<ctype.h> ve <math.h> Entegrasyonu',
    page3SecondaryCode: `#include <ctype.h>
#include <math.h>
#include <stdio.h>

int main(void) {
    const char kod[] = "Müh2026Lab";
    int harf = 0, rakam = 0;

    for (int i = 0; kod[i] != '\\0'; i++) {
        unsigned char c = (unsigned char)kod[i];
        if (isalpha(c)) harf++;
        else if (isdigit(c)) rakam++;
    }
    double mesafe = sqrt(pow(6.0, 2.0) + pow(8.0, 2.0));
    printf("Harf: %d, Rakam: %d | Mesafe: %.1f\\n", harf, rakam, mesafe);
    return 0;
}`,
    page3SecondaryOutput: `Harf: 6, Rakam: 4 | Mesafe: 10.0`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `fopen` içinde `"w"` modu ile `"a"` modu arasındaki fark nedir?',
        answer: '`"w"` (write) dosya varsa içindeki tüm eski veriyi tamamen silip sıfırdan yazar, yoksa yeni dosya oluşturur. `"a"` (append) ise mevcut eski veriyi korur ve yeni satırları dosyanın en sonuna ekler.',
      },
      {
        question: 'Soru 2: Neden metin satırı okurken `scanf("%s")` yerine `fgets` tercih edilir?',
        answer: '`scanf("%s")` boşluk gördüğü anda okumayı keser (ad ve soyadı birlikte alamaz) ve girilen metin dizi boyutunu aşarsa belleği taşırır. `fgets` ise boşlukları da okur ve belirttiğin maksimum karakter sayısında güvenle durur.',
      },
    ],
  },

  // ==================== C++ ====================
  'cpp-ch1': {
    page1ExtendedTheory: [
      'Bjarne Stroustrup tarafından C dilinin donanım hızını kaybetmeden nesne yönelimli ve jenerik (şablonlu) programlama gücünü eklemek için geliştirilen C++, oyun motorlarından (Unreal Engine) tarayıcılara, yapay zekâ çekirdeklerinden gömülü sistemlere kadar performansın kritik olduğu her alanda kullanılır.',
      'Bir C++ kaynak dosyasını yazıp çalıştır dediğinde arka planda tam **4 aşama** işler: (1) **Ön İşleme (Preprocessing)**: `#include <iostream>` gibi başlıkları dosyaya kopyalar. (2) **Derleme (Compilation)**: Sözdizimi ve tip kurallarını denetleyip kodu `.o` / `.obj` makine nesne koduna çevirir. (3) **Bağlama (Linking)**: Kendi dosyanı standart kütüphane kodlarıyla birleştirip tek `.exe` üretir (tanımsız fonksiyon hatası genelde burada çıkar). (4) **Yükleme ve Yürütme**: İşletim sistemi programı RAM’e alır ve `main()` ile başlatır.',
      'C dilindeki `printf`/`scanf` format belirleyicilerinde (`%d` yerine `%s` yazmak gibi) yapılan hataları ortadan kaldırmak için C++ tür güvenli **akışlar (streams)** sunar: `std::cout <<` ekrana veri gönderir (ok ekran yönüne bakar), `std::cin >>` klavyeden veriyi alır (ok değişkenin içine bakar). İsim çakışmalarını önlemek için tüm standart araçlar `std` ad alanı (namespace) içindedir.',
      'Modern C++’ta (`C++11/17/20`) değişken başlatırken süslü parantez (`int adet{10};` — uniform initialization) kullanmak daraltıcı veri kaybını (`int adet{3.9};`) anında derleme hatasıyla durdurur. Sabitlerde `constexpr` derleme anında değeri hesaplar; metinlerde ise C tipi `char[]` yerine kendi boyutunu bilen güvenli `std::string` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'C Tarzı Cast Yerine `static_cast`: Eski `(int)fiyat` dönüşümü işaretçileri bile yanlışlıkla sayıya çevirebilir ve kodda aranması zordur. `static_cast<int>(fiyat)` yalnızca derleyicinin geçerli gördüğü mantıksal dönüşümlere izin verir.',
      '`std::endl` vs `"\\n"` Performans Notu: `std::endl` yalnızca alt satıra geçmez, her seferinde çıktı tamponunu diske/ekrana zorla boşaltır (flush). Binlerce satır yazdırılan yarışma veya sunucu kodlarında `std::endl` yerine `"\\n"` yazmak performansı katbekat artırır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Derleme Zinciri (4 Aşama)',
        syntaxOrRule: 'Preprocessor -> Compiler -> Linker -> Loader',
        runtimeBehavior: 'Kaynak kodu makine koduna çevirip kütüphanelerle bağlayarak çalıştırılabilir dosya üretir.',
        engineeringNote: 'Sözdizimi hataları Compiler, eksik fonksiyon gövdeleri Linker aşamasında bildirilir.',
      },
      {
        item: 'Akış G/Ç (iostream)',
        syntaxOrRule: 'std::cout << x << "\\n"; · std::cin >> x;',
        runtimeBehavior: 'Tür otomatik tanındığı için format belirleyici (`%d`) yazmaya gerek kalmadan G/Ç yapar.',
        engineeringNote: 'Boşluklu tam satır metin okurken `std::getline(std::cin, satir)` kullanılır.',
      },
      {
        item: 'std::string ve Daraltma Koruması',
        syntaxOrRule: 'std::string ad{"Zeynep"}; int n{42};',
        runtimeBehavior: 'Otomatik büyüyebilen güvenli metin nesnesi oluşturur ve süslü parantezle veri kaybını önler.',
        engineeringNote: '`using namespace std;` büyük başlıklarda ad çakışmasına yol açtığı için açık `std::` tercih edilir.',
      },
      {
        item: 'constexpr ve static_cast',
        syntaxOrRule: 'constexpr double PI{3.14}; · static_cast<double>(a) / b',
        runtimeBehavior: 'Sabiti derleme anında çözer ve tür dönüşümünü denetimli uygular.',
        engineeringNote: 'Program çalışma zamanında ekstra işlem maliyeti oluşturmaz.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`std::cin >> sayi` sonrası `std::getline` kullanacaksan tamponda kalan `\\n` karakterini `std::cin.ignore()` ile temizle.',
      'Başlık dosyalarında (`.h` / `.hpp`) kesinlikle `using namespace std;` kullanma.',
      'Yüksek hassasiyetli para/bilim hesaplarında `float` yerine `double`, sabitlerde `constexpr` seç.',
      'Küçük sayı taşmasını önlemek için büyük çarpımlarda en az bir terimi `long long` yap.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Güvenli Satır Okuma ve KDV Fatura Hesaplayıcı',
    page3RealWorldScenarioBody: [
      'C++ akışlarıyla hem sayısal veri alıp hem tür güvenli `static_cast` ve `constexpr` kullanarak kesintisiz çalışan bir hesaplama akışını görelim.',
    ],
    page3SecondaryCodeTitle: 'Modern C++ Akış, String ve Sabit Kullanımı',
    page3SecondaryCode: `#include <iomanip>
#include <iostream>
#include <string>

int main() {
    constexpr double KDV{0.20};
    std::string kalem{"Mikrodenetleyici"};
    int adet{3};
    int toplamKurussuz{400};

    double birim{static_cast<double>(toplamKurussuz) / adet};
    double kdvli{birim * (1.0 + KDV)};

    std::cout << std::fixed << std::setprecision(2);
    std::cout << kalem << " -> Birim: " << birim << " TL | KDV dahil: " << kdvli << " TL\\n";
    return 0;
}`,
    page3SecondaryOutput: `Mikrodenetleyici -> Birim: 133.33 TL | KDV dahil: 160.00 TL`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `int x{3.7};` ile `int x = 3.7;` arasındaki fark nedir?',
        answer: '`int x = 3.7;` kesirli kısmı sessizce atarak `x`’e `3` verir ve veri kaybına yol açar. Modern `int x{3.7};` ise daraltıcı dönüşüme (narrowing conversion) izin vermez ve daha derleme sırasında hata vererek seni korur.',
      },
      {
        question: 'Soru 2: Büyük projelerde `std::endl` yerine `"\\n"` önerilmesinin nedeni nedir?',
        answer: '`std::endl` hem satır atlar hem de çıktı tamponunu her satırda diske/terminale boşaltmaya (flush) zorlar. Binlerce satır yazarken bu sürekli boşaltma işlemi programı ciddi biçimde yavaşlatır.',
      },
    ],
  },
  'cpp-ch2': {
    page1ExtendedTheory: [
      'C++’ta program akışını kontrol eden karar (`if`, `else if`, `switch`) ve döngü (`for`, `while`, `do-while`) yapıları neredeyse C ile aynı hızda, sıfır ek maliyetle makine koduna çevrilir. Modern `C++17` ile birlikte `if (int kod = oku(); kod > 0)` şeklinde değişkeni doğrudan `if` parantezi içinde tanımlayıp yalnızca o blokta yaşamasını sağlamak da mümkündür; böylece değişkenler dış kapsamı kirletmez.',
      'Koleksiyonlar üzerinde gezerken klasik indeksli döngülerin (`for (size_t i = 0; i < n; ++i)`) yanında C++’ın çok sevilen **Aralık Tabanlı Döngüsü (Range-Based for)**: `for (const auto& eleman : dizi)` kullanılır. Bu sayede `i <= n` yazıp dizi sınırını aşma ihtimali tamamen ortadan kalkar.',
      'Çok boyutlu diziler (`int matris[2][3]`) tıpkı C’de olduğu gibi bellekte satır satır peş peşe yerleştirilir. Ancak ham C dizileri boyut bilgisini kaybettiği için modern C++’ta sabit boyutlu dizilerde `std::array<int, 5>`, boyutu çalışma anında değişebilen listelerde ise `std::vector<int>` tercih edilir. İki boyutlu dinamik tablo gerektiğinde `std::vector<std::vector<int>>` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'CPU Önbellek Dostu Matris Taraması: `m[satir][sutun]` düzeninde bellekte `m[0][0], m[0][1], m[0][2]` yan yana durur. Dış döngü satır, iç döngü sütun olduğunda işlemci belleği ardışık okur ve çok yüksek hız elde edilir; ters sırayla gezmek önbellek ıskalamasına (cache miss) neden olur.',
      'Kopyasız Okuma (`const auto&`): Range-based `for (auto satir : matris)` yazdığında her satır vektörü kopyalanır! Sadece okuyorsan `for (const auto& satir : matris)`, değiştireceksen `for (auto& satir : matris)` yazmalısın.',
    ],
    page2ReferenceRows: [
      {
        item: 'Aralık Tabanlı Döngü',
        syntaxOrRule: 'for (const auto& x : koleksiyon)',
        runtimeBehavior: 'Tüm elemanları indeks hatası riski olmadan sırayla ve kopyalamadan dolaşır.',
        engineeringNote: 'Elemanı değiştirmek istediğinde `const` kaldırılıp `auto& x` yazılır.',
      },
      {
        item: 'Kapsamlı if Başlatma (C++17)',
        syntaxOrRule: 'if (auto s = bul(); s != -1) { ... }',
        runtimeBehavior: '`s` değişkenini yalnızca `if` ve `else` blokları içinde geçerli kılar.',
        engineeringNote: 'Dışarıda gereksiz değişken birikmesini önler.',
      },
      {
        item: '2 Boyutlu Matris & vector',
        syntaxOrRule: 'std::vector<std::vector<int>> tablo(2, std::vector<int>(3, 0));',
        runtimeBehavior: 'Çalışma zamanında boyutu belirlenebilen 2x3 sıfır matrisi oluşturur ve otomatik temizler.',
        engineeringNote: 'Ham `int m[2][3]` sabit boyutluyken `std::vector` ihtiyaç anında büyür.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`vector.size()` işaretsiz (`size_t`) döndürür; boş bir vektörde `v.size() - 1` yapmak sıfırın altına taşma (underflow) oluşturur!',
      'Döngü içinde vektöre `push_back` yaparken iteratörler/referanslar geçersiz hale gelebilir; range-based for içinde boyutu değiştirme.',
      '`switch` içinde kasıtlı alt dala geçiş yapacaksan modern `[[fallthrough]];` özniteliğini ekle, yoksa `break;` koy.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Sensör Matrisi Satır/Sütun Analizi',
    page3RealWorldScenarioBody: [
      'Bir robotik yarışmasında 3 farklı sensörden alınan 4’er ölçümün ortalamasını ve maksimum değerini kopyasız range-based `for` ve `std::vector` kullanarak güvenli biçimde hesaplayalım.',
    ],
    page3SecondaryCodeTitle: 'Modern C++ Matris Taraması ve Range-Based For',
    page3SecondaryCode: `#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> olcumler{{18, 22, 20}, {25, 31, 28}};
    int genelEnYuksek = olcumler[0][0];

    for (const auto& satir : olcumler) {
        int toplam = 0;
        for (int deger : satir) {
            toplam += deger;
            if (deger > genelEnYuksek) genelEnYuksek = deger;
        }
        std::cout << "Grup Toplam: " << toplam << "\\n";
    }
    std::cout << "Genel Zirve: " << genelEnYuksek << "\\n";
    return 0;
}`,
    page3SecondaryOutput: `Grup Toplam: 60
Grup Toplam: 84
Genel Zirve: 31`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `for (auto s : liste)` ile `for (const auto& s : liste)` arasındaki fark nedir?',
        answer: '`auto s` her turda elemanın tam bir kopyasını oluşturur (`std::string` veya `vector` ise pahalıdır). `const auto& s` ise kopyalama yapmaz, yalnızca orijinal elemana salt okunur bir referansla erişir.',
      },
      {
        question: 'Soru 2: Boş bir vektörde `for (size_t i = 0; i < v.size() - 1; ++i)` neden tehlikelidir?',
        answer: '`v.size()` işaretsiz (`size_t`) türündedir ve 0 olduğunda `0 - 1` negatif `-1` değil, işaretsiz en büyük sayıya (`18446744073709551615`) sarar; döngü geçersiz belleğe ulaşarak çöker.',
      },
    ],
  },
  'cpp-ch3': {
    page1ExtendedTheory: [
      'C dilinde büyük bir veriyi fonksiyona kopyalamadan göndermek için işaretçi (`int *p`) kullanmak ve her seferinde `NULL` mu diye kaygılanmak gerekir. C++ ise çok daha temiz ve güvenli bir kavram sunar: **Referanslar (`int& ref = x;`)**. Referans, var olan bir değişken için oluşturulan kalıcı bir takma addır (alias). Oluşturulduğu anda mutlaka geçerli bir değişkene bağlanmak zorundadır, `NULL` olamaz ve sonradan başka bir değişkene yönlendirilemez.',
      'Bir `std::vector` veya `std::string` nesnesini fonksiyona `void yaz(std::vector<int> v)` diye değerle gönderirsen milyonlarca eleman RAM’de baştan sona kopyalanır. Bunun yerine `void yaz(const std::vector<int>& v)` yazdığında **kopyalama sıfır olur** (hem ışık hızında çalışır hem de `const` sayesinde fonksiyonun orijinal veriyi kazara değiştirmesi derleyici tarafından engellenir!).',
      'C++ ayrıca **Fonksiyon Aşırı Yükleme (Function Overloading)** özelliğine sahiptir: Aynı işi farklı veri tipleriyle yapan fonksiyonlara (`topla(int a, int b)` ve `topla(double a, double b)`) aynı ismi verebilirsin; derleyici gönderdiğin argümanlara göre hangisini çağıracağını otomatik seçer. Ayrıca sağdaki parametrelere varsayılan değer (`double kdvHesapla(double fiyat, double oran = 0.20)`) atayabilirsin.',
      'Modern C++’ta kısa tek seferlik işlemleri (`sort` sıralama kuralı gibi) ayrı bir fonksiyon açmadan satır içinde yazmak için **Lambda İfadeleri** (`[](int a, int b){ return a > b; }`) çok yaygın kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Küçük Değerler vs Büyük Nesneler Kuralı: `int`, `double`, `bool` gibi 4–8 baytlık küçük ilkel tipleri `const int&` ile göndermek gereksizdir; doğrudan değerle (`int x`) göndermek CPU yazmaçlarında daha hızlıdır. `std::string` (salt okuma için C++17 `std::string_view`), `std::vector` ve sınıflar ise daima `const T&` ile gönderilir.',
      'Geri Dönüş Değeri Optimizasyonu (RVO): Fonksiyon içinde yeni oluşturduğun büyük bir `std::vector` nesnesini `return sonuc;` diyerek döndürmekten korkma; modern C++ derleyicileri kopyalama yapmadan doğrudan hedef bellekte inşa eder (NRVO/Move Semantics).',
    ],
    page2ReferenceRows: [
      {
        item: 'Salt Okunur Referans (const T&)',
        syntaxOrRule: 'void analiz(const std::vector<int>& v);',
        runtimeBehavior: 'Kopyalama yapmadan nesneye erişir ve fonksiyon içinde değiştirilmesini yasaklar.',
        engineeringNote: 'Büyük nesneler için varsayılan parametre geçirme standardıdır.',
      },
      {
        item: 'Değiştiren Referans (T&)',
        syntaxOrRule: 'void ikiyeKatla(int& sayi) { sayi *= 2; }',
        runtimeBehavior: 'Çağıran taraftaki gerçek değişkeni işaretçi sözdizimi olmadan doğrudan günceller.',
        engineeringNote: 'C’deki `void f(int *p)` ihtiyacının çoğunu daha güvenli biçimde karşılar.',
      },
      {
        item: 'Function Overloading & Default Parametre',
        syntaxOrRule: 'int kare(int x); double kare(double x);',
        runtimeBehavior: 'Aynı fonksiyon adını farklı parametre imzalarıyla derleme zamanında ayırt eder.',
        engineeringNote: 'Varsayılan değerler yalnızca en sağdaki parametrelere verilebilir.',
      },
      {
        item: 'Lambda İfadesi (C++11+)',
        syntaxOrRule: 'auto ciftMi = [](int x) { return x % 2 == 0; };',
        runtimeBehavior: 'İsimsiz satır içi fonksiyon nesnesi üretir; `[degisken]` ile dış kapsamı yakalayabilir.',
        engineeringNote: 'STL algoritmaları (`std::sort`, `std::count_if`) ile mükemmel uyum sağlar.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Fonksiyon içinde üretilen yerel bir değişkenin referansını (`int& f() { int x = 5; return x; }`) asla döndürme!',
      'Aşırı yüklenmiş iki fonksiyon yalnızca dönüş tipiyle (`int f()` vs `double f()`) farklıysa derleyici ayırt edemez ve hata verir.',
      'Salt okunur `std::string` parametrelerinde C++17 ile gelen `std::string_view` kopyasız hız sağlar.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Aşırı Yükleme, Lambda ve const Referans İstatistik Aracı',
    page3RealWorldScenarioBody: [
      'Hem tam sayı hem ondalık sayı listeleri üzerinde çalışan aşırı yüklenmiş (overloaded) fonksiyonları ve bir lambda filtresini bir arada görelim.',
    ],
    page3SecondaryCodeTitle: 'Overloading, const T& ve Lambda Kullanımı',
    page3SecondaryCode: `#include <algorithm>
#include <iostream>
#include <vector>

void yazdir(int deger) { std::cout << "Tamsayi: " << deger << "\\n"; }
void yazdir(double deger) { std::cout << "Ondalik: " << deger << "\\n"; }

int esikUstuSay(const std::vector<int>& puanlar, int esik = 80) {
    return static_cast<int>(std::count_if(puanlar.begin(), puanlar.end(),
        [esik](int p) { return p >= esik; }));
}

int main() {
    std::vector<int> notlar{72, 85, 91, 64, 88};
    yazdir(esikUstuSay(notlar));
    yazdir(92.5);
    return 0;
}`,
    page3SecondaryOutput: `Tamsayi: 3
Ondalik: 92.5`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: C++’ta Referans (`int&`) ile İşaretçi (`int*`) arasındaki en önemli 3 fark nedir?',
        answer: '(1) Referans `NULL` olamaz, mutlaka geçerli bir nesneye bağlanarak başlatılmalıdır; işaretçi `nullptr` olabilir. (2) Referans bir kez bağlandıktan sonra başka değişkene yönlendirilemez; işaretçi değiştirilebilir. (3) Referans kullanırken `*` veya `->` gerekmez, normal değişken gibi kullanılır.',
      },
      {
        question: 'Soru 2: Fonksiyonda parametre olarak `std::vector<int> v` yerine `const std::vector<int>& v` yazmak ne kazandırır?',
        answer: 'Vektörün tüm elemanlarının bellekte baştan kopyalanmasını önler (O(N) kopya yerine O(1) geçiş) ve `const` anahtar kelimesi sayesinde fonksiyonun orijinal listeyi yanlışlıkla bozmasını derleyici engeller.',
      },
    ],
  },
  'cpp-ch4': {
    page1ExtendedTheory: [
      'Nesne Yönelimli Programlama (OOP), karmaşık yazılımları gerçek dünyadaki nesnelere benzer modüller halinde modellemeyi sağlar. Bir `class` (sınıf) veri alanlarını (örneğin `bakiye`, `kenar`) ve o verileri yöneten kuralları/metotları tek bir çatı altında toplar. C++’ta `class` üyeleri varsayılan olarak **`private` (gizli)** iken `struct` üyeleri varsayılan olarak `public`’tir. `private` alanları koruma ilkesine **Kapsülleme (Encapsulation)** denir; örneğin bir hesabın bakiyesini doğrudan `-5000` yapmayı yasaklayıp yalnızca kontrollü `paraCek()` metoduna izin verirsin.',
      'Nesne doğduğu anda güvenli ilk değerlerini alması için **Kurucu (Constructor)** metot çalışır. Modern C++’ta kurucu gövdesinin içinde atama yapmak yerine **Üye Başlatma Listesi (Member Initializer List)**: `explicit Kare(double k) : kenar(k) {}` kullanılır. Tek parametreli kurucuların başına `explicit` koymak istem dışı otomatik tür dönüşümlerini engeller. Nesnenin verilerini değiştirmeyen okuma metotları sonuna `const` alır (`double alan() const`).',
      '**Kalıtım (Inheritance)** ortak özellikleri bir üst (taban) sınıfta toplayıp alt sınıfların `class Kare : public Sekil` diyerek devralmasını sağlar. Üst sınıfta `virtual` olarak işaretlenen ve alt sınıflarda `override` ile ezilen metotlar sayesinde **Çok Biçimlilik (Polymorphism)** elde edilir: elinde bir `Sekil*` listesi varken her şekle `s->alan()` dediğinde kare için kare alanı, daire için daire alanı doğru biçimde hesaplanır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Neden `virtual ~Sekil() = default;` Zorunludur?: Bir üst sınıf işaretçisi üzerinden (`Sekil *s = new Kare(5);`) `delete s;` yapıldığında, eğer üst sınıfın yıkıcısı `virtual` değilse C++ yalnızca `Sekil` kısmını yok eder, `Kare` sınıfının özel kaynaklarını temizlemez ve sızıntı doğar!',
      'Soyut Sınıflar (`= 0`): Bir metodu `virtual double alan() const = 0;` yaptığında o sınıf soyut (abstract / pure virtual) hale gelir. Kimse doğrudan "Şekil" nesnesi oluşturamaz; her alt sınıf (Kare, Daire) kendi `alan()` hesabını mutlaka yazmak zorundadır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Kapsülleme & Kurucu Başlatma Listesi',
        syntaxOrRule: 'explicit Kare(double k) : kenar(k) {}',
        runtimeBehavior: 'Veriyi `private` tutar, kurucu aşamasında ekstra varsayılan kurma maliyetini sıfırlar.',
        engineeringNote: '`explicit` kelimesi gizli dönüşüm hatalarını (`Kare k = 5.0;`) engeller.',
      },
      {
        item: 'const Üye Metotlar',
        syntaxOrRule: 'double alan() const override;',
        runtimeBehavior: 'Metodun sınıfın üye değişkenlerini değiştirmeyeceğini garanti eder.',
        engineeringNote: '`const Sekil&` referansı üzerinden yalnızca `const` işaretli metotlar çağrılabilir.',
      },
      {
        item: 'Sanal Metot ve Sanal Yıkıcı',
        syntaxOrRule: 'virtual double alan() const = 0; virtual ~Sekil() = default;',
        runtimeBehavior: 'vtable (sanal tablo) üzerinden çalışma zamanında gerçek alt sınıf metodunu seçer.',
        engineeringNote: 'Alt sınıfta mutlaka `override` yaz ki imzada ufak bir fark olursa derleyici yakalasın.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Kalıtım alınacak her temel sınıfta yıkıcıyı mutlaka `virtual ~Sinif() = default;` yap.',
      'Alt sınıfta metot ezerken `override` ekle; dönüş türü veya `const` unutulursa hemen yakalanır.',
      'Kurucu içinde karmaşık mantık kurmadan önce gelen değerleri (örneğin `kenar > 0`) kontrol et.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Soyut Ödeme/Şekil Arayüzü ile Polimorfik Hesaplama',
    page3RealWorldScenarioBody: [
      'Üst sınıf `Sekil` üzerinden hem `Kare` hem `Dikdortgen` nesnelerini tek bir `std::vector<std::unique_ptr<Sekil>>` listesinde toplayıp her birinin alanını otomatik çağıran tam bir OOP mimarisi kuralım.',
    ],
    page3SecondaryCodeTitle: 'Kalıtım, Polimorfizm ve Sanal Yıkıcı Örneği',
    page3SecondaryCode: `#include <iostream>
#include <memory>
#include <vector>

class Sekil {
  public:
    virtual double alan() const = 0;
    virtual ~Sekil() = default;
};

class Kare : public Sekil {
    double k;
  public:
    explicit Kare(double kenar) : k(kenar) {}
    double alan() const override { return k * k; }
};

class Dikdortgen : public Sekil {
    double en, boy;
  public:
    Dikdortgen(double e, double b) : en(e), boy(b) {}
    double alan() const override { return en * boy; }
};

int main() {
    std::vector<std::unique_ptr<Sekil>> sekiller;
    sekiller.push_back(std::make_unique<Kare>(5.0));
    sekiller.push_back(std::make_unique<Dikdortgen>(4.0, 6.0));
    for (const auto& s : sekiller) std::cout << "Alan: " << s->alan() << "\\n";
}`,
    page3SecondaryOutput: `Alan: 25
Alan: 24`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `virtual` olmayan bir metodu alt sınıfta tekrar yazarsak ne olur?',
        answer: 'Polimorfizm çalışmaz (statik bağlama olur). Elinde `Sekil* s = new Kare(5);` varken `s->alan()` çağrılırsa `Kare`’nin değil `Sekil`’in metodu çalışır. Dinamik polimorfizm için üst sınıfta `virtual`, alt sınıfta `override` şarttır.',
      },
      {
        question: 'Soru 2: Kurucu içinde `this->kenar = k;` yazmak ile `: kenar(k)` başlatma listesi arasındaki fark nedir?',
        answer: 'Gövde içinde atama yaptığında üye önce varsayılan değerle kurulur sonra üstüne yazılır (`const` veya referans üyeler ise gövdede hiç atanamaz!). Başlatma listesi üyeyi doğrudan hedef değerle tek adımda inşa eder.',
      },
    ],
  },
  'cpp-ch5': {
    page1ExtendedTheory: [
      'Modern C++ yazarken kendi bağlı listenizi veya sıralama algoritmanızı her projede sıfırdan yazmazsınız; çünkü C++’ın kalbinde **STL (Standart Şablon Kütüphanesi)** yer alır. STL son derece optimize edilmiş, şablonlarla (templates) her veri tipine uyan 3 ana bileşen sunar: **Konteynerler** (veriyi tutan kaplar: `std::vector`, `std::unordered_map`, `std::set`), **İteratörler** (kap içinde gezen işaretçiler: `.begin()`, `.end()`) ve **Algoritmalar** (`std::sort`, `std::find`, `std::accumulate`).',
      '`std::vector<int>` elemanları tıpkı C dizisi gibi bellekte yan yana tuttuğu için O(1) indeks erişimi ve yüksek önbellek hızı sunar; kapasite dolduğunda kendisi 2 kat büyür. Anahtar-değer eşleşmeleri için ortalama O(1) arama sunan `std::unordered_map` veya sıralı anahtar için `std::map` (O(log n)) kullanılır.',
      'Bellek yönetimi tarafında ise C++’ın en büyük icadı **RAII (Resource Acquisition Is Initialization)** ilkesidir: "Bir kaynağı (RAM belleği, açık dosya veya ağ kilidini) nesnenin kurucusunda al, yıkıcısında otomatik geri ver." Bu ilke sayesinde ham `new` ve `delete` komutlarına neredeyse hiç ihtiyaç duyulmaz. Yalnızca tek sahibi olan bellek için `std::unique_ptr`, birden çok nesnenin ortak sahip olduğu bellek için `std::shared_ptr` kullanılır; fonksiyon bittiğinde veya hata fırlatıldığında bile bellek %100 güvenle temizlenir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`std::unique_ptr` Sıfır Ek Maliyet: `std::unique_ptr<T>` ham bir `T*` işaretçisiyle birebir aynı bellek boyutundadır ve çalışma anında ekstra yavaşlık yaratmaz; tek yaptığı kapsam bitiminde `delete` çağırmayı garanti etmektir. Kopyalanamaz, yalnızca `std::move` ile sahipliği devredilebilir.',
      'Kapasite Rezervasyonu (`reserve`): Eğer bir `std::vector` içine 100.000 eleman ekleneceğini biliyorsan baştan `v.reserve(100000);` yazmak ara belleğin defalarca büyütülüp kopyalanmasını engeller.',
    ],
    page2ReferenceRows: [
      {
        item: 'std::vector & reserve',
        syntaxOrRule: 'std::vector<int> v; v.reserve(100); v.push_back(x);',
        runtimeBehavior: 'Ardışık dinamik dizi yönetir; kapsam dışına çıkınca elemanları otomatik yok eder.',
        engineeringNote: 'Sondan ekleme ve indeksle okuma en hızlı işlemdir; ortadan ekleme O(N) sürer.',
      },
      {
        item: 'std::unordered_map',
        syntaxOrRule: 'std::unordered_map<std::string, int> puan;',
        runtimeBehavior: 'Hash tablosuyla anahtar üzerinden ortalama O(1) hızında arama ve güncelleme yapar.',
        engineeringNote: 'Anahtar yoksa otomatik 0 oluşturmamak için `map[k]` yerine `map.find(k)` veya `map.contains(k)` (C++20) kullan.',
      },
      {
        item: 'STL Algoritmaları (<algorithm>)',
        syntaxOrRule: 'std::sort(v.begin(), v.end()); · std::binary_search(...)',
        runtimeBehavior: 'Introsort (O(n log n)) gibi endüstriyel sınıf optimize algoritmaları tek satırda çalıştırır.',
        engineeringNote: 'Sıralamayı tersine çevirmek için sonuna `std::greater<>()` eklenebilir.',
      },
      {
        item: 'RAII & std::unique_ptr (<memory>)',
        syntaxOrRule: 'auto ptr = std::make_unique<Sinif>(arg);',
        runtimeBehavior: 'Sahiplik kapsamdan çıkınca (hata fırlatılsa bile) belleği otomatik olarak `delete` eder.',
        engineeringNote: 'Modern C++ rehberlerine göre uygulama kodunda ham `new`/`delete` yazılmamalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`std::unordered_map` içinde yalnızca okuma yaparken `m["olmayan"]` yazmak tabloya yeni boş bir kayıt ekler! Okumada `m.find()` veya `.at()` kullan.',
      '`unique_ptr` başka bir yere aktarılacaksa kopyalanamaz, `std::move(ptr)` kullanılmalıdır.',
      '`std::sort` uyguladıktan sonra sıralı listede hızlı arama için `std::lower_bound` veya `std::binary_search` kullanabilirsin.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: unordered_map Frekans Sayacı ve RAII Dosya/Sıralama',
    page3RealWorldScenarioBody: [
      'Verilen ders/etiket listesindeki tekrar sayısını `std::unordered_map` ile sayıp ardından bir `std::vector` içine alarak `std::sort` ile en yüksekten en düşüğe sıralayan temiz bir STL çözümü görelim.',
    ],
    page3SecondaryCodeTitle: 'unordered_map + vector + Lambda ile STL Sıralama',
    page3SecondaryCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<std::string> kayitlar{"C++", "SQL", "C++", "Python", "C++", "SQL"};
    std::unordered_map<std::string, int> sayac;
    for (const auto& k : kayitlar) sayac[k]++;

    std::vector<std::pair<std::string, int>> sirali(sayac.begin(), sayac.end());
    std::sort(sirali.begin(), sirali.end(), [](const auto& a, const auto& b) {
        return a.second > b.second;
    });

    for (const auto& [ad, adet] : sirali) {
        std::cout << ad << ": " << adet << " kez\\n";
    }
}`,
    page3SecondaryOutput: `C++: 3 kez
SQL: 2 kez
Python: 1 kez`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: RAII ne anlama gelir ve `new` / `delete` kullanmaktan neden üstündür?',
        answer: 'RAII (Resource Acquisition Is Initialization), kaynağın yaşam döngüsünü bir nesneye bağlamak demektir. Manuel `delete` yazdığında aradaki bir `if (...) return;` veya fırlatılan bir exception `delete` satırını atlayıp bellek sızıntısına yol açar. RAII nesnesi (`unique_ptr`, `vector`, `ifstream`) ise hangi yoldan çıkılırsa çıkılsın yıkıcısını kesinlikle çalıştırır.',
      },
      {
        question: 'Soru 2: `std::map` ile `std::unordered_map` arasında ne zaman hangisini seçersin?',
        answer: 'Anahtarların sıralı tutulması (örneğin aralık sorguları `lower_bound`) gerekiyorsa kırmızı-siyah ağaç tabanlı `std::map` (O(log n)) seçilir. Sıralama önemli değilse, en hızlı ekleme/arama (ortalama O(1)) için hash tabanlı `std::unordered_map` seçilir.',
      },
    ],
  },
};
