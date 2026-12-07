import {
  buildAuthJwtOauthContent,
  buildBackendGlossaryProtocolsContent,
  buildCachingRedisPerformanceContent,
  buildCleanArchPatternsContent,
  buildDockerK8sCicdContent,
  buildMessagingQueuesAsyncContent,
  buildObservabilityTestingContent,
  buildRestApiHttpDesignContent,
} from './backendKnowledgePacks';
import { CYBER_LAW_DEFENSE_MODULES } from './cyberLawAndDefense';
import { CYBER_SECURITY_MODULES, type CyberModule } from './cyberSecurity';
import {
  buildArtOfExploitationCryptoWepContent,
  buildArtOfExploitationNetShellcodeContent,
  buildArtOfExploitationProgMemContent,
} from './exploitationArtTr';
import {
  buildKaliPart1Content,
  buildKaliPart2Content,
  buildKaliPart3Content,
} from './kaliHackingBookTr';
import { LANGUAGE_ORDER, LANGUAGES } from './languages';
import { LESSON_CHAPTERS } from './lessons';
import { MEB_CYBER_11_MODULES } from './mebCyber11';
import { SE_CHAPTERS } from './softwareEngineering';
import {
  buildDbSecurityCoreOracleDb2InformixSybaseContent,
  buildDbSecurityMysqlMssqlPostgresContent,
  buildPentestMethodologyContent,
  DB_DEFENSE_MODULES,
  PENTEST_METHODOLOGY_MODULES,
} from './pentestAndDbSecurityTr';
import {
  buildPhysicalLockPickingDefenseContent,
  buildRedTeamZenkoAnalysisContent,
  buildSocialMediaAccountDefenseContent,
  PHYSICAL_ZENKO_SOCIAL_MODULES,
} from './physicalZenkoSocialTr';
import {
  buildIotHardwareFirmwareAuditContent,
  buildIotMobileWebRadioContent,
  buildRedTeamOpsAndReconContent,
  buildRedTeamSePhysicalEvasionDefenseContent,
  IOT_SECURITY_MODULES,
  RED_TEAM_DETECTION_MODULES,
} from './redTeamAndIotSecurityTr';
import {
  buildIpAddressingAndPrivacyContent,
  buildSs7ArchitectureContent,
  buildSs7SecurityAndDefenseContent,
} from './ss7SecurityTr';
import {
  buildWahhPart1MappingAuthAccessContent,
  buildWahhPart2InjectionLogicUsersContent,
  buildWahhPart3AutomationArchAuditContent,
  WEB_APP_SECURITY_MODULES,
} from './webAppSecurityTr';
import { EXPLOITATION_ART_MODULES } from './exploitationArtTr';
import {
  AI_CODING_TOOLS,
  AI_LLM_MODELS,
  ASPNET_API_WALKTHROUGH,
  ASPNET_GLOBAL_EXCEPTION_JSON,
  ASPNET_SAMPLE_ERROR_JSON,
  ASPNET_SERILOG_SAMPLE,
  DOTNET_AI_LIBRARIES,
  DOTNET_HELPER_PACKAGES,
  DOTNET_HYBRID_TIP,
  DOTNET_IDE_PLUGINS,
  DOTNET_ORM_TOOLS,
  TECH_CATALOG_ITEMS,
} from './techAndAiCatalog';

export type KnowledgeCategoryId =
  | 'dbms-ai'
  | 'cloud-deploy'
  | 'dotnet-api'
  | 'meb-cyber'
  | 'fintech'
  | 'cyber-law'
  | 'cyber-defense'
  | 'vtys-youtube'
  | 'software-eng'
  | 'custom';

export type KnowledgeSourceType =
  | 'pdf'
  | 'youtube'
  | 'catalog'
  | 'cloud'
  | 'curriculum'
  | 'custom';

export interface KnowledgeEntry {
  id: string;
  category: KnowledgeCategoryId;
  sourceType: KnowledgeSourceType;
  sourceTitle: string;
  sourceRef: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  starred: boolean;
  isSeeded: boolean;
  createdAt: string;
  updatedAt: string;
}

export const KNOWLEDGE_CATEGORY_LABELS: Record<KnowledgeCategoryId, string> = {
  'dbms-ai': 'Veri Tabanı, Cache & AI',
  'cloud-deploy': 'Bulut, Docker & Git',
  'dotnet-api': 'API, .NET & Gözlemlenebilirlik',
  'meb-cyber': 'Kimlik & Siber Güvenlik',
  fintech: 'FinTech & Finansal Güvenlik',
  'cyber-law': 'Siber Güvenlik Hukuku',
  'cyber-defense': 'Kurumsal Siber Savunma',
  'vtys-youtube': 'SQL, PHP & Ağ Protokolleri',
  'software-eng': 'Mimari, Kuyruk & Temeller',
  custom: 'Kişisel Bilgi Notu',
};

export const KNOWLEDGE_SOURCE_LABELS: Record<KnowledgeSourceType, string> = {
  pdf: 'Konu Rehberi',
  youtube: 'Ders Özeti',
  catalog: 'Teknoloji Kataloğu',
  cloud: 'Bulut & Dağıtım',
  curriculum: 'Müfredat',
  custom: 'Kişisel Kayıt',
};

function clampContent(text: string, maxLen = 46000): string {
  const trimmed = text.trim();
  return trimmed.length <= maxLen ? trimmed : `${trimmed.slice(0, maxLen - 3)}...`;
}

