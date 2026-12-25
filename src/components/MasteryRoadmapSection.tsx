import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import { LESSON_CHAPTERS } from '../data/lessons';
import { PRACTICE_CHALLENGES } from '../data/practice';
import {
  ROADMAP_MILESTONES,
  ROADMAP_PHASES,
  SUPABASE_SCHEMA_PREVIEW,
} from '../data/roadmap';
import type { PracticeRecord } from '../lib/storage';

interface MasteryRoadmapSectionProps {
  activeLanguage: LanguageId;
  readChapters: string[];
  progress: Record<string, PracticeRecord>;
  completedMilestones: string[];
  onToggleMilestone: (milestoneId: string) => void;
  onNavigateTarget: (languageId: LanguageId, sectionId: string) => void;
}

type StudioTab = 'matrix' | 'roadmap' | 'focus';

const FOCUS_PRESETS = [
  { id: 'deep', label: 'Derin Çalışma (25 dk)', seconds: 25 * 60 },
  { id: 'sprint', label: 'Hızlı Tekrar (15 dk)', seconds: 15 * 60 },
  { id: 'break', label: 'Kısa Mola (5 dk)', seconds: 5 * 60 },
] as const;

export const MasteryRoadmapSection: React.FC<MasteryRoadmapSectionProps> = ({
  activeLanguage,
  readChapters,
  progress,
  completedMilestones,
  onToggleMilestone,
  onNavigateTarget,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('matrix');
  const [presetId, setPresetId] = useState<(typeof FOCUS_PRESETS)[number]['id']>('deep');
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [copiedSql, setCopiedSql] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const readSet = new Set(readChapters);
  const milestoneSet = new Set(completedMilestones);

  const totalLessons = LESSON_CHAPTERS.length;
  const totalPractices = PRACTICE_CHALLENGES.length;
  const totalSolved = Object.values(progress).filter((r) => r.completed).length;
  const totalRead = LESSON_CHAPTERS.filter((c) => readSet.has(c.id)).length;
  const overallPercent = Math.round(
    ((totalRead + totalSolved) / Math.max(1, totalLessons + totalPractices)) * 100
  );

  const formatClock = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectPreset = (id: (typeof FOCUS_PRESETS)[number]['id']) => {
    const found = FOCUS_PRESETS.find((p) => p.id === id) ?? FOCUS_PRESETS[0];
    setPresetId(found.id);
    setSecondsLeft(found.seconds);
    setTimerRunning(false);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SCHEMA_PREVIEW);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      setCopiedSql(false);
    }
  };

  return (
    <section id="gelisim" className="py-16 lg:py-20 border-b border-[#E8DCE4] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              Mühendislik Gelişim Planı ve Ustalık Stüdyosu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] [text-wrap:balance]">
              8 Dilde ve Full Stack Yolunda Gelişimini Ölç
            </h2>
            <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
              Her dildeki konu okuma ve pratik ilerlemeni tek bakışta takip et, 4 aşamalı Full Stack
              ve güvenlik odaklı yol haritasını adım adım tamamlayıp odak zamanlayıcısıyla çalış.
            </p>
          </div>

          <div className="flex flex-col lg:items-end gap-3">
            <p className="text-xs font-mono text-[#6B5A70] tabular-nums">
              Genel Ustalık: <span className="font-semibold text-[#9D174D]">%{overallPercent}</span> ·{' '}
              {totalRead}/{totalLessons} Bölüm · {totalSolved}/{totalPractices} Pratik
            </p>

            <div
              role="tablist"
              aria-label="Gelişim stüdyosu sekmeleri"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F3ECF1] rounded-lg w-fit"
            >
              {(
                [
                  { id: 'matrix', label: '8 Dil Ustalık Matrisi' },
                  { id: 'roadmap', label: '4 Aşamalı Yol Haritası' },
                  { id: 'focus', label: 'Odak Zamanlayıcısı & Şema' },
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

        {/* TAB 1: 9-Language Mastery Matrix */}
        {activeTab === 'matrix' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LANGUAGE_ORDER.map((langId) => {
              const lang = LANGUAGES[langId];
              const langLessons = LESSON_CHAPTERS.filter((c) => c.languageId === langId);
              const langPractices = PRACTICE_CHALLENGES.filter((p) => p.languageId === langId);
              const readCount = langLessons.filter((c) => readSet.has(c.id)).length;
              const solvedCount = langPractices.filter((p) => progress[p.id]?.completed).length;
              const pct = Math.round(
                ((readCount + solvedCount) / Math.max(1, langLessons.length + langPractices.length)) *
                  100
              );
              const isSelected = langId === activeLanguage;
              const nextTarget =
                readCount < langLessons.length ? 'konu-anlatimi' : 'pratik';

              return (
                <div
                  key={langId}
                  className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-colors ${
                    isSelected
                      ? 'bg-[#FDF2F8]/70 border-[#9D174D]'
                      : 'bg-[#FAF7F9] border-[#E8DCE4]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#1F1622]">
                          {lang.name}
                        </h3>
                        <p className="text-xs text-[#6B5A70]">{lang.typingSystem}</p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#9D174D] tabular-nums">
                        %{pct}
                      </span>
                    </div>

                    <div
                      className="w-full h-1.5 rounded-full bg-[#EAE0E7] overflow-hidden"
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${lang.name} ilerleme yüzdesi`}
                    >
                      <div
                        className="h-full bg-[#9D174D] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[#5A4B5E] tabular-nums pt-1">
                      <span>
                        Konu: {readCount}/{langLessons.length}
                      </span>
                      <span>
                        Pratik: {solvedCount}/{langPractices.length}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E8DCE4] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#6B5A70] truncate">
                      {lang.engineeringFocus}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateTarget(langId, nextTarget)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9D174D] hover:text-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{readCount < langLessons.length ? 'Derse Geç' : 'Pratiğe Geç'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: 4-Phase Engineering Roadmap */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 rounded-xl bg-[#FAF7F9] border border-[#E8DCE4]">
              <p className="text-sm text-[#4A3D4F]">
                Tamamlanan mühendislik hedeflerini işaretlediğinde ilerlemen otomatik olarak
                kaydedilir.
              </p>
              <span className="font-mono text-xs font-semibold text-[#9D174D] tabular-nums">
                {completedMilestones.length} / {ROADMAP_MILESTONES.length} Hedef Tamamlandı
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ROADMAP_PHASES.map((phase) => {
                const items = ROADMAP_MILESTONES.filter((m) => m.phase === phase.phase);
                const doneInPhase = items.filter((m) => milestoneSet.has(m.id)).length;
                return (
                  <div
                    key={phase.phase}
                    className="rounded-2xl border border-[#E8DCE4] bg-white overflow-hidden flex flex-col"
                  >
                    <div className="p-5 bg-[#FAF7F9] border-b border-[#E8DCE4] space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#9D174D]">{phase.subtitle}</span>
                        <span className="font-mono text-[#6B5A70] tabular-nums">
                          {doneInPhase} / {items.length}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-[#5A4B5E] leading-relaxed">{phase.goal}</p>
                    </div>

                    <div className="divide-y divide-[#EFE6EC] flex-1">
                      {items.map((item) => {
                        const isDone = milestoneSet.has(item.id);
                        return (
                          <div
                            key={item.id}
                            className="p-4 flex items-start justify-between gap-3 hover:bg-[#FAF7F9]/60 transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() => onToggleMilestone(item.id)}
                              className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                            >
                              {isDone ? (
                                <CheckCircle2
                                  className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Circle
                                  className="w-4 h-4 text-[#B7A6B8] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <div className="space-y-1 min-w-0">
                                <p
                                  className={`text-sm font-semibold leading-snug ${
                                    isDone ? 'line-through text-[#7A6B7D]' : 'text-[#1F1622]'
                                  }`}
                                >
                                  {item.title}
                                </p>
                                <p className="text-xs text-[#5A4B5E] leading-relaxed">
                                  {item.description}
                                </p>
                                <p className="text-[11px] font-mono text-[#7B4B64] tabular-nums">
                                  {LANGUAGES[item.targetLanguage].name} · ~{item.estimatedMinutes} dk
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onNavigateTarget(item.targetLanguage, item.targetSection)
                              }
                              className="px-2.5 py-1.5 text-xs font-medium text-[#9D174D] border border-[#E8DCE4] rounded-lg hover:border-[#9D174D] hover:bg-[#FDF2F8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            >
                              Çalış
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: Focus Timer & Supabase Schema Reference */}
        {activeTab === 'focus' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Focus Timer */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-[#E8DCE4] bg-[#FAF7F9] space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#9D174D]">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>Mühendis Odak Zamanlayıcısı</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                  Kesintisiz Çalışma Oturumu
                </h3>
                <p className="text-xs text-[#5A4B5E] leading-relaxed">
                  Bir konu bölümü okuyup hemen ardından 2 pratik alıştırma çözmek için 25 dakikalık
                  odak bloğu başlat.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FOCUS_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      presetId === preset.id
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-white text-[#4A3D4F] border-[#DDD0D9] hover:border-[#9D174D]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="py-6 px-4 rounded-xl bg-white border border-[#E8DCE4] text-center space-y-2">
                <p
                  aria-live="polite"
                  className="font-mono text-5xl font-semibold tracking-tight text-[#1F1622] tabular-nums"
                >
                  {formatClock(secondsLeft)}
                </p>
                <p className="text-xs text-[#6B5A70]">
                  {secondsLeft === 0
                    ? 'Oturum tamamlandı! Kısa bir mola verip notlarını gözden geçir.'
                    : timerRunning
                      ? 'Odak oturumu sürüyor'
                      : 'Başlatmaya hazır'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (secondsLeft === 0) {
                      const currentPreset =
                        FOCUS_PRESETS.find((p) => p.id === presetId) ?? FOCUS_PRESETS[0];
                      setSecondsLeft(currentPreset.seconds);
                    }
                    setTimerRunning((r) => !r);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      <span>Duraklat</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      <span>Oturumu Başlat</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPreset(presetId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#4A3D4F] bg-white border border-[#DDD0D9] rounded-lg hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sıfırla</span>
                </button>
              </div>
            </div>

            {/* Supabase Full Integration SQL Schema Reference */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-[#E8DCE4] bg-white space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#9D174D]">
                    Supabase Tam Veritabanı Şeması
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                    4 Tablolu Kalıcı Eşitleme Kurulumu
                  </h3>
                  <p className="text-xs text-[#5A4B5E] leading-relaxed max-w-xl">
                    Pratik kayıtları, çalışma notları, okunan konu bölümleri ve yol haritası
                    hedefleri aynı şemada saklanır. Aşağıdaki SQL kodunu Supabase Dashboard &gt; SQL
                    Editor bölümünde bir kez çalıştırman yeterlidir.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopySql()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1F1622] bg-[#FAF7F9] border border-[#DDD0D9] rounded-lg hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedSql ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>SQL Şemasını Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-[#1F1622] text-[#F8F4F7] font-mono text-xs leading-6 overflow-x-auto max-h-[300px] overflow-y-auto">
                <code>{SUPABASE_SCHEMA_PREVIEW}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
