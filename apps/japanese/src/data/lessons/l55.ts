import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l55';
export const l55: Lesson = {
  id: U, unit: 55,
  objectives: ["Ask for advice with ～たら いいですか", "Talk about conditions with ～ば", "Learn manners for annual events"],
  vocabulary: [
    vocab(U, 1, "しょうがつ", "しょうがつ", "shōgatsu", "জাপানি নববর্ষ", "New Year", "Annual events", ["しょうがつは やすみです。", "নববর্ষে ছুটি।", "We are off at New Year."]),
    vocab(U, 2, "おせいぼ", "おせいぼ", "oseibo", "বছর শেষের উপহার", "year-end gift", "Annual events", ["おせいぼを おくります。", "বছর শেষের উপহার পাঠাই।", "I send a year-end gift."]),
    vocab(U, 3, "ねんがじょう", "ねんがじょう", "nengajō", "নববর্ষের কার্ড", "New Year card", "Annual events", ["ねんがじょうを かきます。", "নববর্ষের কার্ড লিখি।", "I write New Year cards."]),
    vocab(U, 4, "けっこんしき", "けっこんしき", "kekkonshiki", "বিয়ের অনুষ্ঠান", "wedding", "Annual events", ["けっこんしきに しょうたいされました。", "বিয়েতে দাওয়াত পেয়েছি।", "I was invited to a wedding."]),
    vocab(U, 5, "おいわい", "おいわい", "oiwai", "অভিনন্দন উপহার", "celebration gift", "Annual events", ["おいわいを わたします。", "অভিনন্দন উপহার দিই।", "I hand over a gift."]),
    vocab(U, 6, "ふく", "ふく", "fuku", "পোশাক", "clothes", "Daily life", ["どんな ふくを きたら いいですか。", "কী পোশাক পরব?", "What should I wear?"]),
    vocab(U, 7, "きます", "きます", "kimasu", "পরি (জামা)", "wear (on the body)", "Verbs", ["スーツを きます。", "স্যুট পরি।", "I wear a suit."]),
    vocab(U, 8, "マナー", "マナー", "manā", "আদবকায়দা", "manners", "Daily life", ["にほんの マナーを ならいます。", "জাপানের আদবকায়দা শিখি।", "I learn Japanese manners."]),
    vocab(U, 9, "あいさつ", "あいさつ", "aisatsu", "অভিবাদন", "greeting", "Expressions", ["しょうがつの あいさつを します。", "নববর্ষের অভিবাদন জানাই।", "I give New Year greetings."]),
    vocab(U, 10, "あけまして おめでとう ございます", "あけまして おめでとう ございます", "akemashite omedetō gozaimasu", "শুভ নববর্ষ", "Happy New Year", "Expressions", ["あけまして おめでとう ございます。", "শুভ নববর্ষ।", "Happy New Year."]),
    vocab(U, 11, "しょうたい", "しょうたい", "shōtai", "দাওয়াত", "invitation", "Annual events", ["しょうたいじょうが きました。", "দাওয়াতপত্র এসেছে।", "An invitation came."]),
    vocab(U, 12, "しろ", "しろ", "shiro", "সাদা", "white", "Colours", ["けっこんしきで しろい ふくは きない ほうが いいです。", "বিয়েতে সাদা পোশাক না পরাই ভালো।", "You had better not wear white at a wedding."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～たら いいですか", form: "V-たら いいですか", bn: "た-রূপ + ら いいですか = কী করলে ভালো হয়? (পরামর্শ চাওয়া)। প্রশ্নবোধক শব্দের সাথে: なにを もって いったら いいですか।", en: "た-form + ら いいですか = What should I do? Use with question words: なにを もって いったら いいですか.", whenToUse: "Asking a Japanese friend or boss for advice.",
      examples: [{ ja: "けっこんしきに なにを きて いったら いいですか。", bn: "বিয়েতে কী পরে যাব?", en: "What should I wear to the wedding?", kind: 'positive' }, { ja: "そんなに しんぱいしなくても いいですよ。", bn: "এত চিন্তা করার দরকার নেই।", en: "You do not need to worry so much.", kind: 'negative' }, { ja: "おいわいは いくら つつんだら いいですか。", bn: "অভিনন্দন উপহারে কত টাকা দেব?", en: "How much money should I put in the gift envelope?", kind: 'question' }],
      commonMistakes: ["Saying いけば いいですか is also fine, but たら is the most common in speech."] }),
    grammar(U, 2, { name: "～ば (conditional)", form: "Godan: う → え + ば; Ichidan: る → れば; Adj-い → ければ; N/な → なら", bn: "～ば = যদি ...হয় (শর্ত)। গোদান: う-ধ্বনি → え-ধ্বনি + ば (いけば, よめば); ইচিদান: る → れば (みれば); い-বিশেষণ: い → ければ (やすければ); বিশেষ্য ও な-বিশেষণ: なら।", en: "～ば = if (a condition). Godan: え-sound + ば (いけば); ichidan: れば; い-adjectives: ければ; nouns and な-adjectives: なら.", whenToUse: "Advice, instructions, general conditions.",
      examples: [{ ja: "わからなければ、きいて ください。", bn: "না বুঝলে জিজ্ঞাসা করুন।", en: "If you do not understand, please ask.", kind: 'positive' }, { ja: "いそがしければ、こなくても いいです。", bn: "ব্যস্ত থাকলে না এলেও চলবে।", en: "If you are busy, you do not have to come.", kind: 'negative' }, { ja: "どう すれば いいですか。", bn: "কী করলে ভালো হয়?", en: "What should I do?", kind: 'question' }],
      commonMistakes: ["Saying いいば: it is よければ."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Wedding manners", lines: [{ speaker: "ラヒム", ja: "たなかさん、どうりょうの けっこんしきに しょうたいされました。どんな ふくを きたら いいですか。", bn: "তানাকা সাহেব, সহকর্মীর বিয়েতে দাওয়াত পেয়েছি। কী পোশাক পরব?", en: "Mr Tanaka, I was invited to a colleague's wedding. What should I wear?" }, { speaker: "たなか", ja: "くろい スーツが いいですよ。しろい ネクタイを すれば だいじょうぶです。", bn: "কালো স্যুট ভালো। সাদা টাই পরলেই চলবে।", en: "A black suit is good. A white tie and you will be fine." }, { speaker: "ラヒム", ja: "おいわいは どう すれば いいですか。", bn: "উপহারের ব্যাপারে কী করব?", en: "What should I do about the gift?" }, { speaker: "たなか", ja: "ごしゅうぎぶくろに いれて わたします。", bn: "বিশেষ খামে ভরে দেবেন।", en: "You put money in a special envelope and hand it over." }] },
    { id: 'd2', title: "New Year", lines: [{ speaker: "ラヒム", ja: "あけまして おめでとう ございます。", bn: "শুভ নববর্ষ।", en: "Happy New Year." }, { speaker: "たなか", ja: "おめでとう ございます。ことしも よろしく おねがいします。", bn: "শুভ নববর্ষ। এ বছরও পাশে থাকবেন।", en: "Happy New Year. I look forward to working with you this year too." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "なにを きて いっ（　）いいですか。", ["たら", "ても", "ては", "たり"], 0, "পরামর্শ চাওয়া: ～たら いいですか।", "Asking advice: ～たら いいですか."),
    mcq(U, 2, 'grammar', 'grammar', "ば-form of いく:", ["いけば", "いくば", "いかば", "いきば"], 0, "নিয়ম: く → けば।", "く → けば."),
    mcq(U, 3, 'grammar', 'grammar', "ば-form of やすい:", ["やすければ", "やすいば", "やすくば", "やすれば"], 0, "নিয়ম: い → ければ।", "い → ければ."),
    mcq(U, 4, 'grammar', 'grammar', "ば-form of いい:", ["よければ", "いければ", "いいば", "よいば かり"], 0, "ব্যতিক্রম: よければ।", "Irregular: よければ."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is ねんがじょう?", ["New Year card", "year-end gift", "wedding card", "Christmas card"], 0, "নববর্ষের কার্ড।", "New Year card."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is マナー?", ["manners", "menu", "matter", "manager"], 0, "মানা = আদবকায়দা।", "Manners."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "The New Year greeting is:", ["あけまして おめでとう ございます", "おつかれさまです", "いただきます", "おだいじに"], 0, "শুভ নববর্ষ।", "Happy New Year."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わからない ことが あれば、いつでも きいて ください。」 What does it mean?", ["If there is anything you do not understand, ask any time.", "Do not ask questions.", "Ask only in the morning.", "Everything is clear."], 0, "না বুঝলে যেকোনো সময় জিজ্ঞাসা করুন।", "Ask any time."),
  ],
};