function formatCyberModules(modules: CyberModule[]): string {
  return modules
    .map((m) => {
      const conceptLines = m.concepts
        .map(
          (c) =>
            `  - ${c.heading}: ${c.body}${c.example ? `\n    Örnek: ${c.example}` : ''}`
        )
        .join('\n');
      const toolsLines =
        m.tools && m.tools.length > 0
          ? `\nAraçlar:\n${m.tools
              .map(
                (t) =>
                  `  - ${t.name} | Ne işe yarar: ${t.purpose} | Nasıl kullanılır: ${t.howUsed}`
              )
              .join('\n')}`
          : '';
      const terminalBlock =
        m.terminalLines.length > 0
          ? `\nUygulama / Komutlar (${m.terminalTitle}):\n${m.terminalLines.join('\n')}`
          : '';
      const takeaways = m.keyTakeaways.map((k, idx) => `  ${idx + 1}. ${k}`).join('\n');
      return [
        `## ${String(m.number).padStart(2, '0')}. ${m.title} (${m.focusTag})`,
        `Ne İşe Yarar: ${m.whatItDoes}`,
        `Sistem Nasıl Çalışır: ${m.howSystemWorks}`,
        `Temel Kavramlar:\n${conceptLines}`,
        toolsLines,
        terminalBlock,
        `Temel İlkeler:\n${takeaways}`,
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n\n');
}

function buildDbmsContent(): string {
  const dbmsItems = TECH_CATALOG_ITEMS.filter((i) => i.category === 'dbms');
  const intro = `## 0. Veri Tabanı Temel Tanımları ve Seçim Kriterleri
- RDBMS (İlişkisel Veri Tabanı): Verileri şeması belirli satır/sütun tablolarında saklar; Primary Key / Foreign Key ile veri bütünlüğünü ve ACID işlemlerini (finans, sipariş, envanter) garanti eder (PostgreSQL, MS SQL Server, MySQL, Oracle).
- NoSQL (İlişkisel Olmayan Veri Tabanı): Esnek belge (MongoDB), anahtar-değer (Redis), geniş sütun (Cassandra) veya graf (Neo4j) modelleriyle yüksek yazma hızı, esnek şema ve yatay ölçekleme sunar.
- OLTP vs OLAP: OLTP (Online Transaction Processing) saniyede binlerce kısa INSERT/UPDATE/SELECT işlemini (canlı uygulama DB'si) yürütür; OLAP (Online Analytical Processing) milyonlarca satır üzerinden raporlama ve iş zekası analizleri (BigQuery, ClickHouse, Snowflake) yapar.
- Seçim Kuralı: Güçlü tutarlılık, karmaşık JOIN ve finansal işlemler için önce PostgreSQL veya MS SQL Server seç; oturum/önbellek/hız sınırı için yanına Redis ekle; değişken ürün katalogları veya içerik belgeleri için MongoDB değerlendir.`;

  return clampContent(
    [
      intro,
      '## 1. Veri Tabanı Yönetim Sistemleri (DBMS) — Eksiksiz Karşılaştırma',
      ...dbmsItems.map(
        (item) =>
          `### ${item.name}\n- Ne İşe Yarar: ${item.purpose}\n- Hangi Tabanlıdır (Dil / Mimari): ${item.basedOn}\n- İşletim Sistemi Desteği: ${item.osSupport}\n- Nasıl Kullanılır: ${item.howToUse}`
      ),
    ].join('\n\n')
  );
}

function buildLibrariesDevOpsContent(): string {
  const web = TECH_CATALOG_ITEMS.filter((i) => i.category === 'web');
  const ds = TECH_CATALOG_ITEMS.filter((i) => i.category === 'datascience');
  const devops = TECH_CATALOG_ITEMS.filter((i) => i.category === 'devops');

  const formatGroup = (heading: string, list: typeof TECH_CATALOG_ITEMS) =>
    [
      `## ${heading}`,
      ...list.map(
        (item) =>
          `### ${item.name}\n- Ne İşe Yarar: ${item.purpose}\n- Hangi Tabanlıdır: ${item.basedOn}\n- İşletim Sistemi Desteği: ${item.osSupport}\n- Nasıl Kullanılır: ${item.howToUse}`
      ),
    ].join('\n\n');

  return clampContent(
    [
      formatGroup('Web ve Uygulama Geliştirme Kütüphaneleri & Frameworkler', web),
      formatGroup('Veri Bilimi, Makine Öğrenmesi ve Görüntü İşleme', ds),
      formatGroup('Geliştirme Ortamları (IDE), Editörler ve DevOps Araçları', devops),
    ].join('\n\n')
  );
}

function buildAi2026Content(): string {
  const aiDefinitions = `## 0. Yapay Zeka ve LLM Mühendislik Sözlüğü
- LLM (Large Language Model): Büyük metin ve kod veri setleri üzerinde eğitilmiş, bağlamı anlayıp yeni metin, kod veya yapısal JSON üretebilen sinir ağı modelidir.
- Token ve Bağlam Penceresi (Context Window): Modelin tek seferde okuyup işleyebildiği metin parçacığı (token) kapasitesidir; uzun kod tabanları ve doküman analizinde belirleyicidir.
- RAG (Retrieval-Augmented Generation): Modeli yeniden eğitmek yerine önce şirketin kendi veritabanından/vektör indeksinden (pgvector, Qdrant) ilgili belgeleri çekip modele bağlam olarak vererek güncel ve doğrulanabilir yanıt üretme mimarisidir.
- Function Calling / Tool Use: LLM'in yalnızca metin üretmek yerine geliştiricinin tanımladığı backend fonksiyonlarını (SQL sorgusu, hava durumu API'si, sipariş durumu kontrolü) yapısal JSON parametreleriyle güvenle çağırmasıdır.
- Embedding (Vektör Gömme): Metni anlamsal yakınlığı ölçülebilir sayısal vektörlere dönüştürür; kelime eşleşmesi yerine anlam tabanlı (semantic) arama yapmayı sağlar.
- Prompt Injection Güvenliği: Kullanıcı girdisinin sistem talimatlarını geçersiz kılmaya çalışmasıdır; üretimde sistem talimatı ile kullanıcı girdisi ayrılır, modelin araç çağrıları en az yetki ilkesiyle sınırlandırılır.`;

  return clampContent(
    [
      aiDefinitions,
      '## 1. Genel Amaçlı Büyük Dil Modelleri (2026 Güncel Sürümler)',
      ...AI_LLM_MODELS.map(
        (m) =>
          `### ${m.platform} — ${m.latestVersions}\n- Odak Alanı: ${m.focusTag}\n- Hangi Amaçla Kullanılır: ${m.purpose}\n- Nasıl Kullanılır & Platform: ${m.howToUse}`
      ),
      '## 2. Yazılım Geliştirme İçin Özel Yapay Zeka Araçları & Ajanları',
      ...AI_CODING_TOOLS.map(
        (t) =>
          `### ${t.name}\n- Ne İşe Yarar: ${t.purpose}\n- Hangi Tabanlıdır: ${t.basedOn}\n- İşletim Sistemi: ${t.osSupport}\n- Nasıl Kullanılır: ${t.howToUse}`
      ),
    ].join('\n\n')
  );
}

function buildCloudDeployAndGitContent(): string {
  return clampContent(`## 0. Bulut Hizmet Modelleri (IaaS, PaaS, BaaS, Serverless Tanımları)
- IaaS (Infrastructure as a Service): Ham sanal sunucu, disk ve ağ altyapısını kiralarsın; işletim sistemi ve güvenliği sen yönetirsin (AWS EC2, Azure VM, Hetzner).
- PaaS (Platform as a Service): Kodunu veya Dockerfile'ını gönderirsin; sunucu yaması, SSL ve otomatik ölçeklemeyi platform üstlenir (Render, Railway, Vercel, Azure App Service).
- BaaS (Backend-as-a-Service): Kimlik doğrulama, veritabanı, dosya depolama ve anlık senkronizasyon hazır API olarak sunulur (Firebase, Supabase, Appwrite).
- Serverless (Sunucusuz): Kod yalnızca istek geldiğinde çalışır, boşta dururken ücret yazmaz (AWS Lambda, Cloudflare Workers, Neon DB); ani soğuk başlangıç (cold start) gecikmesine dikkat edilir.
- Ortam Değişkenleri (.env ve Secrets): API anahtarları, veritabanı şifreleri ve JWT sırları asla Git deposuna yazılmaz; geliştirme (.env.local) ve üretim ortam değişkenleri tamamen ayrı tutulur.

## 1. BaaS (Backend-as-a-Service) Platformları
- Firebase | Taban: NoSQL (Firestore) | Öne Çıkan: Google ekosistemi, güçlü mobil SDK'lar, çevrimdışı (offline) senkronizasyon, anlık bildirim | İdeal: Mobil uygulamalar (Android/iOS/Flutter) ve hızlı prototipler.
- Supabase | Taban: PostgreSQL (SQL) | Öne Çıkan: Açık kaynak, satır bazlı güvenlik (RLS), otomatik REST/GraphQL API | İdeal: İlişkisel veri gerektiren modern web uygulamaları ve SaaS projeleri.
- Appwrite | Taban: Belge / SQL destekli | Öne Çıkan: Tamamen açık kaynak, tek Docker komutuyla kendi sunucuna (self-host) kurulum | İdeal: Veri gizliliğine önem veren self-host projeler.
- Convex | Taban: Reaktif Belge Tabanlı | Öne Çıkan: TypeScript odaklı, veri değiştiğinde tüm ekranları otomatik anlık güncelleme | İdeal: Canlı sohbet, ortak çalışma araçları ve anlık paneller.
- PocketBase | Taban: SQLite | Öne Çıkan: Tek çalıştırılabilir dosya (binary) içinde tam arka uç ve yönetim paneli | İdeal: Küçük/orta ölçekli bireysel projeler ve düşük maliyetli kurulumlar.
- Nhost | Taban: PostgreSQL (GraphQL) | Öne Çıkan: Hasura ile otomatik GraphQL API ve hazır kimlik doğrulama | İdeal: GraphQL mimarisiyle çalışan ekipler.
- AWS Amplify | Taban: DynamoDB / AWS | Öne Çıkan: Cognito, Lambda, S3 altyapısını basitleştirilmiş arayüzle sunma | İdeal: Kurumsal AWS ekosistemine bağlı projeler.

## 2. Hosting ve PaaS (Yayına Alma) Platformları
- Vercel | Ne İşe Yarar: Frontend ve Full-Stack (özellikle Next.js) yayına alma | Öne Çıkan: GitHub push sonrası otomatik önizleme linki, çok hızlı Edge ağı.
- Netlify | Ne İşe Yarar: Statik siteler, Jamstack ve sunucusuz fonksiyonlar | Öne Çıkan: Form yönetimi, kolay eklentiler, cömert ücretsiz kota.
- Cloudflare Pages / Workers | Ne İşe Yarar: Küresel Edge ağında site ve API barındırma | Öne Çıkan: Sınırsız bant genişliği, yerleşik DDoS koruması, çok düşük gecikme.
- Render | Ne İşe Yarar: Web siteleri, Backend API'ler (C#, Node, Python) ve Docker konteynerleri | Öne Çıkan: Heroku'nun güçlü modern alternatifi; frontend ve backend tek panelde.
- Railway | Ne İşe Yarar: Backend servisleri, Docker ve veri tabanlarını hızla ayağa kaldırma | Öne Çıkan: Görsel proje haritası (Canvas), saniyeler içinde PostgreSQL/Redis/MySQL kurulumu.
- Fly.io | Ne İşe Yarar: Docker konteynerlerini kullanıcıya en yakın sunucuda çalıştırma | Öne Çıkan: Küresel yüksek performanslı backend uygulamaları.
- GitHub Pages | Ne İşe Yarar: Statik web siteleri (HTML, CSS, JS, React) | Öne Çıkan: Tamamen ücretsiz, doğrudan GitHub deposundan yayın.

## 3. Sunucusuz (Serverless) Veri Tabanı Platformları
- Neon: Sunucusuz PostgreSQL; kullanılmadığında uyku moduna geçer, Git gibi şema dalı (branch) açmaya izin verir.
- MongoDB Atlas: MongoDB'nin resmi bulut platformu; NoSQL projeler için ücretsiz başlangıç katmanı.
- Upstash: Sunucusuz Redis ve Kafka; önbellekleme (cache) ve hız sınırlandırma (rate limit).
- Turso: SQLite tabanlı, dünya geneline dağıtılmış çok hızlı sunucusuz veri tabanı.
- PlanetScale: Yüksek ölçekli MySQL barındırma ve güvenli şema dalı (branching) yönetimi.

## 4. Büyük Bulut Sağlayıcıları (Kurumsal IaaS)
- Microsoft Azure: C# (.NET) ve MS SQL Server projeleri için en doğal ve entegre kurumsal bulut.
- Amazon Web Services (AWS): EC2, S3, RDS, Lambda ile dünyanın en büyük bulut ekosistemi.
- Google Cloud Platform (GCP): Yapay zeka, büyük veri (BigQuery) ve Kubernetes odaklı altyapı.
- DigitalOcean / Hetzner: Sade arayüzlü ve öngörülebilir fiyatlı sanal sunucu (VPS) sağlayıcıları.

## 5. Adım Adım Bağlantı ve Yayına Alma (Deploy) Rehberleri

### A) GitHub → Vercel Ücretsiz Yayına Alma (5 Adım)
1. GitHub deposunu kontrol et: Statik sitede index.html, React/Next.js projesinde package.json kök klasörde olmalı.
2. vercel.com → Sign Up → Hobby (ücretsiz) → Continue with GitHub.
3. Dashboard → Add New > Project → İlgili repoda Import butonuna tıkla.
4. Framework Preset otomatik algılanır. .env içindeki gizli anahtarları Environment Variables sekmesine ekle.
5. Deploy butonuna tıkla → proje-adin.vercel.app HTTPS canlı adresini al.
- Otomatik CI/CD: main dalına her git push yaptığında Vercel siteyi otomatik günceller.
- 404 Çözümü: Alt klasördeyse Root Directory ayarını seç; saf HTML projesinde ana dosya tam olarak index.html olmalı.

### B) Supabase Bağlantısı (Web + C# .NET)
1. supabase.com → New Project → Veri tabanı şifresi belirle ve bölge seç.
2. Project Settings > API bölümünden Project URL ve anon public key kopyala.
3. Web (React/Vite): npm install @supabase/supabase-js → .env dosyasına VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY ekle → createClient() ile bağlan.
4. C# (.NET): Project Settings > Database > Connection String al, appsettings.json içine yaz; Npgsql.EntityFrameworkCore.PostgreSQL NuGet paketini kur.
5. Güvenlik (RLS): Authentication > Policies üzerinden Row Level Security politikalarını tanımla; yoksa boş veri döner.

### C) Firebase Bağlantısı (SDK + Hosting)
1. console.firebase.google.com → Add Project → Web (</>) uygulaması ekle.
2. npm install firebase → firebaseConfig ile initializeApp() ve getFirestore(app) başlat.
3. Hosting CLI (opsiyonel): npm install -g firebase-tools → firebase login → firebase init hosting (dist/build klasörü) → firebase deploy.

### D) Render Bağlantısı (Backend API: C#, Node.js, Python)
1. render.com → GitHub ile giriş → New + > Web Service → Repo seç.
2. Node.js/Python otomatik algılanır (Build: npm install, Start: node index.js). C# (.NET) için kök dizine Dockerfile ekleyip Language olarak Docker seç.
3. Environment Variables sekmesine ConnectionStrings__DefaultConnection ve API anahtarlarını ekle.
4. Free planı seçip Create Web Service tıkla (15 dk hareketsizlikte uykuya geçer, ilk istekte 30-50 sn'de uyanır).

### E) Netlify Bağlantısı (Frontend & Statik)
1. netlify.com → Add new site > Import an existing project > GitHub.
2. Saf HTML/CSS/JS için Build boş, Publish directory: . (nokta). Vite/React için Build: npm run build, Publish: dist.
3. SPA 404 çözümü: public klasörüne _redirects dosyası ekle ve içine /* /index.html 200 yaz.
4. Alternatif: Sites sekmesine proje klasörünü sürükle-bırak yaparak 10 saniyede yayına al.

### F) Railway Bağlantısı (Backend + Veri Tabanı Tek Panelde)
1. railway.app → New Project > Deploy from GitHub repo.
2. Canvas üzerinde + Create > Database > PostgreSQL (veya MySQL/MongoDB/Redis) ekle.
3. Backend servisi > Variables > Add Reference ile DATABASE_URL değişkenini tek tıkla bağla.
4. Settings > Networking > Generate Domain ile canlı API adresini oluştur.

## 6. Git ve GitHub Sürüm Kontrol Rehberi
- Git Nedir?: Bilgisayarında yerel olarak çalışan, dosyalarının her değişikliğini tarihçeli (commit) biçimde kaydeden dağıtık sürüm kontrol sistemidir (C tabanlıdır).
- GitHub Nedir?: Git depolarını (repository) bulutta barındıran, ekip çalışması, Pull Request (PR), Issue takibi ve CI/CD (GitHub Actions) sunan web platformudur.
- 3 Temel Çalışma Alanı:
  1. Working Directory (Çalışma Klasörü): Kodu düzenlediğin aktif klasör.
  2. Staging Area (Hazırlık Alanı / Index): git add ile bir sonraki commit için seçtiğin değişiklikler.
  3. Local & Remote Repository: git commit ile yerel geçmişe, git push ile GitHub uzak deposuna yazılan kalıcı sürümler.
- Temel Git Komutları (Günlük İş Akışı):
  git init                        # Klasörde yeni Git deposu başlatır
  git status                      # Değişen ve hazırlanan dosyaları gösterir
  git add .                       # Tüm değişiklikleri Staging Area'ya ekler
  git commit -m "Özellik eklendi" # Anlamlı mesajla sürüm kaydı oluşturur
  git branch -M main              # Ana dalı main olarak adlandırır
  git remote add origin <URL>     # Yerel depoyu GitHub deposuna bağlar
  git push -u origin main         # Commit'leri GitHub'a gönderir
  git pull origin main            # Ekibin yeni değişikliklerini çeker
  git clone <URL>                 # Mevcut GitHub projesini bilgisayara indirir
  git switch -c feature/login     # Yeni özellik dalı (branch) açıp geçer
  git merge feature/login         # Özellik dalını ana dala birleştirir
  git log --oneline               # Kısa commit geçmişini listeler
  git stash                       # Yarım kalan değişiklikleri geçici rafa kaldırır
- Altın Kurallar: .env, node_modules, bin/obj gibi gizli veya derleme dosyalarını mutlaka .gitignore içine yaz; büyük özellikleri ayrı branch'te geliştirip Pull Request ile inceleyerek birleştir.`);
}

function buildDotNetGlobalExceptionContent(): string {
  const archIntro = `## 0. ASP.NET Core Temel Mimari Tanımları
- Middleware Pipeline (Ara Katman Hattı): Sunucuya gelen her HTTP isteği sırayla kayıtlı ara katmanlardan (ExceptionHandler -> HTTPS -> CORS -> Authentication -> Authorization -> Endpoint) geçer ve yanıt dönüşte ters sırayla çıkar. Sıralama hayati önem taşır.
- DTO (Data Transfer Object): İstemciden alınan veya istemciye gönderilen veriyi taşıyan sade sözleşme nesnesidir; veritabanı Entity sınıfının doğrudan dışarı açılmasını (over-posting ve veri sızıntısı) engeller.
- Dependency Injection (DI): Sınıfların kendi bağımlılıklarını new ile oluşturması yerine IoC konteynerinden (AddScoped / AddSingleton / AddTransient) kurucu metot aracılığıyla almasıdır.
- GlobalExceptionHandler: Tüm kontrolsüz istisnaları tek merkezde yakalayıp Serilog ile TraceId eşliğinde kaydeden ve istemciye teknik detay sızdırmayan standart ProblemDetails JSON yanıtı dönen yapıdır.`;

  const ormSection = [
    archIntro,
    '## 1. MS SQL Server Odaklı .NET ORM & Sürücü Kütüphaneleri',
    ...DOTNET_ORM_TOOLS.map(
      (o) => `- ${o.name} (${o.basedOn}): ${o.role} | Kullanım: ${o.howToUse}`
    ),
    `Hibrit İpucu: ${DOTNET_HYBRID_TIP}`,
  ].join('\n');

  const helperSection = [
    '## 2. Mimari, Doğrulama, Loglama ve Yardımcı NuGet Paketleri',
    ...DOTNET_HELPER_PACKAGES.map(
      (p) => `- ${p.name}: ${p.role} | Kullanım: ${p.howToUse}`
    ),
  ].join('\n');

  const aiSection = [
    '## 3. .NET Yapay Zeka Kütüphaneleri & IDE Eklentileri',
    ...DOTNET_AI_LIBRARIES.map(
      (a) => `- ${a.name}: ${a.role} | Kullanım: ${a.howToUse}`
    ),
    ...DOTNET_IDE_PLUGINS.map(
      (i) => `- ${i.name}: ${i.role} | Kullanım: ${i.howToUse}`
    ),
  ].join('\n');

  const walkthroughSection = [
    '## 4. 7 Adımlı ASP.NET Core Web API: AutoMapper, FluentValidation, Serilog & GlobalExceptionHandler',
    ...ASPNET_API_WALKTHROUGH.map(
      (step) =>
        `### Adım ${step.stepNumber}: ${step.title} (${step.fileName})\n${step.explanation}\n\n${step.code}`
    ),
    '### Örnek 400 Doğrulama Hatası JSON Yanıtı',
    ASPNET_SAMPLE_ERROR_JSON,
    '### Örnek 500 GlobalExceptionHandler Tutarlı JSON Yanıtı',
    ASPNET_GLOBAL_EXCEPTION_JSON,
    '### Örnek Serilog Yapısal Log Çıktısı',
    ASPNET_SERILOG_SAMPLE,
  ].join('\n\n');

  const winFormsSection = `## 5. Görsel Programlama: C# Windows Forms (WinForms), ADO.NET & DataGridView CRUD

### A) Gelişmiş Windows Forms (WinForms) Bileşenleri ve Çoklu Form (MDI)
- Menü ve Çubuk Kontrolleri: MenuStrip (üst menü), ContextMenuStrip (sağ tık menüsü), ToolStrip (araç çubuğu), StatusStrip (alt durum çubuğu).
- Düzen ve Girdi Kontrolleri: TabControl (sekmeli arayüz), Panel / GroupBox, MaskedTextBox (telefon/TC maskeli giriş), DateTimePicker, PictureBox, ProgressBar, Timer (zamanlayıcı Tick olayı), ListView, TreeView, ErrorProvider (form içi görsel hata uyarısı).
- Hazır Diyalog Pencereleri: OpenFileDialog (dosya aç), SaveFileDialog (dosya kaydet), ColorDialog, FontDialog; her biri ShowDialog() == DialogResult.OK kontrolüyle kullanılır.
- Çoklu Formlar ve MDI: frm.Show() bağımsız pencere açar; frm.ShowDialog() modal (kapanmadan arkaya geçilemeyen) pencere açar. Ana formda IsMdiContainer = true, alt formda child.MdiParent = this ayarlanarak tek ana çerçeve içinde çoklu pencere yönetilir. Formlar arası veri aktarımı kurucu metot (constructor) veya public property üzerinden yapılır.

### B) Dosya ve Klasör İşlemleri (System.IO)
- File.ReadAllText / File.WriteAllText ile hızlı metin okuma-yazma; büyük veya satır bazlı dosyalarda StreamReader ve StreamWriter sınıfları using bloğu içinde kullanılır.
- Directory.Exists / Directory.CreateDirectory ile klasör varlığı kontrol edilir ve OpenFileDialog.FileName ile seçilen yol okunur.

### C) ADO.NET Mimarisi: Bağlantılı (Connected) vs Bağlantısız (Disconnected)
- Bağlantılı Mimari (SqlConnection + SqlCommand + SqlDataReader): Veritabanına aktif bağlantı açıkken satır satır, ileri yönlü ve çok hızlı okuma (ExecuteReader), tek değer döndürme (ExecuteScalar — ör. COUNT/SUM) ve ekleme/güncelleme/silme (ExecuteNonQuery) yapar.
- Bağlantısız Mimari (SqlDataAdapter + DataSet / DataTable): Veriyi tek seferde RAM'deki DataTable/DataSet nesnesine doldurur (adapter.Fill(dt)), bağlantıyı serbest bırakır ve doğrudan DataGridView.DataSource = dt şeklinde bağlanır.

### D) DataGridView ile Güvenli Parametreli CRUD & Arama Örneği (C# + MS SQL Server)
using System.Data;
using Microsoft.Data.SqlClient;

public partial class OgrenciForm : Form
{
    private readonly string _connStr =
        "Server=.;Database=OkulDB;Trusted_Connection=True;TrustServerCertificate=True;";

    // 1. LİSTELEME & ARAMA (DataTable -> DataGridView)
    private void Listele(string arama = "")
    {
        using var conn = new SqlConnection(_connStr);
        using var da = new SqlDataAdapter(
            "SELECT Id, AdSoyad, Bolum, NotOrtalamasi FROM Ogrenciler WHERE AdSoyad LIKE @Ara ORDER BY Id DESC",
            conn);
        da.SelectCommand.Parameters.AddWithValue("@Ara", $"%{arama}%");
        var dt = new DataTable();
        da.Fill(dt);
        dgvOgrenciler.DataSource = dt;
    }

    // 2. EKLEME (INSERT — SQL Injection'a karşı parametreli sorgu)
    private void btnEkle_Click(object sender, EventArgs e)
    {
        using var conn = new SqlConnection(_connStr);
        using var cmd = new SqlCommand(
            "INSERT INTO Ogrenciler (AdSoyad, Bolum, NotOrtalamasi) VALUES (@Ad, @Bolum, @Ort)",
            conn);
        cmd.Parameters.AddWithValue("@Ad", txtAd.Text.Trim());
        cmd.Parameters.AddWithValue("@Bolum", cmbBolum.Text);
        cmd.Parameters.AddWithValue("@Ort", Convert.ToDecimal(txtOrt.Text));
        conn.Open();
        cmd.ExecuteNonQuery();
        Listele();
    }

    // 3. GÜNCELLEME (UPDATE) ve SİLME (DELETE)
    private void btnGuncelle_Click(object sender, EventArgs e)
    {
        using var conn = new SqlConnection(_connStr);
        using var cmd = new SqlCommand(
            "UPDATE Ogrenciler SET AdSoyad=@Ad, Bolum=@Bolum, NotOrtalamasi=@Ort WHERE Id=@Id",
            conn);
        cmd.Parameters.AddWithValue("@Id", Convert.ToInt32(txtId.Text));
        cmd.Parameters.AddWithValue("@Ad", txtAd.Text.Trim());
        cmd.Parameters.AddWithValue("@Bolum", cmbBolum.Text);
        cmd.Parameters.AddWithValue("@Ort", Convert.ToDecimal(txtOrt.Text));
        conn.Open();
        cmd.ExecuteNonQuery();
        Listele();
    }

    // 4. DataGridView Satır Seçimi (CellClick)
    private void dgvOgrenciler_CellClick(object sender, DataGridViewCellEventArgs e)
    {
        if (e.RowIndex < 0) return;
        var row = dgvOgrenciler.Rows[e.RowIndex];
        txtId.Text = row.Cells["Id"].Value?.ToString() ?? "";
        txtAd.Text = row.Cells["AdSoyad"].Value?.ToString() ?? "";
        cmbBolum.Text = row.Cells["Bolum"].Value?.ToString() ?? "";
        txtOrt.Text = row.Cells["NotOrtalamasi"].Value?.ToString() ?? "";
    }
}
- Güvenlik & Kalite Kuralı: SQL sorgularında asla string birleştirme ("...WHERE Ad='" + txtAd.Text + "'") yapma; her zaman @Parametre kullan. Bağlantıları mutlaka using bloğu içine al ve kullanıcıya ham istisna yerine MessageBox ile anlaşılır mesaj göster.`;

  return clampContent(
    [ormSection, helperSection, aiSection, walkthroughSection, winFormsSection].join('\n\n'),
    46000
  );
}

function buildMebCyberContent(): string {
  return clampContent(formatCyberModules(MEB_CYBER_11_MODULES));
}

function buildFinTechContent(): string {
  const fintechModules = CYBER_LAW_DEFENSE_MODULES.filter((m) =>
    m.id.startsWith('cld-01') || m.id.startsWith('cld-02') || m.id.startsWith('cld-03')
  );
  return clampContent(formatCyberModules(fintechModules));
}

function buildCyberLawContent(): string {
  const lawModules = CYBER_LAW_DEFENSE_MODULES.filter((m) =>
    m.id.startsWith('cld-04') || m.id.startsWith('cld-05') || m.id.startsWith('cld-06')
  );
  return clampContent(formatCyberModules(lawModules));
}

function buildBgdDefenseContent(): string {
  const defenseModules = CYBER_LAW_DEFENSE_MODULES.filter((m) =>
    m.id.startsWith('cld-07') || m.id.startsWith('cld-08') || m.id.startsWith('cld-09')
  );
  const coreToolsModule = CYBER_SECURITY_MODULES.filter((m) => m.tools && m.tools.length > 0);
  return clampContent(
    [
      formatCyberModules(defenseModules),
      coreToolsModule.length > 0
        ? `## Temel Savunma Araçları & Altyapı Özeti\n\n${formatCyberModules(coreToolsModule)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n')
  );
}

function buildVtysYoutubeContent(): string {
  const sqlChapters = LESSON_CHAPTERS.filter((ch) => ch.languageId === 'sql');
  return clampContent(
    [
      '## 1. Veri Tabanı Yönetim Sistemleri (VTYS / SQL) Kapsamlı Rehber',
      ...sqlChapters.map((ch) => {
        const takeaways = ch.keyTakeaways.map((t, i) => `  ${i + 1}. ${t}`).join('\n');
        return [
          `### Bölüm ${ch.chapterNumber}: ${ch.title}`,
          `Alt Başlık: ${ch.subtitle}`,
          `Açıklama: ${ch.paragraphs.join(' ')}`,
          `Önemli Noktalar:\n${takeaways}`,
          `SQL / Örnek Kod:\n${ch.codeExample}`,
        ].join('\n');
      }),
    ].join('\n\n')
  );
}

