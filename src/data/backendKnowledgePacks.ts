// Deep, production-grade corporate backend knowledge packs (zero external source citations)

export function buildRestApiHttpDesignContent(): string {
  return `## 1. HTTP Protokolü ve Sürüm Evrimi (Temel Tanımlar)
- HTTP (Hypertext Transfer Protocol): İstemci (tarayıcı, mobil uygulama, başka bir mikroservis) ile sunucu arasında istek (Request) ve yanıt (Response) döngüsüyle veri taşıyan uygulama katmanı protokolüdür.
- Durumsuzluk (Statelessness): Sunucu, önceki istekten kalan oturum bilgisini bellekte tutmak zorunda değildir; her HTTP isteği kimlik doğrulama ve işleme için gereken tüm bağlamı (ör. Authorization başlığı) kendi içinde taşır. Bu özellik yatay ölçeklemeyi (horizontal scaling) mümkün kılar.
- HTTP/1.1: Metin tabanlıdır; aynı TCP bağlantısını yeniden kullanır (Keep-Alive) ancak bir yanıt bitmeden diğeri geçemediği için baş-of-line (HOL) tıkanması yaşar.
- HTTP/2: İkili (binary) çerçeveleme, başlık sıkıştırma (HPACK) ve tek TCP bağlantısı üzerinde eşzamanlı çoklama (multiplexing) sunar; modern API iletişiminde standarttır.
- HTTP/3 (QUIC): TCP yerine UDP üzerinde çalışır; paket kaybında diğer akışları bloklamaz, mobil ve yüksek gecikmeli ağlarda el sıkışma süresini ciddi biçimde azaltır.

## 2. REST Mimari İlkeleri ve Güvenli/İdempotent Metotlar
- REST (Representational State Transfer): Kaynakları (User, Order, Invoice) benzersiz URI'lar ile temsil eden, standart HTTP fiilleri ve durum kodlarıyla etkileşim kuran mimari stildir.
- Güvenli Metot (Safe Method): Sunucu tarafında veri durumunu değiştirmeyen metotlardır (GET, HEAD, OPTIONS). Yan etki oluşturmamalıdır.
- İdempotent (Tekrarlanabilir) Metot: Aynı istek ağ hatası nedeniyle 1 kez veya 5 kez gönderilse de sunucudaki son durumun değişmemesidir. GET, PUT ve DELETE idempotenttir; POST varsayılan olarak idempotent değildir.
- GET: Kaynak okur; gövde (body) taşımaz, önbelleklenebilir (cacheable).
- POST: Yeni kaynak oluşturur veya durum değiştiren işlem başlatır; başarıda 201 Created ve Location başlığı döndürmek iyi pratiktir.
- PUT: Kaynağın tamamını gönderilen gövdeyle değiştirir (tam güncelleme).
- PATCH: Kaynağın yalnızca gönderilen alanlarını günceller (kısmi güncelleme).
- DELETE: Kaynağı kaldırır (veya kurumsal sistemlerde soft-delete ile isDeleted=true işaretler).

## 3. Kurumsal URL Tasarımı, Sayfalama ve Filtreleme
- İsim (Noun) Kullan, Fiil Kullanma: /api/v1/getUsers veya /api/v1/deleteOrder yerine çoğul kaynak adları (/api/v1/users, /api/v1/orders/42) ve doğru HTTP metodu kullan.
- Hiyerarşik İlişkiler: Alt kaynakları mantıklı derinlikte ifade et (/api/v1/customers/12/orders?status=Paid&sort=-createdAt). İki seviyeden derin iç içe yollardan kaçın.
- Offset Tabanlı Sayfalama (?page=3&pageSize=20): Küçük ve orta tablolar için pratiktir; ancak milyonluk satırlarda OFFSET 500000 veritabanını yavaşlatır ve araya yeni kayıt girince satır kayması olur.
- Cursor (Keyset) Tabanlı Sayfalama (?afterId=98412&limit=20): İndeks üzerinden doğrudan sonraki dilime atlar; yüksek trafikli akışlarda (sipariş geçmişi, loglar, bildirimler) O(log N) hızında kararlı performans verir.

## 4. HTTP Durum Kodları Karar Rehberi ve Standart Hata Gövdesi
- 200 OK: Başarılı okuma veya güncelleme yanıtı.
- 201 Created: POST ile yeni kayıt başarıyla oluşturuldu.
- 204 No Content: İşlem başarılı ancak gövde dönmeye gerek yok (ör. DELETE veya boş güncelleme).
- 400 Bad Request: JSON sözdizimi bozuk veya doğrulama (validation) kuralları ihlal edildi.
- 401 Unauthorized: Kimlik doğrulama eksik, token süresi dolmuş veya geçersiz.
- 403 Forbidden: Kullanıcı tanınıyor (token geçerli) ancak bu kaynak/işlem için yetkisi yok.
- 404 Not Found: İstenen kaynak bulunamadı.
- 409 Conflict: Çakışma durumu (aynı e-posta zaten kayıtlı veya eşzamanlı güncelleme sürüm çakışması).
- 422 Unprocessable Entity: JSON geçerli ama iş kuralı açısından anlamsız (ör. bitiş tarihi başlangıçtan önce).
- 429 Too Many Requests: Hız sınırı (Rate Limit) aşıldı; Retry-After başlığı ile bekleme süresi bildirilir.
- 500 / 502 / 503 / 504: Sunucu içi hata (500), üst akış geçit hatası (502), geçici bakım/aşırı yük (503), zaman aşımı (504).

### RFC 7807 / RFC 9457 ProblemDetails Standart Hata Örneği
  {
    "type": "urn:api:error:validation",
    "title": "İstek doğrulama hatası",
    "status": 400,
    "detail": "Sipariş tutarı sıfırdan büyük olmalıdır.",
    "instance": "/api/v1/orders",
    "traceId": "00-8f4a21c9d3e1b7a2-1a4b2c-01",
    "errors": {
      "totalAmount": ["Tutar 0'dan büyük olmalıdır."]
    }
  }

## 5. Versiyonlama, Rate Limiting, CORS ve Idempotency-Key
- API Versiyonlama: Geriye dönük kırıcı (breaking) değişikliklerde URI versiyonlaması (/api/v1/orders -> /api/v2/orders) en açık ve izlenebilir yöntemdir; mevcut istemcileri bozmadan geçiş sağlar.
- Rate Limiting (Hız Sınırlandırma): Brute-force ve DoS yüklerini engellemek için IP, API Key veya UserId başına pencere limiti uygulanır. En yaygın algoritmalar Fixed Window, Sliding Window Log ve ani sıçramalara toleranslı Token Bucket'tır.
- CORS (Cross-Origin Resource Sharing): Tarayıcının farklı origin (protokol + alan adı + port) adreslerine yaptığı istekleri denetleyen güvenlik mekanizmasıdır. Üretimde Access-Control-Allow-Origin: * ile kimlik bilgisi (credentials) asla birlikte açılmaz; izinli domain listesi açıkça tanımlanır.
- Idempotency-Key (Çift İşlem Koruması): Ödeme veya sipariş oluşturma POST isteklerinde istemci benzersiz bir Idempotency-Key (UUID) başlığı gönderir. Sunucu bu anahtarı Redis/DB'de saklar; ağ kopması yüzünden aynı istek tekrar gelirse ikinci kez tahsilat yapmadan ilk yanıtı döndürür.

## 6. Sık Yapılan API Tasarım Hataları
- Hata durumunda 200 OK dönüp gövdeye {"success": false} yazmak: İzleme araçları ve HTTP istemcileri hatayı yakalayamaz; mutlaka doğru 4xx/5xx kodu kullan.
- Veritabanı Entity nesnesini doğrudan API yanıtı olarak dönmek: Parola hash'i, dahili roller veya gereksiz ilişkili tablolar sızabilir; her zaman ayrı Request/Response DTO kullan.
- Sınırsız liste dönmek: GET /api/v1/orders isteğine varsayılan üst limit (ör. max pageSize=100) koymamak tek sorguda sunucu belleğini tüketir.`;
}

