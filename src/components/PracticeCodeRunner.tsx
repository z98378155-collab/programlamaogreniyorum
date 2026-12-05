import React, { useCallback, useEffect, useRef, useState } from 'react';
import Editor, { loader, type OnMount } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import {
  AlertTriangle,
  Code2,
  Download,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import type { PracticeChallenge } from '../data/practice';
import {
  executePlaygroundCode,
  PLAYGROUND_PRESETS,
  type PlaygroundResult,
} from '../lib/playgroundEngine';

// Configure Monaco locally so it loads reliably inside sandboxed iframes without CDN requests
if (typeof self !== 'undefined') {
  const globalScope = self as unknown as {
    MonacoEnvironment?: { getWorkerUrl: () => string };
  };
  if (!globalScope.MonacoEnvironment) {
    globalScope.MonacoEnvironment = {
      getWorkerUrl() {
        return `data:text/javascript;charset=utf-8,${encodeURIComponent(
          'self.onmessage = function() {};'
        )}`;
      },
    };
  }
}

loader.config({ monaco });

let monacoThemeRegistered = false;
function ensureCustomTheme(m: typeof monaco) {
  if (monacoThemeRegistered) return;
  monacoThemeRegistered = true;
  m.editor.defineTheme('kodatolyesi-obsidian', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '9E8AA6', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'F472B6' },
      { token: 'string', foreground: '86EFAC' },
      { token: 'number', foreground: 'FDE68A' },
      { token: 'type', foreground: '93C5FD' },
    ],
    colors: {
      'editor.background': '#1F1622',
      'editor.foreground': '#F8F4F7',
      'editor.lineHighlightBackground': '#2B1F30',
      'editorLineNumber.foreground': '#7A6782',
      'editorLineNumber.activeForeground': '#F472B6',
      'editor.selectionBackground': '#9D174D55',
      'editorCursor.foreground': '#F472B6',
    },
  });
}

const MONACO_LANGUAGE_MAP: Record<LanguageId, string> = {
  c: 'c',
  cpp: 'cpp',
  csharp: 'csharp',
  java: 'java',
  python: 'python',
  javascript: 'javascript',
  php: 'php',
  sql: 'sql',
};

const STARTER_SNIPPETS: Record<LanguageId, string> = {
  c: `#include <stdio.h>

int main() {
    int a = 7;
    int b = 2;
    double sonuc = (double)a / b;
    printf("Tam bolme: %d\\n", a / b);
    printf("Ondalikli sonuc: %.2f\\n", sonuc);
    return 0;
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    int puan = 88;
    double oran = static_cast<double>(puan) / 100;
    cout << "Puan: " << puan << endl;
    cout << "Oran: " << oran << endl;
    return 0;
}`,
  csharp: `using System;

class Program {
    static void Main() {
        int toplam = 15;
        int adet = 4;
        double ortalama = (double)toplam / adet;
        Console.WriteLine("Ortalama: " + ortalama);
    }
}`,
  java: `public class Main {
    public static void main(String[] args) {
        int a = 9;
        int b = 2;
        double bolum = (double) a / b;
        System.out.println("Bolum: " + bolum);
    }
}`,
  python: PLAYGROUND_PRESETS.python[0].code,
  javascript: PLAYGROUND_PRESETS.javascript[0].code,
  php: `<?php
$fiyat = 120;
$kdv = 0.20;
$toplam = $fiyat + ($fiyat * $kdv);
echo "Toplam Tutar: " . $toplam;
?>`,
  sql: PLAYGROUND_PRESETS.sql[0].code,
};

// Lightweight safe browser evaluator for basic C / C++ / C# / Java / PHP learning snippets
function evalBasicExpr(raw: string, vars: Record<string, unknown>): unknown {
  let expr = raw.trim();
  if (!expr) return '';
  // Normalize common C/C++/Java/C#/PHP cast syntax into JS numeric/string expressions
  expr = expr
    .replace(/static_cast\s*<\s*(?:double|float)\s*>\s*\(([^)]+)\)/g, 'Number($1)')
    .replace(/static_cast\s*<\s*(?:int|long)\s*>\s*\(([^)]+)\)/g, 'Math.trunc(Number($1))')
    .replace(/\(\s*(?:double|float)\s*\)/g, 'Number')
    .replace(/\(\s*(?:int|long)\s*\)/g, 'Math.trunc')
    .replace(/\$([A-Za-z_]\w*)/g, '$1')
    .replace(/\btrue\b/gi, 'true')
    .replace(/\bfalse\b/gi, 'false')
    .replace(/\s+\.\s+/g, ' + '); // PHP string concat '.'

  const keys = Object.keys(vars);
  const vals = Object.values(vars);
  const fn = new Function(...keys, `"use strict"; return (${expr});`);
  return fn(...vals);
}

