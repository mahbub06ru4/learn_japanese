import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Speak } from '@/components/Speak';
import { QuizRunner } from '@/features/lessons/QuizRunner';
import { BASIC, COMBO, SPECIAL, VOICED, kanaCheck, type Kana } from './kana';

const tab = (on: boolean) => `min-h-11 rounded-lg px-4 font-medium ${on ? 'bg-primary text-primary-foreground' : 'border border-border bg-card'}`;

function Grid({ rows, script, caption }: { rows: Kana[][]; script: 'h' | 'k'; caption: string }) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-1 text-center">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((x) => {
                const ch = script === 'h' ? x.h : x.k;
                return (
                  <td key={x.h} className="rounded-lg border border-border bg-card p-2 align-top">
                    <span lang="ja" className="font-jp block text-3xl">{ch}</span>
                    {<span className="block text-sm text-muted-foreground">{x.romaji}</span>}
                    <span lang="bn" className="font-bangla block text-sm text-primary">{x.bn}</span>
                    <Speak text={ch} label={`${ch} (${x.romaji})`} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Lessons 1 to 9 of the plan: all hiragana and katakana, with sounds, Bangla guides and a recognition check. */
export function KanaPage() {
  const [script, setScript] = useState<'h' | 'k'>('h');
  const [check, setCheck] = useState(0);
  const name = script === 'h' ? 'Hiragana' : 'Katakana';
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Hiragana &amp; Katakana</h1>
        <p className="text-muted-foreground">Plan lessons 1 to 9. Japanese uses two kana scripts with the same sounds: hiragana for Japanese words and grammar, katakana mainly for foreign loanwords. Learn hiragana first.</p>
        <p lang="bn" className="font-bangla text-sm">বাংলা উচ্চারণ নির্দেশনা আনুমানিক, শেখার সহায়ক মাত্র। আসল জাপানি উচ্চারণ শুনে শিখুন।</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Script">
        <button type="button" className={tab(script === 'h')} aria-pressed={script === 'h'} onClick={() => { setScript('h'); setCheck(0); }}>Hiragana</button>
        <button type="button" className={tab(script === 'k')} aria-pressed={script === 'k'} onClick={() => { setScript('k'); setCheck(0); }}>Katakana</button>
      </div>

      {check > 0
        ? <QuizRunner key={`${script}${check}`} questions={kanaCheck(script, `${script}-${check}`)} scopeId={`kana-check-${script}`} title={`${name} check`} onExit={() => setCheck(0)} />
        : (
          <>
            <Card className="space-y-3"><h2 className="text-lg font-semibold">{name}: the 46 basic characters (lessons {script === 'h' ? '1 to 3' : '6 to 8'})</h2><Grid rows={BASIC} script={script} caption={`${name} basic chart`} /></Card>
            <Card className="space-y-3"><h2 className="text-lg font-semibold">Voiced sounds: dakuten ゛ and handakuten ゜ (lesson {script === 'h' ? 4 : 9})</h2>
              <p className="text-sm text-muted-foreground">Two small marks (゛) make a sound voiced: か ka becomes が ga. A small circle (゜) on the h-row makes p: は ha becomes ぱ pa. ぢ and づ sound the same as じ and ず and are rare.</p>
              <Grid rows={VOICED} script={script} caption={`${name} voiced chart`} /></Card>
            <Card className="space-y-3"><h2 className="text-lg font-semibold">Combined sounds with small ゃ ゅ ょ (lesson {script === 'h' ? 5 : 9})</h2>
              <p className="text-sm text-muted-foreground">A small ゃ, ゅ or ょ after an i-column kana makes one combined sound in one beat: き + ゃ = きゃ kya.</p>
              <Grid rows={COMBO} script={script} caption={`${name} combined sounds`} /></Card>
            <Card className="space-y-3"><h2 className="text-lg font-semibold">Small っ, long vowels and ー</h2>
              <ul className="space-y-3">{SPECIAL.map((s) => (
                <li key={s.title}><h3 className="font-semibold">{s.title}</h3><p lang="bn" className="font-bangla text-sm">{s.bn}</p><p className="text-sm text-muted-foreground">{s.en}</p>
                  <ul className="mt-1 flex flex-wrap gap-3">{s.words.map((w) => <li key={w.ja} className="rounded-lg border border-border p-2"><span lang="ja" className="font-jp text-xl">{w.ja}</span> <span className="text-sm text-muted-foreground">{w.romaji}</span> <span lang="bn" className="font-bangla text-sm">{w.bn}</span> <Speak text={w.ja} /></li>)}</ul></li>
              ))}</ul></Card>
            <Card className="space-y-2"><h2 className="text-lg font-semibold">{name} check</h2>
              <p className="text-sm">20 characters, choose the sound. 70% passes (our own mark). Your best score shows on the dashboard.</p>
              <button type="button" className={tab(true)} onClick={() => setCheck((c) => c + 1)}>Start the {name.toLowerCase()} check</button></Card>
          </>
        )}
    </div>
  );
}