export function buildAuthJwtOauthContent(): string {
  return `## 1. Kimlik Doğrulama (Authentication) vs Yetkilendirme (Authorization)
- Kimlik Doğrulama (AuthN): "Sen kimsin?" sorusunu yanıtlar (parola, passkey, OAuth sağlayıcı, biyometrik veya istemci sertifikası ile kimliği kanıtlama). Başarısızlık kodu 401 Unauthorized'dır.
- Yetkilendirme (AuthZ): "Bu kaynağa erişmeye veya bu işlemi yapmaya iznin var mı?" sorusunu yanıtlar. Başarısızlık kodu 403 Forbidden'dır.
- Kimlik Bilgisi vs Oturum: Parola yalnızca giriş anında doğrulanır; sonraki tüm isteklerde Session ID çerezi veya imzalı JWT taşınır.

## 2. Stateful Session vs Stateless JWT Karşılaştırması
- Stateful Session (Sunucu Oturumu): Giriş sonrası sunucu rastgele, tahmin edilemez bir Session ID üretir, oturum verisini Redis/veritabanında saklar ve istemciye HttpOnly çerez olarak verir. Artısı: Oturum anında iptal edilebilir (logout/ban). Eksisi: Her istekte merkezi oturum deposuna erişim gerekir.
- Stateless JWT (JSON Web Token): Kullanıcı kimliği ve yetkileri imzalanmış bir token içinde istemcide taşınır; sunucu her istekte veritabanına gitmeden yalnızca kriptografik imzayı doğrular. Artısı: Mikroservisler arası kolay doğrulama. Eksisi: Süresi dolmadan token'ı iptal etmek (revocation) ek tasarım gerektirir.

## 3. JWT Anatomisi, İmzalama ve Refresh Token Rotation
- Header: Token türünü (JWT) ve imza algoritmasını (HS256 simetrik veya RS256/ES256 asimetrik) tutar. Base64Url kodludur, şifreli değildir.
- Payload (Claims): sub (kullanıcı ID), iat (üretim zamanı), exp (son kullanma zamanı), iss (yayıncı), aud (hedef servis) ve roller yer alır. Asla parola, TC kimlik veya kart numarası gibi gizli veriler payload'a konulmaz!
- Signature: Header + Payload birleşiminin gizli anahtar (HMAC) veya özel anahtar (RSA/ECDSA) ile imzalanmış özetidir; içerik değiştirilirse imza doğrulaması başarısız olur.
- Access Token + Refresh Token Mimarisi: Access Token kısa ömürlü tutulur (5–15 dakika). Uzun ömürlü Refresh Token (7–30 gün) yalnızca HttpOnly + Secure + SameSite=Strict çerezde saklanır ve veritabanında hash'lenmiş biçimde takip edilir.
- Refresh Token Rotation & Reuse Detection: Her yenilemede eski Refresh Token iptal edilip yeni bir çift üretilir. İptal edilmiş eski bir Refresh Token tekrar kullanılmaya çalışılırsa çalınma şüphesiyle o kullanıcının tüm aktif oturum ailesi anında sonlandırılır.

### Güvenli JWT Doğrulama Kontrol Listesi
  1. alg="none" saldırısına karşı izin verilen algoritmayı sunucuda sabit tanımla (örn. yalnızca RS256).
  2. exp, nbf, iss ve aud alanlarını her istekte zorunlu doğrula.
  3. Mikroservislerde HS256 ortak sırrı dağıtmak yerine RS256/ES256 + JWKS (/.well-known/jwks.json) kullan.
  4. Acil oturum kapatma için Redis üzerinde kısa ömürlü jti (JWT ID) kara listesi veya user tokenVersion kontrolü uygula.

## 4. OAuth 2.0 ve OpenID Connect (OIDC)
- OAuth 2.0: Bir uygulamanın kullanıcının parolasını bilmeden başka bir servisteki kaynaklara sınırlı yetkiyle (scope) erişmesini sağlayan yetkilendirme çerçevesidir.
- OpenID Connect (OIDC): OAuth 2.0 üzerine kurulu kimlik katmanıdır; Access Token'a ek olarak kullanıcı kimlik bilgilerini içeren imzalı bir ID Token döndürür ("Google ile Giriş Yap" akışının temelidir).
- Authorization Code + PKCE Akışı: Modern web (SPA) ve mobil uygulamalar için tek önerilen etkileşimli akıştır. İstemci rastgele code_verifier ve onun SHA-256 özeti code_challenge üretir; yetkilendirme kodu ele geçirilse bile verifier olmadan token'a dönüştürülemez.
- Client Credentials Akışı: Son kullanıcı olmadan iki backend servisin birbiriyle (Machine-to-Machine) güvenli konuşması için kullanılır.

## 5. Yetkilendirme Modelleri ve Parola Güvenliği
- RBAC (Role-Based Access Control): İzinler rollere (Admin, Editor, Support), roller kullanıcılara atanır. Kurumsal yönetim panellerinde net ve bakımı kolaydır.
- ABAC (Attribute-Based Access Control): Kullanıcı departmanı, kaynağın sahibi, saat aralığı veya IP gibi niteliklere göre dinamik kural verir (ör. "yalnızca kendi oluşturduğu taslak faturayı mesai saatlerinde düzenleyebilir").
- Ownership / IDOR Koruması: /api/v1/orders/504 isteğinde yalnızca "kullanıcı giriş yapmış mı?" değil, "504 numaralı sipariş gerçekten bu kullanıcıya mı ait?" kontrolü mutlaka sunucuda yapılmalıdır.
- Parola Özetleme (Password Hashing): MD5 veya SHA-256 hızlı olduğu için parola saklamada asla kullanılmaz. Her kullanıcı için benzersiz tuz (salt) ile bellek-yoğun Argon2id veya yüksek maliyetli bcrypt kullanılmalıdır.
- Çerez Bayrakları: Set-Cookie başlığında HttpOnly (JS erişimini kapatır, XSS koruması), Secure (yalnızca HTTPS), SameSite=Lax veya Strict (CSRF koruması) birlikte kullanılır.`;
}

