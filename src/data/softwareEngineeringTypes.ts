import type { LanguageId } from './languages';

export interface SECaseStudy {
  title: string;
  yearOrDate: string;
  summary: string;
  engineeringLesson: string;
}

export interface SEComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SECodeSnippet {
  title: string;
  subtitle?: string;
  languageId: LanguageId;
  code: string;
  expectedOutput?: string;
}

export interface SETopic {
  id: string;
  title: string;
  leadQuestion: string;
  paragraphs: string[];
  keyPoints?: string[];
  caseStudy?: SECaseStudy;
  table?: SEComparisonTable;
  codeSnippet?: SECodeSnippet;
}

export interface SEMcqQuestion {
  id: string;
  number: number;
  type: 'mcq';
  prompt: string;
  codeBlock?: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface SEInputQuestion {
  id: string;
  number: number;
  type: 'input';
  prompt: string;
  codeBlock?: string;
  placeholder: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
}

export type SEQuestion = SEMcqQuestion | SEInputQuestion;

export type SELabKind =
  | 'halisaha-lifecycle'
  | 'kanban-flow'
  | 'sla-architecture'
  | 'project-metrics'
  | 'quality-cmmi';

export interface SEChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  overview: string;
  labKind: SELabKind;
  topics: SETopic[];
  summaryPoints: string[];
  questions: SEQuestion[];
}
