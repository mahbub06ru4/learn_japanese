import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l41';
export const l41: Lesson = {
  id: U, unit: 41,
  objectives: ["Give reasons politely with ～ので", "Use plain forms before ので", "Call to say you will be late"],
  vocabulary: [
    vocab(U, 1, "みち", "みち", "michi", "রাস্তা", "road, way", "Places", ["みちが こんでいます。", "রাস্তায় যানজট।", "The road is crowded."]),
    vocab(U, 2, "まよいます", "まよいます", "mayoimasu", "পথ হারাই", "get lost", "Verbs", ["みちに まよいました。", "পথ হারিয়েছি।", "I got lost."]),
    vocab(U, 3, "おくれます", "おくれます", "okuremasu", "দেরি হয়", "be late", "Verbs", ["10ぷん おくれます。", "১০ মিনিট দেরি হবে।", "I will be 10 minutes late."]),
    vocab(U, 4, "じこ", "じこ", "jiko", "দুর্ঘটনা", "accident", "Transport", ["じこが ありました。", "দুর্ঘটনা ঘটেছে।", "There was an accident."]),
    vocab(U, 5, "こんでいます", "こんでいます", "konde imasu", "ভিড়, যানজট", "be crowded", "Transport", ["でんしゃが こんでいます。", "ট্রেনে ভিড়।", "The train is crowded."]),
    vocab(U, 6, "とまります", "とまります", "tomarimasu", "থেমে যায়", "stop", "Transport", ["でんしゃが とまりました。", "ট্রেন থেমে গেছে।", "The train stopped."]),
    vocab(U, 7, "まにあいます", "まにあいます", "maniaimasu", "সময়মতো পৌঁছাই", "be in time", "Time", ["かいぎに まにあいます。", "মিটিংয়ে সময়মতো পৌঁছাব।", "I will make the meeting."]),
    vocab(U, 8, "もうしわけありません", "もうしわけありません", "mōshiwake arimasen", "অত্যন্ত দুঃখিত", "I am very sorry", "Expressions", ["おくれて、もうしわけありません。", "দেরি হওয়ায় অত্যন্ত দুঃখিত।", "I am very sorry for being late."]),
    vocab(U, 9, "さきに", "さきに", "saki ni", "আগে", "first, ahead", "Adverbs", ["さきに はじめて ください。", "আগে শুরু করুন।", "Please start first."]),
    vocab(U, 10, "あと", "あと", "ato", "আরও, বাকি", "more (time)", "Time", ["あと 15ふんで つきます。", "আরও ১৫ মিনিটে পৌঁছাব।", "I will arrive in 15 more minutes."]),
    vocab(U, 11, "つきます", "つきます", "tsukimasu", "পৌঁছাই", "arrive", "Verbs", ["えきに つきました。", "স্টেশনে পৌঁছেছি।", "I have arrived at the station."]),
    vocab(U, 12, "ねぼう", "ねぼう", "nebō", "দেরিতে ঘুম থেকে ওঠা", "oversleeping", "Daily life", ["ねぼうしました。", "দেরিতে ঘুম ভেঙেছে।", "I overslept."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～ので", form: "Plain form ので", bn: "ので = যেহেতু, ...বলে (から-এর চেয়ে নম্র ও বস্তুনিষ্ঠ)। ঊর্ধ্বতনের কাছে কারণ বলতে ভালো। な-বিশেষণ ও বিশেষ্যের পরে なので।", en: "ので = because, softer and more objective than から. Good for explaining to superiors. After な-adjectives and nouns: なので.", whenToUse: "Apologising and explaining at work.",
      examples: [{ ja: "でんしゃが とまったので、おくれます。", bn: "ট্রেন থেমে গেছে বলে দেরি হবে।", en: "The train stopped, so I will be late.", kind: 'positive' }, { ja: "からだの ちょうしが よくないので、きょうは いけません。", bn: "শরীর ভালো না বলে আজ যেতে পারব না।", en: "I do not feel well, so I cannot go today.", kind: 'negative' }, { ja: "みちが こんでいるので、タクシーは やめませんか。", bn: "রাস্তায় যানজট বলে ট্যাক্সি বাদ দেবেন?", en: "The roads are busy, so shall we skip the taxi?", kind: 'question' }],
      commonMistakes: ["Saying あめだので: it is あめなので."] }),
    grammar(U, 2, { name: "Plain forms before ので", form: "V-る / V-ない / V-た / Adj-い / N な + ので", bn: "ので-এর আগে সাধারণ রূপ: いく, いかない, いった, いい, しずかな, あめな। ভদ্র রূপ (ます) ব্যবহার করলে খুব আনুষ্ঠানিক শোনায়।", en: "Before ので use plain forms: いく, いかない, いった, いい, しずかな, あめな. Using ます there is very formal.", whenToUse: "Joining a reason and a result smoothly.",
      examples: [{ ja: "ねぼうしたので、ちこくしました。", bn: "দেরিতে ঘুম ভাঙায় দেরি হয়েছে।", en: "I overslept, so I was late.", kind: 'positive' }, { ja: "じかんが ないので、ひるごはんは たべません。", bn: "সময় নেই বলে দুপুরের খাবার খাব না।", en: "I have no time, so I will skip lunch.", kind: 'negative' }, { ja: "あしたは やすみなので、どこか いきませんか。", bn: "কাল ছুটি, কোথাও যাবেন?", en: "Tomorrow is a day off, so shall we go somewhere?", kind: 'question' }],
      commonMistakes: ["Saying いいなので: い-adjectives take no な."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Running late", lines: [{ speaker: "ラヒム", ja: "もしもし、ラヒムです。みちに まよったので、すこし おくれます。", bn: "হ্যালো, রহিম। পথ হারিয়েছি বলে একটু দেরি হবে।", en: "Hello, it is Rahim. I got lost, so I will be a little late." }, { speaker: "はんちょう", ja: "いま どこですか。", bn: "এখন কোথায়?", en: "Where are you now?" }, { speaker: "ラヒム", ja: "えきの まえです。あと 15ふんで つきます。", bn: "স্টেশনের সামনে। আরও ১৫ মিনিটে পৌঁছাব।", en: "In front of the station. I will be there in 15 minutes." }, { speaker: "はんちょう", ja: "わかりました。きを つけて きて ください。", bn: "বুঝেছি। সাবধানে আসুন।", en: "OK. Come carefully." }] },
    { id: 'd2', title: "Apologising", lines: [{ speaker: "ラヒム", ja: "おくれて、もうしわけありません。じこで でんしゃが とまったので…。", bn: "দেরির জন্য দুঃখিত। দুর্ঘটনায় ট্রেন থেমে গিয়েছিল...", en: "I am very sorry for being late. The train stopped because of an accident." }, { speaker: "はんちょう", ja: "そうですか。たいへんでしたね。", bn: "তাই? কষ্ট হয়েছে তো।", en: "I see. That must have been hard." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "あめ（　）、でかけません。", ["なので", "だので", "ので の", "のでな"], 0, "বিশেষ্য + なので।", "Noun + なので."),
    mcq(U, 2, 'grammar', 'grammar', "Which is more polite to a boss?", ["おくれたので、すみません。", "おくれたから、すみません。", "おくれた、すみません。", "おくれて から、すみません。"], 0, "ঊর্ধ্বতনের কাছে ので ভালো।", "ので is better with a boss."),
    mcq(U, 3, 'grammar', 'grammar', "いい（　）、かいます。", ["ので", "なので", "だので", "くので"], 0, "い-বিশেষণ + ので (な ছাড়া)।", "い-adjective + ので (no な)."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is まよいます in みちに まよいます?", ["get lost", "be late", "turn", "wait"], 0, "পথ হারানো।", "Get lost."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is まにあいます?", ["be in time", "be late", "start", "stop"], 0, "সময়মতো পৌঁছানো।", "Be in time."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is もうしわけありません?", ["I am very sorry.", "Thank you very much.", "Excuse me for going first.", "Nice to meet you."], 0, "অত্যন্ত দুঃখিত।", "I am very sorry."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is ねぼう?", ["oversleeping", "getting lost", "missing a train", "a holiday"], 0, "দেরিতে ওঠা।", "Oversleeping."),
    mcq(U, 8, 'reading', 'reading', "Read: 「じこで みちが こんでいるので、かいぎに まにあいません。さきに はじめて ください。」 What does the writer ask?", ["to start the meeting without them", "to wait for them", "to cancel the meeting", "to call a taxi"], 0, "আগে শুরু করতে বলছে।", "To start without them."),
  ],
};
