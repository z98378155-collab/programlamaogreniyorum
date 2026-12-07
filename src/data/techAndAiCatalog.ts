export type TechCatalogCategoryId = 'all' | 'dbms' | 'web' | 'datascience' | 'devops';

export interface TechCatalogItem {
  id: string;
  category: Exclude<TechCatalogCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  purpose: string;
  basedOn: string;
  osSupport: string;
  howToUse: string;
  osTags: ('Windows' | 'Linux' | 'macOS' | 'Mobil')[];
}

export interface AiLlmModel {
  id: string;
  platform: string;
  latestVersions: string;
  purpose: string;
  howToUse: string;
  focusTag: string;
}

export interface AiCodingTool {
  id: string;
  name: string;
  purpose: string;
  basedOn: string;
  osSupport: string;
  howToUse: string;
}

export interface DotNetStackItem {
  name: string;
  role: string;
  basedOn: string;
  howToUse: string;
}

export interface ApiWalkthroughStep {
  stepNumber: number;
  title: string;
  fileName: string;
  explanation: string;
  code: string;
  codeLang: 'csharp' | 'javascript';
}

export const TECH_CATALOG_CATEGORIES: { id: TechCatalogCategoryId; label: string }[] = [
  { id: 'all', label: 'Tümü (26)' },
  { id: 'dbms', label: 'Veri Tabanları (DBMS)' },
  { id: 'web', label: 'Web & Uygulama' },
  { id: 'datascience', label: 'Veri Bilimi & ML' },
  { id: 'devops', label: 'IDE & DevOps' },
];

