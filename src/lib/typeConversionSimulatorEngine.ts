import { LANGUAGES, type LanguageId } from '../data/languages';

export type RawValueKind =
  | 'null'
  | 'undefined'
  | 'boolean'
  | 'integer'
  | 'float'
  | 'string'
  | 'empty-string'
  | 'array'
  | 'object';

export interface ParsedRawValue {
  raw: string;
  kind: RawValueKind;
  kindLabel: string;
  stringValue: string;
  numericValue: number | null;
  isQuoted: boolean;
  boolValue: boolean | null;
}

export type CastingKind = 'implicit' | 'explicit';
export type OperationStatus = 'ok' | 'warning' | 'error';

export interface SimulatedCastOperation {
  id: string;
  title: string;
  targetLabel: string;
  castingKind: CastingKind;
  castingKindLabel: 'Örtük (Implicit)' | 'Açık (Explicit)';
  code: string;
  resultValue: string;
  resultType: string;
  status: OperationStatus;
  statusLabel: string;
  explanation: string;
  diagnostic?: string;
}

export interface SimulatorPreset {
  label: string;
  value: string;
  hint: string;
}

export const SIMULATOR_RAW_PRESETS: SimulatorPreset[] = [
  { label: "'123.45'", value: "'123.45'", hint: 'Ondalık metin' },
  { label: '123.45', value: '123.45', hint: 'Ondalık sayı' },
  { label: 'null', value: 'null', hint: 'Boş referans' },
  { label: '0', value: '0', hint: 'Sıfır tamsayı' },
  { label: '-1', value: '-1', hint: 'Negatif sayı' },
  { label: "'48px'", value: "'48px'", hint: 'Karışık metin' },
  { label: "'False'", value: "'False'", hint: 'Boolean metni' },
  { label: '""', value: '""', hint: 'Boş metin' },
  { label: 'true', value: 'true', hint: 'Mantıksal doğru' },
];

export function parseRawInput(input: string): ParsedRawValue {
  const trimmed = input.trim();

  if (trimmed === '' || trimmed === '""' || trimmed === "''") {
    return {
      raw: input,
      kind: 'empty-string',
      kindLabel: 'Boş Metin ("")',
      stringValue: '',
      numericValue: null,
      isQuoted: true,
      boolValue: null,
    };
  }

  // Quoted string literal: '123.45' or "48px"
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2)
  ) {
    const inner = trimmed.slice(1, -1);
    if (inner === '') {
      return {
        raw: input,
        kind: 'empty-string',
        kindLabel: 'Boş Metin ("")',
        stringValue: '',
        numericValue: null,
        isQuoted: true,
        boolValue: null,
      };
    }
    const asNum = Number(inner.replace(',', '.'));
    return {
      raw: input,
      kind: 'string',
      kindLabel: 'Metin (String)',
      stringValue: inner,
      numericValue: inner.trim() !== '' && Number.isFinite(asNum) ? asNum : null,
      isQuoted: true,
      boolValue: null,
    };
  }

  const lower = trimmed.toLowerCase();

  if (lower === 'null' || lower === 'none' || lower === 'nullptr') {
    return {
      raw: input,
      kind: 'null',
      kindLabel: 'Boş Değer (null / None)',
      stringValue: 'null',
      numericValue: null,
      isQuoted: false,
      boolValue: null,
    };
  }

  if (lower === 'undefined') {
    return {
      raw: input,
      kind: 'undefined',
      kindLabel: 'Tanımsız (undefined)',
      stringValue: 'undefined',
      numericValue: null,
      isQuoted: false,
      boolValue: null,
    };
  }

  if (lower === 'true' || lower === 'false') {
    return {
      raw: input,
      kind: 'boolean',
      kindLabel: 'Mantıksal (Boolean)',
      stringValue: lower,
      numericValue: lower === 'true' ? 1 : 0,
      isQuoted: false,
      boolValue: lower === 'true',
    };
  }

  if (trimmed === '[]') {
    return {
      raw: input,
      kind: 'array',
      kindLabel: 'Boş Dizi / Liste ([])',
      stringValue: '[]',
      numericValue: 0,
      isQuoted: false,
      boolValue: null,
    };
  }

  if (trimmed === '{}') {
    return {
      raw: input,
      kind: 'object',
      kindLabel: 'Boş Nesne / Sözlük ({})',
      stringValue: '{}',
      numericValue: null,
      isQuoted: false,
      boolValue: null,
    };
  }

  if (/^[+-]?\d+$/.test(trimmed)) {
    const n = Number(trimmed);
    return {
      raw: input,
      kind: 'integer',
      kindLabel: 'Tamsayı (Integer)',
      stringValue: trimmed,
      numericValue: n,
      isQuoted: false,
      boolValue: null,
    };
  }

  if (/^[+-]?\d+[.,]\d+$/.test(trimmed)) {
    const normalized = trimmed.replace(',', '.');
    const n = Number(normalized);
    return {
      raw: input,
      kind: 'float',
      kindLabel: 'Ondalık Sayı (Float / Double)',
      stringValue: normalized,
      numericValue: Number.isFinite(n) ? n : null,
      isQuoted: false,
      boolValue: null,
    };
  }

  // Fallback: unquoted text treated as string
  return {
    raw: input,
    kind: 'string',
    kindLabel: 'Metin (String)',
    stringValue: trimmed,
    numericValue: null,
    isQuoted: false,
    boolValue: null,
  };
}

