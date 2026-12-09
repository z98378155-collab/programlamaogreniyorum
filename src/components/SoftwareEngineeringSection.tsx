import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FlaskConical,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  SE_CHAPTERS,
  SE_TOTAL_QUESTIONS,
  type SEChapter,
  type SEQuestion,
} from '../data/softwareEngineering';
import { SEInteractiveLab } from './SEInteractiveLab';
import { RichProse } from './RichProse';
import { SmartCodeBlock } from './SmartCodeBlock';

const SE_READ_KEY = 'kodatolyesi_se_read_chapters';
const SE_QUIZ_KEY = 'kodatolyesi_se_quiz_results';

interface QuizAnswerRecord {
  answer: string;
  isCorrect: boolean;
}

type ChapterViewTab = 'study' | 'lab' | 'quiz';

interface SoftwareEngineeringSectionProps {
  requestedChapterId?: string | null;
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/\s+/g, ' ')
    .replace(/[–−]/g, '-')
    .replace(/^%/, '');
}

export const SoftwareEngineeringSection: React.FC<SoftwareEngineeringSectionProps> = ({
  requestedChapterId,
}) => {
  const [activeChapterId, setActiveChapterId] = useState<string>(SE_CHAPTERS[0].id);
  const [activeTab, setActiveTab] = useState<ChapterViewTab>('study');
  const [readIds, setReadIds] = useState<string[]>(() => loadJson<string[]>(SE_READ_KEY, []));
  const [quizResults, setQuizResults] = useState<Record<string, QuizAnswerRecord>>(() =>
    loadJson<Record<string, QuizAnswerRecord>>(SE_QUIZ_KEY, {})
  );
  const [inputDrafts, setInputDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    if (requestedChapterId && SE_CHAPTERS.some((c) => c.id === requestedChapterId)) {
      setActiveChapterId(requestedChapterId);
      setActiveTab('study');
    }
  }, [requestedChapterId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SE_READ_KEY, JSON.stringify(readIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SE_QUIZ_KEY, JSON.stringify(quizResults));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizResults]);

  const activeIndex = Math.max(
    0,
    SE_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const chapter: SEChapter = SE_CHAPTERS[activeIndex] ?? SE_CHAPTERS[0];

  const isRead = readIds.includes(chapter.id);
  const chapterSolvedCount = chapter.questions.filter(
    (q) => quizResults[q.id]?.isCorrect
  ).length;
  const totalCorrectAll = Object.values(quizResults).filter((r) => r.isCorrect).length;

  const toggleRead = () => {
    setReadIds((prev) => {
      const exists = prev.includes(chapter.id);
      if (!exists) {
        toast.success(`Bölüm ${chapter.number}: "${chapter.title}" tamamlandı`);
        return [...prev, chapter.id];
      }
      return prev.filter((id) => id !== chapter.id);
    });
  };

  const handleMcqSelect = (q: Extract<SEQuestion, { type: 'mcq' }>, key: 'A' | 'B' | 'C' | 'D') => {
    const isCorrect = key === q.correctKey;
    setQuizResults((prev) => ({
      ...prev,
      [q.id]: { answer: key, isCorrect },
    }));
    if (isCorrect) {
      toast.success(`Soru ${q.number} doğru!`);
    }
  };

  const handleInputSubmit = (q: Extract<SEQuestion, { type: 'input' }>) => {
    const raw = inputDrafts[q.id] ?? '';
    if (!raw.trim()) return;
    const norm = normalizeAnswer(raw);
    const isCorrect = q.acceptedAnswers.some((acc) => normalizeAnswer(acc) === norm);
    setQuizResults((prev) => ({
      ...prev,
      [q.id]: { answer: raw.trim(), isCorrect },
    }));
    if (isCorrect) {
      toast.success(`Soru ${q.number} doğru!`);
    }
  };

  const resetChapterQuiz = () => {
    setQuizResults((prev) => {
      const next = { ...prev };
      for (const q of chapter.questions) {
        delete next[q.id];
      }
      return next;
    });
    setInputDrafts((prev) => {
      const next = { ...prev };
      for (const q of chapter.questions) {
        delete next[q.id];
      }
      return next;
    });
    toast(`Bölüm ${chapter.number} alıştırmaları sıfırlandı`);
  };

  return (
    <section
      id="yazilim-muhendisligi"
      className="py-12 lg:py-16 border-b border-[#EFE7EC] bg-[#FCF9FB] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Header + Global SE Progress */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-medium text-[#9D174D] block">
              Mimari & Süreçler · {SE_CHAPTERS.length} Bölüm · {SE_TOTAL_QUESTIONS} Alıştırma
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F1622] leading-[1.15]">
              Yazılım Mimarisi & Süreç Yönetimi
            </h2>
            <p className="text-sm sm:text-base text-[#5E5262] leading-relaxed">
              Çevik süreçlerden UML modellemeye, SOLID ve mimari tasarım desenlerinden test, Git ve
              kalite standartlarına kadar kurumsal yazılım geliştirme disiplinini uygulamalı
              örneklerle öğren.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 px-5 py-3.5 rounded-xl bg-white border border-[#EFE7EC] shrink-0">
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6E6073] block">Okunan Bölüm</span>
              <span className="font-display text-xl font-semibold text-[#1F1622] tabular-nums">
                {readIds.length} / {SE_CHAPTERS.length}
              </span>
            </div>
            <div className="h-7 w-px bg-[#EFE7EC]" aria-hidden="true" />
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6E6073] block">Çözülen Soru</span>
              <span className="font-display text-xl font-semibold text-[#9D174D] tabular-nums">
                {totalCorrectAll} / {SE_TOTAL_QUESTIONS}
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 13-Chapter Index Sidebar */}
          <aside className="lg:col-span-4 space-y-2 lg:sticky lg:top-20 max-h-[760px] overflow-y-auto pr-1">
            {SE_CHAPTERS.map((ch) => {
              const active = ch.id === chapter.id;
              const chRead = readIds.includes(ch.id);
              const chCorrect = ch.questions.filter((q) => quizResults[q.id]?.isCorrect).length;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setActiveChapterId(ch.id);
                    setActiveTab('study');
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-[#9D174D] shadow-[0_4px_18px_rgba(157,23,77,0.09)]'
                      : 'bg-white/65 border-[#E6D7E1] hover:border-[#9D174D]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums mt-0.5 shrink-0 ${
                          active ? 'text-[#9D174D]' : 'text-[#8E7A93]'
                        }`}
                      >
                        {String(ch.number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`text-sm font-semibold block leading-snug ${
                            active ? 'text-[#881337]' : 'text-[#1F1622]'
                          }`}
                        >
                          {ch.title}
                        </span>
                        <span className="text-[11px] text-[#6B5A70] block mt-0.5 tabular-nums">
                          {ch.topics.length} konu · {chCorrect}/{ch.questions.length} doğru
                        </span>
                      </div>
                    </div>
                    {chRead && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                        aria-label="Tamamlandı"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Chapter Canvas */}
          <div className="lg:col-span-8 rounded-2xl border border-[#E6D7E1] bg-white p-6 sm:p-8 space-y-6 shadow-[0_8px_30px_rgba(35,25,38,0.04)]">
            {/* Chapter Header */}
            <div className="space-y-4 border-b border-[#EFE5EC] pb-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9D174D]">
                    Bölüm {String(chapter.number).padStart(2, '0')} · {chapter.topics.length} Alt
                    Konu
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1622]">
                    {chapter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B5A70]">{chapter.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={toggleRead}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isRead
                      ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                      : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isRead ? 'Bölüm Tamamlandı' : 'Okundu İşaretle'}</span>
                </button>
              </div>

              <p className="text-sm text-[#2D2231] leading-relaxed">
                <RichProse text={chapter.overview} />
              </p>

              {/* 3 Chapter Mode Tabs */}
              <div className="flex flex-wrap items-center gap-2 pt-1" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'study'}
                  onClick={() => setActiveTab('study')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === 'study'
                      ? 'bg-[#9D174D] text-white border-[#9D174D]'
                      : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Konu Anlatımı ({chapter.topics.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'lab'}
                  onClick={() => setActiveTab('lab')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === 'lab'
                      ? 'bg-[#9D174D] text-white border-[#9D174D]'
                      : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                  }`}
                >
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Etkileşimli Laboratuvar</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'quiz'}
                  onClick={() => setActiveTab('quiz')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === 'quiz'
                      ? 'bg-[#9D174D] text-white border-[#9D174D]'
                      : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                  }`}
                >
                  <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="tabular-nums">
                    Alıştırmalar ({chapterSolvedCount}/{chapter.questions.length})
                  </span>
                </button>
              </div>
            </div>

            {/* ================= TAB 1: STUDY NOTES ================= */}
            {activeTab === 'study' && (
              <div className="space-y-8">
                {chapter.topics.map((topic, idx) => (
                  <article key={topic.id} className="space-y-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[11px] text-[#9D174D]">
                        Konu {chapter.number}.{idx + 1}
                      </span>
                      <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#1F1622]">
                        {topic.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-[#881337]">
                        {topic.leadQuestion}
                      </p>
                    </div>

                    <div className="space-y-3 text-sm sm:text-[15px] text-[#2D2231] leading-[1.8]">
                      {topic.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="whitespace-pre-line">
                          <RichProse text={p} />
                        </p>
                      ))}
                    </div>

                    {topic.keyPoints && (
                      <ul className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-1.5 text-xs sm:text-sm text-[#231926]">
                        {topic.keyPoints.map((kp, kIdx) => (
                          <li key={kIdx} className="flex items-start gap-2">
                            <Sparkles
                              className="w-3.5 h-3.5 text-[#9D174D] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>
                              <RichProse text={kp} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {topic.table && (
                      <div className="rounded-xl border border-[#E6D7E1] overflow-hidden">
                        <div className="px-4 py-2.5 bg-[#FAF7F9] border-b border-[#E6D7E1] text-xs font-semibold text-[#1F1622]">
                          {topic.table.caption}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="border-b border-[#EFE5EC] text-[#6B5A70] bg-white">
                                {topic.table.headers.map((h, hi) => (
                                  <th key={hi} className="py-2.5 px-4 font-semibold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EFE5EC]">
                              {topic.table.rows.map((row, ri) => (
                                <tr key={ri} className="hover:bg-[#FAF7F9]/75">
                                  {row.map((cell, ci) => (
                                    <td
                                      key={ci}
                                      className={`py-2.5 px-4 ${
                                        ci === 0 ? 'font-semibold text-[#1F1622]' : 'text-[#2D2231]'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {topic.caseStudy && (
                      <div className="p-5 rounded-xl bg-[#FDF2F8]/75 border border-[#FBCFE8] space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-[#881337]">
                            Gerçek Vaka · {topic.caseStudy.title}
                          </span>
                          <span className="font-mono text-[11px] text-[#9D174D]">
                            {topic.caseStudy.yearOrDate}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                          <RichProse text={topic.caseStudy.summary} />
                        </p>
                        <p className="text-xs font-medium text-[#881337] pt-1 border-t border-[#FBCFE8]/70">
                          Mühendislik Dersi: <RichProse text={topic.caseStudy.engineeringLesson} />
                        </p>
                      </div>
                    )}

                    {topic.codeSnippet && (
                      <SmartCodeBlock
                        code={topic.codeSnippet.code}
                        languageId={topic.codeSnippet.languageId}
                        title={topic.codeSnippet.title}
                        subtitle={topic.codeSnippet.subtitle}
                        expectedOutput={topic.codeSnippet.expectedOutput}
                        defaultShowExplanations={false}
                      />
                    )}
                  </article>
                ))}

                {/* Chapter Summary Box */}
                <div className="p-5 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#9D174D] block">
                    Bölüm {chapter.number} Özeti — Aklında Kalması Gerekenler
                  </span>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#231926]">
                    {chapter.summaryPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="font-mono text-[#9D174D] font-semibold">
                          {idx + 1}.
                        </span>
                        <span>
                          <RichProse text={pt} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('quiz')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bu Bölümün 8 Alıştırmasını Çöz</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB 2: INTERACTIVE LAB ================= */}
            {activeTab === 'lab' && <SEInteractiveLab defaultLab={chapter.labKind} />}

            {/* ================= TAB 3: CHAPTER EXERCISES (8 QUESTIONS) ================= */}
            {activeTab === 'quiz' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold text-[#1F1622] block">
                      Bölüm {chapter.number} Alıştırmaları · Anında Çözüm Kontrolü
                    </span>
                    <span className="text-xs text-[#6B5A70] tabular-nums">
                      Doğru yanıtlanan: {chapterSolvedCount} / {chapter.questions.length} soru
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={resetChapterQuiz}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bölümü Sıfırla</span>
                  </button>
                </div>

                {chapter.questions.map((q) => {
                  const rec = quizResults[q.id];
                  return (
                    <div
                      key={q.id}
                      className="p-5 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/55 space-y-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm sm:text-[15px] font-medium text-[#1F1622] leading-relaxed">
                          <span className="font-mono font-semibold text-[#9D174D] mr-2">
                            S{q.number}.
                          </span>
                          {q.prompt}
                        </p>
                        {rec && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 ${
                              rec.isCorrect
                                ? 'bg-[#ECFDF5] text-[#047857]'
                                : 'bg-[#FDF2F8] text-[#9D174D]'
                            }`}
                          >
                            {rec.isCorrect ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Doğru</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Tekrar Dene</span>
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      {q.codeBlock && (
                        <pre className="p-3.5 rounded-xl bg-[#1F1622] text-[#F8FAFC] font-mono text-xs overflow-x-auto leading-relaxed">
                          <code>{q.codeBlock}</code>
                        </pre>
                      )}

                      {q.type === 'mcq' ? (
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt) => {
                            const selected = rec?.answer === opt.key;
                            const showCorrect = Boolean(rec) && opt.key === q.correctKey;
                            let cls =
                              'bg-white border-[#E6D7E1] text-[#231926] hover:border-[#9D174D]';
                            if (selected && rec?.isCorrect) {
                              cls = 'bg-[#ECFDF5] border-[#047857] text-[#065F46] font-medium';
                            } else if (selected && !rec?.isCorrect) {
                              cls = 'bg-[#FDF2F8] border-[#9D174D] text-[#881337]';
                            } else if (showCorrect) {
                              cls = 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#065F46]';
                            }

                            return (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => handleMcqSelect(q, opt.key)}
                                className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-3 ${cls}`}
                              >
                                <span className="font-mono font-semibold shrink-0">{opt.key}.</span>
                                <span className="leading-relaxed">{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleInputSubmit(q);
                          }}
                          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                        >
                          <input
                            type="text"
                            value={inputDrafts[q.id] ?? rec?.answer ?? ''}
                            onChange={(e) =>
                              setInputDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            placeholder={q.placeholder}
                            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E6D7E1] bg-white font-mono text-sm text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2.5 rounded-xl bg-[#9D174D] text-white text-xs sm:text-sm font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            Yanıtı Kontrol Et
                          </button>
                        </form>
                      )}

                      {rec && (
                        <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-1 text-xs sm:text-sm">
                          <span className="font-semibold text-[#881337] block">
                            Çözüm (Doğru Cevap:{' '}
                            <span className="font-mono">
                              {q.type === 'mcq' ? q.correctKey : q.displayAnswer}
                            </span>
                            )
                          </span>
                          <p className="text-[#2D2231] leading-relaxed">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Prev / Next Chapter Footer */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#EFE5EC]">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => {
                  const prev = SE_CHAPTERS[activeIndex - 1];
                  if (prev) {
                    setActiveChapterId(prev.id);
                    setActiveTab('study');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6D7E1] bg-[#FAF7F9] text-xs font-medium text-[#231926] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Önceki Bölüm</span>
              </button>

              <span className="font-mono text-xs text-[#6B5A70] tabular-nums">
                {activeIndex + 1} / {SE_CHAPTERS.length}
              </span>

              <button
                type="button"
                disabled={activeIndex >= SE_CHAPTERS.length - 1}
                onClick={() => {
                  const next = SE_CHAPTERS[activeIndex + 1];
                  if (next) {
                    setActiveChapterId(next.id);
                    setActiveTab('study');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6D7E1] bg-[#FAF7F9] text-xs font-medium text-[#231926] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Sonraki Bölüm</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
