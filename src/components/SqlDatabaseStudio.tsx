import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Copy,
  Database,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Table2,
} from 'lucide-react';
import { toast } from 'sonner';

type SqlRow = Record<string, string | number | null>;

interface TableSchema {
  name: string;
  description: string;
  columns: { name: string; type: string; key?: 'PK' | 'FK' }[];
  rows: SqlRow[];
}

const CORPORATE_DB: Record<string, TableSchema> = {
  departmanlar: {
    name: 'departmanlar',
    description: 'Şirket mühendislik ve operasyon birimleri',
    columns: [
      { name: 'id', type: 'INT', key: 'PK' },
      { name: 'ad', type: 'VARCHAR(60)' },
      { name: 'sehir', type: 'VARCHAR(40)' },
      { name: 'butce', type: 'DECIMAL' },
    ],
    rows: [
      { id: 1, ad: 'Backend Platform', sehir: 'İstanbul', butce: 950000 },
      { id: 2, ad: 'Veri Mühendisliği', sehir: 'Ankara', butce: 780000 },
      { id: 3, ad: 'Siber Güvenlik', sehir: 'İstanbul', butce: 840000 },
      { id: 4, ad: 'Bulut & DevOps', sehir: 'İzmir', butce: 690000 },
    ],
  },
  calisanlar: {
    name: 'calisanlar',
    description: 'Departmanlara bağlı teknik ekip üyeleri',
    columns: [
      { name: 'id', type: 'INT', key: 'PK' },
      { name: 'ad_soyad', type: 'VARCHAR(80)' },
      { name: 'departman_id', type: 'INT', key: 'FK' },
      { name: 'seviye', type: 'VARCHAR(20)' },
      { name: 'maas', type: 'INT' },
    ],
    rows: [
      { id: 1, ad_soyad: 'Zehra Demir', departman_id: 1, seviye: 'Senior', maas: 112000 },
      { id: 2, ad_soyad: 'Mert Kaya', departman_id: 1, seviye: 'Mid', maas: 84000 },
      { id: 3, ad_soyad: 'Elif Yılmaz', departman_id: 2, seviye: 'Senior', maas: 108000 },
      { id: 4, ad_soyad: 'Kerem Şahin', departman_id: 3, seviye: 'Mid', maas: 91000 },
      { id: 5, ad_soyad: 'Selin Arslan', departman_id: 1, seviye: 'Junior', maas: 62000 },
      { id: 6, ad_soyad: 'Deniz Koç', departman_id: 4, seviye: 'Senior', maas: 105000 },
      { id: 7, ad_soyad: 'Buse Aydın', departman_id: 2, seviye: 'Junior', maas: 59000 },
    ],
  },
  musteriler: {
    name: 'musteriler',
    description: 'Kurumsal B2B müşteri hesapları',
    columns: [
      { name: 'id', type: 'INT', key: 'PK' },
      { name: 'sirket', type: 'VARCHAR(80)' },
      { name: 'sehir', type: 'VARCHAR(40)' },
      { name: 'segment', type: 'VARCHAR(30)' },
    ],
    rows: [
      { id: 10, sirket: 'Anadolu FinTech A.Ş.', sehir: 'İstanbul', segment: 'Enterprise' },
      { id: 11, sirket: 'Marmara Lojistik', sehir: 'Bursa', segment: 'Growth' },
      { id: 12, sirket: 'Ege Sağlık Teknolojileri', sehir: 'İzmir', segment: 'Enterprise' },
      { id: 13, sirket: 'Başkent Bulut Sistemleri', sehir: 'Ankara', segment: 'Starter' },
    ],
  },
  siparisler: {
    name: 'siparisler',
    description: 'Müşteri lisans ve altyapı siparişleri',
    columns: [
      { name: 'id', type: 'INT', key: 'PK' },
      { name: 'musteri_id', type: 'INT', key: 'FK' },
      { name: 'tutar', type: 'INT' },
      { name: 'durum', type: 'VARCHAR(20)' },
      { name: 'yil', type: 'INT' },
    ],
    rows: [
      { id: 101, musteri_id: 10, tutar: 48000, durum: 'Odendi', yil: 2026 },
      { id: 102, musteri_id: 10, tutar: 32000, durum: 'Odendi', yil: 2026 },
      { id: 103, musteri_id: 11, tutar: 19500, durum: 'Bekliyor', yil: 2026 },
      { id: 104, musteri_id: 12, tutar: 64000, durum: 'Odendi', yil: 2026 },
      { id: 105, musteri_id: 12, tutar: 27000, durum: 'Iptal', yil: 2025 },
    ],
  },
};

interface SqlExecutionResult {
  columns: string[];
  rows: SqlRow[];
  durationMs: number;
  info?: string;
  error?: string;
}

interface SqlPreset {
  id: string;
  label: string;
  sql: string;
}

const SQL_PRESETS: SqlPreset[] = [
  {
    id: 'join-basic',
    label: 'INNER JOIN (Çalışan & Departman)',
    sql: `SELECT c.ad_soyad, d.ad AS departman, c.seviye, c.maas
FROM calisanlar c
INNER JOIN departmanlar d ON c.departman_id = d.id
ORDER BY c.maas DESC;`,
  },
  {
    id: 'group-by',
    label: 'GROUP BY & AVG Maaş',
    sql: `SELECT seviye, COUNT(*) AS kisi_sayisi, AVG(maas) AS ortalama_maas
FROM calisanlar
GROUP BY seviye
ORDER BY ortalama_maas DESC;`,
  },
  {
    id: 'left-join',
    label: 'LEFT JOIN (Siparişi Olmayan Müşteri)',
    sql: `SELECT m.sirket, m.segment, s.tutar, s.durum
FROM musteriler m
LEFT JOIN siparisler s ON m.id = s.musteri_id;`,
  },
  {
    id: 'having',
    label: 'GROUP BY + HAVING (Yüksek Ciro)',
    sql: `SELECT musteri_id, COUNT(*) AS siparis_adedi, SUM(tutar) AS toplam_tutar
FROM siparisler
WHERE durum = 'Odendi'
GROUP BY musteri_id
HAVING toplam_tutar > 50000;`,
  },
  {
    id: 'create-index',
    label: 'CREATE INDEX (İndeks Oluştur)',
    sql: `CREATE INDEX idx_calisan_departman ON calisanlar (departman_id);`,
  },
  {
    id: 'explain',
    label: 'EXPLAIN Sorgu Planı',
    sql: `EXPLAIN SELECT ad_soyad, maas FROM calisanlar WHERE departman_id = 1;`,
  },
];

interface SqlMission {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  verify: (res: SqlExecutionResult) => boolean;
}

