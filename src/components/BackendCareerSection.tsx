import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Circle,
  Download,
  Printer,
  Target,
} from 'lucide-react';
import { toast } from 'sonner';

type CareerLevel = 'Junior' | 'Mid' | 'Senior';

interface CareerMilestone {
  id: string;
  level: CareerLevel;
  track: 'C# / .NET' | 'SQL & VTYS' | 'PHP / Node / Java' | 'API & Güvenlik' | 'Docker & CI/CD';
  title: string;
  outcome: string;
}

const CAREER_MILESTONES: CareerMilestone[] = [
  // Junior (8 milestones)
  {
    id: 'career_jr_1',
    level: 'Junior',
    track: 'C# / .NET',
    title: 'OOP, Koleksiyonlar, LINQ ve Async/Await Temelleri',
    outcome: 'Tip güvenli servis sınıfları ve engellemesiz (non-blocking) metotlar yazabilmek.',
  },
  {
    id: 'career_jr_2',
    level: 'Junior',
    track: 'C# / .NET',
    title: 'ASP.NET Core REST Controller, Routing ve DTO Doğrulama',
    outcome: 'GET/POST/PUT/DELETE uç noktalarını uygun HTTP durum kodlarıyla sunmak.',
  },
  {
    id: 'career_jr_3',
    level: 'Junior',
    track: 'SQL & VTYS',
    title: 'İlişkisel Modelleme, Primary/Foreign Key ve 1NF–3NF Normalizasyon',
    outcome: 'Veri tekrarı ve anomali içermeyen ilişkisel şema tasarlamak.',
  },
  {
    id: 'career_jr_4',
    level: 'Junior',
    track: 'SQL & VTYS',
    title: 'JOIN, GROUP BY, HAVING ve Parametreli SQL Sorguları',
    outcome: 'SQL Injection riskini sıfırlayan güvenli ve doğru rapor sorguları yazmak.',
  },
  {
    id: 'career_jr_5',
    level: 'Junior',
    track: 'PHP / Node / Java',
    title: 'Sunucu Tarafı HTTP Yaşam Döngüsü (PDO / Express / Spring)',
    outcome: 'Form, JSON body, oturum (Session) ve veritabanı CRUD akışını uçtan uca kurmak.',
  },
  {
    id: 'career_jr_6',
    level: 'Junior',
    track: 'API & Güvenlik',
    title: 'Parola Hashleme (Argon2/BCrypt) & Temel Kimlik Doğrulama',
    outcome: 'Kullanıcı parolalarını asla düz metin saklamadan güvenli giriş akışı üretmek.',
  },
  {
    id: 'career_jr_7',
    level: 'Junior',
    track: 'Docker & CI/CD',
    title: 'Git Dallanma (Branch/PR), .env Gizliliği ve Temel Linux CLI',
    outcome: 'Sırları (API key/şifre) repoya göndermeden ekip içi kod inceleme yürütmek.',
  },
  {
    id: 'career_jr_8',
    level: 'Junior',
    track: 'API & Güvenlik',
    title: 'Postman / cURL ile Endpoint Testi ve OpenAPI (Swagger) Dokümantasyonu',
    outcome: 'Frontend ve diğer ekiplerin hemen tüketebileceği belgeli API teslim etmek.',
  },

  // Mid (8 milestones)
  {
    id: 'career_mid_1',
    level: 'Mid',
    track: 'C# / .NET',
    title: 'Dependency Injection, SOLID ve Clean Architecture Katmanları',
    outcome: 'Birim test yazılabilir, gevşek bağlı ve sürdürülebilir kurumsal servis mimarisi.',
  },
  {
    id: 'career_mid_2',
    level: 'Mid',
    track: 'C# / .NET',
    title: 'EF Core + Dapper Hibrit Veri Erişimi, N+1 Önleme ve Migration Yönetimi',
    outcome: 'Yüksek okuma performanslı sorgular ve güvenli şema sürümleri yönetmek.',
  },
  {
    id: 'career_mid_3',
    level: 'Mid',
    track: 'SQL & VTYS',
    title: 'B-Tree İndeksleme, EXPLAIN Sorgu Planı ve ACID Transaction Yönetimi',
    outcome: 'Yavaş sorguları analiz edip milisaniye seviyesine indirmek.',
  },
  {
    id: 'career_mid_4',
    level: 'Mid',
    track: 'API & Güvenlik',
    title: 'JWT + Refresh Token Rotation, RBAC ve OWASP API Top 10 Koruması',
    outcome: 'Rol bazlı yetkilendirme ve BOLA/IDOR zafiyetlerine kapalı güvenli API.',
  },
  {
    id: 'career_mid_5',
    level: 'Mid',
    track: 'API & Güvenlik',
    title: 'GlobalExceptionHandler (RFC 7807), Serilog Yapısal Loglama & Rate Limiting',
    outcome: 'Üretim ortamında izlenebilir, tutarlı hata yanıtlı ve dayanıklı servisler.',
  },
  {
    id: 'career_mid_6',
    level: 'Mid',
    track: 'PHP / Node / Java',
    title: 'Redis Önbellekleme (Cache-Aside) ve Arka Plan İş Kuyrukları',
    outcome: 'Veritabanı yükünü azaltıp uzun süren e-posta/rapor görevlerini asenkron çalıştırmak.',
  },
  {
    id: 'career_mid_7',
    level: 'Mid',
    track: 'Docker & CI/CD',
    title: 'Multi-Stage Dockerfile, Docker Compose ve Otomatik CI Test Hattı',
    outcome: 'Uygulama + PostgreSQL + Redis ortamını tek komutla taşınabilir hale getirmek.',
  },
  {
    id: 'career_mid_8',
    level: 'Mid',
    track: 'C# / .NET',
    title: 'Birim (xUnit/Moq) ve Entegrasyon Testleri (Testcontainers)',
    outcome: 'Her canlıya alım öncesi regresyonları otomatik yakalayan test güvencesi.',
  },

  // Senior (8 milestones)
  {
    id: 'career_sr_1',
    level: 'Senior',
    track: 'API & Güvenlik',
    title: 'Idempotency-Key, Distributed Lock ve Finansal Tutarlılık Tasarımı',
    outcome: 'Ağ kesintilerinde çift işlem yapmayan yüksek güvenilirlikli ödeme/sipariş akışları.',
  },
  {
    id: 'career_sr_2',
    level: 'Senior',
    track: 'PHP / Node / Java',
    title: 'Event-Driven Mimari, RabbitMQ / Kafka, Transactional Outbox & Saga',
    outcome: 'Gevşek bağlı mikroservisler arasında veri kaybı olmadan olay akışı yönetmek.',
  },
  {
    id: 'career_sr_3',
    level: 'Senior',
    track: 'SQL & VTYS',
    title: 'Read Replica, Partitioning, Connection Pooling ve Yüksek Eşzamanlılık',
    outcome: 'Milyonlarca satır ve yüksek eşzamanlı trafikte kararlı veritabanı ölçekleme.',
  },
  {
    id: 'career_sr_4',
    level: 'Senior',
    track: 'API & Güvenlik',
    title: 'Circuit Breaker, Retry/Backoff, Bulkhead ve Sıfır Kesinti (Zero-Downtime) Dağıtım',
    outcome: 'Bağımlı servis çöktüğünde bile ayakta kalan dayanıklı (resilient) backend.',
  },
  {
    id: 'career_sr_5',
    level: 'Senior',
    track: 'Docker & CI/CD',
    title: 'OpenTelemetry İzlenebilirlik (Metrics, Distributed Tracing, Alerts)',
    outcome: 'Üretim darboğazlarını kullanıcı fark etmeden tespit edip kök neden analizi yapmak.',
  },
  {
    id: 'career_sr_6',
    level: 'Senior',
    track: 'API & Güvenlik',
    title: 'Kurumsal Uyumluluk: KVKK, 7545, Audit Trail, Secrets Vault & mTLS',
    outcome: 'Denetimden tam not alan mevzuata uyumlu güvenlik mimarisi.',
  },
  {
    id: 'career_sr_7',
    level: 'Senior',
    track: 'C# / .NET',
    title: 'Mimari Karar Kayıtları (ADR), Teknik Borç ve Ekip Kod Standartları',
    outcome: 'Ölçeklenebilir ekip kültürü, performans profilleme ve sürdürülebilir mimari liderliği.',
  },
  {
    id: 'career_sr_8',
    level: 'Senior',
    track: 'Docker & CI/CD',
    title: 'Kubernetes Temelleri, Yatay Otomatik Ölçekleme (HPA) ve Felaket Kurtarma (3-2-1-1-0)',
    outcome: 'Yüksek erişilebilirlik (HA) ve kesintisiz iş sürekliliği garantisi.',
  },
];

