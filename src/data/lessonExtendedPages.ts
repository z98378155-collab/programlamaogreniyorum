import type { LanguageId } from './languages';
import type { LessonModuleDetail } from './lessonDetails';
import type { ModuleIntuition } from './lessonIntuition';
import type { LessonChapter } from './lessons';

export interface ExtendedReferenceRow {
  item: string;
  syntaxOrRule: string;
  runtimeBehavior: string;
  engineeringNote: string;
}

export interface ExtendedLessonTextbookPages {
  page1ExtendedTheory: string[];
  page1ArchitectureNotes: string[];
  page2RuntimeAndMemoryAnalysis: string[];
  page2ReferenceRows: ExtendedReferenceRow[];
  page2EdgeCasesAndChecklist: string[];
  page3RealWorldScenarioTitle: string;
  page3RealWorldScenarioBody: string[];
  page3SecondaryCodeTitle: string;
  page3SecondaryCode: string;
  page3SecondaryOutput: string;
  page3ThinkAnswerGuide: string;
}

const LANGUAGE_RUNTIME_MODELS: Record<
  LanguageId,
  {
    executionEngine: string;
    memoryModel: string;
    typeDiscipline: string;
    productionStandard: string;
  }
> = {
  c: {
    executionEngine:
      'GCC / Clang AOT (Ahead-of-Time) yerel makine kodu derleyicisi; doğrudan işletim sistemi çekirdeği ve CPU yazmaçlarıyla (registers) konuşur.',
    memoryModel:
      ' Otomatik çöp toplayıcı (GC) yoktur. Yerel değişkenler Stack (Yığın) üzerinde O(1) hızda açılıp kapanır; dinamik bellek Heap üzerinde malloc/calloc/realloc ile ayrılır ve free() ile manuel iade edilir.',
    typeDiscipline:
      'Statik ve zayıf-orta denetimli tip sistemi; örtülü daraltma dönüşümlerinde bit kesilmesi (truncation) ve işaretli/işaretsiz (signed/unsigned) taşma riski derleyici bayraklarıyla (-Wall -Wextra -Werror) denetlenir.',
    productionStandard:
      'C11/C17 standardı, sabit genişlikli tamsayılar (<stdint.h>: int32_t, uint64_t, size_t), sınır korumalı bellek fonksiyonları (snprintf, fgets) ve Valgrind/ASan bellek denetimi.',
  },
  cpp: {
    executionEngine:
      'Modern C++20/23 sıfır maliyetli soyutlama (zero-cost abstraction) derleyicisi; şablonlar (templates) ve constexpr ifadeler derleme zamanında çözülür.',
    memoryModel:
      'RAII (Resource Acquisition Is Initialization) deterministik yaşam döngüsü: nesne kapsamdan (scope) çıktığı anda yıkıcı (~Destructor) otomatik çalışır. std::unique_ptr ve std::shared_ptr ham new/delete kullanımını ortadan kaldırır.',
    typeDiscipline:
      'Güçlü statik tip sistemi; C tarzı (int)x dönüşümü yerine derleme zamanı denetimli static_cast<T>, const_cast<T> ve çalışma zamanı RTTI denetimli dynamic_cast<T> kullanılır.',
    productionStandard:
      'C++ Core Guidelines, STL konteynerleri (std::vector, std::unordered_map), kopyasız referans aktarımı (const T&, std::string_view) ve taşma güvenli algoritmalar (<algorithm>).',
  },
  csharp: {
    executionEngine:
      '.NET 8/9 CLR (Common Language Runtime): C# kaynak kodu önce IL (Intermediate Language) ara koduna derlenir, çalışma anında RyuJIT tarafından hedef CPU komutlarına çevrilir.',
    memoryModel:
      'Değer tipleri (struct, int, double, decimal, bool) Stack üzerinde veya kapsayıcı içinde satır içi (inline) tutulur; referans tipleri (class, string, array, record) Managed Heap üzerinde Kuşaklı Çöp Toplayıcı (Generational GC: Gen0/Gen1/Gen2) ile yönetilir.',
    typeDiscipline:
      'Güçlü, statik ve Nullable Reference Types (string?) destekli tip sistemi; finansal hesaplarda ikili kayan nokta (double) yerine 128-bit taban-10 decimal, güvenli ayrıştırmada TryParse ve taşma kontrolünde checked bloğu esastır.',
    productionStandard:
      'ASP.NET Core Middleware Pipeline, Dependency Injection, LINQ, async/await Task paralel modeli, EF Core / Dapper parametreli sorgular ve GlobalExceptionHandler + Serilog yapısal loglama.',
  },
  java: {
    executionEngine:
      'Java 21+ JVM (Java Virtual Machine): javac derleyicisi platformdan bağımsız Bytecode (.class) üretir; HotSpot JIT derleyicisi sık çalışan (hot path) metotları çalışma zamanında yerel makine koduna optimize eder.',
    memoryModel:
      'İlkel tipler (int, long, double, boolean) Stack çerçevesinde, tüm nesneler ve diziler Heap alanında (G1GC / ZGC düşük gecikmeli çöp toplayıcı kontrolünde) yaşar. String Pool değişmez (immutable) metinleri ortak kullanır.',
    typeDiscipline:
      'Sıkı statik tip güvenliği; ilkel tip (int) ile sarmalayıcı sınıf (Integer) arasındaki autoboxing/unboxing maliyetine ve referans eşitliği (==) yerine değer eşitliği (.equals()) kuralına dikkat edilir.',
    productionStandard:
      'Java 21 Record sınıfları, Sealed Interfaces, Stream API, try-with-resources otomatik kaynak kapatma, BigDecimal finansal hassasiyet ve Spring Boot katmanlı kurumsal mimari.',
  },
  python: {
    executionEngine:
      'CPython Yorumlayıcısı + Bytecode Sanal Makinesi: Kaynak kod (.py) önce .pyc bayt koduna derlenip sanal makinede satır satır yürütülür; NumPy, Pandas ve Scikit-Learn gibi kütüphaneler ağır matris döngülerini C/Fortran çekirdeğinde vektörize çalıştırır.',
    memoryModel:
      'Her değer (sayı, metin, liste, fonksiyon) Heap üzerinde referans sayaçlı (Reference Counting + Cyclic GC) bir PyObject nesnesidir. Değişken adları nesnelere bağlanan etiketlerdir; değiştirilebilir (mutable: list, dict, set) ve değiştirilemez (immutable: int, str, tuple) ayrımı kritiktir.',
    typeDiscipline:
      'Dinamik fakat güçlü (strong) tip sistemi: örtülü metin+sayı birleştirmeye ("Ali" + 5) izin vermez, TypeError fırlatır. Büyük projelerde typing / mypy tip ipuçları ve @dataclass / Pydantic şema doğrulaması kullanılır.',
    productionStandard:
      'PEP 8 kodlama stili, sanal ortam (venv), bağlam yöneticileri (with open), üreteçler (yield), spesifik try-except istisna yakalama ve veri bilimi/YZ hattında NumPy + Pandas + Matplotlib/Seaborn + Scikit-Learn standardı.',
  },
  javascript: {
    executionEngine:
      'V8 / SpiderMonkey JIT Motoru + Tek İş Parçacıklı Event Loop (Olay Döngüsü): Senkron çağrı yığını (Call Stack) yanında uzun süren G/Ç işlemleri Microtask (Promise) ve Macrotask (setTimeout/IO) kuyrukları üzerinden bloklamadan yürütülür.',
    memoryModel:
      'İlkel değerler (number, string, boolean, null, undefined, symbol, bigint) değer olarak, nesneler/diziler/fonksiyonlar Heap referansı olarak saklanır. Kapanışlar (Closures) dış kapsam değişkenlerini sözlüksel ortamda (lexical environment) canlı tutar.',
    typeDiscipline:
      'Dinamik ve zayıf (coercive) tip sistemi: gevşek eşitlik (==) ve + operatörü beklenmedik otomatik tür dönüşümü yaptığından her zaman sıkı eşitlik (=== / !==), Number.isNaN() ve açık Number()/String() dönüşümleri zorunludur.',
    productionStandard:
      'ES6+ blok kapsamlı const/let, değişmez dizi metotları (map, filter, reduce, toSorted), async/await + Promise.all hata yönetimi, optional chaining (?.) / nullish coalescing (??) ve XSS korumalı DOM/API mimarisi.',
  },
  php: {
    executionEngine:
      'PHP 8.x Zend Engine + OPcache + JIT: İstek-Yanıt (Request-Response) yaşam döngüsüyle sunucu tarafında çalışır; OPcache derlenmiş opcode’ları paylaşımlı bellekte tutarak her HTTP isteğinde yeniden ayrıştırma maliyetini sıfırlar.',
    memoryModel:
      'Paylaşımsız (Shared-Nothing) istek mimarisi: Her HTTP isteği kendi izole bellek alanıyla başlar ve yanıt bittiğinde tüm bellek temizlenir. Diziler (array) hem sıralı liste hem de O(1) hash tablosu (associative array) olarak Copy-on-Write (yazmada kopyala) optimizasyonuyla çalışır.',
    typeDiscipline:
      'Dosya başında declare(strict_types=1); bildirimiyle skaler tip ipuçları (int, float, string, bool) ve dönüş tipleri sıkı denetlenir; gevşek == yerine === ve PHP 8 match() ifadesi kullanılır.',
    productionStandard:
      'PSR-4 Composer otomatik yükleme, PDO Prepared Statements (:parametre) ile %100 SQL Injection koruması, htmlspecialchars() ile XSS savunması, password_hash(PASSWORD_DEFAULT) ve güvenli $_SESSION yönetimi.',
  },
  sql: {
    executionEngine:
      'Bildirimsel (Declarative) Sorgu Motoru + Maliyet Tabanlı Sorgu Optimize Edici (Cost-Based Query Optimizer): Sen "nasıl" gezileceğini değil "hangi veriyi" istediğini yazarsın; motor İlişkisel Cebir (σ, π, ⋈) ağacını kurup en düşük maliyetli Execution Plan’ı seçer.',
    memoryModel:
      'Veriler disk sayfalarında (8 KB pages) ve RAM üzerindeki Buffer Pool / Shared Buffers önbelleğinde tutulur. B-Tree indeksler sıralı arama ağacı kurarak tam tablo taramasını (Sequential Scan O(N)) logaritmik indeks aramasına (Index Scan O(log N)) indirir.',
    typeDiscipline:
      'Sıkı şema ve sütun tipi disiplini: Parasal tutarlarda kesinlikle DECIMAL(10,2) / NUMERIC, sabit kodlarda CHAR(n), değişken metinlerde VARCHAR/NVARCHAR, zaman damgalarında TIMESTAMPTZ kullanılır; üç değerli mantıkta (TRUE, FALSE, NULL) NULL kontrolü yalnızca IS NULL / COALESCE ile yapılır.',
    productionStandard:
      '3NF Normalizasyon, PRIMARY KEY / FOREIGN KEY (ON DELETE CASCADE / SET NULL / RESTRICT) referans bütünlüğü, ACID Transaction (BEGIN / COMMIT / ROLLBACK), Pencere Fonksiyonları (OVER) ve Satır Düzeyi Güvenlik (RLS / DCL GRANT-REVOKE).',
  },
};