const SQL_MISSIONS: SqlMission[] = [
  {
    id: 'sql_m1',
    title: 'Senior Mühendisleri Listele',
    prompt: 'calisanlar tablosundan sadece seviye = \'Senior\' olan 3 kişiyi getir.',
    hint: "SELECT ad_soyad, maas FROM calisanlar WHERE seviye = 'Senior';",
    verify: (res) =>
      !res.error &&
      res.rows.length === 3 &&
      res.rows.every((r) => String(r.seviye ?? 'Senior') === 'Senior'),
  },
  {
    id: 'sql_m2',
    title: 'Departman Bazlı Çalışan Sayısı',
    prompt: 'departman_id alanına göre GROUP BY yapıp COUNT(*) ile her departmandaki kişi sayısını bul.',
    hint: 'SELECT departman_id, COUNT(*) AS adet FROM calisanlar GROUP BY departman_id;',
    verify: (res) => !res.error && res.rows.length === 4 && res.columns.length >= 2,
  },
  {
    id: 'sql_m3',
    title: 'Ödenmiş Siparişleri Müşteriyle Birleştir',
    prompt: "musteriler ve siparisler tablolarını INNER JOIN ile birleştirip durum = 'Odendi' olan 3 kaydı getir.",
    hint: "SELECT m.sirket, s.tutar FROM musteriler m INNER JOIN siparisler s ON m.id = s.musteri_id WHERE s.durum = 'Odendi';",
    verify: (res) => !res.error && res.rows.length === 3,
  },
];

function stripQuotes(val: string): string {
  const t = val.trim();
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  return t;
}

function resolveValue(row: SqlRow, expr: string): string | number | null {
  const key = expr.trim();
  if (key in row) return row[key];
  const bare = key.includes('.') ? key.split('.').pop()! : key;
  if (bare in row) return row[bare];
  const lower = key.toLowerCase();
  for (const k of Object.keys(row)) {
    if (k.toLowerCase() === lower || k.toLowerCase().endsWith(`.${lower}`)) {
      return row[k];
    }
  }
  return null;
}

function evalSimpleCondition(row: SqlRow, cond: string): boolean {
  const trimmed = cond.trim();
  if (!trimmed) return true;

  const isNullMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (isNullMatch) {
    const val = resolveValue(row, isNullMatch[1]);
    return isNullMatch[2] ? val !== null && val !== undefined : val === null || val === undefined;
  }

  const inMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s+IN\s*\(([^)]+)\)$/i);
  if (inMatch) {
    const val = resolveValue(row, inMatch[1]);
    const list = inMatch[2].split(',').map((item) => stripQuotes(item).toLowerCase());
    return val !== null && list.includes(String(val).toLowerCase());
  }

  const likeMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s+LIKE\s+(.+)$/i);
  if (likeMatch) {
    const val = resolveValue(row, likeMatch[1]);
    if (val === null) return false;
    const pattern = stripQuotes(likeMatch[2])
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/%/g, '.*');
    return new RegExp(`^${pattern}$`, 'i').test(String(val));
  }

  const cmpMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!cmpMatch) return true;

  const leftVal = resolveValue(row, cmpMatch[1]);
  const op = cmpMatch[2];
  const rightRaw = stripQuotes(cmpMatch[3]);
  const rightNum = Number(rightRaw);
  const leftNum = typeof leftVal === 'number' ? leftVal : Number(leftVal);
  const bothNumeric =
    leftVal !== null &&
    !Number.isNaN(leftNum) &&
    !Number.isNaN(rightNum) &&
    cmpMatch[3].trim() === String(rightNum);

  if (leftVal === null) return false;

  switch (op) {
    case '=':
      return bothNumeric
        ? leftNum === rightNum
        : String(leftVal).toLowerCase() === rightRaw.toLowerCase();
    case '!=':
    case '<>':
      return bothNumeric
        ? leftNum !== rightNum
        : String(leftVal).toLowerCase() !== rightRaw.toLowerCase();
    case '>':
      return leftNum > rightNum;
    case '<':
      return leftNum < rightNum;
    case '>=':
      return leftNum >= rightNum;
    case '<=':
      return leftNum <= rightNum;
    default:
      return true;
  }
}

function evalWhereClause(row: SqlRow, whereExpr: string): boolean {
  const orParts = whereExpr.split(/\s+OR\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart.split(/\s+AND\s+/i);
    return andParts.every((andPart) => evalSimpleCondition(row, andPart));
  });
}

function prefixRow(row: SqlRow, tableName: string, alias?: string): SqlRow {
  const next: SqlRow = { ...row };
  for (const [k, v] of Object.entries(row)) {
    next[`${tableName}.${k}`] = v;
    if (alias) next[`${alias}.${k}`] = v;
  }
  return next;
}

