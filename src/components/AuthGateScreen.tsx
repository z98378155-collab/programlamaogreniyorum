import React from 'react';
import { LogOut, Moon, Sun, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { PWAInstallButton } from './PWAInstallButton';

interface AuthGateScreenProps {
  authReady: boolean;
  authBusy: boolean;
  unverifiedEmail?: string | null;
  isDark: boolean;
  onToggleDark: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onContinueOffline: () => void;
}

export const AuthGateScreen: React.FC<AuthGateScreenProps> = ({
  authReady,
  authBusy,
  unverifiedEmail,
  isDark,
  onToggleDark,
  onSignIn,
  onSignOut,
  onContinueOffline,
}) => {
  const isOnline = useOnlineStatus();

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FCF9FB] text-[#231926] px-6">
        <span className="font-display text-lg font-medium text-[#1F1622]">KodAtölyesi</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col engineering-grid-bg text-[#231926]">
      {/* Minimal Corporate Header */}
      <header className="w-full border-b border-[#EFE7EC]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-3">
          <span className="font-display text-lg font-medium tracking-tight text-[#1F1622]">
            KodAtölyesi
          </span>

          <div className="flex items-center gap-2">
            <PWAInstallButton compact showGuideWhenUnavailable />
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
          </div>
        </div>
      </header>

      {/* Centered Serene Sign-In Panel */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px] rounded-xl bg-white border border-[#EFE7EC] p-8 sm:p-10 space-y-7">
          <div className="space-y-3 text-left">
            <p className="text-xs font-medium text-[#9D174D]">
              Full Stack ve Siber Güvenlik Platformu
            </p>
            <h1 className="font-display text-2xl sm:text-[28px] font-medium tracking-tight leading-[1.2] text-[#1F1622] [text-wrap:balance]">
              Çalışma alanına giriş yap
            </h1>
            <p className="text-sm leading-relaxed text-[#5E5262]">
              React, Next.js, TypeScript, Node.js, REST/GraphQL, JWT/OAuth, Docker ve siber güvenlik
              modüllerine bulut senkronlu veya tamamen internetsiz eriş.
            </p>
          </div>

          {!isOnline && (
            <div className="p-3.5 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] flex items-start gap-2.5 text-xs text-[#881337]">
              <WifiOff className="w-4 h-4 shrink-0 mt-0.5 text-[#9D174D]" aria-hidden="true" />
              <span>
                Şu an internet bağlantısı yok. Aşağıdan çevrimdışı mod ile tüm derslere, kod
                editörüne ve notlarına hemen devam edebilirsin.
              </span>
            </div>
          )}

          {unverifiedEmail ? (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#5E5262]">
                <strong>{unverifiedEmail}</strong> hesabı doğrulanmamış görünüyor. Devam etmek için
                doğrulanmış bir Google hesabıyla oturum açabilir veya çevrimdışı modu kullanabilirsin.
              </p>
              <button
                type="button"
                onClick={onSignOut}
                className="w-full h-11 px-5 rounded-lg border border-[#EFE7EC] bg-white text-sm font-medium text-[#1F1622] hover:border-[#D4B8C7] hover:text-[#881337] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Farklı Hesap Seç</span>
              </button>
              <button
                type="button"
                onClick={onContinueOffline}
                className="w-full h-11 px-5 rounded-lg bg-[#FDF2F8] border border-[#E6D7E1] hover:border-[#9D174D] text-sm font-medium text-[#881337] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <WifiOff className="w-4 h-4" aria-hidden="true" />
                <span>Çevrimdışı Modda Devam Et</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {isOnline && (
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={authBusy}
                  className="w-full h-11 px-5 rounded-lg bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-medium transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.71 4.35-5.27 4.35-3.17 0-5.76-2.63-5.76-5.88s2.59-5.88 5.76-5.88c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.15 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.21 3.2 12.17s4.01 8.97 8.97 8.97c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.27z"
                    />
                  </svg>
                  <span>{authBusy ? 'Bağlanıyor...' : 'Google Hesabı ile Giriş Yap'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onContinueOffline}
                className={`w-full h-11 px-5 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                  isOnline
                    ? 'bg-[#FAF7F9] border border-[#E6D7E1] text-[#231926] hover:border-[#9D174D] hover:text-[#881337]'
                    : 'bg-[#9D174D] hover:bg-[#831843] text-white'
                }`}
              >
                <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>İnternetsiz / Çevrimdışı Devam Et</span>
              </button>

              <p className="text-[11px] leading-relaxed text-[#6E6073]">
                Çevrimdışı modda tüm dersler, kod çalıştırıcı ve notların cihazında güvenle
                saklanır; internet gelince Google hesabınla eşitleyebilirsin.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#EFE7EC] flex items-center justify-between text-[11px] text-[#6E6073]">
            <span>React · Next · TS · Node · Docker</span>
            <span>Çevrimdışı + Bulut</span>
          </div>
        </div>
      </main>
    </div>
  );
};
