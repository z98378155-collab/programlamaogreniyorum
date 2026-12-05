export type LanguageId =
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'java'
  | 'python'
  | 'javascript'
  | 'php'
  | 'sql';

export type SafetyLevel = 'safe' | 'precision' | 'risk';

export interface TypeConversionRule {
  fromType: string;
  toType: string;
  kind: 'Örtülü (Implicit)' | 'Açık (Explicit)' | 'Fonksiyon / Metot';
  syntax: string;
  exampleIn: string;
  exampleOut: string;
  safety: SafetyLevel;
  note: string;
}

export interface LanguageProfile {
  id: LanguageId;
  name: string;
  shortLabel: string;
  paradigm: string;
  typingSystem: string;
  memoryModel: string;
  engineeringFocus: string;
  summary: string;
  implicitSummary: string;
  explicitSummary: string;
  pitfallNote: string;
  conversionRules: TypeConversionRule[];
}

export const LANGUAGE_ORDER: LanguageId[] = [
  'c',
  'cpp',
  'csharp',
  'java',
  'python',
  'javascript',
  'php',
  'sql',
];

export const LANGUAGES: Record<LanguageId, LanguageProfile> = {
  c: {
    id: 'c',
    name: 'C',
    shortLabel: 'C',
    paradigm: 'Prosedürel ve Sistem Dili',
    typingSystem: 'Statik · Zayıf Denetimli',
    memoryModel: 'Manuel Bellek (Stack / Heap, İşaretçiler)',
    engineeringFocus: 'Gömülü sistemler, işletim sistemleri, derleyiciler',
    summary:
      'Donanıma en yakın yüksek seviyeli dildir. Bellek adresleri, diziler ve tamsayı taşması (overflow) kurallarını kavramak her mühendis için sağlam bir temel oluşturur.',
    implicitSummary:
      'C derleyicisi aritmetik işlemlerde küçük türleri otomatik olarak büyük türlere yükseltir (Integer Promotion): char -> int -> long -> float -> double.',
    explicitSummary:
      'Açık dönüşüm `(hedef_tur)ifade` operatörü ile yapılır. Metinden sayıya geçerken hata kontrolü sunduğu için `atoi` yerine `strtol` veya `strtod` tercih edilir.',
    pitfallNote:
      'İki `int` değeri bölündüğünde (örneğin `5 / 2`) sonuç kesirli olsa bile ondalık kısım atılır ve `2` üretilir. Ondalık sonuç için en az bir terim `(double)` ile dönüştürülmelidir.',
    conversionRules: [
      {
        fromType: 'int',
        toType: 'double',
        kind: 'Örtülü (Implicit)',
        syntax: 'double d = sayi;',
        exampleIn: '42',
        exampleOut: '42.000000',
        safety: 'safe',
        note: '32-bit int değeri 64-bit double içine kayıpsız sığar.',
      },
      {
        fromType: 'double',
        toType: 'int',
        kind: 'Açık (Explicit)',
        syntax: 'int n = (int)ondalik;',
        exampleIn: '9.87',
        exampleOut: '9',
        safety: 'precision',
        note: 'Yuvarlama yapılmaz; ondalık kısım sıfıra doğru doğrudan kesilir (truncation).',
      },
      {
        fromType: 'char',
        toType: 'int',
        kind: 'Örtülü (Implicit)',
        syntax: 'int kod = karakter;',
        exampleIn: "'A'",
        exampleOut: '65',
        safety: 'safe',
        note: 'Karakterin ASCII sayısal karşılığı elde edilir.',
      },
      {
        fromType: 'const char*',
        toType: 'long',
        kind: 'Fonksiyon / Metot',
        syntax: 'strtol(metin, &son, 10)',
        exampleIn: '"256"',
        exampleOut: '256L',
        safety: 'risk',
        note: 'Geçersiz karakter varsa `son` işaretçisi kontrol edilmelidir; `atoi` hata bildirmez.',
      },
      {
        fromType: 'int',
        toType: 'char*',
        kind: 'Fonksiyon / Metot',
        syntax: 'snprintf(buf, sizeof(buf), "%d", n)',
        exampleIn: '104',
        exampleOut: '"104"',
        safety: 'safe',
        note: 'Arabellek taşmasını önlemek için `sprintf` yerine daima `snprintf` kullanılır.',
      },
    ],
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    shortLabel: 'C++',
    paradigm: 'Çoklu Paradigma (Nesne Yönelimli + Jenerik)',
    typingSystem: 'Statik · Güçlü (Modern Cast Operatörleri)',
    memoryModel: 'RAII · Akıllı İşaretçiler (unique_ptr / shared_ptr)',
    engineeringFocus: 'Oyun motorları, robotik, yüksek performanslı hesaplama',
    summary:
      'C dilinin performansını modern nesne yönelimli mimari ve STL (Standart Şablon Kütüphanesi) ile birleştirir. Tür güvenliği için isimli cast operatörleri sunar.',
    implicitSummary:
      'Sayısal genişletme dönüşümleri (örneğin `int` -> `double`) örtülü yapılır; ancak daraltıcı dönüşümlerde `{}` (brace initialization) derleme hatası vererek veri kaybını engeller.',
    explicitSummary:
      'Modern C++’ta C-tipi `(int)x` yerine niyeti açıkça belirten `static_cast<int>(x)`, `dynamic_cast`, `const_cast` ve `std::stoi` / `std::to_string` kullanılır.',
    pitfallNote:
      'C tarzı `(int)deger` dönüşümü derleyicinin güvenlik denetimlerini devre dışı bırakabilir. Üretim kodunda sayısal dönüşümler için daima `static_cast<Hedef>(deger)` tercih edin.',
    conversionRules: [
      {
        fromType: 'double',
        toType: 'int',
        kind: 'Açık (Explicit)',
        syntax: 'int x = static_cast<int>(d);',
        exampleIn: '7.95',
        exampleOut: '7',
        safety: 'precision',
        note: 'Derleme zamanında denetlenen açık dönüşümdür; ondalık kısım atılır.',
      },
      {
        fromType: 'int',
        toType: 'double',
        kind: 'Açık (Explicit)',
        syntax: 'static_cast<double>(a) / b',
        exampleIn: '5, 2',
        exampleOut: '2.5',
        safety: 'safe',
        note: 'Tamsayı bölmesini kayan noktalı bölmeye çevirmenin en temiz yoludur.',
      },
      {
        fromType: 'std::string',
        toType: 'int',
        kind: 'Fonksiyon / Metot',
        syntax: 'std::stoi(metin)',
        exampleIn: '"4096"',
        exampleOut: '4096',
        safety: 'risk',
        note: 'Sayı içermeyen metinlerde `std::invalid_argument` veya `std::out_of_range` fırlatır.',
      },
      {
        fromType: 'double',
        toType: 'std::string',
        kind: 'Fonksiyon / Metot',
        syntax: 'std::to_string(deger)',
        exampleIn: '3.14',
        exampleOut: '"3.140000"',
        safety: 'safe',
        note: 'Varsayılan olarak 6 ondalık basamak üretir; biçimlendirme için `std::format` kullanılabilir.',
      },
      {
        fromType: 'int',
        toType: 'bool',
        kind: 'Örtülü (Implicit)',
        syntax: 'bool aktif = (sayi != 0);',
        exampleIn: '0 / -3',
        exampleOut: 'false / true',
        safety: 'safe',
        note: 'Yalnızca `0` değeri `false`, sıfır dışındaki tüm sayılar `true` olarak değerlendirilir.',
      },
    ],
  },
  csharp: {
    id: 'csharp',
    name: 'C#',
    shortLabel: 'C#',
    paradigm: 'Nesne Yönelimli · Bileşen Tabanlı (.NET)',
    typingSystem: 'Statik · Güçlü ve Tür Güvenli',
    memoryModel: 'Yönetilen Bellek (Garbage Collector + Değer/Referans Türleri)',
    engineeringFocus: 'Kurumsal arka uç sistemleri, bulut servisleri, Unity',
    summary:
      'Modern .NET ekosistemiyle güvenli bellek yönetimi, güçlü LINQ sorguları ve net tür dönüşüm API’leri sunan yüksek verimli mühendislik dilidir.',
    implicitSummary:
      'Veri kaybı riski olmayan genişletmelerde (örneğin `int` -> `long` -> `double` veya alt sınıftan üst sınıfa) C# derleyicisi otomatik dönüşüm yapar.',
    explicitSummary:
      'Daraltmalarda `(int)d` cast operatörü, yuvarlama için `Convert.ToInt32(d)` ve kullanıcı girdisini istisna fırlatmadan ayrıştırmak için `int.TryParse` kullanılır.',
    pitfallNote:
      '`(int)3.7` sonucu `3` (kesme) iken `Convert.ToInt32(3.7)` sonucu `4` (yuvarlama) üretir. Ayrıca `int.Parse(null)` hata fırlatırken `Convert.ToInt32(null)` sessizce `0` döndürür.',
    conversionRules: [
      {
        fromType: 'int',
        toType: 'double',
        kind: 'Örtülü (Implicit)',
        syntax: 'double oran = adet;',
        exampleIn: '18',
        exampleOut: '18.0',
        safety: 'safe',
        note: 'Genişletici dönüşüm olduğundan ek sözdizimi gerekmez.',
      },
      {
        fromType: 'double',
        toType: 'int',
        kind: 'Açık (Explicit)',
        syntax: 'int tam = (int)deger;',
        exampleIn: '6.85',
        exampleOut: '6',
        safety: 'precision',
        note: 'Cast ondalık kısmı keser; en yakın tamsayıya yuvarlamak için `Convert.ToInt32` gerekir.',
      },
      {
        fromType: 'string',
        toType: 'int',
        kind: 'Fonksiyon / Metot',
        syntax: 'int.TryParse(girdi, out int sonuc)',
        exampleIn: '"120"',
        exampleOut: 'true (sonuc = 120)',
        safety: 'safe',
        note: 'Hatalı metinlerde program çökmez, `false` döner. Üretim kodunda önerilen yöntemdir.',
      },
      {
        fromType: 'string',
        toType: 'double',
        kind: 'Fonksiyon / Metot',
        syntax: 'double.TryParse(s, CultureInfo.InvariantCulture, out double d)',
        exampleIn: '"42.75"',
        exampleOut: '42.75',
        safety: 'safe',
        note: 'Türkçe yerel ayarlarda virgül/nokta çakışmasını önlemek için `InvariantCulture` kritik önem taşır.',
      },
      {
        fromType: 'object',
        toType: 'string',
        kind: 'Açık (Explicit)',
        syntax: 'string? s = veri as string;',
        exampleIn: 'object("Veri")',
        exampleOut: '"Veri" veya null',
        safety: 'safe',
        note: '`as` operatörü uyumsuz türde istisna fırlatmak yerine `null` döndürür.',
      },
    ],
  },
  php: {
    id: 'php',
    name: 'PHP',
    shortLabel: 'PHP',
    paradigm: 'Sunucu Taraflı Web · Çoklu Paradigma',
    typingSystem: 'Dinamik · Modern Sürümde İsteğe Bağlı Katı Türler',
    memoryModel: 'İstek Bazlı Otomatik Bellek Yönetimi (Zend Engine)',
    engineeringFocus: 'Web API geliştirme, içerik sistemleri, hızlı arka uç mimarisi',
    summary:
      'Web’in büyük bölümüne güç veren dinamik dildir. PHP 8 ile birlikte `declare(strict_types=1);` ve birleşik türler (union types) sayesinde yüksek tür disiplini sağlar.',
    implicitSummary:
      'PHP bağlama göre tür değiştirme (Type Juggling) yapar: `"15" + 5` işlemi `20` üretir. Bu davranışın beklenmedik hatalar doğurmaması için `===` sıkı karşılaştırması kullanılır.',
    explicitSummary:
      'Açık dönüşümler `(int)`, `(float)`, `(string)`, `(bool)`, `(array)` cast operatörleri veya `intval()`, `floatval()` fonksiyonları ile gerçekleştirilir.',
    pitfallNote:
      'Gevşek eşitlikte (`==`) `"0" == false` doğru (`true`) sonuç verir. Güvenilir mühendislik kodunda her zaman hem değeri hem türü kontrol eden `===` operatörü kullanılmalıdır.',
    conversionRules: [
      {
        fromType: 'string',
        toType: 'int',
        kind: 'Açık (Explicit)',
        syntax: '$sayi = (int)$metin;',
        exampleIn: '"48px"',
        exampleOut: '48',
        safety: 'precision',
        note: 'Başlangıçtaki sayısal önek okunur, geri kalan metin atılır; doğrulama için `filter_var` kullanın.',
      },
      {
        fromType: 'float',
        toType: 'int',
        kind: 'Açık (Explicit)',
        syntax: '$tam = (int)$ondalik;',
        exampleIn: '12.99',
        exampleOut: '12',
        safety: 'precision',
        note: 'Sıfıra doğru kesme yapar; yuvarlama için `round()` fonksiyonu tercih edilir.',
      },
      {
        fromType: 'mixed',
        toType: 'bool',
        kind: 'Açık (Explicit)',
        syntax: '$durum = (bool)$deger;',
        exampleIn: '"0" / "" / []',
        exampleOut: 'false',
        safety: 'risk',
        note: 'PHP’de `"0"` metni dahi `false` olarak değerlendirilir (Python’dan önemli bir farktır).',
      },
      {
        fromType: 'int',
        toType: 'string',
        kind: 'Açık (Explicit)',
        syntax: '$metin = (string)$sayi;',
        exampleIn: '2026',
        exampleOut: '"2026"',
        safety: 'safe',
        note: 'Sayının metinsel temsilini kayıpsız biçimde üretir.',
      },
      {
        fromType: 'string',
        toType: 'float',
        kind: 'Fonksiyon / Metot',
        syntax: 'filter_var($s, FILTER_VALIDATE_FLOAT)',
        exampleIn: '"3.14"',
        exampleOut: '3.14',
        safety: 'safe',
        note: 'Geçersiz sayısal metinlerde `false` döndürerek güvenli doğrulama sağlar.',
      },
    ],
  },
  python: {
    id: 'python',
    name: 'Python',
    shortLabel: 'Python',
    paradigm: 'Çoklu Paradigma · Okunabilirlik Odaklı',
    typingSystem: 'Dinamik · Güçlü Türlü (Strong Typing)',
    memoryModel: 'Referans Sayımı + Döngüsel Çöp Toplayıcı',
    engineeringFocus: 'Yapay zeka, veri mühendisliği, otomasyon, bilimsel hesaplama',
    summary:
      'Açık ve zarif sözdizimiyle algoritma tasarımında odaklanmayı kolaylaştırır. Dinamik olmasına rağmen güçlü tür kurallarına sahiptir; metin ile sayıyı gizlice toplamaz.',
    implicitSummary:
      'Python yalnızca uyumlu sayısal türler arasında (örneğin `int + float -> float` veya `bool + int -> int`) örtülü dönüşüm yapar. `"10" + 5` ifadesi doğrudan `TypeError` üretir.',
    explicitSummary:
      'Tür kurucu fonksiyonları ile açık dönüşüm yapılır: `int()`, `float()`, `str()`, `bool()`, `list()`, `tuple()`, `set()`.',
    pitfallNote:
      '`bool("False")` ifadesinin sonucu `False` değil `True` olur! Çünkü Python’da boş olmayan her string (`len(s) > 0`) doğruluk testinde `True` kabul edilir.',
    conversionRules: [
      {
        fromType: 'int',
        toType: 'float',
        kind: 'Örtülü (Implicit)',
        syntax: 'sonuc = 5 / 2',
        exampleIn: '5 / 2',
        exampleOut: '2.5 (float)',
        safety: 'safe',
        note: 'Python 3’te `/` operatörü daima `float` döndürür; tamsayı bölmesi için `//` kullanılır.',
      },
      {
        fromType: 'float',
        toType: 'int',
        kind: 'Fonksiyon / Metot',
        syntax: 'tam = int(ondalik)',
        exampleIn: '8.92',
        exampleOut: '8',
        safety: 'precision',
        note: 'Ondalık kısmı keser; yuvarlamak için `round(ondalik)` kullanılmalıdır.',
      },
      {
        fromType: 'str',
        toType: 'int',
        kind: 'Fonksiyon / Metot',
        syntax: 'sayi = int(metin)',
        exampleIn: '"42"',
        exampleOut: '42',
        safety: 'risk',
        note: '`"3.14"` doğrudan `int()` ile çevrilemez (`ValueError`); önce `float()` sonra `int()` gerekir.',
      },
      {
        fromType: 'str',
        toType: 'bool',
        kind: 'Fonksiyon / Metot',
        syntax: 'durum = bool(metin)',
        exampleIn: '"False"',
        exampleOut: 'True',
        safety: 'risk',
        note: 'Yalnızca boş metin `""` için `False` döner; `"0"` ve `"False"` dahi `True` üretir.',
      },
      {
        fromType: 'list',
        toType: 'set',
        kind: 'Fonksiyon / Metot',
        syntax: 'benzersiz = set(liste)',
        exampleIn: '[3, 1, 3, 2]',
        exampleOut: '{1, 2, 3}',
        safety: 'precision',
        note: 'Yinelenen elemanları O(n) sürede temizler fakat liste sırası korunmaz.',
      },
    ],
  },
  java: {
    id: 'java',
    name: 'Java',
    shortLabel: 'Java',
    paradigm: 'Nesne Yönelimli · Platformdan Bağımsız (JVM)',
    typingSystem: 'Statik · Güçlü ve Katı Tür Denetimli',
    memoryModel: 'JVM Yönetilen Bellek (Garbage Collector + İlkel/Referans Türler)',
    engineeringFocus: 'Büyük ölçekli kurumsal sistemler, Android, dağıtık servisler',
    summary:
      'JVM üzerinde çalışan, kesin tür sınırlarına ve zengin Collections çerçevesine sahip kurumsal mühendislik dilidir. İlkel (primitive) ve sarmalayıcı (wrapper) tür dönüşümleri temel kavramıdır.',
    implicitSummary:
      'Java yalnızca veri kaybı olmayan genişletmelerde örtülü dönüşüm (Widening) yapar: byte -> short -> int -> long -> float -> double. Ayrıca `int` ile `Integer` arasında Autoboxing/Unboxing destekler.',
    explicitSummary:
      'Daraltmalarda `(int)ondalik` açık cast zorunludur. Metinlerden sayıya dönüşümde `Integer.parseInt(s)` veya `Double.parseDouble(s)`, tersinde `String.valueOf(x)` kullanılır.',
    pitfallNote:
      '`Integer` sarmalayıcı nesnelerini `==` ile karşılaştırmak -128..127 aralığı dışında `false` döndürebilir! Referans türlerinde içerik karşılaştırması için daima `.equals()` kullanılmalıdır.',
    conversionRules: [
      {
        fromType: 'int',
        toType: 'double',
        kind: 'Örtülü (Implicit)',
        syntax: 'double d = sayi;',
        exampleIn: '42',
        exampleOut: '42.0',
        safety: 'safe',
        note: 'Genişletme dönüşümü (widening) otomatik ve veri kayıpsızdır.',
      },
      {
        fromType: 'double',
        toType: 'int',
        kind: 'Açık (Explicit)',
        syntax: 'int n = (int) ondalik;',
        exampleIn: '9.87',
        exampleOut: '9',
        safety: 'precision',
        note: 'Ondalık kısım sıfıra doğru kesilir; yuvarlama için `Math.round()` gerekir.',
      },
      {
        fromType: 'String',
        toType: 'int',
        kind: 'Fonksiyon / Metot',
        syntax: 'Integer.parseInt(metin)',
        exampleIn: '"256"',
        exampleOut: '256',
        safety: 'risk',
        note: 'Geçersiz metinlerde `NumberFormatException` fırlatır; `try / catch` ile korunmalıdır.',
      },
      {
        fromType: 'int',
        toType: 'String',
        kind: 'Fonksiyon / Metot',
        syntax: 'String.valueOf(sayi)',
        exampleIn: '2026',
        exampleOut: '"2026"',
        safety: 'safe',
        note: '`null` güvenlidir ve gereksiz string birleştirmesinden (`"" + sayi`) daha temizdir.',
      },
      {
        fromType: 'String',
        toType: 'boolean',
        kind: 'Fonksiyon / Metot',
        syntax: 'Boolean.parseBoolean(metin)',
        exampleIn: '"true" / "0"',
        exampleOut: 'true / false',
        safety: 'safe',
        note: 'Yalnızca `"true"` (büyük/küçük harf duyarsız) için `true`, diğer tüm metinlerde `false` döner.',
      },
    ],
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JS',
    paradigm: 'Çoklu Paradigma · Olay Tabanlı ve Fonksiyonel',
    typingSystem: 'Dinamik · Zayıf (Otomatik Coercion)',
    memoryModel: 'Otomatik Çöp Toplayıcı (V8 / SpiderMonkey Motorları)',
    engineeringFocus: 'Web arayüzleri, Node.js arka uç servisleri, gerçek zamanlı uygulamalar',
    summary:
      'Tarayıcıların ve modern tam yığın web geliştirmenin evrensel dilidir. Esnek dinamik yapısı sayesinde hızlı prototipleme sunar ancak otomatik tür zorlamalarını (coercion) iyi bilmek gerekir.',
    implicitSummary:
      'JavaScript `+` operatöründe taraflardan biri metinse birleştirme yapar (`"5" + 2 === "52"`), `-` veya `*` operatörlerinde ise metni sayıya çevirir (`"5" - 2 === 3`).',
    explicitSummary:
      'Açık dönüşümler `Number(val)`, `String(val)`, `Boolean(val)`, `Math.trunc(x)` ve daima taban parametresiyle `parseInt(str, 10)` kullanılarak yapılır.',
    pitfallNote:
      '`Number("")` sonucu `0` üretirken `parseInt("48px", 10)` sonucu `48` döner ve geçersiz sayısal dönüşüm `NaN` verir. `NaN === NaN` daima `false` olduğundan `Number.isNaN()` ile kontrol edilmelidir.',
    conversionRules: [
      {
        fromType: 'number (float)',
        toType: 'number (int)',
        kind: 'Fonksiyon / Metot',
        syntax: 'Math.trunc(ondalik)',
        exampleIn: '-4.6 / 9.87',
        exampleOut: '-4 / 9',
        safety: 'precision',
        note: 'JS’de tüm sayılar 64-bit IEEE 754 `number` türündedir; `Math.trunc` sıfıra doğru keser.',
      },
      {
        fromType: 'string',
        toType: 'number',
        kind: 'Fonksiyon / Metot',
        syntax: 'Number(metin)',
        exampleIn: '"42" / "48px"',
        exampleOut: '42 / NaN',
        safety: 'risk',
        note: 'Tüm metni katı denetler; sayısal olmayan karakter varsa `NaN` döndürür.',
      },
      {
        fromType: 'string',
        toType: 'number (int)',
        kind: 'Fonksiyon / Metot',
        syntax: 'parseInt(metin, 10)',
        exampleIn: '"48px"',
        exampleOut: '48',
        safety: 'precision',
        note: 'Baştaki tamsayı öneki okur; ikinci parametre `10` (onluk taban) mutlaka belirtilmelidir.',
      },
      {
        fromType: 'any',
        toType: 'boolean',
        kind: 'Fonksiyon / Metot',
        syntax: 'Boolean(deger)',
        exampleIn: '"0" / "" / 0',
        exampleOut: 'true / false / false',
        safety: 'risk',
        note: 'Yalnızca `false`, `0`, `""`, `null`, `undefined` ve `NaN` falsy kabul edilir; `"0"` ve `[]` true döner.',
      },
      {
        fromType: 'number',
        toType: 'string',
        kind: 'Fonksiyon / Metot',
        syntax: 'String(sayi)',
        exampleIn: '2026',
        exampleOut: '"2026"',
        safety: 'safe',
        note: '`null` ve `undefined` değerlerinde bile hata fırlatmadan metin üretir.',
      },
    ],
  },
  sql: {
    id: 'sql',
    name: 'SQL',
    shortLabel: 'SQL',
    paradigm: 'Bildirimsel (Declarative) İlişkisel Sorgu Dili',
    typingSystem: 'Şema Tabanlı Katı Sütun Türleri (PostgreSQL / ANSI SQL)',
    memoryModel: 'Veritabanı Sayfa Tamponu, B-Tree İndeksler ve Sorgu Planlayıcı',
    engineeringFocus: 'İlişkisel veritabanları, analitik raporlama, veri bütünlüğü (Supabase/PostgreSQL)',
    summary:
      'Verinin nasıl değil *ne* olarak seçileceğini tanımlayan ilişkisel standarttır. Özellikle PostgreSQL ve Supabase kullanan mühendisler için pencere fonksiyonları, CTE’ler ve kesin `CAST` dönüşümleri vazgeçilmezdir.',
    implicitSummary:
      'PostgreSQL uyumlu sayısal ifadelerde (`INTEGER + NUMERIC -> NUMERIC`) örtülü yükseltme yapar; ancak metin ile sayıyı (`\'10\' + 5`) otomatik toplamaz ve açık dönüşüm ister.',
    explicitSummary:
      'ANSI standardı `CAST(deger AS INTEGER)` ve PostgreSQL kısayolu `deger::INTEGER` açık dönüşüm sağlar. `NULL` güvenliği için `COALESCE(kolon, 0)` ve biçimli metin için `TO_CHAR` kullanılır.',
    pitfallNote:
      'PostgreSQL/SQL’de iki `INTEGER` bölündüğünde (`5 / 2`) sonuç `2.5` değil `2` olur! Ayrıca `WHERE CAST(tarih AS TEXT) LIKE ...` gibi sütuna uygulanan dönüşümler B-Tree indeks kullanımını bozabilir.',
    conversionRules: [
      {
        fromType: 'NUMERIC / FLOAT',
        toType: 'INTEGER',
        kind: 'Açık (Explicit)',
        syntax: 'CAST(deger AS INTEGER) / TRUNC(deger)',
        exampleIn: '9.87',
        exampleOut: '10 (CAST) / 9 (TRUNC)',
        safety: 'precision',
        note: 'Önemli fark: PostgreSQL `9.87::INT` en yakın tamsayıya yuvarlar (10); kesmek için `TRUNC(9.87)::INT` (9) kullanılır!',
      },
      {
        fromType: 'INTEGER',
        toType: 'NUMERIC',
        kind: 'Açık (Explicit)',
        syntax: 'a::NUMERIC / 2',
        exampleIn: '5 / 2',
        exampleOut: '2.5',
        safety: 'safe',
        note: 'Tamsayı bölmesinde ondalık hassasiyeti korumak için terimlerden biri `NUMERIC` türüne çevrilir.',
      },
      {
        fromType: 'TEXT / VARCHAR',
        toType: 'INTEGER',
        kind: 'Açık (Explicit)',
        syntax: 'CAST(metin AS INTEGER)',
        exampleIn: "'42'",
        exampleOut: '42',
        safety: 'risk',
        note: 'Sayısal olmayan metinlerde sorgu hata verir; öncesinde `CASE WHEN metin ~ \'^[0-9]+$\'` ile korunmalıdır.',
      },
      {
        fromType: 'TEXT',
        toType: 'BOOLEAN',
        kind: 'Açık (Explicit)',
        syntax: "CAST(metin AS BOOLEAN)",
        exampleIn: "'true' / '0' / 'yes'",
        exampleOut: 'true / false / true',
        safety: 'risk',
        note: "PostgreSQL `'true'`, `'t'`, `'1'`, `'yes'` ve `'false'`, `'f'`, `'0'`, `'no'` değerlerini kabul eder; diğerlerinde hata verir.",
      },
      {
        fromType: 'NULLABLE',
        toType: 'Varsayılan Değer',
        kind: 'Fonksiyon / Metot',
        syntax: 'COALESCE(puan, 0)',
        exampleIn: 'NULL',
        exampleOut: '0',
        safety: 'safe',
        note: 'Toplama ve ortalama işlemlerinde `NULL` yayılımını engelleyen en temel SQL fonksiyonudur.',
      },
    ],
  },
};