export function buildCachingRedisPerformanceContent(): string {
  return `## 1. Önbellekleme (Caching) Nedir ve Temel Stratejiler
- Önbellekleme: Sık okunan veya hesaplaması maliyetli verilerin disk tabanlı veritabanı yerine yüksek hızlı RAM tabanlı bir katmanda (Redis veya yerel bellek) geçici olarak tutulmasıdır. Amaç gecikmeyi (latency) milisaniyelere indirmek ve veritabanı yükünü azaltmaktır.
- Cache-Aside (Lazy Loading): Uygulama önce cache'e bakar; bulursa (Cache Hit) hemen döner. Bulamazsa (Cache Miss) DB'den okur, sonucu belirli bir TTL ile cache'e yazar ve istemciye döner. En yaygın ve esnek backend desenidir.
- Write-Through: Yazma işlemi önce cache'e, ardından eşzamanlı olarak DB'ye yapılır. Okuma tutarlılığı yüksektir ancak yazma gecikmesi artar.
- Write-Behind (Write-Back): Veri önce hızla cache'e yazılır, DB'ye asenkron olarak toplu aktarılır. Yazma hızı çok yüksektir ancak ani çökmede veri kaybı riski taşır (sayaçlar, görüntülenme istatistikleri için uygundur).
- Eviction Politikaları (Bellek Dolunca Ne Silinir?): LRU (Least Recently Used — en uzun süredir kullanılmayan), LFU (Least Frequently Used — en az sıklıkla erişilen) ve TTL (Time-To-Live — süresi dolan kayıtların otomatik silinmesi).

## 2. Kritik Önbellek Tuzakları ve Mühendislik Çözümleri
- Cache Stampede (Thundering Herd): Çok popüler bir anahtarın (ör. ana sayfa kampanyası) TTL süresi dolduğu anda binlerce eşzamanlı istek aynı anda Cache Miss yaşayıp veritabanına saldırır. Çözüm: Distributed Lock (tek istek DB'ye gider, diğerleri kısa bekler), erken yenileme (probabilistic early expiration) veya arka plan yenileyici.
- Cache Penetration: Veritabanında hiç var olmayan rastgele ID'lerle (/products/-999) sürekli istek atıldığında her seferinde cache atlanıp DB vurulur. Çözüm: Olmayan kayıtlar için kısa süreli (30-60 sn) boş değer önbellekleme ve istek önünde Bloom Filter kullanma.
- Cache Avalanche: Binlerce anahtarın TTL süresi aynı saniyede biterse DB üzerinde ani trafik dalgası oluşur. Çözüm: TTL değerine rastgele sapma (jitter, ör. 300 sn + random(0, 60)) eklemek.

## 3. Redis Veri Yapıları ve Gerçek Backend Kullanım Alanları
- String: Basit anahtar-değer, JSON önbelleği, atomik sayaçlar (INCR / DECR) ve dağıtık kilitler (SET key val NX EX 10).
- Hash: Bir nesnenin alanlarını tek anahtar altında saklar (HSET user:42 name "Selin" role "Admin"); tüm JSON'ı yeniden yazmadan tek alanı güncellemeyi sağlar.
- List: Çift yönlü bağlı liste (LPUSH / RPOP / BRPOP); basit iş kuyrukları ve son N aktivite listesi için idealdir.
- Set: Tekrarsız eleman kümesi (SADD / SISMEMBER / SINTER); etiketler, benzersiz ziyaretçiler ve ortak arkadaş kesişimleri.
- Sorted Set (ZSET): Her elemanın sayısal skoru vardır (ZADD / ZRANGE); gerçek zamanlı skor tabloları (leaderboard), gecikmeli zamanlanmış görevler ve Sliding Window Rate Limiter yapımında mükemmeldir.
- Streams: Kalıcı, tüketici gruplu (Consumer Group) olay akışı; hafif ölçekli event streaming ihtiyaçlarında kullanılır.

### Redis Atomik Rate Limit ve Kilit Örnekleri
  # 1. Dağıtık Kilit (yalnızca anahtar yoksa 10 saniyeliğine al)
  SET lock:order:901 "worker-a" NX EX 10

  # 2. Dakikalık İstek Sayacı (ilk oluşturmada 60 sn TTL ver)
  INCR ratelimit:ip:203.0.113.8
  EXPIRE ratelimit:ip:203.0.113.8 60

## 4. Veritabanı Performansı: İndeksleme, N+1 ve Connection Pooling
- B-Tree İndeks: Sıralı dengeli ağaç yapısıdır; eşitlik (=), aralık (<, >, BETWEEN), sıralama (ORDER BY) ve önek aramalarında (LIKE 'ist%') tablo taramasını (Full Table Scan) O(log N) erişime indirir.
- Bileşik İndeks ve En Sol Önek Kuralı (Leftmost Prefix): (tenant_id, status, created_at) indeksi yalnızca tenant_id veya (tenant_id, status) sorgularını hızlandırır; ancak WHERE'de tenant_id yoksa sadece status sorgusunda etkin kullanılmaz.
- Covering Index (Kapsayan İndeks): SELECT'te istenen tüm sütunlar indeksin içinde (INCLUDE ile) yer alıyorsa veritabanı ana tablo sayfasına hiç gitmeden doğrudan indeksten (Index-Only Scan) yanıt döner.
- N+1 Sorgu Problemi: 100 siparişi çekip (1 sorgu) her siparişin müşterisini döngü içinde ayrı ayrı sorgulamak (100 sorgu) toplamda 101 sorgu üretir. Çözüm: SQL JOIN, EF Core .Include() veya toplu IN (...) (DataLoader) sorgusuyla 1-2 sorguya indirmek.
- Connection Pooling: Her HTTP isteğinde yeni TCP + TLS + DB kimlik doğrulaması açmak çok pahalıdır. Bağlantı havuzu hazır bağlantıları yeniden kullanır; havuz boyutu veritabanı CPU çekirdek sayısına göre dengeli ayarlanır (ör. PgBouncer veya .NET/HikariCP pool).`;
}

