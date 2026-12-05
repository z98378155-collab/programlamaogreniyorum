export type MatrixItemKind = 'language' | 'tool';

export type MatrixGoalId =
  | 'all'
  | 'beginner'
  | 'web'
  | 'systems'
  | 'enterprise'
  | 'data-ai'
  | 'mobile-game'
  | 'devops-collab';

export type MatrixDifficulty = 'Başlangıç' | 'Orta' | 'İleri';

export interface DecisionMatrixRow {
  id: string;
  name: string;
  kind: MatrixItemKind;
  categoryId: string;
  categoryTitle: string;
  difficulty: MatrixDifficulty;
  learningPriority: string;
  goals: Exclude<MatrixGoalId, 'all'>[];
  purpose: string;
  advantages: string[];
  disadvantages: string[];
  whoShouldLearn: string;
}

export interface GoalRecommendation {
  id: Exclude<MatrixGoalId, 'all'>;
  label: string;
  headline: string;
  recommendedLanguages: string;
  recommendedTools: string;
  rationale: string;
}

export const MATRIX_GOALS: { id: MatrixGoalId; label: string }[] = [
  { id: 'all', label: 'Tüm Kategoriler' },
  { id: 'beginner', label: 'İlk Kez Başlayanlar' },
  { id: 'web', label: 'Web & Full-Stack' },
  { id: 'enterprise', label: 'Kurumsal Backend' },
  { id: 'data-ai', label: 'Veri, SQL & Yapay Zekâ' },
  { id: 'systems', label: 'Sistem, Gömülü & Performans' },
  { id: 'mobile-game', label: 'Mobil & Oyun' },
  { id: 'devops-collab', label: 'DevOps, Test & Ekip' },
];

export const GOAL_RECOMMENDATIONS: Record<Exclude<MatrixGoalId, 'all'>, GoalRecommendation> = {
  beginner: {
    id: 'beginner',
    label: 'İlk Kez Kodlamaya Başlıyorum',
    headline: 'Temiz sözdizimi ve hızlı geri bildirimle güçlü temel kur',
    recommendedLanguages: 'Python veya C (algoritma temeli için) + SQL',
    recommendedTools: 'VS Code, Git & GitHub, DBeaver',
    rationale:
      'Python karmaşık sözdizimine takılmadan algoritma mantığını hızla kavramayı sağlar; mühendislik temeli için yanında C’nin bellek mantığını ve SQL’in veri sorgulamasını öğrenmek idealdir.',
  },
  web: {
    id: 'web',
    label: 'Web & Full-Stack Geliştirme',
    headline: 'Tarayıcıdan sunucuya tek ekosistemde ürün çıkar',
    recommendedLanguages: 'JavaScript / TypeScript + SQL (+ PHP veya Python)',
    recommendedTools: 'VS Code, Git & GitHub, Postman, Figma, Docker',
    rationale:
      'JavaScript/TypeScript hem frontend (React/Next.js) hem backend (Node.js) yazmanı sağlar. Postman ile API test edip Git + Figma ile gerçek ürün akışını tamamlayabilirsin.',
  },
  enterprise: {
    id: 'enterprise',
    label: 'Kurumsal Backend & Masaüstü',
    headline: 'Bankacılık, ERP ve büyük ölçekli sürdürülebilir sistemler',
    recommendedLanguages: 'Java veya C# + SQL',
    recommendedTools: 'IntelliJ IDEA / Visual Studio, SSMS / Oracle SQL Developer, Docker, Jira',
    rationale:
      'Güçlü tip sistemi, SOLID uyumu ve olgun çerçeveleriyle (Spring Boot, ASP.NET Core) Java ve C#, Türkiye’de ve dünyada kurumsal yazılım mühendisliğinin ana omurgasıdır.',
  },
  'data-ai': {
    id: 'data-ai',
    label: 'Veri Bilimi, SQL & Yapay Zekâ',
    headline: 'Veriyi sorgula, analiz et ve akıllı modeller kur',
    recommendedLanguages: 'Python + SQL',
    recommendedTools: 'PyCharm veya VS Code, DBeaver / pgAdmin, Git & GitHub',
    rationale:
      'SQL kurumsal veriye ulaşmanın vazgeçilmez dilidir; Python ise Pandas, NumPy ve yapay zekâ kütüphaneleriyle veri işlemede açık ara standarttır.',
  },
  systems: {
    id: 'systems',
    label: 'Sistem, Gömülü & Yüksek Performans',
    headline: 'Donanıma yakın, bellek kontrollü ve ışık hızında yazılımlar',
    recommendedLanguages: 'C, C++ (ve modern alternatif olarak Rust)',
    recommendedTools: 'VS Code / Visual Studio / CLion, Git, Linux + Neovim',
    rationale:
      'İşletim sistemleri, mikrodenetleyiciler, sürücüler ve yüksek frekanslı motorlar doğrudan bellek kontrolü gerektirir; C ve C++ bu alanın temelidir.',
  },
  'mobile-game': {
    id: 'mobile-game',
    label: 'Mobil Uygulama & Oyun Geliştirme',
    headline: 'Telefon uygulamaları veya 2D/3D etkileşimli dünyalar inşa et',
    recommendedLanguages: 'Kotlin / Swift / Flutter (Mobil) · C# / C++ (Oyun)',
    recommendedTools: 'Android Studio, Xcode, Visual Studio, Figma, Git',
    rationale:
      'Tek kodla hem Android hem iOS için Flutter/React Native hızlı başlangıç sunar; yerel performans için Kotlin/Swift, 2D/3D oyunlarda Unity (C#) veya Unreal (C++) seçilir.',
  },
  'devops-collab': {
    id: 'devops-collab',
    label: 'DevOps, Test & Mühendislik Ekibi',
    headline: 'Kodun güvenle test edilmesi, paketlenmesi ve 7/24 çalışması',
    recommendedLanguages: 'Python (otomasyon betikleri) + SQL',
    recommendedTools: 'Git & GitHub / GitLab, Docker, Postman, Jira',
    rationale:
      'Hangi programlama dilini yazarsan yaz; sürüm kontrolü (Git), ortam tutarlılığı (Docker), API testi (Postman) ve görev takibi (Jira) profesyonel her ekibin ortak dilidir.',
  },
};

