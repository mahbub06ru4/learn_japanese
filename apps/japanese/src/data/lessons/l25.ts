import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l25';
export const l25: Lesson = {
  id: U, unit: 25,
  objectives: ["Talk about hobbies with しゅみは ～です", "Say what you like doing with V + ことが すきです", "Ask what kind with どんな"],
  vocabulary: [
    vocab(U, 1, "しゅみ", "しゅみ", "shumi", "শখ", "hobby", "Leisure", ["しゅみは なんですか。", "আপনার শখ কী?", "What is your hobby?"]),
    vocab(U, 2, "サッカー", "サッカー", "sakkā", "ফুটবল", "football", "Leisure", ["サッカーが すきです。", "ফুটবল পছন্দ করি।", "I like football."]),
    vocab(U, 3, "クリケット", "クリケット", "kuriketto", "ক্রিকেট", "cricket", "Leisure", ["クリケットを みます。", "ক্রিকেট দেখি।", "I watch cricket."]),
    vocab(U, 4, "おんがく", "おんがく", "ongaku", "গান, সংগীত", "music", "Leisure", ["おんがくを ききます。", "গান শুনি।", "I listen to music."]),
    vocab(U, 5, "ききます", "ききます", "kikimasu", "শুনি", "listen", "Verbs", ["ラジオを ききます。", "রেডিও শুনি।", "I listen to the radio."]),
    vocab(U, 6, "りょうり", "りょうり", "ryōri", "রান্না", "cooking", "Leisure", ["りょうりを するのが すきです。", "রান্না করতে ভালোবাসি।", "I like cooking."]),
    vocab(U, 7, "しゃしん", "しゃしん", "shashin", "ছবি (ফটো)", "photo", "Leisure", ["しゃしんを とります。", "ছবি তুলি।", "I take photos."]),
    vocab(U, 8, "とります", "とります", "torimasu", "তুলি (ছবি)", "take (a photo)", "Verbs", ["やまの しゃしんを とりました。", "পাহাড়ের ছবি তুলেছি।", "I took a photo of the mountain."]),
    vocab(U, 9, "およぎます", "およぎます", "oyogimasu", "সাঁতার কাটি", "swim", "Verbs", ["うみで およぎます。", "সমুদ্রে সাঁতার কাটি।", "I swim in the sea."]),
    vocab(U, 10, "うた", "うた", "uta", "গান", "song", "Leisure", ["うたを うたいます。", "গান গাই।", "I sing songs."]),
    vocab(U, 11, "どんな", "どんな", "donna", "কেমন, কী ধরনের", "what kind of", "Questions", ["どんな おんがくが すきですか。", "কী ধরনের গান পছন্দ?", "What kind of music do you like?"]),
    vocab(U, 12, "ひまな とき", "ひまな とき", "hima na toki", "অবসর সময়ে", "in free time", "Time", ["ひまな とき、えいがを みます。", "অবসরে সিনেমা দেখি।", "In my free time I watch films."]),
  ],
  grammar: [
    grammar(U, 1, { name: "V-dictionary + ことが すきです", form: "V(dictionary) ことが すきです", bn: "ক্রিয়ার অভিধান-রূপ + ことが すきです = কিছু করতে ভালোবাসি। ます থেকে অভিধান-রূপ: およぎます → およぐ, みます → みる, します → する। আপাতত কয়েকটি শব্দ মুখস্থ রাখুন।", en: "Dictionary form + ことが すきです = I like doing. Learn a few dictionary forms now: およぐ, みる, する, きく, うたう.", whenToUse: "Talking about hobbies at an interview or with coworkers.",
      examples: [{ ja: "およぐことが すきです。", bn: "সাঁতার কাটতে ভালোবাসি।", en: "I like swimming.", kind: 'positive' }, { ja: "うたう ことは あまり すきじゃ ありません。", bn: "গান গাওয়া খুব একটা পছন্দ নয়।", en: "I do not much like singing.", kind: 'negative' }, { ja: "しゃしんを とることが すきですか。", bn: "ছবি তুলতে ভালো লাগে?", en: "Do you like taking photos?", kind: 'question' }],
      commonMistakes: ["Saying およぎますことが: use the dictionary form およぐ.", "Using を before すき: it is が."] }),
    grammar(U, 2, { name: "どんな N", form: "どんな N が すきですか", bn: "どんな = কী ধরনের। পরে অবশ্যই একটি বিশেষ্য বসে: どんな りょうり, どんな おんがく।", en: "どんな = what kind of. A noun always follows: どんな りょうり.", whenToUse: "Asking about tastes and preferences.",
      examples: [{ ja: "からい りょうりが すきです。", bn: "ঝাল খাবার পছন্দ।", en: "I like spicy food.", kind: 'positive' }, { ja: "しずかな おんがくは すきじゃ ありません。", bn: "শান্ত গান পছন্দ নয়।", en: "I do not like quiet music.", kind: 'negative' }, { ja: "どんな スポーツが すきですか。", bn: "কী ধরনের খেলা পছন্দ?", en: "What kind of sport do you like?", kind: 'question' }],
      commonMistakes: ["Saying どんなが: どんな needs a noun after it."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Hobbies", lines: [{ speaker: "たなか", ja: "ラヒムさんの しゅみは なんですか。", bn: "রহিম সাহেবের শখ কী?", en: "What is your hobby, Rahim?" }, { speaker: "ラヒム", ja: "クリケットです。みることも することも すきです。", bn: "ক্রিকেট। দেখতেও খেলতেও ভালোবাসি।", en: "Cricket. I like watching and playing it." }, { speaker: "たなか", ja: "にほんでも しますか。", bn: "জাপানেও খেলেন?", en: "Do you play in Japan too?" }, { speaker: "ラヒム", ja: "はい、にちようびに ともだちと します。", bn: "জি, রবিবারে বন্ধুদের সাথে।", en: "Yes, on Sundays with friends." }] },
    { id: 'd2', title: "Free time", lines: [{ speaker: "ラヒム", ja: "たなかさんは ひまな とき、なにを しますか。", bn: "তানাকা সাহেব অবসরে কী করেন?", en: "What do you do in your free time, Mr Tanaka?" }, { speaker: "たなか", ja: "りょうりを するのが すきです。", bn: "রান্না করতে ভালোবাসি।", en: "I like cooking." }, { speaker: "ラヒム", ja: "どんな りょうりですか。", bn: "কী ধরনের রান্না?", en: "What kind of cooking?" }, { speaker: "たなか", ja: "カレーです。", bn: "কারি।", en: "Curry." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "およぐ（　）が すきです。", ["こと", "もの", "の が", "に"], 0, "ক্রিয়ার পরে こと।", "こと turns the verb into a noun."),
    mcq(U, 2, 'grammar', 'grammar', "（　）おんがくが すきですか。", ["どんな", "なん", "どれ", "どこ"], 0, "কী ধরনের = どんな।", "What kind of = どんな."),
    mcq(U, 3, 'vocabulary', 'vocabulary', "What is しゅみ?", ["hobby", "job", "holiday", "dream"], 0, "しゅみ = শখ।", "しゅみ means hobby."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "Dictionary form of みます:", ["みる", "みく", "みす", "みう"], 0, "অভিধান-রূপ: みます → みる।", "みます → みる."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is おんがく?", ["music", "sport", "cooking", "photo"], 0, "おんがく = সংগীত।", "おんがく means music."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What does しゃしんを とります mean?", ["take a photo", "buy a photo", "see a photo", "send a photo"], 0, "ছবি তোলা।", "Take a photo."),
    mcq(U, 7, 'grammar', 'grammar', "りょうり（　）すきです。", ["が", "を", "で", "へ"], 0, "すき-এর আগে が।", "すき takes が."),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしの しゅみは うたです。ひまな とき、うたいます。」 What does the person do in free time?", ["sing", "swim", "cook", "take photos"], 0, "うた = গান।", "Sings."),
  ],
};
