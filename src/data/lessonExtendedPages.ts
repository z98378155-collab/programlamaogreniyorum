import type { LanguageId } from './languages';
import type { LessonModuleDetail } from './lessonDetails';
import { explainCodeLineInTurkish, type ModuleIntuition } from './lessonIntuition';
import type { LessonChapter } from './lessons';
import { C_AND_CPP_EXTENDED } from './extended/cAndCppExtended';
import { CSHARP_AND_JAVA_EXTENDED } from './extended/csharpAndJavaExtended';
import { PYTHON_CORE_EXTENDED } from './extended/pythonCoreExtended';
import { PYTHON_AI_MEB_EXTENDED_A } from './extended/pythonAiMebExtended';
import { PYTHON_AI_MEB_EXTENDED_B } from './extended/pythonAiMebExtended2';
import { JS_EXTENDED } from './extended/jsExtended';
import { PHP_EXTENDED } from './extended/phpExtended';
import { SQL_EXTENDED_A } from './extended/sqlExtendedA';
import { SQL_EXTENDED_B } from './extended/sqlExtendedB';
import type { ExamQAItem, ExtendedChapterContent } from './extended/types';

export type { ExamQAItem };

export interface ExtendedReferenceRow {
  item: string;
  syntaxOrRule: string;
  runtimeBehavior: string;
  engineeringNote: string;
}

export interface CodeLineStep {
  lineNumber: number;
  codeText: string;
  plainExplanation: string;
}

export interface ExtendedLessonTextbookPages {
  page1ExtendedTheory: string[];
  page1ArchitectureNotes: string[];
  page2RuntimeAndMemoryAnalysis: string[];
  page2ReferenceRows: ExtendedReferenceRow[];
  page2EdgeCasesAndChecklist: string[];
  page3PrimaryCodeSummary: string;
  page3PrimaryLineSteps: CodeLineStep[];
  page3RealWorldScenarioTitle: string;
  page3RealWorldScenarioBody: string[];
  page3SecondaryCodeTitle: string;
  page3SecondaryCode: string;
  page3SecondaryOutput: string;
  page3ThinkAnswerGuide: string;
  page3ExamAndInterviewQA: ExamQAItem[];
}

const LANGUAGE_PLAIN_PROFILES: Record<
  LanguageId,
  {
    howItRunsTitle: string;
    howItRunsPlain: string;
    memoryPlain: string;
    typeSafetyPlain: string;
    goodHabitPlain: string;
    cleanupMechanism: string;
    namingStyle: string;
  }
