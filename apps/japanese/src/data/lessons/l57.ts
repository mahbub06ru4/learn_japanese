import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l57';
export const l57: Lesson = {
  id: U, unit: 57,
  objectives: ["Ask for changes with ～く／に して ください", "Quote names with ～と いいます", "Use services such as a barber, a bank and a city office"],
  vocabulary: [
    vocab(U, 1, "びよういん", "びよういん", "biyōin", "বিউটি সেলুন", "hair salon", "Services", ["びよういんを よやくしました。", "সেলুনে বুক করেছি।", "I booked a hair salon."]),
    vocab(U, 2, "とこや", "とこや", "tokoya", "নাপিত", "barber", "Services", ["とこやで かみを きります。", "নাপিতের কাছে চুল কাটি।", "I get my hair cut at the barber's."]),
    vocab(U, 3, "かみ", "かみ", "kami", "চুল", "hair", "Body", ["かみを みじかく して ください。", "চুল ছোট করুন।", "Please cut my hair short."]),
    vocab(U, 4, "まえがみ", "まえがみ", "maegami", "সামনের চুল", "fringe", "Body", ["まえがみを すこし きって ください。", "সামনের চুল একটু কাটুন।", "Please trim my fringe a little."]),
    vocab(U, 5, "みじかい", "みじかい", "mijikai", "ছোট (দৈর্ঘ্যে)", "short", "Adjectives", ["みじかい かみが すきです。", "ছোট চুল পছন্দ।", "I like short hair."]),
    vocab(U, 6, "ながい", "ながい", "nagai", "লম্বা", "long", "Adjectives", ["すこし ながく して ください。", "একটু লম্বা রাখুন।", "Please leave it a little long."]),
    vocab(U, 7, "くやくしょ", "くやくしょ", "kuyakusho", "ওয়ার্ড অফিস", "ward office", "Services", ["くやくしょで じゅうしょを とどけます。", "ওয়ার্ড অফিসে ঠিকানা জমা দিই।", "I register my address at the ward office."]),
    vocab(U, 8, "まどぐち", "まどぐち", "madoguchi", "কাউন্টার", "counter, window", "Services", ["3ばんの まどぐちへ どうぞ。", "৩ নম্বর কাউন্টারে যান।", "Please go to counter 3."]),
    vocab(U, 9, "ぎんこう", "ぎんこう", "ginkō", "ব্যাংক", "bank", "Services", ["ぎんこうで こうざを つくります。", "ব্যাংকে অ্যাকাউন্ট খুলি।", "I open an account at the bank."]),
    vocab(U, 10, "こうざ", "こうざ", "kōza", "ব্যাংক অ্যাকাউন্ট", "bank account", "Services", ["こうざを ひらきたいんですが。", "অ্যাকাউন্ট খুলতে চাই।", "I would like to open an account."]),
    vocab(U, 11, "そうきん", "そうきん", "sōkin", "টাকা পাঠানো", "remittance", "Services", ["くにへ そうきんします。", "দেশে টাকা পাঠাই।", "I send money home."]),
    vocab(U, 12, "と いいます", "といいます", "to iimasu", "...বলে, ...নাম", "is called", "Grammar words", ["これは にほんごで なんと いいますか。", "এটাকে জাপানিতে কী বলে?", "What is this called in Japanese?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "～く／に して ください", form: "Adj-く して ください; Adj-な / N に して ください", bn: "পরিবর্তন চাইতে: い-বিশেষণ い → く して ください (みじかく), な-বিশেষণ/বিশেষ্য + に して ください (しずかに)।", en: "To ask for a change: い-adjectives → く して ください (みじかく); な-adjectives and nouns → に して ください (しずかに).", whenToUse: "Barber, restaurants, asking someone to change something.",
      examples: [{ ja: "まえがみを すこし みじかく して ください。", bn: "সামনের চুল একটু ছোট করুন।", en: "Please make my fringe a little shorter.", kind: 'positive' }, { ja: "あまり みじかく しないで ください。", bn: "খুব বেশি ছোট করবেন না।", en: "Please do not make it too short.", kind: 'negative' }, { ja: "おとを すこし ちいさく して くれませんか。", bn: "শব্দটা একটু কমাবেন?", en: "Could you turn the sound down a little?", kind: 'question' }],
      commonMistakes: ["Saying みじかいに して: it is みじかく して."] }),
    grammar(U, 2, { name: "～と いいます", form: "N は (Language で) なんと いいますか / A と いう N", bn: "নাম বা উক্তি উদ্ধৃত করতে と: これは にほんごで なんと いいますか। \"...নামের\" = ～と いう: ラヒムと いう ひと।", en: "Quote a name or word with と: なんと いいますか. \"Called ...\" = ～と いう: ラヒムと いう ひと.", whenToUse: "Learning new words; introducing yourself on the phone.",
      examples: [{ ja: "わたしは ラヒムと いいます。", bn: "আমার নাম রহিম।", en: "My name is Rahim.", kind: 'positive' }, { ja: "その ことばは しりません。", bn: "ওই শব্দটা জানি না।", en: "I do not know that word.", kind: 'negative' }, { ja: "これは にほんごで なんと いいますか。", bn: "এটাকে জাপানিতে কী বলে?", en: "What is this called in Japanese?", kind: 'question' }],
      commonMistakes: ["Saying なにと いいますか: it is なんと."] }),
  ],
  dialogues: [
    { id: 'd1', title: "At the barber", lines: [{ speaker: "りようし", ja: "きょうは どう しますか。", bn: "আজ কীভাবে কাটবেন?", en: "What would you like today?" }, { speaker: "ラヒム", ja: "まえがみを すこし みじかく して ください。うしろは あまり きらないで ください。", bn: "সামনের চুল একটু ছোট করুন। পিছনে বেশি কাটবেন না।", en: "A little shorter at the front, please. Not too much at the back." }, { speaker: "りようし", ja: "わかりました。", bn: "বুঝেছি।", en: "Certainly." }] },
    { id: 'd2', title: "At the bank", lines: [{ speaker: "ラヒム", ja: "すみません、こうざを ひらきたいんですが。", bn: "মাফ করবেন, অ্যাকাউন্ট খুলতে চাই।", en: "Excuse me, I would like to open an account." }, { speaker: "ぎんこういん", ja: "ざいりゅうカードと いんかんは ありますか。", bn: "রেসিডেন্স কার্ড আর সিল আছে?", en: "Do you have your residence card and seal?" }, { speaker: "ラヒム", ja: "いんかん…これは にほんごで なんと いいますか。", bn: "ইনকান... এটাকে জাপানিতে কী বলে?", en: "Inkan... what is this called in Japanese?" }, { speaker: "ぎんこういん", ja: "それは 「はんこ」とも いいます。", bn: "ওটাকে \"হানকো\"-ও বলে।", en: "It is also called \"hanko\"." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "かみを みじか（　）して ください。", ["く", "い", "に", "な"], 0, "い-বিশেষণ: く して।", "い-adjective: く して."),
    mcq(U, 2, 'grammar', 'grammar', "しずか（　）して ください。", ["に", "く", "な", "で"], 0, "な-বিশেষণ: に して।", "な-adjective: に して."),
    mcq(U, 3, 'grammar', 'grammar', "これは にほんごで （　）と いいますか。", ["なん", "なに", "どれ", "どう"], 0, "কী বলে = なんと।", "What = なんと."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is こうざ?", ["bank account", "remittance", "cash card", "bank book"], 0, "ব্যাংক অ্যাকাউন্ট।", "Bank account."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is まどぐち?", ["counter", "window seat", "queue", "form"], 0, "কাউন্টার।", "Counter."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is そうきん?", ["remittance", "withdrawal", "deposit", "loan"], 0, "টাকা পাঠানো।", "Remittance."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is くやくしょ?", ["ward office", "police station", "post office", "library"], 0, "ওয়ার্ড অফিস।", "Ward office."),
    mcq(U, 8, 'reading', 'reading', "Read: 「てんいん: ばんごうふだを とって、よばれたら 2ばんの まどぐちへ きて ください。」 What should you do?", ["take a number and go to counter 2 when called", "go to counter 2 now", "call number 2", "wait outside"], 0, "নম্বর নিয়ে ডাকলে ২ নম্বর কাউন্টারে।", "Take a number; go to counter 2 when called."),
  ],
};
