import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Columns2,
  Cpu,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  CONVERSION_SCENARIOS,
  evaluateTypeConversion,
  LANGUAGE_ORDER,
  LANGUAGES,
  type ConversionScenarioId,
  type LanguageId,
} from '../data/languages';
import { TYPE_CONVERSION_GUIDES } from '../data/typeConversionGuides';
import {
  executePlaygroundCode,
  PLAYGROUND_PRESETS,
  type PlaygroundLang,
  type PlaygroundResult,
} from '../lib/playgroundEngine';
import { highlightCodeLine } from '../lib/syntaxHighlight';

interface InteractiveToolsSectionProps {
  activeLanguage: LanguageId;
}

type StudioTab = 'compare' | 'playground';

const PLAYGROUND_LABELS: Record<PlaygroundLang, string> = {
  javascript: 'JavaScript',
  python: 'Python',
  sql: 'SQL (ogrenciler)',
};

export const InteractiveToolsSection: React.FC<InteractiveToolsSectionProps> = ({
  activeLanguage,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('compare');

  // Split View State
  const [leftLang, setLeftLang] = useState<LanguageId>(activeLanguage);
  const [rightLang, setRightLang] = useState<LanguageId>(
    activeLanguage === 'python' ? 'sql' : 'python'
  );
  const [compareScenario, setCompareScenario] = useState<ConversionScenarioId>('string_to_int');
  const [compareInput, setCompareInput] = useState<string>('48px');

  // Playground State
  const [pgLang, setPgLang] = useState<PlaygroundLang>('javascript');
  const [pgCode, setPgCode] = useState<string>(PLAYGROUND_PRESETS.javascript[0].code);
  const [pgResult, setPgResult] = useState<PlaygroundResult>(() =>
    executePlaygroundCode('javascript', PLAYGROUND_PRESETS.javascript[0].code)
  );

  // Sync left language smoothly when activeLanguage changes
  useEffect(() => {
    setLeftLang(activeLanguage);
    setRightLang((prev) => {
      if (prev !== activeLanguage) return prev;
      const fallback = LANGUAGE_ORDER.find((l) => l !== activeLanguage) ?? 'python';
      return fallback;
    });
    if (activeLanguage === 'javascript' || activeLanguage === 'python' || activeLanguage === 'sql') {
      setPgLang(activeLanguage);
      const firstCode = PLAYGROUND_PRESETS[activeLanguage][0].code;
      setPgCode(firstCode);
      setPgResult(executePlaygroundCode(activeLanguage, firstCode));
    }
  }, [activeLanguage]);

  const handleSelectPgLang = (nextLang: PlaygroundLang) => {
    setPgLang(nextLang);
    const firstCode = PLAYGROUND_PRESETS[nextLang][0].code;
    setPgCode(firstCode);
    setPgResult(executePlaygroundCode(nextLang, firstCode));
  };

  const handleRunPlayground = () => {
    const res = executePlaygroundCode(pgLang, pgCode);
    setPgResult(res);
    if (res.ok) {
      toast.success(`${PLAYGROUND_LABELS[pgLang]} kodu ${res.durationMs} ms içinde çalıştırıldı`);
    }
  };

  const handleSwapCompare = () => {
    setLeftLang(rightLang);
    setRightLang(leftLang);
  };

  const leftProfile = LANGUAGES[leftLang];
  const rightProfile = LANGUAGES[rightLang];
  const leftGuide = TYPE_CONVERSION_GUIDES[leftLang];
  const rightGuide = TYPE_CONVERSION_GUIDES[rightLang];
  const leftLive = evaluateTypeConversion(leftLang, compareScenario, compareInput);
  const rightLive = evaluateTypeConversion(rightLang, compareScenario, compareInput);

  return (
    <section
      id="araclar"
      className="py-16 lg:py-20 border-b border-[#E6D7E1] engineering-grid-bg"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Heading & Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              05. Etkileşimli Mühendislik Araçları
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#231926] [text-wrap:balance]">
              Yan Yana Kıyasla ve Tarayıcıda Anında Çalıştır
            </h2>
            <p className="text-sm sm:text-base text-[#5E4E63] leading-relaxed">
              Bildiğin dille yeni öğrendiğin dili paralel olarak karşılaştır ya da JavaScript, Python
              ve SQL kodlarını başka sekmeye geçmeden doğrudan burada çalıştır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Etkileşimli araç sekmeleri"
            className="inline-flex items-center gap-1 p-1 bg-white/85 backdrop-blur-md border border-[#E6D7E1] rounded-xl w-fit shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => setActiveTab('compare')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'compare'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Yan Yana Dil Karşılaştırma</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'playground'}
              onClick={() => setActiveTab('playground')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'playground'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#231926]'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mini Kod Test Alanı (JS / Python / SQL)</span>
            </button>
          </div>
        </div>

        {/* TAB 1: SPLIT VIEW LANGUAGE COMPARATOR */}
        {activeTab === 'compare' && (
          <div className="bg-white/90 backdrop-blur-md border border-[#E6D7E1] rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(35,25,38,0.04)]">
            {/* Comparison Controls Header */}
            <div className="p-5 sm:p-6 border-b border-[#EFE5EC] bg-[#FAF7F9] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-xs font-medium text-[#5A4B5E]">
                  <span>Sol Dil:</span>
                  <select
                    aria-label="Sol karşılaştırma dili"
                    value={leftLang}
                    onChange={(e) => setLeftLang(e.target.value as LanguageId)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#DDD0D9] text-xs font-semibold text-[#231926] focus:outline-none focus:border-[#9D174D] cursor-pointer"
                  >
                    {LANGUAGE_ORDER.map((lid) => (
                      <option key={lid} value={lid}>
                        {LANGUAGES[lid].name}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={handleSwapCompare}
                  title="Dilleri yer değiştir"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#5A4B5E] hover:text-[#9D174D] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Değiştir</span>
                </button>

                <label className="flex items-center gap-2 text-xs font-medium text-[#5A4B5E]">
                  <span>Sağ Dil:</span>
                  <select
                    aria-label="Sağ karşılaştırma dili"
                    value={rightLang}
                    onChange={(e) => setRightLang(e.target.value as LanguageId)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#DDD0D9] text-xs font-semibold text-[#231926] focus:outline-none focus:border-[#9D174D] cursor-pointer"
                  >
                    {LANGUAGE_ORDER.map((lid) => (
                      <option key={lid} value={lid}>
                        {LANGUAGES[lid].name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Parallel Conversion Test Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Karşılaştırma senaryosu"
                  value={compareScenario}
                  onChange={(e) => {
                    const nextId = e.target.value as ConversionScenarioId;
                    setCompareScenario(nextId);
                    const sc = CONVERSION_SCENARIOS.find((s) => s.id === nextId);
                    if (sc) setCompareInput(sc.defaultInput);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#DDD0D9] text-xs font-medium text-[#231926] focus:outline-none focus:border-[#9D174D] cursor-pointer"
                >
                  {CONVERSION_SCENARIOS.map((sc) => (
                    <option key={sc.id} value={sc.id}>
                      {sc.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  aria-label="Karşılaştırma test girdisi"
                  value={compareInput}
                  onChange={(e) => setCompareInput(e.target.value)}
                  placeholder="Girdi değeri..."
                  className="w-32 px-3 py-1.5 rounded-lg bg-white border border-[#DDD0D9] font-mono text-xs text-[#231926] focus:outline-none focus:border-[#9D174D]"
                />
              </div>
            </div>

            {/* Parallel Two-Column Comparison Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#EFE5EC]">
              {[
                { langId: leftLang, profile: leftProfile, guide: leftGuide, live: leftLive },
                { langId: rightLang, profile: rightProfile, guide: rightGuide, live: rightLive },
              ].map((side, idx) => (
                <div key={`${side.langId}-${idx}`} className="p-6 space-y-5">
                  <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#EFE5EC]">
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#231926]">
                        {side.profile.name}
                      </h3>
                      <p className="text-xs text-[#6B5A70] mt-0.5">{side.profile.paradigm}</p>
                    </div>
                    <span className="text-xs font-mono text-[#9D174D] shrink-0">
                      {side.profile.typingSystem}
                    </span>
                  </div>

                  {/* Live Conversion Result for this side */}
                  <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#231926]">
                        Canlı Dönüşüm Sonucu ({compareInput || '""'})
                      </span>
                      <span className="font-mono text-[#9D174D]">{side.live.outputType}</span>
                    </div>
                    <div className="rounded-lg bg-[#1F1622] px-3.5 py-2.5 overflow-x-auto font-mono text-xs leading-6">
                      {side.live.code.split('\n').map((line, lineIdx) => (
                        <div key={lineIdx} className="whitespace-pre">
                          {highlightCodeLine(line, side.langId)}
                        </div>
                      ))}
                    </div>
                    <p className="font-mono text-xs font-semibold text-[#231926]">
                      Çıktı: <span className="text-[#9D174D]">{side.live.outputValue}</span>
                    </p>
                    <p className="text-xs text-[#4A3D4F] leading-relaxed">
                      {side.live.explanation}
                    </p>
                  </div>

                  {/* Architecture & Memory Profile */}
                  <div className="space-y-2 text-xs">
                    <p className="text-[#4A3D4F] leading-relaxed">
                      <span className="font-semibold text-[#231926]">Bellek Modeli:</span>{' '}
                      {side.profile.memoryModel}
                    </p>
                    <p className="text-[#4A3D4F] leading-relaxed">
                      <span className="font-semibold text-[#231926]">Örtük Kural:</span>{' '}
                      {side.profile.implicitSummary}
                    </p>
                    <p className="text-[#4A3D4F] leading-relaxed">
                      <span className="font-semibold text-[#881337]">Kritik Tuzak:</span>{' '}
                      {side.guide.pitfallPoints[0]?.detail ?? side.profile.pitfallNote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: IN-BROWSER MINI CODE PLAYGROUND (JS / PYTHON / SQL) */}
        {activeTab === 'playground' && (
          <div className="bg-white/95 border border-[#E6D7E1] rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(35,25,38,0.04)]">
            {/* Top Bar */}
            <div className="px-5 py-4 border-b border-[#EFE5EC] bg-[#FAF7F9] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {(['javascript', 'python', 'sql'] as PlaygroundLang[]).map((langKey) => {
                  const active = pgLang === langKey;
                  return (
                    <button
                      key={langKey}
                      type="button"
                      onClick={() => handleSelectPgLang(langKey)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#9D174D] text-white border-[#9D174D]'
                          : 'bg-white text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                      }`}
                    >
                      {PLAYGROUND_LABELS[langKey]}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {PLAYGROUND_PRESETS[pgLang].map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setPgCode(preset.code);
                      setPgResult(executePlaygroundCode(pgLang, preset.code));
                    }}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white border border-[#E6D7E1] text-[#4A3D4F] hover:border-[#9D174D] hover:text-[#231926] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {pgLang === 'sql' && (
              <div className="px-5 py-2.5 border-b border-[#EFE5EC] bg-[#FDF2F8]/65 text-xs text-[#4A3D4F] flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#881337]">Hazır Tablo Şeması:</span>
                <code className="font-mono text-[11px] text-[#231926]">
                  ogrenciler(id, ad, bolum, puan, aktif)
                </code>
                <span className="text-[#6B5A70]">· 7 örnek kayıt yüklü</span>
              </div>
            )}

            {/* Split Editor & Output */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Editor Zone */}
              <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#EFE5EC]">
                <div className="px-4 py-2.5 bg-[#19121C] border-b border-white/10 flex items-center justify-between text-xs text-[#C8B7C9]">
                  <span className="font-mono">{PLAYGROUND_LABELS[pgLang]} Editörü</span>
                  <span className="font-mono text-[11px] text-[#9A859F]">
                    Çalıştır: Ctrl + Enter
                  </span>
                </div>
                <textarea
                  aria-label={`${PLAYGROUND_LABELS[pgLang]} kod editörü`}
                  value={pgCode}
                  onChange={(e) => setPgCode(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleRunPlayground();
                    }
                  }}
                  spellCheck={false}
                  rows={11}
                  className="w-full flex-1 p-4 bg-[#1F1622] text-[#F8F4F7] font-mono text-xs sm:text-[13px] leading-6 resize-y focus:outline-none"
                />
                <div className="px-4 py-3 bg-[#FAF7F9] border-t border-[#EFE5EC] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const def = PLAYGROUND_PRESETS[pgLang][0].code;
                      setPgCode(def);
                      setPgResult(executePlaygroundCode(pgLang, def));
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DDD0D9] bg-white text-xs font-medium text-[#5A4B5E] hover:text-[#231926] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Örneğe Sıfırla</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunPlayground}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kodu Çalıştır</span>
                  </button>
                </div>
              </div>

              {/* Output Zone */}
              <div className="lg:col-span-5 p-5 bg-white flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EFE5EC]">
                    <span className="text-xs font-semibold text-[#231926]">Canlı Çıktı</span>
                    <span className="font-mono text-[11px] text-[#6B5A70] tabular-nums">
                      {pgResult.ok ? 'Başarılı' : 'Hata'} · {pgResult.durationMs} ms
                    </span>
                  </div>

                  {pgResult.error && (
                    <div className="p-3.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-start gap-2.5 text-xs text-[#9F1239]">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <pre className="font-mono whitespace-pre-wrap leading-5">
                        {pgResult.error}
                      </pre>
                    </div>
                  )}

                  {pgResult.logs.length > 0 && (
                    <div className="rounded-xl bg-[#1F1622] p-4 font-mono text-xs text-[#F3ECF2] space-y-1.5 overflow-x-auto">
                      {pgResult.logs.map((line, i) => (
                        <div key={i} className="whitespace-pre-wrap break-words">
                          <span className="text-[#F472B6] mr-2 select-none">&gt;</span>
                          {line}
                        </div>
                      ))}
                    </div>
                  )}

                  {pgResult.table && pgResult.table.columns.length > 0 && (
                    <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] font-mono text-[#5A4B5E]">
                            {pgResult.table.columns.map((col) => (
                              <th key={col} className="py-2 px-3 whitespace-nowrap">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EFE5EC] font-mono">
                          {pgResult.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {pgResult.table!.columns.map((col) => (
                                <td key={col} className="py-2 px-3 text-[#231926] whitespace-nowrap">
                                  {String(row[col] ?? 'NULL')}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {pgLang === 'sql' && pgResult.executionPlan && (
                    <div className="space-y-4 pt-4 border-t border-[#EFE5EC]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#231926] inline-flex items-center gap-1.5">
                          <Cpu className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                          <span>Sorgu Maliyeti (Execution Plan) &amp; İndeks Önerileri</span>
                        </span>
                        <span className="font-mono text-[11px] text-[#9D174D] bg-[#FDF2F8] px-2 py-0.5 rounded border border-[#FBCFE8]">
                          Toplam Maliyet: {pgResult.executionPlan.totalCost}
                        </span>
                      </div>

                      {/* Plan Steps */}
                      <div className="space-y-2">
                        {pgResult.executionPlan.steps.map((step) => (
                          <div key={step.stepNumber} className="p-3 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-mono font-semibold text-[#9D174D]">
                                Adım {step.stepNumber}: {step.operation}
                              </span>
                              <span className="font-mono text-[11px] text-[#6B5A70]">
                                Maliyet: {step.cost} · {step.rows} satır
                              </span>
                            </div>
                            <p className="text-[11.5px] text-[#35283A] leading-relaxed">{step.description}</p>
                          </div>
                        ))}
                      </div>

                      {/* Index Recommendations */}
                      {pgResult.indexRecommendations && pgResult.indexRecommendations.length > 0 && (
                        <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857]">
                            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Önerilen İndeks Motoru Optimizasyonları</span>
                          </div>
                          <div className="space-y-2">
                            {pgResult.indexRecommendations.map((rec, idx) => (
                              <div key={idx} className="p-2.5 rounded-lg bg-white border border-[#D1FAE5] space-y-1">
                                <div className="flex items-center justify-between">
                                  <code className="font-mono text-xs font-semibold text-[#065F46]">{rec.suggestedSql}</code>
                                  <span className="font-mono text-[11px] font-medium text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded">
                                    {rec.speedupEstimate}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#064E3B] leading-relaxed">{rec.reason}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-[#6B5A70] leading-relaxed">
                  Tüm kodlar tarayıcında güvenli sanal alanda anında çalışır; dış sunucuya veri
                  gönderilmez.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
