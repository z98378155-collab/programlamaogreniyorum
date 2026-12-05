import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Copy,
  Cpu,
  HelpCircle,
  Scale,
  ShieldCheck,
  Terminal,
  Wrench,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { CYBER_SECURITY_MODULES, type CyberModule } from '../data/cyberSecurity';
import { CYBER_LAW_DEFENSE_MODULES } from '../data/cyberLawAndDefense';
import { MEB_CYBER_11_MODULES } from '../data/mebCyber11';

type CyberTrackId = 'meb11' | 'law-defense' | 'foundations';

const CYBER_TRACKS: {
  id: CyberTrackId;
  label: string;
  subtitle: string;
  modules: CyberModule[];
}[] = [
  {
    id: 'meb11',
    label: 'Temel Siber Güvenlik Eğitimi',
    subtitle: 'Siber Güvenlik Temelleri · 10 Öğrenme Birimi',
    modules: MEB_CYBER_11_MODULES,
  },
  {
    id: 'law-defense',
    label: 'Hukuk, Savunma & FinTech',
    subtitle: '7545/NIS2 Hukuku, Savunma Stratejisi & FinTech · 9 Modül',
    modules: CYBER_LAW_DEFENSE_MODULES,
  },
  {
    id: 'foundations',
    label: 'Temel Altyapı & Yol Haritası',
    subtitle: 'CIA, Ağ, Linux, Araçlar & Kariyer · 8 Modül',
    modules: CYBER_SECURITY_MODULES,
  },
];

const ALL_CYBER_MODULES: CyberModule[] = CYBER_TRACKS.flatMap((t) => t.modules);

const CYBER_READ_STORAGE_KEY = 'kodatolyesi_cyber_read_v1';

