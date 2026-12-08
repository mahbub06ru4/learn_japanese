import { planLesson } from '../curriculum/plan';
import { LESSONS } from './index';

/** Japanese text: kana, kanji, the long-vowel mark, Japanese punctuation, digits and spaces only. */
const JA = /^[぀-ゟ゠-ヿ一-鿿々　-〿！-～0-9A-Za-z ー・?!…]+$/;
/** A reading: kana only (plus spaces and the long-vowel mark). */
const KANA = /^[぀-ゟ゠-ヿ ー・]+$/;
const BN = /[ঀ-৿]/;

/** Returns a list of problems; empty means the lesson data is consistent. */
export function validateLessons(lessons = LESSONS): string[] {
  const e: string[] = [];
  const ids = new Set<string>();
  const uniq = (id: string) => { if (ids.has(id)) e.push(`duplicate id ${id}`); ids.add(id); };
  const ja = (id: string, s: string) => { if (!JA.test(s)) e.push(`${id}: Japanese text has unexpected characters: ${s}`); };
  for (const l of lessons) {
    const meta = planLesson(l.unit);
    if (!meta || meta.n < 10 || l.id !== `l${String(l.unit).padStart(2, '0')}`) e.push(`${l.id}: not a plan lesson (10 to 60)`);
    if (l.objectives.length < 2) e.push(`${l.id}: needs objectives`);
    if (l.vocabulary.length < 10) e.push(`${l.id}: fewer than 10 vocabulary items`);
    if (l.grammar.length !== 2) e.push(`${l.id}: expected 2 grammar points`);
    if (l.dialogues.length !== 2) e.push(`${l.id}: expected 2 dialogues`);
    if (l.questions.length < 8) e.push(`${l.id}: fewer than 8 questions`);
    for (const v of l.vocabulary) {
      uniq(v.id); ja(v.id, v.ja); ja(v.id, v.example.ja);
      if (!KANA.test(v.kana)) e.push(`${v.id}: reading must be kana only: ${v.kana}`);
      const stem = v.ja.endsWith('ます') ? v.ja.slice(0, -2) : v.ja.replace(/[いるうくすつぬむぶぐ]$/, '');
      // Verb examples may use a conjugated form (かきます → かいて), so the last kana of a ます stem may change.
      const verbRoot = v.ja.endsWith('ます') && stem.length > 1 ? stem.slice(0, -1) : stem;
      if (!v.example.ja.includes(stem) && !v.example.ja.includes(v.kana) && !v.example.ja.includes(verbRoot)) e.push(`${v.id}: example does not use the word`);
      if (!BN.test(v.bn) || !BN.test(v.example.bn)) e.push(`${v.id}: missing Bangla`);
      if (!v.en || !v.romanization || v.unitId !== l.id) e.push(`${v.id}: incomplete`);
      if (v.verification !== 'draft') e.push(`${v.id}: original content must stay draft until reviewed`);
    }
    for (const g of l.grammar) {
      uniq(g.id);
      if (g.examples.length < 3 || !g.commonMistakes.length || !BN.test(g.bn) || !g.en) e.push(`${g.id}: incomplete grammar point`);
      g.examples.forEach((x) => ja(g.id, x.ja));
    }
    for (const d of l.dialogues) for (const line of d.lines) { ja(`${l.id}/${d.id}`, line.ja); if (!BN.test(line.bn)) e.push(`${l.id}/${d.id}: missing Bangla`); }
    for (const q of l.questions) {
      uniq(q.id);
      if (new Set(q.options).size !== 4) e.push(`${q.id}: options not unique`);
      if (![0, 1, 2, 3].includes(q.answerIndex)) e.push(`${q.id}: bad answer index`);
      if (!q.explanationBn || !q.explanationEn || !BN.test(q.explanationBn)) e.push(`${q.id}: missing explanation`);
      if (q.unitId !== l.id || q.origin !== 'practice') e.push(`${q.id}: wrong unit or origin`);
    }
  }
  return e;
}
