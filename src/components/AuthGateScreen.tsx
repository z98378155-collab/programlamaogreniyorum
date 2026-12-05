import React from 'react';
import { LogOut, Moon, Sun } from 'lucide-react';

interface AuthGateScreenProps {
  authReady: boolean;
  authBusy: boolean;
  unverifiedEmail?: string | null;
  isDark: boolean;
  onToggleDark: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

export const AuthGateScreen: React.FC<AuthGateScreenProps> = ({
  authReady,
  authBusy,
  unverifiedEmail,
  isDark,
  onToggleDark,
  onSignIn,
  onSignOut,
}) => {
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
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-display text-lg font-medium tracking-tight text-[#1F1622]">
            KodAtölyesi
          </span>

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
      </header>

      {/* Centered Serene Sign-In Panel */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px] rounded-xl bg-white border border-[#EFE7EC] p-8 sm:p-10 space-y-7">
          <div className="space-y-3 text-left">
            <p className="text-xs font-medium text-[#9D174D]">
              Backend Geliştirme Platformu
            </p>
            <h1 className="font-display text-2xl sm:text-[28px] font-medium tracking-tight leading-[1.2] text-[#1F1622] [text-wrap:balance]">
              Çalışma alanına giriş yap
            </h1>
            <p className="text-sm leading-relaxed text-[#5E5262]">
              REST API, SQL, sunucu tarafı diller ve sistem güvenliği modüllerine erişmek için
              oturum aç.
            </p>
          </div>

          {unverifiedEmail ? (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#5E5262]">
                <strong>{unverifiedEmail}</strong> hesabı doğrulanmamış görünüyor. Devam etmek için
                doğrulanmış bir Google hesabıyla oturum aç.
              </p>
              <button
                type="button"
                onClick={onSignOut}
                className="w-full h-11 px-5 rounded-lg border border-[#EFE7EC] bg-white text-sm font-medium text-[#1F1622] hover:border-[#D4B8C7] hover:text-[#881337] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Farklı Hesap Seç</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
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

              <p className="text-[11px] leading-relaxed text-[#6E6073]">
                Tüm modüller ve kişisel bulut kaydı yalnızca oturum açmış üyelere açıktır.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#EFE7EC] flex items-center justify-between text-[11px] text-[#6E6073]">
            <span>API · SQL · .NET · PHP · Güvenlik</span>
            <span>Bulut Kayıt</span>
          </div>
        </div>
      </main>
    </div>
  );
};
