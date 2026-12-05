import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import {
  buildFlowchartTrace,
  EXECUTION_COMPARISON,
  FLOWCHART_SYMBOLS,
  LANGUAGE_LEVELS,
  SOFTWARE_TECH_MODULES,
  type FlowchartSimId,
  type FlowchartSymbolId,
  type SoftwareTechModuleId,
} from '../data/fundamentals';
import { LANGUAGES, type LanguageId } from '../data/languages';

interface FundamentalsSectionProps {
  activeLanguage: LanguageId;
}

type FundamentalsTab = 'levels' | 'symbols' | 'flowchart' | 'software_tech';

export const FundamentalsSection: React.FC<FundamentalsSectionProps> = ({ activeLanguage }) => {
  const [activeTab, setActiveTab] = useState<FundamentalsTab>('levels');
  const [selectedSymbol, setSelectedSymbol] = useState<FlowchartSymbolId>('decision');
  const [selectedModule, setSelectedModule] = useState<SoftwareTechModuleId>('oop');
  const [simId, setSimId] = useState<FlowchartSimId>('even_odd');
  const [simInput, setSimInput] = useState<number>(14);
  const [traceIdx, setTraceIdx] = useState<number>(0);

  const langName = LANGUAGES[activeLanguage].name;
  const activeSymbolObj =
    FLOWCHART_SYMBOLS.find((s) => s.id === selectedSymbol) ?? FLOWCHART_SYMBOLS[0];
  const activeModuleObj =
    SOFTWARE_TECH_MODULES.find((m) => m.id === selectedModule) ?? SOFTWARE_TECH_MODULES[0];

  const traceFrames = buildFlowchartTrace(simId, simInput);
  const safeTraceIdx = Math.min(traceIdx, traceFrames.length - 1);
  const currentFrame = traceFrames[safeTraceIdx];

  const handleSwitchSim = (next: FlowchartSimId) => {
    setSimId(next);
    setSimInput(next === 'even_odd' ? 14 : 4);
    setTraceIdx(0);
  };

  const renderSymbolSvg = (id: FlowchartSymbolId, active: boolean) => {
    const stroke = active ? '#9D174D' : '#6B5A70';
    const fill = active ? '#FDF2F8' : '#FFFFFF';
    if (id === 'terminal') {
      return (
        <svg viewBox="0 0 120 48" className="w-24 h-10" aria-hidden="true">
          <rect x="6" y="6" width="108" height="36" rx="18" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    }
    if (id === 'io') {
      return (
        <svg viewBox="0 0 120 48" className="w-24 h-10" aria-hidden="true">
          <polygon points="22,6 114,6 98,42 6,42" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    }
    if (id === 'process') {
      return (
        <svg viewBox="0 0 120 48" className="w-24 h-10" aria-hidden="true">
          <rect x="8" y="6" width="104" height="36" rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    }
    if (id === 'decision') {
      return (
        <svg viewBox="0 0 120 56" className="w-24 h-11" aria-hidden="true">
          <polygon points="60,4 114,28 60,52 6,28" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 120 48" className="w-24 h-10" aria-hidden="true">
        <polygon points="22,6 98,6 114,24 98,42 22,42 6,24" fill={fill} stroke={stroke} strokeWidth="2" />
      </svg>
    );
  };

  const nodeStyle = (nodeId: string) => {
    const isActive = currentFrame.nodeId === nodeId;
    return {
      fill: isActive ? '#9D174D' : '#FFFFFF',
      stroke: isActive ? '#831843' : '#9A849E',
      text: isActive ? '#FFFFFF' : '#1F1622',
    };
  };

  return (
    <section id="temeller" className="py-16 lg:py-20 border-b border-[#E8DCE4] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Heading + Reference Link */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              01. Programlama Temelleri, Akış Şeması ve Yazılım Teknolojileri
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] [text-wrap:balance]">
              Kod Yazmadan Önce Mühendislik Mantığını Kur
            </h2>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              Dil seviyelerini, akış şemalarını, fonksiyonları, veri yapılarını, nesne yönelimli
              programlamayı (OOP) ve dosyalama ilkelerini 8 dilin kod karşılıklarıyla incele.
            </p>
          </div>

          <div className="flex flex-col lg:items-end gap-3">
            <div
              role="tablist"
              aria-label="Programlama temelleri sekmeleri"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F3ECF1] rounded-lg w-fit"
            >
              {(
                [
                  { id: 'levels', label: 'Dil Seviyeleri' },
                  { id: 'symbols', label: 'Akış Sembolleri' },
                  { id: 'flowchart', label: 'Canlı Akış Şeması' },
                  { id: 'software_tech', label: 'Fonksiyon, OOP & Dosyalama' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-[#1F1622] shadow-sm'
                      : 'text-[#5A4B5E] hover:text-[#1F1622]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TAB 1: Dil Seviyeleri & Derleyici / Yorumlayıcı */}
        {activeTab === 'levels' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {LANGUAGE_LEVELS.map((group, idx) => {
                const containsActive = group.linkedLanguages.includes(activeLanguage);
                return (
                  <div
                    key={group.id}
                    className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-colors ${
                      containsActive
                        ? 'bg-[#FDF2F8]/70 border-[#9D174D]'
                        : 'bg-[#FAF7F9] border-[#E8DCE4]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#6B5A70]">Seviye 0{idx + 1}</span>
                        {containsActive && (
                          <span className="font-semibold text-[#9D174D]">
                            Seçili: {langName}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                        {group.title}
                      </h3>
                      <p className="text-xs font-medium text-[#7B4B64]">{group.subtitle}</p>
                      <p className="text-xs text-[#4A3D4F] leading-relaxed">
                        {group.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E8DCE4] space-y-1 text-xs">
                      <p className="text-[#6B5A70]">
                        Çalıştırma: <span className="text-[#1F1622] font-medium">{group.executionModel}</span>
                      </p>
                      <p className="text-[#6B5A70]">
                        Diller: <span className="font-mono text-[#1F1622]">{group.examples}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compiler vs Interpreter Table */}
            <div className="overflow-x-auto border border-[#E8DCE4] rounded-xl">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#FAF7F9] border-b border-[#E8DCE4] text-xs font-semibold text-[#5A4B5E]">
                    <th className="py-3.5 px-4">Çalıştırma Yaklaşımı</th>
                    <th className="py-3.5 px-4">Nasıl Çalışır?</th>
                    <th className="py-3.5 px-4">Mühendislik Avantajı</th>
                    <th className="py-3.5 px-4">Örnek Diller</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE6EC] text-sm">
                  {EXECUTION_COMPARISON.map((row) => (
                    <tr key={row.method} className="hover:bg-[#FAF7F9]/70 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-xs text-[#1F1622] whitespace-nowrap">
                        {row.method}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#4A3D4F] leading-relaxed">
                        {row.howItWorks}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#4A3D4F] leading-relaxed">
                        {row.advantage}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#9D174D] whitespace-nowrap">
                        {row.languages}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Akış Şeması Sembolleri ve Dil Karşılıkları */}
        {activeTab === 'symbols' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {FLOWCHART_SYMBOLS.map((sym) => {
                const isSelected = sym.id === selectedSymbol;
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => setSelectedSymbol(sym.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-4 ${
                      isSelected
                        ? 'bg-[#FDF2F8] border-[#9D174D]'
                        : 'bg-[#FAF7F9] border-[#E8DCE4] hover:border-[#C0849D]'
                    }`}
                  >
                    <div className="shrink-0">{renderSymbolSvg(sym.id, isSelected)}</div>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-semibold ${
                          isSelected ? 'text-[#9D174D]' : 'text-[#1F1622]'
                        }`}
                      >
                        {sym.name}
                      </p>
                      <p className="text-xs text-[#6B5A70] truncate">{sym.geometry}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-6 lg:p-8 rounded-2xl border border-[#E8DCE4] bg-[#FAF7F9] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#6B5A70]">{activeSymbolObj.geometry}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                    {activeSymbolObj.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#9D174D]">{activeSymbolObj.exampleText}</span>
              </div>

              <p className="text-sm text-[#4A3D4F] leading-relaxed">{activeSymbolObj.purpose}</p>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1F1622]">
                  Seçili Dilde ({langName}) Kod Karşılığı
                </p>
                <pre className="p-4 rounded-xl bg-[#1F1622] text-[#F8F4F7] font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                  <code>{activeSymbolObj.codeByLanguage[activeLanguage]}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Canlı Akış Şeması Simülatörü */}
        {activeTab === 'flowchart' && (
          <div className="border border-[#E8DCE4] rounded-2xl overflow-hidden bg-white">
            <div className="px-6 py-4 bg-[#FAF7F9] border-b border-[#E8DCE4] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 bg-[#EFE6EC] rounded-lg">
                <button
                  type="button"
                  onClick={() => handleSwitchSim('even_odd')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    simId === 'even_odd'
                      ? 'bg-white text-[#1F1622] shadow-sm'
                      : 'text-[#5A4B5E] hover:text-[#1F1622]'
                  }`}
                >
                  Karar Yapısı: Çift / Tek
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchSim('sum_to_n')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    simId === 'sum_to_n'
                      ? 'bg-white text-[#1F1622] shadow-sm'
                      : 'text-[#5A4B5E] hover:text-[#1F1622]'
                  }`}
                >
                  Döngü Yapısı: 1’den N’e Toplam
                </button>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="flow-input" className="text-xs font-medium text-[#4A3D4F]">
                  {simId === 'even_odd' ? 'Test Sayısı:' : 'N Sınırı (1–10):'}
                </label>
                <input
                  id="flow-input"
                  type="number"
                  min={simId === 'sum_to_n' ? 1 : -999}
                  max={simId === 'sum_to_n' ? 10 : 999}
                  value={simInput}
                  onChange={(e) => {
                    setSimInput(Number(e.target.value));
                    setTraceIdx(0);
                  }}
                  className="w-20 px-2.5 py-1.5 font-mono text-xs text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg tabular-nums focus:outline-none focus:border-[#9D174D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Interactive SVG Flowchart Canvas */}
              <div className="lg:col-span-7 p-6 flex items-center justify-center engineering-blueprint-surface border-b lg:border-b-0 lg:border-r border-[#E8DCE4]">
                {simId === 'even_odd' ? (
                  <svg viewBox="0 0 460 360" className="w-full max-w-[440px] h-auto" role="img" aria-label="Çift tek karar akış şeması">
                    <defs>
                      <marker id="flowArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                        <path d="M0,0 L8,4 L0,8 Z" fill="#9A849E" />
                      </marker>
                    </defs>
                    {/* Connectors */}
                    <line x1="230" y1="46" x2="230" y2="74" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                    <line x1="230" y1="116" x2="230" y2="144" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                    <polyline points="150,180 95,180 95,222" fill="none" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                    <polyline points="310,180 365,180 365,222" fill="none" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                    <polyline points="95,264 95,326 172,326" fill="none" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrow)" />
                    <polyline points="365,264 365,326 288,326" fill="none" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrow)" />

                    {/* Branch Labels */}
                    <text x="115" y="172" fontSize="11" fill="#047857" fontWeight="600">Evet</text>
                    <text x="322" y="172" fontSize="11" fill="#BE123C" fontWeight="600">Hayır</text>

                    {/* Start */}
                    <rect x="172" y="10" width="116" height="36" rx="18" fill={nodeStyle('start').fill} stroke={nodeStyle('start').stroke} strokeWidth="2" />
                    <text x="230" y="33" textAnchor="middle" fontSize="12" fontWeight="600" fill={nodeStyle('start').text}>BAŞLA</text>

                    {/* Input Parallelogram */}
                    <polygon points="158,76 318,76 302,116 142,116" fill={nodeStyle('input').fill} stroke={nodeStyle('input').stroke} strokeWidth="2" />
                    <text x="230" y="101" textAnchor="middle" fontSize="12" fontWeight="600" fill={nodeStyle('input').text}>OKU sayi ({simInput})</text>

                    {/* Decision Diamond */}
                    <polygon points="230,146 312,180 230,214 148,180" fill={nodeStyle('decision').fill} stroke={nodeStyle('decision').stroke} strokeWidth="2" />
                    <text x="230" y="184" textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyle('decision').text}>sayi % 2 == 0?</text>

                    {/* Yes Output */}
                    <polygon points="34,224 166,224 154,264 22,264" fill={nodeStyle('yes_out').fill} stroke={nodeStyle('yes_out').stroke} strokeWidth="2" />
                    <text x="95" y="249" textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyle('yes_out').text}>YAZ &quot;Çift&quot;</text>

                    {/* No Output */}
                    <polygon points="304,224 436,224 424,264 292,264" fill={nodeStyle('no_out').fill} stroke={nodeStyle('no_out').stroke} strokeWidth="2" />
                    <text x="365" y="249" textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyle('no_out').text}>YAZ &quot;Tek&quot;</text>

                    {/* End */}
                    <rect x="172" y="308" width="116" height="36" rx="18" fill={nodeStyle('end').fill} stroke={nodeStyle('end').stroke} strokeWidth="2" />
                    <text x="230" y="331" textAnchor="middle" fontSize="12" fontWeight="600" fill={nodeStyle('end').text}>BİTİR</text>
                  </svg>
                ) : (
                  <svg viewBox="0 0 460 360" className="w-full max-w-[440px] h-auto" role="img" aria-label="1den Ne toplam döngü akış şeması">
                    <defs>
                      <marker id="flowArrowLoop" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                        <path d="M0,0 L8,4 L0,8 Z" fill="#9A849E" />
                      </marker>
                    </defs>
                    <line x1="210" y1="44" x2="210" y2="70" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrowLoop)" />
                    <line x1="210" y1="112" x2="210" y2="140" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrowLoop)" />
                    <line x1="210" y1="212" x2="210" y2="240" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrowLoop)" />
                    {/* Loop-back arrow */}
                    <polyline points="122,262 52,262 52,176 122,176" fill="none" stroke="#9D174D" strokeWidth="1.5" markerEnd="url(#flowArrowLoop)" />
                    {/* Exit loop arrow */}
                    <polyline points="296,176 382,176 382,298" fill="none" stroke="#9A849E" strokeWidth="1.5" markerEnd="url(#flowArrowLoop)" />

                    <text x="218" y="232" fontSize="11" fill="#047857" fontWeight="600">Evet</text>
                    <text x="314" y="168" fontSize="11" fill="#BE123C" fontWeight="600">Hayır</text>
                    <text x="16" y="222" fontSize="10" fill="#9D174D" fontWeight="600">Tekrar</text>

                    {/* Start */}
                    <rect x="152" y="8" width="116" height="36" rx="18" fill={nodeStyle('start').fill} stroke={nodeStyle('start').stroke} strokeWidth="2" />
                    <text x="210" y="31" textAnchor="middle" fontSize="12" fontWeight="600" fill={nodeStyle('start').text}>BAŞLA</text>

                    {/* Init */}
                    <rect x="106" y="72" width="208" height="40" rx="6" fill={nodeStyle('init').fill} stroke={nodeStyle('init').stroke} strokeWidth="2" />
                    <text x="210" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyle('init').text}>toplam = 0, i = 1, N = {Math.max(1, Math.min(10, simInput))}</text>

                    {/* Condition */}
                    <polygon points="210,142 296,176 210,210 124,176" fill={nodeStyle('check').fill} stroke={nodeStyle('check').stroke} strokeWidth="2" />
                    <text x="210" y="180" textAnchor="middle" fontSize="12" fontWeight="600" fill={nodeStyle('check').text}>i &lt;= N ?</text>

                    {/* Loop Body */}
                    <rect x="122" y="242" width="176" height="40" rx="6" fill={nodeStyle('body').fill} stroke={nodeStyle('body').stroke} strokeWidth="2" />
                    <text x="210" y="266" textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyle('body').text}>toplam += i ; i++</text>

                    {/* Output & End */}
                    <polygon points="318,300 446,300 434,342 306,342" fill={nodeStyle('output').fill} stroke={nodeStyle('output').stroke} strokeWidth="2" />
                    <text x="376" y="325" textAnchor="middle" fontSize="11" fontWeight="600" fill={nodeStyle('output').text}>YAZ toplam</text>
                  </svg>
                )}
              </div>

              {/* Right Control & Explanation Deck */}
              <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-[#6B5A70] tabular-nums">
                    <span>Akış İzleme</span>
                    <span className="text-[#9D174D]">
                      Adım {safeTraceIdx + 1} / {traceFrames.length}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E8DCE4] space-y-1.5">
                    <p className="font-mono text-xs font-semibold text-[#9D174D]">
                      {currentFrame.label}
                    </p>
                    <p className="text-sm text-[#1F1622] leading-relaxed">
                      {currentFrame.explanation}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#1F1622] text-[#F8F4F7] font-mono text-xs tabular-nums">
                    {currentFrame.stateSummary}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E8DCE4]">
                  <button
                    type="button"
                    onClick={() => setTraceIdx((i) => Math.max(0, i - 1))}
                    disabled={safeTraceIdx === 0}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Önceki</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTraceIdx((i) => Math.min(traceFrames.length - 1, i + 1))}
                    disabled={safeTraceIdx >= traceFrames.length - 1}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <span>Sonraki Adım</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTraceIdx(0)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#5A4B5E] hover:text-[#1F1622] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Başa Dön</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Kontrol, Fonksiyon, Veri Yapıları, OOP, Dosyalama */}
        {activeTab === 'software_tech' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 border border-[#E8DCE4] rounded-2xl overflow-hidden divide-y divide-[#EFE6EC] bg-white">
              {SOFTWARE_TECH_MODULES.map((mod, idx) => {
                const isSelected = mod.id === selectedModule;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModule(mod.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer space-y-1 ${
                      isSelected ? 'bg-[#FDF2F8]' : 'hover:bg-[#FAF7F9]'
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        isSelected ? 'text-[#9D174D]' : 'text-[#1F1622]'
                      }`}
                    >
                      0{idx + 1}. {mod.title}
                    </p>
                    <p className="text-xs text-[#6B5A70]">{mod.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 p-6 lg:p-8 rounded-2xl border border-[#E8DCE4] bg-[#FAF7F9] space-y-6">
              <div className="space-y-2">
                <p className="text-xs text-[#6B5A70]">
                  Temel Yazılım Modülü · {activeModuleObj.subtitle}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                  {activeModuleObj.title}
                </h3>
                <p className="text-sm text-[#4A3D4F] leading-relaxed">
                  {activeModuleObj.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-[#E8DCE4]">
                {activeModuleObj.keyPoints.map((point, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-[#4A3D4F] leading-relaxed flex gap-2.5">
                    <span className="font-mono text-xs text-[#9D174D] shrink-0 mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1F1622]">
                  {langName} Dilinde Örnek Uygulama
                </p>
                <pre className="p-4 rounded-xl bg-[#1F1622] text-[#F8F4F7] font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                  <code>{activeModuleObj.codeByLanguage[activeLanguage]}</code>
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
