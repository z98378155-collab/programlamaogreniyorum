import type { LanguageId } from './languages';

export interface LanguageLevelGroup {
  id: 'low' | 'mid' | 'high' | 'declarative';
  title: string;
  subtitle: string;
  description: string;
  executionModel: string;
  examples: string;
  linkedLanguages: LanguageId[];
}

export const LANGUAGE_LEVELS: LanguageLevelGroup[] = [
  {
    id: 'low',
    title: 'Düşük Seviyeli Diller',
    subtitle: 'Makine Dili (0-1) · Assembly',
    description:
      'İşlemcinin doğrudan anladığı ikili kodlar veya donanım komutlarına birebir karşılık gelen sembolik komutlardır. Hız en üst düzeydedir ancak donanıma bağımlıdır ve yazımı zordur.',
    executionModel: 'Doğrudan İşlemci / Assembler',
    examples: 'x86 Assembly, ARM Assembly, Makine Kodu',
    linkedLanguages: [],
  },
  {
    id: 'mid',
    title: 'Orta Seviyeli Diller',
    subtitle: 'Donanım Kontrolü + Yapısal Kod',
    description:
      'Hem bellek adreslerine (işaretçilere) doğrudan erişim sağlar hem de insan tarafından okunabilir döngü, fonksiyon ve yapısal bloklar sunar.',
    executionModel: 'Derleyici (Compiler → Makine Kodu)',
    examples: 'C, C++',
    linkedLanguages: ['c', 'cpp'],
  },
  {
    id: 'high',
    title: 'Yüksek Seviyeli Diller',
    subtitle: 'İnsan Diline Yakın · Yüksek Üretkenlik',
    description:
      'Bellek yönetimi ve donanım ayrıntılarını soyutlar; mühendisin doğrudan iş mantığına, algoritmaya ve sistem mimarisine odaklanmasını sağlar.',
    executionModel: 'Yorumlayıcı (Interpreter) veya Sanal Makine (JVM / CLR)',
    examples: 'C#, Java, Python, JavaScript, PHP',
    linkedLanguages: ['csharp', 'java', 'python', 'javascript', 'php'],
  },
  {
    id: 'declarative',
    title: 'Bildirimsel ve Sorgu Dilleri',
    subtitle: 'Nasıl Değil, Ne İstendiğini Tanımlama',
    description:
      'Adım adım döngü yazmak yerine istenen veri kümesini ve kuralları bildirir; en hızlı yürütme planını veritabanı motoru kendisi seçer.',
    executionModel: 'Sorgu Planlayıcı (Query Optimizer)',
    examples: 'SQL (PostgreSQL, MySQL, SQLite)',
    linkedLanguages: ['sql'],
  },
];

export interface ExecutionComparisonRow {
  method: string;
  howItWorks: string;
  advantage: string;
  languages: string;
}

export const EXECUTION_COMPARISON: ExecutionComparisonRow[] = [
  {
    method: 'Derleyici (Compiler)',
    howItWorks: 'Kaynak kodun tamamını çalıştırmadan önce makine diline çevirir.',
    advantage: 'Çok yüksek çalışma hızı; sözdizimi hataları çalışmadan yakalanır.',
    languages: 'C, C++',
  },
  {
    method: 'Yorumlayıcı (Interpreter)',
    howItWorks: 'Kodu satır satır okuyup çalışma zamanında anında yürütür.',
    advantage: 'Hızlı prototipleme, esnek test ve platform bağımsız geliştirme.',
    languages: 'Python, PHP, JavaScript',
  },
  {
    method: 'Hibrit (Bytecode + JIT)',
    howItWorks: 'Önce ara koda (bytecode) derlenir, ardından sanal makinede hızlandırılarak çalışır.',
    advantage: 'Taşınabilirlik ile yüksek çalışma performansını dengeler.',
    languages: 'Java (JVM), C# (.NET CLR)',
  },
];

