import type { ExtendedChapterContent } from './types';

export const PYTHON_CORE_EXTENDED: Record<string, ExtendedChapterContent> = {
  'python-ch1': {
    page1ExtendedTheory: [
      'Python, 1991 yılında Guido van Rossum tarafından okunabilirliği her şeyin önünde tutan bir dil olarak tasarlanmıştır. C, Java veya C# gibi dillerde kod bloklarını ayırmak için `{ ... }` süslü parantezleri kullanılırken Python’da blok sınırları tamamen **4 boşluklu girintilemeyle (indentation)** belirlenir. Bu kural sayesinde farklı kişilerin yazdığı Python kodları bile aynı temiz görünüme kavuşur; ancak bir satırda yanlışlıkla 3 veya Tab ile karışık 4 boşluk bırakırsan `IndentationError` alırsın.',
      'Python **dinamik ama güçlü (dynamically & strongly typed)** bir dildir: Değişken oluştururken başına `int` veya `str` yazmana gerek yoktur (`yas = 20`), Python değeri görünce tipini anında anlar. Ama güçlüdür: `"Puan: " + 95` gibi metin ile sayıyı gizlice birleştirmez, hemen `TypeError` verip seni uyarır. Ekip projelerinde okunabilirliği artırmak için tip ipuçları (`ad: str = "Defne"`) ekleyebilirsin.',
      'Sayısal işlemlerde çok önemli bir farkı aklında tutmalısın: Python 3’te normal bölme `/` **her zaman ondalıklı (`float`)** döndürür (`8 / 2` sonucu `4` değil `4.0` olur!). Tam bölümü almak istersen çift bölü `//` (`7 // 2 == 3`), kalanı almak istersen `%` (`7 % 2 == 1`) kullanırsın. Metin içine değişken yerleştirmenin en temiz ve hızlı yolu ise **`f-string`** (`f"{ad} -> {ort:.1f}"`) kullanmaktır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Değişken = Etiket Mantığı: Python’da `a = [1, 2]; b = a;` yazdığında liste kopyalanmaz; yalnızca aynı liste kutusuna ikinci bir etiket yapıştırılır. `b.append(3)` yaptığında `a` da `[1, 2, 3]` olur! Gerçek kopya için `b = a.copy()` veya `b = a[:]` yazılır.',
      'Çoklu Atama ve Takas: `vize, final = 84, 92` ile tek satırda iki değişkene değer atanır; `a, b = b, a` ile geçici kutu açmadan iki değer yer değiştirilir.',
    ],
    page2ReferenceRows: [
      {
        item: '4 Boşluk Girintileme (PEP 8)',
        syntaxOrRule: 'if puan >= 50:\\n    print("Geçti")',
        runtimeBehavior: 'Kod bloklarının nerede başlayıp bittiğini belirler; tutarsız boşluk `IndentationError` fırlatır.',
        engineeringNote: 'IDE’de Tab tuşunun otomatik 4 boşluk basması standarttır.',
      },
      {
        item: 'Bölme Türleri (/ vs // vs %)',
        syntaxOrRule: '7 / 2 -> 3.5 · 7 // 2 -> 3 · 7 % 2 -> 1',
        runtimeBehavior: '`/` daima `float`, `//` taban tamsayı bölümü, `%` mod kalanını üretir.',
        engineeringNote: 'Negatif sayılarda `//` aşağı yuvarlar (`-7 // 2 == -4`).',
      },
      {
        item: 'f-string Biçimlendirme',
        syntaxOrRule: 'f"{ad} -> Ortalama: {ort:.2f}"',
        runtimeBehavior: 'Süslü parantez içindeki ifadeleri değerlendirir ve `:.2f` ile 2 ondalık basamağa yuvarlar.',
        engineeringNote: 'Eski `%` ve `.format()` yöntemlerinden hem daha hızlı hem daha okunaklıdır.',
      },
      {
        item: 'Tip İpuçları (Type Hints)',
        syntaxOrRule: 'def topla(a: int, b: int) -> int:',
        runtimeBehavior: 'Kod editöründe (VS Code/PyCharm) otomatik tamamlama ve `mypy` ile erken hata kontrolü sağlar.',
        engineeringNote: 'Çalışma hızını yavaşlatmaz, yalnızca dokümantasyon ve statik kontrol sunar.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Aynı dosyada kesinlikle boşluk (`Space`) ile sekmeyi (`Tab`) karıştırma.',
      'Değişken isimlerini `ogrenci_notu` (`snake_case`) şeklinde yaz; rakamla başlatma ve Türkçe `if`, `class` gibi ayrılmış sözcükleri (`list = [...]` gibi!) değişken adı yapma.',
      'İki sayının eşitliğini sınarken `=` yerine `==` yazdığından emin ol.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Öğrenci Harf Notu ve Ağırlıklı Ortalama Kartı',
    page3RealWorldScenarioBody: [
      'Vize (%40), final (%60) ve laboratuvar bilgisini alıp tip ipuçları, `f-string` ve tek satırlık değer takası kullanarak temiz bir dönem özeti oluşturalım.',
    ],
    page3SecondaryCodeTitle: 'Tip İpuçları, f-string ve Takas Örneği',
    page3SecondaryCode: `ogrenci: str = "Defne"
vize, final = 78, 91
agirlikli: float = vize * 0.40 + final * 0.60
# Notlari kucukten buyuge tek satirda sirala:
dusuk, yuksek = (final, vize) if final < vize else (vize, final)
print(f"{ogrenci} | Ort: {agirlikli:.2f} | Aralik: {dusuk} - {yuksek}")`,
    page3SecondaryOutput: `Defne | Ort: 85.80 | Aralik: 78 - 91`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Python "dinamik ama güçlü" (dynamically & strongly typed) bir dil derken ne kastedilir?',
        answer: 'Dinamiktir: Değişkenin tipini önceden bildirmeyiz ve aynı değişkene sonra başka tip atanabilir. Güçlüdür: Uyumsuz türler arasında gizli otomatik dönüşüm yapmaz (`"10" + 5` hata verir), bilinçli `int("10") + 5` ister.',
      },
    ],
  },
  'python-ch2': {
    page1ExtendedTheory: [
      'Python’un günlük programlamayı bu kadar pratik kılmasının sırrı yerleşik dört veri yapısında saklıdır: (1) **`list` (`[1, 2, 3]`)** sıralıdır ve sonradan değiştirilebilir (mutable). (2) **`tuple` (`(1, 2, 3)`)** sıralıdır ama oluşturulduktan sonra değiştirilemez (immutable) — koordinat veya sabit ayarlar için idealdir. (3) **`dict` (`{"ad": "Ali"}`)** anahtar-değer sözlüğüdür ve arka planda hash tablosu kullandığı için milyonlarca kayıt içinde bile aradığın anahtarı tek adımda (**O(1)**) bulur. (4) **`set` (`{1, 2, 3}`)** sırasız ama **kesinlikle benzersiz** eleman kümesidir; listedeki tekrarları temizlemek için `set(liste)` yazmak yeterlidir.',
      '**Dilimleme (Slicing)** sözdizimi `dizi[baslangic:bitis:adim]` ile çalışır ve orijinal listeyi bozmadan yeni alt dilim üretir (`bitis` dahil edilmez!). `liste[::-1]` ise listeyi veya metni baştan sona tersine çevirir.',
      'Bir listeden eleman süzüp dönüştürmek için klasik boş liste + `for` + `append` yazmak yerine Python’a özgü **List Comprehension** (`[x ** 2 for x in sayilar if x % 2 == 0]`) hem yarı yarıya daha az kod tutar hem de C döngüsü hızına yakın çalışır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`list` vs `set` Arama Hızı: 100.000 elemanlı bir listede `if aranan in liste:` kontrolü en kötü durumda 100.000 elemanı tek tek tarar (O(N)). Aynı veriyi `set` içine koyup `if aranan in kume:` sorarsan hash ile neredeyse anında (O(1)) cevap alırsın!',
      'Değişmezlik (Immutability): `dict` anahtarı veya `set` elemanı yalnızca değiştirilemez türler (`int`, `str`, `tuple`) olabilir; bir `list` sözlük anahtarı yapılamaz.',
    ],
    page2ReferenceRows: [
      {
        item: 'List & Dilimleme (Slicing)',
        syntaxOrRule: 'a[1:4] · a[-2:] · a[::-1]',
        runtimeBehavior: 'Başlangıçtan bitişe (bitiş hariç) yeni alt liste üretir; `::-1` ters kopya çıkarır.',
        engineeringNote: 'Negatif indeks `-1` her zaman son elemanı gösterir.',
      },
      {
        item: 'Tuple (Demet)',
        syntaxOrRule: 'konum = (41.01, 28.97) · tek_eleman = (5,)',
        runtimeBehavior: 'Değiştirilemez koleksiyon; tek elemanlı demet oluştururken sonundaki virgül zorunludur.',
        engineeringNote: 'Listelere göre daha az RAM kaplar ve sözlük anahtarı olabilir.',
      },
      {
        item: 'Dict (Sözlük) & Güvenli Okuma',
        syntaxOrRule: 'puan = sozluk.get("Matematik", 0)',
        runtimeBehavior: 'Anahtar yoksa `KeyError` fırlatmak yerine güvenli varsayılan değer (`0`) döndürür.',
        engineeringNote: '`.items()`, `.keys()`, `.values()` görünümleriyle döngüde gezilir.',
      },
      {
        item: 'Set (Küme) & Kesişim/Birleşim',
        syntaxOrRule: 'a & b (kesişim) · a | b (birleşim) · a - b (fark)',
        runtimeBehavior: 'Tekrarlı elemanları otomatik eler ve O(1) hızda üyelik testi yapar.',
        engineeringNote: 'Boş küme `{}` değil `set()` ile açılır; `{}` boş sözlük oluşturur!',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Boş küme oluştururken `{}` yazma (`dict` olur!); daima `kume = set()` yaz.',
      'Tek elemanlı tuple yazarken `(5)` değil `(5,)` virgüllü yaz.',
      'Sözlükte `d["anahtar"]` yerine hata almamak için `d.get("anahtar", varsayilan)` kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Küme İşlemleri ve List Comprehension Analizi',
    page3RealWorldScenarioBody: [
      'İki farklı sınıfın seçmeli ders listelerinden ortak dersleri `set` kesişimiyle bulup yalnızca uzun isimleri List Comprehension ile filtreleyelim.',
    ],
    page3SecondaryCodeTitle: 'Set Operatörleri ve List Comprehension',
    page3SecondaryCode: `sinif_a = {"Python", "SQL", "C", "Python"}
sinif_b = {"SQL", "Java", "Python", "PHP"}

ortaklar = sorted(sinif_a & sinif_b)
sadece_a = sorted(sinif_a - sinif_b)
uzunlar = [d.upper() for d in ortaklar if len(d) >= 3]

print("Ortaklar:", ortaklar, "| Sadece A:", sadece_a)
print("Filtreli:", uzunlar)`,
    page3SecondaryOutput: `Ortaklar: ['Python', 'SQL'] | Sadece A: ['C']
Filtreli: ['PYTHON', 'SQL']`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Boş bir `set` ile boş bir `dict` nasıl oluşturulur ve `in` aramasında `list` ile `set` farkı nedir?',
        answer: 'Boş `dict` `{}` ile, boş `set` ise `set()` ile oluşturulur. `x in yapi` aramasında `list` baştan sona O(N) sürede tararken, `set` hash tablosu sayesinde ortalama O(1) sürede yanıt verir.',
      },
    ],
  },
  'python-ch3': {
    page1ExtendedTheory: [
      'Python’da fonksiyonlar `def` ile tanımlanır, aynı anda birden çok değer döndürebilir (`return min_val, max_val` — aslında tuple olarak döner) ve `*args` / `**kwargs` ile esnek sayıda parametre kabul edebilir. Listeler üzerinde gezerken indeks gerekiyorsa asla `range(len(liste))` yazmaya çalışma; Python’un zarif **`enumerate(liste, start=1)`** fonksiyonu hem sırayı hem elemanı birlikte verir. İki listeyi yan yana eşleştirmek içinse **`zip(adlar, notlar)`** kullanılır.',
      'Python mülakatlarının en ünlü tuzağı **Varsayılan Değiştirilebilir Parametre (Mutable Default Argument)** hatasıdır: Eğer `def ekle(eleman, liste=[]):` yazarsan, o boş `[]` listesi fonksiyon HER çağrıldığında değil, yalnızca dosya okunurken **BİR KEZ** oluşturulur! Dolayısıyla sonraki çağrılarda önceki elemanlar listenin içinde birikir. Doğrusu her zaman `def ekle(eleman, liste=None): if liste is None: liste = []` yazmaktır.',
      'Nesne Yönelimli Python yazarken her veri sınıfı için uzun uzun `def __init__`, `def __repr__` ve `def __eq__` yazmak yerine **`@dataclass`** dekoratörü kullanılır; alan adlarını ve tiplerini yazman yeterlidir, Python kalan tüm altyapıyı otomatik üretir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'LEGB Kapsam Kuralı: Python bir değişken adını sırasıyla şu sırada arar: **L**ocal (Fonksiyon içi) → **E**nclosing (Dış fonksiyon) → **G**lobal (Dosya düzeyi) → **B**uilt-in (`len`, `print`).',
      '`@dataclass(frozen=True)`: Verinin sonradan değiştirilmesini tamamen engellemek (C# `record` gibi) istediğinde `frozen=True` eklenir.',
    ],
    page2ReferenceRows: [
      {
        item: 'Varsayılan Parametre Güvenliği',
        syntaxOrRule: 'def ekle(x: int, hedef: list | None = None):',
        runtimeBehavior: 'Her çağrıda temiz yeni liste açılmasını garantiler; çağrılar arası veri sızıntısını önler.',
        engineeringNote: 'Asla `liste=[]` veya `sozluk={}` varsayılan parametre yazma.',
      },
      {
        item: 'enumerate & zip',
        syntaxOrRule: 'for idx, ad in enumerate(adlar, 1): · zip(adlar, puanlar)',
        runtimeBehavior: 'İndeks + değer ikilisi ve paralel iki liste eşleşmesi üretir.',
        engineeringNote: '`zip` kısa olan liste bittiğinde otomatik durur (`strict=True` ile eşitlik zorunlu kılınabilir).',
      },
      {
        item: '@dataclass Dekoratörü',
        syntaxOrRule: '@dataclass\\nclass Ders: ad: str; kredi: int',
        runtimeBehavior: '`__init__`, okunabilir `__repr__` ve içerik bazlı `__eq__` metotlarını otomatik üretir.',
        engineeringNote: 'Liste alanlarına varsayılan atarken `field(default_factory=list)` kullanılır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Fonksiyon parametrelerinde varsayılan olarak hiçbir zaman `[]` veya `{}` kullanma; `None` koy ve içeride oluştur.',
      'İki sınıf özelliğinin eşitliğini karşılaştıracaksan `@dataclass` kullanarak değer eşitliği sağla.',
      '`zip()` bir üreteç (iterator) döndürür; bir kez `list()` veya `for` ile tüketildiğinde boşalır.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: enumerate, zip ve @dataclass ile Öğrenci Karnesi',
    page3RealWorldScenarioBody: [
      'İsim ve puan listelerini `zip` ile birleştirip `@dataclass` nesnelerine dönüştüren ve `enumerate` ile sıralı yazdıran temiz bir Python tasarımı inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'zip, enumerate ve @dataclass Örneği',
    page3SecondaryCode: `from dataclasses import dataclass

@dataclass
class Karne:
    ad: str
    puan: int

adlar = ["Ayse", "Zeynep", "Elif"]
puanlar = [92, 98, 87]
karneler = [Karne(a, p) for a, p in zip(adlar, puanlar)]

for sira, k in enumerate(karneler, start=1):
    print(f"{sira}. {k.ad} -> {k.puan}")`,
    page3SecondaryOutput: `1. Ayse -> 92
2. Zeynep -> 98
3. Elif -> 87`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `def ekle(x, liste=[]): liste.append(x); return liste` iki kez çağrıldığında neden `[1]` ve `[1, 2]` döner?',
        answer: 'Python’da varsayılan parametre değerleri fonksiyon her çağrıldığında değil, fonksiyonun `def` satırı tanımlanırken yalnızca bir kez bellekte oluşturulur. Bu yüzden her çağrı aynı gizli listeye ekleme yapmaya devam eder. Çözüm: `liste=None` yazıp içeride `if liste is None: liste = []` oluşturmaktır.',
      },
    ],
  },
  'python-ch4': {
    page1ExtendedTheory: [
      'Gerçek uygulamalarda kullanıcı yanlışlıkla sayı yerine harf girebilir, ağ kesilebilir ya da açmak istediğin dosya diskte olmayabilir. Bu beklenmedik durumları yakalayıp programın çökmesini engellemek için **`try / except / else / finally`** yapısı kullanılır. `try` içine riskli kod yazılır, `except ValueError:` ile yalnızca beklenen belirli hata yakalanır (`except:` yazıp tüm hataları körlemesine yakalamak gerçek bug’ları saklar!), `else` bloğu hata çıkmazsa çalışır, `finally` ise her durumda temizlik yapar.',
      'Dosya açıp okurken veya yazarken asla eski tarzda sadece `f = open(...)` yazıp sonda `f.close()` unutma riskine girme; bunun yerine **`with open("veri.txt", "r", encoding="utf-8") as f:`** (Bağlam Yöneticisi / Context Manager) kullan. `with` bloğu bittiğinde — aradaki satırlarda hata fırlatılsa bile — Python dosyayı otomatik kapatır. Türkçe karakterler (`ğ, ü, ş, ı, ö, ç`) bozulmasın diye daima **`encoding="utf-8"`** eklenir.',
      'Standart kütüphanedeki **`json`** (JSON okuma/yazma), **`pathlib.Path`** (işletim sisteminden bağımsız dosya yolları) ve **`collections.Counter`** (eleman sıklığı sayacı) günlük geliştirme hızını katlar.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`open` Modları: `"r"` yalnızca okur, `"w"` eski dosyayı silip sıfırdan yazar, `"a"` sonuna ekler, `"r+"` hem okur hem yazar. Büyük (GB boyutunda) dosyaları `f.read()` ile tek seferde RAM’e yüklemek yerine `for satir in f:` ile satır satır okumak belleği yormaz.',
    ],
    page2ReferenceRows: [
      {
        item: 'Spesifik try-except-else-finally',
        syntaxOrRule: 'try: ... except ZeroDivisionError: ... else: ... finally: ...',
        runtimeBehavior: 'Sadece hedeflenen hatayı yakalar; hata yoksa `else`, ne olursa olsun `finally` çalışır.',
        engineeringNote: 'Çıplak `except:` kullanma; klavye kesmesini (`Ctrl+C`) bile yakalayıp programı kilitleyebilir.',
      },
      {
        item: 'with open() ve encoding="utf-8"',
        syntaxOrRule: 'with open("notlar.txt", "w", encoding="utf-8") as f:',
        runtimeBehavior: 'Dosyayı güvenli UTF-8 kodlamasıyla açar ve blok çıkışında otomatik `close()` yapar.',
        engineeringNote: 'Windows’ta Türkçe harflerin bozulmaması için `encoding="utf-8"` hayati önem taşır.',
      },
      {
        item: 'pathlib.Path & Counter',
        syntaxOrRule: 'Path("klasor") / "veri.json" · Counter(kelimeler)',
        runtimeBehavior: 'Windows/Linux `/` ayrımı olmadan yol kurar ve bir listedeki tekrar sayılarını tek adımda sayar.',
        engineeringNote: '`Counter(liste).most_common(3)` en sık geçen ilk 3 elemanı getirir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Çıplak `except:` yerine daima spesifik istisna sınıfını (`ValueError`, `FileNotFoundError`) yakala.',
      'Dosya okurken `FileNotFoundError` olasılığına karşı ön kontrol (`if path.exists():`) veya `try-except` ekle.',
      'JSON dosyalarında Türkçe harflerin `\\u0131` gibi kaçış koduna dönmemesi için `json.dump(veri, f, ensure_ascii=False, indent=2)` yaz.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Güvenli Bölme, JSON Dönüşümü ve Counter',
    page3RealWorldScenarioBody: [
      'Hem `try-except-else`, hem `json` serileştirme (Türkçe karakter korumalı), hem de `collections.Counter` özetini tek çalışabilir kodda görelim.',
    ],
    page3SecondaryCodeTitle: 'Hata Yönetimi, JSON ve Counter',
    page3SecondaryCode: `import json
from collections import Counter

kayitlar = ["Python", "SQL", "Python", "C++", "Python", "SQL"]
frekans = dict(Counter(kayitlar))
json_metni = json.dumps(frekans, ensure_ascii=False)

try:
    oran = frekans["Python"] / len(kayitlar)
except (KeyError, ZeroDivisionError) as err:
    print("Hesap hatasi:", err)
else:
    print(f"JSON: {json_metni} | Python payi: %{oran * 100:.1f}")`,
    page3SecondaryOutput: `JSON: {"Python": 3, "SQL": 2, "C++": 1} | Python payi: %50.0`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `with open(...) as f:` kullanmanın normal `f = open(...); f.close()` yazmaktan farkı nedir?',
        answer: 'Normal yöntemde `open` ile `close` arasındaki satırlarda bir hata (`ValueError` vb.) çıkarsa `close()` satırı hiç çalışmaz ve dosya sistemde kilitli/bozuk kalır. `with` bağlam yöneticisi ise hata çıksa bile bloğun çıkışında dosyayı otomatik olarak kesin biçimde kapatır.',
      },
    ],
  },
  'python-ch5': {
    page1ExtendedTheory: [
      'Elinde 50 milyon satırlık bir sunucu günlük dosyası olduğunu düşün; eğer `return [satir for satir in ...]` ile tüm satırları bir listeye doldurursan bilgisayarın RAM’i anında dolar ve program çöker! İşte **`yield`** anahtar kelimesini kullanan **Üreteçler (Generators)** bu sorunu çözer: Fonksiyon tüm listeyi tek seferde bellekte üretmez, her istendiğinde (`next()` veya `for`) **yalnızca sıradaki tek bir değeri** üretip duraklar (Lazy Evaluation). Böylece bellek tüketimi 10 eleman için de 10 milyon eleman için de **sabit O(1)** kalır.',
      'Algoritma performansı analizinde (**Big-O**) bir çözümü verinin boyutu N büyüdükçe nasıl yavaşladığına göre ölçeriz: `set`/`dict` araması **O(1)** (sabit süre), sıralı listede ikili arama (`bisect`) **O(log N)**, tek döngü **O(N)**, iyi sıralama algoritmaları (`sorted`) **O(N log N)**, iç içe çift döngü ise **O(N²)** sürer.',
      'Gerçek bir Python mühendisi her projeyi başkalarının paket sürümleriyle çakışmaması için **`python -m venv .venv`** sanal ortamı içinde geliştirir, bağımlılıkları `requirements.txt` ile dondurur ve kodun doğru çalıştığını **`pytest`** testleriyle otomatik kanıtlar.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Üreteç İfadesi (Generator Expression): `[x * 2 for x in range(10_000_000)]` köşeli parantezle dev bir liste üretirken, `(x * 2 for x in range(10_000_000))` normal parantezle sıfır bellek harcayan bir üreteç kurar; `sum(...)` veya `any(...)` içine doğrudan verilebilir.',
      '`bisect` ve `heapq`: Sıralı listede anında ikili arama için `bisect.bisect_left`, her adımda en küçük/en büyük elemanı hızlı çekmek (öncelikli kuyruk) için `heapq` yerleşik C hızında çalışır.',
    ],
    page2ReferenceRows: [
      {
        item: 'yield Üreteç Fonksiyonu',
        syntaxOrRule: 'def satir_oku(n): for i in range(n): yield i',
        runtimeBehavior: 'Her çağrıda durumunu dondurup sıradaki tek değeri verir; RAM tüketimini O(1) tutar.',
        engineeringNote: 'Bir üreteç tek kullanımlıktır; tükendikten sonra tekrar gezmek için yeniden çağrılmalıdır.',
      },
      {
        item: 'Big-O Karmaşıklık Sıralaması',
        syntaxOrRule: 'O(1) < O(log N) < O(N) < O(N log N) < O(N²)',
        runtimeBehavior: 'N=10.000 iken O(N) 10 bin işlem, O(N²) ise 100 milyon işlem demektir!',
        engineeringNote: 'İç içe iki liste araması yerine birini `set` yapıp O(N²)’yi O(N)’e düşürmek en yaygın hızlandırmadır.',
      },
      {
        item: 'venv Sanal Ortam & pytest',
        syntaxOrRule: 'python -m venv .venv · pip install pytest · pytest',
        runtimeBehavior: 'Proje paketlerini işletim sisteminden izole eder ve `assert` tabanlı birim testlerini koşar.',
        engineeringNote: '`assert sonuc == beklenen` ifadeleri hata anında değişken değerlerini detaylı gösterir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Çok büyük veri akışlarında (`sum`, `max`, `any`) köşeli parantez `[...]` yerine normal parantez `(...)` kullanarak gereksiz liste üretme.',
      'Bir üreteci `len(gen)` ile ölçemezsin ve `gen[0]` ile indeksleyemezsin; sırayla tüketmen gerekir.',
      'Her projede mutlaka ayrı bir `.venv` sanal ortamı kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: O(1) Bellekli Üreteç ve bisect İkili Arama',
    page3RealWorldScenarioBody: [
      'Aşağıdaki örnekte `yield` ile 2’nin katlarını bellekte tutmadan üreten bir üreteci ve sıralı listede O(log N) sürede yerleştirme konumunu bulan `bisect` modülünü görelim.',
    ],
    page3SecondaryCodeTitle: 'Generator (yield) ve bisect İkili Arama',
    page3SecondaryCode: `import bisect

def cift_sayilar(limit: int):
    for s in range(2, limit + 1, 2):
        yield s

sirali_puanlar = [55, 68, 74, 85, 92]
konum = bisect.bisect_left(sirali_puanlar, 80)

print("Üretilenler:", list(cift_sayilar(8)))
print(f"80 puani sirali listede {konum}. indekse yerlesir")`,
    page3SecondaryOutput: `Üretilenler: [2, 4, 6, 8]
80 puani sirali listede 3. indekse yerlesir`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Bir fonksiyonda `return` yerine `yield` kullanmak bellekte nasıl bir fark yaratır?',
        answer: '`return [ ... ]` tüm sonuç listesini önceden hesaplayıp RAM’de yer ayırır ve fonksiyon tamamen biter. `yield` ise fonksiyonu bir üretece dönüştürür; sıradaki tek değeri döndürüp durumunu askıya alır, böylece milyonlarca veri işlenirken bile bellekte aynı anda yalnızca 1 eleman tutulur (O(1) bellek).',
      },
    ],
  },
  'python-ch6': {
    page1ExtendedTheory: [
      'Yeni başlayanların Python’da en çok şaşırdığı konu **`input()` fonksiyonunun her zaman metin (`str`) döndürmesidir**. Kullanıcı klavyeden `25` yazıp Enter’a bassa bile Python bunu sayı değil `"25"` yazısı olarak alır! Eğer dönüştürmeden `"25" + "5"` yaparsan cevap `30` değil yan yana yapıştırılmış `"255"` çıkar; `"25" + 5` yaparsan ise `TypeError` alırsın. Sayısal işlem için mutlaka **`int(girdi)`** veya **`float(girdi)`** dönüşümü yapılmalıdır.',
      '`print()` fonksiyonu da düşündüğümüzden daha esnektir: Birden çok değer arasına varsayılan boşluk yerine başka ayırıcı koymak için **`sep=" - "`**, satır sonuna alt satıra geçmek yerine özel bitiş koymak için **`end=" | "`** parametreleri kullanılır.',
      'Mantıksal (`bool`) dönüşümde Python çok net bir kural izler: `0`, `0.0`, `""` (boş metin), `[]` (boş liste) ve `None` her zaman **`False`**, bunların dışındaki her değer (dikkat: içi dolu metin olan `bool("False")` bile!) **`True`** kabul edilir. Operatörlerde üs için `**`, taban bölme için `//`, kalan için `%`, bağlaçlarda ise İngilizce `and`, `or`, `not` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Hatalı Dönüşüm: Ondalıklı görünen `"3.14"` metnini doğrudan `int("3.14")` yapmaya çalışırsan Python `ValueError` fırlatır! Önce `float("3.14")` yapıp gerekiyorsa sonra `int(...)` içine almalısın.',
      'Operatör Önceliği: Üs alma (`**`) sağdan sola, çarpma/bölme (`*`, `/`, `//`, `%`) toplama/çıkarmadan önce çalışır; karmaşık formüllerde parantez `()` kullanmak hem okunaklıdır hem hatayı sıfırlar.',
    ],
    page2ReferenceRows: [
      {
        item: 'input() ve Tür Dönüşümü',
        syntaxOrRule: 'yas = int(input("Yaş: ")) · boy = float(input("Boy: "))',
        runtimeBehavior: '`input()` çıktısı olan `str` metnini sayısal türe çevirerek aritmetiğe hazırlar.',
        engineeringNote: 'Hatalı harf girişine karşı `try-except ValueError` ile korumak gerekir.',
      },
      {
        item: 'print(sep, end)',
        syntaxOrRule: 'print("2026", "12", "09", sep="-", end=" OK\\n")',
        runtimeBehavior: 'Parametrelerin arasına `sep`, en sona `end` metnini koyarak yazdırır.',
        engineeringNote: 'Döngüde yan yana yazdırmak için `end=" "` sıkça kullanılır.',
      },
      {
        item: 'Aritmetik & Mantıksal Operatörler',
        syntaxOrRule: '** (üs) · // (tam bölüm) · % (kalan) · and · or · not',
        runtimeBehavior: 'Matematik ve koşul ifadelerini kurar; `and`/`or` kısa devre yapar.',
        engineeringNote: '`2 ** 3 ** 2` sağdan başlar (`2 ** 9 = 512`), karıştırmamak için parantez koy.',
      },
      {
        item: 'Doğruluk Değerleri (Truthy/Falsy)',
        syntaxOrRule: 'bool(0) -> False · bool("") -> False · bool("0") -> True',
        runtimeBehavior: 'Boş olmayan her veri yapısı ve sıfır dışındaki her sayı `True` sayılır.',
        engineeringNote: 'Bir listenin dolu olup olmadığını `if len(liste) > 0:` yerine doğrudan `if liste:` diye yazabilirsin.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`int("12.5")` doğrudan `ValueError` verir; önce `float("12.5")` sonra `int(...)` yap.',
      '`bool("False")` boş olmayan bir metin olduğu için `True` döner, buna dikkat et!',
      'Kullanıcı girişi boş veya harf olabileceği her yerde sayı dönüşümünü koruma altına al.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Dakikayı Saat:Dakikaya Çeviren ve Biçimli Yazan Program',
    page3RealWorldScenarioBody: [
      'Kullanıcıdan metin olarak gelen toplam dakika bilgisini `int()` ile sayıya çevirip `//` ve `%` operatörleriyle saate/dakikaya ayıralım ve `print(..., sep=...)` ile formatlayalım.',
    ],
    page3SecondaryCodeTitle: 'Tür Dönüşümü, //, % ve print Parametreleri',
    page3SecondaryCode: `ham_dakika = "195"
toplam = int(ham_dakika)
saat = toplam // 60
dakika = toplam % 60

print("Süre", f"{saat} saat {dakika} dakika", sep=": ", end=" | ")
print("Dolu mu?", bool(ham_dakika))`,
    page3SecondaryOutput: `Süre: 3 saat 15 dakika | Dolu mu? True`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `a = input("Sayı: ")` ile `2` girildiğinde `a * 3` neden `6` yerine `"222"` çıktısı verir?',
        answer: '`input()` her zaman `str` (metin) döndürür. Python’da bir metni tam sayıyla çarpmak (`"2" * 3`) o metni 3 kez yan yana tekrar eder (`"222"`). Sayısal çarpma için önce `int(a)` dönüşümü yapılmalıdır.',
      },
    ],
  },
  'python-ch7': {
    page1ExtendedTheory: [
      'Python’da `for` döngüsü diğer dillerdeki sayaçlı döngülerden biraz farklı, çok daha okunaklı bir mantıkla çalışır: Bir koleksiyonun veya `range()` sayı aralığının elemanlarını sırayla tek tek alır. **`range(baslangic, bitis, adim)`** fonksiyonunda **bitiş sınırı hiçbir zaman dahil edilmez!** Örneğin `range(1, 6)` yazdığında `1, 2, 3, 4, 5` sayıları üretilir; `range(0, 10, 2)` yazdığında ise `0, 2, 4, 6, 8` çift sayıları gelir.',
      'Döngü içinde iki özel kumanda vardır: **`break`** şart sağlandığı anda döngüyü tamamen sonlandırır; **`continue`** ise sadece o anki adımın geri kalanını atlayıp sıradaki elemanla döngünün başına geçer.',
      'Veri temizlemede Python’un yerleşik **Metin (`str`) Metotları** harikalar yaratır: `.strip()` baş ve sondaki gereksiz boşlukları temizler, `.split(",")` metni virgülden bölüp bir liste yapar, `", ".join(liste)` listenin elemanlarını araya virgül koyarak tekrar temiz tek metne dönüştürür, `.replace("eski", "yeni")` ise kelime değiştirir. Ayrıca `import math` ve `import random` kütüphaneleriyle karekök ve rastgele seçim (`random.choice`, `random.randint`) işlemlerini tek satırda yaparız.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Metinler Değişmezdir (Immutable): `ad = "ali"; ad.upper()` yazsan bile `ad` değişkeni hâlâ `"ali"` kalır! Metot yeni bir metin döndürür, bu yüzden değişikliğin kalıcı olması için **`ad = ad.upper()`** diye tekrar atamak gerekir.',
      'Döngüde `+` Yerine `.join()`: Bir listedeki 10.000 kelimeyi döngü içinde `sonuc += kelime` ile birleştirmek çok yavaştır; `" ".join(liste)` tek seferde bellekte yer açarak katbekat hızlı çalışır.',
    ],
    page2ReferenceRows: [
      {
        item: 'range(baslangic, bitis, adim)',
        syntaxOrRule: 'range(5) -> 0..4 · range(1, 10, 2) -> 1,3,5,7,9',
        runtimeBehavior: 'Sayıları bellekte liste açmadan tek tek üretir; bitiş değeri hariçtir.',
        engineeringNote: 'Geriye doğru saymak için negatif adım `range(10, 0, -1)` yazılır.',
      },
      {
        item: 'Metin Temizleme & Bölme/Birleştirme',
        syntaxOrRule: 's.strip().lower().split(",") · ", ".join(liste)',
        runtimeBehavior: 'Baş/son boşluğu siler, küçük harfe çevirir, ayırıcıya göre böler veya tekrar birleştirir.',
        engineeringNote: 'Sonucu kaydetmek için daima `s = s.strip()` şeklinde değişkene geri ata.',
      },
      {
        item: 'math ve random Modülleri',
        syntaxOrRule: 'math.sqrt(x) · math.ceil(x) · random.randint(1, 10)',
        runtimeBehavior: 'Karekök/yuvarlama yapar ve `randint` ile her iki uç dahil rastgele tamsayı seçer.',
        engineeringNote: '`range(1, 10)` 10’u hariç tutarken `random.randint(1, 10)` 10’u DAHİL eder!',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`ad.strip()` veya `ad.replace(...)` çağrısından sonra sonucu tekrar `ad = ...` olarak atamayı unutma.',
      '`range(1, 5)` ifadesinin 5’i dahil etmediğini (`1, 2, 3, 4`) her zaman hatırla.',
      '`", ".join(sayilar)` çağrısında liste içinde `int` varsa hata verir; önce `str(x)` ile metne çevir.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Kirli CSV Metnini Temizleme ve Puanlama',
    page3RealWorldScenarioBody: [
      'Boşluklu ve karışık büyük-küçük harfli ham bir veri satırını `.strip()`, `.split()`, `.replace()` ve `.join()` ile temizleyip, `for` döngüsü içinde geçerli olanları toplayalım.',
    ],
    page3SecondaryCodeTitle: 'Metin Metotları ve Döngü Kontrolü',
    page3SecondaryCode: `ham = "  ali; Veli; ; ZEYNEP; hata  "
parcalar = [p.strip().capitalize() for p in ham.split(";")]
temiz_isimler = []

for isim in parcalar:
    if not isim:
        continue       # Bos olanlari atla
    if isim == "Hata":
        break          # Hata kaydina gelince dur
    temiz_isimler.append(isim)

print(" -> ".join(temiz_isimler))`,
    page3SecondaryOutput: `Ali -> Veli -> Zeynep`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `range(1, 10)` ile `random.randint(1, 10)` sınır değerleri açısından nasıl farklılık gösterir?',
        answer: '`range(1, 10)` başlangıcı (1) dahil eder ama bitişi (10) HARİÇ tutar (1’den 9’a kadar üretir). `random.randint(1, 10)` ise hem 1’i hem 10’u DAHİL eder.',
      },
    ],
  },
  'python-ch8': {
    page1ExtendedTheory: [
      'Python öğrenmeye başlarken bilgisayarına Python yorumlayıcısını (`python.org`) ve kodunu konforlu yazacağın bir IDE’yi (VS Code veya PyCharm) kurarsın. Windows kurulum sihirbazında **"Add Python to PATH"** kutusunu işaretlemek çok önemlidir; bu sayede komut satırında hangi klasörde olursan ol `python dosya.py` yazıp kodunu çalıştırabilirsin. Tarayıcı üzerinden hiç kurulum yapmadan Google Colab ile de Python çalıştırmak mümkündür.',
      'Programların zekâsı koşul ifadeleriyle (`if`, `elif`, `else`) başlar. Python koşulları **yukarıdan aşağıya sırayla** okur ve **ilk doğru olan dalı** çalıştırıp zincirin kalanını tamamen atlar! Örneğin bir hesap makinesinde veya not sisteminde önce `>= 90`, sonra `>= 80` diye yukarıdan aşağı sıralamak gerekir; sırayı ters yazarsan 95 puan alan öğrenci ilk gördüğü `>= 50` dalına girer!',
      'Ayrıca `and` (ikisi de doğru olmalı), `or` (en az biri doğru olmalı) ve `not` (tersine çevirir) ile karmaşık kurallar kolayca birleştirilir. Bölme işlemi içeren her karar yapısında paydanın sıfır (`b == 0`) olma durumu mutlaka ayrı bir `if` ile engellenmelidir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Zincirli Karşılaştırma Kolaylığı: C/Java’da `if (yas >= 18 && yas <= 65)` yazmak zorundasın; Python’da ise doğrudan matematikteki gibi **`if 18 <= yas <= 65:`** yazabilirsin!',
      'Tek Eşittir (`=`) vs Çift Eşittir (`==`): Python güvenlik gereği `if x = 5:` yazımına hiç izin vermez, doğrudan `SyntaxError` vererek C’deki o meşhur hatayı baştan önler.',
    ],
    page2ReferenceRows: [
      {
        item: 'Add Python to PATH & IDE',
        syntaxOrRule: 'python --version · pip --version',
        runtimeBehavior: 'Kurulumun doğru yapıldığını ve terminalin Python yorumlayıcısını tanıdığını doğrular.',
        engineeringNote: 'Sınav veya proje öncesi VS Code’da sağ alttan doğru Python yorumlayıcısının seçildiğini kontrol et.',
      },
      {
        item: 'if / elif / else Zinciri',
        syntaxOrRule: 'if sart1: ... elif sart2: ... else: ...',
        runtimeBehavior: 'Koşulları sırayla sınar, ilk doğru olan bloğu yürütür ve diğer tüm dalları geçer.',
        engineeringNote: 'Aynı anda birden fazla şartın ayrı ayrı kontrol edilmesi gerekiyorsa `elif` yerine bağımsız `if` yazılır.',
      },
      {
        item: 'Zincirli Aralık & Tek Satır Koşul',
        syntaxOrRule: '18 <= yas <= 65 · durum = "Geçti" if notu >= 50 else "Kaldı"',
        runtimeBehavior: 'Hem okunaklı matematik aralık kontrolü hem de tek satırlı koşullu atama yapar.',
        engineeringNote: 'Bölme işleminde `sonuc = a / b if b != 0 else None` kalıbı çökmeyi önler.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Sayılarda büyükten küçüğe (`>= 90`, sonra `>= 80`) sıralama yapmadığında yüksek sayı ilk küçük koşula yakalanabilir.',
      'Her `if`, `elif` ve `else` satırının sonuna iki nokta üst üste (`:`) koymayı ve alt satırı 4 boşluk girintilemeyi unutma.',
      'Hesap makinesi uygulamasında `/` işleminde mutlaka `sayi2 == 0` kontrolü ekle.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: İndirim ve Kargo Ücreti Karar Ağacı',
    page3RealWorldScenarioBody: [
      'Bir alışveriş sepetinde üyelik türüne ve sepet tutarına göre indirim oranını, ardından kargo bedelini hesaplayan karar yapısını adım adım inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Çoklu Koşul ve Zincirli Aralık Örneği',
    page3SecondaryCode: `sepet = 420.0
uye_mi = True

if uye_mi and sepet >= 500:
    indirim = 0.20
elif uye_mi and 250 <= sepet < 500:
    indirim = 0.10
elif sepet >= 300:
    indirim = 0.05
else:
    indirim = 0.0

odenecek = sepet * (1 - indirim)
kargo = 0.0 if odenecek >= 350 else 39.90
print(f"İndirim: %{indirim*100:.0f} | Ürün: {odenecek:.2f} TL | Kargo: {kargo:.2f} TL")`,
    page3SecondaryOutput: `İndirim: %10 | Ürün: 378.00 TL | Kargo: 0.00 TL`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Üç tane arka arkaya `if` yazmak ile `if / elif / elif` yazmak arasındaki çalışma farkı nedir?',
        answer: 'Arka arkaya 3 bağımsız `if` yazarsan bilgisayar üçünü de ayrı ayrı kontrol eder; şartı tutan hepsi çalışabilir. `if / elif / elif` zincirinde ise ilk doğru olan çalıştığı anda diğer `elif` dallarına hiç bakılmaz ve atlanır.',
      },
    ],
  },
  'python-ch9': {
    page1ExtendedTheory: [
      'İki temel döngü arasındaki sınırı tek cümleyle özetleyebiliriz: Kaç tur döneceğini **baştan biliyorsan** (örneğin 10 öğrenci, 5 ürün) `for`; turun ne zaman biteceğini **bilmiyorsan**, bir şart bozulana veya kullanıcı "çık" diyene kadar devam edeceksen **`while`** döngüsü kullanırsın.',
      '`while` döngüsünde en tehlikeli tuzak **Sonsuz Döngüdür (Infinite Loop)**: Döngü şartında kullandığın değişkeni (örneğin `sayac += 1`) döngünün içinde güncellemeyi unutursan program ömür boyu aynı satırda takılı kalır!',
      'Menü tasarımlarında, parola sorma ekranlarında ve oyunlarda en temiz desen **`while True:`** ile sonsuz bir döngü açıp, kullanıcı doğru giriş yaptığında veya `"q"` yazdığında **`break`** ile döngüden çıkmaktır. Hatalı bir adım atlandığında ise **`continue`** yazılır; ancak dikkat! Eğer sayaç artışını `continue` satırından sonra yazarsan sayaç hiç artmaz ve yine sonsuz döngüye girersin.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Sayaç ve Akümülatör Başlatma Kuralı: Toplam ve sayaç değişkenleri (`toplam = 0`, `sayac = 0`) döngüden **ÖNCE** başlatılır; döngü içinde başlatırsan her turda sıfırlanırlar!',
      '`while ... else:` Özelliği: Python’da `while` (ve `for`) döngülerinin sonuna `else:` eklenebilir. Bu blok yalnızca döngü `break` ile **kırılmadan** doğal olarak biterse çalışır (arama yapıp bulunamadığını bildirmek için harikadır).',
    ],
    page2ReferenceRows: [
      {
        item: 'Klasik Sayaçlı while Döngüsü',
        syntaxOrRule: 'i = 1\\nwhile i <= 5:\\n    print(i)\\n    i += 1',
        runtimeBehavior: 'Koşulu her tur başında kontrol eder; `i += 1` güncellemesiyle kontrollü sonlanır.',
        engineeringNote: '`i += 1` unutulursa ya da `continue` altında kalırsa sonsuz döngü oluşur.',
      },
      {
        item: 'while True + break Menü Deseni',
        syntaxOrRule: 'while True:\\n    if secim == "q": break',
        runtimeBehavior: 'En az bir kez çalışmayı garantiler (Python’da `do-while` olmadığı için onun yerine kullanılır).',
        engineeringNote: 'Kullanıcıdan geçerli sayı/parola alana kadar tekrar sormanın en temiz yoludur.',
      },
      {
        item: 'while ... else Arama Kalıbı',
        syntaxOrRule: 'while i < len(dizi): if ...: break; i += 1\\nelse: print("Bulunamadi")',
        runtimeBehavior: '`break` hiç çalışmazsa yani eleman hiç bulunamazsa `else` bloğu devreye girer.',
        engineeringNote: 'Ayrı bir `bulundu = False` bayrağı tutma ihtiyacını ortadan kaldırır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Döngü içinde `continue` kullanacaksan, `sayac += 1` güncellemesini mutlaka `continue` satırından ÖNCE yap.',
      'Maksimum deneme sınırı olan işlemlerde (örneğin 3 yanlış parola hakkı) `hak > 0` koşulunu `while` şartına ekle.',
      'Toplam veya en büyük değer bulma değişkenlerini döngü dışına koy.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: 3 Haklı Güvenli Giriş ve Menü Simülasyonu',
    page3RealWorldScenarioBody: [
      'Kullanıcının 3 deneme hakkında doğru şifreyi girene kadar dönen, yanlış denemelerde kalan hakkı düşüren ve hakkı bitince `while ... else` ile hesabı kilitleyen gerçekçi bir akış görelim.',
    ],
    page3SecondaryCodeTitle: '3 Haklı Parola Kontrolü (while / break / else)',
    page3SecondaryCode: `dogru_pin = "2026"
denemeler = ["1111", "0000", "2026"]
hak = 3
idx = 0

while hak > 0 and idx < len(denemeler):
    girilen = denemeler[idx]
    idx += 1
    if girilen == dogru_pin:
        print(f"Giriş başarılı! (Kalan hak: {hak})")
        break
    hak -= 1
    print(f"Hatalı PIN! Kalan deneme: {hak}")
else:
    print("3 hatalı deneme -> Hesap geçici olarak kilitlendi.")`,
    page3SecondaryOutput: `Hatalı PIN! Kalan deneme: 2
Hatalı PIN! Kalan deneme: 1
Giriş başarılı! (Kalan hak: 1)`,
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Python’da `do-while` döngüsü olmamasına rağmen "en az 1 kez çalışıp sonra şarta bakma" nasıl yapılır?',
        answer: '`while True:` döngüsü açılır, yapılacak işlemler gövdeye yazılır ve gövdenin en altına `if cikis_sarti: break` koyularak kontrol sonda yapılmış olur.',
      },
    ],
  },
};
