import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PLAN_SOURCE, PLAN, lessonDay } from '@/data/curriculum/plan';
import { LESSONS } from '@/data/lessons';
import { Link } from 'react-router-dom';

const WRITTEN = new Set(LESSONS.map((l) => l.unit));
const MONTHS: [number, string, string][] = [
  [1, 'Japanese foundation', 'Hiragana, katakana, greetings, self-introduction, numbers'],
  [2, 'JLPT N5 foundation', 'Particles, ます verbs, adjectives, places, shopping, daily routine'],
  [3, 'N5 completion and N4 start', 'て-form and ない-form patterns, permission, reasons; N5 practice mock'],
  [4, 'JLPT N4 development', 'Verb forms, potential, experience, obligation, health and work'],
  [5, 'JFT-Basic A1-A2 and life in Japan', 'Can-do lessons: restaurants, travel, events, services, earthquakes'],
];
const LEVEL: Record<string, string> = { beginner: 'Beginner', n5: 'N5', n4: 'N4', 'jft-a1': 'JFT A1', 'jft-a2': 'JFT A2' };

export function Curriculum() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">180-day curriculum</h1>
        <p className="text-muted-foreground">
          {PLAN.length} lessons over 180 days. Lessons 1 to 9 teach the kana on the <Link className="text-primary underline" to="/kana">Hiragana &amp; Katakana page</Link>; lessons 10 to 60 are full lessons.
          This is our own <strong>draft</strong> plan, not an official JLPT or JFT syllabus. It follows the everyday themes of the Japan Foundation&apos;s free IRODORI course (themes only: no IRODORI text, audio or pictures are copied).
        </p>
        <Badge>Needs review</Badge>
      </header>

      <Card className="space-y-1 text-sm">
        <h2 className="font-semibold">How the 180 days are laid out</h2>
        <p>Each month has 30 days: days 7, 14, 21 and 28 are weekly tests, day 30 is the monthly assessment, and the other 25 are teaching days. Each lesson takes two teaching days, 12 lessons a month; the 25th teaching day is a practice day. Month 6 has no new lessons: it is revision, JLPT and JFT practice exams and your readiness report (<Link className="text-primary underline" to="/final">final month</Link>).</p>
        <p className="text-muted-foreground">Not every learner reaches N4 or A2 in 180 days. If a lesson check is not passed, revise before moving on.</p>
      </Card>

      {MONTHS.map(([m, title, blurb]) => (
        <section key={m} aria-label={`Month ${m}`} className="space-y-2">
          <h2 className="text-lg font-semibold">Month {m}: {title}</h2>
          <p className="text-sm text-muted-foreground">{blurb}</p>
          <ol className="grid gap-2 sm:grid-cols-2">
            {PLAN.filter((b) => b.month === m).map((b) => (
              <li key={b.n}>
                <Card className="flex h-full gap-3 p-3">
                  <span className="w-8 shrink-0 text-lg font-bold text-primary" aria-label={`Lesson ${b.n}`}>{b.n}</span>
                  <div className="min-w-0 text-sm">
                    <p lang="ja" className="font-jp font-semibold">{b.titleJa}</p>
                    <p>{b.titleEn}</p>
                    {b.grammar.length > 0 && <p lang="ja" className="font-jp text-muted-foreground">{b.grammar.join(' · ')}</p>}
                    <p className="text-xs text-muted-foreground">
                      {LEVEL[b.level]} · JFT {b.jft} · plan day {lessonDay(b.n)} · {b.n <= 9 ? 'Kana page' : WRITTEN.has(b.n) ? 'written (draft)' : 'not written yet'}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="text-xs text-muted-foreground">Source: {PLAN_SOURCE}. Japanese titles, English titles and Can-do goals are ours.</p>
    </div>
  );
}
