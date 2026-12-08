import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l58';
export const l58: Lesson = {
  id: U, unit: 58,
  objectives: ["Say when to do things with ～とき", "Say \"without doing\" with ～ないで", "Know what to do in an earthquake"],
  vocabulary: [
    vocab(U, 1, "じしん", "じしん", "jishin", "ভূমিকম্প", "earthquake", "Safety", ["じしんが ありました。", "ভূমিকম্প হয়েছে।", "There was an earthquake."]),
    vocab(U, 2, "あわてます", "あわてます", "awatemasu", "ঘাবড়ে যাই", "panic", "Verbs", ["あわてないで ください。", "ঘাবড়াবেন না।", "Please do not panic."]),
    vocab(U, 3, "ひなん", "ひなん", "hinan", "সরে যাওয়া (নিরাপদ স্থানে)", "evacuation", "Safety", ["ひなんして ください。", "নিরাপদ স্থানে সরে যান।", "Please evacuate."]),
    vocab(U, 4, "ひなんじょ", "ひなんじょ", "hinanjo", "আশ্রয়কেন্দ্র", "evacuation centre", "Safety", ["ひなんじょは しょうがっこうです。", "আশ্রয়কেন্দ্র প্রাথমিক স্কুল।", "The evacuation centre is the primary school."]),
    vocab(U, 5, "かくれます", "かくれます", "kakuremasu", "লুকাই", "hide, take cover", "Verbs", ["つくえの したに かくれます。", "টেবিলের নিচে লুকাই।", "I take cover under the desk."]),
    vocab(U, 6, "ゆれます", "ゆれます", "yuremasu", "কাঁপে", "shake", "Safety", ["おおきく ゆれました。", "জোরে কেঁপেছে।", "It shook strongly."]),
    vocab(U, 7, "ひ", "ひ", "hi", "আগুন", "fire", "Safety", ["ひを けして ください。", "আগুন নেভান।", "Please put out the fire."]),
    vocab(U, 8, "けします", "けします", "keshimasu", "নেভাই, বন্ধ করি", "turn off, put out", "Verbs", ["ガスを けします。", "গ্যাস বন্ধ করি।", "I turn off the gas."]),
    vocab(U, 9, "エレベーター", "エレベーター", "erebētā", "লিফট", "lift", "Places", ["じしんの とき、エレベーターを つかわないで ください。", "ভূমিকম্পের সময় লিফট ব্যবহার করবেন না।", "Do not use the lift in an earthquake."]),
    vocab(U, 10, "かいだん", "かいだん", "kaidan", "সিঁড়ি", "stairs", "Places", ["かいだんを つかって ください。", "সিঁড়ি ব্যবহার করুন।", "Please use the stairs."]),
    vocab(U, 11, "ぼうさい", "ぼうさい", "bōsai", "দুর্যোগ প্রস্তুতি", "disaster prevention", "Safety", ["ぼうさいくんれんに さんかします。", "দুর্যোগ মহড়ায় অংশ নিই।", "I join a disaster drill."]),
    vocab(U, 12, "つなみ", "つなみ", "tsunami", "সুনামি", "tsunami", "Safety", ["つなみが くるかもしれません。", "সুনামি আসতে পারে।", "A tsunami may come."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～とき", form: "V-る / V-た / Adj-い / Adj-な な / N の + とき", bn: "～とき = ...এর সময়। অভিধান-রূপ + とき = কাজের আগে/চলাকালে; た-রূপ + とき = কাজের পরে। বিশেষ্য + の とき (じしんの とき)।", en: "～とき = when. Dictionary form = before or during; た-form = after. Noun + の とき.", whenToUse: "Safety rules; describing past events.",
      examples: [{ ja: "じしんの とき、つくえの したに かくれて ください。", bn: "ভূমিকম্পের সময় টেবিলের নিচে লুকান।", en: "In an earthquake, take cover under a desk.", kind: 'positive' }, { ja: "ゆれて いる とき、そとへ でないで ください。", bn: "কাঁপার সময় বাইরে যাবেন না।", en: "Do not go outside while it is shaking.", kind: 'negative' }, { ja: "にほんに きた とき、なにが いちばん たいへんでしたか。", bn: "জাপানে আসার সময় সবচেয়ে কঠিন কী ছিল?", en: "When you came to Japan, what was the hardest thing?", kind: 'question' }],
      commonMistakes: ["Saying じしん とき: add の."] }),
    grammar(U, 2, { name: "～ないで (without doing)", form: "V-ない で, V", bn: "ない-রূপ + で = ...না করে (অন্য কাজটি করা)। かさを もたないで でかけました = ছাতা না নিয়ে বেরিয়েছি।", en: "ない-form + で = without doing: かさを もたないで でかけました.", whenToUse: "Safety instructions; daily habits.",
      examples: [{ ja: "エレベーターを つかわないで、かいだんで おりて ください。", bn: "লিফট ব্যবহার না করে সিঁড়ি দিয়ে নামুন।", en: "Go down by the stairs without using the lift.", kind: 'positive' }, { ja: "けさは あさごはんを たべないで きました。", bn: "আজ সকালে নাস্তা না খেয়ে এসেছি।", en: "I came without eating breakfast this morning.", kind: 'negative' }, { ja: "くつを はかないで そとへ でましたか。", bn: "জুতা না পরে বাইরে গিয়েছিলেন?", en: "Did you go outside without shoes?", kind: 'question' }],
      commonMistakes: ["Confusing it with ～なくて (cause)."] }),
  ],
  dialogues: [
    { id: 'd1', title: "The earthquake drill", lines: [{ speaker: "はんちょう", ja: "じしんの ときは、まず あわてないで、きかいから はなれて ください。", bn: "ভূমিকম্পের সময় প্রথমে ঘাবড়াবেন না, যন্ত্র থেকে দূরে সরুন।", en: "In an earthquake, first do not panic and move away from the machines." }, { speaker: "ラヒム", ja: "そのあと、どう すれば いいですか。", bn: "তারপর কী করব?", en: "What should I do after that?" }, { speaker: "はんちょう", ja: "ゆれが とまったら、エレベーターを つかわないで、かいだんで そとへ でて ください。", bn: "কাঁপা থামলে লিফট ব্যবহার না করে সিঁড়ি দিয়ে বাইরে যান।", en: "When the shaking stops, go outside by the stairs without using the lift." }, { speaker: "ラヒム", ja: "ひなんじょは どこですか。", bn: "আশ্রয়কেন্দ্র কোথায়?", en: "Where is the evacuation centre?" }, { speaker: "はんちょう", ja: "となりの しょうがっこうです。", bn: "পাশের প্রাথমিক স্কুল।", en: "The primary school next door." }] },
    { id: 'd2', title: "After a quake", lines: [{ speaker: "たなか", ja: "きのうの じしん、だいじょうぶでしたか。", bn: "কালকের ভূমিকম্পে ঠিক ছিলেন?", en: "Were you all right in yesterday's earthquake?" }, { speaker: "ラヒム", ja: "はい。ゆれた とき、テーブルの したに かくれました。", bn: "জি। কাঁপার সময় টেবিলের নিচে লুকিয়েছিলাম।", en: "Yes. When it shook, I took cover under the table." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "じしん（　）とき、あわてないで ください。", ["の", "な", "に", "が"], 0, "বিশেষ্য + の とき।", "Noun + の とき."),
    mcq(U, 2, 'grammar', 'grammar', "エレベーターを つかわ（　）、かいだんで おりて ください。", ["ないで", "なくて", "なければ", "ない と"], 0, "না করে = ～ないで।", "Without = ～ないで."),
    mcq(U, 3, 'grammar', 'grammar', "にほんに き（　）とき、さむかったです。 (when I arrived)", ["た", "る", "て", "ない"], 0, "কাজের পরে: た + とき।", "After: た + とき."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is ひなんじょ?", ["evacuation centre", "fire station", "hospital", "city office"], 0, "আশ্রয়কেন্দ্র।", "Evacuation centre."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is ゆれます?", ["shake", "fall", "burn", "break"], 0, "কাঁপা।", "Shake."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is かいだん?", ["stairs", "lift", "exit", "roof"], 0, "সিঁড়ি।", "Stairs."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is あわてないで ください?", ["Please do not panic.", "Please hurry.", "Please hide.", "Please wait."], 0, "ঘাবড়াবেন না।", "Please do not panic."),
    mcq(U, 8, 'reading', 'reading', "Read: 「つなみ けいほうが でたら、うみから はなれて、たかい ところへ ひなんして ください。」 What should you do?", ["move away from the sea to high ground", "go to the beach", "stay at home", "take the lift up"], 0, "সমুদ্র থেকে দূরে উঁচু জায়গায়।", "Move to high ground away from the sea."),
  ],
};
