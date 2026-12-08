import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l56';
export const l56: Lesson = {
  id: U, unit: 56,
  objectives: ["Express regret with ～て しまいました", "Say something is easy or hard to do with ～やすい／～にくい", "Shop wisely with points and returns"],
  vocabulary: [
    vocab(U, 1, "ポイントカード", "ポイントカード", "pointo kādo", "পয়েন্ট কার্ড", "points card", "Shopping", ["ポイントカードを わすれて しまいました。", "পয়েন্ট কার্ড ভুলে ফেলেছি।", "I forgot my points card."]),
    vocab(U, 2, "へんぴん", "へんぴん", "henpin", "পণ্য ফেরত", "return (of goods)", "Shopping", ["へんぴんできますか。", "ফেরত দেওয়া যাবে?", "Can I return it?"]),
    vocab(U, 3, "こうかん", "こうかん", "kōkan", "বদল", "exchange", "Shopping", ["サイズを こうかんしたいです。", "সাইজ বদলাতে চাই।", "I want to exchange the size."]),
    vocab(U, 4, "わりびき", "わりびき", "waribiki", "ছাড়", "discount", "Shopping", ["3わりびきです。", "৩০% ছাড়।", "It is 30% off."]),
    vocab(U, 5, "セール", "セール", "sēru", "সেল", "sale", "Shopping", ["セールで かいました。", "সেলে কিনেছি।", "I bought it in a sale."]),
    vocab(U, 6, "おとします", "おとします", "otoshimasu", "ফেলে দিই, হারাই", "drop, lose", "Verbs", ["さいふを おとして しまいました。", "মানিব্যাগ হারিয়ে ফেলেছি।", "I have lost my wallet."]),
    vocab(U, 7, "こわします", "こわします", "kowashimasu", "ভেঙে ফেলি", "break", "Verbs", ["スマホを こわして しまいました。", "ফোন ভেঙে ফেলেছি।", "I broke my phone."]),
    vocab(U, 8, "まちがえます", "まちがえます", "machigaemasu", "ভুল করি", "make a mistake", "Verbs", ["サイズを まちがえて しまいました。", "সাইজ ভুল করে ফেলেছি।", "I got the wrong size."]),
    vocab(U, 9, "つかいやすい", "つかいやすい", "tsukaiyasui", "ব্যবহার করা সহজ", "easy to use", "Adjectives", ["この アプリは つかいやすいです。", "এই অ্যাপ ব্যবহার করা সহজ।", "This app is easy to use."]),
    vocab(U, 10, "わかりにくい", "わかりにくい", "wakarinikui", "বোঝা কঠিন", "hard to understand", "Adjectives", ["せつめいが わかりにくいです。", "ব্যাখ্যা বোঝা কঠিন।", "The explanation is hard to understand."]),
    vocab(U, 11, "レシート", "レシート", "reshīto", "রসিদ", "receipt", "Shopping", ["レシートが あれば、へんぴんできます。", "রসিদ থাকলে ফেরত দেওয়া যায়।", "With the receipt you can return it."]),
    vocab(U, 12, "ぜんぶ", "ぜんぶ", "zenbu", "সব", "all", "Adverbs", ["ぜんぶ たべて しまいました。", "সব খেয়ে ফেলেছি।", "I ate it all up."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～て しまいました", form: "V-て しまいました", bn: "～て しまいました = (১) দুঃখজনকভাবে ...করে ফেলেছি (অনুশোচনা); (২) পুরোপুরি শেষ করে ফেলেছি। কথ্য রূপ: ～ちゃった।", en: "～て しまいました = (1) did something regrettably; (2) finished completely. Casual: ～ちゃった.", whenToUse: "Apologising, reporting mistakes and losses.",
      examples: [{ ja: "でんしゃに かさを わすれて しまいました。", bn: "ট্রেনে ছাতা ভুলে রেখে এসেছি।", en: "I left my umbrella on the train.", kind: 'positive' }, { ja: "まだ しごとが おわって いません。", bn: "এখনও কাজ শেষ হয়নি।", en: "The work is not finished yet.", kind: 'negative' }, { ja: "また まちがえて しまいましたか。", bn: "আবার ভুল করে ফেলেছেন?", en: "Did you make a mistake again?", kind: 'question' }],
      commonMistakes: ["Using it for good news sounds odd."] }),
    grammar(U, 2, { name: "～やすい／～にくい", form: "V-stem + やすい / にくい", bn: "ক্রিয়ার ます-মূল + やすい = সহজ (つかいやすい), + にくい = কঠিন (よみにくい)। দুটোই い-বিশেষণ।", en: "Verb stem + やすい = easy to do; + にくい = hard to do. Both are い-adjectives.", whenToUse: "Comparing products; describing tools and signs.",
      examples: [{ ja: "この くつは あるきやすいです。", bn: "এই জুতায় হাঁটা সহজ।", en: "These shoes are easy to walk in.", kind: 'positive' }, { ja: "この じは ちいさくて、よみにくいです。", bn: "এই অক্ষর ছোট, পড়া কঠিন।", en: "This text is small and hard to read.", kind: 'negative' }, { ja: "どちらが つかいやすいですか。", bn: "কোনটা ব্যবহার করা সহজ?", en: "Which is easier to use?", kind: 'question' }],
      commonMistakes: ["Saying つかいますやすい: drop ます."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Returning a shirt", lines: [{ speaker: "ラヒム", ja: "すみません、きのう この シャツを かいましたが、サイズを まちがえて しまいました。", bn: "মাফ করবেন, কাল এই শার্ট কিনেছি, কিন্তু সাইজ ভুল করে ফেলেছি।", en: "Excuse me, I bought this shirt yesterday but got the wrong size." }, { speaker: "てんいん", ja: "レシートは ありますか。", bn: "রসিদ আছে?", en: "Do you have the receipt?" }, { speaker: "ラヒム", ja: "はい、これです。", bn: "জি, এই যে।", en: "Yes, here." }, { speaker: "てんいん", ja: "では、こうかんしますね。", bn: "তাহলে বদলে দিচ্ছি।", en: "Then I will exchange it for you." }] },
    { id: 'd2', title: "The points card", lines: [{ speaker: "てんいん", ja: "ポイントカードは おもちですか。", bn: "পয়েন্ট কার্ড আছে?", en: "Do you have a points card?" }, { speaker: "ラヒム", ja: "あ、うちに わすれて しまいました。", bn: "ও, বাসায় ভুলে রেখে এসেছি।", en: "Oh, I left it at home." }, { speaker: "てんいん", ja: "レシートを もって きて くだされば、あとで ポイントを つけますよ。", bn: "রসিদ নিয়ে এলে পরে পয়েন্ট যোগ করে দেব।", en: "If you bring the receipt, we can add the points later." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "さいふを おとして （　）。 (regret)", ["しまいました", "おきました", "いきました", "みました"], 0, "অনুশোচনা: ～て しまいました।", "Regret: ～て しまいました."),
    mcq(U, 2, 'grammar', 'grammar', "この ペンは かき（　）です。 (easy to write)", ["やすい", "にくい", "そう", "すぎ"], 0, "সহজ = やすい।", "Easy = やすい."),
    mcq(U, 3, 'grammar', 'grammar', "せつめいが わかり（　）です。 (hard to understand)", ["にくい", "やすい", "たい", "そう"], 0, "কঠিন = にくい।", "Hard = にくい."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is わりびき?", ["discount", "receipt", "exchange", "tax"], 0, "わりびき = ছাড়।", "Discount."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is へんぴん?", ["return of goods", "exchange", "delivery", "refund of tax"], 0, "পণ্য ফেরত।", "Return."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is こわします?", ["break", "fix", "buy", "drop"], 0, "ভেঙে ফেলা।", "Break."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What does 3わりびき mean?", ["30% off", "3% off", "3 yen off", "300 yen off"], 0, "৩০% ছাড়।", "30% off."),
    mcq(U, 8, 'reading', 'reading', "Read: 「セールの しょうひんは へんぴんできません。」 What does it say?", ["Sale items cannot be returned.", "Sale items can be exchanged.", "There is no sale.", "Sale items are free."], 0, "সেলের পণ্য ফেরত হয় না।", "Sale items cannot be returned."),
  ],
};
