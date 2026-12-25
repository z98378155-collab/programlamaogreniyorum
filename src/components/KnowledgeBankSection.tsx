import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Check,
  Cloud,
  CloudUpload,
  Code2,
  Copy,
  Database,
  Edit3,
  ExternalLink,
  FolderPlus,
  Layers,
  Network,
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
import { KnowledgeVisualizer } from './KnowledgeVisualizer';
import { RichProse } from './RichProse';

type TopicFilter =
  | 'all'
  | 'dotnet-api'
  | 'architecture'
  | 'dbms-ai'
  | 'protocols-sql'
  | 'cloud-deploy'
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
  requestedEntryId?: string | null;
}

const FILTER_TABS: { id: TopicFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'dotnet-api', label: 'API, Node & Backend' },
  { id: 'architecture', label: 'Full Stack & Mimari' },
  { id: 'dbms-ai', label: 'Veri Tabanı & Cache' },
  { id: 'protocols-sql', label: 'SQL & Ağ Protokolleri' },
  { id: 'cloud-deploy', label: 'Bulut & Docker' },
  { id: 'cyber', label: 'Siber Güvenlik & Auth' },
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
  if (filter === 'architecture') return entry.category === 'software-eng';
  if (filter === 'protocols-sql') return entry.category === 'vtys-youtube';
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

interface SectionHeading {
  id: string;
  label: string;
}

function extractSectionHeadings(content: string): SectionHeading[] {
  const headings: SectionHeading[] = [];
  content.split('\n').forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      headings.push({
        id: `kb-sec-${idx}`,
        label: trimmed.slice(3).trim(),
      });
    }
  });
  return headings;
}

function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 185));
}

function isCodeLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (/^\d+\.\s/.test(trimmed)) return false;
  return (
    line.startsWith('  git ') ||
    line.startsWith('  db.') ||
    line.startsWith('  docker ') ||
    line.startsWith('  mongostat') ||
    line.startsWith('  mongotop') ||
    line.startsWith('  mongodump') ||
    line.startsWith('  mongorestore') ||
    line.startsWith('  mongoimport') ||
    line.startsWith('  <?php') ||
    line.startsWith('  $pdo') ||
    line.startsWith('  $stmt') ||
    line.startsWith('  $liste') ||
    line.startsWith('  ?>') ||
    line.startsWith('    ') ||
    line.startsWith('  "') ||
    line.startsWith('  {') ||
    line.startsWith('  }') ||
    trimmed.startsWith('kali >') ||
    trimmed.startsWith('mysql >') ||
    trimmed.startsWith('pi >') ||
    trimmed.startsWith('root@kali:') ||
    trimmed.startsWith('public ') ||
    trimmed.startsWith('using ') ||
    trimmed.startsWith('var ') ||
    trimmed.startsWith('dotnet ') ||
    trimmed.startsWith('SELECT ') ||
    trimmed.startsWith('CREATE ') ||
    trimmed.startsWith('INSERT ') ||
    trimmed.startsWith('VALUES ') ||
    trimmed.startsWith('BEGIN TRANSACTION') ||
    trimmed.startsWith('COMMIT') ||
    trimmed.startsWith('SET ') ||
    trimmed.startsWith('INCR ') ||
    trimmed.startsWith('EXPIRE ') ||
    trimmed.startsWith('FROM ') ||
    trimmed.startsWith('WORKDIR ') ||
    trimmed.startsWith('COPY ') ||
    trimmed.startsWith('RUN ') ||
    trimmed.startsWith('USER ') ||
    trimmed.startsWith('EXPOSE ') ||
    trimmed.startsWith('ENTRYPOINT ') ||
    trimmed.startsWith('services:') ||
    trimmed.startsWith('volumes:') ||
    trimmed.startsWith('Assert.') ||
    trimmed.startsWith('// ') ||
    trimmed.startsWith('-- ') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('}') ||
    trimmed.startsWith('[')
  );
}

function renderDefinitionText(text: string): React.ReactNode {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 1 && colonIdx <= 82) {
    const term = text.slice(0, colonIdx).trim();
    const rest = text.slice(colonIdx + 1).trim();
    if (rest && !term.includes('http') && !term.includes('://')) {
      return (
        <>
          <strong className="font-semibold text-[#1F1622]">
            <RichProse text={term} />:
          </strong>{' '}
          <RichProse text={rest} className="text-[#45384B]" />
        </>
      );
    }
  }
  return <RichProse text={text} className="text-[#45384B]" />;
}

function parseTableRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

