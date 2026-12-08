import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l54';
export const l54: Lesson = {
  id: U, unit: 54,
  objectives: ["Ask embedded questions with question word + か", "Say something is possible with ～かもしれません", "Find information about events"],
  vocabulary: [
    vocab(U, 1, "やたい", "やたい", "yatai", "খাবারের স্টল", "food stall", "Events", ["やたいで やきそばを かいました。", "স্টলে ইয়াকিসোবা কিনেছি।", "I bought yakisoba at a stall."]),
    vocab(U, 2, "しって いますか", "しって いますか", "shitte imasu ka", "জানেন কি?", "do you know", "Expressions", ["どこに あるか しって いますか。", "কোথায় আছে জানেন?", "Do you know where it is?"]),
    vocab(U, 3, "かもしれません", "かもしれません", "kamoshiremasen", "হয়তো", "might", "Grammar words", ["あめが ふるかもしれません。", "হয়তো বৃষ্টি হবে।", "It might rain."]),
    vocab(U, 4, "あんないじょ", "あんないじょ", "annaijo", "তথ্যকেন্দ্র", "information desk", "Places", ["あんないじょで ききます。", "তথ্যকেন্দ্রে জিজ্ঞাসা করি।", "I ask at the information desk."]),
    vocab(U, 5, "パンフレット", "パンフレット", "panfuretto", "প্রচারপত্র", "leaflet", "Events", ["パンフレットを もらいました。", "প্রচারপত্র নিয়েছি।", "I got a leaflet."]),
    vocab(U, 6, "ホームページ", "ホームページ", "hōmupēji", "ওয়েবসাইট", "website", "Media", ["ホームページで しらべます。", "ওয়েবসাইটে খুঁজি।", "I check the website."]),
    vocab(U, 7, "かいじょう", "かいじょう", "kaijō", "অনুষ্ঠানস্থল", "venue", "Events", ["かいじょうは どこですか。", "অনুষ্ঠানস্থল কোথায়?", "Where is the venue?"]),
    vocab(U, 8, "にゅうじょうりょう", "にゅうじょうりょう", "nyūjōryō", "প্রবেশ ফি", "entrance fee", "Events", ["にゅうじょうりょうは むりょうです。", "প্রবেশ ফি নেই।", "Entry is free."]),
    vocab(U, 9, "たぶん", "たぶん", "tabun", "সম্ভবত", "probably", "Adverbs", ["たぶん だいじょうぶです。", "সম্ভবত ঠিক আছে।", "It is probably fine."]),
    vocab(U, 10, "わすれもの", "わすれもの", "wasuremono", "হারানো জিনিস", "lost item", "Events", ["わすれものは あんないじょへ。", "হারানো জিনিস তথ্যকেন্দ্রে।", "Lost items go to the information desk."]),
    vocab(U, 11, "まいご", "まいご", "maigo", "হারিয়ে যাওয়া শিশু", "lost child", "Events", ["まいごの こどもが います。", "হারিয়ে যাওয়া শিশু আছে।", "There is a lost child."]),
    vocab(U, 12, "はじまる", "はじまる", "hajimaru", "শুরু হয়", "start", "Verbs", ["なんじに はじまるか わかりません。", "কয়টায় শুরু জানি না।", "I do not know what time it starts."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Embedded questions", form: "Question word + plain form + か, V", bn: "প্রশ্নবোধক শব্দসহ প্রশ্নকে বাক্যের ভিতরে আনা: やたいが どこに あるか しって いますか। (হ্যাঁ/না প্রশ্নে ～か どうか)।", en: "Put a question inside a sentence: やたいが どこに あるか しって いますか. (Yes/no questions use ～か どうか.)", whenToUse: "Asking for information politely.",
      examples: [{ ja: "かいじょうが どこか おしえて ください。", bn: "অনুষ্ঠানস্থল কোথায় জানাবেন।", en: "Please tell me where the venue is.", kind: 'positive' }, { ja: "なんじに はじまるか まだ わかりません。", bn: "কয়টায় শুরু এখনও জানি না।", en: "I do not know yet what time it starts.", kind: 'negative' }, { ja: "いくら かかるか しって いますか。", bn: "কত লাগে জানেন?", en: "Do you know how much it costs?", kind: 'question' }],
      commonMistakes: ["Using ですか inside: use the plain form (あるか, not ありますか)."] }),
    grammar(U, 2, { name: "～かもしれません", form: "Plain form / N / Adj-な + かもしれません", bn: "～かもしれません = হয়তো (৫০% বা কম নিশ্চয়তা)। でしょう-এর চেয়ে কম নিশ্চিত। বিশেষ্য ও な-বিশেষণের পরে সরাসরি।", en: "～かもしれません = might (50% or less sure), less sure than でしょう. Nouns and な-adjectives attach directly.", whenToUse: "Weather, plans, uncertain information.",
      examples: [{ ja: "ごごから あめが ふるかもしれません。", bn: "দুপুর থেকে বৃষ্টি হতে পারে।", en: "It might rain from the afternoon.", kind: 'positive' }, { ja: "あしたは いけないかもしれません。", bn: "কাল হয়তো যেতে পারব না।", en: "I might not be able to go tomorrow.", kind: 'negative' }, { ja: "それは たなかさんの かさかもしれませんね。", bn: "ওটা হয়তো তানাকা সাহেবের ছাতা।", en: "That might be Mr Tanaka's umbrella.", kind: 'question' }],
      commonMistakes: ["Saying あめだかもしれません: no だ."] }),
  ],
  dialogues: [
    { id: 'd1', title: "At the festival", lines: [{ speaker: "ラヒム", ja: "すみません、やたいが どこに あるか しって いますか。", bn: "মাফ করবেন, খাবারের স্টল কোথায় জানেন?", en: "Excuse me, do you know where the food stalls are?" }, { speaker: "かかりいん", ja: "じんじゃの まえに あります。", bn: "মন্দিরের সামনে।", en: "In front of the shrine." }, { speaker: "ラヒム", ja: "はなびは なんじに はじまるか わかりますか。", bn: "আতশবাজি কয়টায় শুরু জানেন?", en: "Do you know what time the fireworks start?" }, { speaker: "かかりいん", ja: "8じです。でも、かぜが つよいと ちゅうしに なるかもしれません。", bn: "৮টায়। তবে বাতাস জোরে হলে বাতিল হতে পারে।", en: "At 8. But if the wind is strong, they might be cancelled." }] },
    { id: 'd2', title: "A lost item", lines: [{ speaker: "ラヒム", ja: "さいふを おとしたかもしれません。", bn: "হয়তো মানিব্যাগ পড়ে গেছে।", en: "I might have dropped my wallet." }, { speaker: "やまだ", ja: "あんないじょに とどいて いるか どうか ききましょう。", bn: "তথ্যকেন্দ্রে জমা পড়েছে কি না জিজ্ঞাসা করি।", en: "Let us ask whether it was handed in at the information desk." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "どこに ある（　）しって いますか。", ["か", "かどうか", "の", "と"], 0, "প্রশ্নবোধক শব্দ থাকলে শুধু か。", "With a question word: just か."),
    mcq(U, 2, 'grammar', 'grammar', "あめが ふる（　）。 (might)", ["かもしれません", "でしょうか", "そうです か", "ばかりです"], 0, "হয়তো = かもしれません。", "Might = かもしれません."),
    mcq(U, 3, 'grammar', 'grammar', "Which is correct?", ["なんじに はじまるか わかりません。", "なんじに はじまりますか わかりません。", "なんじに はじまるかどうか わかりません。", "なんじに はじまるの か わかりません ね。"], 0, "ভিতরে সাধারণ রূপ + か。", "Plain form + か inside."),
    mcq(U, 4, 'grammar', 'grammar', "あの ひとは せんせい（　）。 (might be)", ["かもしれません", "だかもしれません", "なかもしれません", "のかもしれません です"], 0, "বিশেষ্য + かもしれません。", "Noun + かもしれません."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is やたい?", ["food stall", "shrine", "venue", "festival"], 0, "やたい = খাবারের স্টল।", "Food stall."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is まいご?", ["lost child", "lost wallet", "missing bus", "late arrival"], 0, "হারিয়ে যাওয়া শিশু।", "Lost child."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is にゅうじょうりょう?", ["entrance fee", "parking fee", "ticket office", "tax"], 0, "প্রবেশ ফি।", "Entrance fee."),
    mcq(U, 8, 'reading', 'reading', "Read: 「おまつりは 6じから です。こんで いるので、でんしゃで きた ほうが いいかもしれません。」 What is suggested?", ["coming by train", "coming by car", "coming early", "not coming"], 0, "ট্রেনে আসা ভালো হতে পারে।", "Coming by train."),
  ],
};
