import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l44';
export const l44: Lesson = {
  id: U, unit: 44,
  objectives: ["Explain your situation and ask politely with ～んですが", "Ask whether with ～か どうか", "Ask about joining a class"],
  vocabulary: [
    vocab(U, 1, "クラス", "クラス", "kurasu", "ক্লাস", "class", "Study", ["にほんごの クラスに はいりたいです。", "জাপানি ক্লাসে ভর্তি হতে চাই।", "I want to join a Japanese class."]),
    vocab(U, 2, "はいります", "はいります", "hairimasu", "ভর্তি হই, যোগ দিই", "join, enter", "Verbs", ["クラブに はいりました。", "ক্লাবে যোগ দিয়েছি।", "I joined a club."]),
    vocab(U, 3, "もうしこみ", "もうしこみ", "mōshikomi", "আবেদন, নিবন্ধন", "application", "Procedures", ["もうしこみは どこですか。", "আবেদন কোথায় করব?", "Where do I apply?"]),
    vocab(U, 4, "もうしこみます", "もうしこみます", "mōshikomimasu", "আবেদন করি", "apply", "Procedures", ["インターネットで もうしこみます。", "ইন্টারনেটে আবেদন করি।", "I apply online."]),
    vocab(U, 5, "むりょう", "むりょう", "muryō", "বিনামূল্যে", "free of charge", "Shopping", ["この クラスは むりょうです。", "এই ক্লাস বিনামূল্যে।", "This class is free."]),
    vocab(U, 6, "ボランティア", "ボランティア", "borantia", "স্বেচ্ছাসেবক", "volunteer", "People", ["ボランティアが おしえます。", "স্বেচ্ছাসেবক শেখান।", "Volunteers teach."]),
    vocab(U, 7, "こうみんかん", "こうみんかん", "kōminkan", "কমিউনিটি সেন্টার", "community centre", "Places", ["こうみんかんで クラスが あります。", "কমিউনিটি সেন্টারে ক্লাস আছে।", "There is a class at the community centre."]),
    vocab(U, 8, "しらべます", "しらべます", "shirabemasu", "খুঁজে দেখি", "look up, check", "Verbs", ["インターネットで しらべます。", "ইন্টারনেটে খুঁজি।", "I look it up online."]),
    vocab(U, 9, "わかりません", "わかりません", "wakarimasen", "বুঝি না, জানি না", "do not know, not understand", "Verbs", ["あいて いるか どうか わかりません。", "খালি আছে কি না জানি না।", "I do not know whether there is space."]),
    vocab(U, 10, "あいて います", "あいて います", "aite imasu", "খালি আছে", "be free (space)", "Verbs", ["せきが あいて います。", "আসন খালি আছে।", "There are seats available."]),
    vocab(U, 11, "しめきり", "しめきり", "shimekiri", "শেষ তারিখ", "deadline", "Procedures", ["しめきりは いつですか。", "শেষ তারিখ কবে?", "When is the deadline?"]),
    vocab(U, 12, "きょうしつ", "きょうしつ", "kyōshitsu", "শ্রেণিকক্ষ, ক্লাস", "classroom, class", "Study", ["にほんご きょうしつに かよって います。", "জাপানি ক্লাসে যাই।", "I attend a Japanese class."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～んですが", form: "Plain form + んですが (な-adj/N + なんですが)", bn: "～んですが = পরিস্থিতি ব্যাখ্যা করে নম্রভাবে কথা শুরু করা: にほんごの クラスに はいりたいんですが…। শ্রোতা বাকিটা বুঝে সাহায্য করে।", en: "～んですが explains your situation and politely opens a request: クラスに はいりたいんですが…. The listener fills in the rest.", whenToUse: "At a counter, office or shop when asking for help.",
      examples: [{ ja: "すみません、クラスに もうしこみたいんですが。", bn: "মাফ করবেন, ক্লাসে আবেদন করতে চাই...", en: "Excuse me, I would like to apply for a class.", kind: 'positive' }, { ja: "かんじが よめないんですが、てつだって くれませんか。", bn: "কাঞ্জি পড়তে পারি না, একটু সাহায্য করবেন?", en: "I cannot read the kanji; could you help me?", kind: 'negative' }, { ja: "どうしたんですか。", bn: "কী হয়েছে?", en: "What is the matter?", kind: 'question' }],
      commonMistakes: ["Overusing ～んです in every sentence sounds pushy."] }),
    grammar(U, 2, { name: "～か どうか", form: "Plain form + か どうか", bn: "～か どうか = ...কি না। হ্যাঁ/না প্রশ্নকে বাক্যের ভিতরে আনে: あいて いるか どうか しらべます।", en: "～か どうか = whether or not. It puts a yes/no question inside a sentence.", whenToUse: "Checking availability, asking for confirmation.",
      examples: [{ ja: "せきが あいて いるか どうか しらべます。", bn: "আসন খালি আছে কি না দেখছি।", en: "I will check whether there are seats.", kind: 'positive' }, { ja: "あした いけるか どうか まだ わかりません。", bn: "কাল যেতে পারব কি না এখনও জানি না।", en: "I do not know yet whether I can go tomorrow.", kind: 'negative' }, { ja: "むりょうか どうか しって いますか。", bn: "বিনামূল্যে কি না জানেন?", en: "Do you know whether it is free?", kind: 'question' }],
      commonMistakes: ["Saying あいて いますか どうか: use the plain form."] }),
  ],
  dialogues: [
    { id: 'd1', title: "At the community centre", lines: [{ speaker: "ラヒム", ja: "すみません、にほんごの クラスに はいりたいんですが。", bn: "মাফ করবেন, জাপানি ক্লাসে ভর্তি হতে চাই।", en: "Excuse me, I would like to join the Japanese class." }, { speaker: "うけつけ", ja: "はい。どようびの クラスですか。", bn: "জি। শনিবারের ক্লাস?", en: "Yes. The Saturday class?" }, { speaker: "ラヒム", ja: "はい。まだ せきが あいて いるか どうか おしえて ください。", bn: "জি। আসন খালি আছে কি না জানাবেন।", en: "Yes. Please tell me whether there are still places." }, { speaker: "うけつけ", ja: "しらべますね。…はい、あいて います。", bn: "দেখছি। ...জি, খালি আছে।", en: "Let me check. Yes, there are." }] },
    { id: 'd2', title: "The fee", lines: [{ speaker: "ラヒム", ja: "おかねは かかりますか。", bn: "টাকা লাগে?", en: "Does it cost money?" }, { speaker: "うけつけ", ja: "いいえ、むりょうです。ボランティアの せんせいが おしえます。", bn: "না, বিনামূল্যে। স্বেচ্ছাসেবক শিক্ষক শেখান।", en: "No, it is free. Volunteer teachers teach it." }, { speaker: "ラヒム", ja: "よかった。もうしこみます。", bn: "ভালো। আবেদন করছি।", en: "Great. I will apply." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "クラスに はいりたい（　）が…。", ["んです", "ので", "から", "のに"], 0, "নম্র ভূমিকা: ～んですが।", "Polite opener: ～んですが."),
    mcq(U, 2, 'grammar', 'grammar', "あいて いる（　）しらべます。", ["か どうか", "から", "ので", "けど"], 0, "কি না = か どうか।", "Whether = か どうか."),
    mcq(U, 3, 'grammar', 'grammar', "しずか（　）んですが…。", ["な", "だ", "の", "で"], 0, "な-বিশেষণ + なんです।", "な-adjective + なんです."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is むりょう?", ["free of charge", "expensive", "discount", "deposit"], 0, "むりょう = বিনামূল্যে।", "Free of charge."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is しめきり?", ["deadline", "opening day", "holiday", "fee"], 0, "しめきり = শেষ তারিখ।", "Deadline."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is こうみんかん?", ["community centre", "city office", "library", "school"], 0, "কমিউনিটি সেন্টার।", "Community centre."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is もうしこみます?", ["apply", "cancel", "pay", "join a club only"], 0, "আবেদন করি।", "Apply."),
    mcq(U, 8, 'reading', 'reading', "Read: 「にほんご きょうしつ: まいしゅう どようび 10じ〜12じ。むりょう。しめきり 4がつ 20にち。」 How much is it?", ["free", "1,000 yen", "it does not say", "20 yen"], 0, "むりょう = বিনামূল্যে।", "It is free."),
  ],
};
