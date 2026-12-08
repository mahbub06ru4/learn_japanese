import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l11';
// Plan lesson 11: introducing myself (N は N です / じゃ ありません). Theme order after IRODORI Starter "About Myself"; text is ours.
export const l11: Lesson = {
  id: U, unit: 11,
  objectives: ['Say your name, country and job with N は N です', 'Say what you are not with じゃ ありません', 'Ask "Are you ...?" with か and answer はい / いいえ'],
  vocabulary: [
    vocab(U, 1, 'わたし', 'わたし', 'watashi', 'আমি', 'I, me', 'People', ['わたしは ラヒムです。', 'আমি রহিম।', 'I am Rahim.']),
    vocab(U, 2, 'なまえ', 'なまえ', 'namae', 'নাম', 'name', 'People', ['なまえは ラヒムです。', 'নাম রহিম।', 'My name is Rahim.']),
    vocab(U, 3, 'バングラデシュ', 'バングラデシュ', 'Banguradeshu', 'বাংলাদেশ', 'Bangladesh', 'Countries', ['わたしは バングラデシュじんです。', 'আমি বাংলাদেশি।', 'I am Bangladeshi.']),
    vocab(U, 4, 'にほん', 'にほん', 'Nihon', 'জাপান', 'Japan', 'Countries', ['たなかさんは にほんじんです。', 'তানাকা সাহেব জাপানি।', 'Mr Tanaka is Japanese.']),
    vocab(U, 5, '～じん', 'じん', '-jin', '...দেশের মানুষ', 'person from (country)', 'Countries', ['わたしは バングラデシュじんです。', 'আমি বাংলাদেশি।', 'I am Bangladeshi.']),
    vocab(U, 6, 'がくせい', 'がくせい', 'gakusei', 'ছাত্র/ছাত্রী', 'student', 'Jobs', ['わたしは がくせいです。', 'আমি ছাত্র।', 'I am a student.']),
    vocab(U, 7, 'かいしゃいん', 'かいしゃいん', 'kaishain', 'কোম্পানির কর্মী', 'company employee', 'Jobs', ['あには かいしゃいんです。', 'আমার বড় ভাই কোম্পানির কর্মী।', 'My older brother is a company employee.']),
    vocab(U, 8, 'せんせい', 'せんせい', 'sensei', 'শিক্ষক', 'teacher', 'Jobs', ['やまださんは せんせいです。', 'ইয়ামাদা সাহেব শিক্ষক।', 'Ms Yamada is a teacher.']),
    vocab(U, 9, 'かんごし', 'かんごし', 'kangoshi', 'নার্স', 'nurse', 'Jobs', ['あねは かんごしです。', 'আমার বড় বোন নার্স।', 'My older sister is a nurse.']),
    vocab(U, 10, '～さん', 'さん', '-san', '...সাহেব / ...আপা (সম্মানসূচক)', 'Mr / Ms (polite suffix)', 'People', ['たなかさんは せんせいですか。', 'তানাকা সাহেব কি শিক্ষক?', 'Is Mr Tanaka a teacher?']),
    vocab(U, 11, 'はじめまして', 'はじめまして', 'hajimemashite', 'প্রথম সাক্ষাতে: পরিচিত হয়ে ভালো লাগল', 'nice to meet you (first meeting)', 'Expressions', ['はじめまして。ラヒムです。', 'পরিচিত হয়ে ভালো লাগল। আমি রহিম।', 'Nice to meet you. I am Rahim.']),
    vocab(U, 12, 'よろしく おねがいします', 'よろしく おねがいします', 'yoroshiku onegai shimasu', 'আশা করি ভালো সম্পর্ক হবে (পরিচয়ের শেষে)', 'please treat me well (end of an introduction)', 'Expressions', ['どうぞ よろしく おねがいします。', 'আপনার সহযোগিতা কামনা করি।', 'I look forward to working with you.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'N は N です', form: 'Noun1 は Noun2 です',
      bn: '"Noun1 হলো Noun2" বোঝায়। は (উচ্চারণ "ওয়া") বাক্যের বিষয় দেখায়, です বাক্যকে ভদ্রভাবে শেষ করে। নিজের নামের সঙ্গে さん লাগাবেন না।',
      en: '"Noun1 is Noun2." は marks the topic and is read "wa"; です ends the sentence politely. Never add さん to your own name.',
      whenToUse: 'Introducing yourself and others.',
      examples: [
        { ja: 'わたしは ラヒムです。', bn: 'আমি রহিম।', en: 'I am Rahim.', kind: 'positive' },
        { ja: 'わたしは バングラデシュじんです。', bn: 'আমি বাংলাদেশি।', en: 'I am Bangladeshi.', kind: 'positive' },
        { ja: 'たなかさんは せんせいですか。', bn: 'তানাকা সাহেব কি শিক্ষক?', en: 'Is Mr Tanaka a teacher?', kind: 'question' },
      ],
      commonMistakes: ['Reading the particle は as "ha": as a particle it is "wa".', 'Saying わたしは ラヒムさんです: never use さん for yourself.', 'Leaving out です in polite speech.'],
    }),
    grammar(U, 2, {
      name: 'N じゃ ありません and questions with か', form: 'N じゃ ありません / N ですか',
      bn: 'না-বাচক: です-এর জায়গায় じゃ ありません। প্রশ্ন: বাক্যের শেষে か যোগ করুন (প্রশ্নবোধক চিহ্ন লাগে না)। উত্তর: はい、そうです (হ্যাঁ) / いいえ、～じゃ ありません (না)।',
      en: 'Negative: replace です with じゃ ありません (more formal: では ありません). Question: add か at the end. Answer はい、そうです or いいえ、～じゃ ありません.',
      whenToUse: 'Correcting a wrong guess about yourself; asking about other people.',
      examples: [
        { ja: 'わたしは がくせいじゃ ありません。', bn: 'আমি ছাত্র নই।', en: 'I am not a student.', kind: 'negative' },
        { ja: 'ラヒムさんは かいしゃいんですか。', bn: 'রহিম সাহেব কি কোম্পানির কর্মী?', en: 'Is Rahim a company employee?', kind: 'question' },
        { ja: 'はい、そうです。', bn: 'হ্যাঁ, তাই।', en: 'Yes, that is right.', kind: 'positive' },
      ],
      commonMistakes: ['Answering いいえ、そうです: いいえ needs a negative (いいえ、ちがいます or いいえ、～じゃ ありません).', 'Adding か to a statement you are not asking about.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'First meeting', lines: [
      { speaker: 'ラヒム', ja: 'はじめまして。ラヒムです。', bn: 'পরিচিত হয়ে ভালো লাগল। আমি রহিম।', en: 'Nice to meet you. I am Rahim.' },
      { speaker: 'ラヒム', ja: 'バングラデシュじんです。よろしく おねがいします。', bn: 'আমি বাংলাদেশি। আপনার সহযোগিতা কামনা করি।', en: 'I am Bangladeshi. I look forward to working with you.' },
      { speaker: 'たなか', ja: 'たなかです。よろしく おねがいします。', bn: 'আমি তানাকা। আপনার সঙ্গে পরিচিত হয়ে খুশি।', en: 'I am Tanaka. Pleased to meet you.' },
      { speaker: 'たなか', ja: 'ラヒムさんは がくせいですか。', bn: 'রহিম সাহেব, আপনি কি ছাত্র?', en: 'Rahim, are you a student?' },
    ] },
    { id: 'd2', title: 'Job', lines: [
      { speaker: 'ラヒム', ja: 'いいえ、がくせいじゃ ありません。', bn: 'না, আমি ছাত্র নই।', en: 'No, I am not a student.' },
      { speaker: 'ラヒム', ja: 'かいしゃいんです。', bn: 'আমি কোম্পানির কর্মী।', en: 'I am a company employee.' },
      { speaker: 'たなか', ja: 'そうですか。わたしは せんせいです。', bn: 'তাই নাকি। আমি শিক্ষক।', en: 'I see. I am a teacher.' },
      { speaker: 'ラヒム', ja: 'そうですか。', bn: 'আচ্ছা, তাই।', en: 'I see.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'わたし（　）ラヒムです。', ['は', 'を', 'か', 'に'], 0, 'বিষয় চিহ্নিত করতে は।', 'The topic particle は.'),
    mcq(U, 2, 'grammar', 'grammar', 'Choose the polite negative: わたしは がくせい（　）。', ['じゃ ありません', 'です', 'ですか', 'さん'], 0, 'না-বাচক: じゃ ありません।', 'Negative: じゃ ありません.'),
    mcq(U, 3, 'grammar', 'grammar', 'Make it a question: たなかさんは せんせいです（　）。', ['か', 'は', 'の', 'も'], 0, 'প্রশ্ন করতে শেষে か।', 'Add か to make a question.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is かんごし?', ['nurse', 'teacher', 'student', 'company employee'], 0, 'かんごし = নার্স।', 'かんごし means nurse.'),
    mcq(U, 5, 'vocabulary', 'expression', 'You meet someone for the first time. What do you say first?', ['はじめまして', 'おやすみなさい', 'さようなら', 'すみません'], 0, 'প্রথম সাক্ষাতে はじめまして।', 'At a first meeting: はじめまして.'),
    mcq(U, 6, 'grammar', 'expression', '「がくせいですか。」 You are not a student. Choose the correct answer.', ['いいえ、がくせいじゃ ありません。', 'はい、がくせいじゃ ありません。', 'いいえ、そうです。', 'はい、ちがいます。'], 0, 'না হলে いいえ + না-বাচক বাক্য।', 'いいえ goes with a negative answer.'),
    mcq(U, 7, 'grammar', 'grammar', 'Which sentence is wrong?', ['わたしは ラヒムさんです。', 'わたしは ラヒムです。', 'たなかさんは せんせいです。', 'わたしは かいしゃいんです。'], 0, 'নিজের নামের সঙ্গে さん লাগে না।', 'Never use さん with your own name.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「わたしは バングラデシュじんです。かんごしです。」 What is this person\'s job?', ['nurse', 'teacher', 'student', 'company employee'], 0, 'かんごし = নার্স।', 'かんごし is nurse.'),
  ],
};
