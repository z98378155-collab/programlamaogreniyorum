import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Network,
  Search,
} from 'lucide-react';

type InterviewCategory =
  | 'Tümü'
  | 'React & Next.js'
  | 'TypeScript & Node'
  | 'API & Docker'
  | 'SOLID & Mimari'
  | 'Veritabanı & ACID'
  | 'Caching & Performans'
  | 'Güvenlik & Auth'
  | 'Mikroservis & Ölçek';

interface InterviewQuestion {
  id: string;
  category: Exclude<InterviewCategory, 'Tümü'>;
  level: 'Junior' | 'Mid' | 'Senior';
  question: string;
  seniorAnswer: string;
  keyPoints: string[];
  avoidMistake: string;
  codeSnippet?: string;
}

interface SystemDesignCase {
  id: string;
  title: string;
  domain: string;
  scale: string;
  summary: string;
  requirements: string[];
  architectureLayers: { layer: string; tech: string; role: string }[];
  bottlenecks: { issue: string; solution: string }[];
}

const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iv_solid_dip',
    category: 'SOLID & Mimari',
    level: 'Junior',
    question: 'SOLID prensiplerinden Dependency Inversion (DIP) backend projelerinde neden kritiktir?',
    seniorAnswer:
      'Üst seviye iş mantığı sınıfları (ör. OrderService) somut altyapı sınıflarına (SqlOrderRepository, SmtpMailer) doğrudan bağımlı olmamalıdır; her ikisi de arayüzlere (IOrderRepository) bağımlı olmalıdır. Bu sayede birim testlerde mock nesne enjekte edilebilir ve veritabanı/kargo sağlayıcısı değiştirildiğinde iş kurallarına dokunulmaz.',
    keyPoints: [
      'Constructor Injection ile bağımlılıklar açıkça beyan edilir.',
      'ASP.NET Core DI Container yaşam süreleri: Transient, Scoped, Singleton.',
      'Scoped bir servisi Singleton içine enjekte etmek (Captive Dependency) bellek ve eşzamanlılık hatası doğurur.',
    ],
    avoidMistake: 'DIP’i sadece "interface oluşturmak" gibi anlatmak; test edilebilirlik ve gevşek bağlılık (loose coupling) vurgulanmalıdır.',
    codeSnippet: `public class OrderService(IOrderRepository repo, IPaymentGateway payment)
{
    public Task<OrderResult> CreateAsync(CreateOrderDto dto) => repo.SaveAsync(dto);
}`,
  },
  {
    id: 'iv_clean_arch',
    category: 'SOLID & Mimari',
    level: 'Mid',
    question: 'Clean Architecture ile klasik N-Tier (Katmanlı) Mimari arasındaki temel fark nedir?',
    seniorAnswer:
      'Klasik katmanlı mimaride tüm katmanlar en alttaki Veritabanı (Data Access) katmanına bağımlıdır. Clean Architecture’da ise bağımlılık yönü merkeze (Domain / Core) döner; veritabanı, ORM (EF Core), dış API ve web çerçevesi birer "detay" (Infrastructure) olarak dış halkada yer alır.',
    keyPoints: [
      'Domain katmanı hiçbir harici NuGet/npm paketine bağımlı değildir.',
      'Application katmanı Use Case / CQRS iş akışlarını ve port arayüzlerini tanımlar.',
      'Infrastructure katmanı EF Core, Dapper, Redis, RabbitMQ implementasyonlarını barındırır.',
    ],
    avoidMistake: 'Küçük bir CRUD mikroservisi için gereksiz aşırı katmanlama yapmayı savunmak; ekip ve domain karmaşıklığına göre seçim yapılmalıdır.',
  },
  {
    id: 'iv_acid_tx',
    category: 'Veritabanı & ACID',
    level: 'Mid',
    question: 'ACID özelliklerini bir banka havalesi örneğiyle açıkla. Isolation seviyeleri neyi çözer?',
    seniorAnswer:
      'Atomicity havalede çekme ve yatırma adımlarının ya ikisinin birden başarılı olmasını ya da tamamen geri alınmasını (Rollback) garanti eder. Consistency bakiye kurallarını korur, Isolation eşzamanlı işlemlerin birbirinin kirli verisini (Dirty Read) görmesini engeller, Durability ise commit sonrası elektrik kesilse bile verinin diskte (WAL) kalmasını sağlar.',
    keyPoints: [
      'Read Committed: Dirty Read’i engeller (PostgreSQL & SQL Server varsayılanı).',
      'Repeatable Read / Snapshot: Non-repeatable read sorununu önler.',
      'Serializable: En katı yalıtım, yüksek kilitleme maliyeti nedeniyle kritik finans adımlarında seçilir.',
    ],
    avoidMistake: 'Isolation seviyeleri arttıkça veritabanı eşzamanlılığının (throughput) düştüğünü ve deadlock riskinin artabileceğini unutmak.',
  },
  {
    id: 'iv_n_plus_one',
    category: 'Veritabanı & ACID',
    level: 'Mid',
    question: 'ORM kullanırken (EF Core / Hibernate / Prisma) N+1 sorgu problemi nedir ve nasıl çözülür?',
    seniorAnswer:
      'Örneğin 100 siparişi 1 sorguda çekip döngü içinde her siparişin müşteri bilgisini Lazy Loading ile ayrı ayrı sorgulamak toplamda 1 + 100 = 101 veritabanı sorgusuna yol açar. Çözüm olarak Eager Loading (Include/JOIN), Explicit Projection (Select DTO) veya tek sorguda Dapper ile veri çekme kullanılır.',
    keyPoints: [
      'Listeleme ekranlarında sadece gereken sütunları Select ile DTO’ya projekte et.',
      'Salt okunur sorgularda EF Core AsNoTracking() ile Change Tracker yükünü kaldır.',
      'SQL Profiler veya loglarla üretilen gerçek SQL sorgu sayısını doğrula.',
    ],
    avoidMistake: 'Tüm ilişkileri körü körüne .Include() ile yükleyerek devasa Cartesian Explosion (çarpım patlaması) oluşturmak.',
    codeSnippet: `var orders = await db.Orders
    .AsNoTracking()
    .Select(o => new OrderDto(o.Id, o.Customer.CompanyName, o.Total))
    .ToListAsync();`,
  },
  {
    id: 'iv_redis_cache',
    category: 'Caching & Performans',
    level: 'Mid',
    question: 'Redis ile Cache-Aside (Lazy Loading) stratejisi nasıl çalışır? Cache Stampede nasıl önlenir?',
    seniorAnswer:
      'Uygulama önce Redis’e bakar (Cache Hit ise hemen döner). Veri yoksa (Cache Miss) veritabanından okur, belirli bir TTL (Expire) ile Redis’e yazar ve istemciye döner. Aynı anda binlerce istek süresi dolan tek bir anahtara vurduğunda oluşan Cache Stampede ise dağıtık kilit (Distributed Lock / Mutex), TTL jitter (rastgele süre sapması) veya erken yenileme ile önlenir.',
    keyPoints: [
      'Yazma işlemlerinde (Update/Delete) ilgili cache anahtarını geçersiz kıl (Cache Invalidation).',
      'Null/boş sonuçları kısa TTL ile önbellekleyerek Cache Penetration saldırısını önle.',
      'Sık değişmeyen katalog, konfigürasyon ve oturum verileri önbellek için idealdir.',
    ],
    avoidMistake: 'TTL vermeden sınırsız cache yazmak veya finansal bakiye gibi kesin tutarlılık gereken verileri cache üzerinden hesaplamak.',
  },
  {
    id: 'iv_jwt_oauth',
    category: 'Güvenlik & Auth',
    level: 'Junior',
    question: 'JWT (JSON Web Token) yapısı nedir? Access Token ve Refresh Token neden ayrılır?',
    seniorAnswer:
      'JWT; Header (algoritma), Payload (claims: sub, role, exp) ve Signature (imza) olmak üzere üç Base64URL parçadan oluşur. İmza token’ın değiştirilmediğini doğrular ancak Payload şifreli değil sadece kodlanmıştır; bu yüzden parola gibi gizli veriler konmaz. Access Token kısa ömürlü (10-15 dk) tutulur, Refresh Token ise HttpOnly/Secure çerezde ve veritabanında saklanarak gerektiğinde iptal (revoke) edilebilir.',
    keyPoints: [
      'JWT stateless olduğu için tek başına anında iptal edilmesi zordur; kısa TTL + Refresh Token Rotation şarttır.',
      'Asimetrik imzalama (RS256/ES256) mikroservislerin public key ile doğrulama yapmasını kolaylaştırır.',
      'Token’ı localStorage yerine XSS’e karşı HttpOnly + Secure + SameSite çerezde saklamak daha güvenlidir.',
    ],
    avoidMistake: 'JWT’nin içindeki verinin şifreli (encrypted) olduğunu sanmak — standart JWS yalnızca imzalıdır, herkes Base64 decode edebilir.',
  },
  {
    id: 'iv_idempotency',
    category: 'Mikroservis & Ölçek',
    level: 'Senior',
    question: 'Ödeme veya sipariş API’lerinde Idempotency (Eşgüçlülük) nasıl sağlanır?',
    seniorAnswer:
      'Ağ kesintisi nedeniyle istemci aynı POST /payments isteğini ikinci kez gönderirse müşteriden çift çekim yapılmamalıdır. İstemci her işlem için benzersiz bir Idempotency-Key başlığı (UUID) gönderir. Sunucu bu anahtarı veritabanında UNIQUE kısıtıyla veya Redis kilidiyle saklar; aynı anahtar tekrar gelirse işlemi yeniden çalıştırmadan ilk kaydedilen yanıtı döner.',
    keyPoints: [
      'GET, PUT ve DELETE doğası gereği idempotent olmalıdır; POST için Idempotency-Key gerekir.',
      'Anahtar + istek gövdesi özeti (hash) karşılaştırılarak aynı anahtarın farklı tutarla kullanımı engellenir.',
      'FinTech ve e-ticaret ödeme geçitlerinin en kritik üretim gereksinimidir.',
    ],
    avoidMistake: 'Sadece frontend butonunu disable etmenin yeterli olduğunu düşünmek; ağ zaman aşımı ve mobil retry mekanizmaları sunucuda mutlaka korunmalıdır.',
  },
  {
    id: 'iv_microservices_saga',
    category: 'Mikroservis & Ölçek',
    level: 'Senior',
    question: 'Mikroservislerde dağıtık transaction (2PC yerine) Saga Pattern ve Outbox Pattern neden kullanılır?',
    seniorAnswer:
      'Farklı servislerin kendi veritabanları olduğu için tek bir ACID transaction açılamaz. Saga Pattern, uzun süreci yerel transaction adımlarına böler; bir adım başarısız olursa önceki adımlar için telafi edici (Compensating) işlemler tetiklenir. Transactional Outbox Pattern ise iş verisi ile mesaj kaydını aynı yerel DB transaction’ında yazarak "DB’ye yazıldı ama RabbitMQ/Kafka’ya mesaj gidemedi" tutarsızlığını çözer.',
    keyPoints: [
      'Choreography (olay tabanlı) küçük akışlar için, Orchestration (merkezi koordinatör) karmaşık iş akışları için uygundur.',
      'Consumer servisler aynı mesajı iki kez işleyebileceği için (At-least-once delivery) idempotent yazılmalıdır.',
      'Monolith yeterli ise erken mikroservis bölünmesi operasyonel maliyeti gereksiz artırır.',
    ],
    avoidMistake: 'Mikroservislerin ortak tek bir veritabanı tablosunu paylaşmasını önermek — bu "Distributed Monolith" anti-pattern’idir.',
  },
  {
    id: 'iv_rate_limit',
    category: 'Güvenlik & Auth',
    level: 'Mid',
    question: 'API Rate Limiting neden gereklidir ve hangi algoritmalar kullanılır?',
    seniorAnswer:
      'Kötü niyetli botları, brute-force giriş denemelerini ve aşırı trafik sıçramalarını (DDoS / noisy neighbor) engellemek için istemci başına birim zamanda izin verilen istek sayısı sınırlandırılır ve sınır aşımında HTTP 429 Too Many Requests + Retry-After başlığı dönülür.',
    keyPoints: [
      'Token Bucket: Ani kısa patlamalara (burst) esnek izin verir, en yaygın kurumsal tercihtir.',
      'Sliding Window Log/Counter: Sabit pencere sınırındaki çift trafik sıçramasını engeller.',
      'Çoklu sunucu (horizontal scaling) ortamında sayaçlar yerel bellek yerine Redis üzerinde tutulur.',
    ],
    avoidMistake: 'Rate limit sayaçlarını çoklu instance çalışan API’de sadece In-Memory tutmak (her sunucu diğerinden habersiz sayar).',
  },
  {
    id: 'iv_react_xss_state',
    category: 'React & Next.js',
    level: 'Junior',
    question: 'React’ta state türetme (derived state) neden gereksiz useEffect’ten üstündür ve DOM XSS nasıl engellenir?',
    seniorAnswer:
      'Mevcut props veya state değerlerinden doğrudan hesaplanabilen veriyi (ör. filtrelenmiş liste veya toplam tutar) ikinci bir state + useEffect ile tutmak çift render ve senkronizasyon hatası üretir; render sırasında doğrudan hesaplamak yeterlidir. Güvenlik tarafında React JSX metin düğümlerini otomatik kaçırır (escape), ancak dangerouslySetInnerHTML veya doğrulanmamış href="javascript:..." değerleri DOM XSS açığı oluşturur.',
    keyPoints: [
      'Hesaplanabilir değerler için ek useState yerine const filtered = items.filter(...) veya ağır işlemlerde useMemo kullan.',
      'Kullanıcıdan gelen URL’leri yalnızca https: / http: protokolüyle whitelist doğrulamasından geçir.',
      'Zengin HTML gerekiyorsa sunucuda ve istemcide DOMPurify + sıkı Content-Security-Policy (CSP) uygula.',
    ],
    avoidMistake: 'href={userInputUrl} alanını protokol kontrolü yapmadan doğrudan bağlamak (javascript:alert(1) riski).',
    codeSnippet: `const safeUrl = /^https?:\\/\\//i.test(rawUrl) ? rawUrl : '#';
// Asla doğrulama olmadan: dangerouslySetInnerHTML={{ __html: userBio }}`,
  },
  {
    id: 'iv_nextjs_rsc_actions',
    category: 'React & Next.js',
    level: 'Mid',
    question: 'Next.js App Router’da React Server Components (RSC) ile Server Actions güvenliği nasıl tasarlanır?',
    seniorAnswer:
      'Server Components yalnızca sunucuda çalışır; DB bağlantılarını ve gizli anahtarları tarayıcı bundle’ına sızdırmadan veri çeker. "use client" yalnızca etkileşimli alt yaprak bileşenlere indirgenir. Server Actions ("use server") ise aslında dışarıya açık HTTP POST uç noktalarıdır; bu nedenle her Action içinde mutlaka oturum (session), rol/sahiplik ve Zod girdi doğrulaması yapılmalıdır.',
    keyPoints: [
      'Asla bir Server Component’ten hassas veritabanı alanlarını (passwordHash, internalNotes) doğrudan Client Component props’una geçirme.',
      'DTO döndürürken yalnızca arayüzün ihtiyaç duyduğu alanları seç (Data Access Layer + DTO).',
      'Server Action içinde auth() kontrolü olmadan DB mutation yapmak doğrudan yetki atlatma açığı doğurur.',
    ],
    avoidMistake: 'Server Action yalnızca gizli bir formdan çağrılıyor sanıp yetkilendirme kontrolünü atlamak.',
    codeSnippet: `'use server';
export async function deleteNote(noteId: string) {
  const session = await requireAuth(); // Zorunlu kimlik + sahiplik kontrolü
  await db.note.deleteMany({ where: { id: noteId, ownerId: session.userId } });
}`,
  },
  {
    id: 'iv_ts_zod_node_eventloop',
    category: 'TypeScript & Node',
    level: 'Mid',
    question: 'TypeScript’te any yerine unknown + Zod neden tercih edilir? Node.js Event Loop tıkanıklığı ve SSRF nasıl önlenir?',
    seniorAnswer:
      'TypeScript tipleri derleme zamanında silinir (zero runtime check); dış API veya req.body verisi çalışma zamanında hâlâ güvensizdir. Bu veriyi unknown olarak alıp Zod ile ayrıştırmak (safeParse) hem tip güvenliği hem çalışma zamanı doğrulaması sağlar. Node.js tek iş parçacıklı Event Loop üzerinde çalıştığı için senkron CPU-yoğun işlemler (örn. bcrypt sync veya dev JSON parse) tüm istekleri kilitler; dış URL isteklerinde ise SSRF’e karşı private IP (169.254.169.254, 127.0.0.1) blokajı şarttır.',
    keyPoints: [
      'tsconfig içinde strict: true, noUncheckedIndexedAccess ve unknown + Zod doğrulaması standarttır.',
      'Express’te helmet(), cors({ origin: allowlist }), express-rate-limit ve merkezi error middleware kullan.',
      'SSRF’e karşı kullanıcıdan gelen webhook URL’lerini DNS çözümlemesi sonrası özel IP aralıklarına göre reddet.',
    ],
    avoidMistake: 'req.body as CreateUserDto yazarak gelen zararlı veya eksik alanların çalışma zamanında doğrulandığını varsaymak.',
  },
  {
    id: 'iv_graphql_dataloader_sec',
    category: 'API & Docker',
    level: 'Mid',
    question: 'REST ile GraphQL arasında nasıl seçim yapılır? GraphQL’de N+1 (DataLoader) ve Depth Limit saldırıları nasıl önlenir?',
    seniorAnswer:
      'REST öngörülebilir kaynak uç noktaları ve HTTP önbellekleme için; GraphQL ise tek istekte ilişkisel ve değişken ekran verisi gereken karmaşık arayüzler için güçlüdür. Ancak GraphQL’de iç içe sorgular N+1 veritabanı sorgusuna yol açar ve DataLoader (batching + per-request cache) ile çözülür. Kötü niyetli { user { friends { user { ... } } } } döngüleriyle sunucuyu kilitlemeye karşı Query Depth Limit, Cost Analysis ve üretimde Introspection kapatma zorunludur.',
    keyPoints: [
      'Her GraphQL resolver alanı (ör. Order.customer) ayrıca yetkilendirme (RBAC/BOLA) kontrolünden geçmelidir.',
      'Üretim ortamında introspection: false yaparak saldırganın şemayı otomatik keşfetmesini zorlaştır.',
      'Karmaşıklık maliyeti (Query Complexity) sınırını aşan sorguları parse aşamasında reddet.',
    ],
    avoidMistake: 'GraphQL kullandığında tek endpoint (/graphql) üzerinden tüm alt resolver’ların otomatik korumalı olduğunu sanmak.',
  },
  {
    id: 'iv_oauth_pkce',
    category: 'Güvenlik & Auth',
    level: 'Mid',
    question: 'OAuth 2.0 Authorization Code + PKCE (S256) akışı nedir ve CSRF / kod çalınmasını nasıl engeller?',
    seniorAnswer:
      'Modern SPA ve mobil uygulamalarda Implicit Flow yerine PKCE zorunludur. İstemci rastgele yüksek entropili bir code_verifier üretir, bunun SHA-256 Base64URL özeti olan code_challenge değerini yetkilendirme isteğine ekler. Token değişiminde yetki kodu (authorization code) tek başına yetmez; orijinal code_verifier de gönderilir. Ayrıca state parametresi ile OAuth giriş CSRF saldırısı engellenir.',
    keyPoints: [
      'code_challenge_method olarak daima S256 kullan (plain asla kullanma).',
      'Yetki kodu (code) tek kullanımlık olmalı ve birkaç dakika içinde geçerliliğini yitirmelidir.',
      'OIDC (OpenID Connect) id_token imzası, iss, aud ve nonce alanları mutlaka doğrulanmalıdır.',
    ],
    avoidMistake: 'OAuth callback sırasında state parametresini doğrulamamak (saldırganın kendi hesabını kurbanın oturumuna bağlamasına yol açar).',
  },
  {
    id: 'iv_docker_hardening',
    category: 'API & Docker',
    level: 'Mid',
    question: 'Üretim Dockerfile’ında Multi-Stage Build ve Non-Root User güvenliği neden kritiktir?',
    seniorAnswer:
      'Tek aşamalı Dockerfile derleme araçlarını (gcc, npm cache, devDependencies, kaynak kod) üretim imajında bırakır ve saldırı yüzeyini büyütür. Multi-Stage Build yalnızca derlenmiş çıktıyı minimalist alpine/distroless taban imajına kopyalar. USER node (non-root) tanımı ise konteyner içinde olası bir RCE zafiyetinde saldırganın root haklarına erişmesini önler.',
    keyPoints: [
      '.dockerignore içine node_modules, .env, .git ve yerel gizli anahtarları mutlaka ekle.',
      'Görüntüleri CI/CD hattında Trivy ile tarayıp kritik CVE zafiyetleri varken yayına almayı durdur.',
      'docker-compose içinde backend ve veritabanı konteynerlerini ayrı private network’te izole et.',
    ],
    avoidMistake: 'FROM node:latest kullanıp gizli API anahtarlarını ENV veya ARG ile imaj katmanlarına gömmek.',
    codeSnippet: `FROM node:22-alpine AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`,
  },
];