export const TECH_CATALOG_ITEMS: TechCatalogItem[] = [
  // ==================== 1. VERİ TABANI YÖNETİM SİSTEMLERİ (DBMS) ====================
  {
    id: 'mssql',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'MS SQL Server (SSMS)',
    purpose: 'Kurumsal ilişkisel veri tabanı (RDBMS); yüksek güvenlikli veri depolama ve iş zekası.',
    basedOn: 'C, C++ / İlişkisel (T-SQL)',
    osSupport: 'Windows, Linux (Docker ile macOS)',
    howToUse:
      'SSMS arayüzü veya Visual Studio üzerinden T-SQL sorguları ve Entity Framework / ADO.NET ile bağlanarak kullanılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'postgresql',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'PostgreSQL',
    purpose: 'Gelişmiş, açık kaynaklı ilişkisel ve JSON destekli veri tabanı.',
    basedOn: 'C / Nesne-İlişkisel (SQL)',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'pgAdmin veya terminal (psql) üzerinden yönetilir; web ve bulut (Supabase vb.) projelerinde doğrudan bağlantı dizesiyle kullanılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'mysql',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'MySQL / MariaDB',
    purpose: 'Web uygulamaları için hızlı ve yaygın açık kaynaklı ilişkisel veri tabanı.',
    basedOn: 'C, C++ / İlişkisel (SQL)',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'MySQL Workbench, phpMyAdmin veya XAMPP paketi içinde kurularak PHP, Python, Java gibi dillerle bağlanır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'sqlite',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'SQLite',
    purpose: 'Sunucu gerektirmeyen, tek bir dosya olarak çalışan hafif veri tabanı.',
    basedOn: 'C / Gömülü İlişkisel (SQL)',
    osSupport: 'Windows, Linux, macOS, Android, iOS',
    howToUse:
      'Kurulum gerektirmez; proje klasörüne .db dosyası olarak eklenir ve doğrudan kod içinden (mobil/masaüstü) sorgulanır.',
    osTags: ['Windows', 'Linux', 'macOS', 'Mobil'],
  },
  {
    id: 'mongodb',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'MongoDB',
    purpose: 'Esnek şemalı, belge (JSON/BSON) tabanlı NoSQL veri tabanı.',
    basedOn: 'C++, Go, JavaScript / NoSQL',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'MongoDB Compass arayüzü veya bulut (Atlas) üzerinden koleksiyonlar oluşturularak Node.js/Python sürücüleriyle kullanılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'redis',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'Redis',
    purpose: 'RAM üzerinde çalışan, çok yüksek hızlı önbellekleme (cache) ve oturum yönetimi aracı.',
    basedOn: 'C / Anahtar-Değer (Key-Value)',
    osSupport: 'Linux (Resmi), macOS, Windows (WSL/Docker)',
    howToUse:
      'Uygulama ile ana veri tabanı arasına konumlandırılır; sık istenen verileri bellekte tutarak hızı artırır.',
    osTags: ['Linux', 'macOS', 'Windows'],
  },
  {
    id: 'oracle',
    category: 'dbms',
    categoryLabel: 'Veri Tabanı (DBMS)',
    name: 'Oracle Database',
    purpose: 'Çok büyük ölçekli bankacılık ve kurumsal sistemler için ilişkisel veri tabanı.',
    basedOn: 'C, C++, Assembly / İlişkisel (PL/SQL)',
    osSupport: 'Linux, Windows, Solaris',
    howToUse:
      'Oracle SQL Developer üzerinden PL/SQL prosedürleri yazılarak kurumsal sunucularda yönetilir.',
    osTags: ['Linux', 'Windows'],
  },

  // ==================== 2. WEB VE UYGULAMA GELİŞTİRME ====================
  {
    id: 'dotnet',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: '.NET (ASP.NET Core / WinForms)',
    purpose: 'Web API, web sitesi ve masaüstü (Windows) uygulamaları geliştirme.',
    basedOn: 'C# / Microsoft Ekosistemi',
    osSupport: 'Windows, Linux, macOS (.NET Core); sadece Windows (WinForms)',
    howToUse:
      'Visual Studio içinde proje şablonu seçilerek, NuGet paket yöneticisiyle ek modüller kurularak kullanılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'react',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: 'React',
    purpose: 'Dinamik, bileşen tabanlı modern web arayüzleri (Frontend) oluşturma.',
    basedOn: 'JavaScript / TypeScript',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Node.js kurulduktan sonra npm veya Vite ile proje başlatılır; JSX sözdizimiyle arayüz kodlanır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'nextjs',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: 'Next.js',
    purpose: 'React tabanlı, SEO uyumlu ve sunucu taraflı çalışan tam yığın (Full-Stack) web çatısı.',
    basedOn: 'JavaScript / TypeScript',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'npx create-next-app komutuyla kurulur; dosya tabanlı yönlendirme (routing) ile hem ön yüz hem API yazılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'nodejs-express',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: 'Node.js & Express.js',
    purpose: 'JavaScript ile sunucu taraflı (Backend) uygulama ve REST API geliştirme.',
    basedOn: 'C++, JavaScript (V8 Motoru)',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Terminalden npm install express ile projeye dahil edilir; HTTP isteklerini karşılayan rotalar yazılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'django-fastapi',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: 'Django / FastAPI',
    purpose: 'Python ile hızlı, güvenli web uygulamaları ve yüksek performanslı API geliştirme.',
    basedOn: 'Python',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'pip install django veya fastapi ile kurulur; Python sınıfları üzerinden veri tabanı modelleri ve uç noktalar oluşturulur.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'spring-boot',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: 'Spring Boot',
    purpose: 'Kurumsal düzeyde mikroservisler ve güçlü arka uç (Backend) sistemleri kurma.',
    basedOn: 'Java / Kotlin',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Spring Initializr ile proje taslağı indirilir; Maven/Gradle bağımlılıklarıyla IntelliJ IDEA üzerinde geliştirilir.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'flutter',
    category: 'web',
    categoryLabel: 'Web & Uygulama',
    name: 'Flutter',
    purpose: 'Tek kod tabanıyla Android, iOS, Web ve Masaüstü uygulamaları üretme.',
    basedOn: 'Dart (C++ motoru)',
    osSupport: 'Windows, Linux, macOS (Çıktı: Android, iOS, Web, Masaüstü)',
    howToUse:
      'Flutter SDK kurulur; widget ağacı mantığıyla arayüz tasarlanıp hedef platforma derlenir.',
    osTags: ['Windows', 'Linux', 'macOS', 'Mobil'],
  },

  // ==================== 3. VERİ BİLİMİ, ML VE GÖRÜNTÜ İŞLEME ====================
  {
    id: 'numpy-pandas',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'NumPy & Pandas',
    purpose: 'Büyük matris hesaplamaları, veri temizleme ve tablo (DataFrame) analizi.',
    basedOn: 'Python (Arka planda C/Cython)',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'pip install numpy pandas ile kurulur; CSV/Excel/SQL verileri okunup analiz edilir.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'pytorch',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'PyTorch',
    purpose: 'Derin öğrenme modelleri eğitme ve yapay zeka araştırmaları.',
    basedOn: 'Python, C++, CUDA',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'NVIDIA GPU (CUDA) desteğiyle kurulur; sinir ağı katmanları tanımlanıp veri setleriyle eğitilir.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'tensorflow-keras',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'TensorFlow / Keras',
    purpose: 'Üretim ölçekli makine öğrenmesi ve derin öğrenme modelleri dağıtma.',
    basedOn: 'C++, Python, CUDA',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Keras’ın sade API’si üzerinden katmanlar eklenerek model oluşturulur ve sunuculara/mobile aktarılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'scikit-learn',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'Scikit-Learn',
    purpose: 'Klasik makine öğrenmesi (regresyon, sınıflandırma, kümeleme).',
    basedOn: 'Python, Cython',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Hazır algoritmalar (RandomForest, SVM vb.) birkaç satır Python koduyla çağrılıp eğitilir.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'huggingface',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'Hugging Face Transformers',
    purpose: 'Hazır büyük dil modellerini (LLM) ve doğal dil işleme araçlarını projeye ekleme.',
    basedOn: 'Python',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'pipeline() fonksiyonuyla açık kaynaklı modeller indirilip yerel veya bulut ortamda çalıştırılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'langchain',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'LangChain',
    purpose: 'Büyük dil modellerini veri tabanları ve harici araçlarla bağlayıp ajan (agent) kurma.',
    basedOn: 'Python, JavaScript / TypeScript',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Zincirler (chains) ve bellek modülleri bağlanarak doküman okuyan asistanlar veya otomasyonlar yazılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'opencv',
    category: 'datascience',
    categoryLabel: 'Veri Bilimi & ML',
    name: 'OpenCV',
    purpose: 'Gerçek zamanlı görüntü işleme, yüz tanıma ve nesne tespiti.',
    basedOn: 'C++ (Python/Java sarmalayıcılı)',
    osSupport: 'Windows, Linux, macOS, Android',
    howToUse:
      'Kamera görüntüsü veya görsel dosyaları piksel matrisleri olarak okunup filtrelenir.',
    osTags: ['Windows', 'Linux', 'macOS', 'Mobil'],
  },

  // ==================== 4. IDE, EDİTÖRLER VE DEVOPS ====================
  {
    id: 'visual-studio',
    category: 'devops',
    categoryLabel: 'IDE & DevOps',
    name: 'Visual Studio',
    purpose: 'C#, C++, .NET projeleri için tam kapsamlı geliştirme ortamı (IDE).',
    basedOn: 'C++, C# (.NET)',
    osSupport: 'Windows (Ana sürüm)',
    howToUse:
      'Yükleyici (Installer) ile ilgili iş yükleri (Masaüstü, Web vb.) seçilerek kurulur; tek tıkla derleme ve hata ayıklama yapılır.',
    osTags: ['Windows'],
  },
  {
    id: 'vscode',
    category: 'devops',
    categoryLabel: 'IDE & DevOps',
    name: 'Visual Studio Code (VS Code)',
    purpose: 'Tüm dillerde kullanılabilen hafif, eklenti destekli kod editörü.',
    basedOn: 'TypeScript / Electron',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Eklenti mağazasından (Extensions) kullanılan dile uygun paketler kurularak terminal ve Git ile entegre kullanılır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'git-github',
    category: 'devops',
    categoryLabel: 'IDE & DevOps',
    name: 'Git & GitHub',
    purpose: 'Kod sürümlerini takip etme (Git) ve projeleri bulutta barındırıp ekipçe çalışma (GitHub).',
    basedOn: 'C (Git) / Web (GitHub)',
    osSupport: 'Windows, Linux, macOS',
    howToUse:
      'Terminalden git init, git commit, git push komutlarıyla veya IDE arayüzünden kod geçmişi yönetilir.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'docker',
    category: 'devops',
    categoryLabel: 'IDE & DevOps',
    name: 'Docker',
    purpose: 'Uygulamayı tüm bağımlılıklarıyla izole konteynerlerde paketleyip her yerde aynı şekilde çalıştırma.',
    basedOn: 'Go / Linux Çekirdek Teknolojileri',
    osSupport: 'Linux (Doğal), Windows & macOS (Docker Desktop)',
    howToUse:
      'Dockerfile ve docker-compose.yml yazılarak SQL Server, Redis veya API tek komutla ayağa kaldırılır.',
    osTags: ['Linux', 'Windows', 'macOS'],
  },
  {
    id: 'postman',
    category: 'devops',
    categoryLabel: 'IDE & DevOps',
    name: 'Postman',
    purpose: 'Geliştirilen Web API’lere HTTP (GET, POST, PUT, DELETE) istekleri atarak test etme.',
    basedOn: 'Electron (JavaScript)',
    osSupport: 'Windows, Linux, macOS, Web',
    howToUse:
      'API uç noktası (URL) ve JSON gövdesi girilerek sunucudan dönen yanıt kodları ve süreleri doğrulanır.',
    osTags: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'oracle-cloud-always-free',
    category: 'devops',
    categoryLabel: 'IDE & DevOps',
    name: 'Oracle Cloud (OCI Always Free)',
    purpose: 'Aylık $0 ücretle 3 sunucu (büyük ARM Ampere A1.Flex + 2 küçük sunucu), her biri 20 GB olan 2 yönetilen veritabanı ve ayda 10 TB trafik ile 7/24 web sitesi, bot, küçük Ollama LLM ve Claude ajanları barındırma.',
    basedOn: 'Kurumsal IaaS / ARM64 (Ampere A1) & x86 Bulut Altyapısı + OCI CLI',
    osSupport: 'Bulut (Ubuntu / Oracle Linux / Rocky Linux — SSH & OCI CLI: Windows, Linux, macOS)',
    howToUse:
      'oracle.com/cloud/free üzerinden kart doğrulaması ve doğru Ana Bölge (Home Region) seçimiyle açılır; OCI CLI veya Claude Code (`oci compute instance launch --shape VM.Standard.A1.Flex`) ile kurulur.',
    osTags: ['Linux', 'Windows', 'macOS'],
  },
];