export function buildMessagingQueuesAsyncContent(): string {
  return `## 1. Senkron vs Asenkron İletişim (Temel Tanımlar)
- Senkron İletişim (HTTP/REST, gRPC): İstemci isteği gönderir ve karşı servisin yanıt vermesini bekler. Basittir ancak zincirleme servis çağrılarında (A -> B -> C) bir servisin yavaşlaması tüm sistemi kilitler (cascading failure).
- Asenkron Mesajlaşma: Üretici (Producer) mesajı/olayı bir aracıya (Message Broker) bırakıp hemen yoluna devam eder; Tüketici (Consumer) mesajı kendi hızında işler. E-posta gönderme, fatura PDF üretme, stok senkronizasyonu ve analiz loglama için vazgeçilmezdir.
- Backpressure (Geri Basınç): Ani trafik artışında (ör. kampanya anı saniyede 50.000 sipariş) kuyruk tampon görevi görerek veritabanının ve alt servislerin çökmesini engeller.

## 2. Temel Mesajlaşma Kavramları
- Producer (Üretici): Mesajı veya olayı yayınlayan servis.
- Consumer (Tüketici): Mesajı kuyruktan/konudan alıp işleyen servis veya worker.
- Message Broker: Mesajları güvenle saklayan, yönlendiren ve tüketicilere teslim eden altyapı (RabbitMQ, Kafka, Azure Service Bus, AWS SQS).
- ACK / NACK: Tüketicinin mesajı başarıyla işlediğini (ACK) veya işleyemediğini (NACK) broker'a bildirmesidir. ACK gelmeden broker mesajı silmez; tüketici çökerse mesaj başka tüketiciye yeniden teslim edilir.
- Dead Letter Queue (DLQ): Belirli sayıda yeniden denemeye (retry) rağmen sürekli hata veren zehirli (poison) mesajların ana kuyruğu tıkamadan inceleme için aktarıldığı karantina kuyruğudur.

## 3. RabbitMQ vs Apache Kafka — Hangisi Ne Zaman Seçilir?
- RabbitMQ (Akıllı Broker, Geleneksel Mesaj Kuyruğu): AMQP protokolünü kullanır. Mesaj önce Exchange'e gelir; Direct (tam anahtar), Fanout (tüm kuyruklara yayın), Topic (joker desen: order.*.paid) veya Headers kurallarıyla kuyruklara yönlendirilir. İşlendikten sonra mesaj kuyruktan silinir. Karmaşık yönlendirme, öncelikli iş kuyrukları ve düşük gecikmeli görev dağıtımı için idealdir.
- Apache Kafka (Dağıtık Commit Log, Olay Akışı Platformu): Mesajları Topic ve Partition'lar içinde diske sıralı günlük (append-only log) olarak yazar ve günlerce/haftalarca saklar. Consumer Group'lar kendi offset (okuma konumu) değerini tutar; yeni bir servis geçmiş olayları baştan okuyabilir (replay). Yüksek hacimli olay akışı (saniyede yüz binlerce olay), veri boru hatları ve Event Sourcing için idealdir.

## 4. Teslimat Garantileri ve Güvenilirlik Desenleri
- At-Most-Once (En Fazla Bir Kez): Mesaj kaybolabilir ama asla iki kez işlenmez (hızlı metrik/telemetri).
- At-Least-Once (En Az Bir Kez): Mesaj asla kaybolmaz ama ağ/ACK kopmasında aynı mesaj iki kez gelebilir. Kurumsal sistemlerin pratik standardıdır.
- Idempotent Consumer (Tekrara Dayanıklı Tüketici): At-Least-Once dünyasında aynı eventId ikinci kez gelirse tekrar işlem yapmamak için işlenen eventId'ler veritabanında benzersiz (UNIQUE) tabloda tutulur.
- Transactional Outbox Pattern: Siparişi DB'ye yazıp hemen ardından Kafka/RabbitMQ'ya mesaj atarken arada sunucu çökerse veri tutarsızlaşır (Dual Write problemi). Çözüm: Sipariş kaydı ile birlikte aynı DB transaction'ı içinde bir OutboxMessages tablosuna olay satırı yazılır; ayrı bir arka plan işçisi (veya CDC / Debezium) bu tablodan okuyup broker'a güvenle yayınlar.

### Transactional Outbox Akışı
  BEGIN TRANSACTION;
    INSERT INTO orders (id, customer_id, total_amount) VALUES ('ord_91', 12, 1450.00);
    INSERT INTO outbox_messages (id, event_type, payload, processed)
    VALUES ('evt_501', 'OrderCreated', '{"orderId":"ord_91","amount":1450}', FALSE);
  COMMIT;
  -- Arka plan worker'ı processed=FALSE kayıtları broker'a gönderip TRUE işaretler.`;
}