export type FlowchartSymbolId = 'terminal' | 'io' | 'process' | 'decision' | 'loop';

export interface FlowchartSymbolInfo {
  id: FlowchartSymbolId;
  name: string;
  geometry: string;
  purpose: string;
  exampleText: string;
  codeByLanguage: Record<LanguageId, string>;
}

export const FLOWCHART_SYMBOLS: FlowchartSymbolInfo[] = [
  {
    id: 'terminal',
    name: 'Başla / Bitir (Terminal)',
    geometry: 'Elips / Yuvarlatılmış Kapsül',
    purpose:
      'Algoritmanın nereden başladığını ve hangi noktada sonlandığını kesin olarak gösterir. Her akış şemasında bir başlangıç ve en az bir bitiş bulunur.',
    exampleText: 'BAŞLA  /  BİTİR',
    codeByLanguage: {
      c: 'int main(void) {\n    /* ... */\n    return 0;\n}',
      cpp: 'int main() {\n    // ...\n    return 0;\n}',
      csharp: 'static void Main(string[] args) {\n    // ...\n}',
      java: 'public static void main(String[] args) {\n    // ...\n}',
      python: 'def main():\n    # ...\n\nif __name__ == "__main__":\n    main()',
      javascript: 'function main() {\n  // ...\n}\nmain();',
      php: '<?php\ndeclare(strict_types=1);\n// Program akışı',
      sql: 'BEGIN;\n-- Sorgu bloğu\nCOMMIT;',
    },
  },
  {
    id: 'io',
    name: 'Girdi / Çıktı (I/O)',
    geometry: 'Paralelkenar',
    purpose:
      'Kullanıcıdan klavye, dosya veya veritabanı aracılığıyla veri okunmasını ya da sonucun ekrana yazdırılmasını temsil eder.',
    exampleText: 'OKU sayi  /  YAZ sonuc',
    codeByLanguage: {
      c: 'scanf("%d", &sayi);\nprintf("%d\\n", sonuc);',
      cpp: 'std::cin >> sayi;\nstd::cout << sonuc << "\\n";',
      csharp: 'int sayi = int.Parse(Console.ReadLine()!);\nConsole.WriteLine(sonuc);',
      java: 'int sayi = scanner.nextInt();\nSystem.out.println(sonuc);',
      python: 'sayi = int(input("Sayı: "))\nprint(sonuc)',
      javascript: 'const sayi = Number(girdi);\nconsole.log(sonuc);',
      php: '$sayi = (int)fgets(STDIN);\necho $sonuc;',
      sql: 'SELECT sonuc FROM hesaplamalar;',
    },
  },
  {
    id: 'process',
    name: 'İşlem ve Atama',
    geometry: 'Dikdörtgen',
    purpose:
      'Değişken tanımlama, matematiksel hesaplama, tür dönüşümü ve belleğe değer atama adımlarını ifade eder.',
    exampleText: 'toplam = toplam + i',
    codeByLanguage: {
      c: 'int toplam = toplam + i;',
      cpp: 'int toplam = toplam + i;',
      csharp: 'int toplam = toplam + i;',
      java: 'int toplam = toplam + i;',
      python: 'toplam = toplam + i',
      javascript: 'toplam = toplam + i;',
      php: '$toplam = $toplam + $i;',
      sql: 'SET toplam = toplam + i;',
    },
  },
  {
    id: 'decision',
    name: 'Karar / Koşul (If-Else)',
    geometry: 'Eşkenar Dörtgen (Baklava)',
    purpose:
      'Mantıksal bir koşulu (`Evet / Doğru` veya `Hayır / Yanlış`) sınayarak algoritmanın akışını iki farklı dala ayırır.',
    exampleText: 'sayi % 2 == 0 ?',
    codeByLanguage: {
      c: 'if (sayi % 2 == 0) {\n    /* Çift */\n} else {\n    /* Tek */\n}',
      cpp: 'if (sayi % 2 == 0) {\n    // Çift\n} else {\n    // Tek\n}',
      csharp: 'if (sayi % 2 == 0) {\n    // Çift\n} else {\n    // Tek\n}',
      java: 'if (sayi % 2 == 0) {\n    // Çift\n} else {\n    // Tek\n}',
      python: 'if sayi % 2 == 0:\n    durum = "Çift"\nelse:\n    durum = "Tek"',
      javascript: 'if (sayi % 2 === 0) {\n  durum = "Çift";\n} else {\n  durum = "Tek";\n}',
      php: 'if ($sayi % 2 === 0) {\n    $durum = "Çift";\n} else {\n    $durum = "Tek";\n}',
      sql: "CASE WHEN sayi % 2 = 0 THEN 'Çift' ELSE 'Tek' END",
    },
  },
  {
    id: 'loop',
    name: 'Döngü / Tekrar (For-While)',
    geometry: 'Altıgen (Sayaçlı Döngü)',
    purpose:
      'Belirli bir koşul sağlandığı sürece veya belirli bir sayaç aralığında (örneğin `i = 1..N`) aynı işlem bloğunu tekrarlar.',
    exampleText: 'i = 1 → N (adım +1)',
    codeByLanguage: {
      c: 'for (int i = 1; i <= n; i++) {\n    toplam += i;\n}',
      cpp: 'for (int i = 1; i <= n; ++i) {\n    toplam += i;\n}',
      csharp: 'for (int i = 1; i <= n; i++) {\n    toplam += i;\n}',
      java: 'for (int i = 1; i <= n; i++) {\n    toplam += i;\n}',
      python: 'for i in range(1, n + 1):\n    toplam += i',
      javascript: 'for (let i = 1; i <= n; i++) {\n  toplam += i;\n}',
      php: 'for ($i = 1; $i <= $n; $i++) {\n    $toplam += $i;\n}',
      sql: 'SELECT SUM(i) FROM generate_series(1, n) AS i;',
    },
  },
];

