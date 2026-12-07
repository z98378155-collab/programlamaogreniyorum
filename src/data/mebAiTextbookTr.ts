/**
 * T.C. Millî Eğitim Bakanlığı Ortaöğretim Bilişim Teknolojileri ve Yazılım Ders Kitabı:
 * YAPAY ZEKÂ UYGULAMALARI (2026 — 345 Sayfa, 9 Ünite + Sözlük + Kaynakça)
 * Yazarlar: Aşkın Okkalı, Emel Okkalı, Meltem Omak, Onur Altuntaş | Editör: Dr. Sibel Cansu
 * ISBN: 978-975-11-9133-5 | MEB Yayınları No: 10158 | Ders Kitapları Dizisi No: 2191
 *
 * & Öğr. Gör. Ali Çetinkaya (MSc.) — Python Programlama Dili Rehberi (2025)
 * https://github.com/acetinkaya/Python-Programlama-Rehberi
 */

export function buildPythonCetinkayaGuideContent(): string {
  return `## 0. Rehber Kimliği, Hedef Kitle ve 6 Ders Videosu (Öğr. Gör. Ali Çetinkaya, MSc. — 2025)
- Kaynak Depo: Python Programlama Dili Rehberi — https://github.com/acetinkaya/Python-Programlama-Rehberi
- Yazar ve Güncelleme Yapan: Öğr. Gör. Ali Çetinkaya (MSc.) — 2025
- Hedef Kitle:
  1. Python diline yeni başlayan öğrenciler,
  2. Python programlama dilini temel konulardan ileri düzey uygulamalara kadar adım adım öğrenmek isteyen herkes,
  3. Gömülü sistem uygulamalarında algoritma geliştirmeye ve programlamaya ilgi duyan tüm geliştiriciler.
- Ders Video İçerikleri (YouTube):
  1. Python Programlama Dili Konu Anlatımı - 1 (Giriş, Değişkenler ve Veri Tipleri, Operatörler): https://youtu.be/i2QxxYTaaxs
  2. Python Programlama Dili Konu Anlatımı - 2 (Kontrol Yapıları if/else/elif, Döngüler for/while, Fonksiyonlar, Listeler ve Kütüphaneler): https://youtu.be/hHtVqEu7UZY
  3. Python Programlama Dili Konu Anlatımı - 3 (Google Colab Üzerinde Python Uygulamaları): https://youtu.be/3RhAOU-VRXs
  4. Python Programlama Dili Konu Anlatımı - 4 (Google Colab Üzerinde Python Uygulamaları): https://youtu.be/cs44Z0Nnc78
  5. Python Programlama Dili Konu Anlatımı - 5 (Google Colab Üzerinde Python Uygulamaları): https://youtu.be/CF2vbL4d9sM
  6. Python Programlama Dili Soru Çözüm Videosu: https://youtu.be/Eyzd5ItzZI0

## 1. Python Programlama Diline Genel Bakış ve Temel Sözdizimi
- Python Nedir?: Yüksek seviyeli, okunabilirliği yüksek, çok amaçlı ve yorumlanabilir (interpreted) bir programlama dilidir. Dinamik yapısı ve geniş kütüphane desteği ile veri analitiği, yapay zekâ, web geliştirme ve otomasyon gibi birçok alanda kullanılır.
- Python Nerelerde Kullanılır?: Bilgisayarda Programlama, Algoritma & Veri Yapıları, Yapay zekâ ve makine öğrenimi, veri analizi, web uygulamaları (Django, Flask), otomasyon scriptleri, gömülü sistemler (MicroPython), bilimsel hesaplamalar ve oyun geliştirme.
- İlk Python Programı, Yorum Satırları ve Veri Tipleri (int, float, str, bool):
  print("Merhaba Hayat")
  # Tek satırlık yorum
  """
  Çok satırlı yorum bloğu
  """
  yas = 25                  # int (tam sayı)
  sicaklik = 36.5           # float (ondalıklı sayı)
  harf = 'A'                # string || str (tek karakter de str türündedir)
  isim = "Ali"              # string || str (metin ifadesi)
  degisken = True           # bool değişken türü True || False

## 2. Operatörler, Kontrol Yapıları (if/else), Döngüler (for/while), Fonksiyonlar ve Listeler
- Aritmetik, Karşılaştırma ve Mantıksal Operatörler:
  toplam = 5 + 3         # 8
  carpim = 4 * 2         # 8
  a, b = 10, 10
  if a == b:
      print("Eşittir")
  if a > 0 and b > 0:
      print("Pozitif sayılar")
  not1, not2 = 45, 60
  if not1 >= 50 or not2 >= 50:
      print("Ders geçildi.")
  aktif = False
  if not aktif:
      print("Kullanıcı pasif.")
- Koşullu İfadeler, Döngüler, Fonksiyonlar ve Tek/Çok Boyutlu Listeler:
  yas, puan = 20, 85
  if yas >= 18 and puan >= 80:
      print("Sınava girmeye uygunsunuz.")
  else:
      print("Şartları sağlamıyorsunuz.")

  for i in range(5):
      print(i)

  i = 0
  while i < 5:
      print(i)
      i += 1

  def topla(a, b):
      return a + b
  print(topla(5, 3))

  sayilar = [1, 2, 3, 4, 5]
  print(sayilar[2])  # 3
  matris = [[1, 2, 3], [4, 5, 6]]
  print(matris[1][2])  # 6

## 3. Python Programlama Dili Kütüphaneleri (Genel ve Özel Amaçlı)
### A) 7.1 Genel Amaçlı Kullanılan Kütüphaneler
- time (Tarih & Zaman): time(), localtime(), strftime(), sleep() — Unix zaman damgası, yerel zaman ve bekleme fonksiyonu sağlar.
- sys (Sistem İşlemleri): argv, exit(), getsizeof() — Komut satırı argümanları, çıkış ve bellek boyutu işlemleri.
- os (İşletim Sistemi): mkdir(), remove(), system(), getcwd() — Dosya/dizin işlemleri ve işletim sistemi komutu çalıştırma.
- math (Matematik): sqrt(), pow(), sin(), log(), ceil() — Karekök, üstel, logaritmik ve trigonometrik işlemler.
- random (Rastgele Sayılar): random(), randint(), choice(), shuffle() — Rastgele sayı, liste seçimi ve karıştırma üretimi.
- builtins (Yerleşik Fonksiyonlar): len(), type(), input(), print() — Python’ın varsayılan yerleşik işlevleri.

### B) 7.2 Özel Amaçlı Kütüphaneler
- string (Metinsel İfadeler): ascii_letters, digits, punctuation — Hazır karakter kümeleri sağlar.
- re (Düzenli İfadeler / Regex): match(), search(), findall(), sub() — Metin arama, eşleştirme ve değiştirme işlemleri.
- assert (Hata Ayıklama): assert — Koşul doğru değilse AssertionError fırlatır (C’deki assert.h gibi).
- locale (Yerelleştirme): setlocale(), localeconv() — Sayı formatı, para birimi biçimi gibi yerel ayarları yönetir.
- errno (Hata Kodları): errno, strerror() (os.strerror üzerinden) — Sistem hata kodlarının metinsel yorumlanması.

## 4. Python’da try-except Yapısı ve 12 Temel Hata Türü Tablosu
- ValueError: Uygun olmayan veri tipiyle işlem yapılmaya çalışıldığında oluşur -> int("merhaba")
- TypeError: Yanlış türdeki verilerle işlem yapılırsa oluşur -> "Ali" + 5
- ZeroDivisionError: Sayı sıfıra bölünmeye çalışıldığında oluşur -> 10 / 0
- IndexError: Listede olmayan bir indekse erişildiğinde oluşur -> [1, 2, 3][5]
- KeyError: Sözlükte olmayan bir anahtara erişildiğinde oluşur -> {"ad": "Ali"}["soyad"]
- NameError: Tanımlanmamış bir değişkene erişilmeye çalışıldığında oluşur -> print(x) (x tanımlı değilse)
- AttributeError: Nesne üzerinde tanımlı olmayan bir fonksiyon/metoda erişilirse oluşur -> "Ali".append("x")
- FileNotFoundError: Açılmak istenen dosya bulunamazsa oluşur -> open("yok.txt")
- ImportError: Var olmayan veya yüklenemeyen bir modül çağrıldığında oluşur -> import yok_modul
- IndentationError: Kod bloğu girintileme kurallarına uymazsa oluşur -> if True:\\nprint("merhaba")
- SyntaxError: Yazım hatası varsa oluşur -> for i in range(5) (iki nokta eksik)
- Exception: Tüm hata türlerinin üst sınıfıdır (genel hata yakalamada kullanılır) -> except Exception as e:

## 5. Uygulamalı Python Programlama Örnekleri (9.1 – 9.10 Tam Kodlar)
### 9.1 Kullanıcı Girdisinin Doğruluğunu Kontrol Etme & 9.2 Negatif/Pozitif/Sıfır Bulma & 9.3 Tek/Çift Bulma
  try:
      sayi = int(input("Bir sayı girin: "))
      print("Girilen sayı:", sayi)
      if sayi < 0:
          print(sayi, "Negatif Sayıdır.")
      elif sayi > 0:
          print(sayi, "Pozitif Sayıdır.")
      else:
          print("Girilen Sayı 0'dır...")
      if sayi % 2 == 0:
          print(sayi, "çift sayıdır.")
      else:
          print(sayi, "tek sayıdır.")
  except ValueError:
      print("Geçersiz giriş! Lütfen bir tamsayı giriniz.")

### 9.4 – 9.7 Kullanıcıdan 6 Sayı Alma, Eksik/Fazla Adet Kontrolü, Ortalama ve Tek-Çift Sayacı
  sayilar = []
  istenen_adet = 6
  tek_sayac = 0
  cift_sayac = 0
  for i in range(istenen_adet):
      try:
          sayi = int(input(str(i + 1) + ". sayı: "))
          sayilar.append(sayi)
          if sayi % 2 == 0:
              cift_sayac += 1
          else:
              tek_sayac += 1
      except ValueError:
          print("Geçersiz giriş! Lütfen tamsayı giriniz.")

  sayi_adeti = len(sayilar)
  if istenen_adet > sayi_adeti:
      print("Eksik Sayı Girdiniz")
  elif istenen_adet < sayi_adeti:
      print("Fazla Sayı Girdiniz")
  elif istenen_adet == sayi_adeti:
      print("Girilen Sayı İstenen Sayı Adeti Kadardır")
  if len(sayilar) > 0:
      ortalama = sum(sayilar) / len(sayilar)
      print("Ortalama:", ortalama, "| Tek:", tek_sayac, "| Çift:", cift_sayac)

### 9.8 Bubble Sort (Kabarcık Sıralama) ile Küçükten Büyüğe Sıralama
  for i in range(len(sayilar)):
      for j in range(len(sayilar) - 1):
          if sayilar[j] > sayilar[j + 1]:
              sayilar[j], sayilar[j + 1] = sayilar[j + 1], sayilar[j]
  print("Sıralanmış sayılar (küçükten büyüğe):", sayilar)

### 9.9 random Kütüphanesi ile Rastgele Sayı Tahmin Etme Oyunu
  import random
  hedef_sayi = random.randint(1, 10)
  tahmin = 0
  deneme_sayisi = 0
  while tahmin != hedef_sayi:
      try:
          tahmin = int(input("Tahmininizi giriniz: "))
          deneme_sayisi += 1
          if tahmin < hedef_sayi:
              print("Daha büyük bir sayı girin.")
          elif tahmin > hedef_sayi:
              print("Daha küçük bir sayı girin.")
          else:
              print("Tebrikler!", deneme_sayisi, "denemede doğru tahmin ettiniz.")
      except ValueError:
          print("Lütfen geçerli bir tamsayı girin.")

### 9.10 Skor Takipli Taş-Kağıt-Makas Oyunu
  import random
  secenekler = ["taş", "kağıt", "makas"]
  kullanici_skor = 0
  bilgisayar_skor = 0
  while True:
      oyuncu_secimi = input("Taş, Kağıt veya Makas seçin: ").lower()
      if oyuncu_secimi in ["çık", "q"]:
          print("Oyun sonlandırıldı.")
          break
      if oyuncu_secimi not in secenekler:
          print("Geçersiz seçim! Lütfen taş, kağıt ya da makas girin.")
          continue
      bilgisayar_secimi = random.choice(secenekler)
      if oyuncu_secimi == bilgisayar_secimi:
          print("Berabere!")
      elif ((oyuncu_secimi == "taş" and bilgisayar_secimi == "makas") or
            (oyuncu_secimi == "kağıt" and bilgisayar_secimi == "taş") or
            (oyuncu_secimi == "makas" and bilgisayar_secimi == "kağıt")):
          kullanici_skor += 1
      else:
          bilgisayar_skor += 1

## 6. Kaynak Kitaplar ve Akademik Atıf Formatları (IEEE & APA)
- Kaynak Kitap 1: Eftâl Şehirli, Muhammed Kâmil Turan, Python ile Soru Çözüm Kitabı, Nobel Akademik Yayıncılık, Ankara, 2023.
- Kaynak Kitap 2: Prof. Dr. Özlem Türkşen, Optimizasyon Yöntemleri ve Matlab, Python, R Uygulamaları, Nobel Akademik Yayıncılık, 2023.
- IEEE Atıf: A. Cetinkaya, "Python Programlama Dili Rehberi" GitHub, [Online]. Erişim Linki: https://github.com/acetinkaya/Python-Programlama-Rehberi
- APA Atıf: Cetinkaya, A. (2025). Python Programlama Dili Rehberi [GitHub Deposu]. GitHub. Erişim Linki: https://github.com/acetinkaya/Python-Programlama-Rehberi`;
}

