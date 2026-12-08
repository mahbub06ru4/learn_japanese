import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l34';
export const l34: Lesson = {
  id: U, unit: 34,
  objectives: ["Give a reason with ～から", "Join contrasting ideas with ～が", "Explain why you are absent or late"],
  vocabulary: [
    vocab(U, 1, "あたま", "あたま", "atama", "মাথা", "head", "Body", ["あたまが いたいです。", "মাথা ব্যথা।", "I have a headache."]),
    vocab(U, 2, "いたい", "いたい", "itai", "ব্যথা", "painful", "Health", ["おなかが いたいです。", "পেট ব্যথা।", "I have a stomach ache."]),
    vocab(U, 3, "かぜ", "かぜ", "kaze", "সর্দি-জ্বর", "a cold", "Health", ["かぜを ひきました。", "সর্দি লেগেছে।", "I caught a cold."]),
    vocab(U, 4, "ねつ", "ねつ", "netsu", "জ্বর", "fever", "Health", ["ねつが あります。", "জ্বর আছে।", "I have a fever."]),
    vocab(U, 5, "くすり", "くすり", "kusuri", "ওষুধ", "medicine", "Health", ["くすりを のみます。", "ওষুধ খাই।", "I take medicine."]),
    vocab(U, 6, "どうして", "どうして", "dōshite", "কেন", "why", "Questions", ["どうして やすみましたか。", "কেন ছুটি নিয়েছিলেন?", "Why were you absent?"]),
    vocab(U, 7, "ようじ", "ようじ", "yōji", "কাজ, প্রয়োজনীয় কাজ", "errand, something to do", "Daily life", ["ようじが あるから、かえります。", "কাজ আছে বলে ফিরে যাচ্ছি।", "I have something to do, so I am going home."]),
    vocab(U, 8, "でも", "でも", "demo", "কিন্তু", "but", "Connectors", ["でも、だいじょうぶです。", "কিন্তু ঠিক আছে।", "But it is all right."]),
    vocab(U, 9, "それで", "それで", "sorede", "সেজন্য", "so, therefore", "Connectors", ["それで おくれました。", "সেজন্য দেরি হয়েছে।", "That is why I was late."]),
    vocab(U, 10, "ちこくします", "ちこくします", "chikoku shimasu", "দেরিতে আসি", "be late (for work)", "Work", ["あした ちこくします。", "কাল দেরিতে আসব।", "I will be late tomorrow."]),
    vocab(U, 11, "やすみます", "やすみます", "yasumimasu", "ছুটি নিই", "take a day off", "Work", ["かぜで やすみます。", "সর্দির জন্য ছুটি নিচ্ছি।", "I am off with a cold."]),
    vocab(U, 12, "れんらく", "れんらく", "renraku", "যোগাযোগ, জানানো", "contact, notice", "Work", ["あとで れんらくします。", "পরে জানাব।", "I will contact you later."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～から (reason)", form: "Reason から、Result", bn: "কারণ + から = ...বলে, ...তাই। কারণ আগে, ফল পরে। ক্রিয়া, বিশেষণ বা です-এর পরে বসে। প্রশ্ন: どうしてですか — উত্তর: ～からです।", en: "Reason + から = because. Reason first, result after. It follows verbs, adjectives or です. Answer どうして with ～からです.", whenToUse: "Explaining an absence or a decision.",
      examples: [{ ja: "あたまが いたいから、きょうは やすみます。", bn: "মাথা ব্যথা বলে আজ ছুটি নিচ্ছি।", en: "I have a headache, so I am off today.", kind: 'positive' }, { ja: "いそがしいから、いきません。", bn: "ব্যস্ত, তাই যাচ্ছি না।", en: "I am busy, so I am not going.", kind: 'negative' }, { ja: "どうして ちこくしましたか。", bn: "কেন দেরি করলেন?", en: "Why were you late?", kind: 'question' }],
      commonMistakes: ["Putting から before the reason, as in English \"because\"."] }),
    grammar(U, 2, { name: "～が (but)", form: "Sentence 1 が、Sentence 2", bn: "～が = কিন্তু, দুটি বাক্য যোগ করে। কথা শুরু করার নরম ভূমিকাতেও: すみませんが…।", en: "～が = but, joining two sentences. Also a soft opener: すみませんが….", whenToUse: "Contrasting ideas; politely starting a request.",
      examples: [{ ja: "この みせは たかいですが、おいしいです。", bn: "এই দোকান দামি, কিন্তু সুস্বাদু।", en: "This place is expensive but tasty.", kind: 'positive' }, { ja: "ねつは ありますが、ひどくないです。", bn: "জ্বর আছে, কিন্তু বেশি না।", en: "I have a fever, but it is not bad.", kind: 'negative' }, { ja: "すみませんが、いま じかんが ありますか。", bn: "দুঃখিত, এখন সময় আছে?", en: "Excuse me, do you have time now?", kind: 'question' }],
      commonMistakes: ["Confusing this が with the subject particle が."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Calling in sick", lines: [{ speaker: "ラヒム", ja: "もしもし、ラヒムです。すみませんが、きょうは やすみます。", bn: "হ্যালো, রহিম বলছি। দুঃখিত, আজ ছুটি নিচ্ছি।", en: "Hello, it is Rahim. Sorry, I will be off today." }, { speaker: "はんちょう", ja: "どうしましたか。", bn: "কী হয়েছে?", en: "What is wrong?" }, { speaker: "ラヒム", ja: "ねつが あるから、びょういんへ いきます。", bn: "জ্বর আছে, তাই হাসপাতালে যাচ্ছি।", en: "I have a fever, so I am going to the hospital." }, { speaker: "はんちょう", ja: "わかりました。おだいじに。", bn: "বুঝেছি। ভালো থাকবেন।", en: "I see. Get well soon." }] },
    { id: 'd2', title: "Late again", lines: [{ speaker: "はんちょう", ja: "どうして ちこくしましたか。", bn: "কেন দেরি করলেন?", en: "Why were you late?" }, { speaker: "ラヒム", ja: "でんしゃが とまったからです。すみません。", bn: "ট্রেন থেমে গিয়েছিল বলে। দুঃখিত।", en: "Because the train stopped. I am sorry." }, { speaker: "はんちょう", ja: "そうですか。でも、つぎは れんらくして ください。", bn: "আচ্ছা। কিন্তু পরের বার জানাবেন।", en: "I see. But next time please let us know." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "あめです（　）、いきません。", ["から", "が", "と", "を"], 0, "কারণ: から।", "Reason: から."),
    mcq(U, 2, 'grammar', 'grammar', "たかいです（　）、おいしいです。", ["が", "から", "と", "に"], 0, "কিন্তু = が।", "But = が."),
    mcq(U, 3, 'grammar', 'grammar', "どうして やすみましたか。 — かぜ（　）。", ["だからです", "からです", "がです", "ですから か"], 0, "উত্তর: ～だからです।", "Answer: ～だからです."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is ねつ?", ["fever", "cough", "cold", "headache"], 0, "ねつ = জ্বর।", "ねつ means fever."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is どうして?", ["why", "how", "when", "where"], 0, "どうして = কেন।", "どうして means why."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is ちこくします?", ["be late", "be absent", "leave early", "work overtime"], 0, "ちこく = দেরিতে আসা।", "ちこく means being late."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What does おだいじに mean?", ["Get well soon.", "Good luck.", "Welcome back.", "Take care on your trip."], 0, "অসুস্থকে বলা: ভালো থাকবেন।", "Said to someone ill: Get well soon."),
    mcq(U, 8, 'reading', 'reading', "Read: 「きのうは ねつが あったから、しごとを やすみました。きょうは だいじょうぶです。」 What is true?", ["The person was off yesterday because of a fever.", "The person is off today.", "The person was late yesterday.", "The person has a fever today."], 0, "গতকাল জ্বর ছিল বলে ছুটি নিয়েছে।", "Off yesterday with a fever; fine today."),
  ],
};
