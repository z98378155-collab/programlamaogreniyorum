import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Columns2,
  Lightbulb,
  ShieldAlert,
} from 'lucide-react';
import {
  CONVERSION_SCENARIOS,
  evaluateTypeConversion,
  LANGUAGE_ORDER,
  LANGUAGES,
  type ConversionScenarioId,
  type LanguageId,
  type SafetyLevel,
} from '../data/languages';
import { TYPE_CONVERSION_GUIDES } from '../data/typeConversionGuides';
import { highlightCodeLine } from '../lib/syntaxHighlight';
import { SmartCodeBlock } from './SmartCodeBlock';
import { TypeConversionSimulator } from './TypeConversionSimulator';

interface TypeConversionLabProps {
  activeLanguage: LanguageId;
  onSelectLanguage?: (lang: LanguageId) => void;
}

const SAFETY_META: Record<
  SafetyLevel,
  { label: string; textClass: string; Icon: React.FC<{ className?: string }> }
> = {
  safe: {
    label: 'Güvenli',
    textClass: 'text-[#047857]',
    Icon: CheckCircle2,
  },
  precision: {
    label: 'Hassasiyet Kaybı',
    textClass: 'text-[#B45309]',
    Icon: AlertTriangle,
  },
  risk: {
    label: 'Hata Riski',
    textClass: 'text-[#BE123C]',
    Icon: ShieldAlert,
  },
};