function buildLanguagesAndSeContent(): string {
  const langSummaries = LANGUAGE_ORDER.map((lid) => {
    const lang = LANGUAGES[lid];
    const chapters = LESSON_CHAPTERS.filter((c) => c.languageId === lid);
    const chapterTitles = chapters.map((c) => `${c.chapterNumber}. ${c.title}`).join(' · ');
    return `- ${lang.name} (${lang.paradigm}): ${lang.summary} | Müfredat Bölümleri (${chapters.length}): ${chapterTitles}`;
  }).join('\n');

  const seSummaries = SE_CHAPTERS.map((ch) => {
    const topicList = ch.topics.map((t) => t.title).join(', ');
    return `- ${ch.title}: ${ch.overview} | Alt Başlıklar: ${topicList}`;
  }).join('\n');

  const phpCompleteSection = `## 4. PHP Tam Konu Anlatımı: Sözdizimi, Diziler, Form Güvenliği, Oturumlar ve PDO
### A) PHP Çalışma Mantığı, Değişkenler ve Veri Tipleri
- Sunucu Tarafı Yürütme: PHP kodları <?php ... ?> etiketleri içinde sunucuda çalıştırılır ve tarayıcıya yalnızca üretilen HTML/JSON çıktısı gönderilir.
- Değişkenler: $ işaretiyle başlar ($ad = "Elif"; $yas = 20;), dinamik tiplidir; var_dump($degisken) hem tipi hem değeri gösterir. Sabitler define("SITE_ADI", "KodAtölyesi"); veya const ile tanımlanır.
- Veri Tipleri & Operatörler: string, int, float, bool, array, object, null. Metin birleştirme nokta (.) operatörüyle yapılır; sıkı karşılaştırma için === (değer ve tip eşitliği) tercih edilir.

### B) Koşul Yapıları, Döngüler ve Diziler
- Koşullar: if / elseif / else, switch-case, PHP 8 match() ifadesi ve null birleştirme operatörü ($kullanici = $_POST['ad'] ?? 'Misafir').
- Döngüler: for, while, do-while ve diziler için en yaygın foreach ($liste as $anahtar => $deger) döngüsü.
- Diziler: İndeksli diziler ($diller = ["C#", "PHP", "SQL"];), ilişkisel diziler ($ogrenci = ["ad" => "Zeynep", "not" => 95];) ve çok boyutlu diziler. Sık kullanılan fonksiyonlar: count(), array_push(), in_array(), array_merge(), array_filter(), array_map(), sort().

### C) Fonksiyonlar, Form İşleme (GET/POST) ve Oturum Yönetimi
- Fonksiyonlar: Tip bildirimli modern yazım: function kdvHesapla(float $tutar, float $oran = 0.20): float { return $tutar * (1 + $oran); }.
- Form Verileri: $_GET URL parametrelerinden veri okur (arama/filtreleme), $_POST gövdeden veri taşır (giriş, kayıt, parola). XSS saldırılarını önlemek için kullanıcı girdisi ekrana basılırken daima htmlspecialchars($metin, ENT_QUOTES, 'UTF-8') kullanılır.
- Oturum & Çerez: session_start() ile sunucu taraflı $_SESSION['user_id'] oturumu tutulur; setcookie() ile HttpOnly ve Secure bayraklı çerezler yönetilir.

### D) PDO ile Güvenli Parametreli Veritabanı (CRUD)
  <?php
  $pdo = new PDO("mysql:host=localhost;dbname=okul;charset=utf8mb4", $user, $pass, [
      PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
      PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);

  // Güvenli ekleme (Prepared Statement — SQL Injection koruması)
  $stmt = $pdo->prepare("INSERT INTO ogrenciler (ad_soyad, bolum) VALUES (:ad, :bolum)");
  $stmt->execute([':ad' => $ad, ':bolum' => $bolum]);

  // Güvenli listeleme
  $liste = $pdo->query("SELECT id, ad_soyad, bolum FROM ogrenciler ORDER BY id DESC")->fetchAll();
  ?>
- Modüler Dosya Dahil Etme & Ortam: Ortak üst menü/veritabanı dosyaları include / require / require_once ile projeye dahil edilir (require dosya yoksa kritik hata verip durdurur). Yerel geliştirmede XAMPP, Laragon veya yerleşik php -S localhost:8000 sunucusu kullanılır.
- Güvenli Parola, JSON, Tarih ve Dosya Yükleme: Parolalar asla düz metin saklanmaz; password_hash($sifre, PASSWORD_DEFAULT) ile özetlenip password_verify() ile doğrulanır. API verileri json_encode() / json_decode($json, true) ile işlenir; tarih biçimlendirme date('d.m.Y H:i') ile, dosya yükleme ise $_FILES ve move_uploaded_file() (uzantı + MIME + boyut doğrulamasıyla) yapılır.
- Nesne Yönelimli PHP (OOP): class, public/private/protected erişim belirleyicileri, __construct() kurucu metodu, miras alma (extends), arayüzler (interface) ve Composer/PSR-4 otomatik yükleme (autoloading) ile temiz proje mimarisi kurulur.`;

  return clampContent(
    [
      '## 2. 8 Programlama Dili Karşılaştırmalı Müfredat Haritası',
      langSummaries,
      '## 3. Yazılım Mühendisliği Bölümleri (SDLC, Mimari, SOLID, Test, DevOps)',
      seSummaries,
      phpCompleteSection,
      '## 5. Siber Güvenlik Temel Altyapı Modülleri',
      CYBER_SECURITY_MODULES.map(
        (m) => `- Modül ${m.number}: ${m.title} — ${m.whatItDoes}`
      ).join('\n'),
    ].join('\n\n')
  );
}

