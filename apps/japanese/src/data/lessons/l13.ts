import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l13';
// Plan lesson 13: this, that and whose (これ・それ・あれ, の).
export const l13: Lesson = {
  id: U, unit: 13,
  objectives: ['Ask what something is with なんですか', 'Point with これ, それ and あれ', 'Show who owns something with の'],
  vocabulary: [
    vocab(U, 1, 'これ', 'これ', 'kore', 'এটা (আমার কাছে)', 'this (near me)', 'Pointing', ['これは ほんです。', 'এটা বই।', 'This is a book.']),
    vocab(U, 2, 'それ', 'それ', 'sore', 'ওটা (আপনার কাছে)', 'that (near you)', 'Pointing', ['それは なんですか。', 'ওটা কী?', 'What is that?']),
    vocab(U, 3, 'あれ', 'あれ', 'are', 'ওই যে ওটা (দূরে)', 'that over there', 'Pointing', ['あれは がっこうです。', 'ওটা স্কুল।', 'That over there is a school.']),
    vocab(U, 4, 'なん', 'なん', 'nan', 'কী', 'what', 'Questions', ['これは なんですか。', 'এটা কী?', 'What is this?']),
    vocab(U, 5, 'だれ', 'だれ', 'dare', 'কে', 'who', 'Questions', ['あの ひとは だれですか。', 'ওই লোকটি কে?', 'Who is that person?']),
    vocab(U, 6, 'ほん', 'ほん', 'hon', 'বই', 'book', 'Things', ['これは にほんごの ほんです。', 'এটা জাপানি ভাষার বই।', 'This is a Japanese book.']),
    vocab(U, 7, 'かばん', 'かばん', 'kaban', 'ব্যাগ', 'bag', 'Things', ['それは わたしの かばんです。', 'ওটা আমার ব্যাগ।', 'That is my bag.']),
    vocab(U, 8, 'かさ', 'かさ', 'kasa', 'ছাতা', 'umbrella', 'Things', ['この かさは だれのですか。', 'এই ছাতাটা কার?', 'Whose umbrella is this?']),
    vocab(U, 9, 'けいたい', 'けいたい', 'keitai', 'মোবাইল ফোন', 'mobile phone', 'Things', ['これは わたしの けいたいです。', 'এটা আমার মোবাইল।', 'This is my mobile phone.']),
    vocab(U, 10, 'かぎ', 'かぎ', 'kagi', 'চাবি', 'key', 'Things', ['それは へやの かぎです。', 'ওটা ঘরের চাবি।', 'That is the room key.']),
    vocab(U, 11, 'とけい', 'とけい', 'tokei', 'ঘড়ি', 'watch, clock', 'Things', ['あれは とけいです。', 'ওটা ঘড়ি।', 'That over there is a clock.']),
    vocab(U, 12, 'この', 'この', 'kono', 'এই (+বিশেষ্য)', 'this (+ noun)', 'Pointing', ['この ほんは わたしのです。', 'এই বইটা আমার।', 'This book is mine.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'これ・それ・あれ and この・その・あの', form: 'これは N です / この N は ～です',
      bn: 'これ = বক্তার কাছের জিনিস, それ = শ্রোতার কাছের, あれ = দুজন থেকেই দূরের। বিশেষ্যের আগে বসাতে হলে この・その・あの ব্যবহার করুন (この ほん = এই বই)।',
      en: 'これ is near the speaker, それ near the listener, あれ far from both. Before a noun use この, その, あの (この ほん = this book).',
      whenToUse: 'Shopping, asking about objects, at work.',
      examples: [
        { ja: 'これは かばんです。', bn: 'এটা ব্যাগ।', en: 'This is a bag.', kind: 'positive' },
        { ja: 'それは かさじゃ ありません。', bn: 'ওটা ছাতা নয়।', en: 'That is not an umbrella.', kind: 'negative' },
        { ja: 'あれは なんですか。', bn: 'ওই যে ওটা কী?', en: 'What is that over there?', kind: 'question' },
      ],
      commonMistakes: ['Saying これ ほん: before a noun it must be この ほん.', 'Using これ for something near the listener: that is それ.'],
    }),
    grammar(U, 2, {
      name: 'N の N (possession)', form: 'N1 の N2 / N の (= N\'s one)',
      bn: 'の দিয়ে মালিকানা বা সম্পর্ক বোঝায়: わたしの かばん = আমার ব্যাগ। কার জিনিস জিজ্ঞেস করতে だれの ですか। の-এর পরের বিশেষ্য বোঝা গেলে বাদ দেওয়া যায়: わたしのです = আমারটা।',
      en: 'の links nouns: わたしの かばん = my bag. Ask "whose?" with だれのですか. If the noun is clear it can be dropped: わたしのです = it is mine.',
      whenToUse: 'Saying who owns something, describing things (にほんごの ほん = a Japanese-language book).',
      examples: [
        { ja: 'これは わたしの かぎです。', bn: 'এটা আমার চাবি।', en: 'This is my key.', kind: 'positive' },
        { ja: 'それは たなかさんのじゃ ありません。', bn: 'ওটা তানাকা সাহেবের নয়।', en: 'That is not Mr Tanaka\'s.', kind: 'negative' },
        { ja: 'この けいたいは だれのですか。', bn: 'এই মোবাইলটা কার?', en: 'Whose mobile is this?', kind: 'question' },
      ],
      commonMistakes: ['Reversing the order: かばんの わたし means "the me of the bag"; the owner comes first.', 'Forgetting の: わたし かばん is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'What is this?', lines: [
      { speaker: 'ラヒム', ja: 'すみません、これは なんですか。', bn: 'মাফ করবেন, এটা কী?', en: 'Excuse me, what is this?' },
      { speaker: 'たなか', ja: 'それは とけいです。', bn: 'ওটা ঘড়ি।', en: 'That is a clock.' },
      { speaker: 'ラヒム', ja: 'あれは なんですか。', bn: 'আর ওই যে ওটা কী?', en: 'What is that over there?' },
      { speaker: 'たなか', ja: 'あれは かさです。', bn: 'ওটা ছাতা।', en: 'That is an umbrella.' },
    ] },
    { id: 'd2', title: 'Whose is it?', lines: [
      { speaker: 'たなか', ja: 'この かぎは だれのですか。', bn: 'এই চাবিটা কার?', en: 'Whose key is this?' },
      { speaker: 'ラヒム', ja: 'わたしのです。', bn: 'আমার।', en: 'It is mine.' },
      { speaker: 'たなか', ja: 'はい、どうぞ。', bn: 'এই নিন।', en: 'Here you are.' },
      { speaker: 'ラヒム', ja: 'ありがとうございます。', bn: 'ধন্যবাদ।', en: 'Thank you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'The bag is in your hand. （　）は かばんです。', ['これ', 'あれ', 'この', 'だれ'], 0, 'নিজের কাছের জিনিস: これ।', 'Near the speaker: これ.'),
    mcq(U, 2, 'grammar', 'grammar', '（　）ほんは わたしのです。', ['この', 'これ', 'なん', 'だれ'], 0, 'বিশেষ্যের আগে この।', 'Before a noun: この.'),
    mcq(U, 3, 'grammar', 'grammar', 'わたし（　）かさです。', ['の', 'は', 'か', 'を'], 0, 'মালিকানা: の।', 'Possession: の.'),
    mcq(U, 4, 'grammar', 'expression', 'You want to know whose umbrella it is. Choose the question.', ['この かさは だれのですか。', 'この かさは なんですか。', 'この かさは どこですか。', 'この かさは いくつですか。'], 0, 'কার? = だれの।', 'Whose? = だれの.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What is かぎ?', ['key', 'bag', 'clock', 'book'], 0, 'かぎ = চাবি।', 'かぎ means key.'),
    mcq(U, 6, 'vocabulary', 'vocabulary', 'What is けいたい?', ['mobile phone', 'umbrella', 'watch', 'room'], 0, 'けいたい = মোবাইল ফোন।', 'けいたい is a mobile phone.'),
    mcq(U, 7, 'grammar', 'grammar', 'A building far from you and your friend: （　）は がっこうです。', ['あれ', 'これ', 'それ', 'この'], 0, 'দুজনের থেকে দূরে: あれ।', 'Far from both: あれ.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「それは たなかさんの かばんです。」 Whose bag is it?', ['Mr Tanaka\'s', 'mine', 'the teacher\'s', 'nobody\'s'], 0, 'たなかさんの = তানাকা সাহেবের।', 'たなかさんの means Mr Tanaka\'s.'),
  ],
};
