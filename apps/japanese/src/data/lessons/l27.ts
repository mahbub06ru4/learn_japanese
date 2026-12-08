import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l27';
export const l27: Lesson = {
  id: U, unit: 27,
  objectives: ["Say what you want to do with ～たいです", "Say what you want to have with N が ほしいです", "Talk about holiday wishes"],
  vocabulary: [
    vocab(U, 1, "おんせん", "おんせん", "onsen", "উষ্ণ প্রস্রবণ", "hot spring", "Holidays", ["おんせんに いきたいです。", "অনসেনে যেতে চাই।", "I want to go to a hot spring."]),
    vocab(U, 2, "ほしい", "ほしい", "hoshii", "চাই (কোনো জিনিস)", "want (a thing)", "Adjectives", ["あたらしい くつが ほしいです。", "নতুন জুতা চাই।", "I want new shoes."]),
    vocab(U, 3, "やすみ", "やすみ", "yasumi", "ছুটি", "holiday, day off", "Time", ["やすみは いつですか。", "ছুটি কবে?", "When is your day off?"]),
    vocab(U, 4, "うみ", "うみ", "umi", "সমুদ্র", "sea", "Places", ["うみが みたいです。", "সমুদ্র দেখতে চাই।", "I want to see the sea."]),
    vocab(U, 5, "ふじさん", "ふじさん", "fujisan", "ফুজি পাহাড়", "Mt Fuji", "Places", ["ふじさんに のぼりたいです。", "ফুজিতে উঠতে চাই।", "I want to climb Mt Fuji."]),
    vocab(U, 6, "のぼります", "のぼります", "noborimasu", "উঠি (পাহাড়ে)", "climb", "Verbs", ["やまに のぼります。", "পাহাড়ে উঠি।", "I climb a mountain."]),
    vocab(U, 7, "おみやげ", "おみやげ", "omiyage", "উপহার (ভ্রমণ থেকে)", "souvenir", "Holidays", ["おみやげを かいたいです。", "সুভেনির কিনতে চাই।", "I want to buy souvenirs."]),
    vocab(U, 8, "くに", "くに", "kuni", "দেশ", "country, home country", "Places", ["くにへ かえりたいです。", "দেশে ফিরতে চাই।", "I want to go back to my country."]),
    vocab(U, 9, "かぞく", "かぞく", "kazoku", "পরিবার", "family", "People", ["かぞくに あいたいです。", "পরিবারের সাথে দেখা করতে চাই।", "I want to see my family."]),
    vocab(U, 10, "くるま", "くるま", "kuruma", "গাড়ি", "car", "Things", ["くるまが ほしいです。", "গাড়ি চাই।", "I want a car."]),
    vocab(U, 11, "なにも", "なにも", "nanimo", "কিছুই (না)", "nothing", "Expressions", ["なにも ほしくないです。", "কিছুই চাই না।", "I do not want anything."]),
    vocab(U, 12, "どこか", "どこか", "dokoka", "কোথাও", "somewhere", "Expressions", ["どこかへ いきたいです。", "কোথাও যেতে চাই।", "I want to go somewhere."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～たいです", form: "V-stem + たいです", bn: "ます সরিয়ে たいです = করতে চাই। না-বাচক: たくないです। কর্মে を বা が দুটোই চলে: すしを / すしが たべたいです। নিজের ইচ্ছা বলতে ব্যবহার, অন্যের ইচ্ছা নয়।", en: "Drop ます and add たいです = want to do. Negative: たくないです. The object can take を or が. Use it for your own wishes.", whenToUse: "Holiday plans, career goals at an interview.",
      examples: [{ ja: "にほんで はたらきたいです。", bn: "জাপানে কাজ করতে চাই।", en: "I want to work in Japan.", kind: 'positive' }, { ja: "きょうは どこも いきたくないです。", bn: "আজ কোথাও যেতে চাই না।", en: "I do not want to go anywhere today.", kind: 'negative' }, { ja: "なにが たべたいですか。", bn: "কী খেতে চান?", en: "What do you want to eat?", kind: 'question' }],
      commonMistakes: ["Saying たべますたい: drop ます first.", "Asking a superior ～たいですか can sound direct."] }),
    grammar(U, 2, { name: "N が ほしいです", form: "N が ほしいです", bn: "কোনো জিনিস চাইলে N が ほしいです। ほしい হলো い-বিশেষণ: না-বাচক ほしくないです।", en: "For things you want: N が ほしいです. ほしい is an い-adjective: negative ほしくないです.", whenToUse: "Saying what you would like to buy or own.",
      examples: [{ ja: "あたらしい スマホが ほしいです。", bn: "নতুন স্মার্টফোন চাই।", en: "I want a new smartphone.", kind: 'positive' }, { ja: "いまは くるまが ほしくないです。", bn: "এখন গাড়ি চাই না।", en: "I do not want a car now.", kind: 'negative' }, { ja: "たんじょうびに なにが ほしいですか。", bn: "জন্মদিনে কী চান?", en: "What do you want for your birthday?", kind: 'question' }],
      commonMistakes: ["Saying N を ほしいです: it is が.", "Using ほしい for actions: actions take たい."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Holiday wishes", lines: [{ speaker: "たなか", ja: "やすみに なにを したいですか。", bn: "ছুটিতে কী করতে চান?", en: "What do you want to do on your holiday?" }, { speaker: "ラヒム", ja: "おんせんに いきたいです。", bn: "অনসেনে যেতে চাই।", en: "I want to go to a hot spring." }, { speaker: "たなか", ja: "いいですね。ふじさんも みたいですか。", bn: "ভালো তো। ফুজিও দেখতে চান?", en: "Nice. Do you want to see Mt Fuji too?" }, { speaker: "ラヒム", ja: "はい、ぜひ みたいです。", bn: "জি, অবশ্যই দেখতে চাই।", en: "Yes, I would love to." }] },
    { id: 'd2', title: "Wants", lines: [{ speaker: "たなか", ja: "いま なにが いちばん ほしいですか。", bn: "এখন সবচেয়ে বেশি কী চান?", en: "What do you want most now?" }, { speaker: "ラヒム", ja: "じてんしゃが ほしいです。", bn: "সাইকেল চাই।", en: "I want a bicycle." }, { speaker: "たなか", ja: "どうしてですか。", bn: "কেন?", en: "Why?" }, { speaker: "ラヒム", ja: "こうじょうまで あるいて 30ぷん かかります。", bn: "কারখানা পর্যন্ত হেঁটে ৩০ মিনিট লাগে।", en: "It takes 30 minutes to walk to the factory." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "すしが たべ（　）です。", ["たい", "ほしい", "ます", "ない"], 0, "করতে চাই = たい।", "Want to do = たい."),
    mcq(U, 2, 'grammar', 'grammar', "くるま（　）ほしいです。", ["が", "を", "で", "に"], 0, "ほしい-এর আগে が।", "ほしい takes が."),
    mcq(U, 3, 'grammar', 'grammar', "Negative of いきたいです:", ["いきたくないです", "いきたいじゃないです", "いきないたいです", "いきませんたいです"], 0, "না-বাচক: たい → たくない।", "たい → たくない."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is おみやげ?", ["souvenir", "hot spring", "holiday", "ticket"], 0, "おみやげ = ভ্রমণের উপহার।", "おみやげ is a souvenir."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is のぼります?", ["climb", "swim", "fly", "return"], 0, "のぼります = উঠি।", "のぼります means climb."),
    mcq(U, 6, 'grammar', 'grammar', "Which is wrong?", ["すしを ほしいです。", "すしが ほしいです。", "すしが たべたいです。", "すしを たべたいです。"], 0, "ほしい-এর সাথে を হয় না।", "ほしい does not take を."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is くに in くにへ かえりたいです?", ["home country", "town", "house", "company"], 0, "くに = দেশ।", "くに means home country."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしは うみが すきです。やすみに おきなわへ いって、およぎたいです。」 What does the person want to do?", ["swim in Okinawa", "climb Mt Fuji", "go to a hot spring", "buy a car"], 0, "およぎたい = সাঁতার কাটতে চায়।", "Swim in Okinawa."),
  ],
};
