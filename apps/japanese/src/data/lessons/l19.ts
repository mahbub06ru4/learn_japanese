import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l19';
// Plan lesson 19: my room and home (あります / います).
export const l19: Lesson = {
  id: U, unit: 19,
  objectives: ['Say what there is with あります', 'Say who or what animal is there with います', 'Count rooms and things with ～つ'],
  vocabulary: [
    vocab(U, 1, 'へや', 'へや', 'heya', 'ঘর, কক্ষ', 'room', 'Home', ['へやが よっつ あります。', 'চারটি ঘর আছে।', 'There are four rooms.']),
    vocab(U, 2, 'だいどころ', 'だいどころ', 'daidokoro', 'রান্নাঘর', 'kitchen', 'Home', ['だいどころが あります。', 'রান্নাঘর আছে।', 'There is a kitchen.']),
    vocab(U, 3, 'トイレ', 'トイレ', 'toire', 'টয়লেট', 'toilet', 'Home', ['トイレは どこですか。', 'টয়লেট কোথায়?', 'Where is the toilet?']),
    vocab(U, 4, 'おふろ', 'おふろ', 'ofuro', 'গোসলখানা', 'bath', 'Home', ['おふろが ありません。', 'গোসলখানা নেই।', 'There is no bath.']),
    vocab(U, 5, 'まど', 'まど', 'mado', 'জানালা', 'window', 'Home', ['まどが ふたつ あります。', 'দুটি জানালা আছে।', 'There are two windows.']),
    vocab(U, 6, 'ベッド', 'ベッド', 'beddo', 'খাট, বিছানা', 'bed', 'Home', ['ベッドが あります。', 'খাট আছে।', 'There is a bed.']),
    vocab(U, 7, 'れいぞうこ', 'れいぞうこ', 'reizōko', 'ফ্রিজ', 'refrigerator', 'Home', ['れいぞうこに ぎゅうにゅうが あります。', 'ফ্রিজে দুধ আছে।', 'There is milk in the fridge.']),
    vocab(U, 8, 'ねこ', 'ねこ', 'neko', 'বিড়াল', 'cat', 'Animals', ['ねこが います。', 'একটা বিড়াল আছে।', 'There is a cat.']),
    vocab(U, 9, 'いぬ', 'いぬ', 'inu', 'কুকুর', 'dog', 'Animals', ['いぬが いません。', 'কুকুর নেই।', 'There is no dog.']),
    vocab(U, 10, 'ルームメイト', 'ルームメイト', 'rūmumeito', 'রুমমেট', 'roommate', 'People', ['ルームメイトが ふたり います。', 'দুইজন রুমমেট আছে।', 'I have two roommates.']),
    vocab(U, 11, 'りょう', 'りょう', 'ryō', 'ডরমিটরি, হোস্টেল', 'dormitory', 'Home', ['かいしゃの りょうに すんでいます。', 'কোম্পানির ডরমিটরিতে থাকি।', 'I live in the company dormitory.']),
    vocab(U, 12, 'アパート', 'アパート', 'apāto', 'অ্যাপার্টমেন্ট', 'apartment', 'Home', ['アパートは えきの ちかくです。', 'অ্যাপার্টমেন্ট স্টেশনের কাছে।', 'The apartment is near the station.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'あります (things) / います (people, animals)', form: 'N が あります / います',
      bn: 'জড় বস্তু থাকলে あります, মানুষ বা প্রাণী থাকলে います। নেই: ありません / いません। প্রথমবার উল্লেখ করা জিনিসের পরে が।',
      en: 'Use あります for things and います for people and animals. Negative: ありません / いません. A newly mentioned thing takes が.',
      whenToUse: 'Describing your room or dormitory, saying who is there.',
      examples: [
        { ja: 'へやに テレビが あります。', bn: 'ঘরে টিভি আছে।', en: 'There is a TV in the room.', kind: 'positive' },
        { ja: 'りょうに ねこは いません。', bn: 'ডরমিটরিতে বিড়াল নেই।', en: 'There are no cats in the dormitory.', kind: 'negative' },
        { ja: 'れいぞうこが ありますか。', bn: 'ফ্রিজ আছে কি?', en: 'Is there a fridge?', kind: 'question' },
      ],
      commonMistakes: ['Using あります for a person: ひとが います, not あります.', 'Using います for a plant or a car: they take あります.'],
    }),
    grammar(U, 2, {
      name: 'Counting: ～つ and ～にん', form: 'N が number あります / います',
      bn: 'জিনিস গোনা: ひとつ, ふたつ, みっつ, よっつ, いつつ। মানুষ গোনা: ひとり, ふたり, さんにん, よにん। সংখ্যাটি ক্রিয়ার ঠিক আগে বসে।',
      en: 'Count things with ひとつ, ふたつ, みっつ, よっつ, いつつ; people with ひとり, ふたり, さんにん, よにん. The number goes just before the verb.',
      whenToUse: 'Saying how many rooms, beds or roommates.',
      examples: [
        { ja: 'ベッドが みっつ あります。', bn: 'তিনটি খাট আছে।', en: 'There are three beds.', kind: 'positive' },
        { ja: 'ルームメイトは ひとりも いません。', bn: 'একজনও রুমমেট নেই।', en: 'I have no roommates at all.', kind: 'negative' },
        { ja: 'へやが いくつ ありますか。', bn: 'কয়টি ঘর আছে?', en: 'How many rooms are there?', kind: 'question' },
      ],
      commonMistakes: ['Saying いちにん for one person: it is ひとり. Two people is ふたり.', 'Four people is よにん, not よんにん.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'The dormitory', lines: [
      { speaker: 'たなか', ja: 'りょうに なにが ありますか。', bn: 'ডরমিটরিতে কী কী আছে?', en: 'What is there in the dormitory?' },
      { speaker: 'ラヒム', ja: 'ベッドと れいぞうこが あります。', bn: 'খাট আর ফ্রিজ আছে।', en: 'There is a bed and a fridge.' },
      { speaker: 'たなか', ja: 'おふろも ありますか。', bn: 'গোসলখানাও আছে?', en: 'Is there a bath too?' },
      { speaker: 'ラヒム', ja: 'いいえ、シャワーだけです。', bn: 'না, শুধু শাওয়ার।', en: 'No, only a shower.' },
    ] },
    { id: 'd2', title: 'Roommates', lines: [
      { speaker: 'たなか', ja: 'ルームメイトが いますか。', bn: 'রুমমেট আছে?', en: 'Do you have roommates?' },
      { speaker: 'ラヒム', ja: 'はい、ふたり います。', bn: 'জি, দুইজন আছে।', en: 'Yes, two.' },
      { speaker: 'たなか', ja: 'どこの ひとですか。', bn: 'কোন দেশের মানুষ?', en: 'Where are they from?' },
      { speaker: 'ラヒム', ja: 'ネパールと ベトナムの ひとです。', bn: 'নেপাল আর ভিয়েতনামের।', en: 'From Nepal and Vietnam.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'へやに ねこが （　）。', ['います', 'あります', 'です', 'します'], 0, 'প্রাণী = います।', 'Animals take います.'),
    mcq(U, 2, 'grammar', 'grammar', 'つくえが （　）。', ['あります', 'います', 'いきます', 'みます'], 0, 'জিনিস = あります।', 'Things take あります.'),
    mcq(U, 3, 'vocabulary', 'numbers', 'How do you say "two people"?', ['ふたり', 'ににん', 'ふたつ', 'にり'], 0, 'দুইজন = ふたり।', 'Two people is ふたり.'),
    mcq(U, 4, 'vocabulary', 'numbers', 'Which means "four (things)"?', ['よっつ', 'みっつ', 'いつつ', 'よにん'], 0, 'চারটি = よっつ।', 'Four things is よっつ.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What is だいどころ?', ['kitchen', 'bathroom', 'bedroom', 'window'], 0, 'だいどころ = রান্নাঘর।', 'だいどころ is the kitchen.'),
    mcq(U, 6, 'grammar', 'grammar', 'Negative of います:', ['いません', 'ありません', 'いないです か', 'いませんでした か'], 0, 'না-বাচক: いません।', 'いません.'),
    mcq(U, 7, 'vocabulary', 'vocabulary', 'What is りょう?', ['dormitory', 'station', 'company', 'hospital'], 0, 'りょう = ডরমিটরি।', 'りょう is a dormitory.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「わたしの へやに まどが ひとつ あります。いぬが いっぴき います。」 What is in the room?', ['one window and a dog', 'two windows and a cat', 'one window and a cat', 'no window and a dog'], 0, 'まど ひとつ, いぬ = একটি জানালা ও কুকুর।', 'One window and a dog.'),
  ],
};
