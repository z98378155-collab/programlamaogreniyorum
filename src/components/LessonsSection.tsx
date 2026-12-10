import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Cpu,
  FileText,
  Focus,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  PenLine,
  ShieldCheck,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import { LANGUAGES, type LanguageId } from '../data/languages';
import { LESSON_CHAPTERS, type LessonChapter } from '../data/lessons';
import { LESSON_MODULE_DETAILS, type ModuleLevel } from '../data/lessonDetails';
import { LESSON_INTUITION } from '../data/lessonIntuition';
import { getLessonExtendedTextbookPages } from '../data/lessonExtendedPages';
import { RichProse } from './RichProse';
import { SmartCodeBlock } from './SmartCodeBlock';
import { NormalizationAnalyticsWidget } from './NormalizationAnalyticsWidget';

interface LessonsSectionProps {
  activeLanguage: LanguageId;
  readChapters: string[];
  starredChapters: string[];
  zenMode: boolean;
  requestedChapterId: string | null;
  onToggleRead: (chapter: LessonChapter) => void;
  onToggleStar: (chapter: LessonChapter) => void;
  onToggleZen: () => void;
  onCreateNoteFromChapter: (chapter: LessonChapter) => void;
}

type TextbookPageView = 'all' | 'page1' | 'page2' | 'page3';
type LessonFilter = 'Tümü' | ModuleLevel | 'Yıldızlı';

