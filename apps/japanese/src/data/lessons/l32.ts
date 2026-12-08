import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l32';
export const l32: Lesson = {
  id: U, unit: 32,
  objectives: ["Make the ない-form of verbs", "Ask someone not to do something with ～ないでください", "Understand warning signs and rules"],
  vocabulary: [
    vocab(U, 1, "ひじょうぐち", "ひじょうぐち", "hijōguchi", "জরুরি বহির্গমন", "emergency exit", "Signs", ["ひじょうぐちの まえに ものを おかないで ください。", "জরুরি বহির্গমনের সামনে জিনিস রাখবেন না।", "Do not put things in front of the emergency exit."]),
    vocab(U, 2, "さわります", "さわります", "sawarimasu", "স্পর্শ করি", "touch", "Verbs", ["きかいに さわらないで ください。", "যন্ত্রে হাত দেবেন না।", "Please do not touch the machine."]),
    vocab(U, 3, "はしります", "はしります", "hashirimasu", "দৌড়াই", "run", "Verbs", ["ろうかを はしらないで ください。", "বারান্দায় দৌড়াবেন না।", "Please do not run in the corridor."]),
    vocab(U, 4, "わすれます", "わすれます", "wasuremasu", "ভুলে যাই", "forget", "Verbs", ["かぎを わすれないで ください。", "চাবি ভুলবেন না।", "Please do not forget your key."]),
    vocab(U, 5, "すてます", "すてます", "sutemasu", "ফেলি (ময়লা)", "throw away", "Verbs", ["ここに ごみを すてないで ください。", "এখানে ময়লা ফেলবেন না।", "Please do not throw rubbish here."]),
    vocab(U, 6, "ごみ", "ごみ", "gomi", "ময়লা, আবর্জনা", "rubbish", "Daily life", ["ごみは あさ だします。", "ময়লা সকালে বের করি।", "I put out the rubbish in the morning."]),
    vocab(U, 7, "しんぱいします", "しんぱいします", "shinpai shimasu", "চিন্তা করি", "worry", "Verbs", ["しんぱいしないで ください。", "চিন্তা করবেন না।", "Please do not worry."]),
    vocab(U, 8, "おくれます", "おくれます", "okuremasu", "দেরি করি", "be late", "Verbs", ["じかんに おくれないで ください。", "সময়ে দেরি করবেন না।", "Please do not be late."]),
    vocab(U, 9, "むりを します", "むりを します", "muri o shimasu", "সাধ্যের বেশি করি", "overdo it", "Expressions", ["むりを しないで ください。", "জোর করে বেশি করবেন না।", "Please do not overdo it."]),
    vocab(U, 10, "おおきい こえ", "おおきい こえ", "ōkii koe", "জোরে আওয়াজ", "loud voice", "Expressions", ["おおきい こえで はなさないで ください。", "জোরে কথা বলবেন না।", "Please do not speak loudly."]),
    vocab(U, 11, "きけん", "きけん", "kiken", "বিপদ", "danger", "Signs", ["きけんです。はいらないで ください。", "বিপদ। ঢুকবেন না।", "Danger. Do not enter."]),
    vocab(U, 12, "ちゅうい", "ちゅうい", "chūi", "সতর্কতা", "caution", "Signs", ["あしもとに ちゅういして ください。", "পায়ের দিকে খেয়াল রাখুন।", "Watch your step."]),
  ],
  grammar: [
    grammar(U, 1, { name: "The ない-form", form: "V-ない", bn: "ない-রূপ: (১) গোদান ক্রিয়া: ます-এর আগের い-ধ্বনি → あ-ধ্বনি + ない (かきます → かかない, のみます → のまない); い দিয়ে শেষ হলে → わない (かいます → かわない)। (২) たべます, みます → ます সরিয়ে ない। (৩) します → しない, きます → こない।", en: "ない-form: godan verbs change the い-sound before ます to an あ-sound + ない (かかない, のまない); い becomes わ (かわない). Ichidan verbs drop ます + ない. します → しない, きます → こない.", whenToUse: "Negative requests, and later must / need not patterns.",
      examples: [{ ja: "かかない、のまない、たべない、しない。", bn: "না লিখে, না পান করে, না খেয়ে, না করে।", en: "not write, not drink, not eat, not do (ない-forms)", kind: 'positive' }, { ja: "かうは かいない じゃ ありません。かわない です。", bn: "かう-এর ない-রূপ かいない নয়, かわない।", en: "The ない-form of かう is かわない, not かいない.", kind: 'negative' }, { ja: "きますの ないけいは なんですか。", bn: "きます-এর ない-রূপ কী?", en: "What is the ない-form of きます?", kind: 'question' }],
      commonMistakes: ["Saying かいない for かう: it is かわない.", "Saying きない for くる: it is こない."] }),
    grammar(U, 2, { name: "～ないでください", form: "V-ない で ください", bn: "ない-রূপ + で ください = অনুগ্রহ করে ...করবেন না। সতর্কতা ও নিয়মে খুব প্রচলিত।", en: "ない-form + で ください = please do not. Common in rules and warnings.", whenToUse: "Safety rules, dormitory rules, being kind (しんぱいしないで).",
      examples: [{ ja: "ここで しゃしんを とらないで ください。", bn: "এখানে ছবি তুলবেন না।", en: "Please do not take photos here.", kind: 'positive' }, { ja: "しんぱいしないで ください。だいじょうぶです。", bn: "চিন্তা করবেন না। ঠিক আছে।", en: "Please do not worry. It is all right.", kind: 'negative' }, { ja: "ここに おかないで くださいませんか。", bn: "এখানে না রাখলে হয় না?", en: "Could you not put it here?", kind: 'question' }],
      commonMistakes: ["Saying たべてないで: it is たべないで."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Safety talk", lines: [{ speaker: "はんちょう", ja: "この きかいに さわらないで ください。きけんです。", bn: "এই যন্ত্রে হাত দেবেন না। বিপদ।", en: "Do not touch this machine. It is dangerous." }, { speaker: "ラヒム", ja: "はい。どこで まちますか。", bn: "জি। কোথায় অপেক্ষা করব?", en: "Yes. Where should I wait?" }, { speaker: "はんちょう", ja: "きいろい せんの なかに いて ください。はしらないで くださいね。", bn: "হলুদ দাগের ভিতরে থাকুন। দৌড়াবেন না।", en: "Stay inside the yellow line. Do not run." }] },
    { id: 'd2', title: "Feeling ill", lines: [{ speaker: "ラヒム", ja: "すみません、きょうは ちょっと あたまが いたいです。", bn: "দুঃখিত, আজ একটু মাথা ব্যথা।", en: "Sorry, I have a bit of a headache today." }, { speaker: "たなか", ja: "むりを しないで ください。やすんで ください。", bn: "জোর করবেন না। বিশ্রাম নিন।", en: "Do not overdo it. Please rest." }, { speaker: "ラヒム", ja: "ありがとうございます。", bn: "ধন্যবাদ।", en: "Thank you." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "ない-form of のみます:", ["のまない", "のみない", "のむない", "のめない"], 0, "নিয়ম: み → ま + ない।", "み → ま + ない."),
    mcq(U, 2, 'grammar', 'grammar', "ない-form of かいます (buy):", ["かわない", "かいない", "かあない", "かかない"], 0, "নিয়ম: い → わ + ない।", "い → わ + ない."),
    mcq(U, 3, 'grammar', 'grammar', "ない-form of きます (come):", ["こない", "きない", "くない", "かない"], 0, "ব্যতিক্রম: こない।", "Irregular: こない."),
    mcq(U, 4, 'grammar', 'grammar', "ここに すわら（　）ください。", ["ないで", "なくて", "ないの", "ないに"], 0, "নিষেধ অনুরোধ: ～ないで ください।", "Please do not: ～ないで ください."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What does きけん mean?", ["danger", "caution", "exit", "entrance"], 0, "きけん = বিপদ।", "きけん means danger."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is すてます?", ["throw away", "pick up", "carry", "forget"], 0, "すてます = ফেলে দিই।", "すてます means throw away."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is しんぱいしないで ください?", ["Please do not worry.", "Please be careful.", "Please do not run.", "Please do not forget."], 0, "চিন্তা করবেন না।", "Please do not worry."),
    mcq(U, 8, 'reading', 'reading', "Read: 「ろうかを はしらないで ください。おおきい こえで はなさないで ください。」 What two things are not allowed?", ["running and speaking loudly", "smoking and eating", "running and sitting", "taking photos and speaking"], 0, "দৌড়ানো ও জোরে কথা বলা নিষেধ।", "Running and speaking loudly."),
  ],
};
