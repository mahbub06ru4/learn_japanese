import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l15';
// Plan lesson 15: food I like (N が すきです, あまり ～ません).
export const l15: Lesson = {
  id: U, unit: 15,
  objectives: ['Say what food you like with N が すきです', 'Say what you do not like so much', 'Name common foods and drinks'],
  vocabulary: [
    vocab(U, 1, 'すき', 'すき', 'suki', 'পছন্দ', 'like, fond of', 'Feelings', ['わたしは すしが すきです。', 'আমি সুশি পছন্দ করি।', 'I like sushi.']),
    vocab(U, 2, 'きらい', 'きらい', 'kirai', 'অপছন্দ', 'dislike', 'Feelings', ['わたしは なっとうが きらいです。', 'আমি নাত্তো অপছন্দ করি।', 'I do not like natto.']),
    vocab(U, 3, 'ごはん', 'ごはん', 'gohan', 'ভাত / খাবার', 'rice; meal', 'Food', ['ごはんが すきです。', 'ভাত পছন্দ করি।', 'I like rice.']),
    vocab(U, 4, 'さかな', 'さかな', 'sakana', 'মাছ', 'fish', 'Food', ['さかなが すきです。', 'মাছ পছন্দ করি।', 'I like fish.']),
    vocab(U, 5, 'にく', 'にく', 'niku', 'মাংস', 'meat', 'Food', ['にくは あまり すきじゃ ありません。', 'মাংস খুব একটা পছন্দ নয়।', 'I do not like meat very much.']),
    vocab(U, 6, 'やさい', 'やさい', 'yasai', 'সবজি', 'vegetables', 'Food', ['やさいが すきです。', 'সবজি পছন্দ করি।', 'I like vegetables.']),
    vocab(U, 7, 'くだもの', 'くだもの', 'kudamono', 'ফল', 'fruit', 'Food', ['どんな くだものが すきですか。', 'কোন ফল পছন্দ করেন?', 'What fruit do you like?']),
    vocab(U, 8, 'たまご', 'たまご', 'tamago', 'ডিম', 'egg', 'Food', ['たまごが すきです。', 'ডিম পছন্দ করি।', 'I like eggs.']),
    vocab(U, 9, 'みず', 'みず', 'mizu', 'পানি', 'water', 'Drinks', ['みずを ください。', 'পানি দিন।', 'Water, please.']),
    vocab(U, 10, 'おちゃ', 'おちゃ', 'ocha', 'চা (জাপানি সবুজ চা)', 'tea (green tea)', 'Drinks', ['おちゃが すきです。', 'চা পছন্দ করি।', 'I like tea.']),
    vocab(U, 11, 'ぶたにく', 'ぶたにく', 'butaniku', 'শূকরের মাংস', 'pork', 'Food', ['ぶたにくは たべません。', 'শূকরের মাংস খাই না।', 'I do not eat pork.']),
    vocab(U, 12, 'からい', 'からい', 'karai', 'ঝাল', 'spicy', 'Taste', ['からい りょうりが すきです。', 'ঝাল খাবার পছন্দ করি।', 'I like spicy food.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'N が すきです / きらいです', form: 'わたしは N が すきです',
      bn: 'পছন্দের জিনিসের পরে が বসে, を নয়: すしが すきです। না-বাচক: すきじゃ ありません। কী পছন্দ জানতে なにが すきですか বা どんな N が すきですか।',
      en: 'The liked thing takes が, not を: すしが すきです. Negative: すきじゃ ありません. Ask with なにが すきですか or どんな N が すきですか.',
      whenToUse: 'Talking about food at a meal, making friends.',
      examples: [
        { ja: 'わたしは さかなが すきです。', bn: 'আমি মাছ পছন্দ করি।', en: 'I like fish.', kind: 'positive' },
        { ja: 'にくは すきじゃ ありません。', bn: 'মাংস পছন্দ করি না।', en: 'I do not like meat.', kind: 'negative' },
        { ja: 'どんな くだものが すきですか。', bn: 'কোন ধরনের ফল পছন্দ করেন?', en: 'What kind of fruit do you like?', kind: 'question' },
      ],
      commonMistakes: ['Saying すしを すきです: the particle is が.', 'きらいです sounds strong; あまり すきじゃ ありません is softer and more polite.'],
    }),
    grammar(U, 2, {
      name: 'あまり ～ません (not very)', form: 'あまり + negative',
      bn: 'あまり সবসময় না-বাচক ক্রিয়ার সঙ্গে: "খুব একটা না"। あまり すきじゃ ありません = খুব একটা পছন্দ নয়। ধর্মীয় বা স্বাস্থ্যগত কারণে না খেলে ～は たべません স্পষ্ট করে বলুন।',
      en: 'あまり always goes with a negative: "not very". To be clear about food you never eat (religion, allergy), say ～は たべません.',
      whenToUse: 'Politely saying you do not like something; explaining food rules.',
      examples: [
        { ja: 'やさいが とても すきです。', bn: 'সবজি খুব পছন্দ করি।', en: 'I like vegetables very much.', kind: 'positive' },
        { ja: 'からい りょうりは あまり すきじゃ ありません。', bn: 'ঝাল খাবার খুব একটা পছন্দ নয়।', en: 'I do not like spicy food very much.', kind: 'negative' },
        { ja: 'ぶたにくは たべますか。', bn: 'শূকরের মাংস খান?', en: 'Do you eat pork?', kind: 'question' },
      ],
      commonMistakes: ['Using あまり with a positive verb (あまり すきです) is wrong.', 'Saying only きらい about pork when the reason is religion: ぶたにくは たべません is clearer.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At lunch', lines: [
      { speaker: 'たなか', ja: 'ラヒムさんは なにが すきですか。', bn: 'রহিম সাহেব, কী পছন্দ করেন?', en: 'What do you like, Rahim?' },
      { speaker: 'ラヒム', ja: 'さかなと やさいが すきです。', bn: 'মাছ আর সবজি পছন্দ করি।', en: 'I like fish and vegetables.' },
      { speaker: 'たなか', ja: 'にくは？', bn: 'আর মাংস?', en: 'And meat?' },
      { speaker: 'ラヒム', ja: 'とりにくは すきです。でも、ぶたにくは たべません。', bn: 'মুরগির মাংস পছন্দ। কিন্তু শূকরের মাংস খাই না।', en: 'I like chicken. But I do not eat pork.' },
    ] },
    { id: 'd2', title: 'Drinks', lines: [
      { speaker: 'たなか', ja: 'おちゃは すきですか。', bn: 'চা পছন্দ করেন?', en: 'Do you like tea?' },
      { speaker: 'ラヒム', ja: 'はい、すきです。', bn: 'হ্যাঁ, পছন্দ করি।', en: 'Yes, I do.' },
      { speaker: 'たなか', ja: 'からい ものは？', bn: 'ঝাল জিনিস?', en: 'And spicy things?' },
      { speaker: 'ラヒム', ja: 'とても すきです。', bn: 'খুব পছন্দ।', en: 'I like them very much.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'わたしは さかな（　）すきです。', ['が', 'を', 'に', 'で'], 0, 'すき-এর সঙ্গে が।', 'すき takes が.'),
    mcq(U, 2, 'grammar', 'grammar', 'にくは （　） すきじゃ ありません。', ['あまり', 'とても', 'もう', 'まだ'], 0, 'না-বাচকের সঙ্গে あまり।', 'あまり goes with a negative.'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'What is やさい?', ['vegetables', 'fish', 'fruit', 'meat'], 0, 'やさい = সবজি।', 'やさい means vegetables.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is みず?', ['water', 'tea', 'egg', 'rice'], 0, 'みず = পানি।', 'みず is water.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What does からい mean?', ['spicy', 'sweet', 'cold', 'big'], 0, 'からい = ঝাল।', 'からい means spicy.'),
    mcq(U, 6, 'grammar', 'expression', 'You never eat pork. Which sentence is clearest?', ['ぶたにくは たべません。', 'ぶたにくが すきです。', 'ぶたにくを ください。', 'ぶたにくは おいしいです。'], 0, 'স্পষ্ট করে: ～は たべません।', 'Say plainly: ～は たべません.'),
    mcq(U, 7, 'grammar', 'grammar', 'Ask what kind: （　） くだものが すきですか。', ['どんな', 'どこ', 'だれ', 'いくら'], 0, 'কোন ধরনের = どんな।', 'What kind = どんな.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「わたしは たまごが きらいです。」 How does the speaker feel about eggs?', ['dislikes them', 'likes them', 'never tried them', 'wants some'], 0, 'きらい = অপছন্দ।', 'きらい means dislike.'),
  ],
};
