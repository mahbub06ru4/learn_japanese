import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l35';
export const l35: Lesson = {
  id: U, unit: 35,
  objectives: ["Make the dictionary form of verbs", "Say what you can do with ～ことが できます", "Talk about your skills and licences"],
  vocabulary: [
    vocab(U, 1, "できます", "できます", "dekimasu", "পারি", "can, be able", "Verbs", ["にほんごが できます。", "জাপানি পারি।", "I can speak Japanese."]),
    vocab(U, 2, "うんてん", "うんてん", "unten", "গাড়ি চালানো", "driving", "Skills", ["うんてんが できます。", "গাড়ি চালাতে পারি।", "I can drive."]),
    vocab(U, 3, "めんきょ", "めんきょ", "menkyo", "লাইসেন্স", "licence", "Skills", ["うんてんめんきょが あります。", "ড্রাইভিং লাইসেন্স আছে।", "I have a driving licence."]),
    vocab(U, 4, "フォークリフト", "フォークリフト", "fōkurifuto", "ফর্কলিফট", "forklift", "Work", ["フォークリフトの うんてんが できます。", "ফর্কলিফট চালাতে পারি।", "I can drive a forklift."]),
    vocab(U, 5, "パソコン", "パソコン", "pasokon", "কম্পিউটার", "computer", "Things", ["パソコンを つかうことが できます。", "কম্পিউটার ব্যবহার করতে পারি।", "I can use a computer."]),
    vocab(U, 6, "ようせつ", "ようせつ", "yōsetsu", "ওয়েল্ডিং", "welding", "Work", ["ようせつが できます。", "ওয়েল্ডিং পারি।", "I can weld."]),
    vocab(U, 7, "ピアノ", "ピアノ", "piano", "পিয়ানো", "piano", "Leisure", ["ピアノを ひくことが できます。", "পিয়ানো বাজাতে পারি।", "I can play the piano."]),
    vocab(U, 8, "ひきます", "ひきます", "hikimasu", "বাজাই (বাদ্যযন্ত্র)", "play (an instrument)", "Verbs", ["ギターを ひきます。", "গিটার বাজাই।", "I play the guitar."]),
    vocab(U, 9, "すこし", "すこし", "sukoshi", "একটু", "a little", "Adverbs", ["にほんごが すこし できます。", "একটু জাপানি পারি।", "I can speak a little Japanese."]),
    vocab(U, 10, "ぜんぜん", "ぜんぜん", "zenzen", "একদম (না)", "not at all", "Adverbs", ["ぜんぜん できません。", "একদম পারি না।", "I cannot at all."]),
    vocab(U, 11, "じょうず", "じょうず", "jōzu", "দক্ষ", "good at", "Adjectives", ["りょうりが じょうずです。", "রান্নায় দক্ষ।", "I am good at cooking."]),
    vocab(U, 12, "へた", "へた", "heta", "অদক্ষ", "poor at", "Adjectives", ["うたが へたです。", "গানে কাঁচা।", "I am bad at singing."]),
  ],
  grammar: [
    grammar(U, 1, { name: "The dictionary form", form: "V-る (dictionary form)", bn: "অভিধান-রূপ: (১) গোদান: ます-এর আগের い-ধ্বনি → う-ধ্বনি (かきます → かく, のみます → のむ, かいます → かう)। (২) たべます → たべる, みます → みる। (৩) します → する, きます → くる।", en: "Dictionary form: godan verbs change the い-sound before ます to an う-sound (かく, のむ, かう). Ichidan: たべる, みる. Irregular: する, くる.", whenToUse: "Many patterns: ことが できます, ことが すきです, つもり, and plain speech.",
      examples: [{ ja: "かく、のむ、たべる、する、くる。", bn: "লেখা, পান করা, খাওয়া, করা, আসা।", en: "write, drink, eat, do, come (dictionary forms)", kind: 'positive' }, { ja: "みますは みく じゃ ありません。みる です。", bn: "みます-এর অভিধান-রূপ みく নয়, みる।", en: "The dictionary form of みます is みる, not みく.", kind: 'negative' }, { ja: "はなしますの じしょけいは なんですか。", bn: "はなします-এর অভিধান-রূপ কী?", en: "What is the dictionary form of はなします?", kind: 'question' }],
      commonMistakes: ["Saying たべるます: drop ます.", "Saying きる for きます (come): it is くる."] }),
    grammar(U, 2, { name: "～ことが できます", form: "V-る ことが できます / N が できます", bn: "অভিধান-রূপ + ことが できます = ...করতে পারি। বিশেষ্যের সাথে সরাসরি: N が できます (うんてんが できます)।", en: "Dictionary form + ことが できます = can do. With a noun: N が できます.", whenToUse: "Job interviews, CVs, telling your skills.",
      examples: [{ ja: "フォークリフトを うんてんすることが できます。", bn: "ফর্কলিফট চালাতে পারি।", en: "I can drive a forklift.", kind: 'positive' }, { ja: "かんじを かくことが まだ できません。", bn: "কাঞ্জি এখনও লিখতে পারি না।", en: "I cannot write kanji yet.", kind: 'negative' }, { ja: "なにが できますか。", bn: "কী কী পারেন?", en: "What can you do?", kind: 'question' }],
      commonMistakes: ["Saying N を できます: it is N が できます."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Job interview", lines: [{ speaker: "めんせつかん", ja: "どんな しごとが できますか。", bn: "কী ধরনের কাজ পারেন?", en: "What kind of work can you do?" }, { speaker: "ラヒム", ja: "ようせつが できます。フォークリフトの めんきょも あります。", bn: "ওয়েল্ডিং পারি। ফর্কলিফটের লাইসেন্সও আছে।", en: "I can weld. I also have a forklift licence." }, { speaker: "めんせつかん", ja: "にほんごは どうですか。", bn: "জাপানি কেমন?", en: "How is your Japanese?" }, { speaker: "ラヒム", ja: "すこし はなすことが できますが、かんじは まだ へたです。", bn: "একটু বলতে পারি, কিন্তু কাঞ্জিতে এখনও কাঁচা।", en: "I can speak a little, but I am still poor at kanji." }] },
    { id: 'd2', title: "Skills", lines: [{ speaker: "たなか", ja: "ラヒムさんは りょうりが じょうずですね。", bn: "রহিম সাহেব রান্নায় দক্ষ তো।", en: "You are good at cooking, Rahim." }, { speaker: "ラヒム", ja: "いいえ、まだまだです。", bn: "না, এখনও অনেক বাকি।", en: "No, not yet." }, { speaker: "たなか", ja: "ビリヤニを つくることが できますか。", bn: "বিরিয়ানি বানাতে পারেন?", en: "Can you make biryani?" }, { speaker: "ラヒム", ja: "はい、できます。こんど つくりますね。", bn: "জি, পারি। পরের বার বানাব।", en: "Yes, I can. I will make it next time." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "Dictionary form of のみます:", ["のむ", "のみる", "のまる", "のめ"], 0, "নিয়ম: み → む।", "み → む."),
    mcq(U, 2, 'grammar', 'grammar', "Dictionary form of きます (come):", ["くる", "きる", "こる", "かる"], 0, "ব্যতিক্রম: くる।", "Irregular: くる."),
    mcq(U, 3, 'grammar', 'grammar', "およぐ（　）が できます。", ["こと", "もの", "の を", "に"], 0, "ক্রিয়ার পরে こと।", "Add こと after the verb."),
    mcq(U, 4, 'grammar', 'grammar', "うんてん（　）できます。", ["が", "を", "で", "に"], 0, "বিশেষ্য + が できます।", "Noun + が できます."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is めんきょ?", ["licence", "skill", "experience", "certificate of work"], 0, "めんきょ = লাইসেন্স।", "めんきょ means licence."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is the opposite of じょうず?", ["へた", "すき", "きらい", "できる"], 0, "দক্ষ ↔ অদক্ষ (へた)।", "Good at ↔ poor at (へた)."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "ぜんぜん できません means:", ["I cannot at all.", "I can a little.", "I can well.", "I can now."], 0, "একদম পারি না।", "I cannot at all."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしは ようせつが できます。でも、うんてんは できません。」 What can the person do?", ["weld", "drive", "both weld and drive", "neither"], 0, "ওয়েল্ডিং পারে, চালাতে পারে না।", "Weld only."),
  ],
};
