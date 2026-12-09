import type { ExtendedChapterContent } from './types';

export const PYTHON_AI_MEB_EXTENDED_A: Record<string, ExtendedChapterContent> = {
  'python-ch10': {
    page1ExtendedTheory: [
      'Öğr. Gör. Ali Çetinkaya’nın Python Programlama Dili Rehberi (2025), Python’da Google Colab ortamından masaüstüne kadar temiz kod yazma disiplini öğretir. Rehberin 7. bölümünde standart kütüphaneler Genel Amaçlı ve Özel Amaçlı olmak üzere ikiye ayrılır.',
      '**7.1 Genel Amaçlı 6 Kütüphane:** (1) `time`: `time()` (Unix zaman damgası), `localtime()`, `strftime()` ve `sleep()` (programı duraklatma). (2) `sys`: `argv` (komut satırı parametreleri), `exit()` (çıkış) ve `getsizeof()` (RAM bayt ölçümü). (3) `os`: `mkdir()`, `remove()`, `system()`, `getcwd()` (dizin/dosya ve sistem komutları). (4) `math`: `sqrt()`, `pow()`, `sin()`, `log()`, `ceil()`. (5) `random`: `random()`, `randint()`, `choice()`, `shuffle()`. (6) `builtins`: import etmeden çalışan `len()`, `type()`, `input()`, `print()`.',
      '**7.2 Özel Amaçlı 5 Kütüphane:** (1) `string`: `ascii_letters`, `digits` (`"0123456789"`), `punctuation` sabit kümeleri. (2) `re` (Regex): `match()`, `search()`, `findall()`, `sub()` ile metin arama, eşleştirme ve değiştirme. (3) `assert`: C’deki `<assert.h>` gibi `assert kosul, "mesaj"` sağlanmazsa `AssertionError` fırlatır. (4) `locale`: `setlocale()`, `localeconv()` yerel sayı/para biçimi. (5) `errno`: Sistem hata kodlarını `os.strerror()` ile yorumlar.',
      '**`try-except` Yapısı ve 12 Temel Hata Türü:** (1) `ValueError` (`int("merhaba")`), (2) `TypeError` (`"Ali" + 5`), (3) `ZeroDivisionError` (`10 / 0`), (4) `IndexError` (`[1,2,3][5]`), (5) `KeyError` (`{"ad":"Ali"}["soyad"]`), (6) `NameError` (tanımsız `print(x)`), (7) `AttributeError` (`"Ali".append("x")`), (8) `FileNotFoundError` (`open("yok.txt")`), (9) `ImportError` (`import yok_modul`), (10) `IndentationError` (bozuk girinti), (11) `SyntaxError` (eksik `:` vb.), (12) `Exception` (tüm çalışma zamanı istisnalarının üst sınıfı).',
    ],
    page1ArchitectureNotes: [
      'Modül Önbelleği (`sys.modules`): Python bir modülü bir kez `import` ettikten sonra bellekte tutar; tekrar çağrıldığında diskten yeniden okumaz.',
      'Google Colab Ortamı: Çetinkaya rehberi ders 3–5’te işlenen Colab ortamı `.ipynb` hücrelerini bulut Linux konteynerinde çalıştırır.',
      'Çalışma Zamanı vs Ayrıştırıcı: `SyntaxError` ve `IndentationError` kod çalışmadan yakalandığı için aynı bloktaki `try-except` içine giremez.',
      'Savunmacı `assert`: Test/hata ayıklama içindir (`python -O` ile kapanır); kullanıcı doğrulamasında `if-else` ve `try-except` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'İstisna Yakalama Sırası: Birden çok `except` bloğunda özel sınıfları (`ValueError`, `ZeroDivisionError`, `KeyError`) yukarıya, genel `except Exception as e:` dalını en alta koymalısın.',
      'Bellek (`sys.getsizeof`) ve Regex (`re`): `sys.getsizeof` nesnenin bayt boyutunu ölçer; tekrarlanan Regex desenleri `re.compile()` ile hızlandırılır.',
    ],
    page2ReferenceRows: [
      {
        item: 'time · sys · os (Sistem Modülleri)',
        syntaxOrRule: 'time.sleep(1) · sys.getsizeof(x) · os.getcwd() · os.mkdir()',
        runtimeBehavior: 'Zaman damgası/bekleme, bellek ölçümü ve dosya/klasör işlemleri yürütür.',
        engineeringNote: 'Dosya silmeden önce `os.path.exists()` kontrolü yapmak güvenlidir.',
      },
      {
        item: 'math · random · builtins',
        syntaxOrRule: 'math.sqrt(25) · random.randint(1, 10) · len() / type()',
        runtimeBehavior: 'Bilimsel hesaplama, rastgele sayı üretimi ve yerleşik işlevleri sağlar.',
        engineeringNote: '`randint(1, 10)` her iki uç sayıyı da dahil eder.',
      },
      {
        item: 'string · re · assert · locale · errno',
        syntaxOrRule: 'string.digits · re.findall(r"\\d+", s) · assert n > 0 · os.strerror()',
        runtimeBehavior: 'Karakter sabitleri, Regex analizi, test doğrulama, yerelleştirme ve sistem hata kodu sunar.',
        engineeringNote: 'Regex desenlerinin başına kaçış koruması için `r"..."` yazılır.',
      },
      {
        item: 'ValueError · TypeError · ZeroDivisionError · NameError · AttributeError',
        syntaxOrRule: 'int("a") · "a"+1 · 5/0 · print(yok) · "a".append(1)',
        runtimeBehavior: 'İçerik, tip uyuşmazlığı, sıfıra bölme, tanımsız ad ve olmayan metot hatalarını üretir.',
        engineeringNote: 'Kullanıcıdan sayı alırken mutlaka `except ValueError:` kurulmalıdır.',
      },
      {
        item: 'IndexError · KeyError · FileNotFoundError · ImportError · IndentationError · SyntaxError · Exception',
        syntaxOrRule: 'lst[9] · dct["yok"] · open("yok.txt") · import x · except Exception as e:',
        runtimeBehavior: 'İndeks/anahtar/dosya/modül hataları ile yazım hatalarını ve genel üst istisnayı temsil eder.',
        engineeringNote: 'Dosyalarda `with open(...)` ve sözlükte `.get()` kullanmak çökmeyi engeller.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Özel hataları (`ValueError`, `KeyError`) üstte, genel `Exception` sınıfını en altta yakala.',
      '`SyntaxError` ve `IndentationError` `try-except` ile yakalanamaz.',
      'Temizlik için `else:` ve `finally:` bloklarını kullan.',
      '`random.choice([])` boş listede `IndexError` fırlatır.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Senaryosu: 12 Hata Türünden Korumalı Regex ve Ölçüm İşleyici',
    page3RealWorldScenarioBody: [
      '`re`, `string`, `math`, `sys` ve `assert` modüllerini birleştirerek `KeyError`, `ValueError`, `AssertionError` ve `ZeroDivisionError` hatalarını yakalayan güvenli işleyici.',
    ],
    page3SecondaryCodeTitle: 'Çoklu Kütüphane ve Savunmacı try-except Örneği',
    page3SecondaryCode: `import math, re, string, sys

def sensor_paket_analiz(paket: dict, bolen: int) -> str:
    try:
        ham = paket["deger"]
        eslesen = re.findall(r"-?\\d+", str(ham))
        if not eslesen:
            raise ValueError(f"Rakam yok (gecerli: {string.digits})")
        sayi = int(eslesen[0])
        assert sayi >= 0, "Negatif olcum kabul edilmez"
        sonuc = math.sqrt(sayi) / bolen
    except KeyError:
        return "HATA [KeyError]: 'deger' anahtari eksik!"
    except ValueError as e:
        return f"HATA [ValueError]: {e}"
    except AssertionError as e:
        return f"HATA [Assert]: {e}"
    except ZeroDivisionError:
        return "HATA [ZeroDivisionError]: Bolen 0 olamaz!"
    except Exception as e:
        return f"HATA [Genel]: {type(e).__name__}"
    else:
        return f"BASARILI -> Sonuc={sonuc:.2f} (RAM: {sys.getsizeof(sonuc)}B)"

print(sensor_paket_analiz({"deger": "Basinc: 144 bar"}, 3))
print(sensor_paket_analiz({"yanlis": "10"}, 2))
print(sensor_paket_analiz({"deger": "abc"}, 2))
print(sensor_paket_analiz({"deger": "64"}, 0))`,
    page3SecondaryOutput: `BASARILI -> Sonuc=4.00 (RAM: 24B)
HATA [KeyError]: 'deger' anahtari eksik!
HATA [ValueError]: Rakam yok (gecerli: 0123456789)
HATA [ZeroDivisionError]: Bolen 0 olamaz!`,
    page3ThinkAnswerGuide: '`try-except` çalışma zamanı hatalarını yakalar; `SyntaxError` ve `IndentationError` kod çalışmadan önce tespit edilir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `ValueError` ile `TypeError` arasındaki fark nedir?',
        answer: '`TypeError` uyumsuz türler işlendiğinde (`"10"+5`), `ValueError` ise tür doğru ama değer anlamsız olduğunda (`int("abc")`) doğar.',
      },
      {
        question: 'Soru 2: Neden çıplak `except:` yerine `except ValueError:` yazılır?',
        answer: 'Çıplak `except:` geliştirici hatalarını (`NameError`) ve sistem çıkışlarını da yutup hata ayıklamayı zorlaştırır.',
      },
    ],
  },
  'python-ch11': {
    page1ExtendedTheory: [
      'Ali Çetinkaya Python Rehberi 9. bölümü (Örnek 9.1–9.10), temel Python komutlarını 10 gerçek algoritma probleminde birleştirir. Örnek 9.1–9.3: `try-except ValueError` ile tamsayı doğrulama, `sayi < 0` / `sayi > 0` / `else` işaret bulma ve `sayi % 2 == 0` tek-çift kontrolü.',
      'Örnek 9.4–9.7: `for i in range(6)` ile 6 sayı alıp `.append()` ile listeye ekleme, `len(sayilar)` ile istenen 6 adedi kıyaslayıp "Eksik/Fazla Sayı Girdiniz" kontrolü, `if len(sayilar) > 0:` korumalı `sum(sayilar) / len(sayilar)` ortalama hesabı ve `tek_sayac` / `cift_sayac` sayaçları.',
      'Örnek 9.8 (**Bubble Sort / Kabarcık Sıralama**): İç içe döngülerle yan yana iki eleman kıyaslanır (`sayilar[j] > sayilar[j + 1]`) ve Python çoklu atamasıyla (`a, b = b, a`) takas edilerek büyük sayılar her turda sona taşınır.',
      'Örnek 9.9–9.10 (**Sayı Tahmin & Taş-Kağıt-Makas**): `random.randint(1, 10)` hedefini "Daha büyük/küçük" yönlendirmesiyle bulduran tahmin döngüsü ve `.lower()`, `"q"`/`break`, geçersiz girişte `continue` ve skor takibi kullanan Taş-Kağıt-Makas oyunu (Nobel Akademik Yayıncılık: Şehirli & Turan, Türkşen referanslarıyla).',
    ],
    page1ArchitectureNotes: [
      'Algoritma Akışı: Girdi doğrulama (`ValueError`) -> Liste biriktirme -> Eksik adet/sıfır koruma -> Sıralama veya Oyun döngüsü.',
      'Bubble Sort Maliyeti: O(N²) karşılaştırma yapar; büyük verilerde Python’un O(N log N) `sorted()` fonksiyonu kullanılır.',
      'Tuple Unpacking Takası: `a, b = b, a` üçüncü geçici değişken (`temp`) açmadan değerleri takas eder.',
      '`break` vs `continue`: `break` döngüyü bitirir (`"q"`), `continue` yalnızca hatalı turu atlar.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Bubble Sort İzleme: `[5, 2, 8, 1]` -> 1. turda `8` sona çıkar `[2, 5, 1, 8]`, 2. turda `5` yerleşir `[2, 1, 5, 8]`, 3. turda `[1, 2, 5, 8]` tamamlanır.',
      'Optimizasyon: İç döngüyü `range(len(sayilar) - 1 - i)` yapmak yerleşen son elemanları tekrar kıyaslamaz.',
    ],
    page2ReferenceRows: [
      {
        item: '9.1–9.3 İşaret & Tek/Çift Kontrolü',
        syntaxOrRule: 'try: n = int(input()) · n % 2 == 0',
        runtimeBehavior: 'Tamsayı olmayan girişi yakalar; negatif/pozitif/sıfır ve tek/çift ayrımını yapar.',
        engineeringNote: '`0 % 2 == 0` olduğundan `0` çift sayıdır.',
      },
      {
        item: '9.4–9.7 Liste Adet, Ortalama & Sayaç',
        syntaxOrRule: 'len(sayilar) != 6 · sum(sayilar) / len(sayilar)',
        runtimeBehavior: 'Eksik/fazla veri kontrolü, ortalama hesabı ve tek-çift sayımı yürütür.',
        engineeringNote: 'Sıfıra bölme hatasına karşı `len(sayilar) > 0` şartı kontrol edilmelidir.',
      },
      {
        item: '9.8 Bubble Sort (Kabarcık Sıralama)',
        syntaxOrRule: 'if a[j] > a[j+1]: a[j], a[j+1] = a[j+1], a[j]',
        runtimeBehavior: 'Yan yana elemanları karşılaştırıp yer değiştirerek listeyi küçükten büyüğe sıralar.',
        engineeringNote: 'Azalan sıra için `>` yerine `<` yazılır.',
      },
      {
        item: '9.9 & 9.10 Tahmin & Taş-Kağıt-Makas',
        syntaxOrRule: 'random.randint(1, 10) · continue / break',
        runtimeBehavior: 'Yönlendirmeli tahmin döngüsü ve skor takipli oyun akışı kurar.',
        engineeringNote: 'Girdiyi `.strip().lower()` ile temizlemek hataları önler.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Bubble Sort iç döngüsünde `range(len(sayilar) - 1)` sınırını aşma (`IndexError`).',
      'Ortalama bölmesi öncesi `len(sayilar) > 0` kontrolünü ekle.',
      'Oyun girişlerini `.strip().lower()` ile temizle.',
      'Geçersiz girişte `deneme_sayisi` sayacını yanlışlıkla artırma.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: 6 Veriyi Doğrula, Tek/Çift Say, Bubble Sort ile Sırala',
    page3RealWorldScenarioBody: [
      'Örnek 9.4–9.8 akışını tek programda çalıştırıp bozuk girdiyi eleyelim, eksik veriyi bildirip ortalama/sayaç çıkaralım ve Bubble Sort uygulayalım.',
    ],
    page3SecondaryCodeTitle: 'Örnek 9.4–9.8 Birleşik Doğrulama ve Bubble Sort Kodu',
    page3SecondaryCode: `ham = ["42", "15", "hatali", "8", "23", "16"]
sayilar, tek, cift = [], 0, 0
for veri in ham:
    try:
        s = int(veri)
        sayilar.append(s)
        cift += (s % 2 == 0)
        tek += (s % 2 != 0)
    except ValueError:
        print(f"Uyari: '{veri}' atlandi.")

if len(sayilar) < 6:
    print(f"Eksik Sayi: 6 yerine {len(sayilar)} gecerli sayi.")

for i in range(len(sayilar)):
    for j in range(len(sayilar) - 1 - i):
        if sayilar[j] > sayilar[j + 1]:
            sayilar[j], sayilar[j + 1] = sayilar[j + 1], sayilar[j]

ort = sum(sayilar) / len(sayilar) if sayilar else 0
print(f"Sirali: {sayilar} | Ort: {ort:.2f} | Cift: {cift}, Tek: {tek}")`,
    page3SecondaryOutput: `Uyari: 'hatali' atlandi.
Eksik Sayi: 6 yerine 5 gecerli sayi.
Sirali: [8, 15, 16, 23, 42] | Ort: 20.80 | Cift: 3, Tek: 2`,
    page3ThinkAnswerGuide: '`len(sayilar) - 1` sınırı `sayilar[j + 1]` erişiminde liste taşmasını (`IndexError`) önler; `- i` ise son yerleşen elemanları tekrar kontrol etmeyi atlar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Bubble Sort’ta neden iç içe iki döngü gerekir?',
        answer: 'Tek döngü sadece en büyük sayıyı sona taşır; tüm dizinin sıralanması için geçişlerin eleman sayısı kadar tekrarlanması gerekir.',
      },
      {
        question: 'Soru 2: Oyun döngüsünde `continue` yerine `pass` yazılsaydı ne olurdu?',
        answer: '`pass` turu atlamadan alt satıra geçeceği için geçersiz girişte bile bilgisayar seçim yapmaya devam ederdi.',
      },
    ],
  },
  'python-ch12': {
    page1ExtendedTheory: [
      'MEB *Yapay Zekâ Uygulamaları* (2026 — 345 sayfa) kitabının **Ünite 1, 2, 3 ve 6** bölümleri ham veriyi modele hazırlamayı öğretir. **Ünite 1:** Büyük Veri ve Veri Bilimi (Matematik/İstatistik + Bilgisayar Bilimi + Alan Bilgisi); 4 soru tipi (İstatistiksel, Arama, İlişkisel, Sınır), 5 veri bilimci görevi (15 öğrencilik sosyal medya veri kümesi, desen, özet, TÜİK 2010–2020 müze görselleştirme, tahmin), EDA ve **4 aşamalı Veri Döngüsü** (Araştırma Sorusu -> Veri Toplama -> Analiz -> Çıkarım; ör. TÜİK 2022’de 25–34 yaş erkek %86,9 vs kadın %78,6 = %8,3 fark).',
      'Nicel (ölçülebilir: 17.4°C) vs Nitel (kategorik: İyi/Orta/Zayıf) veri, Dijital Ayak İzi, 70 bin kullanıcılı e-ticaret sızıntısı ve **6698 sayılı KVKK** (açık rıza, anonimleştirme) incelenir. Kurulumda Anaconda Navigator, JupyterLab/Notebook (`.ipynb`) ve DataSpell yer alır. **NumPy (`np`)**: `array`, `zeros`, `ones`, `full`, `arange`, `linspace`, `random.random/randint/normal`; `.ndim`, `.shape`, `.size`, `.dtype`, `.reshape()`; `concatenate`, `split/vsplit/hsplit`, `sort`, `[::-1]`.',
      '**Pandas & Ünite 2–3:** `DataFrame` ve `Series` üzerinde `head()`, `tail()`, `info()`, `describe()`, `&`, `query()`, `between()`, `isin()`. Dilimlemede **`loc`** etiket tabanlı olup bitişi **DAHİL** eder (`loc[2:4]`), **`iloc`** ise tam sayı pozisyon kullanıp bitişi **HARİÇ** tutar (`iloc[2:5]`). Ünite 3’te `pd.read_csv`, `sns.load_dataset("iris")`, `drop(axis=0/1)`, TÜBİTAK 2020 Yapay Zekâ Destek Verisi, `pd.concat` ve `pd.merge(..., on="Anahtar")` öğretilir. Ünite 2’de Merkezî Eğilim (`mean()`, `mode()`, `median()`) ve Merkezî Yayılım (Örneklem Varyansı `S² = Σ(xᵢ − x̄)² / (n − 1)` -> `var()`, Standart Sapma `S` -> `std()`, Açıklık, `Q₁`, `Q₃`, `IQR = Q₃ − Q₁`) hesaplanır.',
      '**Ünite 6 & Ünite 7 Kaggle:** 5 veri kalitesi kriteri (**Tamlık, Teklik, Geçerlik, Doğruluk** — 18. Akdeniz Oyunları Badminton tablosu — **Tutarlılık**), `groupby().agg(["mean", "std", "var"])`, eksik (`NaN`) doldurma (`dropna`, `fillna(median)`, `bfill`, `ffill`), `Q₁ − 1.5·IQR` / `Q₃ + 1.5·IQR` ile `np.where` aykırı değer baskılama, `pd.get_dummies` (One-Hot), `LabelEncoder`, `StandardScaler` (`ort=0, std=1`), `normalize` (`0..1`) ve Kaggle’ın 8 bölümü (`Register, Competitions, Datasets, Models, Code, Discussions, Courses, More`) işlenir.',
    ],
    page1ArchitectureNotes: [
      'NumPy Hızı: Python listelerinin tersine sayıları bitişik RAM bloklarında tutarak C hızında vektör işlemleri yapar.',
      'Bessel Düzeltmesi (`n - 1`): Pandas `var()`/`std()` örneklem için `n - 1` (`ddof=1`), NumPy varsayılanı `n` (`ddof=0`) kullanır.',
      'Veri Sızıntısını Önleme: `StandardScaler` eğitim verisine `.fit()` edilir, test verisine yalnızca `.transform()` uygulanır.',
      'One-Hot (`get_dummies`) vs `LabelEncoder`: Sırasız kategorik girdilerde yapay sıralama oluşmaması için `pd.get_dummies` tercih edilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Medyan vs Ortalama: Uç değerler (`[1, 2, 2, 3, 2, 50]`) ortalamayı bozar (`10.0`), ama medyan (`2.0`) değişmez; bu nedenle aykırı değer varken eksik veriler medyan ile doldurulur.',
      'IQR Baskılama: `Q₁ − 1.5·IQR` altı ve `Q₃ + 1.5·IQR` üstü uç değerler satır silmeden `np.where` ile sınıra çekilir.',
    ],
    page2ReferenceRows: [
      {
        item: 'NumPy Fonksiyonları & Bölme/Sıralama',
        syntaxOrRule: 'zeros · arange · linspace · reshape · concatenate · vsplit/hsplit · sort',
        runtimeBehavior: 'Matris oluşturur, yeniden boyutlandırır, birleştirir, böler ve sıralar.',
        engineeringNote: '`reshape(-1, 1)` yazdığında `-1` boyutunu otomatik hesaplar.',
      },
      {
        item: 'Pandas Keşif, loc/iloc & merge',
        syntaxOrRule: 'info() · describe() · query() · loc[2:4] (Dahil) · iloc[2:5] (Hariç) · pd.merge',
        runtimeBehavior: 'Veri özetini çıkarır, etiketli/pozisyonlu dilimler ve ortak anahtardan tablo birleştirir.',
        engineeringNote: 'Pandas çoklu filtrelerde `&` ve parantez `(...)` zorunludur.',
      },
      {
        item: 'İstatistik & 5 Kalite Kriteri',
        syntaxOrRule: 'mean/median/mode · var(n-1)/std · IQR=Q3-Q1 | Tamlık·Teklik·Geçerlik·Doğruluk·Tutarlılık',
        runtimeBehavior: 'Veri merkezi ile yayılımını ölçer ve kalite hatalarını tespit eder.',
        engineeringNote: '18. Akdeniz Oyunları Badminton verisindeki eksik madalyalar doğruluk denetimi örneğidir.',
      },
      {
        item: 'Temizleme, Kodlama & Ölçekleme',
        syntaxOrRule: 'fillna(median) · np.where(IQR) · get_dummies · LabelEncoder · StandardScaler',
        runtimeBehavior: 'Boşlukları doldurur, aykırıları baskılar, metni 0/1 yapar ve özellikleri ortak ölçeğe hizalar.',
        engineeringNote: '6698 sayılı KVKK uyarınca kimlik bilgileri anonimleştirilmelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`pd.concat(..., ignore_index=True)` ile indeks tekrarını önle.',
      'Pandas filtrelerinde `and`/`or` yerine `&` ve `|` kullan.',
      'KVKK gereği kişisel tanımlayıcıları analizden önce çıkar.',
      '`pd.get_dummies(..., dtype=int)` ile sayısal 0/1 sütunları üret.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Senaryosu: Örneklem Varyansı, IQR Baskılama ve Z-Skor Ölçekleme',
    page3RealWorldScenarioBody: [
      'Eksik (`None`) ve aykırı (`95.0`) veri içeren seriyi medyan, `n - 1` örneklem varyansı, IQR sınır baskılama ve standardizasyon adımlarından geçirelim.',
    ],
    page3SecondaryCodeTitle: 'MEB İstatistik, IQR Baskılama ve Standardizasyon Kodu',
    page3SecondaryCode: `import math, numpy as np

sureler = [4.0, 5.0, None, 6.0, 5.0, 95.0]
gecerli = sorted([x for x in sureler if x is not None])
medyan = gecerli[len(gecerli) // 2]
dizi = np.array([medyan if x is None else x for x in sureler], dtype=float)

n, ort = len(dizi), dizi.mean()
orneklem_var = sum((x - ort) ** 2 for x in dizi) / (n - 1)
q1, q3 = np.percentile(dizi, [25, 75])
iqr = q3 - q1
alt, ust = q1 - 1.5 * iqr, q3 + 1.5 * iqr
temiz = np.where(dizi > ust, ust, np.where(dizi < alt, alt, dizi))
z = (temiz - temiz.mean()) / temiz.std(ddof=1)

print(f"Orneklem Var: {orneklem_var:.2f}, Std: {math.sqrt(orneklem_var):.2f}")
print(f"IQR Temiz: {np.round(temiz, 2).tolist()} | Z-ort: {z.mean():.2f}")`,
    page3SecondaryOutput: `Orneklem Var: 1346.00, Std: 36.69
IQR Temiz: [4.0, 5.0, 5.0, 6.0, 5.0, 7.38] | Z-ort: 0.00`,
    page3ThinkAnswerGuide: '`loc[2:4]` bitiş etiketini dahil eder (2, 3, 4); `iloc[2:4]` bitiş indeksini hariç tutar (2, 3).',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: MEB kitabındaki 5 veri kalitesi kriteri nelerdir?',
        answer: 'Tamlık, Teklik, Geçerlik, Doğruluk (18. Akdeniz Oyunları Badminton madalya hatası) ve Tutarlılık.',
      },
      {
        question: 'Soru 2: Örneklem varyansı paydasında neden `n − 1` kullanılır?',
        answer: 'Örneklem ortalaması veriye zaten yakın olduğu için oluşan küçük sapmayı düzeltip yansız kestirim üretmek için Bessel düzeltmesi (`n - 1`) uygulanır.',
      },
    ],
  },
};
