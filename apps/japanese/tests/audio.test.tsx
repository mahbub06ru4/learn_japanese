// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PrefsProvider } from '@/lib/prefs-context';
import { Speak } from '@/components/Speak';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const ui = () => render(<PrefsProvider><Speak text="こんにちは" /></PrefsProvider>);

describe('Japanese audio', () => {
  it('says audio is unavailable when there is no Japanese voice', () => {
    vi.stubGlobal('speechSynthesis', { getVoices: () => [{ lang: 'en-US' }], cancel() {}, speak() {} });
    ui();
    expect(screen.getByRole('note').textContent).toMatch(/unavailable/i);
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('speaks with the ja-JP voice, at a slower rate for Slow, and labels it synthetic', async () => {
    const spoken: { text: string; rate: number; lang: string }[] = [];
    vi.stubGlobal('SpeechSynthesisUtterance', function (this: Record<string, unknown>, t: string) { this.text = t; });
    vi.stubGlobal('speechSynthesis', { getVoices: () => [{ lang: 'en-US' }, { lang: 'ja-JP' }], cancel() {}, speak: (u: { text: string; rate: number; lang: string }) => spoken.push(u) });
    ui();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /^Listen: こんにちは/ }));
    await user.click(screen.getByRole('button', { name: /Listen slowly/ }));
    expect(spoken.map((s) => [s.text, s.lang])).toEqual([['こんにちは', 'ja-JP'], ['こんにちは', 'ja-JP']]);
    expect(spoken[1].rate).toBeLessThan(spoken[0].rate);
    expect((await screen.findByRole('status')).textContent).toMatch(/synthetic/i);
  });
});
