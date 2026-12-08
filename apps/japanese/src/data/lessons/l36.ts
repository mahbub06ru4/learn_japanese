import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l36';
export const l36: Lesson = {
  id: U, unit: 36,
  objectives: ["Make the た-form (plain past)", "Talk about experiences with ～たことが あります", "Use plain past in casual speech"],
  vocabulary: [
    vocab(U, 1, "みた", "みた", "mita", "দেখেছি (সাধারণ রূপ)", "saw (plain)", "Plain forms", ["きのう えいがを みた。", "কাল সিনেমা দেখলাম।", "I watched a film yesterday."]),
    vocab(U, 2, "たべた", "たべた", "tabeta", "খেয়েছি (সাধারণ রূপ)", "ate (plain)", "Plain forms", ["すしを たべた ことが ある。", "সুশি খেয়েছি কখনো।", "I have eaten sushi."]),
    vocab(U, 3, "いった", "いった", "itta", "গিয়েছি (সাধারণ রূপ)", "went (plain)", "Plain forms", ["きょうとへ いった ことが あります。", "কিয়োতোতে গিয়েছি।", "I have been to Kyoto."]),
    vocab(U, 4, "～ことが あります", "ことが あります", "koto ga arimasu", "...করার অভিজ্ঞতা আছে", "have done (experience)", "Grammar words", ["のった ことが あります。", "চড়ার অভিজ্ঞতা আছে।", "I have ridden it."]),
    vocab(U, 5, "いちど", "いちど", "ichido", "একবার", "once", "Frequency", ["いちど いきました。", "একবার গিয়েছিলাম।", "I went once."]),
    vocab(U, 6, "なんども", "なんども", "nandomo", "অনেকবার", "many times", "Frequency", ["なんども みました。", "অনেকবার দেখেছি।", "I have seen it many times."]),
    vocab(U, 7, "まだ いちども", "まだ いちども", "mada ichido mo", "এখনও একবারও (না)", "never yet", "Frequency", ["まだ いちども いって いません。", "এখনও একবারও যাইনি।", "I have never been yet."]),
    vocab(U, 8, "きょうと", "きょうと", "kyōto", "কিয়োতো", "Kyoto", "Places", ["きょうとは ふるい まちです。", "কিয়োতো পুরনো শহর।", "Kyoto is an old city."]),
    vocab(U, 9, "ゆき", "ゆき", "yuki", "তুষার", "snow", "Weather", ["ゆきを みた ことが ありますか。", "তুষার দেখেছেন কখনো?", "Have you ever seen snow?"]),
    vocab(U, 10, "さしみ", "さしみ", "sashimi", "কাঁচা মাছ (সাশিমি)", "sashimi", "Food", ["さしみは たべた ことが ありません。", "সাশিমি কখনো খাইনি।", "I have never eaten sashimi."]),
    vocab(U, 11, "ひこうき", "ひこうき", "hikōki", "উড়োজাহাজ", "aeroplane", "Transport", ["ひこうきに のった ことが あります。", "উড়োজাহাজে চড়েছি।", "I have flown on a plane."]),
    vocab(U, 12, "けいけん", "けいけん", "keiken", "অভিজ্ঞতা", "experience", "Work", ["こうじょうの けいけんが あります。", "কারখানার অভিজ্ঞতা আছে।", "I have factory experience."]),
  ],
  grammar: [
    grammar(U, 1, { name: "The た-form (plain past)", form: "V-た", bn: "た-রূপ = て-রূপের て/で → た/だ (かいて → かいた, よんで → よんだ, たべて → たべた)। বন্ধুদের সাথে কথায় ました-এর বদলে た ব্যবহার হয়।", en: "た-form = て-form with て/で → た/だ (かいた, よんだ, たべた). Friends use it instead of ました.", whenToUse: "Casual speech and many patterns (～たことが あります, ～たら).",
      examples: [{ ja: "きのう ともだちと カレーを たべた。", bn: "কাল বন্ধুর সাথে কারি খেলাম।", en: "I ate curry with a friend yesterday.", kind: 'positive' }, { ja: "まだ しゅくだいを して いない。", bn: "এখনও বাড়ির কাজ করিনি।", en: "I have not done my homework yet.", kind: 'negative' }, { ja: "もう ひるごはん たべた？", bn: "দুপুরের খাবার খেয়েছ?", en: "Have you eaten lunch yet?", kind: 'question' }],
      commonMistakes: ["Saying いきた: it is いった, like いって."] }),
    grammar(U, 2, { name: "～たことが あります", form: "V-た ことが あります", bn: "た-রূপ + ことが あります = ...করার অভিজ্ঞতা আছে (জীবনে কখনো)। না: ～たことが ありません। গতকাল বা নির্দিষ্ট সময়ের সাথে ব্যবহার হয় না।", en: "た-form + ことが あります = have done (ever). Never: ～たことが ありません. Not used with a specific time like きのう.", whenToUse: "Interviews, small talk about Japan.",
      examples: [{ ja: "ふじさんに のぼった ことが あります。", bn: "ফুজি পাহাড়ে উঠেছি।", en: "I have climbed Mt Fuji.", kind: 'positive' }, { ja: "ゆきを みた ことが ありません。", bn: "কখনো তুষার দেখিনি।", en: "I have never seen snow.", kind: 'negative' }, { ja: "にほんの おまつりに いった ことが ありますか。", bn: "জাপানের উৎসবে কখনো গিয়েছেন?", en: "Have you ever been to a Japanese festival?", kind: 'question' }],
      commonMistakes: ["Saying きのう すしを たべた ことが あります: with a specific time, use ました."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Have you ever...?", lines: [{ speaker: "たなか", ja: "ゆきを みた ことが ありますか。", bn: "তুষার দেখেছেন কখনো?", en: "Have you ever seen snow?" }, { speaker: "ラヒム", ja: "いいえ、ありません。バングラデシュは ゆきが ふりませんから。", bn: "না। বাংলাদেশে তুষার পড়ে না তো।", en: "No. It does not snow in Bangladesh." }, { speaker: "たなか", ja: "じゃ、ふゆに ほっかいどうへ いきましょう。", bn: "তাহলে শীতে হোক্কাইদো যাই চলুন।", en: "Then let us go to Hokkaido in winter." }] },
    { id: 'd2', title: "Casual talk", lines: [{ speaker: "けん", ja: "ラヒム、きのう なに した？", bn: "রহিম, কাল কী করলে?", en: "Rahim, what did you do yesterday?" }, { speaker: "ラヒム", ja: "きょうとへ いった。", bn: "কিয়োতো গেলাম।", en: "I went to Kyoto." }, { speaker: "けん", ja: "いいね。おてらを みた？", bn: "ভালো তো। মন্দির দেখলে?", en: "Nice. Did you see the temples?" }, { speaker: "ラヒム", ja: "うん、たくさん みた。", bn: "হ্যাঁ, অনেক দেখলাম।", en: "Yes, lots." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "た-form of よみます:", ["よんだ", "よみた", "よった", "よいた"], 0, "নিয়ম: よんで → よんだ।", "よんで → よんだ."),
    mcq(U, 2, 'grammar', 'grammar', "た-form of いきます:", ["いった", "いきた", "いいた", "いんだ"], 0, "ব্যতিক্রম: いった।", "Irregular: いった."),
    mcq(U, 3, 'grammar', 'grammar', "ふじさんに のぼった（　）が あります。", ["こと", "もの", "の", "ところ"], 0, "অভিজ্ঞতা: ～たことが あります।", "Experience: ～たことが あります."),
    mcq(U, 4, 'grammar', 'grammar', "Which is correct?", ["きのう すしを たべました。", "きのう すしを たべた ことが あります。", "きのう すしを たべる ことが あります。", "きのう すしを たべた ことが ありません ね。"], 0, "নির্দিষ্ট সময়ের সাথে ～ました।", "With a specific time, use ～ました."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is けいけん?", ["experience", "licence", "skill", "memory"], 0, "けいけん = অভিজ্ঞতা।", "けいけん means experience."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is なんども?", ["many times", "once", "never", "sometimes"], 0, "なんども = অনেকবার।", "なんども means many times."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is ひこうき?", ["aeroplane", "ship", "bullet train", "taxi"], 0, "ひこうき = উড়োজাহাজ।", "ひこうき is an aeroplane."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしは さしみを たべた ことが ありません。でも、すしは なんども たべました。」 What is true?", ["has eaten sushi many times but never sashimi", "has eaten sashimi many times", "has never eaten sushi", "has eaten both once"], 0, "সুশি অনেকবার, সাশিমি কখনো না।", "Sushi many times, sashimi never."),
  ],
};
