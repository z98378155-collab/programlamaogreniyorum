import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, FileText, Printer, X } from 'lucide-react';
import { toast } from 'sonner';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import { LESSON_CHAPTERS } from '../data/lessons';
import { TYPE_CONVERSION_GUIDES } from '../data/typeConversionGuides';
import { highlightCodeLine } from '../lib/syntaxHighlight';

interface CheatSheetModalProps {
  open: boolean;
  initialLanguage: LanguageId;
  onClose: () => void;
}

function buildCheatSheetMarkdown(langId: LanguageId): string {
  const profile = LANGUAGES[langId];
  const guide = TYPE_CONVERSION_GUIDES[langId];
  const chapters = LESSON_CHAPTERS.filter((c) => c.languageId === langId);

  const rulesTable = profile.conversionRules
    .map(
      (r) =>
        `| ${r.fromType} -> ${r.toType} | ${r.kind} | \`${r.syntax}\` | ${r.exampleIn} -> ${r.exampleOut} |`
    )
    .join('\n');

  const keyRules = chapters
    .slice(0, 6)
    .map((c) => `- **${c.title}:** ${c.keyTakeaways[0] ?? c.subtitle}`)
    .join('\n');

  const pitfalls = guide.pitfallPoints
    .map((p) => `- **${p.label}:** ${p.detail}`)
    .join('\n');

  return `# KodAtölyesi — ${profile.name} Mühendislik Özet Kartı

- **Paradigma:** ${profile.paradigm}
- **Tip Sistemi:** ${profile.typingSystem}
- **Bellek Modeli:** ${profile.memoryModel}
- **Mühendislik Odağı:** ${profile.engineeringFocus}

## 1. Tür Dönüşümü Özeti
> ${guide.simpleAnalogy}

| Dönüşüm | Yöntem | Sözdizimi | Örnek |
| --- | --- | --- | --- |
${rulesTable}

## 2. Kritik Tuzaklar
${pitfalls}

## 3. Temel Konu Kuralları
${keyRules}

## 4. Referans Kod Örneği
\`\`\`${langId}
${guide.codeExample}
\`\`\`
`;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({
  open,
  initialLanguage,
  onClose,
}) => {
  const [selectedLang, setSelectedLang] = useState<LanguageId>(initialLanguage);
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    setSelectedLang(initialLanguage);
  }, [initialLanguage, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const profile = LANGUAGES[selectedLang];
  const guide = TYPE_CONVERSION_GUIDES[selectedLang];
  const chapters = LESSON_CHAPTERS.filter((c) => c.languageId === selectedLang);

  const handleCopyMarkdown = async () => {
    try {
      const md = buildCheatSheetMarkdown(selectedLang);
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      toast.success(`${profile.name} özet kartı Markdown olarak kopyalandı`);
      window.setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      toast.error('Panoya kopyalama başarısız oldu');
    }
  };

  const handleDownloadMarkdown = () => {
    const md = buildCheatSheetMarkdown(selectedLang);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kodatolyesi-${selectedLang}-ozet-karti.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success(`${profile.name} özet kartı (.md) indirildi`);
  };

  const handlePrintPdf = () => {
    toast.info('Yazdırma penceresinde "PDF olarak kaydet" seçeneğini kullanabilirsin');
    window.setTimeout(() => window.print(), 180);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#160F19]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${profile.name} Özet Kartı`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-[#E6D7E1] shadow-[0_24px_60px_rgba(22,15,25,0.32)] overflow-hidden">
        {/* Top Action Bar (Hidden in Print) */}
        <div className="px-5 py-4 border-b border-[#EFE5EC] bg-[#FAF7F9] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-medium text-[#231926]">
              Hızlı Kopyalanabilir Özet Kartı (Cheat Sheet)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#231926] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedMd ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                  <span className="text-[#047857]">Kopyalandı ✓</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Markdown Kopyala</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#231926] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>.md İndir</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF / Yazdır</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="p-1.5 rounded-lg text-[#6B5A70] hover:text-[#231926] hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Language Tabs */}
        <div className="px-5 py-2.5 border-b border-[#EFE5EC] flex flex-wrap items-center gap-1.5 bg-white">
          {LANGUAGE_ORDER.map((lid) => {
            const active = lid === selectedLang;
            return (
              <button
                key={lid}
                type="button"
                onClick={() => setSelectedLang(lid)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#9D174D] text-white'
                    : 'text-[#5A4B5E] hover:bg-[#FAF7F9] hover:text-[#231926]'
                }`}
              >
                {LANGUAGES[lid].name}
              </button>
            );
          })}
        </div>

        {/* Printable 1-Page Cheat Sheet Content */}
        <div id="cheat-sheet-printable" className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="pb-4 border-b border-[#EFE5EC] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#9D174D]">
                KodAtölyesi · Tek Sayfalık Mühendislik Referansı
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#231926] mt-1">
                {profile.name} Sözdizimi ve Tür Dönüşümü Özeti
              </h3>
            </div>
            <span className="text-xs font-mono text-[#6B5A70]">{profile.typingSystem}</span>
          </div>

          {/* 3-Item Quick Identity Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
              <span className="block text-[11px] font-semibold text-[#9D174D]">Paradigma</span>
              <span className="block text-xs text-[#231926] mt-1">{profile.paradigm}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
              <span className="block text-[11px] font-semibold text-[#9D174D]">Bellek Modeli</span>
              <span className="block text-xs text-[#231926] mt-1">{profile.memoryModel}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
              <span className="block text-[11px] font-semibold text-[#9D174D]">Özet Mantık</span>
              <span className="block text-xs text-[#231926] mt-1">{guide.simpleAnalogy}</span>
            </div>
          </div>

          {/* Compact Type Conversion Table */}
          <div className="space-y-2.5">
            <h4 className="font-display text-base font-medium text-[#231926]">
              Temel Tür Dönüşümü Kuralları
            </h4>
            <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-[#5A4B5E]">
                    <th className="py-2.5 px-3">Dönüşüm</th>
                    <th className="py-2.5 px-3">Sözdizimi</th>
                    <th className="py-2.5 px-3">Örnek</th>
                    <th className="py-2.5 px-3">Not</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE5EC]">
                  {profile.conversionRules.map((rule, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-3 font-mono font-semibold text-[#231926] whitespace-nowrap">
                        {rule.fromType} → {rule.toType}
                      </td>
                      <td className="py-2 px-3 font-mono text-[#9D174D] whitespace-nowrap">
                        {rule.syntax}
                      </td>
                      <td className="py-2 px-3 font-mono text-[#231926] whitespace-nowrap">
                        {rule.exampleIn} → {rule.exampleOut}
                      </td>
                      <td className="py-2 px-3 text-[#4A3D4F]">{rule.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Rules + Pitfalls Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
              <h4 className="font-display text-base font-medium text-[#231926]">
                Temel Konu Özeti ({chapters.length} Modül)
              </h4>
              <ul className="space-y-2 text-xs text-[#3E3143] leading-relaxed">
                {chapters.slice(0, 6).map((ch) => (
                  <li key={ch.id}>
                    <span className="font-semibold text-[#231926]">{ch.title}:</span>{' '}
                    {ch.keyTakeaways[0] ?? ch.subtitle}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#FDF2F8]/70 border border-[#E6D7E1] space-y-2.5">
              <h4 className="font-display text-base font-medium text-[#881337]">
                Dikkat Edilecek Kritik Tuzaklar
              </h4>
              <ul className="space-y-2 text-xs text-[#3E3143] leading-relaxed">
                {guide.pitfallPoints.map((pt, idx) => (
                  <li key={idx}>
                    <span className="font-semibold text-[#9D174D]">{pt.label}:</span> {pt.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Syntax-Highlighted Reference Snippet */}
          <div className="space-y-2">
            <h4 className="font-display text-base font-medium text-[#231926]">
              {guide.codeTitle}
            </h4>
            <div className="rounded-xl bg-[#1F1622] p-4 overflow-x-auto font-mono text-xs leading-6">
              {guide.codeExample.split('\n').map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span className="select-none w-5 text-right text-[#87748E] tabular-nums shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="whitespace-pre">{highlightCodeLine(line, selectedLang)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