// ==================== 2026 GÜNCEL YAPAY ZEKA MODELLERİ ====================
export const AI_LLM_MODELS: AiLlmModel[] = [
  {
    id: 'openai-chatgpt',
    platform: 'OpenAI (ChatGPT)',
    latestVersions: 'GPT-6.2 Astra / Sol, GPT-6.1 Terra, GPT-6 Luna',
    purpose: 'Genel amaçlı akıl yürütme, çok modlu üretim (metin, görsel, ses), kodlama ve ajan otomasyonları.',
    howToUse: 'Web (chatgpt.com), masaüstü/mobil uygulamalar veya REST API (Python/C#/JS) üzerinden kullanılır.',
    focusTag: 'Çok Modlu & Ajanlar',
  },
  {
    id: 'anthropic-claude',
    platform: 'Anthropic (Claude)',
    latestVersions: 'Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5',
    purpose: 'Büyük kod tabanlarında mimari analiz, derin yazılım mühendisliği, uzun doküman inceleme ve teknik yazarlık.',
    howToUse: 'Web (claude.ai), masaüstü uygulaması, Anthropic API ve terminal aracı (Claude Code) üzerinden kullanılır.',
    focusTag: 'Kod Mimarisi & Analiz',
  },
  {
    id: 'google-gemini',
    platform: 'Google (Gemini)',
    latestVersions: 'Gemini 4 (Argon / Carbon / Hydrogen), Gemini 3.8 Flash',
    purpose: 'Çok geniş bağlam penceresi, video/ses/kod birlikte analizi ve üretkenlik araçlarıyla bütünleşik çalışma.',
    howToUse: 'Web, mobil uygulama, geliştirici API’si ve bulut platformları üzerinden doğrudan projelere bağlanır.',
    focusTag: 'Geniş Bağlam & Çoklu Ortam',
  },
  {
    id: 'deepseek',
    platform: 'DeepSeek',
    latestVersions: 'DeepSeek V4 Pro, DeepSeek V4.1 Flash',
    purpose: 'Düşük maliyetli, yüksek verimli matematiksel akıl yürütme, algoritma çözümü ve açık ağırlıklı kodlama.',
    howToUse: 'Web arayüzü, OpenAI uyumlu API veya açık ağırlıklarla kendi sunucunda (Ollama/vLLM) çalıştırılır.',
    focusTag: 'Verimli Akıl Yürütme',
  },
  {
    id: 'meta-llama',
    platform: 'Meta AI',
    latestVersions: 'Meta Muse Spark Open, Llama 4 (Scout / Maverick)',
    purpose: 'Açık ağırlıklı (open-weight) modellerle kurumsal gizlilik gerektiren yerel yapay zeka uygulamaları kurma.',
    howToUse: 'Hugging Face veya Ollama üzerinden indirilerek veriler dışarı çıkmadan yerel GPU sunucularda çalıştırılır.',
    focusTag: 'Açık Ağırlıklı & Yerel',
  },
  {
    id: 'xai-grok',
    platform: 'xAI',
    latestVersions: 'Grok 4.7',
    purpose: 'Gerçek zamanlı güncel web/haber verisine erişim, hızlı analiz, teknik araştırma ve kod üretimi.',
    howToUse: 'Web arayüzü, mobil uygulama ve geliştirici API’si üzerinden sorgulanır.',
    focusTag: 'Gerçek Zamanlı Bilgi',
  },
  {
    id: 'qwen-mistral',
    platform: 'Alibaba Qwen & Mistral',
    latestVersions: 'Qwen 3.8 / Qwen 4 · Mistral Large 4',
    purpose: 'Çok dilli görevler, kurumsal Avrupa/yerel veri uyumluluğu ve yüksek performanslı açık kod modelleri.',
    howToUse: 'Bulut API’leri üzerinden ya da açık kaynak ağırlıkları yerel sunuculara (vLLM / Ollama) kurularak kullanılır.',
    focusTag: 'Çok Dilli & Açık Ekosistem',
  },
];

