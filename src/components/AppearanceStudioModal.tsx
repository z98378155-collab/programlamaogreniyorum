import React from 'react';
import {
  AlignLeft,
  Check,
  Minus,
  Moon,
  Palette,
  Plus,
  RotateCcw,
  Sun,
  Type,
  X,
} from 'lucide-react';

export type PaletteId = 'rose' | 'lavender' | 'emerald' | 'sapphire' | 'terracotta';
export type FontStyleId = 'editorial' | 'modern' | 'soft' | 'classic' | 'mono';
export type LineSpacingId = 'compact' | 'normal' | 'relaxed';

export interface AppearanceSettings {
  fontSizePx: number;
  palette: PaletteId;
  fontStyle: FontStyleId;
  lineSpacing: LineSpacingId;
}

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  fontSizePx: 16,
  palette: 'rose',
  fontStyle: 'editorial',
  lineSpacing: 'normal',
};

const PALETTES: {
  id: PaletteId;
  name: string;
  subtitle: string;
  primaryHex: string;
  softHex: string;
}[] = [
  {
    id: 'rose',
    name: 'Gül & Bordo',
    subtitle: 'İmza editoryal tema',
    primaryHex: '#9D174D',
    softHex: '#FDF2F8',
  },
  {
    id: 'lavender',
    name: 'Lavanta & Erik',
    subtitle: 'Yumuşak mor vurgu',
    primaryHex: '#6D28D9',
    softHex: '#F5F3FF',
  },
  {
    id: 'emerald',
    name: 'Zümrüt & Adaçayı',
    subtitle: 'Ferah botanik ton',
    primaryHex: '#047857',
    softHex: '#ECFDF5',
  },
  {
    id: 'sapphire',
    name: 'Safir & Gece',
    subtitle: 'Klasik mühendislik mavisi',
    primaryHex: '#1D4ED8',
    softHex: '#EFF6FF',
  },
  {
    id: 'terracotta',
    name: 'Bakır & Şeftali',
    subtitle: 'Sıcak rose-gold tonu',
    primaryHex: '#C2410C',
    softHex: '#FFF7ED',
  },
];

const FONT_STYLES: {
  id: FontStyleId;
  name: string;
  description: string;
  previewFamily: string;
}[] = [
  {
    id: 'editorial',
    name: 'Editoryal (Varsayılan)',
    description: 'Fraunces başlıklar + Jakarta gövde',
    previewFamily: '"Fraunces", Georgia, serif',
  },
  {
    id: 'modern',
    name: 'Modern Geometrik',
    description: 'Plus Jakarta Sans · temiz arayüz',
    previewFamily: '"Plus Jakarta Sans", sans-serif',
  },
  {
    id: 'soft',
    name: 'Yumuşak Modern',
    description: 'Nunito · yuvarlatılmış, göz yormayan',
    previewFamily: '"Nunito", sans-serif',
  },
  {
    id: 'classic',
    name: 'Klasik Kitap (Serif)',
    description: 'Lora · uzun ders notları için ideal',
    previewFamily: '"Lora", Georgia, serif',
  },
  {
    id: 'mono',
    name: 'Geliştirici (Mono)',
    description: 'JetBrains Mono · teknik stüdyo',
    previewFamily: '"JetBrains Mono", monospace',
  },
];

const FONT_SIZE_PRESETS = [
  { label: 'Küçük', px: 14 },
  { label: 'Standart', px: 16 },
  { label: 'Rahat', px: 18 },
  { label: 'Büyük', px: 20 },
  { label: 'Çok Büyük', px: 22 },
];

interface AppearanceStudioModalProps {
  open: boolean;
  onClose: () => void;
  settings: AppearanceSettings;
  isDark: boolean;
  onChange: (next: AppearanceSettings) => void;
  onToggleDark: () => void;
  onReset: () => void;
}

