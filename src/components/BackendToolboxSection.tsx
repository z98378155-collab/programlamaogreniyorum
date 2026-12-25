import React, { useEffect, useMemo, useState } from 'react';
import {
  Braces,
  Copy,
  GitBranch,
  Hash,
  KeyRound,
  Regex,
  Search,
  Server,
} from 'lucide-react';
import { toast } from 'sonner';

type ToolTab = 'jwt' | 'json' | 'regex' | 'crypto-http' | 'devops';

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMjAyNiIsIm5hbWUiOiJaZWhyYSBEZW1pciIsInJvbGUiOiJGdWxsU3RhY2tBcHBTZWMiLCJpc3MiOiJrb2RhdG9seWVzaS5hcGkiLCJpYXQiOjE3NzAwMDAwMDAsImV4cCI6MTg5MzQ1NjAwMH0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

const SAMPLE_JSON = `{
  "service": "PaymentGateway",
  "version": "2.4.0",
  "retries": 3,
  "features": ["idempotency", "outbox", "auditLog"],
  "database": {
    "engine": "PostgreSQL",
    "poolSize": 25
  }
}`;

const REGEX_PRESETS = [
  {
    label: 'Kurumsal E-posta',
    pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
    flags: 'g',
    sample: 'İletişim: zehra@kurumsal.io ve api-destek@fintech.com.tr (geçersiz: test@abc)',
  },
  {
    label: 'UUID v4',
    pattern: '[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}',
    flags: 'gi',
    sample: 'Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000 · Trace: geçersiz-id',
  },
  {
    label: 'ISO-8601 Tarih',
    pattern: '\\d{4}-\\d{2}-\\d{2}',
    flags: 'g',
    sample: 'Yayın: 2026-04-15, Yedekleme: 2026-12-05, Eski format: 05/12/2026',
  },
  {
    label: 'IPv4 Adresi',
    pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b',
    flags: 'g',
    sample: 'Allowlist: 10.0.14.22, 192.168.1.100 ve gateway 172.16.0.1',
  },
];

const HTTP_STATUS_CODES = [
  { code: 200, name: 'OK', group: '2xx', usage: 'Başarılı GET, PUT veya PATCH yanıtı.' },
  { code: 201, name: 'Created', group: '2xx', usage: 'POST ile yeni kaynak oluşturulduğunda Location başlığıyla döner.' },
  { code: 204, name: 'No Content', group: '2xx', usage: 'Başarılı DELETE veya gövdesiz güncelleme sonucu.' },
  { code: 304, name: 'Not Modified', group: '3xx', usage: 'ETag / Cache doğrulaması eşleştiğinde gövde aktarmadan önbellek kullanılır.' },
  { code: 400, name: 'Bad Request', group: '4xx', usage: 'Geçersiz JSON, eksik alan veya şema doğrulama hatası.' },
  { code: 401, name: 'Unauthorized', group: '4xx', usage: 'Kimlik doğrulama eksik veya JWT token süresi dolmuş/geçersiz.' },
  { code: 403, name: 'Forbidden', group: '4xx', usage: 'Kullanıcı oturum açmış ancak bu kaynağa rol/yetki izni yok (RBAC).' },
  { code: 404, name: 'Not Found', group: '4xx', usage: 'İstenen kayıt ID’si veya rota sunucuda bulunamadı.' },
  { code: 409, name: 'Conflict', group: '4xx', usage: 'Aynı e-posta/benzersiz anahtar çakışması veya Optimistic Lock uyuşmazlığı.' },
  { code: 422, name: 'Unprocessable Entity', group: '4xx', usage: 'JSON geçerli ancak iş kuralı doğrulaması başarısız (örn. yetersiz bakiye).' },
  { code: 429, name: 'Too Many Requests', group: '4xx', usage: 'API Rate Limit aşıldı; Retry-After başlığı ile birlikte dönülür.' },
  { code: 500, name: 'Internal Server Error', group: '5xx', usage: 'Sunucuda yakalanan beklenmeyen hata (GlobalExceptionHandler).' },
  { code: 502, name: 'Bad Gateway', group: '5xx', usage: 'Reverse proxy / Gateway üst akış servisinden geçersiz yanıt aldı.' },
  { code: 503, name: 'Service Unavailable', group: '5xx', usage: 'Servis geçici bakım altında veya aşırı yük nedeniyle yanıt veremiyor.' },
  { code: 504, name: 'Gateway Timeout', group: '5xx', usage: 'Üst akış servis veya veritabanı zaman aşımı içinde yanıt dönmedi.' },
];