export type ConversionScenarioId =
  | 'float_to_int'
  | 'int_to_float'
  | 'string_to_int'
  | 'string_to_bool'
  | 'int_division';

export interface ConversionScenario {
  id: ConversionScenarioId;
  label: string;
  sourceLabel: string;
  targetLabel: string;
  defaultInput: string;
  presets: string[];
  placeholder: string;
}

export const CONVERSION_SCENARIOS: ConversionScenario[] = [
  {
    id: 'float_to_int',
    label: 'Ondalık → Tamsayı',
    sourceLabel: 'Ondalık (float / double)',
    targetLabel: 'Tamsayı (int)',
    defaultInput: '9.87',
    presets: ['9.87', '-4.6', '3.0', '128.999'],
    placeholder: 'Örn: 9.87',
  },
  {
    id: 'string_to_int',
    label: 'Metin → Tamsayı',
    sourceLabel: 'Metin (string)',
    targetLabel: 'Tamsayı (int)',
    defaultInput: '42',
    presets: ['42', '12.5', '48px', 'merhaba'],
    placeholder: 'Örn: 42 veya 48px',
  },
  {
    id: 'string_to_bool',
    label: 'Metin → Mantıksal',
    sourceLabel: 'Metin (string)',
    targetLabel: 'Mantıksal (bool)',
    defaultInput: '0',
    presets: ['0', '', 'False', 'true'],
    placeholder: 'Örn: 0, False veya boş bırakın',
  },
  {
    id: 'int_to_float',
    label: 'Tamsayı → Ondalık',
    sourceLabel: 'Tamsayı (int)',
    targetLabel: 'Ondalık (double / float)',
    defaultInput: '25',
    presets: ['25', '-12', '0', '1024'],
    placeholder: 'Örn: 25',
  },
  {
    id: 'int_division',
    label: 'Tamsayı Bölmesi (a / 2)',
    sourceLabel: 'Tamsayı (int)',
    targetLabel: 'Bölüm Sonucu',
    defaultInput: '5',
    presets: ['5', '7', '10', '9'],
    placeholder: 'Örn: 5',
  },
];

