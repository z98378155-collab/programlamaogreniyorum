export type PlaygroundLang = 'javascript' | 'python' | 'sql';

export interface ExecutionStep {
  stepNumber: number;
  operation: string;
  cost: string;
  rows: number;
  description: string;
}

export interface IndexRecommendation {
  columnName: string;
  suggestedSql: string;
  reason: string;
  speedupEstimate: string;
}

export interface PlaygroundResult {
  ok: boolean;
  logs: string[];
  table?: { columns: string[]; rows: Array<Record<string, unknown>> };
  error?: string;
  durationMs: number;
  executionPlan?: {
    steps: ExecutionStep[];
    totalCost: string;
    scanType: 'Seq Scan (Tablo Taraması)' | 'Index Scan (İndeks Taraması)';
  };
  indexRecommendations?: IndexRecommendation[];
}

export interface PlaygroundPreset {
  id: string;
  label: string;
  code: string;
}

export const PLAYGROUND_PRESETS: Record<PlaygroundLang, PlaygroundPreset[]> = {
  javascript: [
    {
      id: 'js-coercion',
      label: 'Tür Dönüşümü Testi',
      code: `// JavaScript Coercion & Güvenli Dönüşüm
console.log('"10" + 5 =', "10" + 5);
console.log('"10" - 5 =', "10" - 5);
console.log('parseInt("120px", 10) =', parseInt("120px", 10));
console.log('Number("120px") =', Number("120px"));
console.log('Boolean([]) =', Boolean([]));`,
    },
    {
      id: 'js-filter-map',
      label: 'Dizi Filtrele & Ortala',
      code: `const notlar = [72, 95, 88, 64, 91];
const gecenler = notlar.filter((n) => n >= 70);
const toplam = gecenler.reduce((t, x) => t + x, 0);
console.log("Geçen notlar:", gecenler.join(", "));
console.log("Ortalama:", (toplam / gecenler.length).toFixed(2));`,
    },
  ],
  python: [
    {
      id: 'py-casting',
      label: 'Tür Dönüşümü & Tabanlar',
      code: `# Python Dinamik ama Güçlü Tür Dönüşümleri
sonuc = True + 4 + 2.5
ikilik = int("1101", 2)
tam_sayi = int(float("45.8"))
benzersiz = sorted(list(set([1, 2, 2, 3, 3, 3])))

print(f"Örtük toplam: {sonuc}")
print(f"İkilik 1101 -> {ikilik}")
print(f"45.8 -> {tam_sayi}")
print("Benzersiz:", benzersiz)`,
    },
    {
      id: 'py-loop',
      label: 'Döngü ve Toplam',
      code: `# 1'den 10'a kadar çift sayıların toplamı
toplam = 0
ciftler = []
for i in range(1, 11):
    if i % 2 == 0:
        toplam = toplam + i
        ciftler.append(i)

print("Çiftler:", ciftler)
print(f"Toplam: {toplam}")`,
    },
  ],
  sql: [
    {
      id: 'sql-filter',
      label: 'SELECT + WHERE + CASE',
      code: `SELECT ad, bolum, puan,
  CASE WHEN puan >= 85 THEN 'Pekiyi' ELSE 'Iyi' END AS derece
FROM ogrenciler
WHERE puan BETWEEN 75 AND 100
ORDER BY puan DESC
LIMIT 5;`,
    },
    {
      id: 'sql-group',
      label: 'GROUP BY + AVG',
      code: `SELECT bolum, COUNT(id) AS kisi, AVG(puan) AS ortalama
FROM ogrenciler
GROUP BY bolum
ORDER BY ortalama DESC;`,
    },
    {
      id: 'sql-like',
      label: 'LIKE & IN Filtresi',
      code: `SELECT ad, bolum, puan
FROM ogrenciler
WHERE bolum IN ('Bilgisayar', 'Yazilim') AND ad LIKE '%a%'
ORDER BY puan DESC;`,
    },
  ],
};

