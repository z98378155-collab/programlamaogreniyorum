import { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ArrowLeft, Focus, Moon, Palette, Pause, Play, Sun, Timer } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { AuthGateScreen } from './components/AuthGateScreen';
import { Header, WORKSPACE_NAV_ITEMS, type WorkspacePage } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeDirectory } from './components/HomeDirectory';
import { FundamentalsSection } from './components/FundamentalsSection';
import { LessonsSection } from './components/LessonsSection';
import { AlgorithmStudio } from './components/AlgorithmStudio';
import { TypeConversionLab } from './components/TypeConversionLab';
import { InteractiveToolsSection } from './components/InteractiveToolsSection';
import { SoftwareEngineeringSection } from './components/SoftwareEngineeringSection';
import { CyberSecuritySection } from './components/CyberSecuritySection';
import { ProgrammingToolsSection } from './components/ProgrammingToolsSection';
import { BugHuntStudio } from './components/BugHuntStudio';
import { PracticeStudio } from './components/PracticeStudio';
import { MasteryRoadmapSection } from './components/MasteryRoadmapSection';
import { StudyNotesSection, type NoteDraft } from './components/StudyNotesSection';
import { KnowledgeBankSection } from './components/KnowledgeBankSection';
import { LinuxGuideSection } from './components/LinuxGuideSection';
import {
  FullStackAcademySection,
  type FullStackSubTab,
} from './components/FullStackAcademySection';
import {
  ALL_FULLSTACK_CHECKLIST_IDS,
  type FullStackTrackId,
} from './data/fullStackCurriculum';
import { RestApiLabSection } from './components/RestApiLabSection';
import { SqlDatabaseStudio } from './components/SqlDatabaseStudio';
import { BackendInterviewSection } from './components/BackendInterviewSection';
import { BackendToolboxSection } from './components/BackendToolboxSection';
import { BackendCareerSection } from './components/BackendCareerSection';
import { LanguageCodingGuide } from './components/LanguageCodingGuide';
import { CommandPalette } from './components/CommandPalette';
import { CheatSheetModal } from './components/CheatSheetModal';
import { PomodoroModal, usePomodoroTimer } from './components/PomodoroStudio';
import { OfflineIndicator } from './components/PWAInstallButton';
import {
  AppearanceStudioModal,
  DEFAULT_APPEARANCE,
  type AppearanceSettings,
} from './components/AppearanceStudioModal';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from './data/languages';
import type { LessonChapter } from './data/lessons';
import { PRACTICE_CHALLENGES, type PracticeChallenge } from './data/practice';
import {
  deleteStudyNote,
  fetchPracticeProgress,
  fetchReadChapters,
  fetchRoadmapProgress,
  fetchStudyNotes,
  loadLocalNotes,
  loadLocalProgress,
  loadLocalRoadmap,
  loadReadChapters,
  persistPracticeRecord,
  persistReadChapter,
  persistRoadmapMilestone,
  saveLocalNotes,
  saveLocalProgress,
  saveLocalRoadmap,
  saveReadChapters,
  upsertStudyNote,
  type PracticeRecord,
  type StudyNote,
} from './lib/storage';
import {
  buildCuratedKnowledgeCorpus,
  type KnowledgeEntry,
} from './data/knowledgeRepository';
import {
  auth,
  isFirestoreOfflineError,
  signInWithGoogle,
  signOutFromGoogle,
} from './lib/firebase';
import {
  buildUserProfileSeed,
  deleteCloudKnowledgeEntry,
  deleteCloudNote,
  ensureCloudUserProfile,
  fetchCloudKnowledge,
  fetchCloudNotes,
  fetchCloudPractice,
  sanitizeDocId,
  saveCloudKnowledgeEntry,
  saveCloudNote,
  saveCloudPracticeRecord,
  syncKnowledgeCorpusToCloud,
  syncMissingKnowledgeToCloud,
  toggleCloudKnowledgeStar,
  updateCloudUserProfile,
} from './lib/firebaseStorage';

const THEME_STORAGE_KEY = 'kodatolyesi_theme';
const STARRED_STORAGE_KEY = 'kodatolyesi_starred_chapters';
const APPEARANCE_STORAGE_KEY = 'kodatolyesi_appearance_v1';
const CYBER_READ_STORAGE_KEY = 'kodatolyesi_cyber_read_v1';
const KNOWLEDGE_LOCAL_KEY = 'kodatolyesi_knowledge_local_v1';
const OFFLINE_WORKSPACE_KEY = 'kodatolyesi_offline_workspace_v1';
const LAST_VERIFIED_KEY = 'kodatolyesi_last_verified_v1';

type LessonsSubTab = 'rehber' | 'konular' | 'temeller' | 'algoritmalar';
type PracticeSubTab = 'bughunt' | 'pratik';
type ToolsSubTab = 'donusum' | 'araclar' | 'uygulamalar' | 'notlar';
type BackendLabSubTab = 'api' | 'sql' | 'interview' | 'toolbox' | 'career';

interface NavHistoryEntry {
  page: WorkspacePage;
  lessonsSubTab: LessonsSubTab;
  practiceSubTab: PracticeSubTab;
  toolsSubTab: ToolsSubTab;
  backendLabSubTab: BackendLabSubTab;
}