function escapeDouble(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function escapeSingle(s: string): string {
  return s.replace(/'/g, "''");
}

function leadingIntFrom(s: string): number | null {
  const m = s.trim().match(/^[+-]?\d+/);
  return m ? parseInt(m[0], 10) : null;
}

function leadingFloatFrom(s: string): number | null {
  const m = s.trim().match(/^[+-]?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}

function isStrictInt(s: string): boolean {
  return /^[+-]?\d+$/.test(s.trim());
}

function formatLiteralForLang(lang: LanguageId, p: ParsedRawValue): string {
  if (p.kind === 'null' || p.kind === 'undefined') {
    if (lang === 'c') return 'NULL';
    if (lang === 'cpp') return 'nullptr';
    if (lang === 'python') return 'None';
    if (lang === 'sql') return 'NULL';
    if (lang === 'javascript' && p.kind === 'undefined') return 'undefined';
    return 'null';
  }
  if (p.kind === 'boolean') {
    if (lang === 'python') return p.boolValue ? 'True' : 'False';
    if (lang === 'sql') return p.boolValue ? 'TRUE' : 'FALSE';
    return p.boolValue ? 'true' : 'false';
  }
  if (p.kind === 'integer' || p.kind === 'float') {
    return p.stringValue;
  }
  if (p.kind === 'array') {
    if (lang === 'sql') return "ARRAY[]::INT[]";
    return '[]';
  }
  if (p.kind === 'object') {
    return '{}';
  }
  if (lang === 'sql') {
    return `'${escapeSingle(p.stringValue)}'`;
  }
  return `"${escapeDouble(p.stringValue)}"`;
}

export function simulateRawValueConversions(
  lang: LanguageId,
  rawInput: string
): { parsed: ParsedRawValue; operations: SimulatedCastOperation[] } {
  const p = parseRawInput(rawInput);
  const lit = formatLiteralForLang(lang, p);
  const isNullish = p.kind === 'null' || p.kind === 'undefined';
  const isText = p.kind === 'string' || p.kind === 'empty-string';
  const isNumeric = p.kind === 'integer' || p.kind === 'float';
  const leadInt = isText ? leadingIntFrom(p.stringValue) : null;
  const leadFloat = isText ? leadingFloatFrom(p.stringValue) : null;
  const strictInt = isText && isStrictInt(p.stringValue);

  const ops: SimulatedCastOperation[] = [];

  // ==================== 1. C ====================
  if (lang === 'c') {
    // Implicit promotion / arithmetic
    if (isNullish) {
      ops.push({
        id: 'c-implicit',
        title: 'Örtük Aritmetik / İşaretçi Kullanımı',
        targetLabel: 'void* → int / dereference',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `int *ptr = NULL;\nint x = *ptr + 5; // TEHLİKE`,
        resultValue: 'Segmentation Fault (SIGSEGV)',
        resultType: 'Undefined Behavior',
        status: 'error',
        statusLabel: 'Kritik Bellek Hatası',
        explanation: 'C dilinde NULL işaretçisinin içeriğine erişmek (dereference) programı anında çökertir.',
        diagnostic: 'Çalışma zamanı çökmesi: Kullanmadan önce mutlaka `if (ptr != NULL)` kontrolü yapın.',
      });
    } else if (isText) {
      ops.push({
        id: 'c-implicit',
        title: 'Örtük Toplama (char* + 5)',
        targetLabel: 'Pointer Aritmetiği',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `const char *v = ${lit};\nconst char *sonuc = v + 5;`,
        resultValue: p.stringValue.length >= 5 ? `"${p.stringValue.slice(5)}"` : 'Bellek sınırı dışı (UB)',
        resultType: 'const char*',
        status: 'warning',
        statusLabel: 'İşaretçi Kaydırma Tuzağı',
        explanation: 'C dilinde metinle sayı toplanmaz; `v + 5` ifadesi bellek adresini 5 bayt ileri kaydırır!',
        diagnostic:
          p.stringValue.length < 5
            ? 'Uyarı: Metin 5 karakterden kısa olduğu için dizi sınırı dışına taşma (Undefined Behavior) oluşur.'
            : 'Metin birleştirme veya sayı toplama yerine işaretçi kaydırması yapılır.',
      });
    } else if (p.kind === 'integer' && (p.numericValue ?? 0) < 0) {
      const unsignedVal = (p.numericValue! >>> 0);
      ops.push({
        id: 'c-implicit',
        title: 'Örtük Signed → Unsigned Terfisi',
        targetLabel: 'unsigned int',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `int v = ${lit};\nunsigned int u = 1;\nint buyukMu = (v > u);`,
        resultValue: `1 (true) · v → ${unsignedVal}U`,
        resultType: 'unsigned int',
        status: 'warning',
        statusLabel: 'Signed/Unsigned Çatışması',
        explanation: `C'nin olağan aritmetik kuralları gereği negatif \`${lit}\` değeri işaretsiz \`${unsignedVal}U\` sayısına dönüşür ve \`1\`den büyük çıkar!`,
        diagnostic: 'Derleyici uyarısı (-Wsign-compare): İşaretli ve işaretsiz tamsayıları doğrudan karşılaştırmayın.',
      });
    } else {
      const n = p.numericValue ?? 0;
      ops.push({
        id: 'c-implicit',
        title: 'Örtük Sayısal Yükseltme (Promotion)',
        targetLabel: 'double',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `double sonuc = ${lit} + 5.0;`,
        resultValue: (n + 5).toFixed(2),
        resultType: 'double',
        status: 'ok',
        statusLabel: 'Güvenli Genişletme',
        explanation: 'C derleyicisi küçük sayısal türleri işlem sırasında otomatik olarak `double` türüne yükseltir.',
      });
    }

    // Explicit -> int
    if (isNumeric) {
      const trunc = Math.trunc(p.numericValue!);
      const lost = p.kind === 'float' && Math.abs(p.numericValue! - trunc) > 1e-9;
      ops.push({
        id: 'c-int',
        title: 'Açık Tamsayı Dönüşümü',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `double v = ${lit};\nint n = (int)v;`,
        resultValue: String(trunc),
        resultType: 'int',
        status: lost ? 'warning' : 'ok',
        statusLabel: lost ? 'Ondalık Kesilme (Truncation)' : 'Kayıpsız Dönüşüm',
        explanation: lost
          ? `\`(int)${lit}\` yuvarlama yapmaz, ondalık kısmı doğrudan keserek \`${trunc}\` verir.`
          : `Tamsayı değeri kayıpsız olarak \`${trunc}\` biçiminde saklanır.`,
        diagnostic: lost ? 'Hassasiyet kaybı: En yakın tamsayı için `<math.h>` içindeki `lround()` kullanın.' : undefined,
      });
    } else if (isText) {
      ops.push({
        id: 'c-int',
        title: 'Metin → Tamsayı (strtol)',
        targetLabel: 'long',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `char *kalan;\nlong n = strtol(${lit}, &kalan, 10);`,
        resultValue:
          strictInt
            ? `${parseInt(p.stringValue, 10)} (kalan: "")`
            : leadInt !== null
              ? `${leadInt} (kalan: "${p.stringValue.trim().slice(String(leadInt).length)}")`
              : `0 (kalan == girdi → geçersiz)`,
        resultType: 'long',
        status: strictInt ? 'ok' : leadInt !== null ? 'warning' : 'error',
        statusLabel: strictInt ? 'Temiz Ayrıştırma' : leadInt !== null ? 'Kısmi Okuma' : 'Geçersiz Sayı',
        explanation: strictInt
          ? '`strtol` metnin tamamını hatasız olarak 10 tabanında ayrıştırdı.'
          : leadInt !== null
            ? `\`strtol\` yalnızca baştaki \`${leadInt}\` kısmını okudu; kalan kısım \`kalan\` işaretçisinde kaldı.`
            : 'Metin rakamla başlamadığı için `strtol` 0 döndürdü ve `kalan == girdi` ile hata sinyali verdi.',
        diagnostic: !strictInt
          ? 'Güvenlik kontrolü: `atoi()` sessizce 0 döndürdüğü için üretimde daima `strtol` ve `*kalan == \'\\0\'` kontrolü kullanın.'
          : undefined,
      });
    } else {
      ops.push({
        id: 'c-int',
        title: 'Açık Tamsayı Cast',
        targetLabel: 'int / uintptr_t',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: isNullish
          ? `uintptr_t addr = (uintptr_t)NULL;`
          : `int n = (int)(${lit});`,
        resultValue: isNullish ? '0' : String(p.numericValue ?? 0),
        resultType: isNullish ? 'uintptr_t' : 'int',
        status: isNullish ? 'warning' : 'ok',
        statusLabel: isNullish ? 'İşaretçi-Sayı Cast Uyarısı' : 'Geçerli Dönüşüm',
        explanation: isNullish
          ? 'NULL işaretçisi tamsayı adres olarak 0 verir; doğrudan `int` türüne cast edilmesi 64-bit sistemlerde veri kesebilir.'
          : 'Mantıksal değer C dilinde 0 veya 1 tamsayısına dönüştürülür.',
        diagnostic: isNullish ? 'Uyarı: İşaretçileri `int` yerine `<stdint.h>` içindeki `uintptr_t` türüne dönüştürün.' : undefined,
      });
    }

    // Explicit -> double
    ops.push({
      id: 'c-float',
      title: 'Ondalık Dönüşüm (double / strtod)',
      targetLabel: 'double',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isText
        ? `char *kalan;\ndouble d = strtod(${lit}, &kalan);`
        : isNullish
          ? `// NULL doğrudan double yapılamaz\ndouble d = (double)NULL; // DERLEME HATASI`
          : `double d = (double)(${lit});`,
      resultValue: isNullish
        ? 'Compile Error'
        : isText
          ? leadFloat !== null
            ? `${leadFloat}${p.numericValue === null ? ' (kısmi okuma)' : ''}`
            : '0.0 (geçersiz)'
          : Number(p.numericValue ?? 0).toFixed(2),
      resultType: isNullish ? 'Derleme Hatası' : 'double',
      status: isNullish
        ? 'error'
        : isText && p.numericValue === null
          ? leadFloat !== null
            ? 'warning'
            : 'error'
          : 'ok',
      statusLabel: isNullish
        ? 'Geçersiz İşaretçi Cast'
        : isText && p.numericValue === null
          ? leadFloat !== null
            ? 'Kısmi Ondalık Okuma'
            : 'Ayrıştırma Hatası'
          : 'Güvenli Ondalık',
      explanation: isNullish
        ? 'C standardında işaretçi (`void*`) doğrudan kayan noktalı (`double`) türe dönüştürülemez.'
        : isText
          ? '`strtod` metni çift duyarlıklı ondalık sayıya çevirir ve okunamayan ilk karakteri `kalan` ile bildirir.'
          : 'Değer kayıpsız biçimde 64-bit `double` türüne genişletildi.',
      diagnostic: isNullish ? 'Derleyici hatası: `pointer value used where a floating-point was expected`.' : undefined,
    });

    // Explicit -> char[] string
    ops.push({
      id: 'c-str',
      title: 'Güvenli Metin Biçimlendirme (snprintf)',
      targetLabel: 'char[32]',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isNullish
        ? `char buf[32];\nsnprintf(buf, sizeof(buf), "%s", ptr ? ptr : "(null)");`
        : isText
          ? `char buf[32];\nsnprintf(buf, sizeof(buf), "%s", ${lit});`
          : `char buf[32];\nsnprintf(buf, sizeof(buf), "%.2f", (double)(${lit}));`,
      resultValue: isNullish
        ? '"(null)"'
        : isText
          ? `"${p.stringValue}"`
          : `"${Number(p.numericValue ?? 0).toFixed(2)}"`,
      resultType: 'char[]',
      status: isNullish ? 'warning' : 'ok',
      statusLabel: isNullish ? 'NULL Koruması Gerekli' : 'Tampon Güvenli',
      explanation: isNullish
        ? '`printf("%s", NULL)` standart dışı (UB) olup bazı sistemlerde çöker; üçlü operatör ile korunmalıdır.'
        : '`snprintf` tampon boyutunu denetlediği için `sprintf` kaynaklı bellek taşmasını önler.',
    });

    // Implicit -> bool
    const cBool = isNullish ? false : isText ? true : (p.numericValue ?? 0) !== 0;
    ops.push({
      id: 'c-bool',
      title: 'Koşul İfadesi (Örtük Doğruluk)',
      targetLabel: 'bool (_Bool)',
      castingKind: 'implicit',
      castingKindLabel: 'Örtük (Implicit)',
      code: isText
        ? `const char *s = ${lit};\nif (s) { /* adres sıfır değil! */ }`
        : `if (${lit}) { /* sıfır değilse çalışır */ }`,
      resultValue: cBool ? '1 (true)' : '0 (false)',
      resultType: '_Bool / int',
      status: isText ? 'warning' : 'ok',
      statusLabel: isText ? 'Adres Kontrolü Tuzağı' : 'Standart Kural',
      explanation: isText
        ? 'C dilinde `if ("")` dahi TRUE döner! Çünkü boş metin bellekte geçerli bir adrese sahiptir (`\\0` karakteri). Boşluk kontrolü için `s[0] != \'\\0\'` gerekir.'
        : 'C dilinde yalnızca `0` ve `NULL` yanlış (`0`), sıfırdan farklı her değer doğru (`1`) kabul edilir.',
      diagnostic: isText ? 'İçerik değil bellek adresi test edilir; boş metin testi için `strlen(s) > 0` kullanın.' : undefined,
    });
  }

  // ==================== 2. C++ ====================
  else if (lang === 'cpp') {
    // Implicit narrowing protection {}
    if (p.kind === 'float') {
      ops.push({
        id: 'cpp-brace',
        title: 'Modern C++ Daraltıcı Dönüşüm Koruması ({})',
        targetLabel: 'int (Brace Init)',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `double v = ${lit};\nint x{v}; // DERLEME HATASI`,
        resultValue: 'Compile Error (narrowing)',
        resultType: 'Derleme Hatası',
        status: 'error',
        statusLabel: 'Daraltma Engellendi',
        explanation: 'Modern C++ süslü parantez ilklendirmesi (`{}`), ondalık kaybı içeren örtük `double -> int` dönüşümünü derleme anında reddeder.',
        diagnostic: 'Derleyici hatası: `narrowing conversion of \'v\' from \'double\' to \'int\' inside { }`.',
      });
    } else if (isNullish) {
      ops.push({
        id: 'cpp-brace',
        title: 'Örtük nullptr → int Dönüşümü',
        targetLabel: 'int',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `int x = nullptr; // DERLEME HATASI`,
        resultValue: 'Compile Error',
        resultType: 'std::nullptr_t',
        status: 'error',
        statusLabel: 'Tür Güvenli Engelleme',
        explanation: 'C++11 ile gelen `nullptr` yalnızca işaretçi türlerine dönüşebilir; eski `NULL` (0) makrosunun aksine yanlışlıkla `int` olarak kullanılamaz.',
        diagnostic: 'Derleyici hatası: `cannot convert \'std::nullptr_t\' to \'int\'`.',
      });
    } else if (isText) {
      ops.push({
        id: 'cpp-brace',
        title: 'Örtük std::string + int',
        targetLabel: 'std::string',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `std::string s = ${lit};\nauto r = s + 5; // DERLEME HATASI`,
        resultValue: 'Compile Error',
        resultType: 'Derleme Hatası',
        status: 'error',
        statusLabel: 'Güçlü Tip Koruması',
        explanation: 'C++ `std::string` ile tamsayıyı otomatik toplamaz; açıkça `s + std::to_string(5)` yazılmalıdır.',
        diagnostic: 'Derleyici hatası: `no match for operator+(std::string, int)`.',
      });
    } else {
      const n = p.numericValue ?? 0;
      ops.push({
        id: 'cpp-brace',
        title: 'Örtük Genişletme (Widening)',
        targetLabel: 'double',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `double d = ${lit}; // Güvenli genişletme`,
        resultValue: n.toFixed(1),
        resultType: 'double',
        status: 'ok',
        statusLabel: 'Güvenli Genişletme',
        explanation: 'Veri kaybı riski olmayan genişletmelerde C++ örtük dönüşüme izin verir.',
      });
    }

    // Explicit -> int (static_cast / std::stoi)
    if (isText) {
      ops.push({
        id: 'cpp-int',
        title: 'Metin → Tamsayı (std::stoi)',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `std::string s = ${lit};\nint n = std::stoi(s);`,
        resultValue: strictInt
          ? String(parseInt(p.stringValue, 10))
          : leadInt !== null
            ? `${leadInt} (kalan yok sayıldı)`
            : 'std::invalid_argument',
        resultType: leadInt !== null ? 'int' : 'İstisna (Exception)',
        status: strictInt ? 'ok' : leadInt !== null ? 'warning' : 'error',
        statusLabel: strictInt ? 'Başarılı' : leadInt !== null ? 'Kısmi Ayrıştırma' : 'Çalışma Zamanı Hatası',
        explanation: strictInt
          ? '`std::stoi` geçerli tamsayı metnini doğrudan `int` türüne çevirdi.'
          : leadInt !== null
            ? `\`std::stoi\` baştaki \`${leadInt}\` kısmını alıp gerisini atlar! Tam doğrulama için \`size_t pos\` uzunlukla karşılaştırılmalıdır.`
            : 'Sayısal önek bulunamadığı için `std::invalid_argument` istisnası fırlatılır.',
        diagnostic:
          leadInt === null
            ? 'İstisna: `try { ... } catch (const std::invalid_argument&)` veya C++17 `std::from_chars()` kullanın.'
            : !strictInt
              ? 'Uyarı: Kalan karakterler sessizce göz ardı edildi.'
              : undefined,
      });
    } else if (isNullish) {
      ops.push({
        id: 'cpp-int',
        title: 'Açık static_cast<int>(nullptr)',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `int n = static_cast<int>(nullptr); // HATALI`,
        resultValue: 'Compile Error',
        resultType: 'Derleme Hatası',
        status: 'error',
        statusLabel: 'static_cast Reddetti',
        explanation: '`static_cast` işaretçiyi tamsayıya çevirmeye izin vermez; donanım düzeyinde adres okumak için yalnızca `reinterpret_cast<std::uintptr_t>` gerekir.',
        diagnostic: 'Derleyici hatası: `invalid static_cast from type \'std::nullptr_t\' to type \'int\'`.',
      });
    } else {
      const trunc = Math.trunc(p.numericValue ?? 0);
      const lost = p.kind === 'float' && Math.abs((p.numericValue ?? 0) - trunc) > 1e-9;
      ops.push({
        id: 'cpp-int',
        title: 'Modern static_cast<int>',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `int n = static_cast<int>(${lit});`,
        resultValue: String(trunc),
        resultType: 'int',
        status: lost ? 'warning' : 'ok',
        statusLabel: lost ? 'Ondalık Kesilme' : 'Derleme Zamanı Güvenli',
        explanation: lost
          ? `\`static_cast<int>\` niyeti açıkça belirtir ancak ondalık kısmı keserek \`${trunc}\` üretir.`
          : 'Derleme zamanında denetlenen güvenli açık dönüşüm tamamlandı.',
      });
    }

    // Explicit -> double
    ops.push({
      id: 'cpp-float',
      title: 'Ondalık Dönüşüm (static_cast / std::stod)',
      targetLabel: 'double',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isText
        ? `double d = std::stod(${lit});`
        : isNullish
          ? `double d = static_cast<double>(nullptr);`
          : `double d = static_cast<double>(${lit});`,
      resultValue: isNullish
        ? 'Compile Error'
        : isText
          ? leadFloat !== null
            ? `${leadFloat}${p.numericValue === null ? ' (kısmi)' : ''}`
            : 'std::invalid_argument'
          : Number(p.numericValue ?? 0).toFixed(2),
      resultType: isNullish || (isText && leadFloat === null) ? 'Hata' : 'double',
      status: isNullish || (isText && leadFloat === null) ? 'error' : isText && p.numericValue === null ? 'warning' : 'ok',
      statusLabel: isNullish
        ? 'Derleme Hatası'
        : isText && leadFloat === null
          ? 'İstisna Fırlatır'
          : isText && p.numericValue === null
            ? 'Kısmi Okuma'
            : 'Güvenli Ondalık',
      explanation: isText
        ? '`std::stod` metni `double` türüne ayrıştırır; geçersiz girdide istisna fırlatır.'
        : isNullish
          ? '`nullptr` kayan noktalı türe dönüştürülemez.'
          : '`static_cast<double>` ile açık ve okunabilir genişletme yapılır.',
    });

    // Explicit -> std::string
    ops.push({
      id: 'cpp-str',
      title: 'Metin Dönüşümü (std::to_string)',
      targetLabel: 'std::string',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isNullish
        ? `std::string s = std::to_string(nullptr); // HATA`
        : isText
          ? `std::string s{${lit}};`
          : `std::string s = std::to_string(${lit});`,
      resultValue: isNullish
        ? 'Compile Error'
        : isText
          ? `"${p.stringValue}"`
          : p.kind === 'float'
            ? `"${Number(p.numericValue).toFixed(6)}"`
            : `"${p.numericValue ?? 0}"`,
      resultType: isNullish ? 'Derleme Hatası' : 'std::string',
      status: isNullish ? 'error' : p.kind === 'float' ? 'warning' : 'ok',
      statusLabel: isNullish ? 'Aşırı Yükleme Yok' : p.kind === 'float' ? '6 Basamak Eklenir' : 'Güvenli Metin',
      explanation: isNullish
        ? '`std::to_string` yalnızca sayısal türler için tanımlıdır; `nullptr` kabul etmez.'
        : p.kind === 'float'
          ? '`std::to_string(double)` varsayılan olarak 6 ondalık basamak ekler; temiz çıktı için C++20 `std::format` kullanın.'
          : 'Değer güvenle `std::string` nesnesine dönüştürüldü.',
    });

    // Bool conversion
    ops.push({
      id: 'cpp-bool',
      title: 'Mantıksal Dönüşüm (bool)',
      targetLabel: 'bool',
      castingKind: 'implicit',
      castingKindLabel: 'Örtük (Implicit)',
      code: isText
        ? `std::string s = ${lit};\nbool doluMu = !s.empty(); // bool b = s; HATADIR`
        : `bool b = static_cast<bool>(${lit});`,
      resultValue: isNullish
        ? 'false'
        : isText
          ? String(p.stringValue.length > 0)
          : String((p.numericValue ?? 0) !== 0),
      resultType: 'bool',
      status: isText ? 'warning' : 'ok',
      statusLabel: isText ? 'Örtük Dönüşüm Yok' : 'Standart Kural',
      explanation: isText
        ? '`std::string` doğrudan `bool` türüne örtülü dönüşmez; doluluk için `!s.empty()` yazılmalıdır.'
        : 'C++ dilinde `0` ve `nullptr` → `false`, sıfır dışı sayılar → `true` olur.',
    });
  }

  // ==================== 3. C# ====================
  else if (lang === 'csharp') {
    // Implicit context
    if (isNullish) {
      ops.push({
        id: 'cs-implicit',
        title: 'Null ile Değer Türü Ataması',
        targetLabel: 'int vs int?',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `int x = null;   // DERLEME HATASI\nint? y = null;  // Nullable<int> geçerli`,
        resultValue: 'CS0037 Hatası (int? gerekli)',
        resultType: 'int?',
        status: 'error',
        statusLabel: 'Değer Türü Null Alamaz',
        explanation: 'C# dilinde `int`, `double`, `bool` değer türleridir (stack) ve `null` alamaz. Boş bırakılabilmesi için `int?` (Nullable) gerekir.',
        diagnostic: 'Derleyici hatası CS0037: `Cannot convert null to \'int\' because it is a non-nullable value type`.',
      });
    } else if (isText) {
      ops.push({
        id: 'cs-implicit',
        title: 'Metin + Sayı Birleştirme',
        targetLabel: 'string',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `string r = ${lit} + 5;`,
        resultValue: `"${p.stringValue}5"`,
        resultType: 'string',
        status: 'warning',
        statusLabel: 'Toplama Değil Birleştirme',
        explanation: 'Taraflardan biri `string` olduğundan C# `5` sayısını metne çevirip yan yana ekler.',
      });
    } else if (p.kind === 'float') {
      ops.push({
        id: 'cs-implicit',
        title: 'Örtük double → int Ataması',
        targetLabel: 'int',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `double v = ${lit};\nint x = v; // DERLEME HATASI`,
        resultValue: 'CS0266 Hatası',
        resultType: 'Derleme Hatası',
        status: 'error',
        statusLabel: 'Açık Cast Zorunlu',
        explanation: 'C# veri kaybı riski olan daraltıcı dönüşümleri asla otomatik yapmaz; `(int)v` veya `Convert.ToInt32(v)` ister.',
        diagnostic: 'Derleyici hatası CS0266: `Cannot implicitly convert type \'double\' to \'int\'`.',
      });
    } else {
      ops.push({
        id: 'cs-implicit',
        title: 'Örtük Genişletme (int → double)',
        targetLabel: 'double',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `double d = ${p.kind === 'boolean' ? 'Convert.ToDouble(true)' : lit};`,
        resultValue: Number(p.numericValue ?? 0).toFixed(1),
        resultType: 'double',
        status: p.kind === 'boolean' ? 'warning' : 'ok',
        statusLabel: p.kind === 'boolean' ? 'bool Örtük Sayı Olmaz' : 'Güvenli Genişletme',
        explanation:
          p.kind === 'boolean'
            ? 'C# dilinde `bool` hiçbir sayısal türe örtük dönüşmez; `Convert.ToInt32(true)` gerekir.'
            : 'Genişletici dönüşüm kayıpsız olduğu için ek cast gerekmez.',
      });
    }

    // Explicit -> int (TryParse vs Convert)
    if (isNullish) {
      ops.push({
        id: 'cs-int',
        title: 'int.Parse(null) vs Convert.ToInt32(null)',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `int a = Convert.ToInt32(null); // 0 döner!\nint b = int.Parse(null);       // ArgumentNullException`,
        resultValue: 'Convert: 0 · Parse: Hata',
        resultType: 'int / Exception',
        status: 'warning',
        statusLabel: 'Kritik API Farkı',
        explanation: '`Convert.ToInt32(null)` sessizce `0` döndürürken, `int.Parse(null)` `ArgumentNullException` fırlatır.',
        diagnostic: 'En güvenli yöntem: `int.TryParse(girdi, out int sonuc)` kullanın.',
      });
    } else if (isText) {
      ops.push({
        id: 'cs-int',
        title: 'Güvenli Ayrıştırma (int.TryParse)',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `bool ok = int.TryParse(${lit}, out int n);`,
        resultValue: strictInt ? `true → n = ${parseInt(p.stringValue, 10)}` : 'false → n = 0',
        resultType: 'bool + int',
        status: strictInt ? 'ok' : 'error',
        statusLabel: strictInt ? 'Güvenli Ayrıştırma' : 'Format Uyumsuz (Yakalandı)',
        explanation: strictInt
          ? '`int.TryParse` metni istisna fırlatmadan güvenle tamsayıya çevirdi.'
          : '`int.TryParse` ondalık veya harf içeren metni reddedip çökmeden `false` döndürdü (`int.Parse` olsaydı `FormatException` fırlatırdı).',
        diagnostic: !strictInt
          ? p.numericValue !== null
            ? 'Ondalık metin için önce `double.TryParse(..., CultureInfo.InvariantCulture, out double d)` kullanın.'
            : 'FormatException koruması: `int.Parse` yerine `TryParse` tercih edin.'
          : undefined,
      });
    } else if (p.kind === 'float') {
      const trunc = Math.trunc(p.numericValue!);
      const rounded = Math.round(p.numericValue!);
      ops.push({
        id: 'cs-int',
        title: '(int) Kesme vs Convert.ToInt32 Yuvarlama',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `int kes = (int)${lit};          // ${trunc}\nint yuv = Convert.ToInt32(${lit}); // ${rounded}`,
        resultValue: `(int): ${trunc} · Convert: ${rounded}`,
        resultType: 'int',
        status: 'warning',
        statusLabel: 'Kesme / Yuvarlama Farkı',
        explanation: `C# cast operatörü ondalığı kesip \`${trunc}\` verirken \`Convert.ToInt32\` banker yuvarlamasıyla \`${rounded}\` üretir.`,
      });
    } else {
      ops.push({
        id: 'cs-int',
        title: 'Açık Tamsayı Dönüşümü',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `int n = Convert.ToInt32(${lit});`,
        resultValue: String(p.numericValue ?? 0),
        resultType: 'int',
        status: 'ok',
        statusLabel: 'Temiz Dönüşüm',
        explanation: '`Convert.ToInt32` ile değer güvenli biçimde 32-bit `int` türüne dönüştürüldü.',
      });
    }

    // Explicit -> double
    ops.push({
      id: 'cs-float',
      title: 'Ondalık Dönüşüm (InvariantCulture)',
      targetLabel: 'double',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isText
        ? `bool ok = double.TryParse(${lit}, CultureInfo.InvariantCulture, out double d);`
        : `double d = Convert.ToDouble(${lit});`,
      resultValue: isNullish
        ? '0.0 (Convert.ToDouble(null))'
        : isText
          ? p.numericValue !== null
            ? `true → ${p.numericValue}`
            : 'false → 0'
          : String(p.numericValue ?? 0),
      resultType: 'double',
      status: isNullish ? 'warning' : isText && p.numericValue === null ? 'error' : 'ok',
      statusLabel: isNullish ? 'Null → 0.0 Dönüşümü' : isText && p.numericValue === null ? 'Geçersiz Ondalık' : 'Kültür Bağımsız',
      explanation: isText
        ? 'Türkçe Windows/Linux ortamlarında nokta-virgül karışıklığını önlemek için `CultureInfo.InvariantCulture` şarttır.'
        : 'Değer çift duyarlıklı `double` türüne dönüştürüldü.',
    });

    // Explicit -> string (NullReferenceException trap!)
    ops.push({
      id: 'cs-str',
      title: '.ToString() vs Convert.ToString()',
      targetLabel: 'string',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isNullish
        ? `object? o = null;\nstring a = Convert.ToString(o); // "" döner\nstring b = o.ToString();        // NullReferenceException!`
        : `string s = (${lit}).ToString();`,
      resultValue: isNullish ? 'Convert: "" · .ToString(): Hata' : `"${p.stringValue}"`,
      resultType: 'string',
      status: isNullish ? 'error' : 'ok',
      statusLabel: isNullish ? 'NullReferenceException Riski' : 'Güvenli Metin',
      explanation: isNullish
        ? '`null.ToString()` çalışma zamanında `NullReferenceException` fırlatır; null güvenli kullanım `o?.ToString() ?? ""` şeklindedir.'
        : 'Değerin metinsel temsili oluşturuldu.',
      diagnostic: isNullish ? 'Öneri: Null-koşullu operatör `o?.ToString() ?? "Varsayılan"` kullanın.' : undefined,
    });

    // Bool parsing
    const lowerStr = p.stringValue.trim().toLowerCase();
    const validCsBool = p.kind === 'boolean' || (isText && (lowerStr === 'true' || lowerStr === 'false'));
    ops.push({
      id: 'cs-bool',
      title: 'Katı Boolean Dönüşümü (bool.TryParse)',
      targetLabel: 'bool',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isText
        ? `bool ok = bool.TryParse(${lit}, out bool b);`
        : `bool b = Convert.ToBoolean(${lit});`,
      resultValue: isNullish
        ? 'false (Convert.ToBoolean(null))'
        : isText
          ? validCsBool
            ? `true → ${lowerStr}`
            : 'false → false (reddedildi)'
          : String((p.numericValue ?? 0) !== 0),
      resultType: 'bool',
      status: isText && !validCsBool ? 'error' : isNullish ? 'warning' : 'ok',
      statusLabel: isText && !validCsBool ? 'Katı Doğrulama Reddetti' : 'Başarılı',
      explanation: isText
        ? 'C# `bool.TryParse` yalnızca `"true"` veya `"false"` metinlerini kabul eder; `"0"` veya `"1"` geçersiz sayılır.'
        : 'Sayısal sıfır `false`, diğer sayılar `true` olarak çevrilir.',
    });
  }

  // ==================== 4. JAVA ====================
  else if (lang === 'java') {
    // Implicit widening vs unboxing NPE
    if (isNullish) {
      ops.push({
        id: 'java-implicit',
        title: 'Auto-Unboxing NullPointerException Tuzağı',
        targetLabel: 'Integer → int',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `Integer kutu = null;\nint ilkel = kutu; // NullPointerException!`,
        resultValue: 'NullPointerException',
        resultType: 'RuntimeException',
        status: 'error',
        statusLabel: 'Unboxing Çökmesi',
        explanation: 'Java `Integer` referansını ilkel `int` türüne otomatik açarken (`kutu.intValue()`) değer `null` ise anında `NullPointerException` fırlatır.',
        diagnostic: 'Koruma: `int ilkel = Objects.requireNonNullElse(kutu, 0);` kullanın.',
      });
    } else if (p.kind === 'float') {
      ops.push({
        id: 'java-implicit',
        title: 'Örtük Daraltma Engeli (double → int)',
        targetLabel: 'int',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `double v = ${lit};\nint n = v; // DERLEME HATASI`,
        resultValue: 'incompatible types: possible lossy conversion',
        resultType: 'Derleme Hatası',
        status: 'error',
        statusLabel: 'Katı Derleyici Koruması',
        explanation: 'Java veri kaybına yol açan daraltıcı dönüşümlere örtük izin vermez; açık `(int) v` cast operatörü zorunludur.',
      });
    } else if (isText) {
      ops.push({
        id: 'java-implicit',
        title: 'String Birleştirme (+ Operatörü)',
        targetLabel: 'String',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `String sonuc = ${lit} + 5;`,
        resultValue: `"${p.stringValue}5"`,
        resultType: 'String',
        status: 'warning',
        statusLabel: 'Metin Birleştirme',
        explanation: 'Java `+` operatöründe taraflardan biri `String` ise diğerini `String.valueOf()` ile metne çevirip birleştirir.',
      });
    } else {
      ops.push({
        id: 'java-implicit',
        title: 'Örtük Genişletme (Widening)',
        targetLabel: 'double',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: p.kind === 'boolean' ? `// boolean sayıya dönüştürülemez!` : `double d = ${lit};`,
        resultValue: p.kind === 'boolean' ? 'Compile Error' : Number(p.numericValue ?? 0).toFixed(1),
        resultType: p.kind === 'boolean' ? 'Derleme Hatası' : 'double',
        status: p.kind === 'boolean' ? 'error' : 'ok',
        statusLabel: p.kind === 'boolean' ? 'boolean Sayı Olamaz' : 'Güvenli Genişletme',
        explanation:
          p.kind === 'boolean'
            ? 'Java dilinde `boolean` ile sayısal türler arasında hiçbir örtük veya açık cast yoktur.'
            : 'byte → short → int → long → float → double genişletmeleri otomatiktir.',
      });
    }

    // Explicit -> int
    if (isText || isNullish) {
      ops.push({
        id: 'java-int',
        title: 'Integer.parseInt()',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `int n = Integer.parseInt(${lit});`,
        resultValue: strictInt ? String(parseInt(p.stringValue, 10)) : 'NumberFormatException',
        resultType: strictInt ? 'int' : 'İstisna (Exception)',
        status: strictInt ? 'ok' : 'error',
        statusLabel: strictInt ? 'Başarılı Ayrıştırma' : 'Format Hatası',
        explanation: strictInt
          ? '`Integer.parseInt` saf tamsayı metnini doğrudan ilkel `int` türüne ayrıştırdı.'
          : 'Java `Integer.parseInt` ondalık nokta, harf, boş metin veya `null` değerlerinde anında `NumberFormatException` fırlatır.',
        diagnostic: !strictInt ? 'Koruma: `try { ... } catch (NumberFormatException e)` bloğu içine alın.' : undefined,
      });
    } else {
      const trunc = Math.trunc(p.numericValue ?? 0);
      const isBool = p.kind === 'boolean';
      ops.push({
        id: 'java-int',
        title: 'Açık Cast ((int) değer)',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: isBool ? `int n = (int) ${lit}; // DERLEME HATASI` : `int n = (int) ${lit};`,
        resultValue: isBool ? 'Compile Error' : String(trunc),
        resultType: isBool ? 'Derleme Hatası' : 'int',
        status: isBool ? 'error' : p.kind === 'float' ? 'warning' : 'ok',
        statusLabel: isBool ? 'Uyumsuz Tür' : p.kind === 'float' ? 'Ondalık Kesilme' : 'Geçerli',
        explanation: isBool
          ? 'Java’da `(int) true` yazılamaz; koşul operatörü `b ? 1 : 0` kullanılır.'
          : p.kind === 'float'
            ? `Cast işlemi ondalık kısmı keser (\`${trunc}\`); yuvarlama için \`Math.round()\` kullanın.`
            : 'Tamsayı değeri kayıpsız saklanır.',
      });
    }

    // Explicit -> double
    ops.push({
      id: 'java-float',
      title: 'Double.parseDouble() / (double)',
      targetLabel: 'double',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isText || isNullish ? `double d = Double.parseDouble(${lit});` : `double d = (double) ${lit};`,
      resultValue: isNullish
        ? 'NullPointerException'
        : isText
          ? p.numericValue !== null
            ? String(p.numericValue)
            : 'NumberFormatException'
          : p.kind === 'boolean'
            ? 'Compile Error'
            : Number(p.numericValue ?? 0).toFixed(2),
      resultType:
        isNullish || (isText && p.numericValue === null) || p.kind === 'boolean' ? 'Hata' : 'double',
      status:
        isNullish || (isText && p.numericValue === null) || p.kind === 'boolean' ? 'error' : 'ok',
      statusLabel:
        isNullish
          ? 'NullPointerException'
          : isText && p.numericValue === null
            ? 'NumberFormatException'
            : p.kind === 'boolean'
              ? 'Derleme Hatası'
              : 'Geçerli Ondalık',
      explanation: isNullish
        ? '`Double.parseDouble(null)` doğrudan `NullPointerException` fırlatır.'
        : 'Geçerli sayısal değer 64-bit IEEE 754 `double` türüne çevrildi.',
    });

    // Explicit -> String (String.valueOf vs .toString)
    ops.push({
      id: 'java-str',
      title: 'String.valueOf() (Null Güvenli)',
      targetLabel: 'String',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `String s = String.valueOf(${lit});`,
      resultValue: isNullish ? '"null" (metin olarak!)' : `"${p.stringValue}"`,
      resultType: 'String',
      status: isNullish ? 'warning' : 'ok',
      statusLabel: isNullish ? 'Dikkat: "null" Metnine Döner' : 'Null Güvenli Metin',
      explanation: isNullish
        ? '`String.valueOf(null)` çökmez ancak 4 harfli `"null"` metnini üretir! `.toString()` ise `NullPointerException` fırlatır.'
        : '`String.valueOf()` gereksiz string birleştirmesinden daha temiz ve güvenlidir.',
    });

    // Boolean.parseBoolean
    const javaBool = p.kind === 'boolean' ? p.boolValue : p.stringValue.trim().toLowerCase() === 'true';
    ops.push({
      id: 'java-bool',
      title: 'Boolean.parseBoolean()',
      targetLabel: 'boolean',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `boolean b = Boolean.parseBoolean(${isText || isNullish ? lit : `"${p.stringValue}"`});`,
      resultValue: String(Boolean(javaBool)),
      resultType: 'boolean',
      status: isText && !javaBool && p.stringValue.trim() !== '' && p.stringValue.trim().toLowerCase() !== 'false' ? 'warning' : 'ok',
      statusLabel: 'Yalnızca "true" → true',
      explanation: '`Boolean.parseBoolean` hata fırlatmaz; yalnızca `"true"` (büyük/küçük harf duyarsız) için `true`, diğer tüm metin ve `null` için `false` döner.',
    });
  }

  // ==================== 5. PYTHON ====================
  else if (lang === 'python') {
    // Implicit addition
    if (isText) {
      ops.push({
        id: 'py-implicit',
        title: 'Örtük Toplama (str + int)',
        targetLabel: 'TypeError Koruması',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `sonuc = ${lit} + 5`,
        resultValue: 'TypeError: can only concatenate str (not "int") to str',
        resultType: 'TypeError',
        status: 'error',
        statusLabel: 'Güçlü Tür Engeli',
        explanation: 'Python dinamik ama güçlü türlüdür; metin ile sayıyı gizlice toplamaz, açıkça `float(v) + 5` veya `v + str(5)` ister.',
        diagnostic: 'JavaScript ve PHP’den temel farkı: Python metni otomatik sayıya zorlamaz.',
      });
    } else if (isNullish) {
      ops.push({
        id: 'py-implicit',
        title: 'Örtük Toplama (None + 5)',
        targetLabel: 'TypeError',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `sonuc = None + 5`,
        resultValue: "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'",
        resultType: 'TypeError',
        status: 'error',
        statusLabel: 'None Aritmetik Hatası',
        explanation: 'Python’da `None` sıfıra dönüştürülmez; işlem öncesi `v or 0` veya `if v is not None:` ile korunmalıdır.',
      });
    } else if (p.kind === 'boolean') {
      ops.push({
        id: 'py-implicit',
        title: 'Örtük bool + int Terfisi',
        targetLabel: 'int',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `sonuc = ${lit} + 5  # bool, int alt sınıfıdır!`,
        resultValue: String((p.numericValue ?? 0) + 5),
        resultType: 'int',
        status: 'warning',
        statusLabel: 'bool Alt Sınıf Kuralı',
        explanation: 'Python’da `bool` türü `int` sınıfından miras alır (`True == 1`, `False == 0`), bu yüzden aritmetik işleme örtük girer.',
      });
    } else {
      const n = p.numericValue ?? 0;
      ops.push({
        id: 'py-implicit',
        title: 'Örtük Bölme (v / 2)',
        targetLabel: 'float',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `sonuc = ${lit} / 2  # Tamsayı için: //`,
        resultValue: String(n / 2),
        resultType: 'float',
        status: 'ok',
        statusLabel: 'Python 3 Otomatik Float',
        explanation: 'Python 3’te `/` operatörü iki tamsayıda bile her zaman `float` döndürür; tamsayı bölmesi için `//` kullanılır.',
      });
    }

    // Explicit -> int()
    if (isNullish || p.kind === 'array' || p.kind === 'object') {
      ops.push({
        id: 'py-int',
        title: 'Açık int() Dönüşümü',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `n = int(${lit})`,
        resultValue: `TypeError: int() argument must be a string or real number, not '${isNullish ? 'NoneType' : p.kind === 'array' ? 'list' : 'dict'}'`,
        resultType: 'TypeError',
        status: 'error',
        statusLabel: 'Tür Hatası',
        explanation: 'Python `int()` fonksiyonu `None`, liste veya sözlük kabul etmez; doğrudan `TypeError` fırlatır.',
      });
    } else if (isText) {
      const isFloatText = p.numericValue !== null && !strictInt;
      ops.push({
        id: 'py-int',
        title: 'Açık int(metin)',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: isFloatText
          ? `int(${lit})          # ValueError!\nint(float(${lit}))   # ${Math.trunc(p.numericValue!)}`
          : `n = int(${lit})`,
        resultValue: strictInt
          ? String(parseInt(p.stringValue, 10))
          : `ValueError: invalid literal for int() with base 10: '${p.stringValue}'`,
        resultType: strictInt ? 'int' : 'ValueError',
        status: strictInt ? 'ok' : 'error',
        statusLabel: strictInt ? 'Başarılı' : isFloatText ? 'İki Adım Gerekli!' : 'ValueError Hatası',
        explanation: strictInt
          ? 'Saf tamsayı metni keyfi duyarlıklı Python `int` türüne çevrildi.'
          : isFloatText
            ? `Python’da ondalık noktalı metin (\`'${p.stringValue}'\`) doğrudan \`int()\` ile çevrilemez! Önce \`float()\` sonra \`int()\` gerekir.`
            : 'Sayısal olmayan metinlerde `int()` sessizce 0 dönmez, açıkça `ValueError` fırlatır.',
        diagnostic: isFloatText ? `Çözüm: \`int(float(${lit}))\` → \`${Math.trunc(p.numericValue!)}\`.` : undefined,
      });
    } else {
      const trunc = Math.trunc(p.numericValue ?? 0);
      const lost = p.kind === 'float' && Math.abs((p.numericValue ?? 0) - trunc) > 1e-9;
      ops.push({
        id: 'py-int',
        title: 'Açık int() Dönüşümü',
        targetLabel: 'int',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `n = int(${lit})`,
        resultValue: String(trunc),
        resultType: 'int',
        status: lost ? 'warning' : 'ok',
        statusLabel: lost ? 'Ondalık Kesilme' : 'Kayıpsız',
        explanation: lost
          ? `\`int(${lit})\` sıfıra doğru keser (\`${trunc}\`); yuvarlama için \`round()\` gerekir.`
          : 'Değer güvenle `int` türüne dönüştürüldü.',
      });
    }

    // Explicit -> float()
    ops.push({
      id: 'py-float',
      title: 'Açık float() Dönüşümü',
      targetLabel: 'float',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `f = float(${lit})`,
      resultValue: isNullish
        ? "TypeError: float() argument cannot be 'NoneType'"
        : isText
          ? p.numericValue !== null
            ? String(p.numericValue)
            : `ValueError: could not convert string to float: '${p.stringValue}'`
          : p.kind === 'array' || p.kind === 'object'
            ? 'TypeError'
            : `${p.numericValue ?? 0}${Number.isInteger(p.numericValue ?? 0) ? '.0' : ''}`,
      resultType:
        isNullish || p.kind === 'array' || p.kind === 'object'
          ? 'TypeError'
          : isText && p.numericValue === null
            ? 'ValueError'
            : 'float',
      status:
        isNullish || p.kind === 'array' || p.kind === 'object' || (isText && p.numericValue === null)
          ? 'error'
          : 'ok',
      statusLabel:
        isNullish || (isText && p.numericValue === null) ? 'Dönüşüm Hatası' : 'Başarılı Float',
      explanation:
        isText && p.numericValue !== null
          ? `\`float(${lit})\` ondalık metni doğrudan \`${p.numericValue}\` olarak ayrıştırdı.`
          : isNullish || (isText && p.numericValue === null)
            ? 'Geçersiz değerde Python sessiz dönüşüm yapmaz, istisna fırlatır.'
            : 'Değer kayan noktalı `float` türüne dönüştürüldü.',
    });

    // Explicit -> str()
    ops.push({
      id: 'py-str',
      title: 'Açık str() Dönüşümü',
      targetLabel: 'str',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `s = str(${lit})`,
      resultValue: isNullish ? "'None'" : `'${p.stringValue}'`,
      resultType: 'str',
      status: isNullish ? 'warning' : 'ok',
      statusLabel: isNullish ? "'None' Metnine Döner" : 'Güvenli Metin',
      explanation: isNullish
        ? '`str(None)` hata vermez ancak `"None"` metni üretir; kullanıcı arayüzünde kontrol edilmelidir.'
        : 'Python’da her nesne `str()` ile güvenle metne dönüştürülebilir.',
    });

    // Truthiness bool()
    const pyBool = isNullish
      ? false
      : p.kind === 'empty-string' || p.kind === 'array' || p.kind === 'object'
        ? false
        : isText
          ? p.stringValue.length > 0
          : (p.numericValue ?? 0) !== 0;
    const isTrickyPyBool = isText && (p.stringValue === '0' || p.stringValue.toLowerCase() === 'false');
    ops.push({
      id: 'py-bool',
      title: 'Doğruluk Testi (bool())',
      targetLabel: 'bool',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `durum = bool(${lit})`,
      resultValue: pyBool ? 'True' : 'False',
      resultType: 'bool',
      status: isTrickyPyBool ? 'warning' : 'ok',
      statusLabel: isTrickyPyBool ? 'Klasik Python Tuzağı!' : 'Truthy / Falsy Kuralı',
      explanation: isTrickyPyBool
        ? `Dikkat! \`bool("${p.stringValue}")\` sonucu \`False\` değil \`True\` döner! Python’da boş olmayan her metin (\`len(s) > 0\`) \`True\` kabul edilir.`
        : 'Python’da `None`, `0`, `0.0`, `""`, `[]`, `{}` falsy (`False`); diğer değerler truthy (`True`) kabul edilir.',
    });
  }

  // ==================== 6. JAVASCRIPT ====================
  else if (lang === 'javascript') {
    // Implicit Coercion (+ vs -)
    const jsPlus =
      p.kind === 'null'
        ? '5 (null → 0)'
        : p.kind === 'undefined'
          ? 'NaN (undefined → NaN)'
          : isText
            ? `"${p.stringValue}5" (string birleşti!)`
            : p.kind === 'array'
              ? '"5" ([] → "")'
              : p.kind === 'object'
                ? '"[object Object]5"'
                : String((p.numericValue ?? 0) + 5);
    const jsMinus =
      p.kind === 'null'
        ? '-5 (null → 0)'
        : p.kind === 'undefined'
          ? 'NaN'
          : isText
            ? p.kind === 'empty-string'
              ? '-5 ("" → 0)'
              : p.numericValue !== null
                ? String(Number((p.numericValue - 5).toFixed(4)))
                : 'NaN'
            : p.kind === 'array'
              ? '-5 ([] → 0)'
              : p.kind === 'object'
                ? 'NaN'
                : String(Number(((p.numericValue ?? 0) - 5).toFixed(4)));

    ops.push({
      id: 'js-coercion',
      title: 'Örtük Coercion (+ vs - Çelişkisi)',
      targetLabel: 'string / number',
      castingKind: 'implicit',
      castingKindLabel: 'Örtük (Implicit)',
      code: `const topla = ${lit} + 5; // ${jsPlus}\nconst cikar = ${lit} - 5; // ${jsMinus}`,
      resultValue: `+5 → ${jsPlus} | -5 → ${jsMinus}`,
      resultType: isText || p.kind === 'array' || p.kind === 'object' ? 'string / number' : 'number',
      status: isText || isNullish || p.kind === 'array' || p.kind === 'object' ? 'warning' : 'ok',
      statusLabel: isText || isNullish ? 'Otomatik Coercion Tuzağı' : 'Sayısal İşlem',
      explanation:
        'JavaScript `+` operatöründe metin görürse birleştirir, `-` operatöründe ise her şeyi sessizce `Number()` ile sayıya zorlar (`null` → `0`, `""` → `0`, `undefined` → `NaN`).',
      diagnostic: 'Güvenli kural: İşlem öncesi `Number(v)` veya `String(v)` ile dönüşümü açıkça yazın ve daima `===` kullanın.',
    });

    // Explicit -> parseInt vs Math.trunc
    if (isText || isNullish || p.kind === 'array' || p.kind === 'object') {
      const parsedInt = isText && leadInt !== null ? String(leadInt) : 'NaN';
      ops.push({
        id: 'js-int',
        title: 'parseInt(v, 10) vs Number(v)',
        targetLabel: 'number (int)',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `const p = parseInt(${lit}, 10);\nconst n = Number(${lit});`,
        resultValue: `parseInt: ${parsedInt} · Number: ${
          p.kind === 'null' || p.kind === 'empty-string' || p.kind === 'array'
            ? '0'
            : isText && p.numericValue !== null
              ? String(p.numericValue)
              : 'NaN'
        }`,
        resultType: 'number',
        status:
          parsedInt === 'NaN' || (isText && !strictInt) || p.kind === 'null' || p.kind === 'empty-string'
            ? 'warning'
            : 'ok',
        statusLabel:
          p.kind === 'null' || p.kind === 'empty-string'
            ? 'Number() Sessizce 0 Verir!'
            : parsedInt === 'NaN'
              ? 'NaN Üretildi'
              : !strictInt
                ? 'Kısmi Okuma (parseInt)'
                : 'Temiz Sayı',
        explanation:
          p.kind === 'null' || p.kind === 'empty-string'
            ? '`Number(null)` ve `Number("")` hata fırlatmaz, sessizce `0` döndürür; `parseInt` ise `NaN` verir!'
            : isText && leadInt !== null && !strictInt
              ? `\`parseInt(${lit}, 10)\` baştaki \`${leadInt}\` tamsayısını alıp gerisini atar.`
              : 'Geçersiz metinlerde `NaN` döner; kontrol için `Number.isNaN(x)` kullanılmalıdır (`NaN === NaN` daima false!).',
      });
    } else {
      const trunc = Math.trunc(p.numericValue ?? 0);
      ops.push({
        id: 'js-int',
        title: 'Ondalık Kesme (Math.trunc)',
        targetLabel: 'number',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `const tam = Math.trunc(${lit});`,
        resultValue: String(trunc),
        resultType: 'number (IEEE 754)',
        status: p.kind === 'float' ? 'warning' : 'ok',
        statusLabel: p.kind === 'float' ? 'Ondalık Kesildi' : 'Tam Değer',
        explanation: 'JavaScript’te ayrı `int` türü yoktur; tüm sayılar 64-bit `number`dır. `Math.trunc` sıfıra doğru keser.',
      });
    }

    // Explicit -> Number / parseFloat
    const numVal =
      p.kind === 'null' || p.kind === 'empty-string' || p.kind === 'array'
        ? '0'
        : p.kind === 'undefined' || p.kind === 'object'
          ? 'NaN'
          : p.numericValue !== null
            ? String(p.numericValue)
            : 'NaN';
    ops.push({
      id: 'js-float',
      title: 'Katı Sayısal Dönüşüm (Number())',
      targetLabel: 'number',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `const d = Number(${lit});\nconst gecerliMi = Number.isFinite(d);`,
      resultValue: `${numVal} (isFinite: ${numVal !== 'NaN'})`,
      resultType: 'number',
      status: numVal === 'NaN' ? 'error' : p.kind === 'null' || p.kind === 'empty-string' ? 'warning' : 'ok',
      statusLabel: numVal === 'NaN' ? 'NaN Hatası' : p.kind === 'null' || p.kind === 'empty-string' ? 'Sessiz Sıfır (0)' : 'Geçerli Sayı',
      explanation:
        numVal === 'NaN'
          ? '`Number()` tüm metni sıkı denetler ve geçersiz karakterde `NaN` döndürür.'
          : 'Değer 64-bit `number` türüne dönüştürüldü; `Number.isFinite()` ile doğrulanabilir.',
    });

    // Explicit -> String()
    ops.push({
      id: 'js-str',
      title: 'Null Güvenli String()',
      targetLabel: 'string',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: isNullish
        ? `String(${lit});      // "${p.kind}"\n(${lit}).toString(); // TypeError!`
        : `const s = String(${lit});`,
      resultValue: `"${p.kind === 'array' ? '' : p.kind === 'object' ? '[object Object]' : p.stringValue}"`,
      resultType: 'string',
      status: isNullish || p.kind === 'object' ? 'warning' : 'ok',
      statusLabel: isNullish ? '.toString() Çöker!' : p.kind === 'object' ? '[object Object] Tuzağı' : 'Güvenli Metin',
      explanation: isNullish
        ? '`String(null)` güvenli şekilde `"null"` üretirken `null.toString()` `TypeError` fırlatır.'
        : p.kind === 'object'
          ? 'Nesneler `String({})` ile `"[object Object]"` olur; okunabilir metin için `JSON.stringify()` gerekir.'
          : 'Değer güvenle `string` türüne çevrildi.',
    });

    // Boolean()
    const jsFalsy =
      isNullish ||
      p.kind === 'empty-string' ||
      (p.kind === 'boolean' && !p.boolValue) ||
      (isNumeric && p.numericValue === 0);
    const jsBool = !jsFalsy;
    const trickyJsBool =
      p.kind === 'array' ||
      p.kind === 'object' ||
      (isText && (p.stringValue === '0' || p.stringValue.toLowerCase() === 'false'));
    ops.push({
      id: 'js-bool',
      title: 'Boolean() Doğruluk Tablosu',
      targetLabel: 'boolean',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `const b = Boolean(${lit}); // veya !!(${lit})`,
      resultValue: String(jsBool),
      resultType: 'boolean',
      status: trickyJsBool ? 'warning' : 'ok',
      statusLabel: trickyJsBool ? 'Truthy Sürprizi!' : 'Truthy / Falsy',
      explanation: trickyJsBool
        ? `JavaScript’te \`${lit}\` boş veya sahte görünse de \`Boolean(${lit})\` sonucu \`true\` döner! Yalnızca \`false, 0, "", null, undefined, NaN\` falsy'dir.`
        : 'JavaScript’in 6 falsy değeri dışındaki tüm değerler `true` kabul edilir.',
    });
  }

  // ==================== 7. PHP ====================
  else if (lang === 'php') {
    // Implicit Type Juggling
    if (isText) {
      const sum = (p.numericValue ?? leadFloat ?? 0) + 5;
      ops.push({
        id: 'php-juggling',
        title: 'Örtük Tür Değiştirme (Type Juggling + 5)',
        targetLabel: 'int / float / TypeError',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `$sonuc = ${lit} + 5; // PHP 8 davranışı`,
        resultValue:
          p.numericValue !== null
            ? String(Number((p.numericValue + 5).toFixed(4)))
            : leadFloat !== null
              ? `${sum} (E_WARNING: non-numeric value)`
              : 'TypeError (PHP 8+)',
        resultType: p.numericValue !== null ? (strictInt ? 'int' : 'float') : 'Uyarı / TypeError',
        status: p.numericValue !== null ? 'warning' : 'error',
        statusLabel:
          p.numericValue !== null
            ? 'Otomatik Sayıya Çevrildi'
            : leadFloat !== null
              ? 'PHP 8 Uyarısı'
              : 'PHP 8 TypeError',
        explanation:
          p.numericValue !== null
            ? `PHP \`+\` operatöründe sayısal metni otomatik sayıya çevirir (\`${sum}\`); metin birleştirme için \`.\` operatörü kullanılır.`
            : leadFloat !== null
              ? `PHP 8 öndeki \`${leadFloat}\` kısmını alıp \`E_WARNING: A non-numeric value encountered\` uyarısı üretir.`
              : 'PHP 8.0 itibarıyla sayısal olmayan metinle toplama işlemi `TypeError` fırlatır.',
        diagnostic: 'Öneri: Dosya başında `declare(strict_types=1);` ve karşılaştırmalarda `===` kullanın.',
      });
    } else {
      const n = p.numericValue ?? 0;
      ops.push({
        id: 'php-juggling',
        title: 'Örtük Aritmetik (v + 5)',
        targetLabel: 'int / float',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `$sonuc = ${lit} + 5;`,
        resultValue: isNullish ? '5 (null → 0)' : String(n + 5),
        resultType: p.kind === 'float' ? 'float' : 'int',
        status: isNullish ? 'warning' : 'ok',
        statusLabel: isNullish ? 'null Sessizce 0 Oldu' : 'Dinamik Aritmetik',
        explanation: isNullish
          ? 'PHP’de `null + 5` hata vermez, `null` değerini `0` kabul edip `5` üretir.'
          : 'PHP sayısal türleri bağlama göre `int` veya `float` olarak hesaplar.',
      });
    }

    // Explicit -> (int)
    const phpInt = isNullish
      ? 0
      : isText
        ? leadInt ?? 0
        : Math.trunc(p.numericValue ?? 0);
    ops.push({
      id: 'php-int',
      title: 'Açık Cast ((int)$deger)',
      targetLabel: 'int',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `$n = (int)${lit};`,
      resultValue: String(phpInt),
      resultType: 'int',
      status:
        isNullish || (isText && !strictInt) || p.kind === 'float' ? 'warning' : 'ok',
      statusLabel:
        isText && leadInt === null
          ? 'Sessiz Sıfır (0) Tuzağı'
          : isText && !strictInt
            ? 'Önek Kesilmesi'
            : p.kind === 'float'
              ? 'Ondalık Kesilme'
              : 'Temiz Dönüşüm',
      explanation:
        isText && !strictInt
          ? `PHP \`(int)\` asla hata fırlatmaz: baştaki sayıyı alır (\`${phpInt}\`), sayı yoksa sessizce \`0\` döndürür!`
          : `Açık cast ile \`${phpInt}\` tamsayısı elde edildi.`,
      diagnostic: isText && !strictInt ? 'Katı doğrulama için `filter_var($v, FILTER_VALIDATE_INT)` kullanın.' : undefined,
    });

    // Explicit -> (float)
    const phpFloat = isNullish ? 0 : isText ? leadFloat ?? 0 : p.numericValue ?? 0;
    ops.push({
      id: 'php-float',
      title: 'Açık Cast ((float)$deger)',
      targetLabel: 'float',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `$f = (float)${lit};`,
      resultValue: String(phpFloat),
      resultType: 'float',
      status: isText && p.numericValue === null ? 'warning' : 'ok',
      statusLabel: isText && p.numericValue === null ? 'Sessiz Kısmi/Sıfır Dönüşüm' : 'Geçerli Float',
      explanation: '`(float)` baştaki ondalık kısmı okur; geçersiz metinlerde hata yerine `0.0` üretir.',
    });

    // Explicit -> (string)
    const phpStr = isNullish
      ? ''
      : p.kind === 'boolean'
        ? p.boolValue
          ? '1'
          : ''
        : p.stringValue;
    ops.push({
      id: 'php-str',
      title: 'Açık Cast ((string)$deger)',
      targetLabel: 'string',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `$s = (string)${lit};`,
      resultValue: `"${phpStr}"`,
      resultType: 'string',
      status: isNullish || (p.kind === 'boolean' && !p.boolValue) ? 'warning' : 'ok',
      statusLabel: isNullish || (p.kind === 'boolean' && !p.boolValue) ? 'Boş Metin ("") Üretir!' : 'Geçerli Metin',
      explanation: isNullish
        ? 'PHP’de `(string)null` sonucu `"null"` değil boş metin `""` olur!'
        : p.kind === 'boolean'
          ? 'PHP’de `(string)true` → `"1"`, `(string)false` → `""` (boş metin) üretir.'
          : 'Değer metne dönüştürüldü.',
    });

    // Explicit -> (bool)
    const phpBool = isNullish
      ? false
      : p.kind === 'empty-string' || p.kind === 'array'
        ? false
        : isText
          ? p.stringValue !== '' && p.stringValue !== '0'
          : (p.numericValue ?? 0) !== 0;
    const isZeroString = isText && p.stringValue === '0';
    ops.push({
      id: 'php-bool',
      title: 'Açık Cast ((bool)$deger)',
      targetLabel: 'bool',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `$b = (bool)${lit};`,
      resultValue: String(phpBool),
      resultType: 'bool',
      status: isZeroString || (isText && p.stringValue.toLowerCase() === 'false') ? 'warning' : 'ok',
      statusLabel: isZeroString ? 'PHP’ye Özel "0" Kuralı!' : 'Mantıksal Dönüşüm',
      explanation: isZeroString
        ? 'Python ve JavaScript’in aksine PHP’de `"0"` metni dahi `false` kabul edilir!'
        : isText && p.stringValue.toLowerCase() === 'false'
          ? 'Dikkat: `"False"` metni boş veya `"0"` olmadığı için PHP’de `true` olur!'
          : 'PHP’de `false, 0, 0.0, "", "0", [], null` değerleri `false`, diğerleri `true` döner.',
    });
  }

  // ==================== 8. SQL (PostgreSQL / ANSI) ====================
  else {
    // Implicit NULL propagation or strict typing
    if (isNullish) {
      ops.push({
        id: 'sql-implicit',
        title: 'SQL NULL Yayılımı (Üç Değerli Mantık)',
        targetLabel: 'NULL Propagation',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `SELECT NULL + 5 AS toplam, NULL = NULL AS esit_mi;`,
        resultValue: 'toplam: NULL · esit_mi: NULL',
        resultType: 'NULL (UNKNOWN)',
        status: 'warning',
        statusLabel: 'NULL Tüm İfadeyi Yutar',
        explanation: 'SQL’de `NULL` bilinmeyen değerdir; `NULL + 5` sonucu `5` değil `NULL`, `NULL = NULL` sonucu `TRUE` değil `NULL` döner!',
        diagnostic: 'Çözüm: Aritmetikte `COALESCE(kolon, 0)`, karşılaştırmada `IS NULL` kullanın.',
      });
    } else if (isText) {
      ops.push({
        id: 'sql-implicit',
        title: 'Örtük Metin + Sayı (PostgreSQL)',
        targetLabel: 'Hata Koruması',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `SELECT ${lit} + 5; -- PostgreSQL açık CAST ister`,
        resultValue: 'ERROR: operator does not exist: unknown + integer',
        resultType: 'SQL Hatası',
        status: 'error',
        statusLabel: 'Açık CAST Zorunlu',
        explanation: 'PostgreSQL metin ile sayıyı örtük toplamaz; açıkça `CAST(kolon AS NUMERIC) + 5` yazılmalıdır (metin birleştirme `||` iledir).',
      });
    } else if (p.kind === 'integer') {
      const n = p.numericValue ?? 0;
      const intDiv = Math.trunc(n / 2);
      ops.push({
        id: 'sql-implicit',
        title: 'SQL Tamsayı Bölmesi (n / 2)',
        targetLabel: 'INTEGER',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `SELECT ${lit} / 2 AS tam, ${lit}::NUMERIC / 2 AS gercek;`,
        resultValue: `tam: ${intDiv} · gercek: ${n / 2}`,
        resultType: 'INTEGER / NUMERIC',
        status: n % 2 !== 0 ? 'warning' : 'ok',
        statusLabel: n % 2 !== 0 ? 'Ondalık Kesilme Tuzağı' : 'Tam Bölünme',
        explanation: 'SQL’de iki `INTEGER` bölündüğünde ondalık kısım atılır; oran hesaplarında `::NUMERIC` cast’i eklenmelidir.',
      });
    } else {
      ops.push({
        id: 'sql-implicit',
        title: 'Örtük Sayısal Yükseltme (NUMERIC)',
        targetLabel: 'NUMERIC',
        castingKind: 'implicit',
        castingKindLabel: 'Örtük (Implicit)',
        code: `SELECT ${lit} + 5 AS sonuc;`,
        resultValue: p.kind === 'boolean' ? 'ERROR: boolean + integer' : String((p.numericValue ?? 0) + 5),
        resultType: p.kind === 'boolean' ? 'SQL Hatası' : 'NUMERIC',
        status: p.kind === 'boolean' ? 'error' : 'ok',
        statusLabel: p.kind === 'boolean' ? 'Tür Uyumsuzluğu' : 'Kesin Ondalık',
        explanation:
          p.kind === 'boolean'
            ? 'PostgreSQL `BOOLEAN` ile `INTEGER` toplamasına izin vermez.'
            : 'SQL ondalık sabitleri hassas `NUMERIC` olarak yükseltir.',
      });
    }

    // Explicit -> INTEGER (PostgreSQL CAST rounds vs TRUNC!)
    if (isNullish) {
      ops.push({
        id: 'sql-int',
        title: 'CAST(NULL AS INTEGER) & COALESCE',
        targetLabel: 'INTEGER',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `SELECT CAST(NULL AS INTEGER), COALESCE(NULL, 0);`,
        resultValue: 'CAST: NULL · COALESCE: 0',
        resultType: 'INTEGER',
        status: 'ok',
        statusLabel: 'NULL Korunur',
        explanation: '`CAST(NULL AS INTEGER)` hata vermez ve tür bilgisi taşıyan `NULL` döndürür; varsayılan değer için `COALESCE` sarılır.',
      });
    } else if (p.kind === 'float') {
      const rounded = Math.round(p.numericValue!);
      const trunc = Math.trunc(p.numericValue!);
      ops.push({
        id: 'sql-int',
        title: 'CAST(... AS INTEGER) vs TRUNC()',
        targetLabel: 'INTEGER',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `SELECT CAST(${lit} AS INTEGER) AS yuvarla,\n       TRUNC(${lit})::INTEGER AS kes;`,
        resultValue: `CAST: ${rounded} · TRUNC: ${trunc}`,
        resultType: 'INTEGER',
        status: rounded !== trunc ? 'warning' : 'ok',
        statusLabel: rounded !== trunc ? 'PostgreSQL Yuvarlar!' : 'Aynı Sonuç',
        explanation: `Önemli fark: C/Java/Python kesme yaparken PostgreSQL \`CAST(${lit} AS INTEGER)\` en yakın tamsayıya yuvarlar (\`${rounded}\`). Kesmek için \`TRUNC()\` kullanın.`,
      });
    } else if (isText) {
      ops.push({
        id: 'sql-int',
        title: 'CAST(metin AS INTEGER)',
        targetLabel: 'INTEGER',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `SELECT CAST(${lit} AS INTEGER);`,
        resultValue: strictInt ? String(parseInt(p.stringValue, 10)) : `ERROR: invalid input syntax for type integer: "${p.stringValue}"`,
        resultType: strictInt ? 'INTEGER' : 'SQL Hatası',
        status: strictInt ? 'ok' : 'error',
        statusLabel: strictInt ? 'Geçerli Cast' : 'Sorgu Hatası',
        explanation: strictInt
          ? 'Saf tamsayı metni doğrudan `INTEGER` türüne dönüştürüldü.'
          : 'SQL geçersiz veya ondalıklı metni `INTEGER` yaparken tüm sorguyu hata ile durdurur!',
        diagnostic: !strictInt
          ? 'Güvenli kalıp: `CASE WHEN col ~ \'^[+-]?[0-9]+$\' THEN col::INT ELSE NULL END` (SQL Server’da `TRY_CAST`).'
          : undefined,
      });
    } else {
      ops.push({
        id: 'sql-int',
        title: 'CAST(deger AS INTEGER)',
        targetLabel: 'INTEGER',
        castingKind: 'explicit',
        castingKindLabel: 'Açık (Explicit)',
        code: `SELECT CAST(${lit} AS INTEGER);`,
        resultValue: String(p.numericValue ?? 0),
        resultType: 'INTEGER',
        status: 'ok',
        statusLabel: 'Başarılı Cast',
        explanation: 'PostgreSQL `BOOLEAN` (`TRUE` → `1`, `FALSE` → `0`) ve tamsayıları açık `CAST` ile `INTEGER` yapar.',
      });
    }

    // Explicit -> NUMERIC
    ops.push({
      id: 'sql-numeric',
      title: 'CAST(deger AS NUMERIC)',
      targetLabel: 'NUMERIC',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `SELECT CAST(${lit} AS NUMERIC(10, 2));`,
      resultValue: isNullish
        ? 'NULL'
        : isText
          ? p.numericValue !== null
            ? p.numericValue.toFixed(2)
            : 'ERROR: invalid input syntax for type numeric'
          : p.kind === 'boolean'
            ? 'ERROR: cannot cast boolean to numeric'
            : Number(p.numericValue ?? 0).toFixed(2),
      resultType:
        (isText && p.numericValue === null) || p.kind === 'boolean' ? 'SQL Hatası' : 'NUMERIC(10,2)',
      status: (isText && p.numericValue === null) || p.kind === 'boolean' ? 'error' : 'ok',
      statusLabel:
        (isText && p.numericValue === null) || p.kind === 'boolean' ? 'Sorgu Hatası' : 'Finansal Hassasiyet',
      explanation: 'Parasal ve mühendislik oranlarında kayan nokta hatasını önlemek için `FLOAT` yerine `NUMERIC(p, s)` kullanılır.',
    });

    // Explicit -> TEXT
    ops.push({
      id: 'sql-text',
      title: 'CAST(deger AS TEXT)',
      targetLabel: 'TEXT',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `SELECT COALESCE(CAST(${lit} AS TEXT), 'Yok') AS metin;`,
      resultValue: isNullish ? "'Yok' (COALESCE olmadan NULL)" : `'${p.stringValue}'`,
      resultType: 'TEXT',
      status: isNullish ? 'warning' : 'ok',
      statusLabel: isNullish ? 'NULL Koruması Eklendi' : 'Temiz Metin',
      explanation: '`CAST(... AS TEXT)` tüm temel SQL türlerini metne çevirir; `NULL` için `COALESCE` ile okunaklı varsayılan atanır.',
    });

    // Explicit -> BOOLEAN
    const sqlBoolTrue = ['true', 't', '1', 'yes', 'y', 'on'];
    const sqlBoolFalse = ['false', 'f', '0', 'no', 'n', 'off'];
    const trimmedLower = p.stringValue.trim().toLowerCase();
    const isSqlValidBoolText = sqlBoolTrue.includes(trimmedLower) || sqlBoolFalse.includes(trimmedLower);
    ops.push({
      id: 'sql-bool',
      title: 'CAST(deger AS BOOLEAN)',
      targetLabel: 'BOOLEAN',
      castingKind: 'explicit',
      castingKindLabel: 'Açık (Explicit)',
      code: `SELECT CAST(${lit} AS BOOLEAN);`,
      resultValue: isNullish
        ? 'NULL'
        : p.kind === 'boolean'
          ? p.boolValue
            ? 'TRUE'
            : 'FALSE'
          : p.kind === 'integer'
            ? p.numericValue !== 0
              ? 'TRUE'
              : 'FALSE'
            : isText && isSqlValidBoolText
              ? sqlBoolTrue.includes(trimmedLower)
                ? 'TRUE'
                : 'FALSE'
              : `ERROR: invalid input syntax for type boolean`,
      resultType:
        isNullish || p.kind === 'boolean' || p.kind === 'integer' || (isText && isSqlValidBoolText)
          ? 'BOOLEAN'
          : 'SQL Hatası',
      status:
        isNullish || p.kind === 'boolean' || p.kind === 'integer' || (isText && isSqlValidBoolText)
          ? 'ok'
          : 'error',
      statusLabel:
        isNullish
          ? 'NULL Korunur'
          : p.kind === 'boolean' || p.kind === 'integer' || (isText && isSqlValidBoolText)
            ? 'Geçerli SQL Boolean'
            : 'Geçersiz Boolean Metni',
      explanation:
        "PostgreSQL yalnızca `'true'/'t'/'1'/'yes'` ve `'false'/'f'/'0'/'no'` değerlerini `BOOLEAN` olarak kabul eder; diğerlerinde hata verir.",
    });
  }

  return { parsed: p, operations: ops };
}

export function getCrossLanguageSummary(lang: LanguageId, rawInput: string): {
  langName: string;
  intResult: string;
  boolResult: string;
  worstStatus: OperationStatus;
} {
  const { operations } = simulateRawValueConversions(lang, rawInput);
  const intOp = operations[1] ?? operations[0];
  const boolOp = operations[operations.length - 1] ?? operations[0];
  const hasError = operations.some((o) => o.status === 'error');
  const hasWarning = operations.some((o) => o.status === 'warning');
  return {
    langName: LANGUAGES[lang].name,
    intResult: intOp.resultValue,
    boolResult: boolOp.resultValue,
    worstStatus: hasError ? 'error' : hasWarning ? 'warning' : 'ok',
  };
}