function executeClientSql(
  rawSql: string,
  indexes: Record<string, string[]>,
  onAddIndex: (table: string, col: string) => void
): SqlExecutionResult {
  const started = performance.now();
  const sql = rawSql.trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');

  if (!sql) {
    return { columns: [], rows: [], durationMs: 1, error: 'Lütfen bir SQL sorgusu yaz.' };
  }

  // CREATE INDEX support
  const createIdxMatch = sql.match(
    /^CREATE\s+INDEX\s+([a-zA-Z0-9_]+)\s+ON\s+([a-zA-Z0-9_]+)\s*\(([a-zA-Z0-9_]+)\)$/i
  );
  if (createIdxMatch) {
    const idxName = createIdxMatch[1];
    const tableName = createIdxMatch[2].toLowerCase();
    const colName = createIdxMatch[3].toLowerCase();
    const tbl = CORPORATE_DB[tableName];
    if (!tbl) {
      return {
        columns: [],
        rows: [],
        durationMs: 1,
        error: `Tablo bulunamadı: ${tableName}`,
      };
    }
    if (!tbl.columns.some((c) => c.name === colName)) {
      return {
        columns: [],
        rows: [],
        durationMs: 1,
        error: `${tableName} tablosunda "${colName}" sütunu yok.`,
      };
    }
    onAddIndex(tableName, colName);
    return {
      columns: ['islem', 'indeks_adi', 'tablo', 'sutun', 'tip'],
      rows: [
        {
          islem: 'CREATE INDEX',
          indeks_adi: idxName,
          tablo: tableName,
          sutun: colName,
          tip: 'B-Tree',
        },
      ],
      durationMs: Math.max(2, Math.round(performance.now() - started + 3)),
      info: `${idxName} B-Tree indeksi ${tableName}(${colName}) üzerinde oluşturuldu. Artık EXPLAIN planında Index Seek görünecektir.`,
    };
  }

  // EXPLAIN support
  if (/^EXPLAIN\s+/i.test(sql)) {
    const inner = sql.replace(/^EXPLAIN\s+/i, '');
    const fromMatch = inner.match(/FROM\s+([a-zA-Z0-9_]+)/i);
    const whereMatch = inner.match(/WHERE\s+([a-zA-Z0-9_.]+)\s*=/i);
    const tableName = fromMatch ? fromMatch[1].toLowerCase() : 'calisanlar';
    const filterCol = whereMatch ? whereMatch[1].split('.').pop()!.toLowerCase() : null;
    const tableIndexes = indexes[tableName] ?? [];
    const usesIndex = Boolean(filterCol && (filterCol === 'id' || tableIndexes.includes(filterCol)));

    return {
      columns: ['adim', 'tablo', 'erisim_plani', 'kullanilan_indeks', 'tahmini_maliyet'],
      rows: [
        {
          adim: 1,
          tablo: tableName,
          erisim_plani: usesIndex ? 'Index Seek (B-Tree)' : 'Full Table Scan (Seq Scan)',
          kullanilan_indeks: usesIndex
            ? filterCol === 'id'
              ? `PK_${tableName}_id`
              : `idx_${tableName}_${filterCol}`
            : 'Yok',
          tahmini_maliyet: usesIndex ? 'O(log n) · Düşük' : 'O(n) · Yüksek',
        },
      ],
      durationMs: 2,
      info: usesIndex
        ? 'Sorgu B-Tree indeksi üzerinden doğrudan hedeflenen satırlara ulaştı.'
        : `WHERE koşulundaki sütunda indeks yok. "CREATE INDEX idx_${tableName}_${filterCol ?? 'col'} ON ${tableName} (${filterCol ?? 'departman_id'});" çalıştırarak planı hızlandırabilirsin.`,
    };
  }

  // SELECT parsing
  const selectMatch = sql.match(/^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(.+)$/i);
  if (!selectMatch) {
    return {
      columns: [],
      rows: [],
      durationMs: 1,
      error: 'Desteklenen komutlar: SELECT ... FROM ..., CREATE INDEX ... ve EXPLAIN SELECT ...',
    };
  }

  const isDistinct = Boolean(selectMatch[1]);
  const selectClause = selectMatch[2].trim();
  let rest = selectMatch[3].trim();

  // Extract trailing LIMIT, ORDER BY, HAVING, GROUP BY, WHERE in reverse order
  let limitCount: number | null = null;
  const limitMatch = rest.match(/\s+LIMIT\s+(\d+)$/i);
  if (limitMatch) {
    limitCount = Number(limitMatch[1]);
    rest = rest.slice(0, limitMatch.index).trim();
  }

  let orderByExpr: { col: string; dir: 'ASC' | 'DESC' } | null = null;
  const orderMatch = rest.match(/\s+ORDER\s+BY\s+([a-zA-Z0-9_.]+)(?:\s+(ASC|DESC))?$/i);
  if (orderMatch) {
    orderByExpr = {
      col: orderMatch[1],
      dir: (orderMatch[2]?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC') as 'ASC' | 'DESC',
    };
    rest = rest.slice(0, orderMatch.index).trim();
  }

  let havingClause: string | null = null;
  const havingMatch = rest.match(/\s+HAVING\s+(.+)$/i);
  if (havingMatch) {
    havingClause = havingMatch[1].trim();
    rest = rest.slice(0, havingMatch.index).trim();
  }

  let groupByCol: string | null = null;
  const groupMatch = rest.match(/\s+GROUP\s+BY\s+([a-zA-Z0-9_.]+)$/i);
  if (groupMatch) {
    groupByCol = groupMatch[1].trim();
    rest = rest.slice(0, groupMatch.index).trim();
  }

  let whereClause: string | null = null;
  const whereMatch = rest.match(/\s+WHERE\s+(.+)$/i);
  if (whereMatch) {
    whereClause = whereMatch[1].trim();
    rest = rest.slice(0, whereMatch.index).trim();
  }

  // Parse FROM + optional JOINs
  const joinRegex = /\s+(INNER\s+JOIN|LEFT\s+JOIN|JOIN)\s+([a-zA-Z0-9_]+)(?:\s+(?:AS\s+)?([a-zA-Z0-9_]+))?\s+ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)/gi;
  const firstJoinIdx = rest.search(/\s+(INNER\s+JOIN|LEFT\s+JOIN|JOIN)\s+/i);
  const baseFromPart = firstJoinIdx >= 0 ? rest.slice(0, firstJoinIdx).trim() : rest;
  const joinsPart = firstJoinIdx >= 0 ? rest.slice(firstJoinIdx) : '';

  const baseMatch = baseFromPart.match(/^([a-zA-Z0-9_]+)(?:\s+(?:AS\s+)?([a-zA-Z0-9_]+))?$/i);
  if (!baseMatch) {
    return { columns: [], rows: [], durationMs: 1, error: 'FROM ifadesi okunamadı.' };
  }

  const baseTableName = baseMatch[1].toLowerCase();
  const baseAlias = baseMatch[2];
  const baseSchema = CORPORATE_DB[baseTableName];
  if (!baseSchema) {
    return {
      columns: [],
      rows: [],
      durationMs: 1,
      error: `Tablo bulunamadı: "${baseTableName}". Mevcut tablolar: departmanlar, calisanlar, musteriler, siparisler.`,
    };
  }

  let workingRows: SqlRow[] = baseSchema.rows.map((r) => prefixRow(r, baseTableName, baseAlias));
  const involvedTables: TableSchema[] = [baseSchema];

  // Apply JOINs
  let jm: RegExpExecArray | null;
  while ((jm = joinRegex.exec(joinsPart)) !== null) {
    const joinType = jm[1].toUpperCase();
    const rightTableName = jm[2].toLowerCase();
    const rightAlias = jm[3];
    const onLeft = jm[4];
    const onRight = jm[5];

    const rightSchema = CORPORATE_DB[rightTableName];
    if (!rightSchema) {
      return {
        columns: [],
        rows: [],
        durationMs: 1,
        error: `JOIN tablosu bulunamadı: "${rightTableName}".`,
      };
    }
    involvedTables.push(rightSchema);

    const nextRows: SqlRow[] = [];
    for (const leftRow of workingRows) {
      let matchedAny = false;
      for (const rawRight of rightSchema.rows) {
        const rightRow = prefixRow(rawRight, rightTableName, rightAlias);
        const combined = { ...leftRow, ...rightRow };
        const lv = resolveValue(combined, onLeft);
        const rv = resolveValue(combined, onRight);
        if (lv !== null && rv !== null && String(lv) === String(rv)) {
          matchedAny = true;
          nextRows.push(combined);
        }
      }
      if (!matchedAny && joinType.includes('LEFT')) {
        const nullRight: SqlRow = {};
        for (const col of rightSchema.columns) {
          nullRight[col.name] = null;
          nullRight[`${rightTableName}.${col.name}`] = null;
          if (rightAlias) nullRight[`${rightAlias}.${col.name}`] = null;
        }
        nextRows.push({ ...nullRight, ...leftRow });
      }
    }
    workingRows = nextRows;
  }

  // WHERE filtering
  if (whereClause) {
    workingRows = workingRows.filter((row) => evalWhereClause(row, whereClause!));
  }

  // Parse SELECT fields
  const rawFields = selectClause.split(',').map((s) => s.trim());
  const hasAgg = rawFields.some((f) => /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(f));

  const computeAgg = (rows: SqlRow[], expr: string): number | null => {
    const m = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*([^)]+)\s*\)$/i);
    if (!m) return null;
    const fn = m[1].toUpperCase();
    const arg = m[2].trim();
    if (fn === 'COUNT') {
      if (arg === '*') return rows.length;
      return rows.filter((r) => resolveValue(r, arg) !== null).length;
    }
    const nums = rows
      .map((r) => Number(resolveValue(r, arg)))
      .filter((n) => !Number.isNaN(n));
    if (nums.length === 0) return null;
    if (fn === 'SUM') return nums.reduce((a, b) => a + b, 0);
    if (fn === 'AVG') return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
    if (fn === 'MIN') return Math.min(...nums);
    if (fn === 'MAX') return Math.max(...nums);
    return null;
  };

  let outputColumns: string[] = [];
  let outputRows: SqlRow[] = [];

  if (groupByCol || hasAgg) {
    const groups = new Map<string, SqlRow[]>();
    if (groupByCol) {
      for (const r of workingRows) {
        const key = String(resolveValue(r, groupByCol) ?? 'NULL');
        const list = groups.get(key) ?? [];
        list.push(r);
        groups.set(key, list);
      }
    } else {
      groups.set('__all__', workingRows);
    }

    const parsedSelects = rawFields.map((f) => {
      const asMatch = f.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
      const expr = asMatch ? asMatch[1].trim() : f;
      const alias = asMatch ? asMatch[2].trim() : expr.replace(/[^a-zA-Z0-9_]/g, '_');
      return { expr, alias };
    });

    outputColumns = parsedSelects.map((s) => s.alias);

    for (const [, groupRows] of groups.entries()) {
      const outRow: SqlRow = {};
      for (const sel of parsedSelects) {
        if (/^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(sel.expr)) {
          outRow[sel.alias] = computeAgg(groupRows, sel.expr);
        } else {
          outRow[sel.alias] = groupRows[0] ? resolveValue(groupRows[0], sel.expr) : null;
        }
      }
      if (!havingClause || evalWhereClause(outRow, havingClause)) {
        outputRows.push(outRow);
      }
    }
  } else if (selectClause === '*') {
    const colSet = new Set<string>();
    for (const tbl of involvedTables) {
      for (const col of tbl.columns) colSet.add(col.name);
    }
    outputColumns = Array.from(colSet);
    outputRows = workingRows.map((r) => {
      const clean: SqlRow = {};
      for (const col of outputColumns) clean[col] = resolveValue(r, col);
      return clean;
    });
  } else {
    const parsedSelects = rawFields.map((f) => {
      const asMatch = f.match(/^(.+?)\s+AS\s+([a-zA-Z0-9_]+)$/i);
      const expr = asMatch ? asMatch[1].trim() : f;
      const alias = asMatch ? asMatch[2].trim() : expr.includes('.') ? expr.split('.').pop()! : expr;
      return { expr, alias };
    });
    outputColumns = parsedSelects.map((s) => s.alias);
    outputRows = workingRows.map((r) => {
      const outRow: SqlRow = {};
      for (const sel of parsedSelects) {
        outRow[sel.alias] = resolveValue(r, sel.expr);
      }
      return outRow;
    });
  }

  // DISTINCT
  if (isDistinct) {
    const seen = new Set<string>();
    outputRows = outputRows.filter((r) => {
      const key = JSON.stringify(r);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // ORDER BY
  if (orderByExpr) {
    const { col, dir } = orderByExpr;
    outputRows = [...outputRows].sort((a, b) => {
      const va = resolveValue(a, col);
      const vb = resolveValue(b, col);
      if (va === vb) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      const cmp =
        typeof va === 'number' && typeof vb === 'number'
          ? va - vb
          : String(va).localeCompare(String(vb), 'tr');
      return dir === 'DESC' ? -cmp : cmp;
    });
  }

  // LIMIT
  if (limitCount !== null) {
    outputRows = outputRows.slice(0, limitCount);
  }

  return {
    columns: outputColumns,
    rows: outputRows,
    durationMs: Math.max(1, Math.round(performance.now() - started + 2)),
  };
}

interface MongoOperationScenario {
  id: string;
  label: string;
  title: string;
  sqlEquivalent: string;
  mongoCommand: string;
  explanation: string;
  securityNote: string;
}

const MONGO_OPERATIONS: MongoOperationScenario[] = [
  {
    id: 'insert',
    label: 'Ekleme & Capped',
    title: 'insertOne, insertMany, _id Zaman Damgası ve Capped Koleksiyon',
    sqlEquivalent: `CREATE TABLE kisiler (id INT PRIMARY KEY, adi VARCHAR(60), soyadi VARCHAR(60));
INSERT INTO kisiler (adi, soyadi) VALUES ('Yusuf', 'SEZER');
INSERT INTO kisiler (adi, soyadi) VALUES ('Ramazan', 'SEZER'), ('Sinan', 'SEZER');`,
    mongoCommand: `// Tek doküman ekle (koleksiyon yoksa otomatik oluşturur)
db.kisiler.insertOne({ adi: "Yusuf", soyadi: "SEZER" });

// Toplu ekleme
db.kisiler.insertMany([
  { adi: "Yusuf", soyadi: "SEZER" },
  { adi: "Ramazan", soyadi: "SEZER" },
  { adi: "Sinan", soyadi: "SEZER" }
]);

// Sınırlı boyutlu (capped) log koleksiyonu oluşturma
db.createCollection("kisiler", { capped: true, size: 1024, max: 100 });

// Koleksiyonları listele ve ObjectId zaman damgasını oku
show collections
db.kisiler.findOne()._id.getTimestamp();`,
    explanation:
      'MongoDB verileri BSON dokümanı olarak saklar ve her dokümana otomatik benzersiz _id ekler. Capped koleksiyonlar sabit bellek/kayıt sınırı ile log akışları için idealdir.',
    securityNote:
      'Capped koleksiyonlarda eski kayıtlar otomatik silinir; denetim (audit) kayıtları için capped kullanma, şemayı ise Mongoose/Zod ile doğrula.',
  },
  {
    id: 'find-sort',
    label: 'Listeleme & Sayfalama',
    title: 'find, pretty, count, sort, skip ve limit ile Sayfalama',
    sqlEquivalent: `SELECT * FROM kisiler ORDER BY adi ASC LIMIT 3 OFFSET 2;
SELECT COUNT(*) FROM kisiler;`,
    mongoCommand: `db.kisiler.find().pretty();
db.kisiler.find().count();

// Artan (1) ve azalan (-1) sıralama
db.kisiler.find().sort({ adi: 1 });
db.kisiler.find().sort({ adi: -1 });

// Sayfalama (skip + limit) ve tek alan çekme
db.kisiler.find().skip(2).limit(3);
db.kisiler.findOne().adi;`,
    explanation:
      'find() tüm dokümanları cursor ile getirir; sort({ alan: 1 | -1 }) sıralama, skip() ve limit() ise sayfalama aralığı belirler.',
    securityNote:
      'Büyük koleksiyonlarda derin skip(100000) performansı düşürür; üretim API’lerinde _id > lastSeenId ile cursor tabanlı sayfalama uygula.',
  },
  {
    id: 'operators',
    label: 'Operatör & Projection',
    title: '$lt, $lte, $gt, $gte, $ne, $or, $and ve Alan Seçimi (Projection)',
    sqlEquivalent: `SELECT adi FROM kisiler WHERE maas < 1000;
SELECT * FROM kisiler WHERE maas = 1000 OR yas = 25;`,
    mongoCommand: `// Karşılaştırma ($lt, $lte, $gt, $gte, $ne)
db.kisiler.find({ maas: { $lt: 1000 } });
db.kisiler.find({ maas: { $gte: 1000, $ne: 1500 } });

// Mantıksal ($or / $and)
db.kisiler.find({ $or: [{ maas: 1000 }, { yas: 25 }] });
db.kisiler.find({ $and: [{ adi: "Yusuf" }, { soyadi: "SEZER" }] });

// Projection: sadece adi dönsün, _id gizlensin
db.kisiler.find({ maas: { $lt: 1000 } }, { _id: 0, adi: 1 });`,
    explanation:
      'Projection ikinci parametresi gereksiz veya hassas alanların ağ üzerinden dönmesini engeller.',
    securityNote:
      'API katmanında kullanıcı girdisini doğrudan find(req.body) içine geçirme! Saldırgan { password: { $ne: null } } ile NoSQL Injection yapabilir; Zod ile z.string() zorla.',
  },
  {
    id: 'update',
    label: 'Güncelleme ($set/$inc)',
    title: 'updateOne, updateMany, $set, $inc ve $unset Kullanımı',
    sqlEquivalent: `UPDATE kisiler SET adi = 'Yusuf Sefa' WHERE adi = 'Yusuf';
UPDATE kisiler SET maas = maas + 100;`,
    mongoCommand: `// Yalnızca belirtilen alanı güvenli güncelle ($set)
db.kisiler.updateOne({ adi: "Yusuf" }, { $set: { adi: "Yusuf Sefa" } });
db.kisiler.updateMany({ adi: "Yusuf" }, { $set: { adi: "Yusuf Sefa" } });

// Atomik sayısal artırma ($inc) ve alan silme ($unset)
db.kisiler.updateMany({}, { $inc: { maas: 100 } });
db.kisiler.updateMany({}, { $unset: { geciciAlan: 1 } });`,
    explanation:
      '$set olmadan eski replace/update kullanımı dokümandaki diğer tüm alanları silebilir; $inc ise eşzamanlı isteklerde atomik artırma sağlar.',
    securityNote:
      'Güncelleme filtresinde mutlaka { _id: docId, ownerId: session.userId } kontrolü yap ve $set içinde yalnızca allowlist edilen alanlara izin ver (Mass Assignment engeli).',
  },
  {
    id: 'delete',
    label: 'Silme & Drop',
    title: 'deleteOne, deleteMany ve Koleksiyon Silme (drop)',
    sqlEquivalent: `DELETE FROM kisiler WHERE adi = 'Yusuf';
DROP TABLE kisiler;`,
    mongoCommand: `// Tek kayıt sil
db.kisiler.deleteOne({ adi: "Yusuf" });

// Kriterle eşleşen tüm kayıtları sil
db.kisiler.deleteMany({ adi: "Yusuf" });

// DİKKAT: Boş filtre tüm kayıtları siler!
db.kisiler.deleteMany({});

// Koleksiyonu ve indekslerini tamamen sil
db.kisiler.drop();`,
    explanation:
      'deleteOne ilk eşleşeni, deleteMany koşula uyan tüm dokümanları siler; drop() ise koleksiyonun kendisini ve indekslerini kaldırır.',
    securityNote:
      'Silme uç noktalarında BOLA/IDOR kontrolü olmadan sadece id ile deleteOne yapma; yetki doğrulaması ve soft-delete (deletedAt) stratejisini tercih et.',
  },
  {
    id: 'monitor-index',
    label: 'İzleme, Explain & İndeks',
    title: 'mongostat, mongotop, explain("executionStats") ve createIndex',
    sqlEquivalent: `EXPLAIN SELECT * FROM kisiler WHERE adi = 'Yusuf';
CREATE INDEX idx_kisiler_adi ON kisiler (adi);
DROP INDEX idx_kisiler_adi ON kisiler;`,
    mongoCommand: `// Anlık işlem ve koleksiyon trafiği izleme
mongostat
mongotop

// Sorgu yürütme planı ve performans istatistiği
db.kisiler.find({ adi: "Yusuf" }).explain("executionStats");

// İndeks oluşturma, listeleme ve silme
db.kisiler.createIndex({ adi: 1 });
db.kisiler.getIndexes();
db.kisiler.dropIndex({ adi: 1 });`,
    explanation:
      'explain("executionStats") ile sorgunun COLLSCAN (tüm koleksiyon taraması) yerine IXSCAN (indeks kullanımı) yapıp yapmadığını doğrularsın.',
    securityNote:
      'İndekssiz büyük koleksiyonlara açık arama uç noktaları DoS (CPU tükenmesi) riskine yol açar; sık filtrelenen alanlara indeks ve API katmanına rate-limit koy.',
  },
  {
    id: 'backup',
    label: 'Yedekleme & Import',
    title: 'mongodump, mongorestore ve mongoimport ile Veri Taşıma',
    sqlEquivalent: `pg_dump -d veritabani > yedek.sql
pg_restore -d veritabani yedek.sql`,
    mongoCommand: `// Tüm veritabanlarını veya seçili DB'yi yedekle
mongodump
mongodump --db VT_ADI

// dump/ klasöründen yedeği geri yükle
mongorestore

// JSON dizisinden koleksiyona toplu veri aktar
mongoimport --db VT_ADI --collection KOLEKSIYON_ADI --file JSON_DOSYASI.json --jsonArray`,
    explanation:
      'mongodump BSON yedekleri üretir, mongorestore hızlıca geri yükler; mongoimport ise dış JSON veri setlerini koleksiyona aktarır.',
    securityNote:
      'Yedek dosyaları üretimdeki tüm kullanıcı verilerini içerir: dump klasörünü şifreli sakla, asla Git deposuna veya herkese açık web dizinine koyma.',
  },
];

const SQL_MONGO_TERMS = [
  { sql: 'database', mongo: 'database', note: 'Veritabanı mantıksal kapsayıcısı' },
  { sql: 'table (tablo)', mongo: 'collection (koleksiyon)', note: 'Dokümanları gruplayan yapı' },
  { sql: 'row (satır)', mongo: 'document (doküman)', note: 'JSON / BSON biçimli tekil kayıt' },
  { sql: 'column (sütun)', mongo: 'field (alan)', note: 'Doküman içindeki anahtar-değer alanı' },
  { sql: 'primary key', mongo: 'primary key (_id)', note: 'Otomatik ObjectId benzersiz kimliği' },
  { sql: 'table joins', mongo: '$lookup, embedded docs', note: 'Gömülü doküman veya birleştirme aşaması' },
  { sql: 'aggregation', mongo: 'aggregation pipeline', note: '$match, $group, $project aşamaları' },
  { sql: 'transactions', mongo: 'transactions', note: 'Çoklu doküman ACID desteği' },
];

const NOSQL_FOUR_TYPES = [
  { type: 'Doküman Tabanlı', examples: 'MongoDB, CouchDB', desc: 'Verileri esnek JSON/BSON dokümanı olarak saklar.' },
  { type: 'Anahtar / Değer Tabanlı', examples: 'Redis, Memcached', desc: 'Önbellek, oturum ve hız sınırlama için bellek-içi anahtar:değer.' },
  { type: 'Grafik Tabanlı', examples: 'Neo4j, ArangoDB', desc: 'Sosyal ağ ve öneri sistemleri için düğüm/kenar graf modeli.' },
  { type: 'Sütun Tabanlı', examples: 'Cassandra, HBase (+ Elasticsearch)', desc: 'Yüksek yazma hacimli zaman serisi ve dağıtık büyük veri kümeleri.' },
];

interface SqlDatabaseStudioProps {
  completedMilestones: string[];
  onToggleMilestone: (id: string) => void;
}

export const SqlDatabaseStudio: React.FC<SqlDatabaseStudioProps> = ({
  completedMilestones,
  onToggleMilestone,
}) => {
  const [subMode, setSubMode] = useState<'console' | 'normalization' | 'nosql'>('console');
  const [mongoScenarioId, setMongoScenarioId] = useState<string>(MONGO_OPERATIONS[0].id);
  const [normStep, setNormStep] = useState<'0nf' | '1nf' | '2nf' | '3nf'>('0nf');
  const [sqlText, setSqlText] = useState<string>(SQL_PRESETS[0].sql);
  const [indexes, setIndexes] = useState<Record<string, string[]>>({
    departmanlar: ['id'],
    calisanlar: ['id'],
    musteriler: ['id'],
    siparisler: ['id'],
  });
  const [activeTable, setActiveTable] = useState<string>('calisanlar');
  const [result, setResult] = useState<SqlExecutionResult>(() =>
    executeClientSql(SQL_PRESETS[0].sql, { calisanlar: ['id'] }, () => {})
  );

  const handleRunSql = () => {
    const res = executeClientSql(sqlText, indexes, (table, col) => {
      setIndexes((prev) => ({
        ...prev,
        [table]: Array.from(new Set([...(prev[table] ?? []), col])),
      }));
    });
    setResult(res);

    if (!res.error) {
      for (const mission of SQL_MISSIONS) {
        if (!completedMilestones.includes(mission.id) && mission.verify(res)) {
          onToggleMilestone(mission.id);
          toast.success(`SQL Görevi Tamamlandı: ${mission.title}`);
        }
      }
    }
  };

  const completedSqlMissions = useMemo(
    () => SQL_MISSIONS.filter((m) => completedMilestones.includes(m.id)).length,
    [completedMilestones]
  );

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D7E1] pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#9D174D]">
              Canlı SQL Sorgu & Veritabanı Tasarım Atölyesi · 4 İlişkisel Tablo
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
              SQL Sorgularını Çalıştır, Normalizasyon & İndeksleme Pratiği Yap
            </h2>
            <p className="text-sm text-[#5A4B5E] max-w-2xl">
              INNER/LEFT JOIN, GROUP BY, HAVING, CREATE INDEX ve EXPLAIN planlarını gerçek kurumsal
              tablolar üzerinde anında çalıştır ve 1NF–3NF normalizasyon adımlarını karşılaştır.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#E6D7E1] shrink-0">
            <button
              type="button"
              onClick={() => setSubMode('console')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                subMode === 'console'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#1F1622]'
              }`}
            >
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>SQL Sorgu Konsolu</span>
            </button>
            <button
              type="button"
              onClick={() => setSubMode('normalization')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                subMode === 'normalization'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#1F1622]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Normalizasyon (1NF–3NF)</span>
            </button>
            <button
              type="button"
              onClick={() => setSubMode('nosql')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                subMode === 'nosql'
                  ? 'bg-[#9D174D] text-white'
                  : 'text-[#5A4B5E] hover:text-[#1F1622]'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span>MongoDB & NoSQL</span>
            </button>
          </div>
        </div>

        {subMode === 'console' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar: Schema & Guided Missions */}
            <aside className="lg:col-span-4 space-y-5">
              {/* Schema Explorer */}
              <div className="rounded-xl bg-white border border-[#E6D7E1] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1F1622]">Veritabanı Şeması</span>
                  <span className="font-mono text-[11px] text-[#6B5A70]">4 Tablo</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(CORPORATE_DB).map((tName) => (
                    <button
                      key={tName}
                      type="button"
                      onClick={() => setActiveTable(tName)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                        activeTable === tName
                          ? 'bg-[#9D174D] text-white font-medium'
                          : 'bg-[#FAF7F9] border border-[#E6D7E1] text-[#4A3B4F] hover:border-[#9D174D]'
                      }`}
                    >
                      {tName}
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#EFE5EC] space-y-2">
                  <p className="text-xs text-[#5A4B5E]">
                    {CORPORATE_DB[activeTable].description} ·{' '}
                    <span className="font-mono tabular-nums">
                      {CORPORATE_DB[activeTable].rows.length} satır
                    </span>
                  </p>
                  <div className="divide-y divide-[#EFE5EC] rounded-lg border border-[#EFE5EC] overflow-hidden">
                    {CORPORATE_DB[activeTable].columns.map((col) => (
                      <div
                        key={col.name}
                        className="px-3 py-1.5 bg-[#FAF7F9] flex items-center justify-between text-xs font-mono"
                      >
                        <span className="text-[#1F1622]">
                          {col.name}
                          {col.key ? (
                            <span className="ml-1.5 text-[10px] font-semibold text-[#9D174D]">
                              {col.key}
                            </span>
                          ) : null}
                        </span>
                        <span className="text-[11px] text-[#6B5A70]">{col.type}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] text-[#6B5A70] font-mono">
                    İndeksler: {(indexes[activeTable] ?? ['id']).join(', ')}
                  </div>
                </div>
              </div>

              {/* Interactive SQL Missions */}
              <div className="rounded-xl bg-white border border-[#E6D7E1] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1F1622]">Uygulamalı SQL Görevleri</span>
                  <span className="font-mono text-[11px] text-[#9D174D] tabular-nums">
                    {completedSqlMissions} / {SQL_MISSIONS.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {SQL_MISSIONS.map((m) => {
                    const done = completedMilestones.includes(m.id);
                    return (
                      <div
                        key={m.id}
                        className={`p-3 rounded-lg border space-y-1.5 ${
                          done
                            ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                            : 'bg-[#FAF7F9] border-[#EFE5EC]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1F1622]">{m.title}</span>
                          {done && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#047857] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="text-[11px] text-[#5A4B5E] leading-relaxed">{m.prompt}</p>
                        <button
                          type="button"
                          onClick={() => setSqlText(m.hint)}
                          className="text-[11px] font-medium text-[#9D174D] hover:underline cursor-pointer"
                        >
                          Çözüm şablonunu yükle
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Main: Presets + SQL Editor + Result Grid */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                {SQL_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSqlText(preset.sql);
                      const res = executeClientSql(preset.sql, indexes, (table, col) => {
                        setIndexes((prev) => ({
                          ...prev,
                          [table]: Array.from(new Set([...(prev[table] ?? []), col])),
                        }));
                      });
                      setResult(res);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#E6D7E1] hover:border-[#9D174D] text-xs font-medium text-[#231926] transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Editor Box */}
              <div className="rounded-xl bg-white border border-[#E6D7E1] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#FAF7F9] border-b border-[#EFE5EC] flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-[#4A3B4F]">
                    query.sql (Ctrl + Enter ile çalıştır)
                  </span>
                  <button
                    type="button"
                    onClick={handleRunSql}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-semibold hover:bg-[#831843] transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sorguyu Çalıştır</span>
                  </button>
                </div>
                <textarea
                  value={sqlText}
                  onChange={(e) => setSqlText(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleRunSql();
                    }
                  }}
                  rows={6}
                  spellCheck={false}
                  aria-label="SQL Sorgu Editörü"
                  className="w-full p-4 bg-[#1F1622] text-[#F4EDF2] font-mono text-xs leading-relaxed focus:outline-none"
                />
              </div>

              {/* Result Table */}
              <div className="rounded-xl bg-white border border-[#E6D7E1] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#EFE5EC] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1F1622]">
                    <Table2 className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>Sorgu Çıktısı</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6B5A70] tabular-nums">
                    {result.rows.length} satır · {result.durationMs} ms
                  </span>
                </div>

                {result.error ? (
                  <div className="p-4 bg-[#FFF1F2] text-xs text-[#BE123C] font-mono">
                    SQL Hatası: {result.error}
                  </div>
                ) : (
                  <>
                    {result.info && (
                      <div className="px-4 py-2.5 bg-[#FDF2F8] border-b border-[#FBCFE8] text-xs text-[#881337] flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{result.info}</span>
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FAF7F9] border-b border-[#EFE5EC]">
                            {result.columns.map((col) => (
                              <th
                                key={col}
                                className="px-4 py-2.5 font-mono text-[11px] font-semibold text-[#4A3B4F] whitespace-nowrap"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EFE5EC]">
                          {result.rows.length === 0 ? (
                            <tr>
                              <td
                                colSpan={Math.max(1, result.columns.length)}
                                className="px-4 py-6 text-center text-xs text-[#6B5A70]"
                              >
                                Koşula uyan kayıt bulunamadı.
                              </td>
                            </tr>
                          ) : (
                            result.rows.map((row, idx) => (
                              <tr key={idx} className="hover:bg-[#FAF7F9]">
                                {result.columns.map((col) => {
                                  const val = row[col];
                                  return (
                                    <td
                                      key={col}
                                      className={`px-4 py-2.5 text-xs whitespace-nowrap tabular-nums ${
                                        typeof val === 'number'
                                          ? 'font-mono text-[#1F1622]'
                                          : 'text-[#3A2D3E]'
                                      }`}
                                    >
                                      {val === null ? (
                                        <span className="font-mono text-[11px] text-[#9E8FA6]">
                                          NULL
                                        </span>
                                      ) : (
                                        String(val)
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : subMode === 'normalization' ? (
          /* Interactive 1NF -> 2NF -> 3NF Normalization Lab */
          <div className="rounded-xl bg-white border border-[#E6D7E1] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE5EC] pb-4">
              <div className="space-y-1">
                <h3 className="font-display text-xl font-semibold text-[#1F1622]">
                  Adım Adım Veritabanı Normalizasyonu (0NF → 3NF)
                </h3>
                <p className="text-xs sm:text-sm text-[#5A4B5E]">
                  Veri tekrarını, güncelleme ve silme anomalilerini ortadan kaldıran ilişkisel
                  şema dönüşümü.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
                {(
                  [
                    { id: '0nf', label: '0NF · Ham Tablo' },
                    { id: '1nf', label: '1NF · Atomik Değer' },
                    { id: '2nf', label: '2NF · Kısmi Bağımlılık' },
                    { id: '3nf', label: '3NF · Geçişli Bağımlılık' },
                  ] as const
                ).map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setNormStep(step.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      normStep === step.id
                        ? 'bg-[#9D174D] text-white'
                        : 'text-[#5A4B5E] hover:text-[#1F1622]'
                    }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </div>

            {normStep === '0nf' && (
              <div className="space-y-3">
                <p className="text-sm text-[#4A3B4F]">
                  <strong>Sorun:</strong> Tek hücrede birden fazla ürün listelenmiş, müşteri ve
                  departman bilgileri her satırda tekrar ediyor. Güncelleme anomalisi kaçınılmaz.
                </p>
                <div className="overflow-x-auto rounded-lg border border-[#E6D7E1]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF7F9] border-b border-[#E6D7E1] font-mono">
                      <tr>
                        <th className="px-3.5 py-2">siparis_id</th>
                        <th className="px-3.5 py-2">musteri_ad</th>
                        <th className="px-3.5 py-2">sehir_plaka</th>
                        <th className="px-3.5 py-2">urunler (Çoklu Değer!)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE5EC]">
                      <tr>
                        <td className="px-3.5 py-2 font-mono">101</td>
                        <td className="px-3.5 py-2">Anadolu FinTech</td>
                        <td className="px-3.5 py-2">İstanbul / 34</td>
                        <td className="px-3.5 py-2 text-[#BE123C]">API Lisans, Redis Cluster</td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 font-mono">102</td>
                        <td className="px-3.5 py-2">Anadolu FinTech</td>
                        <td className="px-3.5 py-2">İstanbul / 34</td>
                        <td className="px-3.5 py-2 text-[#BE123C]">WAF Paketi</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {normStep === '1nf' && (
              <div className="space-y-3">
                <p className="text-sm text-[#4A3B4F]">
                  <strong>1NF Kuralı:</strong> Her sütun yalnızca tek bir atomik (bölünemez) değer
                  taşır, tekrar eden gruplar ayrı satırlara açılır ve birincil anahtar tanımlanır.
                </p>
                <div className="overflow-x-auto rounded-lg border border-[#E6D7E1]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF7F9] border-b border-[#E6D7E1] font-mono">
                      <tr>
                        <th className="px-3.5 py-2">siparis_id (PK)</th>
                        <th className="px-3.5 py-2">urun_id (PK)</th>
                        <th className="px-3.5 py-2">urun_adi</th>
                        <th className="px-3.5 py-2">musteri_ad</th>
                        <th className="px-3.5 py-2">sehir</th>
                        <th className="px-3.5 py-2">plaka</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE5EC]">
                      <tr>
                        <td className="px-3.5 py-2 font-mono">101</td>
                        <td className="px-3.5 py-2 font-mono">U1</td>
                        <td className="px-3.5 py-2">API Lisans</td>
                        <td className="px-3.5 py-2">Anadolu FinTech</td>
                        <td className="px-3.5 py-2">İstanbul</td>
                        <td className="px-3.5 py-2 font-mono">34</td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2 font-mono">101</td>
                        <td className="px-3.5 py-2 font-mono">U2</td>
                        <td className="px-3.5 py-2">Redis Cluster</td>
                        <td className="px-3.5 py-2">Anadolu FinTech</td>
                        <td className="px-3.5 py-2">İstanbul</td>
                        <td className="px-3.5 py-2 font-mono">34</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {normStep === '2nf' && (
              <div className="space-y-3">
                <p className="text-sm text-[#4A3B4F]">
                  <strong>2NF Kuralı:</strong> 1NF sağlanır ve bileşik anahtarın yalnızca bir
                  parçasına bağlı olan sütunlar (<code className="font-mono">urun_adi</code>) ayrı
                  tablolara taşınır.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                  <div className="p-4 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] space-y-1.5">
                    <p className="font-semibold text-[#9D174D]">siparisler</p>
                    <p>siparis_id (PK)</p>
                    <p>musteri_id (FK)</p>
                    <p>musteri_ad, sehir, plaka</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] space-y-1.5">
                    <p className="font-semibold text-[#9D174D]">urunler</p>
                    <p>urun_id (PK)</p>
                    <p>urun_adi</p>
                    <p>birim_fiyat</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] space-y-1.5">
                    <p className="font-semibold text-[#9D174D]">siparis_kalemleri</p>
                    <p>siparis_id (PK, FK)</p>
                    <p>urun_id (PK, FK)</p>
                    <p>adet</p>
                  </div>
                </div>
              </div>
            )}

            {normStep === '3nf' && (
              <div className="space-y-3">
                <p className="text-sm text-[#4A3B4F]">
                  <strong>3NF Kuralı:</strong> Anahtar olmayan sütunlar birbirine geçişli bağlı
                  olamaz (<code className="font-mono">plaka → sehir</code>). Müşteriler ve şehirler
                  tamamen ayrıştırılarak üretim standartlarında tertemiz ilişkisel şema elde edilir.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
                  <div className="p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
                    <p className="font-semibold text-[#047857]">sehirler</p>
                    <p>plaka_kodu (PK)</p>
                    <p>sehir_adi</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
                    <p className="font-semibold text-[#047857]">musteriler</p>
                    <p>musteri_id (PK)</p>
                    <p>sirket_adi</p>
                    <p>plaka_kodu (FK)</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
                    <p className="font-semibold text-[#047857]">siparisler</p>
                    <p>siparis_id (PK)</p>
                    <p>musteri_id (FK)</p>
                    <p>olusturma_tarihi</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
                    <p className="font-semibold text-[#047857]">siparis_kalemleri</p>
                    <p>siparis_id (FK)</p>
                    <p>urun_id (FK)</p>
                    <p>adet, birim_fiyat</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Interactive SQL <-> MongoDB (NoSQL) Lab */
          <div className="space-y-6">
            {/* Operation Selector & Side-by-Side Translator */}
            {(() => {
              const activeOp =
                MONGO_OPERATIONS.find((op) => op.id === mongoScenarioId) ?? MONGO_OPERATIONS[0];
              return (
                <div className="rounded-xl bg-white border border-[#E6D7E1] p-6 space-y-5">
                  <div className="space-y-1.5 border-b border-[#EFE5EC] pb-4">
                    <h3 className="font-display text-xl font-semibold text-[#1F1622]">
                      SQL ↔ MongoDB Komut Çevirici & İşlem Rehberi
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A4B5E]">
                      Ekleme, listeleme, sayfalama, güncelleme ($set/$inc/$unset), silme,
                      mongostat/explain, indeksleme ve yedekleme komutlarını SQL karşılıklarıyla gör.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {MONGO_OPERATIONS.map((op) => (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => setMongoScenarioId(op.id)}
                        className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          activeOp.id === op.id
                            ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337] font-semibold'
                            : 'bg-[#FAF7F9] border-[#E6D7E1] text-[#5A4B5E] hover:text-[#1F1622]'
                        }`}
                      >
                        {op.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display text-lg font-medium text-[#1F1622]">
                      {activeOp.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4A3B4F] leading-relaxed">
                      {activeOp.explanation}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="rounded-xl overflow-hidden border border-[#2D2537] bg-[#1F1622]">
                      <div className="flex items-center justify-between px-4 py-2 border-b border-[#2D2537] text-[11px] text-[#C4B8CA]">
                        <span className="font-mono">SQL Karşılığı</span>
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard.writeText(activeOp.sqlEquivalent);
                            toast.success('SQL komutu kopyalandı');
                          }}
                          className="inline-flex items-center gap-1 text-[#F2ECF0] hover:text-[#F472B6] cursor-pointer"
                        >
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Kopyala</span>
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-[#F2ECF0]">
                        <code>{activeOp.sqlEquivalent}</code>
                      </pre>
                    </div>

                    <div className="rounded-xl overflow-hidden border border-[#2D2537] bg-[#1F1622]">
                      <div className="flex items-center justify-between px-4 py-2 border-b border-[#2D2537] text-[11px] text-[#C4B8CA]">
                        <span className="font-mono">MongoDB Shell / CLI</span>
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard.writeText(activeOp.mongoCommand);
                            toast.success('MongoDB komutu kopyalandı');
                          }}
                          className="inline-flex items-center gap-1 text-[#F2ECF0] hover:text-[#F472B6] cursor-pointer"
                        >
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Kopyala</span>
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-[#FCEAF2]">
                        <code>{activeOp.mongoCommand}</code>
                      </pre>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] flex items-start gap-2.5 text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <span className="font-semibold text-[#881337]">Güvenlik ve Üretim Notu: </span>
                      <span className="text-[#45384B] leading-relaxed">{activeOp.securityNote}</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* SQL vs MongoDB Terms + 4 NoSQL Groups */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 rounded-xl bg-white border border-[#E6D7E1] overflow-hidden">
                <div className="p-4 border-b border-[#EFE5EC] font-display text-base font-semibold text-[#1F1622]">
                  SQL ↔ MongoDB Terim Eşleştirme Tablosu
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#FAF7F9] border-b border-[#EFE5EC] text-[#6B5A70]">
                        <th className="px-4 py-2.5 font-medium">SQL (RDBMS)</th>
                        <th className="px-4 py-2.5 font-medium">MongoDB</th>
                        <th className="px-4 py-2.5 font-medium">Açıklama</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE5EC]">
                      {SQL_MONGO_TERMS.map((t) => (
                        <tr key={t.sql} className="hover:bg-[#FAF7F9]">
                          <td className="px-4 py-2 font-mono text-[#1F1622]">{t.sql}</td>
                          <td className="px-4 py-2 font-mono font-semibold text-[#9D174D]">{t.mongo}</td>
                          <td className="px-4 py-2 text-[#4A3B4F]">{t.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-[#1F1622]">
                  NoSQL (Not Only SQL) 4 Temel Veritabanı Türü
                </h3>
                <div className="space-y-2.5">
                  {NOSQL_FOUR_TYPES.map((n) => (
                    <div key={n.type} className="p-3 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#881337]">{n.type}</span>
                        <span className="font-mono text-[11px] text-[#5A4B5E]">{n.examples}</span>
                      </div>
                      <p className="text-xs text-[#4A3B4F] leading-relaxed">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
