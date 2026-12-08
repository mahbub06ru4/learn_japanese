import type { ExamQuestion } from '@/types/content';
import { seededShuffle } from '@/features/assess/sets';

// Kana data written for this course. Romaji is modified Hepburn. Bangla guides are approximate learning aids,
// not a replacement for hearing Japanese (master prompt section 9).

export interface Kana { h: string; k: string; romaji: string; bn: string }
type Row = [string, string, string][]; // hiragana, romaji, Bangla guide

/** Katakana for a hiragana string: the blocks are 0x60 apart. */
export const toKatakana = (s: string) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const make = (rows: Row[]): Kana[][] => rows.map((r) => r.map(([h, romaji, bn]) => ({ h, k: toKatakana(h), romaji, bn })));

export const BASIC = make([
  [['あ', 'a', 'আ'], ['い', 'i', 'ই'], ['う', 'u', 'উ'], ['え', 'e', 'এ'], ['お', 'o', 'ও']],
  [['か', 'ka', 'কা'], ['き', 'ki', 'কি'], ['く', 'ku', 'কু'], ['け', 'ke', 'কে'], ['こ', 'ko', 'কো']],
  [['さ', 'sa', 'সা'], ['し', 'shi', 'শি'], ['す', 'su', 'সু'], ['せ', 'se', 'সে'], ['そ', 'so', 'সো']],
  [['た', 'ta', 'তা'], ['ち', 'chi', 'চি'], ['つ', 'tsu', 'ৎসু'], ['て', 'te', 'তে'], ['と', 'to', 'তো']],
  [['な', 'na', 'না'], ['に', 'ni', 'নি'], ['ぬ', 'nu', 'নু'], ['ね', 'ne', 'নে'], ['の', 'no', 'নো']],
  [['は', 'ha', 'হা'], ['ひ', 'hi', 'হি'], ['ふ', 'fu', 'ফু'], ['へ', 'he', 'হে'], ['ほ', 'ho', 'হো']],
  [['ま', 'ma', 'মা'], ['み', 'mi', 'মি'], ['む', 'mu', 'মু'], ['め', 'me', 'মে'], ['も', 'mo', 'মো']],
  [['や', 'ya', 'ইয়া'], ['ゆ', 'yu', 'ইউ'], ['よ', 'yo', 'ইয়ো']],
  [['ら', 'ra', 'রা'], ['り', 'ri', 'রি'], ['る', 'ru', 'রু'], ['れ', 're', 'রে'], ['ろ', 'ro', 'রো']],
  [['わ', 'wa', 'ওয়া'], ['を', 'o (wo)', 'ও'], ['ん', 'n', 'ন্ / ং']],
]);

export const VOICED = make([
  [['が', 'ga', 'গা'], ['ぎ', 'gi', 'গি'], ['ぐ', 'gu', 'গু'], ['げ', 'ge', 'গে'], ['ご', 'go', 'গো']],
  [['ざ', 'za', 'যা'], ['じ', 'ji', 'জি'], ['ず', 'zu', 'যু'], ['ぜ', 'ze', 'যে'], ['ぞ', 'zo', 'যো']],
  [['だ', 'da', 'দা'], ['ぢ', 'ji', 'জি'], ['づ', 'zu', 'যু'], ['で', 'de', 'দে'], ['ど', 'do', 'দো']],
  [['ば', 'ba', 'বা'], ['び', 'bi', 'বি'], ['ぶ', 'bu', 'বু'], ['べ', 'be', 'বে'], ['ぼ', 'bo', 'বো']],
  [['ぱ', 'pa', 'পা'], ['ぴ', 'pi', 'পি'], ['ぷ', 'pu', 'পু'], ['ぺ', 'pe', 'পে'], ['ぽ', 'po', 'পো']],
]);

