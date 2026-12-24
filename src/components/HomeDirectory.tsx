import React from 'react';
import {
  Award,
  Briefcase,
  Code2,
  Database,
  KeyRound,
  Send,
  ShieldCheck,
  Table2,
  Terminal,
} from 'lucide-react';
import { LANGUAGES, type LanguageId } from '../data/languages';
import { YUSUF_IPEK_VIDEO_RESOURCES } from '../data/linuxGuideData';
import type { WorkspacePage } from './Header';

interface HomeDirectoryProps {
  activeLanguage: LanguageId;
  onOpenArea: (page: WorkspacePage, subTab?: string) => void;
}

export const HomeDirectory: React.FC<HomeDirectoryProps> = ({
  activeLanguage,
  onOpenArea,
}) => {
  const langName = LANGUAGES[activeLanguage].name;

  const areas = [
    {
      id: 'linux' as const,
      subTab: undefined,
      icon: Terminal,
      title: 'Linux İşletim Sistemi & Kaynaklar',
      description:
        `Çekirdek mimarisi, açılış süreci, FHS, canlı chmod aracı, ${YUSUF_IPEK_VIDEO_RESOURCES.length} YouTube video rehberi, uygulama buzdağı ve tüm kaynak bağlantıları.`,
    },
    {
      id: 'backend-lab' as const,
      subTab: 'api',
      icon: Send,
      title: 'REST API & HTTP Laboratuvarı',
      description:
        'GET, POST, PUT, DELETE isteklerini, HTTP durum kodlarını ve Bearer JWT akışını canlı test et.',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'sql',
      icon: Table2,
      title: 'Canlı SQL & Veritabanı Atölyesi',
      description:
        'Gerçek tablolar üzerinde JOIN, GROUP BY, indeksleme ve 1NF–3NF normalizasyon pratiği yap.',
    },
    {
      id: 'lessons' as const,
      subTab: 'rehber',
      icon: Code2,
      title: `${langName} Kod Yazma Rehberi`,
      description:
        'Operatör kuralları, temel anahtar kelimeler ve adım adım “Neyi Nasıl Yazarım?” örnekleri.',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'interview',
      icon: Briefcase,
      title: 'Mülakat & Sistem Tasarımı',
      description:
        'SOLID, Clean Architecture, Redis, ACID ve mikroservis mülakat soruları ile mimari vakalar.',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'toolbox',
      icon: KeyRound,
      title: 'Backend Araç Kutusu',
      description:
        'JWT çözücü, JSON doğrulayıcı, Regex test aracı, Base64/SHA-256 ve HTTP durum kodları.',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'career',
      icon: Award,
      title: 'Backend Kariyer Haritası',
      description:
        'Junior’dan Senior’a yetkinlik hedeflerini takip et ve ilerlemeni PDF raporu olarak indir.',
    },
    {
      id: 'knowledge' as const,
      subTab: undefined,
      icon: Database,
      title: 'Bilgi Bankası',
      description:
        'SQL, PHP, C#/.NET, bulut dağıtım ve güvenlik dokümanları bulut veritabanında düzenli saklanır.',
    },
    {
      id: 'cyber' as const,
      subTab: undefined,
      icon: ShieldCheck,
      title: 'Uygulama & Sistem Güvenliği',
      description:
        'Sızma testi metodolojisi, veritabanı sunucusu sertleştirme, SS7 telekom, Kali Linux, kriptografi ve kurumsal savunma.',
    },
    {
      id: 'practice' as const,
      subTab: 'pratik',
      icon: Terminal,
      title: 'Kodlama Pratikleri & Hata Avı',
      description:
        'Tarayıcı içi kod editöründe çözümlerini dene ve gerçek hata senaryolarını yakala.',
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-9">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-tight text-[#1F1622]">
            Çalışma alanları
          </h2>
          <p className="text-sm text-[#5E5262] leading-relaxed">
            İhtiyacın olan modülü seçerek doğrudan çalışmaya başlayabilirsin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <button
                key={area.title}
                type="button"
                onClick={() => onOpenArea(area.id, area.subTab)}
                className="group text-left p-6 rounded-xl bg-[#FCF9FB] border border-[#EFE7EC] hover:border-[#D4B8C7] hover:bg-white transition-colors duration-150 flex flex-col gap-3 cursor-pointer"
              >
                <Icon
                  className="w-[18px] h-[18px] text-[#9D174D] shrink-0"
                  aria-hidden="true"
                />

                <h3 className="font-display text-[17px] font-medium text-[#1F1622] group-hover:text-[#881337] transition-colors leading-snug">
                  {area.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#5E5262] leading-relaxed">
                  {area.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