export const DECISION_MATRIX_CATEGORIES: { id: string; title: string; subtitle: string }[] = [
  {
    id: 'cat-systems-lang',
    title: '1. Sistem ve Yüksek Performans Dilleri',
    subtitle: 'Donanıma yakın çalışma, manuel bellek yönetimi ve maksimum hız gerektiren alanlar',
  },
  {
    id: 'cat-enterprise-lang',
    title: '2. Kurumsal ve Çok Amaçlı Backend Dilleri',
    subtitle: 'Güçlü tip güvenliği, büyük ekipler ve uzun ömürlü kurumsal sistemler',
  },
  {
    id: 'cat-web-data-lang',
    title: '3. Web, Betik ve Veri Yönetimi Dilleri',
    subtitle: 'Hızlı ürün geliştirme, tarayıcı arayüzleri, veri analizi ve ilişkisel veritabanları',
  },
  {
    id: 'cat-mobile-lang',
    title: '4. Mobil Uygulama Dilleri ve Çatıları',
    subtitle: 'Android, iOS ve tek kod tabanlı çapraz platform mobil geliştirme',
  },
  {
    id: 'cat-ides',
    title: '5. IDE ve Kod Editörleri',
    subtitle: 'Kod yazma, otomatik tamamlama, yeniden düzenleme ve hata ayıklama ortamları',
  },
  {
    id: 'cat-db-tools',
    title: '6. Veritabanı Yönetim Araçları',
    subtitle: 'SQL sorgulama, şema/ER tasarımı ve veritabanı performans izleme istemcileri',
  },
  {
    id: 'cat-devops-tools',
    title: '7. Sürüm Kontrolü, Konteyner, Test ve Ekip Araçları',
    subtitle: 'Profesyonel yazılım mühendisliği yaşam döngüsünün vazgeçilmez yardımcı uygulamaları',
  },
];

