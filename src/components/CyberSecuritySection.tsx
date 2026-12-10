import React, { useEffect, useState } from 'react';
import {
  Binary,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Copy,
  Cpu,
  Crosshair,
  Database,
  FileText,
  Globe,
  HelpCircle,
  KeyRound,
  Layers,
  Lightbulb,
  Radar,
  Radio,
  Scale,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { CYBER_SECURITY_MODULES, type CyberModule } from '../data/cyberSecurity';
import { CYBER_LAW_DEFENSE_MODULES } from '../data/cyberLawAndDefense';
import { EXPLOITATION_ART_MODULES } from '../data/exploitationArtTr';
import { KALI_BOOK_MODULES } from '../data/kaliHackingBookTr';
import { MEB_CYBER_11_MODULES } from '../data/mebCyber11';
import {
  DB_DEFENSE_MODULES,
  PENTEST_METHODOLOGY_MODULES,
} from '../data/pentestAndDbSecurityTr';
import { PHYSICAL_ZENKO_SOCIAL_MODULES } from '../data/physicalZenkoSocialTr';
import {
  IOT_SECURITY_MODULES,
  RED_TEAM_DETECTION_MODULES,
} from '../data/redTeamAndIotSecurityTr';
import { SS7_SECURITY_MODULES } from '../data/ss7SecurityTr';
import { WEB_APP_SECURITY_MODULES } from '../data/webAppSecurityTr';
import { getCyberExtendedModule } from '../data/cyberExtendedHelper';
import { RichProse } from './RichProse';

type CyberTrackId =
  | 'meb11'
  | 'law-defense'
  | 'foundations'
  | 'kali-guide'
  | 'ss7-telecom'
  | 'pentest-method'
  | 'db-defense'
  | 'red-team'
  | 'iot-security'
  | 'exploitation-art'
  | 'web-app-sec'
  | 'physical-zenko-social';

const CYBER_TRACKS: {
  id: CyberTrackId;
  label: string;
  subtitle: string;
  modules: CyberModule[];
}[] = [
  {
    id: 'meb11',
    label: 'Temel Siber Güvenlik Eğitimi',
    subtitle: 'Siber Güvenlik Temelleri · 10 Modül',
    modules: MEB_CYBER_11_MODULES,
  },
  {
    id: 'law-defense',
    label: 'Hukuk, Savunma & FinTech',
    subtitle: '7545/NIS2 Hukuku, Savunma Stratejisi & FinTech · 9 Modül',
    modules: CYBER_LAW_DEFENSE_MODULES,
  },
  {
    id: 'foundations',
    label: 'Temel Altyapı & Yol Haritası',
    subtitle: 'CIA, Ağ, Linux, Araçlar & Kariyer · 8 Modül',
    modules: CYBER_SECURITY_MODULES,
  },
  {
    id: 'kali-guide',
    label: 'Kali Linux & Etik Hacking',
    subtitle: 'Linux CLI, Ağ/Wi-Fi/BlueZ, İzinler & Kriptografi · 9 Bölüm',
    modules: KALI_BOOK_MODULES,
  },
  {
    id: 'ss7-telecom',
    label: 'SS7 & Telekom Güvenliği',
    subtitle: 'SSP/STP/SCP, MTP/SCCP, SIGTRAN, Konum/CAMEL, Femtocell & Savunma · 7 Bölüm',
    modules: SS7_SECURITY_MODULES,
  },
  {
    id: 'pentest-method',
    label: 'Sızma Testi Metodolojisi',
    subtitle: 'İzole Lab, OSINT/DNS, Tarama, Web/LM Savunması, Rootkit & Rapor · 5 Bölüm',
    modules: PENTEST_METHODOLOGY_MODULES,
  },
  {
    id: 'db-defense',
    label: 'Veritabanı Sunucusu Savunması',
    subtitle: 'Oracle, DB2, Informix, Sybase ASE, MySQL, MS SQL & PostgreSQL · 7 Bölüm',
    modules: DB_DEFENSE_MODULES,
  },
  {
    id: 'red-team',
    label: 'Red Team & Tespit Mühendisliği',
    subtitle: 'C2/TTD-TTM, Sürekli Keşif/S3, Node/SSTI, AD/BloodHound, EDR/LOLBins & DetectionLab · 8 Bölüm',
    modules: RED_TEAM_DETECTION_MODULES,
  },
  {
    id: 'iot-security',
    label: 'IoT Donanım, Firmware & Radyo',
    subtitle: 'FCC/UART, I2C/SPI, JTAG/OpenOCD, Binwalk/QEMU/FAT, APK, SDR/GNURadio & ZigBee/BLE · 10 Bölüm',
    modules: IOT_SECURITY_MODULES,
  },
  {
    id: 'exploitation-art',
    label: 'Sistem, Bellek & Kriptanaliz',
    subtitle: 'x86/GDB, Bellek Segmentleri, Stack/Heap/Format String, Raw Socket/libpcap, PIC/ret2libc/ASLR & RSA/WEP · 9 Bölüm',
    modules: EXPLOITATION_ART_MODULES,
  },
  {
    id: 'web-app-sec',
    label: 'Web Uygulama Güvenliği (WAHH)',
    subtitle: 'SOP/Haritalama, Auth/Session/IDOR, SQLi/İş Mantığı, XSS/CSRF, SSRF/Smuggling, TLS & Kod Denetimi · 10 Bölüm',
    modules: WEB_APP_SECURITY_MODULES,
  },
  {
    id: 'physical-zenko-social',
    label: 'Fiziksel Kilit, Stratejik Red Team & Sosyal Medya',
    subtitle: 'Pin Tumbler/Güvenlik Pimleri, Micah Zenko 7 Kriter & Sosyal Medya Hesap Savunması · 10 Bölüm',
    modules: PHYSICAL_ZENKO_SOCIAL_MODULES,
  },
];

const ALL_CYBER_MODULES: CyberModule[] = CYBER_TRACKS.flatMap((t) => t.modules);

const CYBER_READ_STORAGE_KEY = 'kodatolyesi_cyber_read_v2';

function loadReadModules(): string[] {
  try {
    const raw = window.localStorage.getItem(CYBER_READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface CyberSecuritySectionProps {
  requestedModuleId?: string | null;
  completedIds?: string[];
  onChangeCompletedIds?: (nextIds: string[]) => void;
}

export const CyberSecuritySection: React.FC<CyberSecuritySectionProps> = ({
  requestedModuleId,
  completedIds: controlledCompletedIds,
  onChangeCompletedIds,
}) => {
  const [activeTrackId, setActiveTrackId] = useState<CyberTrackId>('meb11');
  const [activeId, setActiveId] = useState<string>(MEB_CYBER_11_MODULES[0].id);
  const [localCompletedIds, setLocalCompletedIds] = useState<string[]>(() => loadReadModules());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [pageView, setPageView] = useState<'all' | 'page1' | 'page2' | 'page3'>('all');
  const [showLineBreakdown, setShowLineBreakdown] = useState<boolean>(true);
  const [openExamIdx, setOpenExamIdx] = useState<number | null>(0);

  const completedIds = controlledCompletedIds ?? localCompletedIds;

  const updateCompletedIds = (updater: (prev: string[]) => string[]) => {
    const next = updater(completedIds);
    if (onChangeCompletedIds) {
      onChangeCompletedIds(next);
    } else {
      setLocalCompletedIds(next);
    }
  };

  useEffect(() => {
    if (!requestedModuleId) return;
    const matchedTrack = CYBER_TRACKS.find((t) =>
      t.modules.some((m) => m.id === requestedModuleId)
    );
    if (matchedTrack) {
      setActiveTrackId(matchedTrack.id);
      setActiveId(requestedModuleId);
    }
  }, [requestedModuleId]);

  useEffect(() => {
    if (onChangeCompletedIds) return;
    try {
      window.localStorage.setItem(CYBER_READ_STORAGE_KEY, JSON.stringify(localCompletedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [localCompletedIds, onChangeCompletedIds]);

  const activeTrack =
    CYBER_TRACKS.find((t) => t.id === activeTrackId) ?? CYBER_TRACKS[0];
  const currentModules = activeTrack.modules;

  const activeModule: CyberModule =
    currentModules.find((m) => m.id === activeId) ?? currentModules[0];
  const extended = getCyberExtendedModule(activeModule);

  const activeIndex = currentModules.findIndex((m) => m.id === activeModule.id);
  const isCompleted = completedIds.includes(activeModule.id);

  useEffect(() => {
    setSelectedOption(null);
    setCopied(false);
    setPageView('all');
    setOpenExamIdx(0);
  }, [activeModule.id]);

  const handleSelectTrack = (trackId: CyberTrackId) => {
    setActiveTrackId(trackId);
    const nextTrack = CYBER_TRACKS.find((t) => t.id === trackId);
    if (nextTrack && nextTrack.modules.length > 0) {
      setActiveId(nextTrack.modules[0].id);
    }
  };

  const toggleCompleted = () => {
    updateCompletedIds((prev) => {
      const exists = prev.includes(activeModule.id);
      const next = exists
        ? prev.filter((id) => id !== activeModule.id)
        : [...prev, activeModule.id];
      if (!exists) {
        toast.success(`"${activeModule.shortTitle}" tamamlandı olarak işaretlendi`);
      }
      return next;
    });
  };

  const handleCopyTerminal = async () => {
    try {
      await navigator.clipboard.writeText(activeModule.terminalLines.join('\n'));
      setCopied(true);
      toast.success('Komut / kontrol listesi kopyalandı');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast('Kopyalama yapılamadı');
    }
  };

  const handleAnswerQuiz = (idx: number) => {
    setSelectedOption(idx);
    if (idx === activeModule.quiz.correctIndex) {
      if (!completedIds.includes(activeModule.id)) {
        updateCompletedIds((prev) => [...prev, activeModule.id]);
      }
      toast.success('Doğru cevap! Modül tamamlandı olarak işaretlendi.');
    }
  };

  const goToNextModule = () => {
    if (activeIndex >= 0 && activeIndex < currentModules.length - 1) {
      setActiveId(currentModules[activeIndex + 1].id);
      const el = document.getElementById('siber-guvenlik');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const trackCompletedCount = currentModules.filter((m) =>
    completedIds.includes(m.id)
  ).length;
  const totalCompletedCount = ALL_CYBER_MODULES.filter((m) =>
    completedIds.includes(m.id)
  ).length;
  const progressPct = Math.round(
    (trackCompletedCount / currentModules.length) * 100
  );

  const showPage1 = pageView === 'all' || pageView === 'page1';
  const showPage2 = pageView === 'all' || pageView === 'page2';
  const showPage3 = pageView === 'all' || pageView === 'page3';

  return (
    <section
      id="siber-guvenlik"
      className="py-12 lg:py-16 border-b border-[#EFE7EC] bg-[#FCF9FB] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-6 space-y-8">
        {/* Calm, Airy Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-medium text-[#9D174D] block">
              Müfredat &amp; Siber Güvenlik Altyapısı · {ALL_CYBER_MODULES.length} Modül (13 Resmî MEB/BGD Kaynak)
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F1622] leading-[1.15]">
              Siber Güvenlik &amp; Bilişim Teknolojileri Akademisi
            </h2>
            <p className="text-sm sm:text-base text-[#5E5262] leading-relaxed">
              MEB bilişim teknolojileri ve BGD siber güvenlik müfredatına ait resmî PDF kaynaklarından derlenen
              3 sayfalık derinlemesine konu anlatımları, sözlükler, terminal analizleri ve soru bankaları.
            </p>
          </div>

          <div className="px-5 py-3.5 rounded-xl bg-white border border-[#EFE7EC] flex items-center gap-5 shrink-0 shadow-sm">
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6E6073] block">Bu Programda</span>
              <span className="font-display text-xl font-semibold text-[#9D174D] tabular-nums">
                {trackCompletedCount} / {currentModules.length}
              </span>
            </div>
            <div className="h-7 w-px bg-[#EFE7EC]" aria-hidden="true" />
            <div className="space-y-0.5">
              <span className="text-[11px] text-[#6E6073] block">
                Toplam ({totalCompletedCount}/{ALL_CYBER_MODULES.length})
              </span>
              <span className="font-display text-xl font-semibold text-[#1F1622] tabular-nums">
                %{progressPct}
              </span>
            </div>
          </div>
        </div>

        {/* Clean Curriculum Switcher */}
        <div
          role="tablist"
          aria-label="Siber güvenlik eğitim programları"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {CYBER_TRACKS.map((track) => {
            const isActive = track.id === activeTrackId;
            const TrackIcon =
              track.id === 'meb11'
                ? BookOpen
                : track.id === 'law-defense'
                ? Scale
                : track.id === 'kali-guide'
                ? Terminal
                : track.id === 'ss7-telecom'
                ? Radio
                : track.id === 'pentest-method'
                ? Radar
                : track.id === 'db-defense'
                ? Database
                : track.id === 'red-team'
                ? Crosshair
                : track.id === 'iot-security'
                ? Cpu
                : track.id === 'exploitation-art'
                ? Binary
                : track.id === 'web-app-sec'
                ? Globe
                : track.id === 'physical-zenko-social'
                ? KeyRound
                : ShieldCheck;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTrack(track.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                  isActive
                    ? 'bg-white text-[#1F1622] border-[#9D174D] shadow-sm'
                    : 'bg-white/70 text-[#45384B] border-[#EFE7EC] hover:border-[#D4B8C7] hover:bg-white'
                }`}
              >
                <TrackIcon
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    isActive ? 'text-[#9D174D]' : 'text-[#8C7A92]'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-0.5">
                  <span
                    className={`text-sm block leading-snug ${
                      isActive ? 'font-semibold text-[#881337]' : 'font-medium text-[#1F1622]'
                    }`}
                  >
                    {track.label}
                  </span>
                  <span className="text-[11px] text-[#6E6073] block leading-snug">
                    {track.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Ergonomic 2-Column Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Module Index */}
          <nav
            aria-label="Siber güvenlik modülleri"
            className="lg:col-span-4 lg:sticky lg:top-20 space-y-2 max-h-[760px] overflow-y-auto pr-1"
          >
            {currentModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#FDF2F8] border-[#9D174D] shadow-[0_4px_16px_rgba(157,23,77,0.06)]'
                      : 'bg-white border-[#E6D7E1] hover:border-[#9D174D]/50'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold mt-0.5 shrink-0 tabular-nums ${
                        active ? 'text-[#9D174D]' : 'text-[#6B5A70]'
                      }`}
                    >
                      {String(mod.number).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`text-sm font-medium block leading-snug ${
                          active ? 'text-[#881337] font-semibold' : 'text-[#1F1622]'
                        }`}
                      >
                        {mod.shortTitle}
                      </span>
                      <span className="text-[11px] text-[#6B5A70] block mt-0.5">
                        {mod.focusTag}
                      </span>
                    </div>
                  </div>

                  {done && (
                    <CheckCircle2
                      className="w-4 h-4 text-[#047857] shrink-0"
                      aria-label="Tamamlandı"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Spacious 3-Page Lesson Canvas */}
          <article className="lg:col-span-8 rounded-2xl bg-white border border-[#E6D7E1] p-6 sm:p-9 lg:p-10 shadow-[0_2px_12px_rgba(35,25,38,0.03)] space-y-10">
            {/* Header & Calm Page Selector Tabs */}
            <header className="space-y-5 pb-6 border-b border-[#EFE5EC]">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B5A70]">
                <span className="font-mono tabular-nums">
                  Modül {String(activeModule.number).padStart(2, '0')} / {String(currentModules.length).padStart(2, '0')} · {activeModule.focusTag}
                </span>

                <div className="flex items-center gap-2">
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tamamlandı</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={toggleCompleted}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isCompleted
                        ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                        : 'bg-[#FAF7F9] border-[#E6D7E1] text-[#5A4B5E] hover:border-[#9D174D] hover:text-[#9D174D]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isCompleted ? 'Tamamlandı' : 'Tamamlandı İşaretle'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1622] leading-snug [text-wrap:balance]">
                  {activeModule.title}
                </h3>
              </div>

              {/* Clean Segmented Page Tabs */}
              <div
                role="tablist"
                aria-label="Ders anlatımı sayfaları"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F9] border border-[#E6D7E1] rounded-xl w-fit"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'all'}
                  onClick={() => setPageView('all')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'all'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tümünü Oku (Sayfa 1–3)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'page1'}
                  onClick={() => setPageView('page1')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'page1'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>1. Sıfırdan Mantık</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'page2'}
                  onClick={() => setPageView('page2')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'page2'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>2. Kavramlar &amp; Savunma</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pageView === 'page3'}
                  onClick={() => setPageView('page3')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    pageView === 'page3'
                      ? 'bg-[#9D174D] text-white'
                      : 'text-[#5E4E63] hover:text-[#231926]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3. Terminal &amp; Sınav</span>
                </button>
              </div>
            </header>

            {/* =====================================================================
                SAYFA 1 — SIFIRDAN ANLAŞILIR KONU ANLATIMI VE GÜNLÜK HAYAT MANTIĞI
               ===================================================================== */}
            {showPage1 && (
              <section
                aria-label="Sayfa 1: Sıfırdan Konu Anlatımı ve Mantık"
                className="space-y-8 pb-9 border-b border-[#E6D7E1]"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#EFE5EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <Lightbulb className="w-4 h-4" aria-hidden="true" />
                    <span>Sayfa 1 · Sıfırdan Anlatım ve Günlük Hayat Mantığı</span>
                  </div>
                  <span className="font-mono text-xs text-[#6B5A70]">01 / 03</span>
                </div>

                {/* Real-life story + Why it exists */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  <div className="md:col-span-7 p-6 rounded-2xl bg-[#FDF2F8]/65 border border-[#E6D7E1] space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#881337]">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Önce Günlük Hayattan Düşünelim</span>
                    </div>
                    <h4 className="font-display text-lg font-medium text-[#231926] leading-snug">
                      {extended.analogyTitle}
                    </h4>
                    <p className="text-[15px] text-[#35283A] leading-[1.8]">
                      <RichProse text={extended.analogyText} />
                    </p>
                  </div>

                  <div className="md:col-span-5 p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                      <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Bu Konuyu Neden Öğreniyoruz?</span>
                    </div>
                    <p className="text-[15px] text-[#35283A] leading-[1.8]">
                      <RichProse text={extended.whyItMatters} />
                    </p>
                  </div>
                </div>

                {/* Main Unhurried Long-Form Turkish Explanation */}
                <div className="space-y-4 max-w-[72ch]">
                  <h4 className="font-display text-xl font-medium text-[#231926]">
                    Konuyu Adım Adım ve Derinlemesine İnceleyelim
                  </h4>
                  <div className="space-y-4">
                    <p className="text-[15.5px] sm:text-base text-[#231926] leading-[1.85]">
                      <RichProse text={activeModule.whatItDoes} />
                    </p>
                    <p className="text-[15.5px] sm:text-base text-[#2D2231] leading-[1.85]">
                      <RichProse text={activeModule.howSystemWorks} />
                    </p>
                    {extended.page1DeepTheory.map((para, idx) => (
                      <p
                        key={`ext-${idx}`}
                        className="text-[15.5px] sm:text-base text-[#2D2231] leading-[1.85]"
                      >
                        <RichProse text={para} />
                      </p>
                    ))}
                  </div>
                </div>

                {/* Clear 3-Step Logic Flow */}
                <div className="pt-4 border-t border-[#EFE5EC] space-y-4">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    Sistem Hangi Sırayla İşler? (3 Basit Adım)
                  </h4>
                  <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {extended.page1SystemFlowSteps.map((stepText, idx) => (
                      <li
                        key={idx}
                        className="p-5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2"
                      >
                        <span className="font-mono text-xs font-semibold text-[#9D174D] tabular-nums block">
                          Adım {idx + 1}
                        </span>
                        <p className="text-sm text-[#2D2231] leading-[1.75]">
                          <RichProse text={stepText} />
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Golden Rules */}
                <div className="pt-4 border-t border-[#EFE5EC] space-y-3 max-w-[72ch]">
                  <h4 className="font-display text-lg font-medium text-[#231926]">
                    Aklında Kalması Gereken Önemli Kurallar
                  </h4>
                  <ul className="space-y-3">
                    {activeModule.keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[15px] text-[#35283A] leading-[1.8]"
                      >
                        <span className="font-mono text-xs font-semibold text-[#9D174D] mt-1 tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>
                          <RichProse text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* =====================================================================
                SAYFA 2 — KAVRAMLAR SÖZLÜĞÜ, SALDIRI VEKTÖRÜ VE MÜHENDİSLİK SAVUNMASI
               ===================================================================== */}
            {showPage2 && (
              <section
                aria-label="Sayfa 2: Kavramlar Sözlüğü ve Saldırı-Savunma"
                className="space-y-8 pb-9 border-b border-[#E6D7E1]"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#EFE5EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>Sayfa 2 · Kavramlar Sözlüğü, Saldırı Vektörleri ve Mühendislik Savunması</span>
                  </div>
                  <span className="font-mono text-xs text-[#6B5A70]">02 / 03</span>
                </div>

                {/* Spacious Editorial Concept Dictionary */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-display text-xl font-medium text-[#231926]">
                      Bu Konuda Geçen Tüm Kavramlar ve Protokoller
                    </h4>
                    <p className="text-sm text-[#6B5A70]">
                      Her kavramın teknik mekanizmasını ve üretim savunma notunu incele.
                    </p>
                  </div>

                  <div className="border border-[#E6D7E1] rounded-2xl divide-y divide-[#EFE5EC] bg-[#FAF7F9]/55 overflow-hidden">
                    {extended.page2GlossaryRows.map((row, idx) => (
                      <div
                        key={`${row.term}-${idx}`}
                        className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                      >
                        <div className="md:col-span-4 space-y-1.5">
                          <p className="text-sm font-semibold text-[#231926]">{row.term}</p>
                          <code className="inline-block font-mono text-xs px-2.5 py-1 rounded-lg bg-white border border-[#E6D7E1] text-[#881337] break-all">
                            {row.mechanismOrCommand}
                          </code>
                        </div>
                        <div className="md:col-span-8 space-y-2">
                          <p className="text-[14.5px] text-[#2D2231] leading-[1.75]">
                            <strong className="font-semibold text-[#231926]">Nasıl Çalışır / Ne İşe Yarar: </strong>
                            <RichProse text={row.howItWorksPlain} />
                          </p>
                          <p className="text-xs sm:text-[13.5px] text-[#5E4E63] leading-[1.7]">
                            <strong className="font-medium text-[#7B4B64]">Savunma Notu: </strong>
                            <RichProse text={row.defenseOrWarningNote} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Attack Vector vs Defense Architecture 2-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                  <div className="p-6 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#BE123C]">
                      <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{extended.page2AttackVector.title}</span>
                    </div>
                    <p className="text-sm text-[#881337] leading-[1.75]">
                      <RichProse text={extended.page2AttackVector.explanation} />
                    </p>
                    <p className="text-xs text-[#9F1239] bg-white/70 p-3 rounded-xl border border-[#FEE2E2] leading-relaxed">
                      <strong className="font-semibold">Örnek Senaryo: </strong>
                      <RichProse text={extended.page2AttackVector.exampleScenario} />
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#047857]">
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{extended.page2DefenseArchitecture.title}</span>
                    </div>
                    <p className="text-sm text-[#065F46] leading-[1.75]">
                      <RichProse text={extended.page2DefenseArchitecture.explanation} />
                    </p>
                    <p className="text-xs text-[#064E3B] bg-white/70 p-3 rounded-xl border border-[#D1FAE5] leading-relaxed">
                      <strong className="font-semibold">Mühendislik Önlemi: </strong>
                      <RichProse text={extended.page2DefenseArchitecture.mitigationSummary} />
                    </p>
                  </div>
                </div>

                {/* Practical Hardening Checklist */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#881337]">
                    <Wrench className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>Üretime Almadan Önce 4 Basit Sertleştirme Adımı</span>
                  </div>
                  <ul className="space-y-2.5">
                    {extended.page2HardeningChecklist.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#35283A] leading-[1.75]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#047857] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>
                          <RichProse text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* =====================================================================
                SAYFA 3 — TERMINAL & KONTROL LİSTESİ ANALİZİ VE SINAV HAZIRLIĞI
               ===================================================================== */}
            {showPage3 && (
              <section
                aria-label="Sayfa 3: Terminal Komutları ve Sınav Hazırlığı"
                className="space-y-8"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#EFE5EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9D174D]">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Sayfa 3 · Adım Adım Terminal Analizi, Quiz ve Mülakat Soru-Cevapları</span>
                  </div>
                  <span className="font-mono text-xs text-[#6B5A70]">03 / 03</span>
                </div>

                {/* Terminal & Command Walkthrough */}
                <div className="space-y-4">
                  <div className="space-y-2 max-w-[72ch]">
                    <h4 className="font-display text-xl font-medium text-[#1F1622]">
                      Uygulama ve Komut Doğrulama Özeti
                    </h4>
                    <p className="text-[15px] text-[#35283A] leading-[1.8]">
                      <RichProse text={extended.page3TerminalSummary} />
                    </p>
                  </div>

                  {/* Interactive Complete Line-by-Line Terminal Analysis */}
                  <div className="rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9]/75 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowLineBreakdown((prev) => !prev)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FDF2F8]/60 transition-colors cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-[#881337] inline-flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                        <span>
                          Satır Satır Türkçe Terminal Analizi ({activeModule.terminalLines.length} Satır)
                        </span>
                      </span>
                      <span className="text-xs font-medium text-[#6B5A70] inline-flex items-center gap-1">
                        <span>{showLineBreakdown ? 'Gizle' : 'Aç'}</span>
                        {showLineBreakdown ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {showLineBreakdown && (
                      <ol className="divide-y divide-[#EFE5EC] border-t border-[#E6D7E1] bg-white/85">
                        {activeModule.terminalLines.map((line, idx) => {
                          const lower = line.trim().toLowerCase();
                          let explanation = 'Komut blokları arasındaki akış veya yapılandırma satırı.';
                          if (line.trim().startsWith('#') || line.trim().startsWith('//')) {
                            explanation = `Açıklama notu: Bu satır ilgili kontrolün amacını belirtir.`;
                          } else if (lower.includes('nmap') || lower.includes('dig') || lower.includes('openssl') || lower.includes('iptables') || lower.includes('ufw')) {
                            explanation = `Güvenlik / ağ denetim komutu: Belirtilen parametrelerle hedef sistemin güvenlik veya bağlantı durumunu test eder.`;
                          } else if (lower.includes('chmod') || lower.includes('chown') || lower.includes('find')) {
                            explanation = `Dosya izin / yetkilendirme kontrolü: Sistem güvenliği için gerekli yetki sınırlarını denetler.`;
                          } else if (line.trim()) {
                            explanation = `Yapılandırma / çıktı parametresi: Beklenen kural veya komut çıktısını gösterir.`;
                          }

                          return (
                            <li
                              key={idx}
                              className="px-5 py-3 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                            >
                              <div className="md:col-span-5 flex items-baseline gap-2.5 min-w-0">
                                <span className="font-mono text-[11px] font-semibold text-[#9D174D] tabular-nums shrink-0">
                                  Satır {String(idx + 1).padStart(2, '0')}
                                </span>
                                <code className="font-mono text-xs text-[#1F1622] bg-[#FAF7F9] px-2 py-0.5 rounded border border-[#EFE5EC] truncate max-w-full">
                                  {line || ' '}
                                </code>
                              </div>
                              <p className="md:col-span-7 text-xs sm:text-[13.5px] text-[#35283A] leading-relaxed">
                                <RichProse text={explanation} />
                              </p>
                            </li>
                          );
                        })}
                      </ol>
                    )}
                  </div>

                  {/* Clean Terminal Block */}
                  <div className="rounded-xl bg-[#1F1622] overflow-hidden border border-[#2D2231]">
                    <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#D8C9DC] inline-flex items-center gap-1.5 truncate">
                        <Terminal className="w-3.5 h-3.5 text-[#F472B6] shrink-0" aria-hidden="true" />
                        <span className="truncate">{activeModule.terminalTitle}</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyTerminal}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono text-[#E7DCEB] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-300" aria-hidden="true" />
                            <span>Kopyalandı</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>Kopyala</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 overflow-x-auto font-mono text-xs sm:text-[13px] leading-6 text-[#F5EDF7]">
                      {activeModule.terminalLines.map((line, i) => {
                        const isComment = line.trimStart().startsWith('#');
                        return (
                          <div
                            key={i}
                            className={isComment ? 'text-[#B89EC0]' : 'text-[#F8F3FA]'}
                          >
                            {line || ' '}
                          </div>
                        );
                      })}
                    </pre>
                  </div>
                </div>

                {/* Gentle Interactive Self-Check Quiz */}
                <div className="pt-6 border-t border-[#EFE5EC] space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#9D174D] inline-flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bölüm Kontrolü (Kendini Test Et)</span>
                    </span>
                    <p className="text-sm font-medium text-[#1F1622] leading-relaxed">
                      {activeModule.quiz.question}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {activeModule.quiz.options.map((opt, idx) => {
                      const picked = selectedOption === idx;
                      const isRight = idx === activeModule.quiz.correctIndex;
                      let btnCls =
                        'bg-[#FAF7F9] border-[#E6D7E1] text-[#231926] hover:border-[#9D174D] hover:bg-white';
                      if (picked && isRight) {
                        btnCls = 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]';
                      } else if (picked && !isRight) {
                        btnCls = 'bg-[#FDF2F8] border-[#9D174D] text-[#881337]';
                      } else if (selectedOption !== null && isRight) {
                        btnCls = 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#064E3B]';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAnswerQuiz(idx)}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${btnCls}`}
                        >
                          <span className="leading-relaxed">
                            <strong className="font-mono text-[#9D174D] mr-2">
                              {String.fromCharCode(65 + idx)}.
                            </strong>
                            {opt}
                          </span>
                          {picked &&
                            (isRight ? (
                              <CheckCircle2
                                className="w-4 h-4 text-[#047857] shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="w-4 h-4 text-[#9D174D] shrink-0"
                                aria-hidden="true"
                              />
                            ))}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
                        <strong className="text-[#1F1622]">Açıklama: </strong>
                        {activeModule.quiz.explanation}
                      </p>
                      {activeIndex < currentModules.length - 1 && (
                        <button
                          type="button"
                          onClick={goToNextModule}
                          className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Sonraki Modül</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Sınav & Mülakat Hazırlığı: Detaylı Soru – Cevap */}
                {extended.page3ExamAndInterviewQA.length > 0 && (
                  <div className="pt-6 border-t border-[#EFE5EC] space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#9D174D]">
                        Sınav &amp; Mülakat Hazırlığı
                      </p>
                      <h4 className="font-display text-xl font-medium text-[#1F1622]">
                        Derinleştirici Soru – Cevap Tekrarı
                      </h4>
                      <p className="text-sm text-[#6B5A70]">
                        Sınavlarda ve teknik görüşmelerde bu konudan çıkabilecek kritik soruları ve
                        eksiksiz çözümlerini incele.
                      </p>
                    </div>

                    <div className="border border-[#E6D7E1] rounded-2xl divide-y divide-[#EFE5EC] bg-[#FAF7F9]/60 overflow-hidden">
                      {extended.page3ExamAndInterviewQA.map((qa, idx) => {
                        const isOpen = openExamIdx === idx;
                        return (
                          <div key={idx} className="bg-white/75">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenExamIdx(isOpen ? null : idx)}
                              className="w-full px-5 py-4 flex items-start justify-between gap-4 text-left hover:bg-[#FDF2F8]/55 transition-colors cursor-pointer"
                            >
                              <span className="text-sm sm:text-[15px] font-semibold text-[#1F1622] leading-relaxed">
                                <RichProse text={qa.question} />
                              </span>
                              <span className="shrink-0 mt-0.5 text-[#7B4B64]">
                                {isOpen ? (
                                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-4 pt-1 border-t border-[#EFE5EC] bg-[#FAF7F9]/70">
                                <p className="text-sm sm:text-[14.5px] text-[#35283A] leading-[1.8]">
                                  <strong className="font-semibold text-[#881337] mr-1.5">
                                    Detaylı Cevap:
                                  </strong>
                                  <RichProse text={qa.answer} />
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Footer Navigation */}
            <footer className="pt-6 border-t border-[#EFE5EC] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleCompleted}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isCompleted
                      ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                      : 'bg-[#9D174D] text-white border-[#9D174D] hover:bg-[#831843]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{isCompleted ? 'Modül Tamamlandı' : 'Bu Modülü Tamamla'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activeIndex > 0) {
                      setActiveId(currentModules[activeIndex - 1].id);
                      const el = document.getElementById('siber-guvenlik');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  disabled={activeIndex === 0}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#1F1622] bg-white border border-[#E6D7E1] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Önceki Modül</span>
                </button>
                <button
                  type="button"
                  onClick={goToNextModule}
                  disabled={activeIndex >= currentModules.length - 1}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#1F1622] bg-white border border-[#E6D7E1] rounded-lg hover:bg-[#FAF7F9] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <span>Sonraki Modül</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
};
