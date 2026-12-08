import type { ExamQuestion, GrammarPoint, VocabularyEntry } from '@/types/content';

export interface Dialogue { id: string; title: string; lines: { speaker: string; ja: string; bn: string; en: string }[] }
export interface Lesson {
  id: string; // l10 .. l60
  unit: number;
  objectives: string[];
  vocabulary: VocabularyEntry[];
  grammar: GrammarPoint[];
  dialogues: Dialogue[];
  questions: ExamQuestion[];
}