const SYSTEM_DESIGN_CASES: SystemDesignCase[] = [
  {
    id: 'sd_ecommerce',
    title: 'Yüksek Trafikli E-Ticaret Sipariş & Stok Sistemi',
    domain: 'E-Ticaret · Yüksek Eşzamanlılık',
    scale: '50.000 İstek/sn okuma · 2.500 Sipariş/sn',
    summary:
      'Kampanya anlarında aynı son ürüne binlerce kullanıcı tıkladığında stok eksiye düşmeden (overselling olmadan) tutarlı sipariş oluşturma mimarisi.',
    requirements: [
      'Stok rezervasyonu kesin tutarlı olmalı (overselling = 0).',
      'Ürün kataloğu yanıt süresi p99 < 80ms olmalı.',
      'Ödeme başarısız olursa ayrılan stok 10 dakika içinde otomatik iade edilmeli.',
    ],
    architectureLayers: [
      { layer: 'Edge & API Gateway', tech: 'CDN + NGINX / YARP', role: 'TLS sonlandırma, Rate Limiting, JWT doğrulama' },
      { layer: 'Okuma Katmanı', tech: 'Redis Cluster (Cache-Aside)', role: 'Ürün detay ve fiyat sorgularının %95’ini DB’ye ulaşmadan karşılama' },
      { layer: 'Sipariş & Stok Servisi', tech: '.NET 9 / Go + Optimistic Lock', role: 'RowVersion veya atomic UPDATE stock = stock - 1 WHERE stock >= 1' },
      { layer: 'Asenkron Kuyruk', tech: 'Outbox + RabbitMQ / Kafka', role: 'Fatura, kargo, e-posta ve stok zaman aşımı olaylarını güvenle iletme' },
    ],
    bottlenecks: [
      {
        issue: 'Aynı satırda yoğun stok kilidi (Row Lock Contention)',
        solution: 'Redis Lua script ile ön stok rezervasyonu + veritabanına kontrollü yazım veya ürün bazlı kuyruklama.',
      },
      {
        issue: 'Veritabanı yazıldıktan sonra mesaj kuyruğuna gönderim kopması',
        solution: 'Transactional Outbox tablosu + arka plan worker ile garanti teslimat.',
      },
    ],
  },
  {
    id: 'sd_fintech',
    title: 'FinTech Ödeme & Çift Çekimi Önleyen Ledger Mimarisi',
    domain: 'FinTech · Finansal Tutarlılık',
    scale: '1.200 İşlem/sn · %99.99 Erişilebilirlik',
    summary:
      'Çift kayıtlı muhasebe (Double-Entry Ledger) prensibiyle para transferi, geri alınamaz denetim izi (Audit Trail) ve ağ kopmalarına dayanıklı ödeme geçidi.',
    requirements: [
      'Hiçbir ödeme iki kez işlenmemeli (Idempotency-Key zorunlu).',
      'Bakiye güncellemeleri silinemez (append-only) hareket kayıtlarından doğrulanabilmeli.',
      'Her işlemde kimlik, IP, zaman damgası ve imza denetim günlüğüne yazılmalı.',
    ],
    architectureLayers: [
      { layer: 'API & Güvenlik', tech: 'mTLS + OAuth2 + WAF', role: 'Kurumsal istemci doğrulama ve Idempotency-Key kontrolü' },
      { layer: 'Ledger Motoru', tech: 'PostgreSQL (Serializable / Advisory Lock)', role: 'Borç/Alacak çift satır kaydı ve bakiye tutarlılığı' },
      { layer: 'Dolandırıcılık & Denetim', tech: 'Kafka + SIEM / Audit Store', role: 'Anomali tespiti ve değiştirilemez mevzuat (KVKK/BDDK) arşivi' },
    ],
    bottlenecks: [
      {
        issue: 'Sıcak hesaplarda (örn. şirket ana havuz hesabı) kilit beklemesi',
        solution: 'Kilitleri her zaman hesap ID sırasına göre alarak Deadlock engelleme ve alt-havuz (sharded ledger) yaklaşımı.',
      },
      {
        issue: 'Banka POS API zaman aşımı (Timeout belirsizliği)',
        solution: 'İşlemi "Pending" durumunda tutup periyodik Mutabakat (Reconciliation) servisiyle kesin durumu sorgulama.',
      },
    ],
  },
  {
    id: 'sd_notifications',
    title: 'Dağıtık Çok Kanallı Bildirim & Mesaj Kuyruğu Sistemi',
    domain: 'Platform Altyapısı · Event-Driven',
    scale: '10 Milyon Bildirim/gün (E-posta, SMS, Push)',
    summary:
      'Kullanıcı tercihlerini kontrol eden, sağlayıcı kesintilerinde otomatik yeniden deneyen (Exponential Backoff + DLQ) ölçeklenebilir bildirim platformu.',
    requirements: [
      'OTP/güvenlik kodları (yüksek öncelik) pazarlama bildirimlerinin arkasında beklememeli.',
      'Sağlayıcı hata verdiğinde üstel geri çekilme ile tekrar denenmeli, aşılırsa Dead Letter Queue (DLQ) alınmalı.',
      'Aynı bildirim kullanıcıya yanlışlıkla iki kez gönderilmemeli.',
    ],
    architectureLayers: [
      { layer: 'Ingestion API', tech: 'REST / gRPC + Validation', role: 'Bildirim talebini kabul edip öncelik kuyruğuna yönlendirme' },
      { layer: 'Öncelikli Kuyruklar', tech: 'RabbitMQ / Kafka Topics', role: 'otp-high-priority ve bulk-marketing kanallarını fiziksel olarak ayırma' },
      { layer: 'Worker Pool', tech: 'Horizontal Worker Servisleri', role: 'Redis deduplication kontrolü + SMTP/SMS/FCM adaptör çağrıları' },
    ],
    bottlenecks: [
      {
        issue: 'Toplu kampanyanın kritik 2FA SMS kuyruğunu tıkaması',
        solution: 'Ayrı kuyruk ve ayrı worker havuzu (Bulkhead Pattern) izolasyonu.',
      },
      {
        issue: 'Harici SMS sağlayıcısının çökmesi',
        solution: 'Circuit Breaker (Polly/Resilience4j) + yedek sağlayıcıya otomatik failover.',
      },
    ],
  },
  {
    id: 'sd_fullstack_appsec',
    title: 'Güvenli Çok Kiracılı Full Stack SaaS Platformu (Next.js + Node + Docker)',
    domain: 'Full Stack & AppSec · Çok Kiracılı SaaS',
    scale: '25.000 Aktif Kullanıcı · Sıfır BOLA / XSS Hedefi',
    summary:
      'Next.js App Router ön yüzü, TypeScript/Zod doğrulamalı Node.js + GraphQL/REST API katmanı, OAuth 2.0 PKCE kimlik doğrulaması ve sertleştirilmiş Docker konteynerlerinden oluşan uçtan uca güvenli mimari.',
    requirements: [
      'Her API ve GraphQL çözümleyicisi kiracı/sahiplik kontrolü (tenantId === session.tenantId) yapmalı.',
      'Access Token 15 dk, Refresh Token HttpOnly + Secure + SameSite=Lax çerezde dönmeli.',
      'Tüm servisler non-root Docker konteynerlerinde çalışmalı ve CI’da Trivy zafiyet taramasından geçmeli.',
    ],
    architectureLayers: [
      { layer: 'Frontend & Edge', tech: 'React 19 + Next.js App Router + CSP', role: 'RSC sunucu veri çekimi, sıkı Content-Security-Policy ve CSRF koruması' },
      { layer: 'API & Kimlik', tech: 'Node.js/Express + TypeScript + Zod + PKCE', role: 'Rate Limiting, Helmet başlıkları, PKCE token değişimi ve REST/GraphQL (DataLoader)' },
      { layer: 'Veri & Önbellek', tech: 'PostgreSQL (RLS) + Redis', role: 'Satır düzeyi güvenlik (RLS), oturum iptal listesi ve dağıtık rate limit sayaçları' },
      { layer: 'Konteyner & Dağıtım', tech: 'Multi-Stage Docker + Trivy + Compose', role: 'Küçük üretim imajları, izole private ağlar ve sağlık kontrolü (HEALTHCHECK)' },
    ],
    bottlenecks: [
      {
        issue: 'GraphQL iç içe sorgularında N+1 DB yükü ve DoS riski',
        solution: 'İstek başına DataLoader batching + maximum depth=5 ve query complexity sınırı.',
      },
      {
        issue: 'Refresh Token ele geçirilmesi (Token Replay) ihtimali',
        solution: 'Refresh Token Rotation + token ailesini anında iptal eden reuse detection mekanizması.',
      },
    ],
  },
];

