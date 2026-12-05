import React, { useState } from 'react';
import { Code2, Lock, LogOut, Moon, ShieldCheck, Sun } from 'lucide-react';

interface AuthGateScreenProps {
  authReady: boolean;
  authBusy: boolean;
  unverifiedEmail?: string | null;
  isDark: boolean;
  onToggleDark: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

const PREVIEW_HIGHLIGHTS = [
  {
    index: '01.',
    title: '8 Programlama Dili & Algoritma Stüdyosu',
    description:
      'C, C++, C#, Java, Python, JavaScript, PHP ve SQL konu anlatımları, adım adım algoritma simülasyonları ve kod çalıştırma alanı.',
  },
  {
    index: '02.',
    title: 'Siber Güvenlik & Yazılım Mühendisliği',
    description:
      '27 modüllü siber güvenlik akademisi, 13 bölümlü yazılım mühendisliği müfredatı, hata avı vakaları ve öz değerlendirme testleri.',
  },
  {
    index: '03.',
    title: 'Kapsamlı Mühendislik Bilgi Bankası',
    description:
      'Veri tabanları, bulut/Git dağıtım rehberleri, güncel yapay zeka araçları, C#/.NET mimarisi ve kendi özel bilgi kayıtların.',
  },
  {
    index: '04.',
    title: 'Kişiye Özel Güvenli Bulut Alanı',
    description:
      'Tamamladığın dersler, çalışma notların, yıldızlı konuların ve tema tercihlerin yalnızca kendi hesabınla erişilebilir biçimde saklanır.',
  },
];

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
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF7F9] text-[#231926] px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-11 h-11 rounded-xl bg-[#9D174D] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(157,23,77,0.2)]">
            <Code2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold text-[#1F1622]">KodAtölyesi</p>
            <p className="text-xs text-[#6B5A70]">Oturum durumu doğrulanıyor...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F9] text-[#231926]">
      {/* Minimal Clean Top Bar */}
      <header className="border-b border-[#E6D7E1] bg-white/85 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="w-8 h-8 rounded-lg bg-[#9D174D] text-white inline-flex items-center justify-center">
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-[#1F1622]">
              KodAtölyesi
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isDark ? 'Aydınlık temaya geç' : 'Gece moduna geç'}
              title={isDark ? 'Aydınlık Tema' : 'Gece Modu'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onSignIn}
              disabled={authBusy}
              className="px-4 h-9 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {authBusy ? 'Bağlanıyor...' : 'Giriş Yap'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Split Auth Gate */}
      <main className="flex-1 flex items-center py-12 lg:py-16">
        <div className="max-w-[1200px] w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Overview */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-mono text-[#9D174D] tracking-[0.08em]">
                Üyelere Özel Çalışma Stüdyosu · Kişisel Bulut Kaydı
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#1F1622] leading-[1.14] max-w-xl [text-wrap:balance]">
                Mühendislik stüdyosuna erişmek için hesabınla giriş yap.
              </h1>

              <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed max-w-xl">
                KodAtölyesi’ndeki tüm ders içerikleri, kod çalıştırma ortamı, Siber Güvenlik ve
                Yazılım Mühendisliği akademileri ile Bilgi Bankası yalnızca kayıtlı kullanıcılar
                içindir. Tek adımda kayıt olup kendi çalışma alanına anında geçebilirsin.
              </p>
            </div>

            {/* Clean Hairline-Separated Feature Index (No Nested Card Clutter) */}
            <div className="divide-y divide-[#E6D7E1] border-t border-b border-[#E6D7E1]">
              {PREVIEW_HIGHLIGHTS.map((item) => (
                <div key={item.index} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-[#9D174D] pt-0.5 tabular-nums shrink-0">
                    {item.index}
                  </span>
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold text-[#1F1622] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[#5A4B5E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Single-Elevation Auth Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-2xl bg-white border border-[#E6D7E1] overflow-hidden flex flex-col justify-between shadow-[0_14px_40px_rgba(31,22,34,0.06)]">
              {/* Top Visual Header */}
              <div className="relative h-48 sm:h-52 w-full bg-[#241728] overflow-hidden">
                {!imgFailed ? (
                  <img
                    src="/src/assets/images/hero_engineering_backdrop_1796392686284.jpg"
                    alt="KodAtölyesi mühendislik çalışma stüdyosu"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#3A162D] via-[#241728] to-[#160F19] flex items-center justify-center">
                    <Code2 className="w-12 h-12 text-[#F472B6]/40" aria-hidden="true" />
                  </div>
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1622]/85 via-[#1F1622]/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBCFE8]">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kayıtlı Üye Erişimi</span>
                  </span>
                  <p className="font-display text-xl font-semibold leading-snug">
                    Kişisel Mühendislik Alanını Aç
                  </p>
                </div>
              </div>

              {/* Auth Action Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                {unverifiedEmail ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] space-y-2">
                      <p className="text-sm font-semibold text-[#881337]">
                        E-posta Doğrulaması Gerekli
                      </p>
                      <p className="text-xs text-[#5A4B5E] leading-relaxed">
                        <strong className="text-[#1F1622]">{unverifiedEmail}</strong> hesabının
                        e-posta adresi henüz doğrulanmamış görünüyor. Güvenli erişim için
                        doğrulanmış bir Google hesabıyla giriş yapabilirsin.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onSignOut}
                      className="w-full h-11 px-4 rounded-xl border border-[#E6D7E1] bg-[#FAF7F9] text-sm font-medium text-[#1F1622] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      <span>Farklı Hesapla Giriş Yap</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-semibold text-[#1F1622]">
                        Kayıt Ol veya Giriş Yap
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5A4B5E] leading-relaxed">
                        İlk kez giriş yaptığında hesabın otomatik oluşturulur; ders ilerlemen,
                        notların ve bilgi arşivin bulutta güvenle saklanır.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onSignIn}
                      disabled={authBusy}
                      className="w-full h-12 px-5 rounded-xl bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-3 shadow-[0_10px_24px_rgba(157,23,77,0.22)] cursor-pointer disabled:opacity-60"
                    >
                      <svg
                        className="w-4 h-4 shrink-0"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          fill="currentColor"
                          d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.71 4.35-5.27 4.35-3.17 0-5.76-2.63-5.76-5.88s2.59-5.88 5.76-5.88c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.15 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.21 3.2 12.17s4.01 8.97 8.97 8.97c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.14-1.27z"
                        />
                      </svg>
                      <span>
                        {authBusy ? 'Google Hesabına Bağlanıyor...' : 'Google ile Kayıt Ol / Giriş Yap'}
                      </span>
                    </button>

                    <div className="pt-4 border-t border-[#EFE5EC] flex items-start gap-2.5 text-xs text-[#6B5A70] leading-relaxed">
                      <ShieldCheck
                        className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Üye olmadan ders içeriklerine ve çalışma araçlarına erişim kapalıdır.
                        Verilerin yalnızca senin doğrulanan hesabına özel olarak korunur.
                      </span>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-[#EFE5EC] flex items-center justify-between text-[11px] text-[#6B5A70]">
                  <span>8 Programlama Dili · 27 Siber Modül · 13 Mühendislik Bölümü</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
