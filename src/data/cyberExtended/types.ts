export interface CyberConceptGlossaryRow {
  term: string;
  mechanismOrCommand: string;
  howItWorksPlain: string;
  defenseOrWarningNote: string;
}

export interface CyberTerminalStep {
  lineNumber: number;
  lineText: string;
  plainExplanation: string;
}

export interface CyberExamQA {
  question: string;
  answer: string;
}

export interface CyberModuleExtended {
  /** Günlük hayattan / mühendislikten sezgisel başlangıç benzetmesi */
  analogyTitle: string;
  analogyText: string;
  /** Konunun neden kritik olduğunu açıklayan sade gerekçe */
  whyItMatters: string;
  /** Sayfa 1: Adım adım uzun, duru, karmaşık terimsiz ek konu anlatımı paragrafları */
  page1DeepTheory: string[];
  /** Sayfa 1: Arka Planda Sistem Nasıl İşler? (3 basamak) */
  page1SystemFlowSteps: [string, string, string];
  /** Sayfa 2: Konuda geçen tüm kavram, protokol veya komutların sade Türkçe sözlüğü */
  page2GlossaryRows: CyberConceptGlossaryRow[];
  /** Sayfa 2: Saldırı / Zafiyet Nasıl Çalışır? */
  page2AttackVector: {
    title: string;
    explanation: string;
    exampleScenario: string;
  };
  /** Sayfa 2: Mühendislik Savunması Nasıl Kurulur? */
  page2DefenseArchitecture: {
    title: string;
    explanation: string;
    mitigationSummary: string;
  };
  /** Sayfa 2: Sıkılaştırma & Pratik Doğrulama Kontrol Listesi */
  page2HardeningChecklist: string[];
  /** Sayfa 3: Terminal / Kontrol Listesi neyi çözüyor? Özeti */
  page3TerminalSummary: string;
  /** Sayfa 3: Sınav & Mülakat Hazırlığı Soru-Cevapları */
  page3ExamAndInterviewQA: CyberExamQA[];
}
