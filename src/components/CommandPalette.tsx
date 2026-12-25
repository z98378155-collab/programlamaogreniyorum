import React, { useEffect } from 'react';
import { Command } from 'cmdk';
import {
  BookOpen,
  Bug,
  Code2,
  Columns2,
  Cpu,
  FileDown,
  Focus,
  GraduationCap,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Timer,
  Wrench,
  X,
} from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import { CYBER_LAW_DEFENSE_MODULES } from '../data/cyberLawAndDefense';
import { CYBER_SECURITY_MODULES } from '../data/cyberSecurity';
import { EXPLOITATION_ART_MODULES } from '../data/exploitationArtTr';
import { KALI_BOOK_MODULES } from '../data/kaliHackingBookTr';
import { MEB_CYBER_11_MODULES } from '../data/mebCyber11';
import { PENTEST_AND_DB_SECURITY_MODULES } from '../data/pentestAndDbSecurityTr';
import { PHYSICAL_ZENKO_SOCIAL_MODULES } from '../data/physicalZenkoSocialTr';
import { RED_TEAM_AND_IOT_MODULES } from '../data/redTeamAndIotSecurityTr';
import { SS7_SECURITY_MODULES } from '../data/ss7SecurityTr';
import { WEB_APP_SECURITY_MODULES } from '../data/webAppSecurityTr';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import { LESSON_CHAPTERS } from '../data/lessons';
import { PRACTICE_CHALLENGES } from '../data/practice';
import { PROGRAMMING_TOOLS } from '../data/programmingTools';
import { SE_CHAPTERS } from '../data/softwareEngineering';
import { FULLSTACK_TRACKS, type FullStackTrackId } from '../data/fullStackCurriculum';
import type { KnowledgeEntry } from '../data/knowledgeRepository';
import type { FullStackSubTab } from './FullStackAcademySection';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDark: boolean;
  zenMode: boolean;
  knowledgeEntries?: KnowledgeEntry[];
  onToggleDark: () => void;
  onToggleZen: () => void;
  onOpenCheatSheet: () => void;
  onOpenAppearance: () => void;
  onOpenPomodoro: () => void;
  onSelectLanguage: (lang: LanguageId) => void;
  onNavigateChapter: (lang: LanguageId, chapterId: string) => void;
  onNavigateAlgorithm: (lang: LanguageId, algorithmId: string) => void;
  onNavigateSEChapter: (chapterId: string) => void;
  onNavigateCyberModule: (moduleId: string) => void;
  onNavigateSection: (sectionId: string, lang?: LanguageId) => void;
  onNavigateFullStack?: (trackId?: FullStackTrackId, tab?: FullStackSubTab) => void;
  onNavigateKnowledgeEntry?: (entryId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  isDark,
  zenMode,
  knowledgeEntries = [],
  onToggleDark,
  onToggleZen,
  onOpenCheatSheet,
  onOpenAppearance,
  onOpenPomodoro,
  onSelectLanguage,
  onNavigateChapter,
  onNavigateAlgorithm,
  onNavigateSEChapter,
  onNavigateCyberModule,
  onNavigateSection,
  onNavigateFullStack,
  onNavigateKnowledgeEntry,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  const closeAnd = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh] bg-[#160F19]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Hızlı Komut Paleti"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl overflow-hidden bg-white border border-[#E6D7E1] shadow-[0_24px_60px_rgba(22,15,25,0.32)]">
        <Command label="KodAtölyesi Hızlı Arama" className="flex flex-col">
          {/* Search Input Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EFE5EC]">
            <Search className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
            <Command.Input
              autoFocus
              placeholder="Dil, konu, React, Next.js, GraphQL, PKCE, Docker veya SQL ara... (örn: XSS, JOIN, JWT)"
              className="flex-1 bg-transparent text-sm text-[#231926] placeholder:text-[#8E7A93] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Kapat"
              className="p-1 rounded-md text-[#6B5A70] hover:text-[#231926] hover:bg-[#FAF7F9] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Results List */}
          <Command.List className="max-h-[60vh] overflow-y-auto p-2 space-y-2">
            <Command.Empty className="py-10 text-center text-sm text-[#6B5A70]">
              Aradığın ifadeyle eşleşen konu veya araç bulunamadı.
            </Command.Empty>

            {/* Full Stack + AppSec 7 Core Tracks & Labs */}
            {onNavigateFullStack && (
              <Command.Group
                heading="Full Stack ve Siber Güvenlik Akademisi"
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
              >
                {FULLSTACK_TRACKS.map((track) => (
                  <Command.Item
                    key={track.id}
                    value={`fullstack ${track.name} ${track.layer} ${track.tagline}`}
                    onSelect={() => closeAnd(() => onNavigateFullStack(track.id, 'curriculum'))}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Code2 className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                      <span>{track.name} — {track.layer}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6B5A70]">Full Stack</span>
                  </Command.Item>
                ))}
                <Command.Item
                  value="rest graphql karsilastirici dataloader n+1 bola depth limit"
                  onSelect={() => closeAnd(() => onNavigateFullStack('rest-graphql', 'rest-graphql'))}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>REST ve GraphQL Karşılaştırıcı Laboratuvarı</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5A70]">Simülatör</span>
                </Command.Item>
                <Command.Item
                  value="oauth 2.0 pkce sha256 jwt state authorize token akisi"
                  onSelect={() => closeAnd(() => onNavigateFullStack('jwt-oauth', 'pkce'))}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>OAuth 2.0 + PKCE (S256) İnteraktif Akışı</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5A70]">Simülatör</span>
                </Command.Item>
                <Command.Item
                  value="docker dockerfile sertlestirme multi-stage non-root trivy compose"
                  onSelect={() => closeAnd(() => onNavigateFullStack('docker', 'docker-lab'))}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Terminal className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                    <span>Docker Sertleştirme Atölyesi & Dockerfile Oluşturucu</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5A70]">Atölye</span>
                </Command.Item>
              </Command.Group>
            )}

            {/* Knowledge Bank Archive */}
            {onNavigateKnowledgeEntry && knowledgeEntries.length > 0 && (
              <Command.Group
                heading={`Bilgi Bankası Rehberleri (${knowledgeEntries.length} Doküman)`}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
              >
                {knowledgeEntries.map((entry) => (
                  <Command.Item
                    key={entry.id}
                    value={`bilgi bankasi ${entry.title} ${entry.summary} ${entry.tags.join(' ')}`}
                    onSelect={() => closeAnd(() => onNavigateKnowledgeEntry(entry.id))}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                      <span className="truncate">{entry.title}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">Arşiv</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {/* Quick Studio Actions */}
            <Command.Group
              heading="Hızlı Stüdyo Eylemleri"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              <Command.Item
                value="punto yazi boyutu buyut kucult renk paleti tema degistir yazi stili font tipi gorunum satir araligi"
                onSelect={() => closeAnd(onOpenAppearance)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Palette className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Punto Büyütme, Renk Paleti ve Yazı Stili Ayarları (Aa)</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">Görünüm</span>
              </Command.Item>

              <Command.Item
                value="gece modu karanlik tema aydinlik tema theme dark light"
                onSelect={() => closeAnd(onToggleDark)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  {isDark ? (
                    <Sun className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  ) : (
                    <Moon className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  )}
                  <span>{isDark ? 'Aydınlık Gül-Alabaster Temaya Geç' : 'Editoryal Gece Modunu Aç (Obsidyen & Bordo)'}</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">Tema</span>
              </Command.Item>

              <Command.Item
                value="pomodoro odak sayaci zamanlayici 25 5 gunluk calisma serisi haftalik hedef"
                onSelect={() => closeAnd(onOpenPomodoro)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Timer className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Pomodoro Odak Sayacı & Günlük Çalışma Serisi</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">25 / 5 dk</span>
              </Command.Item>

              <Command.Item
                value="koddaki hatayi bul hata avi bocek avi bug hunt debug c java python javascript sql"
                onSelect={() => closeAnd(() => onNavigateSection('hata-avi'))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Bug className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>“Koddaki Hatayı Bul” (Hata Avı) Atölyesi</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">15 Vaka</span>
              </Command.Item>

              <Command.Item
                value="odak modu zen mode dikkat dagitmadan oku"
                onSelect={() => closeAnd(onToggleZen)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Focus className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>{zenMode ? 'Odak Modundan (Zen) Çık' : 'Odak Modunu (Zen Mode) Başlat'}</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">Esc ile çık</span>
              </Command.Item>

              <Command.Item
                value="ozet karti cheat sheet pdf indir markdown"
                onSelect={() => closeAnd(onOpenCheatSheet)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileDown className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Tek Sayfalık Dil Özet Kartı (Cheat Sheet & PDF/MD)</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">PDF / MD</span>
              </Command.Item>

              <Command.Item
                value="yan yana dil karsilastirma split view kiyasla"
                onSelect={() => closeAnd(() => onNavigateSection('araclar'))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Columns2 className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Yan Yana Dil Karşılaştırma (Split View) & Mini Kod Test Alanı</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">Araçlar</span>
              </Command.Item>

              <Command.Item
                value="tur donusumleri cast casting simulator"
                onSelect={() => closeAnd(() => onNavigateSection('tur-donusumleri'))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Canlı Tür Dönüşümü Simülatörü ve 8 Dil Rehberi</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">Simülatör</span>
              </Command.Item>

              <Command.Item
                value="programlama dilleri uygulamalari araclar karar tablosu karsilastirma matrisi hangi dili ogrenmeliyim avantaj dezavantaj ide veritabani bulut"
                onSelect={() => closeAnd(() => onNavigateSection('uygulamalar'))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Wrench className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Diller & Araçlar Avantaj/Dezavantaj Karşılaştırma ve Karar Tablosu</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">Karar Matrisi</span>
              </Command.Item>

              <Command.Item
                value="dbms veritabani mssql postgresql mysql sqlite mongodb redis oracle cloud oci always free a1.flex 10 tb 20 gb react nextjs django fastapi spring boot flutter pytorch tensorflow opencv docker postman kutuphaneler"
                onSelect={() => closeAnd(() => onNavigateSection('uygulamalar'))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Veri Tabanları (DBMS), Kütüphaneler & DevOps Kataloğu (OS / Kullanım)</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">26 Teknoloji</span>
              </Command.Item>

              <Command.Item
                value="yapay zeka 2026 llm chatgpt gpt-6 claude opus sonnet gemini 4 deepseek llama 4 grok qwen mistral cursor claude code copilot codex cli ollama archify spagetti kod rontgeni mimari sema internal-leak import cycle llms.txt automapper fluentvalidation ef core dapper semantic kernel ml.net globalexceptionhandler middleware serilog exception handling apierrorresponse"
                onSelect={() => closeAnd(() => onNavigateSection('uygulamalar'))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>2026 Yapay Zeka Modelleri, .NET API (Serilog &amp; GlobalExceptionHandler)</span>
                </span>
                <span className="text-[11px] font-mono text-[#6B5A70]">AI &amp; .NET</span>
              </Command.Item>
            </Command.Group>

            {/* Cybersecurity Academy (102 Modules: 12 Tracks) */}
            <Command.Group
              heading="Siber Güvenlik Akademisi (Temel, Hukuk, Kali, SS7, Sızma Testi, DB, Red Team, IoT, Sistem/Bellek, Web, Fiziksel & Sosyal Medya · 102 Modül)"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {[
                ...MEB_CYBER_11_MODULES,
                ...CYBER_LAW_DEFENSE_MODULES,
                ...CYBER_SECURITY_MODULES,
                ...KALI_BOOK_MODULES,
                ...SS7_SECURITY_MODULES,
                ...PENTEST_AND_DB_SECURITY_MODULES,
                ...RED_TEAM_AND_IOT_MODULES,
                ...EXPLOITATION_ART_MODULES,
                ...WEB_APP_SECURITY_MODULES,
                ...PHYSICAL_ZENKO_SOCIAL_MODULES,
              ].map((mod) => (
                <Command.Item
                  key={mod.id}
                  value={`siber guvenlik cybersecurity meb 11 hukuk 7545 nis2 cra kvkk fintech savunma kali linux bash chmod bluez ipsec kriptografi ss7 telecom stp scp mtp sccp isup tcap sigtran m2pa m3ua sua sctp femtocell sip diameter home routing sizma testi pentest osint nmap lm hash sqli xss rootkit raporlama veritabani guvenligi oracle tns plsql db2 drda informix csm sybase tds mysql innodb mssql xp_cmdshell postgresql pg_hba red team c2 ttd ttm redirector s3 trufflehog ssti ssrf xxe active directory bloodhound kerberoasting dcsync detectionlab lolbins wdac osquery iot uart spi i2c jtag openocd gdb binwalk qemu fat firmadyne firmwalker apk jadx sdr gnuradio hackrf zigbee killerbee ble gatt gatttool ubertooth gcc objdump x86 stack heap buffer overflow format string dtors got plt relro libpcap syncookies shellcode pic ret2libc aslr rsa fms wep rc4 ppm web uygulama guvenligi wahh sop cors csp csrf dom xss race condition http smuggling burp hsts pin tumbler wafer tubular warded kilit fiziksel guvenlik spool serrated micah zenko groupthink millennium challenge sosyal medya facebook whatsapp instagram twitter e2ee fido2 sim swap modul ${mod.number} ${mod.shortTitle} ${mod.title} ${mod.focusTag} ${mod.whatItDoes}`}
                  onSelect={() => closeAnd(() => onNavigateCyberModule(mod.id))}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      <span className="font-semibold">{mod.focusTag}:</span> {mod.shortTitle}
                    </span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">
                    Modül {String(mod.number).padStart(2, '0')}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Software Engineering 13 Chapters */}
            <Command.Group
              heading="Yazılım Mühendisliği Akademisi (13 Bölüm · 104 Alıştırma)"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {SE_CHAPTERS.map((ch) => (
                <Command.Item
                  key={ch.id}
                  value={`yazilim muhendisligi bolum ${ch.number} ${ch.title} ${ch.subtitle} ${ch.topics.map((t) => t.title).join(' ')}`}
                  onSelect={() => closeAnd(() => onNavigateSEChapter(ch.id))}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <GraduationCap className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      <span className="font-semibold">Bölüm {String(ch.number).padStart(2, '0')}:</span>{' '}
                      {ch.title}
                    </span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">
                    {ch.topics.length} konu
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Programming Applications & Tools */}
            <Command.Group
              heading="Programlama Uygulamaları (Avantaj & Dezavantaj)"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {PROGRAMMING_TOOLS.map((tool) => (
                <Command.Item
                  key={tool.id}
                  value={`uygulama arac ${tool.name} ${tool.categoryLabel} ${tool.supportedTech} ${tool.whatItDoes}`}
                  onSelect={() => closeAnd(() => onNavigateSection('uygulamalar'))}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <Wrench className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                    <span className="truncate font-medium">{tool.name}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">
                    {tool.categoryLabel}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Languages */}
            <Command.Group
              heading="Programlama Dilleri (8 Dil)"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {LANGUAGE_ORDER.map((lid) => {
                const lang = LANGUAGES[lid];
                return (
                  <Command.Item
                    key={lid}
                    value={`${lang.name} ${lang.paradigm} ${lang.typingSystem} ${lang.engineeringFocus}`}
                    onSelect={() => closeAnd(() => onSelectLanguage(lid))}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Code2 className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-xs text-[#6B5A70] truncate">{lang.paradigm}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">Dili Seç</span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            {/* All 51 Lesson Modules */}
            <Command.Group
              heading="Konu Anlatımı Modülleri"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {LESSON_CHAPTERS.map((ch) => {
                const langName = LANGUAGES[ch.languageId].name;
                return (
                  <Command.Item
                    key={ch.id}
                    value={`${langName} ${ch.title} ${ch.subtitle} ${ch.keyTakeaways.join(' ')}`}
                    onSelect={() => closeAnd(() => onNavigateChapter(ch.languageId, ch.id))}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        <span className="font-semibold">{langName}:</span> {ch.title}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">
                      Modül {String(ch.chapterNumber).padStart(2, '0')}
                    </span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            {/* Algorithms */}
            <Command.Group
              heading="Canlı Algoritma Simülasyonları"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {ALGORITHMS.map((algo) => {
                const langName = LANGUAGES[algo.languageId].name;
                return (
                  <Command.Item
                    key={algo.id}
                    value={`${langName} algoritma ${algo.title} ${algo.problemSummary}`}
                    onSelect={() => closeAnd(() => onNavigateAlgorithm(algo.languageId, algo.id))}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Cpu className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        <span className="font-semibold">{langName}:</span> {algo.title}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">
                      {algo.timeComplexity}
                    </span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            {/* Practice Challenges */}
            <Command.Group
              heading="Pratik Alıştırmalar"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#9D174D]"
            >
              {PRACTICE_CHALLENGES.map((pr) => {
                const langName = LANGUAGES[pr.languageId].name;
                return (
                  <Command.Item
                    key={pr.id}
                    value={`${langName} pratik soru ${pr.title} ${pr.category} ${pr.difficulty}`}
                    onSelect={() => closeAnd(() => onNavigateSection('pratik', pr.languageId))}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-[#231926] cursor-pointer data-[selected=true]:bg-[#FDF2F8] data-[selected=true]:text-[#881337]"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Terminal className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        <span className="font-semibold">{langName}:</span> {pr.title}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6B5A70] shrink-0">Pratik</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>

          {/* Footer Hints */}
          <div className="px-4 py-2.5 border-t border-[#EFE5EC] bg-[#FAF7F9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B5A70]">
            <span>Yukarı/Aşağı oklarla seç, Enter ile atla</span>
            <span className="font-mono">Ctrl + K / Esc</span>
          </div>
        </Command>
      </div>
    </div>
  );
};