function loadReadModules(): string[] {
  try {
    const raw = window.localStorage.getItem(CYBER_READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface CyberSecuritySectionProps {
  requestedModuleId?: string | null;
  completedIds?: string[];
  onChangeCompletedIds?: (nextIds: string[]) => void;
}

export const CyberSecuritySection: React.FC<CyberSecuritySectionProps> = ({
  requestedModuleId,
  completedIds: controlledCompletedIds,
  onChangeCompletedIds,
}) => {
  const [activeTrackId, setActiveTrackId] = useState<CyberTrackId>('meb11');
  const [activeId, setActiveId] = useState<string>(MEB_CYBER_11_MODULES[0].id);
  const [localCompletedIds, setLocalCompletedIds] = useState<string[]>(() => loadReadModules());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const completedIds = controlledCompletedIds ?? localCompletedIds;

  const updateCompletedIds = (updater: (prev: string[]) => string[]) => {
    const next = updater(completedIds);
    if (onChangeCompletedIds) {
      onChangeCompletedIds(next);
    } else {
      setLocalCompletedIds(next);
    }
  };

  useEffect(() => {
    if (!requestedModuleId) return;
    const matchedTrack = CYBER_TRACKS.find((t) =>
      t.modules.some((m) => m.id === requestedModuleId)
    );
    if (matchedTrack) {
      setActiveTrackId(matchedTrack.id);
      setActiveId(requestedModuleId);
    }
  }, [requestedModuleId]);

  useEffect(() => {
    if (onChangeCompletedIds) return;
    try {
      window.localStorage.setItem(CYBER_READ_STORAGE_KEY, JSON.stringify(localCompletedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [localCompletedIds, onChangeCompletedIds]);

  const activeTrack =
    CYBER_TRACKS.find((t) => t.id === activeTrackId) ?? CYBER_TRACKS[0];
  const currentModules = activeTrack.modules;

  const activeModule: CyberModule =
    currentModules.find((m) => m.id === activeId) ?? currentModules[0];

  const activeIndex = currentModules.findIndex((m) => m.id === activeModule.id);
  const isCompleted = completedIds.includes(activeModule.id);

  useEffect(() => {
    setSelectedOption(null);
    setCopied(false);
  }, [activeModule.id]);

  const handleSelectTrack = (trackId: CyberTrackId) => {
    setActiveTrackId(trackId);
    const nextTrack = CYBER_TRACKS.find((t) => t.id === trackId);
    if (nextTrack && nextTrack.modules.length > 0) {
      setActiveId(nextTrack.modules[0].id);
    }
  };

  const toggleCompleted = () => {
    updateCompletedIds((prev) => {
      const exists = prev.includes(activeModule.id);
      const next = exists
        ? prev.filter((id) => id !== activeModule.id)
        : [...prev, activeModule.id];
      if (!exists) {
        toast.success(`"${activeModule.shortTitle}" tamamlandı olarak işaretlendi`);
      }
      return next;
    });
  };

  const handleCopyTerminal = async () => {
    try {
      await navigator.clipboard.writeText(activeModule.terminalLines.join('\n'));
      setCopied(true);
      toast.success('Komut / kontrol listesi kopyalandı');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast('Kopyalama yapılamadı');
    }
  };

  const handleAnswerQuiz = (idx: number) => {
    setSelectedOption(idx);
    if (idx === activeModule.quiz.correctIndex) {
      if (!completedIds.includes(activeModule.id)) {
        updateCompletedIds((prev) => [...prev, activeModule.id]);
      }
      toast.success('Doğru cevap! Modül tamamlandı olarak işaretlendi.');
    }
  };

  const goToNextModule = () => {
    if (activeIndex >= 0 && activeIndex < currentModules.length - 1) {
      setActiveId(currentModules[activeIndex + 1].id);
      const el = document.getElementById('siber-guvenlik');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const trackCompletedCount = currentModules.filter((m) =>
    completedIds.includes(m.id)
  ).length;
  const totalCompletedCount = ALL_CYBER_MODULES.filter((m) =>
    completedIds.includes(m.id)
  ).length;
  const progressPct = Math.round(
    (trackCompletedCount / currentModules.length) * 100
  );

  return (
    <section
      id="siber-guvenlik"
      className="py-16 lg:py-24 border-b border-[#E8DCE4] bg-[#FAF7F9] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Calm, Airy Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9D174D] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Siber Güvenlik Akademisi · {ALL_CYBER_MODULES.length} Yazılı Modül · 3 Program</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] leading-[1.15]">
              Siber Güvenlik Altyapı Akademisi
            </h2>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              Siber güvenlik temelleri (10 öğrenme birimi), Türk/AB siber güvenlik hukuku,
              kurumsal savunma stratejileri, FinTech güvenliği ve sıfırdan teknik altyapıyı tek
              düzenli çalışma alanında adım adım öğren.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E6D7E1] flex items-center gap-4 shrink-0">
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6B5A70] block">Bu Programda</span>
              <span className="font-display text-2xl font-semibold text-[#9D174D] tabular-nums">
                {trackCompletedCount} / {currentModules.length}
              </span>
            </div>
            <div className="h-8 w-px bg-[#E6D7E1]" aria-hidden="true" />
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6B5A70] block">
                Toplam ({totalCompletedCount}/{ALL_CYBER_MODULES.length})
              </span>
              <span className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                %{progressPct}
              </span>
            </div>
          </div>
        </div>

        {/* Clean 3-Track Curriculum Switcher */}
        <div
          role="tablist"
          aria-label="Siber güvenlik eğitim programları"
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {CYBER_TRACKS.map((track) => {
            const isActive = track.id === activeTrackId;
            const TrackIcon =
              track.id === 'meb11'
                ? BookOpen
                : track.id === 'law-defense'
                ? Scale
                : ShieldCheck;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTrack(track.id)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isActive
                    ? 'bg-[#9D174D] text-white border-[#9D174D] shadow-[0_8px_22px_rgba(157,23,77,0.16)]'
                    : 'bg-white text-[#1F1622] border-[#E6D7E1] hover:border-[#9D174D]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-[#FDF2F8] text-[#9D174D] border border-[#FBCFE8]'
                  }`}
                >
                  <TrackIcon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <span className="text-sm font-semibold block leading-snug">{track.label}</span>
                  <span
                    className={`text-[11px] block leading-snug ${
                      isActive ? 'text-[#FBCFE8]' : 'text-[#6B5A70]'
                    }`}
                  >
                    {track.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Ergonomic 2-Column Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Module Index */}
          <nav
            aria-label="Siber güvenlik modülleri"
            className="lg:col-span-4 lg:sticky lg:top-20 space-y-2 max-h-[760px] overflow-y-auto pr-1"
          >
            {currentModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#FDF2F8] border-[#9D174D] shadow-[0_4px_16px_rgba(157,23,77,0.06)]'
                      : 'bg-white border-[#E6D7E1] hover:border-[#9D174D]/50'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold mt-0.5 shrink-0 tabular-nums ${
                        active ? 'text-[#9D174D]' : 'text-[#6B5A70]'
                      }`}
                    >
                      {String(mod.number).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`text-sm font-medium block leading-snug ${
                          active ? 'text-[#881337] font-semibold' : 'text-[#1F1622]'
                        }`}
                      >
                        {mod.shortTitle}
                      </span>
                      <span className="text-[11px] text-[#6B5A70] block mt-0.5">
                        {mod.focusTag}
                      </span>
                    </div>
                  </div>

                  {done && (
                    <CheckCircle2
                      className="w-4 h-4 text-[#047857] shrink-0"
                      aria-label="Tamamlandı"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Spacious Lesson Canvas */}
          <article className="lg:col-span-8 rounded-2xl bg-white border border-[#E6D7E1] p-6 sm:p-8 space-y-7">
            {/* Module Title & Completion Button */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EFE5EC]">
              <div className="space-y-1.5 max-w-xl">
                <span className="font-mono text-xs text-[#9D174D]">
                  Modül {String(activeModule.number).padStart(2, '0')} · {activeModule.focusTag}
                </span>
                <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#1F1622] leading-snug">
                  {activeModule.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={toggleCompleted}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  isCompleted
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                    : 'bg-[#FAF7F9] border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isCompleted ? 'Tamamlandı' : 'Tamamlandı İşaretle'}</span>
              </button>
            </div>

            {/* 2 Calm Core Pillars: Ne İşe Yarar? & Sistem Nasıl Çalışır? */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2">
                <span className="text-xs font-semibold text-[#9D174D] inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ne İşe Yarar?</span>
                </span>
                <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                  {activeModule.whatItDoes}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-[#FDF2F8]/70 border border-[#FBCFE8] space-y-2">
                <span className="text-xs font-semibold text-[#881337] inline-flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sistem Nasıl Çalışır / Kullanılır?</span>
                </span>
                <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                  {activeModule.howSystemWorks}
                </p>
              </div>
            </div>

            {/* Structured Concept Explanations */}
            <div className="space-y-5">
              {activeModule.concepts.map((concept, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="text-base font-semibold text-[#1F1622] leading-snug">
                    {concept.heading}
                  </h4>
                  <p className="text-sm text-[#45384B] leading-relaxed">{concept.body}</p>
                  {concept.example && (
                    <p className="text-xs sm:text-[13px] text-[#5A4B5E] bg-[#FAF7F9] border border-[#EFE5EC] rounded-xl px-4 py-3 leading-relaxed">
                      {concept.example}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Optional Defensive Tools Reference Grid (Module 06) */}
            {activeModule.tools && activeModule.tools.length > 0 && (
              <div className="space-y-3 pt-1">
                <span className="text-xs font-semibold text-[#1F1622] inline-flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>Temel Güvenlik Araçları: Ne İşe Yarar ve Nasıl Kullanılır?</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeModule.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2"
                    >
                      <h5 className="font-mono text-xs font-semibold text-[#9D174D]">
                        {tool.name}
                      </h5>
                      <p className="text-xs text-[#2D2231] leading-relaxed">
                        <strong className="text-[#1F1622]">Ne işe yarar:</strong> {tool.purpose}
                      </p>
                      <p className="text-xs text-[#5A4B5E] leading-relaxed">
                        <strong className="text-[#1F1622]">Nasıl kullanılır:</strong> {tool.howUsed}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clean Terminal / System Flow Block */}
            <div className="rounded-xl bg-[#1F1622] overflow-hidden border border-[#2D2231]">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#D8C9DC] inline-flex items-center gap-1.5 truncate">
                  <Terminal className="w-3.5 h-3.5 text-[#F472B6] shrink-0" aria-hidden="true" />
                  <span className="truncate">{activeModule.terminalTitle}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyTerminal}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono text-[#E7DCEB] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-300" aria-hidden="true" />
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
              <pre className="p-4 overflow-x-auto font-mono text-xs sm:text-[13px] leading-6 text-[#F5EDF7]">
                {activeModule.terminalLines.map((line, i) => {
                  const isComment = line.trimStart().startsWith('#');
                  return (
                    <div
                      key={i}
                      className={isComment ? 'text-[#B89EC0]' : 'text-[#F8F3FA]'}
                    >
                      {line || ' '}
                    </div>
                  );
                })}
              </pre>
            </div>

            {/* Concise Key Takeaways */}
            <div className="p-5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9D174D]">
                Aklında Kalması Gereken 3 Temel İlke
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#2D2231]">
                {activeModule.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono text-[11px] font-semibold text-[#9D174D] mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gentle Interactive Self-Check Quiz */}
            <div className="pt-5 border-t border-[#EFE5EC] space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#9D174D] inline-flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bölüm Kontrolü (Kendini Test Et)</span>
                </span>
                <p className="text-sm font-medium text-[#1F1622] leading-relaxed">
                  {activeModule.quiz.question}
                </p>
              </div>

              <div className="space-y-2">
                {activeModule.quiz.options.map((opt, idx) => {
                  const picked = selectedOption === idx;
                  const isRight = idx === activeModule.quiz.correctIndex;
                  let btnCls =
                    'bg-[#FAF7F9] border-[#E6D7E1] text-[#231926] hover:border-[#9D174D] hover:bg-white';
                  if (picked && isRight) {
                    btnCls = 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]';
                  } else if (picked && !isRight) {
                    btnCls = 'bg-[#FDF2F8] border-[#9D174D] text-[#881337]';
                  } else if (selectedOption !== null && isRight) {
                    btnCls = 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#064E3B]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAnswerQuiz(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${btnCls}`}
                    >
                      <span className="leading-relaxed">
                        <strong className="font-mono text-[#9D174D] mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </strong>
                        {opt}
                      </span>
                      {picked &&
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
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                    <strong className="text-[#1F1622]">Açıklama: </strong>
                    {activeModule.quiz.explanation}
                  </p>
                  {activeIndex < currentModules.length - 1 && (
                    <button
                      type="button"
                      onClick={goToNextModule}
                      className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Sonraki Modül</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