export const DECISION_MATRIX_ROWS: DecisionMatrixRow[] = [
  // 1. Sistem Dilleri
  {
    id: 'm-c',
    name: 'C',
    kind: 'language',
    categoryId: 'cat-systems-lang',
    categoryTitle: 'Sistem ve Yüksek Performans Dilleri',
    difficulty: 'Orta',
    learningPriority: 'Mühendislik Temeli',
    goals: ['beginner', 'systems'],
    purpose: 'İşletim sistemleri, gömülü cihazlar ve bellek düzeyinde yüksek performanslı yazılımlar geliştirir.',
    advantages: [
      'İşaretçi (pointer) ve bellek yapısını öğreterek bilgisayarın gerçekte nasıl çalıştığını kavratır.',
      'Derlenmiş kodu donanıma çok yakındır; çalışma hızı ve kaynak verimliliği olağanüstüdür.',
      'Linux çekirdeği ve mikrodenetleyicilerin (Arduino, STM32) evrensel temel dilidir.',
    ],
    disadvantages: [
      'Manuel bellek yönetimi (malloc/free) nedeniyle bellek sızıntısı ve taşma riskleri yüksektir.',
      'Nesne yönelimli programlama ve hazır modern kütüphane zenginliği sınırlıdır.',
      'Web veya hızlı kullanıcı arayüzü geliştirmek için pratik değildir.',
    ],
    whoShouldLearn:
      'Bilgisayar/yazılım mühendisliği temelini sağlam atmak, gömülü sistemler veya işletim sistemi mantığını öğrenmek isteyenler.',
  },
  {
    id: 'm-cpp',
    name: 'C++',
    kind: 'language',
    categoryId: 'cat-systems-lang',
    categoryTitle: 'Sistem ve Yüksek Performans Dilleri',
    difficulty: 'İleri',
    learningPriority: 'Performans & Oyun Motoru',
    goals: ['systems', 'mobile-game'],
    purpose: 'C’nin hızını nesne yönelimli ve genel (generic/STL) programlamayla birleştiren sistem ve oyun dilidir.',
    advantages: [
      'Unreal Engine, tarayıcı motorları ve finansal yüksek hız sistemlerinde rakipsiz performans verir.',
      'Modern C++ (akıllı işaretçiler, STL) ile hem düşük seviye kontrol hem yüksek soyutlama sunar.',
      'Algoritma yarışmalarında (ICPC/Competitive Programming) en hızlı yürütme süresini sağlar.',
    ],
    disadvantages: [
      'Sözdizimi ve dil kuralları çok geniştir; ustalaşmak uzun zaman ve disiplin ister.',
      'Derleyici hata mesajları (özellikle şablonlarda) yeni başlayanlar için karmaşıktır.',
      'Yanlış bellek/cast kullanımı tanımsız davranışlara (Undefined Behavior) yol açabilir.',
    ],
    whoShouldLearn:
      '3D oyun motorları (Unreal), robotik, görüntü işleme, yüksek performanslı sistemler ve algoritma yarışmalarını hedefleyenler.',
  },
  {
    id: 'm-rust',
    name: 'Rust',
    kind: 'language',
    categoryId: 'cat-systems-lang',
    categoryTitle: 'Sistem ve Yüksek Performans Dilleri',
    difficulty: 'İleri',
    learningPriority: 'Yeni Nesil Sistem Dili',
    goals: ['systems'],
    purpose: 'Çöp toplayıcı (GC) olmadan derleme zamanında bellek güvenliği sağlayan modern sistem programlama dilidir.',
    advantages: [
      'Sahiplik (Ownership) modeliyle bellek sızıntısı ve veri yarışlarını daha derleme aşamasında önler.',
      'C/C++ düzeyinde hızı modern paket yöneticisi (Cargo) ve açıklayıcı hata mesajlarıyla birleştirir.',
      'WebAssembly, bulut altyapısı ve yeni nesil güvenlik kritik sistemlerde hızla yükselmektedir.',
    ],
    disadvantages: [
      'Ödünç alma denetleyicisi (Borrow Checker) başlangıçta öğrenme eğrisini oldukça dikleştirir.',
      'Türkiye’de ve dünyada giriş seviyesi iş ilanı sayısı Java, C# veya Python’a kıyasla daha azdır.',
    ],
    whoShouldLearn:
      'C/C++ mantığını bilen ve bellek güvenliği yüksek modern sistem/altyapı yazılımları yazmak isteyen ileri düzey öğrenciler.',
  },

  // 2. Kurumsal Backend Dilleri
  {
    id: 'm-java',
    name: 'Java',
    kind: 'language',
    categoryId: 'cat-enterprise-lang',
    categoryTitle: 'Kurumsal ve Çok Amaçlı Backend Dilleri',
    difficulty: 'Orta',
    learningPriority: 'Kurumsal Standart',
    goals: ['enterprise'],
    purpose: 'JVM üzerinde “bir kez yaz, her yerde çalıştır” ilkesiyle büyük ölçekli backend ve kurumsal uygulamalar üretir.',
    advantages: [
      'Güçlü statik tip sistemi ve SOLID/tasarım desenleri kültürüyle büyük ekiplerde sürdürülebilirdir.',
      'Spring Boot ekosistemi bankacılık, e-ticaret ve mikroservis iş ilanlarında çok yüksek talep görür.',
      'Otomatik çöp toplama (Garbage Collection) ve zengin standart kütüphanesi güven verir.',
    ],
    disadvantages: [
      'Python veya JavaScript’e göre daha fazla kalıp (boilerplate) kod gerektirir.',
      'JVM bellek tüketimi küçük projelerde hafif betik dillerine kıyasla yüksektir.',
    ],
    whoShouldLearn:
      'Bankacılık, finans, büyük ölçekli kurumsal backend (Spring Boot) ve nesne yönelimli mimari kariyeri hedefleyenler.',
  },
  {
    id: 'm-csharp',
    name: 'C# (.NET)',
    kind: 'language',
    categoryId: 'cat-enterprise-lang',
    categoryTitle: 'Kurumsal ve Çok Amaçlı Backend Dilleri',
    difficulty: 'Orta',
    learningPriority: 'Çok Yönlü Kurumsal & Oyun',
    goals: ['enterprise', 'mobile-game'],
    purpose: 'Microsoft’un .NET ekosistemiyle web API (ASP.NET Core), Windows masaüstü ve Unity oyunları geliştirir.',
    advantages: [
      'LINQ, async/await ve modern dil özellikleri sayesinde hem güvenli hem okunaklıdır.',
      'Tek dille kurumsal web backend, masaüstü (WPF/MAUI) ve Unity ile 2D/3D oyun yazılabilir.',
      'Visual Studio ile hata ayıklama ve geliştirici konforu çok yüksektir.',
    ],
    disadvantages: [
      'Açık kaynak ve çapraz platform olsa da kurumsal pazarda hâlâ Microsoft/Azure ağırlıklıdır.',
      'Linux tabanlı saf sistem veya yapay zekâ araştırmalarında Python/C++ kadar yaygın değildir.',
    ],
    whoShouldLearn:
      'Kurumsal .NET backend, Windows masaüstü yazılımları veya Unity motoruyla oyun geliştirmek isteyenler.',
  },

  // 3. Web, Betik & Veri Dilleri
  {
    id: 'm-python',
    name: 'Python',
    kind: 'language',
    categoryId: 'cat-web-data-lang',
    categoryTitle: 'Web, Betik ve Veri Yönetimi Dilleri',
    difficulty: 'Başlangıç',
    learningPriority: 'İlk Dil & Yapay Zekâ',
    goals: ['beginner', 'data-ai', 'web', 'devops-collab'],
    purpose: 'Okunaklı sözdizimiyle veri bilimi, yapay zekâ, otomasyon betikleri ve web backend (Django/FastAPI) geliştirir.',
    advantages: [
      'İngilizceye yakın yalın sözdizimiyle programlamaya başlamak için en erişilebilir dildir.',
      'Yapay zekâ, makine öğrenmesi ve veri analizinde (NumPy, Pandas, PyTorch) tartışmasız liderdir.',
      'Az satır kodla hızla prototip, API ve otomasyon araçları çıkarılabilir.',
    ],
    disadvantages: [
      'Yorumlanan ve dinamik tipli yapısı nedeniyle çalışma hızı C++, Java veya C#’tan belirgin biçimde yavaştır.',
      'Tip hataları çalışma zamanında çıkabilir; büyük projelerde disiplinli tip ipucu (type hints) gerekir.',
      'Yerel mobil uygulama geliştirme için ana seçenek değildir.',
    ],
    whoShouldLearn:
      'Kodlamaya ilk kez başlayanlar, veri bilimi / yapay zekâ hedefleyenler ve hızlı backend/otomasyon geliştirmek isteyenler.',
  },
  {
    id: 'm-js',
    name: 'JavaScript / TypeScript',
    kind: 'language',
    categoryId: 'cat-web-data-lang',
    categoryTitle: 'Web, Betik ve Veri Yönetimi Dilleri',
    difficulty: 'Başlangıç',
    learningPriority: 'Web’in Zorunlu Dili',
    goals: ['beginner', 'web', 'mobile-game'],
    purpose: 'Tüm web tarayıcılarında yerel çalışan etkileşimli arayüzlerin ve Node.js ile sunucu uygulamalarının dilidir.',
    advantages: [
      'Tarayıcıda doğrudan çalıştığı için web frontend (React, Vue, Next.js) için alternatifsizdir.',
      'Node.js ve React Native sayesinde tek dille frontend, backend ve mobil uygulama geliştirilebilir.',
      'TypeScript eklendiğinde büyük projelerde güçlü tip güvenliği ve yüksek kod kalitesi kazanır.',
    ],
    disadvantages: [
      'Saf JavaScript’in gevşek örtük tür dönüşümleri (ör. "5" + 1 = "51") beklenmedik hatalara yol açabilir.',
      'Ekosistemdeki kütüphane ve çatı (framework) değişim hızı çok yüksektir; sürekli takip gerektirir.',
    ],
    whoShouldLearn:
      'Web sitesi, etkileşimli web uygulaması (Full-Stack) ve startup/ürün geliştirme alanında çalışmak isteyen herkes.',
  },
  {
    id: 'm-php',
    name: 'PHP',
    kind: 'language',
    categoryId: 'cat-web-data-lang',
    categoryTitle: 'Web, Betik ve Veri Yönetimi Dilleri',
    difficulty: 'Başlangıç',
    learningPriority: 'Web Backend & CMS',
    goals: ['web'],
    purpose: 'Sunucu taraflı dinamik web siteleri, Laravel uygulamaları ve WordPress/WooCommerce sistemleri geliştirir.',
    advantages: [
      'Web hosting kurulumu çok kolay ve ucuzdur; dünya web sitelerinin büyük bölümüne güç verir.',
      'Modern PHP 8+ ve Laravel çatısı, hızlı ve düzenli web backend geliştirmeyi çok pratikleştirir.',
      'Serbest (freelance) web ve e-ticaret projelerinde iş bulma imkânı yüksektir.',
    ],
    disadvantages: [
      'Yalnızca web sunucu tarafına odaklıdır; mobil, masaüstü veya yapay zekâda kullanılmaz.',
      'Eski sürümlerden kalan tutarsız fonksiyon adlandırmaları ve kötü yazılmış miras kod örnekleri yaygındır.',
    ],
    whoShouldLearn:
      'Laravel ile hızlı web/e-ticaret backend geliştirmek veya WordPress ekosisteminde profesyonel web projeleri üretmek isteyenler.',
  },
  {
    id: 'm-sql',
    name: 'SQL (PostgreSQL / SQL Server / Oracle)',
    kind: 'language',
    categoryId: 'cat-web-data-lang',
    categoryTitle: 'Web, Betik ve Veri Yönetimi Dilleri',
    difficulty: 'Başlangıç',
    learningPriority: 'Her Mühendis İçin Zorunlu',
    goals: ['beginner', 'web', 'enterprise', 'data-ai'],
    purpose: 'İlişkisel veritabanlarında veri tanımlama, güvenli saklama, birleştirme (JOIN) ve raporlama sorgulama dilidir.',
    advantages: [
      'Hangi ana programlama dilini seçersen seç gerçek projelerin %90’ında karşına çıkar; kariyer ömrü on yıllardır.',
      'Bildirimsel (declarative) yapısı sayesinde milyonlarca satır veriyi tek sorguda özetleyebilir.',
      'ACID işlemleriyle finansal ve kritik verilerde tam tutarlılık sağlar.',
    ],
    disadvantages: [
      'Genel amaçlı bir uygulama dili değildir; kullanıcı arayüzü veya uygulama mantığı için başka bir dille birlikte kullanılır.',
      'T-SQL (SQL Server), PL/SQL (Oracle) ve PL/pgSQL arasında küçük lehçe farkları vardır.',
    ],
    whoShouldLearn:
      'İstisnasız her yazılım mühendisi adayı — özellikle backend, veri analizi, iş zekâsı ve veritabanı yönetimi hedefleyenler.',
  },

  // 4. Mobil Diller & Çatılar
  {
    id: 'm-kotlin-swift',
    name: 'Kotlin (Android) / Swift (iOS)',
    kind: 'language',
    categoryId: 'cat-mobile-lang',
    categoryTitle: 'Mobil Uygulama Dilleri ve Çatıları',
    difficulty: 'Orta',
    learningPriority: 'Yerel Mobil Uzmanlığı',
    goals: ['mobile-game'],
    purpose: 'Android (Kotlin) ve Apple iOS (Swift) telefonlar için en yüksek performanslı yerel mobil uygulamaları yazar.',
    advantages: [
      'Cihaz donanımı (kamera, sensör, bildirim) ve yeni işletim sistemi özelliklerine sıfır gecikmeyle erişir.',
      'Null güvenliği ve modern sözdizimiyle eski Java/Objective-C dönemine göre çok daha güvenlidir.',
      'Büyük teknoloji şirketlerinin mobil ekiplerinde yüksek maaşlı uzmanlık alanıdır.',
    ],
    disadvantages: [
      'Hem Android hem iOS desteklemek için iki ayrı dil ve iki ayrı kod tabanı gerekir.',
      'Swift/iOS geliştirme için macOS işletim sistemli bir Mac bilgisayar şarttır.',
    ],
    whoShouldLearn:
      'Mobil uygulama geliştirmede derin uzmanlık ve en üst düzey yerel kullanıcı deneyimi hedefleyenler.',
  },
  {
    id: 'm-flutter',
    name: 'Flutter (Dart)',
    kind: 'language',
    categoryId: 'cat-mobile-lang',
    categoryTitle: 'Mobil Uygulama Dilleri ve Çatıları',
    difficulty: 'Orta',
    learningPriority: 'Tek Kodla Çoklu Mobil',
    goals: ['mobile-game', 'web'],
    purpose: 'Tek bir Dart kod tabanıyla hem Android hem iOS (ayrıca web/masaüstü) için akıcı arayüzler üretir.',
    advantages: [
      'İki mağaza için tek kod yazıldığı için geliştirme süresi ve maliyeti yarı yarıya düşer.',
      'Hot Reload özelliğiyle tasarımdaki değişiklikler telefonda anında görülür.',
      'Kendi çizim motoru sayesinde her cihazda tutarlı, yüksek FPS’li modern arayüz verir.',
    ],
    disadvantages: [
      'Dart dili Flutter dışında neredeyse kullanılmaz; ek bir dil öğrenmek gerekir.',
      'Uygulama paket boyutu saf yerel uygulamalara kıyasla biraz daha büyüktür.',
    ],
    whoShouldLearn:
      'Kısa sürede hem Android hem iOS uygulaması çıkarmak isteyen girişimciler, öğrenciler ve ürün ekipleri.',
  },

  // 5. IDE ve Kod Editörleri
  {
    id: 'm-vscode',
    name: 'Visual Studio Code (VS Code)',
    kind: 'tool',
    categoryId: 'cat-ides',
    categoryTitle: 'IDE ve Kod Editörleri',
    difficulty: 'Başlangıç',
    learningPriority: 'İlk Kurulacak Editör',
    goals: ['beginner', 'web', 'data-ai', 'systems'],
    purpose: 'Eklentilerle neredeyse her dili destekleyen, hafif, ücretsiz ve sektör standardı kaynak kod editörüdür.',
    advantages: [
      'Tamamen ücretsizdir, saniyeler içinde açılır ve tek araçla 8+ dilde çalışmanı sağlar.',
      'Dev eklenti ekosistemi, yerleşik terminal ve Git entegrasyonu öğrenme hızını artırır.',
      'Windows, macOS ve Linux’ta birebir aynı deneyimi sunar.',
    ],
    disadvantages: [
      'Kutudan çıktığında tam bir IDE değildir; C/C++, Java veya C# için ek eklenti ve derleyici ayarı gerekir.',
      'Çok fazla eklenti yüklendiğinde RAM tüketimi artabilir.',
    ],
    whoShouldLearn:
      'Web (JS/TS, PHP), Python ve birden fazla dili tek hafif editörde öğrenmek isteyen tüm başlangıç ve ileri düzey geliştiriciler.',
  },
  {
    id: 'm-intellij',
    name: 'IntelliJ IDEA',
    kind: 'tool',
    categoryId: 'cat-ides',
    categoryTitle: 'IDE ve Kod Editörleri',
    difficulty: 'Orta',
    learningPriority: 'Java / Kotlin Lideri',
    goals: ['enterprise'],
    purpose: 'Java, Kotlin ve Spring Boot için derin statik analiz ve otomatik yeniden düzenleme sunan profesyonel IDE’dir.',
    advantages: [
      'Kod hatalarını derlemeden önce yakalar; güvenli refactoring ve JUnit test koşumu benzersizdir.',
      'Üniversite e-postasıyla Ultimate sürümü öğrencilere ücretsiz açılır.',
      'Büyük kurumsal projelerde sınıflar arası gezinme ve Git çakışma çözümü çok rahattır.',
    ],
    disadvantages: [
      'Yüksek RAM ve işlemci kullanır; düşük donanımlı bilgisayarlarda yavaş açılabilir.',
      'Küçük tek dosyalık betikler için gereğinden ağır kalır.',
    ],
    whoShouldLearn:
      'Java, Kotlin veya yazılım mühendisliği derslerinde SOLID, tasarım desenleri ve JUnit testleri yazanlar.',
  },
  {
    id: 'm-vs',
    name: 'Microsoft Visual Studio',
    kind: 'tool',
    categoryId: 'cat-ides',
    categoryTitle: 'IDE ve Kod Editörleri',
    difficulty: 'Orta',
    learningPriority: 'C# / .NET & Windows C++',
    goals: ['enterprise', 'systems', 'mobile-game'],
    purpose: 'C#, .NET, ASP.NET Core ve Windows C++ için görsel tasarımcı ve ileri hata ayıklayıcı içeren tam IDE’dir.',
    advantages: [
      'C#/.NET projelerinde tek tıkla derleme, profilleme ve canlı değişken inceleme konforu rakipsizdir.',
      'Community sürümü öğrenciler ve bireysel geliştiriciler için ücretsizdir.',
    ],
    disadvantages: [
      '15–40 GB disk alanı kaplar ve tam sürümü yalnızca Windows’ta çalışır.',
      'Web frontend veya Python projeleri için gereksiz ağırdır.',
    ],
    whoShouldLearn:
      'C#, .NET backend, Windows masaüstü veya Unity/Unreal C++ oyun geliştirenler.',
  },
  {
    id: 'm-pycharm',
    name: 'PyCharm',
    kind: 'tool',
    categoryId: 'cat-ides',
    categoryTitle: 'IDE ve Kod Editörleri',
    difficulty: 'Başlangıç',
    learningPriority: 'Profesyonel Python IDE',
    goals: ['beginner', 'data-ai'],
    purpose: 'Python sanal ortamlarını (venv/Conda), pytest testlerini ve veri analizini otomatikleştiren özel IDE’dir.',
    advantages: [
      'Yeni başlayanların sık yaşadığı Python ortam ve paket kurulum sorunlarını otomatik yönetir.',
      'Hata ayıklarken tablo ve veri yapılarını görsel olarak inceler.',
    ],
    disadvantages: [
      'VS Code’a kıyasla yüksek RAM tüketir ve daha yavaş açılır.',
      'Django ve veritabanı araçları ücretsiz Community sürümünde yoktur (öğrenci lisansıyla açılır).',
    ],
    whoShouldLearn:
      'Orta/büyük Python projeleri, veri bilimi ve düzenli test yazımı üzerine yoğunlaşanlar.',
  },

  // 6. Veritabanı Araçları
  {
    id: 'm-dbeaver',
    name: 'DBeaver',
    kind: 'tool',
    categoryId: 'cat-db-tools',
    categoryTitle: 'Veritabanı Yönetim Araçları',
    difficulty: 'Başlangıç',
    learningPriority: 'Evrensel SQL İstemcisi',
    goals: ['beginner', 'web', 'data-ai', 'enterprise'],
    purpose: 'PostgreSQL, MySQL, Oracle, SQL Server ve SQLite dahil 80+ veritabanına tek arayüzden bağlanır.',
    advantages: [
      'Her veritabanı için ayrı uygulama kurma derdini bitirir; Windows/macOS/Linux’ta ücretsiz çalışır.',
      'Tablo ilişkilerinden otomatik ER (Varlık-İlişki) diyagramı çizer.',
    ],
    disadvantages: [
      'Java tabanlı olduğu için çok büyük sorgu sonuçlarında bellek kullanımı artabilir.',
      'NoSQL desteği (MongoDB vb.) yalnızca ücretli PRO sürümündedir.',
    ],
    whoShouldLearn:
      'Birden fazla SQL veritabanıyla çalışan yazılım öğrencileri ve full-stack geliştiriciler.',
  },
  {
    id: 'm-ssms',
    name: 'SQL Server Management Studio (SSMS)',
    kind: 'tool',
    categoryId: 'cat-db-tools',
    categoryTitle: 'Veritabanı Yönetim Araçları',
    difficulty: 'Başlangıç',
    learningPriority: 'T-SQL & Kurumsal SQL Server',
    goals: ['enterprise', 'data-ai'],
    purpose: 'Microsoft SQL Server veritabanlarını yönetmek, T-SQL yazmak ve sorgu yürütme planlarını incelemek için resmi araçtır.',
    advantages: [
      'Görsel Yürütme Planı (Execution Plan) ile yavaş sorgu ve indeks analizini çok net gösterir.',
      'Tamamen ücretsizdir; yedekleme, güvenlik ve SQL Server Agent yönetimini eksiksiz sunar.',
    ],
    disadvantages: [
      'Yalnızca Windows üzerinde çalışır ve sadece Microsoft SQL Server’a bağlanır.',
    ],
    whoShouldLearn:
      'C#/.NET ekosisteminde, veritabanı derslerinde veya Microsoft SQL Server kullanan şirketlerde çalışacaklar.',
  },
  {
    id: 'm-pgadmin',
    name: 'pgAdmin 4 / Oracle SQL Developer',
    kind: 'tool',
    categoryId: 'cat-db-tools',
    categoryTitle: 'Veritabanı Yönetim Araçları',
    difficulty: 'Orta',
    learningPriority: 'Motora Özel Yönetim',
    goals: ['enterprise', 'data-ai'],
    purpose: 'PostgreSQL (pgAdmin) ve Oracle PL/SQL (SQL Developer) için üreticilerinin sunduğu resmi yönetim ortamlarıdır.',
    advantages: [
      'İlgili veritabanının tüm yerel özelliklerini (PostGIS, JSONB, PL/SQL paket hata ayıklama) tam destekler.',
      'Her ikisi de lisans ücreti olmadan ücretsiz kullanılabilir.',
    ],
    disadvantages: [
      'Her araç yalnızca kendi veritabanı motoruyla çalışır; arayüzleri modern editörlere göre daha hantaldır.',
    ],
    whoShouldLearn:
      'PostgreSQL (Cloud SQL/Supabase) veya kurumsal bankacılık/kamu Oracle projelerinde derinleşenler.',
  },

  // 7. Sürüm Kontrolü, Konteyner, Test ve Ekip Araçları
  {
    id: 'm-git-github',
    name: 'Git & GitHub / GitLab',
    kind: 'tool',
    categoryId: 'cat-devops-tools',
    categoryTitle: 'Sürüm Kontrolü, Konteyner, Test ve Ekip Araçları',
    difficulty: 'Başlangıç',
    learningPriority: 'İstisnasız Zorunlu',
    goals: ['beginner', 'web', 'enterprise', 'data-ai', 'systems', 'mobile-game', 'devops-collab'],
    purpose: 'Kod geçmişini kaydeder, ekip içinde dallarla (branch) çakışmasız çalışma ve CI/CD otomasyonu sağlar.',
    advantages: [
      'Hata yaptığında önceki çalışan sürüme saniyeler içinde güvenle dönmeni sağlar.',
      'GitHub portföyün teknik iş başvurularında özgeçmişin kadar değerlidir; GitLab kurum içi DevOps’ta güçlüdür.',
    ],
    disadvantages: [
      'Birleştirme çakışmaları (merge conflict) ve rebase komutları ilk öğrenirken kafa karıştırabilir.',
    ],
    whoShouldLearn:
      'İstisnasız her yazılımcı — ilk haftadan itibaren temel commit, branch ve Pull Request akışını edinmelidir.',
  },
  {
    id: 'm-docker',
    name: 'Docker',
    kind: 'tool',
    categoryId: 'cat-devops-tools',
    categoryTitle: 'Sürüm Kontrolü, Konteyner, Test ve Ekip Araçları',
    difficulty: 'Orta',
    learningPriority: 'Modern Dağıtım Standardı',
    goals: ['web', 'enterprise', 'devops-collab'],
    purpose: 'Uygulamayı tüm bağımlılıklarıyla taşınabilir konteynerlere sararak “bende çalışıyordu” sorununu bitirir.',
    advantages: [
      'Geliştirme, test ve canlı sunucu ortamlarını birebir eşitler; tek komutla veritabanı + API ayağa kaldırır.',
      'Mikroservis ve bulut (Kubernetes, Cloud Run) mimarilerinin temel yapı taşıdır.',
    ],
    disadvantages: [
      'Ağ, kalıcı disk (volume) ve imaj katmanlarını kavramak başlangıçta zaman alır; Windows/macOS’ta RAM tüketir.',
    ],
    whoShouldLearn:
      'Backend, full-stack veya DevOps/bulut mühendisliği hedefleyen herkes.',
  },
  {
    id: 'm-postman',
    name: 'Postman',
    kind: 'tool',
    categoryId: 'cat-devops-tools',
    categoryTitle: 'Sürüm Kontrolü, Konteyner, Test ve Ekip Araçları',
    difficulty: 'Başlangıç',
    learningPriority: 'API Test Standardı',
    goals: ['web', 'enterprise', 'devops-collab'],
    purpose: 'REST ve GraphQL API uç noktalarına görsel olarak HTTP isteği atar, yanıtları ve kimlik doğrulamayı test eder.',
    advantages: [
      'Frontend yazılmadan backend servislerini dakikalar içinde doğrulamayı ve ekiple paylaşmayı sağlar.',
      'Ortam değişkenleri (Dev/Prod) ve otomatik yanıt testleriyle regresyon kontrolünü kolaylaştırır.',
    ],
    disadvantages: [
      'Bulut hesap zorunluluğu ve yüksek RAM tüketimi nedeniyle basit istekler için ağır gelebilir.',
    ],
    whoShouldLearn:
      'Web API geliştiren backend/frontend mühendisleri ve yazılım test uzmanları.',
  },
  {
    id: 'm-figma-jira',
    name: 'Figma & Jira',
    kind: 'tool',
    categoryId: 'cat-devops-tools',
    categoryTitle: 'Sürüm Kontrolü, Konteyner, Test ve Ekip Araçları',
    difficulty: 'Başlangıç',
    learningPriority: 'Ürün Tasarımı & Çevik Süreç',
    goals: ['web', 'mobile-game', 'devops-collab'],
    purpose: 'Figma arayüz prototipleme ve tasarım teslimini; Jira ise Scrum sprint, Kanban pano ve hata takibini yönetir.',
    advantages: [
      'Figma kodlamadan önce ekranı doğrulayarak yanlış gereksinim maliyetini azaltır; eğitim planı ücretsizdir.',
      'Jira kullanıcı hikâyesi, WIP sınırı ve hata kayıtlarını profesyonel ekip düzeninde izler.',
    ],
    disadvantages: [
      'Figma çevrimdışı sınırlıdır; Jira küçük bireysel projelerde gereksiz bürokrasi yaratabilir.',
    ],
    whoShouldLearn:
      'Frontend/mobil geliştiriciler (Figma) ve profesyonel Scrum/Kanban ekiplerine hazırlanmak isteyen mühendis adayları (Jira).',
  },
];