// ==================== YAZILIM GELİŞTİRME İÇİN ÖZEL YAPAY ZEKA ARAÇLARI ====================
export const AI_CODING_TOOLS: AiCodingTool[] = [
  {
    id: 'cursor',
    name: 'Cursor',
    purpose: 'Tüm proje klasörünü anlayan, çoklu dosyada aynı anda kod yazıp düzenleyebilen yapay zeka tabanlı IDE.',
    basedOn: 'VS Code çatalı (TypeScript / Electron)',
    osSupport: 'Windows, Linux, macOS',
    howToUse: 'VS Code eklentilerini tek tıkla aktararak kurulur; sohbet (Composer/Agent) ve satır içi kısayollarla kod üretilir.',
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    purpose: 'Doğrudan terminal üzerinden çalışan, dosya okuyup değiştirebilen ve test çalıştırabilen otonom kodlama ajanı.',
    basedOn: 'Node.js / CLI (Anthropic Modelleri)',
    osSupport: 'Windows (WSL/PowerShell), Linux, macOS',
    howToUse: 'Proje dizininde terminalden başlatılır; doğal dille görev verilerek çoklu dosya düzenleme ve hata ayıklama yapılır.',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    purpose: 'Kod yazarken gerçek zamanlı otomatik tamamlama, birim testi üretme ve pull request inceleme asistanı.',
    basedOn: 'IDE Eklentisi (Çoklu LLM Destekli)',
    osSupport: 'Windows, Linux, macOS (VS Code, Visual Studio, JetBrains)',
    howToUse: 'IDE eklenti mağazasından kurulup GitHub hesabıyla oturum açılır; yorum satırından veya sohbetten kod üretilir.',
  },
  {
    id: 'codex-cli',
    name: 'OpenAI Codex CLI',
    purpose: 'Terminal tabanlı kod inceleme, yeniden düzenleme (refactoring) ve komut otomasyonu ajanı.',
    basedOn: 'TypeScript / Rust CLI (OpenAI Modelleri)',
    osSupport: 'Windows, Linux, macOS',
    howToUse: 'Paket yöneticisiyle kurulur; proje klasöründe görev tanımlanarak güvenli onay adımlarıyla kod değişikliği uygulanır.',
  },
  {
    id: 'ollama',
    name: 'Ollama',
    purpose: 'İnternet bağlantısı olmadan kendi bilgisayarında (yerel GPU/RAM) açık kaynaklı LLM’leri çalıştırma aracı.',
    basedOn: 'Go, C++ (llama.cpp)',
    osSupport: 'Windows, Linux, macOS',
    howToUse: 'Kurulduktan sonra terminalden `ollama run llama4` veya `ollama run qwen` komutuyla yerel API (`localhost:11434`) açılır.',
  },
  {
    id: 'v0-lovable-replit',
    name: 'v0 / Lovable / Replit',
    purpose: 'Doğal dil komutlarıyla hızlı arayüz prototipi veya çalışan tam yığın (Full-Stack) web uygulaması üretme.',
    basedOn: 'Bulut Web Platformu (React / Next.js / Çoklu Dil)',
    osSupport: 'Tarayıcı (Windows, Linux, macOS)',
    howToUse: 'Tarayıcı üzerinden istenen ekran ve işlev tarif edilir; üretilen kod canlı önizlenip GitHub’a aktarılır.',
  },
  {
    id: 'archify',
    name: 'Archify (Kod Röntgeni & Mimari Şema)',
    purpose: 'Yapay zeka ajanının kod tabanını okuyup tek HTML dosyasında tıklanabilir mimari şema (10 şema tipi) üretmesini ve döngüsel bağımlılık, yüksek bağlılık, karmaşık fonksiyon ile internal-leak (arka kapı import) ihlallerini kaynak satırıyla tespit etmesini sağlar.',
    basedOn: 'Açık Kaynak CLI / AI Ajan Yeteneği (SKILL.md · llms.txt · Mermaid/HTML)',
    osSupport: 'Windows, Linux, macOS (Claude Code, Cursor, OpenAI Codex)',
    howToUse: 'Claude Code, Cursor veya Codex’e `Install Archify for me by reading raw.githubusercontent.com/tt-a1i/archify/main/llms.txt` komutu verilir; ardından `archify code-analysis check` ile kod röntgeni alınır.',
  },
];