interface BackendInterviewSectionProps {
  completedMilestones: string[];
  onToggleMilestone: (id: string) => void;
}

export const BackendInterviewSection: React.FC<BackendInterviewSectionProps> = ({
  completedMilestones,
  onToggleMilestone,
}) => {
  const [view, setView] = useState<'questions' | 'system-design'>('questions');
  const [category, setCategory] = useState<InterviewCategory>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [expandedCase, setExpandedCase] = useState<string>(SYSTEM_DESIGN_CASES[0].id);

  const categories: InterviewCategory[] = [
    'Tümü',
    'React & Next.js',
    'TypeScript & Node',
    'API & Docker',
    'Güvenlik & Auth',
    'Veritabanı & ACID',
    'Caching & Performans',
    'SOLID & Mimari',
    'Mikroservis & Ölçek',
  ];

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      const catOk = category === 'Tümü' || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.seniorAnswer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  const masteredCount = useMemo(
    () => INTERVIEW_QUESTIONS.filter((q) => completedMilestones.includes(q.id)).length,
    [completedMilestones]
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D7E1] pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#9D174D]">
              Full Stack & AppSec Teknik Mülakat · {masteredCount}/{INTERVIEW_QUESTIONS.length}{' '}
              Konu Tamamlandı
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
              Full Stack & Güvenlik Mülakatlarına Hazırlan
            </h2>
            <p className="text-sm text-[#5A4B5E] max-w-2xl">
              React, Next.js, TypeScript, Node.js/Express, GraphQL DataLoader, OAuth 2.0 PKCE,
              Docker sertleştirme ve kurumsal sistem tasarımı sorularını önce kendi yanıtınla dene,
              ardından senior değerlendirmesiyle karşılaştır.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E6D7E1] shrink-0">
            <button
              type="button"
              onClick={() => setView('questions')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                view === 'questions'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#1F1622]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Teknik Mülakat ({INTERVIEW_QUESTIONS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setView('system-design')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                view === 'system-design'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#1F1622]'
              }`}
            >
              <Network className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sistem Tasarımı Vakaları ({SYSTEM_DESIGN_CASES.length})</span>
            </button>
          </div>
        </div>

        {view === 'questions' ? (
          <div className="space-y-5">
            {/* Filter & Search Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      category === cat
                        ? 'bg-[#9D174D] text-white'
                        : 'bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64">
                <Search
                  className="w-3.5 h-3.5 text-[#6B5A70] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Soru veya konu ara..."
                  className="w-full h-9 pl-9 pr-3 rounded-lg bg-white border border-[#E6D7E1] text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                />
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {filteredQuestions.map((item) => {
                const isRevealed = revealedIds.has(item.id);
                const isMastered = completedMilestones.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-[#6B5A70] font-mono">
                          <span className="text-[#9D174D] font-medium">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.level} Seviye</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                          {item.question}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleMilestone(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                          isMastered
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                            : 'bg-[#FAF7F9] border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isMastered ? 'Hakimim' : 'Hakimim Olarak İşaretle'}</span>
                      </button>
                    </div>

                    <textarea
                      value={draftAnswers[item.id] ?? ''}
                      onChange={(e) =>
                        setDraftAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      rows={2}
                      placeholder="Yanıtı açmadan önce kendi kısa mülakat cevabını buraya not alabilirsin..."
                      className="w-full p-3 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                    />

                    <div>
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FDF2F8] border border-[#FBCFE8] text-xs font-semibold text-[#881337] hover:border-[#9D174D] transition-colors cursor-pointer"
                      >
                        {isRevealed ? (
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isRevealed ? 'Örnek Yanıtı Gizle' : 'Örnek Senior Yanıtını Göster'}
                        </span>
                      </button>
                    </div>

                    {isRevealed && (
                      <div className="pt-4 border-t border-[#EFE5EC] space-y-3">
                        <p className="text-sm text-[#2D2231] leading-relaxed">
                          {item.seniorAnswer}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold text-[#1F1622]">
                              Mülakatta Öne Çıkaran Noktalar
                            </p>
                            <ul className="space-y-1 text-xs text-[#4A3B4F] list-disc pl-4">
                              {item.keyPoints.map((kp) => (
                                <li key={kp}>{kp}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="p-3.5 rounded-lg bg-[#FFF1F2] border border-[#FECDD3] space-y-1">
                            <p className="text-xs font-semibold text-[#BE123C]">
                              Kaçınılması Gereken Hata
                            </p>
                            <p className="text-xs text-[#4A3B4F] leading-relaxed">
                              {item.avoidMistake}
                            </p>
                          </div>
                        </div>

                        {item.codeSnippet && (
                          <pre className="p-3.5 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto leading-relaxed">
                            {item.codeSnippet}
                          </pre>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          /* System Design Cases */
          <div className="space-y-4">
            {SYSTEM_DESIGN_CASES.map((sc) => {
              const isOpen = expandedCase === sc.id;
              return (
                <article
                  key={sc.id}
                  className="rounded-xl bg-white border border-[#E6D7E1] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedCase(isOpen ? '' : sc.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7F9] transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6B5A70]">
                        <span className="text-[#9D174D] font-medium">{sc.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{sc.scale}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#1F1622]">
                        {sc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5A4B5E] max-w-3xl">{sc.summary}</p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#9D174D] shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#6B5A70] shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 pt-2 border-t border-[#EFE5EC] space-y-5">
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-[#1F1622]">
                          Temel Mimari Gereksinimler
                        </h4>
                        <ul className="space-y-1 text-xs sm:text-sm text-[#4A3B4F] list-disc pl-5">
                          {sc.requirements.map((req) => (
                            <li key={req}>{req}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-[#1F1622]">
                          Katmanlı Sistem Akışı
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                          {sc.architectureLayers.map((l, idx) => (
                            <div
                              key={l.layer}
                              className="p-4 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] space-y-1.5"
                            >
                              <span className="font-mono text-[11px] text-[#9D174D]">
                                {String(idx + 1).padStart(2, '0')}. {l.layer}
                              </span>
                              <p className="text-xs font-semibold text-[#1F1622]">{l.tech}</p>
                              <p className="text-xs text-[#5A4B5E] leading-relaxed">{l.role}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-[#1F1622]">
                          Darboğazlar ve Kurumsal Çözümler
                        </h4>
                        <div className="divide-y divide-[#EFE5EC] rounded-lg border border-[#E6D7E1] overflow-hidden">
                          {sc.bottlenecks.map((b) => (
                            <div
                              key={b.issue}
                              className="p-3.5 bg-[#FAF7F9] grid grid-cols-1 md:grid-cols-2 gap-3 text-xs"
                            >
                              <div>
                                <span className="font-semibold text-[#BE123C]">Darboğaz: </span>
                                <span className="text-[#2D2231]">{b.issue}</span>
                              </div>
                              <div>
                                <span className="font-semibold text-[#047857]">Çözüm: </span>
                                <span className="text-[#2D2231]">{b.solution}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
