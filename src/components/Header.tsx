import React, { useEffect, useState } from 'react';
import { Cloud, FileText, Focus, LogOut, Moon, Palette, Search, Sun, Timer } from 'lucide-react';

export type WorkspacePage =
  | 'home'
  | 'backend-lab'
  | 'knowledge'
  | 'lessons'
  | 'apps'
  | 'cyber'
  | 'engineering'
  | 'practice'
  | 'tools';

export const WORKSPACE_NAV_ITEMS: { id: WorkspacePage; label: string }[] = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'backend-lab', label: 'Backend Lab' },
  { id: 'knowledge', label: 'Bilgi Bankası' },
  { id: 'lessons', label: 'Diller' },
  { id: 'apps', label: 'Altyapı' },
  { id: 'cyber', label: 'Güvenlik' },
  { id: 'engineering', label: 'Mimari' },
  { id: 'practice', label: 'Pratik' },
  { id: 'tools', label: 'Araçlar' },
];

interface HeaderProps {
  activePage: WorkspacePage;
  onSelectPage: (page: WorkspacePage) => void;
  isDark: boolean;
  zenMode: boolean;
  pomodoroTime: string;
  pomodoroRunning: boolean;
  onToggleDark: () => void;
  onToggleZen: () => void;
  onOpenPalette: () => void;
  onOpenCheatSheet: () => void;
  onOpenAppearance: () => void;
  onOpenPomodoro: () => void;
  cloudUser?: { displayName: string | null; photoURL: string | null } | null;
  authBusy?: boolean;
  onSignIn?: () => void;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onSelectPage,
  isDark,
  zenMode,
  pomodoroTime,
  pomodoroRunning,
  onToggleDark,
  onToggleZen,
  onOpenPalette,
  onOpenCheatSheet,
  onOpenAppearance,
  onOpenPomodoro,
  cloudUser = null,
  authBusy = false,
  onSignIn,
  onSignOut,
}) => {
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [activePage]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F9]/90 backdrop-blur-lg border-b border-[#E6D7E1]/90">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectPage('home')}
          className="font-display text-xl font-medium tracking-tight text-[#231926] hover:text-[#9D174D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9D174D]"
        >
          KodAtölyesi
        </button>

        {/* Clear Desktop Page Switcher */}
        <nav
          aria-label="Çalışma alanları"
          className="hidden xl:flex items-center gap-0.5 p-1 rounded-xl bg-white/75 border border-[#E6D7E1]/80"
        >
          {WORKSPACE_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#FDF2F8] text-[#881337] font-semibold'
                    : 'text-[#5A4B5E] font-medium hover:text-[#1F1622] hover:bg-[#FAF7F9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Compact, Airy Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Hızlı arama aç (Ctrl+K)"
            title="Hızlı Arama (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 h-8 text-xs font-medium text-[#5A4B5E] bg-white/90 border border-[#E6D7E1] rounded-lg hover:border-[#9D174D] hover:text-[#231926] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
            <span className="hidden sm:inline">Ara</span>
          </button>

          <button
            type="button"
            onClick={onOpenPomodoro}
            aria-label="Pomodoro odak sayacını ve çalışma serisini aç"
            title="Pomodoro Odak Sayacı & Günlük Seri"
            className={`inline-flex items-center gap-1.5 px-2.5 h-8 text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
              pomodoroRunning
                ? 'bg-[#FDF2F8] text-[#881337] border-[#9D174D]'
                : 'bg-white/90 text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
            }`}
          >
            <Timer className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
            <span>{pomodoroTime}</span>
          </button>

          <div className="inline-flex items-center h-8 rounded-lg bg-white/90 border border-[#E6D7E1] divide-x divide-[#E6D7E1] overflow-hidden shrink-0">
            <button
              type="button"
              onClick={onOpenCheatSheet}
              aria-label="Özet kartını aç"
              title="Özet Kartı (PDF / MD)"
              className="hidden sm:inline-flex items-center justify-center w-8 h-full text-[#5A4B5E] hover:text-[#9D174D] hover:bg-[#FAF7F9] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleZen}
              aria-pressed={zenMode}
              aria-label={zenMode ? 'Odak modundan çık' : 'Odak Modu (Zen Mode)'}
              title={zenMode ? 'Odak Modundan Çık' : 'Odak Modu (Zen Mode)'}
              className={`hidden md:inline-flex items-center justify-center w-8 h-full transition-colors cursor-pointer ${
                zenMode
                  ? 'bg-[#FDF2F8] text-[#881337]'
                  : 'text-[#5A4B5E] hover:text-[#9D174D] hover:bg-[#FAF7F9]'
              }`}
            >
              <Focus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenAppearance}
              aria-label="Punto, renk ve yazı stili ayarlarını aç"
              title="Punto, Renk Paleti ve Yazı Stili (Aa)"
              className="inline-flex items-center justify-center w-8 h-full text-[#5A4B5E] hover:text-[#9D174D] hover:bg-[#FAF7F9] transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isDark ? 'Aydınlık temaya geç' : 'Editoryal gece moduna geç'}
              title={isDark ? 'Aydınlık Tema' : 'Editoryal Gece Modu'}
              className="inline-flex items-center justify-center w-8 h-full text-[#5A4B5E] hover:text-[#9D174D] hover:bg-[#FAF7F9] transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {cloudUser ? (
            <div className="inline-flex items-center h-8 rounded-lg bg-[#FDF2F8] border border-[#FBCFE8] divide-x divide-[#FBCFE8] overflow-hidden shrink-0">
              <span
                title={`${cloudUser.displayName ?? 'Hesabın'} · Bulut kaydı aktif`}
                className="inline-flex items-center gap-1.5 px-2.5 h-full text-xs font-medium text-[#881337] max-w-[110px]"
              >
                <Cloud className="w-3.5 h-3.5 text-[#9D174D] shrink-0" aria-hidden="true" />
                <span className="truncate hidden sm:inline">
                  {(cloudUser.displayName ?? 'Hesabım').split(' ')[0]}
                </span>
              </span>
              <button
                type="button"
                onClick={onSignOut}
                disabled={authBusy}
                aria-label="Oturumu kapat"
                title="Oturumu Kapat"
                className="inline-flex items-center justify-center w-8 h-full text-[#881337] hover:bg-[#FCE7F3] transition-colors cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={authBusy}
              aria-label="Google ile giriş yap ve verilerini buluta kaydet"
              title="Google ile Giriş Yap (Bulut Veritabanı)"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 text-xs font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{authBusy ? 'Bağlanıyor...' : 'Giriş Yap'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Clean Mobile & Tablet Page Switcher */}
      <nav
        aria-label="Mobil çalışma alanları"
        className="xl:hidden border-t border-[#EFE5EC] px-4 py-2 overflow-x-auto flex items-center gap-1.5"
      >
        {WORKSPACE_NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#9D174D] text-white font-medium'
                  : 'bg-white border border-[#E6D7E1] text-[#5A4B5E]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* 2px Burgundy Reading Progress Line */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[#9D174D] transition-[width] duration-100 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>
    </header>
  );
};