// ==================== C# (.NET) & MS SQL SERVER MODERN EKOSİSTEMİ ====================
export const DOTNET_ORM_TOOLS: DotNetStackItem[] = [
  {
    name: 'Entity Framework Core (EF Core)',
    role: 'Microsoft’un resmi ORM aracı. SQL yazmadan C# sınıfları (LINQ) ile MS SQL Server’da tablo oluşturma (Migrations) ve CRUD işlemleri.',
    basedOn: 'C# / .NET (NuGet: Microsoft.EntityFrameworkCore.SqlServer)',
    howToUse: 'DbContext sınıfı tanımlanıp `Add-Migration` ve `Update-Database` ile veritabanı şeması koddan yönetilir.',
  },
  {
    name: 'Dapper',
    role: 'StackOverflow tarafından geliştirilen mikro-ORM. Ham T-SQL sorgularını neredeyse sıfır gecikmeyle C# nesnelerine dönüştürür.',
    basedOn: 'C# / .NET (NuGet: Dapper)',
    howToUse: '`SqlConnection` üzerinde `await conn.QueryAsync<Product>(sql, new { Id = id })` çağrısıyla yüksek hızlı raporlar çekilir.',
  },
  {
    name: 'Microsoft.Data.SqlClient',
    role: 'MS SQL Server’a en alt seviyede doğrudan bağlanan modern resmi ADO.NET sürücüsü (EF Core ve Dapper da altında bunu kullanır).',
    basedOn: 'C# / .NET (Resmi SQL Server Sürücüsü)',
    howToUse: 'BulkCopy (milyonlarca satır toplu yazma) veya özel stored procedure akışlarında doğrudan `SqlConnection` / `SqlCommand` ile kullanılır.',
  },
];

export const DOTNET_HYBRID_TIP =
  'Gerçek kurumsal .NET projelerinde en verimli yaklaşım “Hibrit Mimari”dir: Veri ekleme, güncelleme, silme (Command) ve tablo şema yönetimi (Migrations) için EF Core kullanılır; milyonlarca satırlık karmaşık raporlama ve yoğun okuma (Query) ekranlarında ise Dapper ile optimize edilmiş T-SQL çalıştırılır.';

