import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Columns2,
  RotateCcw,
  ShieldAlert,
  Terminal,
  XCircle,
} from 'lucide-react';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import { TYPE_CONVERSION_GUIDES } from '../data/typeConversionGuides';
import { highlightCodeLine } from '../lib/syntaxHighlight';
import {
  getCrossLanguageSummary,
  simulateRawValueConversions,
  SIMULATOR_RAW_PRESETS,
  type CastingKind,
  type OperationStatus,
} from '../lib/typeConversionSimulatorEngine';

interface TypeConversionSimulatorProps {
  activeLanguage: LanguageId;
  onSelectLanguage?: (lang: LanguageId) => void;
}

const STATUS_META: Record<
  OperationStatus,
  {
    textClass: string;
    surfaceClass: string;
    borderClass: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  ok: {
    textClass: 'text-[#047857]',
    surfaceClass: 'bg-[#ECFDF5]',
    borderClass: 'border-[#A7F3D0]',
    Icon: CheckCircle2,
  },
  warning: {
    textClass: 'text-[#B45309]',
    surfaceClass: 'bg-[#FAF7F9]',
    borderClass: 'border-[#E6D7E1]',
    Icon: AlertTriangle,
  },
  error: {
    textClass: 'text-[#BE123C]',
    surfaceClass: 'bg-[#FFF1F2]',
    borderClass: 'border-[#FECDD3]',
    Icon: XCircle,
  },
};

