import React from 'react';
import {
  Award,
  Boxes,
  Code2,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Send,
  ShieldCheck,
  Table2,
  Terminal,
} from 'lucide-react';
import { YUSUF_IPEK_VIDEO_RESOURCES } from '../data/linuxGuideData';
import type { FullStackSubTab } from './FullStackAcademySection';
import type { WorkspacePage } from './Header';

interface HomeDirectoryProps {
  onOpenArea: (page: WorkspacePage, subTab?: string) => void;
  onOpenFullStackTab: (tab: FullStackSubTab) => void;
}

export const HomeDirectory: React.FC<HomeDirectoryProps> = ({
  onOpenArea,
  onOpenFullStackTab,
}) => {
  const areas = [
    {
      key: 'fs-curriculum',
      onClick: () => onOpenFullStackTab('curriculum'),
      icon: Layers,
      title: 'Full Stack Akademi (7 Teknoloji)',
      description:
        'React.js, Next.js, TypeScript, Node.js/Express, REST/GraphQL, JWT/OAuth ve Docker dersleri, kodlar ve güvenlik notları.',
    },
    {
      key: 'cyber',
      onClick: () => onOpenArea('cyber'),
      icon: ShieldCheck,
      title: 'Siber Güvenlik & AppSec',
      description:
        'Web uygulama güvenliği, OWASP Top 10, sızma testi metodolojisi, veritabanı sertleştirme, SS7 ve savunma mimarisi.',
    },
    {
      key: 'fs-rest-gql',
      onClick: () => onOpenFullStackTab('rest-graphql'),
      icon: GitBranch,
      title: 'REST ve GraphQL Karşılaştırıcı',
      description:
        'Over-fetching, Under-fetching, DataLoader (N+1), BOLA ve derin döngüsel sorgu savunmalarını canlı incele.',
    },
    {
      key: 'fs-pkce',
      onClick: () => onOpenFullStackTab('pkce'),
      icon: Lock,
      title: 'OAuth 2.0 + PKCE Akışı',
      description:
        'Gerçek Web Crypto SHA-256 code_challenge üretip 6 adımlı güvenli yetkilendirme akışını etkileşimli deneyimle.',
    },
    {
      key: 'fs-docker',
      onClick: () => onOpenFullStackTab('docker-lab'),
      icon: Boxes,
      title: 'Docker Sertleştirme Atölyesi',
      description:
        'Next.js ve Node.js/Express için multi-stage, non-root Dockerfile oluştur ve güvenlik kontrollerini anlık gör.',
    },
    {
      key: 'api-lab',
      onClick: () => onOpenArea('backend-lab', 'api'),
      icon: Send,
      title: 'REST API & HTTP Laboratuvarı',
      description:
        'GET, POST, PUT, DELETE isteklerini, HTTP durum kodlarını ve Bearer JWT akışını tarayıcıda canlı test et.',
    },
    {
      key: 'sql-lab',
      onClick: () => onOpenArea('backend-lab', 'sql'),
      icon: Table2,
      title: 'Canlı SQL & Veritabanı Atölyesi',
      description:
        'Gerçek tablolar üzerinde JOIN, GROUP BY, indeksleme, yürütme planı ve 1NF–3NF normalizasyon pratiği yap.',
    },
    {
      key: 'toolbox',
      onClick: () => onOpenArea('backend-lab', 'toolbox'),
      icon: KeyRound,
      title: 'JWT · JSON · Regex · SHA-256',
      description:
        'JWT çözücü, JSON doğrulayıcı, Regex test aracı, Base64/SHA-256 ve HTTP durum kodları araç kutusu.',
    },
    {
      key: 'linux',
      onClick: () => onOpenArea('linux'),
      icon: Terminal,
      title: 'Linux & DevOps Kaynakları',
      description:
        `Çekirdek mimarisi, açılış süreci, FHS, canlı chmod aracı, ${YUSUF_IPEK_VIDEO_RESOURCES.length} video rehberi ve tüm kaynak bağlantıları.`,
    },
    {
      key: 'career',
      onClick: () => onOpenArea('backend-lab', 'career'),
      icon: Award,
      title: 'Full Stack & AppSec Kariyer Haritası',
      description:
        'Junior’dan Senior’a tüm yetkinlik hedeflerini takip et ve raporunu PDF veya Markdown olarak indir.',
    },
    {
      key: 'knowledge',
      onClick: () => onOpenArea('knowledge'),
      icon: Database,
      title: 'Bilgi Bankası',
      description:
        'Full Stack, Docker, Linux, siber güvenlik, PDF ve YouTube notların bulut veritabanında düzenli saklanır.',
    },
    {
      key: 'lessons',
      onClick: () => onOpenArea('lessons', 'rehber'),
      icon: Code2,
      title: 'Programlama Dilleri & Pratik',
      description:
        'JavaScript, Python, C#, Java, PHP, SQL ve C/C++ için konu anlatımları, kod yazma rehberi ve hata avı.',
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
            Full Stack geliştirme ve siber güvenlik hedeflerin için ihtiyacın olan modülü seç.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <button
                key={area.key}
                type="button"
                onClick={area.onClick}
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
