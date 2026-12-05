import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, FileText, Star } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import { LESSON_CHAPTERS } from '../data/lessons';

interface HeroSectionProps {
  activeLanguage: LanguageId;
  onSelectLanguage: (lang: LanguageId) => void;
  readChaptersCount: number;
  starredCount: number;
  completedCount: number;
  totalChallenges: number;
  notesCount: number;
  onJumpToAlgorithms: () => void;
  onOpenCheatSheet: () => void;
}

const HERO_BG_URL = '/src/assets/images/hero_engineering_backdrop_1796392686284.jpg';
const STUDIO_VISUAL_URL = '/src/assets/images/studio_blueprint_visual_1796392687438.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeLanguage,
  onSelectLanguage,
  readChaptersCount,
  starredCount,
  completedCount,
  totalChallenges,
  notesCount,
  onJumpToAlgorithms,
  onOpenCheatSheet,
}) => {
  const [heroBgFailed, setHeroBgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const current = LANGUAGES[activeLanguage];

  const totalItems = LESSON_CHAPTERS.length + totalChallenges;
  const completedItems = readChaptersCount + completedCount;
  const masteryPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - masteryPct / 100);

  return (
    <section
      id="ust"
      className="relative overflow-hidden border-b border-[#E8DCE4] engineering-grid-bg"
    >
      {!heroBgFailed && (
        <img
          src={HERO_BG_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setHeroBgFailed(true)}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-right opacity-75"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF7F9]/92 via-[#FAF7F9]/78 to-[#FAF7F9]/25"
      />

      <div className="relative max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#9D174D]">
                Kurumsal Backend Geliştirme Platformu
              </p>

              <h1 className="font-display text-4xl sm:text-[2.85rem] font-medium tracking-[-0.02em] text-[#231926] leading-[1.15] [text-wrap:balance] max-w-xl">
                Ölçeklenebilir backend sistemlerini{' '}
                <span className="italic font-normal text-[#9D174D]">kurumsal standartlarda</span>{' '}
                geliştir.
              </h1>

              <p className="text-[15px] sm:text-base text-[#5A4B5E] leading-[1.68] max-w-[56ch]">
                API mimarisi, veri tabanı tasarımı, sunucu tarafı diller ve uygulama güvenliğinde
                profesyonel yetkinlik kazanmak için yapılandırılmış çalışma ortamı.
              </p>
            </div>

            {/* Interactive 8-Language Selector with Sliding Pill Animation */}
            <div id="diller" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#6B5A70]">
                  Çalışmak istediğin backend dilini seç:
                </span>
                <span className="text-xs text-[#6B5A70]">
                  {current.paradigm} · {current.typingSystem}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Programlama dilleri"
                className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white/65 backdrop-blur-md border border-[#E6D7E1]/90 rounded-2xl shadow-[0_2px_10px_rgba(35,25,38,0.03)]"
              >
                {LANGUAGE_ORDER.map((langId) => {
                  const lang = LANGUAGES[langId];
                  const isActive = langId === activeLanguage;
                  return (
                    <button
                      key={langId}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => onSelectLanguage(langId)}
                      className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9D174D] ${
                        isActive ? 'text-[#881337] font-semibold' : 'text-[#5A4B5E] hover:text-[#231926]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeLanguagePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#FDF2F8] border border-[#9D174D]/30 shadow-[0_1px_4px_rgba(157,23,77,0.10)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{lang.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-[#E6D7E1]/80 max-w-[60ch]">
                <p className="text-sm text-[#4A3D4F] leading-relaxed">{current.summary}</p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onJumpToAlgorithms}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#9D174D] rounded-xl hover:bg-[#831843] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_2px_10px_rgba(157,23,77,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9D174D]"
                >
                  <span>{current.name} Derslerine Başla</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenCheatSheet}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#4A3D4F] bg-white/75 backdrop-blur-md border border-[#E6D7E1] rounded-xl hover:border-[#9D174D] hover:text-[#881337] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>{current.name} Özet Kartı (PDF/MD)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden border border-[#E6D7E1]/90 bg-white/70 backdrop-blur-md shadow-[0_4px_20px_rgba(35,25,38,0.04)] flex flex-col">
              <div className="relative flex-1 min-h-[210px] bg-[#F5EDF2]">
                {!studioImgFailed ? (
                  <img
                    src={STUDIO_VISUAL_URL}
                    alt="Mühendislik çizim pergeli ve geometrik çokyüzlülerle tasarım masası"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full min-h-[210px] engineering-blueprint-surface flex flex-col items-center justify-center p-6 text-center">
                    <Compass className="w-10 h-10 text-[#9D174D] mb-2" aria-hidden="true" />
                    <span className="font-display text-lg font-medium text-[#231926]">
                      Backend Çalışma Ortamı
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 bg-white/80 backdrop-blur-md border-t border-[#E6D7E1]/80 space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-lg font-medium text-[#231926]">
                    {current.name} · Teknik Profil
                  </h2>
                  <span className="text-xs font-mono text-[#9D174D] whitespace-nowrap shrink-0">
                    Seçili Dil
                  </span>
                </div>
                <p className="text-xs text-[#5A4B5E] leading-relaxed">
                  Bellek Modeli: {current.memoryModel}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Curriculum Summary Strip with Minimal Progress Ring */}
        <div className="mt-12 pt-8 border-t border-[#E6D7E1]/85 grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {/* Minimal Personal Study Progress Ring */}
          <div className="flex items-center gap-3.5">
            <div className="relative w-14 h-14 shrink-0">
              <svg
                className="w-14 h-14 -rotate-90"
                viewBox="0 0 56 56"
                aria-label={`Genel ilerleme yüzde ${masteryPct}`}
              >
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#E6D7E1"
                  strokeWidth="4"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={ringRadius}
                  fill="none"
                  stroke="#9D174D"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-[stroke-dashoffset] duration-500 ease-out"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-semibold text-[#231926] tabular-nums">
                %{masteryPct}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#231926]">Gelişim Özeti</p>
              <p className="text-xs text-[#6B5A70] mt-0.5 flex items-center gap-1">
                <Star className="w-3 h-3 text-[#9D174D]" aria-hidden="true" />
                <span>{starredCount} Yıldızlı Başlık</span>
              </p>
            </div>
          </div>

          <div>
            <p className="font-mono text-2xl font-semibold text-[#231926] tabular-nums">
              {readChaptersCount} / {LESSON_CHAPTERS.length}
            </p>
            <p className="text-xs text-[#6B5A70] mt-1">
              Tamamlanan Konu Modülü (8 Programlama Dili)
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#231926] tabular-nums">
              {ALGORITHMS.length}
            </p>
            <p className="text-xs text-[#6B5A70] mt-1">
              Canlı Algoritma Adım Simülasyonu ve Kod Testi
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#9D174D] tabular-nums">
              {completedCount} / {totalChallenges}
            </p>
            <p className="text-xs text-[#6B5A70] mt-1">
              Çözülen Pratik Soru · {notesCount} Kayıtlı Not
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
