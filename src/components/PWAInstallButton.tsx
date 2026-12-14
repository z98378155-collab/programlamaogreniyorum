import React, { useState } from 'react';
import { CheckCircle2, Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { toast } from 'sonner';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  showGuideWhenUnavailable?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  showGuideWhenUnavailable = false,
}) => {
  const { isInstallable, isInstalled, isIOS, offlineReady, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Automatically hide when already running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        toast.success('KodAtölyesi cihazına kuruldu — artık internet olmadan da açabilirsin!');
      }
      return;
    }
    setShowGuideModal(true);
  };

  const shouldRenderButton = isInstallable || isIOS || showGuideWhenUnavailable;
  if (!shouldRenderButton) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void handleInstallClick()}
        title="İnternetsiz kullanım için uygulamayı telefonuna veya bilgisayarına yükle"
        className={
          compact
            ? 'inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg bg-[#FDF2F8] border border-[#E6D7E1] text-xs font-medium text-[#881337] hover:border-[#9D174D] hover:bg-[#FCE7F3] transition-colors cursor-pointer whitespace-nowrap shrink-0'
            : 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#9D174D] hover:bg-[#831843] text-white text-xs font-medium shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0'
        }
      >
        {isIOS ? (
          <Share className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span className={compact ? 'hidden md:inline' : ''}>
          {isInstallable
            ? 'Uygulamayı Yükle'
            : isIOS
              ? 'Ana Ekrana Ekle'
              : 'Çevrimdışı Kur'}
        </span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-[#E6D7E1] p-6 shadow-2xl space-y-5 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9D174D] inline-flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Çevrimdışı Uygulama Kurulumu</span>
                </span>
                <h3
                  id="pwa-install-guide-title"
                  className="font-display text-lg font-semibold text-[#1F1622]"
                >
                  KodAtölyesi&apos;ni Cihazına Yükle
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Kapat"
                className="p-1.5 rounded-lg text-[#6E6073] hover:text-[#1F1622] hover:bg-[#FAF7F9] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {offlineReady && (
              <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center gap-2.5 text-xs text-[#065F46]">
                <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                <span>
                  Tüm dersler, kod çalıştırıcı ve bilgi bankası çevrimdışı kullanım için önbelleğe
                  alındı.
                </span>
              </div>
            )}

            <div className="space-y-3 text-xs sm:text-sm text-[#35283A] leading-relaxed">
              {isIOS ? (
                <ol className="space-y-2.5 list-decimal list-inside">
                  <li>
                    Safari alt çubuğundaki <strong>Paylaş</strong> simgesine dokun.
                  </li>
                  <li>
                    Açılan menüde aşağı kaydırıp <strong>Ana Ekrana Ekle</strong> seçeneğine dokun.
                  </li>
                  <li>
                    Sağ üstten <strong>Ekle</strong> diyerek tamamla. Artık internet ve mobil veri
                    kapalıyken bile uygulama gibi açabilirsin.
                  </li>
                </ol>
              ) : (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC] space-y-1">
                    <p className="font-semibold text-[#1F1622] text-xs">
                      Android (Chrome / Edge)
                    </p>
                    <p className="text-xs text-[#45384B]">
                      Sağ üstteki <strong>⋮ Menü</strong> simgesine dokun ve{' '}
                      <strong>Ana ekrana ekle / Uygulamayı yükle</strong> seçeneğini onayla.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC] space-y-1">
                    <p className="font-semibold text-[#1F1622] text-xs">
                      iPhone / iPad (Safari)
                    </p>
                    <p className="text-xs text-[#45384B]">
                      Alt çubuktaki <strong>Paylaş</strong> butonuna basıp{' '}
                      <strong>Ana Ekrana Ekle</strong> seçeneğini kullan.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#EFE5EC] space-y-1">
                    <p className="font-semibold text-[#1F1622] text-xs">
                      Bilgisayar (Chrome / Edge)
                    </p>
                    <p className="text-xs text-[#45384B]">
                      Adres çubuğunun sağındaki <strong>Yükle</strong> simgesine tıkla; masaüstüne
                      uygulama olarak eklenir ve internetsiz çalışır.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#9D174D] hover:bg-[#831843] text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Anladım
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#881337] border border-[#F472B6]/40 px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#FBCFE8] shrink-0" aria-hidden="true" />
      <span>Çevrimdışı Mod — Önbellekteki tüm dersler ve yerel kayıtların aktif.</span>
    </div>
  );
};
