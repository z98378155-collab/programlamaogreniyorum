import React, { useState } from 'react';
import { LogOut, Moon, Server, Sun } from 'lucide-react';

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
  const [imgFailed, setImgFailed] = useState(false);

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF7F9] text-[#231926] px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#9D174D] text-white flex items-center justify-center">
            <Server className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-display text-base font-semibold text-[#1F1622]">KodAtölyesi</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex flex-col overflow-hidden bg-[#FAF7F9] text-[#231926]">
      {/* Full-Bleed Architectural Backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {!imgFailed ? (
          <img
            src="/src/assets/images/hero_engineering_backdrop_1796392686284.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#F7EEF3] via-[#FAF7F9] to-[#EFE3EC]" />
        )}

        {/* Executive Translucent Veil */}
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            isDark
              ? 'bg-gradient-to-br from-[#140E17]/90 via-[#1C1321]/84 to-[#261222]/86'
              : 'bg-gradient-to-br from-[#FAF7F9]/88 via-[#FCF6F9]/80 to-[#F2E6EE]/84'
          }`}
        />
      </div>

      {/* Minimal Corporate Header */}
      <header className="relative z-10 w-full border-b border-black/[0.05] dark:border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="w-7 h-7 rounded-lg bg-[#9D174D] text-white inline-flex items-center justify-center">
              <Server className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span
              className={`font-display text-lg font-semibold tracking-tight ${
                isDark ? 'text-[#FAF5F8]' : 'text-[#1F1622]'
              }`}
            >
              KodAtölyesi
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Aydınlık temaya geç' : 'Gece moduna geç'}
            title={isDark ? 'Aydınlık Tema' : 'Gece Modu'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg backdrop-blur-md border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/8 border-white/12 text-[#F5E8F0] hover:bg-white/14'
                : 'bg-white/80 border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D]'
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Centered Corporate Backend Sign-In Panel */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div
          className={`w-full max-w-[440px] rounded-2xl backdrop-blur-xl border p-8 sm:p-10 space-y-7 transition-colors ${
            isDark
              ? 'bg-[#1B131F]/92 border-white/12 shadow-[0_24px_64px_rgba(0,0,0,0.48)]'
              : 'bg-white/92 border-[#E6D7E1] shadow-[0_24px_60px_rgba(31,22,34,0.08)]'
          }`}
        >
          {/* Corporate Identity & Concise Value Proposition */}
          <div className="space-y-3 text-left">
            <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#9D174D]">
              Backend Geliştirme Platformu
            </p>
            <h1
              className={`font-display text-[28px] sm:text-3xl font-semibold tracking-tight leading-[1.18] [text-wrap:balance] ${
                isDark ? 'text-[#FAF5F8]' : 'text-[#1F1622]'
              }`}
            >
              Çalışma alanına giriş yap
            </h1>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? 'text-[#C6B6C5]' : 'text-[#5A4B5E]'
              }`}
            >
              API mimarisi, veri tabanı yönetimi, sunucu tarafı diller ve kurumsal sistem güvenliği
              için tek çalışma ortamı.
            </p>
          </div>

          {/* Action Area */}
          {unverifiedEmail ? (
            <div className="space-y-4">
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? 'text-[#E3D4E0]' : 'text-[#5A4B5E]'
                }`}
              >
                <strong>{unverifiedEmail}</strong> hesabı doğrulanmamış görünüyor. Devam etmek
                için doğrulanmış bir Google hesabıyla oturum aç.
              </p>
              <button
                type="button"
                onClick={onSignOut}
                className="w-full h-11 px-5 rounded-xl border border-[#E6D7E1] bg-white text-sm font-medium text-[#1F1622] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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
                className="w-full h-12 px-5 rounded-xl bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-3 shadow-[0_8px_22px_rgba(157,23,77,0.22)] cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.71 4.35-5.27 4.35-3.17 0-5.76-2.63-5.76-5.88s2.59-5.88 5.76-5.88c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.15 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.21 3.2 12.17s4.01 8.97 8.97 8.97c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.27z"
                  />
                </svg>
                <span>{authBusy ? 'Bağlanıyor...' : 'Google Hesabı ile Giriş Yap'}</span>
              </button>

              <p
                className={`text-[11px] leading-relaxed ${
                  isDark ? 'text-[#9A889B]' : 'text-[#7A6880]'
                }`}
              >
                Tüm eğitim modülleri ve kişisel bulut kaydı yalnızca oturum açmış üyelere açıktır.
              </p>
            </div>
          )}

          {/* Quiet Corporate Footer Metadata */}
          <div
            className={`pt-4 border-t flex items-center justify-between text-[11px] font-mono ${
              isDark ? 'border-white/10 text-[#9A889B]' : 'border-[#EFE5EC] text-[#7A6880]'
            }`}
          >
            <span>API · SQL · .NET · PHP · Güvenlik</span>
            <span>Bulut Senkronizasyon</span>
          </div>
        </div>
      </main>
    </div>
  );
};
