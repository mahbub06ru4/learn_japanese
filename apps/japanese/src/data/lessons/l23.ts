import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l23';
// Plan lesson 23: describing things (い-adjectives, ね).
export const l23: Lesson = {
  id: U, unit: 23,
  objectives: ['Describe things with い-adjectives', 'Make い-adjectives negative with ～くないです', 'Share a feeling with ～ね'],
  vocabulary: [
    vocab(U, 1, 'おおきい', 'おおきい', 'ōkii', 'বড়', 'big', 'Adjectives', ['おおきい たてものですね。', 'বড় দালান তো।', 'What a big building.']),
    vocab(U, 2, 'ちいさい', 'ちいさい', 'chiisai', 'ছোট', 'small', 'Adjectives', ['へやは ちいさいです。', 'ঘরটা ছোট।', 'The room is small.']),
    vocab(U, 3, 'あたらしい', 'あたらしい', 'atarashii', 'নতুন', 'new', 'Adjectives', ['あたらしい くつです。', 'নতুন জুতা।', 'They are new shoes.']),
    vocab(U, 4, 'ふるい', 'ふるい', 'furui', 'পুরনো', 'old (things)', 'Adjectives', ['この きかいは ふるいです。', 'এই যন্ত্রটা পুরনো।', 'This machine is old.']),
    vocab(U, 5, 'あつい', 'あつい', 'atsui', 'গরম', 'hot', 'Adjectives', ['きょうは あついですね。', 'আজ তো গরম।', 'It is hot today, isn\'t it.']),
    vocab(U, 6, 'さむい', 'さむい', 'samui', 'ঠান্ডা (আবহাওয়া)', 'cold (weather)', 'Adjectives', ['ふゆは さむいです。', 'শীতকাল ঠান্ডা।', 'Winter is cold.']),
    vocab(U, 7, 'おいしい', 'おいしい', 'oishii', 'সুস্বাদু', 'tasty', 'Adjectives', ['この カレーは おいしいです。', 'এই কারি সুস্বাদু।', 'This curry is tasty.']),
    vocab(U, 8, 'いそがしい', 'いそがしい', 'isogashii', 'ব্যস্ত', 'busy', 'Adjectives', ['しごとは いそがしいです。', 'কাজ ব্যস্ততার।', 'Work is busy.']),
    vocab(U, 9, 'たのしい', 'たのしい', 'tanoshii', 'মজার, আনন্দের', 'fun', 'Adjectives', ['にほんごは たのしいです。', 'জাপানি মজার।', 'Japanese is fun.']),
    vocab(U, 10, 'いい', 'いい', 'ii', 'ভালো', 'good', 'Adjectives', ['いい てんきですね。', 'ভালো আবহাওয়া তো।', 'Nice weather, isn\'t it.']),
    vocab(U, 11, 'たてもの', 'たてもの', 'tatemono', 'দালান, ভবন', 'building', 'Places', ['あの たてものは びょういんです。', 'ওই ভবনটা হাসপাতাল।', 'That building is a hospital.']),
    vocab(U, 12, 'とても', 'とても', 'totemo', 'খুব', 'very', 'Adverbs', ['とても おいしいです。', 'খুব সুস্বাদু।', 'It is very tasty.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'い-adjectives: ～いです / ～くないです', form: 'N は Adj-い です / Adj-くないです; Adj-い N',
      bn: 'い দিয়ে শেষ বিশেষণ সরাসরি বিশেষ্যের আগে বসে: おおきい たてもの। না-বাচক: い → くないです (おおきくないです)। ব্যতিক্রম: いい → よくないです।',
      en: 'い-adjectives go straight before a noun: おおきい たてもの. Negative: い → くないです. Exception: いい → よくないです.',
      whenToUse: 'Describing rooms, food, weather, work.',
      examples: [
        { ja: 'この へやは あかるいです。', bn: 'এই ঘরটা আলোকিত।', en: 'This room is bright.', kind: 'positive' },
        { ja: 'きょうは さむくないです。', bn: 'আজ ঠান্ডা নয়।', en: 'It is not cold today.', kind: 'negative' },
        { ja: 'しごとは いそがしいですか。', bn: 'কাজ ব্যস্ত?', en: 'Is work busy?', kind: 'question' },
      ],
      commonMistakes: ['Saying いくないです: the negative of いい is よくないです.', 'Adding な: おおきいな is wrong before a noun.'],
    }),
    grammar(U, 2, {
      name: 'Sentence-final ね', form: '…ですね',
      bn: 'বাক্যের শেষে ね = "তাই না / তো"। শ্রোতাও একমত হবেন ধরে অনুভূতি ভাগ করতে ব্যবহার হয়। উত্তর: そうですね।',
      en: 'ね at the end means "isn\'t it", sharing a feeling the listener also has. Reply: そうですね.',
      whenToUse: 'Small talk with coworkers about weather or food.',
      examples: [
        { ja: 'いい てんきですね。', bn: 'ভালো আবহাওয়া, তাই না?', en: 'Nice weather, isn\'t it.', kind: 'positive' },
        { ja: 'あまり さむくないですね。', bn: 'খুব একটা ঠান্ডা না, তাই না?', en: 'It is not very cold, is it.', kind: 'negative' },
        { ja: 'おいしいですね。そうですね。', bn: 'সুস্বাদু, তাই না? — ঠিক তাই।', en: 'Tasty, isn\'t it. — It is.', kind: 'question' },
      ],
      commonMistakes: ['Using ね for new information the listener does not know: use よ instead.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A hot day', lines: [
      { speaker: 'たなか', ja: 'きょうは あついですね。', bn: 'আজ তো গরম।', en: 'Hot today, isn\'t it.' },
      { speaker: 'ラヒム', ja: 'そうですね。でも バングラデシュは もっと あついです。', bn: 'ঠিক। তবে বাংলাদেশ আরও গরম।', en: 'Yes. But Bangladesh is hotter.' },
      { speaker: 'たなか', ja: 'そうですか。みずを のんでくださいね。', bn: 'তাই? পানি পান করবেন কিন্তু।', en: 'Really? Do drink water.' },
    ] },
    { id: 'd2', title: 'The new factory', lines: [
      { speaker: 'ラヒム', ja: 'おおきい たてものですね。', bn: 'বড় ভবন তো।', en: 'What a big building.' },
      { speaker: 'たなか', ja: 'ええ、あたらしい こうじょうです。', bn: 'হ্যাঁ, নতুন কারখানা।', en: 'Yes, it is the new factory.' },
      { speaker: 'ラヒム', ja: 'きかいも あたらしいですか。', bn: 'যন্ত্রগুলোও নতুন?', en: 'Are the machines new too?' },
      { speaker: 'たなか', ja: 'いいえ、あまり あたらしくないです。', bn: 'না, খুব একটা নতুন না।', en: 'No, not very new.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'Negative of おおきいです:', ['おおきくないです', 'おおきいじゃないです', 'おおきないです', 'おおきくありです'], 0, 'না-বাচক: い → くないです।', 'い → くないです.'),
    mcq(U, 2, 'grammar', 'grammar', 'Negative of いいです:', ['よくないです', 'いくないです', 'いいじゃないです', 'よいないです'], 0, 'いい-এর ব্যতিক্রম: よくない।', 'Exception: よくないです.'),
    mcq(U, 3, 'grammar', 'grammar', 'Which is correct?', ['おおきい たてもの', 'おおきいな たてもの', 'おおきいの たてもの', 'おおきく たてもの'], 0, 'い-বিশেষণ সরাসরি বসে।', 'い-adjectives go straight before the noun.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is the opposite of あたらしい?', ['ふるい', 'ちいさい', 'やすい', 'さむい'], 0, 'নতুন ↔ পুরনো।', 'new ↔ old (ふるい).'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What is いそがしい?', ['busy', 'fun', 'tasty', 'cold'], 0, 'いそがしい = ব্যস্ত।', 'いそがしい means busy.'),
    mcq(U, 6, 'grammar', 'grammar', 'A coworker says 「さむいですね。」 The natural reply:', ['そうですね。', 'はい、さむいでした。', 'いいえ、そうです。', 'ありがとうございます。'], 0, 'একমত হলে: そうですね।', 'To agree: そうですね.'),
    mcq(U, 7, 'vocabulary', 'vocabulary', 'What is とても?', ['very', 'not very', 'a little', 'always'], 0, 'とても = খুব।', 'とても means very.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「わたしの アパートは ふるいです。でも、ひろくて あかるいです。」 What is true?', ['It is old but bright.', 'It is new and dark.', 'It is small and old.', 'It is new and bright.'], 0, 'ふるい = পুরনো, あかるい = আলোকিত।', 'Old, but spacious and bright.'),
  ],
};
