import type { CyberModule } from './cyberSecurity';
import { DB_DEFENSE_EXTENDED } from './cyberExtended/dbDefenseExt';
import { EXPLOITATION_ART_EXTENDED } from './cyberExtended/exploitationArtExt';
import { FOUNDATIONS_EXTENDED } from './cyberExtended/foundationsExt';
import { IOT_SECURITY_EXTENDED } from './cyberExtended/iotSecurityExt';
import { KALI_EXTENDED } from './cyberExtended/kaliExt';
import { LAW_DEFENSE_EXTENDED } from './cyberExtended/lawDefenseExt';
import { MEB11_EXTENDED } from './cyberExtended/meb11Ext';
import { PHYSICAL_ZENKO_SOCIAL_EXTENDED } from './cyberExtended/physicalZenkoSocialExt';
import { RED_TEAM_EXTENDED } from './cyberExtended/redTeamExt';
import { SS7_AND_PENTEST_EXTENDED } from './cyberExtended/ss7AndPentestExt';
import type { CyberModuleExtended, CyberTerminalStep } from './cyberExtended/types';
import { WEB_APP_SEC_EXTENDED } from './cyberExtended/webAppSecExt';

export type {
  CyberConceptGlossaryRow,
  CyberExamQA,
  CyberModuleExtended,
  CyberTerminalStep,
} from './cyberExtended/types';

export const CYBER_EXTENDED_REGISTRY: Record<string, CyberModuleExtended> = {
  ...MEB11_EXTENDED,
  ...FOUNDATIONS_EXTENDED,
  ...LAW_DEFENSE_EXTENDED,
  ...KALI_EXTENDED,
  ...SS7_AND_PENTEST_EXTENDED,
  ...DB_DEFENSE_EXTENDED,
  ...RED_TEAM_EXTENDED,
  ...IOT_SECURITY_EXTENDED,
  ...EXPLOITATION_ART_EXTENDED,
  ...WEB_APP_SEC_EXTENDED,
  ...PHYSICAL_ZENKO_SOCIAL_EXTENDED,
};

function explainTerminalLine(rawLine: string, mod: CyberModule): string {
  const line = rawLine.trim();
  const lower = line.toLowerCase();

  if (!line) return 'Komut blokları arasındaki görsel okuma boşluğu.';
  if (line.startsWith('#') || line.startsWith('//') || line.startsWith('--')) {
    return `Açıklama notu: ${line.replace(/^(#|\/\/|--)\s*/, '')} — bu adımın teknik amacını özetler.`;
  }
  if (lower.startsWith('$') || lower.includes('sudo ')) {
    const cleanCmd = line.replace(/^\$\s*/, '');
    if (cleanCmd.includes('nmap')) {
      return `İzinli ağ keşfi komutu (${cleanCmd}): Hedef sistemdeki açık portları, çalışan servisleri ve güvenlik yüzeyi durumunu denetler.`;
    }
    if (cleanCmd.includes('dig') || cleanCmd.includes('nslookup')) {
      return `DNS sorgulama komutu (${cleanCmd}): Alan adının IP, MX, TXT/SPF veya güvenlik kayıtlarını doğrudan isim sunucusundan sorgular.`;
    }
    if (cleanCmd.includes('openssl') || cleanCmd.includes('sha256sum')) {
      return `Kriptografik doğrulama komutu (${cleanCmd}): Sertifika zinciri, şifreleme gücü veya dosya bütünlüğü özetini hesaplayıp doğrular.`;
    }
    if (cleanCmd.includes('chmod') || cleanCmd.includes('chown') || cleanCmd.includes('find')) {
      return `Dosya sistemi ve izin denetimi (${cleanCmd}): Yetki sınırlarını, SUID/SGID risklerini veya kritik yapılandırma dosyalarını kontrol eder.`;
    }
    if (cleanCmd.includes('grep') || cleanCmd.includes('awk') || cleanCmd.includes('journalctl') || cleanCmd.includes('tcpdump')) {
      return `Günlük (Log) ve trafik inceleme komutu (${cleanCmd}): Anormallikleri, başarısız oturumları veya paket akışını filtreleyerek görünür kılar.`;
    }
    if (cleanCmd.includes('git') || cleanCmd.includes('npm') || cleanCmd.includes('docker') || cleanCmd.includes('ufw')) {
      return `Sistem ve geliştirme sertleştirme komutu (${cleanCmd}): Güvenlik duvarı, bağımlılık veya konteyner yapılandırmasını güvenli seviyeye çeker.`;
    }
    return `Terminal uygulaması (${cleanCmd}): "${mod.title}" konusu kapsamındaki denetim veya sertleştirme adımını doğrudan çalıştırır.`;
  }
  if (
    lower.startsWith('select ') ||
    lower.startsWith('revoke ') ||
    lower.startsWith('grant ') ||
    lower.startsWith('alter ') ||
    lower.startsWith('exec ') ||
    lower.startsWith('sp_configure')
  ) {
    return `Veritabanı güvenlik / denetim sorgusu: Yetkileri, yapılandırma parametrelerini veya güvenli SQL sorgu akışını doğrular.`;
  }
  if (line.includes('=') || line.includes(':')) {
    return `Yapılandırma / politika parametresi (${line}): Güvenli sistem ayarının veya örnek çıktının beklenilen değerini tanımlar.`;
  }
  return `Çıktı / kural satırı (${line}): Uygulama adımının beklenen güvenlik sonucunu veya dikkat edilecek çıktısını gösterir.`;
}

