import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l24';
// Plan lesson 24: my town (な-adjectives, past of adjectives).
export const l24: Lesson = {
  id: U, unit: 24,
  objectives: ['Describe places with な-adjectives', 'Talk about the past with ～かったです and ～でした', 'Describe your town and a trip'],
  vocabulary: [
    vocab(U, 1, 'しずか', 'しずか', 'shizuka', 'শান্ত, নীরব', 'quiet', 'Adjectives', ['しずかな まちです。', 'শান্ত শহর।', 'It is a quiet town.']),
    vocab(U, 2, 'にぎやか', 'にぎやか', 'nigiyaka', 'জমজমাট', 'lively', 'Adjectives', ['えきの まえは にぎやかです。', 'স্টেশনের সামনে জমজমাট।', 'It is lively in front of the station.']),
    vocab(U, 3, 'きれい', 'きれい', 'kirei', 'সুন্দর, পরিষ্কার', 'beautiful, clean', 'Adjectives', ['きれいな こうえんです。', 'সুন্দর পার্ক।', 'It is a beautiful park.']),
    vocab(U, 4, 'べんり', 'べんり', 'benri', 'সুবিধাজনক', 'convenient', 'Adjectives', ['コンビニが ちかくて べんりです。', 'কনভিনিয়েন্স স্টোর কাছে, সুবিধাজনক।', 'The store is near, so it is convenient.']),
    vocab(U, 5, 'ゆうめい', 'ゆうめい', 'yūmei', 'বিখ্যাত', 'famous', 'Adjectives', ['ふじさんは ゆうめいな やまです。', 'ফুজি বিখ্যাত পাহাড়।', 'Mt Fuji is a famous mountain.']),
    vocab(U, 6, 'しんせつ', 'しんせつ', 'shinsetsu', 'দয়ালু', 'kind', 'Adjectives', ['たなかさんは しんせつな ひとです。', 'তানাকা সাহেব দয়ালু মানুষ।', 'Mr Tanaka is a kind person.']),
    vocab(U, 7, 'げんき', 'げんき', 'genki', 'সুস্থ, প্রাণবন্ত', 'well, lively', 'Adjectives', ['こどもは げんきです。', 'বাচ্চারা সুস্থ।', 'The children are well.']),
    vocab(U, 8, 'まち', 'まち', 'machi', 'শহর', 'town', 'Places', ['わたしの まちは ちいさいです。', 'আমার শহর ছোট।', 'My town is small.']),
    vocab(U, 9, 'こうえん', 'こうえん', 'kōen', 'পার্ক', 'park', 'Places', ['こうえんへ いきました。', 'পার্কে গিয়েছিলাম।', 'I went to the park.']),
    vocab(U, 10, 'やま', 'やま', 'yama', 'পাহাড়', 'mountain', 'Places', ['やまは きれいでした。', 'পাহাড় সুন্দর ছিল।', 'The mountain was beautiful.']),
    vocab(U, 11, 'りょこう', 'りょこう', 'ryokō', 'ভ্রমণ', 'trip', 'Leisure', ['りょこうは たのしかったです。', 'ভ্রমণ মজার ছিল।', 'The trip was fun.']),
    vocab(U, 12, 'てんき', 'てんき', 'tenki', 'আবহাওয়া', 'weather', 'Weather', ['てんきは よかったです。', 'আবহাওয়া ভালো ছিল।', 'The weather was good.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'な-adjectives', form: 'Adj-な N; N は Adj です / Adj じゃ ありません',
      bn: 'な-বিশেষণ বিশেষ্যের আগে な নেয়: しずかな まち। বাক্যের শেষে な থাকে না: まちは しずかです। না-বাচক: しずかじゃ ありません। সাবধান: きれい দেখতে い-এর মতো হলেও な-বিশেষণ।',
      en: 'な-adjectives take な before a noun: しずかな まち. At the end, no な: しずかです. Negative: しずかじゃ ありません. Careful: きれい looks like an い-adjective but is a な-adjective.',
      whenToUse: 'Describing your town, people, workplace.',
      examples: [
        { ja: 'ここは べんりな ところです。', bn: 'এটা সুবিধাজনক জায়গা।', en: 'This is a convenient place.', kind: 'positive' },
        { ja: 'この まちは にぎやかじゃ ありません。', bn: 'এই শহর জমজমাট নয়।', en: 'This town is not lively.', kind: 'negative' },
        { ja: 'こうえんは きれいですか。', bn: 'পার্কটা সুন্দর?', en: 'Is the park beautiful?', kind: 'question' },
      ],
      commonMistakes: ['Saying きれくないです: it is きれいじゃ ありません.', 'Dropping な before a noun: しずか まち is wrong.'],
    }),
    grammar(U, 2, {
      name: 'Past adjectives', form: 'Adj-かったです / Adj-でした',
      bn: 'অতীত: い-বিশেষণ → ～かったです (たのしかったです)। な-বিশেষণ ও বিশেষ্য → ～でした (しずかでした)। いい → よかったです।',
      en: 'Past: い-adjectives → ～かったです (たのしかったです). な-adjectives and nouns → ～でした. いい → よかったです.',
      whenToUse: 'Talking about a trip or last weekend.',
      examples: [
        { ja: 'りょこうは たのしかったです。', bn: 'ভ্রমণ মজার ছিল।', en: 'The trip was fun.', kind: 'positive' },
        { ja: 'ホテルは しずかじゃ ありませんでした。', bn: 'হোটেল শান্ত ছিল না।', en: 'The hotel was not quiet.', kind: 'negative' },
        { ja: 'てんきは どうでしたか。', bn: 'আবহাওয়া কেমন ছিল?', en: 'How was the weather?', kind: 'question' },
      ],
      commonMistakes: ['Saying たのしいでした: it is たのしかったです.', 'Saying いかったです: it is よかったです.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'My town', lines: [
      { speaker: 'たなか', ja: 'ラヒムさんの まちは どんな まちですか。', bn: 'রহিম সাহেবের শহর কেমন?', en: 'What is your town like, Rahim?' },
      { speaker: 'ラヒム', ja: 'しずかな まちです。かわが きれいです。', bn: 'শান্ত শহর। নদীটা সুন্দর।', en: 'A quiet town. The river is beautiful.' },
      { speaker: 'たなか', ja: 'べんりですか。', bn: 'সুবিধাজনক?', en: 'Is it convenient?' },
      { speaker: 'ラヒム', ja: 'いいえ、あまり べんりじゃ ありません。', bn: 'না, খুব একটা সুবিধাজনক না।', en: 'No, not very.' },
    ] },
    { id: 'd2', title: 'After the trip', lines: [
      { speaker: 'たなか', ja: 'りょこうは どうでしたか。', bn: 'ভ্রমণ কেমন ছিল?', en: 'How was the trip?' },
      { speaker: 'ラヒム', ja: 'とても たのしかったです。', bn: 'খুব মজার ছিল।', en: 'It was a lot of fun.' },
      { speaker: 'たなか', ja: 'てんきは よかったですか。', bn: 'আবহাওয়া ভালো ছিল?', en: 'Was the weather good?' },
      { speaker: 'ラヒム', ja: 'はい。でも ちょっと さむかったです。', bn: 'জি। তবে একটু ঠান্ডা ছিল।', en: 'Yes. But it was a little cold.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', '（　）まちです。 (quiet town)', ['しずかな', 'しずか', 'しずかの', 'しずかい'], 0, 'বিশেষ্যের আগে な।', 'な before a noun.'),
    mcq(U, 2, 'grammar', 'grammar', 'Past of たのしいです:', ['たのしかったです', 'たのしいでした', 'たのしでした', 'たのしくでした'], 0, 'い-বিশেষণ অতীত: かった।', 'い-adjective past: かった.'),
    mcq(U, 3, 'grammar', 'grammar', 'Past of しずかです:', ['しずかでした', 'しずかったです', 'しずかかったです', 'しずかだったでした'], 0, 'な-বিশেষণ অতীত: でした।', 'な-adjective past: でした.'),
    mcq(U, 4, 'grammar', 'grammar', 'Negative of きれいです:', ['きれいじゃ ありません', 'きれくないです', 'きれいくないです', 'きれいないです'], 0, 'きれい হলো な-বিশেষণ।', 'きれい is a な-adjective.'),
    mcq(U, 5, 'grammar', 'grammar', 'Past of いいです:', ['よかったです', 'いかったです', 'いいでした', 'よいでした'], 0, 'ব্যতিক্রম: いい → よかった।', 'いい → よかったです.'),
    mcq(U, 6, 'vocabulary', 'vocabulary', 'What is にぎやか?', ['lively', 'quiet', 'clean', 'famous'], 0, 'にぎやか = জমজমাট।', 'にぎやか means lively.'),
    mcq(U, 7, 'vocabulary', 'vocabulary', 'What is しんせつ?', ['kind', 'convenient', 'busy', 'well'], 0, 'しんせつ = দয়ালু।', 'しんせつ means kind.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「きのう やまへ いきました。やまは きれいでしたが、とても さむかったです。」 How was it?', ['beautiful but very cold', 'lively and hot', 'quiet and warm', 'not beautiful'], 0, 'সুন্দর ছিল, কিন্তু ঠান্ডা ছিল।', 'Beautiful but very cold.'),
  ],
};
