import { usePrefs } from '@/lib/prefs-context';

/** Which translations the learner wants beside Japanese. */
export function useLangs() {
  const m = usePrefs().prefs.displayMode;
  return { bn: m === 'ja-bn' || m === 'ja-bn-en', en: m === 'ja-bn-en', romaji: m === 'ja-romaji' };
}

export function Tr({ bn, en }: { bn?: string; en?: string }) {
  const l = useLangs();
  return (
    <>
      {l.bn && bn && <span lang="bn" className="font-bangla block text-primary">{bn}</span>}
      {l.en && en && <span className="block text-muted-foreground">{en}</span>}
    </>
  );
}

export const Ja = ({ children, className = '' }: { children: string; className?: string }) => <span lang="ja" className={`font-jp ${className}`}>{children}</span>;
