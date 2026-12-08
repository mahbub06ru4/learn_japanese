import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l20';
// Plan lesson 20: where things are (position words).
export const l20: Lesson = {
  id: U, unit: 20,
  objectives: ['Use position words: うえ, した, なか, まえ, うしろ, となり', 'Say where something is with N の position に あります', 'Ask and answer about locations at work'],
  vocabulary: [
    vocab(U, 1, 'うえ', 'うえ', 'ue', 'উপরে', 'on, above', 'Position', ['つくえの うえに あります。', 'টেবিলের উপরে আছে।', 'It is on the desk.']),
    vocab(U, 2, 'した', 'した', 'shita', 'নিচে', 'under, below', 'Position', ['いすの したに かばんが あります。', 'চেয়ারের নিচে ব্যাগ আছে।', 'There is a bag under the chair.']),
    vocab(U, 3, 'なか', 'なか', 'naka', 'ভিতরে', 'inside', 'Position', ['はこの なかに あります。', 'বাক্সের ভিতরে আছে।', 'It is inside the box.']),
    vocab(U, 4, 'まえ', 'まえ', 'mae', 'সামনে', 'in front of', 'Position', ['えきの まえに います。', 'স্টেশনের সামনে আছি।', 'I am in front of the station.']),
    vocab(U, 5, 'うしろ', 'うしろ', 'ushiro', 'পিছনে', 'behind', 'Position', ['ドアの うしろに あります。', 'দরজার পিছনে আছে।', 'It is behind the door.']),
    vocab(U, 6, 'となり', 'となり', 'tonari', 'পাশে', 'next to', 'Position', ['ぎんこうの となりです。', 'ব্যাংকের পাশে।', 'It is next to the bank.']),
    vocab(U, 7, 'ちかく', 'ちかく', 'chikaku', 'কাছে', 'near', 'Position', ['えきの ちかくに すんでいます。', 'স্টেশনের কাছে থাকি।', 'I live near the station.']),
    vocab(U, 8, 'つくえ', 'つくえ', 'tsukue', 'টেবিল (পড়ার)', 'desk', 'Objects', ['つくえの うえに ほんが あります。', 'টেবিলের উপর বই আছে।', 'There is a book on the desk.']),
    vocab(U, 9, 'いす', 'いす', 'isu', 'চেয়ার', 'chair', 'Objects', ['いすが ふたつ あります。', 'দুটি চেয়ার আছে।', 'There are two chairs.']),
    vocab(U, 10, 'はこ', 'はこ', 'hako', 'বাক্স', 'box', 'Objects', ['はこの なかに てぶくろが あります。', 'বাক্সের ভিতরে গ্লাভস আছে।', 'There are gloves in the box.']),
    vocab(U, 11, 'たな', 'たな', 'tana', 'তাক', 'shelf', 'Objects', ['たなの うえに おいてください。', 'তাকের উপরে রাখুন।', 'Please put it on the shelf.']),
    vocab(U, 12, 'かぎ', 'かぎ', 'kagi', 'চাবি', 'key', 'Objects', ['かぎは どこですか。', 'চাবি কোথায়?', 'Where is the key?']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'N1 の position に N2 が あります', form: 'N1 の うえ / した / なか… に N2 が あります',
      bn: 'অবস্থান বলতে: বস্তু১ + の + অবস্থান-শব্দ + に। যেমন つくえの うえに (টেবিলের উপরে)। に = "এ / তে" (অবস্থানের জায়গা)।',
      en: 'To say where: N1 の + position word + に. つくえの うえに = on the desk. に marks where something exists.',
      whenToUse: 'Finding tools, explaining where things are kept.',
      examples: [
        { ja: 'たなの うえに はこが あります。', bn: 'তাকের উপরে বাক্স আছে।', en: 'There is a box on the shelf.', kind: 'positive' },
        { ja: 'はこの なかに なにも ありません。', bn: 'বাক্সের ভিতরে কিছুই নেই।', en: 'There is nothing in the box.', kind: 'negative' },
        { ja: 'つくえの したに なにが ありますか。', bn: 'টেবিলের নিচে কী আছে?', en: 'What is under the desk?', kind: 'question' },
      ],
      commonMistakes: ['Dropping の: つくえ うえ is wrong; say つくえの うえ.', 'Using で for existence: existence takes に.'],
    }),
    grammar(U, 2, {
      name: 'N は place に あります / います', form: 'N は N1 の position に あります',
      bn: 'কোনো নির্দিষ্ট জিনিস কোথায় তা বলতে N は দিয়ে শুরু: かぎは つくえの うえに あります। সংক্ষেপে: かぎは つくえの うえです।',
      en: 'To say where a known thing is, start with は: かぎは つくえの うえに あります. Short form: かぎは つくえの うえです.',
      whenToUse: 'Answering "where is ...?".',
      examples: [
        { ja: 'ラヒムさんは じむしょの なかに います。', bn: 'রহিম সাহেব অফিসের ভিতরে আছেন।', en: 'Rahim is inside the office.', kind: 'positive' },
        { ja: 'かぎは かばんの なかに ありません。', bn: 'চাবি ব্যাগের ভিতরে নেই।', en: 'The key is not in the bag.', kind: 'negative' },
        { ja: 'てぶくろは どこに ありますか。', bn: 'গ্লাভস কোথায় আছে?', en: 'Where are the gloves?', kind: 'question' },
      ],
      commonMistakes: ['Mixing the two patterns: が for "there is X", は for "X is (located) at".'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Looking for gloves', lines: [
      { speaker: 'ラヒム', ja: 'すみません、てぶくろは どこに ありますか。', bn: 'মাফ করবেন, গ্লাভস কোথায়?', en: 'Excuse me, where are the gloves?' },
      { speaker: 'たなか', ja: 'たなの うえの はこの なかです。', bn: 'তাকের উপরের বাক্সের ভিতরে।', en: 'In the box on the shelf.' },
      { speaker: 'ラヒム', ja: 'あ、ありました。ありがとうございます。', bn: 'ও, পেয়েছি। ধন্যবাদ।', en: 'Oh, found them. Thank you.' },
    ] },
    { id: 'd2', title: 'Where is the key?', lines: [
      { speaker: 'たなか', ja: 'ロッカーの かぎは どこですか。', bn: 'লকারের চাবি কোথায়?', en: 'Where is the locker key?' },
      { speaker: 'ラヒム', ja: 'つくえの うえに ありませんか。', bn: 'টেবিলের উপরে নেই?', en: 'Is it not on the desk?' },
      { speaker: 'たなか', ja: 'ありません。', bn: 'নেই।', en: 'No.' },
      { speaker: 'ラヒム', ja: 'じゃ、ドアの となりの はこを みてください。', bn: 'তাহলে দরজার পাশের বাক্সটা দেখুন।', en: 'Then please look in the box next to the door.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'つくえ（　）うえに ほんが あります。', ['の', 'に', 'を', 'で'], 0, 'অবস্থান-শব্দের আগে の।', 'Use の before the position word.'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'What is うしろ?', ['behind', 'in front', 'under', 'inside'], 0, 'うしろ = পিছনে।', 'うしろ means behind.'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'What is となり?', ['next to', 'far', 'above', 'between'], 0, 'となり = পাশে।', 'となり means next to.'),
    mcq(U, 4, 'grammar', 'grammar', 'はこの なか（　）かぎが あります。', ['に', 'で', 'を', 'へ'], 0, 'অস্তিত্বের জায়গা: に।', 'Existence takes に.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What is the opposite of うえ?', ['した', 'なか', 'まえ', 'そと'], 0, 'উপর ↔ নিচ (した)।', 'The opposite of うえ is した.'),
    mcq(U, 6, 'vocabulary', 'vocabulary', 'What is かぎ?', ['key', 'box', 'shelf', 'chair'], 0, 'かぎ = চাবি।', 'かぎ means key.'),
    mcq(U, 7, 'grammar', 'grammar', 'かぎ（　）どこに ありますか。', ['は', 'を', 'で', 'へ'], 0, 'নির্দিষ্ট জিনিস কোথায়: は।', 'For a known thing: は.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「いすの したに かばんが あります。かばんの なかに さいふが あります。」 Where is the wallet?', ['in the bag under the chair', 'on the chair', 'under the desk', 'next to the bag'], 0, 'ব্যাগের ভিতরে; ব্যাগ চেয়ারের নিচে।', 'In the bag, which is under the chair.'),
  ],
};
