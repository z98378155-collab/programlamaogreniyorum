import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  FolderTree,
  HardDrive,
  Layers,
  Link2,
  PlayCircle,
  Search,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { toast } from 'sonner';
import type { KnowledgeEntry } from '../data/knowledgeRepository';
import {
  LINUX_BOOT_STAGES,
  LINUX_DEEP_CHAPTERS,
  LINUX_DISTRO_MATRIX,
  LINUX_FHS_DIRS,
  LINUX_ICEBERG_LAYERS,
  YUSUF_IPEK_VIDEO_RESOURCES,
  type LinuxCommandExample,
} from '../data/linuxGuideData';

type LinuxTab = 'os' | 'videos' | 'iceberg' | 'sources';
type SourceFilter = 'all' | 'youtube' | 'pdf' | 'web';

const LINUX_READ_STORAGE_KEY = 'kodatolyesi_linux_read_v1';

function loadReadChapters(): string[] {
  try {
    const raw = window.localStorage.getItem(LINUX_READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface LinuxGuideSectionProps {
  knowledgeEntries: KnowledgeEntry[];
  onOpenKnowledgeEntry?: (entryId: string) => void;
}

const CommandCard: React.FC<{ item: LinuxCommandExample }> = ({ item }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.command);
      setCopied(true);
      toast.success('Komut kopyalandı');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Pano erişimi engellendi');
    }
  };

  return (
    <div className="rounded-xl border border-[#3B2638] bg-[#1F1622] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-[#3B2638] bg-[#281C2B]">
        <span className="text-xs font-medium text-[#F5D0E0]">{item.label}</span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E9B8CD] hover:text-white transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kopyalandı</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kopyala</span>
            </>
          )}
        </button>
      </div>
      <pre className="px-4 py-3 text-xs sm:text-[13px] font-mono text-[#FCEAF2] overflow-x-auto leading-relaxed">
        <code>{item.command}</code>
      </pre>
      <div className="px-4 py-2 border-t border-[#322130] text-[11px] text-[#C8B2C2]">
        {item.note}
      </div>
    </div>
  );
};

