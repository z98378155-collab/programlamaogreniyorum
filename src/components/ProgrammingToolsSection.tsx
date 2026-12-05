import React, { useMemo, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Columns2,
  Cpu,
  Globe,
  Layers,
  Search,
  Sparkles,
  Table2,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import { DecisionMatrixTable } from './DecisionMatrixTable';
import { TechAndAiCatalogView } from './TechAndAiCatalogView';
import {
  PROGRAMMING_TOOLS,
  TOOL_CATEGORIES,
  type ProgrammingTool,
  type ToolCategoryId,
} from '../data/programmingTools';
import {
  ECOMMERCE_BLUEPRINT_STACK,
  ECOSYSTEM_CATEGORIES,
  SOFTWARE_TYPES_COMPARISON,
  STARTER_BUNDLES,
} from '../data/softwareEcosystem';

type MainTab = 'catalog' | 'matrix' | 'deep-dive' | 'ecosystem' | 'stacks';

export const ProgrammingToolsSection: React.FC = () => {
  const [mainTab, setMainTab] = useState<MainTab>('catalog');

  // Tab 1 (Deep-dive Pros/Cons) state
  const [activeCategory, setActiveCategory] = useState<ToolCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedToolId, setSelectedToolId] = useState<string>(PROGRAMMING_TOOLS[0].id);
  const [compareMode, setCompareMode] = useState(false);
  const [compareLeftId, setCompareLeftId] = useState<string>('vscode');
  const [compareRightId, setCompareRightId] = useState<string>('intellij-idea');

  // Tab 2 (Full Ecosystem: OS, Desktop, Web, Cloud, E-Commerce, etc.) state
  const [activeEcoCatId, setActiveEcoCatId] = useState<string>('os');
  const [ecoSearch, setEcoSearch] = useState<string>('');

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROGRAMMING_TOOLS.filter((tool) => {
      const catMatch = activeCategory === 'all' || tool.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        tool.name,
        tool.shortName,
        tool.categoryLabel,
        tool.supportedTech,
        tool.whatItDoes,
        tool.bestFor,
        ...tool.advantages,
        ...tool.disadvantages,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const selectedTool: ProgrammingTool =
    filteredTools.find((t) => t.id === selectedToolId) ??
    filteredTools[0] ??
    PROGRAMMING_TOOLS[0];

  const leftTool =
    PROGRAMMING_TOOLS.find((t) => t.id === compareLeftId) ?? PROGRAMMING_TOOLS[0];
  const rightTool =
    PROGRAMMING_TOOLS.find((t) => t.id === compareRightId) ?? PROGRAMMING_TOOLS[1];

  const activeEcoCategory =
    ECOSYSTEM_CATEGORIES.find((c) => c.id === activeEcoCatId) ?? ECOSYSTEM_CATEGORIES[0];

  const ecoSearchResults = useMemo(() => {
    const q = ecoSearch.trim().toLowerCase();
    if (!q) return null;
    const matches: { categoryTitle: string; subgroupTitle: string; name: string; purpose: string; usageArea?: string }[] = [];
    for (const cat of ECOSYSTEM_CATEGORIES) {
      for (const sg of cat.subgroups) {
        for (const item of sg.items) {
          const hay = `${cat.title} ${sg.title} ${item.name} ${item.purpose} ${item.usageArea ?? ''}`.toLowerCase();
          if (hay.includes(q)) {
            matches.push({
              categoryTitle: cat.title,
              subgroupTitle: sg.title,
              name: item.name,
              purpose: item.purpose,
              usageArea: item.usageArea,
            });
          }
        }
      }
    }
    return matches;
  }, [ecoSearch]);

  const footprintStyle = (fp: ProgrammingTool['resourceFootprint']) => {
    if (fp === 'Hafif') return 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]';
    if (fp === 'Orta') return 'text-[#92400E] bg-[#FFFBEB] border-[#FDE68A]';
    return 'text-[#9D174D] bg-[#FDF2F8] border-[#FBCFE8]';
  };

  return (
    <section
      id="uygulamalar"
      className="py-16 lg:py-24 border-b border-[#E8DCE4] bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9D174D] block">
              Yazılım Ekosistemi & Araç Rehberi · İşletim Sistemleri, Masaüstü, Web & Geliştirme
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] leading-[1.12]">
              Programlama Uygulamaları ve Yazılım Dünyası Haritası
            </h2>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              IDE’lerden veritabanlarına her mühendislik aracının avantaj ve dezavantajlarını
              kıyasla; işletim sistemleri, masaüstü, web, bulut, e-ticaret ve mobil uygulamaların
              tamamını tek rehberde keşfet.
            </p>
          </div>

          {/* 5 Main Sub-View Tabs */}
          <div
            role="tablist"
            aria-label="Uygulama rehberi görünümleri"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'catalog'}
              onClick={() => setMainTab('catalog')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mainTab === 'catalog'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Bot className="w-3.5 h-3.5" aria-hidden="true" />
              <span>DBMS, Kütüphane & Yapay Zeka</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'matrix'}
              onClick={() => setMainTab('matrix')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mainTab === 'matrix'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Karar Tablosu</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'deep-dive'}
              onClick={() => setMainTab('deep-dive')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mainTab === 'deep-dive'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Araç İnceleme ({PROGRAMMING_TOOLS.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'ecosystem'}
              onClick={() => setMainTab('ecosystem')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mainTab === 'ecosystem'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>İşletim Sistemi & Web</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'stacks'}
              onClick={() => setMainTab('stacks')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mainTab === 'stacks'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mimari Setler</span>
            </button>
          </div>
        </div>

        {/* ===================== TAB -1: DBMS, LIBRARIES, 2026 AI & .NET CATALOG ===================== */}
        {mainTab === 'catalog' && <TechAndAiCatalogView />}

        {/* ===================== TAB 0: CATEGORIZED PROS/CONS DECISION MATRIX ===================== */}
        {mainTab === 'matrix' && <DecisionMatrixTable />}

        {/* ===================== TAB 1: DEEP-DIVE PROS/CONS & COMPARE ===================== */}
        {mainTab === 'deep-dive' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#EFE5EC]">
              {!compareMode ? (
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Uygulama kategorileri"
                >
                  {TOOL_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.id;
                    const count =
                      cat.id === 'all'
                        ? PROGRAMMING_TOOLS.length
                        : PROGRAMMING_TOOLS.filter((t) => t.category === cat.id).length;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#9D174D] text-white border-[#9D174D]'
                            : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            active ? 'text-[#FBCFE8]' : 'text-[#8E7A93]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-[#5A4B5E]">
                  İki programlama uygulamasını yan yana seçerek avantaj, dezavantaj ve sistem yükü
                  farklarını karşılaştır.
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {!compareMode && (
                  <div className="relative w-full sm:w-60">
                    <Search
                      className="w-4 h-4 text-[#8E7A93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Araç veya dil ara..."
                      aria-label="Programlama uygulaması ara"
                      className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] text-xs text-[#231926] placeholder:text-[#8E7A93] focus:outline-none focus:border-[#9D174D]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Aramayı temizle"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E7A93] hover:text-[#231926] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setCompareMode((prev) => !prev)}
                  aria-pressed={compareMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    compareMode
                      ? 'bg-[#9D174D] text-white border-[#9D174D]'
                      : 'bg-white text-[#231926] border-[#E6D7E1] hover:border-[#9D174D]'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{compareMode ? 'Tekli Görünüm' : 'Yan Yana Kıyasla'}</span>
                </button>
              </div>
            </div>

            {compareMode ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2">
                    <label
                      htmlFor="compare-left"
                      className="text-xs font-semibold text-[#6B5A70] block"
                    >
                      1. Uygulama
                    </label>
                    <select
                      id="compare-left"
                      value={compareLeftId}
                      onChange={(e) => setCompareLeftId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6D7E1] bg-white text-sm font-medium text-[#231926] focus:outline-none focus:border-[#9D174D]"
                    >
                      {PROGRAMMING_TOOLS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.categoryLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2">
                    <label
                      htmlFor="compare-right"
                      className="text-xs font-semibold text-[#6B5A70] block"
                    >
                      2. Uygulama
                    </label>
                    <select
                      id="compare-right"
                      value={compareRightId}
                      onChange={(e) => setCompareRightId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6D7E1] bg-white text-sm font-medium text-[#231926] focus:outline-none focus:border-[#9D174D]"
                    >
                      {PROGRAMMING_TOOLS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.categoryLabel})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[leftTool, rightTool].map((tool, colIdx) => (
                    <article
                      key={`${tool.id}-${colIdx}`}
                      className="rounded-2xl border border-[#E6D7E1] bg-white p-6 space-y-5 shadow-[0_6px_24px_rgba(35,25,38,0.04)]"
                    >
                      <div className="space-y-1.5 border-b border-[#EFE5EC] pb-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9D174D]">
                          {tool.categoryLabel}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                          {tool.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5A4B5E] leading-relaxed">
                          {tool.whatItDoes}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC]">
                          <span className="text-[#6B5A70] block mb-0.5">Lisans</span>
                          <span className="font-medium text-[#231926]">{tool.license}</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC]">
                          <span className="text-[#6B5A70] block mb-0.5">Platform</span>
                          <span className="font-medium text-[#231926]">{tool.platforms}</span>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC]">
                          <span className="text-[#6B5A70] block mb-0.5">Sistem Yükü</span>
                          <span className="font-semibold text-[#231926]">
                            {tool.resourceFootprint}
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC]">
                          <span className="text-[#6B5A70] block mb-0.5">Öğrenme Eğrisi</span>
                          <span className="font-semibold text-[#231926]">
                            {tool.learningCurve}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#047857] flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Avantajları</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#2D2231]">
                          {tool.advantages.map((adv, i) => (
                            <li key={i} className="leading-relaxed flex items-start gap-2">
                              <span className="text-[#047857] font-bold shrink-0">+</span>
                              <span>{adv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Dezavantajları</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#2D2231]">
                          {tool.disadvantages.map((dis, i) => (
                            <li key={i} className="leading-relaxed flex items-start gap-2">
                              <span className="text-[#9D174D] font-bold shrink-0">−</span>
                              <span>{dis}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FDF2F8]/70 border border-[#FBCFE8]/70 space-y-1">
                        <span className="text-xs font-semibold text-[#881337] block">
                          Hangi Durumda Seçilmeli?
                        </span>
                        <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                          {tool.bestFor}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : filteredTools.length === 0 ? (
              <div className="p-10 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9] text-center space-y-2">
                <p className="text-sm font-medium text-[#231926]">
                  Aradığın ifadeyle eşleşen bir programlama uygulaması bulunamadı.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="text-xs font-semibold text-[#9D174D] hover:underline cursor-pointer"
                >
                  Filtreleri sıfırla
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 space-y-2 max-h-[660px] overflow-y-auto pr-1">
                  {filteredTools.map((tool) => {
                    const isSelected = tool.id === selectedTool.id;
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => setSelectedToolId(tool.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF2F8] border-[#9D174D] shadow-[0_4px_16px_rgba(157,23,77,0.08)]'
                            : 'bg-[#FAF7F9] border-[#E6D7E1] hover:border-[#9D174D]/50 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span
                              className={`font-semibold text-sm block truncate ${
                                isSelected ? 'text-[#881337]' : 'text-[#1F1622]'
                              }`}
                            >
                              {tool.name}
                            </span>
                            <span className="text-[11px] text-[#6B5A70] block truncate mt-0.5">
                              {tool.categoryLabel}
                            </span>
                          </div>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded border shrink-0 ${footprintStyle(
                              tool.resourceFootprint
                            )}`}
                          >
                            {tool.resourceFootprint}
                          </span>
                        </div>
                        <p className="text-xs text-[#5A4B5E] mt-2 line-clamp-2 leading-relaxed">
                          {tool.supportedTech}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <article className="lg:col-span-8 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/60 p-6 sm:p-8 space-y-6">
                  <div className="space-y-4 border-b border-[#E6D7E1] pb-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D174D]">
                          {selectedTool.categoryLabel}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1622]">
                          {selectedTool.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setCompareLeftId(selectedTool.id);
                          const alt = PROGRAMMING_TOOLS.find(
                            (t) => t.id !== selectedTool.id && t.category === selectedTool.category
                          );
                          if (alt) setCompareRightId(alt.id);
                          setCompareMode(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Alternatifiyle Kıyasla</span>
                      </button>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ne İşe Yarar?</span>
                      </span>
                      <p className="text-sm sm:text-[15px] text-[#231926] leading-relaxed">
                        {selectedTool.whatItDoes}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-white border border-[#EFE5EC]">
                        <span className="text-[#6B5A70] block mb-0.5">Lisans Modeli</span>
                        <span className="font-medium text-[#1F1622]">{selectedTool.license}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#EFE5EC]">
                        <span className="text-[#6B5A70] block mb-0.5">Platform Desteği</span>
                        <span className="font-medium text-[#1F1622]">{selectedTool.platforms}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#EFE5EC]">
                        <span className="text-[#6B5A70] block mb-0.5">Kaynak Tüketimi</span>
                        <span className="font-semibold text-[#1F1622]">
                          {selectedTool.resourceFootprint}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#EFE5EC]">
                        <span className="text-[#6B5A70] block mb-0.5">Öğrenme Eğrisi</span>
                        <span className="font-semibold text-[#1F1622]">
                          {selectedTool.learningCurve}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2 text-xs text-[#5A4B5E]">
                      <span className="font-semibold text-[#231926] inline-flex items-center gap-1">
                        <Cpu className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                        Desteklenen Teknolojiler:
                      </span>
                      <span>{selectedTool.supportedTech}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                      <span>Öne Çıkan Özellikler</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedTool.keyFeatures.map((feat, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-white border border-[#EFE5EC] text-xs sm:text-sm text-[#2D2231] leading-relaxed"
                        >
                          {feat}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-[#ECFDF5]/65 border border-[#A7F3D0]/80 space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#047857] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Avantajları</span>
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#1F2937]">
                        {selectedTool.advantages.map((adv, idx) => (
                          <li key={idx} className="leading-relaxed flex items-start gap-2">
                            <span className="text-[#047857] font-bold shrink-0">+</span>
                            <span>{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 rounded-xl bg-[#FDF2F8]/80 border border-[#FBCFE8] space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Dezavantajları</span>
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#2D2231]">
                        {selectedTool.disadvantages.map((dis, idx) => (
                          <li key={idx} className="leading-relaxed flex items-start gap-2">
                            <span className="text-[#9D174D] font-bold shrink-0">−</span>
                            <span>{dis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#E6D7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-[#881337] block">
                        Mühendislik Tavsiyesi · Hangi Durumda Seçilmeli?
                      </span>
                      <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                        {selectedTool.bestFor}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0 space-y-1">
                      <span className="text-[11px] font-semibold text-[#6B5A70] block">
                        Popüler Alternatifler
                      </span>
                      <span className="text-xs font-mono text-[#5A4B5E]">
                        {selectedTool.alternatives.join(' · ')}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 2: FULL SOFTWARE ECOSYSTEM (OS, DESKTOP, WEB, CLOUD...) ===================== */}
        {mainTab === 'ecosystem' && (
          <div className="space-y-8">
            {/* Search across all 200+ ecosystem apps */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#EFE5EC]">
              <div className="flex flex-wrap items-center gap-1.5">
                {ECOSYSTEM_CATEGORIES.map((cat) => {
                  const active = !ecoSearch && activeEcoCatId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setEcoSearch('');
                        setActiveEcoCatId(cat.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#9D174D] text-white border-[#9D174D]'
                          : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-75">{cat.number}</span>
                      <span>{cat.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-[#8E7A93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={ecoSearch}
                  onChange={(e) => setEcoSearch(e.target.value)}
                  placeholder="Linux, Vercel, Excel, Unity, Stripe ara..."
                  aria-label="Tüm yazılım ekosisteminde ara"
                  className="w-full pl-9 pr-8 py-2 rounded-xl border border-[#E6D7E1] bg-[#FAF7F9] text-xs sm:text-sm text-[#231926] placeholder:text-[#8E7A93] focus:outline-none focus:border-[#9D174D]"
                />
                {ecoSearch && (
                  <button
                    type="button"
                    onClick={() => setEcoSearch('')}
                    aria-label="Aramayı temizle"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E7A93] hover:text-[#231926] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {ecoSearchResults ? (
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#6B5A70] tabular-nums">
                  “{ecoSearch}” için {ecoSearchResults.length} eşleşen uygulama/platform bulundu:
                </p>
                {ecoSearchResults.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] text-center text-sm text-[#5A4B5E]">
                    Bu aramayla eşleşen kayıt bulunamadı. Başka bir anahtar kelime deneyebilirsin.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-[#E6D7E1] bg-white">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-[#6B5A70]">
                          <th className="py-3 px-4 font-semibold">Uygulama / Sistem</th>
                          <th className="py-3 px-4 font-semibold">Kategori</th>
                          <th className="py-3 px-4 font-semibold">Ne İşe Yarar / Kullanım Alanı</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE5EC]">
                        {ecoSearchResults.map((m, idx) => (
                          <tr key={idx} className="hover:bg-[#FDF2F8]/40">
                            <td className="py-3 px-4 font-semibold text-[#1F1622] whitespace-nowrap">
                              {m.name}
                            </td>
                            <td className="py-3 px-4 text-xs text-[#9D174D] whitespace-nowrap">
                              {m.subgroupTitle}
                            </td>
                            <td className="py-3 px-4 text-[#2D2231]">
                              {m.purpose}
                              {m.usageArea ? ` · ${m.usageArea}` : ''}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-[#FDF2F8]/65 border border-[#FBCFE8] space-y-1">
                  <span className="font-mono text-xs text-[#9D174D]">
                    Kategori {activeEcoCategory.number}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                    {activeEcoCategory.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3C4E] leading-relaxed">
                    {activeEcoCategory.summary}
                  </p>
                </div>

                <div className="space-y-6">
                  {activeEcoCategory.subgroups.map((sg, sgIdx) => (
                    <div
                      key={sgIdx}
                      className="rounded-2xl border border-[#E6D7E1] bg-white overflow-hidden"
                    >
                      <div className="px-5 py-3.5 bg-[#FAF7F9] border-b border-[#E6D7E1]">
                        <h4 className="font-semibold text-sm text-[#1F1622]">{sg.title}</h4>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-[#EFE5EC] text-[#6B5A70] bg-white">
                              {sg.columns.map((col, ci) => (
                                <th key={ci} className="py-2.5 px-5 font-semibold">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EFE5EC]">
                            {sg.items.map((item, i) => (
                              <tr key={i} className="hover:bg-[#FAF7F9]/80">
                                <td className="py-3 px-5 font-semibold text-[#1F1622] whitespace-nowrap">
                                  {item.name}
                                </td>
                                <td className="py-3 px-5 text-[#2D2231] leading-relaxed">
                                  {item.purpose}
                                </td>
                                {sg.columns.length === 3 && (
                                  <td className="py-3 px-5 text-xs text-[#6B5A70]">
                                    {item.usageArea ?? '—'}
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* General Software Types Difference Table */}
            <div className="rounded-2xl border border-[#E6D7E1] bg-white overflow-hidden">
              <div className="px-5 py-4 bg-[#FAF7F9] border-b border-[#E6D7E1] space-y-0.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9D174D]">
                  Kavramsal Özet Tablosu
                </span>
                <h4 className="font-display text-xl font-semibold text-[#1F1622]">
                  Yazılım Türlerinin Genel Farkı
                </h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#EFE5EC] text-[#6B5A70]">
                      <th className="py-2.5 px-5 font-semibold">Yazılım Türü</th>
                      <th className="py-2.5 px-5 font-semibold">Temel Görevi</th>
                      <th className="py-2.5 px-5 font-semibold">Örnekler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE5EC]">
                    {SOFTWARE_TYPES_COMPARISON.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#FAF7F9]/75">
                        <td className="py-3 px-5 font-semibold text-[#881337] whitespace-nowrap">
                          {row.type}
                        </td>
                        <td className="py-3 px-5 text-[#2D2231]">{row.description}</td>
                        <td className="py-3 px-5 font-mono text-xs text-[#5A4B5E]">
                          {row.examples}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 3: REAL ARCHITECTURE BLUEPRINT & STARTER STACKS ===================== */}
        {mainTab === 'stacks' && (
          <div className="space-y-10">
            {/* Real-World E-Commerce Architecture */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#9D174D]">
                  Uçtan Uca Örnek Sistem Mimarisi
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                  Gerçek Bir Web ve E-Ticaret Projesinde Uygulamalar Nasıl Birleşir?
                </h3>
                <p className="text-xs sm:text-sm text-[#5A4B5E] max-w-3xl leading-relaxed">
                  Örneğin kapsamlı bir online mağaza (ayakkabı satış sitesi) geliştirilirken her
                  katmanda farklı bir uzman uygulama görev alır:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ECOMMERCE_BLUEPRINT_STACK.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/70 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                        {String(idx + 1).padStart(2, '0')} · {step.layer}
                      </span>
                    </div>
                    <p className="font-semibold text-sm text-[#1F1622]">{step.tools}</p>
                    <p className="text-xs text-[#5A4B5E] leading-relaxed">{step.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Starter Bundles */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#9D174D]">
                  Başlangıç İçin Hazır Uygulama Setleri
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                  Hedefine Göre 6 Hazır Mühendislik Teknoloji Seti
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {STARTER_BUNDLES.map((bundle) => (
                  <div
                    key={bundle.id}
                    className="p-5 rounded-2xl border border-[#E6D7E1] bg-white space-y-4 shadow-[0_4px_20px_rgba(35,25,38,0.03)]"
                  >
                    <div className="space-y-1">
                      <h4 className="font-display text-lg font-semibold text-[#1F1622]">
                        {bundle.title}
                      </h4>
                      <p className="text-xs text-[#6B5A70]">{bundle.subtitle}</p>
                    </div>
                    <ol className="space-y-1.5 text-xs sm:text-sm text-[#2D2231]">
                      {bundle.tools.map((t, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#9D174D] w-4 shrink-0 tabular-nums">
                            {i + 1}.
                          </span>
                          <span className="font-medium">{t}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
