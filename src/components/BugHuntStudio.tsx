import React, { useEffect, useMemo, useState } from 'react';
import {
  Bug,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  BUG_HUNT_CHALLENGES,
  BUG_HUNT_LANGUAGES,
  type BugHuntChallenge,
  type BugHuntLanguage,
} from '../data/bugHunt';
import { highlightCodeLine } from '../lib/syntaxHighlight';

const BUGHUNT_STORAGE_KEY = 'kodatolyesi_bughunt_solved_v1';

function loadSolvedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(BUGHUNT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const BugHuntStudio: React.FC = () => {
  const [langFilter, setLangFilter] = useState<'all' | BugHuntLanguage>('all');
  const [activeId, setActiveId] = useState<string>(BUG_HUNT_CHALLENGES[0].id);
  const [solvedIds, setSolvedIds] = useState<string[]>(() => loadSolvedIds());

  // Per-challenge interactive debugging state
  const [clickedLine, setClickedLine] = useState<number | null>(null);
  const [lineFound, setLineFound] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [selectedFix, setSelectedFix] = useState<'A' | 'B' | 'C' | null>(null);
  const [attempts, setAttempts] = useState<number>(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(BUGHUNT_STORAGE_KEY, JSON.stringify(solvedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [solvedIds]);

  const visibleChallenges = useMemo(() => {
    if (langFilter === 'all') return BUG_HUNT_CHALLENGES;
    return BUG_HUNT_CHALLENGES.filter((c) => c.languageId === langFilter);
  }, [langFilter]);

  const challenge: BugHuntChallenge =
    visibleChallenges.find((c) => c.id === activeId) ??
    visibleChallenges[0] ??
    BUG_HUNT_CHALLENGES[0];

  const resetAttempt = () => {
    setClickedLine(null);
    setLineFound(false);
    setShowHint(false);
    setSelectedFix(null);
    setAttempts(0);
  };

  useEffect(() => {
    resetAttempt();
  }, [challenge.id]);

  const isSolved = solvedIds.includes(challenge.id);
  const fixCorrect = selectedFix === challenge.correctFixId;

  const handleLineClick = (idx: number) => {
    if (fixCorrect) return;
    setClickedLine(idx);
    setAttempts((a) => a + 1);
    if (idx === challenge.buggyLineIndex) {
      setLineFound(true);
      toast.success(`Satır ${idx + 1} yakalandı! Şimdi doğru düzeltmeyi seç.`);
    } else {
      toast('Bu satır temiz görünüyor — mantığı ve türleri tekrar kontrol et.');
    }
  };

  const handleSelectFix = (fixId: 'A' | 'B' | 'C') => {
    setSelectedFix(fixId);
    if (fixId === challenge.correctFixId) {
      if (!solvedIds.includes(challenge.id)) {
        setSolvedIds((prev) => [...prev, challenge.id]);
      }
      toast.success(`Harika! "${challenge.title}" hatası başarıyla giderildi.`);
    } else {
      toast.error('Bu düzeltme hatayı tam çözmüyor — diğer seçeneği incele.');
    }
  };

  const goToNext = () => {
    const idx = visibleChallenges.findIndex((c) => c.id === challenge.id);
    if (idx >= 0 && idx < visibleChallenges.length - 1) {
      setActiveId(visibleChallenges[idx + 1].id);
    }
  };

  const difficultyTone = (diff: BugHuntChallenge['difficulty']) => {
    if (diff === 'Temel') return 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]';
    if (diff === 'Orta') return 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]';
    return 'bg-[#FDF2F8] text-[#9D174D] border-[#FBCFE8]';
  };

  return (
    <section
      id="hata-avi"
      className="py-16 lg:py-24 border-b border-[#E8DCE4] bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9D174D] flex items-center gap-1.5">
              <Bug className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Etkileşimli Hata Ayıklama · C, Java, Python, JavaScript & SQL</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] leading-[1.12]">
              “Koddaki Hatayı Bul” (Hata Avı) Atölyesi
            </h2>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              Gerçek projelerde sıkça karşılaşılan gizli mantık, sınır değer ve tür dönüşümü
              hatalarını yakala: önce kod bloğunda hatalı satıra tıkla, ardından doğru onarım
              yamasıyla kodu çalışır hâle getir.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] flex items-center gap-4 shrink-0">
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6B5A70] block">Giderilen Hata</span>
              <span className="font-display text-2xl font-semibold text-[#9D174D] tabular-nums">
                {solvedIds.length} / {BUG_HUNT_CHALLENGES.length}
              </span>
            </div>
            <div className="h-8 w-px bg-[#E6D7E1]" aria-hidden="true" />
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6B5A70] block">Başarı Oranı</span>
              <span className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                %{Math.round((solvedIds.length / BUG_HUNT_CHALLENGES.length) * 100)}
              </span>
            </div>
          </div>
        </div>

        {/* Language Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#EFE5EC]">
          {BUG_HUNT_LANGUAGES.map((lang) => {
            const active = langFilter === lang.id;
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => setLangFilter(lang.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#9D174D] text-white border-[#9D174D]'
                    : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
                }`}
              >
                {lang.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Interactive Debugging Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Challenge Selector */}
          <div className="lg:col-span-4 space-y-2 max-h-[680px] overflow-y-auto pr-1">
            {visibleChallenges.map((item) => {
              const active = item.id === challenge.id;
              const done = solvedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FDF2F8] border-[#9D174D] shadow-[0_4px_16px_rgba(157,23,77,0.08)]'
                      : 'bg-[#FAF7F9] border-[#E6D7E1] hover:border-[#9D174D]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9D174D] block">
                        {item.languageLabel} · {item.category}
                      </span>
                      <span
                        className={`text-sm font-semibold block leading-snug mt-0.5 ${
                          active ? 'text-[#881337]' : 'text-[#1F1622]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    {done ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                        aria-label="Çözüldü"
                      />
                    ) : (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${difficultyTone(
                          item.difficulty
                        )}`}
                      >
                        {item.difficulty}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Debugging Bench */}
          <div className="lg:col-span-8 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/60 p-6 sm:p-8 space-y-6">
            {/* Challenge Header & Symptom Report */}
            <div className="space-y-4 border-b border-[#E6D7E1] pb-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-[#9D174D]">
                    {challenge.languageLabel} · {challenge.category} · {challenge.difficulty}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                    {challenge.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A4B5E]">{challenge.scenario}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showHint ? 'İpucunu Gizle' : 'İpucu Al'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetAttempt}
                    aria-label="Bu vakayı sıfırla"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs text-[#5A4B5E] hover:border-[#9D174D] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#ECFDF5]/75 border border-[#A7F3D0]">
                  <span className="font-semibold text-[#047857] block mb-0.5">
                    Beklenen Davranış
                  </span>
                  <span className="text-[#1F2937]">{challenge.expectedBehavior}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FDF2F8]/80 border border-[#FBCFE8]">
                  <span className="font-semibold text-[#9D174D] block mb-0.5">
                    Gözlenen Hata (Bug)
                  </span>
                  <span className="text-[#231926]">{challenge.actualBug}</span>
                </div>
              </div>

              {showHint && (
                <div className="p-3.5 rounded-xl bg-white border border-[#FBCFE8] text-xs sm:text-sm text-[#2D2231] flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#881337]">Mühendis İpucu:</strong> {challenge.hint}
                  </span>
                </div>
              )}
            </div>

            {/* STEP 1: CLICK THE BUGGY LINE */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1F1622] flex items-center gap-1.5">
                  <span className="font-mono text-[#9D174D]">Adım 1:</span>
                  <span>
                    {lineFound
                      ? `Hatalı satır bulundu (Satır ${challenge.buggyLineIndex + 1}) ✓`
                      : 'Hataya yol açan satıra tıkla'}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[#6B5A70] tabular-nums">
                  Deneme: {attempts}
                </span>
              </div>

              <div className="rounded-xl bg-[#1F1622] py-3.5 px-2 overflow-x-auto shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                <div className="min-w-max font-mono text-xs sm:text-[13px] leading-6">
                  {challenge.codeLines.map((line, idx) => {
                    const isBugLineFound = lineFound && idx === challenge.buggyLineIndex;
                    const isWrongClick =
                      !lineFound && clickedLine === idx && idx !== challenge.buggyLineIndex;
                    const displayCode =
                      fixCorrect && idx === challenge.buggyLineIndex
                        ? challenge.fixOptions.find((f) => f.id === challenge.correctFixId)?.code ??
                          line
                        : line;

                    let rowStyle = 'hover:bg-white/10';
                    if (fixCorrect && idx === challenge.buggyLineIndex) {
                      rowStyle = 'bg-emerald-500/25 ring-1 ring-emerald-400/50';
                    } else if (isBugLineFound) {
                      rowStyle = 'bg-[#9D174D]/45 ring-1 ring-[#F472B6]/60';
                    } else if (isWrongClick) {
                      rowStyle = 'bg-amber-500/20 ring-1 ring-amber-400/40';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleLineClick(idx)}
                        className={`w-full text-left px-3 py-0.5 rounded-md flex items-start gap-4 transition-colors cursor-pointer ${rowStyle}`}
                      >
                        <span className="select-none w-5 text-right tabular-nums shrink-0 text-[#87748E]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="whitespace-pre flex-1">
                          {highlightCodeLine(displayCode, challenge.languageId)}
                        </span>
                        {isBugLineFound && !fixCorrect && (
                          <span className="text-[10px] font-mono text-[#FBCFE8] shrink-0">
                            ← Hatalı Satır
                          </span>
                        )}
                        {fixCorrect && idx === challenge.buggyLineIndex && (
                          <span className="text-[10px] font-mono text-emerald-300 shrink-0">
                            ✓ Onarıldı
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* STEP 2: PICK THE RIGHT PATCH */}
            {lineFound && (
              <div className="space-y-3 pt-2 border-t border-[#E6D7E1]">
                <span className="text-xs font-semibold text-[#1F1622] flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>
                    Adım 2: Satır {challenge.buggyLineIndex + 1} için doğru onarım yamasını seç
                  </span>
                </span>

                <div className="grid grid-cols-1 gap-2.5">
                  {challenge.fixOptions.map((opt) => {
                    const isPicked = selectedFix === opt.id;
                    const isRight = opt.id === challenge.correctFixId;
                    let cls = 'bg-white border-[#E6D7E1] hover:border-[#9D174D]';
                    if (isPicked && isRight) {
                      cls = 'bg-[#ECFDF5] border-[#047857]';
                    } else if (isPicked && !isRight) {
                      cls = 'bg-[#FDF2F8] border-[#9D174D]';
                    } else if (selectedFix && isRight) {
                      cls = 'bg-[#ECFDF5]/60 border-[#A7F3D0]';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectFix(opt.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1 ${cls}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <code className="font-mono text-xs text-[#1F1622] break-all">
                            <strong className="text-[#9D174D] mr-2">{opt.id}.</strong>
                            {opt.code.trim()}
                          </code>
                          {isPicked &&
                            (isRight ? (
                              <CheckCircle2
                                className="w-4 h-4 text-[#047857] shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="w-4 h-4 text-[#9D174D] shrink-0"
                                aria-hidden="true"
                              />
                            ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* WORKED EXPLANATION & NEXT BUTTON */}
            {selectedFix && (
              <div className="p-5 rounded-xl bg-white border border-[#E6D7E1] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold flex items-center gap-1.5 ${
                      fixCorrect ? 'text-[#047857]' : 'text-[#9D174D]'
                    }`}
                  >
                    {fixCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Hata Başarıyla Onarıldı — Neden Oluştu?</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Doğru Seçenek {challenge.correctFixId} — Mühendislik Açıklaması</span>
                      </>
                    )}
                  </span>
                  {isSolved && (
                    <button
                      type="button"
                      onClick={goToNext}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] cursor-pointer"
                    >
                      <span>Sonraki Hata Vakası</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                  {challenge.explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
