// Content validation for the Japanese site. Exits 1 on any error. Warnings (needs-review) do not fail the run.
import { PLAN, lessonDay } from '../src/data/curriculum/plan';
import { LESSONS } from '../src/data/lessons';
import { validateLessons } from '../src/data/lessons/validate';
import { EXAM_PROFILES, validateProfile } from '../src/data/exam-config';
import { ALL_KANA } from '../src/features/kana/kana';

const errors: string[] = [];
const warnings: string[] = [];

if (PLAN.length !== 60) errors.push(`expected 60 plan lessons, found ${PLAN.length}`);
PLAN.forEach((b, i) => {
  if (b.n !== i + 1 || !b.titleJa || !b.titleEn || !b.canDo) errors.push(`plan lesson ${i + 1}: out of sequence or missing text`);
  if (b.month !== Math.ceil(b.n / 12)) errors.push(`plan lesson ${b.n}: wrong month`);
  if ([7, 14, 21, 28, 0].includes(lessonDay(b.n) % 30)) errors.push(`plan lesson ${b.n}: starts on a revision or assessment day`);
});
for (const p of Object.values(EXAM_PROFILES)) errors.push(...validateProfile(p));
if (!EXAM_PROFILES.n5.verified || !EXAM_PROFILES.n4.verified) warnings.push('JLPT N5/N4 profiles are not verified (jlpt.jp was under maintenance on 2026-12-08)');
if (new Set(ALL_KANA.map((k) => k.h)).size !== ALL_KANA.length) errors.push('duplicate kana');
errors.push(...validateLessons());
warnings.push(`${LESSONS.length} of 51 full lessons are written; all content is a draft awaiting Japanese and Bangla review; no native audio exists`);

for (const w of warnings) console.log('WARNING ', w);
for (const e of errors) console.log('ERROR   ', e);
console.log(`Content validation: ${PLAN.length} plan lessons, ${ALL_KANA.length} kana, ${Object.keys(EXAM_PROFILES).length} exam profiles: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
