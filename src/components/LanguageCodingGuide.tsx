import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Key,
  Sliders,
  Terminal,
} from 'lucide-react';
import { toast } from 'sonner';
import { LANGUAGES, type LanguageId } from '../data/languages';
import {
  LANGUAGE_CODING_GUIDES,
  type OperatorRuleItem,
} from '../data/languageSyntaxGuide';

interface LanguageCodingGuideProps {
  activeLanguage: LanguageId;
  onGoToChapters: () => void;
  onGoToPractice: () => void;
}

type GuideSectionTab = 'kurallar' | 'operatorler' | 'kelimeler' | 'receteler';

export const LanguageCodingGuide: React.FC<LanguageCodingGuideProps> = ({
  activeLanguage,
  onGoToChapters,
  onGoToPractice,
}) => {
  const [sectionTab, setSectionTab] = useState<GuideSectionTab>('kurallar');
  const [opFilter, setOpFilter] = useState<'Tümü' | OperatorRuleItem['category']>('Tümü');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const guide = LANGUAGE_CODING_GUIDES[activeLanguage];
  const lang = LANGUAGES[activeLanguage];

  const filteredOperators = useMemo(() => {
    if (opFilter === 'Tümü') return guide.operators;
    return guide.operators.filter((op) => op.category === opFilter);
  }, [guide.operators, opFilter]);

  const handleCopy = (text: string, key: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success('Kod panoya kopyalandı');
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Clean Structured Intro + Quick Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 p-6 rounded-xl bg-white border border-[#E6D7E1] flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#9D174D]">
                <span>{lang.name}</span>
                <span aria-hidden="true">·</span>
                <span>Uygulamalı Kod Yazma Çerçevesi</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
                {guide.headline}
              </h2>
              <p className="text-sm text-[#5A4B5E] leading-relaxed">{guide.intro}</p>
              <p className="text-xs font-mono text-[#6B5A70] pt-1">{guide.fileStructureNote}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#EFE5EC]">
              <button
                type="button"
                onClick={onGoToPractice}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-semibold hover:bg-[#831843] transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang.name} Kod Pratiği Yap</span>
              </button>
              <button
                type="button"
                onClick={onGoToChapters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#231926] hover:border-[#9D174D] transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                <span>Detaylı Ders Modüllerine Geç</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl bg-[#1F1622] border border-[#30263A] overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#F3ECF1]">
                İlk Çalışan {lang.name} Şablonu
              </span>
              <button
                type="button"
                onClick={() => handleCopy(guide.skeletonCode, 'skeleton')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 text-[#F3ECF1] text-[11px] hover:bg-white/20 transition-colors cursor-pointer"
              >
                {copiedKey === 'skeleton' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedKey === 'skeleton' ? 'Kopyalandı' : 'Kopyala'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-[#F4EDF2] overflow-x-auto leading-relaxed flex-1">
              {guide.skeletonCode}
            </pre>
          </div>
        </div>

        {/* 4-Pillar User-Focused Framework Tabs */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D7E1] pb-3">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#E6D7E1]">
              {(
                [
                  { id: 'kurallar', label: '01. Yazım Kuralları', icon: Code2 },
                  { id: 'operatorler', label: '02. Operatörler & Kuralları', icon: Sliders },
                  { id: 'kelimeler', label: '03. Anahtar Kelimeler', icon: Key },
                  { id: 'receteler', label: '04. Neyi Nasıl Yazarım?', icon: Terminal },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSectionTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sectionTab === tab.id
                        ? 'bg-[#9D174D] text-white'
                        : 'text-[#5A4B5E] hover:text-[#1F1622]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs text-[#6B5A70]">
              {lang.name} · Pratik Kodlama Çerçevesi
            </span>
          </div>

          {/* 01. Golden Syntax Rules */}
          {sectionTab === 'kurallar' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guide.goldenSyntaxRules.map((item, idx) => (
                <article
                  key={item.title}
                  className="p-5 rounded-xl bg-white border border-[#E6D7E1] space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[11px] text-[#9D174D]">
                      Kural {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A3B4F] leading-relaxed">{item.rule}</p>
                    <pre className="p-3 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto">
                      {item.example}
                    </pre>
                  </div>

                  <div className="pt-2.5 border-t border-[#EFE5EC] flex items-start gap-2 text-xs text-[#881337]">
                    <AlertCircle className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>Dikkat:</strong> {item.watchOut}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* 02. Operators & Exact Usage Rules */}
          {sectionTab === 'operatorler' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {(['Tümü', 'Aritmetik', 'Karşılaştırma', 'Mantıksal', 'Atama & Özel'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setOpFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        opFilter === cat
                          ? 'bg-[#9D174D] text-white'
                          : 'bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="rounded-xl bg-white border border-[#E6D7E1] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAF7F9] border-b border-[#EFE5EC] text-[11px] font-mono text-[#6B5A70]">
                        <th className="px-4 py-3">Operatör</th>
                        <th className="px-4 py-3">Ne İşe Yarar?</th>
                        <th className="px-4 py-3">Yazım Kuralı</th>
                        <th className="px-4 py-3">Örnek Kullanım</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE5EC] text-xs">
                      {filteredOperators.map((op) => (
                        <tr key={op.symbol} className="hover:bg-[#FAF7F9] align-top">
                          <td className="px-4 py-3 font-mono font-semibold text-[#9D174D] whitespace-nowrap">
                            {op.symbol}
                            <div className="text-[10px] font-normal text-[#6B5A70] mt-0.5">
                              {op.category}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#1F1622] font-medium min-w-[180px]">
                            {op.meaning}
                          </td>
                          <td className="px-4 py-3 text-[#4A3B4F] leading-relaxed min-w-[220px]">
                            {op.writingRule}
                          </td>
                          <td className="px-4 py-3 font-mono text-[#231926] bg-[#FAF7F9]/60 min-w-[220px]">
                            {op.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 03. Essential Keywords & Syntax Patterns */}
          {sectionTab === 'kelimeler' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guide.keywords.map((kw) => (
                <article
                  key={kw.keyword}
                  className="p-5 rounded-xl bg-white border border-[#E6D7E1] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[#9D174D]">
                      {kw.keyword}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3B4F]">{kw.purpose}</p>
                  <div className="p-2.5 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] font-mono text-[11px] text-[#3A2D3E]">
                    <span className="text-[#6B5A70]">Kalıp: </span>
                    {kw.syntaxPattern}
                  </div>
                  <pre className="p-3 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto">
                    {kw.example}
                  </pre>
                </article>
              ))}
            </div>
          )}

          {/* 04. Step-by-Step "How Do I Write X?" Recipes */}
          {sectionTab === 'receteler' && (
            <div className="space-y-4">
              {guide.recipes.map((rec) => (
                <article
                  key={rec.stepNumber + rec.taskTitle}
                  className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="font-mono text-xs text-[#9D174D]">
                        Uygulama Reçetesi {rec.stepNumber} · {lang.name}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                        {rec.taskTitle}
                      </h3>
                      <p className="text-xs text-[#5A4B5E]">{rec.whenToUse}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(rec.workingCode, rec.stepNumber)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#231926] hover:border-[#9D174D] cursor-pointer shrink-0"
                    >
                      {copiedKey === rec.stepNumber ? (
                        <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                      )}
                      <span>{copiedKey === rec.stepNumber ? 'Kopyalandı' : 'Kodu Kopyala'}</span>
                    </button>
                  </div>

                  <div className="p-3 rounded-lg bg-[#FDF2F8] border border-[#FBCFE8] font-mono text-xs text-[#881337]">
                    <strong>Yazım Kalıbı:</strong> {rec.formula}
                  </div>

                  <pre className="p-4 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto leading-relaxed">
                    {rec.workingCode}
                  </pre>

                  <p className="text-xs sm:text-sm text-[#4A3B4F] leading-relaxed">
                    <strong>Neden Böyle Yazılır?</strong> {rec.explanation}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