function buildDbmsAndLibrariesContent(): string {
  return clampContent(`${buildDbmsContent()}\n\n${buildLibrariesDevOpsContent()}`, 46000);
}

function buildCagProgramlamaTemelleriContent(): string {
  return clampContent(`## 1. Problem Çözme Süreci, Algoritma ve Akış Diyagramları
- Problem Çözme 5 Adımı: Problemi tanımlama → Girdi/Çıktı analizi → Algoritma tasarlama → Akış diyagramı veya sözde kod (pseudocode) yazma → Kodlama, test ve hata ayıklama.
- Algoritma Özellikleri: Sonlu adımlardan oluşmalı, her adım açık ve belirsizliğe yer bırakmayacak kadar kesin olmalı, sıfır veya daha fazla girdi alıp en az bir çıktı üretmeli ve etkin (verimli) olmalıdır.
- Temel Akış Diyagramı (Flowchart) Sembolleri:
  - Elips (Oval): Başla / Bitir (Start / Stop)
  - Paralelkenar: Kullanıcıdan Veri Girişi / Ekrana Çıktı (Input / Output)
  - Dikdörtgen: Aritmetik işlem ve atama (Process)
  - Baklava Dilimi (Eşkenar Dörtgen): Karar / Koşul dallanması (Evet / Hayır)
  - Altıgen / Döngü Sembolü: Sayaçlı tekrar (for / while döngü akışı)
  - Oklar: Programın yürütme akış yönü

## 2. Sayı Sistemleri ve Bilgisayarda Veri Temsili
- İkilik (Binary — Taban 2): 0 ve 1 bitlerinden oluşur; bilgisayar donanımının (transistör açık/kapalı) temel dilidir. 8 bit = 1 Byte.
- Sekizlik (Octal — Taban 8): 0–7 rakamları; her sekizlik basamak 3 bit ile ifade edilir.
- Onluk (Decimal — Taban 10): Günlük hayatta kullandığımız 0–9 sistemi.
- Onaltılık (Hexadecimal — Taban 16): 0–9 ve A–F (10–15); bellek adresleri ve renk kodlarında (#9D174D) kullanılır, her basamak 4 bit (1 nibble) tutar.
- Taban Dönüşümü: Onluktan ikiliğe çevirmek için sayı sürekli 2'ye bölünür ve kalanlar sondan başa yazılır. İkilikten onluğa çevirmek için her bit 2^n basamak değeriyle çarpılıp toplanır.

## 3. Programlama Dilleri, Derleyici (Compiler) ve Yorumlayıcı (Interpreter)
- Düşük Seviyeli Diller: Makine Dili (0-1) ve Assembly (MOV, ADD gibi sembolik komutlar); donanıma çok yakın ve hızlıdır ancak taşınabilirliği düşüktür.
- Yüksek Seviyeli Diller: C, C++, C#, Java, Python, JavaScript; insan diline yakın, okunabilir ve taşınabilirdir.
- Derleyici (Compiler — C, C++, Go): Tüm kaynak kodu baştan sona makine koduna (.exe / binary) çevirir; çalışma zamanı çok hızlıdır.
- Yorumlayıcı (Interpreter — Python, JS): Kodu satır satır okuyup anında çalıştırır; hızlı geliştirme ve hata ayıklama sağlar.
- Hibrit / Ara Dil (C# CLR, Java JVM): Kaynak kod önce ara koda (IL / Bytecode) derlenir, ardından çalışma zamanı motorunda JIT (Just-In-Time) ile makine koduna çevrilir.

## 4. Değişkenler, Sabitler, Veri Tipleri, Giriş/Çıkış ve Tür Dönüşümleri
- Değişken: Program çalışırken değeri değişebilen adlandırılmış bellek bölgesidir. Sabit (const / final) ise tanımlandıktan sonra değiştirilemez.
- Temel Veri Tipleri: Tam sayılar (byte, short, int, long), ondalıklı sayılar (float, double, decimal), tek karakter (char), metin (string) ve mantıksal değer (bool: true/false).
- İsimlendirme Kuralları: Rakamla başlayamaz, boşluk ve özel karakter içeremez (alt çizgi _ hariç), dilin anahtar kelimeleri (if, while, class) kullanılamaz, büyük/küçük harf duyarlılığına (case-sensitivity) dikkat edilir.
- Giriş/Çıkış ve Tür Dönüşümü: Python'da input() ve C#'ta Console.ReadLine() daima metin (string) döner; sayısal işlem için int(), float(), Convert.ToInt32(), int.Parse() veya güvenli int.TryParse() kullanılır. Bilinçsiz (Implicit) dönüşüm küçük tipten büyüğe (int → double), bilinçli (Explicit/Cast) dönüşüm büyükten küçüğe ((int)3.9 → 3) veri kaybı riskiyle yapılır.

## 5. Operatörler ve İşlem Önceliği
- Aritmetik Operatörler: +, -, *, /, // (tam bölme), % (mod / kalan), ** (üs alma), ++ (artırma), -- (azaltma).
- İlişkisel (Karşılaştırma) Operatörler: ==, !=, <, >, <=, >=
- Mantıksal Operatörler: && / and (VE — her iki koşul doğruysa true), || / or (VEYA — en az biri doğruysa true), ! / not (DEĞİL — tersler).
- İşlem Önceliği Sırası: Parantezler () → Tekli operatörler (!, ++, --) → Üs/Çarpma/Bölme/Mod (*, /, %) → Toplama/Çıkarma (+, -) → İlişkisel (<, >, ==) → Mantıksal VE → Mantıksal VEYA → Atama (=, +=, -=).

## 6. Kontrol Yapıları: Karar ve Döngü Mekanizmaları
- Karar Yapıları: Tek yönlü (if), çift yönlü (if-else), çoklu dal (if - elif/else if - else), üçlü operatör (koşul ? doğru : yanlış) ve sabit değer eşleşmesi için switch-case / match yapısı.
- Döngü Yapıları:
  - for döngüsü: Tekrar sayısı önceden bilindiğinde (başlangıç; koşul; artış veya range(başlangıç, bitiş, adım)) idealdir.
  - foreach döngüsü: Dizi, liste ve koleksiyon elemanlarını indeks hatası olmadan sırayla gezer.
  - while döngüsü: Koşul doğru olduğu sürece çalışır; koşul başta yanlışsa hiç çalışmaz (0 veya daha fazla kez).
  - do-while döngüsü: Gövde önce en az 1 kez çalışır, koşul döngü sonunda denetlenir (menü ve doğrulama girişleri için idealdir).
  - Akış Kontrolü: break döngüyü tamamen sonlandırır; continue yalnızca o turu atlayıp sonraki adıma geçer.

## 7. Veri Yapıları: Diziler, Listeler, Sözlükler, Matrisler ve Fonksiyonlar
- Tek Boyutlu Dizi ve Listeler: Aynı veya ilişkili verileri sıralı bellekte saklar; indeksleme 0'dan başlar (dizi[0] ... dizi[n-1]). Listelerde append(), insert(), remove(), pop(), sort(), reverse() ve dilimleme (slicing: liste[1:4]) sık kullanılır.
- Sözlük (Dictionary / Map) ve Demet (Tuple): Sözlükler veriyi anahtar-değer çiftleri ({"ad": "Ada", "puan": 98}) biçiminde O(1) hızla eşler; demetler (tuple) sonradan değiştirilemeyen (immutable) sabit gruplardır.
- İki Boyutlu Dizi (Matris): Satır ve sütun yapısıyla tablo/ızgara verileri saklar (matris[satir, sutun]); iç içe iki for döngüsüyle gezilir.
- Hazır Metin (String) ve Matematik (Math) Fonksiyonları: Length/len(), upper/ToUpper(), lower/ToLower(), Substring(), strip/Trim(), split/Split(), replace/Replace(), contains/in ve sqrt(), pow(), abs(), round(), max()/min().
- Modüler Programlama ve Fonksiyonlar: Büyük bir problemi küçük, yeniden kullanılabilir ve test edilebilir alt programlara böler. Değer döndürmeyen (void / varsayılan None) veya değer döndüren (return) olarak yazılır; varsayılan parametre ve aşırı yükleme (Overloading) desteklenir.
- Parametre Aktarımı: Değer ile aktarım (Call by Value — kopya gider, orijinal değişmez) ve Referans ile aktarım (Call by Reference / ref-out — bellek adresi gider, orijinal değişken güncellenir).
- Özyineleme (Recursion): Bir fonksiyonun taban koşula (base case) ulaşana kadar kendisini çağırmasıdır (faktöriyel, Fibonacci, ağaç gezintisi).

## 8. Dosya İşlemleri, İstisna (Hata) Yönetimi ve Hata Ayıklama (Debugging)
- Temel Dosya İşlemleri: Program kapandığında verileri kalıcı saklamak için okuma ("r"), yazma ("w") ve ekleme ("a") kipleri kullanılır (Python: with open("veri.txt", "a", encoding="utf-8") as f:; C#: File.WriteAllText / StreamReader / StreamWriter; C: fopen / fprintf / fclose).
- Sözdizimi Hatası (Syntax Error): Dil kurallarına aykırı yazım (eksik noktalı virgül, hatalı girinti, kapanmamış parantez) — derleyici veya yorumlayıcı çalıştırmadan yakalar.
- Çalışma Zamanı Hatası (Runtime Error) ve İstisna Yönetimi: Sıfıra bölme, geçersiz tür dönüşümü, dizi sınırı aşımı veya dosya bulunamaması gibi hatalar try / except (Python) veya try / catch / finally (C#/Java/JS) bloklarıyla güvenli biçimde yakalanır.
- Mantıksal Hata (Logic Error): Program hatasız çalışır ancak yanlış sonuç üretir (ör. ortalama alırken parantez unutmak); breakpoint ve adım adım izleme (step-over/step-into) ile bulunur.`);
}

