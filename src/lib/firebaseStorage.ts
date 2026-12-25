import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { AppearanceSettings } from '../components/AppearanceStudioModal';
import type {
  KnowledgeCategoryId,
  KnowledgeEntry,
  KnowledgeSourceType,
} from '../data/knowledgeRepository';
import type { LanguageId } from '../data/languages';
import { db, handleFirestoreError, OperationType } from './firebase';
import type { PracticeRecord, StudyNote } from './storage';

const VALID_LANGUAGES: ReadonlySet<LanguageId> = new Set([
  'c',
  'cpp',
  'csharp',
  'java',
  'python',
  'javascript',
  'php',
  'sql',
]);

const VALID_PALETTES: ReadonlySet<AppearanceSettings['palette']> = new Set([
  'rose',
  'lavender',
  'emerald',
  'sapphire',
  'terracotta',
]);

const VALID_FONT_STYLES: ReadonlySet<AppearanceSettings['fontStyle']> = new Set([
  'editorial',
  'modern',
  'soft',
  'classic',
  'mono',
]);

const VALID_LINE_SPACINGS: ReadonlySet<AppearanceSettings['lineSpacing']> = new Set([
  'compact',
  'normal',
  'relaxed',
]);

const VALID_CATEGORIES: ReadonlySet<StudyNote['category']> = new Set([
  'Algoritma',
  'Tür Dönüşümü',
  'Genel',
]);

const VALID_KNOWLEDGE_CATEGORIES: ReadonlySet<KnowledgeCategoryId> = new Set([
  'dbms-ai',
  'cloud-deploy',
  'dotnet-api',
  'meb-cyber',
  'fintech',
  'cyber-law',
  'cyber-defense',
  'vtys-youtube',
  'software-eng',
  'custom',
]);

const VALID_KNOWLEDGE_SOURCES: ReadonlySet<KnowledgeSourceType> = new Set([
  'pdf',
  'youtube',
  'catalog',
  'cloud',
  'curriculum',
  'custom',
]);

export interface CloudUserProfile {
  uid: string;
  displayName: string;
  activeLanguage: LanguageId;
  theme: 'light' | 'dark';
  palette: AppearanceSettings['palette'];
  fontSizePx: number;
  fontStyle: AppearanceSettings['fontStyle'];
  lineSpacing: AppearanceSettings['lineSpacing'];
  readChapters: string[];
  starredChapters: string[];
  completedMilestones: string[];
  completedCyberModules: string[];
}

export function sanitizeDocId(raw: string, fallbackPrefix = 'item'): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .slice(0, 128);
  return cleaned.length > 0 ? cleaned : `${fallbackPrefix}_${Date.now()}`;
}

function sanitizeLanguage(lang: unknown): LanguageId {
  if (typeof lang === 'string' && VALID_LANGUAGES.has(lang as LanguageId)) {
    return lang as LanguageId;
  }
  return 'c';
}

function sanitizePalette(palette: unknown): AppearanceSettings['palette'] {
  if (
    typeof palette === 'string' &&
    VALID_PALETTES.has(palette as AppearanceSettings['palette'])
  ) {
    return palette as AppearanceSettings['palette'];
  }
  return 'rose';
}

function sanitizeFontStyle(style: unknown): AppearanceSettings['fontStyle'] {
  if (
    typeof style === 'string' &&
    VALID_FONT_STYLES.has(style as AppearanceSettings['fontStyle'])
  ) {
    return style as AppearanceSettings['fontStyle'];
  }
  return 'editorial';
}

function sanitizeLineSpacing(spacing: unknown): AppearanceSettings['lineSpacing'] {
  if (
    typeof spacing === 'string' &&
    VALID_LINE_SPACINGS.has(spacing as AppearanceSettings['lineSpacing'])
  ) {
    return spacing as AppearanceSettings['lineSpacing'];
  }
  return 'normal';
}

function sanitizeCategory(category: unknown): StudyNote['category'] {
  if (
    typeof category === 'string' &&
    VALID_CATEGORIES.has(category as StudyNote['category'])
  ) {
    return category as StudyNote['category'];
  }
  return 'Genel';
}

function sanitizeBoundedStringList(
  arr: unknown,
  maxLen: number,
  maxItemLen = 128
): string[] {
  if (!Array.isArray(arr)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of arr) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim().slice(0, maxItemLen);
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
    if (result.length >= maxLen) break;
  }
  return result;
}