function base64UrlDecode(str: string): string {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function base64UrlEncode(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function sortJsonDeep(val: unknown): unknown {
  if (Array.isArray(val)) return val.map(sortJsonDeep);
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(obj).sort()) {
      sorted[key] = sortJsonDeep(obj[key]);
    }
    return sorted;
  }
  return val;
}

export const BackendToolboxSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ToolTab>('jwt');

  // JWT state
  const [jwtInput, setJwtInput] = useState(SAMPLE_JWT);
  const [jwtSub, setJwtSub] = useState('usr_2026');
  const [jwtRole, setJwtRole] = useState('FullStackAppSec');

  // JSON state
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);

  // Regex state
  const [regexPattern, setRegexPattern] = useState(REGEX_PRESETS[0].pattern);
  const [regexFlags, setRegexFlags] = useState(REGEX_PRESETS[0].flags);
  const [regexSample, setRegexSample] = useState(REGEX_PRESETS[0].sample);

  // Base64 / Hash / HTTP state
  const [cryptoInput, setCryptoInput] = useState('KodAtolyesi-FullStack-AppSec-2026');
  const [base64Output, setBase64Output] = useState('');
  const [sha256Output, setSha256Output] = useState('');
  const [httpSearch, setHttpSearch] = useState('');

  // Git & Docker CLI Builder state
  const [gitBranchName, setGitBranchName] = useState('feature/auth-pkce');
  const [gitCommitMsg, setGitCommitMsg] = useState('feat: add PKCE token validation');
  const [gitRemoteUrl, setGitRemoteUrl] = useState('https://github.com/ekip/proje.git');
  const [gitTagVer, setGitTagVer] = useState('v1.2.0');
  const [gitFileTarget, setGitFileTarget] = useState('src/auth.ts');
  const [dkImageTag, setDkImageTag] = useState('kodatolyesi-api:1.0');
  const [dkContainerName, setDkContainerName] = useState('app-api');
  const [dkHostPort, setDkHostPort] = useState('3000');
  const [dkAppPort, setDkAppPort] = useState('3000');

  // Decode JWT safely
  const decodedJwt = useMemo(() => {
    const parts = jwtInput.trim().split('.');
    if (parts.length !== 3) {
      return { error: 'Geçerli bir JWT nokta ile ayrılmış 3 bölümden oluşmalıdır (Header.Payload.Signature).' };
    }
    try {
      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      const exp = typeof payload.exp === 'number' ? payload.exp * 1000 : null;
      const iat = typeof payload.iat === 'number' ? payload.iat * 1000 : null;
      const isExpired = exp !== null ? Date.now() > exp : false;
      return { header, payload, signature: parts[2], exp, iat, isExpired };
    } catch {
      return { error: 'JWT Base64URL veya JSON gövdesi çözümlenemedi.' };
    }
  }, [jwtInput]);

  // Validate JSON
  const jsonStatus = useMemo(() => {
    if (!jsonInput.trim()) return { valid: false, error: 'JSON alanı boş.' };
    try {
      const parsed = JSON.parse(jsonInput);
      const keys =
        parsed && typeof parsed === 'object' && !Array.isArray(parsed)
          ? Object.keys(parsed).length
          : Array.isArray(parsed)
            ? parsed.length
            : 1;
      return {
        valid: true,
        parsed,
        keys,
        bytes: new Blob([jsonInput]).size,
      };
    } catch (err) {
      return {
        valid: false,
        error: err instanceof Error ? err.message : 'Geçersiz JSON',
      };
    }
  }, [jsonInput]);

  // Evaluate Regex safely into React-rendered segments
  const regexEval = useMemo(() => {
    if (!regexPattern) {
      return { error: null, matches: [] as string[], segments: [{ text: regexSample, hit: false }] };
    }
    try {
      const safeFlags = regexFlags.includes('g') ? regexFlags : `${regexFlags}g`;
      const re = new RegExp(regexPattern, safeFlags);
      const matches: string[] = [];
      const segments: { text: string; hit: boolean }[] = [];
      let lastIndex = 0;
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(regexSample)) !== null && guard < 150) {
        guard++;
        if (m.index > lastIndex) {
          segments.push({ text: regexSample.slice(lastIndex, m.index), hit: false });
        }
        segments.push({ text: m[0], hit: true });
        matches.push(m[0]);
        lastIndex = m.index + m[0].length;
        if (m[0].length === 0) re.lastIndex++;
      }
      if (lastIndex < regexSample.length) {
        segments.push({ text: regexSample.slice(lastIndex), hit: false });
      }
      return { error: null, matches, segments };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Geçersiz Regex',
        matches: [] as string[],
        segments: [{ text: regexSample, hit: false }],
      };
    }
  }, [regexPattern, regexFlags, regexSample]);

  // Compute Base64 & WebCrypto SHA-256
  useEffect(() => {
    let active = true;
    try {
      const bytes = new TextEncoder().encode(cryptoInput);
      let bin = '';
      for (const b of bytes) bin += String.fromCharCode(b);
      setBase64Output(btoa(bin));
    } catch {
      setBase64Output('');
    }

    void (async () => {
      try {
        if (window.crypto?.subtle) {
          const data = new TextEncoder().encode(cryptoInput);
          const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
          const hex = Array.from(new Uint8Array(hashBuf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
          if (active) setSha256Output(hex);
        }
      } catch {
        if (active) setSha256Output('Tarayıcı Web Crypto API kullanılamadı');
      }
    })();

    return () => {
      active = false;
    };
  }, [cryptoInput]);

  const filteredHttp = useMemo(() => {
    const q = httpSearch.trim().toLowerCase();
    if (!q) return HTTP_STATUS_CODES;
    return HTTP_STATUS_CODES.filter(
      (item) =>
        String(item.code).includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.usage.toLowerCase().includes(q)
    );
  }, [httpSearch]);

  const generateDemoJwt = () => {
    const nowSec = Math.floor(Date.now() / 1000);
    const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = base64UrlEncode(
      JSON.stringify({
        sub: jwtSub.trim() || 'usr_2026',
        role: jwtRole.trim() || 'FullStackAppSec',
        iss: 'kodatolyesi.api',
        iat: nowSec,
        exp: nowSec + 3600,
      })
    );
    const demoSig = base64UrlEncode(`demo-sig-${nowSec}`);
    setJwtInput(`${header}.${payload}.${demoSig}`);
    toast.success('Yeni demo JWT üretildi');
  };

  const copyText = (val: string, label: string) => {
    void navigator.clipboard.writeText(val);
    toast.success(`${label} kopyalandı`);
  };

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6D7E1] pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#9D174D]">
              Full Stack ve Güvenlik Araç Kutusu · 100% Tarayıcı İçi
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
              JWT, JSON, Regex, SHA-256 & HTTP Durum Kodları
            </h2>
            <p className="text-sm text-[#5A4B5E] max-w-2xl">
              Full Stack ve AppSec geliştirmede en sık kullanılan JWT çözümleme, JSON doğrulama,
              SHA-256 özetleme (PKCE/Hash) ve HTTP durum kodu referans araçları tek ekranda.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#E6D7E1] shrink-0">
            {(
              [
                { id: 'jwt', label: 'JWT Çözücü', icon: KeyRound },
                { id: 'json', label: 'JSON Biçimlendirici', icon: Braces },
                { id: 'regex', label: 'Regex Test', icon: Regex },
                { id: 'crypto-http', label: 'Hash & HTTP Kodları', icon: Hash },
                { id: 'devops', label: 'Git & Docker CLI', icon: GitBranch },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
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
        </div>

        {/* 1. JWT Decoder */}
        {activeTab === 'jwt' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#1F1622]">Encoded JWT Token</h3>
                <button
                  type="button"
                  onClick={() => copyText(jwtInput, 'JWT Token')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#9D174D] hover:underline cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kopyala</span>
                </button>
              </div>
              <textarea
                value={jwtInput}
                onChange={(e) => setJwtInput(e.target.value)}
                rows={6}
                spellCheck={false}
                className="w-full p-3.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622] break-all focus:outline-none focus:border-[#9D174D]"
              />

              <div className="pt-3 border-t border-[#EFE5EC] space-y-2.5">
                <p className="text-xs font-semibold text-[#1F1622]">Hızlı Demo JWT Üret</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={jwtSub}
                    onChange={(e) => setJwtSub(e.target.value)}
                    placeholder="sub (Kullanıcı ID)"
                    className="h-9 px-3 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622]"
                  />
                  <input
                    type="text"
                    value={jwtRole}
                    onChange={(e) => setJwtRole(e.target.value)}
                    placeholder="role (Yetki)"
                    className="h-9 px-3 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622]"
                  />
                </div>
                <button
                  type="button"
                  onClick={generateDemoJwt}
                  className="px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-semibold hover:bg-[#831843] transition-colors cursor-pointer"
                >
                  Özel Claims ile JWT Üret
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#1F1622]">Çözümlenen Header & Payload</h3>
              {'error' in decodedJwt ? (
                <div className="p-4 rounded-lg bg-[#FFF1F2] border border-[#FECDD3] text-xs text-[#BE123C]">
                  {decodedJwt.error}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                      HEADER (Algoritma & Tip)
                    </span>
                    <pre className="p-3 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto">
                      {JSON.stringify(decodedJwt.header, null, 2)}
                    </pre>
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[11px] font-semibold text-[#9D174D]">
                      PAYLOAD (Claims)
                    </span>
                    <pre className="p-3 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs overflow-x-auto">
                      {JSON.stringify(decodedJwt.payload, null, 2)}
                    </pre>
                  </div>

                  <div className="p-3 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] text-xs space-y-1 tabular-nums">
                    {decodedJwt.iat && (
                      <p className="text-[#4A3B4F]">
                        Oluşturulma (iat):{' '}
                        <span className="font-mono">{new Date(decodedJwt.iat).toLocaleString('tr-TR')}</span>
                      </p>
                    )}
                    {decodedJwt.exp && (
                      <p className={decodedJwt.isExpired ? 'text-[#BE123C]' : 'text-[#047857]'}>
                        Geçerlilik (exp):{' '}
                        <span className="font-mono">{new Date(decodedJwt.exp).toLocaleString('tr-TR')}</span>{' '}
                        — {decodedJwt.isExpired ? 'Süresi Dolmuş' : 'Aktif'}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. JSON Formatter */}
        {activeTab === 'json' && (
          <div className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium tabular-nums">
                {jsonStatus.valid ? (
                  <span className="text-[#047857]">
                    Geçerli JSON · {jsonStatus.keys} üst anahtar · {jsonStatus.bytes} byte
                  </span>
                ) : (
                  <span className="text-[#BE123C]">Hata: {jsonStatus.error}</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (jsonStatus.valid) setJsonInput(JSON.stringify(jsonStatus.parsed, null, 2));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] cursor-pointer"
                >
                  Pretty Print (2 Boşluk)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (jsonStatus.valid) setJsonInput(JSON.stringify(jsonStatus.parsed));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#231926] hover:border-[#9D174D] cursor-pointer"
                >
                  Minify (Sıkıştır)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (jsonStatus.valid) {
                      setJsonInput(JSON.stringify(sortJsonDeep(jsonStatus.parsed), null, 2));
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#231926] hover:border-[#9D174D] cursor-pointer"
                >
                  Anahtarları Sırala
                </button>
                <button
                  type="button"
                  onClick={() => copyText(jsonInput, 'JSON')}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-xs font-medium text-[#231926] hover:border-[#9D174D] cursor-pointer"
                >
                  Kopyala
                </button>
              </div>
            </div>

            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              rows={13}
              spellCheck={false}
              className="w-full p-4 rounded-lg bg-[#1F1622] text-[#F4EDF2] font-mono text-xs leading-relaxed focus:outline-none"
            />
          </div>
        )}

        {/* 3. Regex Tester */}
        {activeTab === 'regex' && (
          <div className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {REGEX_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setRegexPattern(p.pattern);
                    setRegexFlags(p.flags);
                    setRegexSample(p.sample);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] hover:border-[#9D174D] text-xs font-medium text-[#231926] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={regexPattern}
                onChange={(e) => setRegexPattern(e.target.value)}
                placeholder="Regex deseni..."
                className="flex-1 h-10 px-3.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
              />
              <input
                type="text"
                value={regexFlags}
                onChange={(e) => setRegexFlags(e.target.value.replace(/[^gimsuy]/g, ''))}
                placeholder="Flags (gi)"
                className="sm:w-28 h-10 px-3 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622]"
              />
            </div>

            <textarea
              value={regexSample}
              onChange={(e) => setRegexSample(e.target.value)}
              rows={4}
              className="w-full p-3.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
            />

            {regexEval.error ? (
              <p className="text-xs text-[#BE123C] font-mono">Regex Hatası: {regexEval.error}</p>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1F1622] tabular-nums">
                  Eşleşme Önizleme ({regexEval.matches.length} eşleşme)
                </p>
                <div className="p-4 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] font-mono text-xs leading-relaxed break-words">
                  {regexEval.segments.map((seg, idx) =>
                    seg.hit ? (
                      <mark
                        key={idx}
                        className="px-1 py-0.5 rounded bg-[#FDF2F8] text-[#9D174D] border border-[#FBCFE8] font-semibold"
                      >
                        {seg.text}
                      </mark>
                    ) : (
                      <span key={idx} className="text-[#3A2D3E]">
                        {seg.text}
                      </span>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. Base64 / SHA-256 & HTTP Reference */}
        {activeTab === 'crypto-http' && (
          <div className="space-y-6">
            <div className="rounded-xl bg-white border border-[#E6D7E1] p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#1F1622]">
                UTF-8 Base64 & Gerçek SHA-256 Kriptografik Özet
              </h3>
              <input
                type="text"
                value={cryptoInput}
                onChange={(e) => setCryptoInput(e.target.value)}
                placeholder="Özetini veya Base64 çıktısını almak istediğin metni gir..."
                className="w-full h-10 px-3.5 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1F1622]">Base64 Çıktısı</span>
                    <button
                      type="button"
                      onClick={() => copyText(base64Output, 'Base64')}
                      className="text-[#9D174D] hover:underline cursor-pointer"
                    >
                      Kopyala
                    </button>
                  </div>
                  <p className="font-mono text-xs text-[#4A3B4F] break-all">{base64Output || '-'}</p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1F1622]">SHA-256 Digest (Hex)</span>
                    <button
                      type="button"
                      onClick={() => copyText(sha256Output, 'SHA-256')}
                      className="text-[#9D174D] hover:underline cursor-pointer"
                    >
                      Kopyala
                    </button>
                  </div>
                  <p className="font-mono text-xs text-[#4A3B4F] break-all">{sha256Output || '-'}</p>
                </div>
              </div>
            </div>

            {/* HTTP Status Codes Reference */}
            <div className="rounded-xl bg-white border border-[#E6D7E1] overflow-hidden">
              <div className="p-4 border-b border-[#EFE5EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1622]">
                  <Server className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Kurumsal HTTP Durum Kodları Rehberi</span>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search
                    className="w-3.5 h-3.5 text-[#6B5A70] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={httpSearch}
                    onChange={(e) => setHttpSearch(e.target.value)}
                    placeholder="401, Conflict, Rate Limit ara..."
                    className="w-full h-9 pl-9 pr-3 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] text-xs text-[#1F1622] focus:outline-none focus:border-[#9D174D]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF7F9] border-b border-[#EFE5EC] text-[11px] font-mono text-[#6B5A70]">
                      <th className="px-4 py-2.5">Kod</th>
                      <th className="px-4 py-2.5">Durum</th>
                      <th className="px-4 py-2.5">Backend Kullanım Kuralı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE5EC] text-xs">
                    {filteredHttp.map((item) => (
                      <tr key={item.code} className="hover:bg-[#FAF7F9]">
                        <td className="px-4 py-2.5 font-mono font-semibold text-[#9D174D] tabular-nums">
                          {item.code}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-[#1F1622] whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="px-4 py-2.5 text-[#4A3B4F]">{item.usage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 5. GIT & DOCKER CLI BUILDER */}
        {activeTab === 'devops' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Interactive Git Builder */}
              <div className="rounded-xl bg-white border border-[#E6D7E1] p-6 space-y-4">
                <div className="space-y-1 border-b border-[#EFE5EC] pb-3">
                  <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                    Etkileşimli Git Komut Oluşturucu
                  </h3>
                  <p className="text-xs text-[#5A4B5E]">
                    Dal adı, commit mesajı, uzak depo ve sürüm etiketini gir; kullanıma hazır Git komutlarını tek tıkla kopyala.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Dal Adı (Branch)</span>
                    <input
                      type="text"
                      value={gitBranchName}
                      onChange={(e) => setGitBranchName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Sürüm Etiketi (Tag)</span>
                    <input
                      type="text"
                      value={gitTagVer}
                      onChange={(e) => setGitTagVer(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-medium text-[#2D2231]">Commit Mesajı</span>
                    <input
                      type="text"
                      value={gitCommitMsg}
                      onChange={(e) => setGitCommitMsg(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Uzak Depo URL</span>
                    <input
                      type="text"
                      value={gitRemoteUrl}
                      onChange={(e) => setGitRemoteUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Hedef Dosya (blame/checkout)</span>
                    <input
                      type="text"
                      value={gitFileTarget}
                      onChange={(e) => setGitFileTarget(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                </div>

                <div className="space-y-2 pt-1">
                  {[
                    {
                      label: 'Yeni Dal Aç & Geçiş Yap',
                      cmd: `git checkout -b ${gitBranchName || 'feature/yeni'}`,
                    },
                    {
                      label: 'Değişiklikleri Ekle & Commit',
                      cmd: `git add . && git commit -m "${gitCommitMsg || 'update'}"`,
                    },
                    {
                      label: 'Uzak Depo Bağla & Gönder',
                      cmd: `git remote add origin ${gitRemoteUrl || '<URL>'} && git push -u origin ${gitBranchName || 'main'}`,
                    },
                    {
                      label: 'Satır Geçmişi (Blame) & Arama',
                      cmd: `git blame ${gitFileTarget || 'app.ts'} && git grep -i -n "token"`,
                    },
                    {
                      label: 'Geçici Sakla (Stash) & Geri Al',
                      cmd: `git stash push -m "${gitCommitMsg || 'wip'}" && git stash pop`,
                    },
                    {
                      label: 'Etiketle (Tag) & .git Olmadan Arşivle',
                      cmd: `git tag -m "Release ${gitTagVer}" ${gitTagVer || 'v1.0'} && git archive --output yedek-${gitTagVer || 'v1.0'}.zip main`,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="p-2.5 rounded-lg bg-[#1F1622] text-[#F2ECF0] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] text-[#C4B8CA]">{row.label}</span>
                        <code className="block font-mono text-xs truncate">{row.cmd}</code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(row.cmd, row.label)}
                        className="px-2.5 py-1 rounded bg-[#2D2231] hover:bg-[#9D174D] text-[11px] font-medium shrink-0 cursor-pointer transition-colors"
                      >
                        Kopyala
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Docker Builder */}
              <div className="rounded-xl bg-white border border-[#E6D7E1] p-6 space-y-4">
                <div className="space-y-1 border-b border-[#EFE5EC] pb-3">
                  <h3 className="font-display text-lg font-semibold text-[#1F1622]">
                    Etkileşimli Docker & Trivy Komut Oluşturucu
                  </h3>
                  <p className="text-xs text-[#5A4B5E]">
                    İmaj etiketi, konteyner adı ve port eşleştirmesini belirle; yaşam döngüsü ve güvenlik taraması komutlarını al.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">İmaj Etiketi (Tag)</span>
                    <input
                      type="text"
                      value={dkImageTag}
                      onChange={(e) => setDkImageTag(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Konteyner Adı</span>
                    <input
                      type="text"
                      value={dkContainerName}
                      onChange={(e) => setDkContainerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Host Port</span>
                    <input
                      type="text"
                      value={dkHostPort}
                      onChange={(e) => setDkHostPort(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-[#2D2231]">Konteyner Port</span>
                    <input
                      type="text"
                      value={dkAppPort}
                      onChange={(e) => setDkAppPort(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1] font-mono text-[#1F1622]"
                    />
                  </label>
                </div>

                <div className="space-y-2 pt-1">
                  {[
                    {
                      label: 'İmaj Derle (Build)',
                      cmd: `docker build -t ${dkImageTag || 'app:1.0'} .`,
                    },
                    {
                      label: 'Arka Planda Çalıştır (-d -p --name)',
                      cmd: `docker run -d --name ${dkContainerName || 'app'} -p ${dkHostPort || '3000'}:${dkAppPort || '3000'} ${dkImageTag || 'app:1.0'}`,
                    },
                    {
                      label: 'Tek Seferlik Etkileşimli (--rm -it)',
                      cmd: `docker run --rm -it --name ${dkContainerName || 'app'}-sh ${dkImageTag || 'app:1.0'} sh`,
                    },
                    {
                      label: 'Çalışan Konteyner İçine Bağlan',
                      cmd: `docker exec -it ${dkContainerName || 'app'} sh`,
                    },
                    {
                      label: 'İzleme (Logs, Stats & Inspect)',
                      cmd: `docker logs -f ${dkContainerName || 'app'} | docker stats --no-stream | docker inspect ${dkContainerName || 'app'}`,
                    },
                    {
                      label: 'Trivy Zafiyet Taraması & Temizlik',
                      cmd: `trivy image --severity HIGH,CRITICAL ${dkImageTag || 'app:1.0'} && docker system prune`,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="p-2.5 rounded-lg bg-[#1F1622] text-[#F2ECF0] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] text-[#C4B8CA]">{row.label}</span>
                        <code className="block font-mono text-xs truncate">{row.cmd}</code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(row.cmd, row.label)}
                        className="px-2.5 py-1 rounded bg-[#2D2231] hover:bg-[#9D174D] text-[11px] font-medium shrink-0 cursor-pointer transition-colors"
                      >
                        Kopyala
                      </button>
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
