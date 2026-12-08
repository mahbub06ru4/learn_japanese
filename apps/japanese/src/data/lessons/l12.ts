import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l12';
// Plan lesson 12: numbers, age and phone numbers.
export const l12: Lesson = {
  id: U, unit: 12,
  objectives: ['Count from 0 to 100', 'Say and ask your age with ～さい', 'Say and understand a phone number'],
  vocabulary: [
    vocab(U, 1, 'いち', 'いち', 'ichi', 'এক (১)', 'one', 'Numbers', ['いち、に、さん。', 'এক, দুই, তিন।', 'One, two, three.']),
    vocab(U, 2, 'に', 'に', 'ni', 'দুই (২)', 'two', 'Numbers', ['いち、に、さん。', 'এক, দুই, তিন।', 'One, two, three.']),
    vocab(U, 3, 'さん', 'さん', 'san', 'তিন (৩)', 'three', 'Numbers', ['いち、に、さん。', 'এক, দুই, তিন।', 'One, two, three.']),
    vocab(U, 4, 'よん', 'よん', 'yon', 'চার (৪); しও বলা হয়', 'four (also し)', 'Numbers', ['よん、ご、ろく。', 'চার, পাঁচ, ছয়।', 'Four, five, six.']),
    vocab(U, 5, 'ご', 'ご', 'go', 'পাঁচ (৫)', 'five', 'Numbers', ['よん、ご、ろく。', 'চার, পাঁচ, ছয়।', 'Four, five, six.']),
    vocab(U, 6, 'なな', 'なな', 'nana', 'সাত (৭); しちও বলা হয়', 'seven (also しち)', 'Numbers', ['ろく、なな、はち。', 'ছয়, সাত, আট।', 'Six, seven, eight.']),
    vocab(U, 7, 'きゅう', 'きゅう', 'kyū', 'নয় (৯); くও বলা হয়', 'nine (also く)', 'Numbers', ['はち、きゅう、じゅう。', 'আট, নয়, দশ।', 'Eight, nine, ten.']),
    vocab(U, 8, 'じゅう', 'じゅう', 'jū', 'দশ (১০)', 'ten', 'Numbers', ['はち、きゅう、じゅう。', 'আট, নয়, দশ।', 'Eight, nine, ten.']),
    vocab(U, 9, 'ひゃく', 'ひゃく', 'hyaku', 'একশ (১০০)', 'one hundred', 'Numbers', ['ひゃく えんです。', 'একশ ইয়েন।', 'It is 100 yen.']),
    vocab(U, 10, 'ゼロ', 'ゼロ', 'zero', 'শূন্য (০); れいও বলা হয়', 'zero (also れい)', 'Numbers', ['ゼロ きゅう ゼロ です。', 'শূন্য নয় শূন্য।', 'It is 0-9-0.']),
    vocab(U, 11, 'でんわばんごう', 'でんわばんごう', 'denwa bangō', 'ফোন নম্বর', 'phone number', 'Personal information', ['でんわばんごうは なんばんですか。', 'ফোন নম্বর কত?', 'What is your phone number?']),
    vocab(U, 12, 'なんさい', 'なんさい', 'nansai', 'কত বছর বয়স', 'how old', 'Personal information', ['ラヒムさんは なんさいですか。', 'রহিম সাহেব, আপনার বয়স কত?', 'How old are you, Rahim?']),
    vocab(U, 13, '～さい', 'さい', '-sai', '...বছর (বয়স)', '... years old', 'Personal information', ['わたしは にじゅうごさいです。', 'আমার বয়স পঁচিশ।', 'I am 25 years old.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Numbers 11 to 100', form: 'じゅう + いち = じゅういち; に + じゅう = にじゅう',
      bn: '১১ থেকে ১৯: じゅう + এক অঙ্ক (じゅういち = ১১)। দশকের সংখ্যা: অঙ্ক + じゅう (にじゅう = ২০)। ২৫ = にじゅうご। ৪, ৭, ৯-এর দুই রূপ আছে; বয়স ও সময়ে বিশেষ রূপ শিখবেন।',
      en: '11-19 are じゅう + a digit (じゅういち = 11). Tens are a digit + じゅう (にじゅう = 20). 25 = にじゅうご. 4, 7 and 9 each have two readings; set phrases use one of them.',
      whenToUse: 'Prices, ages, room numbers, counting.',
      examples: [
        { ja: 'じゅうご', bn: 'পনেরো (১৫)', en: 'fifteen', kind: 'positive' },
        { ja: 'よんじゅうなな', bn: 'সাতচল্লিশ (৪৭)', en: 'forty-seven', kind: 'positive' },
        { ja: 'いくつですか。', bn: 'কয়টা? / কত?', en: 'How many?', kind: 'question' },
      ],
      commonMistakes: ['Saying じゅうに for 20: 20 is にじゅう; じゅうに is 12.', 'Using し for 4 in phone numbers: よん is clearer.'],
    }),
    grammar(U, 2, {
      name: 'Age and phone numbers', form: 'N は なんさいですか / でんわばんごうは なんばんですか',
      bn: 'বয়স জানতে なんさいですか; উত্তর: সংখ্যা + さい + です। ২০ বছর বিশেষভাবে はたち। ফোন নম্বর অঙ্ক ধরে ধরে বলা হয়, মাঝের "-" কে の বলা হয়।',
      en: 'Ask age with なんさいですか; answer number + さい + です. Age 20 is usually はたち. Phone numbers are read digit by digit; the dash is read の.',
      whenToUse: 'Filling in forms, first meetings, exchanging contacts.',
      examples: [
        { ja: 'にじゅうごさいです。', bn: 'পঁচিশ বছর।', en: 'I am 25.', kind: 'positive' },
        { ja: 'ゼロ きゅう ゼロ の いち に さん よん です。', bn: '০৯০-১২৩৪।', en: '090-1234.', kind: 'positive' },
        { ja: 'なんさいですか。', bn: 'বয়স কত?', en: 'How old are you?', kind: 'question' },
      ],
      commonMistakes: ['Saying にじゅうさい for 20: people usually say はたち.', 'Forgetting さい: にじゅうご alone is just the number 25.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Age', lines: [
      { speaker: 'たなか', ja: 'ラヒムさんは なんさいですか。', bn: 'রহিম সাহেব, আপনার বয়স কত?', en: 'How old are you, Rahim?' },
      { speaker: 'ラヒム', ja: 'にじゅうごさいです。', bn: 'পঁচিশ বছর।', en: 'I am 25.' },
      { speaker: 'ラヒム', ja: 'たなかさんは？', bn: 'আর আপনি, তানাকা সাহেব?', en: 'And you, Mr Tanaka?' },
      { speaker: 'たなか', ja: 'さんじゅうはっさいです。', bn: 'আটত্রিশ বছর।', en: 'I am 38.' },
    ] },
    { id: 'd2', title: 'Phone number', lines: [
      { speaker: 'たなか', ja: 'でんわばんごうは なんばんですか。', bn: 'আপনার ফোন নম্বর কত?', en: 'What is your phone number?' },
      { speaker: 'ラヒム', ja: 'ゼロ はち ゼロ の ご ろく なな はち です。', bn: '০৮০-৫৬৭৮।', en: 'It is 080-5678.' },
      { speaker: 'たなか', ja: 'もう いちど おねがいします。', bn: 'আরেকবার বলুন, প্লিজ।', en: 'Once more, please.' },
      { speaker: 'ラヒム', ja: 'ゼロ はち ゼロ の ご ろく なな はち です。', bn: '০৮০-৫৬৭৮।', en: 'It is 080-5678.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'numbers', 'What number is にじゅうご?', ['25', '52', '12', '205'], 0, 'にじゅう = ২০, ご = ৫, মোট ২৫।', 'にじゅう (20) + ご (5) = 25.'),
    mcq(U, 2, 'vocabulary', 'numbers', 'How do you say 12?', ['じゅうに', 'にじゅう', 'にじゅうに', 'じゅういち'], 0, '১২ = じゅう + に।', '12 is じゅう + に.'),
    mcq(U, 3, 'vocabulary', 'numbers', 'How do you say 40?', ['よんじゅう', 'じゅうよん', 'よんひゃく', 'しじゅうよん'], 0, '৪০ = よん + じゅう।', '40 is よんじゅう.'),
    mcq(U, 4, 'grammar', 'expression', 'How do you ask someone\'s age politely?', ['なんさいですか。', 'なんですか。', 'どこですか。', 'いくらですか。'], 0, 'বয়স জিজ্ঞেস: なんさいですか।', 'Ask age with なんさいですか.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What is でんわばんごう?', ['phone number', 'name', 'age', 'address'], 0, 'でんわばんごう = ফোন নম্বর।', 'でんわばんごう means phone number.'),
    mcq(U, 6, 'vocabulary', 'numbers', 'What number is ひゃく?', ['100', '1000', '10', '8'], 0, 'ひゃく = ১০০।', 'ひゃく is 100.'),
    mcq(U, 7, 'reading', 'reading', 'Read: 「たなかさんは さんじゅうはっさいです。」 How old is Mr Tanaka?', ['38', '83', '30', '18'], 0, 'さんじゅう = ৩০, はっ(はち) = ৮।', 'さんじゅう (30) + はっ (8) = 38.'),
    mcq(U, 8, 'vocabulary', 'numbers', 'Which is 9?', ['きゅう', 'なな', 'ろく', 'はち'], 0, '৯ = きゅう (বা く)।', '9 is きゅう (or く).'),
  ],
};