export function buildCleanArchPatternsContent(): string {
  return `## 1. SOLID Tasarım İlkeleri (Net Tanımlar ve Backend Uygulamaları)
- S — Single Responsibility Principle (Tek Sorumluluk): Bir sınıfın değişmesi için yalnızca tek bir iş nedeni olmalıdır. Örneğin OrderController hem SQL sorgusu hem PDF üretimi hem e-posta gönderimi yapmamalı; her biri ayrı servise ayrılmalıdır.
- O — Open/Closed Principle (Açık/Kapalı): Kod yeni davranış eklemeye açık, mevcut çalışan kodu değiştirmeye kapalı olmalıdır. Yeni ödeme yöntemi (Troy, Havale, Cüzdan) eklerken devasa if/switch bloğunu düzenlemek yerine IPaymentProvider arayüzünü uygulayan yeni sınıf eklenir.
- L — Liskov Substitution Principle (Liskov Yerine Geçme): Alt sınıflar, üst sınıfın/arayüzün beklenen sözleşmesini bozmadan onun yerine kullanılabilmelidir. Salt okunur bir depo sınıfına Delete() metodu koyup NotImplementedException fırlatmak LSP ihlalidir.
- I — Interface Segregation Principle (Arayüz Ayrımı): İstemciler kullanmadıkları metotları içeren şişkin arayüzleri uygulamaya zorlanmamalıdır. IUserRepository yerine IReadUserRepository ve IWriteUserRepository gibi odaklanmış arayüzler tercih edilir.
- D — Dependency Inversion Principle (Bağımlılıkların Tersine Çevrilmesi): Üst seviye iş mantığı (OrderService), somut alt seviye ayrıntılara (SqlServerOrderRepo) değil soyutlamalara (IOrderRepository) bağımlı olmalıdır. Böylece birim testte kolayca sahte (mock) depo verilebilir ve veritabanı değişimi iş mantığını bozmaz.

## 2. Mimari Yaklaşımlar: Katmanlı, Clean ve Hexagonal
- Klasik Katmanlı Mimari (N-Tier): Presentation (API) -> Business (Service) -> Data Access (Repository) -> DB. Hızlı kurulur ancak bağımlılık okları veritabanına doğru aktığı için zamanla iş mantığı ORM/DB ayrıntılarına sıkıca bağlanabilir.
- Clean / Onion Architecture: Merkezde hiçbir dış çerçeveye bağımlı olmayan Domain (Varlıklar + İş Kuralları) yer alır. Onu Application (Use Case / Handler + Arayüzler) çevreler. Infrastructure (EF Core, Redis, SMTP) ve API en dış halkadadır ve tüm bağımlılıklar daima içe (merkeze) doğrudur.
- Hexagonal Architecture (Ports & Adapters): Çekirdek uygulama dış dünyayla yalnızca Port (arayüz) üzerinden konuşur; HTTP Controller (giriş adaptörü) ve PostgreSQL/Stripe istemcisi (çıkış adaptörü) dışarıdan takılıp çıkarılabilir.

## 3. Domain-Driven Design (DDD) Temel Sözlüğü
- Entity (Varlık): Yaşam döngüsü boyunca değişmeyen benzersiz kimliği (Id) olan nesnedir (User, Order).
- Value Object (Değer Nesnesi): Kimliği yoktur, yalnızca taşıdığı değerlerle tanımlanır ve değiştirilemez (immutable) yapıdadır (Money(150, "TRY"), EmailAddress, DateRange).
- Aggregate & Aggregate Root: Birlikte tutarlı kalması gereken varlık kümesidir (Order + OrderItems). Dışarıdan yalnızca kök nesne (Order) üzerinden değişiklik yapılır; doğrudan OrderItem tablosuna kural dışı müdahale edilmez.
- Bounded Context (Sınırlı Bağlam): Aynı kelimenin farklı alt sistemlerde farklı anlama geldiği açık sınırdır (ör. "Ürün" kavramı Katalog bağlamında açıklama/görsel, Stok bağlamında raf/adet, Fatura bağlamında KDV/fiyat taşır).

## 4. Kurumsal Backend Tasarım Desenleri
- Dependency Injection (DI) Yaşam Süreleri: Transient (her istekte yeni nesne — hafif durumsuz yardımcılar), Scoped (HTTP isteği boyunca tek nesne — DbContext, UnitOfWork), Singleton (uygulama ömrü boyunca tek nesne — yapılandırma, Redis bağlantı çoklayıcı). Dikkat: Singleton içine Scoped servis enjekte etmek (Captive Dependency) ciddi bellek/eşzamanlılık hatasıdır.
- Repository & Unit of Work: Veri erişim sorgularını iş katmanından soyutlar; Unit of Work birden fazla repository değişikliğini tek atomik işlemde (SaveChangesAsync) onaylar.
- CQRS (Command Query Responsibility Segregation): Durum değiştiren yazma işlemlerini (Command) yüksek hızlı okuma sorgularından (Query) ayırır; yazmada zengin Domain kuralları, okumada hafif Dapper/SQL DTO sorguları kullanmaya olanak tanır.
- Circuit Breaker (Devre Kesici) & Exponential Backoff Retry: Dış ödeme veya kargo API'si çöktüğünde anlamsızca saniyede binlerce istek göndermek yerine artan bekleme süreleriyle (200ms -> 400ms -> 800ms + jitter) yeniden dener; hata oranı eşiği geçince devreyi açıp sistemi korur.`;
}