function renderStructuredContent(content: string): React.ReactNode {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let codeBuffer: string[] = [];
  let inFencedCode = false;
  let fenceLang = '';
  let tableBuffer: string[] = [];

  const flushCode = (key: string) => {
    if (codeBuffer.length === 0) return;
    const text = codeBuffer.join('\n').replace(/^\n+|\n+$/g, '');
    codeBuffer = [];
    if (!text) return;
    blocks.push(
      <div key={key} className="my-3.5 rounded-xl bg-[#1F1622] border border-[#2D2231] overflow-hidden">
        {fenceLang && (
          <div className="px-4 py-1.5 border-b border-[#2D2231] text-[10px] font-mono text-[#C4B8CA] uppercase">
            {fenceLang}
          </div>
        )}
        <pre className="p-4 overflow-x-auto font-mono text-xs leading-6 text-[#F5EDF7]">
          {text}
        </pre>
      </div>
    );
    fenceLang = '';
  };

  const flushTable = (key: string) => {
    if (tableBuffer.length === 0) return;
    const rows = tableBuffer;
    tableBuffer = [];
    const headerCells = parseTableRow(rows[0]);
    const isSeparator = rows[1] && /^\|?[\s:-]+(?:\|[\s:-]+)*\|?$/.test(rows[1].trim());
    const bodyRows = rows.slice(isSeparator ? 2 : 1).map(parseTableRow);

    blocks.push(
      <div key={key} className="my-3.5 overflow-x-auto rounded-xl border border-[#EFE7EC]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F9] border-b border-[#EFE7EC]">
              {headerCells.map((cell, ci) => (
                <th key={ci} className="px-3.5 py-2 font-semibold text-[#1F1622]">
                  <RichProse text={cell} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE7EC]">
            {bodyRows.map((cells, ri) => (
              <tr key={ri} className="bg-white hover:bg-[#FCF9FB]">
                {cells.map((cell, ci) => (
                  <td key={ci} className="px-3.5 py-2 text-[#45384B]">
                    <RichProse text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      flushTable(`tbl-fence-${idx}`);
      if (inFencedCode) {
        inFencedCode = false;
        flushCode(`fence-end-${idx}`);
      } else {
        flushCode(`pre-fence-${idx}`);
        inFencedCode = true;
        fenceLang = trimmed.slice(3).trim();
      }
      return;
    }

    if (inFencedCode) {
      codeBuffer.push(line);
      return;
    }

    if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2) {
      flushCode(`pre-tbl-${idx}`);
      tableBuffer.push(line);
      return;
    } else if (tableBuffer.length > 0) {
      flushTable(`tbl-${idx}`);
    }

    if (isCodeLine(line) || (codeBuffer.length > 0 && trimmed.startsWith('# '))) {
      codeBuffer.push(line);
      return;
    }

    if (!trimmed) {
      if (codeBuffer.length > 0 && idx + 1 < lines.length && isCodeLine(lines[idx + 1])) {
        codeBuffer.push('');
        return;
      }
      flushCode(`code-${idx}`);
      return;
    }

    flushCode(`code-${idx}`);

    if (trimmed.startsWith('# ')) {
      blocks.push(
        <h3
          key={`h1-${idx}`}
          className="font-display text-xl sm:text-2xl font-semibold text-[#1F1622] pb-2 border-b border-[#EFE5EC]"
        >
          {trimmed.slice(2)}
        </h3>
      );
    } else if (trimmed.startsWith('## ')) {
      blocks.push(
        <h4
          key={`h2-${idx}`}
          id={`kb-sec-${idx}`}
          className="scroll-mt-24 font-display text-lg sm:text-xl font-semibold text-[#1F1622] pt-5 pb-1.5 border-b border-[#EFE5EC] first:pt-0"
        >
          {trimmed.slice(3)}
        </h4>
      );
    } else if (trimmed.startsWith('### ')) {
      blocks.push(
        <h5 key={`h3-${idx}`} className="text-sm sm:text-base font-semibold text-[#9D174D] pt-3.5">
          {trimmed.slice(4)}
        </h5>
      );
    } else if (trimmed.startsWith('- ')) {
      blocks.push(
        <div
          key={`li-${idx}`}
          className="flex items-start gap-2.5 text-xs sm:text-sm leading-[1.7] pl-1"
        >
          <span className="text-[#9D174D] font-bold mt-0.5 shrink-0">•</span>
          <span>{renderDefinitionText(trimmed.slice(2))}</span>
        </div>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      const match = trimmed.match(/^(\d+\.)\s+(.*)$/);
      blocks.push(
        <div
          key={`ol-${idx}`}
          className="flex items-start gap-2.5 text-xs sm:text-sm leading-[1.7] pl-1"
        >
          <span className="font-mono text-xs font-semibold text-[#9D174D] mt-0.5 shrink-0">
            {match?.[1]}
          </span>
          <span>{renderDefinitionText(match?.[2] ?? trimmed)}</span>
        </div>
      );
    } else {
      blocks.push(
        <p key={`p-${idx}`} className="text-xs sm:text-sm text-[#45384B] leading-[1.75]">
          <RichProse text={trimmed} />
        </p>
      );
    }
  });

  flushTable('tbl-end');
  flushCode('code-end');
  return <div className="space-y-2.5">{blocks}</div>;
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
  requestedEntryId = null,
}) => {
  const [filter, setFilter] = useState<TopicFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? '');

  useEffect(() => {
    if (!requestedEntryId) return;
    if (entries.some((e) => e.id === requestedEntryId)) {
      setFilter('all');
      setSearchQuery('');
      setSelectedId(requestedEntryId);
      setViewMode('read');
    }
  }, [requestedEntryId, entries]);
  const [viewMode, setViewMode] = useState<'read' | 'visual'>('read');
  const [visualExpanded, setVisualExpanded] = useState<boolean>(false);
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

  const activeHeadings = useMemo(
    () => (activeEntry ? extractSectionHeadings(activeEntry.content) : []),
    [activeEntry]
  );

  const activeReadMinutes = useMemo(
    () => (activeEntry ? estimateReadingMinutes(activeEntry.content) : 1),
    [activeEntry]
  );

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
    <section className="py-12 lg:py-16 bg-[#FCF9FB]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-medium text-[#9D174D] block">
              Bilgi Bankası · {entries.length} Doküman
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F1622] leading-[1.15]">
              Mühendislik Bilgi Bankası
            </h1>
            <p className="text-sm sm:text-base text-[#5E5262] leading-relaxed">
              Full Stack (React, Next.js, TypeScript, Node/Express), REST/GraphQL, Git, Docker,
              MongoDB/NoSQL, SQL/Redis, yapay zeka ve siber güvenlik dokümanları tek düzenli arşivde.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openNewEditor}
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg bg-white border border-[#EFE7EC] text-xs font-medium text-[#1F1622] hover:border-[#D4B8C7] hover:text-[#881337] transition-colors cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>Yeni Kayıt</span>
            </button>

            {isSignedIn ? (
              <button
                type="button"
                onClick={onSyncCorpus}
                disabled={syncingCorpus}
                className="inline-flex items-center gap-2 px-4 h-9 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer disabled:opacity-60"
              >
                <CloudUpload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {syncingCorpus
                    ? 'Kaydediliyor...'
                    : syncedCount === entries.length
                    ? `Bulutu Güncelle (${syncedCount}/${entries.length})`
                    : `Buluta Kaydet (${syncedCount}/${entries.length})`}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-2 px-4 h-9 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer"
              >
                <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Giriş Yap & Kaydet</span>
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
                  placeholder="React, Next.js, TypeScript, GraphQL, PKCE, Docker, Güvenlik"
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
        <div className="p-4 rounded-xl bg-white border border-[#EFE7EC] space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#8C7A92] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Konularda ara (örn: MongoDB, Git, Docker, React, Next.js, GraphQL, PKCE, XSS, SQL)..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#FCF9FB] border border-[#EFE7EC] text-sm text-[#1F1622] placeholder:text-[#8C7A92] focus:outline-none focus:border-[#9D174D]"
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
                      ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                      : 'text-[#5E5262] hover:bg-[#FCF9FB] hover:text-[#1F1622]'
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
          {/* Left Sticky Index (hides cleanly when Visualization Mode is expanded to full width) */}
          {!(viewMode === 'visual' && visualExpanded) && (
            <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-2 max-h-[780px] overflow-y-auto pr-1">
            {filteredEntries.length === 0 ? (
              <div className="p-6 rounded-xl bg-white border border-[#EFE7EC] text-center space-y-2">
                <p className="text-sm font-medium text-[#1F1622]">Eşleşen kayıt bulunamadı</p>
                <p className="text-xs text-[#6E6073]">
                  Arama kelimesini değiştirebilir veya filtreyi “Tümü” yapabilirsin.
                </p>
              </div>
            ) : (
              filteredEntries.map((entry) => {
                const isActive = activeEntry?.id === entry.id;
                const Icon = getCategoryIcon(entry.category);
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                      isActive
                        ? 'bg-white border-[#9D174D]'
                        : 'bg-white/70 border-[#EFE7EC] hover:border-[#D4B8C7] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9D174D]">
                        <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{KNOWLEDGE_CATEGORY_LABELS[entry.category]}</span>
                      </span>
                      {entry.starred && (
                        <Star
                          className="w-3.5 h-3.5 text-[#9D174D] fill-[#9D174D] shrink-0"
                          aria-label="Yıldızlı"
                        />
                      )}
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

                    <p className="text-xs text-[#6E6073] line-clamp-2 leading-relaxed">
                      {entry.summary}
                    </p>
                  </button>
                );
              })
            )}
            </aside>
          )}

          {/* Right Spacious Document Reader / Interactive Visualizer */}
          {activeEntry && (
            <article
              className={`${
                viewMode === 'visual' && visualExpanded ? 'lg:col-span-12' : 'lg:col-span-8'
              } rounded-xl bg-white border border-[#EFE7EC] p-6 sm:p-8 space-y-6`}
            >
              {/* Top Metadata & Actions */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EFE5EC]">
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9D174D]">
                    <span>{KNOWLEDGE_CATEGORY_LABELS[activeEntry.category]}</span>
                    <span className="text-[#C9B3C2]">·</span>
                    <span className="text-[#6E6073]">~{activeReadMinutes} dk okuma</span>
                    {activeHeadings.length > 0 && (
                      <>
                        <span className="text-[#C9B3C2]">·</span>
                        <span className="text-[#6E6073]">{activeHeadings.length} bölüm</span>
                      </>
                    )}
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

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {/* Segmented Reader / Visualization Mode Toggle */}
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('read');
                        setVisualExpanded(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        viewMode === 'read'
                          ? 'bg-white text-[#881337] font-semibold border border-[#EFE7EC]'
                          : 'text-[#5E5262] hover:text-[#1F1622]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Okuma</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('visual')}
                      className={`inline-flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        viewMode === 'visual'
                          ? 'bg-white text-[#881337] font-semibold border border-[#EFE7EC]'
                          : 'text-[#5E5262] hover:text-[#1F1622]'
                      }`}
                    >
                      <Network className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Görselleştirme</span>
                    </button>
                  </div>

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
                    className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#1F1622] whitespace-nowrap shrink-0 cursor-pointer"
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

              {viewMode === 'visual' ? (
                <KnowledgeVisualizer
                  entry={activeEntry}
                  isExpanded={visualExpanded}
                  onToggleExpand={() => setVisualExpanded((prev) => !prev)}
                  onSwitchToReader={(sectionTitle) => {
                    setViewMode('read');
                    setVisualExpanded(false);
                    if (sectionTitle) {
                      window.setTimeout(() => {
                        const match = activeHeadings.find((h) => h.label === sectionTitle);
                        if (match) {
                          document
                            .getElementById(match.id)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }, 60);
                    }
                  }}
                />
              ) : (
                <>
                  {/* Clean Summary Callout (no source attribution clutter) */}
                  <div className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-3">
                    <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                      {activeEntry.summary}
                    </p>

                    {activeHeadings.length >= 2 && (
                      <div className="pt-2.5 border-t border-[#EFE7EC] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                        <span className="font-medium text-[#6E6073]">İçindekiler:</span>
                        {activeHeadings.map((heading) => (
                          <button
                            key={heading.id}
                            type="button"
                            onClick={() => {
                              const target = document.getElementById(heading.id);
                              target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }}
                            className="text-left text-[#881337] hover:underline underline-offset-4 cursor-pointer"
                          >
                            {heading.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/^https?:\/\//i.test(activeEntry.sourceRef.trim()) && (
                      <div className="pt-2.5 border-t border-[#EFE7EC] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-[#6E6073] truncate max-w-full sm:max-w-[70%]">
                          {activeEntry.sourceTitle}
                        </span>
                        <a
                          href={activeEntry.sourceRef.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#881337] hover:text-[#9D174D] hover:underline underline-offset-4 shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{activeEntry.sourceType === 'youtube' ? 'Videoyu Aç' : 'Kaynağı Aç'}</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Structured Complete Content */}
                  <div className="pt-1">{renderStructuredContent(activeEntry.content)}</div>
                </>
              )}

              {/* Quiet Unboxed Metadata Footer */}
              {activeEntry.tags.length > 0 && (
                <div className="pt-5 border-t border-[#EFE7EC] text-xs text-[#6E6073]">
                  {activeEntry.tags.join(' · ')}
                </div>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  );
};
