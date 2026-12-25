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
import { LESSON_MODULE_DETAILS } from './lessonDetails';
import { LESSON_INTUITION } from './lessonIntuition';
import { LESSON_CHAPTERS } from './lessons';
import {
  buildMebAiPart1DataScienceNumpyPandasStatsContent,
  buildMebAiPart2VisualizationRegressionManipulationContent,
  buildMebAiPart3MlModelsGameDevChatbotsContent,
  buildPythonCetinkayaGuideContent,
} from './mebAiTextbookTr';
import { MEB_CYBER_11_MODULES } from './mebCyber11';
import {
  EXTRA_MEB_SOURCE_KNOWLEDGE_ENTRIES,
  buildBgdDefenseBook1ExpandedContent,
  buildMebSiber11ExpandedContent,
} from './mebAndBgdSourcesCorpus';
import { FULLSTACK_KNOWLEDGE_ENTRIES } from './fullStackKnowledgePacks';
import { PROGRAMMING_TOOLS } from './programmingTools';
import { ECOSYSTEM_CATEGORIES } from './softwareEcosystem';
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
- Oracle Cloud Infrastructure (OCI — Always Free): Aylık $0 kalıcı ücretsiz katmanında 3 sunucu (Ampere A1.Flex büyük ARM sunucu + 2 küçük sunucu), her biri 20 GB olan 2 hazır veritabanı ve ayda 10 TB giden trafik sunar (oracle.com/cloud/free).
- DigitalOcean / Hetzner: Sade arayüzlü ve öngörülebilir fiyatlı sanal sunucu (VPS) sağlayıcıları.

## 5. Adım Adım Bağlantı ve Yayına Alma (Deploy) Rehberleri

### A) GitHub → Vercel Ücretsiz Yayına Alma (5 Adım + Pull Request Preview Bot)
1. GitHub deposunu kontrol et: Statik sitede index.html, React/Next.js projesinde package.json kök klasörde olmalı.
2. vercel.com → Sign Up → Hobby (ücretsiz) → Continue with GitHub.
3. Dashboard → Add New > Project → İlgili repoda Import butonuna tıkla.
4. Framework Preset otomatik algılanır. .env içindeki gizli anahtarları Environment Variables sekmesine ekle.
5. Deploy butonuna tıkla → proje-adin.vercel.app HTTPS canlı adresini al.
- Otomatik CI/CD & Pull Request Botu (vercel[bot]): main dalına her git push yaptığında Vercel canlı siteyi otomatik günceller; bir feature branch açıp Pull Request (PR) oluşturduğunda ise vercel[bot] otomatik olarak izole bir Preview URL (ör. proje-git-feature-kullanici.vercel.app) derler, PR yorumuna "Ready — Visit Preview" tablosu ekler ve PR birleştirildiğinde (Merge) değişikliği sıfır kesintiyle Production ortamına taşır.
- 404 Çözümü: Alt klasördeyse Root Directory ayarını seç; saf HTML projesinde ana dosya tam olarak index.html olmalı.

### B) Supabase Bağlantısı (Web + C# .NET · IPv4 Pooler vs IPv6 Direct Connection)
1. supabase.com → New Project → Veri tabanı şifresi belirle ve bölge (ör. Central EU Frankfurt) seç.
2. Project Settings > API bölümünden Project URL ve anon public key kopyala.
3. Web (React/Vite): npm install @supabase/supabase-js → .env dosyasına VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY ekle → createClient() ile bağlan.
4. C# (.NET) & Bağlantı Modları (Connect Paneli):
   - Direct Connection (Port 5432 — db.<proje-ref>.supabase.co): Varsayılan olarak yalnızca IPv6 destekler; sunucun IPv4 üzerindeyse doğrudan bağlantıda ağ hatası alabilirsin.
   - Connection Pooler (Supavisor — IPv4 Uyumlu: aws-0-eu-central-1.pooler.supabase.com):
     - Transaction Mode (Port 6543): Sunucusuz (Serverless) ve kısa ömürlü HTTP/API bağlantıları için idealdir (hazırlanmış ifadeleri/prepared statements desteklemez).
     - Session Mode (Port 5432): Kalıcı arka uç bağlantıları ve Entity Framework Core (EF Core) миграsyonları (Add-Migration / Update-Database) için IPv4 uyumlu tam oturum sağlar.
   - appsettings.json Örneği: "Host=aws-0-eu-central-1.pooler.supabase.com;Port=5432;Database=postgres;Username=postgres.<proje-ref>;Password=<sifre>;SSL Mode=Require;Trust Server Certificate=true"
   - NuGet & Program.cs: Npgsql.EntityFrameworkCore.PostgreSQL paketini kur, builder.Services.AddDbContext<AppDbContext>(opt => opt.UseNpgsql(connStr)); ile kaydet.
5. Güvenlik (RLS): Authentication > Policies üzerinden Row Level Security politikalarını tanımla; yoksa boş veri döner.

### C) Firebase Bağlantısı (SDK + Authorized Domains + Hosting)
1. console.firebase.google.com → Add Project → Web (</>) uygulaması ekle.
2. npm install firebase → firebaseConfig ile initializeApp() ve getFirestore(app, databaseId) başlat.
3. Yetkili Alan Adları (Authorized Domains — Google OAuth / Popup Giriş İçin Zorunlu): Firebase Console → Authentication → Settings → Authorized domains sekmesine git → Add domain butonuna tıkla ve uygulamanın çalıştığı canlı veya önizleme alan adını (ör. *.run.app veya özel alan adın) ekle; aksi hâlde Google ile girişte auth/unauthorized-domain hatası alınır.
4. Hosting CLI (opsiyonel): npm install -g firebase-tools → firebase login → firebase init hosting (dist/build klasörü) → firebase deploy.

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

### G) Oracle Cloud (OCI) Always Free ($0/ay) Sunucu & Veritabanı Kurulumu
1. oracle.com/cloud/free adresinden ücretsiz hesap aç (kimlik/kart doğrulaması gerekir, ücret kesilmez) ve Ana Bölgeni (Home Region) dikkatle seç.
2. OCI CLI kur veya Claude Code üzerinden "oci compute instance launch --shape VM.Standard.A1.Flex" ile büyük ARM sunucunu (ör. 2 CPU / 12 GB RAM) ve 2 küçük web/bot sunucunu başlat.
3. 20 GB kapasiteli 2 yönetilen Oracle Autonomous Database örneğini kurulumsuz olarak hazırla.
4. Önemli Koruma Kuralı: Boşta kalan ücretsiz sunucuları Oracle geri alabileceği için sunucunda gerçek servis/bot veya aktif iş yükü çalıştır.

