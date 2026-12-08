import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l10';
// Plan lesson 10: greetings and classroom Japanese (theme order after IRODORI Starter "Starting to Speak Japanese"; text is ours).
export const l10: Lesson = {
  id: U, unit: 10,
  objectives: ['Greet people at the right time of day', 'Say thank you, sorry and excuse me', 'Use classroom phrases: once more, slowly, I understand'],
  vocabulary: [
    vocab(U, 1, 'おはようございます', 'おはようございます', 'ohayō gozaimasu', 'সুপ্রভাত', 'good morning (polite)', 'Greetings', ['せんせい、おはようございます。', 'শিক্ষক, সুপ্রভাত।', 'Good morning, teacher.']),
    vocab(U, 2, 'こんにちは', 'こんにちは', "konnichiwa", 'হ্যালো / শুভ দিন', 'hello, good afternoon', 'Greetings', ['こんにちは。いい てんきですね。', 'হ্যালো। আজ আবহাওয়া ভালো, তাই না?', 'Hello. Nice weather, isn\'t it?']),
    vocab(U, 3, 'こんばんは', 'こんばんは', 'konbanwa', 'শুভ সন্ধ্যা', 'good evening', 'Greetings', ['こんばんは。おかえりなさい。', 'শুভ সন্ধ্যা। ফিরে এসেছেন, স্বাগতম।', 'Good evening. Welcome back.']),
    vocab(U, 4, 'さようなら', 'さようなら', 'sayōnara', 'বিদায়', 'goodbye', 'Greetings', ['みなさん、さようなら。', 'সবাইকে বিদায়।', 'Goodbye, everyone.']),
    vocab(U, 5, 'おやすみなさい', 'おやすみなさい', 'oyasuminasai', 'শুভ রাত্রি', 'good night', 'Greetings', ['じゃあ、おやすみなさい。', 'আচ্ছা, শুভ রাত্রি।', 'Well then, good night.']),
    vocab(U, 6, 'ありがとうございます', 'ありがとうございます', 'arigatō gozaimasu', 'ধন্যবাদ (ভদ্র)', 'thank you (polite)', 'Expressions', ['てつだって くれて、ありがとうございます。', 'সাহায্য করার জন্য ধন্যবাদ।', 'Thank you for helping me.']),
    vocab(U, 7, 'すみません', 'すみません', 'sumimasen', 'মাফ করবেন / দুঃখিত', 'excuse me; sorry', 'Expressions', ['すみません、トイレは どこですか。', 'মাফ করবেন, টয়লেট কোথায়?', 'Excuse me, where is the toilet?']),
    vocab(U, 8, 'しつれいします', 'しつれいします', 'shitsurei shimasu', 'অনুমতি নিয়ে ঢুকছি / বিদায় নিচ্ছি (ভদ্র)', 'excuse me (entering or leaving a room)', 'Expressions', ['しつれいします。はいっても いいですか。', 'মাফ করবেন। ভেতরে আসতে পারি?', 'Excuse me. May I come in?']),
    vocab(U, 9, 'はい', 'はい', 'hai', 'হ্যাঁ / জি', 'yes', 'Answers', ['はい、わかりました。', 'জি, বুঝেছি।', 'Yes, I understand.']),
    vocab(U, 10, 'いいえ', 'いいえ', 'iie', 'না', 'no', 'Answers', ['いいえ、わかりません。', 'না, বুঝিনি।', 'No, I do not understand.']),
    vocab(U, 11, 'わかりました', 'わかりました', 'wakarimashita', 'বুঝেছি', 'I understand; understood', 'Classroom', ['はい、わかりました。', 'জি, বুঝেছি।', 'Yes, I understand.']),
    vocab(U, 12, 'もう いちど', 'もう いちど', 'mō ichido', 'আরেকবার', 'once more', 'Classroom', ['もう いちど おねがいします。', 'আরেকবার বলুন, প্লিজ।', 'Once more, please.']),
    vocab(U, 13, 'ゆっくり', 'ゆっくり', 'yukkuri', 'ধীরে', 'slowly', 'Classroom', ['ゆっくり おねがいします。', 'ধীরে বলুন, প্লিজ।', 'Slowly, please.']),
    vocab(U, 14, 'おねがいします', 'おねがいします', 'onegai shimasu', 'অনুগ্রহ করে / প্লিজ', 'please (asking for something)', 'Expressions', ['もう いちど おねがいします。', 'আরেকবার, প্লিজ।', 'Once more, please.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Greetings by time of day', form: 'おはようございます / こんにちは / こんばんは',
      bn: 'সকালে おはようございます, দুপুর থেকে বিকেলে こんにちは, সন্ধ্যা ও রাতে こんばんは। শিক্ষক বা বড়দের সঙ্গে おはよう না বলে পুরো おはようございます বলুন।',
      en: 'Use おはようございます in the morning, こんにちは during the day and こんばんは in the evening. With teachers, supervisors and older people use the full polite おはようございます, not the short おはよう.',
      whenToUse: 'Every time you meet someone; at work, greeting first is expected.',
      examples: [
        { ja: 'せんせい、おはようございます。', bn: 'শিক্ষক, সুপ্রভাত।', en: 'Good morning, teacher.', kind: 'positive' },
        { ja: 'こんばんは。', bn: 'শুভ সন্ধ্যা।', en: 'Good evening.', kind: 'positive' },
        { ja: 'おげんきですか。', bn: 'আপনি কেমন আছেন?', en: 'How are you?', kind: 'question' },
      ],
      commonMistakes: ['Saying こんにちは in the morning: use おはようございます.', 'Using the casual おはよう with a teacher or supervisor.', 'Saying さようなら to colleagues every day: at work people say おつかれさまです or しつれいします.'],
    }),
    grammar(U, 2, {
      name: 'すみません: excuse me and sorry', form: 'すみません、～',
      bn: 'すみません দুইভাবে ব্যবহার হয়: কারো দৃষ্টি আকর্ষণে ("মাফ করবেন...") এবং ছোট ভুলে দুঃখ প্রকাশে ("দুঃখিত")। ধন্যবাদ বলতেও কখনো ব্যবহার হয়।',
      en: 'すみません is used to get attention ("excuse me...") and to apologise for small things ("sorry"). It can also mean thanks when someone has gone to trouble for you.',
      whenToUse: 'Calling a shop assistant, asking a stranger, bumping into someone.',
      examples: [
        { ja: 'すみません、もう いちど おねがいします。', bn: 'মাফ করবেন, আরেকবার বলুন প্লিজ।', en: 'Excuse me, once more please.', kind: 'positive' },
        { ja: 'すみません。わかりません。', bn: 'দুঃখিত, বুঝতে পারছি না।', en: 'Sorry, I do not understand.', kind: 'negative' },
        { ja: 'すみません、えきは どこですか。', bn: 'মাফ করবেন, স্টেশন কোথায়?', en: 'Excuse me, where is the station?', kind: 'question' },
      ],
      commonMistakes: ['Thinking すみません only means "sorry": it is also the normal way to call someone.', 'Using ごめんね (casual sorry) with a supervisor; use すみません or もうしわけありません.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'In the classroom', lines: [
      { speaker: 'せんせい', ja: 'みなさん、おはようございます。', bn: 'সবাইকে সুপ্রভাত।', en: 'Good morning, everyone.' },
      { speaker: 'ラヒム', ja: 'おはようございます。', bn: 'সুপ্রভাত।', en: 'Good morning.' },
      { speaker: 'せんせい', ja: 'わかりましたか。', bn: 'বুঝেছেন?', en: 'Did you understand?' },
      { speaker: 'ラヒム', ja: 'すみません、もう いちど おねがいします。', bn: 'মাফ করবেন, আরেকবার বলুন প্লিজ।', en: 'Sorry, once more please.' },
    ] },
    { id: 'd2', title: 'Leaving the office', lines: [
      { speaker: 'ラヒム', ja: 'しつれいします。', bn: 'আমি আসছি (বিদায়)।', en: 'Excuse me (I am leaving).' },
      { speaker: 'たなか', ja: 'おつかれさまでした。', bn: 'আজকের পরিশ্রমের জন্য ধন্যবাদ।', en: 'Thank you for your hard work.' },
      { speaker: 'ラヒム', ja: 'ありがとうございます。', bn: 'ধন্যবাদ।', en: 'Thank you.' },
      { speaker: 'たなか', ja: 'じゃあ、また あした。', bn: 'আচ্ছা, কাল দেখা হবে।', en: 'See you tomorrow.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'expression', 'It is 8 in the morning. You meet your teacher. What do you say?', ['おはようございます', 'こんばんは', 'おやすみなさい', 'さようなら'], 0, 'সকালে おはようございます বলা হয়।', 'In the morning you say おはようございます.'),
    mcq(U, 2, 'vocabulary', 'expression', 'It is 7 in the evening. You meet a neighbour. What do you say?', ['こんばんは', 'おはようございます', 'いただきます', 'しつれいします'], 0, 'সন্ধ্যায় こんばんは।', 'In the evening: こんばんは.'),
    mcq(U, 3, 'vocabulary', 'expression', 'Someone helps you. What do you say?', ['ありがとうございます', 'すみません、わかりません', 'おやすみなさい', 'もう いちど'], 0, 'সাহায্য পেলে ধন্যবাদ: ありがとうございます।', 'To thank someone: ありがとうございます.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What does ゆっくり mean?', ['slowly', 'once more', 'yes', 'good night'], 0, 'ゆっくり = ধীরে।', 'ゆっくり means slowly.'),
    mcq(U, 5, 'vocabulary', 'expression', 'You did not hear the teacher. What do you say?', ['もう いちど おねがいします', 'わかりました', 'こんにちは', 'さようなら'], 0, 'আবার শুনতে চাইলে: もう いちど おねがいします।', 'To ask to hear it again: もう いちど おねがいします.'),
    mcq(U, 6, 'vocabulary', 'expression', 'You want to call a shop assistant. What do you say first?', ['すみません', 'おやすみなさい', 'はい', 'いいえ'], 0, 'কারো দৃষ্টি আকর্ষণে すみません।', 'To get attention: すみません.'),
    mcq(U, 7, 'reading', 'reading', 'Read: 「はい、わかりました。」 What does the speaker mean?', ['Yes, I understand.', 'No, I do not understand.', 'Once more, please.', 'Good night.'], 0, 'はい = হ্যাঁ, わかりました = বুঝেছি।', 'はい is yes; わかりました is "I understand".'),
    mcq(U, 8, 'vocabulary', 'expression', 'You are entering your supervisor\'s room. What do you say?', ['しつれいします', 'おやすみなさい', 'こんばんは', 'ゆっくり'], 0, 'কারো কক্ষে ঢোকার সময় しつれいします।', 'When entering a room: しつれいします.'),
  ],
};