export function buildDockerK8sCicdContent(): string {
  return `## 1. Konteyner Nedir? Konteyner vs Sanal Makine (VM)
- Sanal Makine (VM): Hypervisor üzerinde her makine için eksiksiz ayrı bir işletim sistemi çekirdeği (Guest OS) çalıştırır. İzolasyonu yüksektir ancak gigabaytlarca RAM tüketir ve açılması dakikalar sürer.
- Konteyner (Docker): Ana makinenin Linux çekirdeğini (kernel) paylaşır; süreçleri namespaces (dosya sistemi, ağ, PID yalıtımı) ve cgroups (CPU/RAM sınırları) ile izole eder. Milisaniyelerde açılır ve "benim bilgisayarımda çalışıyordu" sorununu bitirir.
- Image (İmaj): Uygulama kodu, çalışma zamanı (.NET/Node/Python) ve bağımlılıkları içeren salt okunur katmanlı şablondur.
- Container (Konteyner): Bir imajın çalışan canlı örneğidir; durdurulup silindiğinde içindeki geçici dosya değişiklikleri gider (kalıcı veri için Volume kullanılır).

## 2. Üretim Standardında Multi-Stage Dockerfile
- Multi-Stage Build: İlk aşamada (build) derleyici ve SDK ile proje derlenir; ikinci aşamada (runtime) yalnızca derlenmiş çıktı hafif bir çalışma imajına kopyalanır. İmaj boyutu %70–85 küçülür ve saldırı yüzeyi azalır.
- Güvenlik Kuralları: Konteyneri asla root kullanıcısıyla çalıştırma (USER appuser), .dockerignore dosyasına bin/, obj/, node_modules/, .env ve .git ekle, imaj etiketinde :latest yerine sabit sürüm (node:22-alpine veya mcr.microsoft.com/dotnet/aspnet:9.0) kullan.

### Örnek Multi-Stage Dockerfile (.NET / Backend API)
  # 1. Derleme Aşaması
  FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
  WORKDIR /src
  COPY *.csproj ./
  RUN dotnet restore
  COPY . ./
  RUN dotnet publish -c Release -o /app/publish --no-restore

  # 2. Hafif Üretim Aşaması
  FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS runtime
  WORKDIR /app
  COPY --from=build /app/publish .
  USER $APP_UID
  EXPOSE 8080
  ENTRYPOINT ["dotnet", "EnterpriseApi.dll"]

### Örnek Docker Compose (API + PostgreSQL + Redis)
  services:
    api:
      build: .
      ports: ["8080:8080"]
      environment:
        - ConnectionStrings__Default=Host=db;Database=appdb;Username=app;Password=secret
        - Redis__Host=cache:6379
      depends_on:
        db: { condition: service_healthy }
    db:
      image: postgres:16-alpine
      environment:
        POSTGRES_DB: appdb
        POSTGRES_USER: app
        POSTGRES_PASSWORD: secret
      volumes: ["pgdata:/var/lib/postgresql/data"]
      healthcheck:
        test: ["CMD-SHELL", "pg_isready -U app -d appdb"]
        interval: 5s
    cache:
      image: redis:7-alpine
  volumes:
    pgdata:

## 3. Kubernetes (K8s) Temel Kavramları
- Pod: Kubernetes'te dağıtılabilen en küçük birimdir; genellikle tek bir uygulama konteyneri barındırır ve geçici IP alır.
- Deployment: İstenen Pod sayısını (replicas: 3), sıfır kesintili güncellemeyi (Rolling Update) ve hata anında eski sürüme geri dönmeyi (Rollback) yönetir.
- Service: IP'si sürekli değişen Pod'lara sabit bir iç DNS adı ve yük dengeleme sağlar (ClusterIP iç ağ için, LoadBalancer dış trafik için).
- Ingress: Dış dünyadan gelen HTTPS trafiğini alan adı ve URL yoluna göre (/api -> backend-svc) ilgili servislere yönlendirir.
- ConfigMap & Secret: Ortam yapılandırmalarını (ConfigMap) ve hassas parolaları/anahtarları (Secret) koddan ayrı olarak konteynere enjekte eder.
- Liveness & Readiness Probes: Liveness konteynerin donup donmadığını kontrol edip gerekirse yeniden başlatır; Readiness ise uygulamanın yeni trafik almaya hazır olup olmadığını bildirir.
- HPA (Horizontal Pod Autoscaler): CPU/RAM veya özel kuyruk metriğine göre Pod sayısını otomatik artırır ya da azaltır.

## 4. CI/CD Süreçleri ve Dağıtım Stratejileri
- CI (Continuous Integration): Her commit/PR sonrası otomatik derleme, statik kod analizi (lint), güvenlik taraması ve birim/entegrasyon testlerinin çalıştırılmasıdır.
- CD (Continuous Delivery / Deployment): Testlerden geçen imajın kayıt defterine (GHCR/Docker Hub) gönderilip Staging ve Production ortamlarına kontrollü yayına alınmasıdır.
- Rolling Update: Eski pod'lar kademeli kapatılırken yenileri açılır; ek donanım maliyeti düşüktür.
- Blue / Green Deployment: Eski (Blue) ve yeni (Green) ortam yan yana ayağa kaldırılır; testler bitince trafik tek hamlede Green'e çevrilir. Sorun çıkarsa saniyeler içinde Blue'ya dönülür.
- Canary Release: Yeni sürüm önce trafiğin yalnızca %5'ine açılır; hata ve gecikme metrikleri sağlıklıysa %25 -> %50 -> %100'e çıkarılır.`;
}

