import React from 'react';
import { ArrowRight } from 'lucide-react';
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

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeLanguage,
  onSelectLanguage,
  readChaptersCount,
  completedCount,
  totalChallenges,
  notesCount,
  onJumpToAlgorithms,
  onOpenCheatSheet,
}) => {
  const current = LANGUAGES[activeLanguage];

  return (
    <section
      id="ust"
      className="border-b border-[#EFE7EC] engineering-grid-bg"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20 space-y-10">
        {/* Serene Single-Focus Executive Intro */}
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium text-[#9D174D]">
            Kurumsal Backend Geliştirme Platformu
          </p>

          <h1 className="font-display text-3xl sm:text-[2.75rem] font-medium tracking-[-0.02em] text-[#1F1622] leading-[1.15] [text-wrap:balance]">
            Backend sistemlerini{' '}
            <span className="italic font-normal text-[#9D174D]">sade ve kurumsal</span>{' '}
            standartlarda geliştir.
          </h1>

          <p className="text-[15px] sm:text-base text-[#5E5262] leading-[1.7] max-w-[58ch]">
            API tasarımı, canlı SQL pratikleri, sunucu tarafı dillerde adım adım kod yazma rehberi
            ve uygulama güvenliği için düzenli çalışma alanı.
          </p>
        </div>

        {/* Quiet Inline Language Selector & Single Primary Action */}
        <div id="diller" className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {LANGUAGE_ORDER.map((langId) => {
              const lang = LANGUAGES[langId];
              const isActive = langId === activeLanguage;
              return (
                <button
                  key={langId}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectLanguage(langId)}
                  className={`px-3.5 py-1.5 text-sm rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#9D174D] text-[#881337] font-semibold'
                      : 'bg-transparent border-transparent text-[#5E5262] hover:text-[#1F1622] hover:bg-white/70'
                  }`}
                >
                  {lang.name}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#5E5262] leading-relaxed max-w-[64ch]">
            {current.summary}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <button
              type="button"
              onClick={onJumpToAlgorithms}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{current.name} Kod Rehberine Başla</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenCheatSheet}
              className="text-sm font-medium text-[#5E5262] hover:text-[#881337] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {current.name} Özet Kartı
            </button>
          </div>
        </div>

        {/* Quiet Horizontal Progress Row */}
        <div className="pt-7 border-t border-[#EFE7EC] flex flex-wrap items-center gap-x-10 gap-y-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {readChaptersCount}/{LESSON_CHAPTERS.length}
            </span>
            <span className="text-xs text-[#6E6073]">Tamamlanan modül</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {completedCount}/{totalChallenges}
            </span>
            <span className="text-xs text-[#6E6073]">Çözülen pratik</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {notesCount}
            </span>
            <span className="text-xs text-[#6E6073]">Kayıtlı not</span>
          </div>
        </div>
      </div>
    </section>
  );
};