## 6. Git ve GitHub Sürüm Kontrol Rehberi
- Git Nedir?: Bilgisayarında yerel olarak çalışan, dosyalarının her değişikliğini tarihçeli (commit) biçimde kaydeden ücretsiz ve dağıtık sürüm kontrol sistemidir (C tabanlıdır).
- GitHub / GitLab Nedir?: Git depolarını (repository) bulutta barındıran, ekip çalışması, Pull Request (PR), Issue takibi ve CI/CD (GitHub Actions) sunan platformlardır.
- 3 Temel Çalışma Alanı:
  1. Working Directory (Çalışma Klasörü): Kodu düzenlediğin aktif klasör.
  2. Staging Area (Hazırlık / Geçiş Alanı): git add ile bir sonraki commit için seçtiğin değişiklikler.
  3. Local & Remote Repository: git commit ile yerel geçmişe (.git gizli klasörü), git push ile uzak depoya yazılan kalıcı sürümler.
- Kurulum & Kimlik Ayarları:
  git --version                                  # Kurulu Git sürümünü doğrular
  git config --global user.name "Ad Soyad"       # Commit yazar adını tanımlar
  git config --global user.email "ad@ornek.com"  # Commit yazar e-postasını tanımlar
  git config --list                              # Tüm aktif Git ayarlarını listeler
- Temel ve Dosya Yönetimi Komutları (Günlük İş Akışı):
  git init                        # Klasörde yeni Git deposu (.git) başlatır
  git status                      # Değişen, hazırlanan ve silinen dosyaları gösterir
  git add .                       # Tüm değişiklikleri Staging Area'ya ekler (tek dosya: git add dosya.txt)
  git commit -m "Özellik eklendi" # Anlamlı mesajla sürüm kaydı oluşturur
  git commit -am "Hızlı kayıt"    # Takip edilen dosyalarda add + commit adımlarını birleştirir
  git diff                        # Çalışma alanındaki farkları inceler (sürümler arası: git diff id1 id2)
  git rm -rf silinen.txt          # Dosyayı hem klasörden hem geçiş bölgesinden siler
  git mv eski.txt yeni.txt        # Dosyayı yeniden adlandırır veya taşır
  git reset HEAD dosya.txt        # Geçiş bölgesine (Staging) eklenen dosyayı geri alır
  git checkout -- dosya.txt       # Dosyadaki kaydedilmemiş yerel değişikliği geri alır
  git checkout <commitID> -- .    # Belirli bir commit kimliğindeki sürüme geri döner
  git checkout -b yeniBirKopya    # Yeni dal oluşturup hemen o dala geçer (veya git switch -c)
  git branch -m eskiAd yeniAd     # Dal adını yeniden adlandırır
  git branch -D yeniKopya         # Dalı zorla siler (önce başka dala geçilmiş olmalı)
  git diff master yeniKopya       # İki dal arasındaki tüm kod farklarını listeler
  git merge feature/login         # Özellik dalını aktif ana dala birleştirir
  git remote add origin <URL>     # Yerel depoyu uzak Git sunucusuna bağlar
  git remote -v                   # Bağlı uzak depoları adresleriyle listeler
  git remote rm depo-adi          # Kayıtlı uzak depo bağlantısını kaldırır
  git push -u origin main         # Commit'leri uzak depoya gönderir (tüm dallar: git push --all)
  git fetch                       # Uzak depodaki yeni değişiklikleri kontrol için indirir (sonra git merge)
  git pull origin main            # Uzak depodaki güncellemeleri indirip çalışma alanıyla birleştirir
  git clone <URL>                 # Mevcut uzak Git deposunu bilgisayara indirir
  git log --oneline               # Kısa 7 haneli commit geçmişini listeler
  git grep -i -n "aranan"         # Kod içinde harf duyarsız, satır numaralı arama yapar
  git ls-files "*dosya"           # Takip edilen dosyaları isim desenine göre arar
  git blame dosya.txt             # Her satırı en son kimin değiştirdiğini denetler
  git tag -m "Sürüm v1.0" v1.0    # Sürüm etiketi ekler (listeleme: git tag -l -n)
  git stash push -m "Geçici iş"   # Yarım kalan değişikliği mesajla rafa kaldırır (geri al: git stash pop)
  git archive --output ydk.zip main # .git klasörü olmadan temiz zip yedeği alır (yardım: git help)
- Altın Güvenlik Kuralları: .env, API anahtarları, node_modules ve bin/obj dosyalarını mutlaka .gitignore içine yaz; uzak depolarda parola yerine SSH anahtarı veya token kullan ve üretim web sunucusunda .git klasörünü asla dışarıya açık bırakma.`);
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

function buildArchifyCodeXrayContent(): string {
  return clampContent(`## 1. Archify Nedir? Spagetti Kodun Mimari Röntgeni
- Proje Kimliği: Archify (github.com/tt-a1i/archify), GitHub üzerinde 104.000+ yıldıza (7.2K+ fork) ulaşmış, yapay zeka kodlama ajanlarıyla (Claude Code, Cursor, OpenAI Codex) bütünleşik çalışan açık kaynaklı bir mimari görselleştirme ve statik kod analizi aracıdır.
- Temel Amaç: Özellikle büyüyen veya yapay zeka tarafından hızlıca üretilen ("vibe-coded" / spagetti) kod tabanlarının mimari röntgenini çekerek görünmeyen bağımlılık sorunlarını, modül sınır ihlallerini ve karmaşık fonksiyonları tek bakışta görünür kılmaktır.
- İki Ana Yetenek:
  1. Tıklanabilir Mimari Şema Üretimi: Yapay zeka ajanı projenin kaynak kodunu okur ve tarayıcıda harici sunucu gerektirmeden açılabilen tek bir bağımsız HTML dosyası (*.html) içinde 10 farklı şema tipinde etkileşimli mimari diyagram üretir.
  2. Statik Mimari Röntgen (archify code-analysis check): Kod tabanındaki tüm dosya, fonksiyon ve modülleri tarayarak radyal bağımlılık grafiği ve bulgu raporu çıkarır; her sorunu doğrudan kaynak satır numarasıyla işaretler.