> = {
  c: {
    howItRunsTitle: 'C Kodu Bilgisayarda Nasıl Çalışır?',
    howItRunsPlain:
      'C yazdığında kod önce derleyici (GCC/Clang) tarafından tek seferde bilgisayarın doğrudan anlayacağı 0 ve 1 makine komutlarına çevrilir. Bu yüzden C programları çok hızlı çalışır ve donanıma en yakın kontrolü sunar.',
    memoryPlain:
      'Bellek yönetimi tamamen senin elindedir: Fonksiyon içindeki normal değişkenler iş bitince otomatik temizlenen hızlı Yığın (Stack) alanında yaşar; boyutu sonradan belirlenen büyük veriler ise Öbek (Heap) alanında `malloc` ile açılıp işi bitince `free()` ile kapatılır.',
    typeSafetyPlain:
      'C statik türlü bir dildir; yani bir kutunun içine `int` (tam sayı) mı yoksa `double` (ondalık sayı) mı koyacağını baştan söylersin. İki tam sayıyı böldüğünde virgülden sonrasının atıldığını unutmamak çok önemlidir.',
    goodHabitPlain:
      'Sabit boyutlu tipler (`int32_t`), sınır kontrolü yapan `fgets` ve bellek açtıktan sonra mutlaka `free()` çağırmak C kodunu sağlamlaştırır.',
    cleanupMechanism: '`free()` ve `fclose()` çağrılarıyla ayrılan bellek ve açık dosyaları geri vermek',
    namingStyle: 'snake_case (ör. `ogrenci_sayisi`)',
  },
  cpp: {
    howItRunsTitle: 'C++ Kodu Bilgisayarda Nasıl Çalışır?',
    howItRunsPlain:
      'C++ kaynak kodu çalıştırılmadan önce 4 aşamadan geçer: Ön işlemci `#include` dosyalarını ekler, derleyici kodu makine diline çevirir, bağlayıcı (linker) kütüphaneleri birleştirir ve işletim sistemi programı başlatır.',
    memoryPlain:
      'Modern C++ belleği "RAII" mantığıyla otomatik korur: Bir `std::vector` veya akıllı işaretçi (`std::unique_ptr`) bulunduğu süslü parantez bloğundan çıktığı anda kendi belleğini senin yerine kendisi temizler.',
    typeSafetyPlain:
      'Güçlü statik tip sistemi vardır; modern `int x{10};` yazımı veri kaybına yol açacak hatalı atamaları daha programı çalıştırmadan durdurur. Tür dönüşümlerinde `static_cast` tercih edilir.',
    goodHabitPlain:
      'Ham dizi ve `new/delete` yerine `std::string`, `std::vector`, `const &` referans aktarımı ve akıllı işaretçiler kullanmak hataların büyük kısmını önler.',
    cleanupMechanism: 'süslü parantez (`}`) kapanırken yıkıcı metotların (RAII) belleği otomatik boşaltması',
    namingStyle: 'camelCase veya snake_case tutarlı isimlendirme',
  },
  csharp: {
    howItRunsTitle: 'C# Kodu Bilgisayarda Nasıl Çalışır?',
    howItRunsPlain:
      'C# kodunu yazdığında .NET çalışma ortamı (CLR) kodu önce ara dile çevirir, çalıştırdığın anda ise JIT motoru işlemcine en uygun makine komutlarına dönüştürür.',
    memoryPlain:
      'Basit sayılar ve yapılar (`int`, `double`, `bool`, `struct`) kendi değerini doğrudan taşır. Sınıflar, metinler ve listeler ise ortak bir bellek alanında tutulur ve işi bitince Çöp Toplayıcı (Garbage Collector) tarafından otomatik temizlenir.',
    typeSafetyPlain:
      'C# tür konusunda çok titizdir: Her değişkenin tipi bellidir, `null` gelebilecek alanlar `string?` şeklinde açıkça işaretlenir ve para hesaplarında hata payını sıfırlamak için `double` yerine `decimal` kullanılır.',
    goodHabitPlain:
      'Kullanıcı girdilerini `int.TryParse` ile güvenli çevirmek, dosya/bağlantıları `using` bloğu içinde açmak ve listeleri LINQ (`Where`, `Select`) ile okunaklı işlemek C# standardıdır.',
    cleanupMechanism: '`using` bloğu ve Çöp Toplayıcı (Garbage Collector) ile otomatik kaynak temizliği',
    namingStyle: 'Sınıf/Metotlarda PascalCase, yerel değişkenlerde camelCase',
  },
  java: {
    howItRunsTitle: 'Java Kodu Bilgisayarda Nasıl Çalışır?',
    howItRunsPlain:
      'Java kodu `javac` ile platformdan bağımsız ara koda (`.class`) derlenir ve JVM (Java Sanal Makinesi) üzerinde çalışır. Bu sayede Windows’ta yazdığın kod değişmeden Linux sunucuda da çalışır.',
    memoryPlain:
      'İlkel sayılar (`int`, `double`, `boolean`) doğrudan yerel bellekte dururken, tüm nesneler ve diziler Heap alanında tutulur ve G1GC/ZGC çöp toplayıcı tarafından otomatik temizlenir.',
    typeSafetyPlain:
      'Java’da her değişkenin tipi baştan net olmalıdır. Çok önemli bir kural: İki metni (`String`) karşılaştırırken `==` bellek adresini kıyaslar; metnin içeriğini kıyaslamak için mutlaka `.equals()` kullanılır.',
    goodHabitPlain:
      'Dosya ve veritabanı bağlantılarında `try-with-resources` kullanmak, para hesaplarında `BigDecimal` seçmek ve veri taşıyıcı sınıflarda `record` yazmak Java kodunu çok temiz tutar.',
    cleanupMechanism: '`try-with-resources` ve JVM Çöp Toplayıcı (GC) ile otomatik bellek temizliği',
    namingStyle: 'Sınıflarda PascalCase, değişken/metotlarda camelCase',
  },
  python: {
    howItRunsTitle: 'Python Kodu Bilgisayarda Nasıl Çalışır?',
    howItRunsPlain:
      'Python yorumlanan (interpreted) bir dildir: Yazdığın `.py` dosyası adım adım yukarıdan aşağıya doğru okunarak anında çalıştırılır. NumPy ve Pandas gibi veri bilimi kütüphaneleri ise büyük sayı tablolarını arka planda C hızında işler.',
    memoryPlain:
      'Python’da her şey (sayı, metin, liste, fonksiyon) bellekte bir nesnedir ve değişken adları o nesnelere takılan etiketler gibidir. Bir nesneye bakan kimse kalmadığında Python sayacı sıfırlar ve belleği otomatik temizler.',
    typeSafetyPlain:
      'Değişken oluştururken başına tür (`int`, `str`) yazman gerekmez; Python değeri görünce anlar. Ama güçlü tip kuralları vardır: Örneğin bir yazıyla bir sayıyı (`"Yaş: " + 20`) doğrudan toplamaya çalışırsan `TypeError` verip uyarır.',
    goodHabitPlain:
      '4 boşluklu girinti (indentation) kuralına uymak, dosyaları `with open(...)` ile açmak, hataları `try-except` ile yakalamak ve büyük projelerde tip ipuçları (`def f(x: int) -> str:`) eklemek en iyi pratiklerdir.',
    cleanupMechanism: '`with` bağlam yöneticisi ve otomatik referans sayacıyla kaynak temizliği',
    namingStyle: 'snake_case (ör. `ogrenci_notu`)',
  },
  javascript: {
    howItRunsTitle: 'JavaScript Kodu Tarayıcıda / Sunucuda Nasıl Çalışır?',
    howItRunsPlain:
      'JavaScript motoru (V8) kodunu tek bir ana hat üzerinden yürütür; fakat ağdan veri çekme veya zamanlayıcı gibi beklemeli işleri Event Loop (Olay Döngüsü) sayesinde ekranı hiç dondurmadan arka planda yönetir.',
    memoryPlain:
      'Sayı ve metinler değer olarak kopyalanır; nesneler (`{}`) ve diziler (`[]`) ise ortak bir adresi gösterir. Kapanışlar (Closures) sayesinde bir iç fonksiyon, dış fonksiyon kapandıktan sonra bile onun değişkenlerini hatırlayabilir.',
    typeSafetyPlain:
      'JavaScript esnek bir dildir; bu esneklik bazen tuzak kurar (`"5" == 5` true dönerken `"5" + 1` `"51"` olur). Bu yüzden karşılaştırmalarda her zaman sıkı eşitlik (`===` ve `!==`) kullanmak altın kuraldır.',
    goodHabitPlain:
      'Eski `var` yerine `const` ve `let` kullanmak, dizileri orijinalini bozmadan `map` / `filter` ile işlemek ve beklemeli işlerde `async/await` + `try/catch` yazmak modern JavaScript standardıdır.',
    cleanupMechanism: 'blok kapsamı (`const`/`let`) ve otomatik çöp toplayıcı',
    namingStyle: 'camelCase (ör. `kullaniciAdi`)',
  },
  php: {
    howItRunsTitle: 'PHP Kodu Web Sunucusunda Nasıl Çalışır?',
    howItRunsPlain:
      'Kullanıcı bir web sayfasını açtığında istek sunucuya gider; PHP sunucuda çalışıp veritabanından veriyi alır, HTML çıktısını üretir ve kullanıcının tarayıcısına yalnızca hazır sonucu gönderir.',
    memoryPlain:
      'Her sayfa isteği temiz ve bağımsız bir bellek alanında başlar; sayfa yanıtı gönderildiği anda o isteğe ait tüm değişken belleği tamamen sıfırlanır. Bu sayede bir kullanıcının bellek hatası diğer kullanıcıya bulaşmaz.',
    typeSafetyPlain:
      'Dosyanın en üstüne `declare(strict_types=1);` yazarak fonksiyonlara yanlış türde veri gönderilmesini engelleyebilirsin. Diziler (`array`) hem sıralı liste hem de anahtar-değer sözlüğü (`=>`) olarak çalışır.',
    goodHabitPlain:
      'Veritabanı sorgularını asla metin birleştirmeyle yazmayıp PDO Prepared Statements (`:parametre`) ile korumak, ekrana basarken `htmlspecialchars()` kullanmak PHP güvenliğinin temelidir.',
    cleanupMechanism: 'her HTTP isteği bitiminde sunucu belleğinin tamamen sıfırlanması',
    namingStyle: 'snake_case veya camelCase (değişkenler `$` ile başlar)',
  },
  sql: {
    howItRunsTitle: 'SQL Sorgusu Veritabanında Nasıl Çalışır?',
    howItRunsPlain:
      'SQL diğer dillerden farklıdır: Bilgisayara döngü kurup "satırları tek tek şöyle gez" demezsin; yalnızca "hangi tablodan hangi şartlara uyan veriyi istiyorum" diye bildirirsin. Veritabanı motoru en hızlı arama yolunu kendi seçer.',
    memoryPlain:
      'Veriler diskte düzenli tablolar halinde ve RAM önbelleğinde (Buffer Pool) tutulur. Sık aranan sütunlara İndeks (B-Tree) eklendiğinde veritabanı milyonlarca satırı baştan sona taramak yerine saniyeler içinde hedef kaydı bulur.',
    typeSafetyPlain:
      'Her tablo sütununun kesin bir türü vardır: Para tutarları için her zaman `DECIMAL(10,2)` seçilir. Ayrıca SQL’de `NULL` ("bilinmiyor / boş") özel bir durumdur; `= NULL` değil mutlaka `IS NULL` veya `IS NOT NULL` ile kontrol edilir.',
    goodHabitPlain:
      '`UPDATE` ve `DELETE` yazarken `WHERE` şartını kontrol etmek, tabloları `FOREIGN KEY` ile bağlamak ve birden çok adımı `BEGIN ... COMMIT` (Transaction) paketine almak veri kaybını önler.',
    cleanupMechanism: 'ACID işlem güvencesi (`COMMIT` ile kalıcı kayıt, `ROLLBACK` ile hatada geri alma)',
    namingStyle: 'tablo ve sütunlarda küçük harf snake_case (ör. `siparis_tarihi`)',
  },
};

