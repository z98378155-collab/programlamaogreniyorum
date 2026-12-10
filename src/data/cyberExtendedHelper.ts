import type { CyberModule } from './cyberSecurity';

export interface CyberConceptGlossaryRow {
  term: string;
  mechanismOrCommand: string;
  howItWorksPlain: string;
  defenseOrWarningNote: string;
}

export interface CyberExamQA {
  question: string;
  answer: string;
}

export interface CyberModuleExtended {
  analogyTitle: string;
  analogyText: string;
  whyItMatters: string;
  page1DeepTheory: string[];
  page1SystemFlowSteps: [string, string, string];
  page2GlossaryRows: CyberConceptGlossaryRow[];
  page2AttackVector: {
    title: string;
    explanation: string;
    exampleScenario: string;
  };
  page2DefenseArchitecture: {
    title: string;
    explanation: string;
    mitigationSummary: string;
  };
  page2HardeningChecklist: string[];
  page3TerminalSummary: string;
  page3ExamAndInterviewQA: CyberExamQA[];
}

export function getCyberExtendedModule(mod: CyberModule): CyberModuleExtended {
  const c1 = mod.concepts[0];
  const c2 = mod.concepts[1] ?? c1;
  const c3 = mod.concepts[2] ?? c1;

  return {
    analogyTitle: `${mod.focusTag} ve Sistem Güvenliğini Günlük Hayattan Düşünmek`,
    analogyText: `${mod.title} konusunu anlamak için tıpkı değerli eşyalarınızı koruduğunuz bir ev veya kasa güvenliği gibi düşünebilirsiniz. Kapı kilidi (kimlik doğrulama), alarm sistemi (izleme ve loglama) ve güvenli kasa (şifreleme) bir arada çalışır.`,
    whyItMatters: mod.whatItDoes,
    page1DeepTheory: [
      mod.howSystemWorks,
      c1 ? `${c1.heading}: ${c1.body}` : 'Sistem güvenliği katmanlı mimari gerektirir.',
      c2 ? `${c2.heading}: ${c2.body}` : 'Her bileşen en az yetki prensibiyle yapılandırılmalıdır.',
    ],
    page1SystemFlowSteps: [
      `${mod.title} kapsamında varlıklar ve risk yüzeyi haritalanır.`,
      'İlgili protokoller, ağ paketleri veya sistem komutları güvenli test ortamında doğrulanır.',
      'Sıkılaştırma (hardening), sürekli log denetimi ve yama yönetimi ile kalıcı güvenlik sağlanır.',
    ],
    page2GlossaryRows: mod.concepts.map((c) => ({
      term: c.heading,
      mechanismOrCommand: mod.focusTag,
      howItWorksPlain: c.body,
      defenseOrWarningNote: c.example ?? 'Üretim ortamlarında düzenli olarak denetlenmeli ve güncellenmelidir.',
    })),
    page2AttackVector: {
      title: `${mod.focusTag} Katmanında Yaygın Zafiyetler ve Saldırı Vektörleri`,
      explanation: c1?.body ?? mod.whatItDoes,
      exampleScenario: c1?.example ?? `Saldırgan zayıf yapılandırılmış ${mod.shortTitle} parametrelerini hedefleyerek yetkisiz erişim dener.`,
    },
    page2DefenseArchitecture: {
      title: 'Katmanlı Mühendislik Savunması ve Doğrulama',
      explanation: mod.howSystemWorks,
      mitigationSummary: mod.keyTakeaways[0] ?? 'En az yetki ilkesi ve çok aşamalı doğrulama zorunludur.',
    },
    page2HardeningChecklist: mod.keyTakeaways,
    page3TerminalSummary: `${mod.terminalTitle} örneğindeki adımlar, ${mod.title} konusunun pratik kontrol ve komut satırı doğrulamasını sağlar.`,
    page3ExamAndInterviewQA: [
      {
        question: `${mod.title} konusunda en sık karşılaşılan güvenlik riski nedir ve nasıl önlenir?`,
        answer: mod.keyTakeaways[0] ?? mod.whatItDoes,
      },
      {
        question: `Bu modülde incelenen komut ve denetimlerin (${mod.terminalTitle}) üretim sistemlerindeki rolü nedir?`,
        answer: mod.howSystemWorks,
      },
    ],
  };
}
