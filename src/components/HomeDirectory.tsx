import React from 'react';
import {
  ArrowRight,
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
      id: 'backend-lab' as const,
      subTab: 'api',
      icon: Send,
      tag: 'GET · POST · PUT · DELETE',
      title: 'REST API & HTTP Laboratuvarı',
      description:
        'Postman mantığında çalışan sanal kurumsal sunucu üzerinde HTTP durum kodları (200/401/404/500), Bearer JWT ve JSON gövdelerini canlı test et.',
      action: 'API Lab’ı Aç',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'sql',
      icon: Table2,
      tag: 'JOIN · GROUP BY · 1NF–3NF',
      title: 'Canlı SQL & Veritabanı Atölyesi',
      description:
        'Kurumsal ilişkisel tablolar üzerinde JOIN, GROUP BY, CREATE INDEX ve EXPLAIN sorgu planlarını çalıştır; 1NF–3NF normalizasyonunu incele.',
      action: 'SQL Konsolunu Aç',
    },
    {
      id: 'lessons' as const,
      subTab: 'rehber',
      icon: Code2,
      tag: `${langName} · Operatörler & Kurallar`,
      title: 'Kod Yazma Rehberi & 8 Dil',
      description:
        'Hangi dilde kodun nasıl yazıldığını, operatör yazım kurallarını, anahtar kelimeleri ve adım adım “Neyi Nasıl Yazarım?” kod reçetelerini öğren.',
      action: 'Kod Yazmayı Öğren',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'interview',
      icon: Briefcase,
      tag: 'SOLID · Redis · ACID · Saga',
      title: 'Mülakat & Sistem Tasarımı',
      description:
        'Kurumsal backend teknik mülakat soruları, kendini test etme modu ve yüksek trafikli e-ticaret/FinTech sistem tasarımı vaka çalışmaları.',
      action: 'Mülakata Hazırlan',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'toolbox',
      icon: KeyRound,
      tag: 'JWT · JSON · Regex · SHA-256',
      title: 'Backend Geliştirici Araç Kutusu',
      description:
        'JWT token çözücü ve üretici, JSON doğrulayıcı/biçimlendirici, Regex test laboratuvarı, Base64/SHA-256 ve HTTP durum kodları rehberi.',
      action: 'Araç Kutusunu Aç',
    },
    {
      id: 'backend-lab' as const,
      subTab: 'career',
      icon: Award,
      tag: 'Junior → Mid → Senior · PDF',
      title: 'Backend Kariyer Haritası & Rapor',
      description:
        'C#/.NET, SQL, PHP/Node/Java, güvenlik ve Docker/CI-CD hedeflerini işaretleyip ilerlemeni kurumsal PDF yetkinlik raporu olarak dışa aktar.',
      action: 'Kariyer Haritasını Aç',
    },
    {
      id: 'knowledge' as const,
      subTab: undefined,
      icon: Database,
      tag: '10 Teknik Doküman · Firestore',
      title: 'Backend Bilgi Bankası',
      description:
        'Tüm VTYS/SQL, PHP/PDO, C#/.NET, programlama temelleri, bulut dağıtım ve güvenlik dokümanları bulut veritabanında eksiksiz saklanır.',
      action: 'Bilgi Bankasını Aç',
    },
    {
      id: 'cyber' as const,
      subTab: undefined,
      icon: ShieldCheck,
      tag: '27 Modül · Kurumsal Güvenlik',
      title: 'Uygulama & Sistem Güvenliği',
      description:
        'OWASP API/web güvenliği, kimlik doğrulama, kriptografi, 7545/NIS2 mevzuat uyumluluğu, FinTech güvenliği ve kurumsal savunma mimarisi.',
      action: 'Güvenlik Modüllerini Aç',
    },
    {
      id: 'practice' as const,
      subTab: 'pratik',
      icon: Terminal,
      tag: 'Kod Editörü & Hata Avı',
      title: 'Kodlama Pratikleri & Hata Avı',
      description:
        'Tarayıcı içi Monaco kod editöründe 8 dilde çözümlerini test et, üretim ortamı hata vakalarını yakala ve pratik ilerlemeni bulutta sakla.',
      action: 'Pratiğe Başla',
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-xs text-[#9D174D]">
            Kurumsal Çalışma Modülleri
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1622]">
            Backend gelişimini tek panelden yönet.
          </h2>
          <p className="text-sm sm:text-base text-[#5A4B5E] leading-relaxed">
            Canlı REST API ve SQL laboratuvarlarından pratik kod yazma rehberine, mülakat
            hazırlığından bulut senkronizasyonlu bilgi bankasına kadar tüm modüller tek çatı altında.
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
