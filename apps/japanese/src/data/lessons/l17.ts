import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l17';
// Plan lesson 17: my daily routine (ます verbs, time + に).
export const l17: Lesson = {
  id: U, unit: 17,
  objectives: ['Use polite ます verbs for daily actions', 'Say the time with ～じ and ～ふん', 'Say when you do things with time + に'],
  vocabulary: [
    vocab(U, 1, 'おきます', 'おきます', 'okimasu', 'ঘুম থেকে উঠি', 'get up', 'Daily routine', ['まいあさ 6じに おきます。', 'প্রতিদিন সকাল ৬টায় উঠি।', 'I get up at 6 every morning.']),
    vocab(U, 2, 'ねます', 'ねます', 'nemasu', 'ঘুমাই', 'go to bed, sleep', 'Daily routine', ['11じに ねます。', '১১টায় ঘুমাই।', 'I go to bed at 11.']),
    vocab(U, 3, 'たべます', 'たべます', 'tabemasu', 'খাই', 'eat', 'Daily routine', ['7じに あさごはんを たべます。', '৭টায় নাস্তা খাই।', 'I eat breakfast at 7.']),
    vocab(U, 4, 'のみます', 'のみます', 'nomimasu', 'পান করি', 'drink', 'Daily routine', ['あさ おちゃを のみます。', 'সকালে চা পান করি।', 'I drink tea in the morning.']),
    vocab(U, 5, 'はたらきます', 'はたらきます', 'hatarakimasu', 'কাজ করি', 'work', 'Daily routine', ['9じから はたらきます。', '৯টা থেকে কাজ করি।', 'I work from 9.']),
    vocab(U, 6, 'べんきょうします', 'べんきょうします', 'benkyō shimasu', 'পড়াশোনা করি', 'study', 'Daily routine', ['よる にほんごを べんきょうします。', 'রাতে জাপানি পড়ি।', 'I study Japanese at night.']),
    vocab(U, 7, 'まいあさ', 'まいあさ', 'maiasa', 'প্রতিদিন সকালে', 'every morning', 'Time', ['まいあさ シャワーを あびます。', 'প্রতিদিন সকালে গোসল করি।', 'I shower every morning.']),
    vocab(U, 8, 'まいにち', 'まいにち', 'mainichi', 'প্রতিদিন', 'every day', 'Time', ['まいにち はたらきます。', 'প্রতিদিন কাজ করি।', 'I work every day.']),
    vocab(U, 9, '～じ', 'じ', '-ji', '...টা (ঘণ্টা)', '... o\'clock', 'Time', ['いま 3じです。', 'এখন ৩টা।', 'It is 3 o\'clock now.']),
    vocab(U, 10, '～はん', 'はん', '-han', 'সাড়ে (আধা ঘণ্টা)', 'half past', 'Time', ['7じはんに おきます。', 'সাড়ে ৭টায় উঠি।', 'I get up at half past 7.']),
    vocab(U, 11, 'なんじ', 'なんじ', 'nanji', 'কয়টা বাজে', 'what time', 'Questions', ['いま なんじですか。', 'এখন কয়টা বাজে?', 'What time is it now?']),
    vocab(U, 12, 'あさごはん', 'あさごはん', 'asagohan', 'সকালের নাস্তা', 'breakfast', 'Food', ['あさごはんを たべます。', 'নাস্তা খাই।', 'I eat breakfast.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Polite verbs: ～ます / ～ません', form: 'V-ます (do) / V-ません (do not)',
      bn: 'ভদ্র ভাষায় ক্রিয়া ます দিয়ে শেষ হয়: たべます (খাই / খাবো)। না-বাচক: たべません। একই রূপ বর্তমান অভ্যাস ও ভবিষ্যৎ দুটোই বোঝায়। কর্মের পরে を: ごはんを たべます।',
      en: 'Polite verbs end in ます: たべます (eat / will eat). Negative: たべません. The same form covers habits and the future. The object takes を.',
      whenToUse: 'Describing your day, your work schedule.',
      examples: [
        { ja: 'まいにち にほんごを べんきょうします。', bn: 'প্রতিদিন জাপানি পড়ি।', en: 'I study Japanese every day.', kind: 'positive' },
        { ja: 'あさごはんを たべません。', bn: 'সকালের নাস্তা খাই না।', en: 'I do not eat breakfast.', kind: 'negative' },
        { ja: 'コーヒーを のみますか。', bn: 'কফি পান করেন?', en: 'Do you drink coffee?', kind: 'question' },
      ],
      commonMistakes: ['Using the past ました for habits: habits use ます.', 'Forgetting を after the object.'],
    }),
    grammar(U, 2, {
      name: 'Time + に', form: '～じ に V-ます',
      bn: 'নির্দিষ্ট সময়ের পরে に বসে: 6じに おきます। কিন্তু まいにち, まいあさ, いま, あした জাতীয় শব্দের পরে に বসে না। ～から ～まで = ...থেকে ...পর্যন্ত।',
      en: 'A clock time takes に: 6じに おきます. Words like まいにち, まいあさ, いま, あした take no に. ～から ～まで = from ... to ....',
      whenToUse: 'Schedules, appointments, shift times.',
      examples: [
        { ja: '9じから 5じまで はたらきます。', bn: '৯টা থেকে ৫টা পর্যন্ত কাজ করি।', en: 'I work from 9 to 5.', kind: 'positive' },
        { ja: '12じに ねません。', bn: '১২টায় ঘুমাই না।', en: 'I do not go to bed at 12.', kind: 'negative' },
        { ja: 'なんじに おきますか。', bn: 'কয়টায় ওঠেন?', en: 'What time do you get up?', kind: 'question' },
      ],
      commonMistakes: ['Saying まいにちに: no に after まいにち.', 'Reading 4じ as よんじ: it is よじ. 7じ is しちじ, 9じ is くじ.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'My morning', lines: [
      { speaker: 'たなか', ja: 'まいあさ なんじに おきますか。', bn: 'প্রতিদিন সকালে কয়টায় ওঠেন?', en: 'What time do you get up every morning?' },
      { speaker: 'ラヒム', ja: '6じに おきます。', bn: '৬টায় উঠি।', en: 'At 6.' },
      { speaker: 'たなか', ja: 'あさごはんを たべますか。', bn: 'নাস্তা খান?', en: 'Do you eat breakfast?' },
      { speaker: 'ラヒム', ja: 'はい、7じに たべます。', bn: 'জি, ৭টায় খাই।', en: 'Yes, I eat at 7.' },
    ] },
    { id: 'd2', title: 'Work hours', lines: [
      { speaker: 'たなか', ja: 'なんじから はたらきますか。', bn: 'কয়টা থেকে কাজ করেন?', en: 'From what time do you work?' },
      { speaker: 'ラヒム', ja: '8じはんから 5じまでです。', bn: 'সাড়ে ৮টা থেকে ৫টা পর্যন্ত।', en: 'From 8:30 to 5.' },
      { speaker: 'たなか', ja: 'よるは なにを しますか。', bn: 'রাতে কী করেন?', en: 'What do you do in the evening?' },
      { speaker: 'ラヒム', ja: 'にほんごを べんきょうします。', bn: 'জাপানি পড়ি।', en: 'I study Japanese.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', '6じ（　）おきます。', ['に', 'を', 'が', 'は'], 0, 'সময়ের পরে に।', 'A clock time takes に.'),
    mcq(U, 2, 'grammar', 'grammar', 'Choose the negative of たべます.', ['たべません', 'たべました', 'たべます か', 'たべない です'], 0, 'না-বাচক: ～ません।', 'Negative: ～ません.'),
    mcq(U, 3, 'grammar', 'grammar', 'Which is correct?', ['まいにち はたらきます。', 'まいにちに はたらきます。', 'まいにちを はたらきます。', 'まいにちが はたらきます。'], 0, 'まいにち-এর পরে に লাগে না।', 'No に after まいにち.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is ねます?', ['go to bed', 'get up', 'drink', 'work'], 0, 'ねます = ঘুমাই।', 'ねます means go to bed.'),
    mcq(U, 5, 'vocabulary', 'numbers', 'How do you read 4じ?', ['よじ', 'よんじ', 'しじ', 'よっじ'], 0, '৪টা = よじ।', '4 o\'clock is よじ.'),
    mcq(U, 6, 'vocabulary', 'vocabulary', 'What does 7じはん mean?', ['7:30', '7:15', '6:30', '17:00'], 0, 'はん = সাড়ে।', 'はん means half past.'),
    mcq(U, 7, 'grammar', 'grammar', '9じ（　）5じまで はたらきます。', ['から', 'に', 'を', 'で'], 0, '...থেকে = から।', 'From = から.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「わたしは まいばん 11じに ねます。」 When does the person go to bed?', ['11 every night', '11 every morning', '1 every night', '7 every night'], 0, '11じに ねます = ১১টায় ঘুমায়।', '11じに ねます = goes to bed at 11.'),
  ],
};