export const COMBO = make([
  [['きゃ', 'kya', 'কিয়া'], ['きゅ', 'kyu', 'কিউ'], ['きょ', 'kyo', 'কিয়ো']],
  [['しゃ', 'sha', 'শা'], ['しゅ', 'shu', 'শু'], ['しょ', 'sho', 'শো']],
  [['ちゃ', 'cha', 'চা'], ['ちゅ', 'chu', 'চু'], ['ちょ', 'cho', 'চো']],
  [['にゃ', 'nya', 'নিয়া'], ['にゅ', 'nyu', 'নিউ'], ['にょ', 'nyo', 'নিয়ো']],
  [['ひゃ', 'hya', 'হিয়া'], ['ひゅ', 'hyu', 'হিউ'], ['ひょ', 'hyo', 'হিয়ো']],
  [['みゃ', 'mya', 'মিয়া'], ['みゅ', 'myu', 'মিউ'], ['みょ', 'myo', 'মিয়ো']],
  [['りゃ', 'rya', 'রিয়া'], ['りゅ', 'ryu', 'রিউ'], ['りょ', 'ryo', 'রিয়ো']],
  [['ぎゃ', 'gya', 'গিয়া'], ['ぎゅ', 'gyu', 'গিউ'], ['ぎょ', 'gyo', 'গিয়ো']],
  [['じゃ', 'ja', 'জা'], ['じゅ', 'ju', 'জু'], ['じょ', 'jo', 'জো']],
  [['びゃ', 'bya', 'বিয়া'], ['びゅ', 'byu', 'বিউ'], ['びょ', 'byo', 'বিয়ো']],
  [['ぴゃ', 'pya', 'পিয়া'], ['ぴゅ', 'pyu', 'পিউ'], ['ぴょ', 'pyo', 'পিয়ো']],
]);

/** Example words for small っ, long vowels and katakana loanwords (all common words). */
export const SPECIAL: { title: string; bn: string; en: string; words: { ja: string; romaji: string; bn: string; en: string }[] }[] = [
  { title: 'Small っ (double consonant)', bn: 'ছোট っ পরের ব্যঞ্জনকে এক মুহূর্ত থামিয়ে দ্বিগুণ করে।', en: 'A small っ makes a short pause that doubles the next consonant.',
    words: [{ ja: 'きって', romaji: 'kitte', bn: 'ডাকটিকিট', en: 'stamp' }, { ja: 'きて', romaji: 'kite', bn: 'আসুন (আসো)', en: 'come (te-form)' }, { ja: 'がっこう', romaji: 'gakkō', bn: 'স্কুল', en: 'school' }] },
  { title: 'Long vowels', bn: 'লম্বা স্বর দুই মাত্রা (mora) ধরে টেনে বলতে হয়; না টানলে অর্থ বদলে যেতে পারে।', en: 'A long vowel lasts two beats (mora); shortening it can change the meaning.',
    words: [{ ja: 'おばあさん', romaji: 'obāsan', bn: 'দাদি / নানি', en: 'grandmother' }, { ja: 'おばさん', romaji: 'obasan', bn: 'খালা / ফুফু', en: 'aunt' }, { ja: 'せんせい', romaji: 'sensei', bn: 'শিক্ষক', en: 'teacher' }] },
  { title: 'Katakana long-vowel mark ー', bn: 'কাতাকানায় লম্বা স্বর ー দিয়ে লেখা হয়।', en: 'In katakana a long vowel is written with ー.',
    words: [{ ja: 'コーヒー', romaji: 'kōhī', bn: 'কফি', en: 'coffee' }, { ja: 'ケーキ', romaji: 'kēki', bn: 'কেক', en: 'cake' }, { ja: 'バス', romaji: 'basu', bn: 'বাস', en: 'bus' }] },
];

export const ALL_KANA: Kana[] = [...BASIC, ...VOICED, ...COMBO].flat();

/** A recognition check: see a kana, choose its romaji. Original practice questions. */
export function kanaCheck(script: 'h' | 'k', seed: string, size = 20): ExamQuestion[] {
  const pool = ALL_KANA.filter((x) => x.h !== 'ぢ' && x.h !== 'づ'); // same sound as じ/ず: not testable by romaji
  return seededShuffle(pool, seed).slice(0, size).map((x, i) => {
    const wrong = seededShuffle(pool.filter((y) => y.romaji !== x.romaji), `${seed}-${i}`).slice(0, 3).map((y) => y.romaji);
    const opts = seededShuffle([x.romaji, ...wrong], `${seed}-o${i}`) as [string, string, string, string];
    const ch = script === 'h' ? x.h : x.k;
    return {
      id: `kana-${script}-${x.h}`, skill: 'kana', category: 'kana', prompt: `Which sound is ${ch}?`, imageId: null, audioId: null,
      options: opts, answerIndex: opts.indexOf(x.romaji) as 0 | 1 | 2 | 3,
      explanationBn: `${ch} = ${x.romaji} (বাংলায় প্রায় "${x.bn}")।`, explanationEn: `${ch} is read ${x.romaji}.`,
      difficulty: 1, unitId: null, origin: 'practice', source: { sourceId: 'original', kind: 'original' }, verification: 'draft',
    };
  });
}