export interface CyberResolvedModulePages extends CyberModuleExtended {
  terminalSteps: CyberTerminalStep[];
}

export function getCyberExtendedModule(mod: CyberModule): CyberResolvedModulePages {
  const found = CYBER_EXTENDED_REGISTRY[mod.id];

  const base: CyberModuleExtended = found ?? {
    analogyTitle: `${mod.focusTag} Mantığını Günlük Hayattan Kurmak`,
    analogyText: mod.whatItDoes,
    whyItMatters: mod.howSystemWorks,
    page1DeepTheory: [mod.whatItDoes, mod.howSystemWorks],
    page1SystemFlowSteps: [
      `${mod.title} kapsamında varlık ve tehdit yüzeyi net olarak haritalanır.`,
      'İlgili protokol, komut veya mimari bileşenlerin zafiyet noktaları adım adım sınanır.',
      'Katmanlı sertleştirme, izleme ve düzenli doğrulama ile kalıcı güvenlik sağlanır.',
    ],
    page2GlossaryRows: mod.concepts.map((c) => ({
      term: c.heading,
      mechanismOrCommand: mod.focusTag,
      howItWorksPlain: c.body,
      defenseOrWarningNote: c.example ?? 'Üretim sistemlerinde düzenli denetlenmelidir.',
    })),
    page2AttackVector: {
      title: `${mod.focusTag} Katmanında Yaygın Hata ve Saldırı Vektörü`,
      explanation: mod.concepts[0]?.body ?? mod.whatItDoes,
      exampleScenario: mod.concepts[0]?.example ?? mod.terminalTitle,
    },
    page2DefenseArchitecture: {
      title: 'Katmanlı Mühendislik Savunması ve Doğrulama',
      explanation: mod.howSystemWorks,
      mitigationSummary: mod.keyTakeaways.slice(0, 2).join(' · '),
    },
    page2HardeningChecklist: mod.keyTakeaways,
    page3TerminalSummary: `${mod.terminalTitle} örneğindeki adımlar, ${mod.title} konusunun pratik kontrol ve savunma doğrulamasını gösterir.`,
    page3ExamAndInterviewQA: [
      {
        question: `${mod.title} kapsamında en kritik güvenlik ilkesi nedir?`,
        answer: mod.keyTakeaways[0] ?? mod.whatItDoes,
      },
    ],
  };

  const terminalSteps: CyberTerminalStep[] = mod.terminalLines
    .map((lineText, idx) => ({
      lineNumber: idx + 1,
      lineText,
      plainExplanation: explainTerminalLine(lineText, mod),
    }))
    .filter((step) => step.lineText.trim().length > 0);

  return {
    ...base,
    terminalSteps,
  };
}
