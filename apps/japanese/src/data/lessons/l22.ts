import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l22';
// Plan lesson 22: shopping and prices (いくら, ～えん).
export const l22: Lesson = {
  id: U, unit: 22,
  objectives: ['Ask prices with いくらですか', 'Read prices with ～えん, ひゃく, せん, まん', 'Buy things in a shop'],
  vocabulary: [
    vocab(U, 1, 'いくら', 'いくら', 'ikura', 'কত (দাম)', 'how much', 'Shopping', ['これは いくらですか。', 'এটার দাম কত?', 'How much is this?']),
    vocab(U, 2, '～えん', 'えん', '-en', 'ইয়েন', 'yen', 'Shopping', ['ごじゅうえんです。', '৫০ ইয়েন।', 'It is 50 yen.']),
    vocab(U, 3, 'ひゃく', 'ひゃく', 'hyaku', 'একশ', 'hundred', 'Numbers', ['ひゃくえんです。', '১০০ ইয়েন।', 'It is 100 yen.']),
    vocab(U, 4, 'せん', 'せん', 'sen', 'এক হাজার', 'thousand', 'Numbers', ['せんえんです。', '১০০০ ইয়েন।', 'It is 1,000 yen.']),
    vocab(U, 5, 'まん', 'まん', 'man', 'দশ হাজার', 'ten thousand', 'Numbers', ['いちまんえんです。', '১০,০০০ ইয়েন।', 'It is 10,000 yen.']),
    vocab(U, 6, 'たかい', 'たかい', 'takai', 'দামি', 'expensive', 'Shopping', ['この くつは たかいです。', 'এই জুতা দামি।', 'These shoes are expensive.']),
    vocab(U, 7, 'やすい', 'やすい', 'yasui', 'সস্তা', 'cheap', 'Shopping', ['この みせは やすいです。', 'এই দোকান সস্তা।', 'This shop is cheap.']),
    vocab(U, 8, 'みせ', 'みせ', 'mise', 'দোকান', 'shop', 'Places', ['みせは 9じからです。', 'দোকান ৯টা থেকে।', 'The shop opens at 9.']),
    vocab(U, 9, 'コンビニ', 'コンビニ', 'konbini', 'কনভিনিয়েন্স স্টোর', 'convenience store', 'Places', ['コンビニで おにぎりを かいました。', 'কনভিনিয়েন্স স্টোরে অনিগিরি কিনেছি।', 'I bought a rice ball at the convenience store.']),
    vocab(U, 10, 'レシート', 'レシート', 'reshīto', 'রসিদ', 'receipt', 'Shopping', ['レシートを ください。', 'রসিদ দিন।', 'A receipt, please.']),
    vocab(U, 11, 'ふくろ', 'ふくろ', 'fukuro', 'ব্যাগ (প্লাস্টিক/কাগজ)', 'bag', 'Shopping', ['ふくろは いりません。', 'ব্যাগ লাগবে না।', 'I do not need a bag.']),
    vocab(U, 12, 'ぜんぶで', 'ぜんぶで', 'zenbu de', 'সব মিলিয়ে', 'in total', 'Shopping', ['ぜんぶで せんえんです。', 'সব মিলিয়ে ১০০০ ইয়েন।', 'It is 1,000 yen in total.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'N は いくらですか', form: 'N は いくらですか — ～えんです',
      bn: 'দাম জিজ্ঞাসা: これは いくらですか। উত্তর: 500えんです। বিশেষ উচ্চারণ: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく, 3000 = さんぜん, 8000 = はっせん।',
      en: 'Ask: これは いくらですか. Answer: 500えんです. Sound changes: 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3000 さんぜん, 8000 はっせん.',
      whenToUse: 'Shopping, reading price tags, checking your pay slip.',
      examples: [
        { ja: 'この おべんとうは ろっぴゃくえんです。', bn: 'এই বেন্তোর দাম ৬০০ ইয়েন।', en: 'This lunch box is 600 yen.', kind: 'positive' },
        { ja: 'せんえんじゃ ありません。', bn: '১০০০ ইয়েন না।', en: 'It is not 1,000 yen.', kind: 'negative' },
        { ja: 'ぜんぶで いくらですか。', bn: 'সব মিলিয়ে কত?', en: 'How much in total?', kind: 'question' },
      ],
      commonMistakes: ['Saying さんひゃく: it is さんびゃく.', 'Saying いちせん: 1,000 is just せん; but 10,000 is いちまん.'],
    }),
    grammar(U, 2, {
      name: 'N を ください / N は いりません', form: 'N を number ください / N は いりません',
      bn: 'কিছু চাইতে: N を ください (সংখ্যা ください-এর আগে)। লাগবে না: N は いりません।',
      en: 'To ask for something: N を (number) ください. To decline: N は いりません.',
      whenToUse: 'At the counter: bags, receipts, chopsticks.',
      examples: [
        { ja: 'この パンを ふたつ ください。', bn: 'এই রুটি দুটি দিন।', en: 'Two of this bread, please.', kind: 'positive' },
        { ja: 'ふくろは いりません。', bn: 'ব্যাগ লাগবে না।', en: 'I do not need a bag.', kind: 'negative' },
        { ja: 'はしは いりますか。', bn: 'চপস্টিক লাগবে?', en: 'Do you need chopsticks?', kind: 'question' },
      ],
      commonMistakes: ['Answering いりますか with はい, いりません: "no need" is いいえ, いりません or just だいじょうぶです.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At the convenience store', lines: [
      { speaker: 'てんいん', ja: 'いらっしゃいませ。', bn: 'স্বাগতম।', en: 'Welcome.' },
      { speaker: 'ラヒム', ja: 'これは いくらですか。', bn: 'এটার দাম কত?', en: 'How much is this?' },
      { speaker: 'てんいん', ja: 'ひゃくごじゅうえんです。ふくろは いりますか。', bn: '১৫০ ইয়েন। ব্যাগ লাগবে?', en: '150 yen. Do you need a bag?' },
      { speaker: 'ラヒム', ja: 'いいえ、いりません。', bn: 'না, লাগবে না।', en: 'No, thank you.' },
    ] },
    { id: 'd2', title: 'Buying shoes', lines: [
      { speaker: 'ラヒム', ja: 'この くつは いくらですか。', bn: 'এই জুতার দাম কত?', en: 'How much are these shoes?' },
      { speaker: 'てんいん', ja: 'さんぜんはっぴゃくえんです。', bn: '৩৮০০ ইয়েন।', en: '3,800 yen.' },
      { speaker: 'ラヒム', ja: 'ちょっと たかいですね。', bn: 'একটু দামি তো।', en: 'A bit expensive.' },
      { speaker: 'てんいん', ja: 'こちらは にせんえんです。', bn: 'এটা ২০০০ ইয়েন।', en: 'This one is 2,000 yen.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'numbers', 'How do you read 300?', ['さんびゃく', 'さんひゃく', 'さんぴゃく', 'みっひゃく'], 0, '৩০০ = さんびゃく।', '300 is さんびゃく.'),
    mcq(U, 2, 'vocabulary', 'numbers', 'How do you read 8,000?', ['はっせん', 'はちせん', 'はっぜん', 'やっせん'], 0, '৮০০০ = はっせん।', '8,000 is はっせん.'),
    mcq(U, 3, 'vocabulary', 'numbers', 'What is いちまんえん?', ['10,000 yen', '1,000 yen', '100 yen', '100,000 yen'], 0, 'まん = ১০,০০০।', 'まん is ten thousand.'),
    mcq(U, 4, 'grammar', 'grammar', 'これは （　）ですか。 (How much?)', ['いくら', 'いくつ', 'なん', 'どれ'], 0, 'দাম = いくら।', 'Price: いくら.'),
    mcq(U, 5, 'grammar', 'grammar', 'ふくろ（　）いりません。', ['は', 'を', 'に', 'で'], 0, 'いりません-এর সাথে は।', 'Use は with いりません.'),
    mcq(U, 6, 'vocabulary', 'vocabulary', 'What is the opposite of たかい (expensive)?', ['やすい', 'おおきい', 'ちいさい', 'あたらしい'], 0, 'দামি ↔ সস্তা (やすい)।', 'The opposite is やすい.'),
    mcq(U, 7, 'vocabulary', 'numbers', 'How do you read 600?', ['ろっぴゃく', 'ろくひゃく', 'ろくびゃく', 'むっぴゃく'], 0, '৬০০ = ろっぴゃく।', '600 is ろっぴゃく.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「パンは ひゃくえん、ぎゅうにゅうは にひゃくえんです。」 How much for both?', ['300 yen', '200 yen', '100 yen', '1,200 yen'], 0, '১০০ + ২০০ = ৩০০।', '100 + 200 = 300 yen.'),
  ],
};