## 2. Etkileşimli Mimari Şema Üretim Hattı ve Bileşenleri
- Uçtan Uca Çalışma Akışı:
  1. Hızlı Kurulum (llms.txt): Yapay zeka ajanı raw.githubusercontent.com/tt-a1i/archify/main/llms.txt dosyasını okuyarak Archify becerisini (SKILL.md) ve CLI araçlarını otomatik kurar.
  2. Kod Okuma & Şema Çıkarımı: AI Ajanı (Cursor / Claude Code / Codex) proje dizinlerini tarar ve mimari yapıyı standart bir JSON Şeması formatına dönüştürür.
  3. Diyagram Derleme (CLI + Mermaid + HTML Render): JSON verisi ve Mermaid tanımları CLI motoruyla işlenip tek bir kendi kendine yeten *.html çıktısına derlenir.
  4. Tarayıcıda Etkileşimli İnceleme: Çıktı dosyası doğrudan tarayıcıda açılır; 40+ şema düzeni, 30+ renk teması, arama (Ara), katman filtreleme (Filtre), görünüm değiştirme (Görünüm) ve yakınlaştırma (%100 zoom) denetimleri sunar.
- Standart Diyagram Katman Göstergesi (Legend):
  - Mimari (Architecture): Sistem bileşenleri, CLI, SKILL.md ve servis katmanları.
  - Akış (Flow): Ajan + Şema işleme hattı, Mermaid dönüşümü ve HTML render süreci.
  - Veri (Data): JSON şemaları, bağımlılık grafiği ve statik analiz verileri.
  - Çıktı (Output): Tarayıcıda açılan etkileşimli *.html dosyaları ve röntgen raporları.

## 3. Kod Röntgeni (Radyal Bağımlılık Grafiği) ile Tespit Edilen 4 Kritik Mimari Sorun
- 1) Döngüsel Bağımlılıklar (Import Cycles & Module Cycles):
  - Tanım: A dosyasının B'yi, B'nin de doğrudan veya C üzerinden tekrar A'yı import etmesidir (A -> B -> A). Modül düzeyinde ise iki iş alanının birbirine karşılıklı kilitlenmesidir.
  - Neden Tehlikelidir?: Yükleme sırası (initialization) hatalarına, undefined/TDZ çalışma zamanı çökmelerine, kırılgan testlere ve tek bir modülü bağımsız paketleyememeye yol açar.
  - Çözüm: Ortak tipleri/arayüzleri ayrı bir temel modüle (types/contracts) çıkar, bağımlılık yönünü Dependency Inversion (DIP) ile tek yönlü (DAG — Yönlü Çevrimsiz Graf) hale getir.
- 2) Aşırı Bağlılık (High Coupling / Fazla Bağlı Modüller):
  - Tanım: Radyal bağımlılık çemberinde tek bir modülden diğer tüm modüllere yoğun çizgiler (yaylar) uzanmasıdır ("Tanrı Modülü" / spagetti düğümü).
  - Neden Tehlikelidir?: Küçük bir değişiklik uygulamanın yarısını kırar (ripple effect); ekipler paralel geliştirme yapamaz.
  - Çözüm: Tek Sorumluluk İlkesi (SRP) ile modülü böl, olay güdümlü iletişim veya net arayüz (interface/facade) katmanı kullan.
- 3) Karmaşık Fonksiyonlar (Complex Functions):
  - Tanım: Aşırı dallanma (yüksek siklomatik karmaşıklık), derin iç içe if/for blokları ve çok fazla satıra sahip fonksiyonlardır; Archify her birini kaynak dosya ve satır numarasıyla listeler.
  - Çözüm: Erken dönüş (Guard Clauses) uygula, karmaşık blokları anlamlı isimli saf (pure) alt fonksiyonlara böl (Extract Method).
- 4) Modül Arka Kapı İhlalleri (internal-leak & Boundary Violations):
  - Tanım: Bir modülün dışarıya açtığı resmi giriş dosyası (barrel/public entry: index.ts) yerine, başka bir modülün doğrudan onun iç özel dosyalarına (ör. src/kit/internal/helper.ts) erişmesidir ("modüle arka kapıdan girmek").
  - Neden Tehlikelidir?: Modül içi yeniden düzenleme (refactoring) yapıldığında dışarıdaki tüm tüketiciler kırılır; kapsülleme (encapsulation) tamamen bozulur.

## 4. Gerçek Vaka Analizi: archify code-analysis check Çıktısını Okuma
- İncelenen Kod Tabanı (Remotion Video Stüdyosu Örneği):
  - Ölçek: 24 Dosya · 199 Fonksiyon · 8 Modül.
  - Çalıştırılan Komut:
  archify code-analysis check
- Örnek Analiz Özeti:
  - Import cycles: 0 (Dosya düzeyinde döngüsel import yok — temiz).
  - Module cycles: 0 (Modül düzeyinde karşılıklı kilitlenme yok — temiz).
  - Boundary violations: Not configured (Katman sınır kuralları henüz tanımlanmamış; ekip için yapılandırılmalı).
  - Findings (3 Bulgu — "Look at first"):
    1. src/kit is imported through its internal... (internal-leak)
    2. src/lab is imported through its internal... (internal-leak)
    3. src/episodes is imported through its internal... (internal-leak)
- Vaka Yorumu: Sıfır döngüsel bağımlılık olmasına rağmen 3 farklı yerde modüllerin giriş kapısı (index.ts) atlanıp doğrudan iç dosyalarına girilmiştir. Yapay zeka ajanları hızlı kod üretirken bu tür "arka kapı" importlarını sıkça oluşturduğu için periyodik röntgen kontrolü kritik önem taşır.

## 5. Adım Adım Kurulum ve AI Ajanlarıyla Kullanım (Claude Code, Cursor, Codex)
- 1. Adım — AI Ajanına Kurulum Talimatı Ver:
  Claude Code, Cursor veya OpenAI Codex sohbet/terminal ekranına şu tek satırlık komutu yapıştır:
  Install Archify for me by reading raw.githubusercontent.com/tt-a1i/archify/main/llms.txt
- llms.txt Standardı Nedir?: Geleneksel insan-odaklı README yerine yapay zeka ajanlarının bağlam penceresini şişirmeden doğrudan okuyup kurulum adımlarını, CLI komutlarını ve kural setlerini hatasız uygulayabildiği makine-dostu dokümantasyon standardıdır.
- 2. Adım — Mimari Röntgen ve Diyagram Üretimi:
  archify code-analysis check
- 3. Adım — CI/CD Mimari Fitness Fonksiyonu:
  - Pull Request aşamasında archify code-analysis check çalıştırılarak yeni import cycle veya internal-leak ekleyen değişikliklerin ana dala (main) birleşmesi otomatik engellenebilir.
  - Boundary (Sınır) kuralları yapılandırılarak örneğin "UI katmanı doğrudan Veritabanı katmanını import edemez" veya "Domain katmanı dış framework'e bağımlı olamaz" ilkeleri kod düzeyinde zorunlu kılınabilir.

