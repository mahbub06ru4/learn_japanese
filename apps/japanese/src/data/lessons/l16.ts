import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l16';
// Plan lesson 16: ordering food and drinks (N を ください, ～つ).
export const l16: Lesson = {
  id: U, unit: 16,
  objectives: ['Order with N を ください', 'Count things with ひとつ, ふたつ, みっつ...', 'Understand simple questions from shop staff'],
  vocabulary: [
    vocab(U, 1, 'ください', 'ください', 'kudasai', 'দিন (অনুরোধ)', 'please give me', 'Expressions', ['コーヒーを ください。', 'কফি দিন।', 'A coffee, please.']),
    vocab(U, 2, 'コーヒー', 'コーヒー', 'kōhī', 'কফি', 'coffee', 'Drinks', ['コーヒーを ふたつ ください。', 'দুটো কফি দিন।', 'Two coffees, please.']),
    vocab(U, 3, 'ジュース', 'ジュース', 'jūsu', 'জুস', 'juice', 'Drinks', ['ジュースを ひとつ ください。', 'একটা জুস দিন।', 'One juice, please.']),
    vocab(U, 4, 'パン', 'パン', 'pan', 'রুটি / পাউরুটি', 'bread', 'Food', ['パンを みっつ ください。', 'তিনটা রুটি দিন।', 'Three bread rolls, please.']),
    vocab(U, 5, 'ひとつ', 'ひとつ', 'hitotsu', 'একটা', 'one (thing)', 'Counting', ['これを ひとつ ください。', 'এটা একটা দিন।', 'One of these, please.']),
    vocab(U, 6, 'ふたつ', 'ふたつ', 'futatsu', 'দুটো', 'two (things)', 'Counting', ['ふたつ ください。', 'দুটো দিন।', 'Two, please.']),
    vocab(U, 7, 'みっつ', 'みっつ', 'mittsu', 'তিনটা', 'three (things)', 'Counting', ['みっつ ください。', 'তিনটা দিন।', 'Three, please.']),
    vocab(U, 8, 'いくつ', 'いくつ', 'ikutsu', 'কয়টা', 'how many', 'Questions', ['いくつですか。', 'কয়টা?', 'How many?']),
    vocab(U, 9, 'メニュー', 'メニュー', 'menyū', 'মেনু', 'menu', 'Restaurant', ['メニューを ください。', 'মেনু দিন।', 'The menu, please.']),
    vocab(U, 10, 'ハンバーガー', 'ハンバーガー', 'hanbāgā', 'হ্যামবার্গার', 'hamburger', 'Food', ['ハンバーガーを ひとつ ください。', 'একটা হ্যামবার্গার দিন।', 'One hamburger, please.']),
    vocab(U, 11, 'てんいん', 'てんいん', 'ten\'in', 'দোকানের কর্মী', 'shop assistant', 'People', ['てんいんさん、すみません。', 'মাফ করবেন (দোকানকর্মীকে)।', 'Excuse me (to staff).']),
    vocab(U, 12, 'いじょう', 'いじょう', 'ijō', 'এই পর্যন্তই (অর্ডার শেষ)', 'that is all', 'Expressions', ['いじょうです。', 'এই পর্যন্তই।', 'That is all.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'N を ください', form: 'N を (number) ください',
      bn: 'কিছু চাইতে N を ください। সংখ্যা বললে を-এর পরে আর ください-এর আগে বসে: コーヒーを ふたつ ください। ভদ্রতা বাড়াতে শেষে おねがいします বলা যায়।',
      en: 'Ask for something with N を ください. A quantity goes between を and ください: コーヒーを ふたつ ください. N を おねがいします is also polite.',
      whenToUse: 'Shops, cafés, canteens.',
      examples: [
        { ja: 'みずを ください。', bn: 'পানি দিন।', en: 'Water, please.', kind: 'positive' },
        { ja: 'ふくろは いりません。', bn: 'ব্যাগ লাগবে না।', en: 'I do not need a bag.', kind: 'negative' },
        { ja: 'メニューは ありますか。', bn: 'মেনু আছে?', en: 'Do you have a menu?', kind: 'question' },
      ],
      commonMistakes: ['Putting the number first: ふたつ コーヒーを ください is unnatural; say コーヒーを ふたつ.', 'Dropping を in careful speech.'],
    }),
    grammar(U, 2, {
      name: 'Counting things: ひとつ to とお', form: 'ひとつ・ふたつ・みっつ・よっつ・いつつ・むっつ・ななつ・やっつ・ここのつ・とお',
      bn: 'ছোট জিনিস গোনার জন্য জাপানি নিজস্ব সংখ্যা: ひとつ (১) থেকে とお (১০)। কয়টা জানতে いくつ। ১০-এর বেশি হলে সাধারণ সংখ্যা (じゅういち) ব্যবহার হয়।',
      en: 'For general things Japanese uses its own counting words ひとつ (1) to とお (10). Ask with いくつ. Above 10 use normal numbers.',
      whenToUse: 'Ordering, buying fruit or bread, counting items at work.',
      examples: [
        { ja: 'りんごを よっつ ください。', bn: 'চারটা আপেল দিন।', en: 'Four apples, please.', kind: 'positive' },
        { ja: 'ひとつじゃ ありません。ふたつです。', bn: 'একটা না, দুটো।', en: 'Not one. Two.', kind: 'negative' },
        { ja: 'いくつ ですか。', bn: 'কয়টা?', en: 'How many?', kind: 'question' },
      ],
      commonMistakes: ['Saying いちつ: the word is ひとつ.', 'Mixing the systems: みっつ (3 things) but さん (the number 3).'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At a café', lines: [
      { speaker: 'てんいん', ja: 'いらっしゃいませ。', bn: 'স্বাগতম।', en: 'Welcome.' },
      { speaker: 'ラヒム', ja: 'コーヒーを ふたつ ください。', bn: 'দুটো কফি দিন।', en: 'Two coffees, please.' },
      { speaker: 'てんいん', ja: 'はい。ほかに なにか？', bn: 'জি। আর কিছু?', en: 'Yes. Anything else?' },
      { speaker: 'ラヒム', ja: 'いいえ、いじょうです。', bn: 'না, এই পর্যন্তই।', en: 'No, that is all.' },
    ] },
    { id: 'd2', title: 'At a bakery', lines: [
      { speaker: 'ラヒム', ja: 'この パンを みっつ ください。', bn: 'এই রুটিটা তিনটা দিন।', en: 'Three of these breads, please.' },
      { speaker: 'てんいん', ja: 'みっつですね。', bn: 'তিনটা, তাই তো?', en: 'Three, right?' },
      { speaker: 'ラヒム', ja: 'はい。', bn: 'জি।', en: 'Yes.' },
      { speaker: 'てんいん', ja: 'ありがとうございます。', bn: 'ধন্যবাদ।', en: 'Thank you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'ジュース（　）ください。', ['を', 'が', 'は', 'の'], 0, 'চাওয়ার জিনিসের পরে を।', 'Use を before ください.'),
    mcq(U, 2, 'vocabulary', 'numbers', 'How do you say "three things"?', ['みっつ', 'さんつ', 'みつ', 'さん'], 0, 'তিনটা জিনিস = みっつ।', 'Three things = みっつ.'),
    mcq(U, 3, 'grammar', 'grammar', 'Word order: Choose the natural sentence.', ['コーヒーを ふたつ ください。', 'ふたつを コーヒー ください。', 'コーヒー ください ふたつを。', 'ください コーヒーを ふたつ。'], 0, 'জিনিস + を + সংখ্যা + ください।', 'Thing + を + number + ください.'),
    mcq(U, 4, 'vocabulary', 'expression', 'The shop assistant says いらっしゃいませ. What does it mean?', ['Welcome', 'Goodbye', 'How many?', 'That is all'], 0, 'いらっしゃいませ = স্বাগতম।', 'いらっしゃいませ means welcome.'),
    mcq(U, 5, 'vocabulary', 'expression', 'You have finished ordering. What do you say?', ['いじょうです。', 'いくつですか。', 'メニューを ください。', 'いらっしゃいませ。'], 0, 'অর্ডার শেষ: いじょうです।', 'To finish an order: いじょうです.'),
    mcq(U, 6, 'vocabulary', 'questions', 'Which word asks "how many"?', ['いくつ', 'どこ', 'だれ', 'なに'], 0, 'কয়টা = いくつ।', 'How many = いくつ.'),
    mcq(U, 7, 'vocabulary', 'numbers', 'What number is よっつ?', ['4', '8', '3', '6'], 0, 'よっつ = চারটা।', 'よっつ is four things.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「ハンバーガーを ひとつと ジュースを ふたつ ください。」 How many juices?', ['2', '1', '3', '0'], 0, 'ジュースを ふたつ = দুটো জুস।', 'ジュースを ふたつ = two juices.'),
  ],
};