export function buildObservabilityTestingContent(): string {
  return `## 1. Gözlemlenebilirliğin 3 Temel Sütunu (Observability)
- Yapısal Loglama (Structured Logging): Serbest metin yerine JSON biçiminde alanları ayrılmış (timestamp, level, traceId, userId, orderId, durationMs) log üretmektir. ELK/OpenSearch, Loki veya Seq üzerinde milisaniyede filtrelenebilir. Parola, token, kredi kartı ve TC kimlik asla loglanmaz (PII masking).
- Metrikler (Metrics): Sistemin sağlığını sayısal zaman serileri olarak izler (Prometheus + Grafana). Backend servislerinde RED yöntemi temeldir: Rate (saniyedeki istek), Errors (hata yüzdesi), Duration (p50, p95, p99 yanıt süresi). Ortalama yerine p95/p99 yüzdeliklerine bakmak kuyruk gecikmelerini (tail latency) gösterir.
- Dağıtık İzleme (Distributed Tracing): Tek bir kullanıcı isteğinin API Gateway -> Order API -> Payment API -> PostgreSQL boyunca geçtiği tüm adımları tek bir TraceId ve alt Span'lar halinde görselleştirir (OpenTelemetry + Jaeger/Tempo).

## 2. Güvenilirlik Ölçütleri: SLI, SLO, SLA ve Hata Bütçesi
- SLI (Service Level Indicator): Gerçek ölçüm değeridir (ör. son 30 günde 500ms altında dönen başarılı istek oranı: %99.94).
- SLO (Service Level Objective): Ekibin kendi belirlediği iç kalite hedefidir (ör. "%99.9 erişilebilirlik").
- SLA (Service Level Agreement): Müşteriyle yapılan, ihlalinde mali/hukuki yaptırım içeren resmi sözleşmedir (genellikle SLO'dan biraz daha esnek seçilir).
- Error Budget (Hata Bütçesi): %99.9 SLO hedefinde aylık izin verilen kesinti/hata payı yaklaşık 43 dakikadır. Bütçe tükenirse yeni özellik çıkışı durdurulur ve kararlılık işlerine odaklanılır.

## 3. Sağlık Kontrolleri ve Graceful Shutdown
- Liveness (/health/live): Sürecin ayakta olduğunu ve kilitlenmediğini (deadlock olmadığını) kontrol eder; dış bağımlılıklara (DB/Redis) bakmamalıdır, yoksa DB anlık yavaşlayınca tüm API pod'ları gereksiz yeniden başlar.
- Readiness (/health/ready): Uygulamanın DB bağlantısı, migration ve önbellek erişimiyle birlikte trafik almaya gerçekten hazır olduğunu doğrular.
- Graceful Shutdown (Zarif Kapanma): Sunucuya SIGTERM sinyali geldiğinde yeni istek kabulü durdurulur, halihazırda süren HTTP isteklerinin ve kuyruk işlerinin güvenle tamamlanması için süre tanınır (ör. 15-30 sn), ardından DB bağlantıları temiz kapatılır.

## 4. Kurumsal Backend Test Piramidi
- Birim Testi (Unit Test): Tek bir iş kuralını veya servis metodunu dış bağımlılıkları (DB/API) taklit ederek (Mock/Stub) milisaniyelerde test eder. Çok sayıda ve hızlı olmalıdır (xUnit, NUnit, Jest, Pytest).
- Entegrasyon Testi (Integration Test): API uç noktası, doğrulama, middleware ve gerçek veritabanı sorgularının birlikte doğru çalıştığını doğrular. Sahte bellek-içi DB yerine Docker tabanlı Testcontainers ile gerçek PostgreSQL/SQL Server/Redis üzerinde test yapmak üretim sürprizlerini önler.
- Sözleşme Testi (Contract Test): Mikroservisler arası JSON şemalarının (Producer/Consumer) habersiz kırılmasını önler (Pact).
- Yük ve Stres Testi (Load & Stress Test): Sistemin beklenen (ör. 1000 req/s) ve pik trafik altında p95 gecikmesini, bellek sızıntılarını ve kırılma noktasını ölçer (k6, JMeter, Locust).

### Sağlıklı Birim Testi Kalıbı (AAA — Arrange, Act, Assert)
  // Arrange: Test verisi ve bağımlılık hazırlığı
  var service = new DiscountService();
  var orderTotal = 1000m;

  // Act: Test edilen davranışın tek satırda çağrılması
  var finalPrice = service.ApplyCorporateDiscount(orderTotal, tier: "Gold");

  // Assert: Beklenen sonucun açık doğrulanması
  Assert.Equal(850m, finalPrice);`;
}