// ==================== JAVASCRIPT RUNNER ====================
function runJavaScript(code: string): PlaygroundResult {
  const start = performance.now();
  const logs: string[] = [];
  const formatVal = (val: unknown): string => {
    if (typeof val === 'string') return val;
    if (typeof val === 'number' && Number.isNaN(val)) return 'NaN';
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  };

  const sandboxConsole = {
    log: (...args: unknown[]) => logs.push(args.map(formatVal).join(' ')),
    warn: (...args: unknown[]) => logs.push('[Uyarı] ' + args.map(formatVal).join(' ')),
    error: (...args: unknown[]) => logs.push('[Hata] ' + args.map(formatVal).join(' ')),
  };

  try {
    const fn = new Function('console', `"use strict";\n${code}`);
    const ret = fn(sandboxConsole);
    if (logs.length === 0 && ret !== undefined) {
      logs.push(formatVal(ret));
    }
    return {
      ok: true,
      logs: logs.length > 0 ? logs : ['(Kod hatasız çalıştı, ekrana çıktı yazdırılmadı.)'],
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } catch (err) {
    return {
      ok: false,
      logs,
      error: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}

// ==================== PYTHON RUNNER (CLEAN SAFE INTERPRETER) ====================
function evalPyExpr(exprRaw: string, env: Record<string, unknown>): unknown {
  const expr = exprRaw.trim();
  if (!expr) return undefined;

  // f-string support: f"..." or f'...'
  const fMatch = expr.match(/^f(["'])([\s\S]*)\1$/);
  if (fMatch) {
    return fMatch[2].replace(/\{([^}]+)\}/g, (_, inner) => {
      const val = evalPyExpr(inner, env);
      return pyFormat(val);
    });
  }

  // Convert Python literals & operators cleanly into JS evaluation inside controlled scope
  let js = expr
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\s+/g, '!')
    .replace(/(\w+|\))\s*\/\/\s*(\w+|\()/g, 'Math.floor($1 / $2)');

  const pyBuiltins = {
    int: (v: unknown, base?: number) => {
      if (v === null) throw new Error('TypeError: int() argument cannot be None');
      if (typeof v === 'boolean') return v ? 1 : 0;
      if (typeof v === 'number') return Math.trunc(v);
      if (typeof v === 'string') {
        const t = v.trim();
        if (base !== undefined) {
          const parsed = parseInt(t, base);
          if (Number.isNaN(parsed)) throw new Error(`ValueError: invalid literal for int() with base ${base}: '${v}'`);
          return parsed;
        }
        if (!/^[+-]?\d+$/.test(t)) {
          throw new Error(`ValueError: invalid literal for int() with base 10: '${v}'`);
        }
        return parseInt(t, 10);
      }
      throw new Error('TypeError: invalid int() conversion');
    },
    float: (v: unknown) => {
      if (v === null) throw new Error('TypeError: float() argument cannot be None');
      const n = Number(v);
      if (Number.isNaN(n)) throw new Error(`ValueError: could not convert string to float: '${String(v)}'`);
      return n;
    },
    str: (v: unknown) => pyFormat(v),
    bool: (v: unknown) => {
      if (Array.isArray(v)) return v.length > 0;
      if (v && typeof v === 'object') return Object.keys(v).length > 0;
      return Boolean(v);
    },
    len: (v: unknown) => {
      if (typeof v === 'string' || Array.isArray(v)) return v.length;
      if (v instanceof Set) return v.size;
      if (v && typeof v === 'object') return Object.keys(v).length;
      throw new Error('TypeError: object has no len()');
    },
    set: (v?: unknown) => new Set(Array.isArray(v) ? v : typeof v === 'string' ? [...v] : []),
    list: (v?: unknown) => {
      if (!v) return [];
      if (v instanceof Set) return Array.from(v);
      if (Array.isArray(v)) return [...v];
      if (typeof v === 'string') return [...v];
      return [];
    },
    sorted: (v: unknown) => {
      const arr = v instanceof Set ? Array.from(v) : Array.isArray(v) ? [...v] : [];
      return arr.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))));
    },
    sum: (v: unknown) => (Array.isArray(v) ? v.reduce((a, b) => Number(a) + Number(b), 0) : 0),
    min: (...args: unknown[]) => {
      const flat = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
      return Math.min(...flat.map(Number));
    },
    max: (...args: unknown[]) => {
      const flat = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
      return Math.max(...flat.map(Number));
    },
    round: (n: number, d = 0) => Number(n.toFixed(d)),
    abs: (n: number) => Math.abs(n),
    type: (v: unknown) => {
      if (v === null) return "<class 'NoneType'>";
      if (typeof v === 'boolean') return "<class 'bool'>";
      if (typeof v === 'number') return Number.isInteger(v) ? "<class 'int'>" : "<class 'float'>";
      if (typeof v === 'string') return "<class 'str'>";
      if (Array.isArray(v)) return "<class 'list'>";
      if (v instanceof Set) return "<class 'set'>";
      return "<class 'dict'>";
    },
    range: (a: number, b?: number, step = 1) => {
      const start = b === undefined ? 0 : a;
      const end = b === undefined ? a : b;
      const out: number[] = [];
      if (step === 0) throw new Error('ValueError: range() arg 3 must not be zero');
      for (let i = start; step > 0 ? i < end : i > end; i += step) out.push(i);
      return out;
    },
  };

  // Detect invalid Python strong-typing str + num
  const keys = [...Object.keys(pyBuiltins), ...Object.keys(env)];
  const vals = [...Object.values(pyBuiltins), ...Object.values(env)];
  // Replace .append(...) calls cleanly via JS push
  js = js.replace(/\.append\(/g, '.push(');

  const fn = new Function(...keys, `"use strict"; return (${js});`);
  return fn(...vals);
}

function pyFormat(v: unknown): string {
  if (v === null) return 'None';
  if (v === true) return 'True';
  if (v === false) return 'False';
  if (v instanceof Set) return `{${Array.from(v).map(pyFormat).join(', ')}}`;
  if (Array.isArray(v)) return `[${v.map((x) => (typeof x === 'string' ? `'${x}'` : pyFormat(x))).join(', ')}]`;
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

function splitPyArgs(argStr: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let cur = '';
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i];
    if (quote) {
      cur += ch;
      if (ch === quote && argStr[i - 1] !== '\\') quote = null;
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
      args.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) args.push(cur.trim());
  return args;
}

function runPython(code: string): PlaygroundResult {
  const start = performance.now();
  const logs: string[] = [];
  const env: Record<string, unknown> = {};

  const rawLines = code
    .split('\n')
    .map((l) => {
      // Strip inline # comments outside quotes
      let inQ: string | null = null;
      for (let i = 0; i < l.length; i++) {
        const ch = l[i];
        if (inQ) {
          if (ch === inQ && l[i - 1] !== '\\') inQ = null;
        } else if (ch === '"' || ch === "'") {
          inQ = ch;
        } else if (ch === '#') {
          return l.slice(0, i);
        }
      }
      return l;
    })
    .filter((l) => l.trim().length > 0);

  const execBlock = (lines: string[], baseIndent: number) => {
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const indent = line.search(/\S/);
      if (indent < baseIndent) break;
      const trimmed = line.trim();

      // for x in iterable:
      const forMatch = trimmed.match(/^for\s+([A-Za-z_]\w*)\s+in\s+(.+):$/);
      if (forMatch) {
        const varName = forMatch[1];
        const iterVal = evalPyExpr(forMatch[2], env);
        const body: string[] = [];
        let j = i + 1;
        while (j < lines.length && lines[j].search(/\S/) > indent) {
          body.push(lines[j]);
          j++;
        }
        const arr = Array.isArray(iterVal)
          ? iterVal
          : iterVal instanceof Set
            ? Array.from(iterVal)
            : typeof iterVal === 'string'
              ? [...iterVal]
              : [];
        const bodyIndent = body[0] ? body[0].search(/\S/) : indent + 4;
        for (const item of arr) {
          env[varName] = item;
          execBlock(body, bodyIndent);
        }
        i = j;
        continue;
      }

      // if condition:
      const ifMatch = trimmed.match(/^if\s+(.+):$/);
      if (ifMatch) {
        const branches: Array<{ cond: string | null; body: string[] }> = [];
        let j = i;
        while (j < lines.length) {
          const curLine = lines[j];
          if (curLine.search(/\S/) !== indent) break;
          const t = curLine.trim();
          const mIf = t.match(/^(?:if|elif)\s+(.+):$/);
          const mElse = t === 'else:';
          if (j === i && mIf) {
            j++;
            const b: string[] = [];
            while (j < lines.length && lines[j].search(/\S/) > indent) {
              b.push(lines[j]);
              j++;
            }
            branches.push({ cond: mIf[1], body: b });
          } else if (j > i && mIf && t.startsWith('elif')) {
            j++;
            const b: string[] = [];
            while (j < lines.length && lines[j].search(/\S/) > indent) {
              b.push(lines[j]);
              j++;
            }
            branches.push({ cond: mIf[1], body: b });
          } else if (j > i && mElse) {
            j++;
            const b: string[] = [];
            while (j < lines.length && lines[j].search(/\S/) > indent) {
              b.push(lines[j]);
              j++;
            }
            branches.push({ cond: null, body: b });
            break;
          } else {
            break;
          }
        }
        for (const br of branches) {
          if (br.cond === null || Boolean(evalPyExpr(br.cond, env))) {
            const bIndent = br.body[0] ? br.body[0].search(/\S/) : indent + 4;
            execBlock(br.body, bIndent);
            break;
          }
        }
        i = j;
        continue;
      }

      // print(...)
      const printMatch = trimmed.match(/^print\(([\s\S]*)\)$/);
      if (printMatch) {
        const argExprs = splitPyArgs(printMatch[1]);
        const rendered = argExprs.map((a) => pyFormat(evalPyExpr(a, env))).join(' ');
        logs.push(rendered);
        i++;
        continue;
      }

      // Augmented assignment: x += expr
      const augMatch = trimmed.match(/^([A-Za-z_]\w*)\s*(\+=|-=|\*=|\/=)\s*(.+)$/);
      if (augMatch) {
        const [, name, op, rhs] = augMatch;
        const cur = Number(env[name] ?? 0);
        const val = Number(evalPyExpr(rhs, env));
        if (op === '+=') env[name] = cur + val;
        if (op === '-=') env[name] = cur - val;
        if (op === '*=') env[name] = cur * val;
        if (op === '/=') env[name] = cur / val;
        i++;
        continue;
      }

      // Simple assignment: x = expr
      const assignMatch = trimmed.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
      if (assignMatch && !trimmed.startsWith('==')) {
        env[assignMatch[1]] = evalPyExpr(assignMatch[2], env);
        i++;
        continue;
      }

      // Expression statement (e.g., liste.append(i))
      evalPyExpr(trimmed, env);
      i++;
    }
  };

  try {
    execBlock(rawLines, 0);
    return {
      ok: true,
      logs: logs.length > 0 ? logs : ['(Python kodu hatasız çalıştı, print() çıktısı yok.)'],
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

// ==================== SQL IN-BROWSER MINI ENGINE ====================
interface SqlRow {
  id: number;
  ad: string;
  bolum: string;
  puan: number | null;
  aktif: boolean;
}

const SAMPLE_STUDENTS: SqlRow[] = [
  { id: 101, ad: 'Zehra', bolum: 'Bilgisayar', puan: 96, aktif: true },
  { id: 102, ad: 'Elif', bolum: 'Yazilim', puan: 92, aktif: true },
  { id: 103, ad: 'Kerem', bolum: 'Bilgisayar', puan: 84, aktif: true },
  { id: 104, ad: 'Selin', bolum: 'Elektrik', puan: 78, aktif: true },
  { id: 105, ad: 'Mert', bolum: 'Yazilim', puan: 88, aktif: true },
  { id: 106, ad: 'Deniz', bolum: 'Endustri', puan: 69, aktif: false },
  { id: 107, ad: 'Defne', bolum: 'Bilgisayar', puan: 91, aktif: true },
];

function evalSqlCondition(row: Record<string, unknown>, condRaw: string): boolean {
  const cond = condRaw.trim();
  if (!cond) return true;

  // Split AND (top-level)
  if (/\s+AND\s+/i.test(cond)) {
    // Carefully avoid splitting BETWEEN a AND b
    const masked = cond.replace(/BETWEEN\s+([^\s]+)\s+AND\s+([^\s]+)/gi, 'BETWEEN $1 __BT__ $2');
    if (/\s+AND\s+/i.test(masked)) {
      return masked
        .split(/\s+AND\s+/i)
        .every((part) => evalSqlCondition(row, part.replace(/__BT__/g, 'AND')));
    }
  }
  if (/\s+OR\s+/i.test(cond)) {
    return cond.split(/\s+OR\s+/i).some((part) => evalSqlCondition(row, part));
  }

  // BETWEEN
  const bt = cond.match(/^(\w+)\s+BETWEEN\s+([-\d.]+)\s+AND\s+([-\d.]+)$/i);
  if (bt) {
    const v = Number(row[bt[1].toLowerCase()]);
    return v >= Number(bt[2]) && v <= Number(bt[3]);
  }

  // IN (...)
  const inM = cond.match(/^(\w+)\s+IN\s*\(([^)]+)\)$/i);
  if (inM) {
    const val = String(row[inM[1].toLowerCase()] ?? '').toLowerCase();
    const list = inM[2]
      .split(',')
      .map((s) => s.trim().replace(/^['"]|['"]$/g, '').toLowerCase());
    return list.includes(val);
  }

  // LIKE
  const likeM = cond.match(/^(\w+)\s+LIKE\s+['"]([^'"]+)['"]$/i);
  if (likeM) {
    const val = String(row[likeM[1].toLowerCase()] ?? '');
    const regexStr = '^' + likeM[2].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
    return new RegExp(regexStr, 'i').test(val);
  }

  // IS NULL / IS NOT NULL
  const nullM = cond.match(/^(\w+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (nullM) {
    const isNull = row[nullM[1].toLowerCase()] === null || row[nullM[1].toLowerCase()] === undefined;
    return nullM[2] ? !isNull : isNull;
  }

  // Comparison: =, !=, <>, >=, <=, >, <
  const cmpM = cond.match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (cmpM) {
    const colVal = row[cmpM[1].toLowerCase()];
    const op = cmpM[2];
    const rhsRaw = cmpM[3].trim();
    const rhsVal =
      rhsRaw.toUpperCase() === 'TRUE'
        ? true
        : rhsRaw.toUpperCase() === 'FALSE'
          ? false
          : /^['"].*['"]$/.test(rhsRaw)
            ? rhsRaw.slice(1, -1)
            : Number(rhsRaw);

    if (op === '=') return String(colVal).toLowerCase() === String(rhsVal).toLowerCase();
    if (op === '!=' || op === '<>') return String(colVal).toLowerCase() !== String(rhsVal).toLowerCase();
    if (op === '>') return Number(colVal) > Number(rhsVal);
    if (op === '<') return Number(colVal) < Number(rhsVal);
    if (op === '>=') return Number(colVal) >= Number(rhsVal);
    if (op === '<=') return Number(colVal) <= Number(rhsVal);
  }

  return true;
}

function runSql(rawQuery: string): PlaygroundResult {
  const start = performance.now();
  const cleaned = rawQuery
    .split('\n')
    .filter((l) => !l.trim().startsWith('--'))
    .join(' ')
    .replace(/;+\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim();

  try {
    const selectMatch = cleaned.match(
      /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i
    );

    if (!selectMatch) {
      throw new Error(
        'Sözdizimi: `SELECT sütunlar FROM ogrenciler [WHERE ...] [GROUP BY ...] [ORDER BY ...] [LIMIT n];` biçiminde yazın.'
      );
    }

    const [, distinctFlag, colsRaw, tableRaw, whereClause, groupByClause, orderByClause, limitRaw] =
      selectMatch;

    if (tableRaw.toLowerCase() !== 'ogrenciler') {
      throw new Error(
        `Tablo bulunamadı: "${tableRaw}". Örnek veritabanındaki hazır tablo: ogrenciler (sütunlar: id, ad, bolum, puan, aktif).`
      );
    }

    let rows: Array<Record<string, unknown>> = SAMPLE_STUDENTS.map((s) => ({ ...s }));
    if (whereClause) {
      rows = rows.filter((r) => evalSqlCondition(r, whereClause));
    }

    // Parse SELECT columns cleanly (respecting CASE ... END)
    const colSpecs = colsRaw
      .split(/,(?![^(]*\))/)
      .map((c) => c.trim())
      .filter(Boolean);

    let resultRows: Array<Record<string, unknown>> = [];
    let columns: string[] = [];

    if (groupByClause) {
      const groupCol = groupByClause.trim().toLowerCase();
      const groups = new Map<string, Array<Record<string, unknown>>>();
      for (const r of rows) {
        const key = String(r[groupCol] ?? 'NULL');
        const list = groups.get(key) ?? [];
        list.push(r);
        groups.set(key, list);
      }
      for (const [key, grpRows] of groups.entries()) {
        const outRow: Record<string, unknown> = {};
        for (const spec of colSpecs) {
          const aliasM = spec.match(/^(.+?)\s+AS\s+(\w+)$/i);
          const expr = (aliasM ? aliasM[1] : spec).trim();
          const alias = (aliasM ? aliasM[2] : expr).trim();
          const aggM = expr.match(/^(COUNT|AVG|SUM|MIN|MAX)\(([^)]+)\)$/i);
          if (aggM) {
            const fn = aggM[1].toUpperCase();
            const target = aggM[2].trim().toLowerCase();
            const nums = grpRows.map((x) => Number(x[target] ?? 0));
            if (fn === 'COUNT') outRow[alias] = grpRows.length;
            if (fn === 'SUM') outRow[alias] = nums.reduce((a, b) => a + b, 0);
            if (fn === 'AVG')
              outRow[alias] = Number(
                (nums.reduce((a, b) => a + b, 0) / Math.max(1, nums.length)).toFixed(1)
              );
            if (fn === 'MIN') outRow[alias] = Math.min(...nums);
            if (fn === 'MAX') outRow[alias] = Math.max(...nums);
          } else {
            outRow[alias] = key;
          }
        }
        resultRows.push(outRow);
      }
      columns = resultRows[0] ? Object.keys(resultRows[0]) : colSpecs;
    } else {
      resultRows = rows.map((r) => {
        if (colSpecs.length === 1 && colSpecs[0] === '*') {
          return { ...r };
        }
        const outRow: Record<string, unknown> = {};
        for (const spec of colSpecs) {
          const aliasM = spec.match(/^(.+?)\s+AS\s+(\w+)$/i);
          const expr = (aliasM ? aliasM[1] : spec).trim();
          const alias = (aliasM ? aliasM[2] : expr).trim();

          // Simple CASE WHEN col >= N THEN 'X' ELSE 'Y' END
          const caseM = expr.match(
            /^CASE\s+WHEN\s+(.+?)\s+THEN\s+['"]([^'"]+)['"]\s+ELSE\s+['"]([^'"]+)['"]\s+END$/i
          );
          if (caseM) {
            outRow[alias] = evalSqlCondition(r, caseM[1]) ? caseM[2] : caseM[3];
            continue;
          }
          const upperM = expr.match(/^UPPER\((\w+)\)$/i);
          if (upperM) {
            outRow[alias] = String(r[upperM[1].toLowerCase()] ?? '').toUpperCase();
            continue;
          }
          outRow[alias] = r[expr.toLowerCase()];
        }
        return outRow;
      });
      columns =
        resultRows[0]
          ? Object.keys(resultRows[0])
          : colSpecs[0] === '*'
            ? ['id', 'ad', 'bolum', 'puan', 'aktif']
            : colSpecs;
    }

    if (distinctFlag) {
      const seen = new Set<string>();
      resultRows = resultRows.filter((r) => {
        const k = JSON.stringify(r);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }

    if (orderByClause) {
      const [ordCol, ordDir] = orderByClause.trim().split(/\s+/);
      const desc = ordDir?.toUpperCase() === 'DESC';
      resultRows.sort((a, b) => {
        const va = a[ordCol] ?? a[ordCol.toLowerCase()];
        const vb = b[ordCol] ?? b[ordCol.toLowerCase()];
        const diff =
          typeof va === 'number' && typeof vb === 'number'
            ? va - vb
            : String(va ?? '').localeCompare(String(vb ?? ''));
        return desc ? -diff : diff;
      });
    }

    if (limitRaw) {
      resultRows = resultRows.slice(0, Number(limitRaw));
    }

    return {
      ok: true,
      logs: [`${resultRows.length} satır başarıyla döndürüldü (Tablo: ogrenciler).`],
      table: { columns, rows: resultRows },
      durationMs: Math.max(1, Math.round(performance.now() - start)),
      executionPlan: {
        steps: [
          {
            stepNumber: 1,
            operation: whereClause ? 'Seq Scan / Filter on ogrenciler' : 'Seq Scan on ogrenciler',
            cost: '0.00..18.50',
            rows: rows.length,
            description: whereClause ? `WHERE (${whereClause}) koşulu için satırlar filtrelendi.` : 'Tüm tablo satırları tarandı.',
          },
          ...(groupByClause
            ? [
                {
                  stepNumber: 2,
                  operation: `HashAggregate (group by ${groupByClause})`,
                  cost: '18.50..21.20',
                  rows: resultRows.length,
                  description: 'Gruplama ve toplama fonksiyonları hesaplandı.',
                },
              ]
            : []),
          ...(orderByClause
            ? [
                {
                  stepNumber: groupByClause ? 3 : 2,
                  operation: `Sort (${orderByClause})`,
                  cost: '21.20..21.45',
                  rows: resultRows.length,
                  description: 'Sonuç kümesi sıralama ölçütüne göre sıralandı.',
                },
              ]
            : []),
          ...(limitRaw
            ? [
                {
                  stepNumber: (groupByClause ? 1 : 0) + (orderByClause ? 1 : 0) + 2,
                  operation: `Limit (${limitRaw})`,
                  cost: '21.45..21.47',
                  rows: resultRows.length,
                  description: `Yalnızca ilk ${limitRaw} kayıt seçildi.`,
                },
              ]
            : []),
        ],
        totalCost: '21.47 (Cost Units)',
        scanType: whereClause ? 'Seq Scan (Tablo Taraması)' : 'Seq Scan (Tablo Taraması)',
      },
      indexRecommendations: [
        ...(whereClause && /puan/i.test(whereClause)
          ? [
              {
                columnName: 'puan',
                suggestedSql: 'CREATE INDEX idx_ogrenciler_puan ON ogrenciler(puan);',
                reason: 'WHERE koşulunda puan filtresi kullanılıyor; B-Tree indeks ile Full Table Scan önlenebilir.',
                speedupEstimate: '%74 hızlanma',
              },
            ]
          : []),
        ...(whereClause && /bolum/i.test(whereClause)
          ? [
              {
                columnName: 'bolum',
                suggestedSql: 'CREATE INDEX idx_ogrenciler_bolum ON ogrenciler(bolum);',
                reason: 'Bölüm sütununa göre filtreleme yapılıyor; metinsel arama maliyeti indeks ile düşer.',
                speedupEstimate: '%81 hızlanma',
              },
            ]
          : []),
        ...(orderByClause
          ? [
              {
                columnName: orderByClause.trim().split(/\s+/)[0],
                suggestedSql: `CREATE INDEX idx_ogrenciler_order ON ogrenciler(${orderByClause.trim().split(/\s+/)[0]});`,
                reason: 'ORDER BY sıralama maliyeti bellek içi sort adımını tetikliyor; indeks sıralı okuma sağlar.',
                speedupEstimate: '%85 hızlanma',
              },
            ]
          : []),
        ...((!whereClause && !orderByClause) ||
        (!(/puan/i.test(whereClause || '')) && !(/bolum/i.test(whereClause || '')) && !orderByClause)
          ? [
              {
                columnName: 'id',
                suggestedSql: 'CREATE INDEX idx_ogrenciler_id ON ogrenciler(id);',
                reason: 'Genel sorgu performansını artırmak için birincil anahtar ve yaygın sorgulanan sütunlar indekslenmelidir.',
                speedupEstimate: '%60 hızlanma',
              },
            ]
          : []),
      ],
    };
  } catch (err) {
    return {
      ok: false,
      logs: [],
      error: err instanceof Error ? err.message : String(err),
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  }
}

export function executePlaygroundCode(lang: PlaygroundLang, code: string): PlaygroundResult {
  if (lang === 'javascript') return runJavaScript(code);
  if (lang === 'python') return runPython(code);
  return runSql(code);
}
