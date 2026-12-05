import React, { useMemo, useState } from 'react';
import {
  Bot,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  Monitor,
  Search,
  Sparkles,
  Table2,
  Terminal,
  X,
} from 'lucide-react';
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
  TECH_CATALOG_CATEGORIES,
  TECH_CATALOG_ITEMS,
  type DotNetStackItem,
  type TechCatalogCategoryId,
} from '../data/techAndAiCatalog';
import { highlightCodeLine } from '../lib/syntaxHighlight';

type CatalogPillar = 'tech' | 'ai' | 'dotnet';
type OsFilter = 'all' | 'Windows' | 'Linux' | 'macOS' | 'Mobil';
type ViewLayout = 'table' | 'cards';

export const TechAndAiCatalogView: React.FC = () => {
  const [pillar, setPillar] = useState<CatalogPillar>('tech');

  // Pillar 1: DBMS / Libraries / DevOps filters
  const [category, setCategory] = useState<TechCatalogCategoryId>('all');
  const [osFilter, setOsFilter] = useState<OsFilter>('all');
  const [query, setQuery] = useState('');
  const [layout, setLayout] = useState<ViewLayout>('table');

  // Pillar 2: AI search
  const [aiQuery, setAiQuery] = useState('');

  // Pillar 3: .NET step-by-step selector & copy state
  const [activeStep, setActiveStep] = useState<number>(5);
  const [sampleTab, setSampleTab] = useState<'global' | 'validation' | 'serilog'>('global');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredTech = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TECH_CATALOG_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (osFilter !== 'all' && !item.osTags.includes(osFilter)) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.categoryLabel} ${item.purpose} ${item.basedOn} ${item.osSupport} ${item.howToUse}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, osFilter, query]);

  const filteredLlms = useMemo(() => {
    const q = aiQuery.trim().toLowerCase();
    if (!q) return AI_LLM_MODELS;
    return AI_LLM_MODELS.filter((m) =>
      `${m.platform} ${m.latestVersions} ${m.purpose} ${m.howToUse} ${m.focusTag}`
        .toLowerCase()
        .includes(q)
    );
  }, [aiQuery]);

  const filteredAiTools = useMemo(() => {
    const q = aiQuery.trim().toLowerCase();
    if (!q) return AI_CODING_TOOLS;
    return AI_CODING_TOOLS.filter((t) =>
      `${t.name} ${t.purpose} ${t.basedOn} ${t.osSupport} ${t.howToUse}`
        .toLowerCase()
        .includes(q)
    );
  }, [aiQuery]);

  const currentStep =
    ASPNET_API_WALKTHROUGH.find((s) => s.stepNumber === activeStep) ?? ASPNET_API_WALKTHROUGH[0];

  const handleCopy = (key: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const renderDotNetGroup = (title: string, subtitle: string, items: DotNetStackItem[]) => (
    <div className="space-y-3">
      <div className="space-y-0.5">
        <h4 className="font-display text-lg font-semibold text-[#1F1622]">{title}</h4>
        <p className="text-xs text-[#6B5A70]">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <article
            key={item.name}
            className="p-5 rounded-2xl border border-[#E6D7E1] bg-white space-y-2.5 flex flex-col justify-between shadow-[0_2px_12px_rgba(35,25,38,0.03)]"
          >
            <div className="space-y-2">
              <div className="space-y-1">
                <h5 className="font-semibold text-sm text-[#1F1622]">{item.name}</h5>
                <span className="inline-block font-mono text-[11px] text-[#9D174D]">
                  {item.basedOn}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#2D2231] leading-relaxed">{item.role}</p>
            </div>
            <div className="pt-2.5 border-t border-[#EFE5EC]">
              <span className="text-[11px] font-semibold text-[#6B5A70] block mb-0.5">
                Nasıl Kullanılır?
              </span>
              <p className="text-xs text-[#5A4B5E] leading-relaxed">{item.howToUse}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-7">
      {/* Top 3-Pillar Segmented Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#EFE5EC]">
        <div
          role="tablist"
          aria-label="Katalog bölümleri"
          className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={pillar === 'tech'}
            onClick={() => setPillar('tech')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              pillar === 'tech'
                ? 'bg-[#9D174D] text-white'
                : 'text-[#5A4B5E] hover:text-[#231926]'
            }`}
          >
            <Database className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Veri Tabanı, Kütüphane & DevOps</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={pillar === 'ai'}
            onClick={() => setPillar('ai')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              pillar === 'ai'
                ? 'bg-[#9D174D] text-white'
                : 'text-[#5A4B5E] hover:text-[#231926]'
            }`}
          >
            <Bot className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Yapay Zeka (2026) & Kodlama Araçları</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={pillar === 'dotnet'}
            onClick={() => setPillar('dotnet')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              pillar === 'dotnet'
                ? 'bg-[#9D174D] text-white'
                : 'text-[#5A4B5E] hover:text-[#231926]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>C# (.NET), MS SQL & Web API Rehberi</span>
          </button>
        </div>

        <p className="text-xs text-[#6B5A70]">
          Hangi tabanlıdır · Windows / Linux / macOS desteği · Nasıl kullanılır
        </p>
      </div>

      {/* ===================== PILLAR 1: DBMS, LIBRARIES, IDE & DEVOPS ===================== */}
      {pillar === 'tech' && (
        <div className="space-y-5">
          {/* Filters Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {TECH_CATALOG_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* OS Filter */}
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
                <Monitor className="w-3.5 h-3.5 text-[#8E7A93] ml-1.5 mr-0.5" aria-hidden="true" />
                {(['all', 'Windows', 'Linux', 'macOS', 'Mobil'] as OsFilter[]).map((os) => (
                  <button
                    key={os}
                    type="button"
                    onClick={() => setOsFilter(os)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                      osFilter === os
                        ? 'bg-[#9D174D] text-white'
                        : 'text-[#5A4B5E] hover:text-[#231926]'
                    }`}
                  >
                    {os === 'all' ? 'Tüm OS' : os}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-56">
                <Search
                  className="w-3.5 h-3.5 text-[#8E7A93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="PostgreSQL, PyTorch, Docker..."
                  aria-label="Kütüphane veya veritabanı ara"
                  className="w-full pl-8 pr-7 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] text-xs text-[#231926] placeholder:text-[#8E7A93] focus:outline-none focus:border-[#9D174D]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Aramayı temizle"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8E7A93] hover:text-[#231926] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Table / Cards View Switcher */}
              <div className="inline-flex items-center p-0.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
                <button
                  type="button"
                  onClick={() => setLayout('table')}
                  title="Tablo Görünümü"
                  aria-label="Tablo görünümü"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    layout === 'table'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#6B5A70] hover:text-[#231926]'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('cards')}
                  title="Kart Görünümü"
                  aria-label="Kart görünümü"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    layout === 'cards'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#6B5A70] hover:text-[#231926]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {filteredTech.length === 0 ? (
            <div className="p-10 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9] text-center space-y-2">
              <p className="text-sm font-medium text-[#231926]">
                Seçtiğin filtrelere uygun uygulama veya kütüphane bulunamadı.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setOsFilter('all');
                  setQuery('');
                }}
                className="text-xs font-semibold text-[#9D174D] hover:underline cursor-pointer"
              >
                Filtreleri sıfırla
              </button>
            </div>
          ) : layout === 'table' ? (
            <div className="overflow-x-auto rounded-2xl border border-[#E6D7E1] bg-white">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-[#6B5A70]">
                    <th className="py-3 px-4 font-semibold">Uygulama / Kütüphane</th>
                    <th className="py-3 px-4 font-semibold">Ne İşe Yarar?</th>
                    <th className="py-3 px-4 font-semibold">Hangi Tabanlıdır?</th>
                    <th className="py-3 px-4 font-semibold">İşletim Sistemi</th>
                    <th className="py-3 px-4 font-semibold">Nasıl Kullanılır?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE5EC]">
                  {filteredTech.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FDF2F8]/35 align-top">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="font-semibold text-[#1F1622] block">{item.name}</span>
                        <span className="font-mono text-[10px] text-[#9D174D]">
                          {item.categoryLabel}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#2D2231] leading-relaxed max-w-[260px]">
                        {item.purpose}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#5A4B5E] max-w-[180px]">
                        {item.basedOn}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#2D2231] max-w-[180px]">
                        {item.osSupport}
                      </td>
                      <td className="py-3.5 px-4 text-[#5A4B5E] leading-relaxed max-w-[300px]">
                        {item.howToUse}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTech.map((item) => (
                <article
                  key={item.id}
                  className="p-5 rounded-2xl border border-[#E6D7E1] bg-white space-y-3 shadow-[0_2px_12px_rgba(35,25,38,0.03)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9D174D]">
                        {item.categoryLabel}
                      </span>
                      <h4 className="font-display text-lg font-semibold text-[#1F1622]">
                        {item.name}
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">{item.purpose}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                    <div className="p-2.5 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC]">
                      <span className="text-[#6B5A70] block mb-0.5">Hangi Tabanlıdır?</span>
                      <span className="font-mono text-[11px] text-[#1F1622]">{item.basedOn}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC]">
                      <span className="text-[#6B5A70] block mb-0.5">İşletim Sistemi</span>
                      <span className="font-medium text-[#1F1622]">{item.osSupport}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#EFE5EC] text-xs text-[#5A4B5E] leading-relaxed">
                    <span className="font-semibold text-[#881337]">Nasıl Kullanılır: </span>
                    {item.howToUse}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================== PILLAR 2: 2026 AI MODELS & CODING TOOLS ===================== */}
      {pillar === 'ai' && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#9D174D]">
                2026 Sonu Güncel Ekosistem
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                Büyük Dil Modelleri (LLM) ve Yazılım Geliştirme Yapay Zeka Araçları
              </h3>
            </div>
            <div className="relative w-full sm:w-64 shrink-0">
              <Search
                className="w-3.5 h-3.5 text-[#8E7A93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Claude, Gemini, Ollama, Cursor..."
                aria-label="Yapay zeka modeli veya aracı ara"
                className="w-full pl-8 pr-7 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] text-xs text-[#231926] placeholder:text-[#8E7A93] focus:outline-none focus:border-[#9D174D]"
              />
              {aiQuery && (
                <button
                  type="button"
                  onClick={() => setAiQuery('')}
                  aria-label="Aramayı temizle"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8E7A93] hover:text-[#231926] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* 2A. General Purpose LLMs */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>Genel Amaçlı Büyük Dil Modelleri (Son Sürümler · 2026)</span>
            </h4>
            {filteredLlms.length === 0 ? (
              <p className="text-xs text-[#6B5A70] py-4">Eşleşen dil modeli bulunamadı.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredLlms.map((llm) => (
                  <article
                    key={llm.id}
                    className="p-5 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/60 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h5 className="font-display text-lg font-semibold text-[#1F1622]">
                        {llm.platform}
                      </h5>
                      <span className="font-mono text-[10px] text-[#9D174D] shrink-0">
                        {llm.focusTag}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#EFE5EC]">
                      <span className="text-[11px] font-semibold text-[#6B5A70] block mb-0.5">
                        Güncel Sürümler (2026)
                      </span>
                      <span className="font-mono text-xs font-medium text-[#881337]">
                        {llm.latestVersions}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#2D2231] leading-relaxed">
                      <span className="font-semibold text-[#1F1622]">Amaç: </span>
                      {llm.purpose}
                    </p>
                    <p className="text-xs text-[#5A4B5E] leading-relaxed">
                      <span className="font-semibold text-[#1F1622]">Nasıl Kullanılır: </span>
                      {llm.howToUse}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* 2B. AI Developer Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>Yazılım Geliştirme İçin Özel Yapay Zeka Araçları</span>
            </h4>
            {filteredAiTools.length === 0 ? (
              <p className="text-xs text-[#6B5A70] py-4">Eşleşen kodlama aracı bulunamadı.</p>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#E6D7E1] bg-white">
                <table className="w-full text-left text-xs sm:text-[13px] border-collapse min-w-[740px]">
                  <thead>
                    <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-[#6B5A70]">
                      <th className="py-3 px-4 font-semibold">Yapay Zeka Aracı</th>
                      <th className="py-3 px-4 font-semibold">Ne İşe Yarar?</th>
                      <th className="py-3 px-4 font-semibold">Hangi Tabanlıdır?</th>
                      <th className="py-3 px-4 font-semibold">İşletim Sistemi</th>
                      <th className="py-3 px-4 font-semibold">Nasıl Kullanılır?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE5EC]">
                    {filteredAiTools.map((tool) => (
                      <tr key={tool.id} className="hover:bg-[#FDF2F8]/35 align-top">
                        <td className="py-3.5 px-4 font-semibold text-[#1F1622] whitespace-nowrap">
                          {tool.name}
                        </td>
                        <td className="py-3.5 px-4 text-[#2D2231] leading-relaxed max-w-[260px]">
                          {tool.purpose}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-[#5A4B5E]">
                          {tool.basedOn}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#2D2231]">{tool.osSupport}</td>
                        <td className="py-3.5 px-4 text-[#5A4B5E] leading-relaxed max-w-[280px]">
                          {tool.howToUse}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================== PILLAR 3: C# (.NET), MS SQL & STEP-BY-STEP API ===================== */}
      {pillar === 'dotnet' && (
        <div className="space-y-9">
          {/* 3A. ORM & Hybrid Tip */}
          <div className="space-y-4">
            {renderDotNetGroup(
              '1. MS SQL Server ve C# Veri Erişim Katmanı (ORM)',
              'Kurumsal .NET projelerinde veritabanı ile konuşmak için kullanılan üç temel kütüphane',
              DOTNET_ORM_TOOLS
            )}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FDF2F8]/75 border border-[#FBCFE8] flex items-start gap-3">
              <Layers className="w-5 h-5 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#881337] block">
                  Mühendislik İpucu · Hibrit Mimari (EF Core + Dapper)
                </span>
                <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                  {DOTNET_HYBRID_TIP}
                </p>
              </div>
            </div>
          </div>

          {/* 3B. Helper NuGet Packages */}
          {renderDotNetGroup(
            '2. Modern .NET Yardımcı ve Mimari NuGet Paketleri',
            'Temiz kod, otomatik doğrulama, yapısal loglama ve arka plan işleri için standart paketler',
            DOTNET_HELPER_PACKAGES
          )}

          {/* 3C. .NET AI Libraries & IDE Plugins */}
          <div className="space-y-6">
            {renderDotNetGroup(
              '3. C# (.NET) İçin Yapay Zeka Kütüphaneleri',
              'Doğrudan .NET ekosistemi içinde LLM entegrasyonu ve makine öğrenmesi',
              DOTNET_AI_LIBRARIES
            )}
            {renderDotNetGroup(
              '4. Visual Studio & SSMS Yapay Zeka Eklentileri',
              'Kod yazarken ve T-SQL sorguları optimize ederken kullanılan doğrudan IDE asistanları',
              DOTNET_IDE_PLUGINS
            )}
          </div>

          {/* 3D. Interactive 7-Step ASP.NET Core Web API Guide */}
          <div className="rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/70 p-5 sm:p-7 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D7E1] pb-4">
              <div className="space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D174D] flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Uygulamalı C# ASP.NET Core Web API Rehberi</span>
                </span>
                <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#1F1622]">
                  7 Adımda AutoMapper, FluentValidation, Serilog &amp; GlobalExceptionHandler
                </h4>
                <p className="text-xs sm:text-sm text-[#5A4B5E]">
                  DTO eşleme, doğrulama, Serilog yapısal loglama ve tüm beklenmeyen hataları
                  tutarlı JSON’a çeviren merkezi middleware mimarisini adım adım incele.
                </p>
              </div>
            </div>

            {/* Step Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {ASPNET_API_WALKTHROUGH.map((step) => {
                const isSelected = step.stepNumber === currentStep.stepNumber;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveStep(step.stepNumber)}
                    className={`text-left p-2.5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-white text-[#2D2231] border-[#E6D7E1] hover:border-[#9D174D]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] block ${
                        isSelected ? 'text-[#FBCFE8]' : 'text-[#9D174D]'
                      }`}
                    >
                      Adım 0{step.stepNumber}
                    </span>
                    <span className="text-xs font-medium line-clamp-1 mt-0.5">{step.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Details + Syntax Highlighted Code */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#2C2032] bg-[#17111B]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#211827] border-b border-[#32253A]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] text-[#F472B6] font-semibold">
                      Adım 0{currentStep.stepNumber}
                    </span>
                    <span className="font-mono text-xs text-[#E7DCE4] truncate">
                      {currentStep.fileName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`step-${currentStep.stepNumber}`, currentStep.code)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-[#E7DCE4] bg-[#2D2135] hover:bg-[#3B2B45] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === `step-${currentStep.stepNumber}` ? (
                      <>
                        <Check className="w-3 h-3 text-[#6EE7B7]" aria-hidden="true" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono">
                  {currentStep.code.split('\n').map((line, i) => (
                    <div key={i} className="flex">
                      <span className="w-7 shrink-0 select-none text-[#7E6B88] text-right pr-3 tabular-nums">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">
                        {highlightCodeLine(line, currentStep.codeLang)}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-2">
                  <h5 className="font-semibold text-sm text-[#1F1622]">{currentStep.title}</h5>
                  <p className="text-xs sm:text-[13px] text-[#5A4B5E] leading-relaxed">
                    {currentStep.explanation}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#EFE5EC]">
                    <button
                      type="button"
                      disabled={currentStep.stepNumber === 1}
                      onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                      className="text-xs font-medium text-[#6B5A70] hover:text-[#9D174D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      ← Önceki Adım
                    </button>
                    <button
                      type="button"
                      disabled={currentStep.stepNumber === ASPNET_API_WALKTHROUGH.length}
                      onClick={() =>
                        setActiveStep((s) => Math.min(ASPNET_API_WALKTHROUGH.length, s + 1))
                      }
                      className="text-xs font-semibold text-[#9D174D] hover:underline disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Sonraki Adım →
                    </button>
                  </div>
                </div>

                {/* Consistent Error & Serilog Output Preview */}
                <div className="rounded-xl overflow-hidden border border-[#2C2032] bg-[#17111B]">
                  <div className="px-3 py-2 bg-[#211827] border-b border-[#32253A] flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1">
                      {(
                        [
                          { id: 'global', label: '500 JSON' },
                          { id: 'validation', label: '400 Doğrulama' },
                          { id: 'serilog', label: 'Serilog' },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSampleTab(t.id)}
                          className={`px-2 py-0.5 rounded font-mono text-[10px] transition-colors cursor-pointer ${
                            sampleTab === t.id
                              ? 'bg-[#9D174D] text-white'
                              : 'text-[#C8B9CF] hover:text-white'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `sample-${sampleTab}`,
                          sampleTab === 'global'
                            ? ASPNET_GLOBAL_EXCEPTION_JSON
                            : sampleTab === 'validation'
                            ? ASPNET_SAMPLE_ERROR_JSON
                            : ASPNET_SERILOG_SAMPLE
                        )
                      }
                      className="text-[11px] text-[#D7C9DE] hover:text-white cursor-pointer shrink-0"
                    >
                      {copiedKey === `sample-${sampleTab}` ? 'Kopyalandı' : 'Kopyala'}
                    </button>
                  </div>
                  <pre className="p-3.5 overflow-x-auto text-[11px] leading-relaxed font-mono text-[#E7DCE4]">
                    {sampleTab === 'global'
                      ? ASPNET_GLOBAL_EXCEPTION_JSON
                      : sampleTab === 'validation'
                      ? ASPNET_SAMPLE_ERROR_JSON
                      : ASPNET_SERILOG_SAMPLE}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
