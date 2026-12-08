import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l18';
// Plan lesson 18: what I did yesterday (～ました / ～ませんでした).
export const l18: Lesson = {
  id: U, unit: 18,
  objectives: ['Talk about the past with ～ました', 'Say what you did not do with ～ませんでした', 'Use time words: きのう, せんしゅう, けさ'],
  vocabulary: [
    vocab(U, 1, 'きのう', 'きのう', 'kinō', 'গতকাল', 'yesterday', 'Time', ['きのう なにを しましたか。', 'গতকাল কী করেছেন?', 'What did you do yesterday?']),
    vocab(U, 2, 'きょう', 'きょう', 'kyō', 'আজ', 'today', 'Time', ['きょう はたらきます。', 'আজ কাজ করব।', 'I work today.']),
    vocab(U, 3, 'あした', 'あした', 'ashita', 'আগামীকাল', 'tomorrow', 'Time', ['あした やすみます。', 'কাল ছুটি নেব।', 'I will rest tomorrow.']),
    vocab(U, 4, 'けさ', 'けさ', 'kesa', 'আজ সকালে', 'this morning', 'Time', ['けさ パンを たべました。', 'আজ সকালে রুটি খেয়েছি।', 'I ate bread this morning.']),
    vocab(U, 5, 'せんしゅう', 'せんしゅう', 'senshū', 'গত সপ্তাহ', 'last week', 'Time', ['せんしゅう えいがを みました。', 'গত সপ্তাহে সিনেমা দেখেছি।', 'I saw a film last week.']),
    vocab(U, 6, 'みます', 'みます', 'mimasu', 'দেখি', 'see, watch', 'Verbs', ['テレビを みます。', 'টিভি দেখি।', 'I watch TV.']),
    vocab(U, 7, 'かいます', 'かいます', 'kaimasu', 'কিনি', 'buy', 'Verbs', ['スーパーで やさいを かいます。', 'সুপারমার্কেটে সবজি কিনি।', 'I buy vegetables at the supermarket.']),
    vocab(U, 8, 'そうじします', 'そうじします', 'sōji shimasu', 'পরিষ্কার করি', 'clean', 'Verbs', ['へやを そうじします。', 'ঘর পরিষ্কার করি।', 'I clean my room.']),
    vocab(U, 9, 'せんたくします', 'せんたくします', 'sentaku shimasu', 'কাপড় ধুই', 'do the laundry', 'Verbs', ['にちようびに せんたくします。', 'রবিবারে কাপড় ধুই।', 'I do the laundry on Sunday.']),
    vocab(U, 10, 'やすみます', 'やすみます', 'yasumimasu', 'বিশ্রাম নিই / ছুটি নিই', 'rest; take a day off', 'Verbs', ['きのう やすみました。', 'গতকাল ছুটি নিয়েছিলাম।', 'I took yesterday off.']),
    vocab(U, 11, 'えいが', 'えいが', 'eiga', 'সিনেমা', 'film, movie', 'Leisure', ['えいがを みました。', 'সিনেমা দেখেছি।', 'I saw a film.']),
    vocab(U, 12, 'スーパー', 'スーパー', 'sūpā', 'সুপারমার্কেট', 'supermarket', 'Places', ['スーパーで かいました。', 'সুপারমার্কেটে কিনেছি।', 'I bought it at the supermarket.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Polite past: ～ました / ～ませんでした', form: 'V-ました (did) / V-ませんでした (did not)',
      bn: 'অতীত: ます → ました (たべました = খেয়েছি)। অতীত না-বাচক: ません → ませんでした (たべませんでした = খাইনি)। কী করেছেন জানতে なにを しましたか।',
      en: 'Past: ます → ました (たべました = ate). Past negative: ません → ませんでした. Ask "what did you do?" with なにを しましたか.',
      whenToUse: 'Telling what happened, reporting to a supervisor.',
      examples: [
        { ja: 'きのう へやを そうじしました。', bn: 'গতকাল ঘর পরিষ্কার করেছি।', en: 'I cleaned my room yesterday.', kind: 'positive' },
        { ja: 'けさ あさごはんを たべませんでした。', bn: 'আজ সকালে নাস্তা খাইনি।', en: 'I did not eat breakfast this morning.', kind: 'negative' },
        { ja: 'せんしゅう なにを しましたか。', bn: 'গত সপ্তাহে কী করেছেন?', en: 'What did you do last week?', kind: 'question' },
      ],
      commonMistakes: ['Saying たべませんでしたか for "did you eat?": the normal question is たべましたか.', 'Using ました with あした (tomorrow).'],
    }),
    grammar(U, 2, {
      name: 'Place + で (where an action happens)', form: 'Place で N を V',
      bn: 'কোথায় কাজটি হচ্ছে বোঝাতে জায়গার পরে で: スーパーで かいました (সুপারমার্কেটে কিনেছি)। に নয়, কারণ এখানে একটি কাজ ঘটছে।',
      en: 'The place where an action happens takes で: スーパーで かいました. Not に: で marks where you do something.',
      whenToUse: 'Saying where you bought, ate or worked.',
      examples: [
        { ja: 'しょくどうで ひるごはんを たべました。', bn: 'ক্যান্টিনে দুপুরের খাবার খেয়েছি।', en: 'I ate lunch in the canteen.', kind: 'positive' },
        { ja: 'うちで テレビを みませんでした。', bn: 'বাসায় টিভি দেখিনি।', en: 'I did not watch TV at home.', kind: 'negative' },
        { ja: 'どこで かいましたか。', bn: 'কোথায় কিনেছেন?', en: 'Where did you buy it?', kind: 'question' },
      ],
      commonMistakes: ['Using に for the place of an action (スーパーに かいました) is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Monday morning', lines: [
      { speaker: 'たなか', ja: 'きのう なにを しましたか。', bn: 'গতকাল কী করেছেন?', en: 'What did you do yesterday?' },
      { speaker: 'ラヒム', ja: 'せんたくしました。それから えいがを みました。', bn: 'কাপড় ধুয়েছি। তারপর সিনেমা দেখেছি।', en: 'I did the laundry. Then I watched a film.' },
      { speaker: 'たなか', ja: 'どこで みましたか。', bn: 'কোথায় দেখেছেন?', en: 'Where did you watch it?' },
      { speaker: 'ラヒム', ja: 'うちで みました。', bn: 'বাসায় দেখেছি।', en: 'At home.' },
    ] },
    { id: 'd2', title: 'Shopping', lines: [
      { speaker: 'たなか', ja: 'その かばん、どこで かいましたか。', bn: 'ওই ব্যাগটা কোথায় কিনেছেন?', en: 'Where did you buy that bag?' },
      { speaker: 'ラヒム', ja: 'えきの まえの みせで かいました。', bn: 'স্টেশনের সামনের দোকানে কিনেছি।', en: 'At the shop in front of the station.' },
      { speaker: 'たなか', ja: 'いつ かいましたか。', bn: 'কবে কিনেছেন?', en: 'When did you buy it?' },
      { speaker: 'ラヒム', ja: 'せんしゅう かいました。', bn: 'গত সপ্তাহে কিনেছি।', en: 'Last week.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', 'きのう えいがを （　）。', ['みました', 'みます', 'みません', 'みましょう'], 0, 'গতকাল = অতীত: ました।', 'Yesterday needs the past: ました.'),
    mcq(U, 2, 'grammar', 'grammar', 'Past negative of のみます:', ['のみませんでした', 'のみました', 'のみません', 'のまないでした'], 0, 'অতীত না-বাচক: ませんでした।', 'Past negative: ませんでした.'),
    mcq(U, 3, 'grammar', 'grammar', 'スーパー（　）やさいを かいました。', ['で', 'に', 'を', 'が'], 0, 'কাজের জায়গা: で।', 'Place of action: で.'),
    mcq(U, 4, 'vocabulary', 'vocabulary', 'What is せんしゅう?', ['last week', 'this morning', 'tomorrow', 'every day'], 0, 'せんしゅう = গত সপ্তাহ।', 'せんしゅう means last week.'),
    mcq(U, 5, 'vocabulary', 'vocabulary', 'What does せんたくします mean?', ['do the laundry', 'clean the room', 'buy', 'rest'], 0, 'せんたく = কাপড় ধোয়া।', 'せんたく is laundry.'),
    mcq(U, 6, 'grammar', 'grammar', 'あした（　）. Choose the correct verb form.', ['やすみます', 'やすみました', 'やすみませんでした', 'やすみましたか'], 0, 'আগামীকাল = ভবিষ্যৎ: ます।', 'Tomorrow takes ます, not the past.'),
    mcq(U, 7, 'vocabulary', 'vocabulary', 'What is けさ?', ['this morning', 'yesterday', 'tonight', 'last week'], 0, 'けさ = আজ সকালে।', 'けさ means this morning.'),
    mcq(U, 8, 'reading', 'reading', 'Read: 「きのうは はたらきませんでした。うちで やすみました。」 What did the person do yesterday?', ['rested at home', 'worked', 'went shopping', 'watched a film at the cinema'], 0, 'はたらきませんでした = কাজ করেনি; うちで やすみました = বাসায় বিশ্রাম।', 'Did not work; rested at home.'),
  ],
};
