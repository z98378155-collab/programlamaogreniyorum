import type { LanguageId } from './languages';

export interface ConversionGuidePoint {
  label: string;
  detail: string;
}

export interface LanguageConversionGuide {
  headline: string;
  overview: string;
  simpleAnalogy: string;
  implicitTitle: string;
  implicitPoints: ConversionGuidePoint[];
  explicitTitle: string;
  explicitPoints: ConversionGuidePoint[];
  pitfallTitle: string;
  pitfallPoints: ConversionGuidePoint[];
  codeTitle: string;
  codeExample: string;
}

export const TYPE_CONVERSION_GUIDES: Record<LanguageId, LanguageConversionGuide> = {
  c: {
    headline: 'C — Bellek Odaklı ve Düşük Seviyeli Dönüşümler',
    overview:
      'C, derleme zamanında türleri kontrol eden statik, ancak geliştiriciye bellek üzerinde doğrudan müdahale hakkı tanıyan zayıf bir tip sistemine sahiptir.',
    simpleAnalogy:
      'C’de tür dönüşümü, bir kutunun içindeki ham veriyi başka boyuttaki bir kutuya aktarırken kapağın taşmamasından tamamen senin sorumlu olman gibidir.',
    implicitTitle: 'Örtük Dönüşüm (Implicit & Integer Promotion)',
    implicitPoints: [
      {
        label: 'Integer Promotion',
        detail:
          '`char` ve `short` türündeki değerler aritmetik işlem yapılmadan önce otomatik olarak `int` türüne yükseltilir.',
      },
      {
        label: 'Olağan Aritmetik Hiyerarşisi',
        detail:
          'Farklı türler işleme girdiğinde küçük tür büyüğe yükselir: `int` → `unsigned int` → `long` → `unsigned long` → `float` → `double` → `long double`.',
      },
    ],
    explicitTitle: 'Açık Dönüşüm (Explicit Casting & Parsing)',
    explicitPoints: [
      {
        label: 'Cast Operatörü',
        detail:
          '`(hedef_tür)ifade` biçiminde kullanılır; örneğin `(double)a / b` tamsayı bölmesi tuzağını önler.',
      },
      {
        label: 'atoi() / atof() vs strtol() / strtod()',
        detail:
          '`atoi("abc")` hata vermek yerine sessizce `0` döner. Üretim kodunda `errno` ve `endptr` kontrolü sunan `strtol()` ve `strtod()` güvenli standarttır.',
      },
      {
        label: 'Sayı → Metin (snprintf)',
        detail:
          '`snprintf(tampon, sizeof(tampon), ...)` tampon taşması riski olmadan sayıları güvenle `char[]` dizisine çevirir.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: 'Signed / Unsigned Çatışması',
        detail:
          'Negatif `int` (`-1`) ile `unsigned int` (`1`) karşılaştırıldığında `-1` devasa pozitif sayıya (`4294967295`) dönüşür.',
      },
      {
        label: 'Ondalık Kesilme (Truncation)',
        detail:
          '`(int)3.99` yuvarlama yapmaz; ondalık kısmı doğrudan keserek `3` sonucunu verir.',
      },
      {
        label: 'İşaretçi (Pointer) Dönüşümü',
        detail:
          '`void*` (`malloc` dönüşü) her veri işaretçisine çevrilebilir; ancak yanlış türe cast edilmesi bellek bozulmasına (Undefined Behavior) yol açar.',
      },
    ],
    codeTitle: 'C Tür Dönüşümü Uygulama Örneği',
    codeExample: `#include <stdio.h>
#include <stdlib.h>

int main() {
    // 1. Örtük dönüşüm ve tamsayı bölmesi tuzağı
    int a = 7, b = 2;
    double yanlis = a / b;          // 3.0 (önce int bölmesi yapılır)
    double dogru  = (double)a / b;  // 3.5 (a double olur, b örtük yükselir)

    // 2. Güvenli metin -> sayı dönüşümü (strtol)
    const char *girdi = "1024px";
    char *kalan;
    long sayi = strtol(girdi, &kalan, 10); // 10'luk taban
    // sayi = 1024, kalan = "px"

    // 3. Sayı -> metin dönüşümü
    char tampon[32];
    snprintf(tampon, sizeof(tampon), "Deger: %.2f", dogru);

    printf("Sayi: %ld, Kalan: %s, Metin: %s\\n", sayi, kalan, tampon);
    return 0;
}`,
  },

  cpp: {
    headline: 'C++ — Güvenli ve Amaç Odaklı Cast Operatörleri',
    overview:
      'C++, C ile geriye dönük uyumlu olduğu için `(int)x` sözdizimini destekler; ancak modern C++’ta derleyicinin hataları yakalayabilmesi için amacını açıkça belirten 4 ayrı cast operatörü kullanılır.',
    simpleAnalogy:
      'C’de tek bir anahtarla her kapıyı zorlamak yerine, modern C++’ta her işlem için (sayı çevirme, alt sınıf kontrolü, sabitlik, ham bellek) ayrı güvenlik anahtarı kullanırsın.',
    implicitTitle: 'Modern C++ Cast Operatörleri',
    implicitPoints: [
      {
        label: 'static_cast<T>(x)',
        detail:
          'Derleme zamanında (compile-time) denetlenen standart sayısal dönüşümler, `enum` ↔ `int` ve güvenli kalıtım dönüşümleri için kullanılır.',
      },
      {
        label: 'dynamic_cast<T>(x)',
        detail:
          'Çalışma zamanında RTTI kullanarak `virtual` fonksiyonlu sınıflarda güvenli downcasting yapar; başarısızsa işaretçide `nullptr`, referansta `std::bad_cast` döner.',
      },
      {
        label: 'const_cast & reinterpret_cast',
        detail:
          '`const_cast` yalnızca `const`/`volatile` niteliğini değiştirir; `reinterpret_cast` ham bitleri yeniden yorumlar ve yalnızca düşük seviyeli sistem kodunda kullanılır.',
      },
    ],
    explicitTitle: 'Daraltma Koruması ve Metin Dönüşümleri',
    explicitPoints: [
      {
        label: 'Süslü Parantez İlklendirme ({})',
        detail:
          '`int x{3.14};` yazımı derleme hatası verir; veri kaybı içeren daraltıcı dönüşümleri (narrowing conversions) baştan engeller.',
      },
      {
        label: 'explicit Kurucular',
        detail:
          'Tek parametreli sınıf kurucularının başına `explicit` eklenerek istenmeyen gizli (örtük) nesne dönüşümleri kapatılır.',
      },
      {
        label: 'Metin ↔ Sayı Araçları',
        detail:
          '`std::stoi()`, `std::stod()`, `std::to_string()` yanında C++17 `<charconv>` kütüphanesindeki `std::from_chars()` istisnasız ve çok hızlı dönüşüm sunar.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: 'C Tarzı Cast Riski',
        detail:
          '`(HedefTip)x` ifadesi `const` niteliğini veya ilgisiz işaretçi dönüşümünü sessizce yapabileceği için modern C++’ta önerilmez.',
      },
      {
        label: 'Gerçek const Belleğe Yazma',
        detail:
          '`const_cast` ile `const` kaldırılıp aslen sabit tanımlanmış bir bellek hücresine yazmak Undefined Behavior üretir.',
      },
      {
        label: 'Sanal Yıkıcı Şartı',
        detail:
          '`dynamic_cast` çalışabilmesi için taban sınıfta en az bir `virtual` metot (örneğin `virtual ~Hayvan() = default;`) bulunmalıdır.',
      },
    ],
    codeTitle: 'Modern C++ Tür Dönüşümü Uygulama Örneği',
    codeExample: `#include <iostream>
#include <string>

class Hayvan { public: virtual ~Hayvan() = default; };
class Kedi : public Hayvan { public: void miyavla() { std::cout << "Miyav\\n"; } };

int main() {
    // 1. static_cast
    double oran = 9.81;
    int tamOran = static_cast<int>(oran); // 9

    // 2. dynamic_cast (Güvenli Downcasting)
    Hayvan* h = new Kedi();
    if (Kedi* k = dynamic_cast<Kedi*>(h)) {
        k->miyavla(); // Başarılı dönüşüm
    }
    delete h;

    // 3. String <-> Sayı
    int yil = std::stoi("2026");
    std::string yilStr = std::to_string(yil);

    // int hatali{3.14}; // Derleme hatası: narrowing conversion!
    return 0;
}`,
  },

  csharp: {
    headline: 'C# — .NET CLR Üzerinde Katı ve Kontrollü Dönüşümler',
    overview:
      'C#, statik ve güçlü tip sistemine sahiptir. Türler Değer Türleri (Stack) ve Referans Türleri (Heap) olarak ayrıldığı için dönüşüm mekanizmaları da buna göre şekillenir.',
    simpleAnalogy:
      'C#’ta `(int)` keskin makasla ondalığı atar, `Convert` bankacı gibi yuvarlar, `TryParse` ise "çevirebilirsem çeviririm, yoksa çökmeyeyim" diyen güvenli kapıdır.',
    implicitTitle: 'Örtük Genişletme ve Temel Farklar',
    implicitPoints: [
      {
        label: 'Güvenli Genişletme Zinciri',
        detail:
          'Veri kaybı riski yoksa otomatiktir: `sbyte` → `short` → `int` → `long` → `float` → `double`. (`decimal`, `float`/`double` ile örtük dönüşmez.)',
      },
      {
        label: 'Cast (int)x vs Convert.ToInt32(x)',
        detail:
          '`(int)9.6` ondalığı kesip `9` verir; `Convert.ToInt32(9.6)` ise `10` olarak yuvarlar (`.5` için Banker’s Rounding: `2.5` → `2`, `3.5` → `4`).',
      },
      {
        label: 'null Davranışı',
        detail:
          '`Convert.ToInt32(null)` hata fırlatmadan `0` döndürür; `int.Parse(null)` ise `ArgumentNullException` fırlatır.',
      },
    ],
    explicitTitle: 'Güvenli Parse ve Modern Referans Eşleme',
    explicitPoints: [
      {
        label: 'Parse() vs TryParse()',
        detail:
          'Kullanıcı girdilerinde `Parse()` hatalı metinde istisna fırlatıp performansı düşürür; `int.TryParse(girdi, out int sonuc)` güvenli `bool` sonucu döndürür.',
      },
      {
        label: 'Taşma Kontrolü (checked / unchecked)',
        detail:
          'Varsayılan olarak tamsayı taşması sessizce sarılır; `checked { ... }` bloğunda taşma yaşanırsa `OverflowException` fırlatılır.',
      },
      {
        label: 'Referans Dönüşümleri (as ve is)',
        detail:
          '`as` başarısız olursa `null` döner; modern C#’ta `if (nesne is Musteri m)` Pattern Matching kalıbı tercih edilir.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: 'Boxing & Unboxing Maliyeti',
        detail:
          'Değer türünün (`int`) `object`’e çevrilmesi (Boxing) Heap’te yeni nesne oluşturur; döngüler içinde yoğun kullanımı GC baskısı yaratır.',
      },
      {
        label: 'Banker’s Rounding Şaşkınlığı',
        detail:
          '`Convert.ToInt32(2.5)` sonucu `3` değil en yakın çift sayı olan `2` döner; klasik yuvarlama için `MidpointRounding.AwayFromZero` belirtilmelidir.',
      },
      {
        label: 'Kültür (Culture) Ondalık Farkı',
        detail:
          'Türkçe sistemde `"12.5"` nokta/virgül farkından yanlış okunabilir; veri dosyalarında `CultureInfo.InvariantCulture` kullanılmalıdır.',
      },
    ],
    codeTitle: 'C# Tür Dönüşümü Uygulama Örneği',
    codeExample: `using System;

class Program {
    static void Main() {
        // 1. Cast vs Convert
        double deger = 2.5;
        int kesilen = (int)deger;                // 2
        int yuvarlanan = Convert.ToInt32(deger); // 2 (Banker's Rounding)

        // 2. Güvenli Parse (TryParse)
        string girdi = "450";
        if (int.TryParse(girdi, out int fiyat)) {
            Console.WriteLine($"Fiyat: {fiyat}");
        }

        // 3. Taşma (Overflow) Kontrolü
        int max = int.MaxValue;
        try {
            checked { int tasan = max + 1; } // OverflowException fırlatır
        } catch (OverflowException) {
            Console.WriteLine("Tam sayı taşması yakalandı!");
        }

        // 4. Boxing & Pattern Matching
        object kutu = 42; // Boxing
        if (kutu is int acilan) {
            Console.WriteLine($"Unboxing: {acilan}");
        }
    }
}`,
  },

  java: {
    headline: 'Java — JVM, İlkel Türler ve Sarmalayıcı (Wrapper) Sınıflar',
    overview:
      'Java statik ve güçlü bir dildir; `char` dışında işaretsiz (unsigned) tamsayı türü bulunmaz ve ilkel türlerle sarmalayıcı sınıflar (`int` ↔ `Integer`) arasında belirgin dönüşüm kuralları işler.',
    simpleAnalogy:
      'Küçük bardaktan büyük sürahiye su dökmek (Widening) otomatik ve güvenlidir; büyük sürahiden küçük bardağa dökmek (Narrowing) ise taşma riskini bilerek açık onay vermeni ister.',
    implicitTitle: 'İlkel (Primitive) Genişletme ve Daraltma',
    implicitPoints: [
      {
        label: 'Widening (Örtük Genişletme)',
        detail:
          '`byte` (8) → `short` (16) → `int` (32) → `long` (64) → `float` (32) → `double` (64) yönünde otomatik gerçekleşir.',
      },
      {
        label: 'char ↔ short İstisnası',
        detail:
          '`char` 16-bit işaretsiz (0..65.535), `short` işaretlidir (-32.768..32.767). İkisi arasında örtük dönüşüm yapılamaz, açık cast gerekir.',
      },
      {
        label: 'Narrowing (Açık Daraltma)',
        detail:
          'Büyükten küçüğe geçerken `(byte)130` gibi açık cast gerekir; değer sığmazsa ikili sistemde taşma oluşur (`(byte)130` → `-126`).',
      },
    ],
    explicitTitle: 'Autoboxing, Parse ve Referans Dönüşümleri',
    explicitPoints: [
      {
        label: 'parseInt() vs valueOf()',
        detail:
          '`Integer.parseInt("10")` ilkel `int` döndürür; `Integer.valueOf("10")` ise `Integer` nesnesi döndürür (`-128..127` önbellekten gelir).',
      },
      {
        label: 'Güvenli Metin Çevirimi',
        detail:
          '`String.valueOf(obj)` gelen referans `null` olsa bile `"null"` metni üretir ve çökmez (`obj.toString()` ise hata verir).',
      },
      {
        label: 'Modern instanceof Eşleme',
        detail:
          'Alt→üst (Upcasting) örtüktür; üst→alt (Downcasting) için Java 16+ `if (veri instanceof String s)` kalıbı `ClassCastException` riskini sıfırlar.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: 'Null Unboxing Tuzağı',
        detail:
          '`Integer x = null; int y = x;` derlenir ancak çalışma zamanında `x.intValue()` çağrıldığı için `NullPointerException` fırlatır.',
      },
      {
        label: 'Integer Önbellek Karşılaştırması',
        detail:
          '`-128..127` dışındaki `Integer` nesnelerinde `==` adres karşılaştırıp `false` dönebilir; değer eşitliği için her zaman `.equals()` kullanılır.',
      },
      {
        label: 'Hatalı Downcast',
        detail:
          '`instanceof` kontrolü yapmadan doğrudan `(String) obj` yazmak çalışma zamanında `ClassCastException` ile programı durdurur.',
      },
    ],
    codeTitle: 'Java Tür Dönüşümü Uygulama Örneği',
    codeExample: `public class TurDonusumu {
    public static void main(String[] args) {
        // 1. Narrowing ve taşma
        int buyuk = 130;
        byte kucuk = (byte) buyuk; // -126 (veri kaybı)

        // 2. String <-> Sayı
        int sayi = Integer.parseInt("2026");
        double ondalik = Double.parseDouble("19.99");
        String metin = String.valueOf(sayi); // null gelirse "null" döner, hata vermez

        // 3. Güvenli Referans Dönüşümü (Pattern Matching for instanceof)
        Object veri = "KodAtölyesi";
        if (veri instanceof String s) {
            System.out.println(s.toUpperCase());
        }
    }
}`,
  },

  python: {
    headline: 'Python — Dinamik ama Güçlü Tip Sistemi',
    overview:
      'Python’da değişkenlerin değil, bellekteki nesnelerin türü vardır (dinamik). Ancak Python uyumsuz türler arasında sessiz dönüşüm yapmaz (güçlü); örneğin `"10" + 5` doğrudan `TypeError` üretir.',
    simpleAnalogy:
      'Python seni gereksiz tür bildirimleriyle yormaz ama elma ile sayıyı gizlice toplamaya da izin vermez; dönüştürmek istediğinde `int()`, `float()`, `str()` gibi açık kapıları kullanırsın.',
    implicitTitle: 'Örtük Dönüşüm (Numeric Tower)',
    implicitPoints: [
      {
        label: 'Sayısal Kule Kuralı',
        detail:
          'Örtük dönüşüm yalnızca sayısal hiyerarşide gerçekleşir: `bool` → `int` → `float` → `complex`.',
      },
      {
        label: 'bool, int’in Alt Sınıfıdır',
        detail:
          '`issubclass(bool, int) == True` olduğu için `True` değeri `1`, `False` değeri `0` gibi davranır (`True + True == 2`).',
      },
    ],
    explicitTitle: 'Açık Dönüşüm (Constructor Fonksiyonları)',
    explicitPoints: [
      {
        label: 'Sayısal ve Taban Dönüşümü',
        detail:
          '`int(x, base=10)`, `float(x)`, `complex(r, i)` kullanılır; `int("1010", 2)` ikilikten, `int("FF", 16)` onaltılıktan çevirir.',
      },
      {
        label: 'Metin, Koleksiyon ve Doğruluk',
        detail:
          '`str()`, `list()`, `tuple()`, `set()`, `dict()` ile dönüşüm yapılır. `bool(x)` yalnızca `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()` ve `None` için `False` döner.',
      },
      {
        label: 'Özel Metotlar (Dunder Methods)',
        detail:
          'Kendi sınıflarına `__int__`, `__float__`, `__str__` ve `__bool__` ekleyerek Python’un yerleşik dönüşümlerini destekleyebilirsin.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: 'Ondalıklı Metinden Doğrudan int()',
        detail:
          '`int("3.14")` doğrudan `ValueError` verir! Önce `float("3.14")`, sonra `int(...)` şeklinde iki adımda dönüştürülmelidir.',
      },
      {
        label: 'bool("False") Tuzağı',
        detail:
          'Boş olmayan her metin Truthy’dir; bu yüzden `bool("False")` ve `bool("0")` ifadeleri `True` sonucunu döndürür.',
      },
      {
        label: 'None Dönüşümü',
        detail:
          '`int(None)` veya `float(None)` doğrudan `TypeError` üretir; dönüşüm öncesi `is not None` kontrolü gerekir.',
      },
    ],
    codeTitle: 'Python Tür Dönüşümü Uygulama Örneği',
    codeExample: `# 1. Örtük dönüşüm (bool -> int -> float)
sonuc = True + 4 + 2.5  # 7.5 (float)

# 2. Taban dönüşümü
ikilik = int("1101", 2)   # 13
hex_sayi = int("1A", 16)  # 26

# 3. Ondalıklı string'i int yapma
metin = "45.8"
tam_sayi = int(float(metin))  # 45

# 4. Koleksiyon dönüşümü (Tekrarlanan elemanları temizleme)
liste = [1, 2, 2, 3, 3, 3]
benzersiz = list(set(liste))  # [1, 2, 3]`,
  },

  javascript: {
    headline: 'JavaScript — Type Coercion ve Zayıf Tip Tuzakları',
    overview:
      'JavaScript dinamik ve zayıf tip sistemine sahiptir. Motor (örneğin V8), uyumsuz türlerle karşılaştığında arka planda `ToPrimitive`, `ToString`, `ToNumber` ve `ToBoolean` işlemleriyle türleri birbirine zorlar (Type Coercion).',
    simpleAnalogy:
      'JavaScript, program durmasın diye farklı türleri elinden geldiğince birbirine uydurmaya çalışır; bu esnekliği kontrol altında tutmanın altın kuralı her zaman açık dönüşüm ve `===` kullanmaktır.',
    implicitTitle: 'Örtük Dönüşüm (Type Coercion) Kuralları',
    implicitPoints: [
      {
        label: '+ Operatörünün İkili Rolü',
        detail:
          'Taraflardan biri metinse diğerini de metin yapıp birleştirir (`"5" + 3` → `"53"`).',
      },
      {
        label: 'Diğer Matematiksel Operatörler',
        detail:
          '`-`, `*`, `/`, `%` her iki tarafı da sayıya (`ToNumber`) çevirir (`"5" - 3` → `2`, `"10" * "2"` → `20`).',
      },
      {
        label: 'Falsy Değerler',
        detail:
          'Yalnızca `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN` falsy kabul edilir. Boş dizi `[]` ve boş nesne `{}` Truthy’dir!',
      },
    ],
    explicitTitle: 'Açık Dönüşümler ve Güvenli Kısayollar',
    explicitPoints: [
      {
        label: 'Number(x) vs parseInt(x, 10)',
        detail:
          '`Number("42px")` → `NaN` döner (tüm metin sayı olmalı); `parseInt("42px", 10)` baştaki sayıyı (`42`) okur. Taban (`10`) her zaman belirtilmelidir.',
      },
      {
        label: 'Boş ve Null Değerler',
        detail:
          '`Number("")` → `0`, `Number(null)` → `0`, `Number(undefined)` → `NaN` sonucunu üretir.',
      },
      {
        label: 'Kısayol ve Güvenli String()',
        detail:
          '`+"42"` sayıya, `!!deger` boolean’a çevirir. `String(x)` `null`/`undefined` için güvenlidir; `x.toString()` ise bunlarda hata verir.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: '== vs === Farkı',
        detail:
          'Gevşek `==` karşılaştırma öncesi dönüşüm yapar (`"" == 0` → `true`, `null == undefined` → `true`). Daima sıkı `===` kullanılmalıdır.',
      },
      {
        label: 'NaN Özelliği',
        detail:
          '`typeof NaN === "number"` ve `NaN === NaN` sonucu `false` döner! Doğru kontrol için daima `Number.isNaN(x)` kullanılır.',
      },
      {
        label: 'BigInt Kısıtlaması',
        detail:
          '`10n + 5` ifadesi `TypeError` verir; `BigInt` ile normal `Number` örtük olarak toplanamaz.',
      },
    ],
    codeTitle: 'JavaScript Tür Dönüşümü Uygulama Örneği',
    codeExample: `// 1. Coercion farkı
console.log("10" + 5);      // "105"
console.log("10" - 5);      // 5
console.log(true + true);   // 2

// 2. Number vs parseInt
console.log(Number("120px"));             // NaN
console.log(parseInt("120px", 10));       // 120
console.log(Number.isNaN(Number("abc"))); // true

// 3. Güvenli açık dönüşümler
let bos = null;
console.log(String(bos));   // "null" (hata vermez)
console.log(Boolean([]));   // true (boş dizi truthy'dir)`,
  },

  php: {
    headline: 'PHP — Type Juggling ve Modern Strict Mode',
    overview:
      'PHP geleneksel olarak dinamik ve zayıf türlü bir dildir; ancak PHP 7 ve PHP 8 sürümleriyle birlikte katı tip güvenliği (`strict_types=1`) ve daha öngörülebilir karşılaştırma kuralları kazanmıştır.',
    simpleAnalogy:
      'PHP metin birleştirme (`.`) ile toplamayı (`+`) ayırdığı için karışıklık çıkarmaz; dosya başına `declare(strict_types=1);` eklediğinde ise profesyonel bir güvenlik kilidi açılır.',
    implicitTitle: 'Örtük Dönüşüm (Type Juggling) & PHP 8',
    implicitPoints: [
      {
        label: 'Nokta (.) ve Artı (+) Ayrımı',
        detail:
          'Metin birleştirme `.` ile, toplama `+` ile yapılır: `"10" + 5` her zaman `15`, `"10" . 5` ise `"105"` olur.',
      },
      {
        label: 'PHP 8 Güvenlik İyileştirmesi',
        detail:
          'Sayısal olmayan metinle toplama (`"elma" + 5`) artık `TypeError` fırlatır; `"10 elma" + 5` ise `15` verir ama `E_WARNING` üretir.',
      },
      {
        label: 'Gevşek Karşılaştırma Düzeltmesi',
        detail:
          'PHP 7’de `true` olan `0 == "abc"` ifadesi PHP 8’de `false` olarak düzeltilmiştir; yine de her zaman `===` önerilir.',
      },
    ],
    explicitTitle: 'Açık Dönüşüm ve strict_types=1',
    explicitPoints: [
      {
        label: 'Cast Operatörleri',
        detail:
          '`(int)`, `(float)`, `(string)`, `(bool)`, `(array)` ve `(object)` ile net dönüşümler yapılır (`(object)$dizi` ilişkisel diziyi nesneye çevirir).',
      },
      {
        label: 'Fonksiyonlar ve settype()',
        detail:
          '`intval()`, `floatval()`, `strval()`, `boolval()` yanında `settype($x, "integer")` değişkenin türünü yerinde kalıcı olarak değiştirir.',
      },
      {
        label: 'declare(strict_types=1);',
        detail:
          'Dosyanın en üstüne eklendiğinde fonksiyon parametre ve dönüşlerinde otomatik dönüşümü kapatır; `int` bekleyen yere `"5"` gelirse `TypeError` fırlatır.',
      },
    ],
    pitfallTitle: 'Kritik Tuzaklar ve Kenar Durumlar',
    pitfallPoints: [
      {
        label: 'Katı Mod Dosya Bazlıdır',
        detail:
          '`declare(strict_types=1);` yalnızca yazıldığı dosyanın yaptığı çağrıları etkiler; bu yüzden her PHP dosyasının en başında bulunmalıdır.',
      },
      {
        label: 'Boolean Dönüşümünde "0" Metni',
        detail:
          'PHP’de `(bool)"0"` ifadesi `false` döner! Formdan gelen `"0"` değerini boş sanmamak için `empty()` yerine sıkı kontrol kullanılmalıdır.',
      },
      {
        label: 'Form Verileri Daima String’dir',
        detail:
          '`$_GET` ve `$_POST` ile gelen tüm değerler metin (`string`) olarak ulaşır; sayısal işlemlerden önce `filter_var` veya `(int)` ile doğrulanmalıdır.',
      },
    ],
    codeTitle: 'Modern PHP 8 Tür Dönüşümü Uygulama Örneği',
    codeExample: `<?php
declare(strict_types=1);

// 1. Açık Dönüşüm (Type Casting)
$fiyat = "149.90";
$ondalik = (float)$fiyat; // 149.9
$tam = (int)$ondalik;     // 149

// 2. Nesne <-> Dizi dönüşümü
$dizi = ["dil" => "PHP", "surum" => 8];
$nesne = (object)$dizi;
echo $nesne->dil; // PHP

// 3. Strict mode fonksiyon kontrolü
function topla(int $a, int $b): int {
    return $a + $b;
}
// topla("5", 10); // strict_types=1 olduğu için TypeError verir!
echo topla((int)"5", 10); // 15
?>`,
  },

  sql: {
    headline: 'SQL (PostgreSQL / ANSI SQL) — Şema Tabanlı Katı Dönüşümler',
    overview:
      'SQL, veritabanı şemasına bağlı statik ve katı sütun türleriyle çalışır. Özellikle PostgreSQL, veri bütünlüğünü korumak adına belirsiz örtük dönüşümleri reddeder ve açık tip dönüşümü ister.',
    simpleAnalogy:
      'Veritabanı bir arşiv kasası gibidir: tarih rafına gelişigüzel metin koymaz, önce `CAST` veya `::` ile doğru formata çevirirsin; arama yaparken de indeks etiketini bozacak dönüşümleri sütuna değil aranan değere uygularsın.',
    implicitTitle: 'Temel Dönüşüm Sözdizimleri',
    implicitPoints: [
      {
        label: 'ANSI SQL Standardı (CAST)',
        detail:
          'Tüm ilişkisel veritabanlarında (PostgreSQL, Oracle, SQL Server, MySQL) taşınabilirdir: `CAST(ifade AS hedef_tür)`.',
      },
      {
        label: 'PostgreSQL Kısayolu (::)',
        detail:
          'PostgreSQL ve Supabase projelerinde en yaygın ve özlü yazım biçimidir: `\'2026-12-04\'::DATE` veya `\'199.95\'::NUMERIC(10, 2)`.',
      },
    ],
    explicitTitle: 'Biçimlendirmeli Dönüşümler ve Kesinlik',
    explicitPoints: [
      {
        label: 'TO_CHAR / TO_DATE / TO_TIMESTAMP',
        detail:
          'PostgreSQL ve Oracle’da tarih/sayıyı özel formata çevirmek (`TO_CHAR`) veya özel formatlı metni tarihe dönüştürmek (`TO_DATE`) için kullanılır.',
      },
      {
        label: 'TO_NUMBER',
        detail:
          'Binlik ayraçlı veya para birimli metinleri (`\'12.450,75\'`) kalıp belirterek güvenli biçimde sayıya çevirir.',
      },
      {
        label: 'Finansal Verilerde NUMERIC',
        detail:
          'Para biriminde `FLOAT` yerine kesin ondalıklı `NUMERIC(10, 2)` / `DECIMAL(10, 2)` kullanılır. `CAST(12.6 AS INTEGER)` yuvarlarken (`13`), `TRUNC(12.6)` keser (`12`).',
      },
    ],
    pitfallTitle: 'Kritik Veritabanı Tuzakları',
    pitfallPoints: [
      {
        label: 'İndeks İptali Tuzağı (SARGable Sorgular)',
        detail:
          '`WHERE siparis_tarihi::TEXT LIKE \'2026-12%\'` yazmak B-Tree indeksini devre dışı bırakıp tüm tabloyu tarar; dönüşüm sütuna değil aranan sınıra uygulanmalıdır.',
      },
      {
        label: 'NULL Yayılımı',
        detail:
          '`NULL` herhangi bir türe dönüştürüldüğünde sonuç yine `NULL` olur (`CAST(NULL AS INTEGER)` → `NULL`); varsayılan için `COALESCE` gerekir.',
      },
      {
        label: 'Tamsayı Bölmesi Kesilmesi',
        detail:
          'PostgreSQL’de `7 / 2` ifadesi `3` döndürür; ondalıklı oran için en az bir taraf `::NUMERIC` yapılmalıdır (`7::NUMERIC / 2` → `3.5`).',
      },
    ],
    codeTitle: 'SQL (PostgreSQL / ANSI) Tür Dönüşümü Örneği',
    codeExample: `-- 1. ANSI SQL vs PostgreSQL kısayolu
SELECT
    CAST('2026-12-04' AS DATE) AS ansi_tarih,
    '2026-12-04'::DATE         AS pg_tarih,
    '199.95'::NUMERIC(10, 2)   AS fiyat;

-- 2. Özel formatlı dönüşümler (PostgreSQL / Oracle)
SELECT
    TO_CHAR(CURRENT_TIMESTAMP, 'DD.MM.YYYY HH24:MI') AS formatli_zaman,
    TO_DATE('04/12/2026', 'DD/MM/YYYY')              AS tarih_nesnesi,
    TO_NUMBER('12.450,75', '99G999D99')              AS sayisal_tutar;

-- 3. İndeks dostu (DOĞRU) vs İndeks bozan (YANLIŞ) sorgu
-- YANLIŞ: siparis_tarihi sütunu cast edildiği için indeks kullanılamaz
-- SELECT * FROM siparisler WHERE siparis_tarihi::TEXT LIKE '2026-12%';

-- DOĞRU: Sütuna dokunmadan aralık verilir
SELECT * FROM siparisler
WHERE siparis_tarihi >= '2026-12-01'::DATE
  AND siparis_tarihi <  '2027-01-01'::DATE;`,
  },
};