export const DOTNET_HELPER_PACKAGES: DotNetStackItem[] = [
  {
    name: 'AutoMapper / Mapster',
    role: 'Veritabanı varlıklarını (Entity) API dışına açılan DTO nesnelerine otomatik eşleyerek elle onlarca atama satırı yazmayı önler.',
    basedOn: 'C# / .NET NuGet Paketi',
    howToUse: 'Profil sınıfında `CreateMap<CreateProductDto, Product>()` tanımlanır ve servislerde `_mapper.Map<T>(source)` çağrılır.',
  },
  {
    name: 'FluentValidation',
    role: 'Model doğrulama kurallarını (boş olamaz, fiyat > 0, e-posta formatı vb.) temiz, okunabilir ve test edilebilir C# sınıflarında toplar.',
    basedOn: 'C# / .NET NuGet Paketi',
    howToUse: '`AbstractValidator<T>` türetilip `RuleFor(x => x.Price).GreaterThan(0)` gibi akıcı kurallar yazılır.',
  },
  {
    name: 'MediatR',
    role: 'CQRS (Okuma/Yazma Ayrımı) mimarisinde Controller ile iş katmanı arasındaki sıkı bağımlılığı kaldırarak istekleri Handler sınıflarına yönlendirir.',
    basedOn: 'C# / Mediator Tasarım Deseni',
    howToUse: 'Controller içinde yalnızca `await _mediator.Send(new CreateProductCommand(...))` çağrılarak ince ve temiz uç noktalar kurulur.',
  },
  {
    name: 'Serilog',
    role: 'Uygulama hatalarını ve olaylarını yapılandırılmış JSON formatında dosyaya, konsola, MS SQL’e veya Seq/Elasticsearch’e kaydeder.',
    basedOn: 'C# / Yapısal Loglama (Structured Logging)',
    howToUse: '`Program.cs` içinde sink hedefleri tanımlanır; `_logger.LogInformation("Sipariş {Id} oluşturuldu", id)` ile aranabilir log tutulur.',
  },
  {
    name: 'Hangfire',
    role: 'Arka planda çalışan zamanlanmış görevler (gece fatura kesme, toplu e-posta gönderme, veri senkronizasyonu) ve canlı izleme paneli sunar.',
    basedOn: 'C# / .NET + MS SQL Server veya Redis Depolama',
    howToUse: '`BackgroundJob.Enqueue(...)` veya `RecurringJob.AddOrUpdate(...)` ile güvenilir arka plan kuyruğu çalıştırılır.',
  },
  {
    name: 'Swashbuckle (Swagger) / Scalar',
    role: 'ASP.NET Core Web API uç noktalarını otomatik OpenAPI dokümantasyonuna çevirir ve tarayıcıdan etkileşimli test ekranı sağlar.',
    basedOn: 'OpenAPI 3.x / .NET Ara Katmanı',
    howToUse: '`Program.cs` içine eklenir; proje çalıştığında `/swagger` veya `/scalar` adresinden tüm API istekleri denenir.',
  },
];

export const DOTNET_AI_LIBRARIES: DotNetStackItem[] = [
  {
    name: 'Microsoft.Extensions.AI',
    role: '.NET uygulamalarında farklı yapay zeka sağlayıcıları (OpenAI, Ollama, Azure vb.) için tek ve standart `IChatClient` soyutlaması sunar.',
    basedOn: 'C# / Resmi .NET Yapay Zeka Soyutlama Katmanı',
    howToUse: 'Dependency Injection’a `IChatClient` kaydedilir; sağlayıcı değişse bile iş katmanı kodu hiç değişmeden çalışır.',
  },
  {
    name: 'Semantic Kernel',
    role: 'Microsoft’un C# için açık kaynaklı yapay zeka orkestrasyon SDK’sı; LLM’leri kendi C# metotlarına (Plugin) ve SQL veritabanına bağlar.',
    basedOn: 'C# / Python / Java (Microsoft)',
    howToUse: 'C# metotları `[KernelFunction]` ile işaretlenerek yapay zekanın gerektiğinde gerçek kurumsal fonksiyonları çağırması sağlanır.',
  },
  {
    name: 'ML.NET',
    role: 'Python’a geçmeden doğrudan C# ile makine öğrenmesi modelleri (fiyat tahmini, anomali tespiti, duygu analizi) eğitme çatısı.',
    basedOn: 'C# / C++ (.NET Ekosistemi)',
    howToUse: 'Visual Studio Model Builder aracıyla CSV veya SQL Server verisi gösterilerek otomatik model eğitilip API’ye gömülür.',
  },
  {
    name: 'OpenAI / Azure.AI.OpenAI SDK',
    role: 'Resmi .NET istemci paketleriyle doğrudan sohbet tamamlama, gömme vektörleri (embeddings) ve ses/görsel uç noktalarına erişim.',
    basedOn: 'C# / .NET Resmi NuGet Paketleri',
    howToUse: 'API anahtarı güvenli ortam değişkeninden okunarak `ChatClient` üzerinden akışlı (streaming) yanıtlar alınır.',
  },
];

export const DOTNET_IDE_PLUGINS: DotNetStackItem[] = [
  {
    name: 'GitHub Copilot (Visual Studio)',
    role: 'Visual Studio içine doğrudan gömülü yapay zeka kod tamamlama, sohbet, hata ayıklama ve birim testi oluşturma eklentisi.',
    basedOn: 'Visual Studio Dahili Eklenti',
    howToUse: 'Visual Studio Installer üzerinden etkinleştirilir; çözüm genelindeki C# sınıflarını bağlam olarak anlayıp kod önerir.',
  },
  {
    name: 'Visual Studio IntelliCode',
    role: 'Binlerce açık kaynak C# projesinden öğrenilmiş bağlam duyarlı akıllı tamamlama ve tekrar eden düzenlemeleri otomatik algılama.',
    basedOn: 'Microsoft Yerel ML Modeli',
    howToUse: 'Visual Studio ile birlikte gelir; yıldızlı en olası metot önerilerini listenin en üstünde çevrimdışı sunar.',
  },
  {
    name: 'SSMS Copilot & SQL AI Asistanları',
    role: 'SQL Server Management Studio içinde doğal Türkçe/İngilizce cümleleri T-SQL sorgusuna çevirme ve yavaş sorguları optimize etme.',
    basedOn: 'SSMS / Azure Data Studio Eklentileri',
    howToUse: 'Tablo şemasını okuyarak JOIN, CTE ve indeks önerileri üretir; karmaşık hata mesajlarını anlaşılır şekilde açıklar.',
  },
];

