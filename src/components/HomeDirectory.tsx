import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Bug,
  Database,
  GraduationCap,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { LANGUAGES, type LanguageId } from '../data/languages';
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
      id: 'knowledge' as const,
      subTab: undefined,
      icon: Database,
      tag: '10 Konu Paketi · Bulut Destekli',
      title: 'Mühendislik Bilgi Bankası',
      description:
        'Programlama temelleri, SQL/VTYS, PHP, C#/.NET, bulut/Git dağıtım rehberleri, güncel yapay zeka araçları, siber güvenlik ve hukuk notları tek veritabanında.',
      action: 'Bilgi Bankasını Aç',
    },
    {
      id: 'lessons' as const,
      subTab: 'konular',
      icon: BookOpen,
      tag: `${langName} · 8 Dil`,
      title: 'Diller, Konular & Algoritmalar',
      description:
        'Seçtiğin programlama dilinde temel kavramları, detaylı konu anlatımlarını ve adım adım algoritma simülasyonlarını tek ekranda çalış.',
      action: 'Derslere Geç',
    },
    {
      id: 'apps' as const,
      subTab: undefined,
      icon: Wrench,
      tag: 'DBMS · Yapay Zeka (2026) · .NET',
      title: 'Uygulamalar, Kütüphaneler & Yapay Zeka',
      description:
        'Veritabanları (DBMS), web/ML kütüphaneleri, Windows/Linux desteği, 2026 yapay zeka modelleri, IDE araçları ve C# (.NET) / MS SQL rehberi.',
      action: 'Kataloğu İncele',
    },
    {
      id: 'cyber' as const,
      subTab: undefined,
      icon: ShieldCheck,
      tag: '27 Modül · 3 Program',
      title: 'Siber Güvenlik Altyapı Akademisi',
      description:
        'Siber güvenlik temelleri (10 ünite), 7545/NIS2 siber hukuku, kurumsal savunma stratejisi, FinTech güvenliği ve sıfırdan teknik altyapı.',
      action: 'Akademiyi Aç',
    },
    {
      id: 'engineering' as const,
      subTab: undefined,
      icon: GraduationCap,
      tag: '13 Bölüm · 104 Alıştırma',
      title: 'Yazılım Mühendisliği Akademisi',
      description:
        'Gereksinim analizinden yazılım mimarisine, test stratejilerinden dağıtık sistemlere kadar üniversite düzeyinde mühendislik temelleri.',
      action: 'Bölümleri İncele',
    },
    {
      id: 'practice' as const,
      subTab: 'pratik',
      icon: Bug,
      tag: 'Monaco Editör & Hata Avı',
      title: 'Pratik, Kod Çalıştırma & Hata Avı',
      description:
        'Monaco kod çalıştırma penceresinde tarayıcıda kodunu test et, Hata Avı vakalarında hatalı satırları yakala ve dil pratiklerini çöz.',
      action: 'Atölyeye Gir',
    },
    {
      id: 'tools' as const,
      subTab: 'donusum',
      icon: SlidersHorizontal,
      tag: 'Simülatör, Kıyaslama & Notlar',
      title: 'Tür Dönüşümü, Karşılaştırma & Notlarım',
      description:
        'Canlı tür dönüşümü simülatörü, yan yana dil karşılaştırma, mini kod test alanı, ustalık yol haritası ve kişisel not defteri.',
      action: 'Araçları Aç',
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9D174D]">
            Çalışma Alanları
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
            Bugün neye odaklanmak istersin?
          </h2>
          <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
            Her alan kendi sade sayfasında açılır; dikkat dağılmadan, karmaşa yaşamadan yalnızca
            seçtiğin konuya odaklanabilirsin.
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
                className="group text-left p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] hover:border-[#9D174D] hover:bg-white hover:shadow-[0_10px_28px_rgba(157,23,77,0.07)] transition-all duration-200 flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] flex items-center justify-center text-[#9D174D]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] text-[#6B5A70]">{area.tag}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#1F1622] group-hover:text-[#881337] transition-colors">
                    {area.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5A4B5E] leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9D174D] group-hover:gap-2 transition-all">
                  <span>{area.action}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
