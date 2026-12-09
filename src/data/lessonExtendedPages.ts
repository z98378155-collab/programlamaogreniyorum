import type { LanguageId } from './languages';
import type { LessonModuleDetail } from './lessonDetails';
import { explainCodeLineInTurkish, type ModuleIntuition } from './lessonIntuition';
import type { LessonChapter } from './lessons';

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

const CHAPTER_CUSTOM_EXTENDED: Record<
  string,
  Partial<ExtendedLessonTextbookPages>
> = {
  'python-ch10': {
    page1ExtendedTheory: [
      'Python’u öğrenmeye başladığında her şeyi sıfırdan yazmak zorunda değilsin. Öğr. Gör. Ali Çetinkaya’nın Python Rehberi’nde de anlattığı gibi Python, "piller dahil" (batteries included) felsefesiyle gelir; yani matematikten dosya yönetimine, rastgele sayı üretiminden metin temizlemeye kadar yüzlerce hazır modül dilin kendi içinde hazırdır. Bir satır `import math` veya `import os` yazarak bu hazır araç kutusunu hemen programına eklersin.',
      'Rehberde kütüphaneler iki net gruba ayrılır: (1) Genel Amaçlı Kütüphaneler günlük işleri çözer — `time` bekleme (`sleep`) ve tarih işlemleri için, `sys` bellek boyutu (`getsizeof`) ve sistem çıkışı için, `os` klasör açma/silme için, `math` karekök/üs/logaritma için, `random` rastgele sayı seçmek için, `builtins` ise `print`, `len`, `type`, `input` gibi zaten import bile gerekmeden çalışan temel komutları barındırır. (2) Özel Amaçlı Kütüphaneler ise belirli teknik işlere odaklanır — `string` hazır harf ve rakam listeleri sunar, `re` karmaşık metin kalıplarını yakalar, `assert` testlerde şart kontrolü yapar, `locale` yerel para/sayı biçimini ayarlar, `errno` da sistem hata numaralarını açıklar.',
      'Peki kullanıcı senin programına sayı beklediğin yere yanlışlıkla harf yazarsa ya da olmayan bir dosyayı açmaya çalışırsa ne olur? Normalde program kırmızı hata verip tamamen kapanır. İşte bunu önlemek için `try-except` koruma kalkanını kurarız. Tehlikeli olabilecek kodu `try:` bloğunun içine koyarız; Python Rehberi’ndeki 12 temel hata türünden (`ValueError`, `TypeError`, `ZeroDivisionError`, `IndexError`, `KeyError`, `NameError`, `AttributeError`, `FileNotFoundError`, `ImportError`, `IndentationError`, `SyntaxError`, `Exception`) hangisi çıkarsa program çökmez, ilgili `except` bloğuna geçip kullanıcıya anlaşılır bir uyarı verir.',
    ],
    page2ReferenceRows: [
      {
        item: 'Genel Kütüphaneler (time, sys, os)',
        syntaxOrRule: 'time.sleep(1) · sys.getsizeof(x) · os.getcwd()',
        runtimeBehavior:
          'Programı belirli saniye duraklatır, bir değişkenin RAM’de kaç bayt yer tuttuğunu gösterir veya aktif klasör yolunu verir.',
        engineeringNote:
          'Otomasyon ve sistem betiklerinde bekleme süresi, dosya yolu ve bellek ölçümü için temel araçlardır.',
      },
      {
        item: 'Matematik & Rastgelelik (math, random, builtins)',
        syntaxOrRule: 'math.sqrt(x) · random.randint(a, b) · len() / type()',
        runtimeBehavior:
          'Hızlı karekök/üs hesabı yapar, a ile b arasında (uçlar dahil) rastgele tamsayı üretir ve listenin uzunluğunu/türünü öğrenir.',
        engineeringNote:
          '`builtins` içindeki `len`, `type`, `print` komutları import edilmeden her yerde çalışır.',
      },
      {
        item: 'Özel Kütüphaneler (string, re, assert, locale, errno)',
        syntaxOrRule: 'string.digits · re.findall(r"\\d+", s) · assert x > 0',
        runtimeBehavior:
          'Hazır karakter kümeleri verir, metnin içindeki sayıları/desenleri ayıklar ve yanlış bir durum oluşursa anında uyarı üretir.',
        engineeringNote:
          'Form doğrulama, veri temizleme ve kendi kodunu test etme aşamalarında çok sık kullanılır.',
      },
      {
        item: 'ValueError ve TypeError Farkı',
        syntaxOrRule: 'int("abc") -> ValueError | "Ali" + 5 -> TypeError',
        runtimeBehavior:
          'Beklenen veri tipi doğru ama içerik anlamsızsa `ValueError`; birbiriyle uyumsuz iki tür toplanmaya/işlenmeye çalışılırsa `TypeError` oluşur.',
        engineeringNote:
          'Kullanıcıdan `input()` ile sayı alırken mutlaka `except ValueError:` kullanılmalıdır.',
      },
      {
        item: 'IndexError, KeyError ve FileNotFoundError',
        syntaxOrRule: 'liste[9] -> IndexError | sozluk["x"] -> KeyError',
        runtimeBehavior:
          'Listede olmayan sıraya bakarsan `IndexError`, sözlükte olmayan anahtarı sorarsan `KeyError`, diskte olmayan dosyayı açarsan `FileNotFoundError` alırsın.',
        engineeringNote:
          'Sözlükte hata riskini sıfırlamak için `sozluk["x"]` yerine `sozluk.get("x", varsayilan)` yazmak daha güvenlidir.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Hayat Örneği: Hatalı Girdilerde Çökmeyen Güvenli Ölçüm İşleyici',
    page3RealWorldScenarioBody: [
      'Kullanıcıdan veya bir sensörden gelen metinler her zaman tertemiz olmaz; bazen harf karışır, bazen anahtar eksik gelir, bazen de bölen sayı sıfır olabilir. Aşağıdaki kod örneğinde `re` ile metnin içindeki sayıyı nasıl çekeceğimizi, `assert` ile eksi sayıyı nasıl engelleyeceğimizi ve farklı `except` dallarıyla her hatayı ayrı ayrı nasıl yöneteceğimizi adım adım görebilirsin.',
    ],
    page3SecondaryCodeTitle: 'Çoklu Hata Yakalama ve Kütüphane Kullanımı Tam Kodu',
    page3SecondaryCode: `import math
import re
import string
import sys

def veri_paketi_isle(paket: dict, bolen: int) -> str:
    try:
        ham_metin = paket["olcum"]                 # Anahtar yoksa KeyError çıkar
        temiz_sayi = int(re.findall(r"-?\\d+", ham_metin)[0])  # Sayı yoksa IndexError/ValueError
        assert temiz_sayi >= 0, "Ölçüm negatif olamaz"
        oran = math.sqrt(temiz_sayi) / bolen       # Bölen 0 ise ZeroDivisionError çıkar
        return f"Başarılı -> Oran: {oran:.2f} (Bellek: {sys.getsizeof(oran)} bayt)"
    except KeyError:
        return "HATA [KeyError]: Paketin içinde 'olcum' anahtarı bulunamadı!"
    except (IndexError, ValueError):
        return f"HATA [Veri]: Rakam bulunamadı! Geçerli rakamlar: {string.digits}"
    except ZeroDivisionError:
        return "HATA [Sıfıra Bölme]: Bölen sayı 0 olamaz!"
    except AssertionError as hata:
        return f"HATA [Doğrulama]: {hata}"

print(veri_paketi_isle({"olcum": "Sıcaklık: 64 C"}, 2))
print(veri_paketi_isle({"hatali_anahtar": "10"}, 2))
print(veri_paketi_isle({"olcum": "36 C"}, 0))`,
    page3SecondaryOutput: `Başarılı -> Oran: 4.00 (Bellek: 24 bayt)
HATA [KeyError]: Paketin içinde 'olcum' anahtarı bulunamadı!
HATA [Sıfıra Bölme]: Bölen sayı 0 olamaz!`,
  },
  'python-ch11': {
    page1ExtendedTheory: [
      'Bir programlama dilinin kurallarını öğrendikten sonra asıl ustalık, o kuralları gerçek problemlerde bir araya getirebilmektir. Ali Çetinkaya Python Rehberi’ndeki 9.1’den 9.10’a kadar olan 10 uygulama örneği, adım adım algoritma kurma mantığını en yalın hâliyle öğretir. Her büyük program aslında küçük kontrol ve döngü bloklarının birleşimidir.',
      'İlk adımda tek bir sayıyı alıp incelemeyi öğreniriz (Örnek 9.1–9.3): Kullanıcı harf girerse `try-except ValueError` ile programı koruruz; sayı geçerliyse `sayi < 0`, `sayi > 0` ile işaretini, `sayi % 2 == 0` (2’ye bölümünden kalan 0 mı?) işlemiyle de çift mi tek mi olduğunu anında buluruz. Sonra tek sayı yerine bir döngüyle (`for i in range(6)`) birden fazla sayı toplayıp listeye (`.append()`) ekleriz (Örnek 9.4–9.7). Eğer kullanıcı 6 sayıdan 1 tanesini yanlışlıkla harf girdiyse listeye 5 sayı eklenir; biz de `len(sayilar)` ile kaç eksik kaldığını kullanıcıya bildiririz ve `sum(sayilar) / len(sayilar)` formülüyle ortalamayı hesaplarız.',
      'Daha sonra elimizdeki dağınık listeyi küçükten büyüğe sıraya dizmek için klasik Kabarcık Sıralama (Bubble Sort, Örnek 9.8) algoritmasını kurarız: İki eleman yan yana kıyaslanır, soldaki büyükse Python’un pratik `a, b = b, a` takasıyla yer değiştirilir; böylece en büyük sayı her turda su kabarcığı gibi listenin en sağına yükselir. Son iki örnekte ise (9.9 ve 9.10) oyun mantığına geçeriz: Bilgisayarın `random.randint(1, 10)` ile tuttuğu sayıyı "Daha büyük / Daha küçük" ipuçlarıyla bulduran Sayı Tahmin Oyunu ve skor tutarak oynanan Taş-Kağıt-Makas oyununu kurarız.',
    ],
    page2ReferenceRows: [
      {
        item: 'İşaret ve Tek/Çift Kontrolü (Örnek 9.1–9.3)',
        syntaxOrRule: 'sayi % 2 == 0 · if sayi < 0 / elif sayi > 0',
        runtimeBehavior:
          '`%` mod operatörü bölmeden kalanı verir. 2’ye bölünce kalan 0 ise sayı çifttir, değilse tektir.',
        engineeringNote:
          'Her kullanıcı girişini önce `try-except ValueError` içine almak, programın yanlış tuşlamada çökmesini engeller.',
      },
      {
        item: 'Liste Toplama, Eksik Veri & Ortalama (9.4–9.7)',
        syntaxOrRule: 'sayilar.append(x) · sum(sayilar) / len(sayilar)',
        runtimeBehavior:
          'Geçerli sayıları listede biriktirir, listeye giren gerçek adet ile hedeflenen adedi kıyaslayıp ortalamayı hesaplar.',
        engineeringNote:
          'Liste boşsa `len(sayilar)` 0 olacağı için bölme işleminden önce `if len(sayilar) > 0:` kontrolü şarttır.',
      },
      {
        item: 'Bubble Sort / Kabarcık Sıralama (9.8)',
        syntaxOrRule: 'sayilar[j], sayilar[j + 1] = sayilar[j + 1], sayilar[j]',
        runtimeBehavior:
          'Yan yana duran iki sayıyı karşılaştırıp büyük olanı sağa taşır; iç içe iki döngüyle tüm listeyi küçükten büyüğe sıralar.',
        engineeringNote:
          'Python’da iki değişkeni yer değiştirmek için üçüncü bir geçici kutu (`temp`) açmaya gerek yoktur.',
      },
      {
        item: 'Oyun Döngüleri (9.9 ve 9.10)',
        syntaxOrRule: 'random.randint(1, 10) · continue / break',
        runtimeBehavior:
          'Yanlış seçim yapıldığında `continue` ile puanı bozmadan yeni tura geçer; çıkış veya kazanma anında `break` ile döngüyü bitirir.',
        engineeringNote:
          '`break` döngüyü tamamen durdurur; `continue` ise sadece o anki turu atlayıp başa döndürür.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Hayat Örneği: Rehberdeki Sayı Tahmin (9.9) ve Taş-Kağıt-Makas (9.10) Oyun Akışı',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte rehberdeki iki oyunun da mantığını tek seferde görebilirsin: Birinci kısımda bilgisayarın tuttuğu `7` sayısına kullanıcı tahminlerinin nasıl adım adım yaklaştığını, ikinci kısımda ise geçersiz bir seçim geldiğinde `continue` komutunun puanı bozmadan turu nasıl atladığını izleyebilirsin.',
    ],
    page3SecondaryCodeTitle: 'Sayı Tahmin ve Skor Tablolu Taş-Kağıt-Makas Simülasyonu',
    page3SecondaryCode: `# 1) Örnek 9.9: Sayı Tahmin Oyunu Mantığı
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

# 2) Örnek 9.10: Skor Takipli Taş-Kağıt-Makas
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
      'MEB Yapay Zekâ Uygulamaları ders kitabının 1, 2, 3 ve 6. üniteleri bize veriyi ham hâlden alıp akıllı bir makine öğrenmesi modeline hazır hâle getirmenin tüm adımlarını anlatır. Veri bilimi; matematik/istatistik, bilgisayar bilimi ve çalıştığın alanın (tıp, eğitim, finans gibi) bilgisini bir araya getirir. Süreç şu sırayla işler: Önce doğru araştırma sorusunu sorarsın, sonra veriyi toplarsın, ardından veriyi temizleyip incelersin (Keşifçi Veri Analizi) ve en sonunda veriden anlamlı çıkarım yaparsın. Tüm bu süreçte 6698 sayılı KVKK gereği insanların kişisel verilerini koruma ve açık rıza alma sorumluluğu vardır.',
      'Veriyle çalışırken Python’un normal listeleri binlerce satırda yavaş kalır; bu yüzden iki güçlü araç kullanırız: NumPy ve Pandas. NumPy (`import numpy as np`) tamamen sayılardan oluşan hızlı diziler ve tablolar (matrisler) kurmamızı sağlar (`np.array`, `zeros`, `ones`, `arange`, `linspace`, `reshape`). Pandas (`import pandas as pd`) ise tıpkı Excel gibi satır ve sütun başlıkları olan `DataFrame` tablolarıyla çalışmamızı sağlar: `read_csv()` ile dosya açarız, `head()` ile ilk 5 satıra bakarız, `describe()` ile tüm sütunların özet istatistiklerini tek komutla çıkarırız. Tablodan parça seçerken `loc` satır/sütun adlarıyla çalışır ve yazdığın son sınırı DAHİL eder; `iloc` ise 0’dan başlayan sıra numarasıyla çalışır ve son sınırı HARİÇ tutar.',
      'Temiz bir veri analizi için temel istatistik ölçülerini bilmek gerekir: Ortalama (`mean`) tüm sayıların toplamının adede bölümüdür; ama tabloda aşırı büyük veya aşırı küçük aykırı bir değer varsa ortalamayı bozar. İşte bu yüzden sayıları sıraya dizip tam ortadaki değeri alan Medyan (`median`) ve en çok tekrar eden değeri gösteren Mod (`mode`) kullanılır. Verinin ne kadar dağınık olduğunu görmek için Varyans (değerlerin ortalamadan farklarının karesinin ortalaması: `var()`) ve onun karekökü olan Standart Sapma (`std()`) hesaplanır. Son olarak, eksik (`NaN`) hücreleri medyanla doldurur (`fillna`), verinin ortadaki %50’lik kutusunun genişliği olan Çeyrekler Açıklığını (`IQR = Q3 - Q1`) bulup `Q1 - 1.5*IQR` altındaki veya `Q3 + 1.5*IQR` üstündeki aşırı uç değerleri sınır değerine çekeriz (baskılama). Metin sütunlarını `get_dummies` (One-Hot) veya `LabelEncoder` ile 0/1 sayılarına çevirip `StandardScaler` ile tüm sayıları aynı ölçeğe getirerek veriyi yapay zekâya hazır teslim ederiz.',
    ],
    page2ReferenceRows: [
      {
        item: 'NumPy Dizi Kurma ve Şekillendirme',
        syntaxOrRule: 'np.arange(0, 20, 3) · np.linspace(0, 10, 5) · b.reshape(3, 2)',
        runtimeBehavior:
          'İster adım miktarıyla (`arange`), ister toplam parça sayısıyla (`linspace`) hızlı sayı dizisi üretir ve boyutunu (örneğin 3 satır 2 sütun) değiştirir.',
        engineeringNote:
          'NumPy dizileri tek tür veri (örneğin hep sayı) tuttuğu için Python listelerinden çok daha hızlı ve az bellek harcar.',
      },
      {
        item: 'Pandas Tablo Dilimleme: loc ve iloc Farkı',
        syntaxOrRule: 'df.loc[2:4, "Ad":"Yaş"] vs df.iloc[2:5, 0:2]',
        runtimeBehavior:
          '`loc` isim/etiket kullanır ve bitişi DAHİL eder (2, 3, 4 hepsi gelir). `iloc` ise indeks numarası kullanır ve bitişi HARİÇ tutar (2, 3, 4 gelir, 5 gelmez).',
        engineeringNote:
          'Pandas kullanırken öğrencilerin en çok karıştırdığı nokta bitiş sınırının dahil olup olmamasıdır.',
      },
      {
        item: 'Merkezî Eğilim ve Yayılım Ölçüleri',
        syntaxOrRule: 'mean() · median() · mode() · var() · std() · IQR = Q3 - Q1',
        runtimeBehavior:
          'Ortalama/Medyan verinin merkezini; Varyans, Standart Sapma ve IQR ise sayıların birbirinden ne kadar uzaklaştığını gösterir.',
        engineeringNote:
          'Bir sınıfta 9 kişi 50 alıp 1 kişi 1000 alırsa Ortalama yükselir ve yanıltır; ama Medyan yine tam ortadaki gerçek değeri verir.',
      },
      {
        item: 'Eksik Veri ve Aykırı Değer Temizliği',
        syntaxOrRule: 'df.fillna(df.median()) · Alt = Q1 - 1.5*IQR · Üst = Q3 + 1.5*IQR',
        runtimeBehavior:
          'Boş hücreleri ortalama veya medyanla doldurur; normal sınırların çok dışındaki uç değerleri silmek yerine `np.where` ile üst/alt sınıra çeker (baskılar).',
        engineeringNote:
          'Satır silmek veri kaybına yol açabileceğinden çoğu durumda aykırı değerleri sınır değerine çekmek daha sağlıklıdır.',
      },
      {
        item: 'Metni Sayıya Çevirme ve Ölçekleme',
        syntaxOrRule: 'pd.get_dummies() · LabelEncoder() · StandardScaler() · normalize()',
        runtimeBehavior:
          'Bilgisayar metni doğrudan çarpıp bölemediği için kategorileri 0 ve 1 sütunlarına çevirir; çok büyük sayılarla küçük sayıları aynı ölçeğe (ortalama=0, std=1) hizalar.',
        engineeringNote:
          'Maaş (ör. 50.000) ile Yaş (ör. 25) aynı modele girecekse, maaşın yaş üzerindeki etkisini ezmesini önlemek için `StandardScaler` şarttır.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Hayat Örneği: Bozuk ve Eksik Öğrenci Çalışma Verisini Sıfırdan Temizleme',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte gerçek hayatta sıkça karşılaşılan iki sorun var: Bir öğrencinin verisi eksik (`None`) kalmış, bir diğerinin saat verisi ise yanlışlıkla `45.0` saat yazıldığı için aşırı uç (aykırı) değer oluşturmuş. Kod önce gerçekçi medyanı bulup boşluğu dolduruyor, sonra IQR kuralıyla `45.0` uç değerini üst sınıra çekip tüm verileri standart ölçeğe getiriyor.',
    ],
    page3SecondaryCodeTitle: 'Eksik Veri Doldurma, IQR Temizliği ve Ölçekleme Tam Kodu',
    page3SecondaryCode: `import numpy as np

# Öğrenci günlük çalışma süresi (None = eksik veri, 45.0 = yanlış girilmiş aykırı değer)
ham = [3.0, 4.0, None, 5.0, 4.0, 3.5, 4.5, 45.0]
gecerli = sorted([x for x in ham if x is not None])
medyan = gecerli[len(gecerli) // 2]

# 1. Eksik (None) değeri medyan ile dolduruyoruz
dolu = np.array([medyan if x is None else x for x in ham])

# 2. Çeyrekler Açıklığı (IQR) ile aykırı değer sınırını bulup 45.0'ı baskılıyoruz
q1, q3 = np.percentile(dolu, [25, 75])
iqr = q3 - q1
alt, ust = q1 - 1.5 * iqr, q3 + 1.5 * iqr
temiz = np.where(dolu > ust, ust, np.where(dolu < alt, alt, dolu))

# 3. Standardizasyon (Ortalama = 0, Standart Sapma = 1 ölçeğine getiriyoruz)
std_olcekli = (temiz - temiz.mean()) / temiz.std()
print(f"Bulunan Medyan: {medyan} | Temizlenmiş Liste: {np.round(temiz, 2).tolist()}")
print(f"Ölçekleme Sonrası Ortalama: {std_olcekli.mean():.2f}, Standart Sapma: {std_olcekli.std():.2f}")`,
    page3SecondaryOutput: `Bulunan Medyan: 4.0 | Temizlenmiş Liste: [3.0, 4.0, 4.0, 5.0, 4.0, 3.5, 4.5, 5.5]
Ölçekleme Sonrası Ortalama: 0.00, Standart Sapma: 1.00`,
  },
  'python-ch13': {
    page1ExtendedTheory: [
      'Binlerce satırlık sayı tablolarına çıplak gözle bakarak gizli kuralları fark etmek çok zordur. MEB Yapay Zekâ Uygulamaları kitabının 4, 5 ve 8. üniteleri önce bu verileri `matplotlib` ve `seaborn` ile anlaşılır grafiklere dönüştürmeyi, ardından `scikit-learn` kütüphanesiyle geleceği tahmin eden makine öğrenmesi modelleri kurmayı öğretir. Türkiye’de Ord. Prof. Dr. Cahit Arf’ın 1959’da "Makine Düşünebilir mi ve Nasıl Düşünebilir?" sorusuyla temellendirdiği bu alan, bugün sağlık, finans ve mühendislik kararlarının merkezindedir.',
      'Grafik türünü seçerken soruna göre karar veririz: Zamana göre değişimi görmek için Çizgi Grafiği (`plt.plot`), sayıların hangi aralıklarda yoğunlaştığını görmek için Histogram (`plt.hist`), verinin medyanını ve aşırı uç noktalarını görmek için Kutu Grafiği (`sns.boxplot`), grupları kıyaslamak için Sütun Grafiği (`plt.bar`) ve iki değişkenin birbirini nasıl etkilediğini görmek için Saçılma Grafiği (`sns.scatterplot`) kullanırız. Örneğin iki sütun birlikte artıyorsa Pozitif Korelasyon (r > 0), biri artarken diğeri azalıyorsa Negatif Korelasyon (r < 0) vardır. Ama çok önemli bir uyarı: İki şeyin birlikte artması mutlaka birinin diğerine sebep olduğu anlamına gelmez (Korelasyon ≠ Nedensellik)!',
      'Makine öğrenmesi aşamasında elimizdeki veriyi `train_test_split(..., test_size=0.2)` komutuyla %80 eğitim (ders çalışma) ve %20 test (sınav) olarak ikiye böleriz. Tahmin etmek istediğimiz çıktı sürekli bir sayıysa (örneğin ev fiyatı veya elmas fiyatı) Regresyon modellerini (Doğrusal Regresyon `y = b₀ + b₁x`, Çoklu Regresyon, Karar Ağacı Regresyonu veya 100 ağaçtan oluşan Rastgele Orman Regresyonu) kullanırız. Çıktı bir kategori ise (örneğin "hasta / sağlıklı" veya "spam / normal") Sınıflandırma modellerini (Lojistik Regresyon, Karar Ağacı, Rastgele Orman, en yakın komşulara bakan KNN, en geniş sınır çizgisini bulan Destek Vektör Makinesi SVM ve olasılık tabanlı Naive Bayes) seçeriz. Modelin başarısını Karmaşıklık Matrisi (Doğru Pozitif DP, Yanlış Pozitif YP, Doğru Negatif DN, Yanlış Negatif YN) üzerinden Doğruluk, Kesinlik, Duyarlılık ve F₁ Skoru ile ölçeriz. Etiket yoksa da K-Means algoritmasıyla veriyi K gruba ayırırız (örneğin bir fotoğraftaki milyonlarca rengi en temsil edici 16 renge indirgeyip dosya boyutunu küçültmek gibi).',
    ],
    page2ReferenceRows: [
      {
        item: '5 Temel Grafik ve Ne Zaman Kullanılır?',
        syntaxOrRule: 'plt.plot · plt.hist · sns.boxplot · plt.bar · sns.scatterplot',
        runtimeBehavior:
          'Çizgi zaman eğilimini, Histogram dağılımı, Boxplot çeyreklikleri/aykırı değerleri, Sütun grupları, Saçılma ise iki değişken arasındaki ilişkiyi gösterir.',
        engineeringNote:
          'Doğru grafiği seçmek, ham tablodaki hatayı veya eğilimi tek bakışta görmeni sağlar.',
      },
      {
        item: 'Korelasyon (r) ve Doğrusal Regresyon',
        syntaxOrRule: 'df.corr() · LinearRegression().fit(x, y)',
        runtimeBehavior:
          'Korelasyon `-1` ile `+1` arasında ilişki gücünü ölçer; Doğrusal Regresyon verilere en yakın geçen `y = b₀ + b₁x` tahmin doğrusunu çizer.',
        engineeringNote:
          'MEB kitabındaki elmas veri setinde ağırlıktan fiyat tahmini ve market kasa mesafesinden satış tahmini bu yöntemle yapılır.',
      },
      {
        item: 'Regresyon vs Sınıflandırma Modelleri',
        syntaxOrRule: 'DecisionTree · RandomForest(n_estimators=100) · KNN · SVC · GaussianNB',
        runtimeBehavior:
          'Sayısal tahmin için Regresyon, grup/etiket tahmini için Sınıflandırma seçilir. Rastgele Orman 100 farklı ağacın ortak kararını aldığı için daha isabetlidir.',
        engineeringNote:
          'Veriyi mutlaka `.fit` öncesi eğitim (%80) ve test (%20) diye ayırmalısın ki modelin ezberleyip ezberlemediğini ölçebilesin.',
      },
      {
        item: 'Karmaşıklık Matrisi (DP, YP, DN, YN) ve F₁ Skoru',
        syntaxOrRule: 'Doğruluk = (DP+DN)/Toplam · Kesinlik = DP/(DP+YP) · Duyarlılık = DP/(DP+YN)',
        runtimeBehavior:
          'Modelin hangi sınıfta kaç doğru ve kaç yanlış alarm verdiğini gösterir. F₁ skoru Kesinlik ve Duyarlılığın dengeli özetidir.',
        engineeringNote:
          'Örneğin hastalık teşhisinde gerçek hastayı kaçırmamak (YN’yi sıfırlamak, Duyarlılığı artırmak) hayat kurtarır.',
      },
      {
        item: 'K-Means Kümeleme ve 16 Renkli Sıkıştırma',
        syntaxOrRule: 'KMeans(n_clusters=16).fit(pikseller)',
        runtimeBehavior:
          'Etiketi olmayan verileri benzerliklerine göre K gruba toplar; en uygun K sayısı Dirsek Kuralı (Elbow) grafiğindeki kırılma noktasıyla seçilir.',
        engineeringNote:
          'Fotoğraftaki 16,7 milyon olası RGB rengi en yakın 16 küme merkezine yuvarlayarak akıllı görüntü sıkıştırma yapılır.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Hayat Örneği: MEB Kitabındaki Market Kasa Mesafesi Korelasyonu ve Satış Tahmini',
    page3RealWorldScenarioBody: [
      'MEB ders kitabının 8. ünitesinde çok net bir gerçek hayat sorusu sorulur: Bir ürün market kasasına 1, 2, 3 veya 4 metre uzakta durduğunda haftalık satış adedi (100, 85, 60, 40) nasıl değişir? Aşağıdaki Python kodu hem Pearson korelasyonunu (`r`) hesaplayıp güçlü ters ilişkiyi kanıtlar, hem de 2.5 metre mesafe koyulsa kaç adet satılacağını En Küçük Kareler doğrusuyla tahmin eder.',
    ],
    page3SecondaryCodeTitle: 'Korelasyon Katsayısı (r) ve Doğrusal Tahmin Denklemi Kodu',
    page3SecondaryCode: `import math

# MEB Ünite 8 Market Kasası Mesafesi (x: metre) ve Satış Adedi (y: adet)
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

# Doğru Denklemi: y = b0 + b1 * x
b1 = pay / (n * toplam_x2 - toplam_x ** 2)
b0 = (toplam_y - b1 * toplam_x) / n
print(f"Pearson Korelasyon r = {r:.4f} (Mesafe arttıkça satış güçlü şekilde düşüyor)")
print(f"Tahmin Formülü: y = {b0:.1f} + ({b1:.1f}) * x -> 2.5 metrede beklenen satış: {b0 + b1 * 2.5:.1f} adet")`,
    page3SecondaryOutput: `Pearson Korelasyon r = -0.9959 (Mesafe arttıkça satış güçlü şekilde düşüyor)
Tahmin Formülü: y = 122.5 + (-20.5) * x -> 2.5 metrede beklenen satış: 71.2 adet`,
  },
  'python-ch14': {
    page1ExtendedTheory: [
      'MEB Yapay Zekâ Uygulamaları kitabının son ünitesi (Ünite 9), şimdiye kadar öğrendiğimiz tüm Python ve yapay zekâ mantığını iki eğlenceli alanda hayata geçirir: Bilgisayar Oyunları ve Sohbet Robotları (Chatbot). Bir oyundaki bilgisayar karakterinin (NPC) akıllı davranması için iki temel teknik vardır: Sonlu Durum Makinesi (FSM) ve Minimaks (Minimax) algoritması.',
      'Sonlu Durum Makinesi (FSM), karakterin o anki ruh hâlini veya görevini adım adım kurallara bağlar: Karakter "Devriye" durumundayken oyuncuyu görürse "Takip" durumuna geçer, yaklaşınca "Saldırı" eylemini yapar. Sıra tabanlı strateji oyunlarında (örneğin X-O-X yani Tic-Tac-Toe) ise Minimaks algoritması devreye girer. Minimaks şöyle düşünür: "Ben yapay zekâ (O) olarak puanımı en yükseğe (+1 kazanmaya) çıkarmaya çalışırken, rakip insan (X) da benim puanımı en düşüğe (-1 kaybetmeme) çekmeye çalışacaktır." Bu yüzden fonksiyon tüm boş kareleri tek tek dener, kendi kendini çağırarak oyunun sonuna kadar olasılıkları hesaplar ve denemeden sonra tahtayı tekrar boşaltır (backtracking).',
      'Ünitenin ikinci yarısı Alan Turing’in 1950’de sorduğu "Bir makine insan gibi sohbet edebilir mi?" (Turing Testi) sorusundan yola çıkarak 4 farklı sohbet robotu öğretir: (1) `datetime` ve `match-case` ile günlere göre menü söyleyen Kural Tabanlı Restoran Botu, (2) karar ağacıyla uçuş sorgulayan ve bilgisayar arızası çözen Örüntü Eşleştirme Botu, (3) `kelimeler.txt` dosyasındaki pozitif (+1), negatif (-1) ve nötr (0) kelime puanlarıyla kullanıcının ruh hâlini ölçen Duygu Analizi algoritması ve (4) `ChatterBot` + `ListTrainer` kullanarak hazır `sohbet.json` diyaloglarıyla eğitilen Yapay Zekâ Otel Asistanı.',
    ],
    page2ReferenceRows: [
      {
        item: 'Sonlu Durum Makinesi (FSM)',
        syntaxOrRule: 'Mevcut Durum + Tetikleyici Olay -> Yeni Durum ve Eylem',
        runtimeBehavior:
          'Oyun karakterinin belirli sayıda net durumu arasında (Devriye, Takip, Bekleme gibi) kurallı geçiş yapmasını sağlar.',
        engineeringNote:
          'Basit, hızlı ve öngörülebilir olduğu için oyun geliştirme motorlarında temel NPC beyni olarak kullanılır.',
      },
      {
        item: 'Minimaks (Minimax) Algoritması',
        syntaxOrRule: 'minimax(tahta, is_max) -> +1 (AI Kazanır) / -1 (Oyuncu) / 0',
        runtimeBehavior:
          'Sıra AI’da iken en yüksek puanlı (`max`), sıra rakipteyken rakibin seçeceği en düşük puanlı (`min`) dalı seçerek yenilmez strateji kurar.',
        engineeringNote:
          'Deneme amaçlı tahtaya koyulan taşı, alt dallar hesaplandıktan sonra mutlaka `" "` olarak geri temizlemek gerekir.',
      },
      {
        item: 'Kural ve Örüntü Eşleştirme Botları',
        syntaxOrRule: 'match gun_ing: case "Monday": ... · Karar Ağacı',
        runtimeBehavior:
          'Önceden yazılmış kurallar veya anahtar kelimeler eşleştiğinde kullanıcıya hızlı ve tutarlı yanıt verir.',
        engineeringNote:
          'Rezervasyon ve teknik destek menülerinde harikadır; ama önceden tanımlanmayan serbest cümleleri anlayamaz.',
      },
      {
        item: 'Duygu Analizi ve ChatterBot Eğitimi',
        syntaxOrRule: 'kelime_puanlari.get(kelime, 0) · ListTrainer(bot).train(veri)',
        runtimeBehavior:
          'Cümledeki kelimelerin pozitif/negatif puanlarını toplayıp duyguyu bulur; ChatterBot ise geçmiş konuşmalardan öğrenerek yeni cümlelere cevap verir.',
        engineeringNote:
          'Müşteri yorumlarını otomatik olumlu/olumsuz diye ayırmak ve 7/24 otel asistanı kurmak için kullanılır.',
      },
    ],
    page3RealWorldScenarioTitle:
      'Gerçek Hayat Örneği: Yenilmez Tic-Tac-Toe (X-O-X) Yapay Zekâsının Hamle Kararı',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte oyun tahtasında `"O"` (Yapay Zekâ) için ilk satırda iki tane `O` yan yana gelmiş ve üçüncü kare `(0, 2)` boş duruyor. Aynı anda rakip `"X"` de ikinci satırda kazanmak üzere! Minimaks fonksiyonu her boş kareyi deneyerek hemen kazanmayı sağlayan `(0, 2)` karesini otomatik bulup seçiyor.',
    ],
    page3SecondaryCodeTitle: 'Tic-Tac-Toe Minimaks Karar Algoritması Tam Kodu',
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
en_iyi_puan, secilen_kare = -999, None
for r, c in bos_kareler(tahta):
    tahta[r][c] = "O"
    puan = minimax(tahta, False)
    tahta[r][c] = " "
    if puan > en_iyi_puan:
        en_iyi_puan, secilen_kare = puan, (r, c)
print(f"Minimaks AI ('O') için seçilen en iyi kare: {secilen_kare} (Beklenen skor: {en_iyi_puan})")`,
    page3SecondaryOutput: `Minimaks AI ('O') için seçilen en iyi kare: (0, 2) (Beklenen skor: 1)`,
  },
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
  };
}