const CHAPTER_CUSTOM_EXTENDED: Record<string, ExtendedChapterContent> = {
  ...C_AND_CPP_EXTENDED,
  ...CSHARP_AND_JAVA_EXTENDED,
  ...PYTHON_CORE_EXTENDED,
  ...PYTHON_AI_MEB_EXTENDED_A,
  ...PYTHON_AI_MEB_EXTENDED_B,
  ...JS_EXTENDED,
  ...PHP_EXTENDED,
  ...SQL_EXTENDED_A,
  ...SQL_EXTENDED_B,
};

function buildCodeLineSteps(code: string, langName: string): CodeLineStep[] {
  const lines = code.split('\n');
  const steps: CodeLineStep[] = [];
  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;
    steps.push({
      lineNumber: idx + 1,
      codeText: trimmed,
      plainExplanation: explainCodeLineInTurkish(rawLine, langName),
    });
  });
  return steps;
}

function buildCodeStorySummary(chapter: LessonChapter, langName: string): string {
  const steps = buildCodeLineSteps(chapter.codeExample, langName);
  const meaningfulCount = steps.length;
  return `Bu ${langName} örneği toplam ${meaningfulCount} anlamlı kod satırından oluşur. Yukarıdan aşağıya sırayla önce hazırlık/tanımlama yapılır, ardından "${chapter.title}" konusunun temel kuralı uygulanır ve sonunda "${chapter.expectedOutput}" çıktısı üretilir. Aşağıdaki satır özetini okuyarak her bir satırın neden orada olduğunu kolayca takip edebilirsin.`;
}

