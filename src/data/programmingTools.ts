export type ToolCategoryId =
  | 'all'
  | 'ide'
  | 'database'
  | 'devops'
  | 'testing'
  | 'design_pm';

export interface ProgrammingTool {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<ToolCategoryId, 'all'>;
  categoryLabel: string;
  license: string;
  platforms: string;
  resourceFootprint: 'Hafif' | 'Orta' | 'Yüksek';
  learningCurve: 'Kolay' | 'Orta' | 'İleri';
  supportedTech: string;
  whatItDoes: string;
  keyFeatures: string[];
  advantages: string[];
  disadvantages: string[];
  bestFor: string;
  alternatives: string[];
}

export const TOOL_CATEGORIES: { id: ToolCategoryId; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'ide', label: 'IDE & Kod Editörleri' },
  { id: 'database', label: 'Veritabanı Araçları' },
  { id: 'devops', label: 'Sürüm Kontrolü & DevOps' },
  { id: 'testing', label: 'API & Test Araçları' },
  { id: 'design_pm', label: 'Tasarım & Proje Yönetimi' },
];

export const PROGRAMMING_TOOLS: ProgrammingTool[] = [
  {
    id: 'vscode',
    name: 'Visual Studio Code (VS Code)',
    shortName: 'VS Code',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Ücretsiz (Açık kaynak çekirdek)',
    platforms: 'Windows, macOS, Linux, Web',
    resourceFootprint: 'Hafif',
    learningCurve: 'Kolay',
    supportedTech: 'JS/TS, Python, C/C++, C#, Java, PHP, SQL, Go, Rust',
    whatItDoes:
      'Microsoft tarafından geliştirilen, eklenti ekosistemi sayesinde neredeyse her programlama diline uyum sağlayabilen hızlı ve modüler bir kaynak kod editörüdür.',
    keyFeatures: [
      'IntelliSense ile akıllı kod tamamlama ve tip çıkarımı',
      'Dahili terminal, Git paneli ve adım adım hata ayıklayıcı (Debugger)',
      'On binlerce eklenti (Prettier, ESLint, Python, C/C++, Docker, Remote SSH)',
      'Remote Containers ve WSL ile doğrudan uzak sunucuda geliştirme',
    ],
    advantages: [
      'Tamamen ücretsizdir ve açılış hızı geleneksel ağır IDE’lere göre çok yüksektir.',
      'Tek bir araçla web, backend, betik ve veri bilimi projeleri yönetilebilir.',
      'Dev eklenti pazarı sayesinde yeni çıkan dil ve çerçeveler günler içinde desteklenir.',
      'JSON tabanlı ayarları senkronize ederek farklı bilgisayarlarda aynı ortamı kurar.',
    ],
    disadvantages: [
      'Kutudan çıktığı anda tam bir IDE değildir; C#, Java veya C++ için birden fazla eklenti ve derleyici ayarı gerekir.',
      'Çok sayıda eklenti kurulduğunda RAM tüketimi artar ve başlangıç yavaşlayabilir.',
      'Büyük kurumsal Java/C# çözümlerinde derin yeniden düzenleme (refactoring) yetenekleri IntelliJ veya Visual Studio kadar kapsamlı değildir.',
    ],
    bestFor:
      'Web (JavaScript/TypeScript, PHP), Python, çok dilli projeler ve hızlı, özelleştirilebilir bir çalışma ortamı isteyen öğrenciler ile profesyonel geliştiriciler.',
    alternatives: ['Cursor', 'Zed', 'Sublime Text', 'Neovim'],
  },
  {
    id: 'intellij-idea',
    name: 'IntelliJ IDEA',
    shortName: 'IntelliJ',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Community (Ücretsiz) / Ultimate (Ücretli · Öğrenciye Ücretsiz)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Yüksek',
    learningCurve: 'Orta',
    supportedTech: 'Java, Kotlin, Scala, Spring Boot, SQL, JS/TS (Ultimate)',
    whatItDoes:
      'JetBrains tarafından geliştirilen, özellikle Java ve JVM ekosistemi için derin kod analizi, otomatik yeniden düzenleme ve akıllı hata tespiti sunan tam donanımlı bir IDE’dir.',
    keyFeatures: [
      'Derleme öncesi anlık statik kod analizi ve akıllı düzeltme önerileri',
      'Güvenli yeniden düzenleme (Rename, Extract Method, Move Class)',
      'Maven/Gradle bağımlılık yönetimi, JUnit test koşucusu ve dahili veritabanı aracı (Ultimate)',
      'Spring Boot, Hibernate ve mikroservis mimarileri için yerleşik şablonlar',
    ],
    advantages: [
      'Projenin tamamını indeksleyerek hatayı daha kodu çalıştırmadan yakalar.',
      'Büyük nesne yönelimli projelerde sınıf ve metot gezinmesi benzersiz derecede hızlıdır.',
      'Üniversite e-postasıyla JetBrains eğitim lisansı üzerinden Ultimate sürümü ücretsiz kullanılabilir.',
      'Dahili Git çakışma çözücüsü (3-way merge) sektörün en rahat arayüzlerinden biridir.',
    ],
    disadvantages: [
      'Yüksek RAM ve CPU tüketir; eski veya düşük bellekli bilgisayarlarda indeksleme sırasında yavaşlayabilir.',
      'Web teknolojileri, Spring ve veritabanı eklentileri için ücretli Ultimate lisansı gerekir.',
      'Kısayol ve menü zenginliği yeni başlayanlar için ilk haftalarda karmaşık görünebilir.',
    ],
    bestFor:
      'Java, Kotlin, Spring Boot ile kurumsal backend geliştirenler ve yazılım mühendisliği derslerinde temiz mimari, SOLID ve JUnit testleri uygulayanlar.',
    alternatives: ['Eclipse', 'Apache NetBeans', 'VS Code (Java Pack)'],
  },
  {
    id: 'visual-studio',
    name: 'Microsoft Visual Studio',
    shortName: 'Visual Studio',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Community (Ücretsiz) / Professional & Enterprise (Ücretli)',
    platforms: 'Windows (tam sürüm)',
    resourceFootprint: 'Yüksek',
    learningCurve: 'Orta',
    supportedTech: 'C#, .NET, ASP.NET Core, C++, SQL Server, Blazor, MAUI',
    whatItDoes:
      'Microsoft’un .NET, C# ve C++ geliştirme için sunduğu; görsel arayüz tasarımcısı, performans profilleyicisi ve ileri düzey hata ayıklayıcısı içeren kurumsal IDE’sidir.',
    keyFeatures: [
      'Sürükle-bırak WinForms/WPF tasarımcısı ve Hot Reload canlı önizleme',
      'Bellek (Memory) ve işlemci (CPU) profilleyicisi ile darboğaz analizi',
      'NuGet paket yöneticisi, Entity Framework araçları ve SQL Server veri araçları',
      'MSVC derleyicisiyle yerel Windows C++ ve oyun motoru (Unreal/Unity) entegrasyonu',
    ],
    advantages: [
      'C# ve .NET projelerinde tek tıkla derleme, hata ayıklama ve yayınlama konforu sunar.',
      'Hata ayıklayıcısı (Debugger), koşul kesme noktaları ve canlı değişken inceleme konusunda liderdir.',
      'Community sürümü öğrenciler, bireysel geliştiriciler ve açık kaynak projeler için ücretsizdir.',
      'C++ bellek sızıntısı ve işaretçi hatalarını görsel araçlarla tespit etmeyi kolaylaştırır.',
    ],
    disadvantages: [
      'Kurulum boyutu yüksektir (seçilen iş yüklerine göre 15–40 GB disk alanı ister).',
      'Yalnızca Windows üzerinde tam destek sunar; macOS sürümü sonlandırılmıştır.',
      'Python veya frontend ağırlıklı projelerde gereksiz derecede ağır kalır.',
    ],
    bestFor:
      'C#, ASP.NET Core, masaüstü Windows uygulamaları, Unity/Unreal C++ oyun geliştirme ve Microsoft SQL Server tabanlı kurumsal projeler.',
    alternatives: ['JetBrains Rider', 'VS Code + C# Dev Kit'],
  },
  {
    id: 'pycharm',
    name: 'PyCharm',
    shortName: 'PyCharm',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Community (Ücretsiz) / Professional (Ücretli · Öğrenciye Ücretsiz)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Yüksek',
    learningCurve: 'Kolay',
    supportedTech: 'Python, Django, FastAPI, Flask, Jupyter, SQL, NumPy/Pandas',
    whatItDoes:
      'Yalnızca Python ve veri bilimi/web ekosistemi için özelleştirilmiş, sanal ortam (venv/conda) yönetimini otomatikleştiren kapsamlı bir JetBrains IDE’sidir.',
    keyFeatures: [
      'Otomatik virtualenv, Conda ve Poetry ortam kurulumu',
      'PEP 8 stil uyumu, tip ipucu (type hint) denetimi ve akıllı yeniden düzenleme',
      'pytest ve unittest için görsel test koşucusu ve kapsam (coverage) raporu',
      'Professional sürümde Jupyter Notebook, bilimsel veri görüntüleyici ve Django desteği',
    ],
    advantages: [
      'Python yorumlayıcısı ve paket çakışmalarını yeni başlayanlar için büyük ölçüde otomatik çözer.',
      'Hata ayıklama sırasında listeleri, sözlükleri ve DataFrame tablolarını görsel olarak inceletir.',
      'Büyük Python kod tabanlarında dinamik tiplere rağmen güçlü kod tamamlama sağlar.',
      'IntelliJ ile aynı kısayol felsefesini paylaştığı için geçiş kolaydır.',
    ],
    disadvantages: [
      'Küçük bir Python betiğini hızla açıp çalıştırmak için VS Code’a göre hantal kalır.',
      'Web çatıları (Django/FastAPI) ve veritabanı araçları ücretsiz Community sürümünde yoktur.',
      'Yüksek bellek kullanımı nedeniyle 8 GB altı sistemlerde zorlanabilir.',
    ],
    bestFor:
      'Orta ve büyük ölçekli Python backend, veri analizi, makine öğrenmesi ve test güdümlü Python projeleri.',
    alternatives: ['VS Code (Python)', 'JupyterLab', 'Spyder'],
  },
  {
    id: 'eclipse',
    name: 'Eclipse IDE',
    shortName: 'Eclipse',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Tamamen Ücretsiz ve Açık Kaynak (EPL)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Orta',
    learningCurve: 'Orta',
    supportedTech: 'Java, Jakarta EE, C/C++ (CDT), PHP, Gömülü Sistemler',
    whatItDoes:
      'Açık kaynaklı, eklenti mimarisi üzerine kurulu, özellikle üniversitelerde ve kurumsal Java/gömülü C projelerinde uzun yıllardır kullanılan çok amaçlı bir IDE’dir.',
    keyFeatures: [
      'Artımlı (incremental) derleyici ile kaydeder kaydetmez hata bildirimi',
      'Çalışma alanı (Workspace) ve perspektif (Perspective) tabanlı pencere düzeni',
      'STM32CubeIDE gibi birçok gömülü sistem aracının temel platformu',
      'Tamamen ücretsiz kurumsal Java EE ve web sunucusu eklentileri',
    ],
    advantages: [
      'Ticari projelerde bile hiçbir lisans ücreti gerektirmez; tüm özellikleri açıktır.',
      'Gömülü yazılım (mikrodenetleyici C/C++) dünyasında standart altyapıdır.',
      'Büyük kurumsal projelerde yıllar içinde olgunlaşmış çok geniş eklenti arşivi vardır.',
    ],
    disadvantages: [
      'Arayüzü modern editörlere kıyasla eski ve karmaşık hissedebilir.',
      'Eklenti uyumluluğu ve çalışma alanı (workspace) ayarları zaman zaman bozulabilir.',
      'Yeni nesil Java geliştiricileri arasında yerini büyük ölçüde IntelliJ IDEA’ya bırakmıştır.',
    ],
    bestFor:
      'Lisans maliyeti olmadan tam kurumsal Java EE geliştirenler ve STM32/ARM gibi gömülü C sistemleri üzerinde çalışan mühendisler.',
    alternatives: ['IntelliJ IDEA', 'Apache NetBeans'],
  },
  {
    id: 'neovim',
    name: 'Neovim / Vim',
    shortName: 'Neovim',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Tamamen Ücretsiz ve Açık Kaynak (Apache 2.0)',
    platforms: 'Linux, macOS, Windows (Terminal)',
    resourceFootprint: 'Hafif',
    learningCurve: 'İleri',
    supportedTech: 'Tüm diller (LSP & Tree-sitter üzerinden)',
    whatItDoes:
      'Tamamen klavye odaklı, terminal içinde milisaniyeler içinde açılan ve Lua betikleriyle tam teşekküllü bir IDE’ye dönüştürülebilen ultra hafif metin editörüdür.',
    keyFeatures: [
      'Modlu düzenleme (Normal, Insert, Visual, Command) ile farenin hiç kullanılmaması',
      'Yerleşik LSP istemcisi ve Tree-sitter ile anlık sözdizimi ağacı renklendirmesi',
      'SSH ile bağlanılan uzak Linux sunucularında doğrudan çalışma',
      'Lua ile sınırsız özelleştirme ve milisaniye düzeyinde tepki süresi',
    ],
    advantages: [
      'Neredeyse hiç RAM tüketmez (birkaç on MB); eski cihazlarda ve sunucularda ışık hızındadır.',
      'Klavye kısayollarına alışınca kod düzenleme ve dosya geçiş hızı olağanüstü artar.',
      'Tüm Linux/Unix sunucularında Vim ailesi kurulu geldiği için sistem yönetiminde büyük avantaj sağlar.',
    ],
    disadvantages: [
      'Öğrenme eğrisi çok diktir; ilk birkaç hafta üretkenlik belirgin biçimde düşer.',
      'Eklenti ve LSP yapılandırmasını elle kurmak ve bakımını yapmak zaman alır.',
      'Görsel tasarım araçları veya sürükle-bırak hata ayıklama panelleri sınırlıdır.',
    ],
    bestFor:
      'Linux/sistem programcıları, DevOps mühendisleri ve terminal hızını seven ileri düzey geliştiriciler.',
    alternatives: ['Helix', 'Emacs', 'VS Code (Vim eklentisi)'],
  },
  {
    id: 'xcode',
    name: 'Apple Xcode',
    shortName: 'Xcode',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Ücretsiz (App Store yayını için Apple Developer hesabı gerekir)',
    platforms: 'Yalnızca macOS',
    resourceFootprint: 'Yüksek',
    learningCurve: 'Orta',
    supportedTech: 'Swift, SwiftUI, Objective-C, C/C++, Metal',
    whatItDoes:
      'Apple’ın iOS, iPadOS, macOS, watchOS ve visionOS uygulamaları geliştirmek, simüle etmek ve App Store’a yüklemek için sunduğu resmi IDE’sidir.',
    keyFeatures: [
      'SwiftUI canlı önizleme (Canvas) ile arayüzü kod yazarken anlık görme',
      'Yerleşik iPhone, iPad, Apple Watch simülatörleri',
      'Instruments ile pil, bellek, ağ ve GPU performans analizi',
      'Doğrudan App Store Connect ve TestFlight dağıtım entegrasyonu',
    ],
    advantages: [
      'Apple donanımları ve yeni iOS sürümleriyle sıfır gecikmeyle %100 uyumludur.',
      'Instruments profilleme araçları mobil performans optimizasyonunda çok güçlüdür.',
      'Swift derleyicisi ve simülatörler tek bir resmi paket içinde gelir.',
    ],
    disadvantages: [
      'Yalnızca macOS işletim sisteminde çalışır; Windows veya Linux desteği yoktur.',
      'Kurulum ve simülatör imajları 25–40 GB’ı aşan disk alanı kaplar.',
      'Cross-platform dışındaki genel backend/web geliştirme için uygun değildir.',
    ],
    bestFor:
      'iOS, macOS veya Apple ekosistemi için yerel (native) mobil ve masaüstü uygulama geliştiren mühendisler.',
    alternatives: ['Android Studio (Kotlin Multiplatform)', 'VS Code (Flutter/React Native)'],
  },
  {
    id: 'android-studio',
    name: 'Android Studio',
    shortName: 'Android Studio',
    category: 'ide',
    categoryLabel: 'IDE & Kod Editörleri',
    license: 'Ücretsiz ve Açık Kaynak (Apache 2.0)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Yüksek',
    learningCurve: 'Orta',
    supportedTech: 'Kotlin, Java, Jetpack Compose, Flutter/Dart, C++ (NDK)',
    whatItDoes:
      'Google’ın IntelliJ altyapısı üzerine inşa ettiği, Android mobil uygulama geliştirme, emülatör testi ve APK/AAB paketleme için resmi geliştirme ortamıdır.',
    keyFeatures: [
      'Jetpack Compose canlı önizleme ve Layout Inspector hiyerarşi denetleyici',
      'Farklı ekran boyutu ve Android sürümleri için sanal cihaz emülatörü (AVD)',
      'Logcat anlık log izleyicisi, ağ ve enerji tüketimi profilleyicisi',
      'Gradle tabanlı çoklu sürüm (debug/release) derleme otomasyonu',
    ],
    advantages: [
      'IntelliJ tabanlı olduğu için Kotlin ve Java kod analizi son derece güçlüdür.',
      'Fiziksel telefon olmadan onlarca farklı cihaz profilinde test yapılabilir.',
      'Google Play dağıtım gereksinimleri ve güvenlik uyarılarıyla doğrudan entegredir.',
    ],
    disadvantages: [
      'Emülatör ve Gradle birlikte çalıştığında 16 GB RAM’i kolayca doldurabilir.',
      'İlk kurulumda SDK paketleri ve Gradle bağımlılıkları uzun sürebilir.',
      'Emülatör sanallaştırma (HAXM/KVM) ayarları bazı bilgisayarlarda sorun çıkarabilir.',
    ],
    bestFor:
      'Kotlin veya Java ile Android mobil uygulama ve Flutter tabanlı çapraz platform mobil projeler.',
    alternatives: ['VS Code (Flutter)', 'Xcode (iOS)'],
  },
  {
    id: 'ssms',
    name: 'SQL Server Management Studio (SSMS)',
    shortName: 'SSMS',
    category: 'database',
    categoryLabel: 'Veritabanı Araçları',
    license: 'Ücretsiz',
    platforms: 'Yalnızca Windows',
    resourceFootprint: 'Orta',
    learningCurve: 'Kolay',
    supportedTech: 'Microsoft SQL Server, T-SQL, Azure SQL',
    whatItDoes:
      'Microsoft SQL Server veritabanlarını görsel olarak yönetmek, T-SQL sorguları yazmak, yedekleme/yetkilendirme yapmak ve sorgu yürütme planlarını incelemek için kullanılan resmi araçtır.',
    keyFeatures: [
      'Object Explorer ile tablo, görünüm (View), saklı yordam ve tetikleyici yönetimi',
      'Görsel Yürütme Planı (Execution Plan) ile yavaş sorgu ve indeks darboğazı analizi',
      'SQL Server Agent görev zamanlama, yedekleme (Backup/Restore) ve güvenlik rolleri',
      'ER diyagram oluşturucu ve veri içe/dışa aktarma sihirbazları',
    ],
    advantages: [
      'Microsoft SQL Server’ın her yönetim ve performans özelliğini eksiksiz destekler.',
      'Görsel tablo tasarımı ve yürütme planları veritabanı optimizasyonunu çok kolaylaştırır.',
      'Tamamen ücretsizdir ve kurumsal .NET/SQL Server ekosisteminde standarttır.',
    ],
    disadvantages: [
      'Yalnızca Windows üzerinde çalışır (macOS ve Linux desteği yoktur).',
      'Sadece Microsoft SQL Server ailesine bağlanır; PostgreSQL, MySQL veya Oracle desteklemez.',
      'Modern kod editörlerine kıyasla arayüzü biraz ağırdır.',
    ],
    bestFor:
      'Microsoft SQL Server ve T-SQL ile çalışan veritabanı yöneticileri, C#/.NET geliştiricileri ve veritabanı dersleri.',
    alternatives: ['Azure Data Studio', 'DBeaver', 'DataGrip'],
  },
  {
    id: 'dbeaver',
    name: 'DBeaver',
    shortName: 'DBeaver',
    category: 'database',
    categoryLabel: 'Veritabanı Araçları',
    license: 'Community (Ücretsiz · Açık Kaynak) / PRO (Ücretli)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Orta',
    learningCurve: 'Kolay',
    supportedTech: 'PostgreSQL, MySQL, Oracle, SQL Server, SQLite, MariaDB, 80+ VTYS',
    whatItDoes:
      'Tek bir masaüstü uygulamasından neredeyse tüm ilişkisel (ve PRO sürümde NoSQL) veritabanlarına bağlanıp sorgu çalıştırmaya ve şema görselleştirmeye yarayan evrensel veritabanı istemcisidir.',
    keyFeatures: [
      'Otomatik ER (Varlık-İlişki) diyagramı çizimi ve görsel şema gezgini',
      'Otomatik JDBC sürücüsü indirme ile dakikalar içinde veritabanı bağlantısı',
      'CSV, JSON, SQL Insert, Excel biçimlerine gelişmiş veri dışa aktarma',
      'SQL otomatik tamamlama, biçimlendirme ve çoklu sekme çalışma alanı',
    ],
    advantages: [
      'PostgreSQL, MySQL, Oracle, SQL Server ve SQLite için ayrı ayrı program kurma derdini bitirir.',
      'Windows, macOS ve Linux’ta aynı deneyimi sunar; Community sürümü tamamen ücretsizdir.',
      'Tablolar arası yabancı anahtar ilişkilerini otomatik ER diyagramıyla anında görselleştirir.',
    ],
    disadvantages: [
      'Java/Eclipse tabanlı olduğu için çok büyük sonuç kümelerinde bellek kullanımı artabilir.',
      'Her veritabanına özel en derin yönetim araçları (ör. SSMS Agent) kadar özel değildir.',
      'MongoDB/Redis gibi NoSQL bağlantıları yalnızca ücretli PRO sürümde bulunur.',
    ],
    bestFor:
      'Birden fazla veritabanı motoruyla çalışan yazılım mühendisleri, tam yığın geliştiriciler ve SQL öğrenen öğrenciler.',
    alternatives: ['JetBrains DataGrip', 'TablePlus', 'pgAdmin'],
  },
  {
    id: 'pgadmin',
    name: 'pgAdmin 4',
    shortName: 'pgAdmin',
    category: 'database',
    categoryLabel: 'Veritabanı Araçları',
    license: 'Tamamen Ücretsiz ve Açık Kaynak (PostgreSQL Lisansı)',
    platforms: 'Windows, macOS, Linux, Web Tarayıcı',
    resourceFootprint: 'Orta',
    learningCurve: 'Kolay',
    supportedTech: 'PostgreSQL, PL/pgSQL, PostGIS',
    whatItDoes:
      'PostgreSQL veritabanları için geliştirilmiş resmi yönetim, sorgulama, izleme ve görsel şema tasarım platformudur.',
    keyFeatures: [
      'Canlı sunucu panosu: aktif bağlantılar, işlem/sn, bellek ve kilit izleme',
      'Görsel EXPLAIN / ANALYZE sorgu planı çözümleyicisi',
      'ERD aracı, yedekleme/geri yükleme ve rol/yetki yönetimi',
      'Coğrafi veri (PostGIS) sonuçlarını doğrudan harita üzerinde görüntüleme',
    ],
    advantages: [
      'PostgreSQL’in en yeni sürümlerini ve özel veri tiplerini (JSONB, Array, Enum) tam destekler.',
      'Hem masaüstü uygulaması hem de uzak sunucuda web arayüzü olarak çalıştırılabilir.',
      'Ücretsiz ve açık kaynaklıdır; kurumsal PostgreSQL yönetimi için kapsamlıdır.',
    ],
    disadvantages: [
      'Sadece PostgreSQL ile çalışır; başka veritabanlarına bağlanamaz.',
      'Tarayıcı/Electron tabanlı mimarisi nedeniyle yerel uygulamalara göre zaman zaman ağır hissedebilir.',
      'Çok sayıda açık sorgu sekmesinde arayüz yanıt süresi düşebilir.',
    ],
    bestFor:
      'PostgreSQL merkezli projeler, Cloud SQL / Supabase benzeri Postgres yönetim görevleri ve PostGIS projeleri.',
    alternatives: ['DBeaver', 'DataGrip', 'psql (CLI)'],
  },
  {
    id: 'oracle-sqldeveloper',
    name: 'Oracle SQL Developer',
    shortName: 'SQL Developer',
    category: 'database',
    categoryLabel: 'Veritabanı Araçları',
    license: 'Ücretsiz (Oracle Lisansı)',
    platforms: 'Windows, macOS, Linux (ve VS Code Eklentisi)',
    resourceFootprint: 'Orta',
    learningCurve: 'Orta',
    supportedTech: 'Oracle Database, PL/SQL, SQL*Plus',
    whatItDoes:
      'Oracle veritabanlarında SQL ve PL/SQL geliştirme, paket/tetikleyici hata ayıklama ve kurumsal veri modelleme için Oracle’ın sunduğu resmi araçtır.',
    keyFeatures: [
      'PL/SQL saklı yordam, fonksiyon ve paketler için adım adım hata ayıklayıcı',
      'SQL Developer Data Modeler ile mantıksal/fiziksel veritabanı tasarımı',
      'Oracle’a özgü NVL, DECODE, SEQUENCE, CONNECT BY ve performans raporları',
      'Otomatik yürütme planı (Explain Plan) ve DBMS_OUTPUT konsolu',
    ],
    advantages: [
      'Oracle ve PL/SQL’in tüm yerel özelliklerini (paketler, imleçler, istisnalar) eksiksiz tanır.',
      'Bankacılık, telekom ve kamu projelerindeki kurumsal Oracle ortamlarıyla tam uyumludur.',
      'Lisans ücreti olmadan ücretsiz olarak indirilebilir.',
    ],
    disadvantages: [
      'Klasik Java masaüstü arayüzü modern araçlara göre görsel olarak eskidir.',
      'Açılış süresi yavaştır ve yüksek bellek ayırır.',
      'Oracle dışındaki veritabanları için birincil araç değildir.',
    ],
    bestFor:
      'Kurumsal Oracle Database, PL/SQL geliştirme ve üniversite veritabanı yönetim sistemleri dersleri.',
    alternatives: ['DBeaver', 'Toad for Oracle', 'DataGrip'],
  },
  {
    id: 'mysql-workbench',
    name: 'MySQL Workbench',
    shortName: 'MySQL WB',
    category: 'database',
    categoryLabel: 'Veritabanı Araçları',
    license: 'Ücretsiz ve Açık Kaynak (GPL)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Orta',
    learningCurve: 'Kolay',
    supportedTech: 'MySQL, MariaDB (kısmen), SQL',
    whatItDoes:
      'MySQL veritabanları için görsel ER şema modelleme, SQL geliştirme, sunucu yapılandırma ve veri göçü (migration) işlemlerini tek çatıda toplayan resmi araçtır.',
    keyFeatures: [
      'EER (Gelişmiş Varlık-İlişki) diyagramından tek tıkla SQL şeması üretme (Forward Engineering)',
      'Mevcut veritabanından tersine mühendislikle diyagram çıkarma (Reverse Engineering)',
      'Kullanıcı yetkileri, sunucu durumu ve yavaş sorgu günlükleri',
      'Görsel sorgu performans raporu ve CSV/JSON aktarım sihirbazı',
    ],
    advantages: [
      'EER görsel tasarım aracı, veritabanı normalizasyonu ve tablo ilişkilerini öğrenmek için mükemmeldir.',
      'MySQL sunucusuyla birlikte kolayca kurulur ve ücretsizdir.',
      'PHP/Laravel veya Node.js + MySQL projelerinde hızlı şema prototiplemesi sağlar.',
    ],
    disadvantages: [
      'Özellikle yeni macOS ve Linux sürümlerinde zaman zaman kararlılık/çökme sorunları yaşanabilir.',
      'Yalnızca MySQL ekosistemine odaklanır.',
      'Çok büyük sorgu sonuçlarını görüntülerken arayüz donabilir.',
    ],
    bestFor:
      'MySQL kullanan web projeleri, PHP backend geliştiricileri ve görsel EER veritabanı modelleme dersleri.',
    alternatives: ['DBeaver', 'HeidiSQL', 'phpMyAdmin'],
  },
  {
    id: 'git',
    name: 'Git (Dağıtık Sürüm Kontrolü)',
    shortName: 'Git',
    category: 'devops',
    categoryLabel: 'Sürüm Kontrolü & DevOps',
    license: 'Tamamen Ücretsiz ve Açık Kaynak (GPLv2)',
    platforms: 'Windows, macOS, Linux',
    resourceFootprint: 'Hafif',
    learningCurve: 'Orta',
    supportedTech: 'Tüm diller ve tüm proje türleri',
    whatItDoes:
      'Linus Torvalds tarafından 2005’te geliştirilen, kodun her değişikliğini kriptografik SHA-1 kimlikleriyle kaydeden, dal (branch) ve birleştirme (merge) yöneten dağıtık sürüm kontrol sistemidir.',
    keyFeatures: [
      'Her geliştiricinin bilgisayarında tüm proje geçmişinin eksiksiz kopyası',
      'Milisaniyeler içinde yeni dal (git switch -c) açma ve güvenli deneme yapma',
      'İki kişinin aynı dosya üzerindeki değişikliklerini otomatik veya kontrollü birleştirme',
      'Hata çıkan sürümü git bisect ve git revert ile anında izole edip geri alma',
    ],
    advantages: [
      'İnternet bağlantısı olmadan bile tüm commit, dal ve geçmiş işlemleri çalışır.',
      'Yazılım dünyasının tartışmasız evrensel standardıdır; her IDE ve CI/CD aracıyla uyumludur.',
      'Kriptografik özet yapısı sayesinde kod geçmişinin bütünlüğünü garanti eder.',
    ],
    disadvantages: [
      'Rebase, cherry-pick, detached HEAD ve karmaşık merge çakışmaları yeni başlayanları korkutabilir.',
      'Çok büyük ikili (binary) dosyaları (video, 3D model, büyük veri seti) ek araç (Git LFS) olmadan verimli tutmaz.',
      'Komut satırı bayrakları zaman zaman tutarsız ve ezberlemesi zor gelebilir.',
    ],
    bestFor:
      'Tek kişilik okul ödevlerinden binlerce geliştiricili kurumsal projelere kadar istisnasız her yazılım projesi.',
    alternatives: ['Mercurial', 'Subversion (SVN)', 'Perforce (büyük oyun projeleri)'],
  },
  {
    id: 'github',
    name: 'GitHub',
    shortName: 'GitHub',
    category: 'devops',
    categoryLabel: 'Sürüm Kontrolü & DevOps',
    license: 'Freemium (Bireysel & Açık Kaynak Ücretsiz · Ekip Planları Ücretli)',
    platforms: 'Web, Mobil, CLI, Desktop',
    resourceFootprint: 'Hafif',
    learningCurve: 'Kolay',
    supportedTech: 'Git, GitHub Actions CI/CD, Issues, Projects, Pages',
    whatItDoes:
      'Git depolarını bulutta barındıran, Çekme İsteği (Pull Request) ile kod incelemesini yöneten ve GitHub Actions ile otomatik test/dağıtım hatları kuran dünyanın en büyük yazılım iş birliği platformudur.',
    keyFeatures: [
      'Pull Request (PR) ile satır satır kod inceleme ve dal koruma kuralları',
      'GitHub Actions ile her commit’te otomatik derleme, test ve dağıtım (CI/CD)',
      'GitHub Issues, Projects (Kanban) ve Dependabot güvenlik açık taraması',
      'GitHub Pages ile ücretsiz statik web sitesi ve portfolyo yayını',
    ],
    advantages: [
      'Açık kaynak dünyasının merkezi olduğu için geliştirici portfolyosu ve iş başvurularında doğrudan referanstır.',
      'Öğrenciler için GitHub Student Developer Pack ile çok sayıda profesyonel araç ücretsiz sunulur.',
      'CI/CD, güvenlik taraması ve ekip inceleme akışı tek çatı altında çok akıcıdır.',
    ],
    disadvantages: [
      'Tamamen bulut merkezli bir Microsoft platformudur; kurum içi (self-hosted) barındırma yalnızca yüksek maliyetli Enterprise planındadır.',
      'Özel (private) depolarda ücretsiz GitHub Actions dakika kotası sınırlıdır.',
      'Karmaşık kurumsal portföy yönetiminde Jira kadar özelleştirilebilir değildir.',
    ],
    bestFor:
      'Açık kaynak projeler, öğrenci portfolyoları, startup ekipleri ve hızlı CI/CD kurmak isteyen tüm geliştiriciler.',
    alternatives: ['GitLab', 'Bitbucket', 'Gitea / Forgejo'],
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    shortName: 'GitLab',
    category: 'devops',
    categoryLabel: 'Sürüm Kontrolü & DevOps',
    license: 'Açık Çekirdek (Self-Hosted Ücretsiz / SaaS Freemium)',
    platforms: 'Web, Kendi Sunucunda (Self-Hosted)',
    resourceFootprint: 'Orta',
    learningCurve: 'Orta',
    supportedTech: 'Git, GitLab CI/CD, Container Registry, Kubernetes, Security',
    whatItDoes:
      'Kod barındırmadan CI/CD hatlarına, konteyner deposundan güvenlik taramalarına kadar tüm DevSecOps yaşam döngüsünü tek bir platformda birleştiren iş birliği aracıdır.',
    keyFeatures: [
      'Tek .gitlab-ci.yml dosyasıyla son derece güçlü dahili CI/CD boru hatları',
      'Merge Request onay kuralları, kod kalitesi raporları ve dahili Docker Registry',
      'Kurum içi özel sunucuya (On-Premise / Self-Hosted) tam kurulum olanağı',
      'Issue panoları, kilometre taşları ve dağıtım ortamı (Staging/Prod) izleme',
    ],
    advantages: [
      'Bankacılık, savunma ve kamu gibi verisini buluta çıkaramayan kurumlar kendi sunucusunda ücretsiz kurabilir.',
      'CI/CD, paket deposu ve güvenlik taraması harici eklentiye gerek kalmadan yerleşik gelir.',
      'Büyük çok-ekipli kurumlarda rol ve grup izin hiyerarşisi çok detaylıdır.',
    ],
    disadvantages: [
      'Açık kaynak topluluğu ve sosyal portfolyo görünürlüğü GitHub kadar büyük değildir.',
      'Arayüzü çok fazla özellik barındırdığı için yeni başlayanlara kalabalık gelebilir.',
      'Kendi sunucunda barındırırken ciddi RAM ve sistem yönetimi bakımı ister.',
    ],
    bestFor:
      'Veri gizliliği yüksek kurumlar, ileri düzey DevOps boru hatları ve uçtan uca tek platform isteyen mühendislik ekipleri.',
    alternatives: ['GitHub', 'Bitbucket', 'Azure DevOps'],
  },
  {
    id: 'docker',
    name: 'Docker',
    shortName: 'Docker',
    category: 'devops',
    categoryLabel: 'Sürüm Kontrolü & DevOps',
    license: 'Açık Kaynak Motor (Docker Desktop büyük şirketlerde ücretli)',
    platforms: 'Linux (yerel), Windows & macOS (Docker Desktop)',
    resourceFootprint: 'Orta',
    learningCurve: 'Orta',
    supportedTech: 'Linux Konteynerleri, Dockerfile, Docker Compose, Mikroservisler',
    whatItDoes:
      'Bir uygulamayı kodu, çalışma zamanı, kütüphaneleri ve sistem ayarlarıyla birlikte taşınabilir bir konteyner paketine sararak “bende çalışıyordu” sorununu ortadan kaldıran platformdur.',
    keyFeatures: [
      'Dockerfile ile tekrarlanabilir, sürümlenebilir çalışma ortamı tarifi',
      'Docker Compose ile tek komutla uygulama + PostgreSQL + Redis gibi çoklu servis başlatma',
      'Sanal makinelere (VM) kıyasla saniyeler içinde açılan hafif konteyner izolasyonu',
      'CI/CD hatlarında ve bulut sunucularda birebir aynı imajı çalıştırma garantisi',
    ],
    advantages: [
      'Geliştirme, test ve canlı sunucu ortamlarını birebir aynı hâle getirir.',
      'Yeni bir geliştirici 2 gün kurulumla uğraşmak yerine tek komutla projeyi ayağa kaldırır.',
      'Mikroservis mimarisi ve farklı veritabanı sürümlerini temizce denemek için idealdir.',
    ],
    disadvantages: [
      'Windows ve macOS’ta arka planda Linux sanal çekirdeği çalıştırdığı için belirgin RAM tüketir.',
      'Kalıcı veri (Volumes), ağ (Networks) ve güvenlik katmanlarını kavramak başlangıçta zaman ister.',
      'Büyük ticari işletmelerde Docker Desktop için ücretli lisans gerekir.',
    ],
    bestFor:
      'Backend geliştirme, mikroservisler, veritabanı test ortamları ve kurulum hatasını sıfıra indirmek isteyen ekipler.',
    alternatives: ['Podman', 'OrbStack', 'Containerd'],
  },
  {
    id: 'postman',
    name: 'Postman',
    shortName: 'Postman',
    category: 'testing',
    categoryLabel: 'API & Test Araçları',
    license: 'Freemium (Temel özellikler ücretsiz · Ekip özellikleri ücretli)',
    platforms: 'Windows, macOS, Linux, Web',
    resourceFootprint: 'Orta',
    learningCurve: 'Kolay',
    supportedTech: 'REST, GraphQL, WebSocket, gRPC, SOAP, OpenAPI',
    whatItDoes:
      'Backend servislerinin ve web API’lerinin HTTP isteklerini (GET, POST, PUT, DELETE) görsel olarak test etmeye, otomatik test senaryoları yazmaya ve API dokümantasyonu paylaşmaya yarayan araçtır.',
    keyFeatures: [
      'Koleksiyonlar ve ortam değişkenleri (Dev, Staging, Prod) ile düzenli istek arşivi',
      'JavaScript ile yanıt doğrulama testleri (status 200, JSON şema kontrolü)',
      'OAuth 2.0, Bearer Token ve API Key kimlik doğrulama yardımcıları',
      'Otomatik sahte sunucu (Mock Server) ve paylaşılabilir API dokümantasyonu',
    ],
    advantages: [
      'Frontend hazır olmadan backend uç noktalarını (endpoint) saniyeler içinde test etmeyi sağlar.',
      'Ekip içinde tüm API örneklerini tek koleksiyonla paylaşmak iletişimi çok hızlandırır.',
      'Hata ayıklarken başlıkları (Headers), çerezleri ve JSON gövdelerini tertemiz gösterir.',
    ],
    disadvantages: [
      'Son sürümlerde bulut hesabı zorunluluğu ve çevrimdışı kullanım kısıtları eleştiri almaktadır.',
      'Electron tabanlı olduğu için yalnızca birkaç istek atmak için fazla RAM tüketebilir.',
      'Ücretsiz planda ekip içi eşzamanlı koleksiyon çalıştırma kotaları vardır.',
    ],
    bestFor:
      'REST/GraphQL API geliştiren backend ve frontend mühendisleri ile yazılım test uzmanları.',
    alternatives: ['Bruno (açık kaynak/yerel)', 'Insomnia', 'Hoppscotch', 'curl'],
  },
  {
    id: 'figma',
    name: 'Figma',
    shortName: 'Figma',
    category: 'design_pm',
    categoryLabel: 'Tasarım & Proje Yönetimi',
    license: 'Freemium (Bireysel & Eğitim Ücretsiz · Kurumsal Ücretli)',
    platforms: 'Web Tarayıcı, Windows, macOS',
    resourceFootprint: 'Hafif',
    learningCurve: 'Kolay',
    supportedTech: 'UI/UX Prototipleme, Tasarım Sistemleri, CSS/Dev Mode, FigJam',
    whatItDoes:
      'Kullanıcı arayüzü (UI) tasarımı, tıklanabilir etkileşimli prototip üretimi ve tasarımcı-yazılımcı el teslimi (handoff) için gerçek zamanlı iş birliği sunan tasarım platformudur.',
    keyFeatures: [
      'Aynı anda birden fazla kişinin tek tuvalde canlı çalışması',
      'Auto Layout, bileşen (Component) ve renk/tipografi değişkenleriyle tasarım sistemleri',
      'Kod yazmadan müşteriyle test edilebilen tıklanabilir prototipler (Gereksinim doğrulama)',
      'Geliştiriciler için ölçü, boşluk, renk kodu ve CSS değerlerini inceleme',
    ],
    advantages: [
      'Tarayıcıda çalıştığı için işletim sistemi bağımsızdır ve kurulum gerektirmez.',
      'Yazılıma başlamadan ekranları prototiplemek yanlış gereksinim maliyetini büyük ölçüde azaltır.',
      'Öğrenciler için Education planı üzerinden profesyonel özellikler ücretsiz açılır.',
    ],
    disadvantages: [
      'Çevrimdışı (internetsiz) çalışma desteği çok sınırlıdır.',
      'Gelişmiş Dev Mode kod inceleme özellikleri ücretli planlara taşınmıştır.',
      'Çok büyük, yüzlerce ekranlı dosyalarda tarayıcı belleği zorlanabilir.',
    ],
    bestFor:
      'Frontend mühendisleri, UI/UX tasarımcıları ve gereksinim analizinde müşteriyle prototip doğrulayan ekipler.',
    alternatives: ['Penpot (açık kaynak)', 'Adobe XD', 'Sketch (macOS)'],
  },
  {
    id: 'jira',
    name: 'Atlassian Jira',
    shortName: 'Jira',
    category: 'design_pm',
    categoryLabel: 'Tasarım & Proje Yönetimi',
    license: 'Freemium (10 kişiye kadar ücretsiz · Kurumsal ücretli)',
    platforms: 'Web, Mobil',
    resourceFootprint: 'Hafif',
    learningCurve: 'Orta',
    supportedTech: 'Scrum, Kanban, Sprint Planlama, Hata Takibi, Git/CI Entegrasyonu',
    whatItDoes:
      'Çevik yazılım ekiplerinin ürün iş listesini (Product Backlog), kullanıcı hikâyelerini, sprintleri, Kanban WIP sınırlarını ve hata (bug) kayıtlarını yönettiği kurumsal proje takip aracıdır.',
    keyFeatures: [
      'Özelleştirilebilir Scrum ve Kanban panoları (WIP limitleriyle)',
      'Sprint hızı (Velocity), yanma grafiği (Burndown) ve akış süresi raporları',
      'GitHub/GitLab dal ve Pull Request durumlarıyla otomatik kart güncelleme',
      'Epik → Kullanıcı Hikâyesi → Alt Görev hiyerarşisi ve izlenebilirlik',
    ],
    advantages: [
      'Scrum ve Kanban süreçlerini büyük ölçekli ekiplerde disiplinli biçimde uygular.',
      'Her hata kaydını ilgili commit, sürüm ve test sonucuna bağlayarak tam izlenebilirlik sağlar.',
      '10 kişiye kadar olan küçük ekipler ve öğrenci projeleri için ücretsiz bulut planı vardır.',
    ],
    disadvantages: [
      'Aşırı yapılandırıldığında geliştiriciler için bürokrasi ve form doldurma yüküne dönüşebilir.',
      'Arayüzü küçük projeler için gereksiz karmaşıktır; yönetici ayarı gerektirir.',
      'Çok büyük projelerde sayfa geçişleri ağır hissedebilir.',
    ],
    bestFor:
      'Scrum veya Kanban uygulayan profesyonel yazılım ekipleri, ürün sahipleri ve proje yöneticileri.',
    alternatives: ['Linear', 'GitHub Projects', 'Trello', 'Notion'],
  },
];
