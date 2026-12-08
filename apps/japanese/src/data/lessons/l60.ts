import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l60';
export const l60: Lesson = {
  id: U, unit: 60,
  objectives: ["Make the volitional form of verbs", "Say what you are thinking of doing with ～と おもって います", "Talk about future plans and goals"],
  vocabulary: [
    vocab(U, 1, "しょうらい", "しょうらい", "shōrai", "ভবিষ্যৎ", "future", "Life", ["しょうらい みせを ひらきたいです。", "ভবিষ্যতে দোকান খুলতে চাই।", "In future I want to open a shop."]),
    vocab(U, 2, "ゆめ", "ゆめ", "yume", "স্বপ্ন", "dream", "Life", ["わたしの ゆめは かいごしに なることです。", "আমার স্বপ্ন কেয়ারগিভার হওয়া।", "My dream is to become a care worker."]),
    vocab(U, 3, "ひらきます", "ひらきます", "hirakimasu", "খুলি", "open (a business)", "Verbs", ["くにで みせを ひらきます。", "দেশে দোকান খুলব।", "I will open a shop in my country."]),
    vocab(U, 4, "おもいます", "おもいます", "omoimasu", "মনে করি", "think", "Verbs", ["いい かんがえだと おもいます。", "ভালো চিন্তা মনে হয়।", "I think it is a good idea."]),
    vocab(U, 5, "ちょきん", "ちょきん", "chokin", "সঞ্চয়", "savings", "Money", ["まいつき ちょきんして います。", "প্রতি মাসে সঞ্চয় করি।", "I save every month."]),
    vocab(U, 6, "しかく", "しかく", "shikaku", "যোগ্যতা সনদ", "qualification", "Work", ["しかくを とろうと おもって います。", "সনদ নেওয়ার কথা ভাবছি।", "I am thinking of getting a qualification."]),
    vocab(U, 7, "とくてい ぎのう", "とくていぎのう", "tokutei ginō", "নির্দিষ্ট দক্ষতা (SSW ভিসা)", "Specified Skilled Worker", "Work", ["とくてい ぎのうの しけんを うけます。", "SSW পরীক্ষা দেব।", "I will take the SSW exam."]),
    vocab(U, 8, "うけます", "うけます", "ukemasu", "দিই (পরীক্ষা)", "take (an exam)", "Study", ["らいげつ しけんを うけます。", "আগামী মাসে পরীক্ষা দেব।", "I will take the exam next month."]),
    vocab(U, 9, "もくひょう", "もくひょう", "mokuhyō", "লক্ষ্য", "goal", "Life", ["もくひょうは N3です。", "লক্ষ্য N3।", "My goal is N3."]),
    vocab(U, 10, "がんばります", "がんばります", "ganbarimasu", "চেষ্টা চালিয়ে যাই", "do one's best", "Verbs", ["これからも がんばります。", "সামনেও চেষ্টা চালিয়ে যাব।", "I will keep doing my best."]),
    vocab(U, 11, "かえります", "かえります", "kaerimasu", "ফিরে যাই", "go back", "Verbs", ["5ねんご くにへ かえろうと おもって います。", "৫ বছর পর দেশে ফেরার কথা ভাবছি।", "I am thinking of going home in five years."]),
    vocab(U, 12, "これから", "これから", "korekara", "এখন থেকে", "from now on", "Time", ["これから よろしく おねがいします。", "এখন থেকে পাশে থাকবেন।", "I look forward to working with you from now on."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Volitional form", form: "Godan: う → おう; Ichidan: る → よう; する → しよう; くる → こよう", bn: "ইচ্ছাসূচক রূপ (চলো ...করি): গোদান: অভিধান-রূপের শেষ う-ধ্বনি → お-ধ্বনি + う (いく → いこう, のむ → のもう); ইচিদান: る → よう (たべよう); する → しよう, くる → こよう। ましょう-এর কথ্য রূপ।", en: "Volitional (let us / I will): godan う-sound → お-sound + う (いこう, のもう); ichidan る → よう (たべよう); しよう, こよう. It is the casual form of ましょう.", whenToUse: "Casual suggestions; with と おもって います for plans.",
      examples: [{ ja: "いっしょに ひるごはんを たべよう。", bn: "চলো একসাথে দুপুরের খাবার খাই।", en: "Let us have lunch together.", kind: 'positive' }, { ja: "きょうは やめよう。", bn: "আজ থাক।", en: "Let us not today.", kind: 'negative' }, { ja: "あした どこへ いこうか。", bn: "কাল কোথায় যাব?", en: "Where shall we go tomorrow?", kind: 'question' }],
      commonMistakes: ["Saying いくよう: it is いこう."] }),
    grammar(U, 2, { name: "～と おもって います", form: "V-volitional と おもって います", bn: "ইচ্ছাসূচক রূপ + と おもって います = ...করার কথা ভাবছি (পরিকল্পনা, কিছুদিন ধরে)। つもりです-এর চেয়ে কম নিশ্চিত।", en: "Volitional + と おもって います = I am thinking of doing (a plan held for some time). Less fixed than つもりです.", whenToUse: "Interviews, talking about the future.",
      examples: [{ ja: "しょうらい くにで みせを ひらこうと おもって います。", bn: "ভবিষ্যতে দেশে দোকান খোলার কথা ভাবছি।", en: "I am thinking of opening a shop in my country in future.", kind: 'positive' }, { ja: "まだ かえろうとは おもって いません。", bn: "এখনও ফেরার কথা ভাবছি না।", en: "I am not thinking of going home yet.", kind: 'negative' }, { ja: "しょうらい なにを しようと おもって いますか。", bn: "ভবিষ্যতে কী করার কথা ভাবছেন?", en: "What are you thinking of doing in future?", kind: 'question' }],
      commonMistakes: ["Saying いきたいと おもって います is fine too, but it means \"want\"."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Future plans", lines: [{ speaker: "たなか", ja: "ラヒムさん、しょうらいの ゆめは なんですか。", bn: "রহিম সাহেব, ভবিষ্যতের স্বপ্ন কী?", en: "Rahim, what is your dream for the future?" }, { speaker: "ラヒム", ja: "5ねん ぐらい にほんで はたらいて、ちょきんしようと おもって います。", bn: "প্রায় ৫ বছর জাপানে কাজ করে সঞ্চয় করার কথা ভাবছি।", en: "I am thinking of working in Japan for about five years and saving." }, { speaker: "ラヒム", ja: "それから、くにで にほんりょうりの みせを ひらこうと おもって います。", bn: "তারপর দেশে জাপানি খাবারের দোকান খোলার কথা ভাবছি।", en: "Then I am thinking of opening a Japanese restaurant in my country." }, { speaker: "たなか", ja: "すてきな ゆめですね。がんばって ください。", bn: "সুন্দর স্বপ্ন। চেষ্টা চালিয়ে যান।", en: "What a lovely dream. Good luck." }] },
    { id: 'd2', title: "The next goal", lines: [{ speaker: "せんせい", ja: "つぎの もくひょうは なんですか。", bn: "পরবর্তী লক্ষ্য কী?", en: "What is your next goal?" }, { speaker: "ラヒム", ja: "とくてい ぎのうの しけんを うけようと おもって います。", bn: "SSW পরীক্ষা দেওয়ার কথা ভাবছি।", en: "I am thinking of taking the SSW exam." }, { speaker: "せんせい", ja: "いいですね。いっしょに べんきょうしましょう。", bn: "ভালো তো। একসাথে পড়ি চলুন।", en: "Great. Let us study together." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "Volitional of いく:", ["いこう", "いくよう", "いきよう", "いこ う よう"], 0, "নিয়ম: く → こう।", "く → こう."),
    mcq(U, 2, 'grammar', 'grammar', "Volitional of たべる:", ["たべよう", "たべろう", "たべこう", "たべおう"], 0, "ইচিদান: る → よう।", "Ichidan: る → よう."),
    mcq(U, 3, 'grammar', 'grammar', "Volitional of する:", ["しよう", "すよう", "しろう", "さよう"], 0, "ব্যতিক্রম: しよう।", "Irregular: しよう."),
    mcq(U, 4, 'grammar', 'grammar', "しょうらい みせを ひらこう（　）おもって います。", ["と", "を", "に", "が"], 0, "ইচ্ছাসূচক + と おもって います।", "Volitional + と おもって います."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is ちょきん?", ["savings", "salary", "tax", "loan"], 0, "সঞ্চয়।", "Savings."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is もくひょう?", ["goal", "dream", "plan", "result"], 0, "লক্ষ্য।", "Goal."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is しかく?", ["qualification", "exam", "certificate of residence", "licence plate"], 0, "যোগ্যতা সনদ।", "Qualification."),
    mcq(U, 8, 'reading', 'reading', "Read: 「らいねん N3を うけようと おもって います。それから、とくてい ぎのうの しかくを とりたいです。」 What is the person's first plan?", ["to take N3 next year", "to get SSW first", "to go home", "to open a shop"], 0, "আগামী বছর N3 দেওয়া।", "Take N3 next year."),
  ],
};
