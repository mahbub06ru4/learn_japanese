import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { EXAM_NOTICE } from '@/data/exam-config';
import { LESSONS } from '@/data/lessons';

export function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="space-y-4">
        <Badge>SkillDev Academy</Badge>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          Japanese Mastery <span className="text-accent">180</span>
        </h1>
        <p lang="ja" className="font-jp text-2xl text-muted-foreground">にほんごを まなんで、しけんに そなえよう</p>
        <p className="max-w-2xl text-lg text-muted-foreground">Learn Japanese. Pass Your Exams. Prepare for Life in Japan.</p>
        <p lang="bn" className="font-bangla max-w-2xl text-muted-foreground">জাপানি ভাষা শিখুন। পরীক্ষায় উত্তীর্ণ হোন। জাপানে জীবনের জন্য প্রস্তুত হোন।</p>
        <p className="max-w-2xl">
          A 180-day Japanese course for Bangladeshi learners, from zero: hiragana and katakana first, then JLPT N5 and N4 grammar and words, and practical Japanese for daily life and work aimed at JFT-Basic (A1 to A2.2). Explanations are in Bangla, with English.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/kana" className={buttonVariants({ variant: 'primary' })}>Start with hiragana <ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
          <Link to="/curriculum" className={buttonVariants({ variant: 'outline' })}>See the 180-day plan</Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Card className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div><h2 className="font-semibold">30 to 60 minutes a day</h2><p className="text-sm text-muted-foreground">One lesson over two days, weekly tests and a monthly assessment.</p></div></Card>
        <Card className="flex gap-3"><Target className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div><h2 className="font-semibold">Three goals, kept separate</h2><p className="text-sm text-muted-foreground">JLPT N5, JLPT N4 and JFT-Basic are different tests; each has its own practice.</p></div></Card>
      </section>

      <Card className="space-y-2" role="note" aria-label="Current status">
        <h2 className="font-semibold">Where this course stands</h2>
        <p className="text-sm">
          Being built step by step. Done: the kana page (all hiragana and katakana) and {LESSONS.length} of the 51 full lessons. All content is a <strong>draft</strong> that still needs review by Japanese and Bangla speakers. There are <strong>no native recordings yet</strong>: Listen buttons use your device&apos;s Japanese voice and say so. Pages that are not built say so.
        </p>
        <p className="text-sm text-muted-foreground">This course does not promise a pass, an official level, a job or a visa. {EXAM_NOTICE}</p>
      </Card>
    </div>
  );
}
