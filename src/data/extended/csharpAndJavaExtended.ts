import type { ExtendedChapterContent } from './types';

export const CSHARP_AND_JAVA_EXTENDED: Record<string, ExtendedChapterContent> = {
  'csharp-ch1': {
    page1ExtendedTheory: [
      'C#, Microsoft tarafından .NET platformu için geliştirilmiş modern, güçlü tipli ve hem masaüstü/oyun (Unity) hem de yüksek trafikli kurumsal Web API (ASP.NET Core) geliştirmelerinde lider dillerden biridir. C# kodunu çalıştırdığında kaynak kod önce ortak ara dile (IL), çalışma anında ise JIT derleyici tarafından doğrudan hedef işlemcinin makine komutlarına çevrilir.',
      'C# öğrenirken en temel ayrım **Değer Türleri (Value Types)** ile **Referans Türleri (Reference Types)** arasındaki farktır. `int`, `double`, `decimal`, `bool`, `char` ve `struct` değer türleridir: Hızlı Stack belleğinde tutulurlar ve bir değişkenden diğerine atandığında değerin tam bir kopyası çıkar (`int b = a;` dedikten sonra `b` değişse de `a` aynı kalır). Buna karşılık `class`, `string`, diziler (`int[]`) ve listeler referans türleridir: Gerçek veri Heap alanında durur ve Garbage Collector (Çöp Toplayıcı) tarafından işi bitince temizlenir; değişkenler ise bu ortak veriye bakan birer adrestir.',
      'Para, KDV, muhasebe veya kur hesaplaması yaparken çok kritik bir C# kuralı vardır: Asla `double` veya `float` kullanma! Çünkü `double` ikili tabanda çalışır ve `0.1 + 0.2` işlemini `0.30000000000000004` bulur. Bunun yerine 10’luk tabanda tam hassasiyet sağlayan **`decimal`** (`19.95m` — sonuna `m` konur) kullanılır.',
      'Modern C# ayrıca **`NullReferenceException` ("nesne başvurusu bir nesnenin örneğine ayarlanmadı")** hatasını daha kodu yazarken engellemek için Nullable Reference Types özelliğini açar: Normal `string ad` asla boş kalamaz; gerçekten boş gelebilecek bir veri varsa `string? ad = null;` diye açıkça `?` ile işaretlersin. Kullanıcıdan gelen metni sayıya çevirirken ise asla çökme riskli `int.Parse` yazma; bunun yerine `if (int.TryParse(girdi, out int sayi))` kalıbını kullan.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Stack vs Heap ve String Değişmezliği (Immutability): `string` bir referans türü olmasına rağmen değişmezdir (immutable). Bir `string` üzerinde her değişiklik yaptığında (`s = s + "a";`) bellekte eski metin kalır, yeni bir metin oluşturulur. Bu yüzden döngü içinde metin birleştirirken `StringBuilder` kullanmak bellek yükünü dramatik biçimde azaltır.',
      'Boxing ve Unboxing Maliyeti: Bir `int` değer türünü `object` türüne atamak onu Heap’te bir kutuya sarmalar (Boxing). Jenerik yapılar (`List<int>`) sayesinde modern C#’ta bu maliyetten tamamen kurtuluruz.',
    ],
    page2ReferenceRows: [
      {
        item: 'Değer vs Referans Türleri',
        syntaxOrRule: 'int, double, decimal, struct (Değer) · class, string, List<T> (Referans)',
        runtimeBehavior: 'Değer türleri kopyalanırken bağımsız kalır; referans türleri aynı Heap nesnesini paylaşır.',
        engineeringNote: 'Küçük değişmez veri paketleri için `readonly struct` performans avantajı sağlar.',
      },
      {
        item: 'decimal Finansal Tipi',
        syntaxOrRule: 'decimal fiyat = 199.90m;',
        runtimeBehavior: '128-bit taban-10 hassasiyetiyle kuruş sapması olmadan toplama/çarpma yapar.',
        engineeringNote: 'Sonuna `m` harfi koymazsan C# sayıyı `double` sanıp derleme hatası verir.',
      },
      {
        item: 'Güvenli Dönüşüm (TryParse)',
        syntaxOrRule: 'if (int.TryParse(girdi, out int yas)) { ... }',
        runtimeBehavior: 'Metin geçerliyse `true` döner ve `yas` değişkenini doldurur; geçersizse program çökmeden `false` döner.',
        engineeringNote: 'Form, konsol ve API girdilerinde `Parse` yerine standart güvenlik kuralıdır.',
      },
      {
        item: 'Nullable & String Interpolation',
        syntaxOrRule: 'string? not = null; Console.WriteLine($"{ad}: {puan:F2}");',
        runtimeBehavior: 'Boş kalabilecek alanları açıkça işaretler ve okunabilir biçimli çıktı üretir.',
        engineeringNote: '`var` yalnızca sağ taraftan tipi net anlaşılan yerel değişkenlerde kullanılmalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Kullanıcı girdilerinde `int.Parse()` veya `Convert.ToInt32()` kullanma; hatalı harfte çökmemesi için `TryParse()` seç.',
      'Parasal tutarlarda daima `decimal` kullan ve bölme işlemlerinde paydanın `0m` olmadığını kontrol et.',
      '`string?` türünde bir değişkene `.Length` ile erişmeden önce `ad?.Length ?? 0` ile null güvenliği sağla.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: TryParse Girdi Koruması ve decimal Sepet Hesabı',
    page3RealWorldScenarioBody: [
      'E-ticaret sepetinde kullanıcıdan gelen adet metnini programı çökertmeden `int.TryParse` ile kontrol edip ardından `decimal` ile kuruş hatası olmadan KDV’li net tutarı hesaplayalım.',
    ],
    page3SecondaryCodeTitle: 'TryParse ve decimal Hassas Hesaplama Örneği',
    page3SecondaryCode: `string adetGirdisi = "4";
string hataliGirdi = "dort";
decimal birimFiyat = 149.95m;

if (int.TryParse(adetGirdisi, out int adet) && adet > 0) {
    decimal toplam = birimFiyat * adet * 1.20m;
    Console.WriteLine($"Toplam (KDV Dahil): {toplam:F2} TL");
}

bool basarili = int.TryParse(hataliGirdi, out int _);
Console.WriteLine($"Hatali girdi sonucu: {basarili}");`,
    page3SecondaryOutput: `Toplam (KDV Dahil): 719.76 TL
Hatali girdi sonucu: False`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `int.Parse("abc")` ile `int.TryParse("abc", out int x)` arasındaki fark nedir?',
        answer: '`int.Parse` geçersiz metin geldiğinde `FormatException` fırlatarak programı yarıda keser (try-catch yoksa çökertir). `int.TryParse` ise istisna fırlatmaz; geriye yalnızca `false` döndürür ve `x`’e `0` atar, böylece performans kaybı ve çökme olmadan akışı yönlendirirsin.',
      },
      {
        question: 'Soru 2: Finansal hesaplarda neden `double` yerine `decimal` seçilmelidir?',
        answer: '`double` ikili (binary) kayan nokta kullanır ve `0.1` gibi 10’luk kesirleri tam temsil edemediği için küçük yuvarlama sapmaları bırakır. `decimal` 10 tabanlıdır ve 28–29 anlamlı basamağa kadar kuruş hatası yapmaz.',
      },
    ],
  },
  'csharp-ch2': {
    page1ExtendedTheory: [
      'C# 8 ve sonrasında gelen modern **Desen Eşleştirme (Pattern Matching)** özellikleri, uzun `if-else if` zincirlerini neredeyse düz Türkçe cümleler kadar okunaklı bir `switch` ifadesine dönüştürür. Örneğin `puan switch { >= 90 => "AA", >= 80 => "BA", _ => "BB" }` yazarken eski `break;` unutma derdi tamamen ortadan kalkar ve derleyici eksik bıraktığın bir durum olup olmadığını uyarır.',
      'Koleksiyon tarafında sabit boyutlu `int[]` dizileri yerine eleman eklendikçe otomatik genişleyen **`List<T>`** ve anahtar üzerinden O(1) hızda arama yapan **`Dictionary<TKey, TValue>`** günlük işlerin %90’ını çözer. Sözlükten veri okurken `sozluk["olmayan"]` yazmak `KeyNotFoundException` fırlatır; bu yüzden güvenli okuma metodu **`TryGetValue(anahtar, out var deger)`** her zaman tercih edilir.',
      'Null değerlerle başa çıkmak için C# harika operatörler sunar: `??` (null coalescing) soldaki değer `null` ise sağdaki varsayılanı alır (`ad ?? "Misafir"`); `?.` (null conditional) ise nesne boşsa hata vermeden `null` döner (`musteri?.Adres?.Sehir`).',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`List<T>` Kapasite Büyümesi ve `StringBuilder`: `List<int>` arka planda bir dizi tutar ve dolduğunda kapasiteyi 2 kat artırır; başlangıç adedi biliniyorsa `new List<int>(1000)` açmak kopyalamayı azaltır. Binlerce satır metin üretirken `StringBuilder` tek bir karakter tamponu üzerinde çalışarak çöp toplayıcı (GC) yükünü yok eder.',
      '`Dictionary` Eşitlik ve Karma (Hash): Anahtarlar için `StringComparer.OrdinalIgnoreCase` verilerek `"Ali"` ve `"ali"` aramalarının büyük/küçük harften etkilenmemesi sağlanabilir.',
    ],
    page2ReferenceRows: [
      {
        item: 'Switch Expression (Desen Eşleştirme)',
        syntaxOrRule: 'string harf = not switch { >= 90 => "AA", >= 50 => "CC", _ => "FF" };',
        runtimeBehavior: 'Aralık ve koşul desenlerini tek satırda değerlendirir ve sonucu doğrudan değişkene atar.',
        engineeringNote: '`_` her zaman kalan tüm durumları yakalayan varsayılan (discard) desenidir.',
      },
      {
        item: 'Dictionary ve TryGetValue',
        syntaxOrRule: 'if (notlar.TryGetValue("Matematik", out int p)) { ... }',
        runtimeBehavior: 'Anahtar varsa O(1) sürede değeri getirir; yoksa istisna fırlatmadan `false` döner.',
        engineeringNote: 'Sayma işlemlerinde `CollectionsMarshal` veya `dict[k] = dict.GetValueOrDefault(k) + 1` çok pratiktir.',
      },
      {
        item: '?? ve ?. Operatörleri',
        syntaxOrRule: 'string sehir = kullanici?.Adres?.Sehir ?? "Belirtilmedi";',
        runtimeBehavior: 'Zincirdeki herhangi bir nesne null ise çökmeden güvenli varsayılan değere düşer.',
        engineeringNote: 'Uzun `if (x != null && x.Adres != null)` bloklarını tek satıra indirir.',
      },
      {
        item: 'StringBuilder',
        syntaxOrRule: 'var sb = new StringBuilder(); sb.AppendLine(...);',
        runtimeBehavior: 'Döngü içinde gereksiz ara `string` nesneleri üretmeden bellek dostu metin birleştirir.',
        engineeringNote: 'Az sayıda (2–3) birleştirmede `$"..."` interpolation yeterlidir; döngülerde `StringBuilder` şarttır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`foreach` döngüsüyle dolaştığın bir `List<T>` içinden aynı anda eleman silmeye (`Remove`) çalışma; çalışma zamanında `InvalidOperationException` alırsın (`RemoveAll` kullan).',
      'Sözlükte `dict[anahtar]` ile okuma yapmadan önce mutlaka `TryGetValue` veya `GetValueOrDefault` tercih et.',
      '`switch` ifadesinde sınır değerlerin (`>= 90`, `>= 80`) büyükten küçüğe ya da kesişmeyen aralıklarla sıralandığından emin ol.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Güvenli Öğrenci Sözlüğü ve Harf Notu Raporu',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte `Dictionary`, `TryGetValue`, `switch expression` ve `StringBuilder` bir arada çalışarak çökmeden toplu bir rapor metni üretir.',
    ],
    page3SecondaryCodeTitle: 'Dictionary + Switch Expression + StringBuilder',
    page3SecondaryCode: `using System.Text;

var puanlar = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase) {
    ["Elif"] = 94, ["Zeynep"] = 81, ["Deniz"] = 47
};

var rapor = new StringBuilder();
foreach (var ogrenci in new[] { "elif", "Zeynep", "Bilinmeyen" }) {
    if (puanlar.TryGetValue(ogrenci, out int p)) {
        string durum = p switch { >= 90 => "AA", >= 80 => "BA", >= 50 => "CC", _ => "FF" };
        rapor.AppendLine($"{ogrenci}: {p} ({durum})");
    } else {
        rapor.AppendLine($"{ogrenci}: Kayit bulunamadi");
    }
}
Console.Write(rapor.ToString());`,
    page3SecondaryOutput: `elif: 94 (AA)
Zeynep: 81 (BA)
Bilinmeyen: Kayit bulunamadi`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `foreach` döngüsü içinde listeden eleman silinirse ne olur ve doğrusu nedir?',
        answer: 'Liste yapısı döngü sırasında değiştiği için `Collection was modified` hatası (`InvalidOperationException`) fırlatılır. Doğrusu `liste.RemoveAll(x => x < 50)` kullanmak veya tersten `for (int i = liste.Count - 1; i >= 0; i--)` döngüsüyle silmektir.',
      },
    ],
  },
  'csharp-ch3': {
    page1ExtendedTheory: [
      'C#’ta Nesne Yönelimli Programlama (OOP) veriyi doğrudan dünyaya açmak yerine **Özellikler (Properties: `get; private set;` veya `init;`)** üzerinden koruyarak kurulur. Böylece bir sınıfın alanı dışarıdan okunabilir ama yalnızca sınıfın kendi doğrulama metotları içinden değiştirilebilir. Ayrıca bir sınıf C#’ta yalnızca tek bir üst sınıftan kalıtım (`: Urun`) alabilir ama birden fazla sözleşme olan arayüzü (`: ILoglanabilir, IIndirimUygulanabilir`) aynı anda uygulayabilir.',
      'Modern C# (`C++9` ve sonrası) ile birlikte gelen **`record`** yapısı veri taşıma (DTO) sınıflarında devrim yapmıştır. `public record Ogrenci(string Ad, double Ortalama);` yazdığında derleyici senin yerine kurucuyu, salt okunur (`init`) özellikleri, okunabilir `ToString()` çıktısını ve en önemlisi **Değer Eşitliğini (Value Equality)** otomatik üretir. İki ayrı `new Ogrenci("Elif", 3.8)` nesnesi `==` ile karşılaştırıldığında içerikleri aynı olduğu için `true` döner (normal `class` olsaydı adresleri farklı olduğundan `false` dönerdi!).',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Kopyalayarak Güncelleme (`with` İfadesi): Değişmez (immutable) bir `record` nesnesinin tek bir alanını değiştirip yeni bir kopya üretmek istediğinde `var guncel = ogr with { Ortalama = 3.95 };` yazarsın; orijinal nesne hiç bozulmaz.',
      'Arayüzlerin Test Edilebilirlik Rolü: `interface IBildirimGonderici` tanımladığında gerçek uygulamada e-posta atan sınıfı, birim testlerinde ise sahte (mock) bellek sınıfını hiç kod değiştirmeden takabilirsin.',
    ],
    page2ReferenceRows: [
      {
        item: 'Kapsüllü Özellikler (Properties)',
        syntaxOrRule: 'public decimal Bakiye { get; private set; }',
        runtimeBehavior: 'Alanı dışarıdan okumaya açar ama doğrudan değiştirilmesini sınıf içine sınırlar.',
        engineeringNote: '`init` yalnızca nesne ilk oluşturulurken (`new Sinif { Ad = "..." }`) atanmaya izin verir.',
      },
      {
        item: 'record Türü ve with Kopyası',
        syntaxOrRule: 'public record Urun(int Id, decimal Fiyat); var u2 = u1 with { Fiyat = 90m };',
        runtimeBehavior: 'Değer bazlı `Equals`/`==` kıyaslaması ve değişmez veri taşıma modeli sağlar.',
        engineeringNote: 'DTO ve API yanıt modelleri için geleneksel `class` yerine modern C# standardıdır.',
      },
      {
        item: 'Arayüz (interface)',
        syntaxOrRule: 'public interface IOdeme { bool TahsilEt(decimal tutar); }',
        runtimeBehavior: 'Sınıfın uyması gereken metot sözleşmesini tanımlar; çoklu arayüz uygulamasına izin verir.',
        engineeringNote: 'Adları geleneksel olarak `I` harfiyle başlar (`IRepository`, `ILogger`).',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Aynı içeriğe sahip iki veri nesnesini `==` ile kıyaslayacaksan `class` yerine `record` tanımla.',
      'Kurucu içine giren geçersiz değerleri (`if (tutar <= 0) throw new ArgumentOutOfRangeException(...)`) başlangıçta reddet.',
      'Alt sınıfların bir metodu ezebilmesi için üst sınıfta `virtual`, alt sınıfta `override` anahtar kelimelerini unutma.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Arayüz Sözleşmesi ve Değişmez Record Kopyalama',
    page3RealWorldScenarioBody: [
      'Bir e-ticaret sipariş modelini `record` ile tanımlayıp `with` ifadesiyle indirimli yeni kopyasını oluştururken, indirimi `interface` sözleşmesi üzerinden nasıl uyguladığımızı görelim.',
    ],
    page3SecondaryCodeTitle: 'Interface ve Record with Kullanımı',
    page3SecondaryCode: `public record Siparis(string Kod, decimal Tutar);
public interface IIndirim { Siparis Uygula(Siparis s); }

public class YuzdeOnIndirim : IIndirim {
    public Siparis Uygula(Siparis s) => s with { Tutar = s.Tutar * 0.90m };
}

var ilk = new Siparis("SP-101", 500m);
IIndirim kampanya = new YuzdeOnIndirim();
var son = kampanya.Uygula(ilk);
Console.WriteLine($"{ilk.Tutar} -> {son.Tutar}");`,
    page3SecondaryOutput: `500 -> 450.00`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: C#’ta `record` ile `class` arasındaki en büyük fark nedir?',
        answer: '`class` referans eşitliği kullanır (içerikleri aynı iki ayrı `new` nesnesi `==` ile `false` döner) ve varsayılan olarak değiştirilebilirdir. `record` ise değer eşitliği kullanır (içerikleri aynıysa `==` `true` döner), değişmez (`init`) yapıyı ve `with` ile kopyalamayı yerleşik destekler.',
      },
    ],
  },
  'csharp-ch4': {
    page1ExtendedTheory: [
      '**LINQ (Language Integrated Query)** C# dilinin en sevilen güçlerinden biridir. Normalde bir listeden 25’in üzerindeki sayıları seçip sıralayıp ortalamasını almak için iç içe `for` ve `if` döngüleri yazman gerekirken, LINQ ile veriye **ne yapmak istediğini** neredeyse SQL okur gibi yazarsın: `olcumler.Where(x => x >= 25).OrderByDescending(x => x).ToList()`.',
      'Çok kritik bir LINQ detayı **Gecikmeli Çalışmadır (Deferred Execution)**: Sen `.Where(...)` ve `.Select(...)` yazdığında sorgu henüz çalışmaz; yalnızca bir tarif hazırlanır. Gerçek hesaplama veriye ihtiyacın olduğu anda (`foreach`, `.ToList()`, `.Average()`, `.Count()` çağrıldığında) yürütülür.',
      'Modern web ve masaüstü uygulamalarında bir veritabanı sorgusu veya ağ API isteği 500 milisaniye sürebilir. Eğer bu beklemeyi senkron yaparsan kullanıcının ekranı donar veya sunucu diğer kullanıcılara cevap veremez. **`async` ve `await`** ise bekleme süresince iş parçacığını (thread) serbest bırakır, cevap geldiğinde kaldığı satırdan devam eder. Dosya ve veritabanı bağlantıları ise iş biter bitmez otomatik kapanması için `using` bloğunda açılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`.Result` veya `.Wait()` Kilitleme (Deadlock) Tuzağı: Asenkron bir metottan sonuç almak için asla `.Result` yazma; iş parçacığını kilitler (deadlock). Her zaman `await` ile yukarıdan aşağıya `async Task<T>` zincirini koru.',
      'LINQ Performansı: Bir koleksiyonda yalnızca "hiç eleman var mı?" diye bakacaksan `.Count() > 0` yerine `.Any()` kullan; çünkü `Any()` ilk elemanı bulduğu anda durur, `Count()` tüm listeyi sayabilir.',
    ],
    page2ReferenceRows: [
      {
        item: 'LINQ Filtreleme & Dönüştürme',
        syntaxOrRule: 'liste.Where(x => x.Aktif).Select(x => x.Ad).ToList()',
        runtimeBehavior: 'Gecikmeli (deferred) zincir kurar; `ToList()` veya toplulaştırma çağrıldığında tek geçişte işler.',
        engineeringNote: 'Aynı LINQ sorgusunun üzerinde iki kez `foreach` dönersen sorgu iki kez çalışır; gerekirse `.ToList()` ile sabitle.',
      },
      {
        item: 'Tek Eleman Seçiciler',
        syntaxOrRule: 'FirstOrDefault(x => x.Id == id) · Any(...) · SingleOrDefault(...)',
        runtimeBehavior: '`FirstOrDefault` eşleşen ilk elemanı (yoksa null) döner; `Any` en az bir eşleşme var mı kontrol eder.',
        engineeringNote: 'Bulamayınca çökmemek için `First()` yerine `FirstOrDefault()` ve null kontrolü kullan.',
      },
      {
        item: 'async / await Modeli',
        syntaxOrRule: 'public async Task<string> VeriCekAsync(CancellationToken ct)',
        runtimeBehavior: 'G/Ç beklenirken iş parçacığını serbest bırakır ve paralel isteklere hizmet verir.',
        engineeringNote: 'İki bağımsız görev aynı anda bekleyecekse `await Task.WhenAll(t1, t2)` süreyi yarıya indirir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Boş bir listede `.Average()` veya `.Max()` çağırmak istisna fırlatır; öncesinde `if (liste.Any())` kontrolü yap.',
      '`async void` yalnızca UI olay yöneticilerinde (button click) kullanılır; diğer tüm metotlar `async Task` dönmelidir.',
      'Dosya/bağlantı nesnelerini daima `await using` veya `using` ile aç.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Asenkron Veri Toplama ve LINQ Raporu',
    page3RealWorldScenarioBody: [
      'Bağımsız iki kaynaktan veriyi `Task.WhenAll` ile eşzamanlı bekleyip ardından LINQ ile eşik üstü kayıtları sıralayan temiz bir akış görelim.',
    ],
    page3SecondaryCodeTitle: 'LINQ Zinciri ve Asenkron Task.WhenAll Örneği',
    page3SecondaryCode: `async Task<int[]> VeriAlAsync(int baslangic) {
    await Task.Delay(10);
    return new[] { baslangic, baslangic + 15, baslangic + 30 };
}

var sonuclar = await Task.WhenAll(VeriAlAsync(10), VeriAlAsync(20));
var yuksekler = sonuclar.SelectMany(x => x)
                        .Where(x => x >= 25)
                        .OrderByDescending(x => x)
                        .ToList();

Console.WriteLine("Yuksek degerler: " + string.Join(", ", yuksekler));`,
    page3SecondaryOutput: `Yuksek degerler: 50, 40, 35, 25`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: LINQ’te `First()` ile `FirstOrDefault()` ve `SingleOrDefault()` arasındaki fark nedir?',
        answer: '`First()` eleman yoksa hata fırlatır; `FirstOrDefault()` yoksa `null` (veya `0`) döner. `SingleOrDefault()` ise koleksiyonda birden fazla eşleşen eleman varsa yine hata fırlatır; yani tam olarak 0 veya 1 kayıt beklediğin ID sorgularında kullanılır.',
      },
    ],
  },
  'csharp-ch5': {
    page1ExtendedTheory: [
      'Küçük bir uygulamada bir servis doğrudan `new SqlVeritabani()` oluşturabilir. Ancak proje büyüdüğünde bu sıkı bağlılık büyük bir soruna dönüşür: Veritabanını test etmek istediğinde gerçek SQL sunucusu olmadan test çalıştıramazsın! **Bağımlılık Enjeksiyonu (Dependency Injection - DI)** bu sorunu şu basit kuralla çözer: "Bir sınıf ihtiyacı olan araçları kendi içinde `new` ile üretmez; kurucu parametresi üzerinden bir arayüz (`interface`) olarak dışarıdan alır."',
      'ASP.NET Core içindeki DI konteyneri üç yaşam ömrü sunar: **`AddTransient`** her istendiğinde yeni nesne üretir; **`AddScoped`** her HTTP web isteği boyunca tek nesne paylaşır (veritabanı `DbContext` için standarttır); **`AddSingleton`** uygulama kapanana kadar tek bir nesneyi tüm sistemde paylaşır.',
      'Kaliteli mühendisliğin garantisi ise **Birim Testleridir (xUnit / NUnit)**. Her iş kuralını **AAA (Arrange - Act - Assert)** düzeninde test ederiz: (1) Hazırla: sahte (`Mock`) bağımlılık ve girdi verisi kur. (2) Çalıştır: hedef metodu çağır. (3) Doğrula: `Assert.Equal` ile beklenen çıktıyı kontrol et. SOLID ilkelerinin başında gelen Tek Sorumluluk İlkesi (SRP) ise her sınıfın yalnızca tek bir değişim nedeni olmasını sağlar.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Captive Dependency (Esir Bağımlılık) Hatası: Uzun ömürlü bir `Singleton` servisin içine kısa ömürlü bir `Scoped` servis (`DbContext` gibi) enjekte edersen, o veritabanı bağlantısı hiç kapanmaz ve hata doğurur!',
      'Theory vs Fact (xUnit): Sabit tek senaryolu testler `[Fact]`, aynı fonksiyonu farklı sınır değerleriyle (`0, -1, 100`) test eden parametreli testler `[Theory]` + `[InlineData(...)]` ile yazılır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Constructor Injection (DI)',
        syntaxOrRule: 'public class SiparisServisi(IOdeme odeme, ILogger log)',
        runtimeBehavior: 'Sınıflar somut uygulamalara değil soyut arayüzlere bağlanır (Dependency Inversion).',
        engineeringNote: 'Birim testlerinde gerçek banka/mail API’si yerine sahte (Mock) nesne verilmesini sağlar.',
      },
      {
        item: 'DI Yaşam Ömürleri',
        syntaxOrRule: 'AddTransient · AddScoped · AddSingleton',
        runtimeBehavior: 'Nesnenin her çağrıda mı, her HTTP isteğinde mi, yoksa uygulama boyu mu yaşayacağını belirler.',
        engineeringNote: 'EF Core `DbContext` mutlaka `AddScoped` olarak kaydedilir.',
      },
      {
        item: 'xUnit AAA Test Deseni',
        syntaxOrRule: '// Arrange (Hazirla) -> Act (Calistir) -> Assert (Dogrula)',
        runtimeBehavior: 'Kod değişikliği yapıldığında eski özelliklerin bozulmadığını saniyeler içinde doğrular.',
        engineeringNote: 'Sınır durumlar (0, null, negatif) ayrı test edilmelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Aynı `Singleton` sınıfına asla `Scoped` (örneğin veritabanı bağlamı) enjekte etme.',
      'Controller sınıflarının içine iş kuralı veya SQL yazma; hepsini Servis ve Repository katmanlarına ayır.',
      'Bir metodu test etmek zorlaşıyorsa o sınıf çok fazla sorumluluk üstlenmiştir; küçük parçalara böl.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Arayüz Tabanlı DI Servisi ve xUnit Doğrulaması',
    page3RealWorldScenarioBody: [
      'Bir kargo ücret hesaplama servisini `IKargoTarifesi` arayüzüne bağlayarak hem gerçek kullanımda hem birim testinde nasıl kolayca çalıştırabildiğimizi görelim.',
    ],
    page3SecondaryCodeTitle: 'Dependency Injection ve AAA Birim Test Örneği',
    page3SecondaryCode: `public interface IKargoTarife { decimal UcretHesapla(decimal agirlik); }

public class StandartKargo : IKargoTarife {
    public decimal UcretHesapla(decimal agirlik) => agirlik <= 0 ? 0m : 25m + agirlik * 5m;
}

public class KargoServisi(IKargoTarife tarife) {
    public decimal ToplamHesapla(decimal urunFiyat, decimal agirlik)
        => urunFiyat + tarife.UcretHesapla(agirlik);
}

var servis = new KargoServisi(new StandartKargo());
Console.WriteLine($"Toplam: {servis.ToplamHesapla(200m, 3m)} TL");`,
    page3SecondaryOutput: `Toplam: 240 TL`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `AddTransient`, `AddScoped` ve `AddSingleton` arasındaki fark nedir?',
        answer: '`Transient` her talep edildiğinde yepyeni bir örnek üretir. `Scoped` tek bir HTTP isteği süresince aynı örneği kullanır ve istek bitince yok eder (`DbContext` için idealdir). `Singleton` ise uygulama ayağa kalktığında bir kez oluşturulur ve kapanana kadar tüm isteklere aynı örneği verir.',
      },
    ],
  },
  'csharp-ch6': {
    page1ExtendedTheory: [
      'Gerçek kurumsal ASP.NET Core + MS SQL Server projelerinde yalnızca tek bir veri erişim aracına bağlı kalmak performans veya geliştirme hızı kaybına yol açabilir. Bu yüzden en iyi pratik **Hibrit Veri Erişim Mimarisidir**: Yeni kayıt ekleme (`INSERT`), güncelleme (`UPDATE`), silme ve tablo şema sürümleme (Code-First Migrations) işleri için **Entity Framework Core (EF Core)** kullanılır; karmaşık raporlama, çoklu `JOIN` ve yüksek hacimli okuma sorgularında ise ham SQL hızı sunan mikro-ORM **Dapper** (`await connection.QueryAsync<Dto>(sql, param)`) seçilir.',
      'İkinci kritik katman ise **DTO (Data Transfer Object)** ve eşleme katmanıdır. Veritabanı tablosunu temsil eden `Product` sınıfını doğrudan API’den dışarı vermek hem fazla alan açar hem de güvenlik açığına (Over-posting) yol açar. Bunun yerine istemciden `CreateProductDto` alıp **AutoMapper** (`CreateMap<CreateProductDto, Product>()`) ile otomatik dönüştürürüz.',
      'Üçüncü katman olan **FluentValidation** ise Controller içine karmaşık `if` blokları yazmak yerine tüm doğrulama kurallarını (`RuleFor(x => x.Price).GreaterThan(0)`) okunaklı `AbstractValidator<T>` sınıflarında toplar. `Program.cs` içinde tek satır kayıtlarla tüm hatlar otomatik çalışır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'EF Core `AsNoTracking()`: Yalnızca okuma yapacağın EF Core sorgularına `.AsNoTracking()` eklemek nesne değişim takibini (Change Tracker) kapatarak RAM tüketimini ve CPU süresini ciddi biçimde azaltır.',
      'Parametreli Dapper Güvenliği: Dapper’da sorgu yazarken asla `$"WHERE Name = \'{ad}\'"` diye metin birleştirme; `new { Ad = ad }` anonim nesnesiyle `@Ad` parametresi geçirerek %100 SQL Injection koruması sağla.',
    ],
    page2ReferenceRows: [
      {
        item: 'EF Core (Yazma & Migrations)',
        syntaxOrRule: '_db.Products.Add(entity); await _db.SaveChangesAsync();',
        runtimeBehavior: 'Varlık durumunu izler, transaction içinde güvenli kaydetme ve şema sürüm takibi yapar.',
        engineeringNote: 'Salt okuma sorgularında `.AsNoTracking()` performansı artırır.',
      },
      {
        item: 'Dapper (Hızlı Okuma & Rapor)',
        syntaxOrRule: 'await conn.QueryAsync<ProductDto>("SELECT Id, Name FROM Products WHERE Price > @P", new { P = 100 });',
        runtimeBehavior: 'ADO.NET üzerinden doğrudan SQL sonucunu DTO nesnesine sıfıra yakın ek yükle eşler.',
        engineeringNote: 'Sayfalama (`OFFSET / FETCH`) ve analitik raporlar için rakipsiz hız sunar.',
      },
      {
        item: 'AutoMapper Profili',
        syntaxOrRule: 'CreateMap<CreateProductDto, Product>();',
        runtimeBehavior: 'Aynı isimli alanları otomatik eşleyerek yüzlerce satır manuel atama kodunu kaldırır.',
        engineeringNote: 'Projection (`ProjectTo<Dto>`) ile veritabanından sadece gereken sütunları çekebilirsin.',
      },
      {
        item: 'FluentValidation',
        syntaxOrRule: 'RuleFor(x => x.Price).GreaterThan(0).WithMessage("...");',
        runtimeBehavior: 'İş kuralları Controller’a girmeden önce DTO’yu denetler ve standart 400 JSON hatası döner.',
        engineeringNote: 'Kurallar bağımsız sınıflarda olduğu için birim test yazmak son derece kolaydır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Asla veritabanı Entity sınıfını doğrudan `[HttpPost]` parametresi veya API dönüş tipi olarak açma; her zaman DTO kullan.',
      'Dapper sorgularında kullanıcı girdilerini her zaman `@Param` olarak geçir.',
      'FluentValidation kurallarını servis değil ayrı validator sınıflarında tutup `AddValidatorsFromAssemblyContaining` ile kaydet.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: DTO, AutoMapper ve Dapper Hibrit Ürün Akışı',
    page3RealWorldScenarioBody: [
      'Yeni ürün eklemede doğrulama ve AutoMapper eşlemesini, listelemede ise yüksek hızlı Dapper DTO okumasını birleştiren örnek yapıyı inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'AutoMapper Profili ve Dapper Okuma Servisi',
    page3SecondaryCode: `public record ProductSummaryDto(int Id, string Name, decimal Price);

public class ProductMappingProfile : Profile {
    public ProductMappingProfile() {
        CreateMap<CreateProductDto, Product>()
            .ForMember(d => d.CreatedAtUtc, opt => opt.MapFrom(_ => DateTime.UtcNow));
    }
}

// Dapper ile yuksek performansli okuma:
// var items = await _connection.QueryAsync<ProductSummaryDto>(
//     "SELECT Id, Name, Price FROM Products WHERE Stock > @MinStock ORDER BY Id DESC",
//     new { MinStock = 0 });`,
    page3SecondaryOutput: `HTTP 201 Created -> Ürün doğrulandı, AutoMapper ile eşlendi, Dapper ile listelendi`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Neden aynı projede hem EF Core hem Dapper birlikte (hibrit) kullanılır?',
        answer: 'EF Core şema göçleri (Migrations), ilişki yönetimi ve `SaveChangesAsync()` ile yazma işlerinde çok pratiktir. Ancak 10 tablonun birleştiği ağır raporlarda EF Core’un ürettiği SQL ve Change Tracker yavaş kalabilir; orada Dapper kullanarak doğrudan optimize T-SQL ile maksimum hız alırız.',
      },
    ],
  },
  'csharp-ch7': {
    page1ExtendedTheory: [
      'Bir API projesinde 40 ayrı Controller metodu olduğunu düşün; her birinin içine `try { ... } catch (Exception ex) { return StatusCode(500, ...); }` yazarsan hem kod kirlenir hem de bir gün hata JSON formatını değiştirmek istediğinde 40 yeri tek tek düzenlemen gerekir. İşte **GlobalExceptionHandler Middleware** bu sorunu tek hamlede çözer: HTTP istek hattının en başına koyulan bu katman, alt katmanlarda (`Service`, `Repository`, `Controller`) fırlatılan yakalanmayan TÜM istisnaları merkezî olarak yakalar.',
      'Bir hata yakalandığında iki hedefimiz vardır: Birincisi geliştirici ekibin hatayı saniyeler içinde bulabilmesi için **`Serilog`** kullanarak `TraceId`, `RequestPath` ve hata yığınını yapısal (JSON/dosya) loglara yazmak. İkincisi ise istemciye (tarayıcı/mobil uygulama) tutarlı bir **`ApiErrorResponse`** JSON’u dönmektir.',
      'Güvenlik açısından altın kural şudur: Gerçek üretim (Production) ortamında veritabanı tablo adlarını, SQL cümlelerini veya satır numaralarını (`ex.StackTrace`) kullanıcıya asla gönderme! Yalnızca `env.IsDevelopment()` ortamındayken detaylı hata mesajı (`details`) açılır; üretimde ise genel ve güvenli bir mesajla birlikte kullanıcıya destek ekibine iletebileceği `traceId` kodu verilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Middleware Sıralama Kuralı: `app.UseMiddleware<GlobalExceptionHandler>()` satırı `Program.cs` içinde yönlendirme (`MapControllers()`) ve kimlik doğrulama middleware’lerinden ÖNCE gelmelidir ki sonraki tüm adımlarda doğacak istisnaları kapsayabilsin.',
      'Yapısal Loglama (`Serilog`): String birleştirme (`Log.Error("Hata: " + path)`) yerine mesaj şablonu (`Log.Error(ex, "Hata yolu: {Path}", path)`) kullanmak logların Elasticsearch/Seq gibi araçlarda doğrudan `Path` alanına göre filtrelenmesini sağlar.',
    ],
    page2ReferenceRows: [
      {
        item: 'Middleware Pipeline Sırası',
        syntaxOrRule: 'app.UseMiddleware<GlobalExceptionHandler>();',
        runtimeBehavior: 'İsteği `await next(ctx)` ile içeri geçirir; bir hata çıkarsa `catch` bloğunda yakalayıp JSON yanıt yazar.',
        engineeringNote: '`Program.cs` içinde `MapControllers()` çağrısından önce eklenmelidir.',
      },
      {
        item: 'İstisna → HTTP Kod Eşlemesi',
        syntaxOrRule: 'KeyNotFoundException -> 404 | ArgumentException -> 400 | Diğer -> 500',
        runtimeBehavior: 'Her istisna türünü istemcinin anlayacağı doğru HTTP durum koduna ve hata koduna çevirir.',
        engineeringNote: 'İstemci bu sayede hangi durumun kullanıcı hatası (4xx), hangisinin sunucu hatası (5xx) olduğunu anlar.',
      },
      {
        item: 'Serilog + TraceId Zenginleştirme',
        syntaxOrRule: 'Log.ForContext("TraceId", traceId).Error(ex, "...");',
        runtimeBehavior: 'Kullanıcıya dönen `traceId` ile sunucudaki log satırını birebir eşleştirir.',
        engineeringNote: 'Destek talebinde kullanıcı yalnızca `traceId` paylaşarak hatanın kaynağını buldurabilir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Eğer yanıt istemciye zaten yazılmaya başlandıysa (`ctx.Response.HasStarted`) StatusCode değiştirmeye çalışma; loglayıp bırak.',
      'Üretim (`IsProduction()`) ortamında `ex.Message` veya `ex.StackTrace` bilgisini JSON içine asla koyma.',
      'İptal edilmiş isteklerde (`OperationCanceledException`) kullanıcı sayfayı kapattığı için bunu kritik 500 hatası yerine 499/bilgi olarak logla.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Standart ApiErrorResponse ve Ortam Duyarlı Yanıt',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte `Program.cs` kaydı ile istemciye dönen tutarlı hata JSON sözleşmesinin geliştirme ve üretim ortamlarında nasıl güvenli davrandığını görelim.',
    ],
    page3SecondaryCodeTitle: 'Program.cs Middleware Kaydı ve ApiErrorResponse Sözleşmesi',
    page3SecondaryCode: `public record ApiErrorResponse(
    int StatusCode,
    string ErrorCode,
    string Message,
    string TraceId,
    DateTime TimestampUtc,
    string? Details = null
);

// Program.cs icinde:
// app.UseMiddleware<GlobalExceptionHandler>();
// app.MapControllers();`,
    page3SecondaryOutput: `{ "statusCode": 404, "errorCode": "RESOURCE_NOT_FOUND", "message": "Beklenmeyen bir hata olustu.", "traceId": "0HN5K..." }`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Üretim ortamında `ex.StackTrace` neden API yanıtında istemciye döndürülmemelidir?',
        answer: 'Stack trace içinde veritabanı tablo isimleri, kullanılan kütüphane sürümleri ve sunucu dosya yolları bulunur. Bu bilgiler saldırganlara sistemin iç mimarisi hakkında kritik istihbarat (Information Disclosure) sağlar. Hata ayrıntısı yalnızca sunucudaki Serilog dosyasına yazılır, kullanıcıya sadece güvenli mesaj ve `traceId` verilir.',
      },
    ],
  },

  // ==================== JAVA ====================
  'java-ch1': {
    page1ExtendedTheory: [
      'Java, 1995 yılında "Bir kez yaz, her yerde çalıştır" (Write Once, Run Anywhere) hedefiyle ortaya çıkmıştır. C ve C++’ta kod doğrudan belirli bir işletim sisteminin makine diline derlenirken, Java’da `javac` derleyicisi kodu **Bytecode (`.class`)** adı verilen evrensel bir ara koda çevirir. Programı çalıştırdığında o bilgisayarda kurulu olan **JVM (Java Virtual Machine)** bu bytecode’u alıp o işlemcinin diline çevirerek yürütür; HotSpot JIT derleyicisi ise sık çalışan kısımları çalışma anında daha da hızlandırır.',
      'Java’da veri türleri iki kesin gruba ayrılır: **8 İlkel Tür (Primitives)** (`byte`, `short`, `int`, `long`, `float`, `double`, `boolean`, `char`) doğrudan değeri bellekte tutar ve çok hızlıdır. Koleksiyonlarda (`List<Integer>`) yalnızca nesneler yaşayabildiği için her ilkel türün bir **Sarmalayıcı (Wrapper) Sınıfı** (`Integer`, `Double`, `Boolean`) vardır.',
      'Java’ya yeni başlayanların %80’inin takıldığı en büyük tuzak **`String` karşılaştırmasıdır**: Java’da `==` ilkel sayılarda değerleri kıyaslar ama nesnelerde (metinler dahil!) **bellekteki adresleri** kıyaslar! Bu yüzden iki metnin içeriği aynı mı diye bakarken asla `a == b` yazma; daima **`a.equals(b)`** (veya büyük/küçük harf duyarsız `a.equalsIgnoreCase(b)`) kullan.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'String Pool ve `final`: Java aynı metin sabitlerini bellek tasarrufu için "String Pool" alanında paylaşır. Değişkeni sabit kılmak için `final` anahtar kelimesi kullanılır; finansal hesaplarda ise C#’taki `decimal` gibi Java’da `BigDecimal` kullanılır.',
      'Autoboxing Maliyeti: Döngü içinde milyonlarca kez `Integer` (nesne) ile `int` (ilkel) arasında otomatik dönüşüm yapmak GC baskısı oluşturur; sayısal hesaplarda daima ilkel `int`/`double` kullan.',
    ],
    page2ReferenceRows: [
      {
        item: 'JVM & Bytecode Mimarisi',
        syntaxOrRule: 'javac Main.java -> Main.class -> java Main',
        runtimeBehavior: 'Platformdan bağımsız `.class` bytecode üretir ve JVM üzerinde çalıştırır.',
        engineeringNote: 'Sınıf adı (`public class Main`) ile dosya adı (`Main.java`) birebir aynı olmalıdır.',
      },
      {
        item: 'İlkel Türler vs Sarmalayıcılar',
        syntaxOrRule: 'int / Integer · double / Double · boolean / Boolean',
        runtimeBehavior: 'İlkel türler `null` olamaz ve hızlıdır; sarmalayıcılar `List<T>` içinde kullanılır ve `null` olabilir.',
        engineeringNote: 'Bir `Integer` değeri `null` iken `int`’e çevirmeye çalışmak `NullPointerException` fırlatır.',
      },
      {
        item: 'String Eşitliği (.equals)',
        syntaxOrRule: '"Java".equals(girdi) // a == b YANLISTIR!',
        runtimeBehavior: 'Bellek adresi yerine metin içeriğini karakter karakter kıyaslar.',
        engineeringNote: 'Sabiti başa koymak (`"Java".equals(girdi)`) `girdi` null olsa bile çökmesini önler.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'İki `String` ya da `Integer` (>127) nesnesini kıyaslarken `==` yerine her zaman `.equals()` kullan.',
      '`Integer` sarmalayıcı değişkenini kullanmadan önce `null` olmadığını doğrula.',
      'Ondalık kesinliği gereken para işlemlerinde `double` yerine `new BigDecimal("19.95")` (metin kuruculu!) kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: String Eşitlik Testi ve BigDecimal Para Hesabı',
    page3RealWorldScenarioBody: [
      '`new String("Java")` ile sabit `"Java"` nesnelerinin `==` ve `.equals()` farkını ve hassas `BigDecimal` hesabını tek örnekte görelim.',
    ],
    page3SecondaryCodeTitle: '.equals() ve BigDecimal Kullanımı',
    page3SecondaryCode: `import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        String s1 = "Java";
        String s2 = new String("Java");
        System.out.println("== sonucu: " + (s1 == s2) + " | equals: " + s1.equals(s2));

        BigDecimal tutar = new BigDecimal("100.00");
        BigDecimal sonuc = tutar.divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP);
        System.out.println("Hassas bolum: " + sonuc);
    }
}`,
    page3SecondaryOutput: `== sonucu: false | equals: true
Hassas bolum: 33.33`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Java’da `String` karşılaştırmasında `==` bazen `true`, bazen `false` dönerken neden daima `.equals()` kullanmalıyız?',
        answer: '`String` sabitleri String Pool içinde aynı adresi paylaşabildiği için bazen `==` şans eseri `true` verebilir; ancak kullanıcıdan veya dosyadan yeni üretilen bir `String` farklı bir Heap adresindedir ve `==` `false` döner. `.equals()` her zaman gerçek karakter içeriğini karşılaştırır.',
      },
    ],
  },
  'java-ch2': {
    page1ExtendedTheory: [
      'Java’da program akışını yöneten tüm komutlar bir sınıfın içindeki metotlarda bulunur. Java 17 ve 21 ile gelen modern özellikler sayesinde kodlar artık eskisinden çok daha kısa ve okunaklıdır. Örneğin klasik `switch-case` yerine ok sözdizimli **`switch` ifadesi (`case 1 -> "Pazartesi";`)** sayesinde hem `break;` yazma zorunluluğu kalkmış hem de doğrudan bir değişkene değer atanabilmesi sağlanmıştır.',
      'Diziler ve listeler üzerinde gezerken indeks karıştırmamak için **Enhanced For (Geliştirilmiş for-each)** döngüsü (`for (int p : puanlar)`) standarttır.',
      'Java’da performans açısından hayati bir kural **`String` ile `StringBuilder`** arasındaki seçimdir: Java’da `String` nesneleri tamamen **değişmezdir (immutable)**. Eğer 10.000 tur dönen bir `for` döngüsünde `sonuc = sonuc + i;` yazarsan, Java her adımda eski metni kopyalayıp yeni bir `String` nesnesi oluşturur (O(N²) maliyet). Bunun yerine tek bir değiştirilebilir tampon kullanan **`StringBuilder`** sınıfıyla `.append()` yaptığında çalışma hızı O(N)’e iner.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Metot İmzaları ve `var`: Java’da her metodun geri dönüş türü (`void`, `int`, `String`) açıkça belirtilmek zorundadır. Yerel değişkenlerde ise Java 10+ ile gelen `var` sağ taraftan tipi belliyse (`var sb = new StringBuilder();`) tekrar yazmayı önler.',
    ],
    page2ReferenceRows: [
      {
        item: 'Modern Switch İfadesi (Java 14+)',
        syntaxOrRule: 'String ad = switch (kod) { case 1 -> "Acik"; default -> "Kapali"; };',
        runtimeBehavior: '`break` gerektirmeden eşleşen dalı çalıştırıp doğrudan değer döndürür.',
        engineeringNote: 'Fall-through hatasını yapısal olarak imkansız hale getirir.',
      },
      {
        item: 'Enhanced For Döngüsü',
        syntaxOrRule: 'for (String ders : dersler) { ... }',
        runtimeBehavior: 'Dizi veya `Iterable` koleksiyon elemanlarını indeks sınırı aşmadan okur.',
        engineeringNote: 'İndeks numarası lazımsa klasik `for (int i = 0; ...)` kullanılır.',
      },
      {
        item: 'StringBuilder',
        syntaxOrRule: 'var sb = new StringBuilder(); sb.append(x);',
        runtimeBehavior: 'Döngü içi metin birleştirmeyi gereksiz Heap nesnesi üretmeden O(N) sürede yapar.',
        engineeringNote: 'Sonucu almak için en sonunda `sb.toString()` çağrılır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Döngü içinde `+` ile `String` birleştirme; mutlaka `StringBuilder` kullan.',
      'Klasik `switch` yazıyorsan her `case` altına `break;` koy ya da modern `->` sözdizimini seç.',
      'Metot ismi ve parametre türü kombinasyonuna göre aşırı yükleme (overloading) yapabilirsin.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Modern Switch İfadesi ve StringBuilder CSV Üreticisi',
    page3RealWorldScenarioBody: [
      'Not listesini önce modern ok sözdizimli `switch` ile harflere çeviren, ardından döngü içinde `StringBuilder` ile bellek dostu tek satırlık çıktı üreten bir Java metodu inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Modern Switch Expression ve StringBuilder',
    page3SecondaryCode: `public class Rapor {
    static String seviye(int not) {
        return switch (not / 10) {
            case 10, 9 -> "AA";
            case 8 -> "BA";
            case 7 -> "BB";
            default -> "Tekrar";
        };
    }

    public static void main(String[] args) {
        int[] notlar = {95, 82, 65};
        var sb = new StringBuilder();
        for (int i = 0; i < notlar.length; i++) {
            sb.append(notlar[i]).append(":").append(seviye(notlar[i]));
            if (i < notlar.length - 1) sb.append(" | ");
        }
        System.out.println(sb.toString());
    }
}`,
    page3SecondaryOutput: `95:AA | 82:BA | 65:Tekrar`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `String` neden immutable (değişmez) tasarlanmıştır ve döngüde neden `StringBuilder` kullanılır?',
        answer: '`String` güvenliği (URL, parola, dosya yolu değişmezliği), String Pool paylaşımı ve iş parçacığı güvenliği için değişmezdir. Ancak döngüde `+` ile sürekli büyütülürse her turda yeni nesne üretilir; `StringBuilder` tek dizi tamponu kullanarak bu maliyeti sıfırlar.',
      },
    ],
  },
  'java-ch3': {
    page1ExtendedTheory: [
      'Java tamamen nesne yönelimli bir dildir; her kod bir sınıfın (`class`) parçasıdır. Sınıf içindeki değişkenleri dış dünyanın kontrolsüz müdahalesinden korumak için erişim belirleyiciler (`private`, `protected`, `public`) kullanılır. Alanlar `private` yapılır ve dışarıya yalnızca geçerli kuralları kontrol eden `public` metotlar açılır (**Kapsülleme**). İlgili sınıflar `package com.okul.model;` gibi paketlerle düzenlenir.',
      'Ortak özellikleri tek bir ata sınıfta toplayıp `class Yazilimci extends Calisan` diyerek miras almaya **Kalıtım (Inheritance)** denir; alt sınıfın kurucusu ilk satırda `super(...)` ile üst sınıfı başlatır. Ancak Java çoklu sınıf kalıtımına (`extends A, B`) izin vermez; bunun yerine bir sınıf istediği kadar yetenek sözleşmesini **`interface`** ile uygulayabilir (`implements Uçabilir, Yuzebilir`).',
      'Üst sınıf metodunu alt sınıfta yeniden yazarken daima **`@Override`** ek açıklaması koymalısın; metot adında ufak bir yazım hatası yaparsan derleyici seni anında uyarır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`abstract class` vs `interface`: Ortak alanlar (`protected String ad;`) ve yarı tamamlanmış metotlar paylaşacaksan `abstract class`; farklı sınıf ailelerine ortak bir yetenek (`Comparable`, `Olculebilir`) kazandıracaksan `interface` seçilir.',
      'Java 17 `sealed` Sınıflar: Hangi alt sınıfların `extends` yapabileceğini bile sınırlamak (`sealed interface Sekil permits Kare, Daire`) mümkündür.',
    ],
    page2ReferenceRows: [
      {
        item: 'Erişim Belirleyiciler',
        syntaxOrRule: 'private (sadece sınıf) · protected (paket + alt sınıf) · public (her yer)',
        runtimeBehavior: 'Sınıfın iç alanlarına yetkisiz erişimi derleme zamanında kısıtlar.',
        engineeringNote: 'Varsayılan olarak alanları `private final` yapmak nesne tutarlılığını artırır.',
      },
      {
        item: 'extends ve super()',
        syntaxOrRule: 'class Alt extends Ust { Alt(int x) { super(x); } }',
        runtimeBehavior: 'Üst sınıfın alan ve metotlarını devralır; `super()` ile üst kurucuyu çalıştırır.',
        engineeringNote: 'Java yalnızca tek bir sınıftan `extends` kalıtımını destekler.',
      },
      {
        item: 'interface & @Override',
        syntaxOrRule: 'class KrediKarti implements IOdeme { @Override public void ode() {...} }',
        runtimeBehavior: 'Çok biçimlilik sağlar; farklı sınıfları tek bir arayüz tipi altında yönetmeyi mümkün kılar.',
        engineeringNote: '`@Override` anotasyonu yanlışlıkla yeni bir metot tanımlama hatasını engeller.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Üst sınıfın bir metodunu ezerken erişimi daraltma (`public` metodu alt sınıfta `private` yapamazsın).',
      'Her ezilen metodun üstüne mutlaka `@Override` ekle.',
      'Eğer üst sınıfın parametresiz kurucusu yoksa, alt sınıf kurucusunun ilk satırında `super(...)` çağırmak zorunludur.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Arayüz Sözleşmesi ile Çok Biçimli Bildirim Sistemi',
    page3RealWorldScenarioBody: [
      '`IBildirim` arayüzü sayesinde ister e-posta ister SMS göndericisini hiç kod değiştirmeden aynı liste içinde nasıl çalıştırdığımızı inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Interface ve Çok Biçimlilik (Polymorphism) Örneği',
    page3SecondaryCode: `import java.util.List;

interface Bildirim { void gonder(String mesaj); }

class Eposta implements Bildirim {
    @Override public void gonder(String m) { System.out.println("[Eposta] " + m); }
}

class Sms implements Bildirim {
    @Override public void gonder(String m) { System.out.println("[SMS] " + m); }
}

public class Merkez {
    public static void main(String[] args) {
        for (Bildirim b : List.of(new Eposta(), new Sms())) {
            b.gonder("Sinav sonucun aciklandi.");
        }
    }
}`,
    page3SecondaryOutput: `[Eposta] Sinav sonucun aciklandi.
[SMS] Sinav sonucun aciklandi.`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Java’da bir sınıf neden birden fazla `class`’tan `extends` alamaz ama birden fazla `interface`’ten `implements` alabilir?',
        answer: 'İki farklı üst sınıfta aynı isimli gövdeli metot olsaydı hangisinin çalışacağı belirsiz olurdu ("Diamond Problem"). Arayüzler ise sözleşme odaklıdır; bu belirsizliği doğurmadan sınıflara birden çok yetenek kazandırır.',
      },
    ],
  },
  'java-ch4': {
    page1ExtendedTheory: [
      'Java Collections çerçevesi, her projede hazır gelen güvenilir veri yapılarını sunar: Sıralı ve tekrarlı elemanlar için **`List<T>`** (genellikle `ArrayList`), yalnızca benzersiz elemanlar için **`Set<T>`** (`HashSet`), anahtar-değer eşleşmeleri için **`Map<K, V>`** (`HashMap`) ve yığın/kuyruk işlemleri için **`ArrayDeque`**.',
      'Jenerikler (`<T>`) sayesinde örneğin `List<String>` içine yanlışlıkla bir sayı eklemeye çalıştığında hata çalışma anında değil daha kodu yazarken derleyici tarafından yakalanır. Ayrıca değişkeni tanımlarken **`List<String> adlar = new ArrayList<>();`** şeklinde sol tarafı arayüz (`List`) yapmak, yarın `LinkedList`’e geçmek istediğinde kalan kodu bozmadan değişiklik yapmanı sağlar.',
      'Modern Java 16+ ile veri taşıma sınıfları için gelen **`record Ogrenci(String ad, int puan) {}`** sözcüğü tek satırda kurucu, getter, `equals`, `hashCode` ve `toString` metotlarını otomatik üretir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`equals()` ve `hashCode()` Sözleşmesi: Kendi yazdığın bir sınıfı `HashMap` anahtarı veya `HashSet` elemanı yapacaksan mutlaka hem `equals()` hem `hashCode()` metotlarını birlikte ezmelisin (ya da `record` kullanmalısın). Aksi halde eşit iki nesne farklı hash kutularına düşer ve bulunamaz!',
    ],
    page2ReferenceRows: [
      {
        item: 'ArrayList, HashSet, HashMap',
        syntaxOrRule: 'List<String> l = new ArrayList<>(); Map<String, Integer> m = new HashMap<>();',
        runtimeBehavior: '`ArrayList` O(1) indeks erişimi; `HashSet` ve `HashMap` ortalama O(1) arama sağlar.',
        engineeringNote: 'Sıralı ekleme sırasını korumak istiyorsan `LinkedHashMap` kullan.',
      },
      {
        item: 'getOrDefault & merge',
        syntaxOrRule: 'sayac.put(k, sayac.getOrDefault(k, 0) + 1);',
        runtimeBehavior: 'Anahtar haritada yoksa `null` dönmek yerine varsayılan `0` vererek NPE hatasını önler.',
        engineeringNote: 'Frekans sayımlarında en temiz ve kısa kalıptır.',
      },
      {
        item: 'ArrayDeque (Stack & Queue)',
        syntaxOrRule: 'Deque<String> yigin = new ArrayDeque<>(); yigin.push("A");',
        runtimeBehavior: 'Eski eşzamanlı ve yavaş `Stack` sınıfından çok daha hızlı yığın ve kuyruk işlemleri sunar.',
        engineeringNote: 'Kuyruk için `offer` / `poll`, yığın için `push` / `pop` kullanılır.',
      },
      {
        item: 'Java Record (Java 16+)',
        syntaxOrRule: 'record Ders(String ad, int kredi) {}',
        runtimeBehavior: 'Değişmez veri taşıyıcısı oluşturur; `equals`, `hashCode` ve `toString` otomatiktir.',
        engineeringNote: 'Getter adı `getAd()` değil doğrudan `d.ad()` şeklindedir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`List.of(...)` ve `Map.of(...)` ile oluşturulan listeler değiştirilemezdir (`immutable`); `.add()` çağırırsan `UnsupportedOperationException` alırsın.',
      'Koleksiyon içinde gezerken eleman silmek için `Iterator` veya `liste.removeIf(...)` kullan.',
      'Eski `Vector`, `Hashtable` ve `Stack` yerine `ArrayList`, `HashMap` ve `ArrayDeque` tercih et.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Record ve Map ile Ders Kredi Analizi',
    page3RealWorldScenarioBody: [
      'Değişmez `record` sınıflarını `HashMap` ve `getOrDefault` ile birleştirerek bölüm bazlı toplam kredi sayacı kuralım.',
    ],
    page3SecondaryCodeTitle: 'Java Record ve HashMap getOrDefault',
    page3SecondaryCode: `import java.util.*;

record Ders(String bolum, String ad, int kredi) {}

public class Main {
    public static void main(String[] args) {
        List<Ders> dersler = List.of(
            new Ders("Yazilim", "Algoritmalar", 4),
            new Ders("Yazilim", "Veritabani", 3),
            new Ders("Elektrik", "Devreler", 4)
        );
        Map<String, Integer> toplamKredi = new HashMap<>();
        for (Ders d : dersler) {
            toplamKredi.put(d.bolum(), toplamKredi.getOrDefault(d.bolum(), 0) + d.kredi());
        }
        System.out.println(toplamKredi);
    }
}`,
    page3SecondaryOutput: `{Yazilim=7, Elektrik=4}`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `ArrayList` ile `HashSet` arasında veri tutma ve arama hızı açısından ne fark vardır?',
        answer: '`ArrayList` elemanları eklenme sırasıyla tutar, aynı elemandan birden çok bulunabilir ve içinde arama (`contains`) O(N) sürer. `HashSet` ise her elemanı tekil (benzersiz) tutar, sırayı garanti etmez ve arama işlemi O(1) sürede tamamlanır.',
      },
    ],
  },
  'java-ch5': {
    page1ExtendedTheory: [
      'Java hataları (Exceptions) iki aileye ayırır: Dosya bulunamaması (`IOException`) gibi programcının `try-catch` veya `throws` ile mutlaka ele almak zorunda olduğu **Denetlenen (Checked)** istisnalar ve sıfıra bölme / null erişimi (`NullPointerException`) gibi çalışma zamanı (**Unchecked / Runtime**) istisnaları.',
      'Dosya veya ağ akışlarını açarken eskiden uzun `finally { reader.close(); }` blokları yazılırdı. Modern Java’da ise **`try-with-resources`** (`try (var reader = Files.newBufferedReader(yol))`) kullanılır; blok bittiğinde (hata çıksa bile!) kaynak otomatik ve güvenle kapatılır.',
      'Java 8 ile gelen **Stream API** ise listeleri döngü kurmadan süzmek (`filter`), dönüştürmek (`map`) ve toplamak (`toList()`) için fonksiyonel bir boru hattı sunar. Boş dönebilecek arama sonuçlarında ise `null` yerine **`Optional<T>`** döndürerek çağıran kişiyi boş durumu ele almaya yönlendirir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Stream Tek Kullanımlıktır: Bir Stream boru hattı terminal işlemle (`.toList()`, `.count()`) kapandığında tekrar kullanılamaz; yeni akış almak için liste üzerinde tekrar `.stream()` çağrılır.',
      'İstisna Yutmama İlkesi: Boş `catch (Exception e) {}` yazmak sistemdeki gerçek arızaları gizler; en azından anlamlı log bırakılmalı ya da özel iş istisnasına sarılmalıdır.',
    ],
    page2ReferenceRows: [
      {
        item: 'try-with-resources',
        syntaxOrRule: 'try (var r = Files.newBufferedReader(path)) { ... }',
        runtimeBehavior: '`AutoCloseable` uygulayan tüm dosya ve veritabanı kaynaklarını blok çıkışında otomatik kapatır.',
        engineeringNote: 'Manuel `finally` içinde `close()` yazma hatasını tamamen ortadan kaldırır.',
      },
      {
        item: 'Stream API Akışı',
        syntaxOrRule: 'liste.stream().filter(x -> x > 80).map(x -> x * 2).toList()',
        runtimeBehavior: 'Orijinal listeyi bozmadan bildirimsel süzme ve dönüştürme işlemi yapar.',
        engineeringNote: 'Sayısal özetlerde `.mapToInt(Integer::intValue).average()` çok kullanışlıdır.',
      },
      {
        item: 'Optional<T>',
        syntaxOrRule: 'Optional<String> bul(int id) -> opt.orElse("Varsayilan")',
        runtimeBehavior: 'Metodun değer döndürememe ihtimalini tip sisteminde görünür kılar.',
        engineeringNote: 'Körlemesine `opt.get()` çağırmak yerine `orElse`, `orElseThrow` veya `ifPresent` kullan.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`Optional.get()` çağırmadan önce değer varsa bile `orElse` veya `orElseThrow` kalıbını tercih et.',
      'Çok basit 3–4 satırlık döngülerde karmaşık nested Stream yerine anlaşılır bir `for-each` yazmaktan çekinme.',
      'Her dosya/bağlantı açma kodunu `try (...)` bloğunun parantezi içine yerleştir.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Stream API + Optional ile Güvenli Puan Analizi',
    page3RealWorldScenarioBody: [
      'Öğrenci puanlarını Stream API ile filtreleyip ortalamasını alan, boş liste durumunda `OptionalDouble` üzerinden güvenli varsayılan dönen bir kod inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Stream API ve OptionalDouble Güvenli Kullanım',
    page3SecondaryCode: `import java.util.*;

public class Analiz {
    public static void main(String[] args) {
        List<Integer> puanlar = List.of(70, 88, 94, 61, 83);
        double ustOrt = puanlar.stream()
            .filter(p -> p >= 80)
            .mapToInt(Integer::intValue)
            .average()
            .orElse(0.0);

        System.out.printf("80+ Puan Ortalamasi: %.2f%n", ustOrt);
    }
}`,
    page3SecondaryOutput: `80+ Puan Ortalamasi: 88.33`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `try-with-resources` kullanabilmek için bir sınıfın hangi arayüzü uygulaması gerekir?',
        answer: '`java.lang.AutoCloseable` (veya alt arayüzü `Closeable`) arayüzünü uygulamış olması gerekir. Blok tamamlandığında veya hata fırlatıldığında JVM `close()` metodunu otomatik çağırır.',
      },
    ],
  },
  'java-ch6': {
    page1ExtendedTheory: [
      'Java geliştirme ortamını kurarken iki terimle karşılaşırız: **JRE (Java Runtime Environment)** yalnızca derlenmiş Java uygulamalarını çalıştırmak için gereken sanal makineyi ve standart kütüphaneleri içerir. Kod yazıp derleyecek bir mühendis isen mutlaka **JDK (Java Development Kit)** kurmalısın; çünkü `javac` derleyicisi ve `.jar` paketleyici JDK’nın içindedir.',
      'Bir `.java` dosyasını yazdığında uçbirimde önce **`javac Uygulama.java`** komutunu çalıştırırsın; bu adım kaynak kodu **`Uygulama.class`** bytecode dosyasına çevirir. Ardından **`java Uygulama`** (sonunda `.class` yazılmaz!) komutu JVM üzerinde programı başlatır.',
      'Onlarca `.class` dosyasını başka bilgisayarlara tek tek kopyalamak yerine tüm sınıflar ve programın başlangıç noktasını gösteren `META-INF/MANIFEST.MF` (`Main-Class`) bilgisi **`jar`** (Java Archive) formatında tek bir çalıştırılabilir dosya haline getirilir; böylece herhangi bir işletim sisteminde tek `java -jar uygulama.jar` komutuyla açılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'PATH ve `JAVA_HOME` Ortam Değişkenleri: Terminalden `javac -version` yazdığında "komut bulunamadı" hatası alıyorsan `JAVA_HOME` değişkeninin JDK klasörünü gösterdiğinden ve `%JAVA_HOME%\\bin` yolunun `PATH` listesine eklendiğinden emin ol.',
      'Maven ve Gradle: Gerçek projelerde dış kütüphaneleri (Spring Boot, PostgreSQL sürücüsü) elle `.jar` indirip eklemek yerine `pom.xml` (Maven) veya `build.gradle` (Gradle) kullanılır; bu araçlar bağımlılıkları indirip derlenmiş çalıştırılabilir Uber-JAR paketini otomatik üretir.',
    ],
    page2ReferenceRows: [
      {
        item: 'JDK vs JRE vs JVM',
        syntaxOrRule: 'JDK = JRE + Derleyici (javac) · JRE = JVM + Kütüphaneler',
        runtimeBehavior: 'JVM kodu çalıştırır; JRE çalıştırma ortamı sunar; JDK geliştirme araçlarını ekler.',
        engineeringNote: 'Yazılım geliştirici bilgisayarında her zaman JDK (Java 17 veya 21 LTS) kuruludur.',
      },
      {
        item: 'Derleme ve Çalıştırma',
        syntaxOrRule: 'javac Ana.java -> java Ana',
        runtimeBehavior: '`.java` metnini `.class` bytecode’una derler ve JVM’de başlatır.',
        engineeringNote: 'Dosya adıyla `public class` adı harfiyen eşleşmezse `javac` hata verir.',
      },
      {
        item: 'Çalıştırılabilir JAR Paketi',
        syntaxOrRule: 'jar cfe app.jar Ana Ana.class · java -jar app.jar',
        runtimeBehavior: 'Tüm `.class` dosyalarını ve `Main-Class` giriş noktasını tek ZIP tabanlı arşivde toplar.',
        engineeringNote: 'Eclipse’te Export → Runnable JAR File, Maven’da `mvn package` ile üretilir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`java Ana.class` değil `java Ana` (uzantısız sınıf adı) yazarak çalıştır.',
      'Terminalde `java -version` ve `javac -version` sürümlerinin aynı LTS (örneğin 21) sürüm olduğunu kontrol et.',
      'Paket (`package com.proje;`) tanımlıysa derleme ve çalıştırmayı kök kaynak klasöründen tam paket adıyla yap (`java com.proje.Ana`).',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Komut Satırı Parametreleri (`args`) ve JAR Başlatma',
    page3RealWorldScenarioBody: [
      'Bir `.jar` paketi komut satırından çalıştırıldığında dışarıdan aldığı argümanları (`String[] args`) nasıl okuyup işlediğini adım adım görelim.',
    ],
    page3SecondaryCodeTitle: 'Komut Satırı Argümanlarıyla Çalışan Uygulama',
    page3SecondaryCode: `// Derle: javac Selamla.java
// Paketle: jar cfe selam.jar Selamla Selamla.class
// Calistir: java -jar selam.jar Zeynep
public class Selamla {
    public static void main(String[] args) {
        String kisi = args.length > 0 ? args[0] : "Ziyaretci";
        System.out.println("Merhaba " + kisi + ", Java ortami hazir!");
    }
}`,
    page3SecondaryOutput: `Merhaba Zeynep, Java ortami hazir!`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `.java` dosyası ile `.class` dosyası ve `.jar` dosyası arasındaki fark nedir?',
        answer: '`.java` insanın yazdığı düz metin kaynak kodudur. `javac` bunu makineden bağımsız ara kod olan `.class` (bytecode) dosyasına derler. `.jar` ise birden fazla `.class` dosyasını, kaynakları ve `MANIFEST.MF` ayarlarını tek pakette toplayan dağıtım arşividir.',
      },
    ],
  },
};
