export interface ExtendedReferenceRow {
  item: string;
  syntaxOrRule: string;
  runtimeBehavior: string;
  engineeringNote: string;
}

export interface ExamQAItem {
  question: string;
  answer: string;
}

export interface ExtendedChapterContent {
  page1ExtendedTheory: string[];
  page1ArchitectureNotes?: string[];
  page2RuntimeAndMemoryAnalysis?: string[];
  page2ReferenceRows: ExtendedReferenceRow[];
  page2EdgeCasesAndChecklist?: string[];
  page3RealWorldScenarioTitle: string;
  page3RealWorldScenarioBody: string[];
  page3SecondaryCodeTitle: string;
  page3SecondaryCode: string;
  page3SecondaryOutput: string;
  page3ThinkAnswerGuide?: string;
  page3ExamAndInterviewQA: ExamQAItem[];
}
