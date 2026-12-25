import React, { useEffect, useRef, useState } from 'react';
import {
  CloudUpload,
  FileText,
  Focus,
  LogOut,
  Moon,
  Palette,
  Search,
  SlidersHorizontal,
  Sun,
  Timer,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

export type WorkspacePage =
  | 'home'
  | 'fullstack'
  | 'backend-lab'
  | 'knowledge'
  | 'lessons'
  | 'linux'
  | 'apps'
  | 'cyber'
  | 'engineering'
  | 'practice'
  | 'tools';

export const WORKSPACE_NAV_ITEMS: { id: WorkspacePage; label: string }[] = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'cyber', label: 'Güvenlik' },
  { id: 'backend-lab', label: 'API & SQL' },
  { id: 'linux', label: 'Linux' },
  { id: 'lessons', label: 'Diller' },
  { id: 'knowledge', label: 'Bilgi Bankası' },
  { id: 'engineering', label: 'Mimari' },
  { id: 'practice', label: 'Pratik' },
  { id: 'tools', label: 'Araçlar' },
  { id: 'apps', label: 'Altyapı' },
];

const PRIMARY_NAV_ITEMS: { id: WorkspacePage; label: string }[] = [
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'cyber', label: 'Güvenlik' },
  { id: 'backend-lab', label: 'API & SQL' },
  { id: 'linux', label: 'Linux' },
  { id: 'lessons', label: 'Diller' },
  { id: 'engineering', label: 'Mimari' },
  { id: 'knowledge', label: 'Bilgi Bankası' },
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
  syncingCorpus?: boolean;
  syncedDocsCount?: number;
  totalDocsCount?: number;
  onSyncCloud?: () => void;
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
  syncingCorpus = false,
  syncedDocsCount = 0,
  totalDocsCount = 40,
  onSyncCloud,
  onSignIn,
  onSignOut,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FCF9FB]/95 backdrop-blur-md border-b border-[#EFE7EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Clean Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectPage('home')}
          className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#1F1622] hover:text-[#9D174D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9D174D]"
        >
          KodAtölyesi
        </button>

        {/* Zone 2: Clean Unboxed Typographic Nav Links */}
        <nav
          aria-label="Çalışma alanları"
          className="hidden lg:flex items-center gap-4"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              activePage === item.id || (item.id === 'tools' && activePage === 'apps');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#881337] font-semibold'
                    : 'text-[#5E5262] font-medium hover:text-[#1F1622]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#9D174D] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Calm Minimal Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <PWAInstallButton compact showGuideWhenUnavailable />

          {cloudUser && onSyncCloud && (
            <button
              type="button"
              onClick={onSyncCloud}
              disabled={syncingCorpus}
              title="Tüm Bilgi Bankası dokümanlarını ve ilerlemeni Firestore bulut veritabanıyla senkronize et"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg bg-[#FDF2F8] border border-[#E6D7E1] text-xs font-medium text-[#881337] hover:border-[#9D174D] hover:bg-[#FCE7F3] transition-colors cursor-pointer disabled:opacity-60"
            >
              <CloudUpload
                className={`w-3.5 h-3.5 text-[#9D174D] ${syncingCorpus ? 'animate-pulse' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {syncingCorpus
                  ? 'Senkronize Ediliyor...'
                  : `Senkronize (${syncedDocsCount}/${totalDocsCount})`}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Hızlı arama aç (Ctrl+K)"
            title="Hızlı Arama (Ctrl+K)"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#5E5262] hover:text-[#1F1622] hover:bg-[#F4EEF2] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Aydınlık temaya geç' : 'Gece moduna geç'}
            title={isDark ? 'Aydınlık Tema' : 'Gece Modu'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#5E5262] hover:text-[#1F1622] hover:bg-[#F4EEF2] transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {/* Compact Utility Menu (Pomodoro, Cheat Sheet, Zen, Appearance) */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Çalışma araçları ve görünüm ayarları"
              title="Görünüm ve Çalışma Araçları"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer ${
                menuOpen || pomodoroRunning
                  ? 'bg-[#F7EDF2] text-[#881337]'
                  : 'text-[#5E5262] hover:text-[#1F1622] hover:bg-[#F4EEF2]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white border border-[#EFE7EC] shadow-[0_12px_32px_rgba(31,22,34,0.08)] py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAppearance();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#2D2231] hover:bg-[#FCF9FB] flex items-center gap-2.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>Görünüm, Punto & Palet</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPomodoro();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#2D2231] hover:bg-[#FCF9FB] flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Timer className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                    <span>Odak Sayacı</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6073] tabular-nums">
                    {pomodoroTime}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCheatSheet();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#2D2231] hover:bg-[#FCF9FB] flex items-center gap-2.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>Dil Özet Kartı</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleZen();
                  }}
                  className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-[#2D2231] hover:bg-[#FCF9FB] flex items-center gap-2.5 cursor-pointer"
                >
                  <Focus className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>{zenMode ? 'Odak Modundan Çık' : 'Odak Modu (Zen)'}</span>
                </button>

                {cloudUser && (
                  <>
                    <div className="my-1.5 border-t border-[#EFE7EC]" />
                    <div className="px-3.5 py-1.5 text-[11px] text-[#6E6073] truncate">
                      {cloudUser.displayName ?? 'Hesabım'}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut?.();
                      }}
                      disabled={authBusy}
                      className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#881337] hover:bg-[#FCF9FB] flex items-center gap-2.5 cursor-pointer disabled:opacity-50"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Oturumu Kapat</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {!cloudUser && (
            <button
              type="button"
              onClick={onSignIn}
              disabled={authBusy}
              className="ml-1 px-3.5 h-9 text-xs font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {authBusy ? 'Bağlanıyor...' : 'Giriş Yap'}
            </button>
          )}
        </div>
      </div>

      {/* Clean Mobile & Tablet Page Switcher */}
      <nav
        aria-label="Mobil çalışma alanları"
        className="lg:hidden border-t border-[#EFE7EC] px-4 py-2 overflow-x-auto flex items-center gap-4"
      >
        <button
          type="button"
          onClick={() => onSelectPage('home')}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className={`text-xs whitespace-nowrap shrink-0 cursor-pointer py-1 ${
            activePage === 'home'
              ? 'text-[#881337] font-semibold'
              : 'text-[#5E5262] font-medium'
          }`}
        >
          Ana Sayfa
        </button>
        {PRIMARY_NAV_ITEMS.map((item) => {
          const isActive =
            activePage === item.id || (item.id === 'tools' && activePage === 'apps');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`text-xs whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                isActive ? 'text-[#881337] font-semibold' : 'text-[#5E5262] font-medium'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
