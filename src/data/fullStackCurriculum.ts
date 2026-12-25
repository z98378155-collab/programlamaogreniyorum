export type FullStackTrackId =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'node-express'
  | 'rest-graphql'
  | 'jwt-oauth'
  | 'docker';

export interface FullStackLesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  explanation: string[];
  codeTitle: string;
  codeLang: string;
  code: string;
  mistakes: { wrong: string; right: string; why: string }[];
  securityNote: string;
  checklistId: string;
  checklistLabel: string;
}

export interface FullStackQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FullStackTrack {
  id: FullStackTrackId;
  order: string;
  name: string;
  shortName: string;
  layer: string;
  tagline: string;
  overview: string;
  prerequisites: string;
  keyGoals: string[];
  lessons: FullStackLesson[];
  quiz: FullStackQuizQuestion[];
}

export const FULLSTACK_TRACK_ORDER: FullStackTrackId[] = [
  'react',
  'nextjs',
  'typescript',
  'node-express',
  'rest-graphql',
  'jwt-oauth',
  'docker',
];

export const FULLSTACK_TRACKS: FullStackTrack[] = [
  {
    id: 'react',
    order: '01',
    name: 'React.js',
    shortName: 'React',
    layer: 'Frontend UI',
    tagline: 'Bileşen tabanlı modern arayüzler, Hook mimarisi ve XSS güvenli DOM yönetimi.',
    overview:
      'React, kullanıcı arayüzünü durumun (state) bir fonksiyonu olarak modeller. Bu modülde bileşen yaşam döngüsünü, hook kurallarını, state yönetim katmanlarını, performans optimizasyonunu ve istemci tarafı XSS saldırılarına karşı savunmayı öğreneceksin.',
    prerequisites: 'HTML/CSS, Modern JavaScript (ES6+, destructuring, async/await)',
    keyGoals: [
      'State değişimi ve yeniden render (re-render) mantığını net kurmak',
      'useState, useEffect, useRef, useMemo ve özel (custom) hook yazabilmek',
      'Context, Zustand ve TanStack Query arasında doğru mimari seçimi yapmak',
      'dangerouslySetInnerHTML ve güvensiz URL bağlama gibi XSS risklerini önlemek',
    ],
    lessons: [
      {
        id: 'react-1',
        title: 'Bileşen Mimarisi, Props ve Tek Yönlü Veri Akışı',
        duration: '15 dk',
        summary: 'UI’ı küçük, test edilebilir ve yeniden kullanılabilir parçalara ayırmak.',
        explanation: [
          'React’te veri üst bileşenden alt bileşene props aracılığıyla akar; alt bileşenler props değerini doğrudan değiştiremez (immutable). Değişiklik gerekiyorsa üst bileşen bir callback fonksiyonu iletir.',
          'Virtual DOM karşılaştırmasının (reconciliation) kararlı çalışması için listelerde dizi indeksi yerine veritabanından gelen benzersiz ve kalıcı id değerini key olarak kullan.',
          'Ekranda hesaplanabilen verileri (ör. filtrelenmiş liste sayısı) ayrı bir state içinde tutma; doğrudan render sırasında türeterek (derived state) tutarsızlık hatalarını engelle.',
        ],
        codeTitle: 'Güvenli ve Temiz Bileşen Örneği',
        codeLang: 'tsx',
        code: `interface Task {
  id: string;
  title: string;
  done: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

export function TaskList({ tasks, onToggle }: TaskListProps) {
  // Türetilmiş değer: ayrı state tutmak yerine render anında hesapla
  const remaining = tasks.filter((t) => !t.done).length;

  if (tasks.length === 0) {
    return <p>Henüz görev eklenmedi.</p>;
  }

  return (
    <section aria-label="Görev listesi">
      <p>Kalan görev: {remaining}</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <button type="button" onClick={() => onToggle(task.id)}>
              {task.done ? 'Tamamlandı' : 'Bekliyor'} · {task.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`,
        mistakes: [
          {
            wrong: 'tasks.map((task, idx) => <li key={idx}>)',
            right: 'tasks.map((task) => <li key={task.id}>)',
            why: 'Liste sırası değiştiğinde React yanlış elemanın state’ini korur ve arayüz bozulur.',
          },
          {
            wrong: 'tasks.push(newTask); setTasks(tasks);',
            right: 'setTasks((prev) => [...prev, newTask]);',
            why: 'Referans değişmediği için React değişikliği algılamaz ve ekranı güncellemez.',
          },
        ],
        securityNote:
          'React JSX içindeki {metin} ifadelerini otomatik escape ederek klasik XSS saldırılarını önler. Ancak kullanıcıdan gelen ham HTML’i dangerouslySetInnerHTML ile basarsan bu koruma kalkar.',
        checklistId: 'fs_react_1',
        checklistLabel: 'Bileşen, props ve türetilmiş state mantığını kavradım',
      },
      {
        id: 'react-2',
        title: 'Hooks Derinlemesine: useState, useEffect ve Özel Hook’lar',
        duration: '20 dk',
        summary: 'Yan etkileri (side-effect), veri çekme iptalini ve bellek sızıntılarını yönetmek.',
        explanation: [
          'useEffect yalnızca React dışındaki sistemlerle (fetch isteği, event listener, zamanlayıcı, WebSocket) senkronizasyon içindir. Bir değeri diğer state’ten hesaplamak için useEffect kullanmak gereksiz render üretir.',
          'Veri çeken her useEffect içinde AbortController kullanarak bileşen ekrandan kalktığında veya filtre değiştiğinde eski isteği iptal et; böylece race condition hatalarını önlersin.',
          'Tekrarlayan mantıkları useDebouncedValue veya useAuth gibi özel (custom) hook’lara çıkararak bileşen kodunu sade ve test edilebilir tut.',
        ],
        codeTitle: 'AbortController ile Güvenli Veri Çekme Hook’u',
        codeLang: 'tsx',
        code: `import { useEffect, useState } from 'react';

export function useSecureFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, {
      signal: controller.signal,
      credentials: 'include', // HttpOnly çerez oturumu için
    })
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json() as Promise<T>;
      })
      .then((json) => setData(json))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError('Veri yüklenirken bir sorun oluştu.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}`,
        mistakes: [
          {
            wrong: 'useEffect içinde koşula göre hook çağırmak',
            right: 'Tüm hook’ları bileşenin en üst seviyesinde sabit sırayla çağırmak',
            why: 'React hook değerlerini çağrı sırasına göre eşler; koşul sırayı bozar.',
          },
          {
            wrong: 'Zamanlayıcı / listener ekleyip cleanup fonksiyonu döndürmemek',
            right: 'return () => clearInterval(id); veya controller.abort();',
            why: 'Bellek sızıntısına ve eski isteklerin güncel veriyi ezmesine yol açar.',
          },
        ],
        securityNote:
          'İstemci tarafında useEffect içinde gizli API anahtarı (secret key) kullanma; tarayıcıya giden her kod kullanıcı tarafından DevTools’ta görülebilir. Hassas istekleri backend veya Next.js Server katmanından yap.',
        checklistId: 'fs_react_2',
        checklistLabel: 'useEffect cleanup, AbortController ve custom hook yazabiliyorum',
      },
      {
        id: 'react-3',
        title: 'State Yönetimi, Performans ve XSS Savunması',
        duration: '20 dk',
        summary: 'Sunucu verisi ile arayüz durumunu ayırmak ve güvenli HTML/URL işlemek.',
        explanation: [
          'Modern React uygulamalarında iki farklı state türü vardır: Sunucu durumu (API verisi, önbellek, loading) için TanStack Query gibi araçlar; arayüz durumu (açık modal, tema, filtre) için Context veya Zustand kullanılır.',
          'useMemo ve useCallback’i her yere koyma; pahalı hesaplamalarda veya memoize edilmiş alt bileşenlere geçen referanslarda ölçerek kullan.',
          'Kullanıcı profil bağlantısı veya dış link render ederken yalnızca https:, http: veya / ile başlayan göreli yolları kabul et; javascript:alert(1) şeması tıklama anında XSS çalıştırabilir.',
        ],
        codeTitle: 'XSS ve Tehlikeli URL Şeması Koruması',
        codeLang: 'ts',
        code: `// Güvenli URL doğrulayıcı: javascript: veya data: şemalarını engeller
export function toSafeHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/')) return trimmed;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '#';
  }
  return '#';
}

// React kullanımı:
// <a href={toSafeHref(user.website)} target="_blank" rel="noopener noreferrer">
//   Web Sitesi
// </a>`,
        mistakes: [
          {
            wrong: '<a href={userInput} target="_blank">Link</a>',
            right: '<a href={toSafeHref(userInput)} target="_blank" rel="noopener noreferrer">',
            why: 'javascript: şeması XSS çalıştırabilir; rel="noopener noreferrer" sekme ele geçirme (tabnabbing) riskini kapatır.',
          },
          {
            wrong: 'JWT token’ı localStorage.setItem("token", jwt) içinde saklamak',
            right: 'Sunucunun verdiği HttpOnly; Secure; SameSite=Lax çerezi kullanmak',
            why: 'Herhangi bir XSS açığında localStorage’daki token tek satır JavaScript ile çalınabilir.',
          },
        ],
        securityNote:
          'Zengin metin (Markdown/HTML) göstermen şartsa mutlaka DOMPurify ile sunucu veya istemcide sıkı sanitize et ve güçlü bir Content-Security-Policy (CSP) başlığı uygula.',
        checklistId: 'fs_react_3',
        checklistLabel: 'State ayrımını ve React XSS/URL güvenliği kurallarını uyguluyorum',
      },
    ],
    quiz: [
      {
        id: 'rq1',
        question: 'React’te kullanıcıdan gelen bir URL’i <a href={url}> içinde kullanmadan önce hangi riski kapatmalısın?',
        options: [
          'Yalnızca boşluk karakteri riskini',
          'javascript: veya data: şemalarıyla çalışan XSS riskini',
          'CSS renk çakışmasını',
          'Virtual DOM key uyarılarını',
        ],
        correctIndex: 1,
        explanation: 'javascript: şeması bağlantıya tıklandığında saldırganın kodunu çalıştırır; sadece https:, http: ve güvenli göreli yollar kabul edilmelidir.',
      },
      {
        id: 'rq2',
        question: 'useEffect içinde fetch isteği yaparken cleanup fonksiyonunda AbortController kullanmanın temel nedeni nedir?',
        options: [
          'HTTP durum kodunu 201 yapmak',
          'Bileşen kapandığında veya istek yenilendiğinde race condition ve bellek sızıntısını önlemek',
          'TypeScript derleme hızını artırmak',
          'CORS başlıklarını devre dışı bırakmak',
        ],
        correctIndex: 1,
        explanation: 'Eski yavaş isteğin yeni güncel veriyi ezmesini (race condition) önlemek için önceki istek iptal edilir.',
      },
    ],
  },
  {
    id: 'nextjs',
    order: '02',
    name: 'Next.js',
    shortName: 'Next.js',
    layer: 'Full Stack Framework',
    tagline: 'App Router, Server Components, SSR/ISR, Server Actions ve üretim güvenliği.',
    overview:
      'Next.js, React üzerine kurulu üretim seviyesi Full Stack çatısıdır. Sunucu ve istemci sınırlarını doğru çizmeyi, veri önbellekleme stratejilerini, güvenli Server Actions yazmayı ve Middleware ile CSP/yetkilendirme katmanını kurmayı kapsar.',
    prerequisites: 'React.js ve temel HTTP/routing bilgisi',
    keyGoals: [
      'App Router (layout.tsx, page.tsx, loading.tsx, error.tsx) yapısını kullanmak',
      'React Server Components (RSC) ve "use client" sınırını doğru tasarlamak',
      'SSR, SSG, ISR ve Streaming stratejilerini ihtiyaca göre seçmek',
      'Server Actions ve Route Handlers içinde gerçek authz/CSRF/CSP güvenliği sağlamak',
    ],
    lessons: [
      {
        id: 'next-1',
        title: 'App Router, Server Components ve İstemci Sınırı',
        duration: '20 dk',
        summary: 'Tarayıcıya gereksiz JavaScript göndermeden güvenli sunucu verisi işlemek.',
        explanation: [
          'App Router’da tüm bileşenler varsayılan olarak Server Component’tir. Doğrudan veritabanı sorgusu çalıştırabilir, ortam değişkenlerini okuyabilir ve tarayıcı bundle boyutunu büyütmezler.',
          'useState, useEffect, onClick veya tarayıcı API’leri gereken en küçük alt bileşenin en üst satırına "use client" yaz. Tüm layout’u client bileşenine çevirmek performansı düşürür.',
          'Server Component’ten Client Component’e yalnızca gerekli alanları (DTO) geçir; veritabanı kullanıcı nesnesinin tamamını (passwordHash, iç tokenlar vb.) istemciye sızdırma.',
        ],
        codeTitle: 'Server Component + Güvenli DTO Aktarımı',
        codeLang: 'tsx',
        code: `// app/dashboard/page.tsx (Server Component)
import { getCurrentUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import { ProfileCard } from './ProfileCard';

export default async function DashboardPage() {
  const session = await getCurrentUser();
  if (!session) redirect('/login');

  // Sadece gereken alanları seç (passwordHash ASLA çekme / gönderme!)
  const user = await db.user.findUnique({
    where: { id: session.userId },
    select: { id: true, fullName: true, role: true },
  });

  if (!user) redirect('/login');

  return <ProfileCard user={user} />;
}`,
        mistakes: [
          {
            wrong: 'Gizli API anahtarına NEXT_PUBLIC_API_SECRET adını vermek',
            right: 'Gizli anahtarları NEXT_PUBLIC_ öneki olmadan sadece sunucuda okumak',
            why: 'NEXT_PUBLIC_ ile başlayan tüm değişkenler tarayıcı koduna açıkça gömülür.',
          },
          {
            wrong: 'Sayfanın en üstüne "use client" yazıp hassas mantığı oraya koymak',
            right: 'Veri ve yetki kontrolünü Server Component’te yapıp sadece etkileşimli yaprağı client yapmak',
            why: 'Hem güvenlik yüzeyi genişler hem de bundle boyutu büyür.',
          },
        ],
        securityNote:
          'Hassas veri erişimini "Data Access Layer (DAL)" içinde merkezileştir ve sunucu modüllerinin en üstüne import "server-only" ekleyerek yanlışlıkla client bundle’a girmesini derleme anında engelle.',
        checklistId: 'fs_next_1',
        checklistLabel: 'Server Component / Client Component sınırını güvenli kurabiliyorum',
      },
      {
        id: 'next-2',
        title: 'SSR, SSG, ISR ve Route Handlers (app/api)',
        duration: '18 dk',
        summary: 'Doğru render stratejisi ve REST uç noktalarının Next.js’te tasarlanması.',
        explanation: [
          'SSG (Static Site Generation) içerik seyrek değişen sayfalar için en hızlıdır. ISR (revalidate) belirli aralıklarla arka planda yeniler. SSR (dynamic) kişiye özel oturum veya canlı veriler için her istekte çalışır.',
          'app/api/.../route.ts dosyaları doğrudan standart Web Request/Response API’siyle HTTP metotlarını (GET, POST, PATCH, DELETE) dışa aktarır.',
          'Kişiye özel veri dönen yanıtlarda önbelleğe sızma (web cache deception) olmaması için Cache-Control: private, no-store başlığına dikkat et.',
        ],
        codeTitle: 'Doğrulamalı Route Handler (app/api/notes/route.ts)',
        codeLang: 'ts',
        code: `import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth';
import { db } from '@/lib/db';

const CreateNoteSchema = z.object({
  title: z.string().trim().min(2).max(120),
  content: z.string().trim().min(1).max(8000),
});

export async function POST(request: Request) {
  const session = await getCurrentUser();
  if (!session) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const parsed = CreateNoteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Geçersiz veri', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const note = await db.note.create({
    data: {
      ownerId: session.userId, // ID istemciden DEĞİL oturumdan alınır!
      title: parsed.data.title,
      content: parsed.data.content,
    },
    select: { id: true, title: true, createdAt: true },
  });

  return NextResponse.json(note, { status: 201 });
}`,
        mistakes: [
          {
            wrong: 'ownerId bilgisini request.body içinden alıp doğrudan kaydetmek',
            right: 'ownerId’yi her zaman sunucunun doğruladığı oturumdan almak',
            why: 'İstemciden gelen kimliğe güvenmek IDOR / BOLA zafiyeti doğurur.',
          },
        ],
        securityNote:
          'Her API uç noktasında önce kimlik doğrulama (401), sonra kaynak sahipliği/rol kontrolü (403), ardından şema doğrulaması (400) sırasını izle.',
        checklistId: 'fs_next_2',
        checklistLabel: 'SSR/SSG/ISR farklarını ve güvenli Route Handler yazımını biliyorum',
      },
      {
        id: 'next-3',
        title: 'Server Actions, Middleware ve Güvenlik Başlıkları (CSP)',
        duration: '20 dk',
        summary: 'Server Actions’ı herkese açık bir POST uç noktası gibi sertleştirmek.',
        explanation: [
          'Server Actions ("use server") arka planda HTTP POST uç noktalarına derlenir. Bu nedenle yalnızca arayüzdeki butonu gizlemek güvenlik değildir; fonksiyonun içinde mutlaka oturum ve rol kontrolü yap.',
          'Middleware (middleware.ts) gelen isteklere güvenlik başlıkları ekleme, dil yönlendirmesi veya hızlı token ön kontrolü için idealdir; ancak nihai yetkilendirme kontrolünü her zaman veritabanına erişen katmanda tekrarla.',
          'next.config.ts üzerinden X-Content-Type-Options, Referrer-Policy, X-Frame-Options/frame-ancestors ve Content-Security-Policy (CSP) başlıklarını tanımla.',
        ],
        codeTitle: 'Güvenli Server Action + CSP Başlık Örneği',
        codeLang: 'ts',
        code: `'use server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth';
import { db } from '@/lib/db';

const DeleteSchema = z.object({ noteId: z.string().uuid() });

export async function deleteNoteAction(formData: FormData) {
  const session = await getCurrentUser();
  if (!session) throw new Error('Yetkisiz işlem');

  const parsed = DeleteSchema.safeParse({ noteId: formData.get('noteId') });
  if (!parsed.success) throw new Error('Geçersiz kimlik');

  // Sahiplik şartını WHERE içine koy (IDOR koruması)
  const deleted = await db.note.deleteMany({
    where: { id: parsed.data.noteId, ownerId: session.userId },
  });

  if (deleted.count === 0) {
    throw new Error('Kayıt bulunamadı veya yetkin yok');
  }

  revalidatePath('/notes');
}`,
        mistakes: [
          {
            wrong: 'Sadece Middleware’e güvenip Server Action içinde yetki kontrolü yapmamak',
            right: 'Hem Middleware’de ön koruma hem de her Server Action / DAL içinde gerçek yetki kontrolü yapmak',
            why: 'Derinlemesine savunma (Defense in Depth) ilkesi tek katman hatasında sistemi korur.',
          },
        ],
        securityNote:
          'Server Actions çağrılarında Next.js Origin/Host karşılaştırmasıyla temel CSRF koruması uygular; yine de ters proxy (Nginx/Cloudflare) arkasında allowedOrigins ayarını doğru yapılandır.',
        checklistId: 'fs_next_3',
        checklistLabel: 'Server Actions yetkilendirme ve CSP/Middleware sertleştirmesini uyguladım',
      },
    ],
    quiz: [
      {
        id: 'nq1',
        question: 'Next.js Server Action ("use server") fonksiyonları hakkında hangisi doğrudur?',
        options: [
          'Dışarıdan çağrılamaz, bu yüzden auth kontrolü gerekmez',
          'Arka planda HTTP POST uç noktası gibi çalışır; içinde mutlaka oturum, sahiplik ve girdi doğrulaması yapılmalıdır',
          'Yalnızca GET isteklerinde çalışır',
          'Tüm kodları tarayıcıya açıkça gönderilir',
        ],
        correctIndex: 1,
        explanation: 'Server Actions herkese açık POST endpoint’lere derlenir; her aksiyon bağımsız olarak doğrulanmalıdır.',
      },
      {
        id: 'nq2',
        question: 'Veritabanı şifresi gibi bir ortam değişkeni için hangi adlandırma GÜVENLİDİR?',
        options: ['NEXT_PUBLIC_DB_PASSWORD', 'DB_PASSWORD', 'PUBLIC_SECRET_KEY', 'CLIENT_TOKEN'],
        correctIndex: 1,
        explanation: 'NEXT_PUBLIC_ öneki değişkeni istemci paketine gömer ve herkese görünür hale getirir.',
      },
    ],
  },
  {
    id: 'typescript',
    order: '03',
    name: 'TypeScript',
    shortName: 'TypeScript',
    layer: 'Ortak Tip Katmanı',
    tagline: 'Hem Frontend hem Backend’i uçtan uca tip güvenli ve sıfır belirsizlikli kılmak.',
    overview:
      'TypeScript, JavaScript üzerine derleme zamanı tip denetimi ekler. Strict mod, Generics, Discriminated Unions, Utility Types ve çalışma zamanı (runtime) Zod doğrulamasıyla API sözleşmelerini hatasız paylaşacaksın.',
    prerequisites: 'Temel JavaScript bilgisi',
    keyGoals: [
      'tsconfig.json içinde strict ve noUncheckedIndexedAccess kurallarını etkinleştirmek',
      'Discriminated Union ve Type Guard ile güvenli dal analizi (narrowing) yapmak',
      'Generics ve Utility Types (Partial, Pick, Omit, Record) kullanmak',
      'Derleme zamanı tipi ile runtime güven sınırı (Zod) arasındaki farkı bilmek',
    ],
    lessons: [
      {
        id: 'ts-1',
        title: 'Strict Mod, Temel Tipler ve any Yerine unknown',
        duration: '15 dk',
        summary: 'Hataları kullanıcıya ulaşmadan editörde yakalamak.',
        explanation: [
          'any tipi TypeScript’i tamamen kapatır ve gizli runtime çökmelerine yol açar. Dışarıdan gelen (API, form, JSON.parse) veriyi her zaman unknown olarak karşıla ve kontrol ederek daralt.',
          'tsconfig.json’da strict: true ve noUncheckedIndexedAccess: true açıldığında dizi elemanı veya sözlük erişimleri undefined ihtimaliyle zorunlu olarak kontrol edilir.',
          'Nesne şemalarında interface veya type kullanabilirsin; union/tuple ve gelişmiş tip hesaplamalarında type daha esnektir.',
        ],
        codeTitle: 'unknown + Tip Koruyucu (Type Guard) Örneği',
        codeLang: 'ts',
        code: `interface ApiError {
  code: string;
  message: string;
}

function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    typeof (value as Record<string, unknown>).code === 'string' &&
    'message' in value &&
    typeof (value as Record<string, unknown>).message === 'string'
  );
}

export function formatError(err: unknown): string {
  if (isApiError(err)) return \`[\${err.code}] \${err.message}\`;
  if (err instanceof Error) return err.message;
  return 'Beklenmeyen bir hata oluştu.';
}`,
        mistakes: [
          {
            wrong: 'const data = (await res.json()) as User;',
            right: 'const data = UserSchema.parse(await res.json());',
            why: 'as User sadece TypeScript’i susturur; runtime’da farklı veri gelirse uygulama çöker.',
          },
        ],
        securityNote:
          'TypeScript tipleri çalışma zamanında (JavaScript’e derlendiğinde) tamamen silinir! Ağdan gelen her girdiyi mutlaka Zod/Valibot gibi bir kütüphaneyle runtime’da doğrula.',
        checklistId: 'fs_ts_1',
        checklistLabel: 'strict mod, unknown ve Type Guard kullanımını benimsedim',
      },
      {
        id: 'ts-2',
        title: 'Discriminated Unions, Generics ve Utility Types',
        duration: '20 dk',
        summary: 'İmkânsız durumları tip sisteminde tamamen ortadan kaldırmak.',
        explanation: [
          'Yükleniyor / Başarılı / Hatalı gibi ekran durumlarını üç ayrı boolean ile tutarsan (isLoading: true, isError: true) çelişkili durumlar oluşur. Ortak bir status alanı içeren Discriminated Union bunu imkânsız kılar.',
          'Utility Type’lar (Pick, Omit, Partial, Record, Readonly) sayesinde tek bir ana modelden CreateDTO ve PublicUserDTO gibi güvenli alt tipler türetebilirsin.',
          'Generics (<T>) ile hem liste bileşenleri hem de API yanıt sarmalayıcıları (ApiResponse<T>) tekrar kod yazmadan tip güvenli olur.',
        ],
        codeTitle: 'Discriminated Union + Güvenli DTO Türetme',
        codeLang: 'ts',
        code: `interface DbUser {
  id: string;
  email: string;
  fullName: string;
  passwordHash: string;
  role: 'user' | 'admin';
}

// Parola hash'i DTO'dan kesin olarak çıkarılır
type PublicUser = Omit<DbUser, 'passwordHash'>;

type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export function renderState(state: AsyncState<PublicUser>): string {
  switch (state.status) {
    case 'idle': return 'Hazır';
    case 'loading': return 'Yükleniyor...';
    case 'success': return \`Merhaba \${state.data.fullName}\`;
    case 'error': return state.message;
  }
}`,
        mistakes: [
          {
            wrong: 'const obj: Record<string, any> = {};',
            right: 'const obj: Map<string, string> = new Map();',
            why: 'Düz nesneye kullanıcı girdisiyle anahtar yazmak Prototype Pollution (__proto__, constructor) riski taşır; Map çok daha güvenlidir.',
          },
        ],
        securityNote:
          'PublicUser = Omit<DbUser, "passwordHash"> desenini API katmanındaki explicit select/mapper ile birlikte kullan; TypeScript tipini silmek tek başına çalışma zamanında alan sızıntısını durdurmaz.',
        checklistId: 'fs_ts_2',
        checklistLabel: 'Discriminated Union, Generics ve Omit/Pick/Record kullanabiliyorum',
      },
      {
        id: 'ts-3',
        title: 'Zod ile Tek Kaynak (Single Source of Truth) Şema Doğrulama',
        duration: '15 dk',
        summary: 'Frontend formu ve Backend API aynı şema ve tipi paylaşsın.',
        explanation: [
          'Zod ile hem çalışma zamanı doğrulama kurallarını (min, max, email, regex) hem de z.infer ile TypeScript tipini tek dosyada tanımlayabilirsin.',
          'strict() metodu beklenmeyen fazladan alanları reddederek Mass Assignment saldırılarını (ör. kullanıcının isteğe role: "admin" eklemesi) engeller.',
        ],
        codeTitle: 'Zod strict() ile Mass Assignment Koruması',
        codeLang: 'ts',
        code: `import { z } from 'zod';

export const UpdateProfileSchema = z
  .object({
    fullName: z.string().trim().min(2).max(80),
    bio: z.string().trim().max(280).optional(),
  })
  .strict(); // Fazladan gelen "role": "admin" alanını otomatik REDDEDER

export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>;`,
        mistakes: [
          {
            wrong: 'z.object({ ... }) kullanıp passthrough() açmak',
            right: 'Dış API girdilerinde .strict() veya sadece parse edilen alanları tek tek seçmek',
            why: 'Bilinmeyen alanları doğrudan ORM’e geçirmek yetki yükseltme (Mass Assignment) açığına neden olur.',
          },
        ],
        securityNote:
          'Kayıt veya güncelleme şemalarında role, isAdmin, balance veya ownerId gibi kritik alanları asla istemciden kabul eden Zod şemasına ekleme.',
        checklistId: 'fs_ts_3',
        checklistLabel: 'Zod şemasıyla runtime doğrulama ve .strict() koruması kurabiliyorum',
      },
    ],
    quiz: [
      {
        id: 'tsq1',
        question: 'API’den gelen JSON verisini `as User` ile işaretlemek neden güvenlik ve kararlılık riskidir?',
        options: [
          'Tarayıcı rengini bozar',
          'TypeScript tipleri runtime’da silindiği için gelen verinin gerçek yapısını kontrol etmez',
          'Sunucuyu kapatır',
          'CSS dosyasını büyütür',
        ],
        correctIndex: 1,
        explanation: 'Tip assertion yalnızca derleyiciyi susturur; runtime doğrulaması için Zod/Valibot gibi bir şema doğrulayıcı gerekir.',
      },
      {
        id: 'tsq2',
        question: 'Zod’da `.strict()` eklemek hangi güvenlik açığına karşı doğrudan yardımcı olur?',
        options: ['DDoS', 'Mass Assignment (beklenmeyen role/isAdmin alanları)', 'DNS Spoofing', 'ARP Poisoning'],
        correctIndex: 1,
        explanation: '.strict() şemada tanımlanmayan ekstra alanları reddederek istenmeyen alanların modele sızmasını engeller.',
      },
    ],
  },
  {
    id: 'node-express',
    order: '04',
    name: 'Node.js & Express',
    shortName: 'Node / Express',
    layer: 'Backend Servis',
    tagline: 'Event Loop, Middleware hattı, güvenli Express API ve üretime hazır hata yönetimi.',
    overview:
      'Node.js yüksek G/Ç (I/O) verimliliği sunan JavaScript/TypeScript çalışma ortamıdır. Express ile temiz katmanlı API, güvenlik middleware’leri (Helmet, CORS, Rate Limit), Zod doğrulama ve kesintisiz kapanış (graceful shutdown) kurmayı öğreneceksin.',
    prerequisites: 'TypeScript veya modern JavaScript, async/await',
    keyGoals: [
      'Event Loop (Microtask vs Macrotask) ve bloklamayan kod mantığını kavramak',
      'Express Router, Controller, Service ve Error Middleware mimarisi kurmak',
      'Helmet, sıkı CORS allowlist, Rate Limiting ve gövde boyut limiti eklemek',
      'ReDoS, Command Injection, Path Traversal ve SSRF risklerini engellemek',
    ],
    lessons: [
      {
        id: 'ne-1',
        title: 'Event Loop ve Bloklamayan (Non-Blocking) Mimari',
        duration: '15 dk',
        summary: 'Tek iş parçacığında binlerce eşzamanlı isteği nasıl akıcı işlersin?',
        explanation: [
          'Node.js tek bir ana JavaScript iş parçacığında çalışır; dosya okuma, ağ isteği ve veritabanı gibi I/O işlemleri arka planda libuv/OS tarafından yürütülüp tamamlanınca Event Loop’a bildirilir.',
          'Mikro görev kuyruğu (Promise.then / async-await devamı) her zaman setTimeout/setImmediate makro görevlerinden önce boşaltılır.',
          'Büyük JSON işleme, senkron parola hashleme (bcrypt.hashSync) veya kötü yazılmış regex tüm kullanıcıları aynı anda dondurur.',
        ],
        codeTitle: 'Doğru Asenkron Parola Hashleme',
        codeLang: 'ts',
        code: `import argon2 from 'argon2';

export async function hashPassword(plain: string): Promise<string> {
  // Event loop'u bloklamayan asenkron Argon2id
  return argon2.hash(plain, {
    type: argon2.argon2id,
    memoryCost: 19456, // 19 MiB (OWASP önerisi tabanı)
    timeCost: 2,
    parallelism: 1,
  });
}

export async function verifyPassword(hash: string, plain: string): Promise<boolean> {
  return argon2.verify(hash, plain);
}`,
        mistakes: [
          {
            wrong: 'fs.readFileSync() veya bcrypt.hashSync() kullanmak',
            right: 'fs/promises ve async argon2.hash() / bcrypt.hash() kullanmak',
            why: 'Senkron çağrılar tek ana thread’i bloke ederek basit bir DoS vektörüne dönüşür.',
          },
        ],
        securityNote:
          'İç içe tekrarlayıcı regex’lerden (ör. (a+)+$) kaçın; saldırganın gönderdiği kısa bir metin Event Loop’u saniyelerce kilitleyebilir (ReDoS).',
        checklistId: 'fs_ne_1',
        checklistLabel: 'Event Loop mantığını ve blocking DoS risklerini kavradım',
      },
      {
        id: 'ne-2',
        title: 'Express Güvenlik Hattı: Helmet, CORS, Rate Limit & Global Hata Yönetimi',
        duration: '22 dk',
        summary: 'Üretime hazır sertleştirilmiş Express uygulama iskeleti.',
        explanation: [
          'Express’te middleware sırası kritiktir: Önce Helmet ve CORS, sonra gövde boyutu limitli JSON parser, ardından Rate Limit, sonra Route’lar, en sonda 4 parametreli Global Error Handler gelir.',
          'Üretim ortamında hata mesajında stack trace, SQL sorgusu veya dosya yolu döndürme; detaylı logu sunucu tarafında Correlation ID ile kaydet, istemciye sade RFC 7807 ProblemDetails dön.',
          'app.disable("x-powered-by") veya Helmet kullanarak sunucu teknoloji bilgisini gereksiz yere ifşa etme.',
        ],
        codeTitle: 'Sertleştirilmiş Express + TypeScript Uygulama Şablonu',
        codeLang: 'ts',
        code: `import express, { type Request, type Response, type NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: ['https://app.kodatolyesi.dev'], // ASLA credentials: true ile '*' kullanma!
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  })
);
app.use(express.json({ limit: '100kb' })); // Büyük JSON bellek DoS koruması

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Çok fazla deneme. 15 dakika sonra tekrar dene.' },
});

app.use('/api/auth', authLimiter);

// 4 parametreli global hata yakalayıcı
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[UnhandledError]', err.message);
  res.status(500).json({
    type: 'https://httpstatuses.com/500',
    title: 'Sunucu hatası',
    status: 500,
  });
});

export default app;`,
        mistakes: [
          {
            wrong: "cors({ origin: '*', credentials: true })",
            right: 'Açık allowlist dizisi + credentials: true',
            why: 'Herhangi bir yabancı sitenin kullanıcının çerezleriyle API’ye istek atabilmesi veri sızıntısına yol açar.',
          },
          {
            wrong: 'res.status(500).json({ stack: err.stack })',
            right: 'Sade hata gövdesi + sunucu tarafında güvenli loglama',
            why: 'Stack trace klasör yollarını, kütüphane sürümlerini ve SQL yapısını saldırgana verir.',
          },
        ],
        securityNote:
          'Dosya indirme/okuma uç noktalarında path.basename() ve resolve edilen yolun izin verilen dizin içinde başladığını (path.startsWith(UPLOAD_DIR)) doğrula; Path Traversal’ı (../../etc/passwd) kapat.',
        checklistId: 'fs_ne_2',
        checklistLabel: 'Helmet, CORS allowlist, Rate Limit ve Global Error Handler kurabiliyorum',
      },
      {
        id: 'ne-3',
        title: 'Komut Enjeksiyonu, SSRF ve Graceful Shutdown',
        duration: '15 dk',
        summary: 'Backend’i sistem düzeyindeki saldırılardan ve ani kapanış veri kaybından korumak.',
        explanation: [
          'Alt süreç çalıştırman gerekiyorsa child_process.exec yerine execFile veya spawn kullan ve argümanları dizi halinde ver; shell yorumlayıcısı devreye girmeyeceği için Command Injection engellenir.',
          'Kullanıcıdan alınan URL’ye sunucudan fetch atarken (webhook, önizleme) 127.0.0.1, localhost, 169.254.169.254 (cloud metadata) ve özel IP aralıklarını engelle (SSRF koruması).',
          'Docker/Kubernetes konteyneri durdururken SIGTERM sinyali gönderir; aktif isteklerin bitmesi ve DB havuzunun temiz kapanması için graceful shutdown dinleyicisi ekle.',
        ],
        codeTitle: 'SIGTERM ile Temiz Kapanış (Graceful Shutdown)',
        codeLang: 'ts',
        code: `const server = app.listen(3000, () => {
  console.log('API 3000 portunda çalışıyor');
});

function shutdown(signal: string) {
  console.log(\`\${signal} alındı, bağlantılar kapatılıyor...\`);
  server.close(() => {
    // db.pool.end() ve redis.quit() burada çağrılır
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));`,
        mistakes: [
          {
            wrong: 'exec(`convert ${userFile} out.png`)',
            right: 'execFile("convert", [safeName, "out.png"], { shell: false })',
            why: 'userFile içine `; rm -rf /` eklenirse doğrudan işletim sistemi komutu çalışır.',
          },
        ],
        securityNote:
          'Cloud metadata servisi (169.254.169.254) SSRF ile okunursa bulut IAM anahtarları ele geçirilebilir; tüm dış URL fetch çağrılarında IP doğrulaması zorunludur.',
        checklistId: 'fs_ne_3',
        checklistLabel: 'Command Injection, SSRF ve Graceful Shutdown kurallarını biliyorum',
      },
    ],
    quiz: [
      {
        id: 'neq1',
        question: 'Express’te kimlik doğrulama yapan bir API için en tehlikeli CORS yapılandırması hangisidir?',
        options: [
          'Tek bir güvenilen HTTPS alan adını allowlist yapmak',
          'Gelen Origin başlığını körü körüne yansıtıp credentials: true açmak',
          'Sadece GET ve POST metotlarına izin vermek',
          'Helmet middleware eklemek',
        ],
        correctIndex: 1,
        explanation: 'Origin kontrolü yapmadan credentials: true döndürmek her sitenin kullanıcının oturumuyla veri okumasına izin verir.',
      },
      {
        id: 'neq2',
        question: 'Kullanıcıdan gelen bir dosya adını dış bir CLI aracına geçirirken hangisi Command Injection’ı engeller?',
        options: [
          'exec ile string birleştirmek',
          'execFile kullanıp argümanları dizi halinde ve shell: false ile vermek',
          'console.log ile yazdırmak',
          'JSON.stringify kullanmak',
        ],
        correctIndex: 1,
        explanation: 'execFile shell yorumlayıcısını çağırmadığı için ; && | gibi kabuk operatörleri komut olarak çalıştırılmaz.',
      },
    ],
  },
  {
    id: 'rest-graphql',
    order: '05',
    name: 'REST & GraphQL',
    shortName: 'REST / GraphQL',
    layer: 'API Tasarımı',
    tagline: 'Kaynak odaklı REST uç noktaları, esnek GraphQL şemaları, DataLoader ve API güvenliği.',
    overview:
      'İyi bir Full Stack geliştirici hem REST hem GraphQL’i ne zaman tercih edeceğini bilir. URI ve idempotency kurallarını, GraphQL SDL şema tasarımını, N+1 sorununu DataLoader ile çözmeyi ve OWASP API Top 10 risklerini kapatmayı öğreneceksin.',
    prerequisites: 'HTTP temelleri, Node.js/TypeScript',
    keyGoals: [
      'REST’te doğru HTTP metotları, durum kodları, Cursor Pagination ve Idempotency-Key kullanmak',
      'GraphQL SDL (type, Query, Mutation), Resolver ve DataLoader mimarisini kurmak',
      'Over-fetching ve Under-fetching farkını gerçek örnek üzerinde görmek',
      'BOLA/IDOR, Introspection, Query Depth Limit ve Batching saldırılarını önlemek',
    ],
    lessons: [
      {
        id: 'rg-1',
        title: 'Kurumsal REST Tasarımı, Idempotency ve Pagination',
        duration: '18 dk',
        summary: 'Tahmin edilebilir, ölçeklenebilir ve ağ kopmalarına dayanıklı API sözleşmesi.',
        explanation: [
          'URI’ler eylem değil kaynak (çoğul isim) olmalıdır: /api/v1/orders/{id} (POST /deleteOrder değil!).',
          'GET, PUT ve DELETE idempotent olmalıdır (aynı istek 2 kez giderse sonuç bozulmaz). POST ödeme/sipariş işlemlerinde çift tahsilatı önlemek için Idempotency-Key başlığı kullanılır.',
          'Büyük tablolarda OFFSET 100000 yavaşlar ve kayıt kaymasına yol açar; indekslenmiş sütun üzerinden Cursor Pagination (?cursor=...&limit=20) kullan.',
        ],
        codeTitle: 'Standart REST Yanıt ve Cursor Pagination',
        codeLang: 'json',
        code: `{
  "data": [
    { "id": "ord_901", "total": 1450, "currency": "TRY", "status": "Paid" },
    { "id": "ord_902", "total": 820, "currency": "TRY", "status": "Pending" }
  ],
  "pageInfo": {
    "hasNextPage": true,
    "nextCursor": "eyJpZCI6Im9yZF85MDIifQ"
  }
}`,
        mistakes: [
          {
            wrong: 'Hata oluştuğunda HTTP 200 dönüp body içine { success: false } yazmak',
            right: 'Anlamlı HTTP durum kodu (400, 401, 403, 404, 409, 422, 429) ve ProblemDetails dönmek',
            why: 'İstemci önbellekleri, izleme araçları ve CDN’ler HTTP durum koduna göre karar verir.',
          },
        ],
        securityNote:
          'OWASP API1:2023 BOLA (IDOR) en sık rastlanan API açığıdır! GET /api/orders/105 isteğinde sadece ID’ye göre sorgulama yapma; mutlaka WHERE id = $1 AND user_id = $2 ile sahipliği kontrol et.',
        checklistId: 'fs_rg_1',
        checklistLabel: 'REST kurallarını, Cursor pagination ve BOLA/IDOR savunmasını biliyorum',
      },
      {
        id: 'rg-2',
        title: 'GraphQL SDL, Resolver’lar ve DataLoader (N+1 Çözümü)',
        duration: '20 dk',
        summary: 'İstemcinin tam ihtiyacı olan alanları tek istekte, performanslı çekmek.',
        explanation: [
          'REST’te bir ekran için 3 ayrı istek (Under-fetching) ya da gereksiz 40 alan (Over-fetching) gelebilir. GraphQL’de istemci tek bir POST /graphql isteğiyle tam istediği ağaç yapısını ister.',
          'Her satır için alt resolver ayrı DB sorgusu atarsa N+1 problemi doğar (100 sipariş için 101 sorgu!). DataLoader tek olay döngüsünde ID’leri birleştirip tek WHERE id IN (...) sorgusu çalıştırır.',
          'GraphQL hataları genelde HTTP 200 içinde errors dizisinde döner; istemcide hem ağ hatasını hem errors dizisini ayrı ele al.',
        ],
        codeTitle: 'GraphQL Şema (SDL) ve Güvenli Resolver',
        codeLang: 'graphql',
        code: `type Order {
  id: ID!
  orderNo: String!
  totalAmount: Int!
  status: String!
}

type User {
  id: ID!
  fullName: String!
  orders(limit: Int = 10): [Order!]!
}

type Query {
  me: User
  order(id: ID!): Order
}

type Mutation {
  cancelOrder(id: ID!): Order!
}`,
        mistakes: [
          {
            wrong: 'Üretimde GraphQL Introspection açık bırakıp derinlik sınırı koymamak',
            right: 'Depth limit (ör. max 6), complexity bütçesi ve üretimde kapalı Introspection',
            why: 'İç içe döngüsel sorgu (user -> orders -> user -> orders...) veritabanını tek istekte çökertebilir.',
          },
        ],
        securityNote:
          'Her GraphQL field resolver’ı bağımsız bir yetkilendirme noktasıdır! Root Query.me kontrolü yeterli değildir; hassas alanlarda (ör. email, billing) ve Mutation’larda da rol/sahiplik doğrula.',
        checklistId: 'fs_rg_2',
        checklistLabel: 'GraphQL şeması, DataLoader N+1 çözümü ve derinlik sınırı kurabiliyorum',
      },
    ],
    quiz: [
      {
        id: 'rgq1',
        question: 'GraphQL’de 100 kullanıcının siparişlerini çekerken oluşan 101 ayrı DB sorgusu (N+1) nasıl çözülür?',
        options: [
          'CORS’u kapatarak',
          'DataLoader ile ID’leri gruplayıp tek toplu sorguya (batching) indirerek',
          'HTTP DELETE kullanarak',
          'localStorage’a yazarak',
        ],
        correctIndex: 1,
        explanation: 'DataLoader aynı request içindeki çoklu yüklemeleri tek WHERE IN sorgusunda birleştirir ve request içi önbellekler.',
      },
      {
        id: 'rgq2',
        question: 'Bir kullanıcının URL’deki ID’yi 101’den 102’ye değiştirerek başkasının siparişini görmesi hangi zafiyettir?',
        options: ['Clickjacking', 'BOLA / IDOR (Broken Object Level Authorization)', 'DNS Poisoning', 'Buffer Overflow'],
        correctIndex: 1,
        explanation: 'Nesne düzeyinde sahiplik kontrolü yapılmaması OWASP API Top 10’un 1 numaralı zafiyetidir.',
      },
    ],
  },
  {
    id: 'jwt-oauth',
    order: '06',
    name: 'JWT & OAuth 2.0',
    shortName: 'JWT / OAuth',
    layer: 'Kimlik & Yetki',
    tagline: 'Token anatomisi, Refresh Rotation, Authorization Code + PKCE ve RBAC/ABAC.',
    overview:
      'Modern Full Stack uygulamalarında güvenli kimlik doğrulama (AuthN) ve yetkilendirme (AuthZ) hayati önem taşır. JWT imzalama algoritmalarını, OAuth 2.0 + PKCE akışını, OIDC farkını ve çerez güvenliğini eksiksiz kavrayacaksın.',
    prerequisites: 'HTTP Headers/Cookies, temel kriptografi (hash vs imza)',
    keyGoals: [
      'JWT Header.Payload.Signature yapısını ve base64url şifresiz olduğunu bilmek',
      'HS256 (simetrik) vs RS256/EdDSA (asimetrik) seçimini ve doğrulama kurallarını uygulamak',
      'Kısa ömürlü Access Token + Refresh Token Rotation & Reuse Detection tasarlamak',
      'OAuth 2.0 Authorization Code + PKCE akışını sıfırdan açıklamak ve kurmak',
    ],
    lessons: [
      {
        id: 'jo-1',
        title: 'JWT Anatomisi, İmza Doğrulama ve Çerez Güvenliği',
        duration: '20 dk',
        summary: 'JWT şifreli değildir, imzalıdır — bu fark tüm mimariyi belirler.',
        explanation: [
          'JWT üç parçadan oluşur: Header (algoritma), Payload (sub, role, iss, aud, exp claim’leri) ve Signature. Payload sadece Base64URL kodlanmıştır; içine parola veya TC kimlik no gibi gizli veri ASLA koyma!',
          'Doğrularken sadece imzayı değil alg whitelist’ini (alg: none saldırısına karşı!), iss (yayıncı), aud (hedef kitle) ve exp (süre sonu) alanlarını zorunlu kontrol et.',
          'Tarayıcı uygulamalarında token’ı localStorage yerine HttpOnly; Secure; SameSite=Lax çerezi içinde tutarak XSS kaynaklı token hırsızlığını zorlaştır.',
        ],
        codeTitle: 'Sıkı Kısıtlamalı JWT Oluşturma & Doğrulama (jose)',
        codeLang: 'ts',
        code: `import { SignJWT, jwtVerify } from 'jose';

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function issueAccessToken(userId: string, role: string) {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuer('kodatolyesi.api')
    .setAudience('kodatolyesi.web')
    .setIssuedAt()
    .setExpirationTime('15m') // Kısa ömürlü access token
    .sign(secret);
}

export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, secret, {
    algorithms: ['HS256'], // alg:none ve algoritma karışıklığını engeller
    issuer: 'kodatolyesi.api',
    audience: 'kodatolyesi.web',
  });
  return payload;
}`,
        mistakes: [
          {
            wrong: 'jwt.decode(token) ile kullanıcıyı oturum açmış kabul etmek',
            right: 'jwtVerify() ile imza + alg + iss + aud + exp doğrulamak',
            why: 'decode() imzayı HİÇ kontrol etmez; saldırgan role: "admin" yazıp gönderebilir.',
          },
          {
            wrong: 'Access token’a 30 günlük geçerlilik süresi vermek',
            right: '10–15 dakikalık Access Token + döngüsel Refresh Token (DB’de hashlenmiş)',
            why: 'Token sızarsa etki penceresi daralır ve çıkış/iptal (revocation) mümkün olur.',
          },
        ],
        securityNote:
          'Refresh Token Rotation’da bir refresh token ikinci kez kullanılırsa (reuse detection) saldırı şüphesiyle o kullanıcının tüm token ailesini iptal et!',
        checklistId: 'fs_jo_1',
        checklistLabel: 'JWT doğrulama kurallarını ve HttpOnly çerez + Rotation mimarisini biliyorum',
      },
      {
        id: 'jo-2',
        title: 'OAuth 2.0 Authorization Code + PKCE & OpenID Connect',
        duration: '20 dk',
        summary: 'Google/GitHub ile giriş ve SPA güvenliği için altın standart akış.',
        explanation: [
          'OAuth 2.0 yetkilendirme (delegated authorization) protokolüdür; kimlik doğrulama için üzerine kurulu OpenID Connect (OIDC) ve id_token kullanılır.',
          'PKCE (Proof Key for Code Exchange) yetkilendirme kodu (authorization code) yolda çalınsa bile token’a çevrilmesini engeller: İstemci rastgele code_verifier üretir, SHA-256 özetini (code_challenge) gönderir, token değişiminde orijinal verifier’ı sunar.',
          'state parametresi mutlaka kriptografik rastgele değer olmalı ve geri dönüşte (callback) karşılaştırılmalıdır; bu CSRF ve oturum sabitleme (session fixation) saldırılarını kapatır.',
        ],
        codeTitle: 'PKCE Üretimi (Web Crypto API)',
        codeLang: 'ts',
        code: `function toBase64Url(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
    .replace(/\\+/g, '-')
    .replace(/\\//g, '_')
    .replace(/=+$/, '');
}

export async function createPkcePair() {
  const randomBytes = crypto.getRandomValues(new Uint8Array(32));
  const codeVerifier = toBase64Url(randomBytes);

  const hash = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(codeVerifier)
  );
  const codeChallenge = toBase64Url(new Uint8Array(hash));

  return { codeVerifier, codeChallenge, method: 'S256' as const };
}`,
        mistakes: [
          {
            wrong: 'OAuth’ta eski Implicit Flow (response_type=token) kullanmak',
            right: 'Authorization Code + PKCE (S256) kullanmak',
            why: 'Implicit Flow token’ı URL fragment’ta taşır; tarayıcı geçmişi ve referrer üzerinden sızar.',
          },
          {
            wrong: 'redirect_uri değerini wildcard veya gevşek prefix ile doğrulamak',
            right: 'Tam eşleşen (exact match) HTTPS redirect_uri allowlist kullanmak',
            why: 'Gevşek kontrol Open Redirect ve Authorization Code hırsızlığına yol açar.',
          },
        ],
        securityNote:
          'İnteraktif **OAuth 2.0 + PKCE Akışı** sekmesinde canlı SHA-256 code_challenge üretip 6 adımı tek tek deneyebilirsin!',
        checklistId: 'fs_jo_2',
        checklistLabel: 'OAuth 2.0 + PKCE, OIDC ve state/redirect_uri güvenliğini uyguluyorum',
      },
    ],
    quiz: [
      {
        id: 'joq1',
        question: 'PKCE mekanizmasında authorization code çalınsa bile saldırgan neden token alamaz?',
        options: [
          'Kod sadece PNG formatındadır',
          'Token değişiminde sunucu, başlangıçtaki code_challenge ile eşleşen gizli code_verifier’ı ister',
          'Tarayıcı interneti keser',
          'JWT süresi 1 saniyedir',
        ],
        correctIndex: 1,
        explanation: 'Saldırgan yalnızca authorization code ve code_challenge’ı görebilir; orijinal code_verifier sadece istemcidedir.',
      },
      {
        id: 'joq2',
        question: 'OAuth 2.0 callback isteğinde `state` parametresini doğrulamanın temel amacı nedir?',
        options: ['JSON sıkıştırmak', 'CSRF ve login fixation saldırılarını önlemek', 'Veritabanı indeksi oluşturmak', 'Dark mode açmak'],
        correctIndex: 1,
        explanation: 'Rastgele state değeri geri dönüşün gerçekten aynı kullanıcı oturumundan başlatıldığını kanıtlar.',
      },
    ],
  },
  {
    id: 'docker',
    order: '07',
    name: 'Docker & DevSecOps',
    shortName: 'Docker',
    layer: 'Konteyner & Dağıtım',
    tagline: 'Multi-stage build, Compose ağları, non-root konteynerler ve Trivy taraması.',
    overview:
      'Docker, React/Next.js frontend’ini, Node.js/Express API’ni, PostgreSQL ve Redis’i her ortamda birebir aynı şekilde çalıştırmanı sağlar. Hem temiz dağıtım mimarisini hem de konteyner sertleştirmeyi (non-root, secrets, image tarama) öğreneceksin.',
    prerequisites: 'Temel Linux terminal ve klasör/port bilgisi',
    keyGoals: [
      'Konteyner ve Sanal Makine (VM) farkını (Namespaces & cgroups) kavramak',
      'Multi-stage Dockerfile ve .dockerignore ile küçük ve hızlı imaj üretmek',
      'Docker Compose ile servis ağı, volume ve healthcheck yapılandırmak',
      'Non-root USER, secret hijyeni, cap_drop ve Trivy zafiyet taraması uygulamak',
    ],
    lessons: [
      {
        id: 'dk-0',
        title: 'Docker Image Nedir, Container Nedir & Temel Komutlar',
        duration: '15 dk',
        summary: 'Salt okunur şablon (Image), çalışan örnek (Container) ve günlük temel Docker CLI komutları.',
        explanation: [
          'Docker Image, uygulamanın çalışması için gereken kod, kütüphane ve yapılandırmaları içeren salt okunur (immutable) şablondur; OOP’deki sınıf (Class) veya yemek tarifi gibi düşünebilirsin.',
          'Docker Container ise bir Image’dan üretilen, ana makineden izole edilmiş çalışan örnektir (Object / Instance). Konteynerler geçicidir (ephemeral); kalıcı veri (ör. PostgreSQL) mutlaka Volume içinde tutulur.',
          'Günlük iş akışında kurulum doğrulama (version, info), imaj işlemleri (search, pull, images, history, rmi), çalıştırma bayrakları (--name, -it, -d, -p, -v, --rm) ve yaşam döngüsü komutları (ps -a, top, stats, inspect, logs, stop/kill/start/attach/rm, system prune) birlikte kullanılır.',
        ],
        codeTitle: 'Örnekli Docker Temel Komutları & Parametreleri',
        codeLang: 'bash',
        code: `# 1. Kurulum doğrulama & imaj arama/indirme
docker version
docker info
docker search nginx
docker pull nginx:alpine
docker images
docker history nginx:alpine

# 2. Yeni konteyner başlatma (-d arka plan, -p port, -v salt-okunur volume, --name ad, --rm geçici)
docker run -d --name web-sunucum -p 127.0.0.1:1453:80 -v $(pwd):/usr/share/nginx/html:ro nginx:alpine
docker run --rm hello-world

# 3. İzleme, kaynak istatistikleri ve denetim
docker ps -a
docker top web-sunucum
docker stats --no-stream web-sunucum
docker inspect web-sunucum
docker logs -f web-sunucum
docker exec -it web-sunucum sh

# 4. Durdurma, yeniden başlatma ve temizleme
docker stop web-sunucum
docker start -ai web-sunucum
docker rm web-sunucum
docker system prune`,
        mistakes: [
          {
            wrong: 'docker run -p 5432:5432 postgres (tüm ağ arayüzlerine açık)',
            right: 'docker run -p 127.0.0.1:5432:5432 postgres',
            why: 'Docker port yönlendirmesi bazı güvenlik duvarı (UFW) kurallarını atlayarak veritabanını internete açabilir.',
          },
          {
            wrong: 'Veritabanı verisini volume bağlamadan konteyner içinde tutmak',
            right: 'docker run -v pgdata:/var/lib/postgresql/data ...',
            why: 'Konteyner silindiğinde içindeki tüm geçici veriler kalıcı olarak kaybolur.',
          },
        ],
        securityNote:
          'Docker Hub’dan rastgele imaj çekme; her zaman "Docker Official Image" veya "Verified Publisher" etiketli imajları seç ve sabit sürüm etiketi kullan.',
        checklistId: 'fs_dk_0',
        checklistLabel: 'Docker Image / Container farkını ve temel CLI komutlarını kullanabiliyorum',
      },
      {
        id: 'dk-1',
        title: 'Multi-Stage Dockerfile ve Küçük Üretim İmajı',
        duration: '18 dk',
        summary: 'Derleme araçlarını üretim imajından çıkararak saldırı yüzeyini küçültmek.',
        explanation: [
          'Dockerfile içindeki 10 ana talimat: FROM (temel imaj), LABEL (meta bilgi), WORKDIR (çalışma dizini), COPY (dosya aktarma), RUN (kurulum/derleme), ENV (ortam değişkeni), EXPOSE (port), VOLUME (veri noktası), ENTRYPOINT (ana yürütücü) ve CMD (varsayılan parametre/komut). İmaj üretirken `docker build -t ad:surum .` veya `-f DosyaAdi` kullanılır.',
          'Tek aşamalı Dockerfile tüm TypeScript derleyicisini, devDependencies paketlerini ve kaynak kodu canlı sunucuya taşır; imaj boyutu 1 GB+ olur ve saldırı yüzeyi büyür.',
          'Multi-stage build ile builder aşamasında derleme yapılır, runner aşamasına yalnızca dist/, production node_modules ve çalışan kod kopyalanır.',
          '.dockerignore dosyasına mutlaka .env, .git, node_modules, test raporları ve gizli anahtarları yaz.',
        ],
        codeTitle: 'Üretime Hazır Sertleştirilmiş Node/TypeScript Dockerfile',
        codeLang: 'dockerfile',
        code: `# 1) Bağımlılık & derleme aşaması
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

# 2) Sertleştirilmiş çalışma aşaması (non-root)
FROM node:22-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app

COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \\
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/server.js"]`,
        mistakes: [
          {
            wrong: 'Konteyneri varsayılan root kullanıcısıyla çalıştırmak',
            right: 'USER node (veya özel UID 10001) ile non-root çalıştırmak',
            why: 'Uygulama ele geçirilirse saldırganın konteyner içinde tam yetkiye sahip olmasını ve kaçış (container escape) riskini azaltır.',
          },
          {
            wrong: 'ENV API_KEY=sk-live-... satırını Dockerfile içine yazmak',
            right: 'Gizli değerleri çalışma zamanında Docker Secrets / Vault / ortam enjeksiyonu ile vermek',
            why: 'Dockerfile ve katmanlar image history ile herkesçe okunabilir.',
          },
        ],
        securityNote:
          'Docker Compose’da /var/run/docker.sock dosyasını uygulama konteynerine ASLA bağlama; bu, ana sunucuda (host) root yetkisi vermeye eşdeğerdir.',
        checklistId: 'fs_dk_1',
        checklistLabel: 'Multi-stage Dockerfile, .dockerignore ve non-root USER uyguluyorum',
      },
      {
        id: 'dk-2',
        title: 'Docker Compose, İzole Ağ ve Trivy Güvenlik Taraması',
        duration: '18 dk',
        summary: 'API + PostgreSQL + Redis’i tek komutla, izole ve sağlıklı başlatmak.',
        explanation: [
          'Compose dosyasında veritabanı portunu (5432) dış dünyaya (0.0.0.0:5432:5432) açmak yerine sadece iç ağda tut veya yerelde 127.0.0.1:5432:5432 ile sınırla.',
          'depends_on tek başına DB’nin hazır olduğu anlamına gelmez; condition: service_healthy ve healthcheck ile güvenli başlatma sırası kur.',
          'CI/CD hattında her build sonrası `trivy image` çalıştırarak kritik (CRITICAL/HIGH) CVE zafiyeti olan imajların canlıya çıkmasını otomatik durdur.',
        ],
        codeTitle: 'Sertleştirilmiş docker-compose.yml Şablonu',
        codeLang: 'yaml',
        code: `services:
  api:
    build: .
    ports:
      - "127.0.0.1:3000:3000"
    read_only: true
    tmpfs:
      - /tmp
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    environment:
      NODE_ENV: production
      DATABASE_URL: \${DATABASE_URL}
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: appdb
      POSTGRES_USER: appuser
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U appuser -d appdb"]
      interval: 10s
      retries: 5

volumes:
  pgdata:`,
        mistakes: [
          {
            wrong: 'image: node:latest kullanarak her derlemede farklı sürüm çekmek',
            right: 'Belirli sürüm etiketi (node:22-alpine) veya SHA-256 digest sabitlemek',
            why: 'Tekrarlanabilir build ve tedarik zinciri güvenliği (supply chain) için sürüm sabitleme şarttır.',
          },
        ],
        securityNote:
          'İnteraktif **Docker Sertleştirme Atölyesi** sekmesinde güvenlik anahtarlarını tek tek açıp kapatarak üretilen Dockerfile ve somut güvenlik bulgularını canlı görebilirsin!',
        checklistId: 'fs_dk_2',
        checklistLabel: 'Docker Compose healthcheck, cap_drop ve Trivy tarama akışını biliyorum',
      },
    ],
    quiz: [
      {
        id: 'dkq1',
        question: 'Multi-stage Dockerfile kullanmanın en büyük iki avantajı nedir?',
        options: [
          'Veritabanı şemasını siler',
          'Daha küçük imaj boyutu ve derleme araçlarını çıkararak küçülen saldırı yüzeyi',
          'HTTPS sertifikası üretir',
          'JavaScript’i Python’a çevirir',
        ],
        correctIndex: 1,
        explanation: 'Üretim imajında yalnızca çalıştırmak için gereken dosyalar kalır; boyut ve güvenlik riski ciddi ölçüde azalır.',
      },
      {
        id: 'dkq2',
        question: 'Bir uygulama konteynerinde `ENV DB_PASSWORD=...` yazmak neden güvensizdir?',
        options: [
          'Docker Compose’da çalışmaz',
          'İmaj katmanlarına kalıcı yazılır ve docker history/inspect ile okunabilir',
          'Port çakışması yaratır',
          'Sadece Windows’ta çalışır',
        ],
        correctIndex: 1,
        explanation: 'Gizli anahtarlar imaja değil çalışma zamanında Vault/Docker Secrets/ortam enjeksiyonuyla verilmelidir.',
      },
      {
        id: 'dkq3',
        question: 'Statik HTML klasörünü konteynere salt okunur (read-only) bağlamak ve geçici test konteynerini bitince otomatik silmek için sırasıyla hangi bayraklar kullanılır?',
        options: [
          '-d ve --force',
          '-v $(pwd):/usr/share/nginx/html:ro ve --rm',
          '-p 80:80 ve docker rmi',
          'docker top ve docker history',
        ],
        correctIndex: 1,
        explanation: '`:ro` konteynerin host dosyalarını değiştirmesini engeller, `--rm` ise konteyner durduğunda otomatik temizler.',
      },
    ],
  },
];

