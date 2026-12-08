import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l14';
// Plan lesson 14: asking where places are (ここ・そこ・あそこ, どこ).
export const l14: Lesson = {
  id: U, unit: 14,
  objectives: ['Ask where a place is with どこですか', 'Answer with ここ, そこ and あそこ', 'Name common places in a building and a town'],
  vocabulary: [
    vocab(U, 1, 'ここ', 'ここ', 'koko', 'এখানে', 'here', 'Places', ['ここは じむしょです。', 'এটা অফিস।', 'This is the office.']),
    vocab(U, 2, 'そこ', 'そこ', 'soko', 'ওখানে (আপনার কাছে)', 'there (near you)', 'Places', ['トイレは そこです。', 'টয়লেট ওখানে।', 'The toilet is there.']),
    vocab(U, 3, 'あそこ', 'あそこ', 'asoko', 'ওই দূরে', 'over there', 'Places', ['えきは あそこです。', 'স্টেশন ওই দূরে।', 'The station is over there.']),
    vocab(U, 4, 'どこ', 'どこ', 'doko', 'কোথায়', 'where', 'Questions', ['トイレは どこですか。', 'টয়লেট কোথায়?', 'Where is the toilet?']),
    vocab(U, 5, 'トイレ', 'トイレ', 'toire', 'টয়লেট', 'toilet', 'Places', ['トイレは あそこです。', 'টয়লেট ওই দিকে।', 'The toilet is over there.']),
    vocab(U, 6, 'じむしょ', 'じむしょ', 'jimusho', 'অফিস', 'office', 'Places', ['じむしょは 2かいです。', 'অফিস দোতলায়।', 'The office is on the 2nd floor.']),
    vocab(U, 7, 'しょくどう', 'しょくどう', 'shokudō', 'ক্যান্টিন / খাবারের ঘর', 'canteen, dining hall', 'Places', ['しょくどうは どこですか。', 'ক্যান্টিন কোথায়?', 'Where is the canteen?']),
    vocab(U, 8, 'えき', 'えき', 'eki', 'রেলস্টেশন', 'station', 'Places', ['えきは あそこです。', 'স্টেশন ওই দূরে।', 'The station is over there.']),
    vocab(U, 9, 'うけつけ', 'うけつけ', 'uketsuke', 'অভ্যর্থনা কক্ষ', 'reception', 'Places', ['うけつけは ここです。', 'রিসেপশন এখানে।', 'Reception is here.']),
    vocab(U, 10, 'エレベーター', 'エレベーター', 'erebētā', 'লিফট', 'lift, elevator', 'Places', ['エレベーターは そこです。', 'লিফট ওখানে।', 'The lift is there.']),
    vocab(U, 11, '～かい', 'かい', '-kai', '...তলা', '... floor', 'Places', ['トイレは 3かいです。', 'টয়লেট তিনতলায়।', 'The toilet is on the 3rd floor.']),
    vocab(U, 12, 'コンビニ', 'コンビニ', 'konbini', 'কনভিনিয়েন্স স্টোর', 'convenience store', 'Places', ['コンビニは えきの まえです。', 'কনভিনিয়েন্স স্টোর স্টেশনের সামনে।', 'The convenience store is in front of the station.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'N は どこですか', form: 'Place は どこですか / Place は ここ・そこ・あそこです',
      bn: 'কোনো জায়গা কোথায় জানতে N は どこですか। উত্তরে ここ (এখানে), そこ (ওখানে, শ্রোতার কাছে), あそこ (দূরে) বা তলার নম্বর (3かい) ব্যবহার করুন।',
      en: 'Ask where a place is with N は どこですか. Answer with ここ, そこ, あそこ or a floor number (3かい).',
      whenToUse: 'In a station, a shop, a new workplace.',
      examples: [
        { ja: 'しょくどうは 2かいです。', bn: 'ক্যান্টিন দোতলায়।', en: 'The canteen is on the 2nd floor.', kind: 'positive' },
        { ja: 'ここは じむしょじゃ ありません。', bn: 'এটা অফিস নয়।', en: 'This is not the office.', kind: 'negative' },
        { ja: 'エレベーターは どこですか。', bn: 'লিফট কোথায়?', en: 'Where is the lift?', kind: 'question' },
      ],
      commonMistakes: ['Answering どこ questions with これ/それ: places use ここ/そこ/あそこ.', 'Reading 3かい as さんがい is also correct in daily speech; both are heard.'],
    }),
    grammar(U, 2, {
      name: 'Polite asking: すみません、～は どこですか', form: 'すみません、N は どこですか',
      bn: 'অচেনা কাউকে জিজ্ঞেস করার আগে すみません বলুন। উত্তর পেলে ありがとうございます বলুন। বুঝতে না পারলে もう いちど おねがいします।',
      en: 'Start with すみません when asking a stranger; finish with ありがとうございます. If you did not catch it, say もう いちど おねがいします.',
      whenToUse: 'Asking staff or people in the street.',
      examples: [
        { ja: 'すみません、えきは どこですか。', bn: 'মাফ করবেন, স্টেশন কোথায়?', en: 'Excuse me, where is the station?', kind: 'question' },
        { ja: 'あそこです。', bn: 'ওই দিকে।', en: 'It is over there.', kind: 'positive' },
        { ja: 'すみません、わかりません。', bn: 'দুঃখিত, জানি না।', en: 'Sorry, I do not know.', kind: 'negative' },
      ],
      commonMistakes: ['Asking without すみません sounds abrupt.', 'Saying どこ? alone to a stranger is too casual.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'At a new workplace', lines: [
      { speaker: 'ラヒム', ja: 'すみません、トイレは どこですか。', bn: 'মাফ করবেন, টয়লেট কোথায়?', en: 'Excuse me, where is the toilet?' },
      { speaker: 'たなか', ja: 'あそこです。', bn: 'ওই দিকে।', en: 'Over there.' },
      { speaker: 'ラヒム', ja: 'しょくどうは どこですか。', bn: 'ক্যান্টিন কোথায়?', en: 'Where is the canteen?' },
      { speaker: 'たなか', ja: '2かいです。エレベーターは そこです。', bn: 'দোতলায়। লিফট ওখানে।', en: 'On the 2nd floor. The lift is there.' },
    ] },
    { id: 'd2', title: 'At the station', lines: [
      { speaker: 'ラヒム', ja: 'すみません、コンビニは どこですか。', bn: 'মাফ করবেন, কনভিনিয়েন্স স্টোর কোথায়?', en: 'Excuse me, where is a convenience store?' },
      { speaker: 'えきいん', ja: 'えきの まえです。', bn: 'স্টেশনের সামনে।', en: 'In front of the station.' },
      { speaker: 'ラヒム', ja: 'ありがとうございます。', bn: 'ধন্যবাদ।', en: 'Thank you.' },
      { speaker: 'えきいん', ja: 'いいえ。', bn: 'স্বাগতম।', en: 'You are welcome.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'トイレは （　）ですか。', ['どこ', 'だれ', 'なん', 'これ'], 0, 'জায়গা জানতে どこ।', 'For places: どこ.'),
    mcq(U, 2, 'grammar', 'grammar', 'The place is far from you and the listener: えきは （　）です。', ['あそこ', 'ここ', 'そこ', 'あれ'], 0, 'দূরের জায়গা: あそこ।', 'A place far from both: あそこ.'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'What is しょくどう?', ['canteen', 'office', 'station', 'reception'], 0, 'しょくどう = ক্যান্টিন।', 'しょくどう is a canteen.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is うけつけ?', ['reception', 'toilet', 'lift', 'floor'], 0, 'うけつけ = রিসেপশন।', 'うけつけ is reception.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What does 3かい mean?', ['3rd floor', '3 times', '3 people', '3 o\'clock'], 0, '～かい = তলা।', '～かい is a floor number.'),
    mcq(U, 6, 'grammar', 'expression', 'You ask a stranger the way. What do you say first?', ['すみません', 'おやすみなさい', 'はじめまして', 'さようなら'], 0, 'অচেনাকে জিজ্ঞেস করার আগে すみません।', 'Start with すみません.'),
    mcq(U, 7, 'vocabulary', 'vocabulary', 'Which word is written in katakana?', ['エレベーター', 'じむしょ', 'えき', 'うけつけ'], 0, 'বিদেশি শব্দ কাতাকানায়: エレベーター।', 'Loanwords use katakana: エレベーター.'),
    mcq(U, 8, 'reading', 'reading', 'Notice: 「しょくどう 2かい」 Where is the canteen?', ['2nd floor', 'next to the station', 'basement', 'reception'], 0, '2かい = দোতলা।', '2かい is the 2nd floor.'),
  ],
};