function sanitizeKnowledgeCategory(category: unknown): KnowledgeCategoryId {
  if (
    typeof category === 'string' &&
    VALID_KNOWLEDGE_CATEGORIES.has(category as KnowledgeCategoryId)
  ) {
    return category as KnowledgeCategoryId;
  }
  return 'custom';
}

function sanitizeKnowledgeSource(source: unknown): KnowledgeSourceType {
  if (
    typeof source === 'string' &&
    VALID_KNOWLEDGE_SOURCES.has(source as KnowledgeSourceType)
  ) {
    return source as KnowledgeSourceType;
  }
  return 'custom';
}

function sanitizeDisplayName(name: string | null | undefined): string {
  const trimmed = (name ?? '').trim().slice(0, 120);
  return trimmed.length > 0 ? trimmed : 'Mühendis Adayı';
}

function sanitizeFontSize(px: unknown): number {
  if (typeof px !== 'number' || Number.isNaN(px)) return 16;
  return Math.max(13, Math.min(24, Math.round(px)));
}

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }
  return new Date().toISOString();
}

export function buildUserProfileSeed(
  user: User,
  localState: {
    activeLanguage: LanguageId;
    isDark: boolean;
    appearance: AppearanceSettings;
    readChapters: string[];
    starredChapters: string[];
    completedMilestones: string[];
    completedCyberModules: string[];
  }
): CloudUserProfile {
  return {
    uid: sanitizeDocId(user.uid, 'user'),
    displayName: sanitizeDisplayName(user.displayName),
    activeLanguage: sanitizeLanguage(localState.activeLanguage),
    theme: localState.isDark ? 'dark' : 'light',
    palette: sanitizePalette(localState.appearance.palette),
    fontSizePx: sanitizeFontSize(localState.appearance.fontSizePx),
    fontStyle: sanitizeFontStyle(localState.appearance.fontStyle),
    lineSpacing: sanitizeLineSpacing(localState.appearance.lineSpacing),
    readChapters: sanitizeBoundedStringList(localState.readChapters, 150),
    starredChapters: sanitizeBoundedStringList(localState.starredChapters, 150),
    completedMilestones: sanitizeBoundedStringList(localState.completedMilestones, 150),
    completedCyberModules: sanitizeBoundedStringList(localState.completedCyberModules, 120),
  };
}