export const ALL_FULLSTACK_CHECKLIST_IDS: string[] = FULLSTACK_TRACKS.flatMap((t) =>
  t.lessons.map((l) => l.checklistId)
);

export interface RestVsGraphqlScenario {
  id: string;
  label: string;
  summary: string;
  restRequests: {
    method: string;
    path: string;
    status: string;
    payloadBytes: number;
    note: string;
    response: string;
  }[];
  graphqlQuery: string;
  graphqlResponse: string;
  graphqlBytes: number;
  securityCheck: string;
}

export const REST_GRAPHQL_SCENARIOS: RestVsGraphqlScenario[] = [
  {
    id: 'profile-orders',
    label: 'Profil & Son Siparişler',
    summary: 'Tek bir gösterge paneli ekranında kullanıcı adı, son 2 sipariş ve toplam tutarı çek.',
    restRequests: [
      {
        method: 'GET',
        path: '/api/v1/users/me',
        status: '200 OK',
        payloadBytes: 640,
        note: 'Over-fetching: adres, tercih ve son giriş alanları da geliyor.',
        response: `{
  "id": "usr_101",
  "fullName": "Zehra Demir",
  "email": "zehra@kodatolyesi.dev",
  "role": "FullStackSecurity",
  "createdAt": "2026-01-12T08:00:00Z",
  "preferences": { "theme": "rose", "locale": "tr-TR" }
}`,
      },
      {
        method: 'GET',
        path: '/api/v1/orders?userId=me&limit=2',
        status: '200 OK',
        payloadBytes: 520,
        note: 'İkinci ağ gidiş-dönüşü (Under-fetching nedeniyle ek istek).',
        response: `{
  "data": [
    { "id": "ord_901", "totalAmount": 1450, "status": "Paid" },
    { "id": "ord_902", "totalAmount": 820, "status": "Pending" }
  ],
  "pageInfo": { "hasNextPage": true }
}`,
      },
    ],
    graphqlQuery: `query DashboardSummary {
  me {
    fullName
    orders(limit: 2) {
      id
      totalAmount
      status
    }
  }
}`,
    graphqlResponse: `{
  "data": {
    "me": {
      "fullName": "Zehra Demir",
      "orders": [
        { "id": "ord_901", "totalAmount": 1450, "status": "Paid" },
        { "id": "ord_902", "totalAmount": 820, "status": "Pending" }
      ]
    }
  }
}`,
    graphqlBytes: 245,
    securityCheck:
      'REST’te `/users/{id}` için sahiplik kontrolü (BOLA), GraphQL’de ise `orders` resolver’ında DataLoader (N+1 önleme) ve depth limit = 6 uygulanmalıdır.',
  },
  {
    id: 'create-order',
    label: 'Sipariş Oluşturma (Mutation)',
    summary: 'İstemcinin fiyat değil sadece ürün ID ve adet gönderdiği güvenli yazma işlemi.',
    restRequests: [
      {
        method: 'POST',
        path: '/api/v1/orders',
        status: '201 Created',
        payloadBytes: 210,
        note: 'Idempotency-Key başlığı çift tahsilatı engeller.',
        response: `{
  "id": "ord_903",
  "status": "Pending",
  "calculatedTotal": 2270,
  "currency": "TRY"
}`,
      },
    ],
    graphqlQuery: `mutation CreateOrder($input: CreateOrderInput!) {
  createOrder(input: $input) {
    id
    status
    calculatedTotal
  }
}`,
    graphqlResponse: `{
  "data": {
    "createOrder": {
      "id": "ord_903",
      "status": "Pending",
      "calculatedTotal": 2270
    }
  }
}`,
    graphqlBytes: 132,
    securityCheck:
      'Fiyat ve userId asla istemciden alınmaz! Sunucu ürün fiyatını veritabanından hesaplar ve kullanıcı kimliğini doğrulanmış JWT/OAuth oturumundan okur.',
  },
  {
    id: 'depth-attack',
    label: 'Güvenlik Testi: Derin Döngüsel Sorgu',
    summary: 'Kötü niyetli iç içe GraphQL sorgusu ile REST arasındaki savunma farkı.',
    restRequests: [
      {
        method: 'GET',
        path: '/api/v1/orders/ord_901',
        status: '200 OK',
        payloadBytes: 190,
        note: 'Sabit yanıt şekli sayesinde saldırgan sorgu derinliğini büyütemez.',
        response: `{
  "id": "ord_901",
  "ownerId": "usr_101",
  "totalAmount": 1450,
  "status": "Paid"
}`,
      },
    ],
    graphqlQuery: `query MaliciousDepth {
  me {
    orders {
      owner {
        orders {
          owner {
            orders { id }
          }
        }
      }
    }
  }
}`,
    graphqlResponse: `{
  "errors": [
    {
      "message": "Query depth limit exceeded (max: 4, received: 7)",
      "extensions": { "code": "GRAPHQL_DEPTH_LIMIT" }
    }
  ]
}`,
    graphqlBytes: 148,
    securityCheck:
      'GraphQL’de derinlik sınırı (depth limit), karmaşıklık puanı (complexity limit), batching limiti ve üretimde kapalı Introspection olmadan DoS riski çok yüksektir.',
  },
];
