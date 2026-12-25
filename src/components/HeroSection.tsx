import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FULLSTACK_TRACKS, type FullStackTrackId } from '../data/fullStackCurriculum';
import { LESSON_CHAPTERS } from '../data/lessons';

interface HeroSectionProps {
  activeTrackId: FullStackTrackId;
  onSelectTrack: (trackId: FullStackTrackId) => void;
  fullStackDoneCount: number;
  fullStackTotalCount: number;
  readChaptersCount: number;
  completedCyberCount: number;
  completedCount: number;
  totalChallenges: number;
  onOpenFullStack: (trackId: FullStackTrackId) => void;
  onOpenCyber: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTrackId,
  onSelectTrack,
  fullStackDoneCount,
  fullStackTotalCount,
  readChaptersCount,
  completedCyberCount,
  completedCount,
  totalChallenges,
  onOpenFullStack,
  onOpenCyber,
}) => {
  const current =
    FULLSTACK_TRACKS.find((t) => t.id === activeTrackId) ?? FULLSTACK_TRACKS[0];

  return (
    <section
      id="ust"
      className="border-b border-[#EFE7EC] engineering-grid-bg"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20 space-y-10">
        {/* Serene Dual-Track Hero */}
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium text-[#9D174D]">
            Full Stack Geliştirme ve Siber Güvenlik Akademisi
          </p>

          <h1 className="font-display text-3xl sm:text-[2.75rem] font-medium tracking-[-0.02em] text-[#1F1622] leading-[1.15] [text-wrap:balance]">
            Modern uygulamaları{' '}
            <span className="italic font-normal text-[#9D174D]">uçtan uca ve güvenli</span>{' '}
            geliştirmeyi öğren.
          </h1>

          <p className="text-[15px] sm:text-base text-[#5E5262] leading-[1.7] max-w-[60ch]">
            React.js, Next.js, TypeScript, Node.js/Express, REST/GraphQL, JWT/OAuth ve Docker
            teknolojilerini uygulama güvenliği ve savunma bakış açısıyla tek çalışma alanında birleştirdik.
          </p>
        </div>

        {/* Interactive 7-Technology Stack Selector */}
        <div id="teknolojiler" className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {FULLSTACK_TRACKS.map((track) => {
              const isActive = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectTrack(track.id)}
                  className={`px-3.5 py-1.5 text-sm rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#9D174D] text-[#881337] font-semibold'
                      : 'bg-transparent border-transparent text-[#5E5262] hover:text-[#1F1622] hover:bg-white/70'
                  }`}
                >
                  {track.name}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#5E5262] leading-relaxed max-w-[66ch]">
            <span className="font-medium text-[#1F1622]">{current.layer}:</span>{' '}
            {current.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <button
              type="button"
              onClick={() => onOpenFullStack(current.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{current.shortName} Modülüne Başla</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenCyber}
              className="text-sm font-medium text-[#5E5262] hover:text-[#881337] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Siber Güvenlik Akademisine Git
            </button>
          </div>
        </div>

        {/* Quiet Horizontal Progress Row */}
        <div className="pt-7 border-t border-[#EFE7EC] flex flex-wrap items-center gap-x-10 gap-y-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {fullStackDoneCount}/{fullStackTotalCount}
            </span>
            <span className="text-xs text-[#6E6073]">Full Stack dersi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {completedCyberCount}
            </span>
            <span className="text-xs text-[#6E6073]">Güvenlik modülü</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {readChaptersCount}/{LESSON_CHAPTERS.length}
            </span>
            <span className="text-xs text-[#6E6073]">Dil dersi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-lg font-semibold text-[#1F1622] tabular-nums">
              {completedCount}/{totalChallenges}
            </span>
            <span className="text-xs text-[#6E6073]">Çözülen pratik</span>
          </div>
        </div>
      </div>
    </section>
  );
};