export const AppearanceStudioModal: React.FC<AppearanceStudioModalProps> = ({
  open,
  onClose,
  settings,
  isDark,
  onChange,
  onToggleDark,
  onReset,
}) => {
  if (!open) return null;

  const setFontSize = (px: number) => {
    const clamped = Math.max(13, Math.min(24, px));
    onChange({ ...settings, fontSizePx: clamped });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#160F19]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Görünüm, Punto, Renk ve Yazı Stili Ayarları"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-[#E6D7E1] shadow-[0_24px_60px_rgba(22,15,25,0.32)]">
        {/* Header */}
        <div className="sticky top-0 z-10 px-6 py-4 bg-white/95 backdrop-blur border-b border-[#EFE5EC] flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D174D] flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kişisel Okuma & Tasarım Stüdyosu</span>
            </span>
            <h2 className="font-display text-xl font-semibold text-[#1F1622]">
              Punto, Renk Paleti ve Yazı Stili
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="p-1.5 rounded-lg text-[#6B5A70] hover:text-[#231926] hover:bg-[#FAF7F9] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-7">
          {/* 1. PUNTO (YAZI BOYUTU) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                <span>Punto (Yazı Boyutu)</span>
              </span>
              <span className="font-mono text-xs font-semibold text-[#9D174D] tabular-nums">
                {settings.fontSizePx} px ({Math.round((settings.fontSizePx / 16) * 100)}%)
              </span>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
              <button
                type="button"
                onClick={() => setFontSize(settings.fontSizePx - 1)}
                disabled={settings.fontSizePx <= 13}
                aria-label="Puntoyu küçült"
                className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-semibold text-[#231926] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>A−</span>
              </button>

              <input
                type="range"
                min={13}
                max={24}
                step={1}
                value={settings.fontSizePx}
                onChange={(e) => setFontSize(Number(e.target.value))}
                aria-label="Yazı boyutu kaydırıcısı"
                className="flex-1 accent-[#9D174D]"
              />

              <button
                type="button"
                onClick={() => setFontSize(settings.fontSizePx + 1)}
                disabled={settings.fontSizePx >= 24}
                aria-label="Puntoyu büyüt"
                className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-semibold text-[#231926] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer"
              >
                <span>A+</span>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {FONT_SIZE_PRESETS.map((preset) => {
                const active = settings.fontSizePx === preset.px;
                return (
                  <button
                    key={preset.px}
                    type="button"
                    onClick={() => setFontSize(preset.px)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-white text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                    }`}
                  >
                    {preset.label} ({preset.px}px)
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. RENK PALETİ & AYDINLIK/GECE MODU */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                <span>Renk Paleti ve Zemin Modu</span>
              </span>

              <button
                type="button"
                onClick={onToggleDark}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] text-xs font-medium text-[#231926] hover:border-[#9D174D] cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                    <span>Aydınlık Mod</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                    <span>Editoryal Gece Modu</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {PALETTES.map((pal) => {
                const active = settings.palette === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onChange({ ...settings, palette: pal.id })}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'border-[#9D174D] bg-[#FDF2F8]'
                        : 'border-[#E6D7E1] bg-white hover:border-[#9D174D]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg shrink-0 border border-black/10 flex items-center justify-center"
                        style={{ backgroundColor: pal.primaryHex }}
                      >
                        {active && <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-[#1F1622] block truncate">
                          {pal.name}
                        </span>
                        <span className="text-[11px] text-[#6B5A70] block truncate">
                          {pal.subtitle}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. YAZI STİLİ (FONT AİLESİ) */}
          <section className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>Yazı Stili (Font Ailesi)</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FONT_STYLES.map((font) => {
                const active = settings.fontStyle === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => onChange({ ...settings, fontStyle: font.id })}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                      active
                        ? 'border-[#9D174D] bg-[#FDF2F8]'
                        : 'border-[#E6D7E1] bg-white hover:border-[#9D174D]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-sm font-semibold text-[#1F1622]"
                        style={{ fontFamily: font.previewFamily }}
                      >
                        {font.name}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <span className="text-[11px] text-[#6B5A70] block">{font.description}</span>
                    <p
                      className="text-xs text-[#2D2231] pt-1 border-t border-[#EFE5EC]"
                      style={{ fontFamily: font.previewFamily }}
                    >
                      Geleceğin mühendisi için temiz kod · ğüşıöç
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. SATIR ARALIĞI */}
          <section className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B5A70] flex items-center gap-1.5">
              <AlignLeft className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>Satır Aralığı (Okuma Rahatlığı)</span>
            </span>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'compact' as const, label: 'Sıkı', desc: 'Ekranda daha fazla içerik' },
                { id: 'normal' as const, label: 'Normal', desc: 'Dengeli standart okuma' },
                { id: 'relaxed' as const, label: 'Ferah', desc: 'Uzun ders notları için rahat' },
              ].map((sp) => {
                const active = settings.lineSpacing === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onChange({ ...settings, lineSpacing: sp.id })}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#9D174D] text-white border-[#9D174D]'
                        : 'bg-[#FAF7F9] text-[#231926] border-[#E6D7E1] hover:border-[#9D174D]'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{sp.label}</span>
                    <span
                      className={`text-[11px] block mt-0.5 ${
                        active ? 'text-white/85' : 'text-[#6B5A70]'
                      }`}
                    >
                      {sp.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Live Confirmation Footer */}
          <div className="pt-3 border-t border-[#EFE5EC] flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#6B5A70]">
              Tüm tercihler tarayıcına otomatik kaydedilir ve sayfanın tamamına anında uygulanır.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer"
            >
              Tamamlandı
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
