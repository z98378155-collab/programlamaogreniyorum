import { supabase } from './supabase';
import type { LanguageId } from '../data/languages';

export interface PracticeRecord {
  challengeId: string;
  languageId: LanguageId;
  completed: boolean;
  attempts: number;
  lastAnswer: string;
  updatedAt: string;
}

export interface StudyNote {
  id: string;
  languageId: LanguageId;
  category: 'Algoritma' | 'Tür Dönüşümü' | 'Genel';
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const LEARNER_KEY = 'kodatolyesi_learner_id_v1';
const PROGRESS_KEY = 'kodatolyesi_practice_progress_v1';
const NOTES_KEY = 'kodatolyesi_study_notes_v1';
const READ_CHAPTERS_KEY = 'kodatolyesi_read_chapters_v1';
const ROADMAP_KEY = 'kodatolyesi_roadmap_progress_v1';

export function getLearnerId(): string {
  try {
    const existing = window.localStorage.getItem(LEARNER_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `learner_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    window.localStorage.setItem(LEARNER_KEY, generated);
    return generated;
  } catch {
    return 'local_learner';
  }
}

export function loadLocalProgress(): Record<string, PracticeRecord> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, PracticeRecord>;
  } catch {
    return {};
  }
}

export function saveLocalProgress(records: Record<string, PracticeRecord>): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(records));
  } catch {
    // Ignore quota errors gracefully
  }
}

export async function fetchPracticeProgress(): Promise<Record<string, PracticeRecord>> {
  const local = loadLocalProgress();
  if (!supabase) return local;

  try {
    const learnerId = getLearnerId();
    const { data, error } = await supabase
      .from('practice_progress')
      .select('challenge_id, language_id, completed, attempts, last_answer, updated_at')
      .eq('learner_id', learnerId);

    if (error || !data) return local;

    const merged: Record<string, PracticeRecord> = { ...local };
    for (const row of data) {
      merged[row.challenge_id] = {
        challengeId: row.challenge_id,
        languageId: row.language_id as LanguageId,
        completed: Boolean(row.completed),
        attempts: Number(row.attempts) || 1,
        lastAnswer: row.last_answer || '',
        updatedAt: row.updated_at || new Date().toISOString(),
      };
    }
    saveLocalProgress(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function persistPracticeRecord(record: PracticeRecord): Promise<void> {
  const local = loadLocalProgress();
  local[record.challengeId] = record;
  saveLocalProgress(local);

  if (!supabase) return;

  try {
    const learnerId = getLearnerId();
    await supabase.from('practice_progress').upsert(
      {
        learner_id: learnerId,
        language_id: record.languageId,
        challenge_id: record.challengeId,
        completed: record.completed,
        attempts: record.attempts,
        last_answer: record.lastAnswer,
        updated_at: record.updatedAt,
      },
      { onConflict: 'learner_id,challenge_id' }
    );
  } catch {
    // Local persistence already succeeded
  }
}

export function loadLocalNotes(): StudyNote[] {
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StudyNote[];
  } catch {
    return [];
  }
}

export function saveLocalNotes(notes: StudyNote[]): void {
  try {
    window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    // Ignore storage errors
  }
}

export async function fetchStudyNotes(): Promise<StudyNote[]> {
  const local = loadLocalNotes();
  if (!supabase) return local;

  try {
    const learnerId = getLearnerId();
    const { data, error } = await supabase
      .from('study_notes')
      .select('id, language_id, category, title, content, created_at, updated_at')
      .eq('learner_id', learnerId)
      .order('updated_at', { ascending: false });

    if (error || !data) return local;

    const remoteNotes: StudyNote[] = data.map((row) => ({
      id: row.id,
      languageId: row.language_id as LanguageId,
      category: (row.category as StudyNote['category']) || 'Algoritma',
      title: row.title,
      content: row.content,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));

    const remoteIds = new Set(remoteNotes.map((n) => n.id));
    const merged = [...remoteNotes, ...local.filter((n) => !remoteIds.has(n.id))];
    saveLocalNotes(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function upsertStudyNote(note: StudyNote): Promise<void> {
  const local = loadLocalNotes();
  const idx = local.findIndex((n) => n.id === note.id);
  const next = idx >= 0 ? local.map((n) => (n.id === note.id ? note : n)) : [note, ...local];
  saveLocalNotes(next);

  if (!supabase) return;

  try {
    const learnerId = getLearnerId();
    await supabase.from('study_notes').upsert({
      id: note.id,
      learner_id: learnerId,
      language_id: note.languageId,
      category: note.category,
      title: note.title,
      content: note.content,
      created_at: note.createdAt,
      updated_at: note.updatedAt,
    });
  } catch {
    // Local persistence already succeeded
  }
}

export async function deleteStudyNote(noteId: string): Promise<void> {
  const local = loadLocalNotes().filter((n) => n.id !== noteId);
  saveLocalNotes(local);

  if (!supabase) return;

  try {
    const learnerId = getLearnerId();
    await supabase
      .from('study_notes')
      .delete()
      .eq('id', noteId)
      .eq('learner_id', learnerId);
  } catch {
    // Local deletion already succeeded
  }
}

export function loadReadChapters(): string[] {
  try {
    const raw = window.localStorage.getItem(READ_CHAPTERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveReadChapters(ids: string[]): void {
  try {
    window.localStorage.setItem(READ_CHAPTERS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchReadChapters(): Promise<string[]> {
  const local = loadReadChapters();
  if (!supabase) return local;

  try {
    const learnerId = getLearnerId();
    const { data, error } = await supabase
      .from('lesson_progress')
      .select('chapter_id, completed')
      .eq('learner_id', learnerId)
      .eq('completed', true);

    if (error || !data) return local;

    const merged = Array.from(
      new Set([...local, ...data.map((row) => String(row.chapter_id))])
    );
    saveReadChapters(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function persistReadChapter(
  chapterId: string,
  languageId: LanguageId,
  completed: boolean
): Promise<void> {
  const local = loadReadChapters();
  const next = completed
    ? Array.from(new Set([...local, chapterId]))
    : local.filter((id) => id !== chapterId);
  saveReadChapters(next);

  if (!supabase) return;

  try {
    const learnerId = getLearnerId();
    await supabase.from('lesson_progress').upsert(
      {
        learner_id: learnerId,
        language_id: languageId,
        chapter_id: chapterId,
        completed,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'learner_id,chapter_id' }
    );
  } catch {
    // Local persistence already succeeded
  }
}

export function loadLocalRoadmap(): string[] {
  try {
    const raw = window.localStorage.getItem(ROADMAP_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveLocalRoadmap(ids: string[]): void {
  try {
    window.localStorage.setItem(ROADMAP_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchRoadmapProgress(): Promise<string[]> {
  const local = loadLocalRoadmap();
  if (!supabase) return local;

  try {
    const learnerId = getLearnerId();
    const { data, error } = await supabase
      .from('roadmap_progress')
      .select('milestone_id, completed')
      .eq('learner_id', learnerId)
      .eq('completed', true);

    if (error || !data) return local;

    const merged = Array.from(
      new Set([...local, ...data.map((row) => String(row.milestone_id))])
    );
    saveLocalRoadmap(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function persistRoadmapMilestone(
  milestoneId: string,
  completed: boolean
): Promise<void> {
  const local = loadLocalRoadmap();
  const next = completed
    ? Array.from(new Set([...local, milestoneId]))
    : local.filter((id) => id !== milestoneId);
  saveLocalRoadmap(next);

  if (!supabase) return;

  try {
    const learnerId = getLearnerId();
    await supabase.from('roadmap_progress').upsert(
      {
        learner_id: learnerId,
        milestone_id: milestoneId,
        completed,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'learner_id,milestone_id' }
    );
  } catch {
    // Local persistence already succeeded
  }
}