export const TypeConversionSimulator: React.FC<TypeConversionSimulatorProps> = ({
  activeLanguage,
  onSelectLanguage,
}) => {
  const [selectedLang, setSelectedLang] = useState<LanguageId>(activeLanguage);
  const [rawValue, setRawValue] = useState<string>("'123.45'");
  const [kindFilter, setKindFilter] = useState<'all' | CastingKind>('all');
  const [showAllLanguages, setShowAllLanguages] = useState<boolean>(false);

  // Stay synced when user switches global language from Hero/Nav
  useEffect(() => {
    setSelectedLang(activeLanguage);
  }, [activeLanguage]);

  const handleLanguageChange = (nextLang: LanguageId) => {
    setSelectedLang(nextLang);
    if (onSelectLanguage) {
      onSelectLanguage(nextLang);
    }
  };

  const profile = LANGUAGES[selectedLang];
  const guide = TYPE_CONVERSION_GUIDES[selectedLang];

  const { parsed, operations } = useMemo(
    () => simulateRawValueConversions(selectedLang, rawValue),
    [selectedLang, rawValue]
  );

  const visibleOperations = useMemo(() => {
    if (kindFilter === 'all') return operations;
    return operations.filter((op) => op.castingKind === kindFilter);
  }, [operations, kindFilter]);

  const counts = useMemo(() => {
    let ok = 0;
    let warning = 0;
    let error = 0;
    for (const op of operations) {
      if (op.status === 'ok') ok++;
      else if (op.status === 'warning') warning++;
      else error++;
    }
    return { ok, warning, error };
  }, [operations]);

  return (
    <div
      id="tur-donusumu-simulatoru"
      className="border border-[#E6D7E1] rounded-2xl bg-[#FAF7F9] overflow-hidden shadow-[0_2px_12px_rgba(35,25,38,0.04)]"
    >
      {/* Top Simulator Header */}
      <div className="px-6 py-5 border-b border-[#E6D7E1] bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-[#9D174D]">
            <Terminal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Canlı Tür Dönüşümü Simülatörü</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-[#231926] [text-wrap:balance]">
            Ham Değer Gir, {profile.name} Dönüşüm Davranışını Anında Test Et
          </h3>
          <p className="text-xs sm:text-sm text-[#5E4E63]">
            Örneğin <code className="font-mono text-[#9D174D]">&apos;123.45&apos;</code>,{' '}
            <code className="font-mono text-[#9D174D]">null</code>,{' '}
            <code className="font-mono text-[#9D174D]">-1</code> veya{' '}
            <code className="font-mono text-[#9D174D]">&apos;48px&apos;</code> yazarak örtük ve açık
            dönüşümlerdeki sonuç, uyarı ve istisnaları canlı gözlemle.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAllLanguages((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto ${
            showAllLanguages
              ? 'bg-[#9D174D] text-white border-[#9D174D]'
              : 'bg-[#FAF7F9] text-[#231926] border-[#DDD0D9] hover:border-[#9D174D]'
          }`}
        >
          <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {showAllLanguages
              ? '8 Dil Özetini Gizle'
              : `Aynı Değeri ${LANGUAGE_ORDER.length} Dilde Gör`}
          </span>
        </button>
      </div>

      {/* Control Deck: Raw Input + Presets + Language Selector */}
      <div className="p-6 lg:p-7 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Raw Value Input & Quick Edge-Case Presets */}
          <div className="lg:col-span-5 bg-white border border-[#E6D7E1] rounded-xl p-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="raw-conversion-input"
                  className="text-xs font-semibold text-[#231926]"
                >
                  Ham Değer (Raw Input)
                </label>
                <button
                  type="button"
                  onClick={() => setRawValue("'123.45'")}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B5A70] hover:text-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Sıfırla</span>
                </button>
              </div>

              <input
                id="raw-conversion-input"
                type="text"
                value={rawValue}
                onChange={(e) => setRawValue(e.target.value)}
                placeholder="Örn: '123.45', 123.45, null, 0, '48px'"
                spellCheck={false}
                className="w-full px-3.5 py-2.5 font-mono text-sm text-[#231926] bg-[#FAF7F9] border border-[#DDD0D9] rounded-lg focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/15"
              />

              <p className="text-xs text-[#6B5A70]">
                Algılanan tür:{' '}
                <span className="font-mono font-semibold text-[#881337]">{parsed.kindLabel}</span>
                <span aria-hidden="true"> · </span>
                <span>Tırnakla metin (&apos;123.45&apos;), tırnaksız sayı veya null gir</span>
              </p>
            </div>

            <div className="space-y-2 pt-1 border-t border-[#EFE5EC]">
              <span className="block text-xs text-[#6B5A70]">Hızlı kenar durum örnekleri:</span>
              <div className="flex flex-wrap gap-1.5">
                {SIMULATOR_RAW_PRESETS.map((preset) => {
                  const active = rawValue === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      title={preset.hint}
                      onClick={() => setRawValue(preset.value)}
                      className={`px-2.5 py-1.5 font-mono text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#9D174D] text-white border-[#9D174D]'
                          : 'bg-[#FAF7F9] text-[#4A3D4F] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Zone: Language Selector & Provided Language Context Card */}
          <div className="lg:col-span-7 bg-white border border-[#E6D7E1] rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#231926]">
                Hedef Programlama Dili
              </span>
              <span className="text-xs font-mono text-[#6B5A70] tabular-nums">
                {profile.typingSystem}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Simülatör dil seçici"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF7F9] border border-[#EFE5EC] rounded-lg"
            >
              {LANGUAGE_ORDER.map((lid) => {
                const isSelected = lid === selectedLang;
                return (
                  <button
                    key={lid}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleLanguageChange(lid)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#9D174D] text-white shadow-sm'
                        : 'text-[#5A4B5E] hover:text-[#231926] hover:bg-white'
                    }`}
                  >
                    {LANGUAGES[lid].name}
                  </button>
                );
              })}
            </div>

            {/* Provided Language Context Summary */}
            <div className="pt-3 border-t border-[#EFE5EC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <p className="font-semibold text-[#881337]">Örtük (Implicit) Kuralı</p>
                <p className="text-[#4A3D4F] leading-relaxed">{profile.implicitSummary}</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[#881337]">Kritik Dil Notu</p>
                <p className="text-[#4A3D4F] leading-relaxed">{guide.simpleAnalogy}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar & Live Diagnostic Tally (Clean Unboxed Metadata) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E6D7E1]">
          <div
            role="tablist"
            aria-label="Dönüşüm türü filtresi"
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#E6D7E1] rounded-lg w-fit"
          >
            {(
              [
                { id: 'all', label: `Tüm İşlemler (${operations.length})` },
                {
                  id: 'implicit',
                  label: `Örtük (${operations.filter((o) => o.castingKind === 'implicit').length})`,
                },
                {
                  id: 'explicit',
                  label: `Açık (${operations.filter((o) => o.castingKind === 'explicit').length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={kindFilter === tab.id}
                onClick={() => setKindFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  kindFilter === tab.id
                    ? 'bg-[#9D174D] text-white'
                    : 'text-[#5A4B5E] hover:text-[#231926]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#047857]">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{counts.ok} Güvenli</span>
            </span>
            <span className="text-[#6B5A70]" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#B45309]">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{counts.warning} Uyarı</span>
            </span>
            <span className="text-[#6B5A70]" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#BE123C]">
              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{counts.error} Hata / İstisna</span>
            </span>
          </div>
        </div>

        {/* Operations Result Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleOperations.map((op) => {
            const meta = STATUS_META[op.status];
            const StatusIcon = meta.Icon;
            return (
              <article
                key={op.id}
                className="bg-white border border-[#E6D7E1] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Card Top Metadata & Dual-Coded Status */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[11px] font-mono text-[#6B5A70]">
                        <span>{op.castingKindLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#9D174D]">{op.targetLabel}</span>
                      </p>
                      <h4 className="font-display text-base font-medium text-[#231926] leading-snug">
                        {op.title}
                      </h4>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${meta.textClass}`}
                    >
                      <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{op.statusLabel}</span>
                    </span>
                  </div>

                  {/* Syntax-Highlighted Expression */}
                  <div className="rounded-lg bg-[#1F1622] px-3.5 py-2.5 overflow-x-auto font-mono text-xs leading-6">
                    {op.code.split('\n').map((line, i) => (
                      <div key={i} className="whitespace-pre">
                        {highlightCodeLine(line, selectedLang)}
                      </div>
                    ))}
                  </div>

                  {/* Output Value & Output Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-0.5">
                    <div className="sm:col-span-8 p-3 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC]">
                      <span className="block text-[11px] text-[#6B5A70]">Sonuç</span>
                      <span
                        className={`block font-mono text-xs sm:text-[13px] font-semibold tabular-nums mt-0.5 break-words ${
                          op.status === 'error' ? 'text-[#BE123C]' : 'text-[#231926]'
                        }`}
                      >
                        {op.resultValue}
                      </span>
                    </div>
                    <div className="sm:col-span-4 p-3 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC]">
                      <span className="block text-[11px] text-[#6B5A70]">Sonuç Türü</span>
                      <span className="block font-mono text-xs font-semibold text-[#9D174D] mt-0.5 break-words">
                        {op.resultType}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#4A3D4F] leading-relaxed">
                    {op.explanation}
                  </p>
                </div>

                {/* Specific Error / Warning Diagnostic Banner */}
                {op.diagnostic && (
                  <div
                    className={`p-3 rounded-lg border flex items-start gap-2 text-xs leading-relaxed ${meta.surfaceClass} ${meta.borderClass} ${meta.textClass}`}
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{op.diagnostic}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Optional Cross-Language Matrix for the Exact Same Raw Value */}
        {showAllLanguages && (
          <div className="pt-5 border-t border-[#E6D7E1] space-y-3">
            <p className="text-xs font-semibold text-[#231926]">
              Aynı Ham Değer (<code className="font-mono text-[#9D174D]">{rawValue || '""'}</code>)
              İçin 8 Dilin Karşılaştırması
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {LANGUAGE_ORDER.map((lid) => {
                const summary = getCrossLanguageSummary(lid, rawValue);
                const meta = STATUS_META[summary.worstStatus];
                const Icon = meta.Icon;
                const isActive = lid === selectedLang;
                return (
                  <button
                    key={lid}
                    type="button"
                    onClick={() => handleLanguageChange(lid)}
                    className={`text-left p-4 rounded-xl bg-white border space-y-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#9D174D]'
                        : 'border-[#E6D7E1] hover:border-[#9D174D]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-medium text-[#231926]">
                        {summary.langName}
                      </span>
                      <Icon className={`w-4 h-4 shrink-0 ${meta.textClass}`} aria-hidden="true" />
                    </div>
                    <p className="text-[11px] text-[#6B5A70]">
                      int:{' '}
                      <span className="font-mono font-semibold text-[#231926] break-words">
                        {summary.intResult}
                      </span>
                    </p>
                    <p className="text-[11px] text-[#6B5A70]">
                      bool:{' '}
                      <span className="font-mono font-semibold text-[#9D174D] break-words">
                        {summary.boolResult}
                      </span>
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
