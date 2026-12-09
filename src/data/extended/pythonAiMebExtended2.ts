import type { ExtendedChapterContent } from './types';

export const PYTHON_AI_MEB_EXTENDED_B: Record<string, ExtendedChapterContent> = {
  'python-ch13': {
    page1ExtendedTheory: [
      'MEB *Yapay Zekâ Uygulamaları* (2026 — 345 sayfa) kitabının **Ünite 4, 5 ve 8** bölümleri veri görselleştirme ve Makine Öğrenmesini kapsar. **Ünite 4:** Trakya Üniversitesindeki 1.390 öğrenci araştırması örneğinde olduğu gibi ham tabloları karar vericilere aktarmaya **Veri Hikâyesi Anlatıcılığı** denir (`select_dtypes(include="number").corr()`). **5 temel grafik:** (1) `plt.plot` (Çizgi — zaman serisi; `linestyle`: `-`, `--`, `:`, `-.`, `None`), (2) `plt.hist` (Histogram — dağılım), (3) `sns.boxplot` (Kutu — min, Q1, medyan, Q3, max ve aykırı değerler), (4) `plt.bar` (Sütun), (5) `sns.scatterplot` (Saçılma — `hue`, `alpha`).',
      '**Ünite 5:** Bağımsız değişken (`x`) etkileyen girdidir (`carat`); bağımlı değişken (`y`) tahmin edilen sonuçtur (`price`). Pozitif (`r > 0`) ve negatif (`r < 0`) korelasyon vardır; ancak **Korelasyon ≠ Nedensellik!** Değişken seçerken 5 kriter (konu uyumu, teorik temel, veri uyumu, varyans, dağılım) gözetilir. En Küçük Kareler yöntemiyle Seaborn `diamonds` veri setinde `LinearRegression()` modeli `y = 7756.43x − 2256.36` (`coef_` eğim, `intercept_` kesim) doğrusunu kurar.',
      '**Ünite 8.1–8.2 (Cahit Arf, Pearson r ve Regresyon):** **Ord. Prof. Dr. Cahit Arf**, 1959 Erzurum Konferansında *"Makine Düşünebilir mi ve Nasıl Düşünebilir?"* bildirisiyle Türkiye’de yapay zekâ düşüncesini başlatmıştır. Pearson korelasyonu `r = [N·Σxy − (Σx)(Σy)] / √([N·Σx² − (Σx)²]·[N·Σy² − (Σy)²])`, kitaptaki 4 haftalık Market Kasası Mesafesi örneğinde `r = −0.9795` bulunur. Veri `train_test_split(..., test_size=0.2)` ile %80 eğitim / %20 test ayrılır ve R² hesaplanır. **4 Regresyon Modeli:** Basit Doğrusal Regresyon, Çoklu Doğrusal Regresyon, `DecisionTreeRegressor` (2017 model ve 180.000 km ikinci el araç fiyat ağacı) ve `RandomForestRegressor(n_estimators=100)`.',
      '**Ünite 8.3–8.4 (6 Sınıflandırma, Karmaşıklık Matrisi & K-Means):** **6 Sınıflandırma Modeli:** `LogisticRegression` (olasılık ≥ 0.5), `DecisionTreeClassifier` (futbolcu A takımı seçimi: `Gol > 7`, `Asist > 4`, `Yaş < 20` ve `plot_tree`), `RandomForestClassifier`, `KNeighborsClassifier(n_neighbors=6)` (Öklid mesafesi), `SVC(kernel="linear")` (Marjin’i maksimize eden hiper-düzlem ve Destek Vektörleri) ve `GaussianNB`. Başarı **Karmaşıklık Matrisi** üzerinden `DP, YP, DN, YN` ile ölçülür: Doğruluk `(DP+DN)/Top`, Kesinlik `DP/(DP+YP)`, Duyarlılık `DP/(DP+YN)` ve `F₁ = 2·P·R/(P+R)`. Denetimsiz öğrenmede **K-Means** 5 adımda çalışır (K seç -> merkez ata -> noktaları bağla -> merkez güncelle -> tekrarla); en iyi K **Dirsek Kuralı (Elbow)** ile bulunur. Tavsiye sistemleri (**İçerik Tabanlı** ve **İşbirlikçi Filtreleme**) ile `256³ = 16.7M` renkten `KMeans(n_clusters=16)` ile görüntü sıkıştırma yapılır.',
    ],
    page1ArchitectureNotes: [
      'Aşırı Öğrenme (Overfitting) Kontrolü: %20 test verisi ayrımı modelin eğitim verisini ezberleyip ezberlemediğini ölçer; 100 ağaçlı `RandomForest` varyansı düşürür.',
      'Kesinlik vs Duyarlılık: Spam tespitinde yanlış alarmı (YP) azaltmak için Kesinlik; hastalık taramasında hastayı kaçırmamak (YN=0) için Duyarlılık kritiktir.',
      'KNN Tembel Öğrenme: Eğitimde denklem kurmaz, veriyi saklar ve tahmin anında en yakın K komşuya olan mesafeyi ölçer.',
      'Görüntü Sıkıştırma Kuantizasyonu: `img_np.reshape(-1, 3)` tüm pikselleri RGB matrisine düzleştirir; K-Means her pikseli en yakın 16 küme merkezinden birinin rengiyle değiştirir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Karmaşıklık Matrisi Hesap Örneği (Diyabet): `DP=30, YN=5, DN=55, YP=10` olan 100 test hastasında Doğruluk `%85`, Kesinlik `30/40 = %75`, Duyarlılık `30/35 = %85.7` ve `F₁ = %80.0` elde edilir.',
      'Tavsiye Sistemleri Ayrımı: İçerik Tabanlı Filtreleme ürün özelliklerine (tür, yazar) bakarken; İşbirlikçi Filtreleme benzer zevkli diğer kullanıcıların ortak tercihlerinden öneri çıkarır.',
    ],
    page2ReferenceRows: [
      {
        item: '5 Temel Grafik (Matplotlib & Seaborn)',
        syntaxOrRule: 'plot · hist · boxplot · bar · scatterplot',
        runtimeBehavior: 'Zaman trendi, frekans dağılımı, çeyreklikler, kategori kıyası ve iki değişken ilişkisi çizer.',
        engineeringNote: '`linestyle` parametresi `solid`, `dashed`, `dotted`, `-.` değerlerini alır.',
      },
      {
        item: '4 Regresyon Modeli',
        syntaxOrRule: 'LinearRegression · Çoklu Regresyon · DecisionTreeRegressor · RandomForestRegressor(100)',
        runtimeBehavior: 'Sürekli sayısal tahmin (`price`, `satış`) üretir ve R² skoru ile değerlendirilir.',
        engineeringNote: 'Scikit-Learn girdi matrisi `X`’i daima 2 boyutlu (`.reshape(-1, 1)`) ister.',
      },
      {
        item: '6 Sınıflandırma Modeli',
        syntaxOrRule: 'Logistic · DecisionTree · RandomForest · KNN(n=6) · SVC(linear) · GaussianNB',
        runtimeBehavior: 'Sınıf etiketi atar; ağaç kuralı, yakın komşu, maksimum marjin hiper-düzlem veya Bayes olasılığı kullanır.',
        engineeringNote: '`ConfusionMatrixDisplay.from_estimator()` tüm sınıf tahminlerini görsel tabloya döker.',
      },
      {
        item: 'Karmaşıklık Matrisi Metrikleri',
        syntaxOrRule: 'Acc=(DP+DN)/Top · Prec=DP/(DP+YP) · Rec=DP/(DP+YN) · F1=2*P*R/(P+R)',
        runtimeBehavior: 'Sadece genel doğru oranını değil yanlış pozitif ve yanlış negatif maliyetini de ölçer.',
        engineeringNote: 'Dengesiz sınıflarda Doğruluk tek başına aldatıcıdır; `F₁` skoruna bakılmalıdır.',
      },
      {
        item: 'K-Means Kümeleme, Elbow & Sıkıştırma',
        syntaxOrRule: 'KMeans(n_clusters=16).fit(flatt) · Dirsek Kuralı',
        runtimeBehavior: 'Etiketsiz veriyi K kümeye ayırır; RGB renklerini 16 merkez renge indirger.',
        engineeringNote: 'Tekrarlanabilir merkez başlangıcı için `random_state=42` verilmelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Regresyon modellerine tek boyutlu `Series` yerine `df[["carat"]]` şeklinde 2B matris ver.',
      '`train_test_split` içinde `random_state=42` sabitle ki deney sonuçların değişmesin.',
      'Dengesiz veride `Accuracy` yerine mutlaka `Precision`, `Recall` ve `F₁` kontrol et.',
      'K-Means öncesi büyük ölçek farkı olan sütunları `StandardScaler` ile ölçekle.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Diyabet Karmaşıklık Matrisi (DP, YP, DN, YN) ve F₁ Hesabı',
    page3RealWorldScenarioBody: [
      'MEB Ünite 8’deki Karmaşıklık Matrisi formüllerini çalışan Python koduyla doğruluk, kesinlik, duyarlılık ve F₁ skoruna dönüştürelim.',
    ],
    page3SecondaryCodeTitle: 'Karmaşıklık Matrisi ve 4 Performans Metriği Kodu',
    page3SecondaryCode: `gercek = [1, 1, 0, 1, 0, 0, 1, 0, 1, 0]
tahmin = [1, 0, 0, 1, 1, 0, 1, 0, 1, 0]

dp = sum(1 for g, t in zip(gercek, tahmin) if g == 1 and t == 1)
dn = sum(1 for g, t in zip(gercek, tahmin) if g == 0 and t == 0)
yp = sum(1 for g, t in zip(gercek, tahmin) if g == 0 and t == 1)
yn = sum(1 for g, t in zip(gercek, tahmin) if g == 1 and t == 0)

dogruluk = (dp + dn) / len(gercek)
kesinlik = dp / (dp + yp)
duyarlilik = dp / (dp + yn)
f1 = 2 * kesinlik * duyarlilik / (kesinlik + duyarlilik)

print(f"Matris -> DP:{dp}, YP:{yp}, DN:{dn}, YN:{yn}")
print(f"Dogruluk: %{dogruluk*100:.1f} | Kesinlik: %{kesinlik*100:.1f} | Duyarlilik: %{duyarlilik*100:.1f} | F1: %{f1*100:.1f}")`,
    page3SecondaryOutput: `Matris -> DP:4, YP:1, DN:4, YN:1
Dogruluk: %80.0 | Kesinlik: %80.0 | Duyarlilik: %80.0 | F1: %80.0`,
    page3ThinkAnswerGuide: '%99 sağlıklı, %1 hasta içeren veride herkese sağlıklı diyen model %99 doğruluk alsa da tüm hastaları (`YN`) kaçırır. Duyarlılık ve F₁ skoru bu yanılsamayı anında yakalar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Ord. Prof. Dr. Cahit Arf’ın 1959 Erzurum bildirisi neyi ele almıştır?',
        answer: '"Makine Düşünebilir mi ve Nasıl Düşünebilir?" başlıklı konuşmasında makinelerin mantıksal karar verme, hesaplama ve estetik/özgür irade farkını tartışarak Türkiye’de yapay zekâ düşüncesinin öncülüğünü yapmıştır.',
      },
      {
        question: 'Soru 2: SVM’de "Marjin" ve "Destek Vektörleri" ne anlama gelir?',
        answer: 'Marjin, iki sınıfı ayıran karar sınırının her iki tarafındaki en güvenli boşluk genişliğidir; bu sınır çizgisine en yakın kritik veri noktalarına Destek Vektörleri denir.',
      },
    ],
  },
  'python-ch14': {
    page1ExtendedTheory: [
      'MEB *Yapay Zekâ Uygulamaları* kitabının **Ünite 9** bölümü (Sayfa 278–335) yapay zekâyı oyun geliştirme ve sohbet robotlarında uygular. Tarihçede Alan Turing’in kâğıt üzerinde yazdığı satranç algoritması, 1952 **OXO (Tic-Tac-Toe)** oyunu ve Nolan Bushnell (1971 Computer Space / Atari) anlatılır. Oyuncu tarafından yönetilmeyen karakterlere **NPC (Non-Player Character)** denir.',
      '**Sonlu Durum Makinesi (FSM):** NPC davranışını yöneten 3 bileşenli modeldir: **Durum (State)** (Devriye, Takip, Saldırı, Kaçış), **Geçiş (Transition)** (koşul: oyuncu 10m yaklaştı) ve **Eylem (Action)**. Sıra tabanlı **Tic-Tac-Toe** oyununda (3 yatay, 3 dikey, 2 çapraz = 8 kazanma hattı) özyinelemeli **Minimaks (Minimax)** algoritması tüm hamle ağacını tarar: AI sırasındayken `+1` hedefleyen `max`, rakip sırasındayken `-1` hedefleyen `min` dalını seçer; her deneme sonrası `board[r][c] = " "` ile geri sarar (**backtracking**). Sonucu etkilemeyen dalları kesen **Alfa-Beta Budama** arama hızını katbekat artırır.',
      '**NLP, 1950 Alan Turing Testi ("Taklitçilik Oyunu") ve 4 Sohbet Robotu Mimarisi:** Sorgulayıcı yazılı iletişimle insanı ve makineyi ayırt edemezse makine Turing Testini geçer. Kitaptaki 4 bot mimarisi: (1) **Kural Tabanlı Bot:** `datetime` + Python 3.10+ `match-case` ile günün restoran menüsünü döner. (2) **Örüntü Eşleştirme Botu:** Uçuş rezervasyonu ve bilgisayar arıza tespit ağacında hızlı ve tutarlıdır; ancak Tablo 9.1’de vurgulandığı üzere tanımlı kalıp dışındaki serbest cümleleri anlayamaz.',
      '(3) **Kullanıcı Duygu Analizi (Sentiment Analysis):** `kelimeler.txt` sözlüğündeki Pozitif (`+1`), Negatif (`-1`), Nötr (`0`) puanları toplayarak cümlenin duygusal tonunu çıkarır. (4) **Yapay Zekâ Tabanlı Bot (`ChatterBot`):** `ChatBot("OtelAsistani")`, `ListTrainer` ve `sohbet.json` diyalog verisiyle eğitilerek yeni sorulara benzerlik eşleşmesiyle yanıt verir.',
    ],
    page1ArchitectureNotes: [
      'FSM vs Minimaks: Anlık aksiyon oyunlarında hızlı tepki için FSM; sıra tabanlı strateji oyunlarında gelecek planlaması için Minimaks + Alfa-Beta Budama kullanılır.',
      'Backtracking Geri Temizliği: `minimax` aynı tahta listesi üzerinde deneme yaptığı için alt çağrı dönünce `board[r][c] = " "` temizliği unutulursa hayali taşlar tahtayı bozar.',
      'Python 3.10+ `match-case`: `break;` gerektirmez; varsayılan durum `case _:` ile yazılır.',
      'Duygu Sözlüğü Sınırı: Basit `+1/-1` toplama `"hiç kötü değil"` gibi olumsuzlama cümlelerinde bağlamı kaçırabilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Minimaks Arama Alanı: 3×3 Tic-Tac-Toe tahtasında 9! = 362.880 olasılık vardır; Alfa-Beta Budama sonucu kesinleşen dalları erken keserek aynı en iyi hamleyi çok daha az düğümle bulur.',
      'Tablo 9.1 Bot Karşılaştırması: Kural ve Örüntü botları belirli senaryolarda (uçuş/arıza) yüksek kontrol sunar ama serbest sohbete kapalıdır; Duygu Analizi ve `ChatterBot` esnek metinleri işler.',
    ],
    page2ReferenceRows: [
      {
        item: 'Sonlu Durum Makinesi (FSM)',
        syntaxOrRule: 'Durum (State) · Geçiş (Transition) · Eylem (Action)',
        runtimeBehavior: 'NPC karakterinin dış olaylara göre belirli durumlar arasında kural tabanlı geçiş yapmasını sağlar.',
        engineeringNote: 'Durum sayısı çoğaldığında durum geçiş tablosuyla dokümante edilmelidir.',
      },
      {
        item: 'Minimaks + Alfa-Beta Budama',
        syntaxOrRule: 'minimax(b, depth, is_max) -> +1 / -1 / 0 · board[r][c] = " "',
        runtimeBehavior: 'AI için en iyi, rakip için en kötü varsayımıyla yenilmez strateji seçer; budama gereksiz dalları atlar.',
        engineeringNote: 'Her deneme taşının özyineleme dönüşünde geri silinmesi zorunludur.',
      },
      {
        item: 'Kural (match-case) & Örüntü Botu',
        syntaxOrRule: 'match gun: case "Monday": ... case _: ... | Karar Ağacı',
        runtimeBehavior: 'Sabit kurallar ve arıza tespit ağaçlarıyla öngörülebilir yanıt üretir.',
        engineeringNote: 'Tablo 9.1’e göre kapsam dışı karmaşık cümlelerde başarısız olur.',
      },
      {
        item: 'Duygu Analizi & ChatterBot (JSON Corpus)',
        syntaxOrRule: 'kelimeler.txt (+1/-1/0) · ChatBot + ListTrainer + sohbet.json',
        runtimeBehavior: 'Kelime puan toplamıyla duygu çıkarır; JSON diyalog veri kümesinden öğrenerek yanıt seçer.',
        engineeringNote: 'JSON ve metin dosyalarını açarken Türkçe karakterler için `encoding="utf-8"` kullan.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`minimax` taban koşulunu (`kazandi` veya `berabere`) en başa koy; yoksa sonsuz özyineleme hatası alırsın.',
      '`match-case` yalnızca Python 3.10+ sürümlerinde çalışır.',
      'Duygu analizinde `"harika!"` gibi noktalama işaretlerini `.translate()` / `.strip()` ile temizle.',
      '`kelimeler.txt` ve `sohbet.json` okurken `encoding="utf-8"` belirt.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Duygu Analizi + match-case + FSM Birleşik Otel Asistanı',
    page3RealWorldScenarioBody: [
      'Gelen mesajın duygu puanını hesaplayıp negatifse FSM durumunu `"OncelikliDestek"` moduna geçiren, program/menü sorulduğunda ise `match-case` ile yanıt üreten botu inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Duygu Analizi, match-case ve FSM Otel Asistanı Kodu',
    page3SecondaryCode: `import string

sozluk = {"harika": 1, "temiz": 1, "tesekkur": 1, "kotu": -1, "bozuk": -1, "yavas": -1}

def duygu_analizi(mesaj: str) -> tuple[str, int]:
    temiz = mesaj.lower().translate(str.maketrans("", "", string.punctuation))
    puan = sum(sozluk.get(k, 0) for k in temiz.split())
    etiket = "Pozitif" if puan > 0 else ("Negatif" if puan < 0 else "Notr")
    return etiket, puan

def gun_programi(gun_ing: str) -> str:
    match gun_ing:
        case "Monday": return "Pazartesi: Hos Geldiniz Kahvaltisi"
        case "Friday": return "Cuma: Canli Akustik Dinleti"
        case _:        return "Standart Otel Programi Aktif"

def asistan_yanitla(mesaj: str, gun: str) -> str:
    duygu, puan = duygu_analizi(mesaj)
    durum = "OncelikliDestek" if duygu == "Negatif" else "StandartSohbet"
    if "program" in mesaj.lower() or "menu" in mesaj.lower():
        return f"[{durum} | {duygu}({puan})] {gun_programi(gun)}"
    return f"[{durum} | {duygu}({puan})] Talebiniz isleme alindi."

print(asistan_yanitla("Oda harika ve cok temiz, tesekkur!", "Friday"))
print(asistan_yanitla("Klima bozuk, internet cok yavas ve kotu!", "Monday"))
print(asistan_yanitla("Bugunku program nedir?", "Friday"))`,
    page3SecondaryOutput: `[StandartSohbet | Pozitif(3)] Talebiniz isleme alindi.
[OncelikliDestek | Negatif(-3)] Talebiniz isleme alindi.
[StandartSohbet | Notr(0)] Cuma: Canli Akustik Dinleti`,
    page3ThinkAnswerGuide: 'Minimaks fonksiyonu tahtayı kopyalamadan aynı liste üzerinde test yaptığı için, alt çağrıdan döndüğünde `board[r][c] = " "` ile taşı geri almazsa diğer dallar dolu tahta üzerinden yanlış skor hesaplar.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Sonlu Durum Makinesinin (FSM) 3 bileşenini açıklayın.',
        answer: 'Durum (State — karakterin mevcut modu), Geçiş (Transition — durumu değiştiren olay/koşul) ve Eylem (Action — mevcut durumda yapılan davranış).',
      },
      {
        question: 'Soru 2: Alan Turing Testi (1950) nedir?',
        answer: 'Sorgulayıcının yazılı sohbet üzerinden muhatabının insan mı makine mi olduğunu ayırt edememesi durumunda makinenin düşünebilir/akıllı iletişim kurabilir sayıldığı testtir.',
      },
    ],
  },
};
