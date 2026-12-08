import type { ExamProfile } from '@/types/content';
import n5 from './jlpt-n5.json';
import n4 from './jlpt-n4.json';
import jft from './jft-basic.json';

export const EXAM_PROFILES = { n5: n5 as ExamProfile, n4: n4 as ExamProfile, jft: jft as ExamProfile };
export const EXAM_NOTICE =
  'Exam formats can change. Always check the latest official JLPT (jlpt.jp) and JFT-Basic (jpf.go.jp/jft-basic) pages. Our practice questions are original, not official.';
export const ORIGINAL_LABEL = 'Original Practice Question — Not an Official JLPT/JFT Question.';

/** Problems with an exam profile; used by tests and by the validator script. */
export function validateProfile(p: ExamProfile): string[] {
  const out: string[] = [];
  const mins = p.sections.map((s) => s.minutes);
  if (mins.every((m) => m !== null) && mins.reduce((a, b) => a + (b ?? 0), 0) !== p.totalMinutes) out.push(`${p.id}: section minutes do not add up to ${p.totalMinutes}`);
  const qs = p.sections.map((s) => s.questions);
  if (p.totalQuestions !== null && qs.every((q) => q !== null) && Math.abs(qs.reduce((a, b) => a + (b ?? 0), 0) - p.totalQuestions) > 2) out.push(`${p.id}: section questions far from ${p.totalQuestions}`);
  if (!p.sourceUrls.length) out.push(`${p.id}: no official source url`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.lastVerified)) out.push(`${p.id}: lastVerified must be an ISO date`);
  return out;
}
