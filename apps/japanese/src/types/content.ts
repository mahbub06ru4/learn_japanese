// Content data models for Japanese Mastery 180 (master prompt section 23).
// Every item has a stable id, a source reference and a verification status. Nothing is shown as authoritative
// unless its status is 'verified'.

export type VerificationStatus = 'draft' | 'reviewed-japanese' | 'reviewed-bangla' | 'verified';
export type Textbook = 'book1' | 'book2' | 'supplementary';
export type SourceKind = 'official' | 'original' | 'supplementary';

/** A unit of the official standard textbook (units 1 to 60). */
export interface OfficialUnit {
  id: string; // u01 .. u60
  unit: number;
  book: 1 | 2;
  theme: string;
  themeEn: string;
  titleJa: string;
  titleEn: string;
  /** true when the English title is printed in the textbook; false when it is ours. */
  titleEnOfficial: boolean;
  culture: string; // culture and information topic as printed
  plannedMonth: number; // draft allocation, see docs/CURRICULUM_180_DAYS.md
}

/** The four preliminary items that precede unit 1. */
export interface PrepItem { id: string; titleJa: string; titleEn: string }

export interface SourceRef { sourceId: string; kind: SourceKind; note?: string }

export interface CurriculumItem {
  id: string;
  title: string;
  month: number;
  day: number;
  textbook: Textbook;
  /** Official unit ids (u01..u60) or prep ids this lesson covers. Drives the coverage report. */
  officialUnitIds: string[];
  category: string;
  learningObjectives: string[];
  vocabularyIds: string[];
  grammarIds: string[];
  questionIds: string[];
  sourceReferences: SourceRef[];
  verification: VerificationStatus;
}

export interface VocabularyEntry {
  id: string;
  /** The word as normally written (kanji, kana or both). */
  ja: string;
  /** Reading in hiragana (katakana for katakana words). */
  kana: string;
  /** Romaji: optional support only, hidden by default. */
  romanization: string;
  bn: string;
  en: string;
  category: string;
  example: { ja: string; bn: string; en: string };
  audioId: string | null;
  related: string[];
  unitId: string | null;
  source: SourceRef;
  verification: VerificationStatus;
}

export interface GrammarPoint {
  id: string;
  name: string;
  form: string;
  bn: string;
  en: string;
  whenToUse: string;
  examples: { ja: string; bn: string; en: string; kind: 'positive' | 'negative' | 'question' }[];
  commonMistakes: string[];
  unitId: string | null;
  source: SourceRef;
  verification: VerificationStatus;
}

export type QuestionSkill = 'reading' | 'listening' | 'vocabulary' | 'grammar' | 'kana' | 'safety' | 'culture';
export type QuestionOrigin = 'official-sample' | 'practice';

export interface ExamQuestion {
  id: string;
  skill: QuestionSkill;
  /** Official grouping used by the exam engine, e.g. 'vocabulary-grammar', 'practical-data', 'sound-notation'. */
  category: string;
  prompt: string;
  imageId: string | null;
  audioId: string | null;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanationBn: string;
  explanationEn: string;
  difficulty: 1 | 2 | 3;
  unitId: string | null;
  /** Only verified official sample questions may be 'official-sample'. Everything we write is 'practice'. */
  origin: QuestionOrigin;
  source: SourceRef;
  verification: VerificationStatus;
}

export type AudioVerification = 'missing' | 'recorded-unverified' | 'verified';
export interface AudioItem {
  id: string;
  ja: string;
  file: string | null; // null = no recording exists
  source: string;
  licence: string;
  relatedLesson: string | null;
  transcript: string;
  verification: AudioVerification;
}

export interface ImageItem { id: string; file: string | null; altJa: string; altBn: string; source: string; licence: string; verification: VerificationStatus }

export interface ExamProfile {
  id: 'jlpt-n5' | 'jlpt-n4' | 'jft-basic';
  name: string;
  version: string;
  effectiveDate: string | null;
  lastVerified: string; // ISO date
  /** false when the numbers could not be checked on the official site (see docs/EXAM_STRUCTURE.md). */
  verified: boolean;
  sourceUrls: string[];
  totalQuestions: number | null;
  totalMinutes: number;
  sections: { id: string; name: string; questions: number | null; minutes: number | null; questionTypes: string[] }[];
  navigation: { perSectionTimeLimit: boolean; reviewWithinSection: boolean; returnToPreviousSection: boolean; listeningReview: boolean; listeningPlays: number | null };
  notes: string[];
}
