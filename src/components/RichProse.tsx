import React from 'react';

/**
 * Renders prose strings with clean inline code chips (`code`),
 * bold emphasis (**text**), and zero raw LaTeX/markdown artifacts.
 */
export function cleanMathArtifacts(input: string): string {
  return input
    .replace(/\$\$([^$]+)\$\$/g, '$1')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1) / ($2)')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\sum_\{i=1\}\^\{n\}/g, 'Σ')
    .replace(/\\sum/g, 'Σ')
    .replace(/\\bar\{x\}/g, 'x̄')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\neq/g, '≠')
    .replace(/\\ge/g, '≥')
    .replace(/\\le/g, '≤')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\dots/g, '...')
    .replace(/\\log/g, 'log')
    .replace(/x_i/g, 'xᵢ')
    .replace(/b_0/g, 'b₀')
    .replace(/b_1/g, 'b₁')
    .replace(/b_n/g, 'bₙ')
    .replace(/x_1/g, 'x₁')
    .replace(/x_2/g, 'x₂')
    .replace(/x_n/g, 'xₙ')
    .replace(/Q_1/g, 'Q₁')
    .replace(/Q_3/g, 'Q₃')
    .replace(/F_1/g, 'F₁')
    .replace(/R\^2/g, 'R²')
    .replace(/S\^2/g, 'S²')
    .replace(/N\^2/g, 'N²')
    .replace(/\$([^$\n]{1,120})\$/g, '$1');
}

interface RichProseProps {
  text: string;
  className?: string;
}

export const RichProse: React.FC<RichProseProps> = ({ text, className = '' }) => {
  const normalized = cleanMathArtifacts(text);
  // Split on inline code (`...`) or bold (**...**)
  const tokens = normalized.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.88em] px-1.5 py-0.5 mx-0.5 rounded-md bg-[#FDF2F8] border border-[#FBCFE8] text-[#881337] font-medium break-words"
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
          return (
            <strong key={idx} className="font-semibold text-[#1F1622]">
              {token.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
};
