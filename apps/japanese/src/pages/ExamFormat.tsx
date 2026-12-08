import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { EXAM_NOTICE, EXAM_PROFILES } from '@/data/exam-config';
import type { ExamProfile } from '@/types/content';

const yes = (b: boolean) => (b ? 'Yes' : 'No');

function Profile({ p }: { p: ExamProfile }) {
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold">{p.name} {p.verified ? <Badge>Checked on the official site</Badge> : <Badge>Not verified yet</Badge>}</h2>
      <p className="text-sm">{p.totalQuestions === null ? 'Question count not recorded' : `About ${p.totalQuestions} questions`} · {p.totalMinutes} minutes</p>
      <div role="region" aria-label={`${p.name} sections`} tabIndex={0} className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{p.name} sections</caption>
          <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Section</th><th scope="col" className="pr-3">Questions</th><th scope="col" className="pr-3">Minutes</th><th scope="col">Question types</th></tr></thead>
          <tbody>
            {p.sections.map((s) => (
              <tr key={s.id} className="border-b border-border/60 align-top"><th scope="row" className="py-1 pr-3 font-medium">{s.name}</th><td className="pr-3">{s.questions === null ? '—' : `about ${s.questions}`}</td><td className="pr-3">{s.minutes ?? 'no section limit'}</td><td>{s.questionTypes.join(', ') || '—'}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Separate time limit per section: {yes(p.navigation.perSectionTimeLimit)}</li>
        <li>Review answers within a section: {yes(p.navigation.reviewWithinSection)}</li>
        <li>Go back to a previous section: {yes(p.navigation.returnToPreviousSection)}</li>
        {p.id === 'jft-basic' && <li>Listening: you cannot move back or forward to review; each audio plays up to {p.navigation.listeningPlays} times.</li>}
      </ul>
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <p className="text-xs text-muted-foreground">
        Last checked {p.lastVerified}. Sources:{' '}
        {p.sourceUrls.map((u, i) => (<span key={u}>{i > 0 && ', '}<a className="inline-flex min-h-6 items-center underline" href={u} target="_blank" rel="noreferrer">official page {i + 1}</a></span>))}
      </p>
    </Card>
  );
}

export function ExamFormat() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">JLPT and JFT-Basic formats</h1>
      <p role="note" className="rounded-lg border border-border bg-accent-soft p-3 text-sm text-foreground">{EXAM_NOTICE}</p>
      <p className="text-sm">JLPT and JFT-Basic are different tests with different goals. JLPT N5 and N4 test language knowledge, reading and listening. JFT-Basic tests Japanese for everyday life and work in Japan and is used for the Specified Skilled Worker (i) status. Neither has a speaking test; this course still teaches speaking for real life.</p>
      <Profile p={EXAM_PROFILES.jft} />
      <Profile p={EXAM_PROFILES.n5} />
      <Profile p={EXAM_PROFILES.n4} />
      <p className="text-sm text-muted-foreground">The JLPT site (jlpt.jp) was under maintenance when we checked on 2026-12-08, so the JLPT times above come from our course brief and will be checked again. JLPT does not publish official word, kanji or grammar lists; our lists are learning references.</p>
      <p className="text-sm"><a className="underline" href="https://www.jpf.go.jp/jft-basic/bn/" target="_blank" rel="noreferrer">JFT-Basic information in Bangla (official)</a></p>
    </div>
  );
}
