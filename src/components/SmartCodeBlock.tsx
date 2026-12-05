import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
} from 'lucide-react';
import { toast } from 'sonner';
import { LANGUAGES, type LanguageId } from '../data/languages';
import { explainCodeLineInTurkish } from '../data/lessonIntuition';
import { highlightCodeLine } from '../lib/syntaxHighlight';

interface SmartCodeBlockProps {
  code: string;
  languageId: LanguageId;
  title: string;
  subtitle?: string;
  expectedOutput?: string;
  defaultShowExplanations?: boolean;
}

export const SmartCodeBlock: React.FC<SmartCodeBlockProps> = ({
  code,
  languageId,
  title,
  subtitle,
  expectedOutput,
  defaultShowExplanations = true,
}) => {
  const [activeLine, setActiveLine] = useState<number>(0);
  const [showExplanations, setShowExplanations] = useState<boolean>(defaultShowExplanations);
  const [copied, setCopied] = useState<boolean>(false);

  const lines = code.split('\n');
  const langName = LANGUAGES[languageId].name;

  useEffect(() => {
    // Start on first non-empty meaningful line
    const firstMeaningful = lines.findIndex((l) => l.trim().length > 0);
    setActiveLine(firstMeaningful >= 0 ? firstMeaningful : 0);
    setCopied(false);
  }, [code, languageId]);

  const safeIdx = Math.min(activeLine, Math.max(0, lines.length - 1));
  const selectedText = lines[safeIdx] ?? '';
  const explanation = explainCodeLineInTurkish(selectedText, langName);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(`${langName} kodu panoya kopyalandı`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Kopyalama sırasında tarayıcı izni reddedildi');
    }
  };

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <span className="font-semibold text-xs sm:text-sm text-[#231926] block">{title}</span>
          {subtitle && <span className="text-[11px] text-[#6B5A70] block">{subtitle}</span>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowExplanations((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showExplanations
                ? 'bg-[#FDF2F8] text-[#881337] border-[#9D174D]/30'
                : 'bg-white text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
            }`}
          >
            {showExplanations ? (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Açıklamaları Gizle</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Satır Satır Açıkla</span>
              </>
            )}
          </button>

          {showExplanations && (
            <>
              <button
                type="button"
                onClick={() => setActiveLine((p) => Math.max(0, p - 1))}
                disabled={safeIdx === 0}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#231926] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                aria-label="Önceki satır"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Önceki</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveLine((p) => Math.min(lines.length - 1, p + 1))}
                disabled={safeIdx >= lines.length - 1}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#231926] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                aria-label="Sonraki satır"
              >
                <span className="hidden sm:inline">Sonraki</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] font-mono text-xs text-[#5A4B5E] hover:text-[#9D174D] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                <span className="text-[#047857]">Kopyalandı ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kopyala</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* VS Code-Inspired Syntax Highlighted Code Surface */}
      <div className="rounded-xl bg-[#1F1622] py-3.5 px-2 overflow-x-auto shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        <div className="min-w-max font-mono text-xs sm:text-[13px] leading-6">
          {lines.map((line, idx) => {
            const isActive = showExplanations && idx === safeIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveLine(idx);
                  if (!showExplanations) setShowExplanations(true);
                }}
                className={`w-full text-left px-3 py-0.5 rounded-md flex items-start gap-4 transition-colors cursor-pointer ${
                  isActive ? 'bg-[#9D174D]/35 ring-1 ring-[#F472B6]/35' : 'hover:bg-white/5'
                }`}
              >
                <span
                  className={`select-none w-5 text-right tabular-nums shrink-0 ${
                    isActive ? 'text-[#FBCFE8] font-semibold' : 'text-[#87748E]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="whitespace-pre">{highlightCodeLine(line, languageId)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Toggleable Line-by-Line Turkish Explanation */}
      {showExplanations && (
        <div className="p-4 rounded-xl bg-[#FDF2F8]/75 border border-[#E6D7E1] space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-[#881337] tabular-nums">
              Satır {String(safeIdx + 1).padStart(2, '0')} / {String(lines.length).padStart(2, '0')}{' '}
              Ne Yapar?
            </span>
            {selectedText.trim() && (
              <code className="font-mono text-[11px] text-[#5E4E63] bg-white/85 px-2 py-0.5 rounded border border-[#E6D7E1] max-w-full truncate">
                {selectedText.trim()}
              </code>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">{explanation}</p>
        </div>
      )}

      {/* Optional Expected Output */}
      {expectedOutput && (
        <div className="px-4 py-3 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
          <span className="text-xs font-semibold text-[#6B5A70] shrink-0">Beklenen Çıktı:</span>
          <code className="font-mono text-xs text-[#9D174D] whitespace-pre-wrap">
            {expectedOutput}
          </code>
        </div>
      )}
    </div>
  );
};