// ==================== ADIM ADIM ASP.NET CORE WEB API (AUTOMAPPER + FLUENTVALIDATION + SERILOG + GLOBALEXCEPTIONHANDLER) ====================
export const ASPNET_API_WALKTHROUGH: ApiWalkthroughStep[] = [
  {
    stepNumber: 1,
    title: 'Gerekli NuGet Paketlerini Kurma',
    fileName: 'Terminal (.NET CLI)',
    explanation:
      'ASP.NET Core Web API projesinde AutoMapper, FluentValidation ve yapısal hata loglama için Serilog.AspNetCore + Serilog.Sinks.File paketlerini yüklüyoruz.',
    codeLang: 'javascript',
    code: `dotnet add package AutoMapper
dotnet add package FluentValidation.DependencyInjectionExtensions
dotnet add package Serilog.AspNetCore
dotnet add package Serilog.Sinks.File`,
  },
  {
    stepNumber: 2,
    title: 'Veritabanı Varlığı (Entity) ve DTO Sınıfları',
    fileName: 'Models/ProductModels.cs',
    explanation:
      'Veritabanı tablosunu (Product) doğrudan dış dünyaya açmak güvenlik riski doğurur. Girdi için CreateProductDto, yanıt için ProductResponseDto kullanırız.',
    codeLang: 'csharp',
    code: `// Veritabanı tablosunu temsil eden Entity
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Stock { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

// İstemciden (Client) gelen veri modeli
public record CreateProductDto(string Name, decimal Price, int Stock);

// İstemciye döndürülen güvenli yanıt modeli
public record ProductResponseDto(int Id, string Name, decimal Price, int Stock);`,
  },
  {
    stepNumber: 3,
    title: 'AutoMapper Eşleme Profili',
    fileName: 'Mappings/MappingProfile.cs',
    explanation:
      'CreateProductDto nesnesinin Product varlığına, Product varlığının ise ProductResponseDto yanıtına nasıl dönüştürüleceğini tek bir profilde tanımlıyoruz.',
    codeLang: 'csharp',
    code: `using AutoMapper;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<CreateProductDto, Product>();
        CreateMap<Product, ProductResponseDto>();
    }
}`,
  },
  {
    stepNumber: 4,
    title: 'FluentValidation Doğrulama Kuralları',
    fileName: 'Validators/CreateProductValidator.cs',
    explanation:
      'Ürün adı, fiyat ve stok kurallarını Controller içine if blokları yığmadan ayrı, okunabilir ve test edilebilir bir Validator sınıfında topluyoruz.',
    codeLang: 'csharp',
    code: `using FluentValidation;

public class CreateProductValidator : AbstractValidator<CreateProductDto>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Ürün adı boş bırakılamaz.")
            .MinimumLength(3).WithMessage("Ürün adı en az 3 karakter olmalıdır.")
            .MaximumLength(100).WithMessage("Ürün adı en fazla 100 karakter olabilir.");

        RuleFor(x => x.Price)
            .GreaterThan(0).WithMessage("Ürün fiyatı 0'dan büyük olmalıdır.");

        RuleFor(x => x.Stock)
            .GreaterThanOrEqualTo(0).WithMessage("Stok miktarı negatif olamaz.");
    }
}`,
  },
  {
    stepNumber: 5,
    title: 'GlobalExceptionHandler Middleware & Serilog',
    fileName: 'Middleware/GlobalExceptionHandler.cs',
    explanation:
      'Tüm yakalanmayan hataları tek merkezde yakalar, Serilog ile TraceId/Path bağlamıyla kaydeder ve üretimde hassas stack trace sızdırmadan tutarlı JSON döner.',
    codeLang: 'csharp',
    code: `using System.Diagnostics;
using System.Net;
using System.Text.Json;
using Serilog;

public record ApiErrorResponse(
    int StatusCode,
    string ErrorCode,
    string Message,
    string TraceId,
    DateTime TimestampUtc,
    string? Details = null);

public class GlobalExceptionHandler(
    RequestDelegate next,
    IHostEnvironment env)
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }

    private async Task HandleExceptionAsync(HttpContext context, Exception ex)
    {
        var traceId = Activity.Current?.Id ?? context.TraceIdentifier;

        // Serilog ile yapısal (structured) hata loglama
        Log.ForContext("TraceId", traceId)
           .ForContext("RequestMethod", context.Request.Method)
           .ForContext("RequestPath", context.Request.Path.Value)
           .Error(ex, "İşlenmeyen hata yakalandı: {ExceptionType}", ex.GetType().Name);

        var (statusCode, errorCode, clientMessage) = ex switch
        {
            KeyNotFoundException => (
                (int)HttpStatusCode.NotFound,
                "RESOURCE_NOT_FOUND",
                "İstenen kaynak bulunamadı."
            ),
            ArgumentException or InvalidOperationException => (
                (int)HttpStatusCode.BadRequest,
                "INVALID_REQUEST",
                ex.Message
            ),
            UnauthorizedAccessException => (
                (int)HttpStatusCode.Unauthorized,
                "UNAUTHORIZED",
                "Bu işlem için yetkiniz bulunmuyor."
            ),
            _ => (
                (int)HttpStatusCode.InternalServerError,
                "INTERNAL_SERVER_ERROR",
                "Sunucu tarafında beklenmeyen bir hata oluştu."
            )
        };

        var payload = new ApiErrorResponse(
            StatusCode: statusCode,
            ErrorCode: errorCode,
            Message: clientMessage,
            TraceId: traceId,
            TimestampUtc: DateTime.UtcNow,
            Details: env.IsDevelopment() ? ex.Message : null
        );

        context.Response.ContentType = "application/json";
        context.Response.StatusCode = statusCode;
        await context.Response.WriteAsync(JsonSerializer.Serialize(payload, JsonOptions));
    }
}`,
  },
  {
    stepNumber: 6,
    title: 'Program.cs (Serilog + Middleware Kaydı)',
    fileName: 'Program.cs',
    explanation:
      'Serilog yapılandırılır ve GlobalExceptionHandler hattın en başına (UseMiddleware) eklenir; böylece sonraki tüm katmanlardaki hatalar eksiksiz yakalanır.',
    codeLang: 'csharp',
    code: `using FluentValidation;
using Serilog;

Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .Enrich.FromLogContext()
    .WriteTo.Console()
    .WriteTo.File("logs/api-.log", rollingInterval: RollingInterval.Day)
    .CreateLogger();

try
{
    var builder = WebApplication.CreateBuilder(args);
    builder.Host.UseSerilog();

    builder.Services.AddControllers();
    builder.Services.AddEndpointsApiExplorer();
    builder.Services.AddSwaggerGen();

    // AutoMapper ve FluentValidation otomatik kayıt
    builder.Services.AddAutoMapper(typeof(MappingProfile));
    builder.Services.AddValidatorsFromAssemblyContaining<CreateProductValidator>();

    var app = builder.Build();

    // Tüm yakalanmayan hatalar için hattın en başına eklenir
    app.UseMiddleware<GlobalExceptionHandler>();
    app.UseSerilogRequestLogging();

    app.UseSwagger();
    app.UseSwaggerUI();
    app.MapControllers();
    app.Run();
}
finally
{
    Log.CloseAndFlush();
}`,
  },
  {
    stepNumber: 7,
    title: 'ProductsController (Temiz Hata Akışı)',
    fileName: 'Controllers/ProductsController.cs',
    explanation:
      'Controller içinde tekrarlayan try/catch blokları yazılmaz; eksik kayıtta KeyNotFoundException fırlatılır ve GlobalExceptionHandler bunu tutarlı 404 JSON yanıtına çevirir.',
    codeLang: 'csharp',
    code: `using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(
    IMapper mapper,
    IValidator<CreateProductDto> validator) : ControllerBase
{
    private static readonly List<Product> _products = [];

    [HttpGet("{id:int}")]
    public IActionResult GetById(int id)
    {
        var product = _products.FirstOrDefault(p => p.Id == id)
            ?? throw new KeyNotFoundException($"Ürün #{id} bulunamadı.");

        return Ok(mapper.Map<ProductResponseDto>(product));
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateProductDto dto)
    {
        var validation = await validator.ValidateAsync(dto);
        if (!validation.IsValid)
        {
            var errors = validation.Errors
                .Select(e => new { Field = e.PropertyName, Message = e.ErrorMessage });
            return BadRequest(new { Errors = errors });
        }

        var product = mapper.Map<Product>(dto);
        product.Id = _products.Count + 1;
        _products.Add(product);

        var response = mapper.Map<ProductResponseDto>(product);
        return CreatedAtAction(nameof(GetById), new { id = response.Id }, response);
    }
}`,
  },
];

