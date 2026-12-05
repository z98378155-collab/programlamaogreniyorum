import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import { LANGUAGES, type LanguageId } from '../data/languages';
import { highlightCodeLine } from '../lib/syntaxHighlight';

interface AlgorithmStudioProps {
  activeLanguage: LanguageId;
  requestedAlgorithmId?: string | null;
}

export const AlgorithmStudio: React.FC<AlgorithmStudioProps> = ({
  activeLanguage,
  requestedAlgorithmId,
}) => {
  const languageAlgorithms = ALGORITHMS.filter((a) => a.languageId === activeLanguage);
  const [selectedId, setSelectedId] = useState<string>(languageAlgorithms[0]?.id ?? '');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Sync selected algorithm whenever activeLanguage changes
  useEffect(() => {
    const first = ALGORITHMS.find((a) => a.languageId === activeLanguage);
    if (first) {
      setSelectedId(first.id);
      setStepIndex(0);
      setIsPlaying(false);
    }
  }, [activeLanguage]);

  // Direct navigation from Command Palette
  useEffect(() => {
    if (!requestedAlgorithmId) return;
    const match = ALGORITHMS.find((a) => a.id === requestedAlgorithmId);
    if (match && match.languageId === activeLanguage) {
      setSelectedId(match.id);
      setStepIndex(0);
      setIsPlaying(false);
    }
  }, [requestedAlgorithmId, activeLanguage]);

  const currentAlgo =
    languageAlgorithms.find((a) => a.id === selectedId) ?? languageAlgorithms[0];

  const totalSteps = currentAlgo ? currentAlgo.steps.length : 0;
  const safeStepIndex = Math.min(stepIndex, Math.max(0, totalSteps - 1));
  const currentStep = currentAlgo?.steps[safeStepIndex];

  useEffect(() => {
    if (!isPlaying || !currentAlgo) return;
    if (safeStepIndex >= currentAlgo.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, currentAlgo.steps.length - 1));
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIndex, currentAlgo]);

  if (!currentAlgo || !currentStep) return null;

  const langName = LANGUAGES[activeLanguage].name;

  const handleSelectAlgorithm = (id: string) => {
    setSelectedId(id);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (safeStepIndex >= totalSteps - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const getCellStyle = (state?: 'active' | 'found' | 'compared' | 'muted') => {
    switch (state) {
      case 'found':
        return 'bg-[#047857] text-white border-[#047857]';
      case 'active':
        return 'bg-[#9D174D] text-white border-[#9D174D]';
      case 'compared':
        return 'bg-[#FDF2F8] text-[#9D174D] border-[#9D174D]';
      case 'muted':
        return 'bg-[#F5F0F4] text-[#9A8B9E] border-[#E8DCE4] opacity-70';
      default:
        return 'bg-white text-[#1F1622] border-[#DDD0D9]';
    }
  };

  return (
    <section id="algoritmalar" className="py-16 lg:py-20 border-b border-[#E8DCE4]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              03. Algoritma Okuma ve Adım Simülatörü
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] [text-wrap:balance]">
              {langName} Algoritmaları Nasıl Çalışır?
            </h2>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              Kodu satır satır yürüt, bellekteki dizi ve değişken değişimlerini anlık olarak takip et.
            </p>
          </div>

          {/* Algorithm Selector Segmented Control */}
          <div
            role="tablist"
            aria-label={`${langName} algoritmaları`}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3ECF1] rounded-lg"
          >
            {languageAlgorithms.map((algo, idx) => {
              const active = algo.id === currentAlgo.id;
              return (
                <button
                  key={algo.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleSelectAlgorithm(algo.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#1F1622] shadow-sm'
                      : 'text-[#5A4B5E] hover:text-[#1F1622]'
                  }`}
                >
                  {idx + 1}. {algo.title.split(' (')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Zone Educational Sandbox Layout */}
        <div className="bg-white border border-[#E8DCE4] rounded-2xl overflow-hidden shadow-[0_1px_6px_rgba(31,22,34,0.04)]">
          {/* Algorithm Header Bar */}
          <div className="px-6 py-5 border-b border-[#E8DCE4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-semibold text-[#1F1622]">
                {currentAlgo.title}
              </h3>
              <p className="text-sm text-[#5A4B5E]">{currentAlgo.problemSummary}</p>
            </div>

            {/* Clean Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5A70] shrink-0 font-mono tabular-nums">
              <span>{currentAlgo.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>Zaman: {currentAlgo.timeComplexity}</span>
              <span aria-hidden="true">·</span>
              <span>Alan: {currentAlgo.spaceComplexity}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Zone (60% / 7 cols): Interactive Visual Stage & Playback Controls */}
            <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-[#E8DCE4] engineering-blueprint-surface">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#6B5A70]">
                    Bellek ve Veri Durumu
                  </span>
                  <span className="text-xs font-mono text-[#9D174D] tabular-nums">
                    Adım {safeStepIndex + 1} / {totalSteps}
                  </span>
                </div>

                {/* Visual Array / Structure Cells */}
                {currentStep.array && (
                  <div className="py-4 overflow-x-auto">
                    <div className="flex flex-wrap items-end gap-3">
                      {currentStep.array.map((item, idx) => {
                        const cellState = currentStep.highlights?.[idx];
                        const pointerLabel = currentStep.pointers?.[idx];
                        return (
                          <div key={idx} className="flex flex-col items-center gap-1.5 min-w-[56px]">
                            <span className="h-4 text-[11px] font-mono font-medium text-[#9D174D] whitespace-nowrap">
                              {pointerLabel ?? ''}
                            </span>
                            <div
                              className={`min-w-[56px] px-3 h-14 rounded-xl border flex items-center justify-center font-mono text-base font-semibold tabular-nums transition-all duration-200 ${getCellStyle(
                                cellState
                              )}`}
                            >
                              {item}
                            </div>
                            <span className="text-[11px] font-mono text-[#7C6D80] tabular-nums">
                              [{idx}]
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step Explanation */}
                <div className="pt-4 border-t border-[#E8DCE4]/80 space-y-2">
                  <p className="text-xs font-medium text-[#9D174D]">
                    Satır {currentStep.line} Açıklaması
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#1F1622] leading-relaxed">
                    {currentStep.explanation}
                  </p>
                </div>

                {/* Live Variables Watch Table */}
                <div className="pt-4 border-t border-[#E8DCE4]/80">
                  <p className="text-xs font-medium text-[#6B5A70] mb-3">
                    Değişken İzleme Tablosu
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {currentStep.variables.map((v) => (
                      <div
                        key={v.name}
                        className="px-3.5 py-2.5 bg-white border border-[#E8DCE4] rounded-lg flex items-center justify-between gap-2"
                      >
                        <span className="font-mono text-xs text-[#6B5A70] truncate">
                          {v.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#1F1622] tabular-nums shrink-0">
                          {v.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Playback Controls */}
              <div className="pt-5 border-t border-[#E8DCE4] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIndex((p) => Math.max(0, p - 1));
                    }}
                    disabled={safeStepIndex === 0}
                    aria-label="Önceki adım"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Önceki</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Duraklat</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{safeStepIndex >= totalSteps - 1 ? 'Tekrar Oynat' : 'Oynat'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIndex((p) => Math.min(totalSteps - 1, p + 1));
                    }}
                    disabled={safeStepIndex >= totalSteps - 1}
                    aria-label="Sonraki adım"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Sonraki</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIndex(0);
                    }}
                    aria-label="Sıfırla"
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#5A4B5E] hover:text-[#1F1622] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sıfırla</span>
                  </button>
                </div>

                {/* Step Progress Indicator */}
                <div className="flex items-center gap-1.5" aria-label="Adım ilerlemesi">
                  {currentAlgo.steps.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIndex(idx);
                      }}
                      aria-label={`Adım ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-150 cursor-pointer ${
                        idx === safeStepIndex
                          ? 'w-7 bg-[#9D174D]'
                          : idx < safeStepIndex
                            ? 'w-2.5 bg-[#9D174D]/45'
                            : 'w-2.5 bg-[#DDD0D9]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Zone (40% / 5 cols): Code Trace & Engineering Insight */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#1F1622] text-[#F8F4F7]">
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#C8B7C9]">
                  <span className="font-medium">{langName} Kaynak Kodu</span>
                  <span className="font-mono tabular-nums">Aktif: Satır {currentStep.line}</span>
                </div>

                <pre className="overflow-x-auto text-[13px] leading-6 font-mono">
                  <code>
                    {currentAlgo.code.map((lineText, idx) => {
                      const lineNum = idx + 1;
                      const isActiveLine = lineNum === currentStep.line;
                      return (
                        <div
                          key={lineNum}
                          className={`flex items-baseline gap-4 px-3 py-0.5 rounded-md transition-colors duration-150 ${
                            isActiveLine ? 'bg-[#9D174D]/35 text-white' : 'text-[#DFD5E0]'
                          }`}
                        >
                          <span className="w-5 text-right text-xs text-[#8D7A91] select-none tabular-nums shrink-0">
                            {lineNum}
                          </span>
                          <span className="whitespace-pre">
                            {highlightCodeLine(lineText, activeLanguage)}
                          </span>
                        </div>
                      );
                    })}
                  </code>
                </pre>
              </div>

              <div className="px-6 py-5 bg-[#2A1F2E] border-t border-white/10 space-y-1.5">
                <p className="text-xs font-medium text-[#F4A6C4]">Mühendislik İpucu</p>
                <p className="text-xs text-[#E7DCE8] leading-relaxed">
                  {currentAlgo.engineeringTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
