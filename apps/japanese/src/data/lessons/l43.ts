import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l43';
export const l43: Lesson = {
  id: U, unit: 43,
  objectives: ["Make the potential form of verbs", "Say what you can and cannot do with it", "Talk about reading kanji and using Japanese"],
  vocabulary: [
    vocab(U, 1, "よめます", "よめます", "yomemasu", "পড়তে পারি", "can read", "Potential", ["かんじが すこし よめます。", "কাঞ্জি একটু পড়তে পারি।", "I can read a little kanji."]),
    vocab(U, 2, "かけます", "かけます", "kakemasu", "লিখতে পারি", "can write", "Potential", ["なまえが かけます。", "নাম লিখতে পারি।", "I can write my name."]),
    vocab(U, 3, "はなせます", "はなせます", "hanasemasu", "বলতে পারি", "can speak", "Potential", ["えいごが はなせます。", "ইংরেজি বলতে পারি।", "I can speak English."]),
    vocab(U, 4, "たべられます", "たべられます", "taberaremasu", "খেতে পারি", "can eat", "Potential", ["からい ものが たべられます。", "ঝাল খেতে পারি।", "I can eat spicy food."]),
    vocab(U, 5, "こられます", "こられます", "koraremasu", "আসতে পারি", "can come", "Potential", ["あしたは こられますか。", "কাল আসতে পারবেন?", "Can you come tomorrow?"]),
    vocab(U, 6, "かんじ", "かんじ", "kanji", "কাঞ্জি (চীনা অক্ষর)", "kanji", "Study", ["かんじは むずかしいです。", "কাঞ্জি কঠিন।", "Kanji is difficult."]),
    vocab(U, 7, "ひらがな", "ひらがな", "hiragana", "হিরাগানা", "hiragana", "Study", ["ひらがなは ぜんぶ よめます。", "সব হিরাগানা পড়তে পারি।", "I can read all hiragana."]),
    vocab(U, 8, "むずかしい", "むずかしい", "muzukashii", "কঠিন", "difficult", "Adjectives", ["この しごとは むずかしいです。", "এই কাজ কঠিন।", "This work is difficult."]),
    vocab(U, 9, "かんたん", "かんたん", "kantan", "সহজ", "easy", "Adjectives", ["かんたんな にほんごで はなして ください。", "সহজ জাপানিতে বলুন।", "Please speak in easy Japanese."]),
    vocab(U, 10, "しじ", "しじ", "shiji", "নির্দেশ", "instruction", "Work", ["しじが わかります。", "নির্দেশ বুঝি।", "I understand instructions."]),
    vocab(U, 11, "ひょうじ", "ひょうじ", "hyōji", "লেখা নোটিশ, চিহ্ন", "sign, label", "Work", ["この ひょうじが よめません。", "এই লেবেলটা পড়তে পারি না।", "I cannot read this label."]),
    vocab(U, 12, "ぜんぶ", "ぜんぶ", "zenbu", "সব", "all", "Adverbs", ["ぜんぶ わかりました。", "সব বুঝেছি।", "I understood everything."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Potential form", form: "Godan: う → える; Ichidan: る → られる; する → できる; くる → こられる", bn: "সম্ভাব্যরূপ (পারি): গোদান: অভিধান-রূপের শেষ う-ধ্বনি → え-ধ্বনি + る (よむ → よめる, かく → かける)। ইচিদান: る → られる (たべる → たべられる)। する → できる, くる → こられる। ভদ্র: ～ます।", en: "Potential: godan う-sound → え-sound + る (よめる, かける). Ichidan る → られる. する → できる, くる → こられる. Polite: ～ます.", whenToUse: "Talking about abilities, especially reading signs and labels.",
      examples: [{ ja: "かんじが 100ぐらい よめます。", bn: "প্রায় ১০০ কাঞ্জি পড়তে পারি।", en: "I can read about 100 kanji.", kind: 'positive' }, { ja: "まだ にほんごで でんわが できません。", bn: "এখনও জাপানিতে ফোনে কথা বলতে পারি না।", en: "I cannot use the phone in Japanese yet.", kind: 'negative' }, { ja: "この ひょうじが よめますか。", bn: "এই লেবেলটা পড়তে পারেন?", en: "Can you read this label?", kind: 'question' }],
      commonMistakes: ["Saying みれる in formal speech: write みられる."] }),
    grammar(U, 2, { name: "N が + potential", form: "N が V-potential", bn: "সম্ভাব্যরূপের সাথে কর্ম সাধারণত が নেয়: かんじが よめます। を-ও শোনা যায়, তবে পরীক্ষায় が নিরাপদ।", en: "With the potential form the object usually takes が: かんじが よめます. を is heard too, but が is safer in exams.", whenToUse: "Abilities.",
      examples: [{ ja: "さかなが たべられます。", bn: "মাছ খেতে পারি।", en: "I can eat fish.", kind: 'positive' }, { ja: "ぶたにくは たべられません。", bn: "শূকরের মাংস খাই না।", en: "I cannot eat pork.", kind: 'negative' }, { ja: "フォークリフトが うんてんできますか。", bn: "ফর্কলিফট চালাতে পারেন?", en: "Can you drive a forklift?", kind: 'question' }],
      commonMistakes: ["Using を everywhere: prefer が."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Reading labels", lines: [{ speaker: "はんちょう", ja: "この ひょうじが よめますか。", bn: "এই লেবেলটা পড়তে পারেন?", en: "Can you read this label?" }, { speaker: "ラヒム", ja: "すみません、かんじが よめません。", bn: "দুঃখিত, কাঞ্জি পড়তে পারি না।", en: "Sorry, I cannot read the kanji." }, { speaker: "はんちょう", ja: "「きけん」です。さわっては いけません。", bn: "\"বিপদ\"। হাত দেওয়া নিষেধ।", en: "It says \"danger\". Do not touch." }, { speaker: "ラヒム", ja: "わかりました。かんじを べんきょうします。", bn: "বুঝেছি। কাঞ্জি পড়ব।", en: "Understood. I will study kanji." }] },
    { id: 'd2', title: "Food", lines: [{ speaker: "たなか", ja: "ラヒムさんは なにが たべられませんか。", bn: "রহিম সাহেব কী খেতে পারেন না?", en: "What can you not eat, Rahim?" }, { speaker: "ラヒム", ja: "ぶたにくと おさけが だめです。", bn: "শূকরের মাংস আর মদ চলবে না।", en: "No pork and no alcohol." }, { speaker: "たなか", ja: "わかりました。とりにくは だいじょうぶですか。", bn: "বুঝেছি। মুরগির মাংস ঠিক আছে?", en: "OK. Is chicken all right?" }, { speaker: "ラヒム", ja: "はい、ハラールなら たべられます。", bn: "জি, হালাল হলে খেতে পারি।", en: "Yes, if it is halal." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "Potential of よむ:", ["よめる", "よまれる", "よみれる", "よむれる"], 0, "নিয়ম: む → める।", "む → める."),
    mcq(U, 2, 'grammar', 'grammar', "Potential of たべる:", ["たべられる", "たべれる だけ", "たべえる", "たべめる"], 0, "ইচিদান: る → られる।", "Ichidan: る → られる."),
    mcq(U, 3, 'grammar', 'grammar', "Potential of する:", ["できる", "しられる", "せる", "すれる"], 0, "ব্যতিক্রম: する → できる।", "する → できる."),
    mcq(U, 4, 'grammar', 'grammar', "かんじ（　）よめます。", ["が", "で", "に", "へ"], 0, "সম্ভাব্যরূপে সাধারণত が।", "Potential usually takes が."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is はなせます?", ["can speak", "can listen", "can read", "can write"], 0, "はなせます = বলতে পারি।", "Can speak."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is the opposite of むずかしい?", ["かんたん", "たいへん", "じょうず", "べんり"], 0, "কঠিন ↔ সহজ।", "Difficult ↔ easy (かんたん)."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is ひょうじ?", ["sign, label", "map", "receipt", "manual"], 0, "ひょうじ = লেবেল/চিহ্ন।", "A sign or label."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしは ひらがなと カタカナが よめますが、かんじは まだ よめません。」 What can the person read?", ["hiragana and katakana", "all kanji", "nothing", "only kanji"], 0, "হিরাগানা ও কাতাকানা।", "Hiragana and katakana."),
  ],
};