export const LessonsSection: React.FC<LessonsSectionProps> = ({
  activeLanguage,
  readChapters,
  starredChapters,
  zenMode,
  requestedChapterId,
  onToggleRead,
  onToggleStar,
  onToggleZen,
  onCreateNoteFromChapter,
}) => {
  const [levelFilter, setLevelFilter] = useState<LessonFilter>('Tümü');
  const [pageView, setPageView] = useState<TextbookPageView>('all');
  const [showLineBreakdown, setShowLineBreakdown] = useState<boolean>(true);
  const [showThinkGuide, setShowThinkGuide] = useState<boolean>(true);
  const [openExamIdx, setOpenExamIdx] = useState<number | null>(0);

  const starredSet = new Set(starredChapters);
  const allLangChapters = LESSON_CHAPTERS.filter((c) => c.languageId === activeLanguage);
  const langStarredCount = allLangChapters.filter((c) => starredSet.has(c.id)).length;

  const chapters =
    levelFilter === 'Tümü'
      ? allLangChapters
      : levelFilter === 'Yıldızlı'
        ? allLangChapters.filter((c) => starredSet.has(c.id))
        : allLangChapters.filter((c) => LESSON_MODULE_DETAILS[c.id]?.level === levelFilter);

  const [selectedId, setSelectedId] = useState<string>(allLangChapters[0]?.id ?? '');
  const [miniAnswerIdx, setMiniAnswerIdx] = useState<number | null>(null);

  useEffect(() => {
    setLevelFilter('Tümü');
    const first = LESSON_CHAPTERS.find((c) => c.languageId === activeLanguage);
    if (first) {
      setSelectedId(first.id);
    }
    setMiniAnswerIdx(null);
  }, [activeLanguage]);

  useEffect(() => {
    if (!requestedChapterId) return;
    const target = LESSON_CHAPTERS.find((c) => c.id === requestedChapterId);
    if (target && target.languageId === activeLanguage) {
      setLevelFilter('Tümü');
      setSelectedId(target.id);
      setMiniAnswerIdx(null);
    }
  }, [requestedChapterId, activeLanguage]);

  useEffect(() => {
    if (chapters.length > 0 && !chapters.some((c) => c.id === selectedId)) {
      setSelectedId(chapters[0].id);
      setMiniAnswerIdx(null);
    }
  }, [levelFilter, chapters, selectedId]);

  const effectiveList = chapters.length > 0 ? chapters : allLangChapters;
  const currentIdx = Math.max(
    0,
    effectiveList.findIndex((c) => c.id === selectedId)
  );
  const current = effectiveList[currentIdx] ?? effectiveList[0];

  if (!current) return null;

  const detail = LESSON_MODULE_DETAILS[current.id];
  const intuition = LESSON_INTUITION[current.id];
  const langName = LANGUAGES[activeLanguage].name;
  const extended = getLessonExtendedTextbookPages(current, detail, intuition, langName);
  const readSet = new Set(readChapters);
  const langReadCount = allLangChapters.filter((c) => readSet.has(c.id)).length;
  const isCurrentRead = readSet.has(current.id);
  const isCurrentStarred = starredSet.has(current.id);

  const handleSelectChapter = (chapterId: string) => {
    setSelectedId(chapterId);
    setMiniAnswerIdx(null);
    setOpenExamIdx(0);
  };

  const showPage1 = pageView === 'all' || pageView === 'page1';
  const showPage2 = pageView === 'all' || pageView === 'page2';
  const showPage3 = pageView === 'all' || pageView === 'page3';

  return (
    <section
      id="konu-anlatimi"
      className={`border-b border-[#E6D7E1] engineering-grid-bg ${
        zenMode ? 'py-10 lg:py-14 min-h-screen' : 'py-14 lg:py-20'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Header */}
        {!zenMode && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#9D174D]">
                Adım Adım Anlaşılır Ders Kitabı · Her Konu 3 Tam Sayfa
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#231926] [text-wrap:balance]">
                {langName} Konularını Sıfırdan, Net ve Uzun Anlatımla Öğren
              </h2>
              <p className="text-sm sm:text-base text-[#5E4E63] leading-relaxed">
                Karmaşık terimlere boğulmadan önce konunun günlük hayattaki mantığını kurar, ardından
                tüm kavramları tek tek açıklar ve çalışan kodu satır satır adım adım inceleriz.
              </p>
            </div>

            <div className="flex flex-col lg:items-end gap-3 shrink-0">
              <div className="flex items-center gap-2 text-xs text-[#6B5A70] font-mono tabular-nums">
                <BookOpen className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                <span>
                  {langName}: {langReadCount} / {allLangChapters.length} Modül Tamamlandı
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Modül seviye filtresi"
                className="flex flex-wrap items-center gap-1 p-1 bg-white/85 border border-[#E6D7E1] rounded-lg w-fit"
              >
                {(['Tümü', 'Temel', 'Orta', 'İleri', 'Yıldızlı'] as const).map((lvl) => {
                  const count =
                    lvl === 'Tümü'
                      ? allLangChapters.length
                      : lvl === 'Yıldızlı'
                        ? langStarredCount
                        : allLangChapters.filter((c) => LESSON_MODULE_DETAILS[c.id]?.level === lvl)
                            .length;
                  if (lvl !== 'Yıldızlı' && count === 0) return null;
                  return (
                    <button
                      key={lvl}
                      role="tab"
                      type="button"
                      aria-selected={levelFilter === lvl}
                      onClick={() => setLevelFilter(lvl)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        levelFilter === lvl
                          ? 'bg-[#9D174D] text-white'
                          : 'text-[#5A4B5E] hover:text-[#231926]'
                      }`}
                    >
                      {lvl === 'Yıldızlı' && <Star className="w-3 h-3" aria-hidden="true" />}
                      <span>
                        {lvl} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Modular Reading Layout */}
        <div
          className={
            zenMode
              ? 'max-w-4xl mx-auto'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
          }
        >
          {/* Left Topic Index */}
          {!zenMode && (
            <aside
              aria-label={`${langName} konu anlatım modülleri`}
              className="lg:col-span-4 lg:sticky lg:top-20 bg-white/90 border border-[#E6D7E1] rounded-2xl overflow-hidden divide-y divide-[#EFE5EC] max-h-[760px] overflow-y-auto"
            >
              {chapters.length === 0 ? (
                <div className="p-6 text-center space-y-2">
                  <p className="text-sm font-medium text-[#231926]">
                    Henüz yıldızladığın {langName} modülü yok.
                  </p>
                  <p className="text-xs text-[#6B5A70]">
                    Tekrar etmek istediğin başlıkları yıldız ikonuyla kaydedebilirsin.
                  </p>
                  <button
                    type="button"
                    onClick={() => setLevelFilter('Tümü')}
                    className="mt-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#9D174D] text-white cursor-pointer"
                  >
                    Tüm Modülleri Göster
                  </button>
                </div>
              ) : (
                chapters.map((chapter) => {
                  const isSelected = chapter.id === current.id;
                  const isDone = readSet.has(chapter.id);
                  const isStar = starredSet.has(chapter.id);
                  const meta = LESSON_MODULE_DETAILS[chapter.id];
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleSelectChapter(chapter.id)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        isSelected ? 'bg-[#FDF2F8]' : 'hover:bg-[#FAF7F9]'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            isSelected ? 'text-[#881337]' : 'text-[#231926]'
                          }`}
                        >
                          {String(chapter.chapterNumber).padStart(2, '0')}. {chapter.title}
                        </p>
                        <p className="text-xs text-[#6B5A70] leading-relaxed">
                          {meta?.level ?? 'Temel'} · {chapter.readMinutes + 6} dk okuma ·{' '}
                          {chapter.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                        {isStar && (
                          <Star
                            className="w-3.5 h-3.5 text-[#9D174D] fill-[#9D174D]"
                            aria-label="Yıldızlandı"
                          />
                        )}
                        {isDone && (
                          <CheckCircle2
                            className="w-4 h-4 text-[#047857]"
                            aria-label="Tamamlandı"
                          />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </aside>
          )}

          {/* Main Reading Canvas */}
          <article
            className={`${
              zenMode ? 'w-full' : 'lg:col-span-8'
            } bg-white/95 border border-[#E6D7E1] rounded-2xl p-6 sm:p-9 lg:p-11 shadow-[0_2px_12px_rgba(35,25,38,0.03)] space-y-10`}
          >
            {/* Header & Calm Page Selector */}
            <header className="space-y-5 pb-6 border-b border-[#EFE5EC]">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B5A70]">
                <span className="font-mono tabular-nums">
                  {langName} · Konu {String(current.chapterNumber).padStart(2, '0')} /{' '}
                  {String(allLangChapters.length).padStart(2, '0')} · {detail?.level ?? 'Temel'} ·{' '}
                  {current.readMinutes + 6} dk detaylı anlatım
                </span>

                <div className="flex items-center gap-2">
                  {isCurrentRead && (
                    <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Okundu</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleStar(current)}
                    aria-pressed={isCurrentStarred}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isCurrentStarred
                        ? 'bg-[#FDF2F8] text-[#881337] border-[#9D174D]/40'
                        : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                    }`}
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${isCurrentStarred ? 'fill-[#9D174D] text-[#9D174D]' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isCurrentStarred ? 'Yıldızlandı' : 'Yıldızla'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleZen}
                    aria-pressed={zenMode}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      zenMode
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-[#FAF7F9] text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                    }`}
                  >
                    <Focus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{zenMode ? 'Normal Görünüm' : 'Odak Modu'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#231926] leading-snug [text-wrap:balance]">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-[#7B4B64] font-medium">
                  {current.subtitle}
                </p>
              </div>

              {/* Clean Segmented Page Tabs */}
              <div
                role="tablist"
                aria-label="Konu anlatımı sayfaları"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F9] border border-[#E6D7E1] rounded-xl w-fit"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'all'}
                  onClick={() => setPageView('all')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'all'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tümünü Oku (Sayfa 1–3)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'page1'}
                  onClick={() => setPageView('page1')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'page1'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>1. Sıfırdan Mantık</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'page2'}
                  onClick={() => setPageView('page2')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'page2'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>2. Kavramlar & Hatalar</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'page3'}
                  onClick={() => setPageView('page3')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'page3'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3. Kod Anlatımı & Test</span>
                </button>
              </div>
            </header>

            {/* =====================================================================
                SAYFA 1 — SIFIRDAN ANLAŞILIR KONU ANLATIMI VE GÜNLÜK HAYAT MANTIĞI
               ===================================================================== */}
            {showPage1 && (
              <section
                aria-label="Sayfa 1: Sıfırdan Konu Anlatımı ve Mantık"
                className="space-y-8 pb-9 border-b border-[#E6D7E1]"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#EFE5EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <Lightbulb className="w-4 h-4" aria-hidden="true" />
                    <span>Sayfa 1 · Sıfırdan Anlatım ve Günlük Hayat Mantığı</span>
                  </div>
                  <span className="font-mono text-xs text-[#6B5A70]">01 / 03</span>
                </div>

                {/* Real-life story + Why it exists */}
                {intuition && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                    <div className="md:col-span-7 p-6 rounded-2xl bg-[#FDF2F8]/65 border border-[#E6D7E1] space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Önce Günlük Hayattan Düşünelim</span>
                      </div>
                      <h4 className="font-display text-lg font-medium text-[#231926] leading-snug">
                        {intuition.analogyTitle}
                      </h4>
                      <p className="text-[15px] text-[#35283A] leading-[1.8]">
                        <RichProse text={intuition.analogy} />
                      </p>
                    </div>

                    <div className="md:col-span-5 p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                        <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Bu Konuyu Neden Öğreniyoruz?</span>
                      </div>
                      <p className="text-[15px] text-[#35283A] leading-[1.8]">
                        <RichProse text={intuition.whyItExists} />
                      </p>
                    </div>
                  </div>
                )}

                {/* Main Unhurried Long-Form Turkish Explanation */}
                <div className="space-y-4 max-w-[72ch]">
                  <h4 className="font-display text-xl font-medium text-[#231926]">
                    Konuyu Adım Adım, Uzun ve Net Şekilde Anlayalım
                  </h4>
                  <div className="space-y-4">
                    {current.paragraphs.map((para, idx) => (
                      <p
                        key={`core-${idx}`}
                        className="text-[15.5px] sm:text-base text-[#231926] leading-[1.85]"
                      >
                        <RichProse text={para} />
                      </p>
                    ))}
                    {extended.page1ExtendedTheory.map((para, idx) => (
                      <p
                        key={`ext-${idx}`}
                        className="text-[15.5px] sm:text-base text-[#2D2231] leading-[1.85]"
                      >
                        <RichProse text={para} />
                      </p>
                    ))}
                  </div>
                </div>

                {/* Clear 3-Step Logic Flow */}
                {intuition && (
                  <div className="pt-4 border-t border-[#EFE5EC] space-y-4">
                    <h4 className="font-display text-lg font-medium text-[#231926]">
                      Sistem Hangi Sırayla İşler? (3 Basit Adım)
                    </h4>
                    <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {intuition.logicSteps.map((stepText, idx) => (
                        <li
                          key={idx}
                          className="p-5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2"
                        >
                          <span className="font-mono text-xs font-semibold text-[#9D174D] tabular-nums block">
                            Adım {idx + 1}
                          </span>
                          <p className="text-sm text-[#2D2231] leading-[1.75]">
                            <RichProse text={stepText} />
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Plain-language Behind-the-Scenes */}
                <div className="pt-4 border-t border-[#EFE5EC] space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#231926]">
                    <Cpu className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                    <span>{langName} Kodu Arka Planda Nasıl İşler? (Karmaşık Terimsiz Özet)</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {extended.page1ArchitectureNotes.map((note, idx) => (
                      <p
                        key={idx}
                        className="p-4 rounded-xl bg-[#FAF7F9]/80 border border-[#EFE5EC] text-sm text-[#35283A] leading-[1.75]"
                      >
                        <RichProse text={note} />
                      </p>
                    ))}
                  </div>
                </div>

                {/* Golden Rules */}
                <div className="pt-4 border-t border-[#EFE5EC] space-y-3 max-w-[72ch]">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    Aklında Kalması Gereken Önemli Kurallar
                  </h4>
                  <ul className="space-y-3">
                    {current.keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[15px] text-[#35283A] leading-[1.8]"
                      >
                        <span className="font-mono text-xs font-semibold text-[#9D174D] mt-1 tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>
                          <RichProse text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* =====================================================================
                SAYFA 2 — KAVRAMLAR SÖZLÜĞÜ, TEKNİK DERİNLİK VE HATA ÖNLEME
               ===================================================================== */}
            {showPage2 && (
              <section
                aria-label="Sayfa 2: Kavramlar Sözlüğü ve Hatalardan Korunma"
                className="space-y-8 pb-9 border-b border-[#E6D7E1]"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#EFE5EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>Sayfa 2 · Tüm Kavramların Açık Sözlüğü ve Hata Önleme</span>
                  </div>
                  <span className="font-mono text-xs text-[#6B5A70]">02 / 03</span>
                </div>

                {/* Technical Depth Explained Clearly */}
                <div className="space-y-4 max-w-[72ch]">
                  <h4 className="font-display text-xl font-medium text-[#231926]">
                    Derinlemesine Bakış: Kodun Çalışma ve Bellek Mantığı
                  </h4>
                  {detail?.deepDive && (
                    <p className="text-[15.5px] sm:text-base text-[#231926] leading-[1.85]">
                      <RichProse text={detail.deepDive} />
                    </p>
                  )}
                  <div className="space-y-4 pt-1">
                    {extended.page2RuntimeAndMemoryAnalysis.map((analysis, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] sm:text-base text-[#35283A] leading-[1.85]"
                      >
                        <RichProse text={analysis} />
                      </p>
                    ))}
                  </div>
                </div>

                {/* Spacious Editorial Concept Dictionary (No Cramped Table!) */}
                <div className="pt-4 border-t border-[#EFE5EC] space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-display text-xl font-medium text-[#231926]">
                      Bu Konuda Geçen Tüm Kavramlar ve Komutlar
                    </h4>
                    <p className="text-sm text-[#6B5A70]">
                      Her kavramın nasıl yazıldığını, tam olarak ne yaptığını ve nerede kullanıldığını
                      sırayla incele.
                    </p>
                  </div>

                  <div className="border border-[#E6D7E1] rounded-2xl divide-y divide-[#EFE5EC] bg-[#FAF7F9]/55 overflow-hidden">
                    {extended.page2ReferenceRows.map((row, idx) => (
                      <div
                        key={`${row.item}-${idx}`}
                        className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                      >
                        <div className="md:col-span-4 space-y-1.5">
                          <p className="text-sm font-semibold text-[#231926]">{row.item}</p>
                          <code className="inline-block font-mono text-xs px-2.5 py-1 rounded-lg bg-white border border-[#E6D7E1] text-[#881337] break-all">
                            {row.syntaxOrRule}
                          </code>
                        </div>
                        <div className="md:col-span-8 space-y-2">
                          <p className="text-[14.5px] text-[#2D2231] leading-[1.75]">
                            <strong className="font-semibold text-[#231926]">Ne İşe Yarar: </strong>
                            <RichProse text={row.runtimeBehavior} />
                          </p>
                          <p className="text-xs sm:text-[13.5px] text-[#5E4E63] leading-[1.7]">
                            <strong className="font-medium text-[#7B4B64]">Pratik İpucu: </strong>
                            <RichProse text={row.engineeringNote} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Mistake vs Right Practice */}
                {detail?.commonMistake && (
                  <div className="pt-4 border-t border-[#EFE5EC] space-y-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                      <h4 className="font-display text-xl font-medium text-[#231926]">
                        En Sık Yapılan Hata ve Doğru Çözümü
                      </h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] space-y-2">
                        <p className="text-xs font-semibold text-[#BE123C]">
                          Yanlış Yazım (Sorun Çıkarır)
                        </p>
                        <pre className="font-mono text-xs text-[#881337] whitespace-pre-wrap leading-6">
                          <code>{detail.commonMistake.wrong}</code>
                        </pre>
                      </div>
                      <div className="p-5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                        <p className="text-xs font-semibold text-[#047857]">
                          Doğru Yazım (Güvenli Kullanım)
                        </p>
                        <pre className="font-mono text-xs text-[#064E3B] whitespace-pre-wrap leading-6">
                          <code>{detail.commonMistake.right}</code>
                        </pre>
                      </div>
                    </div>
                    <p className="text-[15px] text-[#35283A] leading-[1.8] max-w-[72ch]">
                      <strong className="font-semibold text-[#231926]">Neden Böyle Oluyor?: </strong>
                      <RichProse text={detail.commonMistake.reason} />
                    </p>
                  </div>
                )}

                {/* Practical Checklist */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#881337]">
                    <ShieldCheck className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>Kodu Çalıştırmadan Önce 4 Basit Kontrol</span>
                  </div>
                  <ul className="space-y-2.5">
                    {extended.page2EdgeCasesAndChecklist.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#35283A] leading-[1.75]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#047857] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>
                          <RichProse text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* =====================================================================
                SAYFA 3 — ADIM ADIM KOD ANLATIMI, GERÇEK ÖRNEK VE KENDİNİ TEST ET
               ===================================================================== */}
            {showPage3 && (
              <section
                aria-label="Sayfa 3: Adım Adım Kod Anlatımı ve Kavrama Testi"
                className="space-y-8"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#EFE5EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Sayfa 3 · Adım Adım Kod Anlatımı, Örnekler ve Kendini Test Et</span>
                  </div>
                  <span className="font-mono text-xs text-[#6B5A70]">03 / 03</span>
                </div>

                {/* Plain Story & Step-by-Step Line Walkthrough BEFORE/WITH Code */}
                <div className="space-y-4">
                  <div className="space-y-2 max-w-[72ch]">
                    <h4 className="font-display text-xl font-medium text-[#231926]">
                      Ana Örnek: Bu Kod Baştan Sona Ne Yapıyor?
                    </h4>
                    <p className="text-[15px] text-[#35283A] leading-[1.8]">
                      <RichProse text={extended.page3PrimaryCodeSummary} />
                    </p>
                  </div>

                  {/* Interactive Complete Line-by-Line Story List */}
                  <div className="rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/75 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowLineBreakdown((prev) => !prev)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FDF2F8]/60 transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#881337]">
                        <ListChecks className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                        <span>
                          Tüm Satırların Türkçe Hikâyesi ({extended.page3PrimaryLineSteps.length}{' '}
                          Adım)
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B5A70]">
                        <span>{showLineBreakdown ? 'Gizle' : 'Aç'}</span>
                        {showLineBreakdown ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {showLineBreakdown && (
                      <ol className="divide-y divide-[#EFE5EC] border-t border-[#E6D7E1] bg-white/80">
                        {extended.page3PrimaryLineSteps.map((step) => (
                          <li
                            key={step.lineNumber}
                            className="px-5 py-3 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                          >
                            <div className="md:col-span-5 flex items-baseline gap-2.5 min-w-0">
                              <span className="font-mono text-[11px] font-semibold text-[#9D174D] tabular-nums shrink-0">
                                Satır {String(step.lineNumber).padStart(2, '0')}
                              </span>
                              <code className="font-mono text-xs text-[#231926] bg-[#FAF7F9] px-2 py-0.5 rounded border border-[#EFE5EC] truncate max-w-full">
                                {step.codeText}
                              </code>
                            </div>
                            <p className="md:col-span-7 text-xs sm:text-[13.5px] text-[#35283A] leading-relaxed">
                              <RichProse text={step.plainExplanation} />
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>

                  {/* Interactive Code Block */}
                  <SmartCodeBlock
                    code={current.codeExample}
                    languageId={activeLanguage}
                    title={`${langName} Çalışan Örnek Kodu`}
                    subtitle="Merak ettiğin herhangi bir satırın üzerine tıkla; altında ne yaptığını hemen gör."
                    expectedOutput={current.expectedOutput}
                    defaultShowExplanations={true}
                  />
                </div>

                {/* Second Practical Scenario */}
                <div className="space-y-4 pt-6 border-t border-[#EFE5EC]">
                  <h4 className="font-display text-xl font-medium text-[#231926]">
                    {extended.page3RealWorldScenarioTitle}
                  </h4>
                  <div className="space-y-3 max-w-[72ch]">
                    {extended.page3RealWorldScenarioBody.map((p, idx) => (
                      <p key={idx} className="text-[15px] text-[#35283A] leading-[1.8]">
                        <RichProse text={p} />
                      </p>
                    ))}
                  </div>
                  <SmartCodeBlock
                    code={extended.page3SecondaryCode}
                    languageId={activeLanguage}
                    title={extended.page3SecondaryCodeTitle}
                    subtitle="İkinci uygulama örneği — satırlara tıklayarak adım adım inceleyebilirsin."
                    expectedOutput={extended.page3SecondaryOutput}
                    defaultShowExplanations={false}
                  />
                </div>

                {/* Think & Understand Q&A */}
                {intuition?.thinkPrompt && (
                  <div className="p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#9D174D]">
                        Kendine Sor · Neden Böyle Çalışıyor?
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowThinkGuide((prev) => !prev)}
                        className="text-xs font-medium text-[#7B4B64] hover:text-[#9D174D] cursor-pointer"
                      >
                        {showThinkGuide ? 'Cevabı Gizle' : 'Cevabı Göster'}
                      </button>
                    </div>
                    <p className="text-[15px] font-medium text-[#231926] leading-relaxed">
                      <RichProse text={intuition.thinkPrompt} />
                    </p>
                    {showThinkGuide && (
                      <p className="text-sm text-[#35283A] leading-[1.8] pt-3 border-t border-[#EFE5EC]">
                        <RichProse text={extended.page3ThinkAnswerGuide} />
                      </p>
                    )}
                  </div>
                )}

                {/* Quick Concept Quiz */}
                {detail?.miniCheck && (
                  <div className="pt-6 border-t border-[#EFE5EC] space-y-3.5">
                    <div className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                      <h4 className="font-display text-xl font-medium text-[#231926]">
                        Konuyu Anladın mı? Hızlı Kendini Test Et
                      </h4>
                    </div>
                    <p className="text-[15px] font-medium text-[#2D2231] leading-relaxed">
                      <RichProse text={detail.miniCheck.question} />
                    </p>
                    <div className="space-y-2.5">
                      {detail.miniCheck.options.map((opt, idx) => {
                        const isPicked = miniAnswerIdx === idx;
                        const isCorrect = idx === detail.miniCheck.correctIndex;
                        let btnStyle =
                          'bg-[#FAF7F9] border-[#E6D7E1] text-[#2D2231] hover:border-[#9D174D]';
                        if (miniAnswerIdx !== null) {
                          if (isCorrect) {
                            btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#065F46] font-medium';
                          } else if (isPicked) {
                            btnStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#9F1239]';
                          } else {
                            btnStyle = 'bg-[#FAF7F9] border-[#EFE5EC] text-[#7A6B7D]';
                          }
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setMiniAnswerIdx(idx)}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${btnStyle}`}
                          >
                            <span>
                              <span className="font-mono font-semibold mr-2">
                                {String.fromCharCode(65 + idx)})
                              </span>
                              <RichProse text={opt} />
                            </span>
                            {miniAnswerIdx !== null && isCorrect && (
                              <CheckCircle2
                                className="w-4 h-4 text-[#047857] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {miniAnswerIdx !== null && isPicked && !isCorrect && (
                              <XCircle
                                className="w-4 h-4 text-[#BE123C] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {miniAnswerIdx !== null && (
                      <p className="text-sm text-[#35283A] bg-[#FAF7F9] border border-[#E6D7E1] rounded-xl px-4 py-3.5 leading-[1.8]">
                        <span
                          className={`font-semibold mr-1.5 ${
                            miniAnswerIdx === detail.miniCheck.correctIndex
                              ? 'text-[#047857]'
                              : 'text-[#BE123C]'
                          }`}
                        >
                          {miniAnswerIdx === detail.miniCheck.correctIndex
                            ? 'Harika, doğru!'
                            : 'Açıklamayı birlikte okuyalım:'}
                        </span>
                        <RichProse text={detail.miniCheck.explanation} />
                      </p>
                    )}
                  </div>
                )}

                {/* Sınav & Mülakat Hazırlığı: Detaylı Soru – Cevap */}
                {extended.page3ExamAndInterviewQA.length > 0 && (
                  <div className="pt-6 border-t border-[#EFE5EC] space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#9D174D]">
                        Sınav &amp; Mülakat Hazırlığı
                      </p>
                      <h4 className="font-display text-xl font-medium text-[#231926]">
                        Derinleştirici Soru – Cevap Tekrarı
                      </h4>
                      <p className="text-sm text-[#6B5A70]">
                        Sınavlarda ve teknik görüşmelerde bu konudan çıkabilecek kritik soruları ve
                        eksiksiz çözümlerini incele.
                      </p>
                    </div>

                    <div className="border border-[#E6D7E1] rounded-2xl divide-y divide-[#EFE5EC] bg-[#FAF7F9]/60 overflow-hidden">
                      {extended.page3ExamAndInterviewQA.map((qa, idx) => {
                        const isOpen = openExamIdx === idx;
                        return (
                          <div key={idx} className="bg-white/75">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenExamIdx(isOpen ? null : idx)}
                              className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left hover:bg-[#FDF2F8]/55 transition-colors cursor-pointer"
                            >
                              <span className="text-sm sm:text-[15px] font-semibold text-[#231926] leading-relaxed">
                                <RichProse text={qa.question} />
                              </span>
                              <span className="shrink-0 mt-0.5 text-[#7B4B64]">
                                {isOpen ? (
                                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-4 pt-1 border-t border-[#EFE5EC] bg-[#FAF7F9]/70">
                                <p className="text-sm sm:text-[14.5px] text-[#35283A] leading-[1.8]">
                                  <strong className="font-semibold text-[#881337] mr-1.5">
                                    Detaylı Cevap:
                                  </strong>
                                  <RichProse text={qa.answer} />
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            )}

            {activeLanguage === 'sql' && (
              <div className="pt-6 border-t border-[#EFE5EC]">
                <NormalizationAnalyticsWidget />
              </div>
            )}

            {/* Footer Controls */}
            <footer className="pt-6 border-t border-[#EFE5EC] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleRead(current)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isCurrentRead
                      ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] hover:bg-[#D1FAE5]'
                      : 'bg-[#9D174D] text-white border-[#9D174D] hover:bg-[#831843]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{isCurrentRead ? 'Konu Tamamlandı' : 'Bu Konuyu Tamamla'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onCreateNoteFromChapter(current)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#4A3D4F] bg-[#FAF7F9] border border-[#DDD0D9] rounded-lg hover:border-[#9D174D] hover:text-[#231926] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Not Defterine Aktar</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectChapter(effectiveList[Math.max(0, currentIdx - 1)].id)
                  }
                  disabled={currentIdx === 0}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#231926] bg-white border border-[#DDD0D9] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Önceki Konu</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectChapter(
                      effectiveList[Math.min(effectiveList.length - 1, currentIdx + 1)].id
                    )
                  }
                  disabled={currentIdx >= effectiveList.length - 1}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#231926] bg-white border border-[#DDD0D9] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <span>Sonraki Konu</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
};