export const TypeConversionLab: React.FC<TypeConversionLabProps> = ({
  activeLanguage,
  onSelectLanguage,
}) => {
  const [scenarioId, setScenarioId] = useState<ConversionScenarioId>('float_to_int');
  const [inputValue, setInputValue] = useState<string>('9.87');
  const [showCompareAll, setShowCompareAll] = useState<boolean>(false);

  const profile = LANGUAGES[activeLanguage];
  const guide = TYPE_CONVERSION_GUIDES[activeLanguage];
  const activeScenario =
    CONVERSION_SCENARIOS.find((s) => s.id === scenarioId) ?? CONVERSION_SCENARIOS[0];
  const liveResult = evaluateTypeConversion(activeLanguage, scenarioId, inputValue);
  const LiveSafetyIcon = SAFETY_META[liveResult.safety].Icon;

  const handleSelectScenario = (nextId: ConversionScenarioId) => {
    setScenarioId(nextId);
    const next = CONVERSION_SCENARIOS.find((s) => s.id === nextId);
    if (next) {
      setInputValue(next.defaultInput);
    }
  };

  return (
    <section
      id="tur-donusumleri"
      className="py-16 lg:py-20 border-b border-[#E6D7E1] bg-white/95"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">
        {/* Header */}
        <div className="space-y-2.5 max-w-3xl">
          <p className="text-xs font-medium text-[#9D174D]">
            04. Tür Dönüşümleri Rehberi ve Canlı Deney Masası
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#231926] [text-wrap:balance]">
            {guide.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#5E4E63] leading-relaxed">
            {guide.overview}
          </p>
        </div>

        {/* Beginner Intuition Strip */}
        <div className="p-5 rounded-2xl bg-[#FAF7F9]/95 border border-[#E6D7E1] flex items-start gap-3.5">
          <Lightbulb className="w-5 h-5 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#9D174D]">
              Sıfırdan Mantık · Tek Cümlede Özeti
            </p>
            <p className="text-sm text-[#2D2231] leading-relaxed">{guide.simpleAnalogy}</p>
          </div>
        </div>

        {/* Structured 3-Column Deep Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Implicit */}
          <div className="p-6 rounded-2xl bg-[#FAF7F9]/75 border border-[#E6D7E1] space-y-4">
            <h3 className="font-display text-lg font-medium text-[#231926]">
              {guide.implicitTitle}
            </h3>
            <ul className="space-y-3.5">
              {guide.implicitPoints.map((pt, idx) => (
                <li key={idx} className="space-y-1">
                  <p className="text-xs font-semibold text-[#881337]">{pt.label}</p>
                  <p className="text-[13.5px] text-[#45384B] leading-relaxed">{pt.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Explicit */}
          <div className="p-6 rounded-2xl bg-[#FAF7F9]/75 border border-[#E6D7E1] space-y-4">
            <h3 className="font-display text-lg font-medium text-[#231926]">
              {guide.explicitTitle}
            </h3>
            <ul className="space-y-3.5">
              {guide.explicitPoints.map((pt, idx) => (
                <li key={idx} className="space-y-1">
                  <p className="text-xs font-semibold text-[#881337]">{pt.label}</p>
                  <p className="text-[13.5px] text-[#45384B] leading-relaxed">{pt.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Critical Pitfalls */}
          <div className="p-6 rounded-2xl bg-[#FDF2F8]/65 border border-[#E6D7E1] space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-lg font-medium text-[#881337]">
                {guide.pitfallTitle}
              </h3>
            </div>
            <ul className="space-y-3.5">
              {guide.pitfallPoints.map((pt, idx) => (
                <li key={idx} className="space-y-1">
                  <p className="text-xs font-semibold text-[#9D174D]">{pt.label}</p>
                  <p className="text-[13.5px] text-[#45384B] leading-relaxed">{pt.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Complete Annotated Language Code Example using SmartCodeBlock */}
        <div className="rounded-2xl border border-[#E6D7E1] bg-white p-5 sm:p-6">
          <SmartCodeBlock
            code={guide.codeExample}
            languageId={activeLanguage}
            title={guide.codeTitle}
            subtitle="Satırlara tıklayarak her dönüşüm adımının Türkçe açıklamasını incele ya da açıklamaları tek tıkla gizle."
            defaultShowExplanations={true}
          />
        </div>

        {/* Reference Conversion Table */}
        <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-xs font-semibold text-[#5A4B5E]">
                <th className="py-3.5 px-4">Dönüşüm</th>
                <th className="py-3.5 px-4">Yöntem</th>
                <th className="py-3.5 px-4">{profile.name} Sözdizimi</th>
                <th className="py-3.5 px-4">Örnek Girdi → Çıktı</th>
                <th className="py-3.5 px-4">Güvenlik</th>
                <th className="py-3.5 px-4">Mühendislik Notu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE5EC] text-sm">
              {profile.conversionRules.map((rule, idx) => {
                const safety = SAFETY_META[rule.safety];
                const Icon = safety.Icon;
                return (
                  <tr key={idx} className="hover:bg-[#FAF7F9]/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#231926] whitespace-nowrap">
                      {rule.fromType} → {rule.toType}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5A4B5E] whitespace-nowrap">
                      {rule.kind}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#9D174D] whitespace-nowrap">
                      {rule.syntax}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#231926] tabular-nums whitespace-nowrap">
                      {rule.exampleIn} → <span className="font-semibold">{rule.exampleOut}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${safety.textClass}`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{safety.label}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4A3D4F] leading-relaxed">
                      {rule.note}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Interactive Raw-Value TypeConversionSimulator */}
        <TypeConversionSimulator
          activeLanguage={activeLanguage}
          onSelectLanguage={onSelectLanguage}
        />

        {/* Scenario-Based Quick Comparison Sandbox */}
        <div className="border border-[#E6D7E1] rounded-2xl bg-[#FAF7F9] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E6D7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
            <div>
              <h3 className="font-display text-xl font-medium text-[#231926]">
                Canlı Tür Dönüşümü Laboratuvarı
              </h3>
              <p className="text-xs text-[#6B5A70] mt-0.5">
                Senaryoyu seç, farklı değerler dene ve {profile.name} derleyicisinin/yorumlayıcısının
                ürettiği sonucu anında gör.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCompareAll((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showCompareAll
                  ? 'bg-[#9D174D] text-white border-[#9D174D]'
                  : 'bg-white text-[#231926] border-[#DDD0D9] hover:border-[#9D174D]'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {showCompareAll
                  ? 'Tek Dil Görünümü'
                  : `${LANGUAGE_ORDER.length} Dili Yan Yana Karşılaştır`}
              </span>
            </button>
          </div>

          <div className="p-6 lg:p-8 space-y-6">
            {/* Scenario Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE5EC] rounded-lg w-fit">
              {CONVERSION_SCENARIOS.map((sc) => {
                const active = sc.id === scenarioId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#231926] shadow-sm'
                        : 'text-[#5A4B5E] hover:text-[#231926]'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            {/* Two-Zone Sandbox Input & Live Output */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Input Deck */}
              <div className="lg:col-span-5 space-y-4 bg-white p-5 rounded-xl border border-[#E6D7E1]">
                <div className="space-y-1.5">
                  <label
                    htmlFor="conversion-input"
                    className="block text-xs font-semibold text-[#231926]"
                  >
                    Test Girdisi ({activeScenario.sourceLabel} → {activeScenario.targetLabel})
                  </label>
                  <input
                    id="conversion-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={activeScenario.placeholder}
                    className="w-full px-3.5 py-2.5 font-mono text-sm text-[#231926] bg-[#FAF7F9] border border-[#DDD0D9] rounded-lg focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/15"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block text-xs text-[#6B5A70]">Hızlı test değerleri:</span>
                  <div className="flex flex-wrap gap-2">
                    {activeScenario.presets.map((preset) => (
                      <button
                        key={preset === '' ? '__empty__' : preset}
                        type="button"
                        onClick={() => setInputValue(preset)}
                        className={`px-3 py-1.5 font-mono text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          inputValue === preset
                            ? 'bg-[#9D174D] text-white border-[#9D174D]'
                            : 'bg-[#FAF7F9] text-[#4A3D4F] border-[#E6D7E1] hover:border-[#9D174D]'
                        }`}
                      >
                        {preset === '' ? '"" (boş)' : preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Output Deck */}
              <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-[#E6D7E1] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#231926]">
                    {profile.name} Çıktı Analizi
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${SAFETY_META[liveResult.safety].textClass}`}
                  >
                    <LiveSafetyIcon className="w-4 h-4" aria-hidden="true" />
                    <span>{liveResult.safetyLabel}</span>
                  </span>
                </div>

                <div className="p-4 rounded-lg bg-[#1F1622] text-[#F8F4F7] font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                  {liveResult.code.split('\n').map((line, i) => (
                    <div key={i} className="whitespace-pre">
                      {highlightCodeLine(line, activeLanguage)}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-3.5 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC]">
                    <span className="block text-[11px] text-[#6B5A70]">Elde Edilen Değer</span>
                    <span className="block font-mono text-base font-semibold text-[#231926] tabular-nums mt-0.5 break-all">
                      {liveResult.outputValue}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC]">
                    <span className="block text-[11px] text-[#6B5A70]">Sonuç Türü</span>
                    <span className="block font-mono text-base font-semibold text-[#9D174D] mt-0.5">
                      {liveResult.outputType}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#4A3D4F] leading-relaxed">
                  {liveResult.explanation}
                </p>
              </div>
            </div>

            {/* All-Language Side-by-Side Comparison */}
            {showCompareAll && (
              <div className="pt-4 border-t border-[#E6D7E1]">
                <p className="text-xs font-semibold text-[#231926] mb-3">
                  Aynı Girdi İçin {LANGUAGE_ORDER.length} Dilin Karşılaştırması (
                  {inputValue === '' ? '""' : inputValue})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {LANGUAGE_ORDER.map((lid) => {
                    const res = evaluateTypeConversion(lid, scenarioId, inputValue);
                    const meta = SAFETY_META[res.safety];
                    const Icon = meta.Icon;
                    const isCurrent = lid === activeLanguage;
                    return (
                      <div
                        key={lid}
                        className={`p-4 rounded-xl bg-white border space-y-2 ${
                          isCurrent ? 'border-[#9D174D]' : 'border-[#E6D7E1]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-medium text-[#231926]">
                            {LANGUAGES[lid].name}
                          </span>
                          <Icon className={`w-4 h-4 shrink-0 ${meta.textClass}`} aria-hidden="true" />
                        </div>
                        <p className="font-mono text-xs font-semibold text-[#9D174D] break-words tabular-nums">
                          {res.outputValue}
                        </p>
                        <p className="text-[11px] text-[#6B5A70] leading-snug">
                          Tür: {res.outputType}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