interface BackendCareerSectionProps {
  userName: string;
  userEmail: string;
  completedMilestones: string[];
  readChaptersCount: number;
  completedPracticeCount: number;
  completedCyberCount: number;
  onToggleMilestone: (id: string) => void;
}

export const BackendCareerSection: React.FC<BackendCareerSectionProps> = ({
  userName,
  userEmail,
  completedMilestones,
  readChaptersCount,
  completedPracticeCount,
  completedCyberCount,
  onToggleMilestone,
}) => {
  const [levelFilter, setLevelFilter] = useState<'Tümü' | CareerLevel>('Tümü');

  const stats = useMemo(() => {
    const byLevel = (lvl: CareerLevel) => {
      const list = CAREER_MILESTONES.filter((m) => m.level === lvl);
      const done = list.filter((m) => completedMilestones.includes(m.id)).length;
      return { total: list.length, done, pct: Math.round((done / list.length) * 100) };
    };
    const jr = byLevel('Junior');
    const mid = byLevel('Mid');
    const sr = byLevel('Senior');
    const totalDone = jr.done + mid.done + sr.done;
    const totalAll = CAREER_MILESTONES.length;
    const totalPct = Math.round((totalDone / totalAll) * 100);

    let currentTier = 'Junior Backend Adayı';
    if (sr.pct >= 65 && mid.pct >= 75) currentTier = 'Senior Backend Seviyesi';
    else if (mid.pct >= 50 && jr.pct >= 75) currentTier = 'Mid-Level Backend Geliştirici';
    else if (jr.pct >= 60) currentTier = 'Junior Backend Hazır';

    return { jr, mid, sr, totalDone, totalAll, totalPct, currentTier };
  }, [completedMilestones]);

  const visibleMilestones = useMemo(() => {
    if (levelFilter === 'Tümü') return CAREER_MILESTONES;
    return CAREER_MILESTONES.filter((m) => m.level === levelFilter);
  }, [levelFilter]);

  const handlePrintPdfReport = () => {
    toast('Kurumsal PDF Kariyer Raporu yazdırma penceresi açılıyor — "PDF olarak kaydet" seçebilirsin');
    window.setTimeout(() => window.print(), 120);
  };

  const handleDownloadMarkdown = () => {
    const lines = [
      `# KodAtölyesi — Kurumsal Backend Kariyer & Yetkinlik Raporu`,
      ``,
      `- **Ad Soyad:** ${userName}`,
      `- **Hesap:** ${userEmail}`,
      `- **Tarih:** ${new Date().toLocaleDateString('tr-TR')}`,
      `- **Mevcut Hazırlık Düzeyi:** ${stats.currentTier}`,
      `- **Toplam Kariyer İlerlemesi:** %${stats.totalPct} (${stats.totalDone}/${stats.totalAll})`,
      `- **Tamamlanan Ders Modülleri:** ${readChaptersCount}`,
      `- **Tamamlanan Kodlama Pratikleri:** ${completedPracticeCount}`,
      `- **Tamamlanan Güvenlik Modülleri:** ${completedCyberCount}`,
      ``,
      `## Seviye Özeti`,
      `- Junior Backend: %${stats.jr.pct} (${stats.jr.done}/${stats.jr.total})`,
      `- Mid-Level Backend: %${stats.mid.pct} (${stats.mid.done}/${stats.mid.total})`,
      `- Senior Backend: %${stats.sr.pct} (${stats.sr.done}/${stats.sr.total})`,
      ``,
      `## Yetkinlik Detayı`,
      ...CAREER_MILESTONES.map((m) => {
        const done = completedMilestones.includes(m.id);
        return `- [${done ? 'x' : ' '}] **(${m.level} · ${m.track})** ${m.title}`;
      }),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kodatolyesi-backend-kariyer-raporu.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Kariyer raporu Markdown olarak indirildi');
  };

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D7E1] pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#9D174D]">
              Junior → Mid → Senior Backend Kariyer Yol Haritası · Bulut Senkronizasyonlu
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
              Kurumsal Backend Yetkinlik Profili & Kariyer Raporu
            </h2>
            <p className="text-sm text-[#5A4B5E] max-w-2xl">
              C#/.NET, SQL, PHP/Node/Java, API Güvenliği ve Docker/CI-CD hedeflerini tamamladıkça
              işaretle; güncel ilerlemeni kurumsal PDF yetkinlik raporu olarak dışa aktar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E6D7E1] text-xs font-medium text-[#231926] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>Markdown İndir</span>
            </button>
            <button
              type="button"
              onClick={handlePrintPdfReport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-semibold hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF Kariyer Raporu İndir</span>
            </button>
          </div>
        </div>

        {/* Printable Corporate Summary & Progress Card */}
        <div
          id="career-report-printable"
          className="rounded-xl bg-white border border-[#E6D7E1] p-6 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFE5EC] pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#6B5A70] font-mono">
                <Award className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                <span>KodAtölyesi · Kurumsal Backend Yetkinlik Özeti</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1F1622]">{userName}</h3>
              <p className="text-xs text-[#6B5A70]">
                {userEmail} · Mevcut Düzey:{' '}
                <strong className="text-[#881337] font-semibold">{stats.currentTier}</strong>
              </p>
            </div>

            <div className="text-left sm:text-right tabular-nums">
              <p className="text-xs text-[#6B5A70]">Genel Kariyer Tamamlama</p>
              <p className="font-display text-3xl font-semibold text-[#9D174D]">
                %{stats.totalPct}
              </p>
              <p className="font-mono text-[11px] text-[#6B5A70]">
                {stats.totalDone} / {stats.totalAll} hedef · {readChaptersCount} ders ·{' '}
                {completedPracticeCount} pratik
              </p>
            </div>
          </div>

          {/* 3-Tier Level Progress Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(
              [
                { label: '01. Junior Backend', data: stats.jr, sub: 'Dil temelleri, REST CRUD, 3NF SQL' },
                { label: '02. Mid-Level Backend', data: stats.mid, sub: 'Clean Arch, JWT, Redis, Docker' },
                { label: '03. Senior Backend', data: stats.sr, sub: 'Idempotency, Outbox, HA & Observability' },
              ] as const
            ).map((tier) => (
              <div
                key={tier.label}
                className="p-4 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC] space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1F1622]">{tier.label}</span>
                  <span className="font-mono font-semibold text-[#9D174D] tabular-nums">
                    %{tier.data.pct} ({tier.data.done}/{tier.data.total})
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#EFE5EC] overflow-hidden">
                  <div
                    className="h-full bg-[#9D174D] rounded-full transition-all duration-300"
                    style={{ width: `${tier.data.pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#6B5A70]">{tier.sub}</p>
              </div>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 no-print">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
              {(['Tümü', 'Junior', 'Mid', 'Senior'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5A4B5E] hover:text-[#1F1622]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#6B5A70] inline-flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>İşaretlediğin her hedef bulut hesabına otomatik kaydedilir</span>
            </span>
          </div>

          {/* Interactive Competency Checklist */}
          <div className="divide-y divide-[#EFE5EC] border border-[#EFE5EC] rounded-xl overflow-hidden">
            {visibleMilestones.map((m) => {
              const done = completedMilestones.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onToggleMilestone(m.id)}
                  className={`w-full px-4 py-3.5 text-left flex items-start gap-3.5 transition-colors cursor-pointer ${
                    done ? 'bg-[#ECFDF5]/60 hover:bg-[#ECFDF5]' : 'bg-white hover:bg-[#FAF7F9]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="w-4 h-4 text-[#9E8FA6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#6B5A70]">
                      <span className="text-[#9D174D] font-semibold">{m.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{m.track}</span>
                    </div>
                    <p
                      className={`text-sm font-medium ${
                        done ? 'text-[#065F46]' : 'text-[#1F1622]'
                      }`}
                    >
                      {m.title}
                    </p>
                    <p className="text-xs text-[#5A4B5E]">{m.outcome}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