## 6. internal-leak ve Döngüsel Bağımlılık Düzeltme (Önce / Sonra Örnekleri)
### A) internal-leak (Arka Kapı Import) Düzeltmesi
  // YANLIŞ (internal-leak): Modülün iç dosyasına doğrudan erişim
  import { renderTimeline } from '../kit/internal/timelineEngine';

  // DOĞRU (Public Entry / Barrel): Yalnızca modülün dışa açtığı giriş noktasından erişim
  // src/kit/index.ts -> export { renderTimeline } from './internal/timelineEngine';
  import { renderTimeline } from '../kit';

### B) Döngüsel Bağımlılık (Import Cycle) Kırma Deseni
  // YANLIŞ: orderService.ts <-> paymentService.ts birbirini doğrudan import eder
  // DOĞRU: Ortak sözleşmeyi (types/paymentContract.ts) ayır ve bağımlılığı tek yöne indir
  // orderService.ts -> paymentContract.ts <- paymentService.ts

### C) Mimari Sağlık Kontrol Listesi (AI Destekli Geliştirme İçin)
1. Büyük bir AI ajan üretim oturumu sonrası mutlaka archify code-analysis check ile kod röntgeni al.
2. Import cycles ve Module cycles değerlerini daima 0 seviyesinde tut.
3. Her modül için tek bir açık giriş dosyası (index.ts) belirle ve tüm internal-leak uyarılarını temizle.
4. Boundary kurallarını yapılandırarak katmanlar arası (Presentation -> Application -> Domain -> Infrastructure) tek yönlü bağımlılığı güvence altına al.
5. Üretilen etkileşimli *.html mimari şemasını yeni katılan geliştiriciler için canlı sistem haritası olarak dokümantasyona ekle.`);
}

function buildOracleCloudAlwaysFreeContent(): string {
  return clampContent(`## 1. Oracle Cloud Infrastructure (OCI) Always Free Nedir? ($0.00 / Ay)
- Temel Avantaj: Oracle Cloud'un kalıcı ücretsiz katmanı (Always Free), hesap açık kaldığı sürece (koşullar Oracle politikalarına göre değişebilir) aylık $0.00 maliyetle gerçek üretim seviyesinde bulut altyapısı sunar.
- Ücretsiz Kaynak Paketi Özeti:
  1. 3 Adet 7/24 Çalışan Sunucu (1 Büyük ARM Ampere A1 Sunucu + 2 Küçük Sunucu).
  2. 2 Adet Yönetilen Veritabanı (Her biri 20 GB depolamalı, toplam 40 GB — kurulum gerektirmeden hazır).
  3. Ayda 10 TB Giden İnternet Trafiği (Outbound Data Transfer) — bireysel siteler, API'ler, botlar ve SaaS projeleri için fazlasıyla yeterli.
- 7/24 Kesintisiz Çalışma: Kendi bilgisayarın veya laptopun tamamen kapalıyken bile sunucuların haftalarca/aylarca kesintisiz açık kalır (ör. ssh big-server bağlantısıyla 41+ gün kesintisiz çalışma).