export function buildBackendGlossaryProtocolsContent(): string {
  return `## 1. Ağ, DNS, TLS ve Trafik Yönlendirme Tanımları
- DNS (Domain Name System): İnsanların okuduğu alan adını (api.sirket.com) sunucunun IP adresine çözen hiyerarşik telefon rehberidir (A, AAAA, CNAME, MX, TXT kayıtları).
- TCP 3-Yollu El Sıkışma (SYN -> SYN-ACK -> ACK): İstemci ile sunucu arasında güvenilir, sıralı ve paket kaybını telafi eden bağlantıyı başlatan mekanizmadır.
- TLS 1.3 (HTTPS): İstemci ve sunucu arasındaki trafiği şifreleyen, veri bütünlüğünü garanti eden ve sunucu kimliğini dijital sertifika (CA) ile doğrulayan protokoldür.
- Reverse Proxy (Ters Vekil Sunucu — Nginx, Envoy, Caddy): İstemciden gelen istekleri karşılayıp arkasındaki backend sunucularına dağıtan kapıdır; TLS sonlandırma (SSL termination), sıkıştırma, önbellekleme ve hız sınırlama üstlenir.
- API Gateway: Reverse Proxy yeteneklerine ek olarak merkezi JWT doğrulama, rota bazlı rate limit, API anahtarı yönetimi ve servis keşfi (Service Discovery) sunan kurumsal giriş noktasıdır (Kong, YARP, AWS API Gateway).
- Load Balancer (Yük Dengeleyici): Trafiği birden fazla backend sunucusuna paylaştırarak tek hata noktasını (Single Point of Failure) kaldırır. L4 (TCP/IP düzeyi — çok hızlı) ve L7 (HTTP başlık/URL farkında — akıllı yönlendirme) olarak ikiye ayrılır. Algoritmalar: Round Robin, Least Connections, IP Hash.
- CDN (Content Delivery Network): Statik dosyaları ve önbelleklenebilir yanıtları kullanıcıya coğrafi olarak en yakın uç (Edge) sunuculardan sunarak gecikmeyi ve ana sunucu maliyetini düşürür (Cloudflare, CloudFront).

## 2. API İletişim Paradigmaları Karşılaştırması
- REST (HTTP + JSON): Kaynak odaklı, tarayıcı/mobil dostu, HTTP önbellekleme uyumlu, geniş ekosistem. Genel amaçlı kamu ve kurumsal API'lerin birincil tercihi.
- GraphQL: Tek uç nokta (/graphql) üzerinden istemcinin tam olarak ihtiyaç duyduğu alanları seçmesini sağlar (over-fetching ve under-fetching önlenir). Karmaşık ilişkili arayüzler (mobil + web farklı ekranlar) için güçlüdür; ancak önbellekleme ve derin sorgu (DoS) koruması ekstra özen ister.
- gRPC (HTTP/2 + Protocol Buffers): İkili (binary) serileştirme ile JSON'dan çok daha küçük paket ve yüksek hız sunar; güçlü tip sözleşmesi (.proto) sağlar. Dahili mikroservisler arası (service-to-service) yüksek performanslı iletişimde öne çıkar.
- WebSockets: Tek TCP bağlantısı üzerinde çift yönlü (full-duplex) kalıcı iletişim kanalı açar. Canlı sohbet, anlık borsa/fiyat akışı ve ortak çalışma uygulamaları için idealdir.
- Server-Sent Events (SSE): Sunucudan istemciye tek yönlü canlı veri akışıdır; standart HTTP üzerinden çalışır, otomatik yeniden bağlanır. Yapay zeka yanıt akışı (streaming), canlı bildirim ve ilerleme çubukları için WebSocket'ten çok daha sadedir.

## 3. Dağıtık Sistemler ve Ölçekleme Sözlüğü
- Dikey Ölçekleme (Vertical Scaling — Scale Up): Mevcut tek sunucunun CPU, RAM veya diskini büyütmek. Kolaydır ancak donanım tavanı vardır ve tek hata noktası oluşturur.
- Yatay Ölçekleme (Horizontal Scaling — Scale Out): Aynı uygulamadan birden fazla sunucu/konteyner çalıştırıp önüne Load Balancer koymak. Yüksek erişilebilirlik ve sınırsıza yakın kapasite sağlar; uygulamanın stateless olmasını gerektirir.
- Replikasyon (Primary-Replica): Yazma işlemleri ana veritabanına (Primary), yoğun okuma sorguları eşlenmiş kopyalara (Read Replica) yönlendirilir. Dikkat: Replikasyon gecikmesi (replication lag) yüzünden yeni yazılan kayıt birkaç milisaniye replikada görünmeyebilir.
- Sharding (Yatay Bölümleme): Tek veritabanına sığmayan milyarlarca satırlık tablonun belirli bir anahtara göre (ör. customer_id veya bölge) birden fazla fiziksel veritabanı sunucusuna bölünmesidir.
- CAP Teoremi: Ağ bölünmesi (Partition Tolerance — P) kaçınılmaz olduğunda dağıtık bir sistem Tutarlılık (Consistency — C, her okuma en güncel yazmayı görür) ile Erişilebilirlik (Availability — A, her istek yanıt alır) arasında tercih yapmak zorundadır.
- ACID vs BASE: İlişkisel veritabanları güçlü tutarlılık için ACID (Atomicity, Consistency, Isolation, Durability) sunar; büyük ölçekli dağıtık NoSQL sistemler yüksek erişilebilirlik için BASE (Basically Available, Soft state, Eventually consistent) yaklaşımını benimser.
- Optimistic vs Pessimistic Locking: Pessimistic Lock (SELECT ... FOR UPDATE) satırı okurken kilitler — yüksek çakışmalı finansal bakiyelerde güvenlidir. Optimistic Lock ise satırda bir Version/RowVersion sütunu tutar, güncelleme anında sürüm değişmişse 409 Conflict döner — yüksek okuma/düşük çakışma senaryolarında çok daha ölçeklenebilirdir.`;
}