export function buildMebAiPart1DataScienceNumpyPandasStatsContent(): string {
  return `## 0. MEB Ders Kitabı Künyesi ve Müfredat Yapısı (345 Sayfa · 9 Ünite)
- Kitap Adı: T.C. Millî Eğitim Bakanlığı Ortaöğretim Bilişim Teknolojileri ve Yazılım Ders Kitabı — Yapay Zekâ Uygulamaları (Devlet Kitapları, 2026).
- Yazarlar: Aşkın Okkalı, Emel Okkalı, Meltem Omak, Onur Altuntaş | Editör: Dr. Sibel Cansu | Dil Uzmanı: Elif Özer | Program Geliştirme Uzmanı: Serra Çam | Ölçme ve Değerlendirme Uzmanı: Dr. Burcu Ak소y.
- Yayın Bilgisi: ISBN 978-975-11-9133-5 | MEB Yayınları No: 10158 | Ders Kitapları Dizisi No: 2191.

## 1. ÜNİTE 1 — Veri Biliminin Temel Kavramları (Sayfa 14–77)
### 1.1 Veri Bilimi, Büyük Veri, 4 Soru Tipi ve Veri Döngüsü
- Büyük Veri ve Veri Bilimi: İnternet, sensörler, sosyal medya ve e-ticaret üzerinden saniyeler içinde üretilen yapılandırılmış ve yapılandırılmamış veri yığınlarına Büyük Veri (Big Data) denir. Veri bilimi; veriden anlamlı bilgi ve örüntü çıkarmak için **Matematik/İstatistik**, **Bilgisayar Bilimi** ve **Alan Bilgisi (Domain Expertise)** bileşenlerini birleştirir.
- Veri Biliminde 4 Temel Soru Tipi:
  1. İstatistiksel veya Hesaplama Soru Tipleri: "10. sınıf öğrencilerinin günlük ortalama sosyal medya kullanım süresi kaç saattir?"
  2. Arama Soru Tipleri: "Sosyal medyada günde 4 saatten fazla vakit geçiren öğrenciler kimlerdir?"
  3. İlişkisel Soru Tipleri: "Öğrencilerin sosyal medyada geçirdikleri süre ile akademik başarıları arasında bir ilişki var mıdır?"
  4. Sınır Soru Tipleri: "Sosyal medya kullanım süresi hangi saatten sonra ders başarısını olumsuz etkilemektedir?"
- Veri Bilimcinin 5 Temel Görevi:
  1. Veri Kümesi (Dataset) oluşturma ve temizleme (Örnek: 15 öğrencilik sosyal medya veri kümesi — İlgi Alanı, Süre, Cinsiyet, Anne Eğitim Durumu AED, Baba Eğitim Durumu BED),
  2. Veri Deseni (Pattern) keşfetme,
  3. İstatistiksel özet çıkarma,
  4. Görselleştirme (Örnek: TÜİK 2010–2020 müze ve ören yeri ziyaretçi sayıları analizi),
  5. Tahmin (Prediction) modelleri kurma.
- Keşifçi Veri Analizi (EDA — Exploratory Data Analysis): Veriyi modellemeden önce özet istatistikler ve grafiklerle tanıma, eksik/aykırı değerleri ve dağılımları keşfetme sürecidir.
- Veri Döngüsü (4 Aşama):
  1. Araştırma Sorusu Sorma -> 2. Veri Toplama ve Düzenleme -> 3. Veri Analizi -> 4. Çıkarım (Örnek: TÜİK 2022 Hanehalkı Bilişim Teknolojileri Araştırmasında 25–34 yaş erkek internet kullanımı %86,9 iken kadın internet kullanımı %78,6 olup aradaki fark %8,3 olarak hesaplanmıştır).

### 1.2 Veri Türleri: Nicel (Sayısal) ve Nitel (Kategorik) Veri
- Nicel Veri: Sayılarla ölçülebilen, üzerinde aritmetik işlem yapılabilen verilerdir (ör. hava sıcaklığı 17.4°C, boy uzunluğu, kullanım süresi, ziyaretçi sıklığı).
- Nitel Veri: Kategorileri, nitelikleri veya derecelendirmeleri ifade eden verilerdir (ör. başarı durumu: İyi / Orta / Zayıf; saç rengi; ilgi alanı: Spor / Müzik / Teknoloji).

### 1.3 Veri Etiği ve Veri Mahremiyeti
- Dijital Veri ve Dijital Ayak İzi: İnternet üzerinde yapılan her arama, konum paylaşımı, beğeni ve alışverişin bıraktığı izdir.
- Vaka Analizi (70 Bin Kullanıcılı E-Ticaret Veri Açığı): Bir e-ticaret sitesindeki güvenlik açığı nedeniyle 70 bin kullanıcının kişisel verilerinin sızması; açık rıza, aydınlatma metni, kullanıcı sözleşmeleri, şifreleme ve veri minimizasyonu ilkelerinin zorunluluğunu gösterir.

### 1.4 Öğrenme ve Çalışma Ortamının Kurulumu (Anaconda, DataSpell, Jupyter)
- Anaconda Navigator Kurulumu: Uygulama-2022.10-x86_64.exe kurulum sihirbazıyla Python, NumPy, Pandas, Matplotlib, Seaborn ve Scikit-Learn paketleri tek pakette kurulur.
- Çalışma Ortamları: JupyterLab, Jupyter Notebook (.ipynb hücre tabanlı etkileşimli çalışma defteri) ve JetBrains DataSpell IDE.

### 1.5 Veri Keşfinde Python Dili Temelleri
- Operatörler: Mantıksal operatörler (not, and, or), karşılaştırma operatörleri (==, !=, <, >, <=, >=).
- İç İçe Listeler ve Erişim:
  ogrenci = ["Zehra", 16, "Bilişim", [90, 95, 100]]
  print(ogrenci[3][2])  # 100 (iç listedeki 3. eleman)
  print(type(ogrenci), min(ogrenci[3]), max(ogrenci[3]))

### 1.6 NumPy Kütüphanesi ve Dizi İşlemleri (import numpy as np)
- Dizi Oluşturma Fonksiyonları:
  import numpy as np
  a = np.array([1, 2, 3, 4])                      # 1 boyutlu vektör
  b = np.array([[1, 2, 3, 4], [5, 6, 7, 8]])      # 2 boyutlu matris
  sifirlar = np.zeros((3, 4))                     # 0'lardan oluşan 3x4 matris
  birler = np.ones((2, 3), dtype=int)             # 1'lerden oluşan 2x3 matris
  sabit = np.full((3, 3), 7)                      # Tüm elemanları 7 olan 3x3 matris
  ardisik = np.arange(0, 20, 3)                   # 0'dan 20'ye 3'er artan dizi
  esit_aralik = np.linspace(0, 10, 5)             # 0 ile 10 arasında eşit aralıklı 5 sayı
  rastgele01 = np.random.random((4, 2))           # [0, 1) aralığında 4x2 matris
  rastgele_tam = np.random.randint(1, 20, (3, 4)) # [1, 20) aralığında rastgele tam sayılar
  normal_dagilim = np.random.normal(10, 2, (2, 4))# Ortalaması 10, std sapması 2 olan normal dağılım
- Biçim, Boyut, Birleştirme, Bölme, Sıralama ve Aritmetik:
  - Özellikler: b.ndim (boyut sayısı), b.shape (satır, sütun), b.size (toplam eleman), b.dtype (veri tipi), b.reshape(4, 2) (yeniden boyutlandırma).
  - İndeksleme: a[0] (ilk eleman), a[-2] (sondan ikinci), b[1, 3] (2. satır 4. sütun = 8).
  - Birleştirme: np.concatenate([f, f], axis=0) (alt alta satır bazlı), axis=1 (yan yana sütun bazlı).
  - Bölme: np.split(g, [3, 6]), np.vsplit(h, [2]) (dikey bölme), np.hsplit(h, [2]) (yatay bölme).
  - Sıralama: np.sort(i) (küçükten büyüğe), np.sort(i)[::-1] (büyükten küçüğe), np.sort(j, axis=0) (sütun bazlı), axis=1 (satır bazlı).
  - Aritmetik: np.add(a, 5), np.subtract(a, 2), np.multiply(a, 3), np.divide(a, 2).

### 1.7 Pandas Kütüphanesi ve Veri Çerçevesi İşlemleri (import pandas as pd)
- DataFrame Oluşturma ve Keşif Metotları:
  import pandas as pd
  df = pd.DataFrame({
      "Yer": ["Ankara", "İstanbul", "İzmir", "Bursa", "Antalya"],
      "Ay": ["Ocak", "Ocak", "Şubat", "Şubat", "Mart"],
      "Yaş": [28, 34, 25, 41, 30],
      "Sıcaklık": [4.2, 8.5, 11.0, 7.1, 15.3]
  })
  df.head(3)       # İlk 3 satır
  df.tail(2)       # Son 2 satır
  df.columns       # Sütun isimleri
  df.axes          # Satır ve sütun eksen bilgileri
  df.values        # NumPy dizisi olarak değerler
  df.dtypes        # Sütun veri tipleri
  df.info()        # Bellek kullanımı, boş olmayan kayıt sayısı ve tipler
  df.describe()    # Sayısal özet: count, mean, std, min, 25%, 50%, 75%, max
- Seçim, Filtreleme, İndeksleme ve loc / iloc:
  df[["Yer", "Ay"]]                                # Çoklu sütun seçimi
  df[(df["Yaş"] > 26) & (df["Sıcaklık"] < 12)]     # VE (&) ile koşullu filtreleme
  df.query("Yaş > 30")                             # Sorgu ifadesiyle filtreleme
  df[df["Yaş"].between(26, 36)]                    # Aralık filtreleme
  df[df["Yer"].isin(["Ankara", "İzmir"])]          # Liste eşleşmesi
  df.set_index("Yer", inplace=True)                # "Yer" sütununu indeks yapma
  df.reset_index(inplace=True)                     # İndeksi sıfırlama
  df.loc[1:3, "Yer":"Yaş"]                         # Etiket tabanlı (3. satır DAHİL)
  df.iloc[1:3, 0:2]                                # Tam sayı indeks tabanlı (3. satır HARİÇ)

## 2. ÜNİTE 2 — Temel İstatistik (Sayfa 78–91)
### 2.1 Merkezî Eğilim Ölçüleri (Ortalama, Mod, Medyan)
- Pandas Serisi (pd.Series): Tek boyutlu etiketli veri yapısıdır.
- Aritmetik Ortalama (mean): Tüm değerlerin toplamının eleman sayısına bölümüdür -> D.mean()
- Mod / Tepe Değer (mode): Veri kümesinde en sık tekrar eden değerdir -> D.mode()
- Medyan / Ortanca (median): Küçükten büyüğe sıralanmış verinin tam ortasındaki değerdir (eleman sayısı çift ise ortadaki iki değerin ortalamasıdır; aşırı uç değerlerden etkilenmez) -> D.median()

### 2.2 Merkezî Yayılım Ölçüleri (Varyans, Standart Sapma, Açıklık, Çeyrekler Açıklığı)
- Örneklem Varyansı ($S^2$): Değerlerin ortalamadan farklarının kareleri toplamının $(n - 1)$'e bölümüdür:
  $$S^2 = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n - 1}$$
  (Popülasyon varyansında $n$'e bölünür; Pandas \`D.var()\` varsayılan olarak $n - 1$ örneklem varyansı hesaplar).
- Standart Sapma ($S$): Varyansın kareköküdür -> \`D.std()\`
- Açıklık (Range): En büyük değer ile en küçük değer arasındaki farktır -> \`D.max() - D.min()\`
- Çeyreklikler ve Çeyrekler Arası Açıklık (IQR — Interquartile Range):
  - İlk Çeyreklik ($Q_1$, %25): \`q1 = D.quantile(0.25)\`
  - Üçüncü Çeyreklik ($Q_3$, %75): \`q3 = D.quantile(0.75)\`
  - Çeyrekler Açıklığı ($IQR$): \`iqr = q3 - q1\`

## 3. ÜNİTE 3 — Değişim ve Veri (Sayfa 92–117)
### 3.1 Toplumsal Değişim, Sosyal Sektörde Veri ve 6698 Sayılı KVKK
- Klasik Yöntemler vs Veri Bilimi Yöntemleri: Klasik yöntemler sınırlı örneklem ve yavaş anketlere dayanırken, veri bilimi yöntemleri anlık büyük veri akışları üzerinde tahminleyici ve önleyici modeller kurar (sağlık, eğitim, afet yönetimi, ulaşım).
- 6698 Sayılı Kişisel Verilerin Korunması Kanunu (KVKK): Kişisel verilerin açık rıza olmadan işlenmesini yasaklar; anonimleştirme ve veri güvenliği yükümlülükleri getirir.

### 3.2 Veri İçe Aktarma, Seaborn Hazır Veri Setleri ve Satır/Sütun Silme
  import pandas as pd
  import seaborn as sns
  df_meslek = pd.read_csv("meslek.csv")
  iris = sns.load_dataset("iris")
  df_meslek.drop(1, axis=0)                              # İndeksi 1 olan satırı siler
  df_meslek.drop("Stok Miktarı", axis=1, inplace=True)   # Sütunu kalıcı olarak siler

### 3.3 İndeksleme ve Dilimleme (TÜBİTAK 2020 Yapay Zekâ Destek Verisi Uygulaması)
  data.loc[2:4, :]                                       # 2, 3 ve 4. satırların tüm sütunları
  data.loc[:3]                                           # Baştan 3. satıra kadar (3 dahil)
  data.loc[:, "Kullanım Alanı":"Toplam Proje Bütçesi TL"]# İki sütun etiketi arasındaki tüm sütunlar
  data.iloc[2:5, 0:3]                                    # 2, 3, 4. satırlar ve 0, 1, 2. sütunlar

### 3.4 Veri Çerçevelerini Birleştirme (pd.concat ve pd.merge)
  # Alt alta (axis=0) veya yan yana (axis=1) ekleme:
  birlesik = pd.concat([sayilar1, sayilar2], axis=0, ignore_index=True)
  # Ortak anahtar sütunu ("Anahtar") üzerinden SQL JOIN benzeri birleştirme:
  ortak = pd.merge(tablo1, tablo2, on="Anahtar")`;
}

