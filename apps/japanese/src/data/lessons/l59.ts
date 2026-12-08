import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l59';
export const l59: Lesson = {
  id: U, unit: 59,
  objectives: ["Compare with N より", "Describe change in ability or habit with ～ように なりました", "Look back on your progress in Japan"],
  vocabulary: [
    vocab(U, 1, "より", "より", "yori", "...এর চেয়ে", "than", "Grammar words", ["まえより じょうずに なりました。", "আগের চেয়ে দক্ষ হয়েছি।", "I have got better than before."]),
    vocab(U, 2, "まえ", "まえ", "mae", "আগে", "before", "Time", ["まえは かんじが よめませんでした。", "আগে কাঞ্জি পড়তে পারতাম না।", "Before, I could not read kanji."]),
    vocab(U, 3, "いまでは", "いまでは", "ima dewa", "এখন তো", "now (in contrast)", "Time", ["いまでは しんぶんが よめます。", "এখন তো পত্রিকা পড়তে পারি।", "Now I can read the newspaper."]),
    vocab(U, 4, "だんだん", "だんだん", "dandan", "ধীরে ধীরে", "gradually", "Adverbs", ["だんだん わかるように なりました。", "ধীরে ধীরে বুঝতে পারছি।", "Gradually I came to understand."]),
    vocab(U, 5, "ほう", "ほう", "hō", "দিক (তুলনায়)", "side (comparison)", "Grammar words", ["なつより ふゆの ほうが すきです。", "গ্রীষ্মের চেয়ে শীত বেশি পছন্দ।", "I like winter more than summer."]),
    vocab(U, 6, "いちばん", "いちばん", "ichiban", "সবচেয়ে", "the most", "Grammar words", ["いちばん たのしかったのは りょこうです。", "সবচেয়ে মজা ছিল ভ্রমণে।", "The most fun was the trip."]),
    vocab(U, 7, "せいかつ", "せいかつ", "seikatsu", "জীবনযাপন", "daily life", "Life", ["にほんの せいかつに なれました。", "জাপানের জীবনে অভ্যস্ত হয়েছি।", "I have got used to life in Japan."]),
    vocab(U, 8, "しけん", "しけん", "shiken", "পরীক্ষা", "exam", "Study", ["しけんに ごうかくしました。", "পরীক্ষায় পাস করেছি।", "I passed the exam."]),
    vocab(U, 9, "ごうかく", "ごうかく", "gōkaku", "উত্তীর্ণ", "passing (an exam)", "Study", ["N4に ごうかくしました。", "N4 পাস করেছি।", "I passed N4."]),
    vocab(U, 10, "せいちょう", "せいちょう", "seichō", "উন্নতি, বৃদ্ধি", "growth", "Life", ["せいちょうしましたね。", "উন্নতি করেছেন তো।", "You have grown."]),
    vocab(U, 11, "じしん", "じしん", "jishin", "আত্মবিশ্বাস", "confidence", "Life", ["にほんごに じしんが あります。", "জাপানিতে আত্মবিশ্বাস আছে।", "I am confident in my Japanese."]),
    vocab(U, 12, "ふとります", "ふとります", "futorimasu", "মোটা হই", "gain weight", "Health", ["すこし ふとりました。", "একটু মোটা হয়েছি।", "I have gained a little weight."]),
  ],
  grammar: [
    grammar(U, 1, { name: "N より / N の ほうが", form: "A は B より Adj; A より B の ほうが Adj", bn: "তুলনা: A は B より ～ = A, B-এর চেয়ে ...। \"কোনটা বেশি?\" — A と B と どちらが ～ですか / B の ほうが ～です।", en: "Compare: A は B より ～ = A is more ~ than B. Which: A と B と どちらが ～ですか — B の ほうが ～です.", whenToUse: "Comparing jobs, towns, before and now.",
      examples: [{ ja: "とうきょうは ダッカより さむいです。", bn: "টোকিও ঢাকার চেয়ে ঠান্ডা।", en: "Tokyo is colder than Dhaka.", kind: 'positive' }, { ja: "かんじは ひらがなほど かんたんじゃ ありません。", bn: "কাঞ্জি হিরাগানার মতো সহজ নয়।", en: "Kanji is not as easy as hiragana.", kind: 'negative' }, { ja: "なつと ふゆと どちらが すきですか。", bn: "গ্রীষ্ম আর শীতের মধ্যে কোনটা পছন্দ?", en: "Which do you like better, summer or winter?", kind: 'question' }],
      commonMistakes: ["Putting より on the wrong item: より follows the thing that is less."] }),
    grammar(U, 2, { name: "～ように なりました", form: "V-る / V-potential + ように なりました; V-なく なりました", bn: "～ように なりました = আগে পারতাম না/করতাম না, এখন পারি/করি (পরিবর্তন)। উল্টো: ～なく なりました।", en: "～ように なりました = came to (be able to) do: a change. Opposite: ～なく なりました (no longer).", whenToUse: "Talking about progress in Japanese and life.",
      examples: [{ ja: "かんじが よめるように なりました。", bn: "কাঞ্জি পড়তে পারছি এখন।", en: "I have become able to read kanji.", kind: 'positive' }, { ja: "さいきん、たばこを すわなく なりました。", bn: "ইদানীং আর ধূমপান করি না।", en: "Recently I stopped smoking.", kind: 'negative' }, { ja: "さしみが たべられるように なりましたか。", bn: "সাশিমি খেতে পারছেন এখন?", en: "Can you eat sashimi now?", kind: 'question' }],
      commonMistakes: ["Saying よめるに なりました: it is よめるように なりました."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Looking back", lines: [{ speaker: "たなか", ja: "ラヒムさん、にほんごが まえより ずっと じょうずに なりましたね。", bn: "রহিম সাহেব, জাপানি আগের চেয়ে অনেক ভালো হয়েছে।", en: "Rahim, your Japanese is much better than before." }, { speaker: "ラヒム", ja: "ありがとうございます。かんじも すこし よめるように なりました。", bn: "ধন্যবাদ। কাঞ্জিও একটু পড়তে পারছি।", en: "Thank you. I can read a bit of kanji now too." }, { speaker: "たなか", ja: "しごとは どうですか。", bn: "কাজ কেমন?", en: "How is work?" }, { speaker: "ラヒム", ja: "はじめは たいへんでしたが、いまでは ひとりで できるように なりました。", bn: "শুরুতে কঠিন ছিল, এখন একাই পারি।", en: "It was hard at first, but now I can do it alone." }] },
    { id: 'd2', title: "Which is better?", lines: [{ speaker: "たなか", ja: "バングラデシュと にほんと どちらが すみやすいですか。", bn: "বাংলাদেশ আর জাপানের মধ্যে কোথায় থাকা সহজ?", en: "Which is easier to live in, Bangladesh or Japan?" }, { speaker: "ラヒム", ja: "たべものは バングラデシュの ほうが いいですが、こうつうは にほんの ほうが べんりです。", bn: "খাবার বাংলাদেশেরটা ভালো, কিন্তু যাতায়াত জাপানে সুবিধাজনক।", en: "Food is better in Bangladesh, but transport is more convenient in Japan." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "とうきょうは ダッカ（　）さむいです。", ["より", "ほう", "ほど", "から"], 0, "চেয়ে = より।", "Than = より."),
    mcq(U, 2, 'grammar', 'grammar', "なつより ふゆの （　）が すきです。", ["ほう", "より", "ほど", "こと"], 0, "তুলনায় পছন্দ: ～の ほうが।", "Preference: ～の ほうが."),
    mcq(U, 3, 'grammar', 'grammar', "かんじが よめる（　）なりました。", ["ように", "ために", "そうに", "ことに"], 0, "পরিবর্তন: ～ように なりました।", "Change: ～ように なりました."),
    mcq(U, 4, 'grammar', 'grammar', "たばこを すわ（　）なりました。 (no longer)", ["なく", "ないように", "ないで", "なくて"], 0, "আর না = ～なく なりました।", "No longer = ～なく なりました."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is ごうかく?", ["passing an exam", "failing an exam", "taking an exam", "studying"], 0, "পরীক্ষায় উত্তীর্ণ।", "Passing."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is だんだん?", ["gradually", "suddenly", "always", "never"], 0, "ধীরে ধীরে।", "Gradually."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is せいかつ?", ["daily life", "work", "study", "health"], 0, "জীবনযাপন।", "Daily life."),
    mcq(U, 8, 'reading', 'reading', "Read: 「にほんに きた とき、ぜんぜん はなせませんでしたが、いまでは でんわで はなせるように なりました。」 What has changed?", ["The person can now speak on the phone.", "The person can no longer speak.", "The person still cannot speak at all.", "The person stopped using the phone."], 0, "এখন ফোনে কথা বলতে পারে।", "Can now speak on the phone."),
  ],
};