const DEFAULT_ISO = '2026-12-06T02:30:00.000Z';

export function buildCuratedKnowledgeCorpus(): KnowledgeEntry[] {
  return [
    {
      id: 'kb_rest_api_http_design',
      category: 'dotnet-api',
      sourceType: 'curriculum',
      sourceTitle: 'REST API & HTTP Mimarisi',
      sourceRef: '',
      title: 'REST API Tasarımı, HTTP Protokolü, Durum Kodları ve Versiyonlama Rehberi',
      summary:
        'HTTP/1.1–3 farkları, durumsuzluk, idempotency, kurumsal URL/sayfalama (Offset vs Cursor) kuralları, tüm HTTP durum kodları, ProblemDetails hata gövdesi, Rate Limiting, CORS ve Idempotency-Key rehberi.',
      content: clampContent(buildRestApiHttpDesignContent()),
      tags: ['REST API', 'HTTP/2', 'Idempotency', 'ProblemDetails', 'Cursor Pagination', 'CORS', 'Rate Limit'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_auth_jwt_oauth_security',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Kimlik Doğrulama & Yetkilendirme',
      sourceRef: '',
      title: 'Kimlik Doğrulama & Yetkilendirme: Session, JWT, OAuth 2.0, OIDC ve RBAC/ABAC',
      summary:
        'AuthN vs AuthZ farkı, Stateful Session vs Stateless JWT, Access/Refresh Token Rotation, OAuth 2.0 + PKCE, OIDC, RBAC/ABAC, IDOR koruması, Argon2id parola özetleme ve güvenli çerez bayrakları.',
      content: clampContent(buildAuthJwtOauthContent()),
      tags: ['JWT', 'OAuth 2.0', 'OIDC', 'PKCE', 'RBAC', 'ABAC', 'Session', 'Argon2id'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_caching_redis_performance',
      category: 'dbms-ai',
      sourceType: 'curriculum',
      sourceTitle: 'Önbellekleme, Redis & Performans',
      sourceRef: '',
      title: 'Önbellekleme (Caching), Redis Veri Yapıları ve Veritabanı Performans Rehberi',
      summary:
        'Cache-Aside/Write-Through stratejileri, Stampede/Penetration/Avalanche tuzakları, Redis String/Hash/ZSET/Streams kullanımı, B-Tree ve bileşik indeks kuralları, N+1 çözümü ve Connection Pooling.',
      content: clampContent(buildCachingRedisPerformanceContent()),
      tags: ['Redis', 'Caching', 'B-Tree Index', 'N+1', 'Connection Pool', 'TTL', 'Performans'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_clean_arch_design_patterns',
      category: 'software-eng',
      sourceType: 'curriculum',
      sourceTitle: 'Clean Architecture, SOLID & DDD',
      sourceRef: '',
      title: 'Clean Architecture, SOLID İlkeleri, DDD Sözlüğü ve Backend Tasarım Desenleri',
      summary:
        'SOLID ilkelerinin net backend tanımları, Katmanlı vs Clean vs Hexagonal mimari, DDD (Entity, Value Object, Aggregate, Bounded Context), DI yaşam süreleri, CQRS, Unit of Work ve Circuit Breaker.',
      content: clampContent(buildCleanArchPatternsContent()),
      tags: ['SOLID', 'Clean Architecture', 'DDD', 'CQRS', 'Dependency Injection', 'Circuit Breaker'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_messaging_queues_async',
      category: 'software-eng',
      sourceType: 'curriculum',
      sourceTitle: 'Mesaj Kuyrukları & Olay Güdümlü Mimari',
      sourceRef: '',
      title: 'Asenkron Mimari, Mesaj Kuyrukları, RabbitMQ, Apache Kafka ve Outbox Deseni',
      summary:
        'Senkron vs asenkron iletişim, Backpressure, ACK/NACK, Dead Letter Queue (DLQ), RabbitMQ Exchange türleri vs Apache Kafka Commit Log mimarisi, Idempotent Consumer ve Transactional Outbox.',
      content: clampContent(buildMessagingQueuesAsyncContent()),
      tags: ['RabbitMQ', 'Apache Kafka', 'Event-Driven', 'Outbox', 'DLQ', 'Asenkron'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_docker_kubernetes_cicd',
      category: 'cloud-deploy',
      sourceType: 'cloud',
      sourceTitle: 'Docker, Kubernetes & CI/CD',
      sourceRef: '',
      title: 'Docker Konteyner Mimarisi, Docker Compose, Kubernetes ve CI/CD Dağıtım Rehberi',
      summary:
        'Konteyner vs VM farkı, Multi-Stage Dockerfile ve Compose üretim şablonu, Kubernetes Pod/Deployment/Service/Ingress/HPA tanımları ile Rolling, Blue/Green ve Canary dağıtım stratejileri.',
      content: clampContent(buildDockerK8sCicdContent()),
      tags: ['Docker', 'Docker Compose', 'Kubernetes', 'CI/CD', 'Blue-Green', 'Canary'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_observability_testing_reliability',
      category: 'dotnet-api',
      sourceType: 'curriculum',
      sourceTitle: 'Gözlemlenebilirlik & Backend Test',
      sourceRef: '',
      title: 'Gözlemlenebilirlik (Log, Metrik, Tracing), SLI/SLO ve Backend Test Piramidi',
      summary:
        'Yapısal JSON loglama, RED metrikleri (p95/p99), OpenTelemetry Tracing, SLI/SLO/SLA/Error Budget tanımları, Liveness/Readiness sağlık kontrolleri, Graceful Shutdown, Unit/Testcontainers/Yük testleri.',
      content: clampContent(buildObservabilityTestingContent()),
      tags: ['Observability', 'OpenTelemetry', 'Prometheus', 'SLO/SLA', 'Testcontainers', 'Unit Test'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_backend_glossary_protocols',
      category: 'vtys-youtube',
      sourceType: 'curriculum',
      sourceTitle: 'Backend & Ağ Protokolleri Sözlüğü',
      sourceRef: '',
      title: 'Backend & Ağ Sözlüğü: DNS, TLS, Proxy, Load Balancer, gRPC/GraphQL ve Dağıtık Sistemler',
      summary:
        'DNS, TCP/TLS 1.3, Reverse Proxy, API Gateway, L4/L7 Load Balancer, CDN; REST vs GraphQL vs gRPC vs WebSocket vs SSE karşılaştırması; CAP Teoremi, Replikasyon, Sharding ve Locking tanımları.',
      content: clampContent(buildBackendGlossaryProtocolsContent()),
      tags: ['DNS', 'TLS', 'Load Balancer', 'API Gateway', 'gRPC', 'GraphQL', 'CAP Teoremi', 'Sharding'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_dbms_libraries_devops',
      category: 'dbms-ai',
      sourceType: 'catalog',
      sourceTitle: 'Veri Tabanları (DBMS), Kütüphaneler, IDE & DevOps',
      sourceRef: '',
      title: 'Veri Tabanları (DBMS), Programlama Kütüphaneleri, IDE ve DevOps Araçları',
      summary:
        'RDBMS vs NoSQL ve OLTP vs OLAP temel tanımları; tüm veri tabanı yönetim sistemleri, web/veri bilimi kütüphaneleri, IDE ve DevOps araçlarının mimari karşılaştırması.',
      content: buildDbmsAndLibrariesContent(),
      tags: ['DBMS', 'MS SQL', 'PostgreSQL', 'MongoDB', 'Redis', '.NET', 'React', 'Python', 'Docker', 'VS Code'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_ai_models_2026',
      category: 'dbms-ai',
      sourceType: 'catalog',
      sourceTitle: 'Yapay Zeka Modelleri & LLM Mühendisliği',
      sourceRef: '',
      title: 'Yapay Zeka (LLM) Mühendislik Sözlüğü, 2026 Modelleri ve Yazılım Ajanları',
      summary:
        'LLM, Token, RAG, Function Calling, Embedding ve Prompt Injection temel tanımları ile 2026 güncel dil modelleri ve kodlama ajanlarının kullanım alanları.',
      content: buildAi2026Content(),
      tags: ['Yapay Zeka', 'RAG', 'Embedding', 'Function Calling', 'LLM', 'Ollama', 'Cursor'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_cloud_baas_deploy_git',
      category: 'cloud-deploy',
      sourceType: 'cloud',
      sourceTitle: 'Bulut Platformları, Yayına Alma & Git',
      sourceRef: '',
      title: 'IaaS/PaaS/BaaS Tanımları, Bulut Yayına Alma (Vercel, Render, Railway) & Git Rehberi',
      summary:
        'IaaS/PaaS/BaaS/Serverless temel tanımları, ortam değişkeni güvenliği, bulut platformları karşılaştırması, adım adım yayına alma adımları ve Git sürüm kontrol iş akışı.',
      content: buildCloudDeployAndGitContent(),
      tags: ['Firebase', 'Supabase', 'Vercel', 'Render', 'Netlify', 'Railway', 'Git', 'GitHub'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_dotnet_global_exception',
      category: 'dotnet-api',
      sourceType: 'curriculum',
      sourceTitle: 'C#, .NET, WinForms & ASP.NET Core',
      sourceRef: '',
      title:
        'C# (.NET), ASP.NET Core Pipeline, Serilog, GlobalExceptionHandler & WinForms ADO.NET',
      summary:
        'ASP.NET Core Middleware Pipeline, DTO ve DI tanımları; EF Core, Dapper, AutoMapper, FluentValidation, Serilog, GlobalExceptionHandler Web API ve WinForms ADO.NET uygulama rehberi.',
      content: buildDotNetGlobalExceptionContent(),
      tags: [
        'C#',
        'ASP.NET Core',
        'Middleware',
        'GlobalExceptionHandler',
        'Serilog',
        'EF Core',
        'Dapper',
        'ADO.NET',
      ],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_cag_prog_temelleri',
      category: 'software-eng',
      sourceType: 'curriculum',
      sourceTitle: 'Programlama Temelleri',
      sourceRef: '',
      title:
        'Programlama Temelleri: Algoritma, Sayı Sistemleri, Veri Tipleri, Listeler & Hata Yönetimi',
      summary:
        'Problem çözme adımları, algoritma ve akış diyagramları, sayı sistemleri, derleyici/yorumlayıcı farkı, değişkenler, operatör önceliği, döngüler, veri yapıları, fonksiyonlar ve istisna yönetimi.',
      content: buildCagProgramlamaTemelleriContent(),
      tags: [
        'Programlama Temelleri',
        'Algoritma',
        'Sayı Sistemleri',
        'Döngüler',
        'Veri Yapıları',
        'Fonksiyonlar',
        'Hata Yönetimi',
      ],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_vtys_youtube_and_curriculum',
      category: 'vtys-youtube',
      sourceType: 'curriculum',
      sourceTitle: 'VTYS, SQL, PHP & 8 Programlama Dili',
      sourceRef: '',
      title: 'VTYS / SQL Normalizasyon, PHP/PDO Tam Rehberi ve 8 Dil Karşılaştırma Haritası',
      summary:
        'ER modelleme, anahtarlar, 1NF–3NF normalizasyon, ilişkisel cebir, PHP sözdizimi/form güvenliği/oturum/PDO veritabanı rehberi ve 8 programlama dilinin karşılaştırmalı özeti.',
      content: clampContent(
        `${buildVtysYoutubeContent()}\n\n${buildLanguagesAndSeContent()}`,
        46000
      ),
      tags: ['VTYS', 'SQL', 'PHP', 'PDO', 'ER Diyagram', 'Normalizasyon', '8 Dil'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_meb_cyber_11',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Temel Siber Güvenlik',
      sourceRef: '',
      title: 'Siber Güvenlik Temelleri: Ağ, Kriptografi, OWASP Web Güvenliği ve Savunma',
      summary:
        'Bilgi güvenliği ilkeleri, OSINT, ISO 27001, ağ ve kablosuz güvenlik, kriptografi, parola güvenliği, SQLi/XSS/CSRF/MitM savunması ve uygulama güvenliği komutları.',
      content: buildMebCyberContent(),
      tags: ['Siber Güvenlik', 'OSINT', 'ISO 27001', 'Ağ Güvenliği', 'Kriptografi', 'OWASP'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_fintech_101',
      category: 'fintech',
      sourceType: 'curriculum',
      sourceTitle: 'FinTech & Finansal Güvenlik',
      sourceRef: '',
      title: 'FinTech Güvenliği: Fidye Yazılımları, 3-2-1-1-0 Yedekleme & İş Sürekliliği',
      summary:
        'Fidye yazılımları (çift şantaj), 3-2-1-1-0 yedekleme stratejisi, sosyal mühendislik/oltalama savunması ve finansal ödeme/API güvenliği ilkeleri.',
      content: buildFinTechContent(),
      tags: ['FinTech', 'Ransomware', '3-2-1-1-0', 'Phishing', 'Ödeme Güvenliği', 'API Güvenliği'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_cyber_law',
      category: 'cyber-law',
      sourceType: 'curriculum',
      sourceTitle: 'Siber Güvenlik Hukuku',
      sourceRef: '',
      title: 'Siber Güvenlik Hukuku: 7545 Sayılı Kanun, NIS2, CRA, KVKK & TCK',
      summary:
        '7545 sayılı Siber Güvenlik Kanunu, kritik altyapı yükümlülükleri, AB NIS2/CRA düzenlemeleri, KVKK veri güvenliği ve TCK bilişim suçları özeti.',
      content: buildCyberLawContent(),
      tags: ['Siber Hukuk', '7545 Kanun', 'NIS2', 'CRA', 'KVKK', 'TCK 243-245'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_bgd_defense',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Kurumsal Siber Savunma',
      sourceRef: '',
      title: 'Kurumsal Siber Savunma: Derinlemesine Savunma, SOC, SIEM & Olay Müdahale',
      summary:
        'Derinlemesine savunma mimarisi, kurumsal siber savunma organizasyonu, SOC/SIEM/SOME operasyonları, tehdit istihbaratı ve temel savunma araçları.',
      content: buildBgdDefenseContent(),
      tags: ['Siber Savunma', 'SOC', 'SIEM', 'SOME', 'Olay Müdahale', 'Tehdit İstihbaratı'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: DEFAULT_ISO,
    },
    {
      id: 'kb_kali_part1_attacks_setup',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Etik Hacking & Kali Kurulumu',
      sourceRef: '',
      title: 'Etik Hacking Temelleri, 12 Zararlı Yazılım Türü, MAC/ARP/DHCP & Kali Kurulumu',
      summary:
        'Etik hacking, 8 yaygın saldırı türü, hacker profilleri, 12 zararlı yazılım, MAC/ARP spoofing, Rogue DHCP/DHCP Snooping, DDoS botnetleri, Linux avantajları ve adım adım Kali kurulumu.',
      content: clampContent(buildKaliPart1Content()),
      tags: ['Kali Linux', 'Etik Hacking', 'Malware', 'ARP Spoofing', 'Rogue DHCP', 'DDoS'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T03:15:00.000Z',
      updatedAt: '2026-12-07T03:15:00.000Z',
    },
    {
      id: 'kb_kali_part2_cli_network_perms',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Kali Terminal, Ağ & İzinler',
      sourceRef: '',
      title: 'Kali Linux Komut Satırı, APT, Ağ/Wi-Fi/BlueZ Tarama, İzinler, Süreç, SSH & MySQL',
      summary:
        'Bash terminal, pwd/ls/find/grep/apt-get, ifconfig/iwconfig/dhclient/dig, Wi-Fi ve BlueZ Bluetooth tarama, chmod/SUID/SGID, nice/renice/kill/cron, OpenSSH ve MySQL komutları.',
      content: clampContent(buildKaliPart2Content()),
      tags: ['Linux CLI', 'APT', 'ifconfig', 'BlueZ', 'chmod', 'SUID/SGID', 'OpenSSH', 'MySQL'],
      starred: false,
      isSeeded: true,
      createdAt: '2026-12-07T03:15:00.000Z',
      updatedAt: '2026-12-07T03:15:00.000Z',
    },
    {
      id: 'kb_kali_part3_security_anon_crypto',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'CIA, Anonimlik & Kriptografi',
      sourceRef: '',
      title: 'CIA Üçlüsü, IoT Gizliliği, Yedeklilik/SPOF, Tor/Proxychains/VPN/IPsec & Kriptografi',
      summary:
        'CIA/AIC üçlüsü, Büyük Veri ve IoT riskleri, veri/ağ yedekliliği ve SPOF önleme, traceroute/Tor/proxychains/VPN/IPsec (IKE, ESP, AH) ve simetrik/asimetrik kriptografi ile X.509.',
      content: clampContent(buildKaliPart3Content()),
      tags: ['CIA Üçlüsü', 'IoT Güvenliği', 'Tor', 'Proxychains', 'IPsec', 'AES', 'RSA', 'X.509'],
      starred: false,
      isSeeded: true,
      createdAt: '2026-12-07T03:15:00.000Z',
      updatedAt: '2026-12-07T03:15:00.000Z',
    },
    {
      id: 'kb_ss7_architecture_protocol',
      category: 'vtys-youtube',
      sourceType: 'curriculum',
      sourceTitle: 'SS7 Mimarisi & Protokol Yığını',
      sourceRef: '',
      title: 'SS7 (Signaling System 7) Mimarisi: SSP/STP/SCP, Bağlantılar, Çağrı Akışı, MTP/SCCP/ISUP ve MSU Yapısı',
      summary:
        'Bant dışı sinyalleşme, ilişkili ve yarı ilişkili ağlar, SSP/STP/SCP, A-F link türleri, IAM/ACM/ANM/REL çağrı akışı, 800 SCP sorgusu, MTP/SCCP/GTT/ISUP/TCAP/OMAP katmanları, Point Code ve FISU/LSSU/MSU çerçeve yapısı.',
      content: clampContent(buildSs7ArchitectureContent()),
      tags: ['SS7', 'SSP/STP/SCP', 'MTP', 'SCCP', 'GTT', 'ISUP', 'TCAP', 'MSU'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T03:35:00.000Z',
      updatedAt: '2026-12-07T03:35:00.000Z',
    },
    {
      id: 'kb_ss7_security_attacks_defense',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'SS7 Telekom Güvenliği & Savunma',
      sourceRef: '',
      title: 'SS7 Telekom Güvenliği: Hücre/GPS Konum Takibi, HLR/mTAN, CAMEL, TMSI ve SMS Home Routing Savunması',
      summary:
        'Kapalı bahçe güven modeli, ATI/provideSubscriberInfo, mlc-Number sahteciliği, updateLocation ile mTAN ele geçirme, CAMEL çağrı köprüleme, TMSI/oturum anahtarı riskleri, LTE/Diameter ve SMS Home Routing + SS7 Firewall savunması.',
      content: clampContent(buildSs7SecurityAndDefenseContent()),
      tags: ['SS7 Güvenliği', 'MAP/CAP', 'SMS Home Routing', 'SS7 Firewall', 'Diameter', 'LCS', 'CAMEL', 'TMSI'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T03:35:00.000Z',
      updatedAt: '2026-12-07T03:35:00.000Z',
    },
    {
      id: 'kb_ip_addressing_dns_basics',
      category: 'vtys-youtube',
      sourceType: 'curriculum',
      sourceTitle: 'IP Adresleme & Ağ Gizliliği',
      sourceRef: '',
      title: 'IP Adresleme Temelleri: Yerel/Genel IP, Dinamik DHCP vs Statik IP, DHCP Rezervasyonu & Dinamik DNS',
      summary:
        'Internet Protocol (IP) çalışma mantığı, 4 IP türü (Yerel, Genel, Dinamik, Statik), port yönlendirme ve sunucu barındırma senaryoları, DHCP MAC rezervasyonu, Dinamik DNS ve VPN/Tor gizlilik ilkeleri.',
      content: clampContent(buildIpAddressingAndPrivacyContent()),
      tags: ['IP Adresi', 'DHCP', 'Statik IP', 'Dinamik DNS', 'Port Yönlendirme', 'VPN', 'Tor'],
      starred: false,
      isSeeded: true,
      createdAt: '2026-12-07T03:42:00.000Z',
      updatedAt: '2026-12-07T03:42:00.000Z',
    },
    {
      id: 'kb_pentest_methodology_ethics',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Etik Hacking & Sızma Testi Metodolojisi',
      sourceRef: '',
      title:
        'Etik Hacking ve Sızma Testi Metodolojisi: İzole Lab, Keşif (OSINT), Ağ/Zafiyet Taraması, Web Savunması, Rootkit & Raporlama',
      summary:
        'Zafiyet taraması vs sızma testi, etik sınırlar, izole sanal lab, Google/DNS/Metadata keşfi, TCP 3-way handshake/SYN/UDP/RFC tarama mantığı, LM hash/switch fail-open/SQLi/XSS savunması, rootkit temizliği ve 3 katmanlı raporlama.',
      content: clampContent(
        `${buildPentestMethodologyContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–05)\n\n${formatCyberModules(PENTEST_METHODOLOGY_MODULES)}`,
        46000
      ),
      tags: ['Sızma Testi', 'OSINT', 'Nmap', 'LM Hash', 'SQLi/XSS', 'Rootkit Savunması', 'Raporlama'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T03:50:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_db_security_core_oracle_db2_sybase',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Veritabanı Sunucusu Güvenliği I',
      sourceRef: '',
      title:
        'Veritabanı Güvenliği Mimarisi I: 8 Zafiyet Sınıfı, 6 Denetim İlkesi ve Oracle, IBM DB2, Informix, Sybase ASE Sertleştirme',
      summary:
        'Veritabanı 8 bug sınıfı ve 6 güvenlik denetim ilkesi; Oracle TNS/PL-SQL Definer vs Invoker/OWA/AUD$ sertleştirme; IBM DB2 DRDA/EBCDIC/DAS/-AUTH; Informix CSM/DUMPSHMEM ve Sybase ASE TDS/Java/CIS savunması.',
      content: clampContent(
        `${buildDbSecurityCoreOracleDb2InformixSybaseContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–04)\n\n${formatCyberModules(DB_DEFENSE_MODULES.slice(0, 4))}`,
        46000
      ),
      tags: ['Oracle', 'IBM DB2', 'Informix', 'Sybase ASE', 'TNS Listener', 'DRDA', 'Sertleştirme'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T03:50:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_db_security_mysql_mssql_postgres',
      category: 'dbms-ai',
      sourceType: 'curriculum',
      sourceTitle: 'Veritabanı Sunucusu Güvenliği II',
      sourceRef: '',
      title:
        'Veritabanı Güvenliği Mimarisi II: MySQL (.frm/InnoDB/UDF), Microsoft SQL Server (XP Envanteri) & PostgreSQL Savunması',
      summary:
        'MySQL dosya yapısı, MyISAM/InnoDB, hash evrimi, File_priv/UDF ve my.cnf sertleştirme; MS SQL Server TDS 1433/UDP 1434, 0xA5, tehlikeli Extended Stored Procedure envanteri ve sertleştirme; PostgreSQL pg_hba.conf, SSL ve PQexecParams.',
      content: clampContent(
        `${buildDbSecurityMysqlMssqlPostgresContent()}\n\n## Sıralı Modül Detayları (Bölüm 05–07)\n\n${formatCyberModules(DB_DEFENSE_MODULES.slice(4))}`,
        46000
      ),
      tags: ['MySQL', 'MS SQL Server', 'PostgreSQL', 'pg_hba.conf', 'xp_cmdshell', 'InnoDB', 'Sertleştirme'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T03:50:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_redteam_ops_recon_ad',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Red Team Operasyonları & AD Savunması',
      sourceRef: '',
      title:
        'Red Team Operasyonları: C2 Altyapısı, TTD/TTM, Sürekli Keşif (S3/GitHub), Node.js SSTI/SSRF & Active Directory Savunması',
      summary:
        'Assumed Breach, C2 redirector ve Malleable C2; ndiff/Masscan/Sublist3r/TruffleHog/S3 ACL ve Subdomain Takeover; Node.js NoSQLi/SSTI/SSRF/XXE savunması; LLMNR kapatma, BloodHound ACL, Kerberoasting/gMSA, LAPS ve DCSync koruması.',
      content: clampContent(
        `${buildRedTeamOpsAndReconContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–04)\n\n${formatCyberModules(RED_TEAM_DETECTION_MODULES.slice(0, 4))}`,
        46000
      ),
      tags: ['Red Team', 'TTD/TTM', 'C2 Redirector', 'TruffleHog', 'SSTI/SSRF', 'BloodHound', 'Kerberoasting', 'LAPS'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:05:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_redteam_evasion_detection_lab',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Red Team Tespit Mühendisliği & DetectionLab',
      sourceRef: '',
      title:
        '2FA Oltalama Farkındalığı, Fiziksel Erişim (RFID/NAC), EDR Davranışsal Tespit & DetectionLab Mimarisi',
      summary:
        'dnstwist ve FIDO2/WebAuthn ile AiTM oltalama savunması; Proxmark3/DESFire, 802.1X NAC, Wi-Fi EAP-TLS; bellek içi çalıştırma/LOLBins/ETW/AMSI izleme; DetectionLab (DC + WEF + Sysmon + Splunk) ve TTD/TTM raporlama.',
      content: clampContent(
        `${buildRedTeamSePhysicalEvasionDefenseContent()}\n\n## Sıralı Modül Detayları (Bölüm 05–08)\n\n${formatCyberModules(RED_TEAM_DETECTION_MODULES.slice(4))}`,
        46000
      ),
      tags: ['FIDO2/WebAuthn', 'dnstwist', '802.1X NAC', 'EDR Tespit', 'AMSI/ETW', 'DetectionLab', 'Sysmon'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:05:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_iot_hardware_jtag_firmware',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'IoT Donanım & Firmware Güvenliği',
      sourceRef: '',
      title:
        'IoT Donanım ve Firmware Analizi: Saldırı Yüzeyi, FCC ID, UART, I2C/SPI EEPROM, JTAG/OpenOCD, Binwalk, QEMU/FAT & Firmwalker',
      summary:
        'Mirai/Nest/Hue/Lifx vakaları; 3 katmanlı saldırı yüzeyi; PCB/FCC ID, UART 8N1 & multimetre pin tespiti; I2C/SPI Flash dökümü; JTAG Boundary Scan, JTAGulator, OpenOCD/gdb-multiarch; Binwalk -E, radare2, QEMU/FAT ve Firmwalker.',
      content: clampContent(
        `${buildIotHardwareFirmwareAuditContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–05)\n\n${formatCyberModules(IOT_SECURITY_MODULES.slice(0, 5))}`,
        46000
      ),
      tags: ['IoT Güvenliği', 'UART', 'SPI/I2C', 'JTAG', 'OpenOCD', 'Binwalk', 'QEMU/FAT', 'Firmwalker'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:05:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_iot_mobile_web_sdr_zigbee_ble',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'IoT Mobil, Web, SDR, ZigBee & BLE Güvenliği',
      sourceRef: '',
      title:
        'IoT Mobil (APKTool/JADx), Gömülü Web/Firmware Diffing (kdiff3), SDR (GNURadio/HackRF), ZigBee (KillerBee) & BLE (GATT/Ubertooth)',
      summary:
        'Android APK tersine mühendislik ve .so AES-ECB anahtar analizi; gömülü Web komut enjeksiyonu ve kdiff3/Bindiff yama kıyası; RTL-SDR/HackRF/GNURadio; ZigBee 802.15.4 KillerBee; BLE GATT, Ubertooth One ve BTLEJuice savunması.',
      content: clampContent(
        `${buildIotMobileWebRadioContent()}\n\n## Sıralı Modül Detayları (Bölüm 06–10)\n\n${formatCyberModules(IOT_SECURITY_MODULES.slice(5))}`,
        46000
      ),
      tags: ['Android JADx', 'Firmware Diffing', 'SDR', 'GNURadio', 'HackRF', 'ZigBee', 'KillerBee', 'BLE/Ubertooth'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:05:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_art_of_exploitation_prog_mem',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Sistem Programlama, Bellek Mimarisi & Zafiyet Kökleri',
      sourceRef: '',
      title:
        'Sistem & Bellek Güvenliği I: GCC/x86/GDB, Bellek Segmentleri, Stack/Heap Taşmaları, Format String, .dtors, PLT/GOT & RELRO',
      summary:
        'x86 yazmaçlar ve Little-Endian; 5 süreç bellek segmenti (Text/Data/BSS/Heap/Stack) ve setuid; Off-by-One, Stack/Heap/BSS taşmaları; %x/%s/%n Format String, .dtors, PLT/GOT ve Full RELRO + Stack Canary savunması.',
      content: clampContent(
        `${buildArtOfExploitationProgMemContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–04)\n\n${formatCyberModules(EXPLOITATION_ART_MODULES.slice(0, 4))}`,
        46000
      ),
      tags: ['x86 Assembly', 'GDB', 'Stack Overflow', 'Heap Overflow', 'Format String', 'PLT/GOT', 'Full RELRO'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:15:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_art_of_exploitation_net_shellcode',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Ağ Soketleri, Sistem Çağrıları & Çalışma Zamanı Savunması',
      sourceRef: '',
      title:
        'Sistem & Ağ Güvenliği II: Raw Socket/libpcap, DoS/syncookies, PIC Shellcode, Log Bütünlüğü, ret2libc & ASLR',
      summary:
        'TCP/IP/Ethernet başlıkları, libpcap paket çözme, ARP/SYN Flood/Teardrop/Smurf ve syncookies/shroud savunması; Linux int 0x80 syscalls, PIC null-byte temizliği, setresuid; IDS polimorfik analiz, NX/ret2libc ve 64-bit ASLR+PIE.',
      content: clampContent(
        `${buildArtOfExploitationNetShellcodeContent()}\n\n## Sıralı Modül Detayları (Bölüm 05–07)\n\n${formatCyberModules(EXPLOITATION_ART_MODULES.slice(4, 7))}`,
        46000
      ),
      tags: ['libpcap', 'SYN Cookies', 'Shellcode PIC', 'int 0x80', 'setresuid', 'ret2libc', 'ASLR/PIE'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:15:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_art_of_exploitation_crypto_wep',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Kriptoloji, Kuantum & Kriptanaliz',
      sourceRef: '',
      title:
        'Kriptoloji ve Kriptanaliz: Shannon, OTP, BB84, Big-O, AES/RSA, Grover/Shor Kuantum, SSH MitM, PPM & WEP RC4/FMS',
      summary:
        'Confusion/Diffusion, OTP, BB84 QKD, Big-O karmaşıklığı; DES/AES/RC4, RSA Euler/Extended Euclidean, Grover ve Shor algoritmaları; SSH ffp bulanık parmak izi; crypt()/PPM tuzlama; 802.11b WEP CRC32/24-bit IV/FMS çöküşü ve WPA2/WPA3.',
      content: clampContent(
        `${buildArtOfExploitationCryptoWepContent()}\n\n## Sıralı Modül Detayları (Bölüm 08–09)\n\n${formatCyberModules(EXPLOITATION_ART_MODULES.slice(7))}`,
        46000
      ),
      tags: ['Kriptoloji', 'RSA', 'AES-256', 'Grover/Shor', 'SSH MitM', 'PPM/Salt', 'WEP FMS', 'WPA3'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:15:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_wahh_part1_mapping_auth_access',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Web Uygulama Güvenliği I (WAHH Bölüm 1–8)',
      sourceRef: '',
      title:
        'Web Uygulama Güvenliği I: Savunma Mimarisi, Saldırı Yüzeyi Haritalama, Oturum Yönetimi & Erişim Kontrolü',
      summary:
        'Web güvenlik evrimi, HTTP/URL/MIME/SOP temel mekanizmaları, istemci tarafı doğrulama tuzakları, otomatik/manuel uygulama haritalama, kimlik doğrulama tasarım zafiyetleri, oturum token zayıflıkları ve erişim denetimi (IDOR/RBAC).',
      content: clampContent(
        `${buildWahhPart1MappingAuthAccessContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–04)\n\n${formatCyberModules(WEB_APP_SECURITY_MODULES.slice(0, 4))}`,
        46000
      ),
      tags: ['Web Güvenliği', 'SOP', 'Saldırı Yüzeyi', 'Session Management', 'Access Control', 'IDOR', 'CSRF', 'OAuth'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:45:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_wahh_part2_injection_logic_users',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Web Uygulama Güvenliği II (WAHH Bölüm 9–13)',
      sourceRef: '',
      title:
        'Web Uygulama Güvenliği II: SQL/NoSQL/LDAP/Command Enjeksiyonu, İş Mantığı Kusurları, XSS/CSRF & Tarayıcı Güvenliği',
      summary:
        'SQL/XPath/LDAP/OS komut enjeksiyonlarının kök nedenleri ve parametreli sorgu savunması; çok adımlı iş mantığı ve yarış koşulları; Reflected/Stored/DOM XSS, CSP/HttpOnly ve HTML5 PostMessage/CORS/Clickjacking savunması.',
      content: clampContent(
        `${buildWahhPart2InjectionLogicUsersContent()}\n\n## Sıralı Modül Detayları (Bölüm 05–07)\n\n${formatCyberModules(WEB_APP_SECURITY_MODULES.slice(4, 7))}`,
        46000
      ),
      tags: ['SQL Injection', 'İş Mantığı', 'Race Condition', 'XSS', 'CSP', 'CSRF', 'CORS', 'Clickjacking'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:45:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_wahh_part3_automation_arch_audit',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Web Uygulama Güvenliği III (WAHH Bölüm 14–21)',
      sourceRef: '',
      title:
        'Web Uygulama Güvenliği III: HTTP Parser/SSRF, Sunucu/TLS Yapılandırması, Kaynak Kod Denetimi & 21 Bölümlük Test Metodolojisi',
      summary:
        'Özel tarama otomasyonu, HTTP Request Smuggling ve SSRF savunması; bileşen yamaları, TLS/HSTS ve kaynak kod sink-to-source denetimi; 21 bölümlük tam web uygulama güvenlik kontrol listesi.',
      content: clampContent(
        `${buildWahhPart3AutomationArchAuditContent()}\n\n## Sıralı Modül Detayları (Bölüm 08–10)\n\n${formatCyberModules(WEB_APP_SECURITY_MODULES.slice(7))}`,
        46000
      ),
      tags: ['SSRF', 'HTTP Smuggling', 'TLS/HSTS', 'Kaynak Kod Denetimi', 'Web Pentest', 'WAHH Metodoloji'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:45:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_physical_lock_picking_defense',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Fiziksel Erişim & Kilit Güvenliği',
      sourceRef: '',
      title:
        'Fiziksel Güvenlik ve Kilit Mekanikleri: Pin Tumbler, Wafer/Tubular/Warded Kilitler, Güvenlik Pimleri & Bypass Savunması',
      summary:
        'Fiziksel sızma testi etiği ve mülkiyet kuralı; Pin Tumbler iç anatomisi ve üretim toleransı (binding order); Spool/Serrated/Mushroom pimleri ve side-bar tasarımı; Wafer/Tubular/Warded/Dimple analiz ve kilit mandalı koruma plakası.',
      content: clampContent(
        `${buildPhysicalLockPickingDefenseContent()}\n\n## Sıralı Modül Detayları (Bölüm 01–04)\n\n${formatCyberModules(PHYSICAL_ZENKO_SOCIAL_MODULES.slice(0, 4))}`,
        46000
      ),
      tags: ['Fiziksel Güvenlik', 'Pin Tumbler', 'Güvenlik Pimi', 'Bypass Savunması', 'Kilit Mimarisi', 'Erişim Kontrolü'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:45:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_redteam_zenko_cognitive_analysis',
      category: 'cyber-defense',
      sourceType: 'curriculum',
      sourceTitle: 'Stratejik Red Teaming (Micah Zenko)',
      sourceRef: '',
      title:
        'Stratejik Red Teaming (Micah Zenko): Bilişsel Önyargılar, 7 Kurumsal Başarı Kriteri, Askeri/İstihbarat & İş Dünyası Vaka Analizi',
      summary:
        'Grup düşüncesi (Groupthink) ve onay önyargısını aşma yöntemleri; Devil’s Advocate, Alternatif Analiz ve Kırmızı Takım farkı; Zenko’nun 7 kurumsal başarı kriteri; Millennium Challenge 2002/Uruzgan/NPT dersleri ve kurumsal siber tatbikatlar.',
      content: clampContent(
        `${buildRedTeamZenkoAnalysisContent()}\n\n## Sıralı Modül Detayları (Bölüm 05–08)\n\n${formatCyberModules(PHYSICAL_ZENKO_SOCIAL_MODULES.slice(4, 8))}`,
        46000
      ),
      tags: ['Micah Zenko', 'Red Team Stratejisi', 'Groupthink', 'Alternatif Analiz', 'Millennium Challenge', 'Kurumsal Risk'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:45:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
    {
      id: 'kb_social_media_account_defense',
      category: 'meb-cyber',
      sourceType: 'curriculum',
      sourceTitle: 'Sosyal Medya Hesap & Kimlik Savunması',
      sourceRef: '',
      title:
        'Sosyal Medya Hesap Güvenliği ve Savunması: Oltalama, SIM Swap/SS7, WhatsApp Web/QR, İzin Denetimi & Platform Sertleştirme',
      summary:
        'Facebook, WhatsApp, Instagram ve X/Twitter hesaplarına yönelik oltalama, kimlik avı klonlama, SIM Swap ve sahte destek tehdit vektörleri; E2EE doğrulama kodu, Uygulama Şifreleri, Donanım FIDO2 MFA ve olay kurtarma kontrol listesi.',
      content: clampContent(
        `${buildSocialMediaAccountDefenseContent()}\n\n## Sıralı Modül Detayları (Bölüm 09–10)\n\n${formatCyberModules(PHYSICAL_ZENKO_SOCIAL_MODULES.slice(8))}`,
        46000
      ),
      tags: ['Sosyal Medya Güvenliği', 'FIDO2/MFA', 'WhatsApp E2EE', 'SIM Swap', 'Phishing Savunması', 'Hesap Kurtarma'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T04:45:00.000Z',
      updatedAt: '2026-12-07T04:45:00.000Z',
    },
  ];
}
