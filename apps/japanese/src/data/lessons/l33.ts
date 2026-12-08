import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l33';
export const l33: Lesson = {
  id: U, unit: 33,
  objectives: ["Ask which bus or train goes somewhere", "Use ～から ～まで for routes and time", "Buy tickets and ask about transfers"],
  vocabulary: [
    vocab(U, 1, "くうこう", "くうこう", "kūkō", "বিমানবন্দর", "airport", "Places", ["くうこうへ いきます。", "বিমানবন্দরে যাই।", "I go to the airport."]),
    vocab(U, 2, "きっぷ", "きっぷ", "kippu", "টিকিট", "ticket", "Transport", ["きっぷを かいます。", "টিকিট কিনি।", "I buy a ticket."]),
    vocab(U, 3, "のります", "のります", "norimasu", "চড়ি", "get on, ride", "Transport", ["バスに のります。", "বাসে চড়ি।", "I get on the bus."]),
    vocab(U, 4, "おります", "おります", "orimasu", "নামি", "get off", "Transport", ["つぎの えきで おります。", "পরের স্টেশনে নামি।", "I get off at the next station."]),
    vocab(U, 5, "のりかえます", "のりかえます", "norikaemasu", "গাড়ি বদলাই", "change (trains)", "Transport", ["とうきょうで のりかえます。", "টোকিওতে ট্রেন বদলাই।", "I change trains at Tokyo."]),
    vocab(U, 6, "～ばんせん", "ばんせん", "-bansen", "...নম্বর প্ল্যাটফর্ম", "platform number", "Transport", ["3ばんせんです。", "৩ নম্বর প্ল্যাটফর্ম।", "It is platform 3."]),
    vocab(U, 7, "つぎ", "つぎ", "tsugi", "পরের", "next", "Transport", ["つぎの バスは なんじですか。", "পরের বাস কয়টায়?", "What time is the next bus?"]),
    vocab(U, 8, "かかります", "かかります", "kakarimasu", "লাগে (সময়/টাকা)", "take (time), cost", "Transport", ["30ぷん かかります。", "৩০ মিনিট লাগে।", "It takes 30 minutes."]),
    vocab(U, 9, "～ふん", "ふん", "-fun", "...মিনিট", "minutes", "Time", ["5ふん まって ください。", "৫ মিনিট অপেক্ষা করুন।", "Please wait 5 minutes."]),
    vocab(U, 10, "ていりゅうじょ", "ていりゅうじょ", "teiryūjo", "বাস স্টপ", "bus stop", "Transport", ["ていりゅうじょは あそこです。", "বাস স্টপ ওখানে।", "The bus stop is over there."]),
    vocab(U, 11, "しんかんせん", "しんかんせん", "shinkansen", "বুলেট ট্রেন", "bullet train", "Transport", ["しんかんせんで おおさかへ いきます。", "বুলেট ট্রেনে ওসাকা যাই।", "I go to Osaka by bullet train."]),
    vocab(U, 12, "ICカード", "あいしーかーど", "aishī kādo", "আইসি কার্ড (ভাড়া কার্ড)", "IC fare card", "Transport", ["ICカードで のります。", "আইসি কার্ডে চড়ি।", "I ride with an IC card."]),
  ],
  grammar: [
    grammar(U, 1, { name: "N は Place へ いきますか", form: "この バス / でんしゃ は Place へ いきますか", bn: "কোনো বাস বা ট্রেন কোথাও যায় কি না জানতে: この バスは くうこうへ いきますか। চড়া: N に のります; নামা: N を おります।", en: "To check a route: この バスは くうこうへ いきますか. Get on: N に のります; get off: N を おります.", whenToUse: "Taking buses and trains in a new town.",
      examples: [{ ja: "この でんしゃは しんじゅくへ いきます。", bn: "এই ট্রেন শিনজুকু যায়।", en: "This train goes to Shinjuku.", kind: 'positive' }, { ja: "この バスは えきへ いきません。", bn: "এই বাস স্টেশনে যায় না।", en: "This bus does not go to the station.", kind: 'negative' }, { ja: "この でんしゃは くうこうへ いきますか。", bn: "এই ট্রেন বিমানবন্দরে যায়?", en: "Does this train go to the airport?", kind: 'question' }],
      commonMistakes: ["Saying バスを のります: it is バスに のります."] }),
    grammar(U, 2, { name: "～から ～まで", form: "Place/Time から Place/Time まで", bn: "～から = থেকে, ～まで = পর্যন্ত। জায়গা বা সময় দুটোতেই চলে। কত সময় লাগে: どのぐらい かかりますか।", en: "～から = from, ～まで = to/until, for places and times. How long: どのぐらい かかりますか.", whenToUse: "Commutes, fares and timetables.",
      examples: [{ ja: "うちから かいしゃまで 40ぷん かかります。", bn: "বাসা থেকে অফিস পর্যন্ত ৪০ মিনিট লাগে।", en: "It takes 40 minutes from home to work.", kind: 'positive' }, { ja: "えきから とおくないです。", bn: "স্টেশন থেকে দূরে না।", en: "It is not far from the station.", kind: 'negative' }, { ja: "ここから くうこうまで どのぐらい かかりますか。", bn: "এখান থেকে বিমানবন্দর পর্যন্ত কতক্ষণ লাগে?", en: "How long does it take from here to the airport?", kind: 'question' }],
      commonMistakes: ["Mixing まで (until) and までに (by)."] }),
  ],
  dialogues: [
    { id: 'd1', title: "At the bus stop", lines: [{ speaker: "ラヒム", ja: "すみません、この バスは くうこうへ いきますか。", bn: "মাফ করবেন, এই বাস বিমানবন্দরে যায়?", en: "Excuse me, does this bus go to the airport?" }, { speaker: "おんなの ひと", ja: "いいえ、いきません。2ばんの バスに のって ください。", bn: "না, যায় না। ২ নম্বর বাসে চড়ুন।", en: "No. Please take bus number 2." }, { speaker: "ラヒム", ja: "どのぐらい かかりますか。", bn: "কতক্ষণ লাগে?", en: "How long does it take?" }, { speaker: "おんなの ひと", ja: "40ぷんぐらいです。", bn: "প্রায় ৪০ মিনিট।", en: "About 40 minutes." }] },
    { id: 'd2', title: "At the station", lines: [{ speaker: "ラヒム", ja: "おおさかまで いくらですか。", bn: "ওসাকা পর্যন্ত কত?", en: "How much is it to Osaka?" }, { speaker: "えきいん", ja: "しんかんせんで 1まん4せんえんです。", bn: "বুলেট ট্রেনে ১৪,০০০ ইয়েন।", en: "14,000 yen by bullet train." }, { speaker: "ラヒム", ja: "なんばんせんですか。", bn: "কোন প্ল্যাটফর্ম?", en: "Which platform?" }, { speaker: "えきいん", ja: "14ばんせんです。", bn: "১৪ নম্বর।", en: "Platform 14." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "バス（　）のります。", ["に", "を", "で", "へ"], 0, "চড়া: に のります।", "Get on: に のります."),
    mcq(U, 2, 'grammar', 'grammar', "でんしゃ（　）おります。", ["を", "に", "で", "へ"], 0, "নামা: を おります।", "Get off: を おります."),
    mcq(U, 3, 'grammar', 'grammar', "うち（　）えき（　）10ぷんです。", ["から・まで", "まで・から", "に・で", "で・に"], 0, "থেকে... পর্যন্ত: から・まで।", "From ... to: から・まで."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is のりかえます?", ["change trains", "get off", "buy a ticket", "miss a train"], 0, "のりかえます = ট্রেন বদলাই।", "のりかえます means change trains."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is きっぷ?", ["ticket", "platform", "fare card", "timetable"], 0, "きっぷ = টিকিট।", "きっぷ is a ticket."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is ていりゅうじょ?", ["bus stop", "station", "airport", "taxi rank"], 0, "ていりゅうじょ = বাস স্টপ।", "ていりゅうじょ is a bus stop."),
    mcq(U, 7, 'grammar', 'grammar', "How long does it take? どのぐらい （　）か。", ["かかります", "あります", "います", "します"], 0, "সময় লাগে = かかります।", "Takes (time) = かかります."),
    mcq(U, 8, 'reading', 'reading', "Read: 「とうきょうで のりかえて、3ばんせんの でんしゃに のって ください。」 What should you do?", ["change at Tokyo and take the train on platform 3", "get off at Tokyo", "take bus number 3", "buy 3 tickets at Tokyo"], 0, "টোকিওতে বদলে ৩ নম্বর প্ল্যাটফর্মের ট্রেন।", "Change at Tokyo, then the platform 3 train."),
  ],
};