function buildTopicSpecificPlainTheory(
  chapter: LessonChapter,
  detail: LessonModuleDetail | undefined,
  intuition: ModuleIntuition | undefined,
  langName: string
): string[] {
  const profile = LANGUAGE_PLAIN_PROFILES[chapter.languageId];
  const concepts = detail?.concepts ?? [];
  const paragraphs: string[] = [];

  // Paragraph 1: Crystal clear zero-jargon framing specifically about THIS chapter
  const whyText = intuition?.whyItExists
    ? intuition.whyItExists
    : `Bu konu, ${langName} programlarında düzeni sağlamak ve hataları önlemek için temel yapı taşlarından biridir.`;

  paragraphs.push(
    `Gelin "${chapter.title}" konusunu en başından, hiç karmaşık terimlere boğulmadan tane tane ele alalım. ${whyText} Günlük kod yazarken "${chapter.subtitle}" başlığı altında gördüğün her araç aslında bilgisayarın kafasını karıştırmadan ona net emirler verebilmemiz için vardır.`
  );

  // Paragraph 2: Deep plain-Turkish walkthrough of EACH concept in this specific module
  if (concepts.length > 0) {
    const conceptNarratives = concepts.map((c, idx) => {
      const orderWord =
        idx === 0 ? 'İlk olarak' : idx === 1 ? 'İkinci olarak' : idx === 2 ? 'Üçüncü olarak' : 'Son olarak';
      return `${orderWord} **${c.term}** kavramına bakalım: Kodda genellikle \`${c.syntax}\` şeklinde yazılır. Anlaşılır ifadeyle bu yapı şunu yapar: ${c.detail}`;
    });
    paragraphs.push(conceptNarratives.join(' '));
  }

  // Paragraph 3: Connect back to the language behavior + practical outcome in clear words
  paragraphs.push(
    `${langName} dilinde bu yapıları kullanırken arka planda nasıl bir düzen işlediğini bilmek sana büyük özgüven kazandırır: ${profile.howItRunsPlain} Bu yüzden yukarıdaki kuralları ezberlemek yerine "Ben bilgisayara burada tam olarak ne yaptırmak istiyorum?" sorusunu sorarak ilerlediğinde kodun mantığı kendiliğinden yerine oturacaktır.`
  );

  return paragraphs;
}