export type FlowchartSimId = 'even_odd' | 'sum_to_n';

export interface FlowchartTraceFrame {
  nodeId: string;
  label: string;
  explanation: string;
  stateSummary: string;
}

export function buildFlowchartTrace(
  simId: FlowchartSimId,
  rawNum: number
): FlowchartTraceFrame[] {
  if (simId === 'even_odd') {
    const n = Number.isFinite(rawNum) ? Math.trunc(rawNum) : 14;
    const isEven = n % 2 === 0;
    return [
      {
        nodeId: 'start',
        label: 'BAŞLA',
        explanation: 'Algoritma başlatılır ve bellek çalışma alanı hazırlanır.',
        stateSummary: 'Durum: Başlatıldı',
      },
      {
        nodeId: 'input',
        label: `OKU sayi = ${n}`,
        explanation: `Kullanıcıdan alınan ${n} tamsayısı \`sayi\` değişkenine atanır.`,
        stateSummary: `sayi = ${n}`,
      },
      {
        nodeId: 'decision',
        label: `${n} % 2 == 0 ?`,
        explanation: `Mod alma işlemi yapılır: ${n} % 2 = ${Math.abs(n % 2)}. Koşul ${
          isEven ? 'DOĞRU (Evet)' : 'YANLIŞ (Hayır)'
        } dalına yönlenir.`,
        stateSummary: `kalan = ${Math.abs(n % 2)} → ${isEven ? 'Evet' : 'Hayır'}`,
      },
      {
        nodeId: isEven ? 'yes_out' : 'no_out',
        label: isEven ? 'YAZ "Çift Sayı"' : 'YAZ "Tek Sayı"',
        explanation: isEven
          ? `${n} ikiye kalansız bölündüğü için ekrana "Çift Sayı" yazdırılır.`
          : `${n} ikiye bölündüğünde 1 kalanını verdiği için ekrana "Tek Sayı" yazdırılır.`,
        stateSummary: `Çıktı: "${isEven ? 'Çift Sayı' : 'Tek Sayı'}"`,
      },
      {
        nodeId: 'end',
        label: 'BİTİR',
        explanation: 'Algoritma sonlu adımda başarıyla tamamlanır.',
        stateSummary: 'Durum: Tamamlandı',
      },
    ];
  }

  // sum_to_n
  const clamped = Math.max(1, Math.min(10, Number.isFinite(rawNum) ? Math.trunc(rawNum) : 4));
  const frames: FlowchartTraceFrame[] = [
    {
      nodeId: 'start',
      label: 'BAŞLA',
      explanation: '1’den N’e kadar toplama algoritması başlatılır.',
      stateSummary: 'Durum: Başlatıldı',
    },
    {
      nodeId: 'init',
      label: `N = ${clamped}, toplam = 0, i = 1`,
      explanation: `Hedef sınır N = ${clamped} okunur; biriktirici \`toplam = 0\` ve sayaç \`i = 1\` başlatılır.`,
      stateSummary: `N = ${clamped} · toplam = 0 · i = 1`,
    },
  ];

  let total = 0;
  for (let i = 1; i <= clamped; i++) {
    frames.push({
      nodeId: 'check',
      label: `i <= N (${i} <= ${clamped}) ?`,
      explanation: `Döngü koşulu kontrol edilir: ${i} <= ${clamped} DOĞRU olduğundan döngü gövdesine girilir.`,
      stateSummary: `i = ${i} · toplam = ${total}`,
    });
    total += i;
    frames.push({
      nodeId: 'body',
      label: `toplam += ${i} → ${total}`,
      explanation: `\`toplam\` değeri ${total - i} + ${i} = ${total} olur ve sayaç \`i\` bir artırılır (${i + 1}).`,
      stateSummary: `toplam = ${total} · sonraki i = ${i + 1}`,
    });
  }

  frames.push({
    nodeId: 'check',
    label: `i <= N (${clamped + 1} <= ${clamped}) ?`,
    explanation: `Sayaç ${clamped + 1} sınırı aştığı için koşul YANLIŞ olur ve döngüden çıkılır.`,
    stateSummary: `Döngü bitti · toplam = ${total}`,
  });

  frames.push({
    nodeId: 'output',
    label: `YAZ toplam (${total})`,
    explanation: `Hesaplanan ${total} sonucu ekrana yazdırılır ve program BİTİR düğümüne ulaşır.`,
    stateSummary: `Sonuç = ${total}`,
  });

  return frames;
}