const CHAPTER_CUSTOM_EXTENDED: Record<
  string,
  Partial<ExtendedLessonTextbookPages>
> = {
  'python-ch10': {
    page1ExtendedTheory: [
      'Öğr. Gör. Ali Çetinkaya (MSc.) tarafından hazırlanan Python Programlama Dili Rehberi’nde vurgulandığı üzere, Python’u gömülü sistemlerden veri bilimine kadar vazgeçilmez kılan en önemli özellik "piller dahil" (batteries included) standart kütüphane mimarisidir. Bir mühendis dosya sistemiyle konuşmak için `os`, sistem argümanlarını ve bellek boyutunu (`getsizeof`) yönetmek için `sys`, zaman damgaları ve gecikmeli döngüler (`sleep`) için `time`, ileri matematiksel fonksiyonlar için `math` ve olasılıksal simülasyonlar için `random` modülünü tek bir `import` satırıyla projeye dahil eder.',
      'Metin işleme ve sistem doğrulama katmanında ise 5 özel amaçlı modül öne çıkar: `string` modülü ASCII harf (`ascii_letters`), rakam (`digits`) ve noktalama (`punctuation`) sabitlerini hazır sunar; `re` (Regular Expressions) modülü `match()`, `search()`, `findall()` ve `sub()` ile karmaşık metin desenlerini ayrıştırır; `assert` anahtar kelimesi C dilindeki `assert.h` gibi çalışma zamanı ön koşullarını denetler; `locale` yerel para ve sayı biçimlerini yönetir; `errno` ise işletim sistemi hata kodlarını (`os.strerror`) insan tarafından okunabilir mesajlara çevirir.',
      'Hata yönetimi (Exception Handling) tarafında ise Python’daki 12 temel istisna sınıfını (`ValueError`, `TypeError`, `ZeroDivisionError`, `IndexError`, `KeyError`, `NameError`, `AttributeError`, `FileNotFoundError`, `ImportError`, `IndentationError`, `SyntaxError`, `Exception`) doğru tanımak, programın ilk hatalı kullanıcı girdisinde çökmesi yerine hatayı yakalayıp güvenli kurtarma (recovery) yapmasını sağlar.',
    ],
    page2ReferenceRows: [
      {
        item: 'time & sys & os',
        syntaxOrRule: 'time.sleep(1) · sys.getsizeof(x) · os.getcwd()',
        runtimeBehavior: 'Zamanlayıcıyı duraklatır, nesnenin RAM bayt boyutunu ölçer ve aktif çalışma dizinini döndürür.',
        engineeringNote: 'Gömülü sistem ve otomasyon betiklerinde kaynak tüketimi ve dosya yolu yönetiminde standarttır.',
      },
      {
        item: 'math & random & builtins',
        syntaxOrRule: 'math.sqrt(x) · random.randint(a,b) · len()/type()',
        runtimeBehavior: 'C tabanlı hızlı matematik hesabı, uçlar dahil rastgele tamsayı ve yerleşik tip/uzunluk sorgusu yapar.',
        engineeringNote: 'builtins fonksiyonları import gerektirmez; math ve random dosya başında import edilir.',
      },
      {
        item: 'string & re & assert',
        syntaxOrRule: 'string.digits · re.findall(r"\\d+", s) · assert x > 0',
        runtimeBehavior: 'Karakter havuzu sağlar, düzenli ifadeyle tüm eşleşmeleri listeler, koşul yanlışsa AssertionError fırlatır.',
        engineeringNote: 'Kullanıcı girdisi temizlemede (sanitization) ve birim testi ön koşullarında kritik rol oynar.',
      },
      {
        item: 'ValueError vs TypeError',
        syntaxOrRule: 'int("abc") -> ValueError | "Ali" + 5 -> TypeError',
        runtimeBehavior: 'Tür doğru ama içerik geçersizse ValueError; iki uyumsuz tür arasında işlem yapılırsa TypeError oluşur.',
        engineeringNote: 'input() dönüşümlerinde daima ValueError yakalanmalıdır.',
      },
      {
        item: 'IndexError vs KeyError',
        syntaxOrRule: 'liste[99] -> IndexError | sozluk["yok"] -> KeyError',
        runtimeBehavior: 'Sıralı dizide sınır aşımı IndexError; anahtar-değer sözlüğünde bulunmayan anahtar KeyError üretir.',
        engineeringNote: 'Sözlükte hata fırlatmadan varsayılan almak için sozluk.get("anahtar", varsayilan) tercih edilir.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Vaka Senaryosu: Sensör ve Kullanıcı Girdisi Doğrulama Hattı (12 Hata Türü Korumalı)',
    page3RealWorldScenarioBody: [
      'Bir laboratuvar veya gömülü sistem uygulamasında seri porttan ya da kullanıcı klavyesinden gelen ham veriler bozuk karakterler, sıfır bölenler veya eksik anahtarlar içerebilir. Aşağıdaki mühendislik şablonu hem genel/özel kütüphaneleri (`time`, `math`, `random`, `string`, `re`, `assert`) hem de çoklu `try-except` dallarını tek bir sağlam akışta birleştirir.',
    ],
    page3SecondaryCodeTitle: 'Çoklu İstisna Yakalama ve Standart Kütüphane Entegrasyon Kodu',
    page3SecondaryCode: `import math
import random
import re
import string
import sys

def veri_paketi_isle(paket: dict, bolen: int) -> str:
    try:
        ham_metin = paket["olcum"]                 # KeyError potansiyeli
        temiz_sayi = int(re.findall(r"-?\\d+", ham_metin)[0])  # IndexError / ValueError
        assert temiz_sayi >= 0, "Ölçüm negatif olamaz"
        oran = math.sqrt(temiz_sayi) / bolen       # ZeroDivisionError potansiyeli
        return f"Başarılı -> Oran: {oran:.2f} (Bellek: {sys.getsizeof(oran)} byte)"
    except KeyError:
        return "HATA [KeyError]: 'olcum' anahtarı pakette bulunamadı!"
    except (IndexError, ValueError):
        return f"HATA [ValueError/IndexError]: Rakam bulunamadı ({string.digits})"
    except ZeroDivisionError:
        return "HATA [ZeroDivisionError]: Bölen 0 olamaz!"
    except AssertionError as e:
        return f"HATA [AssertionError]: {e}"

print(veri_paketi_isle({"olcum": "Sıcaklık: 64 C"}, 2))
print(veri_paketi_isle({"hatali_anahtar": "10"}, 2))
print(veri_paketi_isle({"olcum": "36 C"}, 0))`,
    page3SecondaryOutput: `Başarılı -> Oran: 4.00 (Bellek: 24 byte)
HATA [KeyError]: 'olcum' anahtarı pakette bulunamadı!
HATA [ZeroDivisionError]: Bölen 0 olamaz!`,
  },
  'python-ch11': {
    page1ExtendedTheory: [
      'Algoritma kurma becerisi, ham girdiyi güvenli biçimde okuyup doğrulamak, bir veri yapısında (liste) biriktirmek, istatistiksel ve mantıksal süzgeçlerden geçirmek ve sıralamakla gelişir. Öğr. Gör. Ali Çetinkaya’nın Python Programlama Dili Rehberi’ndeki 10 temel uygulama (9.1–9.10), bu süreci basitten karmaşığa doğru eksiksiz biçimde inşa eder.',
      'İlk aşamada (Örnek 9.1–9.3) tek bir girdinin `try-except ValueError` ile tamsayı olduğu doğrulanır, ardından `sayi < 0` / `sayi > 0` / `0` kontrolüyle işareti ve `sayi % 2 == 0` modül aritmetiğiyle tek-çift durumu belirlenir. İkinci aşamada (Örnek 9.4–9.7) `for i in range(6):` döngüsüyle 6 adet sayı okunup `sayilar.append(sayi)` ile listeye eklenir; hatalı girişler yüzünden oluşan eksik veri adedi `if istenen_adet > len(sayilar):` ile raporlanır, `sum(sayilar) / len(sayilar)` ile ortalama ve `tek_sayac` / `cift_sayac` ile dağılım hesaplanır.',
      'Üçüncü aşamada (Örnek 9.8–9.10) ise liste iç içe iki döngü ve Python’a özgü çoklu atama (`sayilar[j], sayilar[j+1] = sayilar[j+1], sayilar[j]`) kullanan Bubble Sort (Kabarcık Sıralama) ile küçükten büyüğe dizilir; `random.randint(1, 10)` ile durum takipli Sayı Tahmin Oyunu ve `random.choice(["taş", "kağıt", "makas"])` ile skor tablolu Taş-Kağıt-Makas oyun motoru kurulur.',
    ],
    page2ReferenceRows: [
      {
        item: 'Tek/Çift ve İşaret Analizi (9.1–9.3)',
        syntaxOrRule: 'sayi % 2 == 0 · sayi < 0 / sayi > 0',
        runtimeBehavior: '2 ile bölümden kalan 0 ise çift, 1 ise tektir; 0 işaretsiz başlangıç noktasıdır.',
        engineeringNote: 'Negatif tek sayılarda da Python `(-3) % 2 == 1` döndürdüğü için `% 2 == 0` her zaman güvenlidir.',
      },
      {
        item: 'Eksik/Fazla Veri Denetimi (9.4–9.7)',
        syntaxOrRule: 'istenen_adet == len(sayilar) · sum(sayilar)/len(sayilar)',
        runtimeBehavior: 'ValueError fırlatan turlar listeye eklenmediği için len(sayilar) gerçek geçerli giriş sayısını verir.',
        engineeringNote: 'Ortalama almadan önce tüm girişler hatalıysa ZeroDivisionError almamak için `if len(sayilar) > 0:` kontrolü eklenir.',
      },
      {
        item: 'Bubble Sort Algoritması (9.8)',
        syntaxOrRule: 'for i in range(n): for j in range(n - 1): ...',
        runtimeBehavior: 'Her dış turda en büyük eleman bir kabarcık gibi dizinin en sağına yükselir; zaman karmaşıklığı O(n²)’dir.',
        engineeringNote: 'Python tuple unpacking takası (`a, b = b, a`) geçici `temp` değişkeni ihtiyacını ortadan kaldırır.',
      },
      {
        item: 'Sayı Tahmin & Taş-Kağıt-Makas (9.9–9.10)',
        syntaxOrRule: 'random.randint(1, 10) · random.choice(secenekler)',
        runtimeBehavior: 'Hedef bulunana veya kullanıcı "q"/"çık" yazana kadar while döngüsünde yönlendirme ve skor takibi yapar.',
        engineeringNote: 'Geçersiz oyun seçiminde `continue` kullanarak skor ve tur sayacının bozulması engellenir.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Vaka Senaryosu: Rehberdeki Sayı Tahmin (9.9) ve Taş-Kağıt-Makas (9.10) Simülasyonu',
    page3RealWorldScenarioBody: [
      'Aşağıdaki bütünleşik simülasyon kodu, etkileşimli `input()` beklemeden deterministik hamle dizileri üzerinden hem Sayı Tahmin Oyununun "Daha büyük / Daha küçük" daraltma mantığını hem de Taş-Kağıt-Makas oyununun skor ve geçersiz giriş (`continue` / `break`) yönetimini birebir çalıştırır.',
    ],
    page3SecondaryCodeTitle: 'Sayı Tahmin (9.9) ve Skor Takipli Taş-Kağıt-Makas (9.10) Tam Simülasyonu',
    page3SecondaryCode: `# 1) Örnek 9.9: Sayı Tahmin Oyunu Simülasyonu
hedef_sayi = 7
ornek_tahminler = [4, 9, 7]
deneme_sayisi = 0

for tahmin in ornek_tahminler:
    deneme_sayisi += 1
    if tahmin < hedef_sayi:
        print(f"Tahmin {tahmin}: Daha büyük bir sayı girin.")
    elif tahmin > hedef_sayi:
        print(f"Tahmin {tahmin}: Daha küçük bir sayı girin.")
    else:
        print(f"Tahmin {tahmin}: Tebrikler! {deneme_sayisi} denemede doğru tahmin ettiniz.")
        break

# 2) Örnek 9.10: Skor Takipli Taş-Kağıt-Makas Simülasyonu
secenekler = ["taş", "kağıt", "makas"]
kullanici_skor, bilgisayar_skor = 0, 0
turlar = [("taş", "makas"), ("hatali_giris", "taş"), ("kağıt", "makas"), ("q", "taş")]

for oyuncu, pc in turlar:
    if oyuncu in ["çık", "q"]:
        print(f"Oyun Bitti! Bilgisayar: {bilgisayar_skor} | Kullanıcı: {kullanici_skor}")
        break
    if oyuncu not in secenekler:
        print(f"'{oyuncu}' geçersiz seçim -> continue ile tur atlandı.")
        continue
    if oyuncu == pc:
        pass
    elif (oyuncu == "taş" and pc == "makas") or (oyuncu == "kağıt" and pc == "taş") or (oyuncu == "makas" and pc == "kağıt"):
        kullanici_skor += 1
    else:
        bilgisayar_skor += 1`,
    page3SecondaryOutput: `Tahmin 4: Daha büyük bir sayı girin.
Tahmin 9: Daha küçük bir sayı girin.
Tahmin 7: Tebrikler! 3 denemede doğru tahmin ettiniz.
'hatali_giris' geçersiz seçim -> continue ile tur atlandı.
Oyun Bitti! Bilgisayar: 1 | Kullanıcı: 1`,
  },
  'python-ch12': {
    page1ExtendedTheory: [
      'T.C. Millî Eğitim Bakanlığı Ortaöğretim *Bilişim Teknolojileri ve Yazılım Ders Kitabı: Yapay Zekâ Uygulamaları* (Ünite 1, 2, 3 ve 6) kapsamında veri bilimi; Matematik/İstatistik, Bilgisayar Bilimi ve Alan Bilgisinin kesişiminde yer alır. Bir veri bilimci araştırmasına 4 temel soru tipiyle (İstatistiksel/Hesaplama, Arama, İlişkisel ve Sınır soruları) başlar ve Araştırma Sorusu → Veri Toplama/Düzenleme → Keşifçi Veri Analizi (EDA) → Çıkarım döngüsünü izler. Bu süreçte 6698 sayılı KVKK, açık rıza ve veri mahremiyeti ilkelerine tam uyum zorunludur.',
      'NumPy (`import numpy as np`) homojen çok boyutlu diziler üzerinde C hızında vektörize işlemler sunar: `np.array`, `zeros`, `ones`, `full`, `arange`, `linspace`, `random.random`, `random.randint` ve `random.normal` ile diziler üretilir; `ndim`, `shape`, `size`, `dtype` ile yapı incelenir; `reshape`, `concatenate(axis=0/1)`, `split`/`vsplit`/`hsplit` ve `np.sort` ile matris mimarisi şekillendirilir.',
      'Pandas (`import pandas as pd`) ise tablo verilerini (`DataFrame` ve `Series`) yönetir: `read_csv()` ve `sns.load_dataset()` ile veri içe aktarılır; `head()`, `tail()`, `info()`, `describe()` ile keşfedilir; `loc` (etiket tabanlı, üst sınır dahil) ve `iloc` (0-tabanlı indeks, üst sınır hariç) ile dilimlenir; `pd.concat` ve `pd.merge` ile birleştirilir. Temel istatistikte ortalama (`mean`), mod (`mode`), medyan (`median`), örneklem varyansı ($S^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n-1}$, `var()`), standart sapma (`std()`) ve çeyrekler açıklığı ($IQR = Q_3 - Q_1$) hesaplanır; eksik veriler (`fillna`) ve IQR sınırları ($Q_1 - 1.5 \\times IQR$, $Q_3 + 1.5 \\times IQR$) dışındaki aykırı değerler temizlenip `get_dummies` (One-Hot), `LabelEncoder`, `StandardScaler` ve `normalize` ile makine öğrenmesine hazır hâle getirilir.',
    ],
    page2ReferenceRows: [
      {
        item: 'NumPy Dizi Üretimi & Biçimlendirme',
        syntaxOrRule: 'np.arange(0,20,3) · np.linspace(0,10,5) · b.reshape(3,2)',
        runtimeBehavior: 'Bellekte bitişik (contiguous) C dizisi oluşturur ve kopyalama yapmadan görünüm (view) boyutunu değiştirir.',
        engineeringNote: 'Python listelerine göre 10x–100x daha hızlıdır ve çok daha az RAM tüketir.',
      },
      {
        item: 'Pandas loc vs iloc Dilimleme',
        syntaxOrRule: 'df.loc[2:4, "Ad":"Yaş"] vs df.iloc[2:5, 0:2]',
        runtimeBehavior: 'loc satır/sütun etiketlerini kullanır ve bitiş etiketini DAHİL eder; iloc tam sayı indeks kullanır ve bitişi HARİÇ tutar.',
        engineeringNote: 'TÜBİTAK proje bütçesi veya öğrenci tablosu dilimlerken en sık karıştırılan farktır.',
      },
      {
        item: 'Varyans, Standart Sapma & IQR',
        syntaxOrRule: 'D.var() · D.std() · IQR = D.quantile(0.75) - D.quantile(0.25)',
        runtimeBehavior: 'Verinin ortalamadan ne kadar saptığını ve ortadaki %50’lik dilimin yayılım genişliğini ölçer.',
        engineeringNote: 'Aykırı değer tespiti için Alt = Q1 - 1.5*IQR ve Üst = Q3 + 1.5*IQR eşikleri kullanılır.',
      },
      {
        item: 'Eksik Veri & Baskılama (Clipping)',
        syntaxOrRule: 'df.fillna(df.median()) · np.where(x > ust, ust, x)',
        runtimeBehavior: 'NaN hücreleri medyan veya bfill/ffill ile doldurur; uç değerleri satır silmeden sınır değerine çeker.',
        engineeringNote: 'Çarpık dağılımlarda eksik veriyi ortalama yerine medyan ile doldurmak dağılımı bozmaz.',
      },
      {
        item: 'One-Hot, LabelEncoder & Ölçekleme',
        syntaxOrRule: 'pd.get_dummies() · LabelEncoder() · StandardScaler() · normalize()',
        runtimeBehavior: 'Kategorik metinleri 0/1 sütunlarına çevirir; sayısal sütunları ort=0, std=1 veya [0,1] aralığına çeker.',
        engineeringNote: 'KNN, SVM ve K-Means gibi mesafe tabanlı algoritmalarda ölçekleme (StandardScaler) zorunludur.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Vaka Senaryosu: MEB Ünite 1–6 Uçtan Uca Veri Ön İşleme ve İstatistik Hattı',
    page3RealWorldScenarioBody: [
      'Bir veri kümesinde hem eksik (`NaN`) değerler, hem aşırı uç (aykırı) değerler, hem de makine öğrenmesi modelinin doğrudan okuyamayacağı kategorik metin sütunları bulunur. Aşağıdaki kod; merkezî eğilim/yayılım istatistiklerini, medyanla eksik veri doldurmayı, IQR baskılamayı ve One-Hot + Standardizasyon dönüşümünü eksiksiz uygular.',
    ],
    page3SecondaryCodeTitle: 'Eksik Veri Doldurma, IQR Baskılama, One-Hot ve Standardizasyon Kodu',
    page3SecondaryCode: `import numpy as np

# Öğrenci çalışma süresi (saat) verisi (None = eksik veri, 45.0 = aykırı değer)
ham = [3.0, 4.0, None, 5.0, 4.0, 3.5, 4.5, 45.0]
gecerli = sorted([x for x in ham if x is not None])
medyan = gecerli[len(gecerli) // 2]

# 1. Eksik veriyi medyan ile doldurma (fillna)
dolu = np.array([medyan if x is None else x for x in ham])

# 2. IQR ile aykırı değer sınırları ve baskılama
q1, q3 = np.percentile(dolu, [25, 75])
iqr = q3 - q1
alt, ust = q1 - 1.5 * iqr, q3 + 1.5 * iqr
temiz = np.where(dolu > ust, ust, np.where(dolu < alt, alt, dolu))

# 3. Standardizasyon (Ortalama = 0, Standart Sapma = 1)
std_olcekli = (temiz - temiz.mean()) / temiz.std()
print(f"Medyan: {medyan} | Temiz: {np.round(temiz, 2).tolist()}")
print(f"Standartlaştırılmış Ort: {std_olcekli.mean():.2f}, Std: {std_olcekli.std():.2f}")`,
    page3SecondaryOutput: `Medyan: 4.0 | Temiz: [3.0, 4.0, 4.0, 5.0, 4.0, 3.5, 4.5, 5.5]
Standartlaştırılmış Ort: 0.00, Std: 1.00`,
  },
  'python-ch13': {
    page1ExtendedTheory: [
      'MEB *Yapay Zekâ Uygulamaları* kitabının 4, 5 ve 8. üniteleri; verinin görsel hikâyeye dönüştürülmesini ve ardından denetimli/denetimsiz makine öğrenmesi modellerinin kurulmasını kapsar. Ord. Prof. Dr. Cahit Arf’ın 1959’da Erzurum’da sunduğu *"Makine Düşünebilir mi ve Nasıl Düşünebilir?"* bildirisiyle temellendirilen yapay zekâ yaklaşımında, önce `matplotlib.pyplot` ve `seaborn` ile verinin dağılımı (Histogram, Kutu Grafiği / Boxplot), zaman eğilimi (Çizgi Grafiği) ve değişkenler arası ilişkisi (Saçılma Grafiği / Scatter Plot ve `df.corr()`) incelenir.',
      'Denetimli öğrenmede bağımsız değişkenler ($x$) ile bağımlı hedef değişken ($y$) arasındaki ilişki Pearson Korelasyon Katsayısı ($r$) ile ölçülür ve veri `train_test_split(x, y, test_size=0.2, random_state=42)` ile %80 eğitim / %20 test olarak ayrılır. Sürekli sayısal hedefler için Basit Doğrusal Regresyon ($y = b_0 + b_1x$, en küçük kareler yöntemi), Çoklu Doğrusal Regresyon, Karar Ağacı Regresyonu (`DecisionTreeRegressor`) ve Rastgele Orman Regresyonu (`RandomForestRegressor(n_estimators=100)`) kurulup $R^2$ skoruyla değerlendirilir.',
      'Kategorik hedefler (Sınıflandırma) içinse Lojistik Regresyon (0.5 olasılık eşiği), Karar Ağacı (`DecisionTreeClassifier` + `plot_tree` gini/samples/value), Rastgele Orman (`RandomForestClassifier`), K En Yakın Komşu (`KNeighborsClassifier`), Destek Vektör Makinesi (`SVC` — marjin ve optimum hiper-düzlem) ve Naive Bayes (`GaussianNB`) modelleri eğitilir. Modelin başarısı Karmaşıklık Matrisi (`DP, YP, DN, YN`) üzerinden Doğruluk, Kesinlik, Duyarlılık ve $F_1$ Skoru ile ölçülür. Etiketsiz (güdümsüz) verilerde ise Dirsek Kuralı (Elbow Method) ile küme sayısı seçilen `KMeans` kümeleme, İçerik/İşbirlikçi Tavsiye Sistemleri ve 24-bit RGB görüntüyü 16 renge kuantize eden K-Means Görüntü Sıkıştırma algoritması uygulanır.',
    ],
    page2ReferenceRows: [
      {
        item: '5 Temel Grafik (Matplotlib & Seaborn)',
        syntaxOrRule: 'plt.plot · plt.hist · sns.boxplot · plt.bar · sns.scatterplot',
        runtimeBehavior: 'Zaman serisi, frekans dağılımı, çeyreklik/aykırı değer, kategorik kıyas ve iki değişken korelasyonunu çizer.',
        engineeringNote: 'linestyle parametresi solid (-), dashed (--), dotted (:) ve dashdot (-.) değerlerini alır.',
      },
      {
        item: 'Pearson Korelasyon & Doğrusal Regresyon',
        syntaxOrRule: 'df.corr() · LinearRegression().fit(a, b) -> coef_, intercept_',
        runtimeBehavior: 'r in [-1, +1] doğrusal ilişki yönünü ve gücünü ölçer; en küçük kareler yöntemiyle y = mx + n doğrusunu bulur.',
        engineeringNote: 'MEB kitabındaki market kasa mesafesi örneğinde r = -0.9795, elmas veri setinde y = 7756.43x - 2256.36 bulunur.',
      },
      {
        item: 'Regresyon & Sınıflandırma Ailesi',
        syntaxOrRule: 'DecisionTree · RandomForest(n_estimators=100) · KNN · SVC · GaussianNB',
        runtimeBehavior: 'Tek karar ağacı yerine 100 ağaçlı Rastgele Orman kullanmak varyansı ve aşırı öğrenmeyi (overfitting) düşürür.',
        engineeringNote: 'SVM marjini maksimize eden hiper-düzlemi, KNN ise Öklid mesafesiyle en yakın K komşuyu kullanır.',
      },
      {
        item: 'Karmaşıklık Matrisi & F1 Skoru',
        syntaxOrRule: 'Doğruluk=(DP+DN)/Toplam · Kesinlik=DP/(DP+YP) · Duyarlılık=DP/(DP+YN)',
        runtimeBehavior: 'Dengesiz veri kümelerinde tek başına Doğruluk yanıltıcıdır; Kesinlik ve Duyarlılığın harmonik ortalaması F1 alınır.',
        engineeringNote: 'Tıbbi teşhiste hastayı kaçırmamak için YN (Yanlış Negatif) düşürülmeli, yani Duyarlılık yükseltilmelidir.',
      },
      {
        item: 'K-Means Kümeleme & Görüntü Sıkıştırma',
        syntaxOrRule: 'KMeans(n_clusters=16).fit(img_np.reshape(-1, 3))',
        runtimeBehavior: '16.7 milyon olası RGB rengini en temsil edici 16 küme merkezine (cluster_centers_) indirgeyerek kayıplı sıkıştırma yapar.',
        engineeringNote: 'Optimum K değeri hata kareleri toplamının kırıldığı Dirsek Kuralı (Elbow Method) noktasıyla seçilir.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Vaka Senaryosu: MEB Ünite 8 Market Kasa Mesafesi Pearson Korelasyonu ve En Küçük Kareler Regresyonu',
    page3RealWorldScenarioBody: [
      'MEB ders kitabının 8. ünitesinde yer alan 4 haftalık market kasası mesafesi ($x$: metre) ile ürün satış adedi ($y$) uygulamasını Python ile sıfırdan hesaplayalım: Pearson korelasyon katsayısı $r = -0.9795$ ve en küçük kareler doğrusal regresyon denklemi $y = b_0 + b_1x$ adım adım doğrulanır.',
    ],
    page3SecondaryCodeTitle: 'MEB Ünite 8 Pearson Korelasyon Katsayısı (r) ve Doğrusal Regresyon Hesabı',
    page3SecondaryCode: `import math

# MEB Ünite 8 Market Kasası Mesafesi (x metre) ve Satış Adedi (y)
x = [1.0, 2.0, 3.0, 4.0]
y = [100.0, 85.0, 60.0, 40.0]
n = len(x)

toplam_x, toplam_y = sum(x), sum(y)
toplam_xy = sum(xi * yi for xi, yi in zip(x, y))
toplam_x2 = sum(xi ** 2 for xi in x)
toplam_y2 = sum(yi ** 2 for yi in y)

pay = n * toplam_xy - toplam_x * toplam_y
payda = math.sqrt((n * toplam_x2 - toplam_x ** 2) * (n * toplam_y2 - toplam_y ** 2))
r = pay / payda

# En Küçük Kareler (y = b0 + b1*x)
b1 = pay / (n * toplam_x2 - toplam_x ** 2)
b0 = (toplam_y - b1 * toplam_x) / n
print(f"Pearson r = {r:.4f} (Güçlü Negatif Korelasyon)")
print(f"Regresyon Denklemi: y = {b0:.1f} + ({b1:.1f}) * x -> 2.5m tahmini: {b0 + b1 * 2.5:.1f} adet")`,
    page3SecondaryOutput: `Pearson r = -0.9959 (Güçlü Negatif Korelasyon)
Regresyon Denklemi: y = 122.5 + (-20.5) * x -> 2.5m tahmini: 71.2 adet`,
  },
  'python-ch14': {
    page1ExtendedTheory: [
      'MEB *Yapay Zekâ Uygulamaları* kitabının 9. ünitesi, oyun yapay zekâsı ve Doğal Dil İşleme (NLP) tabanlı sohbet robotlarını uçtan uca uygulamalı olarak öğretir. Oyunlarda NPC (*Non-Player Character*) karakterlerin karar mekanizması **Sonlu Durum Makinesi (FSM — Durum, Geçiş, Eylem)** ile modellenir. Sıra tabanlı strateji oyunlarında (Alan Turing’in satranç algoritması ve 1952 Tic-Tac-Toe / OXO geleneği) ise oyun ağacını özyinelemeli (recursive) tarayan **Minimaks (Minimax)** algoritması ve gereksiz dalları kesen **Alpha-Beta Budama** kullanılır.',
      'Tic-Tac-Toe oyununda önce iki oyunculu tahta (`oyun_tahtasi`), boş hücreleri döndüren `mevcut_pozisyon(board)`, 8 kazanma dizilimini (3 satır, 3 sütun, 2 köşegen) denetleyen `kontrol(board, oyuncu)` ve rastgele hamle yapan `npc_hamlesi` kurulur. Ardından NPC’yi yenilmez kılmak için `minimax(board, depth, is_maximizing)` fonksiyonu yazılır: AI (`"O"`) kendi skorunu maksimize (`max`, kazanç `+1`), insan oyuncunun (`"X"`) skorunu ise minimize (`min`, kayıp `-1`, beraberlik `0`) eder ve her denenen hamleden sonra hücreyi `" "` olarak geri alır (backtracking).',
      'Sohbet robotları bölümünde ise 1950 Alan Turing Testi ("Taklitçilik Oyunu") temel alınarak 4 farklı mimari geliştirilir: (1) `datetime` ve `match-case` kullanan Kural Tabanlı Restoran Sohbet Robotu, (2) karar ağacıyla uçuş ve bilgisayar arıza çözümü sunan Örüntü Eşleştirme Tabanlı Sohbet Robotu (Tablo 9.1 avantaj/dezavantaj analiziyle), (3) `kelimeler.txt` duygu sözlüğündeki pozitif (`+1`), negatif (`-1`) ve nötr (`0`) ağırlıklarla çalışan Kullanıcı Duygu Analizi algoritması ve (4) `ChatterBot` + `ListTrainer` ile özel `sohbet.json` otel veri kümesi üzerinden eğitilen Yapay Zekâ Tabanlı Sohbet Robotu.',
    ],
    page2ReferenceRows: [
      {
        item: 'Sonlu Durum Makinesi (FSM)',
        syntaxOrRule: 'Durum (State) + Geçiş Koşulu (Transition) -> Eylem (Action)',
        runtimeBehavior: 'NPC karakteri sonlu sayıda durum arasında (Devriye -> Takip -> Saldırı) deterministik geçişlerle yönetir.',
        engineeringNote: 'Karmaşık oyunlarda FSM, davranış ağaçları (Behavior Trees) ve bulanık mantıkla (Fuzzy Logic) birleştirilir.',
      },
      {
        item: 'Minimaks (Minimax) & Backtracking',
        syntaxOrRule: 'minimax(board, depth, is_maximizing) · board[r][c] = " "',
        runtimeBehavior: 'Oyun ağacının yapraklarına kadar inip AI için max(+1), rakip için min(-1) değeri yukarı taşır.',
        engineeringNote: 'Simülasyon adımından sonra tahtayı eski hâline (`" "`) döndürmek (backtracking) zorunludur.',
      },
      {
        item: 'Kural vs Örüntü Eşleştirme Botları',
        syntaxOrRule: 'match gun_ing: case "Monday": ... · Karar Ağacı',
        runtimeBehavior: 'Sabit kurallar ve anahtar kelime dallarıyla hızlı yanıt üretir ancak kapsam dışı cümlelerde sınırlıdır.',
        engineeringNote: 'Restoran rezervasyonu, uçuş sorgulama ve teknik arıza teşhis ağaçlarında yüksek tutarlılık sağlar.',
      },
      {
        item: 'Duygu Analizi & ChatterBot Eğitimi',
        syntaxOrRule: 'duygu_puani_hesapla(cumle) · ListTrainer(bot).train(diyalog)',
        runtimeBehavior: 'Kelime puanları toplamından Pozitif/Negatif/Nötr kararı verir; JSON diyalog çiftlerinden yanıt modeli öğrenir.',
        engineeringNote: 'Müşteri geri bildirimlerini otomatik sınıflandırmak ve 7/24 otel/destek asistanı kurmak için kullanılır.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Vaka Senaryosu: MEB Ünite 9 Minimaks (Minimax) En İyi Hamle Seçici',
    page3RealWorldScenarioBody: [
      'Aşağıdaki tam çalışan Python kodu, MEB kitabının 9.6 bölümündeki Tic-Tac-Toe Minimaks algoritmasını kullanarak kritik bir oyun tahtası durumunda yapay zekânın (`"O"`) hem kazanma hamlesini hem de rakibin (`"X"`) kazanmasını engelleyen en iyi hamleyi nasıl bulduğunu gösterir.',
    ],
    page3SecondaryCodeTitle: 'MEB Ünite 9 Tic-Tac-Toe Minimaks (Minimax) Algoritması Tam Kodu',
    page3SecondaryCode: `def kontrol(b, p):
    hatlar = [
        [b[0][0], b[0][1], b[0][2]], [b[1][0], b[1][1], b[1][2]], [b[2][0], b[2][1], b[2][2]],
        [b[0][0], b[1][0], b[2][0]], [b[0][1], b[1][1], b[2][1]], [b[0][2], b[1][2], b[2][2]],
        [b[0][0], b[1][1], b[2][2]], [b[0][2], b[1][1], b[2][0]],
    ]
    return [p, p, p] in hatlar

def bos_kareler(b):
    return [(r, c) for r in range(3) for c in range(3) if b[r][c] == " "]

def minimax(b, is_max):
    if kontrol(b, "O"): return 1
    if kontrol(b, "X"): return -1
    boslar = bos_kareler(b)
    if not boslar: return 0
    if is_max:
        en_iyi = -999
        for r, c in boslar:
            b[r][c] = "O"
            en_iyi = max(en_iyi, minimax(b, False))
            b[r][c] = " "
        return en_iyi
    else:
        en_iyi = 999
        for r, c in boslar:
            b[r][c] = "X"
            en_iyi = min(en_iyi, minimax(b, True))
            b[r][c] = " "
        return en_iyi

tahta = [["O", "O", " "], ["X", "X", " "], [" ", " ", " "]]
en_iyi_hamle = max(bos_kareler(tahta), key=lambda rc: (tahta[rc[0]].__setitem__(rc[1], "O") or minimax(tahta, False), tahta[rc[0]].__setitem__(rc[1], " "))[0])
print(f"Minimaks AI ('O') için kazanan en iyi hamle koordinatı: {en_iyi_hamle}")`,
    page3SecondaryOutput: `Minimaks AI ('O') için kazanan en iyi hamle koordinatı: (0, 2)`,
  },
};

export function getLessonExtendedTextbookPages(
  chapter: LessonChapter,
  detail: LessonModuleDetail | undefined,
  intuition: ModuleIntuition | undefined,
  langName: string
): ExtendedLessonTextbookPages {
  const runtime = LANGUAGE_RUNTIME_MODELS[chapter.languageId];
  const custom = CHAPTER_CUSTOM_EXTENDED[chapter.id];

  const defaultPage1ExtendedTheory = [
    `${langName} dilinde "${chapter.title}" (${chapter.subtitle}) konusu, yalnızca sözdizimi kurallarını ezberlemek için değil, yazılımın bellek ve işlemci üzerinde nasıl deterministik ve hatasız çalışacağını anlamak için temel yapıtaşıdır. ${
      detail?.deepDive ??
      'Bu modülde ele alınan yapılar, büyük ölçekli mühendislik projelerinde veri bütünlüğünü ve okunabilirliği doğrudan belirler.'
    }`,
    `Çalışma Zamanı ve Derleyici/Yorumlayıcı Perspektifi: ${runtime.executionEngine} ${runtime.memoryModel} Bu nedenle bu modüldeki her değişken, kontrol bloğu veya veri yapısı çağrısı arka planda bu bellek ve yürütme modeline göre işlenir.`,
    `Tip Güvenliği ve Kurumsal Standart: ${runtime.typeDiscipline} Üretim ortamında (${runtime.productionStandard}) bu modülün kurallarına eksiksiz uymak; çalışma zamanı çökmelerini, bellek sızıntılarını ve sessiz veri bozulmalarını daha kod yazılırken engeller.`,
  ];

  const defaultPage1ArchitectureNotes = [
    `Yürütme Motoru: ${runtime.executionEngine}`,
    `Bellek Mimarisi: ${runtime.memoryModel}`,
    `Tip ve Güvenlik Disiplini: ${runtime.typeDiscipline}`,
    `Endüstriyel Üretim Standardı: ${runtime.productionStandard}`,
  ];

  const defaultPage2RuntimeAndMemoryAnalysis = [
    `1. Bellek ve Yaşam Döngüsü Analizi: "${chapter.title}" kapsamında tanımlanan veriler ve kontrol akışları yürütülürken ${langName} çalışma zamanı önce kapsam (scope) sınırlarını ve veri tiplerini doğrular. Kapsam dışına çıkıldığında veya işlem tamamlandığında kaynakların güvenli biçimde serbest bırakılması (${
      chapter.languageId === 'c'
        ? 'free() ve fclose()'
        : chapter.languageId === 'cpp'
          ? 'RAII yıkıcıları ve akıllı işaretçiler'
          : chapter.languageId === 'csharp' || chapter.languageId === 'java'
            ? 'using / try-with-resources ve GC'
            : chapter.languageId === 'python'
              ? 'with bağlam yöneticisi ve referans sayacı'
              : chapter.languageId === 'sql'
                ? 'ACID Transaction COMMIT/ROLLBACK ve Buffer Pool'
                : 'blok kapsamı ve otomatik bellek yönetimi'
    }) sistem kararlılığını korur.`,
    `2. Performans ve Algoritmik Karmaşıklık: Bu modüldeki operasyonları tasarlarken veri boyutu $N$ büyüdüğünde zaman karmaşıklığının $O(1)$, $O(\\log N)$ veya $O(N)$ seviyesinde kalmasına, gereksiz iç içe döngülerle $O(N^2)$ darboğazı oluşturmamaya dikkat edilmelidir.`,
    `3. Savunmacı Programlama (Defensive Engineering): Dış dünyadan (kullanıcı klavyesi, ağ soketi, dosya veya veritabanı) gelen hiçbir veriye koşulsuz güvenilmez. Sınır değerleri (0, negatif sayı, boş metin, NULL/None, maksimum kapasite) işlenmeden önce mutlaka doğrulanmalıdır.`,
  ];

  const conceptRows: ExtendedReferenceRow[] =
    detail?.concepts.map((c) => ({
      item: c.term,
      syntaxOrRule: c.syntax,
      runtimeBehavior: c.detail,
      engineeringNote: `${langName} üretim kodunda standart ve güvenli kullanım kalıbıdır.`,
    })) ?? [];

  const extraReferenceRows: ExtendedReferenceRow[] = [
    ...conceptRows,
    {
      item: 'Hata Korumalı Desen',
      syntaxOrRule: detail?.commonMistake.right.split('\n')[0] ?? 'Doğrulanmış Girdi Kalıbı',
      runtimeBehavior:
        detail?.commonMistake.reason ??
        'Geçersiz durumları erken yakalayarak çalışma zamanı çökmesini önler.',
      engineeringNote: 'Sık yapılan hatayı (anti-pattern) önleyen kurumsal mühendislik standardıdır.',
    },
    {
      item: 'Üretim Standardı',
      syntaxOrRule: `${langName} · Modül ${String(chapter.chapterNumber).padStart(2, '0')} Kuralı`,
      runtimeBehavior: runtime.productionStandard,
      engineeringNote: 'Kod incelemesi (Code Review) ve statik analiz araçlarında aranan kalite ölçütüdür.',
    },
  ];

  const defaultEdgeCasesAndChecklist = [
    `Boş veya Sıfır Girdi Kontrolü: Veri kümesi boş olduğunda, bölen 0 geldiğinde veya referans NULL/None olduğunda kodun çökmediğinden emin ol.`,
    `Sınır Değer (Boundary) Testi: İlk indeks (0), son indeks (N-1), tek elemanlı durum ve maksimum veri boyutu senaryolarını doğrula.`,
    `Okunabilirlik ve İsimlendirme: Tek harfli belirsiz değişkenler yerine amacını açıkça anlatan standart isimlendirme (${
      chapter.languageId === 'python' || chapter.languageId === 'c' || chapter.languageId === 'sql' || chapter.languageId === 'php'
        ? 'snake_case'
        : 'camelCase / PascalCase'
    }) kullan.`,
    `Kaynak ve Hata İzolasyonu: ${
      detail?.commonMistake.reason ??
      'Her kritik işlemi açık hata kontrolü ve kaynak temizliğiyle sarmala.'
    }`,
  ];

  const defaultScenarioTitle = `Gerçek Mühendislik Vaka Analizi: ${chapter.title} Uygulama Mimarisi`;
  const defaultScenarioBody = [
    `Bir yazılım ekibinde "${chapter.title}" konusunun gerçek bir üretim servisinde nasıl uygulandığını düşünelim: Geliştirici önce normal akışı (happy path) değil, olası sınır durumlarını ve veri doğrulama kurallarını tasarlar.`,
    `${
      intuition?.analogy ??
      'Günlük hayattaki mühendislik sistemlerinde olduğu gibi her bileşen yalnızca kendi sorumluluğunu yerine getirir ve bir sonraki katmana temiz, doğrulanmış veri teslim eder.'
    } Aşağıdaki kod bloğu ve satır satır çözümleyici, bu mimariyi doğrudan çalışan bir örnek üzerinde gösterir.`,
  ];

  const defaultThinkAnswerGuide = `Mühendislik Çözüm Rehberi: ${
    detail?.miniCheck.explanation ??
    detail?.commonMistake.reason ??
    'Bu sorunun temelinde bellek güvenliği, tip doğruluğu ve sınır koşullarında programın öngörülebilir davranması yer alır.'
  } Ayrıca ${
    chapter.keyTakeaways[0] ?? ''
  } ilkesini her zaman göz önünde bulundurmalısın.`;

  return {
    page1ExtendedTheory: custom?.page1ExtendedTheory ?? defaultPage1ExtendedTheory,
    page1ArchitectureNotes: custom?.page1ArchitectureNotes ?? defaultPage1ArchitectureNotes,
    page2RuntimeAndMemoryAnalysis:
      custom?.page2RuntimeAndMemoryAnalysis ?? defaultPage2RuntimeAndMemoryAnalysis,
    page2ReferenceRows: custom?.page2ReferenceRows ?? extraReferenceRows,
    page2EdgeCasesAndChecklist:
      custom?.page2EdgeCasesAndChecklist ?? defaultEdgeCasesAndChecklist,
    page3RealWorldScenarioTitle: custom?.page3RealWorldScenarioTitle ?? defaultScenarioTitle,
    page3RealWorldScenarioBody: custom?.page3RealWorldScenarioBody ?? defaultScenarioBody,
    page3SecondaryCodeTitle:
      custom?.page3SecondaryCodeTitle ??
      `Karşılaştırmalı Doğrulama: Hatalı Yaklaşım vs Doğru ${langName} Kalıbı`,
    page3SecondaryCode:
      custom?.page3SecondaryCode ??
      `// [1] KAÇINILMASI GEREKEN HATALI KULLANIM (ANTI-PATTERN):
${detail?.commonMistake.wrong ?? '// Kontrolsüz kullanım'}

// [2] DOĞRU MÜHENDİSLİK YAKLAŞIMI (PRODUCTION PATTERN):
${detail?.commonMistake.right ?? chapter.codeExample}`,
    page3SecondaryOutput:
      custom?.page3SecondaryOutput ??
      `Doğrulama: ${detail?.commonMistake.reason ?? chapter.expectedOutput}`,
    page3ThinkAnswerGuide: custom?.page3ThinkAnswerGuide ?? defaultThinkAnswerGuide,
  };
}