export const ASPNET_SAMPLE_ERROR_JSON = `// Geçersiz istek: { "name": "AB", "price": -50, "stock": -2 }
// HTTP 400 Bad Request (FluentValidation):
{
  "errors": [
    { "field": "Name",  "message": "Ürün adı en az 3 karakter olmalıdır." },
    { "field": "Price", "message": "Ürün fiyatı 0'dan büyük olmalıdır." },
    { "field": "Stock", "message": "Stok miktarı negatif olamaz." }
  ]
}`;

export const ASPNET_GLOBAL_EXCEPTION_JSON = `// Beklenmeyen sunucu hatası (HTTP 500 - GlobalExceptionHandler):
{
  "statusCode": 500,
  "errorCode": "INTERNAL_SERVER_ERROR",
  "message": "Sunucu tarafında beklenmeyen bir hata oluştu.",
  "traceId": "00-7f9a3e2c4b81d0f1a2b3c4d5e6f70819-4c2d1e0f9a8b7c6d-00",
  "timestampUtc": "2026-12-05T12:04:18.412Z",
  "details": null
}`;

export const ASPNET_SERILOG_SAMPLE = `[12:04:18 ERR] İşlenmeyen hata yakalandı: SqlException
  TraceId:       "00-7f9a3e2c4b81d0f1a2b3c4d5e6f70819-..."
  RequestMethod: "POST"
  RequestPath:   "/api/products"
  FileSink:      "logs/api-20261205.log"`;

