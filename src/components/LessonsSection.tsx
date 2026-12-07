import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  FileText,
  Focus,
  HelpCircle,
  Layers,
  Lightbulb,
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
import { SmartCodeBlock } from './SmartCodeBlock';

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

  // Direct navigation from Command Palette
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
  };

  const showPage1 = pageView === 'all' || pageView === 'page1';
  const showPage2 = pageView === 'all' || pageView === 'page2';
  const showPage3 = pageView === 'all' || pageView === 'page3';

  return (
    <section
      id="konu-anlatimi"
      className={`border-b border-[#E6D7E1] engineering-grid-bg ${
        zenMode ? 'py-10 lg:py-14 min-h-screen' : 'py-16 lg:py-20'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Section Header (Hidden in Zen Mode for pure focus) */}
        {!zenMode && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#9D174D]">
                02. Çok Sayfalı Kapsamlı Mühendislik Ders Kitabı Modülleri (3 Sayfa / Modül)
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#231926] [text-wrap:balance]">
                {langName} Konularını Sıfır Bilgi Kaybıyla Derinlemesine Öğren
              </h2>
              <p className="text-sm sm:text-base text-[#5E4E63] leading-relaxed">
                Her konu modülü en az 3 tam ders kitabı sayfasından oluşur: Sayfa 1’de kavramsal
                mimari ve teorik temeller, Sayfa 2’de mühendislik derinliği, bellek analizi ve
                sözdizimi matrisi, Sayfa 3’te ise satır satır kod çözümleyici, gerçek vaka analizi
                ve kavrama testi eksiksiz yer alır.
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
                className="flex flex-wrap items-center gap-1 p-1 bg-white/80 backdrop-blur-md border border-[#E6D7E1] rounded-lg w-fit"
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

        {/* Modular Reading Layout (Centered in Zen Mode) */}
        <div
          className={
            zenMode
              ? 'max-w-4xl mx-auto'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
          }
        >
          {/* Module Index Sidebar (Hidden in Zen Mode) */}
          {!zenMode && (
            <aside
              aria-label={`${langName} konu anlatım modülleri`}
              className="lg:col-span-4 bg-white/85 backdrop-blur-md border border-[#E6D7E1] rounded-2xl overflow-hidden divide-y divide-[#EFE5EC]"
            >
              {chapters.length === 0 ? (
                <div className="p-6 text-center space-y-2">
                  <p className="text-sm font-medium text-[#231926]">
                    Henüz yıldızladığın {langName} modülü yok.
                  </p>
                  <p className="text-xs text-[#6B5A70]">
                    Tekrar etmek istediğin zorlu başlıkları sağdaki yıldız ikonuyla kaydedebilirsin.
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
                        isSelected ? 'bg-[#FDF2F8]/90' : 'hover:bg-[#FAF7F9]/90'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            isSelected ? 'text-[#881337]' : 'text-[#231926]'
                          }`}
                        >
                          Modül {String(chapter.chapterNumber).padStart(2, '0')} · {chapter.title}
                        </p>
                        <p className="text-xs text-[#6B5A70]">
                          {meta?.level ?? 'Temel'} · 3 Sayfa ({chapter.readMinutes + 6} dk) ·{' '}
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

          {/* Detailed Multi-Page Textbook Reading Canvas */}
          <article
            className={`${
              zenMode ? 'w-full' : 'lg:col-span-8'
            } bg-white/90 backdrop-blur-md border border-[#E6D7E1] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_2px_12px_rgba(35,25,38,0.04)] space-y-10`}
          >
            {/* Module Header + 3-Page Textbook Navigator + Star & Zen Controls */}
            <header className="space-y-4 pb-6 border-b border-[#EFE5EC]">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B5A70]">
                <span className="font-mono tabular-nums">
                  {langName} · Modül {String(current.chapterNumber).padStart(2, '0')} /{' '}
                  {String(allLangChapters.length).padStart(2, '0')} · {detail?.level ?? 'Temel'} · 3
                  Tam Sayfa ({current.readMinutes + 6} dk kapsamlı okuma)
                </span>

                <div className="flex items-center gap-2">
                  {isCurrentRead && (
                    <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tamamlandı</span>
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
                <p className="text-sm text-[#7B4B64] font-medium">{current.subtitle}</p>
              </div>

              {/* Multi-Page Textbook Mode Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div
                  role="tablist"
                  aria-label="Ders kitabı sayfa seçici"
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
                    <span>Tüm Sayfalar (Sayfa 1–3 Tam Görünüm)</span>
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
                    <span>Sayfa 1 · Teori & Mantık</span>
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
                    <span>Sayfa 2 · Derinlik & Sözdizimi</span>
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
                    <span>Sayfa 3 · Kod Lab & Vaka Analizi</span>
                  </button>
                </div>
              </div>
            </header>

            {/* =====================================================================
                SAYFA 01 / 03 — KAVRAMSAL MİMARİ, GERÇEK HAYAT MANTIĞI VE TEORİK ANLATIM
               ===================================================================== */}
            {showPage1 && (
              <section
                aria-label="Sayfa 1: Kavramsal Mimari ve Teorik Anlatım"
                className="space-y-7 pb-8 border-b-2 border-[#E6D7E1]"
              >
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#FDF2F8] border border-[#F5D0FE]/60">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                    <Lightbulb className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>
                      SAYFA 01 / 03 · KAVRAMSAL MİMARİ, GERÇEK HAYAT MANTIĞI VE KAPSAMLI TEORİK
                      ANLATIM
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                    Sayfa 1
                  </span>
                </div>

                {intuition && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-7 p-5 rounded-2xl bg-[#FAF7F9]/90 border border-[#E6D7E1] space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Gerçek Hayattan Mühendislik Benzetmesi</span>
                        </div>
                        <h4 className="font-display text-lg font-medium text-[#231926] leading-snug">
                          {intuition.analogyTitle}
                        </h4>
                        <p className="text-sm text-[#3E3143] leading-[1.7]">{intuition.analogy}</p>
                      </div>

                      <div className="md:col-span-5 p-5 rounded-2xl bg-[#FDF2F8]/60 border border-[#E6D7E1] space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                          <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Bu Yapı Neden Var?</span>
                        </div>
                        <p className="text-sm text-[#3E3143] leading-[1.7]">
                          {intuition.whyItExists}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-display text-lg font-medium text-[#231926]">
                        1.1 İşin Mantığı — 3 Adımda Nasıl Çalışır?
                      </h4>
                      <ol className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                        {intuition.logicSteps.map((stepText, idx) => (
                          <li
                            key={idx}
                            className="p-4 rounded-xl bg-white/80 border border-[#E6D7E1] space-y-2"
                          >
                            <span className="font-mono text-xs font-semibold text-[#9D174D] tabular-nums">
                              ADIM 0{idx + 1}
                            </span>
                            <p className="text-[13.5px] text-[#35283A] leading-relaxed">
                              {stepText}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}

                {/* Detailed Core + Extended Theoretical Prose */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    1.2 Detaylı Teorik Konu Anlatımı ve Mimari Temeller
                  </h4>
                  <div className="space-y-4">
                    {current.paragraphs.map((para, idx) => (
                      <p
                        key={`core-${idx}`}
                        className="text-[15px] sm:text-base text-[#2D2231] leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}
                    {extended.page1ExtendedTheory.map((para, idx) => (
                      <p
                        key={`ext-${idx}`}
                        className="text-[15px] sm:text-base text-[#35283A] leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Language Execution & Memory Architecture Box */}
                <div className="p-5 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>1.3 {langName} Çalışma Zamanı, Bellek ve Tip Mimarisi</span>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {extended.page1ArchitectureNotes.map((note, idx) => (
                      <li
                        key={idx}
                        className="p-3.5 rounded-xl bg-white border border-[#EFE5EC] text-xs sm:text-[13px] text-[#3E3143] leading-relaxed"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Takeaways */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    1.4 Aklında Kalması Gereken Temel Mühendislik Kuralları
                  </h4>
                  <ul className="space-y-2.5">
                    {current.keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#4A3D4F] leading-relaxed"
                      >
                        <span className="font-mono text-xs font-semibold text-[#9D174D] mt-0.5 tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* =====================================================================
                SAYFA 02 / 03 — MÜHENDİSLİK DERİNLİĞİ, BELLEK ANALİZİ, SÖZDİZİMİ MATRİSİ & HATA KORUMASI
               ===================================================================== */}
            {showPage2 && (
              <section
                aria-label="Sayfa 2: Mühendislik Derinliği, Sözdizimi Matrisi ve Hata Analizi"
                className="space-y-7 pb-8 border-b-2 border-[#E6D7E1]"
              >
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#FDF2F8] border border-[#F5D0FE]/60">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                    <Layers className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>
                      SAYFA 02 / 03 · MÜHENDİSLİK DERİNLİĞİ, BELLEK ANALİZİ, SÖZDİZİMİ MATRİSİ VE
                      HATA KORUMASI
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                    Sayfa 2
                  </span>
                </div>

                {/* Deep Dive + Runtime & Memory Analysis */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    2.1 Çalışma Mantığı, Bellek Yaşam Döngüsü ve Mühendislik Derinliği
                  </h4>
                  {detail?.deepDive && (
                    <p className="text-[15px] sm:text-base text-[#2D2231] leading-[1.8]">
                      {detail.deepDive}
                    </p>
                  )}
                  <div className="space-y-3">
                    {extended.page2RuntimeAndMemoryAnalysis.map((analysis, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-[#3B2E40] leading-[1.75] bg-[#FAF7F9]/80 p-4 rounded-xl border border-[#EFE5EC]"
                      >
                        {analysis}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Expanded Concept & Syntax Reference Matrix */}
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    2.2 Kapsamlı Kavram, Sözdizimi ve Çalışma Zamanı Referans Matrisi
                  </h4>
                  <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl">
                    <table className="w-full text-left border-collapse min-w-[640px]">
                      <thead>
                        <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-xs font-semibold text-[#5A4B5E]">
                          <th className="py-3 px-4">Kavram / Bileşen</th>
                          <th className="py-3 px-4">Sözdizimi / Kural</th>
                          <th className="py-3 px-4">Çalışma Zamanı Davranışı & İşlevi</th>
                          <th className="py-3 px-4">Mühendislik Notu</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE5EC] text-xs sm:text-[13px]">
                        {extended.page2ReferenceRows.map((row, idx) => (
                          <tr key={`${row.item}-${idx}`} className="align-top">
                            <td className="py-3 px-4 font-semibold text-[#231926] whitespace-nowrap">
                              {row.item}
                            </td>
                            <td className="py-3 px-4 font-mono text-[#9D174D]">
                              {row.syntaxOrRule}
                            </td>
                            <td className="py-3 px-4 text-[#35283A] leading-relaxed">
                              {row.runtimeBehavior}
                            </td>
                            <td className="py-3 px-4 text-[#5E4E63] leading-relaxed">
                              {row.engineeringNote}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Common Mistake vs Right Practice */}
                {detail?.commonMistake && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                      <h4 className="font-display text-lg font-medium text-[#231926]">
                        2.3 Sık Yapılan Hata (Anti-Pattern) ve Doğru Mühendislik Yaklaşımı
                      </h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] space-y-1.5">
                        <p className="text-xs font-semibold text-[#BE123C]">
                          Hatalı veya Riskli Kullanım
                        </p>
                        <pre className="font-mono text-xs text-[#881337] whitespace-pre-wrap leading-5">
                          <code>{detail.commonMistake.wrong}</code>
                        </pre>
                      </div>
                      <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1.5">
                        <p className="text-xs font-semibold text-[#047857]">
                          Doğru Mühendislik Yaklaşımı
                        </p>
                        <pre className="font-mono text-xs text-[#064E3B] whitespace-pre-wrap leading-5">
                          <code>{detail.commonMistake.right}</code>
                        </pre>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A3D4F] leading-relaxed">
                      <span className="font-semibold text-[#231926]">Kök Neden Analizi:</span>{' '}
                      {detail.commonMistake.reason}
                    </p>
                  </div>
                )}

                {/* Production Edge-Case & Security Checklist */}
                <div className="p-5 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                    <ShieldCheck className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>2.4 Kenar Durum (Edge-Case) ve Üretim Kalite Kontrol Listesi</span>
                  </div>
                  <ul className="space-y-2">
                    {extended.page2EdgeCasesAndChecklist.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#3E3143] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* =====================================================================
                SAYFA 03 / 03 — UYGULAMALI KOD LABORATUVARI, GERÇEK VAKA SENARYOSU VE KAVRAMA SINAVI
               ===================================================================== */}
            {showPage3 && (
              <section
                aria-label="Sayfa 3: Uygulamalı Kod Laboratuvarı, Vaka Analizi ve Kavrama Sınavı"
                className="space-y-7"
              >
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#FDF2F8] border border-[#F5D0FE]/60">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                    <FileText className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>
                      SAYFA 03 / 03 · UYGULAMALI KOD LABORATUVARI, GERÇEK VAKA SENARYOSU VE KAVRAMA
                      SINAVI
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                    Sayfa 3
                  </span>
                </div>

                {/* Primary Smart Code Block */}
                <div className="space-y-2">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    3.1 Birincil Uygulama Kodu ve Satır Satır Türkçe Çözümleyici
                  </h4>
                  <SmartCodeBlock
                    code={current.codeExample}
                    languageId={activeLanguage}
                    title={`${langName} Kodu — Akıllı Sözdizimi ve Satır Çözümleyici`}
                    subtitle="Her satırın yanındaki Türkçe açıklamayı incele, satıra tıkla ya da tek tıkla kopyala."
                    expectedOutput={current.expectedOutput}
                    defaultShowExplanations={true}
                  />
                </div>

                {/* Real-World Engineering Scenario + Secondary Code Block */}
                <div className="space-y-4 pt-4 border-t border-[#EFE5EC]">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    3.2 {extended.page3RealWorldScenarioTitle}
                  </h4>
                  <div className="space-y-3">
                    {extended.page3RealWorldScenarioBody.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-[#35283A] leading-[1.75]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                  <SmartCodeBlock
                    code={extended.page3SecondaryCode}
                    languageId={activeLanguage}
                    title={extended.page3SecondaryCodeTitle}
                    subtitle="İleri uygulama ve üretim doğrulama kalıbı — satır satır Türkçe açıklamalı."
                    expectedOutput={extended.page3SecondaryOutput}
                    defaultShowExplanations={true}
                  />
                </div>

                {/* Active Reasoning Reflection Prompt + Engineering Solution Guide */}
                {intuition?.thinkPrompt && (
                  <div className="p-5 rounded-2xl bg-[#FAF7F9]/95 border border-[#E6D7E1] space-y-2.5">
                    <p className="text-xs font-semibold text-[#9D174D]">
                      3.3 Kendine Sor · Aktif Mühendislik Muhakemesi ve Çözüm Rehberi
                    </p>
                    <p className="text-sm font-medium text-[#231926] leading-relaxed">
                      Soru: {intuition.thinkPrompt}
                    </p>
                    <p className="text-xs sm:text-[13.5px] text-[#4A3D4F] leading-relaxed pt-1 border-t border-[#EFE5EC]">
                      {extended.page3ThinkAnswerGuide}
                    </p>
                  </div>
                )}

                {/* Inline Quick Concept Check */}
                {detail?.miniCheck && (
                  <div className="pt-4 border-t border-[#EFE5EC] space-y-3">
                    <div className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                      <h4 className="font-display text-lg font-medium text-[#231926]">
                        3.4 Modül Sonu Hızlı Kavrama Kontrolü
                      </h4>
                    </div>
                    <p className="text-sm font-medium text-[#2D2231] leading-relaxed">
                      {detail.miniCheck.question}
                    </p>
                    <div className="space-y-2">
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
                            className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${btnStyle}`}
                          >
                            <span>
                              <span className="font-mono font-semibold mr-2">
                                {String.fromCharCode(65 + idx)})
                              </span>
                              {opt}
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
                      <p className="text-xs sm:text-sm text-[#4A3D4F] bg-[#FAF7F9] border border-[#E6D7E1] rounded-xl px-4 py-3 leading-relaxed">
                        <span
                          className={`font-semibold mr-1.5 ${
                            miniAnswerIdx === detail.miniCheck.correctIndex
                              ? 'text-[#047857]'
                              : 'text-[#BE123C]'
                          }`}
                        >
                          {miniAnswerIdx === detail.miniCheck.correctIndex
                            ? 'Doğru!'
                            : 'Tekrar incele:'}
                        </span>
                        {detail.miniCheck.explanation}
                      </p>
                    )}
                  </div>
                )}
              </section>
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
                  <span>{isCurrentRead ? 'Modül Tamamlandı' : 'Modülü Tamamla'}</span>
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
                  <span>Önceki</span>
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
                  <span>Sonraki Modül</span>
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