export function buildMebAiPart2VisualizationRegressionManipulationContent(): string {
  return `## 1. ÜNİTE 4 — Veri Görselleştirme ve Veri Hikâyesi Anlatıcılığı (Sayfa 118–149)
### 4.1 Veri Hikâyesi Anlatıcılığı ve Korelasyon Matrisi
- Araştırma Örneği: Trakya Üniversitesinde 1.390 öğrenci üzerinde yapılan akıllı telefon bildirimleri ve dikkat dağınıklığı araştırması; ham tablonun tek başına anlatamadığı örüntüleri görselleştirme ile karar vericilere aktarma sürecine **Veri Hikâyesi Anlatıcılığı (Data Storytelling)** denir.
- Sayısal Sütunları Seçme ve Korelasyon:
  sayisal_df = df.select_dtypes(include="number")
  korelasyon = sayisal_df.corr()
  benzersiz_yolcu = df.passengers.unique()

### 4.2 – 4.6 Matplotlib ve Seaborn ile 5 Temel Grafik Türü
- 1) Çizgi Grafiği (Line Plot — Zaman serisi ve eğilim analizi):
  import matplotlib.pyplot as plt
  plt.plot(gunler, sicaklik, label="Ankara", linestyle="--", color="crimson")
  plt.xlabel("Günler")
  plt.ylabel("Sıcaklık (°C)")
  plt.title("Haftalık Sıcaklık Değişimi")
  plt.legend()
  plt.show()
  - \`linestyle\` Parametreleri: \`'-'\` veya \`'solid'\` (düz çizgi), \`'--'\` veya \`'dashed'\` (kesikli çizgi), \`':'\` veya \`'dotted'\` (noktalı çizgi), \`'-.'\` (çizgi-nokta), \`'None'\` veya \`''\` (çizgisiz).
- 2) Histogram Grafiği (Sürekli verinin frekans/yoğunluk dağılımı):
  plt.hist(df["passengers"], bins=10, edgecolor="black", label="Yolcular")
- 3) Kutu Grafiği (Boxplot — Minimum, Q1, Medyan, Q3, Maksimum ve Aykırı Değer daireleri):
  import seaborn as sns
  sns.boxplot(data=fmri, x="timepoint", y="signal")
- 4) Bar (Sütun) Grafiği (Kategorik verilerin karşılaştırılması):
  plt.bar(shr["Şehir"], shr["Nüfus"], color="orange", edgecolor="black")
  plt.grid(True)
- 5) Saçılma Grafiği (Scatter Plot — İki sayısal değişken arasındaki ilişki/korelasyon):
  sns.scatterplot(data=fmri, x="timepoint", y="signal", hue="region", marker="o", alpha=0.5)

## 2. ÜNİTE 5 — Veriler Arası İlişki ve Doğrusal Regresyon (Sayfa 150–165)
### 5.1 Bağımlı ve Bağımsız Değişkenler (Tablo 5.1 Karşılaştırması)
- Bağımsız Değişken ($x$): Araştırmacının değiştirdiği veya etkisini incelediği girdi değişkenidir (ör. çalışma süresi, elmasın karat ağırlığı \`carat\`, reklam bütçesi).
- Bağımlı Değişken ($y$): Bağımsız değişkene bağlı olarak değişen, tahmin edilmek istenen sonuç/çıktı değişkenidir (ör. sınav notu, elmas fiyatı \`price\`, satış miktarı).

### 5.2 İki Değişken Arasındaki İlişki: Korelasyon vs Nedensellik
- Pozitif Korelasyon: Değişkenlerden biri artarken diğeri de artar ($r > 0$).
- Negatif Korelasyon: Değişkenlerden biri artarken diğeri azalır ($r < 0$).
- Kritik Kural (Korelasyon $\\neq$ Nedensellik): İki değişkenin birlikte hareket etmesi birinin diğerinin nedeni olduğu anlamına gelmez.
- Değişken Seçiminde 5 Kriter: 1. Konu ve amaca uygunluk, 2. Teorik temel, 3. Veri uyumu, 4. Varyans (değişkenlik), 5. Veri dağılımı.

### 5.3 Doğrusal Regresyon Modeli (En Uygun Doğru ve En Küçük Kareler Yöntemi)
- Matematiksel Formül: $y = mx + n$ (veya $y = b_0 + b_1x$); burada $m$ (\`coef_\`) doğrunun eğimini, $n$ (\`intercept_\`) y-eksenini kestiği noktayı gösterir. En küçük kareler yöntemi gerçek değerler ile doğru üzerindeki tahminler arasındaki dikey hata kareleri toplamını minimize eder.
- Scikit-Learn ile Elmas Fiyat Tahmini (Seaborn \`diamonds\` Veri Seti: $y = 7756.43x - 2256.36$):
  import seaborn as sns
  from sklearn.linear_model import LinearRegression

  df = sns.load_dataset("diamonds")
  a = df["carat"].values.reshape(-1, 1)  # Bağımsız değişken (2B sütun vektörü)
  b = df["price"].values.reshape(-1, 1)  # Bağımlı değişken
  model = LinearRegression().fit(a, b)
  print("Eğim (m):", model.coef_[0][0])        # ~7756.43
  print("Sabit (n):", model.intercept_[0])     # ~-2256.36
  tahmin = model.predict(a)

## 3. ÜNİTE 6 — Veri Manipülasyonu ve Ön İşleme (Sayfa 166–199)
### 6.1 Veri Kalitesi ve Veri Seti Kavramları (5 Temel Kriter)
1. Tamlık (Completeness): Eksik (\`NaN\`) hücre bulunmaması.
2. Teklik (Uniqueness): Aynı kaydın mükerrer (tekrarlı) yer almaması.
3. Geçerlik (Validity): Verinin tanımlı format ve sınırlar içinde olması (ör. yaşın negatif olmaması).
4. Doğruluk (Accuracy): Verinin gerçek dünya değerini doğru yansıtması (Kitap uygulaması: 18. Akdeniz Oyunları Badminton madalya tablosundaki hatalı/eksik kayıtların tespiti).
5. Tutarlılık (Consistency): Farklı sütun veya tablolar arasında çelişki bulunmaması.

### 6.2 Toplulaştırma ve Gruplama (groupby & agg)
- Toplulaştırma Fonksiyonları: \`count()\`, \`first()\`, \`last()\`, \`mean()\`, \`median()\`, \`min()\`, \`max()\`, \`std()\`, \`var()\`, \`sum()\`, \`value_counts()\`.
  iris.groupby("species").mean()
  iris.groupby("species").agg(["mean", "std", "var"])

### 6.3 Eksik (\`NaN\`) ve Aykırı Değerleri (Outliers) Tespit Etme ve Baskılama
- Eksik Veri Yönetimi:
  df.isnull().sum()                            # Sütun bazında eksik veri sayısı
  df.dropna(axis=0, inplace=True)              # Eksik verili satırları silme
  df["mass"].fillna(df.mass.median(), inplace=True) # Medyan ile doldurma
  df.fillna(method="bfill")                    # Sonraki (backward fill) değerle doldurma
  df.fillna(method="ffill")                    # Önceki (forward fill) değerle doldurma
- IQR ile Aykırı Değer Sınırları ve \`np.where\` Baskılama (Clipping):
  q1 = df["mass"].quantile(0.25)
  q3 = df["mass"].quantile(0.75)
  iqr = q3 - q1
  alt_sinir = q1 - 1.5 * iqr
  ust_sinir = q3 + 1.5 * iqr
  # Aykırı değerleri silmek yerine alt ve üst sınır değerlerine baskılama:
  df["mass"] = np.where(df["mass"] > ust_sinir, ust_sinir,
               np.where(df["mass"] < alt_sinir, alt_sinir, df["mass"]))

### 6.4 – 6.7 Kategorik Kodlama (One-Hot, LabelEncoder), Standardizasyon ve Normalizasyon
- One-Hot Dönüşümü (\`pd.get_dummies\`): Sıralamasız kategorik sütunu 0 ve 1'lerden oluşan kukla sütunlara ayırır:
  data = pd.get_dummies(data, columns=["diet"], prefix="diet", dtype=int)
- Label Encoder (\`sklearn.preprocessing.LabelEncoder\`): Kategorik etiketleri \`0, 1, 2...\` tam sayılarına çevirir:
  from sklearn.preprocessing import LabelEncoder
  le = LabelEncoder()
  data["kind"] = le.fit_transform(data["kind"])
- Standardizasyon (\`scale\` / \`StandardScaler\` — Ortalama = 0, Standart Sapma = 1):
  from sklearn.preprocessing import scale, StandardScaler
  y = scale(x)
  z = StandardScaler().fit_transform(x)
- Normalizasyon (\`normalize\` — Değerleri 0 ile 1 aralığına ölçekleme):
  from sklearn.preprocessing import normalize
  c = normalize(x)

## 4. ÜNİTE 7 — Veri Uygulamaları ve Açık Kaynak Platformlar: Kaggle (Sayfa 200–211)
- Kaggle Platformunun 8 Temel Bölümü: \`Register\` (Kayıt), \`Competitions\` (Veri bilimi yarışmaları), \`Datasets\` (Açık veri kümeleri), \`Models\` (Hazır eğitilmiş modeller), \`Code\` (Jupyter Notebook / Kernel paylaşımı), \`Discussions\` (Topluluk forumu), \`Courses\` (Uygulamalı mikro kurslar), \`More (...)\`.
- Bulut Üzerinde Veri Analizi Projesi Geliştirme Adımları:
  1. \`New Notebook\` ile bulut tabanlı Jupyter ortamı açılır,
  2. \`Upload -> New Dataset\` üzerinden yerel \`.csv\` veri kümesi yüklenir,
  3. \`pd.read_csv("/kaggle/input/...")\` ile veri okunup EDA, görselleştirme ve ön işleme adımları bulutta çalıştırılır.`;
}

