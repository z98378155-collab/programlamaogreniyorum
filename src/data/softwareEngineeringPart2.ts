import type { SEChapter } from './softwareEngineeringTypes';

export const SE_CHAPTERS_PART2: SEChapter[] = [
  // ================= BÖLÜM 7 =================
  {
    id: 'se-ch-7',
    number: 7,
    title: 'Tasarım İlkeleri ve Desenler',
    subtitle: 'Bağlaşım & Uyum, SOLID İlkeleri ve GoF Tasarım Desenleri (Strategy, Factory, Singleton, Observer)',
    overview:
      'İyi nesne yönelimli tasarımı nasıl ölçeriz? Düşük bağlaşım (coupling) ile yüksek uyum (cohesion) dengesini, Robert C. Martin’in SOLID beşlisini ve 1994 GoF kitabındaki tekrar eden tasarım desenlerini Halı Saha Java kodlarıyla öğreniyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-7-1',
        title: 'Tek Bir Alan — Bağlaşım, Uyum ve S · O İlkeleri',
        leadQuestion:
          'Bir sınıfta tek bir alanın tipini değiştirdiğinde üç başka sınıf kırılıyorsa sorun nedir?',
        paragraphs: [
          'İyi tasarımın iki temel ölçüsü vardır: Düşük Bağlaşım (Coupling — sınıflar birbirinin iç yapısını değil yalnız sunduğu metot sözünü bilmeli) ve Yüksek Uyum (Cohesion — bir sınıftaki tüm metotlar aynı tek sorumluluğa hizmet etmeli). Rezervasyon sınıfı hem rezervasyon hem kısa mesaj hem fatura hem rapor üretiyorsa uyumu düşüktür.',
          'SOLID’in ilk iki harfi bu dengeyi korur:\n• S — Tek Sorumluluk İlkesi (SRP): Bir sınıfın değişmesi için yalnız tek bir nedeni olmalıdır.\n• O — Açık-Kapalı İlkesi (OCP, Bertrand Meyer 1988): Kod genişletmeye açık, mevcut çalışan kodu değiştirmeye kapalı olmalıdır. İptal kuralını `IptalKurali` arayüzüyle ayırdığımızda (Strategy deseni), yeni bir `UcSaatKurali` eklemek için `Rezervasyon` sınıfının tek bir satırına bile dokunmayız.',
        ],
        codeSnippet: {
          title: 'Açık-Kapalı İlkesi & Strategy Deseni (Java)',
          subtitle: 'Yeni iptal kuralı eklenirken Rezervasyon sınıfı hiç değişmez',
          languageId: 'java',
          code: `interface IptalKurali {
    boolean kaporaYanarMi(int kalanSaat);
}

class AltiSaatKurali implements IptalKurali {
    public boolean kaporaYanarMi(int kalanSaat) { return kalanSaat < 6; }
}

class YirmiDortSaatKurali implements IptalKurali {
    public boolean kaporaYanarMi(int kalanSaat) { return kalanSaat < 24; }
}

class Rezervasyon {
    private final IptalKurali kural;
    public Rezervasyon(IptalKurali kural) { this.kural = kural; }
    public String iptalEt(int kalanSaat) {
        return kural.kaporaYanarMi(kalanSaat) ? "Kapora yandı" : "Kapora iade edildi";
    }
}`,
          expectedOutput: 'kalanSaat = 5 için 6s & 24s kuralları "Kapora yandı", 3s kuralı "Kapora iade edildi"',
        },
      },
      {
        id: 'se-7-2',
        title: 'Üç Saha, Bir Döngü — L · I · D İlkeleri ve Factory',
        leadQuestion:
          'Alt sınıf üst sınıfın kabul ettiği bir çağrıya istisna fırlatırsa hangi SOLID ilkesi çiğnenir?',
        paragraphs: [
          '• L — Liskov’un Yerine Geçme İlkesi (LSP, Barbara Liskov 1987): Üst sınıfın beklendiği her yerde alt sınıf sürpriz çıkarmadan çalışabilmelidir. `Saha` 1–3 saati kabul ederken alt sınıf `GeceSahasi` 3 saate `IllegalArgumentException` fırlatırsa döngü yarıda çöker ve LSP çiğnenir.\n• I — Arayüz Ayırma İlkesi (ISP): Hiçbir istemci kullanmadığı metotlara bağlı kalmamalıdır. 5 metotlu şişkin `SahaIslemleri` arayüzü yerine oyuncuya 2 metotlu `SahaSorgu`, işletmeye 3 metotlu `SahaYonetim` verilir.\n• D — Bağımlılığın Tersine Çevrilmesi (DIP): Üst seviye iş mantığı (`HatirlatmaServisi`), somut bir kanala (`new EpostaGonderici()`) doğrudan bağlanmamalı; her ikisi de ortak `Bildirim` arayüzüne dayanmalıdır. Nesne üretimini ayrı bir `BildirimFabrikasi`na (Factory deseni) devretmek kanal değişimini zahmetsizleştirir.',
        ],
      },
      {
        id: 'se-7-3',
        title: 'Aynı Çözüm — GoF Tasarım Desenleri ve Anti-Desen Uyarısı',
        leadQuestion:
          'Bir tasarım desenini her yere eklemek kodu neden daha iyi değil daha kötü yapabilir?',
        paragraphs: [
          'Mimar Christopher Alexander’ın 1977’deki “A Pattern Language” kitabından esinlenen “Dörtlü Çete” (GoF — Gamma, Helm, Johnson, Vlissides), 1994’te 23 klasik yazılım tasarım desenini üç grupta topladı: 5 Oluşturan (Singleton, Factory vb.), 7 Yapısal, 11 Davranışsal (Strategy, Observer vb.).',
          '• Singleton: Uygulama ayarlarının (`Ayarlar`) tek örnek olarak tutulması.\n• Observer (Gözlemci): Saha fiyatı değiştiğinde fiyat ekranı, gelir raporu ve kampanya modülünün `Saha`yı bilmeden kendini dinleyici olarak kaydetmesi.\n• Gereksiz Desen & Anti-Desen Uyarısı: Desen araçtır, amaç değil. Tek bir bildirim kanalı varken fabrika + arayüz + soyut sınıf yazmak kodu gereksiz karmaşıklaştırır. Öte yandan tüm işi tek sınıfa yığmak da klasik “Tanrı Sınıfı” (God Class) anti-desenidir.',
        ],
      },
    ],
    summaryPoints: [
      'Düşük bağlaşım (sınıflar arası zayıf bağımlılık) ve yüksek uyum (sınıf içi tek odak) iyi tasarımın iki ölçüsüdür.',
      'SOLID: S (Tek Sorumluluk), O (Açık-Kapalı), L (Liskov Yerine Geçme), I (Arayüz Ayırma), D (Bağımlılığın Tersine Çevrilmesi).',
      'GoF (1994) 23 desen sunar; ancak gerçek bir değişim sorunu yokken desen eklemek kodu ağırlaştırır.',
    ],
    questions: [
      {
        id: 'se-7-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Halı saha uygulamasının Rezervasyon sınıfında dokuz metot var: üçü rezervasyonun kendi işi, ötekiler kısa mesaj hazırlıyor, fatura yazıyor ve rapor çıkarıyor. Bu sınıfta hangi ölçü düşüktür?',
        options: [
          { key: 'A', text: 'Bağlaşım' },
          { key: 'B', text: 'Uyum' },
          { key: 'C', text: 'Kapsülleme' },
          { key: 'D', text: 'Çokluk' },
        ],
        correctKey: 'B',
        explanation:
          'Uyum (cohesion), bir sınıftaki her şeyin aynı işe hizmet etme derecesidir. Dokuz metodun yalnız üçü rezervasyonun işi olduğu için uyum düşüktür.',
      },
      {
        id: 'se-7-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Üç farklı sınıf, Rezervasyon nesnesinin public saat alanını doğrudan okuyup metni kendileri sayıya çeviriyor. Bağlaşımı düşürmek için ne yapılır?',
        options: [
          { key: 'A', text: 'Üç sınıfın kodu tek bir sınıfta birleştirilir.' },
          { key: 'B', text: 'Saat alanı public bırakılır, üç sınıfa birer yorum satırı eklenir.' },
          { key: 'C', text: 'Rezervasyon alanını gizler ve maçın saatini veren bir metot sunar; üç sınıf yalnız bu metodu çağırır.' },
          { key: 'D', text: 'Saat alanının tipi hiç değiştirilmez.' },
        ],
        correctKey: 'C',
        explanation:
          'Sınıflar birbirinin içini değil sözünü bilmelidir. Alan gizlenip metot sunulunca alan tipi değişse bile öteki üç sınıf etkilenmez.',
      },
      {
        id: 'se-7-q3',
        number: 3,
        type: 'mcq',
        prompt: 'Aşağıdaki sınıf SOLID’in hangi ilkesini çiğner?',
        codeBlock: `public class HatirlatmaServisi {
    public void hatirlat(String saat) {
        EpostaGonderici eposta = new EpostaGonderici();
        eposta.gonder("Maçınız saat " + saat);
    }
}`,
        options: [
          { key: 'A', text: 'Bağımlılığın tersine çevrilmesi' },
          { key: 'B', text: 'Liskov’un yerine geçme ilkesi' },
          { key: 'C', text: 'Arayüz ayırma' },
          { key: 'D', text: 'Tek sorumluluk ilkesi' },
        ],
        correctKey: 'A',
        explanation:
          'Üst seviye iş kuralı olan HatirlatmaServisi doğrudan somut EpostaGonderici sınıfına bağlanıp nesneyi kendi üretiyor; ortak Bildirim arayüzü kullanılmalıdır.',
      },
      {
        id: 'se-7-q4',
        number: 4,
        type: 'input',
        prompt:
          'Saha sınıfı 1–3 saatlik her rezervasyonu kabul ediyor ve "<ad>: <saat> saat ayrıldı" yazıyor. Alt sınıf GeceSahasi, rezerveEt metodunu yeniden tanımlayıp 2 saatten uzun her rezervasyona IllegalArgumentException fırlatıyor. Aşağıdaki satırlar çalışınca ekrana kaç kez "saat ayrıldı" yazılır?',
        codeBlock: `List<Saha> sahalar = List.of(new Saha("A"), new GeceSahasi("B"), new Saha("C"));
for (Saha s : sahalar) {
    s.rezerveEt(3);
}`,
        placeholder: 'Örn: 1',
        acceptedAnswers: ['1'],
        displayAnswer: '1',
        explanation:
          'A sahası 3 saati kabul eder ve yazar (1 kez). B gece sahası istisna fırlatınca program durur, C’ye hiç gelinmez. Liskov ilkesi ihlal edilmiştir.',
      },
      {
        id: 'se-7-q5',
        number: 5,
        type: 'input',
        prompt:
          'Oyuncu ekranı, beş metotlu SahaIslemleri arayüzünün yalnız iki metodunu kullanıyor ama beşine birden bağlı; sahayı kapatma metodu bile onun elinin altında. SOLID’in hangi harfindeki ilke çiğneniyor? Harfi yaz.',
        placeholder: 'Örn: I',
        acceptedAnswers: ['i', 'ı', 'I', 'İ'],
        displayAnswer: 'I',
        explanation:
          'SOLID’in dördüncü harfi I (Interface Segregation — Arayüz Ayırma): kimse kullanmadığı metotlara bağlı kalmamalıdır.',
      },
      {
        id: 'se-7-q6',
        number: 6,
        type: 'input',
        prompt:
          'IptalKurali arayüzüne üçüncü bir kural ekleniyor: UcSaatKurali, kalan saat 3’ten azsa kaporayı yakar. Aşağıdaki program kaç satırda "Kapora yandı" yazar?',
        codeBlock: `List<IptalKurali> kurallar = List.of(
    new AltiSaatKurali(),
    new YirmiDortSaatKurali(),
    new UcSaatKurali()
);
for (IptalKurali k : kurallar) {
    System.out.println(new Rezervasyon(k).iptalEt(5));
}`,
        placeholder: 'Örn: 2',
        acceptedAnswers: ['2'],
        displayAnswer: '2',
        explanation:
          'Maça 5 saat kalmıştır: 5 < 6 (yandı), 5 < 24 (yandı), 5 < 3 yanlış (iade edildi). Toplam 2 satırda "Kapora yandı" yazar.',
      },
      {
        id: 'se-7-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Bir sahanın fiyatı değişince oyuncu uygulamasındaki fiyat listesi, işletmenin gelir raporu ve kampanya ekranı haberdar olmalı. Saha sınıfı bunların hangileri olduğunu bilmek istemiyor; ilgilenenler kendini sahaya kaydedecek. Hangi desen uyar?',
        options: [
          { key: 'A', text: 'Singleton' },
          { key: 'B', text: 'Factory' },
          { key: 'C', text: 'Strategy' },
          { key: 'D', text: 'Observer' },
        ],
        correctKey: 'D',
        explanation:
          'Observer (Gözlemci) deseninde dinleyiciler aynı arayüzle kaydolur; olay olunca nesne yalnız listesini dolaşır ve kime haber verdiğini bilmez.',
      },
      {
        id: 'se-7-q8',
        number: 8,
        type: 'mcq',
        prompt: 'Aşağıdakilerden hangisi gereksiz desene, yani desenin karmaşıklık eklediği bir duruma örnektir?',
        options: [
          { key: 'A', text: 'Tek bir bildirim kanalı varken bildirim fabrikası, arayüz ve sınıf yazmak' },
          { key: 'B', text: 'Sık değişen iptal kuralını ayrı sınıflara almak' },
          { key: 'C', text: 'Bekleme listesine haber vermek için dinleyici arayüzü kullanmak' },
          { key: 'D', text: 'Uygulamanın ayarlarını tek bir yerde tutmak' },
        ],
        correctKey: 'A',
        explanation:
          'Tek bir bildirim kanalı varken fabrika, arayüz ve ek sınıflar yazmak kodu okuyana boşuna yük oluşturur.',
      },
    ],
  },

  // ================= BÖLÜM 8 =================
  {
    id: 'se-ch-8',
    number: 8,
    title: 'Yazılım Testi',
    subtitle: 'Hata/Kusur/Arıza, Test Piramidi, Kara & Beyaz Kutu, McCabe Karmaşıklığı, Mock ve TDD',
    overview:
      '778 gün boyunca gizli kalıp tek bir günde tüm cihazları kilitleyen Zune kusurundan yola çıkarak test seviyelerini, sınır değer çözümlemesini, karar tablolarını, dal kapsamını, McCabe çevrimsel karmaşıklığını, JUnit mock testlerini ve TDD döngüsünü inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-8-1',
        title: 'Aynı Gün Donan Cihazlar — Hata, Kusur, Arıza ve Test Piramidi',
        leadQuestion:
          'Hata (Error), Kusur (Defect) ve Arıza (Failure) arasındaki üçlü zincir nedir?',
        paragraphs: [
          'Hata (Error) yazılımcının zihnindeki yanılgıdır; Kusur (Defect) o yanılgının koddaki izidir; Arıza (Failure) ise kullanıcının ekranda gördüğü bozulmadır. Edsger Dijkstra’nın 1969’daki ünlü sözü unutulmamalıdır: “Test, kusurların varlığını gösterebilir ama yokluğunu asla kanıtlayamaz.”',
          'Test Piramidi dört test seviyesini maliyet ve hızına göre sıralar: en tabanda çok sayıda hızlı Birim Testi (Unit — tek metot/sınıf), üstünde Entegrasyon Testi (parçaların birlikte konuşması), üstünde Sistem Testi (uçtan uca telefondan veritabanına), en tepede Kabul Testi (işletmenin gerçek ihtiyacını karşılıyor mu?).',
        ],
        caseStudy: {
          title: 'Microsoft Zune 30 Artık Yıl Donması',
          yearOrDate: '31 Aralık 2008',
          summary:
            '2008 artık yılının 366. gününde `while (gun > 365)` döngüsünün içindeki `if (gun > 366)` koşulu 366 için hiç küçülmedi; cihazlar sonsuz döngüye girip dünya genelinde aynı sabah dondu. Kusur 778 gün boyunca gizli kalmıştı.',
          engineeringLesson:
            'Sınır değerler (`365`, `366`) test edilmezse bir kusur yıllarca uykuda kalıp tek bir takvim gününde küresel arızaya dönüşür.',
        },
      },
      {
        id: 'se-8-2',
        title: 'Kaç Değer Yeter? — Kara Kutu Test Teknikleri',
        leadQuestion:
          '2–4 saat arası geçerli rezervasyon süresini test etmek için neden tüm sayılar değil tam olarak 1, 2, 4 ve 5 denenir?',
        paragraphs: [
          'Kara Kutu (Black-Box) testi koda bakmadan yalnızca girdiler ve çıktılar üzerinden test seçer:',
          '• Eşdeğer Bölümleme (Equivalence Partitioning): Girdileri aynı davranışı veren gruplara ayırır ve her gruptan tek temsilci seçer (ör. 2–4 saat aralığı için 3).\n• Sınır Değer Çözümlemesi (Boundary Value Analysis): Hatalar neredeyse hep sınırda (`<` yerine `<=`) çıkar. 6 saatlik iptal sınırı için `5:59`, `6:00`, `6:01`; 2–4 saat geçerli aralık için `1` (ret), `2` (kabul), `4` (kabul), `5` (ret) denenir.\n• Karar Tablosu (Decision Table): Birden çok evet/hayır koşulunun tüm birleşimlerini eksiksiz listeler; `n` adet iki değerli koşul için `2^n` sütun gerekir (3 koşulda `2^3 = 8` sütun).',
        ],
      },
      {
        id: 'se-8-3',
        title: 'Bütün Satırlar Denendi — Beyaz Kutu ve McCabe Karmaşıklığı',
        leadQuestion:
          '%100 satır kapsamına ulaşan bir test neden hâlâ önemli bir dalı hiç denememiş olabilir?',
        paragraphs: [
          'Beyaz Kutu (White-Box) testi kodun içindeki koşulları ve yolları inceler. Örneğin `if (saat >= 17) { aksam = true; }` metodunu yalnız `aksamMi(19)` ile test etmek tüm satırları çalıştırır (%100 satır kapsamı), ama `if` koşulunun yanlış (false) dalı hiç çalışmadığı için Dal Kapsamı (Branch Coverage) yalnızca %50’dir!',
          'Thomas McCabe’in Çevrimsel Karmaşıklık (Cyclomatic Complexity) ölçütü koddaki bağımsız yürütme yollarının sayısını verir: `M = Karar Noktası Sayısı + 1`. Zune döngüsünde 3 karar noktası (`while`, `if`, `if`) olduğu için karmaşıklık `3 + 1 = 4`’tür ve en az 4 test gerekir. Karmaşıklık 10’u aşan metotlar okunabilirlik ve test için parçalara bölünmelidir.',
        ],
      },
      {
        id: 'se-8-4',
        title: 'Önce Test — JUnit, Sahte Nesneler (Mock) ve TDD',
        leadQuestion:
          'Ödeme reddi senaryosunu her testte gerçek karttan para çekmeden nasıl test edersin?',
        paragraphs: [
          'Test Güdümlü Geliştirme (TDD) üç adımlı ritmik bir döngüdür: (1) Kırmızı — önce başarısız olan testi yaz, (2) Yeşil — testi geçirecek en sade kodu yaz, (3) Düzenle (Refactor) — testler yeşil kalırken iç yapıyı temizle.',
          'Dış servislere (`OdemeServisi`) bağlı bir sınıfı test ederken gerçek bankaya bağlanmak yerine arayüzü uygulayan bir Sahte Nesne (`Mock` / `new SahteOdeme(false)`) enjekte edilir. Her kod değişikliğinden sonra tüm eski testlerin otomatik çalışmasına Regresyon Testi denir; bu testler Sürekli Entegrasyon (CI), kod incelemesi ve statik analizle desteklenir.',
        ],
        codeSnippet: {
          title: 'JUnit @Test ve Sahte Ödeme (Mock) Örneği (Java)',
          subtitle: 'Gerçek para çekmeden ödeme reddinde saatin boş kaldığını doğrular',
          languageId: 'java',
          code: `class SahteOdeme implements OdemeServisi {
    private final boolean onay;
    SahteOdeme(boolean onay) { this.onay = onay; }
    public boolean kaporaAl(int tutar) { return onay; }
}

@Test
void odemeReddedilinceSaatBosKalir() {
    RezervasyonServisi servis = new RezervasyonServisi(new SahteOdeme(false));
    boolean sonuc = servis.rezerveEt("Saha 1", 20);
    assertFalse(sonuc);
    assertFalse(servis.doluMu("Saha 1", 20));
}`,
          expectedOutput: 'Tests run: 1, Failures: 0 — Mock nesne ile sıfır gerçek işlem',
        },
      },
    ],
    summaryPoints: [
      'Hata (insan yanılgısı) → Kusur (koddaki iz) → Arıza (kullanıcının gördüğü donma/hata).',
      'Kara kutuda Sınır Değerler (1, 2, 4, 5) ve Karar Tablosu (2^n); Beyaz kutuda Dal Kapsamı ve McCabe (karar + 1) esastır.',
      'TDD döngüsü: Kırmızı → Yeşil → Düzenle; dış servisler arayüz üzerinden Mock nesnelerle izole edilir.',
    ],
    questions: [
      {
        id: 'se-8-q1',
        number: 1,
        type: 'mcq',
        prompt:
          '31 Aralık 2008’de Zune müzik çalarlar açılış ekranında donup kaldı. Kullanıcının gördüğü bu donma hata, kusur ve arıza ayrımında hangisidir?',
        options: [
          { key: 'A', text: 'Hata' },
          { key: 'B', text: 'Kusur' },
          { key: 'C', text: 'Arıza' },
          { key: 'D', text: 'Sınır değeri' },
        ],
        correctKey: 'C',
        explanation:
          'Arıza kullanıcının gördüğüdür: donan ekran. Hata yazılımcının yanılgısı, kusur ise koddaki if (gun > 366) izidir.',
      },
      {
        id: 'se-8-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Halı saha uygulamasında rezervasyon parçasının ödeme servisine sorup gelen cevabı doğru anladığını deneyen test hangi seviyededir?',
        options: [
          { key: 'A', text: 'Entegrasyon testi' },
          { key: 'B', text: 'Birim testi' },
          { key: 'C', text: 'Kabul testi' },
          { key: 'D', text: 'Sistem testi' },
        ],
        correctKey: 'A',
        explanation:
          'Entegrasyon testi parçaların birbiriyle doğru konuştuğunu dener. Birim testi tek parçayı, sistem testi tüm sistemi, kabul testi müşteri onayını sınar.',
      },
      {
        id: 'se-8-q3',
        number: 3,
        type: 'input',
        prompt:
          'Bir işletme rezervasyon süresini en az 2, en çok 4 saat yapıyor (süre tam saat). Sınır değer çözümlemesiyle denenecek dört süreyi küçükten büyüğe, virgülle ayırarak yaz.',
        placeholder: 'Örn: 1,2,4,5',
        acceptedAnswers: ['1,2,4,5', '1, 2, 4, 5'],
        displayAnswer: '1,2,4,5',
        explanation:
          'Geçerli grup 2–4 saattir. Sınırların kendisi ve hemen dışı denenir: 1 (ret), 2 (kabul), 4 (kabul), 5 (ret).',
      },
      {
        id: 'se-8-q4',
        number: 4,
        type: 'input',
        prompt:
          'İptal kuralına üçüncü bir koşul ekleniyor: kapora ödendi mi? Koşulların üçü de evet ya da hayır değeri alıyor. Karar tablosunda kaç sütun olur?',
        placeholder: 'Örn: 8',
        acceptedAnswers: ['8'],
        displayAnswer: '8',
        explanation: 'İki değerli her koşul sütun sayısını ikiye katlar: 3 koşulda 2 × 2 × 2 = 8 sütun.',
      },
      {
        id: 'se-8-q5',
        number: 5,
        type: 'input',
        prompt:
          'Aşağıdaki metot için yalnız bir test yazılmış: aksamMi(19). Bu testin dal kapsamı yüzde kaçtır? Yalnız sayıyı yaz.',
        codeBlock: `boolean aksamMi(int saat) {
    boolean aksam = false;
    if (saat >= 17) {
        aksam = true;
    }
    return aksam;
}`,
        placeholder: 'Örn: 50',
        acceptedAnswers: ['50', '%50'],
        displayAnswer: '50',
        explanation:
          '19 ≥ 17 olduğu için koşulun yalnızca doğru dalı çalışır (satır kapsamı %100 ama 2 daldan 1’i denendiği için dal kapsamı %50).',
      },
      {
        id: 'se-8-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Zune’un gün çevirme döngüsünde üç karar noktası var: while (gun > 365), if (artikYil(yil)) ve if (gun > 366). Bu kodun çevrimsel karmaşıklığı kaçtır?',
        options: [
          { key: 'A', text: '1' },
          { key: 'B', text: '2' },
          { key: 'C', text: '3' },
          { key: 'D', text: '4' },
        ],
        correctKey: 'D',
        explanation: 'McCabe çevrimsel karmaşıklığı = karar noktası sayısı + 1 = 3 + 1 = 4.',
      },
      {
        id: 'se-8-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Test güdümlü geliştirmede (TDD) haftalık rezervasyon metodu için yeni bir test yazıldı; metot henüz boş liste döndürüyor ve test "expected: <3> but was: <0>" diye kalıyor. Bu hangi adımdır ve sıradaki adım nedir?',
        options: [
          { key: 'A', text: 'Kırmızı; sıradaki adım testi geçirecek en sade kodu yazmak' },
          { key: 'B', text: 'Yeşil; sıradaki adım kodu sadeleştirmek' },
          { key: 'C', text: 'Düzenle; sıradaki adım yeni bir test yazmak' },
          { key: 'D', text: 'Kırmızı; sıradaki adım testi silmek' },
        ],
        correctKey: 'A',
        explanation:
          'Önce kalan bir test yazılır (Kırmızı). Ardından testi geçirecek en sade kod yazılır (Yeşil), en son davranış değişmeden kod sadeleştirilir (Düzenle).',
      },
      {
        id: 'se-8-q8',
        number: 8,
        type: 'mcq',
        prompt:
          'Rezervasyon servisinin, ödeme servisi kaporayı reddettiğinde saati boş bıraktığı denenmek isteniyor. Her testte gerçek para çekmeden bunu denemenin yolu nedir?',
        options: [
          { key: 'A', text: 'Testi yalnız ödeme servisi açıkken çalıştırmak' },
          { key: 'B', text: 'Ödeme arayüzünün yerine kaporayı reddeden sahte bir nesne (mock) koymak' },
          { key: 'C', text: 'Testi kabul testine çevirip işletme sahibine yaptırmak' },
          { key: 'D', text: 'Ödeme kodunu rezervasyon servisinin içine kopyalamak' },
        ],
        correctKey: 'B',
        explanation:
          'Servis ödemeyi arayüz üzerinden istediği için yerine new SahteOdeme(false) koyularak gerçek işlem olmadan ret durumu anında test edilir.',
      },
    ],
  },

  // ================= BÖLÜM 9 =================
  {
    id: 'se-ch-9',
    number: 9,
    title: 'Konfigürasyon Yönetimi (Git & CI/CD)',
    subtitle: 'Git iç yapısı, dallar, birleştirme çakışmaları, SemVer, Knight Capital vakası ve CI/CD',
    overview:
      '“Bende çalışıyordu” bahanesini tarihe gömen Konfigürasyon Yönetimi, dağıtık Git iş akışı, dal ve çakışma çözümü, Anlamsal Sürümleme (SemVer), 45 dakikada 460 milyon dolar kaybettiren Knight Capital vakası ve otomatik CI/CD hatlarını inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-9-1',
        title: 'Aynı Dosya — Konfigürasyon Yönetimi ve Git',
        leadQuestion:
          'Sunucudaki bir ayar dosyası veya kütüphane sürümü geliştiricinin bilgisayarından farklıysa bunu hangi disiplin engeller?',
        paragraphs: [
          'Konfigürasyon Yönetimi, yazılım ürününün her parçasının (kod, ayar dosyası, bağımlılık sürümü, derleme betiği) hangi sürümde hangi hâlde olduğunu kayıt altında tutar ve değişiklikleri denetler.',
          'Linus Torvalds’ın 2005’te geliştirdiği Git, dağıtık bir sürüm kontrol sistemidir. Her kayıt (commit) 40 karakterlik benzersiz SHA-1 özet kimliği taşır (`git log --oneline` bunun ayırt edici ilk 7 karakterini gösterir). Ortak depoda başka birinin yeni kaydı varsa Git `git push` işlemini reddeder; önce `git pull` ile çekip birleştirmenizi ister, kimsenin emeğini sessizce ezmez.',
        ],
      },
      {
        id: 'se-9-2',
        title: 'Aynı Satır — Dallar, Çekme İsteği, Çakışma ve Anlamsal Sürümleme',
        leadQuestion:
          'Bir birleştirme çakışmasında `<<<<<<< HEAD` ile `=======` arasındaki satır kime aittir?',
        paragraphs: [
          'Yeni bir özellik geliştirilirken `git switch -c iptal` ile ayrı dal açılır; iş bitince Çekme İsteği (Pull Request) ile ekip arkadaşları kodu inceler ve `main` dalına birleştirir. İki dal aynı dosyanın aynı satırını değiştirdiyse Git çakışma işaretleri koyar: `<<<<<<< HEAD` ile `=======` arasında o an bulunduğun daldaki satır, `=======` ile `>>>>>>>` arasında ise birleştirilen daldaki satır yazar; son kararı insan verir.',
          'Sürümler Anlamsal Sürümleme (SemVer — `Büyük.Küçük.Yama`) ile numaralanır: hata düzeltmesi Yama sayısını artırır (`2.4.1 → 2.4.2`), geriye uyumlu yeni özellik Küçük sürümü artırıp yamayı sıfırlar (`2.4.2 → 2.5.0`), geriye uyumu bozan değişiklik Büyük sürümü artırır (`3.0.0`).',
        ],
        codeSnippet: {
          title: 'Git Dal, Birleştirme ve Çakışma İşaretçileri',
          subtitle: 'HEAD her zaman o an içinde bulunduğun dalın son kaydını gösterir',
          languageId: 'javascript',
          code: `// Yeni dal açma ve birleştirme akışı:
// git switch -c saha-adi
// git add . && git commit -m "Saha adi guncellendi"
// git switch main && git merge saha-adi

// Çakışma (Merge Conflict) görünümü:
<<<<<<< HEAD
const sahaAdi = "Merkez Kapali Saha";     // Bulunduğun dal (main)
=======
const sahaAdi = "Kuzey Halisaha";          // Birleştirilen dal (saha-adi)
>>>>>>> saha-adi`,
          expectedOutput: 'İşaretçiler silinir, doğru satır seçilir ve yeni commit atılır',
        },
      },
      {
        id: 'se-9-3',
        title: 'Sekiz Sunucu — Knight Capital, Bağımlılık Yönetimi ve CI/CD',
        leadQuestion:
          'Yeni kod 7 sunucuda kusursuz çalışırken tek bir atlanan sunucu 45 dakikada nasıl 460 milyon dolar zarar ettirdi?',
        paragraphs: [
          'Bağımlılıklar elle indirilen dosyalarla değil; Maven (`pom.xml`), Gradle veya `npm` (`package.json`) gibi kilitli sürüm listeleriyle yönetilir. Sürekli Entegrasyon (CI) hattı ortak depoya gelen her kayıtta kodu sıfırdan alır, derler ve bütün testleri çalıştırır. Bir test bile kalırsa hat durur, paket üretilmez ve dakikalar içinde kayıt sahibine haber gider. Sürekli Dağıtım (CD) ise tüm testleri geçen paketi tüm sunuculara otomatik, eksiksiz ve insan hatası olmadan kurar.',
        ],
        caseStudy: {
          title: 'Knight Capital Borsa Felaketi',
          yearOrDate: '1 Ağustos 2012',
          summary:
            'Yeni ticaret yazılımı 8 sunucudan 7’sine elle kuruldu; teknisyen 8. sunucuyu atladı ve kimse doğrulamadı. Yeniden kullanılan bir bayrak 8. sunucuda 2003’ten kalma eski Power Peg işlevini uyandırdı. 45 dakikada 460 milyon doları aşan zarar oluştu ve SEC 12 milyon dolar ceza kesti.',
          engineeringLesson:
            'Sorun yeni kodda değil, hangi sunucuda hangi sürümün çalıştığını bilmeyen elle kurulum sürecindeydi. Otomatik CI/CD bu yüzden zorunludur.',
        },
      },
    ],
    summaryPoints: [
      'Git commit kimliği 40 karakterlik SHA-1’dir; çakışmada HEAD üstte, birleştirilen dal ======= altında durur.',
      'SemVer (Büyük.Küçük.Yama): hata düzeltmesi Yamayı, uyumlu yeni özellik Küçüğü (yamayı sıfırlayarak), kırıcı değişiklik Büyüğü artırır.',
      'CI/CD hattı test kalınca durur ve tüm sunuculara birebir aynı sürümü otomatik kurarak Knight Capital benzeri kazaları önler.',
    ],
    questions: [
      {
        id: 'se-9-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Kullanıcının bildirdiği hata, yazılımcının kendi bilgisayarında çıkmıyor; sunucudaki ayar dosyası ve bir kütüphanenin sürümü farklı. Bu "bende çalışıyordu" sorununu önlemek hangi işin konusudur?',
        options: [
          { key: 'A', text: 'Kod incelemesi' },
          { key: 'B', text: 'Konfigürasyon yönetimi' },
          { key: 'C', text: 'Anlamlı sürümleme' },
          { key: 'D', text: 'Yeniden düzenleme' },
        ],
        correctKey: 'B',
        explanation:
          'Konfigürasyon yönetimi ürünün tüm parçalarının (kod, ayar, kütüphane) sürüm ve ortam durumunu kayıt altında tutar.',
      },
      {
        id: 'se-9-q2',
        number: 2,
        type: 'input',
        prompt: 'git log -1 komutunun gösterdiği tam kayıt kimliği (commit kimliği) kaç karakterdir?',
        placeholder: 'Örn: 40',
        acceptedAnswers: ['40'],
        displayAnswer: '40',
        explanation:
          'Tam SHA-1 kayıt kimliği 40 karakterdir; git log --oneline ayırt edici ilk 7 karakterini gösterir.',
      },
      {
        id: 'se-9-q3',
        number: 3,
        type: 'mcq',
        prompt:
          'Selin ortak depoya gönderirken (git push) "! [rejected] main → main (fetch first)" hatasını alıyor. Deniz az önce aynı dosyanın başka bir satırını değiştirip göndermiş. Selin ne yapmalı?',
        options: [
          { key: 'A', text: 'Önce git pull ile yeni kaydı çekip birleştirmeli, sonra yeniden göndermeli.' },
          { key: 'B', text: 'Gönderimi zorlayıp Deniz’in kaydının üstüne yazmalı.' },
          { key: 'C', text: 'Deposunu silip ortak depoyu yeniden kopyalamalı; kendi kaydı önemsizdir.' },
          { key: 'D', text: 'Deniz’den kaydını geri almasını istemeli; Git aynı dosyada iki değişikliği birleştiremez.' },
        ],
        correctKey: 'A',
        explanation:
          'Git kimsenin işini sessizce ezmez. Selin önce git pull ile Deniz’in kaydını çeker; farklı satırlarda olduğu için Git otomatik birleştirir, ardından yeniden gönderir.',
      },
      {
        id: 'se-9-q4',
        number: 4,
        type: 'input',
        prompt:
          'Ana dalda (main) tek bir kayıt var. Şu komutlar sırayla çalıştırılıyor: git switch -c iptal; iptal dalında iki kayıt; git switch main; main’de başka bir dosyaya bir kayıt; git merge iptal (çakışma yok). git log --oneline main kaç satır gösterir?',
        placeholder: 'Örn: 5',
        acceptedAnswers: ['5'],
        displayAnswer: '5',
        explanation:
          'İlk kayıt (1) + iptal dalındaki 2 kayıt (2) + main’deki yeni kayıt (1) + birleştirme kaydı (1) = 5 satır.',
      },
      {
        id: 'se-9-q5',
        number: 5,
        type: 'mcq',
        prompt:
          'Deniz ana dalda (main) iken git merge saha-adi çalıştırıyor ve çakışma çıkıyor. Dosyada <<<<<<< HEAD ile ======= arasında hangi satır yazar?',
        options: [
          { key: 'A', text: 'saha-adi dalındaki satır' },
          { key: 'B', text: 'İki dalın da değiştirmeden önceki ortak satırı' },
          { key: 'C', text: 'Git’in iki satırdan seçtiği satır' },
          { key: 'D', text: 'Deniz’in bulunduğu ana daldaki satır' },
        ],
        correctKey: 'D',
        explanation:
          'HEAD o an bulunulan dalın (main) son kaydıdır. Üstte ana daldaki satır, ======= altında birleştirilen saha-adi dalındaki satır yazar.',
      },
      {
        id: 'se-9-q6',
        number: 6,
        type: 'input',
        prompt:
          'Halı saha uygulamasının sürümü 2.4.1. Önce bir hata düzeltiliyor, ardından eski sürümleri bozmayan yeni bir özellik ekleniyor. Anlamlı sürümlemeye göre son sürüm numarası nedir?',
        placeholder: 'Örn: 2.5.0',
        acceptedAnswers: ['2.5.0'],
        displayAnswer: '2.5.0',
        explanation:
          'Hata düzeltmesi yamayı artırır: 2.4.2. Geriye uyumlu yeni özellik küçük sürümü artırır ve yamayı sıfırlar: 2.5.0.',
      },
      {
        id: 'se-9-q7',
        number: 7,
        type: 'mcq',
        prompt: 'Knight Capital’in 1 Ağustos 2012’deki 460 milyon doları aşan zararının asıl nedeni neydi?',
        options: [
          { key: 'A', text: 'Yeni kodda bir hesap hatası vardı ve 8 sunucunun hepsinde yanlış emir gönderdi.' },
          { key: 'B', text: 'Borsanın sunucuları çöktü ve emirler kayboldu.' },
          { key: 'C', text: 'Yeni kod 8 sunucudan birine kopyalanmadı; o sunucuda eski bir işlev uyandı ve durmadan emir gönderdi.' },
          { key: 'D', text: 'Yazılımcılar ana dala test edilmemiş bir dal birleştirdi.' },
        ],
        correctKey: 'C',
        explanation:
          'Yeni kod 7 sunucuda doğru çalıştı; 8. sunucu elle kurulumda atlandığı için 2003’ten kalma eski işlev uyandı.',
      },
      {
        id: 'se-9-q8',
        number: 8,
        type: 'mcq',
        prompt:
          'Sürekli entegrasyon hattında ortak depoya yeni bir kayıt geliyor; derleme geçiyor ama test adımı kalıyor. Ne olur?',
        options: [
          { key: 'A', text: 'Paket yine hazırlanır ve sunuculara kurulur; testler yalnız bilgi verir.' },
          { key: 'B', text: 'Hat durur, paket hazırlanmaz; kaydın sahibi dakikalar içinde haber alır ve hata ana dala yerleşmeden düzeltilir.' },
          { key: 'C', text: 'Git kaydı kendiliğinden siler.' },
          { key: 'D', text: 'Kayıt sahibinin bilgisayarında testler yeniden çalıştırılana kadar ortak depo kilitlenir.' },
        ],
        correctKey: 'B',
        explanation:
          'Test adımı kalınca paketleme ve kurulum durur; kaydın sahibine anında bildirim gider ve kusur ana dala yerleşmeden düzeltilir.',
      },
    ],
  },

  // ================= BÖLÜM 10 =================
  {
    id: 'se-ch-10',
    number: 10,
    title: 'Yazılım Bakımı',
    subtitle: 'Y2K, 4 bakım türü, Lehman Evrim Yasaları, Eski Sistemler (Legacy), Teknik Borç ve Refactoring',
    overview:
      'Bir yazılımın yaşam boyu maliyetinin yaklaşık %80’i ilk kurulumdan sonraki bakım döneminde harcanır. Y2K krizini, 4 bakım türünü, Lehman yasalarını, eski COBOL sistemlerini sarmalamayı, Ward Cunningham’ın Teknik Borç benzetmesini ve Martin Fowler’ın Yeniden Düzenleme (Refactoring) disiplinini inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-10-1',
        title: 'İki Bine Girerken — Y2K, 4 Bakım Türü, Lehman Yasaları ve Eski Sistemler',
        leadQuestion:
          'Eski bir COBOL sistemini sıfırdan yeniden yazmak yerine neden sarmalamak (Strangler) çoğu zaman daha güvenlidir?',
        paragraphs: [
          'Bakım dört türe ayrılır:\n1. Düzeltici Bakım (Corrective): Hata/kusur giderme.\n2. Uyarlayıcı Bakım (Adaptive): Uygulamada hata yokken dış çevreye (yeni işletim sistemi, değişen ödeme servisi API’si) uyum sağlama.\n3. İyileştirici Bakım (Perfective): Çalışan yazılıma kullanıcının yeni isteğini (ör. haftalık doluluk raporu) ekleme.\n4. Önleyici Bakım (Preventive): Henüz arıza çıkmadan kodu temizleyip gelecekteki sorunları önleme.',
          'Manny Lehman’ın Evrim Yasaları yazılımın doğasını özetler: (1) Sürekli Değişim Yasası — kullanılan yazılım değişmek zorundadır, yoksa giderek daha az işe yarar; (2) Artan Karmaşıklık Yasası — yazılım değiştikçe karmaşıklaşır, bunu azaltmak için ayrıca emek harcanmadıkça.',
          '1959’dan beri bankalarda çalışan COBOL gibi Eski Sistemleri (Legacy) sıfırdan yeniden yazmak çok risklidir çünkü eski kod yıllar içinde keşfedilmiş belgelenmemiş kuralları ve hata düzeltmelerini taşır. Daha güvenli yol Sarmalamaktır (Wrapping): eski sistem çalışmaya devam ederken önüne modern bir API arayüzü konur ve yeni uygulamalar bu arayüz üzerinden konuşur.',
        ],
        caseStudy: {
          title: '2000 Yılı Problemi (Y2K)',
          yearOrDate: '1 Ocak 2000',
          summary:
            '80 sütunlu delikli kart döneminden kalan bellek tasarrufu yüzünden yıllar 2 basamaklı tutuldu ve başına 19 eklendi. 2000 yılı `00` olunca programlar 1900 okudu; 1998’de açılan hesabın 2001’deki yaşı `01 − 98 = −97` çıktı. Sadece ABD’de yaklaşık 100 milyar dolarlık bakım emeğiyle kriz önlendi.',
          engineeringLesson:
            'Geçici sanılan kısa yollar ve kısıtlar, yazılımlar onlarca yıl yaşadığı için devasa bakım maliyetlerine dönüşür.',
        },
      },
      {
        id: 'se-10-2',
        title: 'Kestirme — Teknik Borç ve Yeniden Düzenleme (Refactoring)',
        leadQuestion:
          'Bir değişikliğin “yeniden düzenleme (refactoring)” sayılabilmesi için hangi koşulu sağlaması şarttır?',
        paragraphs: [
          'Ward Cunningham 1992’de WyCash projesinde Teknik Borç (Technical Debt) benzetmesini ortaya attı: işi yetiştirmek için kodu çabuk ama dağınık yazmak borç almaya benzer. Borç zamanında ödenmezse her yeni özellikte karmaşık kodu anlamak için ödenen fazladan zaman “faiz” olur.',
          'Martin Fowler’ın 1999’da sistemleştirdiği Yeniden Düzenleme (Refactoring), yazılımın dışarıdan görünen davranışını HİÇ değiştirmeden iç yapısını iyileştirmektir. Örneğin üç farklı yerde geçen sihirli `360` sayısına `IPTAL_SINIRI` adını verip hesabı tek metotta toplamak yeniden düzenlemedir; iptal sınırını 6 saatten 3 saate indirmek ise davranışı değiştirdiği için yeniden düzenleme değildir. Yeniden düzenlemenin emniyet kemeri otomatik testlerdir.',
        ],
        codeSnippet: {
          title: 'Yeniden Düzenlenmiş IptalServisi (Java)',
          subtitle: 'Sihirli sayı (360) kaldırılıp sorumluluk Rezervasyon’a devredilir',
          languageId: 'java',
          code: `public class IptalServisi {
    public int iadeTutari(Rezervasyon r, LocalDateTime an, int kapora) {
        return r.kaporaYanarMi(an) ? 0 : kapora;
    }
}`,
          expectedOutput: 'Maç 20.00, iptal 13.30 (6 sa 30 dk kaldı), kapora = 500 → 500',
        },
      },
    ],
    summaryPoints: [
      '4 Bakım Türü: Düzeltici (hata), Uyarlayıcı (çevre değişimi), İyileştirici (yeni istek), Önleyici (erken temizlik).',
      'Lehman yasaları: kullanılan yazılım sürekli değişir ve ayrıca emek harcanmazsa sürekli karmaşıklaşır.',
      'Yeniden düzenleme (Refactoring), dış davranışı hiç değiştirmeden iç yapıyı test güvencesiyle sadeleştirmektir.',
    ],
    questions: [
      {
        id: 'se-10-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Eski bir programda yıl iki basamakla saklanıyor ve program yılı okurken başına 19 ekliyor. 1 Ocak 2000’de kayda düşen tarih programda hangi yıl olarak okunur?',
        options: [
          { key: 'A', text: '2000' },
          { key: 'B', text: '1900' },
          { key: 'C', text: '1999' },
          { key: 'D', text: '0100' },
        ],
        correctKey: 'B',
        explanation: '2000 kayıtta 00 olarak tutulur. Program başına 19 ekleyince 1900 okur.',
      },
      {
        id: 'se-10-q2',
        number: 2,
        type: 'input',
        prompt:
          'Aynı programda 1998’de açılmış bir hesabın 2001’deki yaşı, iki basamaklı yıllarla (bugünün yılından açılış yılı çıkarılarak) hesaplanıyor. Program kaç bulur?',
        placeholder: 'Örn: -97',
        acceptedAnswers: ['-97', '–97', '−97'],
        displayAnswer: '-97',
        explanation: '1998 kayıtta 98, 2001 kayıtta 01’dir. Program 1 − 98 = −97 bulur (doğru yaş 3 yıldır).',
      },
      {
        id: 'se-10-q3',
        number: 3,
        type: 'mcq',
        prompt:
          'Halı saha uygulamasının kaporayı tahsil ettiği ödeme servisi, servis arayüzünü değiştirdi. Uygulama yeni arayüze göre güncelleniyor. Bu hangi tür bakımdır?',
        options: [
          { key: 'A', text: 'Düzeltici bakım' },
          { key: 'B', text: 'İyileştirici bakım' },
          { key: 'C', text: 'Uyarlayıcı bakım' },
          { key: 'D', text: 'Önleyici bakım' },
        ],
        correctKey: 'C',
        explanation: 'Uygulamada hata ya da yeni istek yok; dış çevre değiştiği için uyum sağlamak uyarlayıcı bakımdır.',
      },
      {
        id: 'se-10-q4',
        number: 4,
        type: 'mcq',
        prompt:
          'Halı saha işletmeleri, sahalarının haftalık doluluğunu gösteren yeni bir rapor ekranı istiyor. Ekranın eklenmesi hangi tür bakımdır?',
        options: [
          { key: 'A', text: 'İyileştirici bakım' },
          { key: 'B', text: 'Düzeltici bakım' },
          { key: 'C', text: 'Uyarlayıcı bakım' },
          { key: 'D', text: 'Önleyici bakım' },
        ],
        correctKey: 'A',
        explanation: 'Çalışan yazılıma kullanıcının yeni bir isteğini eklemek iyileştirici bakımdır.',
      },
      {
        id: 'se-10-q5',
        number: 5,
        type: 'mcq',
        prompt: 'Lehman’ın artan karmaşıklık yasası ne söyler?',
        options: [
          { key: 'A', text: 'Kullanılan bir yazılım hiç değiştirilmezse zamanla daha basit hâle gelir.' },
          { key: 'B', text: 'Yazılımın karmaşıklığı ancak yeni özellik eklenmezse artar.' },
          { key: 'C', text: 'Yazılım, ilk sürümünden sonra karmaşıklaşmaz; karmaşıklık tasarımda belirlenir.' },
          { key: 'D', text: 'Yazılım değiştikçe karmaşıklaşır, bunu azaltmak için ayrıca emek harcanmadıkça.' },
        ],
        correctKey: 'D',
        explanation:
          'Lehman’ın ikinci yasasına göre her değişiklik yazılımı biraz daha karmaşık yapar; bu yalnızca karmaşıklığı azaltmaya ayrıca emek harcanırsa durur.',
      },
      {
        id: 'se-10-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Bir bankanın COBOL ile yazılmış eski sistemi olduğu gibi çalışmaya devam ediyor. Önüne yeni bir arayüz konuyor, yeni mobil uygulama eski sisteme bu arayüzden ulaşıyor. Bu yaklaşımın adı nedir?',
        options: [
          { key: 'A', text: 'Yeniden yazmak' },
          { key: 'B', text: 'Sarmalamak' },
          { key: 'C', text: 'Yeniden düzenleme' },
          { key: 'D', text: 'Düzeltici bakım' },
        ],
        correctKey: 'B',
        explanation:
          'Eski sistemi olduğu gibi bırakıp önüne yeni bir arayüz koymak sarmalamaktır; sıfırdan yeniden yazmaya göre çok daha düşük risklidir.',
      },
      {
        id: 'se-10-q7',
        number: 7,
        type: 'mcq',
        prompt: 'Halı saha uygulamasında yapılan dört değişiklikten hangisi bir yeniden düzenlemedir (refactoring)?',
        options: [
          { key: 'A', text: 'Kodda üç yerde geçen 360 sayısına IPTAL_SINIRI adını verip hesabı tek bir metotta toplamak' },
          { key: 'B', text: 'İptal sınırını 6 saatten 3 saate indirmek' },
          { key: 'C', text: 'Aynı saate iki rezervasyon alınmasına yol açan hatayı gidermek' },
          { key: 'D', text: 'Uygulamaya haftalık rezervasyonu eklemek' },
        ],
        correctKey: 'A',
        explanation:
          'Yeniden düzenleme dışarıdan görünen davranışı değiştirmeden iç yapıyı iyileştirir. Sayıya ad vermek ve kopyaları tek metotta toplamak sonucu hiç değiştirmez.',
      },
      {
        id: 'se-10-q8',
        number: 8,
        type: 'input',
        prompt:
          'Yeniden düzenlenmiş IptalServisi’nde iadeTutari(r, an, 500) çağrılıyor. Maç 20.00’de başlıyor, iptal aynı gün 13.30’da yapılıyor. Metot kaç döndürür?',
        placeholder: 'Örn: 500',
        acceptedAnswers: ['500'],
        displayAnswer: '500',
        explanation:
          '13.30’dan 20.00’ye 6 saat 30 dakika vardır. Süre 6 saatlik sınırdan az olmadığı için kapora yanmaz ve metot 500 döndürür.',
      },
    ],
  },

  // ================= BÖLÜM 11 =================
  {
    id: 'se-ch-11',
    number: 11,
    title: 'Proje Yönetimi',
    subtitle: 'Proje Üçgeni, Brooks Yasası, WBS, Gantt, Kritik Yol (CPM), PERT, Risk, COCOMO ve Planlama Pokeri',
    overview:
      'Geciken bir projeye yeni yazılımcı eklemek projeyi neden daha da geciktirir? Proje üçgenini, iletişim yolu formülünü, Kritik Yol (CPM) ve PERT hesaplarını, risk önceliklendirmeyi, COCOMO emek tahminini ve Belirsizlik Konisini uygulamalı öğreniyoruz.',
    labKind: 'project-metrics',
    topics: [
      {
        id: 'se-11-1',
        title: 'Geciken Proje — Proje Üçgeni ve Brooks Yasası',
        leadQuestion:
          '8 kişilik bir ekipte herkes herkesle konuşuyorsa kaç iletişim yolu oluşur?',
        paragraphs: [
          'Her proje üç ucu birbirine bağlı Proje Üçgeni içinde yürür: Kapsam (ne yapılacak), Süre (ne zaman bitecek) ve Maliyet (ekip/bütçe). Süreyi ve ekibi değiştirmeden yetişmek istiyorsanız Kapsamı daraltırsınız (ör. hatırlatma özelliğini sonraki sürüme bırakmak).',
          'IBM OS/360’ın yöneticisi Fred Brooks, 1975’teki efsane kitabı “The Mythical Man-Month”ta Adam-Ay yanılgısını çürüttü: “12 adam-aylık iş 6 kişiyle 2 ayda biter” hesabı ancak kimsenin birbiriyle konuşması gerekmeyen işlerde (tarlada buğday biçmek gibi) tutar. Yazılımda yeni gelen kişiyi alıştırmak kıdemlilerin zamanını yer ve iletişim yolları `n(n − 1) / 2` hızıyla karesel artar (4 kişide 6 yol, 8 kişide 28 yol!). Brooks Yasası: “Geciken bir yazılım projesine kişi eklemek onu daha da geciktirir.”',
        ],
      },
      {
        id: 'se-11-2',
        title: 'Kaç Hafta? — WBS, Gantt, Kritik Yol (CPM), PERT ve Risk',
        leadQuestion:
          'Bir projedeki işlerin toplamı 20 hafta tuttuğu hâlde proje neden 14 haftada bitebilir?',
        paragraphs: [
          'İşler İş Kırılım Yapısı (WBS) ile parçalara ayrılır, hangisinin hangisini beklediği Bağımlılık Ağında çizilir ve Henry Gantt’ın (1910’lar) Gantt Şemasında takvime dizilir.',
          'Kritik Yol Yöntemi (CPM, 1957 DuPont): Paralel yürüyebilen işler olduğu için proje süresi işlerin toplamı değil, baştan sona en uzun zincirin (Kritik Yol) süresidir. Kritik yoldaki tek bir işin 1 hafta gecikmesi tüm projeyi 1 hafta geciktirir; kritik yolda olmayan işlerin ise Payı (Slack/Float) vardır.',
          'PERT (1958 Polaris): Tek tahmin yerine En İyi (O), En Olası (M) ve En Kötü (P) süreler alınır: `Beklenen Süre = (O + 4M + P) / 6`. Risk Listesi ise olasılıkla değil Beklenen Bedelle (`Olasılık × Etki`) sıralanır.',
        ],
      },
      {
        id: 'se-11-3',
        title: 'Henüz Kod Yok — İşlev Noktası, COCOMO, Planlama Pokeri ve Belirsizlik Konisi',
        leadQuestion:
          'Planlama pokerinde ekip üyeleri puan kartlarını neden gizli seçip aynı anda açar?',
        paragraphs: [
          'Kod satırı sayısı yanıltıcıdır (Dijkstra’nın uyarısı: az satır daha iyi tasarım olabilir). Bu yüzden Allan Albrecht’in 1979 İşlev Noktası (Function Points) ve Barry Boehm’un 1981 COCOMO modeli geliştirildi. Temel organik COCOMO formülü: `Emek = 2,4 × (KLOC)^1,05` adam-ay (5 bin satırda `5^1,05 ≈ 5,42 → 2,4 × 5,42 ≈ 13` adam-ay). Üs 1’den büyük olduğu için kod iki katına çıkınca emek iki katından fazla büyür.',
          'Çevik ekipler saat yerine Fibonacci sayılarıyla (1, 2, 3, 5, 8, 13) göreli Hikâye Puanı verir. Planlama Pokerinde herkes kartını kapalı seçip aynı anda açar ki ilk söylenen sayı herkesi peşinden sürüklemesin (çıpalama önyargısı). Projenin başında tahmin hatası Belirsizlik Konisi gereği ×4 ile ×1/4 arasındadır; ilerledikçe koni daralır.',
        ],
      },
    ],
    summaryPoints: [
      'İletişim yolu = n(n − 1) / 2. Geciken projeye yeni kişi eklemek alışma + iletişim yükü yüzünden projeyi daha da geciktirir.',
      'Proje bitişi Kritik Yol (en uzun bağımlılık zinciri) kadardır; PERT = (O + 4M + P) / 6; Risk = Olasılık × Etki.',
      'COCOMO temel emek = 2,4 × (KLOC)^1,05; Planlama Pokerinde eşzamanlı kart açma ilk söylenen sayının etkisini önler.',
    ],
    questions: [
      {
        id: 'se-11-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Halı saha uygulaması gecikti. Ekip, açılışı ertelemeden ve kimseyi işe almadan yetişmek için hatırlatma özelliğini sonraki sürüme bırakıyor. Proje üçgeninin hangi ucunu değiştirmiş olur?',
        options: [
          { key: 'A', text: 'Süre' },
          { key: 'B', text: 'Maliyet' },
          { key: 'C', text: 'Kapsam' },
          { key: 'D', text: 'Risk' },
        ],
        correctKey: 'C',
        explanation:
          'Ne yapılacağı yani kapsam daraltıldı (bir özellik çıkarıldı); süre ve maliyet sabit kaldı.',
      },
      {
        id: 'se-11-q2',
        number: 2,
        type: 'mcq',
        prompt: 'Brooks’a göre "12 adam-aylık iş 6 kişiyle 2 ayda biter" hesabı hangi iş için doğrudur?',
        options: [
          { key: 'A', text: 'Kimsenin birbiriyle konuşması gerekmeden bölüşülebilen iş' },
          { key: 'B', text: 'Ekibin en deneyimli kişilerine verilen iş' },
          { key: 'C', text: 'Bir sonraki işin beklediği, sıralı iş' },
          { key: 'D', text: 'Kritik yolda olmayan, payı olan iş' },
        ],
        correctKey: 'A',
        explanation:
          'Adam-ay hesabı yalnız iletişim gerektirmeden bağımsız bölünebilen işlerde (buğday biçmek gibi) tutar.',
      },
      {
        id: 'se-11-q3',
        number: 3,
        type: 'input',
        prompt: 'Ekipte herkes herkesle konuşabiliyorsa, 8 kişilik bir ekipte kaç iletişim yolu vardır? Yalnız sayıyı yaz.',
        placeholder: 'Örn: 28',
        acceptedAnswers: ['28'],
        displayAnswer: '28',
        explanation: 'İletişim yolu n(n − 1) / 2 = 8 × 7 / 2 = 28.',
      },
      {
        id: 'se-11-q4',
        number: 4,
        type: 'mcq',
        prompt: 'Planlama pokerinde herkes kartını kapalı seçer ve kartlar aynı anda açılır. Bunun asıl amacı nedir?',
        options: [
          { key: 'A', text: 'Toplantıyı kısaltmak için konuşmayı tamamen kaldırmak' },
          { key: 'B', text: 'En yüksek kartı açanın puanını doğrudan kabul etmek' },
          { key: 'C', text: 'Puanı saate çevirmeyi kolaylaştırmak' },
          { key: 'D', text: 'İlk söylenen sayının herkesi peşinden sürüklemesini önlemek' },
        ],
        correctKey: 'D',
        explanation:
          'Kartlar aynı anda açıldığı için kimse başkasının sayısından etkilenmez; ardından farklı kart açanlar nedenini tartışır.',
      },
      {
        id: 'se-11-q5',
        number: 5,
        type: 'input',
        prompt:
          'Bir projenin işleri: A 3 hafta (önce yok), B 2 hafta (A’dan sonra), C 4 hafta (A’dan sonra), D 1 hafta (B’den sonra), E 2 hafta (C ve D’den sonra). Proje en erken kaç haftada biter? Yalnız sayıyı yaz.',
        placeholder: 'Örn: 9',
        acceptedAnswers: ['9'],
        displayAnswer: '9',
        explanation:
          'İki zincir var: A–B–D–E = 3 + 2 + 1 + 2 = 8 hafta; A–C–E = 3 + 4 + 2 = 9 hafta. En uzun zincir (kritik yol) 9 haftadır.',
      },
      {
        id: 'se-11-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Aynı projede (A 3, B 2 A’dan sonra, C 4 A’dan sonra, D 1 B’den sonra, E 2 C ve D’den sonra) hangi işin 1 haftalık gecikmesi projenin bitişini değiştirmez?',
        options: [
          { key: 'A', text: 'A' },
          { key: 'B', text: 'B' },
          { key: 'C', text: 'C' },
          { key: 'D', text: 'E' },
        ],
        correctKey: 'B',
        explanation:
          'Kritik yol A–C–E (9 hafta) olduğundan A, C veya E gecikirse proje uzar. B ise 8 haftalık A–B–D–E zincirindedir ve 1 haftalık payı vardır.',
      },
      {
        id: 'se-11-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Risk listesinde üç risk var: ödeme servisinin sözleşmesi gecikir (%20, etkisi 5 hafta), test telefonları geç gelir (%60, etkisi 1 hafta), veritabanı sunucusu değişir (%10, etkisi 8 hafta). Liste beklenen bedele göre sıralanırsa en üstte hangisi olur?',
        options: [
          { key: 'A', text: 'Test telefonları geç gelir' },
          { key: 'B', text: 'Veritabanı sunucusu değişir' },
          { key: 'C', text: 'Ödeme servisinin sözleşmesi gecikir' },
          { key: 'D', text: 'Üçünün bedeli eşittir' },
        ],
        correctKey: 'C',
        explanation:
          'Beklenen bedel = Olasılık × Etki: Sözleşme 0,2 × 5 = 1,0 hafta; Test telefonları 0,6 × 1 = 0,6 hafta; Veritabanı 0,1 × 8 = 0,8 hafta. En yüksek 1,0 hafta ile ödeme servisinin sözleşmesidir.',
      },
      {
        id: 'se-11-q8',
        number: 8,
        type: 'input',
        prompt:
          'COCOMO’nun küçük, deneyimli ekipler için temel formülü emek = 2,4 · (bin satır)^1,05 adam-ay. 5 bin satırlık bir uygulama için emek yaklaşık kaç adam-aydır? En yakın tamsayıyı yaz.',
        placeholder: 'Örn: 13',
        acceptedAnswers: ['13'],
        displayAnswer: '13',
        explanation: '5^1,05 ≈ 5,42; 2,4 × 5,42 ≈ 13,0 adam-ay.',
      },
    ],
  },

  // ================= BÖLÜM 12 =================
  {
    id: 'se-ch-12',
    number: 12,
    title: 'Kalite ve Süreç İyileştirme',
    subtitle: 'ISO/IEC 25010 (2023), Kalite Kontrol vs Güvence, ISO 9001, CMMI V3.0, SPICE ve PUKÖ',
    overview:
      'İki yazılım şirketi “biz yazılımı iyi yapıyoruz” diyorsa bunu kanıtlarla nasıl ölçeriz? ISO/IEC 25010’un 2023’te 9 özelliğe çıkan kalite ağacını, ürün kontrolü ile süreç güvencesi ayrımını, ISO 9001’i, CMMI’ın 5 olgunluk düzeyini ve PUKÖ (PDCA) döngüsünü öğreniyoruz.',
    labKind: 'quality-cmmi',
    topics: [
      {
        id: 'se-12-1',
        title: 'İyi Yazılım — ISO/IEC 25010, Kalite Kontrol, Kalite Güvencesi ve ISO 9001',
        leadQuestion:
          'ISO/IEC 25010’un Kasım 2023 güncellemesinde eklenen 9. kalite özelliği nedir ve Güvenlik’ten farkı ne?',
        paragraphs: [
          '“İyi yazılım” öznel kalmasın diye uluslararası ISO/IEC 25010 standardı kaliteyi parçalara böler. 2011 sürümünde 8 özellik vardı; Kasım 2023 sürümünde 9 özelliğe çıktı: İşlevsel Uygunluk, Performans Verimliliği, Uyumluluk, Etkileşim Yeteneği (eski Kullanılabilirlik), Güvenilirlik (aksaklıkta doğru çalışıp veri kaybetmeme), Güvenlik (kötü niyetli saldırıya koruma), Bakım Yapılabilirlik, Esneklik (eski Taşınabilirlik) ve yeni eklenen 9. özellik: Emniyet (Safety — sistemin insana, mala veya çevreye zarar vermemesi; ör. ilaç pompasının fazla doz vermemesi).',
          'Kalite Kontrol (QC) ÜRÜNE bakar ve kusuru bulur (birim testi, kod incelemesi, hata bulma). Kalite Güvencesi (QA) ise SÜRECE bakar: standartlar yazılı mı, son 40 değişikliğin kaçında inceleme/test kaydı var? ISO 9001 belgesi ürünün sıfır kusurlu olduğunu değil, şirketin süreçlerini yazdığını ve yazdığı gibi çalıştığını gösterir (yazılım kılavuzu: ISO/IEC/IEEE 90003).',
        ],
      },
      {
        id: 'se-12-2',
        title: 'Teklifler — CMMI 5 Olgunluk Düzeyi, SPICE ve PUKÖ (PDCA)',
        leadQuestion:
          'Her projesini ayrı ayrı planlayıp izleyen ama şirket geneli tek ortak yazılı süreci olmayan kurum CMMI’da kaçıncı düzeydedir?',
        paragraphs: [
          '1984’te Carnegie Mellon Üniversitesinde kurulan SEI ve Watts Humphrey’nin öncülüğünde geliştirilen CMM (1991) bugün CMMI V3.0 olarak 5 olgunluk düzeyi tanımlar (düzey atlanamaz):\n1. Başlangıç (Initial): Kişisel kahramanlığa bağlı, öngörülemez.\n2. Yönetilen (Managed): Her proje planlanır ve izlenir, ama ekipler farklı yöntem kullanır.\n3. Tanımlı (Defined): Şirketin bütün projeleri için yazılı tek ortak süreci vardır.\n4. Nicel Yönetilen (Quantitatively Managed): Süreç sayılarla (ör. 1.000 satırdaki kusur) ölçülüp izlenir.\n5. İyileştiren (Optimizing): Bu ölçümlere bakılarak süreç sürekli iyileştirilir.',
          'Avrupa ve otomotivde yaygın SPICE (ISO/IEC 15504 / 33000) benzer süreç olgunluğunu ölçer. Sürekli iyileştirmenin motoru PUKÖ (PDCA) döngüsüdür: Planla → Uygula → Kontrol Et → Önlem Al. Örneğin bir ekipte 25 değişikliğin 5’i (%20) canlıya hata taşırken “testsiz birleştirme yok” kuralı denenip 2/25’e (%8) inerse hata oranı 12 yüzde puan düşer ve kural yazılı sürece girer.',
        ],
        table: {
          caption: 'CMMI V3.0 — Beş Süreç Olgunluk Düzeyi',
          headers: ['Düzey', 'Adı', 'Kurumun Temel Özelliği'],
          rows: [
            ['1', 'Başlangıç', 'Süreç belirsiz; başarı bireysel çabaya bağlıdır'],
            ['2', 'Yönetilen', 'Her proje kendi içinde planlanır ve izlenir; ortak kurumsal süreç henüz yoktur'],
            ['3', 'Tanımlı', 'Şirketin tüm projeleri için yazılı tek bir ortak süreç uygulanır'],
            ['4', 'Nicel Yönetilen', 'Süreç istatistiksel ölçütlerle (kusur/KLOC, çevrim süresi) izlenir'],
            ['5', 'İyileştiren', 'Ölçüm verileriyle süreçler sürekli ve sistematik biçimde iyileştirilir'],
          ],
        },
      },
    ],
    summaryPoints: [
      'ISO/IEC 25010 (2023) 9 özellik içerir; Güvenlik saldırıya karşı korur, Emniyet (Safety) insana/çevreye zararı önler.',
      'Kalite Kontrol ürünü dener; Kalite Güvencesi ve ISO 9001 sürecin yazılı kurallara uygun yürütülmesini denetler.',
      'CMMI düzeyleri (1 Başlangıç → 2 Yönetilen → 3 Tanımlı → 4 Nicel Yönetilen → 5 İyileştiren) atlanmadan PUKÖ ile ilerler.',
    ],
    questions: [
      {
        id: 'se-12-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Halı saha uygulamasının sunucusu gece çöktü. Yeniden açıldığında o güne ait rezervasyonların hiçbiri kaybolmamıştı. Bu, ISO/IEC 25010’un hangi kalite özelliğiyle ilgilidir?',
        options: [
          { key: 'A', text: 'Güvenlik' },
          { key: 'B', text: 'Uyumluluk' },
          { key: 'C', text: 'Güvenilirlik' },
          { key: 'D', text: 'Performans verimliliği' },
        ],
        correctKey: 'C',
        explanation:
          'Sistemin aksaklık karşısında doğru çalışmayı sürdürmesi ve veriyi kaybetmemesi güvenilirliktir (reliability).',
      },
      {
        id: 'se-12-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Bir ilaç pompasının yazılımı, hastaya hiçbir koşulda ayarlanandan fazla doz vermemelidir. Bu istek ISO/IEC 25010’un 2023 sürümünde hangi özelliğe girer?',
        options: [
          { key: 'A', text: 'Güvenlik' },
          { key: 'B', text: 'Emniyet' },
          { key: 'C', text: 'İşlevsel uygunluk' },
          { key: 'D', text: 'Esneklik' },
        ],
        correctKey: 'B',
        explanation:
          'Emniyet (Safety), sistemin insana, mala veya çevreye zarar vermemesidir; 2023 sürümünde dokuzuncu özellik olarak eklendi.',
      },
      {
        id: 'se-12-q3',
        number: 3,
        type: 'mcq',
        prompt: 'Aşağıdakilerden hangisi kalite kontrol değil, kalite güvencesi işidir?',
        options: [
          { key: 'A', text: 'İptal metodu için birim testi yazıp çalıştırmak' },
          { key: 'B', text: 'Bir ekip arkadaşının değişikliğini satır satır okuyup kusur aramak' },
          { key: 'C', text: 'Uygulamayı açıp ödeme ekranındaki hatayı bulmak' },
          { key: 'D', text: 'Son değişikliklerin kayıtlarına bakıp her birinin incelenip incelenmediğini denetlemek' },
        ],
        correctKey: 'D',
        explanation:
          'Test ve kod incelemesi ürüne bakar (kalite kontrol). Kayıtlara bakıp inceleme kuralının uygulanıp uygulanmadığını denetlemek süreci izleyen kalite güvencesidir.',
      },
      {
        id: 'se-12-q4',
        number: 4,
        type: 'input',
        prompt:
          'Bir denetçi ekibin son 40 değişikliğini açıyor. 34’ünde inceleme ve test kaydı var. "Birleştirmeden önce inceleme ve test" kuralı yüzde kaç uygulanıyor? (Yalnız sayıyı yaz.)',
        placeholder: 'Örn: 85',
        acceptedAnswers: ['85', '%85'],
        displayAnswer: '85',
        explanation: '34 ÷ 40 = 0,85, yani %85. Kaydı olmayan 6 değişiklik denetim bulgusu olarak yazılır.',
      },
      {
        id: 'se-12-q5',
        number: 5,
        type: 'mcq',
        prompt: 'Bir yazılım şirketi ISO 9001 belgesi aldı. Bu belge neyi gösterir?',
        options: [
          { key: 'A', text: 'Şirketin süreçlerini yazdığını ve yazdığı gibi çalıştığını' },
          { key: 'B', text: 'Şirketin ürünlerinde hiç kusur olmadığını' },
          { key: 'C', text: 'Şirketin CMMI’da 5. düzeyde olduğunu' },
          { key: 'D', text: 'Ürünün ISO/IEC 25010’un 9 özelliğinin hepsini karşıladığını' },
        ],
        correctKey: 'A',
        explanation:
          'ISO 9001 bir kalite yönetim sistemi belgesidir: ürünün kusursuz olduğunu değil, şirketin süreçlerini yazdığını ve yazdığı gibi çalıştığını gösterir.',
      },
      {
        id: 'se-12-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Bir şirkette her proje planlanıp izleniyor, ama şirketin bütün projeleri için yazılı ortak bir süreci yok; her ekip kendi yöntemini kullanıyor. Şirket CMMI’ın hangi düzeyindedir?',
        options: [
          { key: 'A', text: '1. düzey: başlangıç' },
          { key: 'B', text: '2. düzey: yönetilen' },
          { key: 'C', text: '3. düzey: tanımlı' },
          { key: 'D', text: '4. düzey: nicel yönetilen' },
        ],
        correctKey: 'B',
        explanation:
          'Her projenin kendi içinde planlanıp izlenmesi 2. düzey (yönetilen) işidir. 3. düzey (tanımlı) için tüm projeler için ortak yazılı süreç şarttır.',
      },
      {
        id: 'se-12-q7',
        number: 7,
        type: 'input',
        prompt:
          'Bir şirketin yazılı tek bir süreci var ve süreç sayılarla izleniyor: her 1.000 satırdaki kusur sayısı ölçülüyor. Ama bu sayılara bakılarak süreç henüz iyileştirilmiyor. Şirket CMMI’ın kaçıncı düzeyindedir? (Yalnız sayıyı yaz.)',
        placeholder: 'Örn: 4',
        acceptedAnswers: ['4'],
        displayAnswer: '4',
        explanation:
          'Sürecin sayılarla izlenmesi 4. düzeyin (nicel yönetilen) işidir; bu sayılarla sürekli iyileştirme 5. düzeydir.',
      },
      {
        id: 'se-12-q8',
        number: 8,
        type: 'input',
        prompt:
          'Bir ekipte bir ayda 25 değişiklikten 5’i canlıdaki uygulamaya hata taşıdı. PUKÖ döngüsüyle "testsiz birleştirme yok" kuralı denendi; sonraki ay 25 değişiklikten 2’si hata taşıdı. Hata oranı yüzde kaç puan düştü? (Yalnız sayıyı yaz.)',
        placeholder: 'Örn: 12',
        acceptedAnswers: ['12'],
        displayAnswer: '12',
        explanation: 'Önce 5/25 = %20, sonra 2/25 = %8; düşüş 20 − 8 = 12 yüzde puandır.',
      },
    ],
  },
];
