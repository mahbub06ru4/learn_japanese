import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l21';
// Plan lesson 21: going places (へ / に, transport で).
export const l21: Lesson = {
  id: U, unit: 21,
  objectives: ['Say where you go with へ / に いきます', 'Say how you travel with transport + で', 'Use いきます, きます, かえります'],
  vocabulary: [
    vocab(U, 1, 'いきます', 'いきます', 'ikimasu', 'যাই', 'go', 'Movement', ['かいしゃへ いきます。', 'অফিসে যাই।', 'I go to the company.']),
    vocab(U, 2, 'きます', 'きます', 'kimasu', 'আসি', 'come', 'Movement', ['にほんへ きました。', 'জাপানে এসেছি।', 'I came to Japan.']),
    vocab(U, 3, 'かえります', 'かえります', 'kaerimasu', 'ফিরে যাই', 'go home, return', 'Movement', ['6じに うちへ かえります。', '৬টায় বাসায় ফিরি।', 'I go home at 6.']),
    vocab(U, 4, 'でんしゃ', 'でんしゃ', 'densha', 'ট্রেন', 'train', 'Transport', ['でんしゃで いきます。', 'ট্রেনে যাই।', 'I go by train.']),
    vocab(U, 5, 'バス', 'バス', 'basu', 'বাস', 'bus', 'Transport', ['バスで かいしゃへ いきます。', 'বাসে অফিসে যাই।', 'I go to work by bus.']),
    vocab(U, 6, 'じてんしゃ', 'じてんしゃ', 'jitensha', 'সাইকেল', 'bicycle', 'Transport', ['じてんしゃで きました。', 'সাইকেলে এসেছি।', 'I came by bicycle.']),
    vocab(U, 7, 'あるいて', 'あるいて', 'aruite', 'হেঁটে', 'on foot', 'Transport', ['あるいて かえります。', 'হেঁটে ফিরি।', 'I walk home.']),
    vocab(U, 8, 'えき', 'えき', 'eki', 'স্টেশন', 'station', 'Places', ['えきは あそこです。', 'স্টেশন ওখানে।', 'The station is over there.']),
    vocab(U, 9, 'こうじょう', 'こうじょう', 'kōjō', 'কারখানা', 'factory', 'Places', ['こうじょうへ いきます。', 'কারখানায় যাই।', 'I go to the factory.']),
    vocab(U, 10, 'びょういん', 'びょういん', 'byōin', 'হাসপাতাল', 'hospital', 'Places', ['びょういんへ いきました。', 'হাসপাতালে গিয়েছিলাম।', 'I went to the hospital.']),
    vocab(U, 11, 'だれと', 'だれと', 'dare to', 'কার সাথে', 'with whom', 'Questions', ['だれと いきますか。', 'কার সাথে যাবেন?', 'Who are you going with?']),
    vocab(U, 12, 'ひとりで', 'ひとりで', 'hitori de', 'একা', 'alone', 'People', ['ひとりで いきます。', 'একা যাব।', 'I will go alone.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Place へ / に いきます', form: 'Place へ (に) いきます / きます / かえります',
      bn: 'গন্তব্যের পরে へ (উচ্চারণ "এ") বা に বসে: えきへ いきます। কার সাথে: N と। একা: ひとりで।',
      en: 'The destination takes へ (pronounced "e") or に: えきへ いきます. With someone: N と. Alone: ひとりで.',
      whenToUse: 'Talking about commuting, trips, going home.',
      examples: [
        { ja: 'ともだちと こうえんへ いきました。', bn: 'বন্ধুর সাথে পার্কে গিয়েছিলাম।', en: 'I went to the park with a friend.', kind: 'positive' },
        { ja: 'きのう かいしゃに いきませんでした。', bn: 'গতকাল অফিসে যাইনি।', en: 'I did not go to work yesterday.', kind: 'negative' },
        { ja: 'どこへ いきますか。', bn: 'কোথায় যাচ্ছেন?', en: 'Where are you going?', kind: 'question' },
      ],
      commonMistakes: ['Reading the particle へ as "he": it is said "e".', 'Using を for the destination.'],
    }),
    grammar(U, 2, {
      name: 'Transport + で', form: 'Vehicle で いきます',
      bn: 'কীসে চড়ে যাবেন তা বলতে বাহনের পরে で: でんしゃで। কিন্তু হেঁটে = あるいて (で লাগে না)। কীভাবে = なんで।',
      en: 'The means of transport takes で: でんしゃで. On foot is あるいて, with no で. "How?" = なんで.',
      whenToUse: 'Explaining how you get to work.',
      examples: [
        { ja: 'まいにち バスで こうじょうへ いきます。', bn: 'প্রতিদিন বাসে কারখানায় যাই।', en: 'I go to the factory by bus every day.', kind: 'positive' },
        { ja: 'でんしゃで いきません。あるいて いきます。', bn: 'ট্রেনে যাই না। হেঁটে যাই।', en: 'I do not go by train. I walk.', kind: 'negative' },
        { ja: 'なんで かいしゃへ きましたか。', bn: 'কীসে অফিসে এসেছেন?', en: 'How did you come to work?', kind: 'question' },
      ],
      commonMistakes: ['Saying あるいてで: just あるいて.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Commuting', lines: [
      { speaker: 'たなか', ja: 'なんで こうじょうへ きますか。', bn: 'কীসে কারখানায় আসেন?', en: 'How do you come to the factory?' },
      { speaker: 'ラヒム', ja: 'じてんしゃで きます。', bn: 'সাইকেলে আসি।', en: 'By bicycle.' },
      { speaker: 'たなか', ja: 'あめの ひは？', bn: 'বৃষ্টির দিনে?', en: 'On rainy days?' },
      { speaker: 'ラヒム', ja: 'バスで きます。', bn: 'বাসে আসি।', en: 'I come by bus.' },
    ] },
    { id: 'd2', title: 'The weekend', lines: [
      { speaker: 'たなか', ja: 'にちようび どこへ いきますか。', bn: 'রবিবার কোথায় যাবেন?', en: 'Where are you going on Sunday?' },
      { speaker: 'ラヒム', ja: 'ともだちと とうきょうへ いきます。', bn: 'বন্ধুর সাথে টোকিও যাব।', en: 'To Tokyo with a friend.' },
      { speaker: 'たなか', ja: 'でんしゃで いきますか。', bn: 'ট্রেনে যাবেন?', en: 'By train?' },
      { speaker: 'ラヒム', ja: 'はい、でんしゃで いきます。', bn: 'জি, ট্রেনে।', en: 'Yes, by train.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'えき（　）いきます。', ['へ', 'を', 'で', 'が'], 0, 'গন্তব্য: へ।', 'Destination: へ.'),
    mcq(U, 2, 'grammar', 'grammar', 'バス（　）いきます。', ['で', 'へ', 'を', 'の'], 0, 'বাহন: で।', 'Transport: で.'),
    mcq(U, 3, 'grammar', 'grammar', 'Which is correct?', ['あるいて いきます。', 'あるいてで いきます。', 'あるいてを いきます。', 'あるいてに いきます。'], 0, 'あるいて-এর পরে কিছু লাগে না।', 'Nothing follows あるいて.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is かえります?', ['go home', 'come', 'go out', 'wait'], 0, 'かえります = ফিরে যাওয়া।', 'かえります means go home.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What is こうじょう?', ['factory', 'station', 'hospital', 'school'], 0, 'こうじょう = কারখানা।', 'こうじょう is a factory.'),
    mcq(U, 6, 'vocabulary', 'vocabulary', 'How is the particle へ pronounced?', ['e', 'he', 'he-e', 'ha'], 0, 'কণা へ = "এ"।', 'The particle へ is said "e".'),
    mcq(U, 7, 'grammar', 'grammar', 'ともだち（　）いきます。 (with a friend)', ['と', 'で', 'へ', 'を'], 0, 'সাথে = と।', 'With = と.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「わたしは まいあさ でんしゃで かいしゃへ いきます。よる あるいて かえります。」 How does the person go home?', ['on foot', 'by train', 'by bus', 'by bicycle'], 0, 'あるいて かえります = হেঁটে ফেরে।', 'Walks home.'),
  ],
};
