import type { KnowledgeEntry } from './knowledgeRepository';

const FS_ISO = '2026-12-25T06:30:00.000Z';

export const FULLSTACK_KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    id: 'kb_fullstack_reactjs_mastery',
    category: 'software-eng',
    sourceType: 'curriculum',
    sourceTitle: 'Full Stack Akademi — React.js & Frontend Güvenliği',
    sourceRef: 'React 19 · Hooks · State Yönetimi · XSS Savunması',
    title:
      'React.js Tam Rehber: Bileşen Mimarisi, Hook Kuralları, State Yönetimi ve XSS Güvenliği',
    summary:
      'Tek yönlü veri akışı, Virtual DOM/key mantığı, türetilmiş state, useEffect cleanup/AbortController, özel hook tasarımı, Context/Zustand/TanStack Query ayrımı ve dangerouslySetInnerHTML/URL şeması XSS koruması.',
    content: `# React.js Tam Mühendislik ve Güvenlik Rehberi

## 1. Bileşen ve Veri Akışı Temelleri
- Veri her zaman üst bileşenden alt bileşene **props** ile akar ve değiştirilemez (immutable).
- Listelerde dizi indeksi yerine veritabanından gelen kalıcı **id** değerini \`key\` olarak kullan.
- Hesaplanabilen verileri (ör. kalan görev sayısı, filtrelenmiş liste) ayrı state yerine render sırasında türet (*derived state*).
- State güncellerken diziyi/nesneyi doğrudan değiştirme; her zaman yeni referans döndür (\`setItems(prev => [...prev, item])\`).

## 2. Hook Kuralları ve useEffect Disiplini
- Hook’ları yalnızca bileşen veya custom hook’un en üst seviyesinde sabit sırayla çağır.
- \`useEffect\` sadece dış sistemlerle (fetch, event listener, zamanlayıcı, WebSocket) senkronizasyon içindir.
- Veri çeken her effect’te \`AbortController\` kullanıp cleanup fonksiyonunda \`controller.abort()\` çağır; böylece *race condition* ve bellek sızıntısı önlenir.
- Tekrarlayan mantıkları \`useDebounce\`, \`useSecureFetch\`, \`useOnlineStatus\` gibi özel hook’lara ayır.

## 3. State Yönetimi Seçim Matrisi
- **Yerel UI State** (açık modal, arama kutusu, form): \`useState\` / \`useReducer\`
- **Global UI State** (tema, kullanıcı tercihleri, sepet): React Context veya Zustand
- **Sunucu Durumu (Server State)** (önbellek, yeniden doğrulama, iyimser güncelleme): TanStack Query / SWR

## 4. Performans İpuçları
- \`useMemo\` ve \`useCallback\`’i ölçmeden her yere ekleme; yalnızca pahalı hesaplamalarda ve memoize edilmiş alt bileşen props’larında kullan.
- Büyük sayfa ve editör modüllerini \`React.lazy\` + \`Suspense\` ile böl (*code splitting*).

## 5. React & Siber Güvenlik (AppSec) Kontrol Listesi
- JSX \`{deger}\` ifadeleri otomatik escape edilir; \`dangerouslySetInnerHTML\` kullanma, şartsa **DOMPurify** ile sıkı temizle.
- Kullanıcıdan gelen bağlantıları \`<a href={...}>\` içinde basmadan önce yalnızca \`https:\`, \`http:\` ve göreli \`/\` yollarına izin ver (\`javascript:\` XSS’ini kapat).
- Dış bağlantılarda \`target="_blank"\` ile birlikte \`rel="noopener noreferrer"\` kullan.
- JWT veya oturum anahtarını **localStorage** yerine sunucunun \`HttpOnly; Secure; SameSite=Lax\` çerezinde tut.
- İstemci bundle’ına asla gizli API anahtarı (secret key) koyma.`,
    tags: ['React.js', 'Hooks', 'State', 'TanStack Query', 'XSS', 'Full Stack', 'Frontend Güvenliği'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_fullstack_nextjs_app_router',
    category: 'software-eng',
    sourceType: 'curriculum',
    sourceTitle: 'Full Stack Akademi — Next.js App Router & Güvenlik',
    sourceRef: 'App Router · RSC · Server Actions · CSP · DAL',
    title:
      'Next.js Tam Rehber: App Router, Server Components, SSR/ISR, Server Actions ve Üretim Güvenliği',
    summary:
      'Server vs Client Component sınırı, SSR/SSG/ISR/Streaming, güvenli Route Handlers, Server Actions yetkilendirme ve CSRF/CSP başlıkları, NEXT_PUBLIC_ sızıntı önleme ve Data Access Layer (DAL) deseni.',
    content: `# Next.js App Router Tam Mühendislik ve Güvenlik Rehberi

## 1. Server Components (RSC) ve Client Components
- \`app/\` dizinindeki tüm bileşenler varsayılan olarak **Server Component**’tir: DB’ye doğrudan erişebilir, gizli ortam değişkenlerini okuyabilir ve istemci JS paketine girmez.
- Yalnızca \`useState\`, \`useEffect\`, olay dinleyicileri veya tarayıcı API’leri gereken en küçük alt bileşene \`"use client"\` ekle.
- Client bileşenine tüm DB satırını değil yalnızca gerekli DTO alanlarını gönder (\`select\`).

## 2. Render Stratejileri
- **SSG (Static)**: Nadiren değişen içerik (dokümantasyon, blog).
- **ISR (\`revalidate\`)**: Belirli saniye/dakika aralığında arka planda güncellenen içerik.
- **SSR (Dynamic)**: Kullanıcı oturumuna özel ve anlık güncel sayfalar (\`no-store\`).
- **Streaming (\`Suspense\` + \`loading.tsx\`)**: Yavaş sorgu tamamlanırken sayfanın geri kalanını anında göster.

## 3. Route Handlers (\`app/api/.../route.ts\`) ve Server Actions (\`"use server"\`)
- Her Route Handler ve Server Action **herkese açık bir HTTP uç noktasıdır**.
- Doğrulama sırası: 1) Oturum kontrolü (\`401\`), 2) Sahiplik/rol kontrolü (\`403\`), 3) Zod şema doğrulama (\`400\`), 4) \`ownerId\` bilgisini oturumdan alarak DB işlemi.
- Sunucuya özel modüllerin başına \`import "server-only"\` ekleyerek istemciye yanlışlıkla import edilmesini engelle.

## 4. Ortam Değişkenleri ve Başlık Sertleştirme (CSP)
- \`NEXT_PUBLIC_\` öneki **yalnızca** herkese açık olabilecek değerler içindir; parola/secret anahtarlarına asla ekleme.
- \`next.config.ts\` içinde \`Content-Security-Policy\`, \`X-Content-Type-Options: nosniff\`, \`Referrer-Policy: strict-origin-when-cross-origin\` ve \`frame-ancestors 'none'\` tanımla.
- Ters proxy arkasında Server Actions için \`allowedOrigins\` listesini kesinleştir.`,
    tags: ['Next.js', 'App Router', 'RSC', 'Server Actions', 'SSR', 'ISR', 'CSP', 'Full Stack'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_fullstack_typescript_strict',
    category: 'software-eng',
    sourceType: 'curriculum',
    sourceTitle: 'Full Stack Akademi — TypeScript Strict & Zod',
    sourceRef: 'Strict Mode · Generics · Discriminated Unions · Zod',
    title:
      'TypeScript Tam Rehber: Strict Mod, Generics, Discriminated Unions, Type Guards ve Zod Runtime Doğrulama',
    summary:
      'any yerine unknown kullanımı, noUncheckedIndexedAccess, imkânsız durumları engelleyen Discriminated Unions, Utility Types (Pick/Omit/Partial/Record), Prototype Pollution için Map ve Zod .strict() Mass Assignment koruması.',
    content: `# TypeScript Strict Mühendislik ve Runtime Güvenlik Rehberi

## 1. Altın tsconfig Kuralları
- \`"strict": true\`
- \`"noUncheckedIndexedAccess": true\` (dizi/sözlük erişiminde \`undefined\` güvenliği)
- \`"noImplicitOverride": true\` ve \`"exactOptionalPropertyTypes": true\`

## 2. any Yerine unknown ve Type Narrowing
- \`any\` tip denetimini tamamen kapatır. Ağdan/formdan/JSON.parse’tan gelen veriyi her zaman \`unknown\` olarak al.
- Özel Type Guard (\`value is User\`), \`typeof\`, \`instanceof\`, \`in\` ve Discriminated Union ile güvenli daraltma yap.

## 3. Generics & Utility Types
- \`Pick<T, K>\`, \`Omit<T, K>\`, \`Partial<T>\`, \`Required<T>\`, \`Readonly<T>\`, \`Record<K, V>\` ile tek kaynak modelden temiz DTO’lar türet.
- \`AsyncState<T> = { status: 'idle' } | { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; message: string }\` modeli çelişkili boolean durumlarını ortadan kaldırır.

## 4. Runtime Güven Sınırı (Zod)
- TypeScript tipleri derleme sonrası **silinir**. \`as User\` sadece derleyiciyi susturur; runtime’da veri kontrol etmez.
- Dış girdilerde Zod şeması ile \`safeParse()\` çalıştır ve \`z.infer<typeof Schema>\` ile tipi aynı şemadan üret.
- \`.strict()\` kullanarak bilinmeyen alanları (\`role: "admin"\` gibi) reddet ve Mass Assignment açığını kapat.
- Kullanıcı girdisiyle dinamik anahtar tutacaksan düz nesne yerine \`Map<string, V>\` tercih et (Prototype Pollution koruması).`,
    tags: ['TypeScript', 'Strict Mode', 'Generics', 'Zod', 'Mass Assignment', 'Full Stack'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_fullstack_nodejs_express_api',
    category: 'dotnet-api',
    sourceType: 'curriculum',
    sourceTitle: 'Full Stack Akademi — Node.js & Express Güvenli API',
    sourceRef: 'Event Loop · Middleware · Helmet · CORS · SSRF · ReDoS',
    title:
      'Node.js & Express Tam Rehber: Event Loop, Güvenli Middleware Hattı, Rate Limit, ReDoS ve SSRF Savunması',
    summary:
      'Bloklamayan async mimari, Argon2id parola özetleme, Express Helmet/CORS allowlist/Rate Limit/express.json limit, RFC 7807 hata yönetimi, execFile ile Command Injection ve SSRF/Path Traversal koruması ile SIGTERM temiz kapanış.',
    content: `# Node.js & Express Güvenli Backend Rehberi

## 1. Event Loop ve Performans
- Node.js ana JS thread’i tekildir; I/O işlemleri arka planda libuv/OS ile paralel yürür.
- \`fs.readFileSync\`, \`bcrypt.hashSync\` ve geri izlemeli kötü regex’ler (ReDoS) tüm kullanıcıları aynı anda kilitler.
- Parola özetlemede asenkron **Argon2id** veya yüksek maliyetli **bcrypt** kullan.

## 2. Express Güvenlik Middleware Sırası
1. \`helmet()\` (güvenlik başlıkları, \`X-Powered-By\` kaldırma)
2. Sıkı \`cors({ origin: [...allowlist], credentials: true })\` — asla \`*\` + credentials kullanma!
3. \`express.json({ limit: '100kb' })\` (büyük gövde bellek DoS koruması)
4. Route bazlı \`rateLimit\` (özellikle \`/api/auth/login\` üzerinde)
5. Zod doğrulama middleware’i ve yetkilendirme
6. En sonda 4 parametreli Global Error Handler (üretimde stack trace gizli, Correlation ID’li RFC 7807 JSON)

## 3. Sistem Düzeyi Saldırı Savunması
- **Command Injection**: \`exec()\` yerine \`execFile(cmd, argsArray, { shell: false })\`.
- **Path Traversal**: \`path.basename()\` ve çözümlenen yolun hedef dizinle başladığını kontrol et.
- **SSRF**: Kullanıcıdan alınan URL’ye sunucudan fetch atarken \`127.0.0.1\`, özel IP blokları ve \`169.254.169.254\` cloud metadata adresini engelle.
- **Graceful Shutdown**: \`SIGTERM\` / \`SIGINT\` dinleyerek aktif HTTP isteklerini bitirip DB/Redis havuzunu temiz kapat.`,
    tags: ['Node.js', 'Express', 'Event Loop', 'Helmet', 'CORS', 'Rate Limit', 'SSRF', 'ReDoS'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_fullstack_graphql_api_design',
    category: 'dotnet-api',
    sourceType: 'curriculum',
    sourceTitle: 'Full Stack Akademi — GraphQL & REST Karşılaştırmalı API',
    sourceRef: 'SDL · Resolver · DataLoader · Depth Limit · BOLA',
    title:
      'GraphQL & REST Tam Rehber: SDL Şema, Resolver, DataLoader (N+1) ve Derinlik/Karmaşıklık Güvenliği',
    summary:
      'REST Over-fetching/Under-fetching sorununa karşı GraphQL yaklaşımı, Query/Mutation/Subscription SDL tasarımı, DataLoader toplu yükleme ile N+1 çözümü, alan bazlı yetkilendirme, Depth/Complexity limiti ve üretimde Introspection kontrolü.',
    content: `# GraphQL & REST Karşılaştırmalı API ve Güvenlik Rehberi

## 1. REST mi, GraphQL mi?
- **REST**: Kaynak odaklı CRUD, HTTP önbellekleme (ETag/CDN), dosya yükleme ve harici herkese açık API’lerde güçlüdür.
- **GraphQL**: Birden fazla ilişkili kaynağı tek istekte esnek biçimde tüketmek isteyen dashboard, mobil ve karmaşık istemci ekranlarında etkilidir.

## 2. Şema (SDL) ve DataLoader
- Şema istemci ile sunucu arasındaki katı sözleşmedir (\`type\`, \`Query\`, \`Mutation\`, \`Subscription\`).
- İç içe resolver’ların her satırda ayrı DB sorgusu atması **N+1 problemi** yaratır. İstek başına oluşturulan **DataLoader** kimlikleri gruplayıp tek \`WHERE id IN (...)\` sorgusu çalıştırır.

## 3. GraphQL Güvenlik Sertleştirme
- **Derinlik Sınırı (Depth Limit)**: Döngüsel sorguları (\`user → orders → user → orders\`) örn. max 5–6 derinlikte reddet.
- **Karmaşıklık Bütçesi (Complexity Limit)**: Pahalı listelerin çarpım etkisini sınırla.
- **Introspection**: Üretim ortamında saldırganların tüm şemayı keşfetmesini önlemek için devre dışı bırak.
- **Alan Bazlı Yetkilendirme**: Sadece root \`Query\` değil hassas alt alanlarda ve her \`Mutation\` resolver’ında rol/sahiplik doğrula (BOLA/IDOR koruması).
- **Batching Limiti & Persisted Queries**: Tek HTTP POST’ta onlarca sorgu göndererek rate limit’i aşmayı önle.`,
    tags: ['GraphQL', 'REST API', 'DataLoader', 'N+1', 'SDL', 'Depth Limit', 'OWASP API'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_fullstack_devsecops_appsec_checklist',
    category: 'cyber-defense',
    sourceType: 'curriculum',
    sourceTitle: 'Full Stack + AppSec Birleşik Güvenlik Kontrol Listesi',
    sourceRef: 'OWASP Top 10 · API Top 10 · Docker Hardening · CI/CD',
    title:
      'Full Stack Developer İçin Uçtan Uca Siber Güvenlik (AppSec & DevSecOps) Üretim Kontrol Listesi',
    summary:
      'React/Next.js frontend XSS/CSP, TypeScript/Zod Mass Assignment, Node/Express SSRF/ReDoS/Command Injection, REST/GraphQL BOLA/N+1/Depth Limit, JWT/OAuth PKCE/HttpOnly ve Docker non-root/Trivy/SBOM adımlarını tek kontrol listesinde toplar.',
    content: `# Full Stack Developer × AppSec Üretim Kontrol Listesi

## Frontend (React.js & Next.js)
- \`dangerouslySetInnerHTML\` yok veya DOMPurify ile sanitize edilmiş.
- Kullanıcı URL’leri \`https:\` / \`http:\` / \`/\` doğrulamasından geçiyor.
- Gizli anahtarlar \`NEXT_PUBLIC_\` ile sızdırılmıyor.
- \`Content-Security-Policy\`, \`X-Content-Type-Options: nosniff\`, \`frame-ancestors 'none'\` aktif.
- Her Server Action ve Route Handler içinde oturum + sahiplik + Zod doğrulaması var.

## Backend & API (TypeScript, Node.js/Express, REST/GraphQL)
- \`strict: true\` ve tüm dış girdilerde Zod \`.strict()\` doğrulaması mevcut.
- Helmet, açık CORS allowlist (asla \`*\` + credentials değil), Rate Limit ve JSON boyut limiti aktif.
- SQL/ORM sorguları parametreli; \`ownerId\` istemciden değil oturumdan alınıyor (BOLA/IDOR kapalı).
- Parolalar **Argon2id** ile özetleniyor; hata yanıtlarında stack trace gizli.
- GraphQL’de DataLoader, Depth/Complexity sınırı ve kapalı üretim Introspection uygulanıyor.

## Kimlik Doğrulama (JWT & OAuth 2.0)
- Kısa ömürlü Access Token (15 dk) + DB’de hashlenmiş Refresh Token Rotation ve reuse detection.
- \`jwtVerify\` ile \`algorithms\`, \`iss\`, \`aud\`, \`exp\` zorunlu kontrol ediliyor.
- Tarayıcıda token **HttpOnly; Secure; SameSite=Lax** çerezinde taşınıyor.
- OAuth 2.0’da **Authorization Code + PKCE (S256)**, rastgele \`state\` ve exact-match \`redirect_uri\` aktif.

## Altyapı & Konteyner (Docker & DevSecOps)
- Multi-stage build, \`node:22-alpine\` sabit etiket ve kapsamlı \`.dockerignore\`.
- Konteyner \`USER node\` (non-root), \`read_only: true\`, \`cap_drop: [ALL]\`, \`no-new-privileges:true\` ile çalışıyor.
- Dockerfile/ENV içinde hardcoded secret yok; \`/var/run/docker.sock\` mount edilmemiş.
- CI/CD hattında \`npm audit\`, **Trivy** imaj taraması, SAST (Semgrep/ESLint security) ve gizli anahtar taraması (Gitleaks) aktif.`,
    tags: ['AppSec', 'DevSecOps', 'OWASP', 'Full Stack', 'Docker', 'PKCE', 'XSS', 'BOLA'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_poyraz_avsever_15dk_docker',
    category: 'cloud-deploy',
    sourceType: 'youtube',
    sourceTitle: 'Poyraz Avsever — 15 Dakikada Docker: Her Yazılımcının Bilmesi Gereken Araç',
    sourceRef: 'https://www.youtube.com/watch?v=F7lB45tiB1c&t=39s',
    title: '15 Dakikada Docker: Temel Kavramlar, VM Farkı ve Next.js + pnpm Uygulamalı Dockerize Rehberi',
    summary:
      'Poyraz Avsever’in “Restoran Mutfağı” analojisiyle Docker mantığı, Sanal Makine vs Docker farkı, 5 temel kavram (Image, Container vb.) ve Next.js + pnpm projesinin multi-stage build ile adım adım konteynerleştirilmesi.',
    content: `# 15 Dakikada Docker: Her Yazılımcının Bilmesi Gereken Araç
- **Kanal:** Poyraz Avsever (@poyrazavsever)
- **Video Bağlantısı:** https://www.youtube.com/watch?v=F7lB45tiB1c&t=39s (işaretlenen başlangıç: \`00:39\`)

## Doğrulanmış Video Bölümleri
- **00:00** — Giriş
- **00:39** — Docker Nedir? ("Restoran Mutfağı" analojisiyle temel tanım)
- **01:17** — Neden Sanal Makine Değil? (Virtual Machine vs Docker karşılaştırması)
- **01:41** — 5 Temel Kavram (Image, Container ve temel bileşenler)
- **04:06** — Uygulamalı Örnek (Next.js ve pnpm ile geliştirilen projenin multi-stage build kullanılarak adım adım Dockerize edilmesi)
- **19:05** — Çıkış

## Full Stack + AppSec Bağlantısı
- Next.js projelerini üretim ortamına taşırken **multi-stage build** imaj boyutunu ciddi oranda düşürür ve derleme bağımlılıklarını dışarıda bırakarak saldırı yüzeyini küçültür.
- \`.dockerignore\` içine \`.env\`, \`.git\` ve \`node_modules\` ekleyip konteyneri **non-root** (\`USER node\`) ile çalıştırmayı unutma.`,
    tags: ['Docker', 'Next.js', 'pnpm', 'Multi-Stage Build', 'Konteyner', 'Poyraz Avsever', 'YouTube'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_omer_bektas_docker_kullanimi',
    category: 'cloud-deploy',
    sourceType: 'youtube',
    sourceTitle: 'Ömer Bektaş — Docker Kullanımı | Docker Nedir ? | Docker Geliştirme Ortamı',
    sourceRef: 'https://www.youtube.com/watch?v=dMJXptcnJoY&t=18s',
    title: 'Docker Kullanımı & Geliştirme Ortamı: Konteynerizasyon Mantığı ve Node.js Kurulumu',
    summary:
      'Ömer Bektaş’ın “benim bilgisayarımda çalışıyordu” sorununu çözen konteynerizasyon anlatımı, Docker kullanım senaryoları ve temel Docker komutlarıyla Node.js geliştirme ortamı kurulumu.',
    content: `# Docker Kullanımı | Docker Nedir ? | Docker Geliştirme Ortamı
- **Kanal:** Ömer Bektaş (@merbekta)
- **Video Bağlantısı:** https://www.youtube.com/watch?v=dMJXptcnJoY&t=18s (işaretlenen başlangıç: \`00:18\`)

## Doğrulanmış Video Bölümleri
- **00:00** — Giriş
- **00:18** — Docker Nedir?
- **00:30** — Konteynerizasyon (Containerization) Nedir?
- **00:50** — Docker’ı Nasıl Kullanıyorum?
- **01:00** — Docker Hangi Sorunları Çözüyor? ("Benim bilgisayarımda çalışıyordu" problemi ve tutarlı Node.js geliştirme ortamı)

## Full Stack + AppSec Bağlantısı
- Geliştirme ortamında tutarlı Node.js sürümü ve izole bağımlılıklar kurmak ekip içi "ortam farkı" hatalarını ortadan kaldırır.
- Üretime geçerken \`latest\` yerine sabit imaj etiketi (\`node:22-alpine\`), ortam enjeksiyonlu gizli anahtarlar ve \`Trivy\` zafiyet taraması ekle.`,
    tags: ['Docker', 'Node.js', 'Konteynerizasyon', 'Geliştirme Ortamı', 'Ömer Bektaş', 'YouTube'],
    starred: false,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_docker_temel_komutlar_image_container',
    category: 'cloud-deploy',
    sourceType: 'curriculum',
    sourceTitle: 'Docker Temel Komutları, Image & Container Referans Rehberi',
    sourceRef: 'Docker CLI · Image · Container · Volume · Network',
    title: 'Docker Temel Komutları (Örnekli Anlatım): Image Nedir, Container Nedir?',
    summary:
      'Docker Image (salt okunur şablon) ile Docker Container (çalışan izole örnek) farkı ve pull, images, run, ps, start/stop/restart, rm, rmi, logs, exec komutlarının örnekli ve güvenlik odaklı özeti.',
    content: `# Docker Temel Komutları: Image & Container Rehberi

## 1. Docker Image Nedir?
- Kodları, bağımlılıkları, araçları ve yapılandırma dosyalarını içeren **salt okunur (read-only) şablondur**.
- Katmanlı (*layered*) ve değişmez (*immutable*) yapıdadır; OOP’deki \`Class\` gibi düşünülebilir.

## 2. Docker Container Nedir?
- Bir Image’ın çalıştırılabilir, ana makineden izole edilmiş **örneğidir (instance)**.
- Geçici (*ephemeral*) doğaya sahiptir; kalıcı veriler mutlaka **Volume** ile saklanır.

## 3. En Çok Kullanılan Temel Komutlar
- \`docker pull <imaj>:<etiket>\` — İmajı registry’den indirir.
- \`docker images\` — Yerel imajları listeler.
- \`docker run -d -p 127.0.0.1:8080:80 --name web nginx:alpine\` — Arka planda güvenli yerel port bağlamasıyla konteyner başlatır.
- \`docker ps\` / \`docker ps -a\` — Çalışan / tüm konteynerleri listeler.
- \`docker logs -f <ad>\` — Canlı logları izler.
- \`docker exec -it <ad> sh\` — Çalışan konteynere etkileşimli terminal açar.
- \`docker start | stop | restart <ad>\` — Konteyner yaşam döngüsünü yönetir.
- \`docker rm <ad>\` / \`docker rmi <imaj>\` — Durmuş konteyner / imaj siler.

## 4. Güvenlik İpuçları
- Veritabanı gibi iç servisleri \`0.0.0.0\` yerine \`127.0.0.1\` veya izole Docker Network içinde tut.
- Yalnızca resmi / doğrulanmış imajları sabit sürüm etiketiyle indir.`,
    tags: ['Docker', 'Docker Image', 'Docker Container', 'Docker CLI', 'Volume', 'DevSecOps'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: FS_ISO,
  },
  {
    id: 'kb_ms_dotnet_microservices_containerized',
    category: 'cloud-deploy',
    sourceType: 'pdf',
    sourceTitle: 'Microsoft Learn — .NET Microservices: Architecture for Containerized .NET Applications',
    sourceRef: 'https://learn.microsoft.com/en-us/dotnet/architecture/microservices/',
    title: 'Konteynerleştirilmiş .NET Mikroservis Mimarisi (Microsoft Resmi Rehberi): Docker, DDD, CQRS, Güvenlik ve Kubernetes',
    summary:
      'Microsoft Learn’in ücretsiz e-kitabının Türkçe özeti: Docker/konteyner temelleri, monolit vs mikroservis, eShopOnContainers referans mimarisi, Event Bus & Polly dayanıklılığı, DDD/CQRS, JWT/OAuth2 güvenliği ve Kubernetes dağıtımı.',
    content: `# .NET Microservices: Architecture for Containerized .NET Applications (Microsoft)

- **Resmi Kaynak:** https://learn.microsoft.com/en-us/dotnet/architecture/microservices/
- **Referans Uygulama:** eShopOnContainers / eShop

## Ana Bölümler ve İçerik Özeti
1. **Giriş ve Rehber Yol Haritası** — Mikroservis tabanlı uygulamaların temel felsefesi ve referans mimari tanıtımı.
2. **Kapsayıcılara ve Docker’a Giriş (Microsoft Learn Türkçe Özeti)**
   - **Tanım:** Bir uygulama veya hizmetin, tüm bağımlılıkları ve yapılandırması (dağıtım bildirim dosyaları) ile birlikte tek bir **kapsayıcı görüntüsü (image)** olarak paketlenmesi yaklaşımıdır.
   - **Kargo Konteyneri Benzetmesi:** Kargo konteynerleri gemi, tren ve kamyonla standart taşındığı gibi; yazılım kapsayıcıları da kodu ve bağımlılıkları ortamlar arasında minimum değişiklikle taşır.
   - **Yalıtım ve Küçük Ayak İzi:** Uygulamalar paylaşılan konak işletim sistemi (Linux/Windows) üzerindeki bir kapsayıcı konağında birbirinden yalıtılmış çalışır; bu nedenle **VM (sanal makine)** görüntülerinden çok daha küçük boyutludur.
   - **Şekil 2-1 Mantığı:** Tek bir Docker konağı üzerinde birden fazla bağımsız uygulama ve hizmet (\`App1\`, \`App2\`, \`Svc1\`, \`Svc2\`) aynı anda izole kapsayıcılar olarak çalışabilir.
   - **Ölçeklenebilirlik ve Hata Etki Alanları (Fault Domains):** Kısa süreli yüklerde yeni kapsayıcı örnekleri hızla başlatılabilir; yüksek güvenilirlik için aynı imajın birden fazla örneği **farklı konak sunucularda / VM’lerde** dağıtılır.
   - **Yaşam Döngüsü Kazanımları:** Yalıtım, taşınabilirlik, çeviklik, ölçeklenebilirlik ve denetim — en kritik kazanım **Geliştirme (Dev) ile Operasyon (Ops)** arasındaki ortam yalıtımıdır.
3. **.NET vs .NET Framework Seçimi** — Yeni konteynerleştirilmiş mikroservislerde modern .NET seçimi ve eski uygulamaları taşıma (*lift and shift*).
4. **Konteyner & Mikroservis Mimarisi Tasarımı** — Monolit vs Mikroservis, tek süreç sınırı ilkesi ve her mikroservis için bağımsız veri sahipliği (*data sovereignty*).
5. **Docker Geliştirme Süreci** — Dockerfile, multi-stage build ve CLI / Visual Studio konteyner araçları.
6. **Çoklu Konteyner ve Mikroservis Geliştirme** — Senkron (HTTP/REST, gRPC) vs asenkron (Event Bus / Pub-Sub) iletişim, Docker Compose yerel orkestrasyon ve Polly ile dayanıklılık (*retry, exponential backoff, circuit breaker*).
7. **DDD ve CQRS ile İş Karmaşıklığını Yönetme** — Basitleştirilmiş CQRS (okuma/yazma ayrımı), Bounded Context, Entity, Value Object, Domain Events ve EF Core / NoSQL kalıcılık katmanı.
8. **.NET Mikroservis Güvenliği** — OpenIddict / IdentityServer, JWT & OAuth 2.0 ve servisler arası güvenli token yönetimi.
9. **Kubernetes & Üretim Orkestrasyonu** — Pod, Deployment, Service, Ingress kavramları ve üretime ölçekli dağıtım.

## Full Stack + AppSec Bağlantısı
- Bu mimari prensipler (multi-stage build, Event-Driven iletişim, Circuit Breaker, DDD/CQRS, OAuth2/JWT) hem **Node.js/TypeScript** hem **.NET** tabanlı Full Stack sistemlerde birebir geçerlidir.
- Mikroservislerde her servisin kendi kimlik doğrulama ve nesne düzeyi yetki kontrolünü (BOLA/IDOR) bağımsız uygulaması *Zero-Trust* temel kuralıdır.`,
    tags: ['Mikroservis', 'Docker', '.NET', 'DDD', 'CQRS', 'Kubernetes', 'OAuth 2.0', 'Microsoft Learn'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: '2026-12-25T06:33:00.000Z',
  },
  {
    id: 'kb_yusuf_sezer_docker_tam_rehber',
    category: 'cloud-deploy',
    sourceType: 'catalog',
    sourceTitle: 'Yusuf Sezer — Docker Nedir? Kurulumu ve Kullanımı',
    sourceRef: 'https://www.yusufsezer.com/',
    title: 'Docker Tam Başvuru Rehberi: Sanallaştırma Farkı, CLI Parametreleri, Dockerfile Talimatları ve Compose',
    summary:
      'Yusuf Sezer kaynağının Türkçe özeti ve AppSec notları: VMware/VirtualBox vs Container farkı, docker version/info/ps/stats/inspect/prune, -it/-d/-p/-v/--rm/--name parametreleri, 10 Dockerfile talimatı (FROM..VOLUME) ve docker-compose.yml.',
    content: `# Docker Nedir? Kurulumu ve Kullanımı (Tam Referans)
- **Kaynak:** Yusuf Sezer — https://www.yusufsezer.com/

## 1. Docker & Container vs Sanallaştırma (VMware / VirtualBox)
- Klasik sanallaştırma yazılımları her uygulama için **yeniden tam bir işletim sistemi** kurar; bu da uygulamanın kullanmadığı ekran kartı ve OS servisleri nedeniyle gereksiz CPU/RAM tüketimi ve yavaş açılış doğurur.
- **Container (Konteyner)** yapısında konak işletim sisteminin kaynakları yazılımsal olarak paylaşılır ve yalıtılır; imajlar sayesinde çalışma ortamı hızlıca başlatılır ve ortama bağımlı kalmadan taşınır.

## 2. Kurulum Doğrulama ve İmaj Yönetimi
- \`docker version\` — İstemci ve daemon sürümünü doğrular.
- \`docker info\` — Sistemdeki toplam imaj, konteyner ve çalışan konteyner sayısını gösterir.
- \`docker search <ad>\` — Docker Hub’da imaj arar.
- \`docker pull <imaj>\` — İmajı indirir; \`docker images\` yerel imajları listeler.
- \`docker history <imaj>\` — İmaj katman geçmişini gösterir; \`docker rmi <imaj>\` imajı siler.

## 3. Konteyner Çalıştırma Parametreleri ve Yaşam Döngüsü
- \`--name <ad>\`: Konteynere özel ad verir (\`docker run --name benim-imajim hello-world\`).
- \`-it\`: Etkileşimli terminal açar (\`docker run -it ubuntu /bin/bash\`).
- \`-d\`: Arka planda (detached) çalıştırır.
- \`-p <host>:<container>\`: Port yönlendirir (yerel geliştirme güvenliği için \`127.0.0.1:1453:80\` tercih et).
- \`-v <yerel>:<hedef>:ro\`: Dosya/klasör bağlar (Windows CMD: \`%cd%\`, Linux/macOS/PowerShell: \`$(pwd)\`, \`:ro\` ile salt okunur koruma).
- \`--rm\`: İşini bitiren konteyneri otomatik siler.
- İzleme & kontrol: \`docker ps\`, \`docker ps -a\`, \`docker top <id>\`, \`docker stats <id>\`, \`docker inspect <id>\`, \`docker logs <id>\`.
- Yaşam döngüsü: \`docker start\`, \`docker start -ai\`, \`docker attach\`, \`docker stop\`, \`docker kill\`, \`docker rm\`, \`docker rm $(docker ps -aq)\` ve kullanılmayan kaynakları temizlemek için \`docker system prune\`.

## 4. 10 Temel Dockerfile Talimatı ve Build
- \`FROM\` (temel imaj), \`LABEL\` (meta etiketler), \`RUN\` (derleme/kurulum komutu), \`CMD\` (varsayılan başlangıç komutu), \`ENTRYPOINT\` (ana çalıştırılabilir komut), \`COPY\` (dosya kopyalama), \`WORKDIR\` (çalışma dizini), \`ENV\` (ortam değişkeni), \`EXPOSE\` (belgeleyici port), \`VOLUME\` (kalıcı veri noktası).
- İmaj üretimi: \`docker build -t imaj-adi:0.1 .\` (veya özel dosya için \`-f Dockerfile-dosyasi\`).

## 5. Docker Compose & AppSec Sertleştirme
- \`docker-compose.yml\` içinde \`image\`, \`build\`, \`ports\`, \`environment\`, \`volumes\` ve \`depends_on\` ile uygulama + veritabanı birlikte yönetilir.
- **Güvenlik Notu:** Örneklerdeki düz metin veritabanı parolalarını üretime taşıma; \`.env\` değişkeni veya Docker Secrets kullan, konteyneri \`USER node\` (non-root) olarak çalıştır.`,
    tags: ['Docker', 'Dockerfile', 'Docker Compose', 'Docker CLI', 'Volume', 'Container', 'Yusuf Sezer'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: '2026-12-25T06:48:00.000Z',
  },
  {
    id: 'kb_yusuf_sezer_git_tam_rehber',
    category: 'software-eng',
    sourceType: 'catalog',
    sourceTitle: 'Yusuf Sezer — Git Sürüm Kontrol Serisi (Kurulum, Temel, Dosya, Dal & Uzak Depo)',
    sourceRef: 'https://www.yusufsezer.com/',
    title: 'Git Tam Rehber: Kurulum, Temel Komutlar, Dosya Yönetimi, Dallanma (Branch/Merge) ve Uzak Depo (Remote)',
    summary:
      'Yusuf Sezer Git serisinin eksiksiz özeti ve AppSec notları: git config/init/status/add/commit -am/diff/rm/mv/checkout/reset, git branch (-m, -D), merge, clone, remote add/-v/rm, push (--all), fetch ve pull.',
    content: `# Git Sürüm Kontrol Sistemi: Kurulum, Temel, Dosya, Dallanma ve Uzak Depo Komutları
- **Kaynak:** Yusuf Sezer — https://www.yusufsezer.com/

## 1. Sürüm Kontrolü ve Git Nedir?
- Ekip büyüdükçe yedek alma karmaşası ve uyumsuzlukları çözmek için kullanılır; her güncellemede değişiklikler takip edilir ve sürümler arası geçiş yapılır.
- **Git**, ücretsiz ve **dağıtık (distributed)** bir sürüm kontrol sistemidir. Hem yerel çalışma alanında hem GitHub, GitLab, Bitbucket gibi uzak sunucularda tam geçmiş saklanır.

## 2. Kurulum, Kimlik Ayarları ve Proje Oluşturma
- İndirme: \`git-scm.com/downloads\` (Windows/macOS) veya Linux’ta \`sudo apt-get install git\`; doğrulama: \`git --version\`.
- İlk ayarlar (\`--global\` olmazsa yalnızca açık proje için uygulanır):
  - \`git config --global user.name "Ad Soyad"\`
  - \`git config --global user.email "eposta@ornek.com"\`
  - \`git config --list\` (tüm ayarları listeler)
- Terminal temel gezintisi: \`pwd\` / \`echo %cd%\`, \`cd\`, \`ls\` / \`dir\`, \`mkdir klasoradi\`, \`rmdir klasoradi\`.
- Yeni depo başlatma: \`git init\` → klasörde tüm sürüm ve depo bilgilerini tutan gizli \`.git\` klasörü oluşturur.

## 3. Günlük Temel Git Komutları (Working Tree → Staging → Commit)
- \`git status\` — Değişen, eklenen ve silinen dosyaların durumunu gösterir.
- \`git add dosya.txt\` / \`git add f1.txt f2.txt\` / \`git add .\` — Değişiklikleri geçiş bölgesine (*Staging Area*) alır.
- \`git commit -m "ilk yorum"\` — Geçiş bölgesindeki dosyaları kalıcı sürüm olarak depoya yazar.
- \`git commit -am "ikinci yorum"\` — Zaten takip edilen (*tracked*) değişmiş dosyaları \`add\` + \`commit\` tek adımda kaydeder.
- \`git log\` / \`git log --oneline\` — Sürüm geçmişini (yazar ve 7 haneli kısa commit ID dahil) gösterir.
- \`git diff\` — Çalışma alanındaki değişiklikleri görür; \`git diff <id1> <id2>\` iki commit arasını karşılaştırır.

## 4. Dosya İşlemleri, Geri Alma ve Önceki Sürüme Dönüş
- **Silme:** Çalışma alanı ve geçiş bölgesinden silmek için \`git rm -rf silinen.txt\` → ardından \`git commit -am "silindi"\`.
- **İsim Değiştirme / Taşıma:** \`git mv eski.txt yeni.txt\` → ardından \`git commit -am "isim değişti"\`.
- **Kopyalama:** Bash’te \`cp kaynak hedef\`, CMD’de \`copy kaynak hedef\` → ardından \`git add\` ve \`git commit\`.
- **Geri Alma:**
  - Geçiş bölgesindeki kopyayı çalışma alanına geri çekmek: \`git checkout -- dosya.txt\`
  - Yanlışlıkla \`git add\` ile geçiş bölgesine alınanı geri çıkarmak: \`git reset HEAD dosya.txt\`
  - Belirli bir commit ID’ye (ilk 7 karakteri ile) dönmek: \`git checkout <commitID> -- .\` (tüm proje) veya \`git checkout <commitID> -- dosya.txt\` (tek dosya).

## 5. Dallanma (Branch) ve Birleştirme (Merge) Komutları
- \`git branch\` — Tüm dalları listeler; aktif dalın yanında \`*\` işareti yer alır.
- \`git branch yeniKopya\` — Ana daldan yeni bir çalışma dalı oluşturur.
- \`git checkout yeniKopya\` (veya \`git switch yeniKopya\`) — İlgili dala geçiş yapar; diğer dallar etkilenmez.
- \`git checkout -b yeniBirKopya\` — Tek adımda yeni dal oluşturur ve hemen o dala geçer.
- \`git diff master yeniKopya\` — İki dal arasındaki farkları listeler.
- \`git merge yeniKopya\` — Aktif olan hedef dala (ör. \`main\`/\`master\`) \`yeniKopya\` dalındaki değişiklikleri birleştirir.
- \`git branch -m eskiAd yeniAd\` — Dalın adını değiştirir.
- \`git branch -D yeniKopya\` — Dalı siler (aktif seçili dalı silmek için önce başka bir dala geçilmelidir).

## 6. Uzak Depo (Remote) Komutları: Clone, Remote, Push, Fetch, Pull
- **İndirme (Clone):** \`git clone https://github.com/torvalds/linux.git\`
- **Uzak Depo Ekleme / Listeleme / Silme:**
  - \`git remote add origin <URL>\` (birden fazla uzak depo eklenebilir)
  - \`git remote\` / \`git remote -v\` (adresleriyle listeler)
  - \`git remote rm depo-adi\` (bağlı uzak depoyu kaldırır)
- **Gönderme (Push):** \`git push\`, belirli uzak depoya \`git push <depo> <dal>\` veya tüm dalları göndermek için \`git push --all\`.
- **Güncelleme (Fetch vs Pull):** \`git fetch\` uzak depodaki yeni commit’leri indirip kontrol etmeni sağlar (ardından \`git merge\` ile birleştirilir); \`git pull\` ise indirme + birleştirmeyi tek adımda yapar.

## 7. Hızlandıran Diğer Git Komutları (Arama, Etiketleme, Stash, Arşiv)
- **Kod & Dosya Arama:** \`git grep -i -n "kelime"\` (satır numaralı, harf duyarsız kod araması) ve \`git ls-files "*dosya"\` (takip edilen dosyalarda arama).
- **Satır Sorumluluğu (Audit):** \`git blame dosya_adi\` — Bir dosyadaki her satırın en son kim tarafından ve ne zaman değiştirildiğini gösterir.
- **Hariç Tutma (\`.gitignore\`):** \`desktop.ini\`, \`.env\`, \`node_modules\` gibi dosyaların depoya eklenmesini engeller.
- **Sürüm Etiketleme (Tag):** \`git tag v1.0\` (veya belirli commit’e \`git tag v1.0 <id>\`), mesajlı \`git tag -m "Yayın" v1.0\`, mesajlı listeleme \`git tag -l -n\`, etikete geçme \`git checkout v1.0\`.
- **Geçici Saklama (Stash):** Yarım işi rafa kaldırmak için \`git stash push -m "Mesaj"\` (veya \`git stash save "Mesaj"\`), geri alıp devam etmek için \`git stash pop\`.
- **Temiz Yedek & Yardım:** \`git archive --output yedek.zip main\` (veya \`master\`, \`.git\` klasörü olmadan temiz zip çıktısı üretir); yardım için \`git help <komut>\`.

## 8. Full Stack & Siber Güvenlik (AppSec) Uyarıları
- **Asla \`.git\` klasörünü web sunucusunda yayınlama!** (Gizli \`.git/config\` ve kaynak kod sızıntısı kritik bulgudur; dağıtım paketinde \`git archive\` veya clean build kullan).
- Uzak depo kimlik doğrulamasında parola yerine **SSH Anahtarı (Ed25519)** veya kısa süreli **Personal Access Token (PAT)** kullan; \`main\` dalını **Branch Protection + Pull Request** ile koru.
- \`.env\`, özel anahtarlar ve \`node_modules\` için daima \`.gitignore\` kullan; commit geçmişine şifre girerse yalnızca silmek yetmez, anahtarı hemen iptal et (rotate).`,
    tags: ['Git', 'Branch', 'Merge', 'Remote', 'Tag', 'Stash', 'Blame', 'Yusuf Sezer'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: '2026-12-25T06:54:00.000Z',
  },
  {
    id: 'kb_mongodb_nosql_rehber',
    category: 'dbms-ai',
    sourceType: 'catalog',
    sourceTitle: 'NoSQL & MongoDB Rehberi — Doküman Veritabanları ve AppSec',
    sourceRef: 'MongoDB · NoSQL · BSON · $lookup · NoSQLi Savunması',
    title: 'MongoDB & NoSQL Tam Rehber: SQL Eşleştirmesi, 4 NoSQL Türü, Kullanım Alanları ve NoSQL Injection Güvenliği',
    summary:
      'MongoDB doküman (JSON/BSON) yapısı, SQL–MongoDB terim tablosu (collection, document, field, _id, $lookup, aggregation pipeline), 4 NoSQL grubu (Doküman, Anahtar-Değer, Grafik, Sütun), avantaj/dezavantajları ve Node.js/Express NoSQL Injection ($ne/$where) savunması.',
    content: `# MongoDB ve NoSQL Veritabanı Rehberi

## 1. MongoDB Nedir?
- Verileri JSON (BSON - Binary JSON) biçiminde **doküman** olarak saklayan, açık kaynaklı **NoSQL** tabanlı bir veritabanıdır.
- İlişkisel tablo/satır katılığı olmadan esnek alanlarla hızlı geliştirme sağlar.

## 2. SQL ve MongoDB Terim Eşleştirmesi
- \`database\` → \`database\`
- \`table\` (tablo) → \`collection\` (koleksiyon)
- \`row\` (satır) → \`document\` (doküman)
- \`column\` (sütun) → \`field\` (alan)
- \`index\` → \`index\`
- \`table joins\` → \`$lookup\`, \`embedded documents\` (gömülü dokümanlar)
- \`primary key\` → \`primary key (_id)\`
- \`aggregation\` → \`aggregation pipeline\`
- \`transactions\` → \`transactions\`

## 3. NoSQL (Not Only SQL) Nedir ve 4 Ana Türü
- Klasik SQL/RDBMS (MySQL, Oracle, SQL Server) katı şema ve ACID kuralları olmadan esnek ve hızlı veri yönetimi sunan yapılardır:
  1. **Doküman Tabanlı (Document):** Verileri JSON/doküman yapısında tutar — *MongoDB, CouchDB*.
  2. **Anahtar / Değer Tabanlı (Key-Value):** Verileri \`anahtar:değer\` ikilisi olarak çok hızlı saklar — *Redis, Memcached*.
  3. **Grafik Tabanlı (Graph):** İlişkileri graf teorisi (düğüm/kenar) ile modeller — *Neo4j, ArangoDB* (sosyal ağ, öneri motoru).
  4. **Sütun Tabanlı (Column-Family):** Veriyi satır yerine sütun bazlı tutar — *Cassandra, HBase* (ayrıca arama motoru olarak *Elasticsearch*).

## 4. Neden Kullanılır, Nerelerde İdealdir ve Dezavantajları
- **Avantaj & Kullanım Alanları:** İlişkisel şema kilitleri olmadığı için gerçek zamanlı uygulamalar, anlık mesajlaşma, oyun skorları, IoT/log akışları ve esnek kataloglu büyük veri sistemlerinde yüksek hız sunar.
- **Dezavantajları ve Dikkat Edilmesi Gerekenler:** Sabit şema ve varsayılan tam ACID katılığı bulunmadığından (çoklu doküman transaction gerekmiyorsa veya finansal defter/bakiye gibi kesin tutarlılık şartsa) dikkatle seçilmeli; karmaşık çoklu ilişkisel sorgular SQL’e göre daha zor yazılabilir.

## 5. Temel MongoDB Komutları: Veri Ekleme & Koleksiyon Oluşturma
- **Tekli Ekleme:** \`db.kisiler.insertOne({ ad: "Yusuf", soyad: "SEZER" })\` — Koleksiyon yoksa otomatik oluşturur ve JSON dokümanı ekler.
- **Toplu Ekleme:** \`db.kisiler.insertMany([{ adi: "Yusuf", soyadi: "SEZER" }, { adi: "Mehmet", soyadi: "SEZER" }])\` — JavaScript dizisiyle birden fazla dokümanı tek seferde ekler.
- **Listeleme & Zaman Damgası:** \`show collections\` tüm koleksiyonları, \`db.kisiler.find()\` dokümanları listeler. Her dokümana benzersiz \`_id\` eklenir; oluşturma zamanı \`db.kisiler.findOne()._id.getTimestamp()\` ile okunur.
- **Sınırlı (Capped) Koleksiyon Oluşturma:** \`db.createCollection("kisiler", { capped: true, size: 1024, max: 100 })\` — Log veya sabit bellek sınırı gereken koleksiyonlarda bayt boyutu (\`size\`) ve maksimum doküman sayısı (\`max\`) tanımlar.

## 6. Veri Listeleme, Sıralama, Sayfalama ve Sorgu Operatörleri
- **Listeleme & Biçimlendirme:** \`db.kisiler.find()\`, okunabilir görünüm için \`pretty()\`, kayıt sayısı için \`count()\`, ilk kayıt veya tek alanı almak için \`db.kisiler.findOne().adi\`.
- **Sıralama & Sayfalama (Pagination):** Artan/azalan sıralama \`db.kisiler.find().sort({ adi: 1 })\` (\`-1\` azalan); aralık listeleme \`db.kisiler.find().skip(2).limit(3)\`.
- **Karşılaştırma & Mantık Operatörleri:**
  - Eşitlik: \`find({ maas: 1000 })\` veya çoklu şart \`find({ adi: "Yusuf", soyadi: "SEZER" })\`
  - \`$lt\` (<), \`$lte\` (<=), \`$gt\` (>), \`$gte\` (>=), \`$ne\` (!=): örn. \`find({ maas: { $lt: 1000 } })\`
  - Mantıksal: \`find({ $or: [{ maas: 1000 }, { yas: 25 }] })\` ve \`$and\`
- **Alan Seçimi (Projection):** Sadece gereken alanları döndür (ve gizli alanları gizle): \`db.kisiler.find({ maas: { $lt: 1000 } }, { _id: 0, adi: 1 })\`.

## 7. Veri Güncelleme: updateOne, updateMany, $set, $inc ve $unset
- **\`$set\` Kullanımı (Kritik):** Yalnızca belirtilen alanları günceller; operatörsüz tam doküman değişimi (\`replaceOne\` veya eski \`update\`) diğer tüm alanları silebilir (modern sürümlerde \`updateOne\`/\`updateMany\` mutlaka \`$set\` vb. operatör ister).
  - Tek kayıt: \`db.kisiler.updateOne({ adi: "Yusuf" }, { $set: { adi: "Yusuf Sefa" } })\`
  - Toplu güncelleme: \`db.kisiler.updateMany({ adi: "Yusuf" }, { $set: { adi: "Yusuf Sefa" } })\` (eski \`update\` metodunda 3. parametre olarak \`{ multi: true }\` verilirdi).
- **Sayısal Artırma/Azaltma (\`$inc\`):** \`db.kisiler.updateMany({}, { $inc: { maas: 100 } })\` — Yarış durumuna (race condition) düşmeden atomik artırma sağlar.
- **Alan Silme (\`$unset\`):** \`db.kisiler.updateMany({}, { $unset: { alan1: 1, alan2: 1 } })\` — Dokümanlardan gereksiz/eski alanları kaldırır.

## 8. Veri Silme ve Koleksiyon Silme: deleteOne, deleteMany ve drop
- **Tek Kayıt Silme:** \`db.kisiler.deleteOne({ adi: "Yusuf" })\` — Kriterle eşleşen ilk dokümanı siler.
- **Toplu Silme:** \`db.kisiler.deleteMany({ adi: "Yusuf" })\` — Eşleşen tüm dokümanları siler; kriter boş bırakılırsa (\`db.kisiler.deleteMany({})\`) **koleksiyondaki tüm kayıtları temizler!**
- **Koleksiyonu Tamamen Silme:** \`db.kisiler.drop()\` — Koleksiyonu içindeki tüm dokümanlar ve indekslerle birlikte tamamen kaldırır.

## 9. İzleme, Sorgu Analizi (explain), İndeksleme ve Yedekleme
- **Canlı İzleme Araçları:** \`mongostat\` anlık veritabanı işlem sayılarını, \`mongotop\` ise koleksiyon bazlı okuma/yazma sürelerini gerçek zamanlı takip eder.
- **Sorgu Performans Analizi (\`explain\`):** \`db.kisiler.find().explain("executionStats")\` — \`queryPlanner\`, \`executionStats\` veya \`allPlansExecution\` modlarıyla sorgunun tam tablo taraması (\`COLLSCAN\`) mı yoksa indeks (\`IXSCAN\`) mi yaptığını ve kaç ms sürdüğünü ölçer.
- **İndeks Yönetimi:** Sık sorgulanan alanlara \`db.kisiler.createIndex({ adi: 1 })\` (eski adıyla \`ensureIndex\`) ile indeks eklenir; \`db.kisiler.getIndexes()\` ile listelenir, \`db.kisiler.dropIndex({ adi: 1 })\` ile kaldırılır.
- **Yedekleme & Veri İçe Aktarma:**
  - \`mongodump\` (belirli VT: \`mongodump --db VT_ADI\`) ikili yedek alır; \`mongorestore\` \`dump/\` klasöründen yedeği geri yükler.
  - \`mongoimport --db VT_ADI --collection KOLEKSIYON_ADI --file DOSYA.json --jsonArray\` JSON dosyalarını koleksiyona aktarır (yedek dosyalarını şifreli/yetkili alanda sakla).

## 10. Full Stack (Node.js) & Siber Güvenlik (AppSec — NoSQL Injection & BOLA)
- **Saldırı Vektörü:** İstemciden gelen JSON gövdesi doğrulanmazsa saldırgan \`{ "email": { "$ne": null }, "password": { "$ne": null } }\` göndererek giriş kontrolünü atlatabilir, \`$set: req.body\` ile \`role: "admin"\` yazabilir veya \`deleteOne({ _id })\` sorgusunda sahiplik kontrolü yoksa başkasının kaydını silebilir!
- **Savunma:**
  - Her dış girdiyi mutlaka **Zod** ile sıkı tipe (\`z.string().email()\`) zorla — nesne/operatör enjeksiyonunu (\`$\` ile başlayan anahtarları) reddet ve \`$set\` içine yalnızca izin verilen alanları tek tek geçir.
  - Güncelleme/silme sorgularında \`ownerId: session.userId\` şartını zorunlu tut (BOLA/IDOR koruması); \`$where\` operatörünü kapat ve Projection ile hassas alanları (\`passwordHash\`) yanıta dahil etme.
  - Bağlantı dizisini (URI) kod içine yazma; \`.env\` / Secrets Vault kullan ve en az yetkili DB hesabı aç.`,
    tags: ['MongoDB', 'NoSQL', 'explain', 'createIndex', 'mongostat', 'mongodump', 'NoSQL Injection', 'Full Stack'],
    starred: true,
    isSeeded: true,
    createdAt: FS_ISO,
    updatedAt: '2026-12-25T07:03:00.000Z',
  },
];
