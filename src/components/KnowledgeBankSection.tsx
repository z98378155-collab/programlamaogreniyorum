import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  Check,
  Cloud,
  CloudUpload,
  Code2,
  Copy,
  Database,
  Edit3,
  FolderPlus,
  Layers,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  KNOWLEDGE_CATEGORY_LABELS,
  type KnowledgeCategoryId,
  type KnowledgeEntry,
} from '../data/knowledgeRepository';

type TopicFilter =
  | 'all'
  | 'programming'
  | 'dbms-ai'
  | 'cloud-deploy'
  | 'dotnet-api'
  | 'cyber'
  | 'custom'
  | 'starred';

interface KnowledgeBankSectionProps {
  entries: KnowledgeEntry[];
  cloudSyncedIds: ReadonlySet<string>;
  isSignedIn: boolean;
  syncingCorpus: boolean;
  onSyncCorpus: () => void;
  onSignIn: () => void;
  onSaveEntry: (entry: KnowledgeEntry) => void;
  onToggleStar: (entry: KnowledgeEntry) => void;
  onDeleteEntry: (entryId: string) => void;
}

const FILTER_TABS: { id: TopicFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'programming', label: 'Programlama & SQL/PHP' },
  { id: 'dbms-ai', label: 'Veri Tabanı & AI' },
  { id: 'cloud-deploy', label: 'Bulut & Git' },
  { id: 'dotnet-api', label: 'C# & .NET' },
  { id: 'cyber', label: 'Siber Güvenlik & Hukuk' },
  { id: 'custom', label: 'Kişisel Notlar' },
  { id: 'starred', label: 'Yıldızlılar' },
];

function getCategoryIcon(category: KnowledgeCategoryId) {
  switch (category) {
    case 'dbms-ai':
      return Database;
    case 'cloud-deploy':
      return Cloud;
    case 'dotnet-api':
      return Layers;
    case 'meb-cyber':
    case 'fintech':
    case 'cyber-law':
    case 'cyber-defense':
      return ShieldCheck;
    case 'vtys-youtube':
    case 'software-eng':
      return Code2;
    default:
      return BookMarked;
  }
}

function matchesTopicFilter(entry: KnowledgeEntry, filter: TopicFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'starred') return entry.starred;
  if (filter === 'programming') {
    return entry.category === 'software-eng' || entry.category === 'vtys-youtube';
  }
  if (filter === 'cyber') {
    return (
      entry.category === 'meb-cyber' ||
      entry.category === 'fintech' ||
      entry.category === 'cyber-law' ||
      entry.category === 'cyber-defense'
    );
  }
  return entry.category === filter;
}

function renderStructuredContent(content: string): React.ReactNode {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let codeBuffer: string[] = [];

  const flushCode = (key: string) => {
    if (codeBuffer.length === 0) return;
    const text = codeBuffer.join('\n');
    codeBuffer = [];
    blocks.push(
      <pre
        key={key}
        className="my-3 p-4 rounded-xl bg-[#1F1622] border border-[#2D2231] overflow-x-auto font-mono text-xs leading-6 text-[#F5EDF7]"
      >
        {text}
      </pre>
    );
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    const isIndentedCode =
      line.startsWith('  git ') ||
      line.startsWith('  <?php') ||
      line.startsWith('  $pdo') ||
      line.startsWith('  $stmt') ||
      line.startsWith('  $liste') ||
      line.startsWith('  ?>') ||
      line.startsWith('    ') ||
      trimmed.startsWith('public ') ||
      trimmed.startsWith('using ') ||
      trimmed.startsWith('var ') ||
      trimmed.startsWith('dotnet ') ||
      trimmed.startsWith('SELECT ') ||
      trimmed.startsWith('CREATE ') ||
      trimmed.startsWith('INSERT ') ||
      trimmed.startsWith('{') ||
      trimmed.startsWith('}') ||
      trimmed.startsWith('[') ||
      trimmed.startsWith('# ');

    if (isIndentedCode) {
      codeBuffer.push(line);
      return;
    }

    flushCode(`code-${idx}`);

    if (!trimmed) {
      return;
    }

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h4
          key={`h2-${idx}`}
          className="font-display text-lg sm:text-xl font-semibold text-[#1F1622] pt-4 pb-1 border-b border-[#EFE5EC] first:pt-0"
        >
          {trimmed.slice(3)}
        </h4>
      );
    } else if (trimmed.startsWith('### ')) {
      blocks.push(
        <h5 key={`h3-${idx}`} className="text-sm sm:text-base font-semibold text-[#9D174D] pt-3">
          {trimmed.slice(4)}
        </h5>
      );
    } else if (trimmed.startsWith('- ')) {
      blocks.push(
        <div
          key={`li-${idx}`}
          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2D2231] leading-relaxed pl-1"
        >
          <span className="text-[#9D174D] font-bold mt-0.5 shrink-0">•</span>
          <span>{trimmed.slice(2)}</span>
        </div>
      );
    } else {
      blocks.push(
        <p key={`p-${idx}`} className="text-xs sm:text-sm text-[#45384B] leading-relaxed">
          {trimmed}
        </p>
      );
    }
  });

  flushCode('code-end');
  return <div className="space-y-2">{blocks}</div>;
}