const ChmodCalculatorWidget: React.FC = () => {
  const [bits, setBits] = useState({
    u: { r: true, w: true, x: true },
    g: { r: true, w: false, x: true },
    o: { r: true, w: false, x: true },
  });

  const calcDigit = (p: { r: boolean; w: boolean; x: boolean }) =>
    (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0);

  const calcSym = (p: { r: boolean; w: boolean; x: boolean }) =>
    `${p.r ? 'r' : '-'}${p.w ? 'w' : '-'}${p.x ? 'x' : '-'}`;

  const octal = `${calcDigit(bits.u)}${calcDigit(bits.g)}${calcDigit(bits.o)}`;
  const symbolic = `-${calcSym(bits.u)}${calcSym(bits.g)}${calcSym(bits.o)}`;

  const applyPreset = (code: string) => {
    const parse = (ch: string) => {
      const n = Number(ch);
      return { r: (n & 4) !== 0, w: (n & 2) !== 0, x: (n & 1) !== 0 };
    };
    setBits({ u: parse(code[0]), g: parse(code[1]), o: parse(code[2]) });
  };

  const toggle = (role: 'u' | 'g' | 'o', perm: 'r' | 'w' | 'x') => {
    setBits((prev) => ({
      ...prev,
      [role]: { ...prev[role], [perm]: !prev[role][perm] },
    }));
  };

  const rows: { id: 'u' | 'g' | 'o'; label: string }[] = [
    { id: 'u', label: 'Sahip (u)' },
    { id: 'g', label: 'Grup (g)' },
    { id: 'o', label: 'Diğerleri (o)' },
  ];

  return (
    <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-base font-medium text-[#1F1622]">
            Canlı chmod İzin Hesaplayıcı
          </h4>
          <p className="text-xs text-[#6E6073]">
            Kutucukları işaretleyerek sayısal (oktal) ve sembolik izin karşılığını test et.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {['644', '755', '750', '600'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                octal === preset
                  ? 'bg-[#9D174D] text-white border-[#9D174D]'
                  : 'bg-white text-[#5E5262] border-[#E6D7E1] hover:border-[#9D174D]'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EFE7EC] text-[#6E6073]">
              <th className="py-2 pr-4 font-medium">Rol</th>
              <th className="py-2 px-3 font-medium text-center">Okuma (r = 4)</th>
              <th className="py-2 px-3 font-medium text-center">Yazma (w = 2)</th>
              <th className="py-2 px-3 font-medium text-center">Çalıştırma (x = 1)</th>
              <th className="py-2 pl-3 font-medium text-right">Değer</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-[#F2EBF0] last:border-b-0">
                <td className="py-2.5 pr-4 font-medium text-[#1F1622]">{row.label}</td>
                {(['r', 'w', 'x'] as const).map((perm) => (
                  <td key={perm} className="py-2.5 px-3 text-center">
                    <input
                      type="checkbox"
                      aria-label={`${row.label} ${perm}`}
                      checked={bits[row.id][perm]}
                      onChange={() => toggle(row.id, perm)}
                      className="w-4 h-4 accent-[#9D174D] cursor-pointer"
                    />
                  </td>
                ))}
                <td className="py-2.5 pl-3 text-right font-mono font-semibold text-[#881337]">
                  {calcDigit(bits[row.id])} ({calcSym(bits[row.id])})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EFE7EC]">
        <div className="font-mono text-xs sm:text-sm text-[#1F1622]">
          <span className="text-[#6E6073]">Sembolik: </span>
          <span className="font-semibold text-[#881337]">{symbolic}</span>
          <span className="mx-3 text-[#D4B8C7]">|</span>
          <span className="text-[#6E6073]">Komut: </span>
          <span className="font-semibold">chmod {octal} dosya.sh</span>
        </div>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard
              .writeText(`chmod ${octal} dosya.sh`)
              .then(() => toast.success(`chmod ${octal} kopyalandı`))
              .catch(() => toast.error('Pano erişimi engellendi'));
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#881337] hover:text-[#9D174D] cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Komutu Kopyala</span>
        </button>
      </div>
      {octal === '777' && (
        <p className="text-xs text-[#9D174D] font-medium">
          Güvenlik Uyarısı: 777 tüm yerel kullanıcılara yazma ve çalıştırma hakkı verir; üretim ortamında kullanılmamalıdır.
        </p>
      )}
    </div>
  );
};

export const LinuxGuideSection: React.FC<LinuxGuideSectionProps> = ({
  knowledgeEntries,
  onOpenKnowledgeEntry,
}) => {
  const [activeTab, setActiveTab] = useState<LinuxTab>('os');
  const [activeChapterId, setActiveChapterId] = useState(LINUX_DEEP_CHAPTERS[0].id);
  const [activeVideoId, setActiveVideoId] = useState(YUSUF_IPEK_VIDEO_RESOURCES[0].id);
  const [readChapters, setReadChapters] = useState<string[]>(() => loadReadChapters());
  const [distroLevelFilter, setDistroLevelFilter] = useState<'Tümü' | 'Başlangıç' | 'Orta' | 'Oyun' | 'İleri'>('Tümü');
  const [icebergQuery, setIcebergQuery] = useState('');
  const [sourceQuery, setSourceQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [expandedSourceId, setExpandedSourceId] = useState<string | null>(null);

  const activeChapterIdx = LINUX_DEEP_CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const activeChapter = LINUX_DEEP_CHAPTERS[activeChapterIdx] ?? LINUX_DEEP_CHAPTERS[0];
  const activeVideo =
    YUSUF_IPEK_VIDEO_RESOURCES.find((v) => v.id === activeVideoId) ?? YUSUF_IPEK_VIDEO_RESOURCES[0];

  const toggleReadChapter = (chapterId: string) => {
    setReadChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        window.localStorage.setItem(LINUX_READ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  // All external HTTP/HTTPS URLs from the knowledge corpus (including every user-provided link)
  const externalSources = useMemo(() => {
    return knowledgeEntries
      .filter((e) => /^https?:\/\//i.test(e.sourceRef.trim()))
      .sort((a, b) => {
        const rank = (e: KnowledgeEntry) => {
          if (e.sourceType === 'youtube') return 0;
          if (e.id === 'kb_meb_acik_kaynak_isletim_11_12') return 1;
          if (e.sourceType === 'pdf') return 2;
          return 3;
        };
        return rank(a) - rank(b);
      });
  }, [knowledgeEntries]);

  const filteredSources = useMemo(() => {
    const q = sourceQuery.trim().toLowerCase();
    return externalSources.filter((entry) => {
      const matchesType =
        sourceFilter === 'all'
          ? true
          : sourceFilter === 'youtube'
          ? entry.sourceType === 'youtube'
          : sourceFilter === 'pdf'
          ? entry.sourceType === 'pdf'
          : entry.sourceType !== 'youtube' && entry.sourceType !== 'pdf';
      if (!matchesType) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.sourceTitle.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.sourceRef.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [externalSources, sourceFilter, sourceQuery]);

  const filteredDistros = useMemo(() => {
    if (distroLevelFilter === 'Tümü') return LINUX_DISTRO_MATRIX;
    return LINUX_DISTRO_MATRIX.filter((d) => d.level === distroLevelFilter);
  }, [distroLevelFilter]);

  const filteredIceberg = useMemo(() => {
    const q = icebergQuery.trim().toLowerCase();
    if (!q) return LINUX_ICEBERG_LAYERS;
    return LINUX_ICEBERG_LAYERS.map((layer) => ({
      ...layer,
      items: layer.items.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          it.role.toLowerCase().includes(q) ||
          it.category.toLowerCase().includes(q)
      ),
    })).filter((layer) => layer.items.length > 0);
  }, [icebergQuery]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(label);
    } catch {
      toast.error('Pano erişimi engellendi');
    }
  };

  return (
    <section className="py-10 lg:py-14 bg-[#FCF9FB] min-h-[calc(100vh-4rem)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 space-y-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EFE7EC] pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#881337]">
              <Terminal className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
              <span>Açık Kaynak İşletim Sistemi Mühendisliği</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#1F1622]">
              Linux İşletim Sistemi &amp; Kaynak Merkezi
            </h1>
            <p className="text-sm text-[#5E5262] leading-relaxed">
              Çekirdek mimarisinden açılış sürecine, FHS ve izin güvenliğinden oyun katmanına kadar
              derin anlatım; ayrıca paylaştığın tüm YouTube videoları ({YUSUF_IPEK_VIDEO_RESOURCES.length}) ve
              resmi kaynak bağlantıları ({externalSources.length}) tek yerde.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#5E5262] shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-white border border-[#EFE7EC]">
              <span className="text-[#6E6073]">İlerleme: </span>
              <span className="font-semibold text-[#881337] tabular-nums">
                {readChapters.length}/{LINUX_DEEP_CHAPTERS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Clean Sub-navigation */}
        <div
          role="tablist"
          aria-label="Linux çalışma görünümleri"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#EFE7EC]"
        >
          {(
            [
              { id: 'os', label: `OS Derin Rehber (${LINUX_DEEP_CHAPTERS.length})`, icon: BookOpen },
              { id: 'videos', label: `Video Rehberleri (${YUSUF_IPEK_VIDEO_RESOURCES.length})`, icon: PlayCircle },
              { id: 'iceberg', label: 'Uygulama Buzdağı', icon: Layers },
              { id: 'sources', label: `Tüm Kaynak Bağlantıları (${externalSources.length})`, icon: Link2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[#881337] font-semibold'
                    : 'text-[#5E5262] font-medium hover:text-[#1F1622]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#9D174D] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ==================== TAB 1: OS DERİN REHBER ==================== */}
        {activeTab === 'os' && (
          <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-6 items-start">
            {/* Chapter Navigation Rail */}
            <aside className="rounded-xl bg-white border border-[#EFE7EC] p-3 space-y-1 lg:sticky lg:top-20">
              {LINUX_DEEP_CHAPTERS.map((chap) => {
                const isSelected = chap.id === activeChapter.id;
                const isDone = readChapters.includes(chap.id);
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => setActiveChapterId(chap.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FDF2F8] text-[#881337]'
                        : 'text-[#2D2231] hover:bg-[#FCF9FB]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono text-[11px] text-[#9D174D]">{chap.number}</span>
                        <span className={`truncate ${isSelected ? 'font-semibold' : 'font-medium'}`}>
                          {chap.shortTitle}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6E6073] mt-0.5 truncate">{chap.readTime}</p>
                    </div>
                    {isDone && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </aside>

            {/* Active Chapter Content */}
            <article className="rounded-xl bg-white border border-[#EFE7EC] p-6 sm:p-8 space-y-7">
              <header className="space-y-3 border-b border-[#EFE7EC] pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-[#9D174D]">
                    Bölüm {activeChapter.number} · {activeChapter.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleReadChapter(activeChapter.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      readChapters.includes(activeChapter.id)
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-[#FCF9FB] text-[#5E5262] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#881337]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {readChapters.includes(activeChapter.id) ? 'Tamamlandı' : 'Okundu İşaretle'}
                    </span>
                  </button>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-medium text-[#1F1622] leading-snug">
                  {activeChapter.title}
                </h2>
                <p className="text-sm text-[#5E5262] leading-relaxed">{activeChapter.subtitle}</p>
              </header>

              {/* Contextual Interactive Widgets */}
              {activeChapter.interactiveWidget === 'boot' && (
                <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-4">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <h3 className="font-display text-base font-medium text-[#1F1622]">
                      6 Aşamalı Linux Açılış (Boot) Akışı
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {LINUX_BOOT_STAGES.map((stage) => (
                      <div
                        key={stage.step}
                        className="p-3.5 rounded-lg bg-white border border-[#EFE7EC] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                            {stage.step}
                          </span>
                          <code className="text-[10px] font-mono text-[#6E6073]">
                            {stage.artifact}
                          </code>
                        </div>
                        <p className="text-xs font-semibold text-[#1F1622]">{stage.name}</p>
                        <p className="text-[11px] text-[#5E5262] leading-relaxed">{stage.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeChapter.interactiveWidget === 'fhs' && (
                <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-4">
                  <div className="flex items-center gap-2">
                    <FolderTree className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <h3 className="font-display text-base font-medium text-[#1F1622]">
                      Linux Dizin Hiyerarşisi (FHS) Haritası
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {LINUX_FHS_DIRS.map((dir) => (
                      <div
                        key={dir.path}
                        className="p-3 rounded-lg bg-white border border-[#EFE7EC] flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <code className="font-mono text-xs font-semibold text-[#881337]">
                            {dir.path}
                          </code>
                          <span className="text-[10px] text-[#6E6073] truncate max-w-[60%]">
                            {dir.examples}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5E5262] leading-relaxed">{dir.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeChapter.interactiveWidget === 'chmod' && <ChmodCalculatorWidget />}

              {activeChapter.interactiveWidget === 'distros' && (
                <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-base font-medium text-[#1F1622]">
                      Dağıtım (Distro) Karşılaştırma Matrisi
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(['Tümü', 'Başlangıç', 'Orta', 'Oyun', 'İleri'] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setDistroLevelFilter(lvl)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                            distroLevelFilter === lvl
                              ? 'bg-[#9D174D] text-white border-[#9D174D]'
                              : 'bg-white text-[#5E5262] border-[#E6D7E1] hover:border-[#9D174D]'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#EFE7EC] text-[#6E6073]">
                          <th className="py-2 pr-3 font-medium">Dağıtım</th>
                          <th className="py-2 px-3 font-medium">Taban</th>
                          <th className="py-2 px-3 font-medium">Paket</th>
                          <th className="py-2 px-3 font-medium">Sürüm</th>
                          <th className="py-2 pl-3 font-medium">En Uygun</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredDistros.map((d) => (
                          <tr key={d.name} className="border-b border-[#F2EBF0] last:border-b-0">
                            <td className="py-2.5 pr-3 font-semibold text-[#881337] whitespace-nowrap">
                              {d.name}
                            </td>
                            <td className="py-2.5 px-3 text-[#2D2231] whitespace-nowrap">{d.base}</td>
                            <td className="py-2.5 px-3 font-mono text-[11px] text-[#5E5262] whitespace-nowrap">
                              {d.packageManager}
                            </td>
                            <td className="py-2.5 px-3 text-[#5E5262] whitespace-nowrap">
                              {d.releaseModel}
                            </td>
                            <td className="py-2.5 pl-3 text-[#5E5262] leading-relaxed min-w-[210px]">
                              {d.bestFor}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Textbook Sections */}
              <div className="space-y-6">
                {activeChapter.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-2.5">
                    <h3 className="font-display text-lg font-medium text-[#1F1622]">{sec.heading}</h3>
                    <ul className="space-y-2">
                      {sec.points.map((pt) => {
                        const colonIdx = pt.indexOf(':');
                        const hasLead = colonIdx > 1 && colonIdx < 54 && !pt.slice(0, colonIdx).includes('http');
                        return (
                          <li
                            key={pt}
                            className="text-sm text-[#2D2231] leading-relaxed flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#9D174D] mt-2 shrink-0"
                            />
                            <span>
                              {hasLead ? (
                                <>
                                  <strong className="font-semibold text-[#1F1622]">
                                    {pt.slice(0, colonIdx + 1)}
                                  </strong>
                                  {pt.slice(colonIdx + 1)}
                                </>
                              ) : (
                                pt
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Terminal Commands */}
              {activeChapter.commands.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="font-display text-base font-medium text-[#1F1622]">
                    Uygulamalı Terminal Komutları
                  </h3>
                  <div className="space-y-3">
                    {activeChapter.commands.map((cmd) => (
                      <CommandCard key={cmd.label} item={cmd} />
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Q&A Review */}
              {activeChapter.qas.length > 0 && (
                <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-3">
                  <h3 className="font-display text-base font-medium text-[#1F1622]">
                    Kendini Test Et
                  </h3>
                  <div className="space-y-3">
                    {activeChapter.qas.map((qa) => (
                      <div key={qa.q} className="space-y-1 text-xs sm:text-sm">
                        <p className="font-semibold text-[#881337]">{qa.q}</p>
                        <p className="text-[#2D2231] leading-relaxed">{qa.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Chapter Prev / Next Footer */}
              <div className="pt-5 border-t border-[#EFE7EC] flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeChapterIdx <= 0}
                  onClick={() => {
                    if (activeChapterIdx > 0) {
                      setActiveChapterId(LINUX_DEEP_CHAPTERS[activeChapterIdx - 1].id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E5262] hover:text-[#881337] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Önceki Bölüm</span>
                </button>
                <button
                  type="button"
                  disabled={activeChapterIdx >= LINUX_DEEP_CHAPTERS.length - 1}
                  onClick={() => {
                    if (activeChapterIdx < LINUX_DEEP_CHAPTERS.length - 1) {
                      setActiveChapterId(LINUX_DEEP_CHAPTERS[activeChapterIdx + 1].id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#881337] hover:text-[#9D174D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Sonraki Bölüm</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        )}

        {/* ==================== TAB 2: VİDEO REHBERLERİ (8) ==================== */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
            <aside className="rounded-xl bg-white border border-[#EFE7EC] p-3 space-y-1.5 lg:sticky lg:top-20">
              {YUSUF_IPEK_VIDEO_RESOURCES.map((vid, index) => {
                const selected = vid.id === activeVideo.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideoId(vid.id)}
                    className={`w-full text-left px-3 py-3 rounded-lg transition-colors cursor-pointer space-y-1 ${
                      selected
                        ? 'bg-[#FDF2F8] text-[#881337]'
                        : 'text-[#2D2231] hover:bg-[#FCF9FB]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-[11px] text-[#9D174D] mt-0.5 shrink-0">
                        0{index + 1}
                      </span>
                      <span className={`text-xs leading-snug ${selected ? 'font-semibold' : 'font-medium'}`}>
                        {vid.title}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#6E6073] pl-5">
                      <span>{vid.author}</span>
                      {vid.hasPublishedChapters ? (
                        <span>{vid.chapters.length} bölüm</span>
                      ) : vid.refTimestampLabel ? (
                        <span>{vid.refTimestampLabel}</span>
                      ) : (
                        <span>Rehber</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </aside>

            <article className="rounded-xl bg-white border border-[#EFE7EC] p-6 sm:p-8 space-y-6">
              <header className="space-y-3 border-b border-[#EFE7EC] pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#9D174D]">
                    {activeVideo.author} · YouTube Video Rehberi
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {onOpenKnowledgeEntry && (
                      <button
                        type="button"
                        onClick={() => onOpenKnowledgeEntry(activeVideo.kbEntryId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FCF9FB] border border-[#E6D7E1] text-[#2D2231] hover:border-[#9D174D] hover:text-[#881337] cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tam Notu Bilgi Bankasında Aç</span>
                      </button>
                    )}
                    <a
                      href={activeVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#9D174D] text-white hover:bg-[#831843] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Videoyu Aç</span>
                    </a>
                  </div>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-medium text-[#1F1622] leading-snug">
                  {activeVideo.title}
                </h2>
                <p className="text-sm text-[#5E5262] leading-relaxed">{activeVideo.summary}</p>
                <div className="flex items-center gap-2 text-xs text-[#6E6073] break-all">
                  <Link2 className="w-3.5 h-3.5 text-[#9D174D] shrink-0" aria-hidden="true" />
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#881337] hover:underline underline-offset-4"
                  >
                    {activeVideo.url}
                  </a>
                </div>
              </header>

              {/* Verified Chapter Timeline */}
              {activeVideo.hasPublishedChapters && activeVideo.chapters.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-display text-base font-medium text-[#1F1622] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>Bölüm Zaman Çizelgesi</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeVideo.chapters.map((ch) => (
                      <div
                        key={`${ch.time}-${ch.label}`}
                        className="px-3 py-2 rounded-lg bg-[#FCF9FB] border border-[#EFE7EC] flex items-start gap-2.5 text-xs"
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#881337] shrink-0 tabular-nums">
                          {ch.time}
                        </span>
                        <span className="text-[#2D2231] leading-snug">{ch.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Takeaways */}
              <div className="space-y-3">
                <h3 className="font-display text-base font-medium text-[#1F1622]">
                  Öne Çıkan Bilgiler ve Özet Notlar
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeVideo.keyTakeaways.map((kt) => (
                    <div
                      key={kt.heading}
                      className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-1"
                    >
                      <p className="text-xs font-semibold text-[#881337]">{kt.heading}</p>
                      <p className="text-xs text-[#2D2231] leading-relaxed">{kt.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commands */}
              {activeVideo.commands.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-display text-base font-medium text-[#1F1622]">
                    Videodaki Konularla İlgili Komutlar
                  </h3>
                  <div className="space-y-2.5">
                    {activeVideo.commands.map((cmd) => (
                      <CommandCard key={cmd.label} item={cmd} />
                    ))}
                  </div>
                </div>
              )}

              {/* Q&A */}
              {activeVideo.qas.length > 0 && (
                <div className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-2.5">
                  <h3 className="font-display text-sm font-semibold text-[#1F1622]">
                    Hızlı Soru – Cevap
                  </h3>
                  {activeVideo.qas.map((qa) => (
                    <div key={qa.q} className="space-y-1 text-xs">
                      <p className="font-semibold text-[#881337]">{qa.q}</p>
                      <p className="text-[#2D2231] leading-relaxed">{qa.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </article>
          </div>
        )}

        {/* ==================== TAB 3: UYGULAMA BUZDAĞI ==================== */}
        {activeTab === 'iceberg' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-medium text-[#1F1622]">
                  5 Katmanlı Linux Uygulama Buzdağı
                </h2>
                <p className="text-xs sm:text-sm text-[#5E5262]">
                  Yüzeydeki günlük GUI araçlarından en dipte yer alan çekirdek ve hata ayıklama
                  araçlarına kadar etkileşimli arama.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-[#6E6073] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={icebergQuery}
                  onChange={(e) => setIcebergQuery(e.target.value)}
                  placeholder="Araç veya kategori ara (örn. tmux)"
                  className="w-full h-9 pl-9 pr-3 rounded-lg bg-white border border-[#E6D7E1] text-xs text-[#1F1622] placeholder:text-[#8E7F93] focus:outline-none focus:border-[#9D174D]"
                />
              </div>
            </div>

            <div className="space-y-4">
              {filteredIceberg.map((layer) => {
                const isDeepest = layer.level === 5;
                return (
                  <div
                    key={layer.id}
                    className={`rounded-xl border p-5 sm:p-6 space-y-4 ${layer.tone}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span
                          className={`font-mono text-[11px] font-semibold uppercase tracking-wide ${
                            isDeepest ? 'text-[#F5B6D0]' : 'text-[#9D174D]'
                          }`}
                        >
                          Katman 0{layer.level}
                        </span>
                        <h3
                          className={`font-display text-lg font-medium ${
                            isDeepest ? 'text-white' : 'text-[#1F1622]'
                          }`}
                        >
                          {layer.name}
                        </h3>
                      </div>
                      <p
                        className={`text-xs ${
                          isDeepest ? 'text-[#E3CDD9]' : 'text-[#5E5262]'
                        }`}
                      >
                        {layer.subtitle}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {layer.items.map((item) => (
                        <div
                          key={item.name}
                          className={`p-3.5 rounded-lg border space-y-1 ${
                            isDeepest
                              ? 'bg-[#362433] border-[#573A52]'
                              : 'bg-white border-[#EFE7EC]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-xs font-semibold ${
                                isDeepest ? 'text-white' : 'text-[#1F1622]'
                              }`}
                            >
                              {item.name}
                            </span>
                            <span
                              className={`text-[10px] font-medium shrink-0 ${
                                isDeepest ? 'text-[#F5B6D0]' : 'text-[#881337]'
                              }`}
                            >
                              {item.category}
                            </span>
                          </div>
                          <p
                            className={`text-[11px] leading-relaxed ${
                              isDeepest ? 'text-[#E3CDD9]' : 'text-[#5E5262]'
                            }`}
                          >
                            {item.role}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              {filteredIceberg.length === 0 && (
                <p className="text-sm text-[#6E6073] py-6 text-center">
                  Aramayla eşleşen Linux aracı bulunamadı.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 4: TÜM KAYNAK BAĞLANTILARI ==================== */}
        {activeTab === 'sources' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: `Tümü (${externalSources.length})` },
                    {
                      id: 'youtube',
                      label: `YouTube (${externalSources.filter((e) => e.sourceType === 'youtube').length})`,
                    },
                    {
                      id: 'pdf',
                      label: `MEB / BGD PDF (${externalSources.filter((e) => e.sourceType === 'pdf').length})`,
                    },
                    {
                      id: 'web',
                      label: `Web / Depo (${externalSources.filter((e) => e.sourceType !== 'youtube' && e.sourceType !== 'pdf').length})`,
                    },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSourceFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      sourceFilter === f.id
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-white text-[#5E5262] border-[#E6D7E1] hover:border-[#9D174D]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-72">
                <Search
                  className="w-4 h-4 text-[#6E6073] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={sourceQuery}
                  onChange={(e) => setSourceQuery(e.target.value)}
                  placeholder="Başlık, konu veya bağlantı ara..."
                  className="w-full h-9 pl-9 pr-3 rounded-lg bg-white border border-[#E6D7E1] text-xs text-[#1F1622] placeholder:text-[#8E7F93] focus:outline-none focus:border-[#9D174D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {filteredSources.map((entry) => {
                const isExpanded = expandedSourceId === entry.id;
                const Icon =
                  entry.sourceType === 'youtube'
                    ? PlayCircle
                    : entry.sourceType === 'pdf'
                    ? FileText
                    : ShieldCheck;
                return (
                  <div
                    key={entry.id}
                    className="rounded-xl bg-white border border-[#EFE7EC] p-5 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#9D174D] font-medium">
                          <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{entry.sourceTitle}</span>
                        </div>
                        <h3 className="font-display text-base font-medium text-[#1F1622] leading-snug">
                          {entry.title}
                        </h3>
                        <p className="text-xs text-[#5E5262] leading-relaxed">{entry.summary}</p>
                      </div>
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void copyText(entry.sourceRef.trim(), 'Bağlantı kopyalandı')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#FCF9FB] border border-[#E6D7E1] text-[#5E5262] hover:border-[#9D174D] hover:text-[#881337] cursor-pointer"
                        >
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>URL Kopyala</span>
                        </button>
                        <a
                          href={entry.sourceRef.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#9D174D] text-white hover:bg-[#831843] transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          <span>{entry.sourceType === 'youtube' ? 'Videoyu Aç' : 'Kaynağı Aç'}</span>
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#F4EEF2] text-[11px]">
                      <a
                        href={entry.sourceRef.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#6E6073] hover:text-[#881337] hover:underline truncate max-w-full sm:max-w-[65%]"
                      >
                        {entry.sourceRef}
                      </a>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => setExpandedSourceId(isExpanded ? null : entry.id)}
                          className="font-medium text-[#881337] hover:underline cursor-pointer"
                        >
                          {isExpanded ? 'Özeti Gizle' : 'Detaylı İçeriği Göster'}
                        </button>
                        {onOpenKnowledgeEntry && (
                          <button
                            type="button"
                            onClick={() => onOpenKnowledgeEntry(entry.id)}
                            className="font-medium text-[#5E5262] hover:text-[#881337] hover:underline cursor-pointer"
                          >
                            Bilgi Bankasında Aç
                          </button>
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-2 p-4 rounded-lg bg-[#FCF9FB] border border-[#EFE7EC] text-xs text-[#2D2231] whitespace-pre-line leading-relaxed max-h-[420px] overflow-y-auto">
                        {entry.content}
                      </div>
                    )}
                  </div>
                );
              })}
              {filteredSources.length === 0 && (
                <p className="text-sm text-[#6E6073] py-6 text-center">
                  Filtreyle eşleşen kaynak bağlantısı bulunamadı.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
