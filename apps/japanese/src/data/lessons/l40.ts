import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l40';
export const l40: Lesson = {
  id: U, unit: 40,
  objectives: ["Ask the way with ～への いきかたを おしえてください", "Use V-stem + かた (how to)", "Give directions with ～と"],
  vocabulary: [
    vocab(U, 1, "いきかた", "いきかた", "ikikata", "যাওয়ার উপায়", "how to get to", "Directions", ["えきへの いきかたを おしえて ください。", "স্টেশনে যাওয়ার পথ বলুন।", "Please tell me how to get to the station."]),
    vocab(U, 2, "ゆうびんきょく", "ゆうびんきょく", "yūbinkyoku", "ডাকঘর", "post office", "Places", ["ゆうびんきょくは どこですか。", "ডাকঘর কোথায়?", "Where is the post office?"]),
    vocab(U, 3, "まっすぐ", "まっすぐ", "massugu", "সোজা", "straight", "Directions", ["まっすぐ いって ください。", "সোজা যান।", "Please go straight."]),
    vocab(U, 4, "みぎ", "みぎ", "migi", "ডান", "right", "Directions", ["みぎに まがって ください。", "ডানে ঘুরুন।", "Please turn right."]),
    vocab(U, 5, "ひだり", "ひだり", "hidari", "বাম", "left", "Directions", ["ひだりに あります。", "বামে আছে।", "It is on the left."]),
    vocab(U, 6, "まがります", "まがります", "magarimasu", "ঘুরি, বাঁক নিই", "turn", "Directions", ["かどを まがります。", "কোণে ঘুরি।", "I turn at the corner."]),
    vocab(U, 7, "かど", "かど", "kado", "মোড়, কোণ", "corner", "Directions", ["つぎの かどです。", "পরের মোড়।", "It is the next corner."]),
    vocab(U, 8, "しんごう", "しんごう", "shingō", "ট্রাফিক সিগন্যাল", "traffic light", "Directions", ["しんごうを わたります。", "সিগন্যাল পার হই।", "I cross at the traffic light."]),
    vocab(U, 9, "わたります", "わたります", "watarimasu", "পার হই", "cross", "Directions", ["はしを わたります。", "সেতু পার হই।", "I cross the bridge."]),
    vocab(U, 10, "みえます", "みえます", "miemasu", "দেখা যায়", "can be seen", "Verbs", ["みぎに ぎんこうが みえます。", "ডানে ব্যাংক দেখা যায়।", "You can see a bank on the right."]),
    vocab(U, 11, "つかいかた", "つかいかた", "tsukaikata", "ব্যবহারের নিয়ম", "how to use", "Grammar words", ["この きかいの つかいかたを おしえて ください。", "এই যন্ত্রের ব্যবহারের নিয়ম শেখান।", "Please show me how to use this machine."]),
    vocab(U, 12, "ちず", "ちず", "chizu", "মানচিত্র", "map", "Things", ["ちずを かいて ください。", "মানচিত্র এঁকে দিন।", "Please draw me a map."]),
  ],
  grammar: [
    grammar(U, 1, { name: "V-stem + かた", form: "V-stem + かた", bn: "ます সরিয়ে かた = ...করার নিয়ম/উপায় (つかいかた, よみかた, いきかた)। এটি বিশেষ্য, তাই を বা の ব্যবহার হয়।", en: "Drop ます and add かた = the way of doing (つかいかた, よみかた, いきかた). It is a noun.", whenToUse: "Learning machines, reading kanji, asking directions.",
      examples: [{ ja: "この かんじの よみかたを おしえて ください。", bn: "এই কাঞ্জির উচ্চারণ শেখান।", en: "Please tell me how to read this kanji.", kind: 'positive' }, { ja: "はしの つかいかたが まだ わかりません。", bn: "চপস্টিক ধরার নিয়ম এখনও বুঝিনি।", en: "I still do not know how to use chopsticks.", kind: 'negative' }, { ja: "この きかいの とめかたは？", bn: "এই যন্ত্র বন্ধ করার নিয়ম?", en: "How do you stop this machine?", kind: 'question' }],
      commonMistakes: ["Saying つかいますかた: drop ます first."] }),
    grammar(U, 2, { name: "～と (when, in directions)", form: "V-dictionary と、Result", bn: "অভিধান-রূপ + と = ...করলেই (স্বাভাবিক ফল)। পথ বলতে খুব প্রচলিত: みぎに まがると、ぎんこうが あります।", en: "Dictionary form + と = when you do X, Y happens. Common in directions: みぎに まがると、ぎんこうが あります.", whenToUse: "Giving and following directions; how machines work.",
      examples: [{ ja: "まっすぐ いくと、えきが あります。", bn: "সোজা গেলে স্টেশন পাবেন।", en: "Go straight and you will find the station.", kind: 'positive' }, { ja: "この ボタンを おさないと、うごきません。", bn: "এই বোতাম না চাপলে চলে না।", en: "If you do not press this button, it will not move.", kind: 'negative' }, { ja: "はしを わたると、なにが みえますか。", bn: "সেতু পার হলে কী দেখা যায়?", en: "What do you see when you cross the bridge?", kind: 'question' }],
      commonMistakes: ["Using a request after と: ～と、～て ください is wrong."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Asking the way", lines: [{ speaker: "ラヒム", ja: "すみません、ゆうびんきょくへの いきかたを おしえて ください。", bn: "মাফ করবেন, ডাকঘরে যাওয়ার পথ বলবেন?", en: "Excuse me, how do I get to the post office?" }, { speaker: "おとこの ひと", ja: "この みちを まっすぐ いって、ふたつめの しんごうを みぎに まがって ください。", bn: "এই রাস্তা সোজা গিয়ে দ্বিতীয় সিগন্যালে ডানে ঘুরুন।", en: "Go straight on this road and turn right at the second traffic light." }, { speaker: "おとこの ひと", ja: "まがると、ひだりに ゆうびんきょくが みえます。", bn: "ঘুরলে বামে ডাকঘর দেখা যাবে।", en: "When you turn, you will see the post office on the left." }, { speaker: "ラヒム", ja: "ありがとうございました。", bn: "ধন্যবাদ।", en: "Thank you very much." }] },
    { id: 'd2', title: "A new machine", lines: [{ speaker: "ラヒム", ja: "すみません、この きかいの つかいかたを おしえて ください。", bn: "এই যন্ত্রের ব্যবহারের নিয়ম শেখাবেন?", en: "Excuse me, could you show me how to use this machine?" }, { speaker: "はんちょう", ja: "この ボタンを おすと、うごきます。あかい ボタンを おすと、とまります。", bn: "এই বোতাম চাপলে চলে। লাল বোতাম চাপলে থামে।", en: "Press this button and it starts. Press the red one and it stops." }, { speaker: "ラヒム", ja: "わかりました。", bn: "বুঝেছি।", en: "Understood." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "つかい（　）を おしえて ください。", ["かた", "こと", "ところ", "もの"], 0, "উপায় = ます-মূল + かた।", "Way = stem + かた."),
    mcq(U, 2, 'grammar', 'grammar', "みぎに まがる（　）、えきが あります。", ["と", "て", "から", "が"], 0, "দিকনির্দেশে と।", "In directions: と."),
    mcq(U, 3, 'grammar', 'grammar', "Which is wrong?", ["みぎに まがると、まって ください。", "みぎに まがると、ぎんこうが あります。", "ボタンを おすと、うごきます。", "まっすぐ いくと、えきです。"], 0, "と-এর পরে অনুরোধ হয় না।", "No request after と."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is ひだり?", ["left", "right", "straight", "back"], 0, "ひだり = বাম।", "ひだり means left."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is しんごう?", ["traffic light", "corner", "bridge", "crossing"], 0, "しんごう = সিগন্যাল।", "しんごう is a traffic light."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is わたります?", ["cross", "turn", "go straight", "stop"], 0, "わたります = পার হই।", "わたります means cross."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is ゆうびんきょく?", ["post office", "police box", "bank", "city office"], 0, "ゆうびんきょく = ডাকঘর।", "ゆうびんきょく is a post office."),
    mcq(U, 8, 'reading', 'reading', "Read: 「つぎの かどを ひだりに まがると、みぎに コンビニが あります。」 Where is the convenience store?", ["turn left at the next corner, then it is on the right", "turn right, then it is on the left", "straight ahead", "behind the corner on the left"], 0, "বামে ঘুরে ডানে।", "Turn left; it is on the right."),
  ],
};