export async function ensureCloudUserProfile(
  user: User,
  localSeed: CloudUserProfile
): Promise<{ profile: CloudUserProfile; existed: boolean }> {
  const uid = user.uid;
  const path = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (snap.exists()) {
    const data = snap.data();
    const remoteProfile: CloudUserProfile = {
      uid,
      displayName: sanitizeDisplayName(
        typeof data.displayName === 'string' ? data.displayName : user.displayName
      ),
      activeLanguage: sanitizeLanguage(data.activeLanguage),
      theme: data.theme === 'dark' ? 'dark' : 'light',
      palette: sanitizePalette(data.palette),
      fontSizePx: sanitizeFontSize(data.fontSizePx),
      fontStyle: sanitizeFontStyle(data.fontStyle),
      lineSpacing: sanitizeLineSpacing(data.lineSpacing),
      readChapters: sanitizeBoundedStringList(data.readChapters, 150),
      starredChapters: sanitizeBoundedStringList(data.starredChapters, 150),
      completedMilestones: sanitizeBoundedStringList(data.completedMilestones, 150),
      completedCyberModules: sanitizeBoundedStringList(data.completedCyberModules, 120),
    };
    return { profile: remoteProfile, existed: true };
  }

  const createPayload = {
    uid,
    displayName: sanitizeDisplayName(localSeed.displayName),
    activeLanguage: sanitizeLanguage(localSeed.activeLanguage),
    theme: localSeed.theme === 'dark' ? 'dark' : 'light',
    palette: sanitizePalette(localSeed.palette),
    fontSizePx: sanitizeFontSize(localSeed.fontSizePx),
    fontStyle: sanitizeFontStyle(localSeed.fontStyle),
    lineSpacing: sanitizeLineSpacing(localSeed.lineSpacing),
    readChapters: sanitizeBoundedStringList(localSeed.readChapters, 150),
    starredChapters: sanitizeBoundedStringList(localSeed.starredChapters, 150),
    completedMilestones: sanitizeBoundedStringList(localSeed.completedMilestones, 150),
    completedCyberModules: sanitizeBoundedStringList(localSeed.completedCyberModules, 120),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(userRef, createPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return { profile: { ...localSeed, uid }, existed: false };
}

export async function updateCloudUserProfile(
  uid: string,
  patch: Partial<Omit<CloudUserProfile, 'uid'>>
): Promise<void> {
  const path = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  const updatePayload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.displayName !== undefined) {
    updatePayload.displayName = sanitizeDisplayName(patch.displayName);
  }
  if (patch.activeLanguage !== undefined) {
    updatePayload.activeLanguage = sanitizeLanguage(patch.activeLanguage);
  }
  if (patch.theme !== undefined) {
    updatePayload.theme = patch.theme === 'dark' ? 'dark' : 'light';
  }
  if (patch.palette !== undefined) {
    updatePayload.palette = sanitizePalette(patch.palette);
  }
  if (patch.fontSizePx !== undefined) {
    updatePayload.fontSizePx = sanitizeFontSize(patch.fontSizePx);
  }
  if (patch.fontStyle !== undefined) {
    updatePayload.fontStyle = sanitizeFontStyle(patch.fontStyle);
  }
  if (patch.lineSpacing !== undefined) {
    updatePayload.lineSpacing = sanitizeLineSpacing(patch.lineSpacing);
  }
  if (patch.readChapters !== undefined) {
    updatePayload.readChapters = sanitizeBoundedStringList(patch.readChapters, 150);
  }
  if (patch.starredChapters !== undefined) {
    updatePayload.starredChapters = sanitizeBoundedStringList(patch.starredChapters, 150);
  }
  if (patch.completedMilestones !== undefined) {
    updatePayload.completedMilestones = sanitizeBoundedStringList(
      patch.completedMilestones,
      150
    );
  }
  if (patch.completedCyberModules !== undefined) {
    updatePayload.completedCyberModules = sanitizeBoundedStringList(
      patch.completedCyberModules,
      120
    );
  }

  try {
    await updateDoc(userRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchCloudNotes(uid: string): Promise<StudyNote[]> {
  const path = `users/${uid}/notes`;
  const q = query(
    collection(db, 'users', uid, 'notes'),
    where('ownerId', '==', uid),
    limit(100)
  );

  try {
    const snap = await getDocs(q);
    const notes: StudyNote[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        languageId: sanitizeLanguage(data.languageId),
        category: sanitizeCategory(data.category),
        title: typeof data.title === 'string' ? data.title : 'Başlıksız Not',
        content: typeof data.content === 'string' ? data.content : '',
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
      };
    });
    return notes.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudNote(uid: string, note: StudyNote): Promise<StudyNote> {
  const safeId = sanitizeDocId(note.id, 'note');
  const path = `users/${uid}/notes/${safeId}`;
  const noteRef = doc(db, 'users', uid, 'notes', safeId);

  const safeLanguage = sanitizeLanguage(note.languageId);
  const safeCategory = sanitizeCategory(note.category);
  const safeTitle = note.title.trim().slice(0, 160) || 'Başlıksız Not';
  const safeContent = note.content.trim().slice(0, 8000) || '-';

  let exists = false;
  try {
    const existingSnap = await getDoc(noteRef);
    exists = existingSnap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (exists) {
    try {
      await updateDoc(noteRef, {
        languageId: safeLanguage,
        category: safeCategory,
        title: safeTitle,
        content: safeContent,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  } else {
    try {
      await setDoc(noteRef, {
        id: safeId,
        ownerId: uid,
        languageId: safeLanguage,
        category: safeCategory,
        title: safeTitle,
        content: safeContent,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }

  return {
    ...note,
    id: safeId,
    languageId: safeLanguage,
    category: safeCategory,
    title: safeTitle,
    content: safeContent,
  };
}

export async function deleteCloudNote(uid: string, noteId: string): Promise<void> {
  const safeId = sanitizeDocId(noteId, 'note');
  const path = `users/${uid}/notes/${safeId}`;
  const noteRef = doc(db, 'users', uid, 'notes', safeId);

  try {
    await deleteDoc(noteRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCloudPractice(
  uid: string
): Promise<Record<string, PracticeRecord>> {
  const path = `users/${uid}/practice`;
  const q = query(
    collection(db, 'users', uid, 'practice'),
    where('ownerId', '==', uid),
    limit(100)
  );

  try {
    const snap = await getDocs(q);
    const records: Record<string, PracticeRecord> = {};
    for (const d of snap.docs) {
      const data = d.data();
      records[d.id] = {
        challengeId: d.id,
        languageId: sanitizeLanguage(data.languageId),
        completed: Boolean(data.completed),
        attempts:
          typeof data.attempts === 'number'
            ? Math.max(1, Math.min(10000, Math.round(data.attempts)))
            : 1,
        lastAnswer: typeof data.lastAnswer === 'string' ? data.lastAnswer.slice(0, 4000) : '',
        updatedAt: timestampToIso(data.updatedAt),
      };
    }
    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudPracticeRecord(
  uid: string,
  record: PracticeRecord
): Promise<void> {
  const safeId = sanitizeDocId(record.challengeId, 'challenge');
  const path = `users/${uid}/practice/${safeId}`;
  const practiceRef = doc(db, 'users', uid, 'practice', safeId);

  const safeLanguage = sanitizeLanguage(record.languageId);
  const safeCompleted = Boolean(record.completed);
  const safeAttempts = Math.max(1, Math.min(10000, Math.round(record.attempts || 1)));
  const safeLastAnswer = (record.lastAnswer ?? '').slice(0, 4000);

  let existingData: Record<string, unknown> | null = null;
  try {
    const existingSnap = await getDoc(practiceRef);
    existingData = existingSnap.exists() ? existingSnap.data() : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (existingData) {
    const prevAttempts =
      typeof existingData.attempts === 'number' && !Number.isNaN(existingData.attempts)
        ? Math.max(1, Math.min(10000, Math.round(existingData.attempts)))
        : 1;
    const mergedAttempts = Math.min(10000, Math.max(prevAttempts, safeAttempts));
    const mergedCompleted = Boolean(existingData.completed) || safeCompleted;

    try {
      await updateDoc(practiceRef, {
        completed: mergedCompleted,
        attempts: mergedAttempts,
        lastAnswer: safeLastAnswer,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  } else {
    try {
      await setDoc(practiceRef, {
        challengeId: safeId,
        ownerId: uid,
        languageId: safeLanguage,
        completed: safeCompleted,
        attempts: safeAttempts,
        lastAnswer: safeLastAnswer,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }
}

// ==================== KNOWLEDGE REPOSITORY (/users/{userId}/knowledge/{entryId}) ====================

export async function fetchCloudKnowledge(uid: string): Promise<KnowledgeEntry[]> {
  const path = `users/${uid}/knowledge`;
  const q = query(
    collection(db, 'users', uid, 'knowledge'),
    where('ownerId', '==', uid),
    limit(100)
  );

  try {
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        category: sanitizeKnowledgeCategory(data.category),
        sourceType: sanitizeKnowledgeSource(data.sourceType),
        sourceTitle:
          typeof data.sourceTitle === 'string' && data.sourceTitle.trim()
            ? data.sourceTitle.slice(0, 180)
            : 'Teknik Doküman',
        sourceRef:
          typeof data.sourceRef === 'string' &&
          !/^\s*(javascript|data|vbscript):/i.test(data.sourceRef)
            ? data.sourceRef.slice(0, 320)
            : '',
        title:
          typeof data.title === 'string' && data.title.trim()
            ? data.title.slice(0, 180)
            : 'Başlıksız Kayıt',
        summary:
          typeof data.summary === 'string' && data.summary.trim()
            ? data.summary.slice(0, 1200)
            : '-',
        content:
          typeof data.content === 'string' && data.content.trim()
            ? data.content.slice(0, 48000)
            : '-',
        tags: sanitizeBoundedStringList(data.tags, 15, 64),
        starred: Boolean(data.starred),
        isSeeded: Boolean(data.isSeeded),
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudKnowledgeEntry(
  uid: string,
  entry: KnowledgeEntry,
  knownExists?: boolean
): Promise<KnowledgeEntry> {
  const safeId = sanitizeDocId(entry.id, 'kb');
  const path = `users/${uid}/knowledge/${safeId}`;
  const entryRef = doc(db, 'users', uid, 'knowledge', safeId);

  const safeCategory = sanitizeKnowledgeCategory(entry.category);
  const safeSourceType = sanitizeKnowledgeSource(entry.sourceType);
  const safeSourceTitle = entry.sourceTitle.trim().slice(0, 180) || 'Teknik Doküman';
  const rawSourceRef = (entry.sourceRef ?? '').trim().slice(0, 320);
  const safeSourceRef = /^\s*(javascript|data|vbscript):/i.test(rawSourceRef) ? '' : rawSourceRef;
  const safeTitle = entry.title.trim().slice(0, 180) || 'Başlıksız Kayıt';
  const safeSummary = entry.summary.trim().slice(0, 1200) || safeTitle;
  const safeContent = entry.content.trim().slice(0, 48000) || '-';
  const safeTags = sanitizeBoundedStringList(entry.tags, 15, 64);
  const safeStarred = Boolean(entry.starred);
  const safeIsSeeded = Boolean(entry.isSeeded);

  let exists = knownExists ?? false;
  if (knownExists === undefined) {
    try {
      const existingSnap = await getDoc(entryRef);
      exists = existingSnap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  }

  if (exists) {
    try {
      await updateDoc(entryRef, {
        category: safeCategory,
        sourceType: safeSourceType,
        sourceTitle: safeSourceTitle,
        sourceRef: safeSourceRef,
        title: safeTitle,
        summary: safeSummary,
        content: safeContent,
        tags: safeTags,
        starred: safeStarred,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  } else {
    try {
      await setDoc(entryRef, {
        id: safeId,
        ownerId: uid,
        category: safeCategory,
        sourceType: safeSourceType,
        sourceTitle: safeSourceTitle,
        sourceRef: safeSourceRef,
        title: safeTitle,
        summary: safeSummary,
        content: safeContent,
        tags: safeTags,
        starred: safeStarred,
        isSeeded: safeIsSeeded,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }

  return {
    ...entry,
    id: safeId,
    category: safeCategory,
    sourceType: safeSourceType,
    sourceTitle: safeSourceTitle,
    sourceRef: safeSourceRef,
    title: safeTitle,
    summary: safeSummary,
    content: safeContent,
    tags: safeTags,
    starred: safeStarred,
    isSeeded: safeIsSeeded,
    updatedAt: new Date().toISOString(),
  };
}

export async function toggleCloudKnowledgeStar(
  uid: string,
  entryId: string,
  starred: boolean
): Promise<void> {
  const safeId = sanitizeDocId(entryId, 'kb');
  const path = `users/${uid}/knowledge/${safeId}`;
  const entryRef = doc(db, 'users', uid, 'knowledge', safeId);

  try {
    await updateDoc(entryRef, {
      starred: Boolean(starred),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCloudKnowledgeEntry(uid: string, entryId: string): Promise<void> {
  const safeId = sanitizeDocId(entryId, 'kb');
  const path = `users/${uid}/knowledge/${safeId}`;
  const entryRef = doc(db, 'users', uid, 'knowledge', safeId);

  try {
    await deleteDoc(entryRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncKnowledgeCorpusToCloud(
  uid: string,
  entries: KnowledgeEntry[],
  knownRemoteIds?: ReadonlySet<string>
): Promise<KnowledgeEntry[]> {
  const target = entries.slice(0, 100);
  const synced: KnowledgeEntry[] = [];
  const batchSize = 5;
  for (let i = 0; i < target.length; i += batchSize) {
    const chunk = target.slice(i, i + batchSize);
    const results = await Promise.all(
      chunk.map((entry) =>
        saveCloudKnowledgeEntry(
          uid,
          entry,
          knownRemoteIds ? knownRemoteIds.has(sanitizeDocId(entry.id, 'kb')) : undefined
        )
      )
    );
    synced.push(...results);
  }
  return synced;
}

export async function syncMissingKnowledgeToCloud(
  uid: string,
  curatedEntries: KnowledgeEntry[],
  remoteExisting: KnowledgeEntry[]
): Promise<KnowledgeEntry[]> {
  const remoteMap = new Map(remoteExisting.map((item) => [item.id, item]));
  const toSync: { entry: KnowledgeEntry; knownExists: boolean }[] = [];
  for (const pack of curatedEntries) {
    const remote = remoteMap.get(pack.id);
    if (!remote) {
      toSync.push({ entry: pack, knownExists: false });
    } else if (
      pack.content.length > remote.content.length + 80 ||
      (remote.isSeeded &&
        (pack.content !== remote.content ||
          pack.summary !== remote.summary ||
          pack.title !== remote.title))
    ) {
      // Preserve user's bookmark star when updating enriched curated content
      toSync.push({ entry: { ...pack, starred: remote.starred }, knownExists: true });
    }
  }

  const target = toSync.slice(0, 100);
  const synced: KnowledgeEntry[] = [];
  const batchSize = 5;
  for (let i = 0; i < target.length; i += batchSize) {
    const chunk = target.slice(i, i + batchSize);
    const results = await Promise.all(
      chunk.map((item) => saveCloudKnowledgeEntry(uid, item.entry, item.knownExists))
    );
    synced.push(...results);
  }
  return synced;
}

