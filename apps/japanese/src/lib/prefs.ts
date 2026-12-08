// Lightweight preferences in localStorage (theme, playback speed, UI language).
export interface Prefs {
  theme: 'light' | 'dark' | 'system';
  /** What to show beside Japanese text (master prompt section 9). Romaji is optional and off by default. */
  displayMode: 'ja' | 'ja-bn' | 'ja-romaji' | 'ja-bn-en';
  audioRate: number;
  /** Playback rate used by every "Slow" audio button (pitch is preserved where the browser supports it). */
  slowRate: number;
}

const KEY = 'jm180:prefs';
const DEFAULTS: Prefs = { theme: 'system', displayMode: 'ja-bn', audioRate: 1, slowRate: 0.6 };

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function savePrefs(p: Prefs): void {
  localStorage.setItem(KEY, JSON.stringify(p));
}