export interface LiveConversionResult {
  code: string;
  outputValue: string;
  outputType: string;
  safety: SafetyLevel;
  safetyLabel: string;
  explanation: string;
}

function escapeLiteral(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

export function evaluateTypeConversion(
  lang: LanguageId,
  scenario: ConversionScenarioId,
  rawInput: string
): LiveConversionResult {
  const trimmed = rawInput.trim();

  if (scenario === 'float_to_int') {
    const parsed = Number(trimmed.replace(',', '.'));
    const valid = trimmed !== '' && Number.isFinite(parsed);
    const num = valid ? parsed : 9.87;
    const truncated = Math.trunc(num);
    const hasFraction = Math.abs(num - truncated) > 1e-9;

    const codeMap: Record<LanguageId, string> = {
      c: `double girdi = ${num};\nint sonuc = (int)girdi;`,
      cpp: `double girdi = ${num};\nint sonuc = static_cast<int>(girdi);`,
      csharp: `double girdi = ${num};\nint kesilen = (int)girdi; // Yuvarlama: Convert.ToInt32(girdi)`,
      java: `double girdi = ${num};\nint sonuc = (int) girdi;`,
      python: `girdi = ${num}\nsonuc = int(girdi)`,
      javascript: `const girdi = ${num};\nconst sonuc = Math.trunc(girdi);`,
      php: `$girdi = ${num};\n$sonuc = (int)$girdi;`,
      sql: `SELECT TRUNC(${num})::INTEGER AS kesilen,\n       CAST(${num} AS INTEGER) AS yuvarlanan;`,
    };

    if (lang === 'sql') {
      const rounded = Math.round(num);
      return {
        code: codeMap.sql,
        outputValue: `${truncated} (CAST ile ${rounded})`,
        outputType: 'INTEGER',
        safety: hasFraction ? 'precision' : 'safe',
        safetyLabel: hasFraction ? 'Yuvarlama / Kesme Farkı' : 'Kayıpsız Dönüşüm',
        explanation: hasFraction
          ? `PostgreSQL’de \`CAST(${num} AS INTEGER)\` yuvarlama yaparak ${rounded} üretir; ondalığı kesmek için \`TRUNC(${num})::INTEGER\` (${truncated}) kullanılmalıdır.`
          : `Ondalık kısım sıfır olduğundan ${truncated} değeri kayıpsız INTEGER olarak saklanır.`,
      };
    }

    return {
      code: codeMap[lang],
      outputValue: String(truncated),
      outputType: lang === 'javascript' ? 'number' : 'int',
      safety: hasFraction ? 'precision' : 'safe',
      safetyLabel: hasFraction ? 'Hassasiyet Kaybı' : 'Kayıpsız Dönüşüm',
      explanation: hasFraction
        ? `${LANGUAGES[lang].name} dilinde ondalıktan tamsayıya dönüşüm yuvarlama yapmaz; .${String(num).split('.')[1] ?? ''} kısmı doğrudan kesilerek ${truncated} elde edilir.`
        : `Ondalık bölüm sıfır olduğu için ${truncated} değeri veri kaybı olmadan tamsayıya dönüştürüldü.`,
    };
  }

  if (scenario === 'int_to_float') {
    const parsed = parseInt(trimmed, 10);
    const num = Number.isNaN(parsed) ? 25 : parsed;
    const formattedFloat = Number.isInteger(num) ? `${num}.0` : String(num);

    const codeMap: Record<LanguageId, string> = {
      c: `int girdi = ${num};\ndouble sonuc = (double)girdi;`,
      cpp: `int girdi = ${num};\ndouble sonuc = static_cast<double>(girdi);`,
      csharp: `int girdi = ${num};\ndouble sonuc = girdi; // Örtülü genişletme`,
      java: `int girdi = ${num};\ndouble sonuc = girdi; // Örtülü genişletme`,
      python: `girdi = ${num}\nsonuc = float(girdi)`,
      javascript: `const girdi = ${num};\nconst sonuc = Number(girdi); // JS tüm sayıları float64 saklar`,
      php: `$girdi = ${num};\n$sonuc = (float)$girdi;`,
      sql: `SELECT CAST(${num} AS NUMERIC(10, 1)) AS sonuc;`,
    };

    const outputTypeMap: Record<LanguageId, string> = {
      c: 'double',
      cpp: 'double',
      csharp: 'double',
      java: 'double',
      python: 'float',
      javascript: 'number (IEEE 754)',
      php: 'float',
      sql: 'NUMERIC',
    };

    return {
      code: codeMap[lang],
      outputValue: formattedFloat,
      outputType: outputTypeMap[lang],
      safety: 'safe',
      safetyLabel: 'Güvenli Genişletme',
      explanation: `Tamsayıdan ondalık türe geçiş genişletici (widening) dönüşümdür; ${num} değeri hassasiyet kaybetmeden ${formattedFloat} olarak saklanır.`,
    };
  }

  if (scenario === 'int_division') {
    const parsed = parseInt(trimmed, 10);
    const num = Number.isNaN(parsed) ? 5 : parsed;
    const intDiv = Math.trunc(num / 2);
    const exactDiv = num / 2;
    const losesFraction = num % 2 !== 0;

    if (lang === 'python') {
      return {
        code: `a = ${num}\nsonuc = a / 2   # Tamsayı bölmesi için: a // 2`,
        outputValue: String(exactDiv),
        outputType: 'float',
        safety: 'safe',
        safetyLabel: 'Otomatik Ondalık',
        explanation: `Python 3’te "/" operatörü iki tamsayıyı bölerken bile sonucu örtülü olarak float (${exactDiv}) üretir. Tamsayı bölmesi isterseniz "//" (${Math.floor(num / 2)}) kullanırsınız.`,
      };
    }

    if (lang === 'javascript') {
      return {
        code: `const a = ${num};\nconst sonuc = a / 2; // Tamsayı: Math.trunc(a / 2)`,
        outputValue: String(exactDiv),
        outputType: 'number',
        safety: 'safe',
        safetyLabel: 'Kayan Noktalı Bölme',
        explanation: `JavaScript tüm sayıları 64-bit kayan noktalı tuttuğu için ${num} / 2 doğrudan ${exactDiv} döndürür; tamsayı kısmı için \`Math.trunc(a / 2)\` (${intDiv}) kullanılır.`,
      };
    }

    if (lang === 'php') {
      return {
        code: `$a = ${num};\n$sonuc = $a / 2; // Tamsayı bölmesi: intdiv($a, 2)`,
        outputValue: String(exactDiv),
        outputType: losesFraction ? 'float' : 'int',
        safety: 'safe',
        safetyLabel: 'Dinamik Tür Terfisi',
        explanation: `PHP’de "/" bölmesi tam bölünüyorsa int (${intDiv}), kalan varsa otomatik float (${exactDiv}) döndürür.`,
      };
    }

    if (lang === 'sql') {
      return {
        code: `SELECT ${num} / 2 AS tamsayi_bolum,\n       ${num}::NUMERIC / 2 AS ondalik_bolum;`,
        outputValue: `${intDiv} (NUMERIC ile ${exactDiv})`,
        outputType: 'INTEGER',
        safety: losesFraction ? 'precision' : 'safe',
        safetyLabel: losesFraction ? 'SQL Tamsayı Bölmesi' : 'Tam Bölünme',
        explanation: losesFraction
          ? `PostgreSQL/SQL’de iki INTEGER bölündüğünde (${num} / 2) ondalık kesilir ve ${intDiv} döner. Kesirli oranlar için \`${num}::NUMERIC / 2\` (${exactDiv}) yazılmalıdır.`
          : `${num} çift sayı olduğundan ${num} / 2 kayıpsız biçimde ${intDiv} üretir.`,
      };
    }

    const codeMap: Record<'c' | 'cpp' | 'csharp' | 'java', string> = {
      c: `int a = ${num};\nint bolum = a / 2;         // ${intDiv}\ndouble gercek = (double)a / 2; // ${exactDiv}`,
      cpp: `int a = ${num};\nint bolum = a / 2;                  // ${intDiv}\ndouble gercek = static_cast<double>(a) / 2; // ${exactDiv}`,
      csharp: `int a = ${num};\nint bolum = a / 2;           // ${intDiv}\ndouble gercek = (double)a / 2; // ${exactDiv}`,
      java: `int a = ${num};\nint bolum = a / 2;           // ${intDiv}\ndouble gercek = (double) a / 2; // ${exactDiv}`,
    };

    return {
      code: codeMap[lang],
      outputValue: `${intDiv} (cast ile ${exactDiv})`,
      outputType: 'int',
      safety: losesFraction ? 'precision' : 'safe',
      safetyLabel: losesFraction ? 'Tamsayı Bölmesi Kesmesi' : 'Tam Bölünme',
      explanation: losesFraction
        ? `${LANGUAGES[lang].name} dilinde iki int bölündüğünde (${num} / 2) ondalık kısım atılır ve ${intDiv} elde edilir. Gerçek ${exactDiv} sonucu için terimlerden biri double türüne dönüştürülmelidir.`
        : `${num} çift sayı olduğundan ${num} / 2 işlemi kayıpsız biçimde ${intDiv} üretir.`,
    };
  }

  if (scenario === 'string_to_int') {
    const esc = escapeLiteral(rawInput);
    const isStrictInt = /^[+-]?\d+$/.test(trimmed);
    const leadingIntMatch = trimmed.match(/^[+-]?\d+/);
    const leadingInt = leadingIntMatch ? parseInt(leadingIntMatch[0], 10) : null;

    if (lang === 'c') {
      const code = `const char *metin = "${esc}";\nchar *son;\nlong sonuc = strtol(metin, &son, 10);`;
      if (isStrictInt) {
        return {
          code,
          outputValue: String(parseInt(trimmed, 10)),
          outputType: 'long',
          safety: 'safe',
          safetyLabel: 'Başarılı Ayrıştırma',
          explanation: '`strtol` tüm karakterleri başarıyla okudu ve `son` işaretçisi metin sonunu (`\\0`) gösterdi.',
        };
      }
      if (leadingInt !== null) {
        return {
          code,
          outputValue: `${leadingInt} (kalan: "${trimmed.slice(leadingIntMatch![0].length)}")`,
          outputType: 'long',
          safety: 'precision',
          safetyLabel: 'Kısmi Okuma',
          explanation: `C’deki \`strtol\` baştaki ${leadingInt} kısmını okur ve sayısal olmayan ilk karakterde durur. \`*son != '\\0'\` kontrolü ile kısmi okuma yakalanmalıdır.`,
        };
      }
      return {
        code,
        outputValue: '0 (son == metin → geçersiz)',
        outputType: 'long',
        safety: 'risk',
        safetyLabel: 'Geçersiz Metin',
        explanation: 'Metin sayı ile başlamadığı için `strtol` 0 döndürür ve `son == metin` eşitliği ile dönüşümün başarısız olduğu anlaşılır.',
      };
    }

    if (lang === 'cpp') {
      const code = `std::string metin = "${esc}";\nint sonuc = std::stoi(metin);`;
      if (isStrictInt) {
        return {
          code,
          outputValue: String(parseInt(trimmed, 10)),
          outputType: 'int',
          safety: 'safe',
          safetyLabel: 'Başarılı Ayrıştırma',
          explanation: '`std::stoi` geçerli tamsayı metnini doğrudan `int` türüne dönüştürdü.',
        };
      }
      if (leadingInt !== null) {
        return {
          code,
          outputValue: `${leadingInt} (sonraki karakterler yok sayıldı)`,
          outputType: 'int',
          safety: 'precision',
          safetyLabel: 'Kısmi Ayrıştırma',
          explanation: '`std::stoi` baştaki sayısal öneki okur. Tam metin doğrulaması için ikinci parametre (`size_t* pos`) uzunlukla karşılaştırılmalıdır.',
        };
      }
      return {
        code,
        outputValue: 'std::invalid_argument istisnası',
        outputType: 'Hata (Exception)',
        safety: 'risk',
        safetyLabel: 'Çalışma Zamanı Hatası',
        explanation: 'Sayısal önek bulunmadığı için `std::stoi` çalışma zamanında `std::invalid_argument` fırlatır; `try / catch` bloğu içinde kullanılmalıdır.',
      };
    }

    if (lang === 'csharp') {
      const code = `string metin = "${esc}";\nbool basarili = int.TryParse(metin, out int sonuc);`;
      if (isStrictInt) {
        return {
          code,
          outputValue: `true → sonuc = ${parseInt(trimmed, 10)}`,
          outputType: 'int',
          safety: 'safe',
          safetyLabel: 'Güvenli Ayrıştırma',
          explanation: '`int.TryParse` metnin tamamını sıkı biçimde doğruladı ve istisna fırlatmadan tamsayıyı üretti.',
        };
      }
      return {
        code,
        outputValue: 'false → sonuc = 0',
        outputType: 'bool + int',
        safety: 'risk',
        safetyLabel: 'Geçersiz Biçim (Yakalandı)',
        explanation: 'Metin saf tamsayı olmadığı için `int.TryParse` çökmeden `false` döndürür (`int.Parse` kullanılsaydı `FormatException` fırlatırdı).',
      };
    }

    if (lang === 'php') {
      const code = `$metin = "${esc}";\n$sonuc = (int)$metin;`;
      if (isStrictInt) {
        return {
          code,
          outputValue: String(parseInt(trimmed, 10)),
          outputType: 'int',
          safety: 'safe',
          safetyLabel: 'Temiz Dönüşüm',
          explanation: 'Geçerli tamsayı metni `(int)` cast operatörü ile doğrudan tamsayıya çevrildi.',
        };
      }
      if (leadingInt !== null) {
        return {
          code,
          outputValue: String(leadingInt),
          outputType: 'int',
          safety: 'precision',
          safetyLabel: 'Önek Kesilmesi',
          explanation: `PHP \`(int)\` operatörü baştaki ${leadingInt} değerini alır ve sonrasındaki karakterleri sessizce atar. Katı doğrulama için \`filter_var($metin, FILTER_VALIDATE_INT)\` kullanın.`,
        };
      }
      return {
        code,
        outputValue: '0',
        outputType: 'int',
        safety: 'risk',
        safetyLabel: 'Sessiz Sıfır Dönüşümü',
        explanation: 'PHP sayısal olmayan metni hata fırlatmadan `0` değerine çevirir. Bu sessiz dönüşüm finansal ve mühendislik hesaplarında dikkatle doğrulanmalıdır.',
      };
    }

    if (lang === 'java') {
      const code = `String metin = "${esc}";\nint sonuc = Integer.parseInt(metin);`;
      if (isStrictInt) {
        return {
          code,
          outputValue: String(parseInt(trimmed, 10)),
          outputType: 'int',
          safety: 'safe',
          safetyLabel: 'Temiz Ayrıştırma',
          explanation: '`Integer.parseInt` saf tamsayı metnini doğrudan ilkel `int` türüne çevirdi.',
        };
      }
      return {
        code,
        outputValue: 'NumberFormatException istisnası',
        outputType: 'Hata (Exception)',
        safety: 'risk',
        safetyLabel: 'Format Hatası',
        explanation: 'Java sıkı tür denetimi yapar; ondalık veya harf içeren metinlerde `Integer.parseInt` anında `NumberFormatException` fırlatır.',
      };
    }

    if (lang === 'javascript') {
      const code = `const metin = "${esc}";\nconst strict = Number(metin);\nconst parsed = parseInt(metin, 10);`;

      if (isStrictInt) {
        return {
          code,
          outputValue: String(parseInt(trimmed, 10)),
          outputType: 'number',
          safety: 'safe',
          safetyLabel: 'Başarılı Dönüşüm',
          explanation: `Hem \`Number()\` hem \`parseInt(metin, 10)\` geçerli tamsayıyı güvenle ${parseInt(trimmed, 10)} olarak döndürdü.`,
        };
      }
      if (leadingInt !== null) {
        return {
          code,
          outputValue: `parseInt: ${leadingInt} · Number: ${Number.isFinite(Number(trimmed)) ? Number(trimmed) : 'NaN'}`,
          outputType: 'number',
          safety: 'precision',
          safetyLabel: 'parseInt / Number Farkı',
          explanation: `\`parseInt("${esc}", 10)\` baştaki ${leadingInt} önekini alıp gerisini atarken, \`Number()\` tüm metni sıkı biçimde değerlendirir.`,
        };
      }
      return {
        code,
        outputValue: trimmed === '' ? 'Number: 0 · parseInt: NaN' : 'NaN',
        outputType: 'number (NaN)',
        safety: 'risk',
        safetyLabel: 'NaN Riski',
        explanation:
          trimmed === ''
            ? 'Dikkat: `Number("")` sessizce `0` döndürürken `parseInt("", 10)` `NaN` üretir. Boş girdi her zaman ayrıca kontrol edilmelidir.'
            : 'Geçersiz sayısal metinlerde `NaN` üretilir; kontrol için `Number.isNaN(sonuc)` kullanılmalıdır.',
      };
    }

    if (lang === 'sql') {
      const sqlEsc = rawInput.replace(/'/g, "''");
      const code = `SELECT CAST('${sqlEsc}' AS INTEGER) AS sonuc;`;
      if (isStrictInt) {
        return {
          code,
          outputValue: String(parseInt(trimmed, 10)),
          outputType: 'INTEGER',
          safety: 'safe',
          safetyLabel: 'Geçerli SQL Cast',
          explanation: 'PostgreSQL/SQL `CAST` ifadesi geçerli tamsayı metnini doğrudan `INTEGER` sütun türüne dönüştürdü.',
        };
      }
      return {
        code,
        outputValue: 'ERROR: invalid input syntax for type integer',
        outputType: 'SQL Hatası',
        safety: 'risk',
        safetyLabel: 'Sorgu Hatası Riski',
        explanation: 'SQL geçersiz metni sessizce sıfıra çevirmez ve sorguyu durdurur; güvenli dönüşüm için `CASE WHEN col ~ \'^[+-]?[0-9]+$\' THEN col::INT END` kullanılmalıdır.',
      };
    }

    // Python
    const code = `metin = "${esc}"\nsonuc = int(metin)`;
    if (isStrictInt) {
      return {
        code,
        outputValue: String(parseInt(trimmed, 10)),
        outputType: 'int',
        safety: 'safe',
        safetyLabel: 'Temiz Dönüşüm',
        explanation: 'Python `int()` fonksiyonu saf tamsayı metnini yüksek duyarlıklı (keyfi uzunluklu) tamsayıya dönüştürdü.',
      };
    }
    return {
      code,
      outputValue: `ValueError: invalid literal for int()`,
      outputType: 'Hata (Exception)',
      safety: 'risk',
      safetyLabel: 'ValueError Riski',
      explanation:
        /^[+-]?\d+\.\d+$/.test(trimmed)
          ? 'Python’da ondalık noktalı metin doğrudan `int("12.5")` ile çevrilemez; önce `int(float(metin))` yazılmalıdır.'
          : 'Python güçlü türlüdür; sayısal olmayan karakterler içeren metinleri sessizce 0 yapmaz, açıkça `ValueError` fırlatır.',
    };
  }

  // scenario === 'string_to_bool'
  const esc = escapeLiteral(rawInput);

  if (lang === 'php') {
    const phpBool = rawInput !== '' && rawInput !== '0';
    return {
      code: `$metin = "${esc}";\n$durum = (bool)$metin;`,
      outputValue: phpBool ? 'true' : 'false',
      outputType: 'bool',
      safety: rawInput === '0' || rawInput.toLowerCase() === 'false' ? 'risk' : 'safe',
      safetyLabel: rawInput === '0' ? 'PHP Özel Kuralı' : 'Mantıksal Değerlendirme',
      explanation:
        rawInput === '0'
          ? 'PHP’de yalnızca boş metin `""` değil, `"0"` metni de `false` kabul edilir!'
          : rawInput === ''
            ? 'Boş metin `""` PHP’de `false` olarak değerlendirilir.'
            : `"${esc}" boş olmayan ve "0" dışındaki bir metin olduğundan PHP bunu \`true\` olarak değerlendirir (metin "False" yazsa bile!).`,
    };
  }

  if (lang === 'python') {
    const pyBool = rawInput.length > 0;
    return {
      code: `metin = "${esc}"\ndurum = bool(metin)`,
      outputValue: pyBool ? 'True' : 'False',
      outputType: 'bool',
      safety: rawInput === '0' || rawInput.toLowerCase() === 'false' ? 'risk' : 'safe',
      safetyLabel: rawInput.toLowerCase() === 'false' ? 'Sık Yapılan Tuzak' : 'Uzunluk Tabanlı',
      explanation: pyBool
        ? `Python’da \`bool(str)\` yalnızca uzunluğa bakar. "${esc}" boş olmadığı için ("0" veya "False" olsa bile) \`True\` döner.`
        : 'Boş string `""` Python’da `False` (falsy) olarak değerlendirilir.',
    };
  }

  if (lang === 'csharp') {
    const lower = trimmed.toLowerCase();
    const ok = lower === 'true' || lower === 'false';
    return {
      code: `string metin = "${esc}";\nbool ok = bool.TryParse(metin, out bool durum);`,
      outputValue: ok ? `true → durum = ${lower}` : 'false → durum = false',
      outputType: 'bool',
      safety: ok ? 'safe' : 'risk',
      safetyLabel: ok ? 'Katı Doğrulama Başarılı' : 'Geçersiz Bool Metni',
      explanation: ok
        ? 'C# `bool.TryParse` yalnızca `"true"` veya `"false"` metinlerini (büyük/küçük harf duyarsız) geçerli kabul eder.'
        : 'C# güçlü türlüdür; `"0"` veya `""` metinlerini otomatik `bool` yapmaz, `TryParse` `false` döndürür.',
    };
  }

  if (lang === 'cpp') {
    const isEmpty = rawInput.length === 0;
    return {
      code: `std::string metin = "${esc}";\nbool doluMu = !metin.empty();`,
      outputValue: isEmpty ? 'false' : 'true',
      outputType: 'bool',
      safety: 'safe',
      safetyLabel: 'Açık Kontrol Gerekli',
      explanation:
        'C++’ta `std::string` doğrudan `bool` türüne örtülü dönüşmez (derleme hatası verir). Doluluk için `!metin.empty()`, metin içeriği için açık karşılaştırma (`metin == "true"`) yazılır.',
    };
  }

  if (lang === 'java') {
    const isTrue = trimmed.toLowerCase() === 'true';
    return {
      code: `String metin = "${esc}";\nboolean durum = Boolean.parseBoolean(metin);`,
      outputValue: isTrue ? 'true' : 'false',
      outputType: 'boolean',
      safety: 'safe',
      safetyLabel: 'Yalnızca "true" Doğru',
      explanation: isTrue
        ? '`Boolean.parseBoolean` metin "true" ile eşleştiği için `true` döndürdü.'
        : 'Java’da `Boolean.parseBoolean` yalnızca `"true"` (büyük/küçük harf duyarsız) metninde `true`, diğer tüm metinlerde istisna fırlatmadan `false` döner.',
    };
  }

  if (lang === 'javascript') {
    const jsBool = rawInput.length > 0;
    return {
      code: `const metin = "${esc}";\nconst durum = Boolean(metin);`,
      outputValue: jsBool ? 'true' : 'false',
      outputType: 'boolean',
      safety: rawInput === '0' || rawInput.toLowerCase() === 'false' ? 'risk' : 'safe',
      safetyLabel: rawInput.toLowerCase() === 'false' || rawInput === '0' ? 'Truthy Metin Tuzağı' : 'Uzunluk Tabanlı',
      explanation: jsBool
        ? `JavaScript’te boş olmayan her string (\`"0"\` ve \`"False"\` dahil) \`Boolean()\` ile \`true\` üretir; değer kontrolü için \`metin.toLowerCase() === "true"\` yazılmalıdır.`
        : 'Boş string `""` falsy olduğu için `false` döndürür.',
    };
  }

  if (lang === 'sql') {
    const sqlEsc = rawInput.replace(/'/g, "''");
    const lower = trimmed.toLowerCase();
    const trueSet = new Set(['true', 't', '1', 'yes', 'y', 'on']);
    const falseSet = new Set(['false', 'f', '0', 'no', 'n', 'off']);
    const code = `SELECT CAST('${sqlEsc}' AS BOOLEAN) AS durum;`;
    if (trueSet.has(lower) || falseSet.has(lower)) {
      return {
        code,
        outputValue: trueSet.has(lower) ? 'true' : 'false',
        outputType: 'BOOLEAN',
        safety: 'safe',
        safetyLabel: 'Geçerli Boolean Metni',
        explanation: `PostgreSQL \`'${sqlEsc}'\` değerini geçerli bir mantıksal sabit olarak tanıyıp \`${trueSet.has(lower) ? 'true' : 'false'}\` üretti.`,
      };
    }
    return {
      code,
      outputValue: 'ERROR: invalid input syntax for type boolean',
      outputType: 'SQL Hatası',
      safety: 'risk',
      safetyLabel: 'Geçersiz Boolean',
      explanation: 'PostgreSQL boş string veya tanınmayan metinleri otomatik `BOOLEAN` yapmaz ve hata döndürür.',
    };
  }

  // C
  const isEmpty = rawInput.length === 0;
  return {
    code: `const char *metin = "${esc}";\nbool doluMu = (metin[0] != '\\0');`,
    outputValue: isEmpty ? 'false (0)' : 'true (1)',
    outputType: 'bool (<stdbool.h>)',
    safety: 'risk',
    safetyLabel: 'İşaretçi Tuzağına Dikkat',
    explanation:
      'C’de `(bool)metin` yazarsanız metnin içeriğine değil, bellek adresinin NULL olup olmadığına bakar (`""` bile true olur!). İçerik kontrolü için `metin[0] != \'\\0\'` yazılmalıdır.',
  };
}