## 2. Sunucu Mimarisi ve Kapasite Dağılımı
### A) Büyük Sunucu: Ampere ARM (VM.Standard.A1.Flex)
- Örnek Konfigürasyon: 2 İşlemci (OCPU) ve 12 GB RAM (Always Free A1 esnek havuzu toplamda 4 OCPU ve 24 GB RAM'e kadar bölünerek veya tek sunucu olarak yapılandırılabilir; örnek kurulumda 2 CPU / 12 GB RAM dengeli bir büyük sunucu olarak ayrılır).
- Neler Çalıştırılabilir?:
  - Yerel küçük/orta açık kaynak yapay zeka modelleri (Ollama üzerinden: ollama run llama3 / qwen / mistral).
  - Gece gündüz 7/24 çalışan çoklu yapay zeka ajanları (ör. eşzamanlı çalışan ajan 1, ajan 2, ajan 3 — planlı görevler, izleme, otomasyon).
  - Docker Compose ile çoklu mikroservis, arka plan iş kuyruğu ve geliştirme ortamları.

### B) İki Küçük Sunucu (VM.Standard.E2.1.Micro)
- Görev Dağılımı: Hafif web siteleri, kurumsal tanıtım/randevu sayfaları, dükkan/sipariş botları (Telegram, WhatsApp, Discord), ters vekil sunucu (Nginx/Caddy) ve küçük REST API servislerini 7/24 barındırmak için idealdir.
- İzolasyon Avantajı: Büyük sunucudaki yapay zeka/ajan iş yükü ile halka açık web sitelerini ve botları ayrı sunuculara bölerek performans ve güvenlik izolasyonu sağlanır.

### C) İki Adet 20 GB Hazır Veritabanı (Autonomous Database)
- Her biri 20 GB depolama alanına sahip 2 ayrı yönetilen veritabanı örneği tek tıkla başlatılır ("Veritabanı kuruluyor -> HAZIR").
- İşletim sistemi yaması, yedekleme ve temel yönetim işlerini Oracle bulut servisi üstlenir; manuel veritabanı sunucusu kurulumuna gerek kalmaz.

### D) Ayda 10 TB Giden Trafik Kotası
- Standart web projeleri, randevu sistemleri, mağaza vitrinleri, mobil backend API'leri ve sohbet botları için aylık 10 TB bant genişliği son derece yüksek bir ücretsiz limittir.

## 3. Claude Code & OCI CLI ile Otomatik Sunucu Kurulumu
- 1. Adım — Hesap Açma (Kullanıcı Tarafından):
  - Resmi adres: oracle.com/cloud/free
  - Kayıt sırasında kimlik ve banka/kredi kartı doğrulaması gerekir (ücretsiz katman kaynaklarında ücret kesilmez; yalnızca sahte hesapları engellemek için doğrulama yapılır).
- 2. Adım — Claude Code ile Otomatik Kurulum:
  - Hesap açılıp OCI CLI profili (~/.oci/config) bağlandıktan sonra Claude Code üzerinden sunucular, ağ kuralları (VCN/Security List), SSH erişimi ve Docker servisleri otomatik kurulabilir.
- Örnek OCI CLI Başlatma Komutu:
  oci compute instance launch --shape VM.Standard.A1.Flex --shape-config '{"ocpus":2,"memoryInGBs":12}' --display-name big-server
- Büyük Sunucuda Yerel AI Modeli & 7/24 SSH Yönetimi Örneği:
  ssh big-server
  curl -fsSL https://ollama.com/install.sh | sh
  ollama run llama3.2

## 4. Kurulumda Dikkat Edilecek 3 Altın Kural
1. Kaydolurken Ana Bölgeni (Home Region) Dikkatle Seç:
   - Oracle Cloud'da hesap açılırken seçilen Ana Bölge (Home Region) ücretsiz katmanda sonradan kolayca değiştirilemez.
   - Türkiye ve Avrupa kullanıcıları için düşük gecikme ve Ampere A1 kapasitesi açısından Frankfurt, Amsterdam, Milano veya Stockholm gibi Avrupa bölgeleri bilinçli seçilmelidir.
2. Kurulumu Claude Code / OCI CLI ile Otomatikleştir:
   - Manuel panel tıklamalarıyla hata yapmak yerine OCI CLI + Claude Code kullanarak tekrarlanabilir, temiz güvenlik duvarı (yalnızca 22/SSH, 80/HTTP, 443/HTTPS açık) ve SSH anahtarı tabanlı kurulum yap.
3. Sunucun Boşta Kalmasın (Idle Instance Reclamation Kuralı):
   - Kritik Uyarı: Oracle, belirli bir süre (genellikle 7 gün boyunca CPU, ağ ve bellek kullanımı çok düşük olan) tamamen boşta kalan Always Free sunucuları kaynak israfını önlemek için durdurabilir veya geri alabilir.
   - Önlem: Sunucularında gerçekten aktif web siteleri, düzenli çalışan botlar, izleme/health-check servisleri veya aktif ajan görevleri barındır ve önemli verilerinin düzenli harici yedeğini (GitHub / nesne depolama) al.

## 5. Güvenlik ve Sürdürülebilirlik Kontrol Listesi
- Parola ile SSH girişini kapat; yalnızca Ed25519 SSH anahtar çifti kullan.
- Hem OCI Security List (bulut güvenlik duvarı) hem de sunucu içi UFW/iptables kurallarında yalnızca gerekli portları aç.
- Ücretsiz katman bütçe alarmı (Budget Alert) tanımlayarak yanlışlıkla ücretli bir kaynak (ör. ek blok disk veya ücretli shape) açılmasını en baştan engelle.
- Kritik uygulama verilerini 3-2-1 yedekleme ilkesiyle sunucu dışında da yedekle (koşulların değişme veya boşta geri alma riskine karşı).`);
}

function buildCompleteAllLanguagesCurriculumContent(): string {
  const sections = LANGUAGE_ORDER.map((lid) => {
    const lang = LANGUAGES[lid];
    const chapters = LESSON_CHAPTERS.filter((c) => c.languageId === lid);
    const chapterBlocks = chapters
      .map((ch) => {
        const detail = LESSON_MODULE_DETAILS[ch.id];
        const intuition = LESSON_INTUITION[ch.id];
        const topConcepts =
          detail?.concepts
            .slice(0, 2)
            .map((c) => `${c.term} (${c.syntax})`)
            .join(' · ') ?? '';
        const primaryRule = ch.keyTakeaways[0] ?? '';
        const mistakeLine = detail?.commonMistake
          ? `- Kritik Uyarı: ${detail.commonMistake.reason}`
          : '';
        return [
          `### ${lang.name} · Modül ${String(ch.chapterNumber).padStart(2, '0')}: ${ch.title} (${detail?.level ?? 'Temel'})`,
          `- Özet: ${ch.subtitle}${intuition ? ` (Benzetme: ${intuition.analogyTitle})` : ''}`,
          topConcepts ? `- Sözdizimi: ${topConcepts}` : '',
          primaryRule ? `- Temel Kural: ${primaryRule}` : '',
          mistakeLine,
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n\n');
    return `## ${lang.name} (${lang.paradigm} · ${chapters.length} Modül)\n- Mühendislik Odağı: ${lang.engineeringFocus}\n\n${chapterBlocks}`;
  });
  return clampContent(sections.join('\n\n'), 47000);
}

function formatSEChapterSlice(chapters: typeof SE_CHAPTERS): string {
  return chapters
    .map((ch) => {
      const topicLines = ch.topics
        .map((t) => {
          const paras = t.paragraphs.join(' ');
          const keyPoints =
            t.keyPoints && t.keyPoints.length > 0
              ? `\n  - Önemli Noktalar: ${t.keyPoints.join(' · ')}`
              : '';
          const caseLine = t.caseStudy
            ? `\n  - Vaka (${t.caseStudy.title} · ${t.caseStudy.yearOrDate}): ${t.caseStudy.summary} | Ders: ${t.caseStudy.engineeringLesson}`
            : '';
          return `### Konu ${t.id}: ${t.title} (${t.leadQuestion})\n- Anlatım: ${paras}${keyPoints}${caseLine}`;
        })
        .join('\n\n');
      const qLines = ch.questions
        .map((q) => {
          if (q.type === 'mcq') {
            return `  - S${q.number} [ÇS]: ${q.prompt} -> ${q.correctKey} (${q.explanation})`;
          }
          return `  - S${q.number} [AU]: ${q.prompt} -> ${q.displayAnswer} (${q.explanation})`;
        })
        .join('\n');
      return [
        `## Bölüm ${String(ch.number).padStart(2, '0')}: ${ch.title} (${ch.subtitle})`,
        `- Bölüm Özeti: ${ch.overview}`,
        topicLines,
        `### Bölüm ${ch.number} Alıştırmalar (${ch.questions.length} Soru)\n${qLines}`,
      ].join('\n\n');
    })
    .join('\n\n');
}

function buildCompleteSoftwareEngineeringPart1Content(): string {
  return clampContent(formatSEChapterSlice(SE_CHAPTERS.slice(0, 7)), 47000);
}

function buildCompleteSoftwareEngineeringPart2Content(): string {
  return clampContent(formatSEChapterSlice(SE_CHAPTERS.slice(7)), 47000);
}