export function getLessonExtendedTextbookPages(
  chapter: LessonChapter,
  detail: LessonModuleDetail | undefined,
  intuition: ModuleIntuition | undefined,
  langName: string
): ExtendedLessonTextbookPages {
  const profile = LANGUAGE_PLAIN_PROFILES[chapter.languageId];
  const custom = CHAPTER_CUSTOM_EXTENDED[chapter.id];

  const defaultPage1ExtendedTheory = buildTopicSpecificPlainTheory(
    chapter,
    detail,
    intuition,
    langName
  );

  const defaultPage1ArchitectureNotes = [
    `Çalışma Şekli: ${profile.howItRunsPlain}`,
    `Bellek Düzeni: ${profile.memoryPlain}`,
    `Veri Türü Kuralı: ${profile.typeSafetyPlain}`,
    `Sağlam Kod Alışkanlığı: ${profile.goodHabitPlain}`,
  ];

  const takeawaySentence =
    chapter.keyTakeaways.length > 0
      ? ` Özellikle şu kuralı aklından çıkarma: ${chapter.keyTakeaways[0]}`
      : '';

  const defaultPage2RuntimeAndMemoryAnalysis = [
    `Bellek ve Kaynak Takibi: "${chapter.title}" yapısını kullandığında ${langName} önce oluşturduğun değişken ve blokların sınırlarını belirler. İşin bittiğinde ${profile.cleanupMechanism} sayesinde bilgisayarın belleği dolup şişmez ve program kararlı kalır.${takeawaySentence}`,
    `Hız ve Büyük Veri Düzeni: Az sayıda veriyle çalışırken her yöntem hızlı görünür; ama kullanıcı sayısı veya veri miktarı binlere çıktığında gereksiz iç içe döngülerden kaçınmak, veriyi tek seferde temizlemek ve doğru veri yapısını seçmek programı saniyeler içinde çalıştırmaya devam eder.`,
    `Dışarıdan Gelen Veriye Güvenmeme İlkesi (Savunmacı Yazılım): Kullanıcı klavyeden sayı yerine boşluk veya harf girebilir, dosya yerinde olmayabilir ya da bir değer boş (` +
      (chapter.languageId === 'python'
        ? '`None`'
        : chapter.languageId === 'sql'
          ? '`NULL`'
          : '`null`') +
      `) gelebilir. Bu yüzden veriyi işleme almadan önce mutlaka kontrol etmek programı beklenmedik çökmelerden korur.`,
  ];

  const conceptRows: ExtendedReferenceRow[] =
    detail?.concepts.map((c) => ({
      item: c.term,
      syntaxOrRule: c.syntax,
      runtimeBehavior: c.detail,
      engineeringNote: `"${chapter.title}" konusunda en sık kullanacağın temel yapı taşlarından biridir; her gördüğünde yukarıdaki söz dizimi kalıbını hatırlaman yeterlidir.`,
    })) ?? [];

  const defaultEdgeCasesAndChecklist = [
    `Boş veya Sıfır Durumunu Kontrol Et: Elindeki liste boşsa, kullanıcı hiçbir şey yazmadan Enter’a bastıysa veya bölme işleminde bölen 0 gelme ihtimali varsa kodunun çökmemesi için ön kontrol ekle.`,
    `İlk ve Son Sınırı Test Et: Bir dizide ya da döngüde en çok hata 0. elemanda ve son elemanda olur. Döngünün bir eksik veya bir fazla dönmediğinden emin ol.`,
    `Anlaşılır İsimler Kullan: \`a\`, \`b\`, \`x1\` gibi sonradan baktığında unutacağın kısaltmalar yerine, ne tuttuğu hemen okunan ${profile.namingStyle} isimleri tercih et.`,
    `Karşılaştırırken Tek/Çift Eşitliğe Dikkat Et: Değer atarken tek eşittir, iki şeyi kıyaslarken dilin gerektirdiği karşılaştırma işaretini kullandığından emin ol.`,
  ];

  const defaultScenarioTitle = `Karşılaştırmalı Pratik: Yanlış vs Doğru Yazım Farkını Canlı Gör`;
  const defaultScenarioBody = [
    `Bazen bir kuralı anlamanın en net yolu, "Yanlış yazsaydım ne olurdu, doğru yazdığımda neden sorunsuz çalışır?" sorusunu yan yana görmektir. Aşağıdaki karşılaştırma bloğunun üst kısmında kaçınman gereken hatalı kalıbı, alt kısmında ise "${chapter.title}" konusunda kullanman gereken güvenli çözümü görebilirsin.`,
    detail?.commonMistake.reason
      ? `Neden Önemli?: ${detail.commonMistake.reason}`
      : 'Bu farka dikkat ettiğinde programın beklenmedik hata mesajlarıyla yarıda kesilmesini daha kodu yazarken önlemiş olursun.',
  ];

  const defaultThinkAnswerGuide = intuition?.thinkPrompt
    ? `Açıklamalı Cevap Rehberi: ${
        detail?.miniCheck.explanation ??
        detail?.commonMistake.reason ??
        'Bu soruyu yanıtlamak için bilgisayarın satırları yukarıdan aşağıya hangi sırayla işlediğini ve hangi veriyi hangi türde sakladığını düşünmek yeterlidir.'
      }`
    : '';

  const defaultExamQA: ExamQAItem[] = [
    {
      question: `Soru 1: "${chapter.title}" konusunda en temel kural nedir?`,
      answer:
        detail?.miniCheck.explanation ??
        detail?.commonMistake.reason ??
        `${langName} dilinde bu konunun amacı düzenli, hatasız ve tahmin edilebilir kod akışı kurmaktır.`,
    },
  ];

  return {
    page1ExtendedTheory: custom?.page1ExtendedTheory ?? defaultPage1ExtendedTheory,
    page1ArchitectureNotes: custom?.page1ArchitectureNotes ?? defaultPage1ArchitectureNotes,
    page2RuntimeAndMemoryAnalysis:
      custom?.page2RuntimeAndMemoryAnalysis ?? defaultPage2RuntimeAndMemoryAnalysis,
    page2ReferenceRows: custom?.page2ReferenceRows ?? conceptRows,
    page2EdgeCasesAndChecklist:
      custom?.page2EdgeCasesAndChecklist ?? defaultEdgeCasesAndChecklist,
    page3PrimaryCodeSummary: buildCodeStorySummary(chapter, langName),
    page3PrimaryLineSteps: buildCodeLineSteps(chapter.codeExample, langName),
    page3RealWorldScenarioTitle: custom?.page3RealWorldScenarioTitle ?? defaultScenarioTitle,
    page3RealWorldScenarioBody: custom?.page3RealWorldScenarioBody ?? defaultScenarioBody,
    page3SecondaryCodeTitle:
      custom?.page3SecondaryCodeTitle ??
      `Hatalı Kullanım ile Doğru ${langName} Çözümünün Yan Yana İncelenmesi`,
    page3SecondaryCode:
      custom?.page3SecondaryCode ??
      `// [1] YANLIŞ YAKLAŞIM (SORUNA YOL AÇAR):
${detail?.commonMistake.wrong ?? '// Kontrolsüz kullanım'}

// [2] DOĞRU YAKLAŞIM (GÜVENLİ VE NET ÇÖZÜM):
${detail?.commonMistake.right ?? chapter.codeExample}`,
    page3SecondaryOutput:
      custom?.page3SecondaryOutput ??
      `${detail?.commonMistake.reason ?? chapter.expectedOutput}`,
    page3ThinkAnswerGuide: custom?.page3ThinkAnswerGuide ?? defaultThinkAnswerGuide,
    page3ExamAndInterviewQA: custom?.page3ExamAndInterviewQA ?? defaultExamQA,
  };
}
