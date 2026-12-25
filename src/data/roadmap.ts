import type { LanguageId } from './languages';

export interface RoadmapMilestone {
  id: string;
  phase: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  targetLanguage: LanguageId;
  targetSection: 'temeller' | 'konu-anlatimi' | 'algoritmalar' | 'tur-donusumleri' | 'pratik';
  estimatedMinutes: number;
}

export interface RoadmapPhase {
  phase: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  goal: string;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 1,
    title: 'Aşama 01 · Sistem, Bellek ve Güvenlik Temeli',
    subtitle: 'Akış Şeması · C · C++',
    goal: 'Bellek yönetimi, işaretçiler, stack/heap sınırları ve düşük seviye güvenlik mantığını oturtmak.',
  },
  {
    phase: 2,
    title: 'Aşama 02 · Nesne Yönelimli ve Tip Güvenli Mühendislik',
    subtitle: 'Java · C#',
    goal: 'Kapsülleme, SOLID arayüz tasarımı, güvenli tür dönüşümleri ve kurumsal mimari refleksi kazanmak.',
  },
  {
    phase: 3,
    title: 'Aşama 03 · Full Stack Web (React, Next.js, TypeScript, Node.js)',
    subtitle: 'Python · JavaScript / TypeScript · PHP',
    goal: 'React/Next.js arayüzleri, Node.js/Express REST & GraphQL API, JWT/OAuth PKCE ve otomasyon kurmak.',
  },
  {
    phase: 4,
    title: 'Aşama 04 · İlişkisel Veritabanı, Docker ve Bulut Güvenliği',
    subtitle: 'SQL · PostgreSQL · Docker',
    goal: 'Normalizasyon, JOIN/CTE sorguları, satır düzeyi güvenlik (RLS) ve sertleştirilmiş Docker konteynerleriyle yayına çıkmak.',
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'ms-flowcharts',
    phase: 1,
    title: 'Akış Şeması Sembolleri ve Canlı İzleme',
    description: 'Karar (baklava) ve döngü akış şemasını adım adım çalıştırıp dil karşılıklarını karşılaştır.',
    targetLanguage: 'c',
    targetSection: 'temeller',
    estimatedMinutes: 15,
  },
  {
    id: 'ms-c-memory',
    phase: 1,
    title: 'C İşaretçiler, Özyineleme ve Dinamik Bellek',
    description: 'C konu anlatımının 3., 4. ve 5. bölümlerini okuyup `malloc`/`free` ve `strcmp` kurallarını pekiştir.',
    targetLanguage: 'c',
    targetSection: 'konu-anlatimi',
    estimatedMinutes: 25,
  },
  {
    id: 'ms-cpp-modern',
    phase: 1,
    title: 'C++ Derleme Süreci, Matrisler ve static_cast',
    description: 'C++ akışları, iki boyutlu diziler ve `static_cast` tür dönüşümü deneylerini tamamla.',
    targetLanguage: 'cpp',
    targetSection: 'tur-donusumleri',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-java-oop',
    phase: 2,
    title: 'Java OOP: Sınıflar, Arayüzler ve Collections',
    description: 'Java sınıflar, `interface`, `@Override` ve `HashMap` konu modüllerini tamamla.',
    targetLanguage: 'java',
    targetSection: 'konu-anlatimi',
    estimatedMinutes: 25,
  },
  {
    id: 'ms-csharp-safety',
    phase: 2,
    title: 'C# TryParse, LINQ ve Katmanlı Mimari',
    description: 'C# tür dönüşümü tuzaklarını test edip güvenli `int.TryParse` alıştırmalarını çöz.',
    targetLanguage: 'csharp',
    targetSection: 'pratik',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-algo-trace',
    phase: 2,
    title: 'İkili Arama ve Sıralama Simülasyonları',
    description: 'Algoritma simülatöründe O(log n) İkili Arama ve sıralama adımlarını en az 3 dilde incele.',
    targetLanguage: 'java',
    targetSection: 'algoritmalar',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-python-ds',
    phase: 3,
    title: 'Python Veri Yapıları ve Üreteçler (Generators)',
    description: 'List comprehension, `dict.get` ve `yield` üreteçlerini okuyup Python pratiklerini tamamla.',
    targetLanguage: 'python',
    targetSection: 'konu-anlatimi',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-js-ts-types',
    phase: 3,
    title: 'JavaScript Sıkı Eşitlik ve Tür Dönüşüm Tuzakları',
    description: 'JS tür zorlaması (coercion) tuzaklarını deney masasında test et ve `===` ile güvenli kontrolleri uygula.',
    targetLanguage: 'javascript',
    targetSection: 'tur-donusumleri',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-php-security',
    phase: 3,
    title: 'Modern PHP 8 strict_types ve PDO Güvenliği',
    description: '`declare(strict_types=1)` ve parametreli veritabanı sorgularıyla güvenli backend refleksi kazan.',
    targetLanguage: 'php',
    targetSection: 'pratik',
    estimatedMinutes: 15,
  },
  {
    id: 'ms-sql-joins',
    phase: 4,
    title: 'SQL JOIN, GROUP BY / HAVING ve CTE Sorguları',
    description: 'İlişkisel sorgu birleştirmeleri ve toplulaştırma filtrelerini adım simülatörüyle incele.',
    targetLanguage: 'sql',
    targetSection: 'algoritmalar',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-sql-schema',
    phase: 4,
    title: 'Normalizasyon (1NF–3NF), UPSERT ve RLS',
    description: 'Supabase/PostgreSQL şema tasarım ilkelerini okuyup `ON CONFLICT` alıştırmasını çöz.',
    targetLanguage: 'sql',
    targetSection: 'konu-anlatimi',
    estimatedMinutes: 20,
  },
  {
    id: 'ms-supabase-sync',
    phase: 4,
    title: 'Kişisel Mühendislik Çalışma Defteri ve Kalıcı Kayıt',
    description: 'Kendi algoritma notlarını kaydet ve Supabase şemasını projende çalıştırarak verilerini buluta eşitle.',
    targetLanguage: 'sql',
    targetSection: 'pratik',
    estimatedMinutes: 10,
  },
];

export const SUPABASE_SCHEMA_PREVIEW = `-- KodAtölyesi Tam Entegrasyon Şeması (Supabase SQL Editor)
create table if not exists public.practice_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id text not null,
  language_id text not null,
  challenge_id text not null,
  completed boolean not null default false,
  attempts integer not null default 1,
  last_answer text,
  updated_at timestamptz not null default now(),
  unique (learner_id, challenge_id)
);

create table if not exists public.study_notes (
  id text primary key,
  learner_id text not null,
  language_id text not null,
  category text not null default 'Algoritma',
  title text not null,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id text not null,
  language_id text not null,
  chapter_id text not null,
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (learner_id, chapter_id)
);

create table if not exists public.roadmap_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id text not null,
  milestone_id text not null,
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (learner_id, milestone_id)
);`;