export function buildMebAiPart3MlModelsGameDevChatbotsContent(): string {
  return `## 1. ÜNİTE 8 — Yapay Zekâ Temel Kavramları, Tahmin, Sınıflandırma ve Kümeleme (Sayfa 212–277)
### 8.1 Zekâ, Yapay Zekâ ve Ord. Prof. Dr. Cahit Arf’ın 1959 Bildirisi
- Tarihsel Dönüm Noktası: Büyük Türk matematikçisi **Ord. Prof. Dr. Cahit Arf**, 1959 yılında Erzurum Atatürk Üniversitesi Halk Konferansları kapsamında sunduğu **"Makine Düşünebilir mi ve Nasıl Düşünebilir?"** başlıklı bildirisinde makinelerin mantıksal karar verme, hesaplama ve estetik/özgür irade farkını tartışarak Türkiye’de yapay zekâ düşüncesinin öncülüğünü yapmıştır.

### 8.2 Tahmin (Regresyon) Modellerine Giriş
- Denetimli (Supervised) vs Denetimsiz (Unsupervised) Öğrenme: Etiketli hedef değişken ($y$) varsa denetimli, hedef etiket olmadan yalnızca verideki gizli gruplar keşfediliyorsa denetimsiz öğrenmedir.
- Pearson Korelasyon Katsayısı ($r$) Formülü ve Market Kasa Mesafesi Uygulaması:
  $$r = \\frac{N\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{[N\\sum x^2 - (\\sum x)^2][N\\sum y^2 - (\\sum y)^2]}}$$
  (Kitaptaki 4 haftalık market kasası mesafesi $x$ ile ürün satış adedi $y$ uygulamasında $r = -0.9795$ güçlü negatif korelasyon bulunmuştur: ürün kasadan uzaklaştıkça satış azalır).
- Eğitim ve Test Verisi Ayrımı (%80 Eğitim / %20 Test) ve $R^2$ (R-Kare) Belirleme Katsayısı:
  from sklearn.model_selection import train_test_split
  x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42)
- 4 Temel Regresyon Modeli:
  1. Basit Doğrusal Regresyon: $y = b_0 + b_1x$ (\`LinearRegression()\`)
  2. Çoklu Doğrusal Regresyon: $y = b_0 + b_1x_1 + b_2x_2 + \\dots + b_nx_n$ (Birden fazla bağımsız değişkenle tahmin)
  3. Karar Ağacı Regresyonu (\`from sklearn.tree import DecisionTreeRegressor\`): Kök (Root), Düğüm (Node) ve Yaprak (Leaf) yapısıyla veriyi eşik kurallarına böler (Örnek: 2017 model yılı ve 180.000 km eşikli ikinci el otomobil fiyat tahmin ağacı).
  4. Rastgele Orman Regresyonu (\`from sklearn.ensemble import RandomForestRegressor\`): \`RandomForestRegressor(n_estimators=100, random_state=42)\` ile 100 karar ağacının ortalamasını alarak aşırı öğrenmeyi (overfitting) önler.

### 8.3 Sınıflandırma (Classification) Modellerine Giriş ve Karmaşıklık Matrisi
- 6 Temel Sınıflandırma Algoritması:
  1. Lojistik Regresyon (\`from sklearn.linear_model import LogisticRegression\`): Çıktıyı $[0, 1]$ olasılık aralığına sıkıştırır; olasılık $\\ge 0.5 \\rightarrow 1$, $< 0.5 \\rightarrow 0$ sınıfına atanır.
  2. Karar Ağacı Sınıflandırması (\`from sklearn.tree import DecisionTreeClassifier, plot_tree\`): Kitaptaki futbolcu A takımı seçimi örneğinde \`Gol > 7\`, \`Asist > 4\`, \`Yaş < 20\` kuralları ve \`gini\`, \`samples\`, \`value\`, \`class\` düğüm metrikleriyle görselleştirilir.
  3. Rastgele Orman Sınıflandırması (\`from sklearn.ensemble import RandomForestClassifier\`): \`n_estimators=100\` ağacın çoğunluk oylamasıyla sınıf tahmini yapar; \`model.estimators_[0]\` ile ilk ağaç çizdirilebilir.
  4. K En Yakın Komşu — KNN (\`from sklearn.neighbors import KNeighborsClassifier\`): \`KNeighborsClassifier(n_neighbors=6)\` yeni noktanın Öklid mesafesiyle en yakın $K$ komşusunun sınıf çoğunluğuna bakar (parametrik olmayan tembel öğrenme).
  5. Destek Vektör Makinesi — SVM (\`from sklearn.svm import SVC\`): \`SVC(kernel="linear")\` iki sınıf arasındaki **Marjin (Margin)** aralığını maksimize eden **Optimum Hiper-Düzlemi** ve sınır üzerindeki **Destek Vektörlerini** bulur.
  6. Naive Bayes (\`from sklearn.naive_bayes import GaussianNB\`): Özelliklerin birbirinden bağımsız olduğu varsayımıyla koşullu olasılık (Bayes Teoremi) üzerinden hızlı sınıflandırma yapar.
- Karmaşıklık Matrisi (Confusion Matrix) ve 4 Performans Metriği:
  - \`DP\` (Doğru Pozitif / True Positive), \`YP\` (Yanlış Pozitif / False Positive), \`DN\` (Doğru Negatif / True Negative), \`YN\` (Yanlış Negatif / False Negative).
  - **Doğruluk (Accuracy)**: $\\frac{DP + DN}{DP + YP + DN + YN}$
  - **Kesinlik (Precision)**: $\\frac{DP}{DP + YP}$
  - **Duyarlılık (Recall / Sensitivity)**: $\\frac{DP}{DP + YN}$
  - **$F_1$ Skoru**: $2 \\cdot \\frac{\\text{Kesinlik} \\cdot \\text{Duyarlılık}}{\\text{Kesinlik} + \\text{Duyarlılık}}$
  - Görselleştirme: \`from sklearn.metrics import ConfusionMatrixDisplay; ConfusionMatrixDisplay.from_estimator(model, x_test, y_test)\`

### 8.4 Güdümsüz (Denetimsiz) Modeller: K-Ortalama Kümeleme, Tavsiye Sistemleri ve Görüntü Sıkıştırma
- K-Ortalama (K-Means) Kümeleme (\`from sklearn.cluster import KMeans\`):
  - 5 Çalışma Adımı: 1. Küme sayısı $K$ seçilir -> 2. Rastgele $K$ merkez atanır -> 3. Her nokta en yakın merkeze atanır -> 4. Küme merkezleri ortalamayla güncellenir -> 5. Merkezler değişmeyene kadar tekrarlanır.
  - Optimum $K$ Seçimi: **Dirsek Kuralı (Elbow Method)** grafiğindeki kırılma noktası seçilir; merkezler \`model.cluster_centers_\` ile okunur.
- Tavsiye (Öneri) Sistemleri:
  1. İçerik Tabanlı Filtreleme (Content-Based Filtering): Kullanıcının geçmişte beğendiği ürün/film özelliklerine benzer içerikleri önerir.
  2. İşbirlikçi Filtreleme (Collaborative Filtering): Benzer zevklere sahip diğer kullanıcıların tercihlerinden çapraz öneri üretir.
- K-Means ile Görüntü Sıkıştırma Algoritması ($256^3 = 16.777.216$ renkten 16 renge kuantizasyon):
  from PIL import Image
  import numpy as np
  from sklearn.cluster import KMeans

  img = Image.open("goruntu.jpg")
  img_np = np.asarray(img)
  h, w, c = img_np.shape
   flatt = img_np.reshape(-1, 3)
  kmeans = KMeans(n_clusters=16, random_state=42).fit(flatt)
  sikistirilmis = kmeans.cluster_centers_[kmeans.labels_].reshape(h, w, c).astype("uint8")

## 2. ÜNİTE 9 — Yapay Zekâ Tabanlı Oyun Geliştirme ve Sohbet Robotları (Sayfa 278–335)
### 9.1 – 9.3 Oyunlarda Yapay Zekâ Tarihi, NPC ve Sonlu Durum Makinesi (FSM)
- Tarihçe: Alan Turing’in kağıt üzerinde yazdığı satranç algoritması, 1952 OXO (Tic-Tac-Toe), Nolan Bushnell (1971 Computer Space / Atari).
- NPC (Non-Player Character): Oyuncu tarafından kontrol edilmeyen, yapay zekâ algoritmalarıyla karar veren karakterlerdir.
- Sonlu Durum Makinesi (FSM — Finite State Machine) 3 Bileşeni:
  1. **Durum (State)**: NPC’nin o anki modu (ör. \`Devriye\`, \`Takip\`, \`Saldırı\`, \`Kaçış\`),
  2. **Geçiş (Transition)**: Bir durumdan diğerine geçme koşulu (ör. "Oyuncu 10 metre yaklaştı"),
  3. **Eylem (Action)**: Bulunulan durumda yapılan davranış.

### 9.4 – 9.6 Tic-Tac-Toe (X-O-X) Oyunu ve Özyinelemeli Minimaks (Minimax) Algoritması
- Kazanma Kontrolü (8 Kazanma Koşulu: 3 Yatay, 3 Dikey, 2 Çapraz) ve Minimaks Ağacı:
  def minimax(board, depth, is_maximizing):
      if kontrol(board, "O"):
          return 1
      if kontrol(board, "X"):
          return -1
      if not mevcut_pozisyon(board):
          return 0

      if is_maximizing:
          best_score = float("-inf")
          for r, c in mevcut_pozisyon(board):
              board[r][c] = "O"
              score = minimax(board, depth + 1, False)
              board[r][c] = " "
              best_score = max(score, best_score)
          return best_score
      else:
          best_score = float("inf")
          for r, c in mevcut_pozisyon(board):
              board[r][c] = "X"
              score = minimax(board, depth + 1, True)
              board[r][c] = " "
              best_score = min(score, best_score)
          return best_score
- Alpha-Beta Budama (Pruning): Minimaks ağacında sonucu değiştirmeyeceği kesinleşen alt dalları hesaplamadan keserek arama hızını katbekat artırır.

### 9.7 – 9.8 Doğal Dil İşleme (NLP), Turing Testi ve 4 Sohbet Robotu Mimarisi
- Alan Turing Testi (1950 — "Taklitçilik Oyunu"): Bir sorgulayıcının metin üzerinden konuştuğu muhatabın insan mı yoksa makine mi olduğunu ayırt edememesi üzerine kurulu zekâ ölçütüdür.
- 1) Kural Tabanlı Sohbet Robotu (\`datetime\` ve Python 3.10+ \`match-case\` ile Restoran Botu):
  def gun_cevir(gun_ing):
      match gun_ing:
          case "Monday": return "Pazartesi"
          case "Tuesday": return "Salı"
          case _: return "Diğer Gün"
- 2) Örüntü Eşleştirme (Pattern Matching) Tabanlı Sohbet Robotu:
  - Avantajları: Belirli senaryolarda (uçuş sorgulama, bilgisayar arıza destek ağacı) tutarlı ve hızlıdır.
  - Dezavantajları: Tanımlı örüntü dışındaki karmaşık/beklenmedik cümleleri anlayamaz ve ölçeklenmesi zordur.
- 3) Kullanıcı Duygu Analizi (Sentiment Analysis — \`kelimeler.txt\` Pozitif \`+1\`, Negatif \`-1\`, Nötr \`0\`):
  def duygu_puani_hesapla(cumle, sozluk):
      puan = sum(sozluk.get(k, 0) for k in cumle.lower().split())
      return "Pozitif" if puan > 0 else ("Negatif" if puan < 0 else "Nötr")
- 4) Yapay Zekâ Tabanlı Sohbet Robotu (\`ChatterBot\`, \`ListTrainer\` ve Özel JSON Corpus \`sohbet.json\`):
  from chatterbot import ChatBot
  from chatterbot.trainers import ListTrainer
  import json

  bot = ChatBot("OtelAsistani")
  trainer = ListTrainer(bot)
  with open("sohbet.json", "r", encoding="utf-8") as f:
      veri = json.load(f)
      for diyalog in veri["konusmalar"]:
          trainer.train(diyalog)`;
}
