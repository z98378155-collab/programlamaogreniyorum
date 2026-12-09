import type { ExtendedChapterContent } from './types';

export const SQL_EXTENDED_B: Record<string, ExtendedChapterContent> = {
  'sql-ch5': {
    page1ExtendedTheory: [
      '**Normalizasyon**, veri tekrarını ve güncelleme/silme çelişkilerini önlemek için tabloları kurallı biçimde bölme tekniğidir: **1NF** her hücrenin tek, atomik bir değer taşımasını (`"Matematik, Fizik"` gibi virgüllü listeler yasak) ve tekrarlayan grup olmamasını ister. **2NF** (1NF + bileşik anahtarın yalnızca bir parçasına bağlı sütun kalmaması — kısmi bağımlılığı kaldırma). **3NF** ise anahtar olmayan bir sütunun yine anahtar olmayan başka bir sütuna bağlı olmasını (**geçişli bağımlılık** — ör. `siparis` tablosunda `musteri_id -> musteri_sehri` tutulması) ayrı tabloya taşıyarak çözer.',
      'PostgreSQL / Supabase şema tasarımında ayrıca **UPSERT (`INSERT ... ON CONFLICT (anahtar) DO UPDATE SET ...`)** komutuyla kayıt varsa güncelleyen, yoksa ekleyen atomik yazım yapılır; esnek yarı-yapılandırılmış özellikler için ise **`JSONB`** sütunu ve GIN indeksi kullanılır.',
    ],
    page1ArchitectureNotes: [
      '1NF Atomiklik Kuralı: Aynı hücreye birden fazla telefon veya etiket koymak yerine ayrı çocuk tablo veya PostgreSQL’de gerekliyse indekslenebilir dizi/JSONB seçilir.',
      '3NF Geçişli Bağımlılık: Bir tablo içinde yalnızca "anahtara, bütün anahtara ve sadece anahtara" bağımlı sütunlar kalmalıdır.',
      'UPSERT Yarış Koruması: Önce `SELECT` yapıp yoksa `INSERT` atmak eşzamanlı isteklerde çakışma yaratır; `ON CONFLICT DO UPDATE` tek atomik sorgudur.',
      '`JSONB` vs `JSON`: PostgreSQL’de `JSONB` ikili ayrıştırılmış depolanır, boşlukları atar ve GIN indeksle milisaniyede sorgulanır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Aşırı Normalizasyon (Denormalizasyon Dengesi): Raporlama ve analitik sistemlerde 8 tabloyu sürekli `JOIN` etmek yavaşladığında, sipariş anındaki birim fiyatı (`satis_fiyati`) tarihçe kaybolmasın diye sipariş satırı tablosunda saklamak bilinçli ve doğru bir tasarım tercihidir.',
      'GIN İndeksle `JSONB` Sorgusu: `CREATE INDEX idx_ozellik ON urunler USING GIN (ozellikler);` sonrası `ozellikler @> \'{"renk": "Pembe"}\'` anında çalışır.',
    ],
    page2ReferenceRows: [
      {
        item: '1NF · 2NF · 3NF Kuralları',
        syntaxOrRule: '1NF (Atomik) -> 2NF (Kısmi Bağ. Yok) -> 3NF (Geçişli Bağ. Yok)',
        runtimeBehavior: 'Tekrarlayan veriyi ve güncelleme/silme tutarsızlıklarını şemadan temizler.',
        engineeringNote: 'Tarihçe koruması gereken fatura fiyatı gibi değerler 3NF istisnası olarak kopyalanabilir.',
      },
      {
        item: 'PostgreSQL UPSERT & JSONB',
        syntaxOrRule: 'INSERT INTO ... ON CONFLICT (id) DO UPDATE SET ... | JSONB @> \'{...}\'',
        runtimeBehavior: 'Çakışmasız ekle/güncelle işlemi yürütür ve esnek şemalı JSON veriyi indeksler.',
        engineeringNote: '`EXCLUDED.sutun` yeni gelen değerlere erişmek için kullanılır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Bir sütunun içine virgülle ayrılmış çoklu değerler koyma (1NF ihlali).',
      'Anahtar olmayan sütundan başka bir sütun türetilebiliyorsa (ör. `ilce -> il`) ayrı tabloya ayır (3NF).',
      '`ON CONFLICT` hedef sütununda mutlaka `PRIMARY KEY` veya `UNIQUE` kısıtlaması bulunmalıdır.',
      'Esnek özellikler için PostgreSQL’de düz `JSON` yerine daima `JSONB` seç.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: 3NF Sipariş Şeması ve Atomik PostgreSQL UPSERT + JSONB',
    page3RealWorldScenarioBody: [
      'Kullanıcı tercihlerini `ON CONFLICT (user_id) DO UPDATE` ile yarış durumu olmadan güncelleyip `JSONB` içeren operatörünü inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'PostgreSQL UPSERT (ON CONFLICT) ve JSONB Örneği',
    page3SecondaryCode: `INSERT INTO kullanici_ayarlari (user_id, tercihler)
VALUES (10, '{"tema": "pembe", "bildirim": true}'::jsonb)
ON CONFLICT (user_id)
DO UPDATE SET tercihler = EXCLUDED.tercihler;

SELECT user_id FROM kullanici_ayarlari WHERE tercihler @> '{"tema": "pembe"}';`,
    page3SecondaryOutput: `-- Kayit varsa guncellenir yoksa eklenir; JSONB @> filtresi GIN indeksiyle calisir.`,
    page3ThinkAnswerGuide: '`ON CONFLICT` çalıştırmak için önce o sütunda tekillik (`UNIQUE` veya `PRIMARY KEY`) garantisi gerekir; aksi hâlde veritabanı neye göre çakışma kontrolü yapacağını bilemez.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: 2NF ile 3NF arasındaki temel fark nedir?',
        answer: '2NF yalnızca bileşik PK’nın bir parçasına bağlı (kısmi bağımlı) sütunları ayırır; 3NF ise anahtar olmayan bir sütunun başka bir anahtar olmayan sütuna bağımlı olmasını (geçişli bağımlılık) kaldırır.',
      },
      {
        question: 'Soru 2: PostgreSQL’de `JSON` yerine neden `JSONB` tercih edilir?',
        answer: '`JSONB` veriyi ikili ayrıştırılmış biçimde saklar, anahtar aramaları çok hızlıdır ve üzerinde GIN indeksi kurulabilir.',
      },
    ],
  },
  'sql-ch8': {
    page1ExtendedTheory: [
      'Görünümler (**`VIEW`**), sık yazılan karmaşık `JOIN` sorgularını kaydeden sanal tablolardır: Hem sorguyu sadeleştirir hem de hassas sütunları (ör. maaş/parola) gizleyerek Dış Katman güvenliği sağlar (**`CREATE VIEW ozet AS SELECT ...`**).',
      '**Saklı Yordamlar (Stored Procedures)** ve fonksiyonlar çok adımlı iş mantığını veritabanı içinde derlenmiş saklar; **Tetikleyiciler (`TRIGGER`)** bir tabloda `INSERT/UPDATE/DELETE` olduğu anda otomatik çalışarak denetim günlüğü (audit log) tutar; **DCL (`GRANT`, `REVOKE`)** ise hangi kullanıcının hangi tabloda `SELECT/INSERT` yapabileceğini yetkilendirir.',
    ],
    page1ArchitectureNotes: [
      'Normal `VIEW` vs `MATERIALIZED VIEW`: Normal `VIEW` her çağrıda alt sorguyu çalıştırır; `MATERIALIZED VIEW` sonucu diskte önbellekler ve `REFRESH` ile güncellenir.',
      'Trigger Riski: Bir `AFTER UPDATE` tetikleyicisi aynı tabloyu tekrar `UPDATE` ederse sonsuz özyinelemeye girebilir; dikkatle tasarlanmalıdır.',
      'En Az Yetki İlkesi (DCL): Web uygulaması veritabanına `postgres/root` süper kullanıcısıyla değil, yalnızca gerekli tablolara `SELECT, INSERT, UPDATE` hakkı verilmiş kısıtlı kullanıcıyla bağlanmalıdır.',
      'İş Mantığı Yeri: Trigger gizli yan etki ürettiğinden yalnızca denetim günlüğü (`audit_log`) veya otomatik tarih damgası için kullanılması önerilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'DCL Yetkilendirme Akışı: `GRANT SELECT ON rapor_gorunumu TO analist_rol;` verildiğinde analist ana tablodaki gizli sütunları hiç görmeden yalnızca View içindeki güvenli sütunları okuyabilir.',
      'Tetikleyici Zamanlaması (`BEFORE` vs `AFTER`): Kaydedilecek veriyi doğrulamak veya `updated_at = NOW()` damgası eklemek için `BEFORE INSERT/UPDATE`; başka tabloya log atmak için `AFTER` seçilir.',
    ],
    page2ReferenceRows: [
      {
        item: 'VIEW & MATERIALIZED VIEW',
        syntaxOrRule: 'CREATE VIEW aktif_uyeler AS SELECT id, ad FROM uyeler WHERE aktif = 1;',
        runtimeBehavior: 'Karmaşık sorguları sanal tablo gibi sunar ve gizli sütunları erişime kapatır.',
        engineeringNote: 'Ağır raporlarda `MATERIALIZED VIEW` performansı dramatically hızlandırır.',
      },
      {
        item: 'TRIGGER & DCL (GRANT / REVOKE)',
        syntaxOrRule: 'GRANT SELECT ON aktif_uyeler TO rapor_user; · REVOKE DELETE ON uyeler FROM rapor_user;',
        runtimeBehavior: 'Tablo olaylarında otomatik tepki verir ve kullanıcı izinlerini en az yetkiyle sınırlar.',
        engineeringNote: 'Üretim uygulaması veritabanına asla süper admin yetkisiyle bağlanmamalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Uygulama bağlantısı için ayrı kısıtlı kullanıcı açıp `GRANT` ile sadece gereken yetkileri ver.',
      'Tetikleyici içinde aynı tabloyu değiştirecek döngüsel güncellemeler kurma.',
      'Hassas sütunları gizlemek için tablo yerine `VIEW` yetkisi tanımla.',
      'Saklı yordamları ve tetikleyicileri mutlaka sürüm kontrolünde (migration dosyalarında) tut.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Güvenli Rapor Görünümü ve En Az Yetkili DCL İzinleri',
    page3RealWorldScenarioBody: [
      'Kullanıcıların parola hash’ini gizleyen `VIEW` oluşturup rapor kullanıcısına yalnızca okuma izni veren DCL yapısını inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'VIEW Tanımlama ve GRANT/REVOKE DCL Örneği',
    page3SecondaryCode: `CREATE OR REPLACE VIEW kamuya_acik_uyeler AS
SELECT id, ad, kayit_tarihi FROM uyeler WHERE aktif = TRUE;

GRANT SELECT ON kamuya_acik_uyeler TO stajyer_rol;
REVOKE ALL ON uyeler FROM stajyer_rol;`,
    page3SecondaryOutput: `-- stajyer_rol ana tablodaki sifre_hash sutununu goremez, yalnizca VIEW okuyabilir.`,
    page3ThinkAnswerGuide: 'Bir kullanıcıya ana tablo `uyeler` yerine yalnızca güvenli sütunları seçen `kamuya_acik_uyeler` görünümü üzerinde `GRANT SELECT` vermek, veri sızıntısını en alt katmanda durdurur.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `VIEW` ile `MATERIALIZED VIEW` arasındaki fark nedir?',
        answer: 'Standart `VIEW` veri saklamaz, her sorguda alt `SELECT`’i yeniden çalıştırır; `MATERIALIZED VIEW` ise sorgu sonucunu fiziksel olarak önbellekte saklar ve periyodik yenilenir.',
      },
      {
        question: 'Soru 2: `GRANT` ve `REVOKE` hangi SQL alt kümesine girer ve amacı nedir?',
        answer: 'DCL (Data Control Language — Veri Kontrol Dili) komutlarıdır; kullanıcılara tablo/görünüm bazlı erişim yetkisi verir veya geri alır.',
      },
    ],
  },
  'sql-ch10': {
    page1ExtendedTheory: [
      'Doğru veri tipini seçmek hem disk alanından tasarruf sağlar hem doğruluğu korur: Tamsayılar için **`INT`/`BIGINT`**, parasal ve kesin ondalıklar için **`DECIMAL(12,2)`** (asla `FLOAT` değil!), kısa kodlar için `CHAR(n)`, değişken uzunluklu metinler için **`VARCHAR`/`NVARCHAR`** (Unicode/Türkçe destekli), tarih/saat için **`DATE` / `TIMESTAMP`** kullanılır.',
      'SSMS (SQL Server) ve pgAdmin (PostgreSQL) ortamlarında Excel veya `.csv` dosyalarından binlerce satırı içeri alırken (Bulk Import / `COPY`) Türkçe karakter bozulmalarını önlemek için kodlamanın **`UTF-8`**, ayırıcının virgül (`,`) veya noktalı virgül (`;`) ve tarihlerin uluslararası **`YYYY-MM-DD`** formatında olduğundan emin olunmalıdır.',
    ],
    page1ArchitectureNotes: [
      '`DECIMAL` vs `FLOAT`: `FLOAT` yuvarlama hatası yapabildiği için fatura/maaşlarda kesinlikle `DECIMAL` seçilir.',
      '`VARCHAR` vs `NVARCHAR` / UTF-8: SQL Server’da Türkçe ve emoji karakterler için `NVARCHAR`, PostgreSQL’de UTF-8 veritabanında standart `VARCHAR`/`TEXT` yeterlidir.',
      'Tarih Biçimi: Türkiye yerel ayarlı Excel CSV çıktılarında virgül ondalık ayracı, noktalı virgül ise sütun ayracı olarak çıkabilir; `COPY` öncesi kontrol şarttır.',
      'Hazırlık (Staging) Tablosu: Büyük CSV verilerini doğrudan üretim tablosuna değil önce tüm sütunları `TEXT` olan bir `staging` tablosuna alıp doğruladıktan sonra aktarmak güvenlidir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Toplu Aktarım Hızı: 50.000 satırı tek tek `INSERT` ile atmak saniyeler/dakikalar sürerken PostgreSQL `COPY tablo FROM \'dosya.csv\' WITH (FORMAT csv, HEADER true, ENCODING \'UTF8\');` komutu milisaniyeler içinde yükler.',
      'Boş Hücre (Empty String vs NULL): CSV içinde `,,` gelen boş alanların `""` metni değil gerçek SQL `NULL` değerine dönmesi için `NULL \'\'` opsiyonu tanımlanır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Doğru Veri Tipi Seçimi',
        syntaxOrRule: 'INT/BIGINT · DECIMAL(12,2) · VARCHAR(100) · DATE · TIMESTAMPTZ',
        runtimeBehavior: 'Disk kaplamasını optimize eder, yuvarlama hatasını ve karakter kaybını engeller.',
        engineeringNote: 'Telefon ve TC Kimlik gibi numaralarla aritmetik yapılmadığı için başındaki `0` silinmesin diye `VARCHAR` tutulur!',
      },
      {
        item: 'CSV / Excel Toplu İçe Aktarma (COPY)',
        syntaxOrRule: "COPY ogr FROM '/tmp/ogr.csv' WITH (FORMAT csv, HEADER true, DELIMITER ';', ENCODING 'UTF8');",
        runtimeBehavior: 'Büyük dış tabloları tek seferde yüksek hızla veritabanına yükler.',
        engineeringNote: 'Excel’den "CSV UTF-8 (Virgülle Ayrılmış)" seçilerek dışa aktarılmalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'TC Kimlik No, posta kodu ve telefon numaralarını `INT` değil `VARCHAR` olarak sakla (baştaki sıfır düşer ve `INT` sınırı aşılır!).',
      'Para tutarlarında daima `DECIMAL(p, s)` kullan.',
      'Excel CSV aktarımında `UTF-8` kodlama ve `;`/`,` ayırıcı uyumunu kontrol et.',
      'Tarihleri daima `YYYY-MM-DD` (ISO-8601) formatına çevirerek yükle.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Türkçe UTF-8 Excel CSV Öğrenci Verisini İçe Aktarma',
    page3RealWorldScenarioBody: [
      'Telefon ve ücret alanlarını doğru tiplerle tanımlayıp `COPY` komutuyla noktalı virgüllü Türkçe CSV’yi içeri alan şemayı inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Doğru Veri Tipleri ve PostgreSQL COPY Aktarımı',
    page3SecondaryCode: `CREATE TABLE kursiyerler (
    id BIGINT PRIMARY KEY,
    ad_soyad VARCHAR(120) NOT NULL,
    telefon VARCHAR(15) NOT NULL,
    kayit_tarihi DATE NOT NULL,
    ucret DECIMAL(10,2) NOT NULL
);
-- COPY kursiyerler FROM '/veri/kursiyerler.csv' WITH (FORMAT csv, HEADER true, DELIMITER ';', ENCODING 'UTF8');`,
    page3SecondaryOutput: `-- Telefon baştaki 0'i korur, ucret kurus sasmaz ve Turkce harfler UTF-8 ile yuklenir.`,
    page3ThinkAnswerGuide: 'Telefon veya posta kodu `INT` yapılırsa `0532...` başındaki sıfır yok olur (`532...`) ve 10 haneli sayılar 32-bit `INT` üst sınırını (`2.14 milyar`) aşarak taşma hatası verir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Telefon veya TC Kimlik Numarası neden `INT`/`BIGINT` yerine `VARCHAR` veya `CHAR` tutulur?',
        answer: 'Üzerlerinde toplama/çıkarma yapılmaz; sayısal tür baştaki sıfırları siler ve sabit uzunluk doğrulamasını zorlaştırır.',
      },
      {
        question: 'Soru 2: Excel’den dışa aktarılan CSV yüklenirken Türkçe karakterler bozuluyorsa nedeni nedir?',
        answer: 'Dosyanın ANSI/Windows-1254 yerine `UTF-8` kodlamasıyla kaydedilmemiş veya veritabanına `ENCODING` bildirilmemiş olmasıdır.',
      },
    ],
  },
  'sql-ch11': {
    page1ExtendedTheory: [
      'Gerçek bir Blog veya E-Öğrenme sistemi tasarlarken yalnızca tabloları kurmak yetmez; ana tablodaki bir kayıt silindiğinde veya güncellendiğinde ona bağlı çocuk satırların başına ne geleceğini **`ON DELETE`** ve **`ON UPDATE`** referans eylemleriyle tanımlamak gerekir.',
      '4 temel kural vardır: (1) **`RESTRICT` / `NO ACTION`** (varsayılan güvenli mod — alt yazıları olan bir yazarı silmeni engeller), (2) **`CASCADE`** (ana kategoriyi/yazıyı silersen altındaki yorumlar da otomatik silinir), (3) **`SET NULL`** (yazar silinse bile makale kalsın, `yazar_id` `NULL` olsun), (4) **`SET DEFAULT`** (varsayılan anonim kullanıcı ID’sine düşer). Tasarımda tüm sütunların fonksiyonel bağımlılıkları denetlenerek temiz bir şema çıkarılır.',
    ],
    page1ArchitectureNotes: [
      '`CASCADE` Tehlikesi: Siparişler/Faturalar tablosunda asla `ON DELETE CASCADE` kullanma! Bir müşteri hesabını sildiğinde muhasebe geçmişindeki tüm faturalar silinirse yasal kayıt kaybolur (`RESTRICT` kullan).',
      'Yorum/Beğeni için `CASCADE`: Bir blog yazısı kalıcı silindiğinde ona bağlı beğeni ve yorumların temizlenmesi için `ON DELETE CASCADE` uygundur.',
      '`SET NULL` Şartı: Bir FK sütununa `ON DELETE SET NULL` yazacaksan o sütunda `NOT NULL` kısıtlaması bulunmamalıdır!',
      'Bileşik İndeks & FK: Çocuk tablodaki her `FOREIGN KEY` sütununa indeks koymak hem `JOIN` hem de üst kayıt silinirken çocuk kontrolünü hızlandırır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Referans Bütünlüğü Denetimi: Bir ebeveyn satır silinmek istendiğinde veritabanı çocuk tabloda eşleşen `FK` satırlarını tarar. Kural `RESTRICT` ise ve 1 çocuk bile varsa işlemi iptal eder.',
      'Fonksiyonel Bağımlılık (`A -> B`): Örneğin `yazi_id -> (baslik, icerik, yazar_id)` iken `yazar_id -> yazar_adi` olması `yazilar` tablosunda `yazar_adi` tutulmasını yasaklar; `yazarlar` tablosuna ayrılmalıdır.',
    ],
    page2ReferenceRows: [
      {
        item: 'ON DELETE CASCADE vs SET NULL vs RESTRICT',
        syntaxOrRule: 'ON DELETE CASCADE · ON DELETE SET NULL · ON DELETE RESTRICT',
        runtimeBehavior: 'Üst kayıt silindiğinde alt kayıtları sırasıyla siler, NULL yapar veya silmeyi engeller.',
        engineeringNote: 'Faturalarda `RESTRICT`, geçici alt etiket/yorumlarda `CASCADE` seçilir.',
      },
      {
        item: 'Gerçek Vaka İlişki Zinciri',
        syntaxOrRule: 'Kullanicilar (1) -> (N) Yazilar (1) -> (N) Yorumlar',
        runtimeBehavior: 'Her varlığı kendi birincil anahtarıyla izole edip yabancı anahtarlarla güvenli bağlar.',
        engineeringNote: 'Döngüsel `CASCADE` yolları bazı VTYS’lerde yasaktır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Muhasebe, fatura veya sipariş tablosunda `ON DELETE CASCADE` kullanma (`RESTRICT` seç).',
      '`ON DELETE SET NULL` tanımlanan yabancı anahtar sütununun nullable (`NULL` alabilir) olduğunu kontrol et.',
      'Yabancı anahtar sütunlarının üzerine indeks tanımla.',
      'Fonksiyonel bağımlılıkları kontrol edip yazar adı/e-postası gibi bilgileri ana yazılar tablosunda tekrarlama.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Blog Sistemi — Yazar (RESTRICT/SET NULL) ve Yorum (CASCADE)',
    page3RealWorldScenarioBody: [
      'Kullanıcı silinmeye çalışıldığında makalesi `SET NULL` ile korunan, makale silindiğinde ise yorumları otomatik temizlenen (`CASCADE`) blog şemasını kuralım.',
    ],
    page3SecondaryCodeTitle: 'ON DELETE CASCADE ve SET NULL Blog Şeması',
    page3SecondaryCode: `CREATE TABLE yazarlar (id INT PRIMARY KEY, ad VARCHAR(80) NOT NULL);
CREATE TABLE makaleler (
    id INT PRIMARY KEY,
    yazar_id INT REFERENCES yazarlar(id) ON DELETE SET NULL,
    baslik VARCHAR(150) NOT NULL
);
CREATE TABLE yorumlar (
    id INT PRIMARY KEY,
    makale_id INT NOT NULL REFERENCES makaleler(id) ON DELETE CASCADE,
    metin TEXT NOT NULL
);`,
    page3SecondaryOutput: `-- Yazar silinse bile makale kalir (yazar_id=NULL); makale silinirse yorumlar otomatik silinir.`,
    page3ThinkAnswerGuide: 'Bir sütuna `NOT NULL` koyup aynı anda `ON DELETE SET NULL` tanımlarsan, üst kayıt silinmeye çalışıldığında veritabanı `FK`’yi `NULL` yapamayacağı için çelişkiye düşüp hata verir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: E-ticaret sipariş satırlarında `ON DELETE CASCADE` neden tehlikelidir?',
        answer: 'Yanlışlıkla veya bilerek bir müşteri/ürün silindiğinde geçmiş faturalar ve mali raporlar da zincirleme yok olur; mali sistemlerde `RESTRICT` seçilmelidir.',
      },
      {
        question: 'Soru 2: `RESTRICT` ile `NO ACTION` arasındaki pratik ilişki nedir?',
        answer: 'İkisi de alt satırı olan üst kaydın silinmesini durdurur; `RESTRICT` kontrolü hemen yapar, `NO ACTION` ise bazı motorlarda işlem sonuna ertelenebilir.',
      },
    ],
  },
  'sql-ch12': {
    page1ExtendedTheory: [
      'Bilgisayarların ilk yıllarında veriler düz dosya sistemlerinde (`.txt`, `.csv`, Excel) tutuluyordu. Dosya sistemlerinin **5 büyük sınırı** vardı: (1) **Veri Tekrarı ve Tutarsızlık** (aynı öğrencinin adresi muhasebe dosyasında güncellenip öğrenci işlerinde eski kalır), (2) **Veri Yalıtımı** (farklı formatlardaki dosyalardan veri birleştirmek için özel program yazmak gerekir), (3) **Bütünlük Eksikliği** (negatif maaş veya var olmayan bölüm kodu dosya içine rahatça yazılabilir), (4) **Eşzamanlı Erişim Çakışması** (iki kişi aynı dosyaya yazarken biri diğerini ezer), (5) **Güvenlik ve Atomiklik Yokluğu** (satır düzeyinde yetki ve `ROLLBACK` yoktur).',
      'İşte **VTYS (DBMS)** bu 5 sorunu kökünden çözer. Tasarım aşamasında ise **Varlık–İlişki (ER) Modeli** ile Varlık Kümeleri (Varlık Tipleri), Basit/Bileşik/Türetilmiş Nitelikler (ör. doğum tarihinden yaş türetme) ve İlişki Kardinaliteleri (`1:1`, `1:N`, `N:M`) modellenip fiziksel tablolara dönüştürülür.',
    ],
    page1ArchitectureNotes: [
      'Dosya Sistemi vs DBMS Özeti: Düz dosyada programı verinin fiziksel formatına göre yazarsın (veri bağımlılığı); VTYS program ile dosya arasına katman koyarak veri bağımsızlığı sağlar.',
      'Türetilmiş Nitelik (Derived Attribute): Veritabanında doğrudan `yas` sütunu tutmak her yıl eskir; bunun yerine `dogum_tarihi` tutulup `yas` sorgu anında hesaplanır.',
      'Zayıf Varlık (Weak Entity): Kendi başına birincil anahtarı olmayan ve varlığı üst varlığa bağlı olan varlıklardır (ör. `Siparis` olmadan `SiparisSatiri` var olamaz).',
      'N:M ER Dönüşümü: ER diyagramındaki her N:M elmas ilişkisi fiziksel SQL tasarımında kendi tablosuna dönüşür.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Eşzamanlılık (Concurrency) Çözümü: İki bilet görevlisi son koltuğu aynı anda düz dosyadan okuyup satmaya kalksa ikisi de satar (Lost Update). VTYS kilitleri ve Transaction izolasyonu yalnızca birine izin verir.',
      'Kısmi vs Tam Katılım: Örneğin "Her bölümde en az bir öğretim üyesi olmak zorundadır" iş kuralı ER modelinde çift çizgili tam katılım ile gösterilir ve veritabanında `NOT NULL FK` olarak kodlanır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Dosya Sistemlerinin 5 Sorunu',
        syntaxOrRule: 'Tekrar · Yalıtım · Bütünlük Yokluğu · Eşzamanlılık Çakışması · Güvenlik/Atomiklik',
        runtimeBehavior: 'Düz dosyalarda büyük ve çok kullanıcılı sistemlerin bozulmasına yol açan yapısal eksiklerdir.',
        engineeringNote: 'VTYS bu 5 problemi merkezi motor, kilit, şema kısıtlaması ve DCL ile çözer.',
      },
      {
        item: 'ER Modeli Bileşenleri',
        syntaxOrRule: 'Varlık (Entity) · Nitelik (Basit/Türetilmiş/Çok Değerli) · İlişki (1:1, 1:N, N:M)',
        runtimeBehavior: 'SQL kodu yazılmadan önce sistemin kavramsal veri haritasını çıkarır.',
        engineeringNote: 'Çok değerli nitelikler (ör. bir kişinin birden çok telefonu) ayrı tabloya çıkarılır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Sürekli değişen hesaplanabilir değerleri (`yas`, `toplam_tutar`) saklamak yerine türetilmiş nitelik olarak sorguda hesapla.',
      'Çok kullanıcılı paylaşımlı veri için düz CSV/JSON dosyası yerine VTYS kullan.',
      'N:M ilişkilerde iki varlığı ara tablo olmadan bağlamaya çalışma.',
      'Zayıf varlıklarda üst varlığın anahtarını bileşik anahtara dahil et.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Türetilmiş Nitelikli Hasta–Doktor ER Dönüşümü',
    page3RealWorldScenarioBody: [
      'Doğum tarihinden yaşı dinamik hesaplanan hasta ve randevu M:N ilişkisinin temiz ER-to-SQL dönüşümünü görelim.',
    ],
    page3SecondaryCodeTitle: 'Türetilmiş Nitelik ve Zayıf Varlık Şeması',
    page3SecondaryCode: `CREATE TABLE hastalar (hasta_id INT PRIMARY KEY, ad VARCHAR(80), dogum_tarihi DATE NOT NULL);
CREATE TABLE doktorlar (doktor_id INT PRIMARY KEY, ad VARCHAR(80), brans VARCHAR(60));
CREATE TABLE randevular (
    hasta_id INT REFERENCES hastalar(hasta_id),
    doktor_id INT REFERENCES doktorlar(doktor_id),
    randevu_tarihi TIMESTAMP NOT NULL,
    PRIMARY KEY (hasta_id, doktor_id, randevu_tarihi)
);`,
    page3SecondaryOutput: `-- Hastalar N:M randevu tablosuyla baglandi; yas dogum_tarihi'nden dinamik hesaplanir.`,
    page3ThinkAnswerGuide: 'Bir hastanın yaşı her yıl değiştiği için sabit sayı olarak tabloya yazılırsa 1 yıl sonra tüm veritabanı eskir; `dogum_tarihi` ise değişmez ve yaş her zaman doğru türetilir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Dosya sistemlerine göre VTYS’nin çözdüğü en önemli 3 sorun nedir?',
        answer: 'Veri tekrarı ve tutarsızlığının önlenmesi, eşzamanlı kullanıcı çakışmalarının (concurrency) kilit/transaction ile yönetilmesi ve ACID/kısıtlama bütünlüğüdür.',
      },
      {
        question: 'Soru 2: Zayıf varlık (Weak Entity) nedir?',
        answer: 'Kendi başına benzersiz tanımlanamayan ve varlığı bir sahip varlığa bağımlı olan varlıktır (ör. Fatura olmadan FaturaKalemi var olamaz).',
      },
    ],
  },
  'sql-ch13': {
    page1ExtendedTheory: [
      'İlişkisel modelde satırları benzersiz ayıran anahtarlar hiyerarşisi çok önemlidir: (1) **Süper Anahtar (Super Key)**: Bir satırı tekil belirleyebilen bir veya daha fazla sütun kümesidir (içinde gereksiz ek sütunlar bulunabilir, ör. `{tc_no, ad}`). (2) **Aday Anahtar (Candidate Key)**: İçinden hiçbir sütun çıkarılamayan *minimal* Süper Anahtardır (ör. `{tc_no}` ve `{ogrenci_no}`). (3) **Birincil Anahtar (Primary Key — PK)**: Aday anahtarlar içinden seçilen ana kimliktir (`NULL` olamaz ve tekrarsızdır!). (4) **Alternatif Anahtar**: Seçilmeyen diğer aday anahtar (`UNIQUE`). (5) **Yabancı Anahtar (Foreign Key — FK)**: Başka tablonun PK/Aday anahtarına bağlanan referanstır.',
      'Kötü tasarlanmış tek bir tabloda (örneğin `ogrenci_id, ogrenci_ad, bolum_id, bolum_adi, bolum_tel` hepsinin aynı tabloda olması) **3 Veri Anomalisi** doğar: **Ekleme Anomalisi** (henüz öğrencisi olmayan yeni bir bölümü tabloya ekleyemezsin çünkü `ogrenci_id` PK olduğu için NULL olamaz!), **Güncelleme Anomalisi** (bölüm telefonu değişince o bölümdeki 500 öğrencinin satırını tek tek güncellemek gerekir, biri unutulursa çelişki çıkar), **Silme Anomalisi** (bölümdeki son öğrenci mezun olup silinince bölümün adı ve telefonu da tamamen yok olur!). Çözüm **Fonksiyonel Bağımlılıkları (`bolum_id -> bolum_adi, bolum_tel`)** tespit edip tabloyu normalleştirmektir.',
    ],
    page1ArchitectureNotes: [
      'Her Candidate Key bir Super Key’dir, ama tersi doğru değildir: `{tc_no, ad}` süper anahtardır ama `ad` çıkarılabildiği için aday anahtar değildir.',
      'Doğal Anahtar (Natural Key) vs Yapay Anahtar (Surrogate Key): TC Kimlik veya E-posta değişebilir veya gizlilik taşıyabilir; çoğu uygulamada yapay `BIGSERIAL` / `UUID` PK yapılıp doğal anahtar `UNIQUE` tutulur.',
      'Kısmi ve Geçişli Fonksiyonel Bağımlılık: `X -> Y` demek "X’in değerini bilince Y tekil olarak belirlenir" demektir; normalizasyon bu bağımlılıkları kendi tablolarına ayırır.',
      '3 Anomalinin Kök Nedeni: Tek bir tabloya birden fazla bağımsız varlığın (Öğrenci + Bölüm) özelliklerini sıkıştırmaktır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Aday Anahtar Seçim Kriteri: Değişmeyen (immutable), kısa ve asla `NULL` olmayan aday anahtar PK seçilir. Örneğin `eposta` kullanıcı tarafından değiştirilebildiği için PK yerine `UNIQUE` aday anahtar bırakılıp `id` PK yapılır.',
      'Anomali Testi: Bir tabloyu incelerken "Henüz X kaydı olmadan Y’yi ekleyebilir miyim?" (Ekleme), "Y değişirse kaç satır güncellenir?" (Güncelleme) ve "Son X silinirse Y kaybolur mu?" (Silme) sorularını sormak normalizasyon hatalarını anında yakalar.',
    ],
    page2ReferenceRows: [
      {
        item: 'Anahtar Türleri (Super · Candidate · PK · FK)',
        syntaxOrRule: 'Super Key ⊇ Candidate Key ⊇ Primary Key | Alternate (UNIQUE) · Foreign Key',
        runtimeBehavior: 'Satırların tekilliğini ve tablolar arası referans bütünlüğünü matematiksel olarak garantiler.',
        engineeringNote: 'PK daima `NOT NULL + UNIQUE`, FK ise başka tablonun PK/UNIQUE sütununa bağlıdır.',
      },
      {
        item: '3 Veri Anomalisi & Fonksiyonel Bağımlılık',
        syntaxOrRule: 'Ekleme · Güncelleme · Silme Anomalisi | X -> Y (Fonksiyonel Bağımlılık)',
        runtimeBehavior: 'Normalleştirilmemiş tablolarda yeni kayıt açamama, çelişkili veri ve istemeden bilgi kaybına yol açar.',
        engineeringNote: 'Her varlığı (`Ogrenciler`, `Bolumler`) ayrı tabloya bölmek 3 anomaliyi birden yok eder.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Aday anahtar belirlerken gereksiz ek sütun (`{id, ad}`) bırakma; minimal olmalı.',
      'Bir tabloda başka bir varlığa ait tekrarlayan bilgi (`bolum_adi`, `bolum_binasi`) görürsen hemen ayır.',
      'Değişebilen kullanıcı alanlarını (`eposta`) PK değil `UNIQUE` yap.',
      'Bileşik anahtarlı tablolarda kısmi bağımlılık (2NF ihlali) olup olmadığını mutlaka denetle.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Öğrenci–Bölüm Anomali Tablosunu 3NF’ye Bölme',
    page3RealWorldScenarioBody: [
      'Öğrenci ve bölüm bilgilerini tek tabloda tutmanın yarattığı Ekleme/Güncelleme/Silme anomalilerini iki bağımsız tabloyla tamamen ortadan kaldıralım.',
    ],
    page3SecondaryCodeTitle: 'Anomali İçeren Yapıdan Temiz Aday Anahtarlı 3NF Tasarımına',
    page3SecondaryCode: `CREATE TABLE bolumler (
    bolum_id INT PRIMARY KEY,
    bolum_kodu VARCHAR(10) UNIQUE NOT NULL, -- Alternatif Aday Anahtar
    bolum_adi VARCHAR(80) NOT NULL,
    telefon VARCHAR(20) NOT NULL
);
CREATE TABLE ogrenciler (
    ogr_id INT PRIMARY KEY,
    tc_no CHAR(11) UNIQUE NOT NULL,         -- Alternatif Aday Anahtar
    ad VARCHAR(80) NOT NULL,
    bolum_id INT NOT NULL REFERENCES bolumler(bolum_id)
);`,
    page3SecondaryOutput: `-- Ogrencisi olmayan yeni bolum eklenebilir; telefon tek satirda guncellenir; son ogrenci silinse de bolum kalir.`,
    page3ThinkAnswerGuide: 'Öğrenci ve bölüm aynı tablodayken son öğrenci kaydı silinirse `bolum_adi` ve `telefon` bilgisini tutan başka hiçbir satır kalmadığı için bölüm verisi tamamen yok olur (Silme Anomalisi).',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Süper Anahtar (Super Key) ile Aday Anahtar (Candidate Key) arasındaki fark nedir?',
        answer: 'Süper anahtar satırı tekil belirleyen herhangi bir sütun kümesidir (fazladan sütun içerebilir); Aday anahtar ise hiçbir alt kümesi tek başına tekillik sağlamayan en küçük (minimal) süper anahtardır.',
      },
      {
        question: 'Soru 2: Ekleme, Güncelleme ve Silme anomalilerini kısaca tanımlayın.',
        answer: 'Ekleme: Bağlı ana kayıt olmadan bağımsız bilgi eklenememesi. Güncelleme: Tekrarlanan bilginin bir yerde güncellenip başka satırda eski kalması. Silme: Bir kaydın silinmesiyle ona yapışık başka bir varlığın bilgisinin kaybolması.',
      },
    ],
  },
  'sql-ch14': {
    page1ExtendedTheory: [
      'Yazdığımız her SQL sorgusu arka planda Edgar F. Codd’un tanımladığı **İlişkisel Cebir (Relational Algebra)** matematiksel operatörlerine çevrilir! Temel tekli ve ikili operatörler şunlardır: (1) **Seçim (`σ` — Selection)**: Satırları koşula göre süzer; SQL’deki **`WHERE`** karşılığıdır (`σ_{yas > 20}(Ogrenci)`). (2) **İzdüşüm (`π` — Projection)**: Sütunları seçer ve tekrarlı satırları eler; SQL’deki **`SELECT DISTINCT`** karşılığıdır (`π_{ad, bolum}(Ogrenci)`).',
      '(3) **Kartezyen Çarpım (`×` — Cross Product)**: İki tablonun tüm satır kombinasyonlarını birleştirir (`CROSS JOIN`). (4) **Birleştirme (`⋈` — Join)**: Kartezyen çarpımın hemen ardından eşleşme şartının (`σ`) uygulanmasıdır (`INNER JOIN`). (5) **Küme Operatörleri**: Birleşim **`∪`** (`UNION`), Fark **`−`** (`EXCEPT`), Kesişim **`∩`** (`INTERSECT`). (6) **Bölme (`÷` — Division)**: "Şirketin açtığı **TÜM** zorunlu eğitimleri tamamlayan öğrencileri bul" ("for all / hepsi") sorularının cebirsel karşılığıdır ve SQL’de çift `NOT EXISTS` (`EXCEPT`) ile yazılır!',
    ],
    page1ArchitectureNotes: [
      'Cebirsel Sorgu Optimizasyonu: Sorgu iyileştirici önce tüm tabloları çarpıp (`×`) sonra filtrelemek (`σ`) yerine, Selection (`σ`) ve Projection (`π`) işlemlerini JOIN (`⋈`) öncesine iterek bellekte taşınan veriyi katbekat küçültür!',
      'İzdüşüm (`π`) Tekilleştirme Farkı: Saf ilişkisel cebir küme teorisine dayandığı için `π` otomatik tekrar siler; SQL çoklu-küme (bag) tabanlı olduğundan `π` için `SELECT DISTINCT` gerekir.',
      'Bölme (`÷`) Mantığı: "Tüm dersleri alan öğrenciler" demek "Öğrencinin almadığı hiçbir ders yoktur" (`NOT EXISTS (dersler EXCEPT ogrencinin_aldiklari)`) demektir.',
      'Operatör Kapanışı (Closure Property): Her ilişkisel cebir işleminin girdisi de çıktısı da bir ilişkidir (tablodur); bu yüzden `π_{ad}(σ_{puan>80}(Ogrenci))` şeklinde iç içe zincirlenebilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Optimizasyon Kanıtı: `A` tablosunda 10.000, `B` tablosunda 10.000 satır varsa önce `A ⋈ B` yapıp sonra `σ_{A.sehir="Ankara"}` yapmak dev ara tablo üretir; `σ`’yı içeri itmek (`σ_{sehir="Ankara"}(A) ⋈ B`) yalnızca Ankara’daki satırları eşleştirdiği için yüzlerce kat hızlıdır.',
      'SQL Division (`÷`) Çözümü: Örneğin `GerekliYetenekler` tablosundaki *tüm* yeteneklere sahip `Adaylar`’ı bulmak için "Öyle bir gerekli yetenek olmasın ki adayda bulunmasın" çift olumsuzlaması (`WHERE NOT EXISTS`) kullanılır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Seçim (σ) & İzdüşüm (π)',
        syntaxOrRule: 'σ_{kosul}(R) -> WHERE | π_{sutunlar}(R) -> SELECT DISTINCT',
        runtimeBehavior: '`σ` yatay olarak satırları süzer, `π` dikey olarak sütunları seçip tekrarları atar.',
        engineeringNote: 'Sorgu motoru `σ` filtresini mümkün olan en alt düğüme (Pushdown) indirir.',
      },
      {
        item: 'Çarpım (×) · Join (⋈) · Küme (∪, ∩, −)',
        syntaxOrRule: 'R × S (CROSS) · R ⋈_{R.id=S.r_id} S (INNER JOIN) · R ∪ S (UNION)',
        runtimeBehavior: 'Tabloları kombinasyon veya ortak anahtarla birleştirir ya da satır kümelerini işler.',
        engineeringNote: 'Küme işlemlerinde iki ilişkinin şeması (sütun sayısı ve tipi) uyumlu olmalıdır.',
      },
      {
        item: 'İlişkisel Bölme (÷ — Division)',
        syntaxOrRule: 'R(A, B) ÷ S(B) -> "S’deki TUM B’lere sahip A’lar"',
        runtimeBehavior: '"Hepsini tamamlayan / tüm şartları sağlayan" evrensel niceleme sorularını çözer.',
        engineeringNote: 'SQL’de doğrudan `DIVIDE` anahtar kelimesi yoktur; çift `NOT EXISTS` ile ifade edilir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'İzdüşüm (`π`) ve Selection (`σ`) ifadelerini karıştırma: `σ` satır (WHERE), `π` sütun (SELECT DISTINCT) seçer.',
      'Küme işlemleri (`∪, ∩, −`) öncesinde iki tablonun sütun sayısı ve tiplerinin uyumlu (Union-Compatible) olduğundan emin ol.',
      'Bölme (`÷`) sorularında `GROUP BY ... HAVING COUNT(DISTINCT ders_id) = (SELECT COUNT(*) FROM dersler)` veya çift `NOT EXISTS` kullan.',
      'SQL yazarken büyük tabloları filtrelemeden `CROSS JOIN` (`×`) yapma.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: İlişkisel Bölme (÷) ile Tüm Zorunlu Dersleri Alan Öğrenciler',
    page3RealWorldScenarioBody: [
      'İlişkisel Cebir’in en ünlü problemi `Kayit(ogr_id, ders_id) ÷ ZorunluDers(ders_id)` işlemini SQL’in çift `NOT EXISTS` kalıbıyla nasıl çözdüğümüzü görelim.',
    ],
    page3SecondaryCodeTitle: 'Seçim (σ), İzdüşüm (π) ve Bölme (÷) SQL Karşılığı',
    page3SecondaryCode: `-- 1) π_ad(σ_{bolum='Bilgisayar'}(ogrenciler))
SELECT DISTINCT ad FROM ogrenciler WHERE bolum = 'Bilgisayar';

-- 2) Bolme (÷): Zorunlu derslerin TUMUNU alan ogrenciler
SELECT o.ogr_id, o.ad
FROM ogrenciler o
WHERE NOT EXISTS (
    SELECT 1 FROM zorunlu_dersler z
    WHERE NOT EXISTS (
        SELECT 1 FROM kayitlar k
        WHERE k.ogr_id = o.ogr_id AND k.ders_id = z.ders_id
    )
);`,
    page3SecondaryOutput: `-- Ilk sorgu σ+π zincirini, ikinci sorgu ise Iliskisel Cebir Bolme (÷) operatorunu calistirir.`,
    page3ThinkAnswerGuide: 'Sorgu iyileştirici `σ` filtresini `⋈` (Join) öncesine taşıdığında yalnızca koşula uyan çok az sayıda satır birleştirme işlemine girer; böylece bellek ve işlemci kullanımı dramatik biçimde azalır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: İlişkisel Cebir’deki `σ`, `π` ve `⋈` sembollerinin SQL karşılıkları nelerdir?',
        answer: '`σ` (Selection) -> `WHERE` ile satır süzme; `π` (Projection) -> `SELECT DISTINCT` ile sütun seçme; `⋈` (Join) -> `INNER JOIN ... ON` ile tablo birleştirme.',
      },
      {
        question: 'Soru 2: İlişkisel Bölme (`÷`) operatörü hangi tür soruları çözmek için kullanılır ve SQL’de nasıl yazılır?',
        answer: '"Açılan tüm dersleri alan öğrenciler" gibi evrensel niceleme ("tümü/hepsi") sorularını çözer; SQL’de çift `NOT EXISTS` veya `HAVING COUNT(DISTINCT ...) = (SELECT COUNT(*) ...)` ile yazılır.',
      },
    ],
  },
};