function loadInitialTheme(): boolean {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

function loadAppearanceSettings(): AppearanceSettings {
  try {
    const raw = window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (!raw) return DEFAULT_APPEARANCE;
    const parsed = JSON.parse(raw) as Partial<AppearanceSettings>;
    return {
      fontSizePx:
        typeof parsed.fontSizePx === 'number'
          ? Math.max(13, Math.min(24, parsed.fontSizePx))
          : DEFAULT_APPEARANCE.fontSizePx,
      palette: parsed.palette ?? DEFAULT_APPEARANCE.palette,
      fontStyle: parsed.fontStyle ?? DEFAULT_APPEARANCE.fontStyle,
      lineSpacing: parsed.lineSpacing ?? DEFAULT_APPEARANCE.lineSpacing,
    };
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

function loadStarredChapters(): string[] {
  try {
    const raw = window.localStorage.getItem(STARRED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadCyberModules(): string[] {
  try {
    const raw = window.localStorage.getItem(CYBER_READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadInitialKnowledgeEntries(): KnowledgeEntry[] {
  const curated = buildCuratedKnowledgeCorpus();
  try {
    const raw = window.localStorage.getItem(KNOWLEDGE_LOCAL_KEY);
    if (!raw) return curated;
    const saved = JSON.parse(raw) as KnowledgeEntry[];
    if (!Array.isArray(saved)) return curated;
    const savedMap = new Map(saved.map((e) => [e.id, e]));
    const mergedCurated = curated.map((pack) => {
      const cached = savedMap.get(pack.id);
      if (!cached) return pack;
      // If built-in corpus has newer or enriched content, adopt new pack while keeping user's star
      if (
        pack.updatedAt > (cached.updatedAt ?? '') ||
        pack.content !== cached.content ||
        pack.summary !== cached.summary ||
        pack.title !== cached.title
      ) {
        return { ...pack, starred: cached.starred };
      }
      return cached;
    });
    const curatedIds = new Set(curated.map((c) => c.id));
    const customEntries = saved.filter((e) => !curatedIds.has(e.id));
    return [...customEntries, ...mergedCurated];
  } catch {
    return curated;
  }
}

function saveLocalKnowledgeEntries(entries: KnowledgeEntry[]): void {
  try {
    window.localStorage.setItem(KNOWLEDGE_LOCAL_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  // Clean Single-Focus Workspace Navigation + Back History
  const [activePage, setActivePage] = useState<WorkspacePage>('home');
  const [lessonsSubTab, setLessonsSubTab] = useState<LessonsSubTab>('rehber');
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>('bughunt');
  const [toolsSubTab, setToolsSubTab] = useState<ToolsSubTab>('donusum');
  const [backendLabSubTab, setBackendLabSubTab] = useState<BackendLabSubTab>('api');
  const [navHistory, setNavHistory] = useState<NavHistoryEntry[]>([]);

  const [activeLanguage, setActiveLanguage] = useState<LanguageId>('csharp');
  const [progress, setProgress] = useState<Record<string, PracticeRecord>>(() =>
    loadLocalProgress()
  );
  const [notes, setNotes] = useState<StudyNote[]>(() => loadLocalNotes());
  const [readChapters, setReadChapters] = useState<string[]>(() => loadReadChapters());
  const [starredChapters, setStarredChapters] = useState<string[]>(() => loadStarredChapters());
  const [completedMilestones, setCompletedMilestones] = useState<string[]>(() =>
    loadLocalRoadmap()
  );
  const [completedCyberModules, setCompletedCyberModules] = useState<string[]>(() =>
    loadCyberModules()
  );
  const [knowledgeEntries, setKnowledgeEntries] = useState<KnowledgeEntry[]>(() =>
    loadInitialKnowledgeEntries()
  );
  const [cloudKnowledgeIds, setCloudKnowledgeIds] = useState<Set<string>>(() => new Set());
  const [syncingCorpus, setSyncingCorpus] = useState<boolean>(false);
  const [draftNote, setDraftNote] = useState<NoteDraft | null>(null);

  // Firebase Auth & Cloud Sync State
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authBusy, setAuthBusy] = useState<boolean>(false);
  const [offlineWorkspaceMode, setOfflineWorkspaceMode] = useState<boolean>(() => {
    try {
      const explicitOffline = window.localStorage.getItem(OFFLINE_WORKSPACE_KEY) === '1';
      const hadVerifiedOffline =
        typeof navigator !== 'undefined' &&
        navigator.onLine === false &&
        window.localStorage.getItem(LAST_VERIFIED_KEY) === '1';
      return explicitOffline || hadVerifiedOffline;
    } catch {
      return false;
    }
  });
  const cloudHydratedRef = useRef<boolean>(false);

  // Studio Modes & Modals
  const [isDark, setIsDark] = useState<boolean>(() => loadInitialTheme());
  const [appearance, setAppearance] = useState<AppearanceSettings>(() =>
    loadAppearanceSettings()
  );
  const [zenMode, setZenMode] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState<boolean>(false);
  const [appearanceOpen, setAppearanceOpen] = useState<boolean>(false);
  const [pomodoroOpen, setPomodoroOpen] = useState<boolean>(false);
  const [requestedChapterId, setRequestedChapterId] = useState<string | null>(null);
  const [requestedAlgorithmId, setRequestedAlgorithmId] = useState<string | null>(null);
  const [requestedKnowledgeEntryId, setRequestedKnowledgeEntryId] = useState<string | null>(null);
  const [requestedSEChapterId, setRequestedSEChapterId] = useState<string | null>(null);
  const [requestedCyberModuleId, setRequestedCyberModuleId] = useState<string | null>(null);
  const [activeHomeTrack, setActiveHomeTrack] = useState<FullStackTrackId>('react');
  const [requestedFullStackTrack, setRequestedFullStackTrack] =
    useState<FullStackTrackId | null>(null);
  const [requestedFullStackTab, setRequestedFullStackTab] =
    useState<FullStackSubTab | null>(null);
  const pomodoro = usePomodoroTimer();

  // Keep latest local state snapshot in a ref for clean sign-in hydration
  const latestStateRef = useRef({
    activeLanguage,
    isDark,
    appearance,
    readChapters,
    starredChapters,
    completedMilestones,
    completedCyberModules,
    notes,
    progress,
  });
  latestStateRef.current = {
    activeLanguage,
    isDark,
    appearance,
    readChapters,
    starredChapters,
    completedMilestones,
    completedCyberModules,
    notes,
    progress,
  };

  // Sync Editorial Night Mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  // Sync Punto (font-size), Color Palette, Font Style, and Line Spacing on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${appearance.fontSizePx}px`;
    root.setAttribute('data-palette', appearance.palette);
    root.setAttribute('data-font', appearance.fontStyle);
    root.setAttribute('data-spacing', appearance.lineSpacing);
    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance));
    } catch {
      // Ignore storage quota errors
    }
  }, [appearance]);

  // Persist Starred Chapters & Cybersecurity Modules locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STARRED_STORAGE_KEY, JSON.stringify(starredChapters));
    } catch {
      // Ignore storage quota errors
    }
  }, [starredChapters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CYBER_READ_STORAGE_KEY, JSON.stringify(completedCyberModules));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedCyberModules]);

  // Firebase Auth listener & automatic local-to-cloud sync with offline resilience
  useEffect(() => {
    let active = true;
    let currentUser: User | null = null;
    let hydrating = false;

    const hydrateCloudForUser = async (user: User, isRetry = false) => {
      if (!active || hydrating) return;
      hydrating = true;
      const snap = latestStateRef.current;

      try {
        const localSeed = buildUserProfileSeed(user, {
          activeLanguage: snap.activeLanguage,
          isDark: snap.isDark,
          appearance: snap.appearance,
          readChapters: snap.readChapters,
          starredChapters: snap.starredChapters,
          completedMilestones: snap.completedMilestones,
          completedCyberModules: snap.completedCyberModules,
        });

        // 1. Ensure parent /users/{uid} exists before reading subcollections
        const { profile: remoteProfile, existed } = await ensureCloudUserProfile(
          user,
          localSeed
        );
        if (!active) return;

        // 2. Fetch cloud notes, practice records, and knowledge repository in parallel
        const [remoteNotes, remotePractice, remoteKnowledge] = await Promise.all([
          fetchCloudNotes(user.uid),
          fetchCloudPractice(user.uid),
          fetchCloudKnowledge(user.uid),
        ]);
        if (!active) return;

        // Merge Firestore knowledge documents with curated corpus & auto-persist missing packs
        const curatedCorpus = buildCuratedKnowledgeCorpus();
        let syncedCloudEntries: KnowledgeEntry[] = [];
        try {
          syncedCloudEntries = await syncMissingKnowledgeToCloud(
            user.uid,
            curatedCorpus,
            remoteKnowledge
          );
        } catch (kbErr) {
          if (!isFirestoreOfflineError(kbErr)) {
            console.error('Otomatik bilgi bankası bulut aktarımı atlandı:', kbErr);
          }
        }
        if (!active) return;

        const allCloudKnowledge = [
          ...remoteKnowledge.filter(
            (r) => !syncedCloudEntries.some((s) => s.id === r.id)
          ),
          ...syncedCloudEntries,
        ];
        const remoteKbMap = new Map(allCloudKnowledge.map((k) => [k.id, k]));
        setCloudKnowledgeIds(new Set(allCloudKnowledge.map((k) => k.id)));
        setKnowledgeEntries((prev) => {
          const prevIds = new Set(prev.map((e) => e.id));
          const updatedPrev = prev.map((item) => remoteKbMap.get(item.id) ?? item);
          const remoteOnly = allCloudKnowledge.filter((k) => !prevIds.has(k.id));
          const merged = [...remoteOnly, ...updatedPrev];
          saveLocalKnowledgeEntries(merged);
          return merged;
        });
        if (syncedCloudEntries.length > 0 && active) {
          toast.success(
            `${syncedCloudEntries.length} yeni/güncel doküman bulut veritabanıyla otomatik senkronize edildi (${allCloudKnowledge.length}/${curatedCorpus.length})`
          );
        }

        // 3. Merge progress lists (union of remote + local)
        const mergedRead = Array.from(
          new Set([...remoteProfile.readChapters, ...snap.readChapters])
        ).slice(0, 150);
        const mergedStarred = Array.from(
          new Set([...remoteProfile.starredChapters, ...snap.starredChapters])
        ).slice(0, 150);
        const mergedMilestones = Array.from(
          new Set([...remoteProfile.completedMilestones, ...snap.completedMilestones])
        ).slice(0, 150);
        const mergedCyber = Array.from(
          new Set([...remoteProfile.completedCyberModules, ...snap.completedCyberModules])
        ).slice(0, 120);

        if (existed) {
          setActiveLanguage(remoteProfile.activeLanguage);
          setIsDark(remoteProfile.theme === 'dark');
          setAppearance({
            palette: remoteProfile.palette,
            fontSizePx: remoteProfile.fontSizePx,
            fontStyle: remoteProfile.fontStyle,
            lineSpacing: remoteProfile.lineSpacing,
          });
        }

        setReadChapters(mergedRead);
        setStarredChapters(mergedStarred);
        setCompletedMilestones(mergedMilestones);
        setCompletedCyberModules(mergedCyber);
        saveReadChapters(mergedRead);
        saveLocalRoadmap(mergedMilestones);

        const hasExtraLocalProgress =
          existed &&
          (mergedRead.length > remoteProfile.readChapters.length ||
            mergedStarred.length > remoteProfile.starredChapters.length ||
            mergedMilestones.length > remoteProfile.completedMilestones.length ||
            mergedCyber.length > remoteProfile.completedCyberModules.length);

        if (hasExtraLocalProgress) {
          await updateCloudUserProfile(user.uid, {
            readChapters: mergedRead,
            starredChapters: mergedStarred,
            completedMilestones: mergedMilestones,
            completedCyberModules: mergedCyber,
          });
        }

        // 4. Merge study notes & upload local-only notes
        const remoteNoteIds = new Set(remoteNotes.map((n) => n.id));
        const localOnlyNotes = snap.notes
          .filter((n) => !remoteNoteIds.has(sanitizeDocId(n.id, 'note')))
          .slice(0, 20);

        const uploadedNotes: StudyNote[] = [];
        for (const localNote of localOnlyNotes) {
          const saved = await saveCloudNote(user.uid, localNote);
          uploadedNotes.push(saved);
        }

        const mergedNotes = [...remoteNotes, ...uploadedNotes].sort((a, b) =>
          b.updatedAt.localeCompare(a.updatedAt)
        );
        if (active) {
          setNotes(mergedNotes);
          saveLocalNotes(mergedNotes);
        }

        // 5. Merge practice records & upload local-only or higher-progress ones
        const mergedPractice: Record<string, PracticeRecord> = { ...remotePractice };
        const toUploadPractice: PracticeRecord[] = [];
        for (const [key, localRec] of Object.entries(snap.progress)) {
          const safeKey = sanitizeDocId(key, 'challenge');
          const remoteRec = mergedPractice[safeKey];
          if (!remoteRec) {
            const normalized = { ...localRec, challengeId: safeKey };
            mergedPractice[safeKey] = normalized;
            toUploadPractice.push(normalized);
          } else if (
            (localRec.completed && !remoteRec.completed) ||
            localRec.attempts > remoteRec.attempts
          ) {
            const combined: PracticeRecord = {
              ...remoteRec,
              completed: remoteRec.completed || localRec.completed,
              attempts: Math.max(remoteRec.attempts, localRec.attempts),
              lastAnswer: localRec.lastAnswer || remoteRec.lastAnswer,
              updatedAt: localRec.updatedAt,
            };
            mergedPractice[safeKey] = combined;
            toUploadPractice.push(combined);
          }
        }

        for (const rec of toUploadPractice.slice(0, 30)) {
          await saveCloudPracticeRecord(user.uid, rec);
        }

        if (active) {
          setProgress(mergedPractice);
          saveLocalProgress(mergedPractice);
          cloudHydratedRef.current = true;
          if (isRetry) {
            toast.success('Bulut bağlantısı sağlandı ve verilerin eşitlendi');
          }
        }
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          if (active && !isRetry) {
            toast('Çevrimdışı mod: yerel verilerinle çalışabilirsin, bağlantı kurulunca otomatik eşitlenecek');
          }
        } else {
          console.error('Bulut senkronizasyonu başarısız:', error);
          if (active) {
            toast.error('Bulut verileri yüklenirken bir sorun oluştu');
          }
        }
      } finally {
        hydrating = false;
      }
    };

    const handleOnline = () => {
      if (currentUser && currentUser.emailVerified && !cloudHydratedRef.current) {
        void hydrateCloudForUser(currentUser, true);
      }
    };

    const handleOfflineReadyNotice = () => {
      toast.success(
        'Çevrimdışı mod hazır — internet ve mobil veri kapalıyken de tüm derslere erişebilirsin'
      );
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('kodatolyesi:offline-ready', handleOfflineReadyNotice);

    // Ensure airplane mode never stalls the initial loading screen
    const offlineFallbackTimer = window.setTimeout(() => {
      if (active && typeof navigator !== 'undefined' && navigator.onLine === false) {
        setAuthReady(true);
      }
    }, 1200);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!active) return;
      window.clearTimeout(offlineFallbackTimer);
      currentUser = user;
      setFirebaseUser(user);
      setAuthReady(true);

      if (!user || !user.emailVerified) {
        cloudHydratedRef.current = false;
        setCloudKnowledgeIds(new Set());
        return;
      }

      try {
        window.localStorage.setItem(LAST_VERIFIED_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      cloudHydratedRef.current = false;
      void hydrateCloudForUser(user, false);
    });

    return () => {
      active = false;
      window.clearTimeout(offlineFallbackTimer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('kodatolyesi:offline-ready', handleOfflineReadyNotice);
      unsubscribe();
    };
  }, []);

  // Debounced sync of appearance, theme, and activeLanguage to Firestore when signed in
  useEffect(() => {
    if (!firebaseUser || !firebaseUser.emailVerified || !cloudHydratedRef.current) return;
    const uid = firebaseUser.uid;
    const timer = window.setTimeout(() => {
      void updateCloudUserProfile(uid, {
        activeLanguage,
        theme: isDark ? 'dark' : 'light',
        palette: appearance.palette,
        fontSizePx: appearance.fontSizePx,
        fontStyle: appearance.fontStyle,
        lineSpacing: appearance.lineSpacing,
      }).catch((err) => {
        console.error('Tercihler buluta kaydedilemedi:', err);
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [firebaseUser, activeLanguage, isDark, appearance]);

  // Exit Zen Mode with Escape when modals are closed
  useEffect(() => {
    if (!zenMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' &&
        !paletteOpen &&
        !cheatSheetOpen &&
        !appearanceOpen &&
        !pomodoroOpen
      ) {
        setZenMode(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zenMode, paletteOpen, cheatSheetOpen, appearanceOpen, pomodoroOpen]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchPracticeProgress(),
      fetchStudyNotes(),
      fetchReadChapters(),
      fetchRoadmapProgress(),
    ]).then(([remoteProgress, remoteNotes, remoteChapters, remoteRoadmap]) => {
      if (!active || cloudHydratedRef.current) return;
      setProgress(remoteProgress);
      setNotes(remoteNotes);
      setReadChapters(remoteChapters);
      setCompletedMilestones(remoteRoadmap);
    });
    return () => {
      active = false;
    };
  }, []);

  const completedCount = Object.values(progress).filter((r) => r.completed).length;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasVerifiedSession = Boolean(firebaseUser && firebaseUser.emailVerified);
  const hasWorkspaceAccess = hasVerifiedSession || offlineWorkspaceMode;

  const handleContinueOffline = () => {
    setOfflineWorkspaceMode(true);
    try {
      window.localStorage.setItem(OFFLINE_WORKSPACE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    toast.success('Çevrimdışı çalışma alanı açıldı — tüm dersler ve kod editörü internet olmadan da aktif');
  };

  const pushCurrentToHistory = (
    nextPage: WorkspacePage,
    nextLessons?: LessonsSubTab,
    nextPractice?: PracticeSubTab,
    nextTools?: ToolsSubTab,
    nextBackendLab?: BackendLabSubTab
  ) => {
    const targetLessons = nextLessons ?? lessonsSubTab;
    const targetPractice = nextPractice ?? practiceSubTab;
    const targetTools = nextTools ?? toolsSubTab;
    const targetBackendLab = nextBackendLab ?? backendLabSubTab;
    const isSameView =
      nextPage === activePage &&
      (nextPage !== 'lessons' || targetLessons === lessonsSubTab) &&
      (nextPage !== 'practice' || targetPractice === practiceSubTab) &&
      (nextPage !== 'tools' || targetTools === toolsSubTab) &&
      (nextPage !== 'backend-lab' || targetBackendLab === backendLabSubTab);

    if (isSameView) return;

    setNavHistory((prev) => [
      ...prev.slice(-24),
      {
        page: activePage,
        lessonsSubTab,
        practiceSubTab,
        toolsSubTab,
        backendLabSubTab,
      },
    ]);
  };

  const handleGoBack = () => {
    if (zenMode) {
      setZenMode(false);
      return;
    }
    if (navHistory.length > 0) {
      const previous = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, -1));
      setActivePage(previous.page);
      setLessonsSubTab(previous.lessonsSubTab);
      setPracticeSubTab(previous.practiceSubTab);
      setToolsSubTab(previous.toolsSubTab);
      setBackendLabSubTab(previous.backendLabSubTab);
      scrollToTop();
      return;
    }
    if (activePage !== 'home') {
      setActivePage('home');
      scrollToTop();
    }
  };

  const handleSelectPage = (page: WorkspacePage) => {
    if (!hasWorkspaceAccess) {
      toast.error('Bu sekmeye erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
      return;
    }
    if (zenMode) setZenMode(false);
    pushCurrentToHistory(page);
    setActivePage(page);
    scrollToTop();
  };

  const handleOpenArea = (page: WorkspacePage, subTab?: string) => {
    if (!hasWorkspaceAccess) {
      toast.error('Bu alana erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
      return;
    }
    if (zenMode) setZenMode(false);
    const nextLessons = page === 'lessons' && subTab ? (subTab as LessonsSubTab) : undefined;
    const nextPractice = page === 'practice' && subTab ? (subTab as PracticeSubTab) : undefined;
    const nextTools = page === 'tools' && subTab ? (subTab as ToolsSubTab) : undefined;
    const nextBackendLab =
      page === 'backend-lab' && subTab ? (subTab as BackendLabSubTab) : undefined;
    pushCurrentToHistory(page, nextLessons, nextPractice, nextTools, nextBackendLab);
    setActivePage(page);
    if (nextLessons) {
      setLessonsSubTab(nextLessons);
    } else if (nextPractice) {
      setPracticeSubTab(nextPractice);
    } else if (nextTools) {
      setToolsSubTab(nextTools);
    } else if (nextBackendLab) {
      setBackendLabSubTab(nextBackendLab);
    }
    scrollToTop();
  };

  const routeSectionId = (sectionId: string, lang?: LanguageId) => {
    if (!hasWorkspaceAccess) {
      toast.error('İçeriklere erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
      return;
    }
    if (zenMode) setZenMode(false);
    if (lang) setActiveLanguage(lang);

    switch (sectionId) {
      case 'konu-anlatimi':
        pushCurrentToHistory('lessons', 'konular');
        setActivePage('lessons');
        setLessonsSubTab('konular');
        break;
      case 'temel-kavramlar':
        pushCurrentToHistory('lessons', 'temeller');
        setActivePage('lessons');
        setLessonsSubTab('temeller');
        break;
      case 'algoritmalar':
        pushCurrentToHistory('lessons', 'algoritmalar');
        setActivePage('lessons');
        setLessonsSubTab('algoritmalar');
        break;
      case 'siber-guvenlik':
        pushCurrentToHistory('cyber');
        setActivePage('cyber');
        break;
      case 'yazilim-muhendisligi':
        pushCurrentToHistory('engineering');
        setActivePage('engineering');
        break;
      case 'hata-avi':
        pushCurrentToHistory('practice', undefined, 'bughunt');
        setActivePage('practice');
        setPracticeSubTab('bughunt');
        break;
      case 'pratik':
        pushCurrentToHistory('practice', undefined, 'pratik');
        setActivePage('practice');
        setPracticeSubTab('pratik');
        break;
      case 'tur-donusumleri':
        pushCurrentToHistory('tools', undefined, undefined, 'donusum');
        setActivePage('tools');
        setToolsSubTab('donusum');
        break;
      case 'araclar':
        pushCurrentToHistory('tools', undefined, undefined, 'araclar');
        setActivePage('tools');
        setToolsSubTab('araclar');
        break;
      case 'uygulamalar':
        pushCurrentToHistory('apps');
        setActivePage('apps');
        break;
      case 'yol-haritasi':
      case 'notlarim':
        pushCurrentToHistory('tools', undefined, undefined, 'notlar');
        setActivePage('tools');
        setToolsSubTab('notlar');
        break;
      default:
        pushCurrentToHistory('home');
        setActivePage('home');
        break;
    }
    scrollToTop();
  };

  const handleToggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      toast(next ? 'Editoryal Gece Modu açıldı' : 'Gül-Alabaster Aydınlık Tema açıldı');
      return next;
    });
  };

  const handleToggleZen = () => {
    setZenMode((prev) => {
      const next = !prev;
      if (next) {
        setActivePage('lessons');
        setLessonsSubTab('konular');
        toast('Odak Modu (Zen Mode) aktif — çıkmak için Esc tuşuna basabilirsin');
        scrollToTop();
      }
      return next;
    });
  };

  const handleSignIn = async () => {
    if (authBusy) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      toast('Şu an internet yok — çevrimdışı modda tüm derslerle çalışmaya devam edebilirsin');
      return;
    }
    setAuthBusy(true);
    try {
      const user = await signInWithGoogle();
      toast.success(
        `Hoş geldin ${(user.displayName ?? '').split(' ')[0] || 'Mühendis'}! Verilerin bulut veritabanına senkronize ediliyor.`
      );
    } catch (error) {
      const code = (error as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        toast('Giriş penceresi kapatıldı');
      } else if (code === 'auth/unauthorized-domain') {
        toast.error(
          `Bu alan adı (${window.location.hostname}) Firebase Yetkili Alan Adları listesinde değil. Firebase Console > Authentication > Settings > Authorized domains kısmına eklemelisin.`
        );
      } else if (code === 'auth/popup-blocked') {
        toast.error('Tarayıcı giriş penceresini engelledi. Adres çubuğundan açılır pencerelere izin verip tekrar dene.');
      } else {
        console.error('Google giriş hatası:', error);
        toast.error('Google ile giriş yapılamadı, tekrar deneyebilirsin');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      cloudHydratedRef.current = false;
      await signOutFromGoogle();
      toast('Oturum kapatıldı — çalışmaların yerel olarak korunuyor');
    } catch (error) {
      console.error('Çıkış hatası:', error);
      toast.error('Oturum kapatılırken bir sorun oluştu');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRecordPractice = (
    challenge: PracticeChallenge,
    isCorrect: boolean,
    answer: string
  ) => {
    const safeChallengeId = sanitizeDocId(challenge.id, 'challenge');
    const existing = progress[safeChallengeId] ?? progress[challenge.id];
    const nextRecord: PracticeRecord = {
      challengeId: safeChallengeId,
      languageId: challenge.languageId,
      completed: Boolean(existing?.completed || isCorrect),
      attempts: Math.min(10000, (existing?.attempts ?? 0) + 1),
      lastAnswer: answer.slice(0, 4000),
      updatedAt: new Date().toISOString(),
    };
    setProgress((prev) => ({ ...prev, [safeChallengeId]: nextRecord }));
    void persistPracticeRecord(nextRecord);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void saveCloudPracticeRecord(firebaseUser.uid, nextRecord).catch((err) => {
        console.error('Pratik kaydı buluta yazılamadı:', err);
      });
    }
    if (isCorrect && !existing?.completed) {
      toast.success(`Tebrikler! "${challenge.title}" tamamlandı`);
    }
  };

  const handleSaveNote = (note: StudyNote) => {
    const safeNote: StudyNote = {
      ...note,
      id: sanitizeDocId(note.id, 'note'),
      title: note.title.trim().slice(0, 160) || 'Başlıksız Not',
      content: note.content.trim().slice(0, 8000) || '-',
    };
    setNotes((prev) => [safeNote, ...prev.filter((n) => n.id !== safeNote.id)]);
    void upsertStudyNote(safeNote);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void saveCloudNote(firebaseUser.uid, safeNote).catch((err) => {
        console.error('Not buluta kaydedilemedi:', err);
        toast.error('Not yerel kaydedildi ancak bulut senkronizasyonu başarısız oldu');
      });
    }
    toast.success('Çalışma notun kaydedildi');
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
    void deleteStudyNote(noteId);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void deleteCloudNote(firebaseUser.uid, noteId).catch((err) => {
        console.error('Not buluttan silinemedi:', err);
      });
    }
    toast('Not silindi');
  };

  const handleToggleReadChapter = (chapter: LessonChapter) => {
    const currentlyRead = readChapters.includes(chapter.id);
    const nextCompleted = !currentlyRead;
    const nextList = nextCompleted
      ? Array.from(new Set([...readChapters, chapter.id])).slice(0, 150)
      : readChapters.filter((id) => id !== chapter.id);
    setReadChapters(nextList);
    void persistReadChapter(chapter.id, chapter.languageId, nextCompleted);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void updateCloudUserProfile(firebaseUser.uid, { readChapters: nextList }).catch((err) => {
        console.error('Okunan konular buluta yazılamadı:', err);
      });
    }
    if (nextCompleted) {
      toast.success(`"${chapter.title}" tamamlandı olarak işaretlendi`);
    }
  };

  const handleToggleStarChapter = (chapter: LessonChapter) => {
    const exists = starredChapters.includes(chapter.id);
    const nextList = exists
      ? starredChapters.filter((id) => id !== chapter.id)
      : Array.from(new Set([...starredChapters, chapter.id])).slice(0, 150);
    setStarredChapters(nextList);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void updateCloudUserProfile(firebaseUser.uid, { starredChapters: nextList }).catch((err) => {
        console.error('Yıldızlı konular buluta yazılamadı:', err);
      });
    }
    toast(exists ? 'Yıldızlı başlıklardan çıkarıldı' : `"${chapter.title}" yıldızlandı`);
  };

  const handleToggleMilestone = (milestoneId: string) => {
    const currentlyDone = completedMilestones.includes(milestoneId);
    const nextDone = !currentlyDone;
    const nextList = nextDone
      ? Array.from(new Set([...completedMilestones, milestoneId])).slice(0, 150)
      : completedMilestones.filter((id) => id !== milestoneId);
    setCompletedMilestones(nextList);
    void persistRoadmapMilestone(milestoneId, nextDone);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void updateCloudUserProfile(firebaseUser.uid, { completedMilestones: nextList }).catch(
        (err) => {
          console.error('Yol haritası buluta yazılamadı:', err);
        }
      );
    }
  };

  const handleChangeCyberModules = (nextIds: string[]) => {
    const bounded = Array.from(new Set(nextIds)).slice(0, 120);
    setCompletedCyberModules(bounded);
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void updateCloudUserProfile(firebaseUser.uid, { completedCyberModules: bounded }).catch(
        (err) => {
          console.error('Siber güvenlik ilerlemesi buluta yazılamadı:', err);
        }
      );
    }
  };

  const handleCreateNoteFromChapter = (chapter: LessonChapter) => {
    if (zenMode) setZenMode(false);
    setDraftNote({
      languageId: chapter.languageId,
      title: `${LANGUAGES[chapter.languageId].name} — ${chapter.title}`,
      content: chapter.keyTakeaways.map((k, idx) => `${idx + 1}. ${k}`).join('\n'),
      nonce: Date.now(),
    });
    pushCurrentToHistory('tools', undefined, undefined, 'notlar');
    setActivePage('tools');
    setToolsSubTab('notlar');
    scrollToTop();
  };

  const handleNavigateChapter = (languageId: LanguageId, chapterId: string) => {
    setActiveLanguage(languageId);
    setRequestedChapterId(chapterId);
    pushCurrentToHistory('lessons', 'konular');
    setActivePage('lessons');
    setLessonsSubTab('konular');
    scrollToTop();
  };

  const handleNavigateAlgorithm = (languageId: LanguageId, algorithmId: string) => {
    if (zenMode) setZenMode(false);
    setActiveLanguage(languageId);
    setRequestedAlgorithmId(algorithmId);
    pushCurrentToHistory('lessons', 'algoritmalar');
    setActivePage('lessons');
    setLessonsSubTab('algoritmalar');
    scrollToTop();
  };

  const handleNavigateSEChapter = (chapterId: string) => {
    if (zenMode) setZenMode(false);
    setRequestedSEChapterId(chapterId);
    pushCurrentToHistory('engineering');
    setActivePage('engineering');
    scrollToTop();
  };

  const handleNavigateCyberModule = (moduleId: string) => {
    if (zenMode) setZenMode(false);
    setRequestedCyberModuleId(moduleId);
    pushCurrentToHistory('cyber');
    setActivePage('cyber');
    scrollToTop();
  };

  const handleSyncKnowledgeCorpus = async () => {
    if (!firebaseUser || !firebaseUser.emailVerified || syncingCorpus) return;
    setSyncingCorpus(true);
    try {
      const snap = latestStateRef.current;
      const [synced] = await Promise.all([
        syncKnowledgeCorpusToCloud(
          firebaseUser.uid,
          knowledgeEntries,
          cloudKnowledgeIds
        ),
        updateCloudUserProfile(firebaseUser.uid, {
          activeLanguage: snap.activeLanguage,
          theme: snap.isDark ? 'dark' : 'light',
          palette: snap.appearance.palette,
          fontSizePx: snap.appearance.fontSizePx,
          fontStyle: snap.appearance.fontStyle,
          lineSpacing: snap.appearance.lineSpacing,
          readChapters: snap.readChapters,
          starredChapters: snap.starredChapters,
          completedMilestones: snap.completedMilestones,
          completedCyberModules: snap.completedCyberModules,
        }),
      ]);
      setCloudKnowledgeIds((prev) => {
        const next = new Set(prev);
        for (const item of synced) next.add(item.id);
        return next;
      });
      toast.success(
        `${synced.length} bilgi bankası dokümanı ve tüm çalışma ilerlemen bulut veritabanıyla senkronize edildi`
      );
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        toast('Şu an çevrimdışısın — dokümanlar yerel olarak hazır, internet bağlantısı kurulunca tekrar deneyebilirsin');
      } else {
        console.error('Bilgi bankası buluta aktarılamadı:', error);
        toast.error('Bilgi bankası veritabanına kaydedilirken bir sorun oluştu');
      }
    } finally {
      setSyncingCorpus(false);
    }
  };

  const handleSaveKnowledgeEntry = (entry: KnowledgeEntry) => {
    const safeEntry: KnowledgeEntry = {
      ...entry,
      id: sanitizeDocId(entry.id, 'kb'),
      title: entry.title.trim().slice(0, 180) || 'Başlıksız Kayıt',
      summary: entry.summary.trim().slice(0, 1200) || entry.title.trim().slice(0, 180),
      content: entry.content.trim().slice(0, 48000) || '-',
    };
    setKnowledgeEntries((prev) => {
      const exists = prev.some((e) => e.id === safeEntry.id);
      const next = exists
        ? prev.map((e) => (e.id === safeEntry.id ? safeEntry : e))
        : [safeEntry, ...prev];
      saveLocalKnowledgeEntries(next);
      return next;
    });
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      void saveCloudKnowledgeEntry(firebaseUser.uid, safeEntry)
        .then((saved) => {
          setCloudKnowledgeIds((prev) => new Set(prev).add(saved.id));
          toast.success('Bilgi kaydı Firestore veritabanına kaydedildi');
        })
        .catch((err) => {
          if (isFirestoreOfflineError(err)) {
            toast('Çevrimdışı mod: bilgi kaydı yerel olarak kaydedildi');
          } else {
            console.error('Bilgi kaydı buluta yazılamadı:', err);
            toast.error('Yerel kaydedildi ancak bulut kaydı başarısız oldu');
          }
        });
    } else {
      toast.success('Bilgi kaydı yerel olarak kaydedildi');
    }
  };

  const handleToggleKnowledgeStar = (entry: KnowledgeEntry) => {
    const nextStarred = !entry.starred;
    const updated: KnowledgeEntry = {
      ...entry,
      starred: nextStarred,
      updatedAt: new Date().toISOString(),
    };
    setKnowledgeEntries((prev) => {
      const next = prev.map((e) => (e.id === entry.id ? updated : e));
      saveLocalKnowledgeEntries(next);
      return next;
    });
    if (firebaseUser && firebaseUser.emailVerified && cloudHydratedRef.current) {
      if (cloudKnowledgeIds.has(entry.id)) {
        void toggleCloudKnowledgeStar(firebaseUser.uid, entry.id, nextStarred).catch((err) => {
          console.error('Yıldız durumu güncellenemedi:', err);
        });
      } else {
        void saveCloudKnowledgeEntry(firebaseUser.uid, updated)
          .then((saved) => setCloudKnowledgeIds((prev) => new Set(prev).add(saved.id)))
          .catch((err) => console.error('Bilgi kaydı buluta yazılamadı:', err));
      }
    }
  };

  const handleDeleteKnowledgeEntry = (entryId: string) => {
    setKnowledgeEntries((prev) => {
      const next = prev.filter((e) => e.id !== entryId);
      saveLocalKnowledgeEntries(next);
      return next;
    });
    if (firebaseUser && firebaseUser.emailVerified && cloudKnowledgeIds.has(entryId)) {
      void deleteCloudKnowledgeEntry(firebaseUser.uid, entryId)
        .then(() => {
          setCloudKnowledgeIds((prev) => {
            const next = new Set(prev);
            next.delete(entryId);
            return next;
          });
        })
        .catch((err) => console.error('Bilgi kaydı buluttan silinemedi:', err));
    }
    toast('Kişisel bilgi kaydı silindi');
  };

  // Compact Language Selector Bar shown cleanly inside language-specific workspaces
  const renderLanguageBar = () => (
    <div className="flex flex-wrap items-center gap-1">
      {LANGUAGE_ORDER.map((lid) => {
        const active = lid === activeLanguage;
        return (
          <button
            key={lid}
            type="button"
            onClick={() => setActiveLanguage(lid)}
            className={`px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
            }`}
          >
            {LANGUAGES[lid].name}
          </button>
        );
      })}
    </div>
  );

  if (!authReady || !hasWorkspaceAccess) {
    return (
      <>
        <Toaster position="bottom-right" richColors theme={isDark ? 'dark' : 'light'} />
        <OfflineIndicator />
        <AuthGateScreen
          authReady={authReady}
          authBusy={authBusy}
          unverifiedEmail={
            firebaseUser && !firebaseUser.emailVerified ? firebaseUser.email : null
          }
          isDark={isDark}
          onToggleDark={handleToggleDark}
          onSignIn={() => void handleSignIn()}
          onSignOut={() => void handleSignOut()}
          onContinueOffline={handleContinueOffline}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF9FB] text-[#1F1622]">
      <Toaster position="bottom-right" richColors theme={isDark ? 'dark' : 'light'} />
      <OfflineIndicator />

      {!zenMode ? (
        <Header
          activePage={activePage}
          onSelectPage={handleSelectPage}
          isDark={isDark}
          zenMode={zenMode}
          pomodoroTime={pomodoro.formattedTime}
          pomodoroRunning={pomodoro.isRunning}
          onToggleDark={handleToggleDark}
          onToggleZen={handleToggleZen}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenCheatSheet={() => setCheatSheetOpen(true)}
          onOpenAppearance={() => setAppearanceOpen(true)}
          onOpenPomodoro={() => setPomodoroOpen(true)}
          cloudUser={
            firebaseUser
              ? { displayName: firebaseUser.displayName, photoURL: firebaseUser.photoURL }
              : null
          }
          authBusy={authBusy}
          syncingCorpus={syncingCorpus}
          syncedDocsCount={cloudKnowledgeIds.size}
          totalDocsCount={knowledgeEntries.length}
          onSyncCloud={() => void handleSyncKnowledgeCorpus()}
          onSignIn={() => void handleSignIn()}
          onSignOut={() => void handleSignOut()}
        />
      ) : (
        <div className="sticky top-0 z-40 bg-[#FAF7F9]/90 backdrop-blur-lg border-b border-[#E6D7E1]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#881337] min-w-0">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Geri</span>
              </button>
              <Focus className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
              <span className="truncate">Odak Modu · {LANGUAGES[activeLanguage].name}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center h-8 rounded-lg bg-white border border-[#E6D7E1] divide-x divide-[#E6D7E1] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setPomodoroOpen(true)}
                  title="Pomodoro ayarlarını ve haftalık seriyi aç"
                  className="inline-flex items-center gap-1.5 px-2.5 h-full font-mono text-xs font-medium text-[#231926] hover:bg-[#FAF7F9] cursor-pointer tabular-nums"
                >
                  <Timer className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>{pomodoro.formattedTime}</span>
                </button>
                <button
                  type="button"
                  onClick={pomodoro.toggleRunning}
                  aria-label={pomodoro.isRunning ? 'Sayacı duraklat' : 'Sayacı başlat'}
                  title={pomodoro.isRunning ? 'Duraklat' : 'Başlat'}
                  className="inline-flex items-center justify-center w-8 h-full text-[#9D174D] hover:bg-[#FDF2F8] cursor-pointer"
                >
                  {pomodoro.isRunning ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setAppearanceOpen(true)}
                aria-label="Punto, renk ve yazı stili"
                title="Görünüm Ayarları"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleToggleDark}
                aria-label="Tema değiştir"
                title="Gece / Aydınlık Tema"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setZenMode(false)}
                className="px-3 h-8 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Çık (Esc)
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {zenMode ? (
          <LessonsSection
            activeLanguage={activeLanguage}
            readChapters={readChapters}
            starredChapters={starredChapters}
            zenMode={zenMode}
            requestedChapterId={requestedChapterId}
            onToggleRead={handleToggleReadChapter}
            onToggleStar={handleToggleStarChapter}
            onToggleZen={handleToggleZen}
            onCreateNoteFromChapter={handleCreateNoteFromChapter}
          />
        ) : (
          <>
            {(activePage !== 'home' || navHistory.length > 0) && (() => {
              const prevEntry = navHistory.length > 0 ? navHistory[navHistory.length - 1] : null;
              const prevPageId = prevEntry ? prevEntry.page : 'home';
              const prevLabel =
                WORKSPACE_NAV_ITEMS.find((item) => item.id === prevPageId)?.label ?? 'Ana Sayfa';
              const currentLabel =
                WORKSPACE_NAV_ITEMS.find((item) => item.id === activePage)?.label ?? 'Ana Sayfa';

              return (
                <div className="bg-[#FCF9FB] border-b border-[#EFE7EC]">
                  <div className="max-w-[1200px] mx-auto px-5 sm:px-6 h-11 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleGoBack}
                      aria-label={`${prevLabel} sayfasına geri dön`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E5262] hover:text-[#881337] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Geri</span>
                      <span className="hidden sm:inline text-[#8C7A92] font-normal">
                        · {prevLabel}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5 text-[11px] text-[#6E6073] truncate">
                      <button
                        type="button"
                        onClick={() => handleSelectPage('home')}
                        className="hover:text-[#881337] transition-colors cursor-pointer"
                      >
                        KodAtölyesi
                      </button>
                      <span aria-hidden="true">/</span>
                      <span className="font-medium text-[#2D2231] truncate">{currentLabel}</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 1. ANA SAYFA — Full Stack & Siber Güvenlik Welcome + Clear Workspace Cards */}
            {activePage === 'home' && (
              <>
                <HeroSection
                  activeTrackId={activeHomeTrack}
                  onSelectTrack={setActiveHomeTrack}
                  fullStackDoneCount={
                    ALL_FULLSTACK_CHECKLIST_IDS.filter((id) =>
                      completedMilestones.includes(id)
                    ).length
                  }
                  fullStackTotalCount={ALL_FULLSTACK_CHECKLIST_IDS.length}
                  readChaptersCount={readChapters.length}
                  completedCyberCount={completedCyberModules.length}
                  completedCount={completedCount}
                  totalChallenges={PRACTICE_CHALLENGES.length}
                  onOpenFullStack={(trackId) => {
                    if (!hasWorkspaceAccess) {
                      toast.error('Bu modüle erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
                      return;
                    }
                    setRequestedFullStackTrack(trackId);
                    setRequestedFullStackTab('curriculum');
                    pushCurrentToHistory('fullstack');
                    setActivePage('fullstack');
                    scrollToTop();
                  }}
                  onOpenCyber={() => handleOpenArea('cyber')}
                />
                <HomeDirectory
                  onOpenArea={handleOpenArea}
                  onOpenFullStackTab={(tab) => {
                    if (!hasWorkspaceAccess) {
                      toast.error('Bu alana erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
                      return;
                    }
                    setRequestedFullStackTab(tab);
                    pushCurrentToHistory('fullstack');
                    setActivePage('fullstack');
                    scrollToTop();
                  }}
                />
              </>
            )}

            {/* 1.0 FULL STACK AKADEMİ — 7 Core Technologies + Interactive Security Labs */}
            {activePage === 'fullstack' && (
              <FullStackAcademySection
                completedMilestones={completedMilestones}
                onToggleMilestone={handleToggleMilestone}
                requestedTrackId={requestedFullStackTrack}
                requestedTab={requestedFullStackTab}
                onOpenKnowledgeEntry={(entryId) => {
                  setRequestedKnowledgeEntryId(entryId);
                  pushCurrentToHistory('knowledge');
                  setActivePage('knowledge');
                  scrollToTop();
                }}
              />
            )}

            {/* 1A. API & SQL LAB — 5 Interactive Engineering Studios */}
            {activePage === 'backend-lab' && (
              <div>
                <div className="bg-white border-b border-[#EFE7EC]">
                  <div className="max-w-[1200px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: 'api', label: 'REST API Laboratuvarı' },
                          { id: 'sql', label: 'Canlı SQL & Normalizasyon' },
                          { id: 'interview', label: 'Mülakat & Sistem Tasarımı' },
                          { id: 'toolbox', label: 'JWT · OAuth · JSON · Regex' },
                          { id: 'career', label: 'Full Stack Kariyer & PDF' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            pushCurrentToHistory('backend-lab', undefined, undefined, undefined, tab.id);
                            setBackendLabSubTab(tab.id);
                          }}
                          className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap ${
                            backendLabSubTab === tab.id
                              ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                              : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {backendLabSubTab === 'api' && <RestApiLabSection />}
                {backendLabSubTab === 'sql' && (
                  <SqlDatabaseStudio
                    completedMilestones={completedMilestones}
                    onToggleMilestone={handleToggleMilestone}
                  />
                )}
                {backendLabSubTab === 'interview' && (
                  <BackendInterviewSection
                    completedMilestones={completedMilestones}
                    onToggleMilestone={handleToggleMilestone}
                  />
                )}
                {backendLabSubTab === 'toolbox' && <BackendToolboxSection />}
                {backendLabSubTab === 'career' && (
                  <BackendCareerSection
                    userName={firebaseUser?.displayName || 'Full Stack & AppSec Geliştirici'}
                    userEmail={firebaseUser?.email || ''}
                    completedMilestones={completedMilestones}
                    readChaptersCount={readChapters.length}
                    completedPracticeCount={completedCount}
                    completedCyberCount={completedCyberModules.length}
                    onToggleMilestone={handleToggleMilestone}
                  />
                )}
              </div>
            )}

            {/* 1B. BİLGİ BANKASI — Firestore-Backed Comprehensive Knowledge Vault */}
            {activePage === 'knowledge' && (
              <KnowledgeBankSection
                entries={knowledgeEntries}
                cloudSyncedIds={cloudKnowledgeIds}
                isSignedIn={Boolean(firebaseUser && firebaseUser.emailVerified)}
                syncingCorpus={syncingCorpus}
                onSyncCorpus={() => void handleSyncKnowledgeCorpus()}
                onSignIn={() => void handleSignIn()}
                onSaveEntry={handleSaveKnowledgeEntry}
                onToggleStar={handleToggleKnowledgeStar}
                onDeleteEntry={handleDeleteKnowledgeEntry}
                requestedEntryId={requestedKnowledgeEntryId}
              />
            )}

            {/* 1C. LINUX İŞLETİM SİSTEMİ & KAYNAK MERKEZİ */}
            {activePage === 'linux' && (
              <LinuxGuideSection
                knowledgeEntries={knowledgeEntries}
                onOpenKnowledgeEntry={(entryId) => {
                  setRequestedKnowledgeEntryId(entryId);
                  pushCurrentToHistory('knowledge');
                  setActivePage('knowledge');
                  scrollToTop();
                }}
              />
            )}

            {/* 2. DİLLER & DERSLER — Practical Coding Guide + Structured Lessons */}
            {activePage === 'lessons' && (
              <div>
                <div className="bg-white border-b border-[#EFE7EC]">
                  <div className="max-w-[1200px] mx-auto px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="inline-flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: 'rehber', label: 'Kod Yazma Rehberi' },
                          { id: 'konular', label: 'Konu Anlatımı' },
                          { id: 'temeller', label: 'Temel Kavramlar' },
                          { id: 'algoritmalar', label: 'Algoritmalar' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            pushCurrentToHistory('lessons', tab.id);
                            setLessonsSubTab(tab.id);
                          }}
                          className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                            lessonsSubTab === tab.id
                              ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                              : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {renderLanguageBar()}
                  </div>
                </div>

                {lessonsSubTab === 'rehber' && (
                  <LanguageCodingGuide
                    activeLanguage={activeLanguage}
                    onGoToChapters={() => {
                      pushCurrentToHistory('lessons', 'konular');
                      setLessonsSubTab('konular');
                      scrollToTop();
                    }}
                    onGoToPractice={() => handleOpenArea('practice', 'pratik')}
                  />
                )}
                {lessonsSubTab === 'konular' && (
                  <LessonsSection
                    activeLanguage={activeLanguage}
                    readChapters={readChapters}
                    starredChapters={starredChapters}
                    zenMode={false}
                    requestedChapterId={requestedChapterId}
                    onToggleRead={handleToggleReadChapter}
                    onToggleStar={handleToggleStarChapter}
                    onToggleZen={handleToggleZen}
                    onCreateNoteFromChapter={handleCreateNoteFromChapter}
                  />
                )}
                {lessonsSubTab === 'temeller' && (
                  <FundamentalsSection activeLanguage={activeLanguage} />
                )}
                {lessonsSubTab === 'algoritmalar' && (
                  <AlgorithmStudio
                    activeLanguage={activeLanguage}
                    requestedAlgorithmId={requestedAlgorithmId}
                  />
                )}
              </div>
            )}

            {/* 3. PROGRAMLAMA UYGULAMALARI & EKOSİSTEM — Dedicated Clear Page */}
            {activePage === 'apps' && <ProgrammingToolsSection />}

            {/* 4. SİBER GÜVENLİK ALTYAPI AKADEMİSİ — Pure Distraction-Free Page */}
            {activePage === 'cyber' && (
              <CyberSecuritySection
                requestedModuleId={requestedCyberModuleId}
                completedIds={completedCyberModules}
                onChangeCompletedIds={handleChangeCyberModules}
              />
            )}

            {/* 4. YAZILIM MÜHENDİSLİĞİ AKADEMİSİ — Pure Distraction-Free Page */}
            {activePage === 'engineering' && (
              <SoftwareEngineeringSection requestedChapterId={requestedSEChapterId} />
            )}

            {/* 5. PRATİK & HATA AVI — Clean 2-Tab Lab */}
            {activePage === 'practice' && (
              <div>
                <div className="bg-white border-b border-[#EFE7EC]">
                  <div className="max-w-[1200px] mx-auto px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="inline-flex flex-wrap items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          pushCurrentToHistory('practice', undefined, 'bughunt');
                          setPracticeSubTab('bughunt');
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          practiceSubTab === 'bughunt'
                            ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                            : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
                        }`}
                      >
                        Hata Avı
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          pushCurrentToHistory('practice', undefined, 'pratik');
                          setPracticeSubTab('pratik');
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          practiceSubTab === 'pratik'
                            ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                            : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
                        }`}
                      >
                        Kodlama Pratikleri
                      </button>
                    </div>

                    {practiceSubTab === 'pratik' && renderLanguageBar()}
                  </div>
                </div>

                {practiceSubTab === 'bughunt' ? (
                  <BugHuntStudio />
                ) : (
                  <PracticeStudio
                    activeLanguage={activeLanguage}
                    progress={progress}
                    onRecordPractice={handleRecordPractice}
                  />
                )}
              </div>
            )}

            {/* 6. ARAÇLAR, UYGULAMALAR & NOTLAR — Clean 4-Tab Toolkit */}
            {activePage === 'tools' && (
              <div>
                <div className="bg-white border-b border-[#EFE7EC]">
                  <div className="max-w-[1200px] mx-auto px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="inline-flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: 'donusum', label: 'Tür Dönüşümü' },
                          { id: 'araclar', label: 'Karşılaştırma & Test' },
                          { id: 'uygulamalar', label: 'Altyapı & Araçlar' },
                          { id: 'notlar', label: 'Yol Haritası & Notlar' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            pushCurrentToHistory('tools', undefined, undefined, tab.id);
                            setToolsSubTab(tab.id);
                          }}
                          className={`px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                            toolsSubTab === tab.id
                              ? 'bg-[#F7EDF2] text-[#881337] font-semibold'
                              : 'text-[#5E5262] font-medium hover:text-[#1F1622] hover:bg-[#FCF9FB]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {(toolsSubTab === 'donusum' ||
                      toolsSubTab === 'araclar' ||
                      toolsSubTab === 'notlar') &&
                      renderLanguageBar()}
                  </div>
                </div>

                {toolsSubTab === 'donusum' && (
                  <TypeConversionLab
                    activeLanguage={activeLanguage}
                    onSelectLanguage={setActiveLanguage}
                  />
                )}
                {toolsSubTab === 'araclar' && (
                  <InteractiveToolsSection activeLanguage={activeLanguage} />
                )}
                {toolsSubTab === 'uygulamalar' && <ProgrammingToolsSection />}
                {toolsSubTab === 'notlar' && (
                  <>
                    <MasteryRoadmapSection
                      activeLanguage={activeLanguage}
                      readChapters={readChapters}
                      progress={progress}
                      completedMilestones={completedMilestones}
                      onToggleMilestone={handleToggleMilestone}
                      onNavigateTarget={(lang, sec) => routeSectionId(sec, lang)}
                    />
                    <StudyNotesSection
                      activeLanguage={activeLanguage}
                      notes={notes}
                      draftNote={draftNote}
                      onSaveNote={handleSaveNote}
                      onDeleteNote={handleDeleteNote}
                    />
                  </>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {!zenMode && (
        <footer className="border-t border-[#EFE7EC] bg-[#FCF9FB]">
          <div className="max-w-[1200px] mx-auto px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-display text-base font-medium text-[#1F1622]">
                KodAtölyesi
              </span>
              <p className="text-xs text-[#6E6073]">
                React.js, Next.js, TypeScript, Node.js/Express, REST/GraphQL, JWT/OAuth, Docker ve siber güvenlik platformu.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5E5262]">
              {LANGUAGE_ORDER.map((lid) => (
                <button
                  key={lid}
                  type="button"
                  onClick={() => {
                    setActiveLanguage(lid);
                    pushCurrentToHistory('lessons', 'rehber');
                    setActivePage('lessons');
                    setLessonsSubTab('rehber');
                    scrollToTop();
                  }}
                  className={`hover:text-[#881337] transition-colors cursor-pointer ${
                    activeLanguage === lid ? 'font-semibold text-[#881337]' : ''
                  }`}
                >
                  {LANGUAGES[lid].name}
                </button>
              ))}
            </div>
          </div>
        </footer>
      )}

      {/* Global Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        isDark={isDark}
        zenMode={zenMode}
        knowledgeEntries={knowledgeEntries}
        onToggleDark={handleToggleDark}
        onToggleZen={handleToggleZen}
        onOpenCheatSheet={() => setCheatSheetOpen(true)}
        onOpenAppearance={() => setAppearanceOpen(true)}
        onOpenPomodoro={() => setPomodoroOpen(true)}
        onSelectLanguage={(lid) => {
          setActiveLanguage(lid);
          toast(`${LANGUAGES[lid].name} çalışma ortamına geçildi`);
        }}
        onNavigateChapter={handleNavigateChapter}
        onNavigateAlgorithm={handleNavigateAlgorithm}
        onNavigateSEChapter={handleNavigateSEChapter}
        onNavigateCyberModule={handleNavigateCyberModule}
        onNavigateSection={routeSectionId}
        onNavigateKnowledgeEntry={(entryId) => {
          if (!hasWorkspaceAccess) {
            toast.error('Bu modüle erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
            return;
          }
          if (zenMode) setZenMode(false);
          setRequestedKnowledgeEntryId(entryId);
          pushCurrentToHistory('knowledge');
          setActivePage('knowledge');
          scrollToTop();
        }}
        onNavigateFullStack={(trackId, tab) => {
          if (!hasWorkspaceAccess) {
            toast.error('Bu modüle erişmek için önce giriş yapmalı veya çevrimdışı modu seçmelisin');
            return;
          }
          if (trackId) setRequestedFullStackTrack(trackId);
          setRequestedFullStackTab(tab ?? 'curriculum');
          pushCurrentToHistory('fullstack');
          setActivePage('fullstack');
          scrollToTop();
        }}
      />

      {/* 1-Page Printable Cheat Sheet Modal (PDF / Markdown) */}
      <CheatSheetModal
        open={cheatSheetOpen}
        initialLanguage={activeLanguage}
        onClose={() => setCheatSheetOpen(false)}
      />

      {/* Pomodoro Focus Timer & Weekly Study Streak Modal */}
      <PomodoroModal
        open={pomodoroOpen}
        onClose={() => setPomodoroOpen(false)}
        pomodoro={pomodoro}
        zenMode={zenMode}
        onToggleZen={handleToggleZen}
      />

      {/* Appearance & Typography Studio (Punto, Renk Paleti, Yazı Stili) */}
      <AppearanceStudioModal
        open={appearanceOpen}
        onClose={() => setAppearanceOpen(false)}
        settings={appearance}
        isDark={isDark}
        onChange={setAppearance}
        onToggleDark={handleToggleDark}
        onReset={() => {
          setAppearance(DEFAULT_APPEARANCE);
          toast('Görünüm ve yazı ayarları varsayılana döndürüldü');
        }}
      />
    </div>
  );
}