export type SoftwareTechModuleId =
  | 'control'
  | 'functions'
  | 'structures'
  | 'oop'
  | 'pointers_memory'
  | 'file_io';

export interface SoftwareTechModule {
  id: SoftwareTechModuleId;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: string[];
  codeByLanguage: Record<LanguageId, string>;
}

export const SOFTWARE_TECH_MODULES: SoftwareTechModule[] = [
  {
    id: 'control',
    title: 'Kontrol ve Döngü Yapıları',
    subtitle: 'switch-case · while · do-while',
    summary:
      'Çoklu dal seçimleri için `switch-case` (veya `match`), koşulun en az bir kez yürütülmesi gereken durumlarda `do-while` döngüsü kullanılır.',
    keyPoints: [
      '`if-else` aralık ve bileşik mantıksal koşullarda, `switch-case` kesin sabit değer eşleştirmelerinde okunabilirlik sağlar.',
      '`while` koşulu döngü başında, `do-while` ise gövde en az bir kez çalıştıktan sonra kontrol eder.',
      '`break` döngüyü tamamen sonlandırır; `continue` yalnızca mevcut adımı atlayıp sonraki tura geçer.',
    ],
    codeByLanguage: {
      c: 'switch (notHarfi) {\n    case \'A\': printf("Pekiyi"); break;\n    case \'B\': printf("Iyi"); break;\n    default:  printf("Tekrar dene");\n}',
      cpp: 'int secim;\ndo {\n    std::cin >> secim;\n} while (secim < 1 || secim > 3);',
      csharp: 'string durum = puan switch {\n    >= 85 => "Pekiyi",\n    >= 70 => "Iyi",\n    _     => "Gelistirilmeli"\n};',
      java: 'String durum = switch (gun) {\n    case 6, 7 -> "Hafta Sonu";\n    default   -> "Hafta Ici";\n};',
      python: 'match komut:\n    case "basla":\n        print("Sistem aktif")\n    case _:\n        print("Bilinmeyen komut")',
      javascript: 'switch (rol) {\n  case "muhendis": console.log("Tam erisim"); break;\n  default: console.log("Standart erisim");\n}',
      php: '$mesaj = match ($kod) {\n    200 => "Basarili",\n    404 => "Bulunamadi",\n    default => "Diger",\n};',
      sql: "SELECT ad,\n  CASE\n    WHEN puan >= 85 THEN 'Pekiyi'\n    WHEN puan >= 70 THEN 'Iyi'\n    ELSE 'Gelistirilmeli'\n  END AS derece\nFROM ogrenciler;",
    },
  },
  {
    id: 'functions',
    title: 'Fonksiyonlar ve Kapsam (Scope)',
    subtitle: 'Modülerlik · Parametre · Geri Dönüş',
    summary:
      'Büyük mühendislik problemleri tek sorumluluklu küçük fonksiyonlara bölünür. Yerel (local) değişkenler yalnızca tanımlandıkları blokta yaşar.',
    keyPoints: [
      'Parametre aktarımı: Değerle (pass-by-value) kopya gönderilir; referansla (pass-by-reference) orijinal bellek güncellenir.',
      'Kapsam (Scope): Küresel (global) değişkenlerden kaçınıp veriyi parametre ve `return` ile taşımak hataları azaltır.',
      'Saf fonksiyonlar aynı girdi için her zaman aynı çıktıyı üretir ve test edilmesi kolaydır.',
    ],
    codeByLanguage: {
      c: 'double alanHesapla(double genislik, double yukseklik) {\n    return genislik * yukseklik; // Yerel kapsam\n}',
      cpp: 'void degeriArtir(int& sayi, int artis = 1) {\n    sayi += artis; // Referans ile dis degiskeni gunceller\n}',
      csharp: 'static double Ortalama(double a, double b) => (a + b) / 2.0;',
      java: 'public static double ortalama(double a, double b) {\n    return (a + b) / 2.0;\n}',
      python: 'def ortalama(a: float, b: float = 0.0) -> float:\n    return (a + b) / 2',
      javascript: 'function ortalama(a, b = 0) {\n  return (a + b) / 2;\n}',
      php: 'function ortalama(float $a, float $b = 0.0): float {\n    return ($a + $b) / 2;\n}',
      sql: 'CREATE FUNCTION ortalama(a NUMERIC, b NUMERIC)\nRETURNS NUMERIC LANGUAGE SQL AS $$\n  SELECT (a + b) / 2.0;\n$$;',
    },
  },
  {
    id: 'structures',
    title: 'Diziler ve Katarlar (Arrays & Strings)',
    subtitle: 'Ardışık Bellek · İndeksleme · Metin İşleme',
    summary:
      'Diziler aynı türdeki verileri ardışık bellek hücrelerinde O(1) indeks erişimiyle tutar; katarlar (strings) ise karakter dizileridir.',
    keyPoints: [
      '0 tabanlı indeksleme nedeniyle `n` elemanlı dizinin son indeksi daima `n - 1` olur (sınır taşmasına dikkat).',
      'C#, Java, Python ve JavaScript dillerinde stringler değişmezdir (immutable); döngüde birleştirme için `StringBuilder` / `join` kullanılır.',
      'C++ `std::vector`, C# `List<T>` ve Java `ArrayList` çalışma zamanında büyüyebilen dinamik dizilerdir.',
    ],
    codeByLanguage: {
      c: 'int notlar[4] = {80, 92, 75, 88};\nchar ad[] = "Muhendis"; // Sonunda otomatik \'\\0\' bulunur',
      cpp: 'std::vector<int> notlar = {80, 92, 75};\nnotlar.push_back(88);\nstd::string ad = "Muhendis";',
      csharp: 'int[] notlar = { 80, 92, 75, 88 };\nstring ozet = string.Join(", ", notlar);',
      java: 'int[] notlar = {80, 92, 75, 88};\nStringBuilder sb = new StringBuilder("Kod");',
      python: 'notlar = [80, 92, 75, 88]\nmetin = "Mühendis"\nilk_uc = metin[:3]  # "Müh"',
      javascript: 'const notlar = [80, 92, 75, 88];\nconst toplam = notlar.reduce((t, x) => t + x, 0);',
      php: '$notlar = [80, 92, 75, 88];\n$metin = implode(", ", $notlar);',
      sql: "SELECT ARRAY[80, 92, 75, 88] AS notlar,\n       UPPER(TRIM('  muhendis  ')) AS temiz_ad;",
    },
  },
  {
    id: 'oop',
    title: 'Nesne Yönelimli Programlama (OOP)',
    subtitle: 'Sınıf · Kapsülleme · Kalıtım · Çok Biçimlilik',
    summary:
      'Modern yazılım mimarisinin çekirdeği olan nesne yönelimli programlama (OOP), veriyi ve o veriyi işleyen davranışları `Sınıf (Class)` çatısı altında birleştirir.',
    keyPoints: [
      'Kapsülleme (Encapsulation): İç alanları `private` tutup kontrollü erişim (getter/setter veya metot) sağlamak.',
      'Kalıtım (Inheritance): Ortak özellikleri üst sınıfta toplayıp alt sınıflarda yeniden kullanmak.',
      'Çok Biçimlilik (Polymorphism): Aynı metot imzasının (`virtual` / `override`) farklı alt sınıflarda özgün çalışması.',
    ],
    codeByLanguage: {
      c: '/* C OOP dili degildir; struct + fonksiyon isaretcisiyle modellenir */\ntypedef struct { double voltaj; } Sensor;\ndouble sensorOku(const Sensor *s) { return s->voltaj; }',
      cpp: 'class Sensor {\n  private: double deger;\n  public:\n    explicit Sensor(double d) : deger(d) {}\n    virtual double oku() const { return deger; }\n};',
      csharp: 'public class Sensor {\n    private double _deger;\n    public Sensor(double d) => _deger = d;\n    public virtual double Oku() => _deger;\n}',
      java: 'public class Sensor {\n    private double deger;\n    public Sensor(double d) { this.deger = d; }\n    public double oku() { return deger; }\n}',
      python: 'class Sensor:\n    def __init__(self, deger: float):\n        self._deger = deger  # Kapsullenmis alan\n    def oku(self) -> float:\n        return self._deger',
      javascript: 'class Sensor {\n  #deger; // Ozel (private) alan\n  constructor(d) { this.#deger = d; }\n  oku() { return this.#deger; }\n}',
      php: 'class Sensor {\n    public function __construct(private float $deger) {}\n    public function oku(): float { return $this->deger; }\n}',
      sql: '-- SQL iliskisel model kullanir; varliklar tablo ve yabanci anahtarla kurulur\nCREATE TABLE sensorler (\n  id SERIAL PRIMARY KEY,\n  deger NUMERIC NOT NULL\n);',
    },
  },
  {
    id: 'pointers_memory',
    title: 'İşaretçiler, Yapılar (Struct) ve Dinamik Bellek',
    subtitle: 'Pointer · struct · malloc / free',
    summary:
      'Sistem mühendisliğinin temel taşı olan işaretçiler bellek adreslerini doğrudan yönetir; `struct` farklı türleri tek mantıksal kayıtta toplar.',
    keyPoints: [
      'C’de `&x` değişkenin bellek adresini verir, `*ptr` o adresteki değere erişir; `ptr->alan` yapı işaretçisi üzerinden üye okur.',
      'Heap üzerinde `malloc(n * sizeof(int))` ile ayrılan bellek mutlaka `NULL` kontrolünden geçirilip iş bitince `free(ptr)` ile iade edilmelidir.',
      'Yönetilen dillerde (C#, Java, Python, JS) bellek otomatik temizlenirken C/C++’ta sızıntıları (memory leak) önlemek mühendisin sorumluluğundadır.',
    ],
    codeByLanguage: {
      c: 'typedef struct { int id; double notOrt; } Ogrenci;\nint *dizi = (int *)malloc(5 * sizeof(int));\nif (dizi != NULL) { dizi[0] = 95; free(dizi); }',
      cpp: 'struct Ogrenci { int id; double notOrt; };\nauto dizi = std::make_unique<int[]>(5); // Otomatik bellek iadesi',
      csharp: 'record struct Ogrenci(int Id, double NotOrt);\nvar ogr = new Ogrenci(101, 3.85);',
      java: 'record Ogrenci(int id, double notOrt) {}\nvar ogr = new Ogrenci(101, 3.85);',
      python: 'from dataclasses import dataclass\n@dataclass\nclass Ogrenci:\n    id: int\n    not_ort: float',
      javascript: 'const ogrenci = { id: 101, notOrt: 3.85 };\nconst kopya = { ...ogrenci }; // Yeni referans',
      php: 'readonly class Ogrenci {\n    public function __construct(public int $id, public float $notOrt) {}\n}',
      sql: 'CREATE TABLE ogrenciler (\n  id INTEGER PRIMARY KEY,\n  not_ort NUMERIC(3, 2) NOT NULL\n);',
    },
  },
  {
    id: 'file_io',
    title: 'Dosyalama ve Kalıcı Veri İşlemleri',
    subtitle: 'Okuma · Yazma · Kaynak Güvenliği',
    summary:
      'Program kapandığında RAM’deki veriler silinir; kalıcı kayıt için dosya akışları (File I/O) veya Supabase/PostgreSQL gibi veritabanları kullanılır.',
    keyPoints: [
      'Açılan her dosya tanıtıcısı (handle) işlem sonunda mutlaka kapatılmalıdır (`with`, `using`, `try-with-resources`, RAII).',
      'Satır bazlı akış okuması (streaming) büyük veri dosyalarında belleğin taşmasını önler.',
      'Çok kullanıcılı ve sorgulanabilir kalıcı verilerde düz dosyalar yerine ilişkisel SQL veritabanları tercih edilir.',
    ],
    codeByLanguage: {
      c: 'FILE *f = fopen("veri.txt", "w");\nif (f != NULL) {\n    fprintf(f, "Olcum: %.2f\\n", 24.5);\n    fclose(f);\n}',
      cpp: '#include <fstream>\nstd::ofstream dosya("veri.txt");\ndosya << "Olcum: " << 24.5 << "\\n"; // RAII ile otomatik kapanir',
      csharp: 'using var yazici = new StreamWriter("veri.txt");\nyazici.WriteLine("Olcum: 24.5");',
      java: 'try (var yazici = Files.newBufferedWriter(Path.of("veri.txt"))) {\n    yazici.write("Olcum: 24.5");\n}',
      python: 'with open("veri.txt", "w", encoding="utf-8") as f:\n    f.write("Ölçüm: 24.5\\n")',
      javascript: 'import { writeFile } from "node:fs/promises";\nawait writeFile("veri.txt", "Ölçüm: 24.5\\n", "utf8");',
      php: 'file_put_contents("veri.txt", "Ölçüm: 24.5\\n", FILE_APPEND | LOCK_EX);',
      sql: "-- PostgreSQL'de CSV dosyasini tabloya aktarma\nCOPY olcumler(tarih, deger) FROM '/veri/olcum.csv' CSV HEADER;",
    },
  },
];
