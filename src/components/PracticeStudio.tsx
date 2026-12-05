import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { LANGUAGES, type LanguageId } from '../data/languages';
import {
  checkChallengeAnswer,
  PRACTICE_CHALLENGES,
  type ChallengeCategory,
  type PracticeChallenge,
} from '../data/practice';
import type { PracticeRecord } from '../lib/storage';
import { PracticeCodeRunner } from './PracticeCodeRunner';

interface PracticeStudioProps {
  activeLanguage: LanguageId;
  progress: Record<string, PracticeRecord>;
  onRecordPractice: (
    challenge: PracticeChallenge,
    isCorrect: boolean,
    answer: string
  ) => void;
}

export const PracticeStudio: React.FC<PracticeStudioProps> = ({
  activeLanguage,
  progress,
  onRecordPractice,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | ChallengeCategory>('all');
  const languageChallenges = PRACTICE_CHALLENGES.filter(
    (c) =>
      c.languageId === activeLanguage &&
      (categoryFilter === 'all' || c.category === categoryFilter)
  );

  const [selectedId, setSelectedId] = useState<string>(languageChallenges[0]?.id ?? '');
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  useEffect(() => {
    const first = PRACTICE_CHALLENGES.find(
      (c) =>
        c.languageId === activeLanguage &&
        (categoryFilter === 'all' || c.category === categoryFilter)
    );
    if (first) {
      setSelectedId(first.id);
      setTextAnswer('');
      setSelectedChoice('');
      setFeedback('idle');
      setShowHint(false);
      setShowSolution(false);
    }
  }, [activeLanguage, categoryFilter]);

  const current =
    languageChallenges.find((c) => c.id === selectedId) ?? languageChallenges[0];

  const langAllChallenges = PRACTICE_CHALLENGES.filter((c) => c.languageId === activeLanguage);
  const langCompletedCount = langAllChallenges.filter(
    (c) => progress[c.id]?.completed
  ).length;

  if (!current) return null;

  const handleSelectChallenge = (challenge: PracticeChallenge) => {
    setSelectedId(challenge.id);
    const saved = progress[challenge.id];
    if (challenge.format === 'code-fill') {
      setTextAnswer(saved?.completed ? saved.lastAnswer : '');
      setSelectedChoice('');
    } else {
      setSelectedChoice(saved?.completed ? saved.lastAnswer : '');
      setTextAnswer('');
    }
    setFeedback(saved?.completed ? 'correct' : 'idle');
    setShowHint(false);
    setShowSolution(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = current.format === 'code-fill' ? textAnswer : selectedChoice;
    if (!raw.trim()) return;
    const isCorrect = checkChallengeAnswer(current, raw);
    setFeedback(isCorrect ? 'correct' : 'wrong');
    onRecordPractice(current, isCorrect, raw);
  };

  const handleReset = () => {
    setTextAnswer('');
    setSelectedChoice('');
    setFeedback('idle');
    setShowHint(false);
    setShowSolution(false);
  };

  const langName = LANGUAGES[activeLanguage].name;

  return (
    <section id="pratik" className="py-16 lg:py-20 border-b border-[#E8DCE4] engineering-grid-bg">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              05. Uygulamalı Pratik Stüdyosu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] [text-wrap:balance]">
              {langName} Alıştırmalarıyla Kendini Test Et
            </h2>
            <p className="text-sm text-[#5A4B5E]">
              {langName} ilerlemen:{' '}
              <span className="font-mono font-semibold text-[#1F1622] tabular-nums">
                {langCompletedCount} / {langAllChallenges.length}
              </span>{' '}
              alıştırma tamamlandı.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Alıştırma kategorisi"
            className="flex items-center gap-1 p-1 bg-white border border-[#E8DCE4] rounded-lg w-fit"
          >
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'Tür Dönüşümü', label: 'Tür Dönüşümü' },
                { id: 'Algoritma', label: 'Algoritma' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={categoryFilter === tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  categoryFilter === tab.id
                    ? 'bg-[#9D174D] text-white'
                    : 'text-[#5A4B5E] hover:text-[#1F1622]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Practice Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Challenge List */}
          <div className="lg:col-span-4 bg-white border border-[#E8DCE4] rounded-2xl overflow-hidden divide-y divide-[#EFE6EC]">
            {languageChallenges.map((ch, idx) => {
              const isSelected = ch.id === current.id;
              const isDone = Boolean(progress[ch.id]?.completed);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChallenge(ch)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected ? 'bg-[#FDF2F8]' : 'hover:bg-[#FAF7F9]'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <p
                      className={`text-sm font-semibold leading-snug ${
                        isSelected ? 'text-[#9D174D]' : 'text-[#1F1622]'
                      }`}
                    >
                      {idx + 1}. {ch.title}
                    </p>
                    <p className="text-xs text-[#6B5A70]">
                      {ch.category} · {ch.difficulty} ·{' '}
                      {ch.format === 'code-fill' ? 'Kod Tamamlama' : 'Çıktı Analizi'}
                    </p>
                  </div>
                  {isDone && (
                    <span
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#047857] shrink-0 mt-0.5"
                      title="Tamamlandı"
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Challenge Editor & Evaluator */}
          <div className="lg:col-span-8 bg-white border border-[#E8DCE4] rounded-2xl p-6 lg:p-8 space-y-6 shadow-[0_1px_6px_rgba(31,22,34,0.04)]">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5A70]">
                <span>
                  {langName} · {current.category} · {current.difficulty}
                </span>
                {progress[current.id]?.completed && (
                  <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tamamlandı</span>
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
                {current.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#4A3D4F] leading-relaxed">
                {current.prompt}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {current.format === 'code-fill' ? (
                <div className="rounded-xl bg-[#1F1622] p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#C8B7C9]">
                    <span className="font-mono">{langName} Kod Alanı</span>
                    <span>Eksik ifadeyi tamamla</span>
                  </div>
                  <div className="font-mono text-sm leading-7 text-[#F8F4F7] overflow-x-auto">
                    <span className="whitespace-pre-wrap">{current.codeBefore}</span>
                    <input
                      type="text"
                      value={textAnswer}
                      onChange={(e) => {
                        setTextAnswer(e.target.value);
                        if (feedback !== 'idle') setFeedback('idle');
                      }}
                      placeholder={current.placeholder}
                      aria-label="Kod tamamlama yanıtı"
                      autoComplete="off"
                      spellCheck={false}
                      className="inline-block min-w-[210px] max-w-full px-3 py-1 my-1 font-mono text-sm text-white bg-[#35263A] border border-[#C0849D] rounded-md placeholder:text-[#9A849E] focus:outline-none focus:border-[#F472B6] focus:ring-2 focus:ring-[#F472B6]/25"
                    />
                    {current.codeAfter && (
                      <span className="whitespace-pre-wrap">{current.codeAfter}</span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <pre className="rounded-xl bg-[#1F1622] p-5 font-mono text-sm leading-6 text-[#F8F4F7] overflow-x-auto">
                    <code>{current.codeBefore}</code>
                  </pre>

                  <fieldset className="space-y-2.5">
                    <legend className="sr-only">Seçenekler</legend>
                    {current.choices?.map((choice) => {
                      const isPicked = selectedChoice === choice.id;
                      return (
                        <label
                          key={choice.id}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                            isPicked
                              ? 'border-[#9D174D] bg-[#FDF2F8]'
                              : 'border-[#E8DCE4] bg-[#FAF7F9] hover:border-[#C0849D]'
                          }`}
                        >
                          <input
                            type="radio"
                            name={current.id}
                            value={choice.id}
                            checked={isPicked}
                            onChange={() => {
                              setSelectedChoice(choice.id);
                              if (feedback !== 'idle') setFeedback('idle');
                            }}
                            className="accent-[#9D174D] w-4 h-4 shrink-0"
                          />
                          <span className="text-sm text-[#1F1622]">{choice.label}</span>
                        </label>
                      );
                    })}
                  </fieldset>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Kontrol Et
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#4A3D4F] bg-[#FAF7F9] border border-[#DDD0D9] rounded-lg hover:border-[#9D174D] hover:text-[#1F1622] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <HelpCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{showHint ? 'İpucunu Gizle' : 'İpucu'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSolution((prev) => !prev)}
                    className="px-4 py-2.5 text-sm font-medium text-[#5A4B5E] hover:text-[#1F1622] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {showSolution ? 'Çözümü Gizle' : 'Çözümü Gör'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5A70] hover:text-[#1F1622] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Temizle</span>
                </button>
              </div>
            </form>

            {/* Feedback Banner */}
            {feedback !== 'idle' && (
              <div
                role="status"
                className={`p-4 rounded-xl border space-y-1.5 ${
                  feedback === 'correct'
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  {feedback === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Doğru yanıt! İlerlemen kaydedildi.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Henüz tam eşleşmedi. İpucuna göz atıp tekrar deneyebilirsin.</span>
                    </>
                  )}
                </div>
                {feedback === 'correct' && (
                  <p className="text-xs leading-relaxed text-[#064E3B]">
                    {current.explanation}
                  </p>
                )}
              </div>
            )}

            {/* Hint */}
            {showHint && (
              <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E8DCE4] space-y-1">
                <p className="text-xs font-semibold text-[#9D174D]">İpucu</p>
                <p className="text-sm text-[#4A3D4F]">{current.hint}</p>
              </div>
            )}

            {/* Solution */}
            {showSolution && (
              <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E8DCE4] space-y-2">
                <p className="text-xs font-semibold text-[#1F1622]">Örnek Çözüm</p>
                <pre className="p-3 rounded-lg bg-[#1F1622] text-[#F8F4F7] font-mono text-xs overflow-x-auto">
                  <code>{current.solutionCode}</code>
                </pre>
                <p className="text-xs text-[#4A3D4F] leading-relaxed">{current.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Browser Code Execution Window (Monaco Editor) */}
        <PracticeCodeRunner activeLanguage={activeLanguage} activeChallenge={current} />
      </div>
    </section>
  );
};
