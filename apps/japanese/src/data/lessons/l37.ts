import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l37';
export const l37: Lesson = {
  id: U, unit: 37,
  objectives: ["Describe your current situation with ～ています (state)", "Say where you live and work with ～に すんでいます", "Introduce your life in Japan"],
  vocabulary: [
    vocab(U, 1, "すんでいます", "すんでいます", "sunde imasu", "বাস করছি", "live (in)", "Life", ["おおさかに すんでいます。", "ওসাকায় থাকি।", "I live in Osaka."]),
    vocab(U, 2, "はたらいています", "はたらいています", "hataraite imasu", "কাজ করছি", "work (currently)", "Life", ["レストランで はたらいています。", "রেস্তোরাঁয় কাজ করছি।", "I work at a restaurant."]),
    vocab(U, 3, "けっこんしています", "けっこんしています", "kekkon shite imasu", "বিবাহিত", "be married", "Life", ["あには けっこんしています。", "বড় ভাই বিবাহিত।", "My older brother is married."]),
    vocab(U, 4, "しっています", "しっています", "shitte imasu", "জানি", "know", "Verbs", ["その みせを しっています。", "ওই দোকানটা জানি।", "I know that shop."]),
    vocab(U, 5, "しりません", "しりません", "shirimasen", "জানি না", "do not know", "Verbs", ["すみません、しりません。", "দুঃখিত, জানি না।", "Sorry, I do not know."]),
    vocab(U, 6, "もっています", "もっています", "motte imasu", "আছে (নিজের কাছে)", "have, own", "Verbs", ["くるまを もっています。", "গাড়ি আছে।", "I own a car."]),
    vocab(U, 7, "ちゅうぼう", "ちゅうぼう", "chūbō", "রান্নাঘর (রেস্তোরাঁর)", "(restaurant) kitchen", "Work", ["ちゅうぼうで はたらいています。", "রেস্তোরাঁর রান্নাঘরে কাজ করি।", "I work in the kitchen."]),
    vocab(U, 8, "ホールスタッフ", "ホールスタッフ", "hōru sutaffu", "পরিবেশনকর্মী", "floor staff", "Work", ["ホールスタッフを しています。", "পরিবেশনের কাজ করি।", "I work as floor staff."]),
    vocab(U, 9, "せいぞう", "せいぞう", "seizō", "উৎপাদন", "manufacturing", "Work", ["せいぞうの しごとを しています。", "উৎপাদনের কাজ করি।", "I work in manufacturing."]),
    vocab(U, 10, "かいごし", "かいごし", "kaigoshi", "সেবাকর্মী (কেয়ারগিভার)", "care worker", "Work", ["かいごしに なりたいです。", "কেয়ারগিভার হতে চাই।", "I want to become a care worker."]),
    vocab(U, 11, "ねん", "ねん", "nen", "বছর", "year", "Time", ["にほんに きて 2ねんです。", "জাপানে আসার ২ বছর।", "It is two years since I came to Japan."]),
    vocab(U, 12, "ひとりぐらし", "ひとりぐらし", "hitorigurashi", "একা থাকা", "living alone", "Life", ["ひとりぐらしを しています。", "একা থাকি।", "I live alone."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～ています (state)", form: "V-て います", bn: "～ています শুধু চলমান কাজ নয়, বর্তমান অবস্থাও বোঝায়: すんでいます (থাকি), けっこんしています (বিবাহিত), しっています (জানি)। সাবধান: \"জানি না\" = しりません (しっていません নয়)।", en: "～ています also shows a current state: すんでいます, けっこんしています, しっています. Note: \"I do not know\" is しりません.", whenToUse: "Talking about your life, job and family.",
      examples: [{ ja: "いまは こうべに すんでいます。", bn: "এখন কোবেতে থাকি।", en: "I now live in Kobe.", kind: 'positive' }, { ja: "まだ けっこんしていません。", bn: "এখনও বিয়ে করিনি।", en: "I am not married yet.", kind: 'negative' }, { ja: "この ことばを しっていますか。", bn: "এই শব্দটা জানেন?", en: "Do you know this word?", kind: 'question' }],
      commonMistakes: ["Saying すみます for \"I live\": use すんでいます.", "Saying しっていません: it is しりません."] }),
    grammar(U, 2, { name: "～に すんでいます / ～で はたらいています", form: "Place に すんでいます; Place で はたらいています", bn: "থাকার জায়গায় に (すむ = থাকা, অবস্থান)। কাজের জায়গায় で (কাজ = কর্ম)।", en: "Where you live takes に. Where you work takes で, because working is an action.", whenToUse: "Self-introductions and forms.",
      examples: [{ ja: "かいしゃの りょうに すんでいます。", bn: "কোম্পানির ডরমে থাকি।", en: "I live in the company dormitory.", kind: 'positive' }, { ja: "いまは こうじょうで はたらいていません。", bn: "এখন কারখানায় কাজ করি না।", en: "I do not work at the factory now.", kind: 'negative' }, { ja: "どこで はたらいていますか。", bn: "কোথায় কাজ করেন?", en: "Where do you work?", kind: 'question' }],
      commonMistakes: ["Saying とうきょうで すんでいます: use に."] }),
  ],
  dialogues: [
    { id: 'd1', title: "My life now", lines: [{ speaker: "やまだ", ja: "ラヒムさんは どこに すんでいますか。", bn: "রহিম সাহেব কোথায় থাকেন?", en: "Where do you live, Rahim?" }, { speaker: "ラヒム", ja: "なごやに すんでいます。", bn: "নাগোয়ায় থাকি।", en: "I live in Nagoya." }, { speaker: "やまだ", ja: "おしごとは？", bn: "কাজ?", en: "And your work?" }, { speaker: "ラヒム", ja: "レストランの ちゅうぼうで はたらいています。", bn: "রেস্তোরাঁর রান্নাঘরে কাজ করি।", en: "I work in a restaurant kitchen." }] },
    { id: 'd2', title: "Do you know?", lines: [{ speaker: "ラヒム", ja: "この ちかくの びょういんを しっていますか。", bn: "এই কাছের হাসপাতালটা জানেন?", en: "Do you know a hospital near here?" }, { speaker: "やまだ", ja: "すみません、しりません。", bn: "দুঃখিত, জানি না।", en: "Sorry, I do not know." }, { speaker: "ラヒム", ja: "そうですか。じゃ、スマホで しらべます。", bn: "আচ্ছা। তাহলে ফোনে খুঁজব।", en: "I see. I will look it up on my phone." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "とうきょう（　）すんでいます。", ["に", "で", "を", "へ"], 0, "থাকার জায়গা: に।", "Where you live: に."),
    mcq(U, 2, 'grammar', 'grammar', "こうじょう（　）はたらいています。", ["で", "に", "を", "が"], 0, "কাজের জায়গা: で।", "Where you work: で."),
    mcq(U, 3, 'grammar', 'grammar', "\"I do not know\" is:", ["しりません", "しっていません", "しらないです か", "しっていない ます"], 0, "জানি না = しりません।", "I do not know = しりません."),
    mcq(U, 4, 'grammar', 'grammar', "あねは けっこん（　）。 (is married)", ["しています", "します", "しました か", "しません でした"], 0, "অবস্থা: ～しています।", "State: ～しています."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is ひとりぐらし?", ["living alone", "living with family", "a single room", "a roommate"], 0, "একা থাকা।", "Living alone."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is せいぞう?", ["manufacturing", "construction", "nursing", "farming"], 0, "せいぞう = উৎপাদন।", "せいぞう is manufacturing."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What does もっています mean?", ["have, own", "hold now only", "buy", "borrow"], 0, "もっています = আছে (মালিকানা)।", "Have, own."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしは きょうとに すんでいます。ホテルで はたらいています。まだ けっこんしていません。」 What is true?", ["lives in Kyoto and is not married", "works in Kyoto and is married", "lives in a hotel", "lives in Tokyo"], 0, "কিয়োতোতে থাকে, অবিবাহিত।", "Lives in Kyoto, not married."),
  ],
};