export const KnowledgeBankSection: React.FC<KnowledgeBankSectionProps> = ({
  entries,
  cloudSyncedIds,
  isSignedIn,
  syncingCorpus,
  onSyncCorpus,
  onSignIn,
  onSaveEntry,
  onToggleStar,
  onDeleteEntry,
}) => {
  const [filter, setFilter] = useState<TopicFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState<boolean>(false);
  const [editingEntry, setEditingEntry] = useState<KnowledgeEntry | null>(null);

  // Clean, distraction-free editor form state (source metadata stays hidden)
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<KnowledgeCategoryId>('custom');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formTags, setFormTags] = useState('');

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return entries.filter((entry) => {
      if (!matchesTopicFilter(entry, filter)) return false;
      if (!q) return true;
      const haystack = [
        entry.title,
        entry.summary,
        KNOWLEDGE_CATEGORY_LABELS[entry.category],
        entry.tags.join(' '),
        entry.content,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');
      return haystack.includes(q);
    });
  }, [entries, filter, searchQuery]);

  const activeEntry =
    filteredEntries.find((e) => e.id === selectedId) ?? filteredEntries[0] ?? null;

  const syncedCount = entries.filter((e) => cloudSyncedIds.has(e.id)).length;

  const openNewEditor = () => {
    setEditingEntry(null);
    setFormTitle('');
    setFormCategory('custom');
    setFormSummary('');
    setFormContent('');
    setFormTags('');
    setEditorOpen(true);
  };

  const openEditEditor = (entry: KnowledgeEntry) => {
    setEditingEntry(entry);
    setFormTitle(entry.title);
    setFormCategory(entry.category);
    setFormSummary(entry.summary);
    setFormContent(entry.content);
    setFormTags(entry.tags.join(', '));
    setEditorOpen(true);
  };

  const handleSubmitEditor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) {
      toast.error('Başlık ve içerik alanları boş bırakılamaz');
      return;
    }

    const now = new Date().toISOString();
    const parsedTags = formTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 15);

    const nextEntry: KnowledgeEntry = {
      id: editingEntry?.id ?? `kb_custom_${Date.now()}`,
      category: formCategory,
      sourceType: editingEntry?.sourceType ?? 'custom',
      sourceTitle: editingEntry?.sourceTitle || KNOWLEDGE_CATEGORY_LABELS[formCategory],
      sourceRef: '',
      title: formTitle.trim(),
      summary: formSummary.trim() || formTitle.trim(),
      content: formContent.trim(),
      tags: parsedTags,
      starred: editingEntry?.starred ?? false,
      isSeeded: editingEntry?.isSeeded ?? false,
      createdAt: editingEntry?.createdAt ?? now,
      updatedAt: now,
    };

    onSaveEntry(nextEntry);
    setSelectedId(nextEntry.id);
    setEditorOpen(false);
  };

  const handleCopy = async (text: string, id: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success(`${label} kopyalandı`);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast('Kopyalama yapılamadı');
    }
  };

  return (
    <section className="py-14 lg:py-20 bg-[#FAF7F9]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9D174D] inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bilgi Bankası · {entries.length} Konu Paketi</span>
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] leading-[1.15]">
              Kapsamlı Mühendislik Bilgi Bankası
            </h1>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              Programlama temelleri, veri tabanları (SQL/DBMS), PHP, C#/.NET, bulut ve Git/yayına
              alma rehberleri, güncel yapay zeka araçları ile siber güvenlik ve hukuk notları tek
              sade, aranabilir çalışma alanında.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openNewEditor}
              className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl bg-white border border-[#E6D7E1] text-xs font-medium text-[#1F1622] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer"
            >
              <FolderPlus className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
              <span>Yeni Bilgi Kaydı Ekle</span>
            </button>

            {isSignedIn ? (
              <button
                type="button"
                onClick={onSyncCorpus}
                disabled={syncingCorpus}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer disabled:opacity-60"
              >
                <CloudUpload className="w-4 h-4" aria-hidden="true" />
                <span>
                  {syncingCorpus
                    ? 'Veritabanına Kaydediliyor...'
                    : syncedCount === entries.length
                    ? `Veritabanını Güncelle (${syncedCount}/${entries.length})`
                    : `Tümünü Veritabanına Kaydet (${syncedCount}/${entries.length})`}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer"
              >
                <Cloud className="w-4 h-4" aria-hidden="true" />
                <span>Google ile Giriş Yap & Veritabanına Aktar</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline Editor Drawer */}
        {editorOpen && (
          <form
            onSubmit={handleSubmitEditor}
            className="rounded-2xl bg-white border border-[#9D174D]/30 p-6 space-y-4 shadow-[0_12px_32px_rgba(157,23,77,0.08)]"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EFE5EC]">
              <h2 className="font-display text-xl font-semibold text-[#1F1622]">
                {editingEntry ? 'Bilgi Kaydını Düzenle' : 'Yeni Bilgi Kaydı Ekle'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Formu kapat"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#5A4B5E] hover:bg-[#FAF7F9] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs font-medium text-[#2D2231]">
                <span>Başlık *</span>
                <input
                  type="text"
                  required
                  maxLength={180}
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Örn: Docker Compose & PostgreSQL Bağlantı Notları"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-sm text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                />
              </label>

              <label className="space-y-1.5 text-xs font-medium text-[#2D2231]">
                <span>Konu Alanı</span>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as KnowledgeCategoryId)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-sm text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                >
                  {(Object.keys(KNOWLEDGE_CATEGORY_LABELS) as KnowledgeCategoryId[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {KNOWLEDGE_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 text-xs font-medium text-[#2D2231] md:col-span-2">
                <span>Etiketler (virgülle ayır, en fazla 15)</span>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="SQL, PHP, Docker, C#, Güvenlik"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-sm text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-xs font-medium text-[#2D2231]">
              <span>Kısa Özet</span>
              <input
                type="text"
                maxLength={1200}
                value={formSummary}
                onChange={(e) => setFormSummary(e.target.value)}
                placeholder="Bu bilgi paketinde hangi konular ve çözümler yer alıyor?"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-sm text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-medium text-[#2D2231]">
              <span>Detaylı İçerik * (## Başlık, ### Alt başlık, - Madde kullanabilirsin)</span>
              <textarea
                required
                rows={8}
                maxLength={48000}
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                placeholder="## Temel Kavramlar&#10;- ...&#10;&#10;## Uygulama Komutları&#10;  git status"
                className="w-full px-3.5 py-3 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-sm font-mono text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
              />
            </label>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#E6D7E1] text-xs font-medium text-[#5A4B5E] hover:bg-[#FAF7F9] cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] cursor-pointer"
              >
                {isSignedIn ? 'Veritabanına Kaydet' : 'Yerel Kaydet'}
              </button>
            </div>
          </form>
        )}

        {/* Search & Topic Filter Bar */}
        <div className="p-4 rounded-2xl bg-white border border-[#E6D7E1] space-y-3.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#9D174D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tüm konularda ara (örn: PDO, Vercel, 7545, GlobalExceptionHandler, git push, Redis, algoritma)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-sm text-[#1F1622] placeholder:text-[#7B6980] focus:outline-none focus:border-[#9D174D]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9D174D] text-white'
                      : 'bg-[#FAF7F9] text-[#5A4B5E] border border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#1F1622]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Knowledge Vault */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Sticky Index */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-2.5 max-h-[780px] overflow-y-auto pr-1">
            {filteredEntries.length === 0 ? (
              <div className="p-6 rounded-2xl bg-white border border-[#E6D7E1] text-center space-y-2">
                <p className="text-sm font-medium text-[#1F1622]">Eşleşen kayıt bulunamadı</p>
                <p className="text-xs text-[#6B5A70]">
                  Arama kelimesini değiştirebilir veya filtreyi “Tümü” yapabilirsin.
                </p>
              </div>
            ) : (
              filteredEntries.map((entry) => {
                const isActive = activeEntry?.id === entry.id;
                const Icon = getCategoryIcon(entry.category);
                const inCloud = cloudSyncedIds.has(entry.id);
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                      isActive
                        ? 'bg-[#FDF2F8] border-[#9D174D] shadow-[0_6px_18px_rgba(157,23,77,0.08)]'
                        : 'bg-white border-[#E6D7E1] hover:border-[#9D174D]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9D174D]">
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{KNOWLEDGE_CATEGORY_LABELS[entry.category]}</span>
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {inCloud && (
                          <span
                            title="Veritabanında kayıtlı"
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-[#047857]"
                          >
                            <Cloud className="w-3 h-3" aria-hidden="true" />
                            <span>DB</span>
                          </span>
                        )}
                        {entry.starred && (
                          <Star
                            className="w-3.5 h-3.5 text-[#9D174D] fill-[#9D174D]"
                            aria-label="Yıldızlı"
                          />
                        )}
                      </div>
                    </div>

                    <h3
                      className={`text-sm leading-snug ${
                        isActive
                          ? 'font-semibold text-[#881337]'
                          : 'font-medium text-[#1F1622]'
                      }`}
                    >
                      {entry.title}
                    </h3>

                    <p className="text-xs text-[#6B5A70] line-clamp-2 leading-relaxed">
                      {entry.summary}
                    </p>
                  </button>
                );
              })
            )}
          </aside>

          {/* Right Spacious Document Reader */}
          {activeEntry && (
            <article className="lg:col-span-8 rounded-2xl bg-white border border-[#E6D7E1] p-6 sm:p-8 space-y-6">
              {/* Top Metadata & Actions */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EFE5EC]">
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9D174D]">
                    <span>{KNOWLEDGE_CATEGORY_LABELS[activeEntry.category]}</span>
                    {cloudSyncedIds.has(activeEntry.id) && (
                      <>
                        <span className="text-[#C9B3C2]">·</span>
                        <span className="text-[#047857] inline-flex items-center gap-1">
                          <Cloud className="w-3 h-3" aria-hidden="true" />
                          <span>Bulutta Kayıtlı</span>
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-[#1F1622] leading-snug">
                    {activeEntry.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleStar(activeEntry)}
                    title={activeEntry.starred ? 'Yıldızı kaldır' : 'Yıldızla'}
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors cursor-pointer ${
                      activeEntry.starred
                        ? 'bg-[#FDF2F8] border-[#9D174D] text-[#9D174D]'
                        : 'bg-[#FAF7F9] border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D]'
                    }`}
                  >
                    <Star
                      className={`w-4 h-4 ${activeEntry.starred ? 'fill-[#9D174D]' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        `${activeEntry.title}\n\n${activeEntry.content}`,
                        activeEntry.id,
                        'Bilgi paketi'
                      )
                    }
                    title="Tüm içeriği kopyala"
                    className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#1F1622] cursor-pointer"
                  >
                    {copiedId === activeEntry.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditEditor(activeEntry)}
                    title="Kaydı düzenle"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {!activeEntry.isSeeded && (
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(activeEntry.id)}
                      title="Kişisel kaydı sil"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Clean Summary Callout (no source attribution clutter) */}
              <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                  {activeEntry.summary}
                </p>
              </div>

              {/* Structured Complete Reference Content */}
              <div className="pt-1">{renderStructuredContent(activeEntry.content)}</div>

              {/* Clean Topic Tags Footer */}
              {activeEntry.tags.length > 0 && (
                <div className="pt-5 border-t border-[#EFE5EC] flex flex-wrap items-center gap-2">
                  {activeEntry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[11px] text-[#5A4B5E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  );
};
