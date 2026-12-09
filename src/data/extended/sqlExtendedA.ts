import type { ExtendedChapterContent } from './types';

export const SQL_EXTENDED_A: Record<string, ExtendedChapterContent> = {
  'sql-ch6': {
    page1ExtendedTheory: [
      'Ham, işlenmemiş gerçekler **Veri** (`"85"`, `"Ankara"`); verinin anlamlı, işlenmiş ve karar vermeye hazır hâli ise **Bilgi**’dir ("Ankara’daki sınıfta not ortalaması 85’tir"). Bu verileri güvenli saklayan yazılıma **VTYS (Veri Tabanı Yönetim Sistemi / DBMS)** denir. İlişkisel VTYS (**RDBMS**: PostgreSQL, MySQL, Oracle, SQL Server) verileri satır-sütun tablolarında kesin şemayla tutarken, **NoSQL** sistemler esnek belge veya anahtar-değer yapıları sunar.',
      'VTYS **3 Katmanlı Mimari** (ANSI/SPARC) ile fiziksel depolamayı gizler: **Dış Katman** (kullanıcı görünümleri), **Kavramsal Katman** (tüm tablolar ve ilişkiler) ve **İç Katman** (diskteki indeks ve bayt yerleşimi). Tasarımda **ER Modeli (Varlık-İlişki)** ile önce varlıklar (`Ogrenci`, `Ders`), nitelikler (`ad`, `no`) ve ilişkiler (**1:1** bire-bir, **1:N** bire-çok, **M:N** çoka-çok — ara/köprü tablo gerektirir!) çizilir.',
    ],
    page1ArchitectureNotes: [
      'Veri Bağımsızlığı: Disk yapısı değişse bile kavramsal şema ve kullanıcı uygulamaları bozulmaz (3 katmanlı mimari).',
      'M:N İlişki Çözümü: İki tablo doğrudan çoka-çok bağlanamaz; araya her iki tarafın `FOREIGN KEY` anahtarlarını taşıyan bir ara tablo (`OgrenciDersleri`) konur.',
      'RDBMS vs NoSQL: ACID finansal/bütünlük işlemlerinde RDBMS, yüksek hızlı şemasız olay günlüklerinde NoSQL öne çıkar.',
      'Mantıksal vs Fiziksel Şema: Kavramsal şemada iş kuralları, iç katmanda ise B-Tree indeksler ve bloklar bulunur.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'VTYS Çekirdek Bileşenleri: Sorgu İyileştirici (Query Optimizer) en düşük maliyetli okuma planını seçer; İşlem Yöneticisi (Transaction Manager) eşzamanlı kullanıcıların veriyi bozmasını engeller.',
      '1:N vs M:N Tablo Tasarımı: Bir bölümde çok öğrenci okuması (1:N) öğrenci tablosuna `bolum_id` ekleyerek çözülür; bir öğrencinin çok ders alıp bir dersi çok öğrencinin seçmesi (M:N) mutlaka üçüncü köprü tablosunu gerektirir.',
    ],
    page2ReferenceRows: [
      {
        item: '3 Katmanlı VTYS Mimarisi',
        syntaxOrRule: 'Dış (Görünüm) · Kavramsal (Tablolar) · İç (Fiziksel Depolama)',
        runtimeBehavior: 'Kullanıcıyı disk ayrıntısından yalıtır ve şema değişikliklerinin uygulamayı kırmasını önler.',
        engineeringNote: 'Görünümler (`VIEW`) dış katmanın en yaygın uygulamasıdır.',
      },
      {
        item: 'ER İlişki Türleri (1:1 · 1:N · M:N)',
        syntaxOrRule: '1:N -> Çocukta FK | M:N -> Ara Köprü Tablosu',
        runtimeBehavior: 'Gerçek dünya varlıkları arasındaki sayısal bağlantıları tablo kurallarına dönüştürür.',
        engineeringNote: 'M:N ilişkide iki FK birlikte bileşik `PRIMARY KEY` yapılabilir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'M:N ilişkiyi tek tabloya virgüllü liste yazarak çözmeye çalışma; ara tablo kur.',
      'RDBMS seçerken katı bütünlük (`FOREIGN KEY`) ve ACID garantisini kullan.',
      'Kullanıcıya yalnızca ihtiyacı olan sütunları Dış Katman (`VIEW`) üzerinden aç.',
      'Varlık adlarını tekil (`Ogrenci`), nitelikleri `snake_case` tut.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Üniversite M:N Öğrenci–Ders Kayıt Şeması',
    page3RealWorldScenarioBody: [
      'Bir öğrencinin birden çok ders seçebildiği M:N ilişkiyi araya `kayitlar` köprü tablosu koyarak kuralım.',
    ],
    page3SecondaryCodeTitle: 'M:N Ara Tablo ve İlişki Tanımı',
    page3SecondaryCode: `CREATE TABLE ogrenciler (ogr_id INT PRIMARY KEY, ad VARCHAR(80) NOT NULL);
CREATE TABLE dersler (ders_id INT PRIMARY KEY, kod VARCHAR(16) NOT NULL);
CREATE TABLE kayitlar (
    ogr_id INT REFERENCES ogrenciler(ogr_id),
    ders_id INT REFERENCES dersler(ders_id),
    PRIMARY KEY (ogr_id, ders_id)
);`,
    page3SecondaryOutput: `-- M:N iliski ara tablo (kayitlar) ile tekrarsiz ve butunluklu kuruldu.`,
    page3ThinkAnswerGuide: 'Bir öğrenciye ait birden fazla dersi aynı satıra sığdırmak 1NF’yi bozar; M:N ilişkiler her zaman iki tarafın birincil anahtarını tutan ara tabloyla modellenir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Veri ile Bilgi arasındaki fark nedir?',
        answer: 'Veri ham gerçeklerdir (`"85"`); Bilgi ise verinin anlamlı, yorumlanmış ve karar vermeye hazır hâlidir (`"Sınıf ortalaması 85"`).',
      },
      {
        question: 'Soru 2: M:N (Çoka-Çok) ilişki fiziksel tablolara nasıl dönüştürülür?',
        answer: 'Her iki ana tablonun birincil anahtarlarını `FOREIGN KEY` olarak alan üçüncü bir köprü (ara) tablo oluşturularak iki adet 1:N ilişkiye bölünür.',
      },
    ],
  },
  'sql-ch7': {
    page1ExtendedTheory: [
      'SQL komutları iki büyük aileyle başlar: Tablo ve kısıtlama iskeletini kuran **DDL (Data Definition Language)** — `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`, `TRUNCATE TABLE` — ve tabloların içindeki satırları yöneten **DML (Data Manipulation Language)** — `INSERT INTO`, `UPDATE`, `DELETE`.',
      'Tablo kurarken sütunlara **`PRIMARY KEY`**, **`FOREIGN KEY`**, **`NOT NULL`**, **`UNIQUE`**, **`CHECK`** ve **`DEFAULT`** kısıtlamaları verilir. Altın güvenlik kuralı: **`UPDATE` ve `DELETE` komutlarında `WHERE` şartını yazmayı asla unutma!** Şartsız `DELETE FROM uyeler;` tüm tabloyu siler. Üretimde silmeden önce aynı `WHERE` koşuluyla önce `SELECT` çalıştırıp kaç satır etkileneceğini kontrol etmek ve işlemi **`BEGIN ... COMMIT`** içine almak hayat kurtarır.',
    ],
    page1ArchitectureNotes: [
      '`DELETE` vs `TRUNCATE` vs `DROP`: `DELETE` satırları tek tek günlüğe yazarak siler ve `WHERE` alır; `TRUNCATE` tüm satırları anında sıfırlar; `DROP` ise tablonun kendisini şemasıyla yok eder.',
      'Kısıtlama Güvenliği: İş kurallarını (ör. `CHECK (fiyat >= 0)`) yalnızca uygulamada değil veritabanında da zorlamak hatalı kaydı kökten engeller.',
      'Çoklu `INSERT`: Tek tek 100 `INSERT` atmak yerine `INSERT INTO t VALUES (...), (...);` toplu ekleme ağ gidiş-gelişini azaltır.',
      'Soft Delete Alışkanlığı: Faturalar gibi geçmişi gereken tablolarda `DELETE` yerine `silindi_mi BOOLEAN DEFAULT FALSE` sütunu güncellemek daha güvenlidir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Transaction Güvencesi: `BEGIN; DELETE FROM ... WHERE id = 5;` sonrası yanlış satır silindiği fark edilirse `COMMIT` verilmeden `ROLLBACK;` ile işlem sıfır kayıpla geri alınır.',
      '`ALTER TABLE` Dikkat Noktası: Milyon satırlı bir tabloya `NOT NULL` yeni sütun eklerken mutlaka `DEFAULT` değeri belirtmek gerekir.',
    ],
    page2ReferenceRows: [
      {
        item: 'DDL Komutları (CREATE · ALTER · DROP · TRUNCATE)',
        syntaxOrRule: 'CREATE TABLE ... (id INT PRIMARY KEY, fiyat DECIMAL(10,2) CHECK (fiyat >= 0))',
        runtimeBehavior: 'Veritabanı nesnelerinin şemasını kurar, değiştirir veya kaldırır.',
        engineeringNote: 'Kısıtlamalar hatalı verinin diske yazılmasını en alt katmanda engeller.',
      },
      {
        item: 'DML Komutları (INSERT · UPDATE · DELETE)',
        syntaxOrRule: 'UPDATE urunler SET stok = stok - 1 WHERE id = 10 AND stok > 0;',
        runtimeBehavior: 'Satırları ekler, günceller veya `WHERE` koşuluna uyanları siler.',
        engineeringNote: '`WHERE` olmadan `UPDATE`/`DELETE` çalıştırmak tüm tabloyu etkiler!',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`UPDATE` veya `DELETE` yazarken her zaman önce `WHERE` koşulunu yaz ve `SELECT` ile test et.',
      'Para sütunlarında `FLOAT` yerine `DECIMAL(10,2)` kullan.',
      'Silmeden önce `BEGIN` aç; sonuçtan eminsen `COMMIT`, hata varsa `ROLLBACK` yap.',
      'Tarihçe gerektiren kayıtlarda fiziksel silme yerine `aktif` / `silindi_at` sütunu tercih et.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: CHECK Kısıtlamalı Tablo, Güvenli UPDATE ve ROLLBACK Testi',
    page3RealWorldScenarioBody: [
      'Stok değerinin eksiye düşmesini `CHECK` kısıtlamasıyla engelleyen tablo ve güvenli `WHERE` güncellemesi kuralım.',
    ],
    page3SecondaryCodeTitle: 'DDL Kısıtlamaları ve Güvenli DML Akışı',
    page3SecondaryCode: `CREATE TABLE urunler (
    id INT PRIMARY KEY,
    ad VARCHAR(100) NOT NULL,
    fiyat DECIMAL(10,2) NOT NULL CHECK (fiyat >= 0),
    stok INT NOT NULL DEFAULT 0 CHECK (stok >= 0)
);
INSERT INTO urunler (id, ad, fiyat, stok) VALUES (1, 'Klavye', 950.00, 10);
UPDATE urunler SET stok = stok - 2 WHERE id = 1 AND stok >= 2;`,
    page3SecondaryOutput: `-- 1 satir guncellendi (stok=8); stok < 0 denemesi CHECK ile engellenir.`,
    page3ThinkAnswerGuide: '`WHERE` olmadan yazılan `UPDATE urunler SET fiyat = 100;` tablodaki tüm ürünlerin fiyatını istisnasız `100` yapar; geri dönüşü ancak açık bir Transaction (`ROLLBACK`) veya yedekle mümkündür.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `DELETE`, `TRUNCATE` ve `DROP` komutları arasındaki fark nedir?',
        answer: '`DELETE` (DML) `WHERE` ile seçili satırları siler ve geri alınabilir; `TRUNCATE` (DDL) tablodaki tüm satırları çok hızlı boşaltır; `DROP` (DDL) tablonun yapısını tamamen yok eder.',
      },
      {
        question: 'Soru 2: Stok düşerken neden `WHERE id = 1 AND stok >= 2` yazılır?',
        answer: 'Aynı anda iki kişi son ürünü almaya çalışırsa race condition yüzünden stoğun eksiye düşmesini atomik olarak engellemek için.',
      },
    ],
  },
  'sql-ch1': {
    page1ExtendedTheory: [
      'SQL bildirimseldir: Motora döngü kurdurmayız; `SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT ...` yazarak yalnızca ne istediğimizi söyleriz. Tekrarları atmak için **`DISTINCT`**, aralık için **`BETWEEN`** (iki uç dahil!), liste eşleşmesi için **`IN`**, metin kalıpları için **`LIKE`** (`%` sıfır/çok karakter, `_` tek karakter) kullanılır.',
      'SQL’de **`NULL`** boş veya sıfır değil **"bilinmiyor"** demektir! Bu yüzden `WHERE tel = NULL` her zaman boş döner; mutlaka **`IS NULL`** veya **`IS NOT NULL`** yazılmalıdır. Büyük listelerde hızlı sayfalama için **`ORDER BY ... LIMIT 20 OFFSET 40`** kullanılır.',
    ],
    page1ArchitectureNotes: [
      'SQL Mantıksal Yürütme Sırası: Yazarken `SELECT` en üsttedir ama motor önce `FROM -> WHERE -> SELECT -> DISTINCT -> ORDER BY -> LIMIT` sırasıyla çalıştırır! Bu yüzden `SELECT` içinde verilen takma ad (`AS`) `WHERE` içinde kullanılamaz.',
      '`LIKE` ve İndeks: `LIKE \'Ahmet%\'` başlangıçtan aradığı için B-Tree indeksini kullanır; `LIKE \'%Ahmet%\'` ise tüm tabloyu tarar (Full Table Scan).',
      'Kapsayıcı `BETWEEN`: `WHERE tarih BETWEEN \'2026-01-01\' AND \'2026-01-31\'` saat damgalı (`TIMESTAMP`) sütunlarda 31 Ocak öğleden sonrasını kaçırabilir; `>= baslangic AND < ertesi_gun` en güvenlisidir.',
      '`SELECT *` Yasağı: Üretimde yalnızca gereken sütunları seçmek ağ ve bellek yükünü azaltır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Üç Değerli Mantık (3VL): `TRUE`, `FALSE` ve `UNKNOWN` (`NULL`). `NULL = NULL` sonucu `TRUE` değil `UNKNOWN`’dır!',
      'Sayfalama Performansı: Çok büyük tablolarda yüksek `OFFSET 100000` yavaşlar; yerine son görülen ID üzerinden `WHERE id > 100000 LIMIT 20` (Keyset Pagination) kullanılır.',
    ],
    page2ReferenceRows: [
      {
        item: 'LIKE · BETWEEN · IN · DISTINCT',
        syntaxOrRule: "WHERE ad LIKE 'A%' AND yas BETWEEN 18 AND 25 AND sehir IN ('Ankara','Izmir')",
        runtimeBehavior: 'Desen eşler, kapsayıcı aralık ve liste filtresi uygular.',
        engineeringNote: 'PostgreSQL’de büyük/küçük harf duyarsız arama için `ILIKE` kullanılır.',
      },
      {
        item: 'IS NULL / IS NOT NULL & LIMIT/OFFSET',
        syntaxOrRule: 'WHERE teslim_tarihi IS NULL ORDER BY tarih DESC LIMIT 10;',
        runtimeBehavior: 'Bilinmeyen kayıtları yakalar ve sıralı sayfalama döndürür.',
        engineeringNote: '`ORDER BY` olmadan `LIMIT` kullanmak her seferinde rastgele sıra verebilir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`NULL` denetiminde asla `= NULL` veya `!= NULL` yazma; `IS NULL` / `IS NOT NULL` kullan.',
      '`WHERE` içinde `SELECT` takma adını (`AS`) kullanmaya çalışma.',
      '`LIMIT` kullanırken tutarlı sayfalama için daima `ORDER BY` ekle.',
      '`TIMESTAMP` aralıklarında `BETWEEN` yerine `>= ... AND < ...` tercih et.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Teslim Edilmemiş Siparişleri Sayfalama ve LIKE Analizi',
    page3RealWorldScenarioBody: [
      '`IS NULL`, `IN`, `LIKE` ve `ORDER BY ... LIMIT` yapılarının gerçek yürütme sırasıyla nasıl çalıştığını görelim.',
    ],
    page3SecondaryCodeTitle: 'Çok Kriterli Filtreleme ve IS NULL Sorgusu',
    page3SecondaryCode: `SELECT id, musteri_ad, tutar
FROM siparisler
WHERE teslim_tarihi IS NULL
  AND sehir IN ('Ankara', 'Istanbul')
  AND musteri_ad LIKE 'E%'
ORDER BY tutar DESC
LIMIT 5;`,
    page3SecondaryOutput: `-- Teslim tarihi NULL olan, Ankara/Istanbul'da 'E' ile baslayan en yuksek 5 siparis doner.`,
    page3ThinkAnswerGuide: 'SQL motoru `WHERE` aşamasını `SELECT` sütun takma adlarını oluşturmadan önce çalıştırır; ayrıca `NULL` değeri `= NULL` ile karşılaştırıldığında sonuç `TRUE` değil `UNKNOWN` çıktığı için satırlar elenir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `WHERE puan = NULL` neden hiçbir satır getirmez?',
        answer: 'SQL’de `NULL` bilinmeyen değerdir; herhangi bir şeyle `=` veya `<>` kıyaslaması `UNKNOWN` döndürür. Doğrusu `IS NULL` kullanmaktır.',
      },
      {
        question: 'Soru 2: SQL sorgusu yazıldığı sırada mı çalıştırılır?',
        answer: 'Hayır; motor `FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT` sırasıyla yürütür.',
      },
    ],
  },
  'sql-ch2': {
    page1ExtendedTheory: [
      'İlişkisel veritabanında veriler tekrar etmemek için bölünür (`musteriler`, `siparisler`) ve ortak anahtarlar (`PRIMARY KEY` = `FOREIGN KEY`) üzerinden **`JOIN`** ile birleştirilir. **`INNER JOIN`** iki tabloda da eşleşen satırları getirir; **`LEFT JOIN`** sol tablodaki tüm satırları korur, sağda karşılık yoksa `NULL` basar ("hiç sipariş vermemiş müşteriler" analizi!).',
      '**`RIGHT JOIN`** sağ tabloyu korur; **`FULL OUTER JOIN`** her iki taraftaki eşleşmeyenleri de getirir; **`SELF JOIN`** ise bir tabloyu kendisiyle eşler (ör. çalışan–yönetici hiyerarşisi).',
    ],
    page1ArchitectureNotes: [
      'LEFT JOIN + WHERE Tuzağı: `LEFT JOIN` yaptıktan sonra sağ tablonun bir sütununa `WHERE b.durum = "Aktif"` şartı koyarsan tüm `NULL` satırlar silinir ve sorgu gizlice `INNER JOIN`’e dönüşür! Filtreyi `ON` içine yaz.',
      'Hiç Eşleşmeyenleri Bulma (Anti-Join): `SELECT m.* FROM musteriler m LEFT JOIN siparisler s ON s.m_id = m.id WHERE s.id IS NULL;` kalıbı çok hızlıdır.',
      'Kartesyen Patlama: Birleştirmede `ON` koşulu yanlışsa `1000 × 1000 = 1.000.000` satır oluşur.',
      'FK İndeksi: `FOREIGN KEY` sütunlarını indekslemek `JOIN` hızını katbekat artırır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'JOIN Algoritmaları: Küçük tablolarda Nested Loop, sıralı veride Merge Join, büyük eşitlik birleştirmelerinde Hash Join motor tarafından seçilir.',
      'Tablo Takma Adları (`AS`): `FROM musteriler m JOIN siparisler s` yazmak hem okunabilirliği artırır hem aynı isimdeki `id` sütunlarının çakışmasını önler.',
    ],
    page2ReferenceRows: [
      {
        item: 'INNER JOIN & LEFT JOIN',
        syntaxOrRule: 'FROM A INNER JOIN B ON A.id = B.a_id · LEFT JOIN B ON ...',
        runtimeBehavior: '`INNER` yalnızca kesişimi; `LEFT` sol tablonun tamamını (eşleşmeyenler `NULL` ile) döndürür.',
        engineeringNote: 'Eksik/kayıpsız raporlarda `INNER` yerine `LEFT JOIN` seçilmelidir.',
      },
      {
        item: 'SELF JOIN & FULL OUTER JOIN',
        syntaxOrRule: 'FROM calisan c LEFT JOIN calisan y ON c.yonetici_id = y.id',
        runtimeBehavior: 'Aynı tablo içindeki ağaç/hiyerarşi bağlarını çözer; `FULL` iki tarafı da korur.',
        engineeringNote: 'Takma ad (`c` ve `y`) olmadan SELF JOIN yazılamaz.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`LEFT JOIN` sonrası sağ tablo filtresini `WHERE` yerine `ON ... AND` içine koy.',
      'Her JOIN’de tablolar için kısa takma ad (`m`, `s`) kullan.',
      'Birleşme sütunlarının (`PK = FK`) aynı veri tipinde ve indekslenmiş olduğundan emin ol.',
      'Hiç kaydı olmayanları bulmak için `LEFT JOIN ... WHERE sag.id IS NULL` kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Hiç Siparişi Olmayan Müşteriler ve Çalışan–Yönetici Self Join',
    page3RealWorldScenarioBody: [
      'Anti-Join ile hiç sipariş vermeyen müşterileri bulup `SELF JOIN` ile çalışan-yönetici ağacını tek sorguda kuralım.',
    ],
    page3SecondaryCodeTitle: 'LEFT JOIN Anti-Join ve SELF JOIN Örneği',
    page3SecondaryCode: `-- 1) Hic siparisi olmayan musteriler (Anti-Join)
SELECT m.id, m.ad
FROM musteriler m
LEFT JOIN siparisler s ON s.musteri_id = m.id
WHERE s.id IS NULL;

-- 2) Calisan ve Yoneticisi (Self Join)
SELECT c.ad AS calisan, COALESCE(y.ad, 'Genel Mudur') AS yonetici
FROM calisanlar c
LEFT JOIN calisanlar y ON c.yonetici_id = y.id;`,
    page3SecondaryOutput: `-- Ilk sorgu siparissiz musterileri, ikincisi her calisanin yonetici adini dondurur.`,
    page3ThinkAnswerGuide: '`LEFT JOIN` ile gelen sağ tablo sütunu eşleşmeyen satırlarda `NULL` olur; üzerine `WHERE sag.durum = "Aktif"` yazarsan `NULL = "Aktif"` yanlış çıktığı için koruduğun satırların hepsi düşer.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `INNER JOIN` ile `LEFT JOIN` arasındaki temel fark nedir?',
        answer: '`INNER JOIN` yalnızca her iki tabloda eşleşen kayıtları getirir; `LEFT JOIN` ise sol tablodaki tüm satırları tutup sağda karşılığı olmayanlara `NULL` koyar.',
      },
      {
        question: 'Soru 2: `LEFT JOIN` sağ tablo koşulu neden `ON` içine konmalıdır?',
        answer: 'Sağ sütuna `WHERE` içinde koşul koymak `NULL` üreten satırları eleyerek `LEFT JOIN`’i fiilen `INNER JOIN`’e çevirir.',
      },
    ],
  },
  'sql-ch9': {
    page1ExtendedTheory: [
      'SQL kendi içinde güçlü yerleşik fonksiyonlar barındırır: Metin işleme (`UPPER`, `LOWER`, `SUBSTR`/`SUBSTRING`, `LENGTH`, `TRIM`), sayı/tarih işleme (`ROUND`, `CURRENT_DATE`) ve boş değer koruyucu **`COALESCE(a, b, 0)`** (Oracle’daki `NVL`’nin standart karşılığı — ilk `NULL` olmayan değeri döndürür!).',
      'Sorgu içinde koşullu sınıflandırma için **`CASE WHEN kosul THEN sonuc ELSE diger END`** kullanılır. Karmaşık sorularda sorgu içi **Alt Sorgu (Subquery)** (`WHERE maas > (SELECT AVG(maas) FROM calisanlar)`) ve iki sorgunun sonucunu alt alta birleştiren küme operatörleri (**`UNION`** tekrarları siler, **`UNION ALL`** silmez ve hızlıdır, **`INTERSECT`** kesişimi, **`EXCEPT`** farkı alır) güçlü analizler kurar.',
    ],
    page1ArchitectureNotes: [
      '`COALESCE` vs `NVL`: `COALESCE` ANSI SQL standardıdır ve ikiden fazla yedek argüman alabilir.',
      '`UNION` vs `UNION ALL`: Tekrarları elemeye gerek yoksa `UNION ALL` kullan; `UNION` sıralama/tekilleştirme maliyeti öder.',
      '`IN` vs `EXISTS` Alt Sorgusu: Alt sorgu çok büyükse ve sonuçta `NULL` varsa `NOT IN` tüm sonucu boşaltabilir! `NOT EXISTS` hem güvenli hem çok daha hızlıdır.',
      '`CASE WHEN` Kısa Devresi: Yukarıdan aşağıya ilk doğru `WHEN` dalı çalışır, diğerlerine bakılmaz.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`NOT IN (..., NULL)` Tuzağı: `x NOT IN (1, 2, NULL)` ifadesi `x != 1 AND x != 2 AND x != NULL` anlamına gelir ve son parça `UNKNOWN` olduğu için sıfır satır döner! Çözüm her zaman `NOT EXISTS` kullanmaktır.',
      'İlişkili (Correlated) Alt Sorgu: Dış sorgunun her satırı için iç sorguyu tekrar çalıştırır; mümkün olduğunda `JOIN` veya `CTE` ile değiştirmek hızı artırır.',
    ],
    page2ReferenceRows: [
      {
        item: 'SUBSTR · UPPER · COALESCE · CASE WHEN',
        syntaxOrRule: 'COALESCE(indirim, 0) · CASE WHEN not >= 50 THEN \'Gecti\' ELSE \'Kaldi\' END',
        runtimeBehavior: 'Metin dilimler, `NULL` değerleri sıfıra çeker ve satır içi koşullu etiket üretir.',
        engineeringNote: '`CASE` içinde her `THEN` dalının aynı veya uyumlu veri tipi döndürmesine dikkat et.',
      },
      {
        item: 'Subquery · UNION ALL · INTERSECT · EXCEPT',
        syntaxOrRule: 'SELECT ... UNION ALL SELECT ... | WHERE NOT EXISTS (SELECT 1 FROM ...)',
        runtimeBehavior: 'Sorgu sonuçlarını dikey birleştirir/kesiştirir veya varlık kontrolü yapar.',
        engineeringNote: 'Küme operatörlerinde iki `SELECT`’in sütun sayıları ve tipleri eşleşmelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Alt sorguda `NULL` ihtimali varsa `NOT IN` değil mutlaka `NOT EXISTS` kullan.',
      'Tekrar temizliği gerekmiyorsa `UNION` yerine hızlı `UNION ALL` seç.',
      '`CASE` bloğunun sonunu `END` ile kapatmayı ve `ELSE` koymayı unutma (`ELSE` yoksa `NULL` döner).',
      'İki sorguyu `UNION` ile bağlarken sütun sayılarının eşit olduğunu kontrol et.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Ortalama Üstü Maaş Alt Sorgusu, CASE WHEN ve COALESCE',
    page3RealWorldScenarioBody: [
      '`COALESCE` ile eksik primi 0 sayıp `CASE WHEN` ve alt sorguyla şirket ortalaması üstündeki personeli sınıflandıralım.',
    ],
    page3SecondaryCodeTitle: 'CASE WHEN, COALESCE ve Alt Sorgu Analizi',
    page3SecondaryCode: `SELECT ad,
       maas + COALESCE(prim, 0) AS toplam_gelir,
       CASE
           WHEN maas > (SELECT AVG(maas) FROM personel) THEN 'Ortalama Ustu'
           ELSE 'Standart'
       END AS segment
FROM personel
WHERE EXISTS (SELECT 1 FROM departman d WHERE d.id = personel.dept_id);`,
    page3SecondaryOutput: `-- Tum personelin null-guvenli geliri ve ortalamaya gore segmenti hesaplanir.`,
    page3ThinkAnswerGuide: '`NOT IN` içinde tek bir `NULL` bile bulunduğunda tüm mantıksal karşılaştırma `UNKNOWN` olur ve hiç satır dönmez; `NOT EXISTS` yalnızca eşleşme var mı yok mu diye baktığından `NULL` tuzağına düşmez.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `UNION` ile `UNION ALL` arasındaki performans ve sonuç farkı nedir?',
        answer: '`UNION` tekrar eden satırları sıralayıp elediği için yavaştır; `UNION ALL` tüm satırları elemeden birleştirir ve çok daha hızlıdır.',
      },
      {
        question: 'Soru 2: `COALESCE(a, b, 0)` ne iş yapar?',
        answer: 'Soldan sağa parametreleri tarar ve `NULL` olmayan ilk değeri döndürür; hepsi `NULL` ise `0` verir.',
      },
    ],
  },
  'sql-ch3': {
    page1ExtendedTheory: [
      'Binlerce satırı kategori veya şehre göre özetlemek için toplulaştırma fonksiyonları (**`COUNT`**, **`SUM`**, **`AVG`**, **`MIN`**, **`MAX`**) ile **`GROUP BY`** kullanılır. Çok önemli kural: **`WHERE`** gruplamadan *önce* ham satırları süzer (içinde `SUM/COUNT` yazamazsın!); **`HAVING`** ise `GROUP BY` tamamlandıktan *sonra* grup özetlerini süzer (`HAVING COUNT(*) > 5`).',
      'Modern analizlerde satırları tek özet satırına sıkıştırmadan hem satır detayını hem de grup/sıralama hesabını yan yana görmek için **Pencere Fonksiyonları (`OVER (PARTITION BY ... ORDER BY ...)`)** — `ROW_NUMBER()`, `RANK()`, `SUM() OVER()` — ve karmaşık sorguları okunaklı parçalara bölen **CTE (`WITH gecici AS (...)`)** kullanılır.',
    ],
    page1ArchitectureNotes: [
      '`COUNT(*)` vs `COUNT(sutun)`: `COUNT(*)` boş (`NULL`) dahil tüm satırları sayar; `COUNT(telefon)` yalnızca `NULL` olmayanları sayar!',
      '`GROUP BY` Altın Kuralı: `SELECT` içindeki toplulaştırılmamış her sütun mutlaka `GROUP BY` listesinde bulunmalıdır.',
      'Pencere Fonksiyonu Gücü: `GROUP BY` satır sayısını azaltırken `OVER (...)` her satırı koruyup yanına grup ortalaması/sıra numarası ekler.',
      'CTE (`WITH`): İç içe 4 alt sorguyu yukarıdan aşağıya okunan temiz adımlara ayırır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`ROW_NUMBER` vs `RANK` vs `DENSE_RANK`: Aynı puanda iki kişi varsa `ROW_NUMBER` `1, 2, 3`; `RANK` `1, 1, 3` (atlar); `DENSE_RANK` `1, 1, 2` (atlamaz) numarası verir.',
      '`WHERE`’de erken filtreleme: Mümkün olan şartları `HAVING` yerine `WHERE` içine almak gruplanacak satır sayısını düşürüp sorguyu hızlandırır.',
    ],
    page2ReferenceRows: [
      {
        item: 'GROUP BY & HAVING vs WHERE',
        syntaxOrRule: 'SELECT bolum, COUNT(*) FROM ogr WHERE aktif = 1 GROUP BY bolum HAVING COUNT(*) >= 10;',
        runtimeBehavior: '`WHERE` satırları eler, `GROUP BY` gruplar, `HAVING` ise grup toplamını filtreler.',
        engineeringNote: 'Toplulaştırma olmayan filtreyi `HAVING`’e değil `WHERE`’e koy.',
      },
      {
        item: 'Pencere Fonksiyonları & CTE',
        syntaxOrRule: 'WITH ozet AS (...) SELECT ad, ROW_NUMBER() OVER(PARTITION BY dept ORDER BY maas DESC) FROM p;',
        runtimeBehavior: 'Satırları daraltmadan bölüm içi sıralama ve hareketli toplam üretir.',
        engineeringNote: 'Pencere sonucu doğrudan `WHERE` içinde filtrelenemediği için CTE içine sarılır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`WHERE` içinde `COUNT()` veya `SUM()` yazma; `HAVING` kullan.',
      '`SELECT`’teki her gruplanmamış sütunu `GROUP BY`’a ekle.',
      '`NULL` hücreleri de saymak istiyorsan `COUNT(*)`, dolu hücreleri sayacaksan `COUNT(sutun)` yaz.',
      'Pencere fonksiyonu çıktısını (`rn = 1`) filtrelemek için CTE (`WITH`) kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: CTE + ROW_NUMBER ile Her Kategorinin En Çok Satan 2 Ürünü',
    page3RealWorldScenarioBody: [
      'Klasik `GROUP BY` ile çözülmesi çok zor olan "her kategorideki en yüksek gelirli ilk 2 ürünü bul" problemini CTE ve `OVER (PARTITION BY ...)` ile çözelim.',
    ],
    page3SecondaryCodeTitle: 'CTE ve Pencere Fonksiyonu ile Top-N Raporu',
    page3SecondaryCode: `WITH sirali_urunler AS (
    SELECT kategori, urun_ad, ciro,
           ROW_NUMBER() OVER (PARTITION BY kategori ORDER BY ciro DESC) AS sira
    FROM satis_ozeti
)
SELECT kategori, urun_ad, ciro
FROM sirali_urunler
WHERE sira <= 2;`,
    page3SecondaryOutput: `-- Her kategori icin cirosu en yuksek ilk 2 urunu tek geciste listeler.`,
    page3ThinkAnswerGuide: '`WHERE` komutu veritabanı motorunda `GROUP BY`’dan önce çalıştığı için o aşamada henüz grup toplamları hesaplanmamıştır; grup toplamları yalnızca `GROUP BY` sonrasında çalışan `HAVING` ile süzülebilir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `WHERE` ile `HAVING` arasındaki fark nedir?',
        answer: '`WHERE` gruplamadan önce tekil satırları süzer ve toplama fonksiyonu alamaz; `HAVING` gruplamadan sonra grupları süzer (`HAVING SUM(tutar) > 1000`).',
      },
      {
        question: 'Soru 2: `ROW_NUMBER()` ile `GROUP BY` farkı nedir?',
        answer: '`GROUP BY` grup başına tek özet satırı bırakır; `ROW_NUMBER() OVER (...)` ise tüm satırları korur ve her satırın yanına kendi bölümündeki sırayı yazar.',
      },
    ],
  },
  'sql-ch4': {
    page1ExtendedTheory: [
      'Veritabanı hızının temel aracı **B-Tree İndeks**tir: Milyonlarca satırı baştan sona okumak yerine kitap fihristi gibi `O(log N)` adımda hedef satıra ulaşır. Çok sık okunan `WHERE` ve `JOIN` sütunlarına indeks eklenir; ancak her gereksiz indeks `INSERT/UPDATE` hızını yavaşlatır.',
      'Bankacılık ve kritik kayıtlarda bütünlüğü koruyan **Transaction (`BEGIN ... COMMIT / ROLLBACK`)** yapısı 4 **ACID** ilkesine dayanır: **Atomicity** (ya hep ya hiç), **Consistency** (kısıtlama ve toplamlar bozulmaz), **Isolation** (eşzamanlı işlemler birbirini kirletmez), **Durability** (`COMMIT` sonrası elektrik gitse bile veri diskte kalır). Çok kullanıcılı PostgreSQL/Supabase sistemlerinde ise her kullanıcının yalnızca kendi satırını görmesini **`RLS (Row Level Security)`** politikaları garanti eder.',
    ],
    page1ArchitectureNotes: [
      'Bileşik İndeks Sırası (`(sehir, tarih)`): Soldaki ilk sütun (`sehir`) sorguda yoksa indeks verimli kullanılamaz (Leftmost Prefix Rule).',
      'İndeks Maliyeti: Her `INSERT/UPDATE/DELETE` işleminde tabloyla birlikte indeks ağaçları da güncellenir.',
      'Deadlock Önleme: Birden çok hesabı/satırı güncellerken kilitleri tüm servislerde aynı sırayla (`ORDER BY id`) almak kilitlenmeyi önler.',
      'RLS Güvenliği: `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` sonrasında politika yazılmazsa tablo tüm kullanıcı sorgularına kapalı kalır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'ACID Havale Senaryosu: Ali’den 500 TL düşüp Veli’ye 500 TL eklerken ikinci adımda elektrik kesilirse `Atomicity` tüm işlemi `ROLLBACK` ederek 500 TL’nin havada kaybolmasını önler.',
      'İzole Seviyeler: PostgreSQL varsayılan `READ COMMITTED` seviyesi kirli veriyi (Kirli Okuma) engeller; hassas envanter için `SERIALIZABLE` seçilir.',
    ],
    page2ReferenceRows: [
      {
        item: 'B-Tree İndeks & Sorgu Planı',
        syntaxOrRule: 'CREATE INDEX idx_siparis_uye ON siparisler(uye_id, tarih DESC);',
        runtimeBehavior: 'Arama ve sıralamayı tam tablo taramasından ağaç aramasına çevirerek milisaniyelere indirir.',
        engineeringNote: 'Sorgunun indeksi kullanıp kullanmadığını `EXPLAIN ANALYZE` ile doğrulayabilirsin.',
      },
      {
        item: 'Transaction (ACID) & RLS Politikası',
        syntaxOrRule: 'BEGIN; ... COMMIT; | CREATE POLICY p ON notlar USING (auth.uid() = user_id);',
        runtimeBehavior: 'Çok adımlı güncellemeleri atomik kilitler ve satır düzeyinde erişimi sınırlar.',
        engineeringNote: 'Hata anında mutlaka `ROLLBACK;` çalıştırılmalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Okuma ağırlıklı `FK` ve `WHERE` sütunlarına indeks ekle, her sütunu indeksleme.',
      'Para/stok gibi çoklu adımlarda `BEGIN ... COMMIT` kullan.',
      'Aynı satırları güncelleyen işlemlerde kilit sırasını (`id`’ye göre artan) sabit tut.',
      'Supabase/PostgreSQL’de RLS açtıktan sonra mutlaka `SELECT/INSERT` politikası tanımla.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: ACID Banka Havalesi ve Bileşik İndeksleme',
    page3RealWorldScenarioBody: [
      'İki hesap arası para transferini `BEGIN ... COMMIT` içine alıp bakiye eksiye düşmeyecek şekilde güvenli kilitleyelim.',
    ],
    page3SecondaryCodeTitle: 'ACID Transaction ve B-Tree İndeks Örneği',
    page3SecondaryCode: `CREATE INDEX idx_hesap_sahip ON hesaplar(sahip_id);

BEGIN;
UPDATE hesaplar SET bakiye = bakiye - 500 WHERE id = 1 AND bakiye >= 500;
UPDATE hesaplar SET bakiye = bakiye + 500 WHERE id = 2;
COMMIT;`,
    page3SecondaryOutput: `-- Iki guncelleme atomik paket olarak onaylandi; ariza aninda ROLLBACK yapilir.`,
    page3ThinkAnswerGuide: 'İki ayrı UPDATE tek bir `BEGIN ... COMMIT` paketine alınmazsa, ilk sorgu düşülüp ikincisi hata verdiğinde para hesaptan eksilmiş ama karşıya geçmemiş olur (`Atomicity` ihlali).',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: ACID kısaltmasındaki 4 ilkeyi açıklayın.',
        answer: 'Atomicity (ya hep ya hiç), Consistency (tutarlılık ve kısıtlamaların korunması), Isolation (eşzamanlı işlemlerin birbirini bozmaması), Durability (onaylı verinin kalıcılığı).',
      },
      {
        question: 'Soru 2: İndeks okuma hızını artırıyorsa neden her sütuna indeks koymayız?',
        answer: 'Her indeks disk alanı kaplar ve her `INSERT/UPDATE/DELETE` işleminde indeks ağacını güncelleme maliyeti oluşturur.',
      },
    ],
  },
};
