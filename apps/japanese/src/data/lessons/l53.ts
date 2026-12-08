import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l53';
export const l53: Lesson = {
  id: U, unit: 53,
  objectives: ["Talk about conditions with ～たら", "Say \"even if\" with ～ても", "Understand notices about local events"],
  vocabulary: [
    vocab(U, 1, "イベント", "イベント", "ibento", "অনুষ্ঠান", "event", "Events", ["まちの イベントに さんかします。", "শহরের অনুষ্ঠানে অংশ নিই।", "I take part in the town event."]),
    vocab(U, 2, "さんかします", "さんかします", "sanka shimasu", "অংশ নিই", "take part", "Events", ["だれでも さんかできます。", "যে কেউ অংশ নিতে পারে।", "Anyone can take part."]),
    vocab(U, 3, "ホール", "ホール", "hōru", "হলঘর", "hall", "Places", ["あめなら ホールで します。", "বৃষ্টি হলে হলঘরে হবে।", "If it rains, it will be in the hall."]),
    vocab(U, 4, "ちゅうし", "ちゅうし", "chūshi", "বাতিল", "cancellation", "Events", ["たいふうが きたら、ちゅうしです。", "টাইফুন এলে বাতিল।", "If a typhoon comes, it is cancelled."]),
    vocab(U, 5, "ばしょ", "ばしょ", "basho", "জায়গা", "place", "Events", ["ばしょは こうえんです。", "জায়গা পার্ক।", "The place is the park."]),
    vocab(U, 6, "うんどうかい", "うんどうかい", "undōkai", "ক্রীড়া দিবস", "sports day", "Events", ["ちいきの うんどうかいが あります。", "এলাকার ক্রীড়া দিবস আছে।", "There is a local sports day."]),
    vocab(U, 7, "ちいき", "ちいき", "chiiki", "এলাকা", "local area", "Places", ["ちいきの ひとと はなします。", "এলাকার মানুষের সাথে কথা বলি।", "I talk with local people."]),
    vocab(U, 8, "おしらせ", "おしらせ", "oshirase", "বিজ্ঞপ্তি", "notice", "Events", ["おしらせを よみました。", "বিজ্ঞপ্তি পড়েছি।", "I read the notice."]),
    vocab(U, 9, "はなび", "はなび", "hanabi", "আতশবাজি", "fireworks", "Events", ["はなびを みに いきます。", "আতশবাজি দেখতে যাই।", "I go to see the fireworks."]),
    vocab(U, 10, "ふります", "ふります", "furimasu", "পড়ে (বৃষ্টি)", "fall (rain)", "Weather", ["あめが ふったら、いきません。", "বৃষ্টি হলে যাব না।", "If it rains, I will not go."]),
    vocab(U, 11, "じかんが あったら", "じかんが あったら", "jikan ga attara", "সময় থাকলে", "if you have time", "Expressions", ["じかんが あったら、きて ください。", "সময় থাকলে আসুন।", "Please come if you have time."]),
    vocab(U, 12, "だれでも", "だれでも", "daredemo", "যে কেউ", "anyone", "Expressions", ["だれでも さんかできます。", "যে কেউ অংশ নিতে পারে।", "Anyone can join."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～たら", form: "V-た / Adj-かった / N だった + ら", bn: "た-রূপ + ら = যদি ...হয় / ...হলে। পরে অনুরোধ, ইচ্ছা, পরিকল্পনা — সব বসতে পারে।", en: "た-form + ら = if / when. Any kind of result can follow, including requests and plans.", whenToUse: "Event notices, plans that depend on the weather.",
      examples: [{ ja: "あめが ふったら、ホールで します。", bn: "বৃষ্টি হলে হলঘরে হবে।", en: "If it rains, we will hold it in the hall.", kind: 'positive' }, { ja: "じかんが なかったら、こなくても いいですよ。", bn: "সময় না থাকলে না এলেও চলবে।", en: "If you do not have time, you do not have to come.", kind: 'negative' }, { ja: "しごとが おわったら、なにを しますか。", bn: "কাজ শেষ হলে কী করবেন?", en: "What will you do when work is over?", kind: 'question' }],
      commonMistakes: ["Saying ふるたら: use the た-form ふったら."] }),
    grammar(U, 2, { name: "～ても", form: "V-て / Adj-くて / N で + も", bn: "て-রূপ + も = এমনকি ...হলেও। ফল একই থাকে: あめが ふっても、やります。", en: "て-form + も = even if. The result does not change: あめが ふっても、やります.", whenToUse: "Rules and plans that do not change.",
      examples: [{ ja: "あめが ふっても、イベントは あります。", bn: "বৃষ্টি হলেও অনুষ্ঠান হবে।", en: "Even if it rains, the event will go ahead.", kind: 'positive' }, { ja: "やすくても、かいません。", bn: "সস্তা হলেও কিনব না।", en: "Even if it is cheap, I will not buy it.", kind: 'negative' }, { ja: "にほんごが へたでも、さんかできますか。", bn: "জাপানিতে কাঁচা হলেও অংশ নিতে পারব?", en: "Can I join even if my Japanese is poor?", kind: 'question' }],
      commonMistakes: ["Confusing ～ても (even if) with ～たら (if)."] }),
  ],
  dialogues: [
    { id: 'd1', title: "The sports day", lines: [{ speaker: "やまだ", ja: "らいしゅうの にちようび、ちいきの うんどうかいが あります。", bn: "আগামী রবিবার এলাকার ক্রীড়া দিবস।", en: "There is a local sports day next Sunday." }, { speaker: "ラヒム", ja: "にほんごが へたでも、さんかできますか。", bn: "জাপানিতে কাঁচা হলেও অংশ নিতে পারব?", en: "Can I join even if my Japanese is poor?" }, { speaker: "やまだ", ja: "もちろん。だれでも さんかできますよ。", bn: "অবশ্যই। যে কেউ পারে।", en: "Of course. Anyone can join." }, { speaker: "ラヒム", ja: "あめが ふったら、どう なりますか。", bn: "বৃষ্টি হলে কী হবে?", en: "What happens if it rains?" }, { speaker: "やまだ", ja: "あめが ふったら、たいいくかんで します。", bn: "বৃষ্টি হলে ব্যায়ামাগারে হবে।", en: "If it rains, it will be in the gym." }] },
    { id: 'd2', title: "Fireworks", lines: [{ speaker: "たなか", ja: "じかんが あったら、はなびを みに いきませんか。", bn: "সময় থাকলে আতশবাজি দেখতে যাবেন?", en: "If you have time, shall we go and see the fireworks?" }, { speaker: "ラヒム", ja: "いいですね。でも あした しごとが あっても、だいじょうぶですか。", bn: "ভালো তো। কিন্তু কাল কাজ থাকলেও ঠিক আছে?", en: "Sounds good. Is it all right even if I have work tomorrow?" }, { speaker: "たなか", ja: "9じに おわるので、だいじょうぶですよ。", bn: "৯টায় শেষ হয়, ঠিক আছে।", en: "It ends at 9, so it is fine." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "あめが ふっ（　）、ちゅうしです。", ["たら", "ても", "て", "たり"], 0, "যদি = たら。", "If = たら."),
    mcq(U, 2, 'grammar', 'grammar', "あめが ふっ（　）、やります。 (even if)", ["ても", "たら", "て", "たり"], 0, "এমনকি ...হলেও = ても。", "Even if = ても."),
    mcq(U, 3, 'grammar', 'grammar', "やすみ（　）、かいしゃへ いきます。 (even on a day off)", ["でも", "だったら", "で", "なら ば"], 0, "বিশেষ্য + でも。", "Noun + でも."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is ちゅうし?", ["cancellation", "postponement", "start", "change of place"], 0, "ちゅうし = বাতিল।", "Cancellation."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is おしらせ?", ["notice", "invitation", "ticket", "map"], 0, "おしらせ = বিজ্ঞপ্তি।", "Notice."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is さんかします?", ["take part", "organise", "watch", "cancel"], 0, "অংশ নেওয়া।", "Take part."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is はなび?", ["fireworks", "festival", "dance", "parade"], 0, "はなび = আতশবাজি।", "Fireworks."),
    mcq(U, 8, 'reading', 'reading', "Read the notice: 「なつまつり 8がつ 10か。あめが ふっても やります。たいふうの ときは ちゅうしです。」 When is it cancelled?", ["only if there is a typhoon", "if it rains", "never", "if few people come"], 0, "টাইফুন হলে বাতিল।", "Only for a typhoon."),
  ],
};