function splitTopLevelCommas(input: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      cur += ch;
      if (ch === quote && input[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      cur += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      cur += ch;
    } else if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function runCompiledLikeSnippet(lang: LanguageId, code: string): PlaygroundResult {
  const start = performance.now();
  const logs: string[] = [];
  const vars: Record<string, unknown> = {};

  try {
    const lines = code.split('\n');
    for (const rawLine of lines) {
      const line = rawLine.replace(/\/\/.*$/, '').trim();
      if (
        !line ||
        line.startsWith('#') ||
        line.startsWith('using ') ||
        line.startsWith('import ') ||
        line.startsWith('<?php') ||
        line.startsWith('?>') ||
        line.startsWith('public class') ||
        line.startsWith('class ') ||
        line.startsWith('static void') ||
        line.startsWith('public static void') ||
        line.startsWith('int main') ||
        line.startsWith('return ') ||
        line === '{' ||
        line === '}'
      ) {
        continue;
      }

      const stmt = line.replace(/;$/, '').trim();

      // C printf("...", args...)
      const printfMatch = stmt.match(/^printf\s*\(([\s\S]+)\)$/);
      if (printfMatch) {
        const args = splitTopLevelCommas(printfMatch[1]);
        let fmt = String(evalBasicExpr(args[0], vars)).replace(/\\n/g, '');
        let argIdx = 1;
        fmt = fmt.replace(/%(?:\.(\d+))?([dfsld]+)/g, (_m, prec, spec) => {
          const val = argIdx < args.length ? evalBasicExpr(args[argIdx++], vars) : '';
          if (spec.includes('f') && typeof val === 'number') {
            return prec ? val.toFixed(Number(prec)) : val.toFixed(6);
          }
          if (spec.includes('d') && typeof val === 'number') {
            return String(Math.trunc(val));
          }
          return String(val);
        });
        logs.push(fmt);
        continue;
      }

      // C++ cout << ...
      const coutMatch = stmt.match(/^(?:std::)?cout\s*<<\s*([\s\S]+)$/);
      if (coutMatch) {
        const chunks = coutMatch[1]
          .split('<<')
          .map((c) => c.trim())
          .filter((c) => c && c !== 'endl' && c !== 'std::endl');
        const rendered = chunks
          .map((c) => {
            const v = evalBasicExpr(c, vars);
            return String(v).replace(/\\n/g, '');
          })
          .join('');
        logs.push(rendered);
        continue;
      }

      // C# Console.WriteLine(...) / Java System.out.println(...)
      const writeMatch = stmt.match(
        /^(?:Console\.WriteLine|Console\.Write|System\.out\.println|System\.out\.print)\s*\(([\s\S]*)\)$/
      );
      if (writeMatch) {
        const v = writeMatch[1].trim() ? evalBasicExpr(writeMatch[1], vars) : '';
        logs.push(String(v));
        continue;
      }

      // PHP echo ...
      const echoMatch = stmt.match(/^echo\s+([\s\S]+)$/);
      if (echoMatch) {
        const v = evalBasicExpr(echoMatch[1], vars);
        logs.push(String(v));
        continue;
      }

      // Typed variable declaration: int a = 7; / double x = ...; / string s = "...";
      const declMatch = stmt.match(
        /^(?:const\s+)?(?:unsigned\s+)?(int|long|short|double|float|decimal|bool|boolean|String|string|var|auto|char)\s+([A-Za-z_]\w*)\s*=\s*([\s\S]+)$/
      );
      if (declMatch) {
        const [, typeName, varName, rhs] = declMatch;
        let val = evalBasicExpr(rhs, vars);
        if (
          (typeName === 'int' || typeName === 'long' || typeName === 'short') &&
          typeof val === 'number'
        ) {
          val = Math.trunc(val);
        }
        vars[varName] = val;
        continue;
      }

      // PHP variable assignment: $x = ...;
      const phpAssign = stmt.match(/^\$([A-Za-z_]\w*)\s*=\s*([\s\S]+)$/);
      if (phpAssign) {
        vars[phpAssign[1]] = evalBasicExpr(phpAssign[2], vars);
        continue;
      }

      // Simple reassignment: x = ...
      const plainAssign = stmt.match(/^([A-Za-z_]\w*)\s*=\s*([\s\S]+)$/);
      if (plainAssign) {
        vars[plainAssign[1]] = evalBasicExpr(plainAssign[2], vars);
      }
    }

    return {
      ok: true,
      logs:
        logs.length > 0
          ? logs
          : [
              `(${LANGUAGES[lang].name} kodu temel tarayıcı ortamında incelendi; ekrana çıktı yazdırmak için ${
                lang === 'c'
                  ? 'printf()'
                  : lang === 'cpp'
                    ? 'cout <<'
                    : lang === 'csharp'
                      ? 'Console.WriteLine()'
                      : lang === 'java'
                        ? 'System.out.println()'
                        : 'echo'
              } kullanabilirsin.)`,
            ],
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } catch (err) {
    return {
      ok: false,
      logs,
      error: err instanceof Error ? err.message : String(err),
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}

function executeCodeForLanguage(lang: LanguageId, code: string): PlaygroundResult {
  if (lang === 'javascript' || lang === 'python' || lang === 'sql') {
    return executePlaygroundCode(lang, code);
  }
  return runCompiledLikeSnippet(lang, code);
}

interface PracticeCodeRunnerProps {
  activeLanguage: LanguageId;
  activeChallenge?: PracticeChallenge;
}

export const PracticeCodeRunner: React.FC<PracticeCodeRunnerProps> = ({
  activeLanguage,
  activeChallenge,
}) => {
  const [runnerLang, setRunnerLang] = useState<LanguageId>(activeLanguage);
  const [code, setCode] = useState<string>(STARTER_SNIPPETS[activeLanguage]);
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const runRef = useRef<() => void>(() => {});

  // Sync smoothly when the user changes activeLanguage in PracticeStudio
  useEffect(() => {
    setRunnerLang(activeLanguage);
    setCode(STARTER_SNIPPETS[activeLanguage]);
    setResult(null);
  }, [activeLanguage]);

  const handleRun = useCallback(() => {
    const res = executeCodeForLanguage(runnerLang, code);
    setResult(res);
    if (res.ok) {
      toast.success(`${LANGUAGES[runnerLang].name} kodu çalıştırıldı (${res.durationMs} ms)`);
    } else {
      toast.error('Kod çalıştırılırken bir hata oluştu');
    }
  }, [runnerLang, code]);

  useEffect(() => {
    runRef.current = handleRun;
  }, [handleRun]);

  const handleEditorMount: OnMount = (editorInstance, monacoInstance) => {
    ensureCustomTheme(monacoInstance);
    monacoInstance.editor.setTheme('kodatolyesi-obsidian');
    editorInstance.addCommand(
      monacoInstance.KeyMod.CtrlCmd | monacoInstance.KeyCode.Enter,
      () => {
        runRef.current();
      }
    );
  };

  const handleSwitchRunnerLang = (nextLang: LanguageId) => {
    setRunnerLang(nextLang);
    setCode(STARTER_SNIPPETS[nextLang]);
    setResult(null);
  };

  const handleLoadChallengeCode = () => {
    if (!activeChallenge) return;
    const snippet = activeChallenge.solutionCode || activeChallenge.codeBefore;
    setRunnerLang(activeChallenge.languageId);
    setCode(snippet);
    setResult(null);
    toast(`"${activeChallenge.title}" kodu editöre aktarıldı`);
  };

  const handleResetSnippet = () => {
    setCode(STARTER_SNIPPETS[runnerLang]);
    setResult(null);
  };

  return (
    <div className="bg-white border border-[#E8DCE4] rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(31,22,34,0.04)]">
      {/* Top Window Header */}
      <div className="px-5 py-4 bg-[#FAF7F9] border-b border-[#EFE6EC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-[#1F1622]">
              Kod Çalıştırma Penceresi
            </h3>
            <span className="font-mono text-[11px] text-[#6B5A70]">· Monaco Editör</span>
          </div>
          <p className="text-xs text-[#5A4B5E]">
            Kendi kodunu yaz veya aktif alıştırmanın kodunu yükleyip tarayıcıda anında dene.
          </p>
        </div>

        {/* Language Quick Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          {LANGUAGE_ORDER.map((lid) => {
            const active = lid === runnerLang;
            return (
              <button
                key={lid}
                type="button"
                onClick={() => handleSwitchRunnerLang(lid)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#9D174D] text-white'
                    : 'bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#1F1622]'
                }`}
              >
                {LANGUAGES[lid].name}
              </button>
            );
          })}
        </div>
      </div>

      {/* SQL Schema Hint */}
      {runnerLang === 'sql' && (
        <div className="px-5 py-2 border-b border-[#EFE6EC] bg-[#FDF2F8]/60 text-xs text-[#4A3D4F] flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#881337]">Hazır Tablo:</span>
          <code className="font-mono text-[11px] text-[#231926]">
            ogrenciler(id, ad, bolum, puan, aktif)
          </code>
        </div>
      )}

      {/* Split Monaco Editor + Live Output Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Monaco Code Editor */}
        <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#EFE6EC]">
          <div className="px-4 py-2 bg-[#18111B] border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#C8B7C9]">
            <span>{LANGUAGES[runnerLang].name} · main</span>
            <span className="text-[#9E8AA6]">Çalıştır: Ctrl + Enter</span>
          </div>

          <div className="h-[300px] w-full bg-[#1F1622]">
            <Editor
              height="300px"
              language={MONACO_LANGUAGE_MAP[runnerLang]}
              value={code}
              theme="kodatolyesi-obsidian"
              onChange={(val) => setCode(val ?? '')}
              onMount={handleEditorMount}
              loading={
                <div className="h-full flex items-center justify-center bg-[#1F1622] text-xs font-mono text-[#C8B7C9]">
                  Editör hazırlanıyor...
                </div>
              }
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                lineHeight: 22,
                fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                padding: { top: 14, bottom: 14 },
                roundedSelection: true,
                renderLineHighlight: 'line',
                wordWrap: 'on',
              }}
            />
          </div>

          {/* Action Toolbar */}
          <div className="px-4 py-3 bg-[#FAF7F9] border-t border-[#EFE6EC] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {activeChallenge && (
                <button
                  type="button"
                  onClick={handleLoadChallengeCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#881337] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>Sorunun Kodunu Yükle</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleResetSnippet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#1F1622] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Örneğe Sıfırla</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleRun}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kodu Çalıştır</span>
            </button>
          </div>
        </div>

        {/* Right: Output Terminal */}
        <div className="lg:col-span-5 p-5 bg-white flex flex-col justify-between gap-4 min-h-[300px]">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EFE6EC]">
              <span className="text-xs font-semibold text-[#1F1622] inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                <span>Çıktı Konsolu</span>
              </span>

              <div className="flex items-center gap-2">
                {result && (
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      result.ok ? 'text-[#047857]' : 'text-[#9F1239]'
                    }`}
                  >
                    {result.ok ? 'Başarılı' : 'Hata'} · {result.durationMs} ms
                  </span>
                )}
                {result && (
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    aria-label="Çıktıyı temizle"
                    title="Çıktıyı Temizle"
                    className="p-1 rounded-md text-[#6B5A70] hover:text-[#1F1622] hover:bg-[#FAF7F9] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {!result ? (
              <div className="rounded-xl border border-dashed border-[#DDD0D9] bg-[#FAF7F9] p-6 text-center space-y-1.5">
                <p className="text-xs font-medium text-[#231926]">Çıktı henüz oluşturulmadı</p>
                <p className="text-[11px] text-[#6B5A70] leading-relaxed">
                  Soldaki editörde kodunu düzenle ve <strong>Kodu Çalıştır</strong> butonuna tıkla
                  (veya <kbd className="font-mono">Ctrl + Enter</kbd>).
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {result.error && (
                  <div className="p-3.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] flex items-start gap-2.5 text-xs text-[#9F1239]">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <pre className="font-mono whitespace-pre-wrap leading-5">{result.error}</pre>
                  </div>
                )}

                {result.logs.length > 0 && (
                  <div className="rounded-xl bg-[#1F1622] p-4 font-mono text-xs text-[#F3ECF2] space-y-1.5 max-h-[210px] overflow-auto">
                    {result.logs.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap break-words">
                        <span className="text-[#F472B6] mr-2 select-none">&gt;</span>
                        {line}
                      </div>
                    ))}
                  </div>
                )}

                {result.table && result.table.columns.length > 0 && (
                  <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl max-h-[210px]">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] font-mono text-[#5A4B5E]">
                          {result.table.columns.map((col) => (
                            <th key={col} className="py-2 px-3 whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE5EC] font-mono">
                        {result.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {result.table!.columns.map((col) => (
                              <td
                                key={col}
                                className="py-2 px-3 text-[#231926] whitespace-nowrap"
                              >
                                {String(row[col] ?? 'NULL')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>

          <p className="text-[11px] text-[#6B5A70] leading-relaxed">
            JavaScript, Python ve SQL doğrudan tarayıcı motorunda; C, C++, C#, Java ve PHP temel
            değişken/çıktı simülasyonunda çalışır.
          </p>
        </div>
      </div>
    </div>
  );
};
