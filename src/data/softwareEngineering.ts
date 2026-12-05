import { SE_CHAPTERS_PART1 } from './softwareEngineeringPart1';
import { SE_CHAPTERS_PART2 } from './softwareEngineeringPart2';
import type { SEChapter } from './softwareEngineeringTypes';

export type {
  SECaseStudy,
  SEChapter,
  SECodeSnippet,
  SEComparisonTable,
  SEInputQuestion,
  SELabKind,
  SEMcqQuestion,
  SEQuestion,
  SETopic,
} from './softwareEngineeringTypes';

export const SE_CHAPTERS: SEChapter[] = [...SE_CHAPTERS_PART1, ...SE_CHAPTERS_PART2];

export const SE_TOTAL_TOPICS = SE_CHAPTERS.reduce((sum, ch) => sum + ch.topics.length, 0);
export const SE_TOTAL_QUESTIONS = SE_CHAPTERS.reduce((sum, ch) => sum + ch.questions.length, 0);
