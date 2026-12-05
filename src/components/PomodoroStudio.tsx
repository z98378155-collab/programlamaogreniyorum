import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Focus,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Target,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

export type PomodoroMode = 'focus' | 'short' | 'long';

export interface DailyStudyRecord {
  sessions: number;
  minutes: number;
}

interface PersistedPomodoro {
  focusMinutes: number;
  dailyGoal: number;
  soundEnabled: boolean;
  history: Record<string, DailyStudyRecord>;
}

const STORAGE_KEY = 'kodatolyesi_pomodoro_v1';
const FOCUS_PRESETS = [15, 25, 45] as const;
const SHORT_BREAK_MINUTES = 5;
const LONG_BREAK_MINUTES = 15;
const WEEKDAY_LABELS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] as const;

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadPersisted(): PersistedPomodoro {
  const fallback: PersistedPomodoro = {
    focusMinutes: 25,
    dailyGoal: 4,
    soundEnabled: true,
    history: {},
  };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedPomodoro>;
    const focusMinutes =
      typeof parsed.focusMinutes === 'number' &&
      (FOCUS_PRESETS as readonly number[]).includes(parsed.focusMinutes)
        ? parsed.focusMinutes
        : 25;
    const dailyGoal =
      typeof parsed.dailyGoal === 'number'
        ? Math.max(1, Math.min(12, Math.round(parsed.dailyGoal)))
        : 4;
    const soundEnabled = typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true;
    const history: Record<string, DailyStudyRecord> = {};
    if (parsed.history && typeof parsed.history === 'object') {
      for (const [k, v] of Object.entries(parsed.history)) {
        if (
          v &&
          typeof v.sessions === 'number' &&
          typeof v.minutes === 'number' &&
          v.sessions >= 0 &&
          v.minutes >= 0
        ) {
          history[k] = { sessions: Math.round(v.sessions), minutes: Math.round(v.minutes) };
        }
      }
    }
    return { focusMinutes, dailyGoal, soundEnabled, history };
  } catch {
    return fallback;
  }
}

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25]; // Soft C5 -> E5 interval
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.18);
      gain.gain.setValueAtTime(0.001, now + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.18 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.18 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.18);
      osc.stop(now + idx * 0.18 + 0.6);
    });
  } catch {
    // Ignore audio context autoplay restrictions silently
  }
}

export interface WeekDayStat {
  key: string;
  label: string;
  dayNumber: number;
  sessions: number;
  minutes: number;
  isToday: boolean;
  goalMet: boolean;
}

