import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l45';
export const l45: Lesson = {
  id: U, unit: 45,
  objectives: ["Say you take or bring things with ～て いきます／きます", "Prepare in advance with ～て おきます", "Plan what to bring to a party"],
  vocabulary: [
    vocab(U, 1, "もって いきます", "もって いきます", "motte ikimasu", "নিয়ে যাই", "take (something)", "Verbs", ["のみものを もって いきます。", "পানীয় নিয়ে যাব।", "I will take drinks."]),
    vocab(U, 2, "もって きます", "もって きます", "motte kimasu", "নিয়ে আসি", "bring", "Verbs", ["かさを もって きて ください。", "ছাতা নিয়ে আসুন।", "Please bring an umbrella."]),
    vocab(U, 3, "つれて いきます", "つれて いきます", "tsurete ikimasu", "সাথে নিয়ে যাই (মানুষ)", "take (a person)", "Verbs", ["ともだちを つれて いきます。", "বন্ধুকে সাথে নিয়ে যাব।", "I will take a friend."]),
    vocab(U, 4, "じゅんび", "じゅんび", "junbi", "প্রস্তুতি", "preparation", "Events", ["パーティーの じゅんびを します。", "পার্টির প্রস্তুতি নিই।", "I prepare for the party."]),
    vocab(U, 5, "にく", "にく", "niku", "মাংস", "meat", "Food", ["とりにくを かいました。", "মুরগির মাংস কিনেছি।", "I bought chicken."]),
    vocab(U, 6, "やさい", "やさい", "yasai", "সবজি", "vegetables", "Food", ["やさいを きって おきます。", "সবজি কেটে রাখি।", "I will cut the vegetables in advance."]),
    vocab(U, 7, "きります", "きります", "kirimasu", "কাটি", "cut", "Verbs", ["にくを きります。", "মাংস কাটি।", "I cut the meat."]),
    vocab(U, 8, "よやく", "よやく", "yoyaku", "বুকিং", "reservation", "Procedures", ["みせを よやくして おきます。", "দোকান আগেই বুক করে রাখি।", "I will book the restaurant in advance."]),
    vocab(U, 9, "かいます", "かいます", "kaimasu", "কিনি", "buy", "Verbs", ["おさらを かって おきます。", "প্লেট কিনে রাখি।", "I will buy plates in advance."]),
    vocab(U, 10, "かみざら", "かみざら", "kamizara", "কাগজের প্লেট", "paper plate", "Things", ["かみざらを もって きて ください。", "কাগজের প্লেট নিয়ে আসুন।", "Please bring paper plates."]),
    vocab(U, 11, "パーティー", "パーティー", "pātī", "পার্টি", "party", "Events", ["かいしゃの パーティーが あります。", "অফিসের পার্টি আছে।", "There is a company party."]),
    vocab(U, 12, "かたづけます", "かたづけます", "katazukemasu", "গুছিয়ে রাখি", "tidy up", "Verbs", ["つかった あとで かたづけます。", "ব্যবহারের পর গুছিয়ে রাখি।", "I tidy up after using it."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～て いきます／～て きます", form: "V-て いきます / V-て きます", bn: "～て いきます = নিয়ে যাওয়া (এখান থেকে)। ～て きます = নিয়ে আসা, অথবা কোথাও গিয়ে কিছু করে ফিরে আসা (かって きます = কিনে আসি)।", en: "～て いきます = take along. ～て きます = bring, or go, do something and come back (かって きます = I will go and buy it).", whenToUse: "Parties, work tools, errands.",
      examples: [{ ja: "あしたの パーティーに カレーを もって いきます。", bn: "কালকের পার্টিতে কারি নিয়ে যাব।", en: "I will take curry to tomorrow's party.", kind: 'positive' }, { ja: "きょうは べんとうを もって きませんでした。", bn: "আজ লাঞ্চবক্স আনিনি।", en: "I did not bring a lunch box today.", kind: 'negative' }, { ja: "ちょっと のみものを かって きましょうか。", bn: "একটু পানীয় কিনে আনব?", en: "Shall I go and buy some drinks?", kind: 'question' }],
      commonMistakes: ["Using もって きます when you are going to someone else's place: use もって いきます."] }),
    grammar(U, 2, { name: "～て おきます", form: "V-て おきます", bn: "～て おきます = আগেভাগে করে রাখা (প্রস্তুতি), অথবা যেমন আছে তেমন রেখে দেওয়া।", en: "～て おきます = do in advance (to prepare), or leave as it is.", whenToUse: "Preparing for events and shifts.",
      examples: [{ ja: "パーティーの まえに、へやを そうじして おきます。", bn: "পার্টির আগে ঘর পরিষ্কার করে রাখব।", en: "I will clean the room before the party.", kind: 'positive' }, { ja: "まどは しめないで、あけて おいて ください。", bn: "জানালা বন্ধ করবেন না, খোলা রাখুন।", en: "Do not close the window; leave it open.", kind: 'negative' }, { ja: "なにを じゅんびして おきましょうか。", bn: "কী প্রস্তুত করে রাখব?", en: "What shall I prepare in advance?", kind: 'question' }],
      commonMistakes: ["Confusing it with おきます (get up)."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Planning a party", lines: [{ speaker: "たなか", ja: "どようびの パーティーに なにを もって いきますか。", bn: "শনিবারের পার্টিতে কী নিয়ে যাবেন?", en: "What will you take to Saturday's party?" }, { speaker: "ラヒム", ja: "ビリヤニを つくって もって いきます。", bn: "বিরিয়ানি বানিয়ে নিয়ে যাব।", en: "I will make biryani and take it." }, { speaker: "たなか", ja: "いいですね。わたしは かみざらを かって おきます。", bn: "ভালো তো। আমি কাগজের প্লেট কিনে রাখব।", en: "Great. I will buy paper plates in advance." }] },
    { id: 'd2', title: "Before the shift", lines: [{ speaker: "はんちょう", ja: "あしたの あさ、きかいを チェックして おいて ください。", bn: "কাল সকালে যন্ত্রটা চেক করে রাখুন।", en: "Please check the machine tomorrow morning in advance." }, { speaker: "ラヒム", ja: "はい。てぶくろも じゅんびして おきます。", bn: "জি। গ্লাভসও প্রস্তুত রাখব।", en: "Yes. I will get the gloves ready too." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "パーティーに ケーキを もって （　）。", ["いきます", "おきます", "みます", "しまいます"], 0, "নিয়ে যাওয়া = ～て いきます।", "Take along = ～て いきます."),
    mcq(U, 2, 'grammar', 'grammar', "まえに よやくして （　）。 (in advance)", ["おきます", "いきます", "きます", "います"], 0, "আগেভাগে = ～て おきます।", "In advance = ～て おきます."),
    mcq(U, 3, 'grammar', 'grammar', "ジュースを かって （　）。 (go and buy, then come back)", ["きます", "おきます", "います", "あります"], 0, "কিনে আসি = ～て きます।", "Go and buy = ～て きます."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is じゅんび?", ["preparation", "reservation", "tidying up", "party"], 0, "じゅんび = প্রস্তুতি।", "Preparation."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is つれて いきます?", ["take a person along", "bring a thing", "carry a box", "send"], 0, "মানুষকে সাথে নেওয়া।", "Take a person along."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is かたづけます?", ["tidy up", "cook", "cut", "decorate"], 0, "গুছিয়ে রাখা।", "Tidy up."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is やさい?", ["vegetables", "meat", "fruit", "fish"], 0, "やさい = সবজি।", "Vegetables."),
    mcq(U, 8, 'reading', 'reading', "Read: 「あしたは あめなので、かさを もって きて ください。」 What should you bring?", ["an umbrella", "a raincoat", "a towel", "nothing"], 0, "かさ = ছাতা।", "An umbrella."),
  ],
};
