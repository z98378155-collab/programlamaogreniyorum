import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  FULLSTACK_TRACKS,
  REST_GRAPHQL_SCENARIOS,
  type FullStackTrackId,
} from '../data/fullStackCurriculum';

export type FullStackSubTab = 'curriculum' | 'rest-graphql' | 'pkce' | 'docker-lab';

const CodeSnippet: React.FC<{ code: string; language: string; title: string }> = ({
  code,
  language,
  title,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(`${title} panoya kopyalandı`);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Kopyalama izni reddedildi');
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-[#2D2537] bg-[#1F1622]">
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-[#2D2537] text-[11px] text-[#C4B8CA]">
        <span className="font-mono truncate">
          {title} · {language}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex items-center gap-1.5 text-[#F2ECF0] hover:text-[#F472B6] transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs leading-relaxed font-mono text-[#F2ECF0]">
        <code>{code}</code>
      </pre>
    </div>
  );
};

interface FullStackAcademySectionProps {
  completedMilestones: string[];
  onToggleMilestone: (id: string) => void;
  requestedTrackId?: FullStackTrackId | null;
  requestedTab?: FullStackSubTab | null;
  onOpenKnowledgeEntry?: (entryId: string) => void;
}

const TRACK_KB_MAP: Record<FullStackTrackId, string> = {
  react: 'kb_fullstack_reactjs_mastery',
  nextjs: 'kb_fullstack_nextjs_app_router',
  typescript: 'kb_fullstack_typescript_strict',
  'node-express': 'kb_fullstack_nodejs_express_api',
  'rest-graphql': 'kb_fullstack_graphql_api_design',
  'jwt-oauth': 'kb_auth_jwt_oauth_security',
  docker: 'kb_docker_kubernetes_cicd',
};

const DOCKER_VIDEOS = [
  {
    id: 'kb_poyraz_avsever_15dk_docker',
    title: '15 Dakikada Docker: Her Yazılımcının Bilmesi Gereken Araç',
    channel: 'Poyraz Avsever',
    url: 'https://www.youtube.com/watch?v=F7lB45tiB1c&t=39s',
    refTime: '00:39',
    summary:
      'Restoran mutfağı analojisi, VM vs Docker farkı, 5 temel kavram ve Next.js + pnpm projesinin multi-stage build ile Dockerize edilmesi.',
  },
  {
    id: 'kb_omer_bektas_docker_kullanimi',
    title: 'Docker Kullanımı | Docker Nedir ? | Docker Geliştirme Ortamı',
    channel: 'Ömer Bektaş',
    url: 'https://www.youtube.com/watch?v=dMJXptcnJoY&t=18s',
    refTime: '00:18',
    summary:
      'Konteynerizasyon mantığı, "benim bilgisayarımda çalışıyordu" probleminin çözümü ve Node.js geliştirme ortamı kurulumu.',
  },
];

interface PkceStep {
  number: string;
  title: string;
  actor: string;
  detail: string;
  securityPoint: string;
}

const PKCE_STEPS: PkceStep[] = [
  {
    number: '01',
    title: 'code_verifier ve code_challenge Üretimi',
    actor: 'Tarayıcı / SPA',
    detail:
      'İstemci kriptografik olarak rastgele bir code_verifier üretir, SHA-256 özetini alıp Base64URL ile code_challenge oluşturur ve CSRF koruması için rastgele bir state ekler.',
    securityPoint: 'code_verifier tarayıcı belleğinde/sessionStorage’da kalır, ağa henüz çıkmaz.',
  },
  {
    number: '02',
    title: 'Yetkilendirme İsteği (/authorize)',
    actor: 'İstemci → Auth Sunucusu',
    detail:
      'Kullanıcı Auth sunucusuna yönlendirilir. URL’de client_id, exact-match redirect_uri, scope=openid profile, state, code_challenge ve code_challenge_method=S256 bulunur.',
    securityPoint: 'code_challenge yalnızca tek yönlü özettir; saldırgan bundan verifier’ı geri çözemez.',
  },
  {
    number: '03',
    title: 'Kullanıcı Girişi ve İzin Onayı',
    actor: 'Kullanıcı ↔ Auth Sunucusu',
    detail:
      'Kullanıcı doğrudan güvenilen kimlik sağlayıcısında (Google/GitHub/Keycloak) parolasını ve MFA kodunu girer; istemci uygulama kullanıcının parolasını hiç görmez.',
    securityPoint: 'Auth sunucusu code_challenge değerini geçici olarak üretilen koda bağlar.',
  },
  {
    number: '04',
    title: 'Authorization Code Geri Dönüşü',
    actor: 'Auth Sunucusu → Callback URL',
    detail:
      'Auth sunucusu kullanıcıyı kayıtlı redirect_uri adresine ?code=AUTH_CODE&state=STATE ile yönlendirir. İstemci önce gelen state değerinin gönderdiğiyle birebir aynı olduğunu doğrular.',
    securityPoint: 'state eşleşmezse CSRF / Login Fixation şüphesiyle işlem anında iptal edilir.',
  },
  {
    number: '05',
    title: 'Güvenli Token Değişimi (POST /token)',
    actor: 'Backend / İstemci → Auth Sunucusu',
    detail:
      'Yetkilendirme kodu ile birlikte orijinal code_verifier POST gövdesiyle gönderilir. Sunucu SHA-256(code_verifier) === code_challenge kontrolünü yapar.',
    securityPoint: 'Kod yolda çalınsa bile code_verifier olmadan token üretilemez.',
  },
  {
    number: '06',
    title: 'Access, ID ve Refresh Token Teslimi',
    actor: 'Auth Sunucusu → Uygulama',
    detail:
      'Sunucu kısa ömürlü Access Token (15 dk), OIDC id_token ve döngüsel Refresh Token döner. Tarayıcı oturumunda token’lar HttpOnly; Secure; SameSite=Lax çereziyle korunur.',
    securityPoint: 'Refresh token her kullanımda yenilenir; eski token tekrar denenirse tüm aile iptal edilir.',
  },
];

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export const FullStackAcademySection: React.FC<FullStackAcademySectionProps> = ({
  completedMilestones,
  onToggleMilestone,
  requestedTrackId = null,
  requestedTab = null,
  onOpenKnowledgeEntry,
}) => {
  const [activeTab, setActiveTab] = useState<FullStackSubTab>(requestedTab ?? 'curriculum');
  const [activeTrackId, setActiveTrackId] = useState<FullStackTrackId>(requestedTrackId ?? 'react');
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // REST vs GraphQL comparator state
  const [scenarioId, setScenarioId] = useState(REST_GRAPHQL_SCENARIOS[0].id);

  // PKCE interactive stepper state
  const [pkceStep, setPkceStep] = useState(0);
  const [pkceVerifier, setPkceVerifier] = useState('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk');
  const [pkceChallenge, setPkceChallenge] = useState('E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
  const [pkceState, setPkceState] = useState('st_9f3c2a1b8e4d');
  const [pkceBusy, setPkceBusy] = useState(false);

  // Docker Hardening Lab state
  const [dkStack, setDkStack] = useState<'nextjs' | 'express'>('nextjs');
  const [dkMultiStage, setDkMultiStage] = useState(true);
  const [dkNonRoot, setDkNonRoot] = useState(true);
  const [dkPinTag, setDkPinTag] = useState(true);
  const [dkHealthcheck, setDkHealthcheck] = useState(true);
  const [dkNoSecretsEnv, setDkNoSecretsEnv] = useState(true);
  const [dkCopied, setDkCopied] = useState(false);

  // Sync external navigation requests cleanly
  React.useEffect(() => {
    if (requestedTrackId) {
      setActiveTrackId(requestedTrackId);
      setActiveLessonIdx(0);
      setActiveTab(requestedTab ?? 'curriculum');
    } else if (requestedTab) {
      setActiveTab(requestedTab);
    }
  }, [requestedTrackId, requestedTab]);

  const activeTrack = useMemo(
    () => FULLSTACK_TRACKS.find((t) => t.id === activeTrackId) ?? FULLSTACK_TRACKS[0],
    [activeTrackId]
  );

  const activeLesson = activeTrack.lessons[activeLessonIdx] ?? activeTrack.lessons[0];

  const totalChecklistCount = useMemo(
    () => FULLSTACK_TRACKS.reduce((acc, t) => acc + t.lessons.length, 0),
    []
  );
  const completedChecklistCount = useMemo(
    () =>
      FULLSTACK_TRACKS.reduce(
        (acc, t) =>
          acc + t.lessons.filter((l) => completedMilestones.includes(l.checklistId)).length,
        0
      ),
    [completedMilestones]
  );

  const activeScenario = useMemo(
    () => REST_GRAPHQL_SCENARIOS.find((s) => s.id === scenarioId) ?? REST_GRAPHQL_SCENARIOS[0],
    [scenarioId]
  );

  const handleSelectTrack = (trackId: FullStackTrackId) => {
    setActiveTrackId(trackId);
    setActiveLessonIdx(0);
  };

  const handleGeneratePkce = async () => {
    setPkceBusy(true);
    try {
      const verifierBytes = crypto.getRandomValues(new Uint8Array(32));
      const verifier = bytesToBase64Url(verifierBytes);
      const stateBytes = crypto.getRandomValues(new Uint8Array(12));
      const stateVal = `st_${bytesToBase64Url(stateBytes)}`;
      const digest = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(verifier)
      );
      const challenge = bytesToBase64Url(new Uint8Array(digest));
      setPkceVerifier(verifier);
      setPkceChallenge(challenge);
      setPkceState(stateVal);
      setPkceStep(0);
      toast.success('Yeni SHA-256 PKCE çifti tarayıcıda üretildi');
    } catch {
      toast.error('Web Crypto API bu ortamda kullanılamadı');
    } finally {
      setPkceBusy(false);
    }
  };

  const dockerfileResult = useMemo(() => {
    const baseImage = dkPinTag ? 'node:22-alpine' : 'node:latest';
    const copySecretLine = dkNoSecretsEnv
      ? '# Gizli anahtarlar ENV yerine çalışma zamanında Vault / Secret enjeksiyonuyla verilir'
      : 'ENV JWT_SECRET=super-secret-hardcoded-key-123';
    const userLine = dkNonRoot
      ? 'USER node'
      : '# UYARI: Varsayılan root kullanıcısı aktif!';
    const healthLine = dkHealthcheck
      ? 'HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \\\n  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1'
      : '# HEALTHCHECK tanımlı değil';

    let code = '';
    if (dkStack === 'nextjs') {
      if (dkMultiStage) {
        code = `FROM ${baseImage} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM ${baseImage} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM ${baseImage} AS runner
WORKDIR /app
ENV NODE_ENV=production
${copySecretLine}
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
${userLine}
EXPOSE 3000
${healthLine}
CMD ["node", "server.js"]`;
      } else {
        code = `FROM ${baseImage}
WORKDIR /app
${copySecretLine}
COPY . .
RUN npm install && npm run build
${userLine}
EXPOSE 3000
${healthLine}
CMD ["npm", "start"]`;
      }
    } else if (dkMultiStage) {
      code = `FROM ${baseImage} AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM ${baseImage} AS runner
WORKDIR /app
ENV NODE_ENV=production
${copySecretLine}
COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
${userLine}
EXPOSE 3000
${healthLine}
CMD ["node", "dist/server.js"]`;
    } else {
      code = `FROM ${baseImage}
WORKDIR /app
${copySecretLine}
COPY . .
RUN npm install && npm run build
${userLine}
EXPOSE 3000
${healthLine}
CMD ["node", "dist/server.js"]`;
    }

    const checks: { ok: boolean; label: string; detail: string }[] = [
      {
        ok: dkMultiStage,
        label: 'Multi-stage Build',
        detail: dkMultiStage
          ? 'Derleme araçları ve devDependencies üretim imajından çıkarıldı.'
          : 'Kaynak kod ve derleyici imajda kalıyor; boyut ve saldırı yüzeyi büyük.',
      },
      {
        ok: dkNonRoot,
        label: 'Non-root Kullanıcı (USER node)',
        detail: dkNonRoot
          ? 'Uygulama kısıtlı yetkiyle çalışıyor; container escape riski azalıyor.'
          : 'Root olarak çalışmak uygulama açığında tam konteyner yetkisi verir.',
      },
      {
        ok: dkPinTag,
        label: 'Sabit İmaj Sürümü (node:22-alpine)',
        detail: dkPinTag
          ? 'Tekrarlanabilir build ve daha küçük Alpine yüzeyi sağlandı.'
          : 'latest etiketi beklenmedik kırılmalara ve tedarik zinciri riskine açıktır.',
      },
      {
        ok: dkNoSecretsEnv,
        label: 'Hardcoded Secret Yok',
        detail: dkNoSecretsEnv
          ? 'Gizli anahtarlar imaj katmanına yazılmıyor.'
          : 'ENV içine yazılan JWT_SECRET docker history ile herkesçe okunabilir!',
      },
      {
        ok: dkHealthcheck,
        label: 'Healthcheck Aktif',
        detail: dkHealthcheck
          ? 'Compose ve orkestratör servisin gerçekten hazır olduğunu doğrulayabilir.'
          : 'Konteyner çökmeden kilitlenirse trafik kesilebilir.',
      },
    ];

    const passed = checks.filter((c) => c.ok).length;
    return { code, checks, passed, total: checks.length };
  }, [dkStack, dkMultiStage, dkNonRoot, dkPinTag, dkHealthcheck, dkNoSecretsEnv]);

  const handleCopyDockerfile = async () => {
    try {
      await navigator.clipboard.writeText(dockerfileResult.code);
      setDkCopied(true);
      toast.success('Dockerfile panoya kopyalandı');
      window.setTimeout(() => setDkCopied(false), 1600);
    } catch {
      toast.error('Kopyalama desteklenmedi');
    }
  };

  return (
    <section className="py-10 lg:py-14 engineering-grid-bg min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#EFE7EC] pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              Full Stack Geliştirme ve Uygulama Güvenliği
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#1F1622] [text-wrap:balance]">
              7 Çekirdek Teknoloji Akademisi
            </h1>
            <p className="text-sm text-[#5E5262] leading-relaxed">
              React.js, Next.js, TypeScript, Node.js/Express, REST/GraphQL, JWT/OAuth ve Docker
              konularını siber güvenlik perspektifiyle adım adım öğren ve etkileşimli araçlarda dene.
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0 tabular-nums">
            <p className="text-xs text-[#6E6073]">Modül İlerlemen</p>
            <p className="font-mono text-xl font-semibold text-[#9D174D]">
              {completedChecklistCount}/{totalChecklistCount}
            </p>
            <p className="text-[11px] text-[#6E6073]">Buluta otomatik eşitlenir</p>
          </div>
        </div>

        {/* Workspace Mode Tabs (Functional Buttons) */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#EFE7EC] w-fit">
          {(
            [
              { id: 'curriculum', label: '7 Teknoloji Müfredatı' },
              { id: 'rest-graphql', label: 'REST ve GraphQL Karşılaştırıcı' },
              { id: 'pkce', label: 'OAuth 2.0 + PKCE Akışı' },
              { id: 'docker-lab', label: 'Docker Sertleştirme Atölyesi' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#9D174D] text-white font-semibold'
                  : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: 7-TRACK CURRICULUM */}
        {activeTab === 'curriculum' && (
          <div className="space-y-6">
            {/* 7 Track Selector Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {FULLSTACK_TRACKS.map((track) => {
                const isSelected = track.id === activeTrackId;
                const doneCount = track.lessons.filter((l) =>
                  completedMilestones.includes(l.checklistId)
                ).length;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(track.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                      isSelected
                        ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337]'
                        : 'bg-white border-[#EFE7EC] text-[#1F1622] hover:border-[#D4B8C7]'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#6E6073] tabular-nums">
                      {track.order} · {doneCount}/{track.lessons.length}
                    </span>
                    <span className="text-xs font-semibold truncate">{track.shortName}</span>
                    <span className="text-[11px] text-[#6E6073] truncate">{track.layer}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Track Overview + Split Lesson Workspace */}
            <div className="rounded-xl bg-white border border-[#EFE7EC] p-6 space-y-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#EFE7EC] pb-5">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs text-[#6E6073]">
                    {activeTrack.order}. {activeTrack.layer} · Ön koşul: {activeTrack.prerequisites}
                  </p>
                  <h2 className="font-display text-2xl font-medium text-[#1F1622]">
                    {activeTrack.name}
                  </h2>
                  <p className="text-sm text-[#5E5262] leading-relaxed">{activeTrack.overview}</p>
                </div>

                {onOpenKnowledgeEntry && (
                  <button
                    type="button"
                    onClick={() => onOpenKnowledgeEntry(TRACK_KB_MAP[activeTrack.id])}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FCF9FB] border border-[#EFE7EC] text-xs font-medium text-[#881337] hover:border-[#9D174D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Bilgi Bankası Notunu Aç</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Learning Goals Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs text-[#45384B]">
                {activeTrack.keyGoals.map((goal) => (
                  <div key={goal} className="flex items-start gap-2">
                    <Check
                      className="w-3.5 h-3.5 text-[#9D174D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </div>
                ))}
              </div>

              {/* Lesson Picker Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-t border-[#EFE7EC] pt-5">
                {activeTrack.lessons.map((lesson, idx) => {
                  const done = completedMilestones.includes(lesson.checklistId);
                  const selected = idx === activeLessonIdx;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setActiveLessonIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337] font-semibold'
                          : 'bg-[#FCF9FB] border-[#EFE7EC] text-[#5E5262] hover:text-[#1F1622]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-[#8C7A92]" aria-hidden="true" />
                      )}
                      <span>
                        Ders {idx + 1} · {lesson.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Lesson Content */}
              <div className="space-y-6 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-medium text-[#1F1622]">
                      {activeLesson.title}
                    </h3>
                    <p className="text-sm text-[#5E5262]">{activeLesson.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleMilestone(activeLesson.checklistId)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      completedMilestones.includes(activeLesson.checklistId)
                        ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                        : 'bg-[#FCF9FB] border-[#EFE7EC] text-[#1F1622] hover:border-[#9D174D]'
                    }`}
                  >
                    {completedMilestones.includes(activeLesson.checklistId) ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-[#8C7A92]" aria-hidden="true" />
                    )}
                    <span>
                      {completedMilestones.includes(activeLesson.checklistId)
                        ? 'Tamamlandı'
                        : 'Tamamlandı İşaretle'}
                    </span>
                  </button>
                </div>

                {/* Explanations */}
                <div className="space-y-3 max-w-[75ch]">
                  {activeLesson.explanation.map((para, i) => (
                    <p key={i} className="text-sm text-[#3B2E40] leading-[1.72]">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Code Example */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#6E6073]">{activeLesson.codeTitle}</p>
                  <CodeSnippet
                    code={activeLesson.code}
                    language={activeLesson.codeLang}
                    title={activeLesson.codeTitle}
                  />
                </div>

                {/* Common Mistakes (Wrong vs Right) */}
                {activeLesson.mistakes.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-[#1F1622]">
                      Sık Yapılan Hatalar ve Doğru Yaklaşım
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeLesson.mistakes.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-2 text-xs"
                        >
                          <p className="font-mono text-[#9F1239]">Yanlış: {m.wrong}</p>
                          <p className="font-mono text-[#065F46]">Doğru: {m.right}</p>
                          <p className="text-[#5E5262] leading-relaxed">{m.why}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Security Callout (Clean All-Around Border, Zero Thick Left Bar) */}
                <div className="p-4 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] flex items-start gap-3">
                  <ShieldCheck
                    className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-[#881337]">Siber Güvenlik (AppSec) Notu</p>
                    <p className="text-[#45384B] leading-relaxed">{activeLesson.securityNote}</p>
                  </div>
                </div>

                {/* Featured Verified Docker Videos inside Docker Track */}
                {activeTrack.id === 'docker' && (
                  <div className="pt-4 border-t border-[#EFE7EC] space-y-3">
                    <h4 className="text-sm font-medium text-[#1F1622]">
                      Eklediğin Docker Video Rehberleri
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {DOCKER_VIDEOS.map((vid) => (
                        <div
                          key={vid.id}
                          className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-1.5">
                            <p className="text-xs text-[#6E6073]">
                              {vid.channel} · Başlangıç {vid.refTime}
                            </p>
                            <p className="text-sm font-medium text-[#1F1622] leading-snug">
                              {vid.title}
                            </p>
                            <p className="text-xs text-[#5E5262] leading-relaxed">{vid.summary}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                            <a
                              href={vid.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-medium text-[#9D174D] hover:underline"
                            >
                              <Play className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>YouTube’da Aç</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                            {onOpenKnowledgeEntry && (
                              <button
                                type="button"
                                onClick={() => onOpenKnowledgeEntry(vid.id)}
                                className="text-[#5E5262] hover:text-[#881337] font-medium cursor-pointer"
                              >
                                Bölüm Notunu Gör
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Knowledge Check (Per Track Quiz) */}
                <div className="pt-5 border-t border-[#EFE7EC] space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-lg font-medium text-[#1F1622]">
                      Hızlı Pekiştirme Soruları ({activeTrack.shortName})
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeTrack.quiz.map((q, qi) => {
                      const chosen = quizAnswers[q.id];
                      const answered = chosen !== undefined;
                      const isCorrect = chosen === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-3"
                        >
                          <p className="text-xs font-medium text-[#1F1622] leading-relaxed">
                            {qi + 1}. {q.question}
                          </p>
                          <div className="space-y-1.5">
                            {q.options.map((opt, oi) => {
                              const picked = chosen === oi;
                              const rightOpt = answered && oi === q.correctIndex;
                              const wrongPick = picked && !isCorrect;
                              return (
                                <button
                                  key={oi}
                                  type="button"
                                  onClick={() =>
                                    setQuizAnswers((prev) => ({ ...prev, [q.id]: oi }))
                                  }
                                  className={`w-full px-3 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                                    rightOpt
                                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] font-medium'
                                      : wrongPick
                                      ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
                                      : picked
                                      ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337]'
                                      : 'bg-white border-[#EFE7EC] text-[#3B2E40] hover:border-[#D4B8C7]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <p className="text-[11px] leading-relaxed text-[#5E5262]">
                              <strong className={isCorrect ? 'text-[#065F46]' : 'text-[#9F1239]'}>
                                {isCorrect ? 'Doğru: ' : 'Açıklama: '}
                              </strong>
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REST VS GRAPHQL COMPARATOR */}
        {activeTab === 'rest-graphql' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {REST_GRAPHQL_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className={`px-3.5 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                    scenarioId === sc.id
                      ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337] font-semibold'
                      : 'bg-white border-[#EFE7EC] text-[#5E5262] hover:text-[#1F1622]'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#EFE7EC] space-y-2">
              <h2 className="font-display text-xl font-medium text-[#1F1622]">
                {activeScenario.label}
              </h2>
              <p className="text-sm text-[#5E5262]">{activeScenario.summary}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {/* REST Column */}
              <div className="p-6 rounded-xl bg-white border border-[#EFE7EC] space-y-4 flex flex-col">
                <div className="flex items-center justify-between border-b border-[#EFE7EC] pb-3">
                  <h3 className="font-display text-lg font-medium text-[#1F1622]">
                    REST Yaklaşımı
                  </h3>
                  <span className="font-mono text-xs text-[#6E6073] tabular-nums">
                    {activeScenario.restRequests.length} istek ·{' '}
                    {activeScenario.restRequests.reduce((a, r) => a + r.payloadBytes, 0)} B
                  </span>
                </div>

                <div className="space-y-4 flex-1">
                  {activeScenario.restRequests.map((req, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-[#881337] font-semibold">
                          {req.method} {req.path}
                        </span>
                        <span className="text-[#065F46]">{req.status}</span>
                      </div>
                      <CodeSnippet
                        code={req.response}
                        language="json"
                        title={`REST Yanıt ${idx + 1}`}
                      />
                      <p className="text-[11px] text-[#6E6073]">{req.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* GraphQL Column */}
              <div className="p-6 rounded-xl bg-white border border-[#EFE7EC] space-y-4 flex flex-col">
                <div className="flex items-center justify-between border-b border-[#EFE7EC] pb-3">
                  <h3 className="font-display text-lg font-medium text-[#1F1622]">
                    GraphQL Yaklaşımı
                  </h3>
                  <span className="font-mono text-xs text-[#6E6073] tabular-nums">
                    1 istek · {activeScenario.graphqlBytes} B
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs text-[#881337] font-semibold">POST /graphql</p>
                  <CodeSnippet
                    code={activeScenario.graphqlQuery}
                    language="graphql"
                    title="GraphQL İsteği"
                  />
                </div>

                <div className="space-y-2 flex-1">
                  <p className="text-xs font-medium text-[#6E6073]">Dönen Yanıt</p>
                  <CodeSnippet
                    code={activeScenario.graphqlResponse}
                    language="json"
                    title="GraphQL Yanıtı"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-[#881337]">Güvenlik ve Performans Kontrolü</p>
                <p className="text-[#45384B] leading-relaxed">{activeScenario.securityCheck}</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: OAUTH 2.0 + PKCE INTERACTIVE STEPPER */}
        {activeTab === 'pkce' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-white border border-[#EFE7EC] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFE7EC] pb-4">
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-medium text-[#1F1622]">
                    OAuth 2.0 Authorization Code + PKCE (S256) Simülatörü
                  </h2>
                  <p className="text-xs text-[#5E5262]">
                    Web Crypto API ile gerçek SHA-256 code_challenge üret ve 6 güvenlik adımını sırayla incele.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleGeneratePkce()}
                  disabled={pkceBusy}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${pkceBusy ? 'animate-spin' : ''}`} aria-hidden="true" />
                  <span>Yeni PKCE Çifti Üret</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-1">
                  <p className="text-[#6E6073]">Gizli code_verifier (Sadece İstemci)</p>
                  <p className="font-mono text-[#1F1622] break-all">{pkceVerifier}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-1">
                  <p className="text-[#6E6073]">code_challenge (SHA-256 Base64URL)</p>
                  <p className="font-mono text-[#881337] break-all">{pkceChallenge}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-1">
                  <p className="text-[#6E6073]">state (CSRF Koruması)</p>
                  <p className="font-mono text-[#065F46] break-all">{pkceState}</p>
                </div>
              </div>

              {/* 6-Step Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {PKCE_STEPS.map((st, idx) => (
                  <button
                    key={st.number}
                    type="button"
                    onClick={() => setPkceStep(idx)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      idx === pkceStep
                        ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337]'
                        : idx < pkceStep
                        ? 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#065F46]'
                        : 'bg-[#FCF9FB] border-[#EFE7EC] text-[#5E5262]'
                    }`}
                  >
                    <p className="font-mono text-[11px] font-semibold tabular-nums">
                      Adım {st.number}
                    </p>
                    <p className="text-[11px] mt-1 line-clamp-2 leading-snug">{st.title}</p>
                  </button>
                ))}
              </div>

              {/* Active Step Detail */}
              <div className="p-5 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6073]">
                  <span className="font-mono font-semibold text-[#9D174D]">
                    Adım {PKCE_STEPS[pkceStep].number} / 06
                  </span>
                  <span>{PKCE_STEPS[pkceStep].actor}</span>
                </div>
                <h3 className="font-display text-lg font-medium text-[#1F1622]">
                  {PKCE_STEPS[pkceStep].title}
                </h3>
                <p className="text-sm text-[#3B2E40] leading-relaxed">
                  {PKCE_STEPS[pkceStep].detail}
                </p>
                <div className="pt-2 flex items-start gap-2 text-xs text-[#881337]">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{PKCE_STEPS[pkceStep].securityPoint}</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={pkceStep === 0}
                    onClick={() => setPkceStep((s) => Math.max(0, s - 1))}
                    className="px-3.5 py-1.5 rounded-lg border border-[#EFE7EC] bg-white text-xs font-medium text-[#1F1622] disabled:opacity-40 cursor-pointer"
                  >
                    Önceki Adım
                  </button>
                  <button
                    type="button"
                    disabled={pkceStep === PKCE_STEPS.length - 1}
                    onClick={() => setPkceStep((s) => Math.min(PKCE_STEPS.length - 1, s + 1))}
                    className="px-3.5 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
                  >
                    Sonraki Adım
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DOCKER HARDENING BUILDER */}
        {activeTab === 'docker-lab' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Controls Deck */}
            <div className="lg:col-span-5 p-6 rounded-xl bg-white border border-[#EFE7EC] space-y-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#9D174D] font-medium">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>İnteraktif Konteyner Sertleştirme</span>
                </div>
                <h2 className="font-display text-xl font-medium text-[#1F1622]">
                  Dockerfile Oluşturucu & Güvenlik Denetimi
                </h2>
                <p className="text-xs text-[#5E5262] leading-relaxed">
                  Anahtarları açıp kapatarak hem üretilen Dockerfile’ı hem de somut güvenlik etkilerini canlı gör.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#FCF9FB] border border-[#EFE7EC]">
                <button
                  type="button"
                  onClick={() => setDkStack('nextjs')}
                  className={`flex-1 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                    dkStack === 'nextjs' ? 'bg-[#9D174D] text-white' : 'text-[#5E5262]'
                  }`}
                >
                  Next.js (Standalone)
                </button>
                <button
                  type="button"
                  onClick={() => setDkStack('express')}
                  className={`flex-1 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                    dkStack === 'express' ? 'bg-[#9D174D] text-white' : 'text-[#5E5262]'
                  }`}
                >
                  Node.js / Express TS
                </button>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    label: 'Multi-stage Build kullan',
                    val: dkMultiStage,
                    toggle: () => setDkMultiStage((v) => !v),
                  },
                  {
                    label: 'Non-root kullanıcı (USER node)',
                    val: dkNonRoot,
                    toggle: () => setDkNonRoot((v) => !v),
                  },
                  {
                    label: 'Sabit imaj sürümü (node:22-alpine)',
                    val: dkPinTag,
                    toggle: () => setDkPinTag((v) => !v),
                  },
                  {
                    label: 'Hardcoded secret koyma',
                    val: dkNoSecretsEnv,
                    toggle: () => setDkNoSecretsEnv((v) => !v),
                  },
                  {
                    label: 'HEALTHCHECK tanımla',
                    val: dkHealthcheck,
                    toggle: () => setDkHealthcheck((v) => !v),
                  },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={opt.val}
                    onClick={opt.toggle}
                    className={`w-full px-3.5 py-2.5 rounded-lg border flex items-center justify-between text-xs cursor-pointer transition-colors ${
                      opt.val
                        ? 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#065F46] font-medium'
                        : 'bg-[#FFF1F2]/70 border-[#FECDD3] text-[#9F1239]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="font-mono">{opt.val ? 'Açık' : 'Kapalı'}</span>
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-[#EFE7EC] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1F1622]">Kontrol Özeti</span>
                  <span className="font-mono text-[#9D174D] tabular-nums">
                    {dockerfileResult.passed}/{dockerfileResult.total} sağlandı
                  </span>
                </div>
                <div className="space-y-2">
                  {dockerfileResult.checks.map((c) => (
                    <div key={c.label} className="flex items-start gap-2 text-[11px]">
                      {c.ok ? (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          className="w-3.5 h-3.5 text-[#BE123C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <span className={`font-medium ${c.ok ? 'text-[#065F46]' : 'text-[#9F1239]'}`}>
                          {c.label}:{' '}
                        </span>
                        <span className="text-[#5E5262]">{c.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Generated Dockerfile Output */}
            <div className="lg:col-span-7 p-6 rounded-xl bg-white border border-[#EFE7EC] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-medium text-[#1F1622]">
                  Üretilen Dockerfile ({dkStack === 'nextjs' ? 'Next.js' : 'Node / Express'})
                </h3>
                <button
                  type="button"
                  onClick={() => void handleCopyDockerfile()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FCF9FB] border border-[#EFE7EC] text-xs font-medium text-[#1F1622] hover:border-[#9D174D] cursor-pointer"
                >
                  {dkCopied ? (
                    <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  )}
                  <span>{dkCopied ? 'Kopyalandı' : 'Kopyala'}</span>
                </button>
              </div>

              <CodeSnippet
                code={dockerfileResult.code}
                language="dockerfile"
                title="Dockerfile"
              />

              <div className="p-4 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] space-y-2 text-xs text-[#45384B]">
                <p className="font-semibold text-[#1F1622]">Önerilen Güvenlik Taraması Komutları</p>
                <p className="font-mono text-[#881337]">
                  docker build -t kodatolyesi-app:1.0 .
                </p>
                <p className="font-mono text-[#881337]">
                  trivy image --severity HIGH,CRITICAL kodatolyesi-app:1.0
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