function buildCompleteSoftwareEcosystemAndToolsContent(): string {
  const ecoLines = ECOSYSTEM_CATEGORIES.map((cat) => {
    const subLines = cat.subgroups
      .map((sg) => {
        const items = sg.items
          .map(
            (it) =>
              `  - ${it.name}: ${it.purpose}${it.usageArea ? ` (${it.usageArea})` : ''}`
          )
          .join('\n');
        return `### ${cat.number}. ${cat.title} — ${sg.title}\n${items}`;
      })
      .join('\n\n');
    return `## Kategori ${cat.number}: ${cat.title}\n- Özet: ${cat.summary}\n\n${subLines}`;
  }).join('\n\n');

  const toolLines = PROGRAMMING_TOOLS.map((t) => {
    return [
      `### ${t.name} (${t.categoryLabel} · ${t.license})`,
      `- Platformlar: ${t.platforms} | Kaynak: ${t.resourceFootprint} | Öğrenme: ${t.learningCurve}`,
      `- Ne İşe Yarar: ${t.whatItDoes}`,
      `- Avantajları: ${t.advantages.join(' · ')}`,
      `- Dezavantajları: ${t.disadvantages.join(' · ')}`,
      `- En Uygun: ${t.bestFor} | Alternatifler: ${t.alternatives.join(', ')}`,
    ].join('\n');
  }).join('\n\n');

  return clampContent(
    `${ecoLines}\n\n## 12. 16 Programlama Aracı & IDE Karşılaştırma Rehberi\n\n${toolLines}`,
    47000
  );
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
        'RDBMS vs NoSQL ve OLTP vs OLAP temel tanımları; tüm veri tabanı yönetim sistemleri, web/veri bilimi kütüphaneleri, IDE, Oracle Cloud Always Free ve DevOps araçlarının mimari karşılaştırması.',
      content: buildDbmsAndLibrariesContent(),
      tags: ['DBMS', 'MS SQL', 'PostgreSQL', 'MongoDB', 'Redis', '.NET', 'React', 'Python', 'Docker', 'Oracle Cloud'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: '2026-12-07T06:15:00.000Z',
    },
    {
      id: 'kb_ai_models_2026',
      category: 'dbms-ai',
      sourceType: 'catalog',
      sourceTitle: 'Yapay Zeka Modelleri & LLM Mühendisliği',
      sourceRef: '',
      title: 'Yapay Zeka (LLM) Mühendislik Sözlüğü, 2026 Modelleri ve Yazılım Ajanları',
      summary:
        'LLM, Token, RAG, Function Calling, Embedding ve Prompt Injection temel tanımları ile 2026 güncel dil modelleri, kodlama ajanları ve Archify mimari röntgen aracının kullanım alanları.',
      content: buildAi2026Content(),
      tags: ['Yapay Zeka', 'RAG', 'Embedding', 'Function Calling', 'LLM', 'Ollama', 'Cursor', 'Archify'],
      starred: false,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: '2026-12-07T06:10:00.000Z',
    },
    {
      id: 'kb_cloud_baas_deploy_git',
      category: 'cloud-deploy',
      sourceType: 'cloud',
      sourceTitle: 'Bulut Platformları, Yayına Alma & Git',
      sourceRef: '',
      title: 'IaaS/PaaS/BaaS Tanımları, Bulut Yayına Alma (Vercel, Render, Railway, OCI) & Git Rehberi',
      summary:
        'IaaS/PaaS/BaaS/Serverless temel tanımları, ortam değişkeni güvenliği, bulut platformları karşılaştırması, Oracle Cloud Always Free dahil adım adım yayına alma adımları ve Git sürüm kontrol iş akışı.',
      content: buildCloudDeployAndGitContent(),
      tags: ['Firebase', 'Supabase', 'Vercel', 'Render', 'Netlify', 'Railway', 'Oracle Cloud', 'Git'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: '2026-12-07T06:15:00.000Z',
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
      sourceType: 'pdf',
      sourceTitle: 'MEB Siber Güvenlik Temelleri 11 Ders Kitabı',
      sourceRef: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/S%C4%B0BER%20G%C3%9CVENL%C4%B0K%20TEMELL%C4%B0%2011%20(Bili%C5%9Fim%20Teknolojileri).pdf',
      title: 'Siber Güvenlik Temelleri 11: 10 Ünite Tam Metin, Ağ, Kriptografi, OWASP & Savunma',
      summary:
        'MEB 11. Sınıf Siber Güvenlik Temelleri ders kitabının 10 ünitesi: Bilişim suçları, ağ güvenliği, işletim sistemi sertleştirme, kriptoloji, OWASP web güvenliği, parola, kablosuz, zararlı yazılımlar ve ISO 27001.',
      content: clampContent(
        `${buildMebCyberContent()}\n\n${buildMebSiber11ExpandedContent()}`,
        46000
      ),
      tags: ['Siber Güvenlik', 'MEB 11', 'Ağ Güvenliği', 'Kriptografi', 'OWASP', 'ISO 27001'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: '2026-12-10T03:00:00.000Z',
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
      sourceType: 'pdf',
      sourceTitle: 'BGD Siber Güvenlik ve Savunma Kitap Serisi 1',
      sourceRef: 'https://bilgiguvenligi.org.tr/BGD/Siber_Guvenlik_ve_Savunma_Kitap_Serisi_1_Farkindalik%20ve%20Caydiricilik.pdf',
      title: 'BGD Siber Güvenlik ve Savunma Kitap 1: Farkındalık, Caydırıcılık, Hibrit Savaş & Zararlı Analizi',
      summary:
        'Prof. Dr. Şeref Sağıroğlu & Prof. Dr. Mustafa Alkan editörlüğünde 18 uzmanın kaleme aldığı BGD Kitap 1: Siber kültür, farkındalık, hibrit savaş, kritik altyapı savunması, zararlı yazılım analizi ve olay müdahale.',
      content: clampContent(
        `${buildBgdDefenseContent()}\n\n${buildBgdDefenseBook1ExpandedContent()}`,
        46000
      ),
      tags: ['BGD Kitap 1', 'Şeref Sağıroğlu', 'Hibrit Savaş', 'Zararlı Analizi', 'Siber Savunma', 'KAI'],
      starred: true,
      isSeeded: true,
      createdAt: DEFAULT_ISO,
      updatedAt: '2026-12-10T03:00:00.000Z',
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
    {
      id: 'kb_archify_code_xray_architecture',
      category: 'software-eng',
      sourceType: 'curriculum',
      sourceTitle: 'Archify · Mimari Görselleştirme & Kod Röntgeni',
      sourceRef: 'https://github.com/tt-a1i/archify',
      title:
        'Archify ile Spagetti Kodun Röntgeni: Etkileşimli Mimari Şema, Döngüsel Bağımlılık, Yüksek Bağlılık & internal-leak Analizi',
      summary:
        'GitHub’da 104K+ yıldızlı Archify aracının Claude Code, Cursor ve Codex ile llms.txt kurulumu; tek HTML dosyasında 10 şema tipli mimari görselleştirme; archify code-analysis check ile import/module cycle, karmaşık fonksiyon ve internal-leak (arka kapı import) tespiti ve çözümü.',
      content: buildArchifyCodeXrayContent(),
      tags: [
        'Archify',
        'Mimari Şema',
        'Kod Röntgeni',
        'Import Cycle',
        'Internal Leak',
        'Coupling',
        'llms.txt',
        'Claude Code',
        'Cursor',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T06:10:00.000Z',
      updatedAt: '2026-12-07T06:10:00.000Z',
    },
    {
      id: 'kb_oracle_cloud_always_free_guide',
      category: 'cloud-deploy',
      sourceType: 'cloud',
      sourceTitle: 'Oracle Cloud (OCI) Always Free · $0/ay Rehberi',
      sourceRef: 'https://www.oracle.com/cloud/free/',
      title:
        'Oracle Cloud Always Free ($0/ay): 3 Sunucu (A1.Flex 12 GB RAM), 2x 20 GB Veritabanı, 10 TB Trafik & Claude Code Kurulumu',
      summary:
        'Oracle Cloud kalıcı ücretsiz katmanında 1 büyük ARM (VM.Standard.A1.Flex — 2 CPU/12 GB RAM ile Ollama & 7/24 AI ajanları), 2 küçük web/bot sunucusu, 2x 20 GB hazır veritabanı, ayda 10 TB trafik, OCI CLI/Claude Code kurulumu, Home Region seçimi ve boşta geri alma (idle reclamation) koruması.',
      content: buildOracleCloudAlwaysFreeContent(),
      tags: [
        'Oracle Cloud',
        'OCI Always Free',
        'VM.Standard.A1.Flex',
        'Ollama',
        'Claude Code',
        '10 TB Trafik',
        'Autonomous DB',
        'Home Region',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T06:15:00.000Z',
      updatedAt: '2026-12-07T06:15:00.000Z',
    },
    {
      id: 'kb_meb_ai_part1_datascience_numpy_pandas_stats',
      category: 'dbms-ai',
      sourceType: 'pdf',
      sourceTitle: 'MEB Yapay Zekâ Uygulamaları Ders Kitabı (Ünite 1–3)',
      sourceRef: 'ISBN 978-975-11-9133-5 · Sayfa 14–117',
      title:
        'MEB Yapay Zekâ Uygulamaları I (Ünite 1–3): Veri Bilimi, Veri Etiği/KVKK, Anaconda/Jupyter, NumPy, Pandas & Temel İstatistik',
      summary:
        'Veri bilimi 4 soru tipi, veri döngüsü, nicel/nitel veri, 70 bin kullanıcılı veri açığı vakası ve 6698 KVKK; Anaconda/Jupyter kurulumu; NumPy dizileri (reshape/concatenate/split/sort), Pandas DataFrame (loc/iloc/query/merge) ve Merkezî Eğilim/Yayılım (Ortalama, Mod, Medyan, Varyans, Standart Sapma, IQR).',
      content: clampContent(buildMebAiPart1DataScienceNumpyPandasStatsContent(), 46000),
      tags: [
        'MEB Yapay Zekâ',
        'Veri Bilimi',
        'NumPy',
        'Pandas',
        'loc ve iloc',
        'Temel İstatistik',
        'Varyans',
        'IQR',
        'KVKK',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-07T07:30:00.000Z',
    },
    {
      id: 'kb_meb_ai_part2_visualization_regression_manipulation',
      category: 'dbms-ai',
      sourceType: 'pdf',
      sourceTitle: 'MEB Yapay Zekâ Uygulamaları Ders Kitabı (Ünite 4–7)',
      sourceRef: 'ISBN 978-975-11-9133-5 · Sayfa 118–211',
      title:
        'MEB Yapay Zekâ Uygulamaları II (Ünite 4–7): Veri Görselleştirme (Matplotlib/Seaborn), Doğrusal Regresyon, Veri Manipülasyonu & Kaggle',
      summary:
        'Veri hikâyesi anlatıcılığı; Matplotlib ve Seaborn ile Çizgi, Histogram, Kutu (Boxplot), Bar ve Saçılma grafikleri; bağımlı/bağımsız değişken, korelasyon vs nedensellik, En Küçük Kareler Doğrusal Regresyon (diamonds veri seti); veri kalitesi 5 kriteri, eksik/aykırı değer (IQR + np.where baskılama), One-Hot, LabelEncoder, StandardScaler, Normalizasyon ve Kaggle.',
      content: clampContent(buildMebAiPart2VisualizationRegressionManipulationContent(), 46000),
      tags: [
        'MEB Yapay Zekâ',
        'Matplotlib',
        'Seaborn',
        'Doğrusal Regresyon',
        'Aykırı Değer (IQR)',
        'One-Hot Encoding',
        'LabelEncoder',
        'StandardScaler',
        'Kaggle',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-07T07:30:00.000Z',
    },
    {
      id: 'kb_meb_ai_part3_ml_models_gamedev_chatbots',
      category: 'dbms-ai',
      sourceType: 'pdf',
      sourceTitle: 'MEB Yapay Zekâ Uygulamaları Ders Kitabı (Ünite 8–9)',
      sourceRef: 'ISBN 978-975-11-9133-5 · Sayfa 212–345',
      title:
        'MEB Yapay Zekâ Uygulamaları III (Ünite 8–9): Cahit Arf Bildirisi, Scikit-Learn Modelleri, Karmaşıklık Matrisi, K-Means, Minimaks Oyun YZ & NLP Sohbet Robotları',
      summary:
        'Ord. Prof. Dr. Cahit Arf 1959 bildirisi; Pearson korelasyon formülü, train_test_split (%80/%20), Çoklu/Karar Ağacı/Rastgele Orman Regresyonu; Lojistik Regresyon, Karar Ağacı, Rastgele Orman, KNN, SVM, Naive Bayes; Karmaşıklık Matrisi (DP/YP/DN/YN, Doğruluk, Kesinlik, Duyarlılık, F1); K-Means kümeleme ve 16 renkli görüntü sıkıştırma; FSM, Minimaks Tic-Tac-Toe, Turing Testi, Duygu Analizi ve ChatterBot.',
      content: clampContent(buildMebAiPart3MlModelsGameDevChatbotsContent(), 46000),
      tags: [
        'MEB Yapay Zekâ',
        'Cahit Arf',
        'Scikit-Learn',
        'Random Forest',
        'KNN & SVM',
        'Karmaşıklık Matrisi',
        'K-Means Sıkıştırma',
        'Minimaks (Minimax)',
        'ChatterBot & NLP',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-07T07:30:00.000Z',
    },
    {
      id: 'kb_python_programlama_rehberi_cetinkaya',
      category: 'software-eng',
      sourceType: 'curriculum',
      sourceTitle: 'Python Programlama Dili Rehberi (Öğr. Gör. Ali Çetinkaya — 2025)',
      sourceRef: 'https://github.com/acetinkaya/Python-Programlama-Rehberi',
      title:
        'Python Programlama Dili Rehberi (Ali Çetinkaya): 6 Ders Videosu, Genel/Özel Kütüphaneler, 12 Try-Except Hata Türü & 10 Tam Uygulama (Bubble Sort, Sayı Tahmin, Taş-Kağıt-Makas)',
      summary:
        'Öğr. Gör. Ali Çetinkaya (MSc.) Python rehberindeki 6 YouTube ders videosu, temel sözdizimi, genel (time, sys, os, math, random, builtins) ve özel (string, re, assert, locale, errno) kütüphane tabloları, 12 try-except hata türü ve 9.1–9.10 arasındaki 10 tam algoritma örneği ile IEEE/APA atıf formatları.',
      content: clampContent(buildPythonCetinkayaGuideContent(), 46000),
      tags: [
        'Python Rehberi',
        'Ali Çetinkaya',
        'Try-Except 12 Hata',
        'Bubble Sort',
        'Sayı Tahmin Oyunu',
        'Taş-Kağıt-Makas',
        'Standart Kütüphane',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-07T07:30:00.000Z',
    },
    {
      id: 'kb_se_complete_hekzon_curriculum',
      category: 'software-eng',
      sourceType: 'pdf',
      sourceTitle: 'Yazılım Mühendisliği Ders Notları I (Bölüm 0–6)',
      sourceRef: 'hekzon.com/dersler · Bölüm 0–6 · Mimari, Çevik, Gereksinim & UML',
      title:
        'Yazılım Mühendisliği Tam Ders Kitabı I (Bölüm 0–6): Süreçler, Çevik/Scrum, Gereksinim, Alan Modeli & UML',
      summary:
        '1968 NATO konferansı, süreç modelleri, Çevik/Scrum/Kanban, gereksinim mühendisliği, Halı Saha vaka analizi, alan modeli, mimari tasarım ve UML davranış diyagramlarının çözümlü alıştırmalarla tam metni.',
      content: buildCompleteSoftwareEngineeringPart1Content(),
      tags: [
        'Yazılım Mühendisliği',
        'Scrum & Kanban',
        'Gereksinim & UML',
        'Alan Modeli',
        'Halı Saha Vaka',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-25T07:05:00.000Z',
    },
    {
      id: 'kb_se_part2_hekzon_curriculum',
      category: 'software-eng',
      sourceType: 'pdf',
      sourceTitle: 'Yazılım Mühendisliği Ders Notları II (Bölüm 7–12)',
      sourceRef: 'hekzon.com/dersler · Bölüm 7–12 · SOLID, Test, Git, Bakım & Kalite',
      title:
        'Yazılım Mühendisliği Tam Ders Kitabı II (Bölüm 7–12): SOLID, Tasarım Desenleri, Test, Git, Proje & Kalite',
      summary:
        'Nesneye yönelik SOLID ilkeleri, tasarım desenleri, yazılım testi stratejileri, Git konfigürasyon yönetimi, bakım türleri, Kritik Yol/EVM proje yönetimi ve CMMI kalite standartlarının çözümlü sorularla tam metni.',
      content: buildCompleteSoftwareEngineeringPart2Content(),
      tags: [
        'SOLID & Desenler',
        'Yazılım Testi',
        'Git Süreçleri',
        'Kritik Yol & EVM',
        'CMMI & Kalite',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-25T07:05:00.000Z',
      updatedAt: '2026-12-25T07:05:00.000Z',
    },
    {
      id: 'kb_all_languages_complete_lessons',
      category: 'software-eng',
      sourceType: 'curriculum',
      sourceTitle: '8 Programlama Dili Modül Rehberi (65 Modül)',
      sourceRef: 'C · C++ · C# · Java · Python · JavaScript · PHP · SQL',
      title:
        '8 Programlama Dili Özeti (65 Modül): C, C++, C#, Java, Python, JavaScript, PHP ve SQL Müfredat Haritası',
      summary:
        'Platformdaki 8 programlama diline ait 65 modülün tamamı için gerçek hayat benzetmeleri, temel sözdizimi kavramları, kritik kurallar ve beklenen çıktı özeti (tam kod örnekleri Diller sekmesinde etkileşimlidir).',
      content: buildCompleteAllLanguagesCurriculumContent(),
      tags: ['C', 'C++', 'C#', 'Java', 'Python', 'JavaScript', 'PHP', 'SQL', '65 Modül'],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-25T07:05:00.000Z',
    },
    {
      id: 'kb_software_ecosystem_and_tools_complete',
      category: 'software-eng',
      sourceType: 'catalog',
      sourceTitle: '11 Kategoride Yazılım Ekosistemi & 16 Programlama Aracı Rehberi',
      sourceRef: 'İşletim Sistemleri · IDE · Veritabanı · DevOps · Test · Tasarım',
      title:
        '11 Kategoride Yazılım Dünyası Ekosistemi ve 16 Programlama Aracı & IDE Karşılaştırma Matrisi',
      summary:
        'İşletim sistemleri, masaüstü/mobil/web uygulamaları, programlama dilleri, frameworkler, veritabanları, bulut/DevOps, siber güvenlik, tasarım/CAD, oyun motorları ve yapay zeka araçları ile 16 profesyonel geliştirme aracının (VS Code, IntelliJ, Visual Studio, PyCharm, DataGrip, Docker, Git, Postman vb.) avantaj/dezavantaj analizi.',
      content: buildCompleteSoftwareEcosystemAndToolsContent(),
      tags: [
        'Yazılım Ekosistemi',
        'VS Code',
        'Visual Studio',
        'IntelliJ IDEA',
        'PyCharm',
        'Docker',
        'Postman',
        'İşletim Sistemleri',
      ],
      starred: true,
      isSeeded: true,
      createdAt: '2026-12-07T07:30:00.000Z',
      updatedAt: '2026-12-07T07:30:00.000Z',
    },
    ...EXTRA_MEB_SOURCE_KNOWLEDGE_ENTRIES,
    ...FULLSTACK_KNOWLEDGE_ENTRIES,
  ];
}