export function usePomodoroTimer() {
  const [persisted, setPersisted] = useState<PersistedPomodoro>(() => loadPersisted());
  const [mode, setMode] = useState<PomodoroMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(() => loadPersisted().focusMinutes * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Sync persisted preferences and study history
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  const totalSecondsForMode = useCallback(
    (targetMode: PomodoroMode, focusMin: number = persisted.focusMinutes) => {
      if (targetMode === 'focus') return focusMin * 60;
      if (targetMode === 'short') return SHORT_BREAK_MINUTES * 60;
      return LONG_BREAK_MINUTES * 60;
    },
    [persisted.focusMinutes]
  );

  // Countdown tick
  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  // Handle session completion when secondsLeft reaches 0
  useEffect(() => {
    if (secondsLeft !== 0 || !isRunning) return;
    setIsRunning(false);
    if (persisted.soundEnabled) {
      playGentleChime();
    }

    if (mode === 'focus') {
      const todayKey = toLocalDateKey(new Date());
      const prevToday = persisted.history[todayKey] ?? { sessions: 0, minutes: 0 };
      const nextSessions = prevToday.sessions + 1;
      const nextMinutes = prevToday.minutes + persisted.focusMinutes;

      setPersisted((curr) => ({
        ...curr,
        history: {
          ...curr.history,
          [todayKey]: { sessions: nextSessions, minutes: nextMinutes },
        },
      }));

      const nextBreakMode: PomodoroMode = nextSessions % 4 === 0 ? 'long' : 'short';
      setMode(nextBreakMode);
      setSecondsLeft(totalSecondsForMode(nextBreakMode));

      toast.success(
        nextBreakMode === 'long'
          ? `Harika! ${nextSessions}. odak oturumu tamamlandı — 15 dakikalık uzun molayı hak ettin.`
          : `Odak oturumu tamamlandı (${nextSessions}/${persisted.dailyGoal}) — 5 dakikalık kısa mola zamanı.`
      );
    } else {
      setMode('focus');
      setSecondsLeft(totalSecondsForMode('focus'));
      toast('Mola tamamlandı, yeni odak oturumuna hazırsın.');
    }
  }, [
    secondsLeft,
    isRunning,
    mode,
    persisted.soundEnabled,
    persisted.history,
    persisted.focusMinutes,
    persisted.dailyGoal,
    totalSecondsForMode,
  ]);

  const switchMode = (nextMode: PomodoroMode) => {
    setIsRunning(false);
    setMode(nextMode);
    setSecondsLeft(totalSecondsForMode(nextMode));
  };

  const setFocusDuration = (minutes: number) => {
    setPersisted((curr) => ({ ...curr, focusMinutes: minutes }));
    if (mode === 'focus') {
      setIsRunning(false);
      setSecondsLeft(minutes * 60);
    }
  };

  const toggleRunning = () => {
    setIsRunning((prev) => !prev);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(totalSecondsForMode(mode));
  };

  const toggleSound = () => {
    setPersisted((curr) => ({ ...curr, soundEnabled: !curr.soundEnabled }));
  };

  const adjustDailyGoal = (delta: number) => {
    setPersisted((curr) => ({
      ...curr,
      dailyGoal: Math.max(1, Math.min(12, curr.dailyGoal + delta)),
    }));
  };

  const todayKey = toLocalDateKey(new Date());
  const todayStats = persisted.history[todayKey] ?? { sessions: 0, minutes: 0 };

  // Consecutive-day streak (counts from today, or yesterday if user hasn't finished today's first session yet)
  const streakDays = useMemo(() => {
    let streak = 0;
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    const todayRec = persisted.history[toLocalDateKey(cursor)];
    if (!todayRec || todayRec.sessions <= 0) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (true) {
      const rec = persisted.history[toLocalDateKey(cursor)];
      if (rec && rec.sessions > 0) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [persisted.history]);

  // Current week Mon-Sun tracker
  const weeklyDays = useMemo<WeekDayStat[]>(() => {
    const now = new Date();
    now.setHours(12, 0, 0, 0);
    const dayOfWeek = now.getDay(); // 0=Sun..6=Sat
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(now);
    monday.setDate(now.getDate() + diffToMonday);

    return WEEKDAY_LABELS.map((label, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const key = toLocalDateKey(d);
      const rec = persisted.history[key] ?? { sessions: 0, minutes: 0 };
      return {
        key,
        label,
        dayNumber: d.getDate(),
        sessions: rec.sessions,
        minutes: rec.minutes,
        isToday: key === todayKey,
        goalMet: rec.sessions >= persisted.dailyGoal,
      };
    });
  }, [persisted.history, persisted.dailyGoal, todayKey]);

  const weeklyTotalSessions = weeklyDays.reduce((sum, d) => sum + d.sessions, 0);
  const weeklyTotalMinutes = weeklyDays.reduce((sum, d) => sum + d.minutes, 0);
  const weeklyGoalDaysMet = weeklyDays.filter((d) => d.goalMet).length;

  const totalCurrentSeconds = totalSecondsForMode(mode);
  const progressRatio =
    totalCurrentSeconds > 0
      ? Math.min(1, Math.max(0, (totalCurrentSeconds - secondsLeft) / totalCurrentSeconds))
      : 0;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const formattedTime = `${mins}:${secs}`;

  const modeLabel =
    mode === 'focus' ? 'Odak Oturumu' : mode === 'short' ? 'Kısa Mola' : 'Uzun Mola';

  return {
    mode,
    modeLabel,
    focusMinutes: persisted.focusMinutes,
    dailyGoal: persisted.dailyGoal,
    soundEnabled: persisted.soundEnabled,
    secondsLeft,
    formattedTime,
    progressRatio,
    isRunning,
    todaySessions: todayStats.sessions,
    todayMinutes: todayStats.minutes,
    streakDays,
    weeklyDays,
    weeklyTotalSessions,
    weeklyTotalMinutes,
    weeklyGoalDaysMet,
    switchMode,
    setFocusDuration,
    toggleRunning,
    resetTimer,
    toggleSound,
    adjustDailyGoal,
  };
}

export type PomodoroController = ReturnType<typeof usePomodoroTimer>;

interface PomodoroModalProps {
  open: boolean;
  onClose: () => void;
  pomodoro: PomodoroController;
  zenMode: boolean;
  onToggleZen: () => void;
}

export const PomodoroModal: React.FC<PomodoroModalProps> = ({
  open,
  onClose,
  pomodoro,
  zenMode,
  onToggleZen,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeOffset = ringCircumference * (1 - pomodoro.progressRatio);
  const todayGoalPct = Math.min(
    100,
    Math.round((pomodoro.todaySessions / Math.max(1, pomodoro.dailyGoal)) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#160F19]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pomodoro Odak Sayacı ve Günlük Çalışma Serisi"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#E6D7E1] shadow-[0_24px_60px_rgba(22,15,25,0.28)]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#EFE5EC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Timer className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1F1622] leading-tight">
                Pomodoro Odak Sayacı & Çalışma Serisi
              </h2>
              <p className="text-xs text-[#6B5A70]">
                Odak Modu (Zen) ile uyumlu 25/5 dakikalık sade çalışma ritmi ve haftalık hedef takibi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="p-1.5 rounded-lg text-[#6B5A70] hover:text-[#1F1622] hover:bg-[#FAF7F9] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clean 2-Column Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* LEFT: Timer Ring & Controls */}
          <div className="md:col-span-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] p-5 flex flex-col items-center space-y-5">
            {/* Mode Switcher */}
            <div className="w-full grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white border border-[#E6D7E1]">
              {(
                [
                  { id: 'focus', label: 'Odak' },
                  { id: 'short', label: 'Kısa Mola' },
                  { id: 'long', label: 'Uzun Mola' },
                ] as const
              ).map((tab) => {
                const active = pomodoro.mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => pomodoro.switchMode(tab.id)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#9D174D] text-white'
                        : 'text-[#5A4B5E] hover:text-[#1F1622]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Circular Countdown Ring */}
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg
                className="w-44 h-44 -rotate-90"
                viewBox="0 0 176 176"
                aria-hidden="true"
              >
                <circle
                  cx="88"
                  cy="88"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="text-[#E6D7E1]"
                />
                <circle
                  cx="88"
                  cy="88"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={strokeOffset}
                  className={`transition-[stroke-dashoffset] duration-500 ease-out ${
                    pomodoro.mode === 'focus' ? 'text-[#9D174D]' : 'text-[#047857]'
                  }`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-4xl font-semibold tracking-tight text-[#1F1622] tabular-nums">
                  {pomodoro.formattedTime}
                </span>
                <span className="text-[11px] font-medium text-[#6B5A70] mt-1">
                  {pomodoro.modeLabel}
                </span>
              </div>
            </div>

            {/* Focus Duration Presets */}
            {pomodoro.mode === 'focus' && (
              <div className="flex items-center gap-2">
                {FOCUS_PRESETS.map((mins) => {
                  const active = pomodoro.focusMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => pomodoro.setFocusDuration(mins)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FDF2F8] border-[#9D174D] text-[#881337] font-semibold'
                          : 'bg-white border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D]'
                      }`}
                    >
                      {mins} dk
                    </button>
                  );
                })}
              </div>
            )}

            {/* Primary Controls */}
            <div className="w-full flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={pomodoro.toggleRunning}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9D174D] text-white text-sm font-medium hover:bg-[#831843] active:scale-[0.98] transition-all cursor-pointer"
              >
                {pomodoro.isRunning ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Duraklat</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Başlat</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={pomodoro.resetTimer}
                aria-label="Zamanlayıcıyı sıfırla"
                title="Sıfırla"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={pomodoro.toggleSound}
                aria-label={pomodoro.soundEnabled ? 'Bitiş sesini kapat' : 'Bitiş sesini aç'}
                title={pomodoro.soundEnabled ? 'Bitiş Sesi Açık' : 'Bitiş Sesi Kapalı'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer shrink-0"
              >
                {pomodoro.soundEnabled ? (
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Zen Mode Shortcut */}
            <button
              type="button"
              onClick={() => {
                if (!zenMode) onToggleZen();
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E6D7E1] text-xs font-medium text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#881337] transition-colors cursor-pointer"
            >
              <Focus className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
              <span>
                {zenMode
                  ? 'Odak Modu (Zen) Zaten Açık — Derse Dön'
                  : 'Odak Modunda (Zen) Sayaçla Çalış'}
              </span>
            </button>
          </div>

          {/* RIGHT: Daily Streak & Weekly Goal Tracker */}
          <div className="md:col-span-6 space-y-5">
            {/* Streak + Today Summary */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-[#FDF2F8]/80 border border-[#FBCFE8] space-y-1">
                <span className="text-[11px] font-medium text-[#881337] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>Günlük Seri</span>
                </span>
                <div className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                  {pomodoro.streakDays} <span className="text-xs font-sans font-normal text-[#5A4B5E]">gün</span>
                </div>
                <p className="text-[11px] text-[#6B5A70]">
                  {pomodoro.streakDays > 0
                    ? 'Harika gidiyorsun, ritmi koru'
                    : 'İlk oturumla serini başlat'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-1">
                <span className="text-[11px] font-medium text-[#5A4B5E] flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                  <span>Bugünkü Hedef</span>
                </span>
                <div className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                  {pomodoro.todaySessions} / {pomodoro.dailyGoal}
                </div>
                <p className="text-[11px] text-[#6B5A70] tabular-nums">
                  {pomodoro.todayMinutes} dk odaklanıldı (%{todayGoalPct})
                </p>
              </div>
            </div>

            {/* Daily Goal Progress & Adjuster */}
            <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1F1622]">Günlük Oturum Hedefi</span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => pomodoro.adjustDailyGoal(-1)}
                    disabled={pomodoro.dailyGoal <= 1}
                    aria-label="Günlük hedefi azalt"
                    className="w-7 h-7 rounded-lg bg-white border border-[#E6D7E1] inline-flex items-center justify-center text-[#5A4B5E] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-16 text-center font-mono text-xs font-semibold text-[#1F1622] tabular-nums">
                    {pomodoro.dailyGoal} oturum
                  </span>
                  <button
                    type="button"
                    onClick={() => pomodoro.adjustDailyGoal(1)}
                    disabled={pomodoro.dailyGoal >= 12}
                    aria-label="Günlük hedefi artır"
                    className="w-7 h-7 rounded-lg bg-white border border-[#E6D7E1] inline-flex items-center justify-center text-[#5A4B5E] hover:border-[#9D174D] disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-[#EFE5EC] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ${
                    todayGoalPct >= 100 ? 'bg-[#047857]' : 'bg-[#9D174D]'
                  }`}
                  style={{ width: `${todayGoalPct}%` }}
                />
              </div>
            </div>

            {/* Weekly Study Tracker (Mon-Sun) */}
            <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold text-[#1F1622]">
                    Haftalık Çalışma Takibi
                  </h3>
                  <p className="text-[11px] text-[#6B5A70] tabular-nums">
                    Bu hafta {pomodoro.weeklyTotalSessions} oturum · {pomodoro.weeklyTotalMinutes} dk
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#047857] tabular-nums">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{pomodoro.weeklyGoalDaysMet}/7 hedef</span>
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2 items-end pt-1">
                {pomodoro.weeklyDays.map((day) => {
                  const pct = Math.min(
                    100,
                    Math.round((day.sessions / Math.max(1, pomodoro.dailyGoal)) * 100)
                  );
                  const barHeight = day.sessions > 0 ? Math.max(16, pct) : 6;
                  const barColor = day.goalMet
                    ? 'bg-[#047857]'
                    : day.sessions > 0
                    ? 'bg-[#9D174D]'
                    : 'bg-[#E6D7E1]';

                  return (
                    <div
                      key={day.key}
                      title={`${day.label}: ${day.sessions} oturum (${day.minutes} dk)`}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span className="font-mono text-[10px] text-[#6B5A70] tabular-nums">
                        {day.sessions}
                      </span>
                      <div className="w-full max-w-[26px] h-20 rounded-lg bg-[#FAF7F9] border border-[#EFE5EC] p-0.5 flex items-end overflow-hidden">
                        <div
                          className={`w-full rounded-[5px] transition-all duration-300 ${barColor}`}
                          style={{ height: `${barHeight}%` }}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-medium ${
                          day.isToday ? 'text-[#9D174D] font-semibold' : 'text-[#5A4B5E]'
                        }`}
                      >
                        {day.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
