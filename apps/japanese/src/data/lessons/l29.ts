import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l29';
export const l29: Lesson = {
  id: U, unit: 29,
  objectives: ["Make the て-form of verbs", "Ask someone to do something with ～てください", "Understand instructions at work"],
  vocabulary: [
    vocab(U, 1, "まって ください", "まって ください", "matte kudasai", "অপেক্ষা করুন", "please wait", "Requests", ["ちょっと まって ください。", "একটু অপেক্ষা করুন।", "Please wait a moment."]),
    vocab(U, 2, "みせます", "みせます", "misemasu", "দেখাই", "show", "Verbs", ["カードを みせて ください。", "কার্ড দেখান।", "Please show your card."]),
    vocab(U, 3, "かきます", "かきます", "kakimasu", "লিখি", "write", "Verbs", ["なまえを かいて ください。", "নাম লিখুন।", "Please write your name."]),
    vocab(U, 4, "いいます", "いいます", "iimasu", "বলি", "say", "Verbs", ["もう いちど いって ください。", "আরেকবার বলুন।", "Please say it again."]),
    vocab(U, 5, "もちます", "もちます", "mochimasu", "ধরি, বহন করি", "hold, carry", "Verbs", ["はこを もって ください。", "বাক্সটা ধরুন।", "Please hold the box."]),
    vocab(U, 6, "つかいます", "つかいます", "tsukaimasu", "ব্যবহার করি", "use", "Verbs", ["この ペンを つかって ください。", "এই কলমটা ব্যবহার করুন।", "Please use this pen."]),
    vocab(U, 7, "てつだいます", "てつだいます", "tetsudaimasu", "সাহায্য করি", "help", "Verbs", ["ちょっと てつだって ください。", "একটু সাহায্য করুন।", "Please help me a little."]),
    vocab(U, 8, "おしえます", "おしえます", "oshiemasu", "শেখাই, জানাই", "teach, tell", "Verbs", ["でんわばんごうを おしえて ください。", "ফোন নম্বর জানান।", "Please tell me your phone number."]),
    vocab(U, 9, "ゆっくり", "ゆっくり", "yukkuri", "ধীরে", "slowly", "Adverbs", ["ゆっくり はなして ください。", "ধীরে বলুন।", "Please speak slowly."]),
    vocab(U, 10, "はなします", "はなします", "hanashimasu", "কথা বলি", "speak", "Verbs", ["にほんごで はなします。", "জাপানিতে কথা বলি।", "I speak in Japanese."]),
    vocab(U, 11, "もういちど", "もういちど", "mō ichido", "আরেকবার", "once more", "Expressions", ["もういちど おねがいします。", "আরেকবার, অনুগ্রহ করে।", "Once more, please."]),
    vocab(U, 12, "ここに", "ここに", "koko ni", "এখানে", "here", "Places", ["ここに サインして ください。", "এখানে সই করুন।", "Please sign here."]),
  ],
  grammar: [
    grammar(U, 1, { name: "The て-form", form: "V-て", bn: "て-রূপের নিয়ম: (১) う, つ, る → って (かいます→かって); (২) む, ぶ, ぬ → んで (よみます→よんで); (৩) く → いて, ぐ → いで; (৪) す → して; (৫) ঊ-ধরনের (たべます, みます) → ます সরিয়ে て; (৬) します → して, きます → きて। ব্যতিক্রম: いきます → いって।", en: "て-form rules: う/つ/る → って; む/ぶ/ぬ → んで; く → いて, ぐ → いで; す → して; ichidan verbs (たべます, みます) drop ます and add て; します → して, きます → きて. Exception: いきます → いって.", whenToUse: "Requests, instructions and many later patterns.",
      examples: [{ ja: "かいて、よんで、みて、きて。", bn: "লিখে, পড়ে, দেখে, এসে।", en: "write, read, see, come (て-forms)", kind: 'positive' }, { ja: "かうは かいて じゃ ありません。かって です。", bn: "かう-এর て-রূপ かいて নয়, かって।", en: "The て-form of かう is not かいて but かって.", kind: 'negative' }, { ja: "はなしますの てけいは なんですか。", bn: "はなします-এর て-রূপ কী?", en: "What is the て-form of はなします?", kind: 'question' }],
      commonMistakes: ["Saying いきて: it is いって.", "Mixing かいて (write) and かって (buy)."] }),
    grammar(U, 2, { name: "～てください", form: "V-て ください", bn: "て-রূপ + ください = অনুগ্রহ করে ...করুন। কাজের জায়গায় নির্দেশ প্রায়ই এভাবে আসে। আরও নম্র: ～て くださいませんか।", en: "て-form + ください = please do. Most workplace instructions use it. More polite: ～て くださいませんか.", whenToUse: "Understanding a supervisor; asking for help.",
      examples: [{ ja: "ここに なまえを かいて ください。", bn: "এখানে নাম লিখুন।", en: "Please write your name here.", kind: 'positive' }, { ja: "すみません、もう すこし まって ください。", bn: "দুঃখিত, আর একটু অপেক্ষা করুন।", en: "Sorry, please wait a little longer.", kind: 'negative' }, { ja: "ゆっくり はなして くださいませんか。", bn: "ধীরে বলবেন কি?", en: "Could you speak slowly?", kind: 'question' }],
      commonMistakes: ["Saying まちください: it is まって ください."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Asking to repeat", lines: [{ speaker: "たなか", ja: "この はこを そうこへ もって いって ください。", bn: "এই বাক্সটা গুদামে নিয়ে যান।", en: "Please take this box to the warehouse." }, { speaker: "ラヒム", ja: "すみません、もう いちど いって ください。", bn: "দুঃখিত, আরেকবার বলুন।", en: "Sorry, please say it again." }, { speaker: "たなか", ja: "この はこを、そうこへ。", bn: "এই বাক্স, গুদামে।", en: "This box, to the warehouse." }, { speaker: "ラヒム", ja: "わかりました。", bn: "বুঝেছি।", en: "Understood." }] },
    { id: 'd2', title: "At the counter", lines: [{ speaker: "まどぐち", ja: "ここに なまえと じゅうしょを かいて ください。", bn: "এখানে নাম আর ঠিকানা লিখুন।", en: "Please write your name and address here." }, { speaker: "ラヒム", ja: "はい。ペンを かして ください。", bn: "জি। কলমটা ধার দিন।", en: "Yes. Please lend me a pen." }, { speaker: "まどぐち", ja: "どうぞ。それから、ざいりゅうカードを みせて ください。", bn: "নিন। তারপর রেসিডেন্স কার্ড দেখান।", en: "Here. Then please show your residence card." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "て-form of かきます:", ["かいて", "かきて", "かって", "かいで"], 0, "নিয়ম: く → いて।", "く → いて."),
    mcq(U, 2, 'grammar', 'grammar', "て-form of よみます:", ["よんで", "よみて", "よって", "よいて"], 0, "নিয়ম: む → んで।", "む → んで."),
    mcq(U, 3, 'grammar', 'grammar', "て-form of いきます:", ["いって", "いきて", "いいて", "いんで"], 0, "ব্যতিক্রম: いって।", "Exception: いって."),
    mcq(U, 4, 'grammar', 'grammar', "て-form of たべます:", ["たべて", "たべって", "たんで", "たべいて"], 0, "ます সরিয়ে て।", "Drop ます, add て."),
    mcq(U, 5, 'grammar', 'grammar', "ちょっと （　）ください。 (wait)", ["まって", "まちて", "まつて", "まんで"], 0, "নিয়ম: まちます → まって।", "まちます → まって."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is ゆっくり?", ["slowly", "quickly", "quietly", "again"], 0, "ゆっくり = ধীরে।", "ゆっくり means slowly."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is てつだいます?", ["help", "use", "show", "teach"], 0, "てつだいます = সাহায্য করি।", "てつだいます means help."),
    mcq(U, 8, 'reading', 'reading', "Read: 「ここに サインして、カードを みせて ください。」 What two things must you do?", ["sign and show your card", "write and wait", "read and sign", "wait and show your card"], 0, "サイン ও カード দেখানো।", "Sign and show the card."),
  ],
};
