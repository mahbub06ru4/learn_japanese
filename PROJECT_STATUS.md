# Japanese Mastery 180: project status

Last updated: 2026-12-08

## Live

- Site: https://japanese.skilldev.org. It is published from the `docs/` folder on `main`. Deploy with `cd apps/japanese && npm run deploy`.
- DNS: a CNAME record `japanese` → `mahbub06ru4.github.io` is needed at the domain registrar. In the repo settings, set GitHub Pages to `main` and `/docs`, with the custom domain `japanese.skilldev.org`.

## Done

| Phase | What | Where |
|---|---|---|
| 1 Research | Exam structures for JLPT N5/N4 and JFT-Basic, syllabi, IRODORI and JF Standard theme mapping (theme order only, nothing copied), SSW scope, licensing rules, 180-day plan | `apps/japanese/docs/` |
| 2 Foundations | App copied from the Korean edition and adapted: Japanese fonts, display modes (ja / ja-bn / ja-romaji / ja-bn-en), storage name, exam profiles | `apps/japanese/src` |
| 3 Kana | Lessons 1-9: hiragana and katakana grids with Speak buttons, voiced sounds, combinations, kana checks | `/kana` |
| 4 Lessons | Lessons 10-60 are all written. Each has 12 words with kana, romaji, Bangla and English, 2 grammar points with 3 examples, 2 dialogues and 8 original questions | `src/data/lessons/l10.ts`–`l60.ts` |
| 5 Assessment | Weekly tests (the month 1 weeks fall back to kana checks), monthly tests, 20-question practice papers, final-month plan | `/weekly`, `/monthly`, `/exam`, `/final` |

Checks: `npm run validate` reports 0 errors, all 122 tests pass, and the entry JS is 97.8 KB gzip against a 146 KB budget.

## Not done yet

- **Review:** all lesson content is a draft. A Japanese teacher and a Bangla reviewer must check it before it is presented as final.
- **Audio:** there are no native recordings. Listen buttons use the device's `ja-JP` voice, labelled as synthetic.
- **Exam data:** the JLPT N5/N4 timings are unverified, because jlpt.jp was under maintenance on 2026-12-08. JFT-Basic was verified.
- **Later phases:**
  - Kanji module (N5 about 100, N4 about 300).
  - Can-do tracking.
  - JLPT and JFT simulators, including JFT's no-going-back navigation and 2-play listening.
  - SSW and workplace module (`/workplace`).
  - Listening and speaking practice.
  - Full QA pass.
