import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l47';
export const l47: Lesson = {
  id: U, unit: 47,
  objectives: ["Say what you must do with ～なければ なりません", "Say what you need not do with ～なくても いいです", "Ask for a day off at work"],
  vocabulary: [
    vocab(U, 1, "やすみを とります", "やすみを とります", "yasumi o torimasu", "ছুটি নিই", "take a day off", "Work", ["あした やすみを とりたいです。", "কাল ছুটি নিতে চাই।", "I want to take tomorrow off."]),
    vocab(U, 2, "ざんぎょう", "ざんぎょう", "zangyō", "ওভারটাইম", "overtime", "Work", ["きょうは ざんぎょうが あります。", "আজ ওভারটাইম আছে।", "There is overtime today."]),
    vocab(U, 3, "しゅっきん", "しゅっきん", "shukkin", "কাজে উপস্থিতি", "going to work", "Work", ["どようびも しゅっきんしなければ なりません。", "শনিবারও কাজে যেতে হবে।", "I have to work on Saturday too."]),
    vocab(U, 4, "シフト", "シフト", "shifuto", "শিফট", "shift", "Work", ["シフトを かえても いいですか。", "শিফট বদলাতে পারি?", "May I change my shift?"]),
    vocab(U, 5, "かえます", "かえます", "kaemasu", "বদলাই", "change", "Verbs", ["よていを かえます。", "পরিকল্পনা বদলাই।", "I change my plans."]),
    vocab(U, 6, "じょうし", "じょうし", "jōshi", "ঊর্ধ্বতন", "boss, superior", "Work", ["じょうしに そうだんします。", "ঊর্ধ্বতনের সাথে আলোচনা করি।", "I consult my boss."]),
    vocab(U, 7, "そうだん", "そうだん", "sōdan", "পরামর্শ", "consultation", "Work", ["ちょっと そうだんが あるんですが。", "একটু পরামর্শ ছিল।", "I have something to discuss."]),
    vocab(U, 8, "ほうこく", "ほうこく", "hōkoku", "রিপোর্ট করা", "report", "Work", ["じこは すぐ ほうこくしなければ なりません。", "দুর্ঘটনা সঙ্গে সঙ্গে জানাতে হবে।", "You must report accidents immediately."]),
    vocab(U, 9, "ていしゅつ", "ていしゅつ", "teishutsu", "জমা দেওয়া", "submission", "Procedures", ["しょるいを ていしゅつします。", "কাগজ জমা দিই।", "I submit the documents."]),
    vocab(U, 10, "しょるい", "しょるい", "shorui", "কাগজপত্র", "documents", "Procedures", ["しょるいを かかなければ なりません。", "কাগজপত্র লিখতে হবে।", "I have to fill in documents."]),
    vocab(U, 11, "ようじ", "ようじ", "yōji", "দরকারি কাজ", "errand", "Daily life", ["くやくしょに ようじが あります。", "সিটি অফিসে কাজ আছে।", "I have an errand at the city office."]),
    vocab(U, 12, "だいじょうぶ", "だいじょうぶ", "daijōbu", "ঠিক আছে", "all right", "Expressions", ["あしたは こなくても だいじょうぶです。", "কাল না এলেও চলবে।", "You do not need to come tomorrow."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～なければ なりません", form: "V-ない → なければ なりません", bn: "ない-রূপের ない → なければ なりません = ...করতেই হবে। কথ্য রূপ: ～なきゃ।", en: "ない-form: ない → なければ なりません = must. Casual: ～なきゃ.", whenToUse: "Rules, duties, procedures at work and the city office.",
      examples: [{ ja: "ヘルメットを かぶらなければ なりません。", bn: "হেলমেট পরতেই হবে।", en: "You must wear a helmet.", kind: 'positive' }, { ja: "あしたは はやく おきなければ なりません。", bn: "কাল তাড়াতাড়ি উঠতে হবে।", en: "I must get up early tomorrow.", kind: 'negative' }, { ja: "なんじまでに しょるいを ださなければ なりませんか。", bn: "কয়টার মধ্যে কাগজ জমা দিতে হবে?", en: "By what time must I submit the documents?", kind: 'question' }],
      commonMistakes: ["Saying いかないければ: it is いかなければ."] }),
    grammar(U, 2, { name: "～なくても いいです", form: "V-ない → なくても いいです", bn: "ない-রূপের ない → なくても いいです = ...না করলেও চলবে। \"করতে হবে কি?\" প্রশ্নের \"না\" উত্তর।", en: "ない → なくても いいです = need not. The \"no\" answer to \"Must I...?\".", whenToUse: "Hearing what is optional.",
      examples: [{ ja: "あしたは こなくても いいです。", bn: "কাল না এলেও চলবে।", en: "You do not need to come tomorrow.", kind: 'positive' }, { ja: "くつは ぬがなくても いいです。", bn: "জুতা খুলতে হবে না।", en: "You do not have to take off your shoes.", kind: 'negative' }, { ja: "はんこを もって こなくても いいですか。", bn: "সিল না আনলেও চলবে?", en: "Is it OK if I do not bring my seal?", kind: 'question' }],
      commonMistakes: ["Answering なければ なりませんか with いいえ、なりません: use いいえ、～なくても いいです."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Asking for a day off", lines: [{ speaker: "ラヒム", ja: "すみません、ちょっと そうだんが あるんですが。", bn: "মাফ করবেন, একটু পরামর্শ ছিল।", en: "Excuse me, could I talk to you about something?" }, { speaker: "じょうし", ja: "なんですか。", bn: "কী?", en: "What is it?" }, { speaker: "ラヒム", ja: "らいしゅうの かようび、くやくしょへ いかなければ なりません。やすんでも いいですか。", bn: "আগামী মঙ্গলবার সিটি অফিসে যেতে হবে। ছুটি নিতে পারি?", en: "I have to go to the city office next Tuesday. May I take the day off?" }, { speaker: "じょうし", ja: "いいですよ。シフトを かえて おきます。", bn: "ঠিক আছে। শিফট বদলে রাখব।", en: "That is fine. I will change the shift." }] },
    { id: 'd2', title: "Overtime", lines: [{ speaker: "ラヒム", ja: "きょう ざんぎょうしなければ なりませんか。", bn: "আজ ওভারটাইম করতে হবে?", en: "Do I have to do overtime today?" }, { speaker: "じょうし", ja: "いいえ、しなくても いいですよ。", bn: "না, না করলেও চলবে।", en: "No, you do not have to." }, { speaker: "ラヒム", ja: "ありがとうございます。", bn: "ধন্যবাদ।", en: "Thank you." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "ヘルメットを かぶら（　）。 (must)", ["なければ なりません", "なくても いいです", "ないで ください", "ないです"], 0, "করতেই হবে = なければ なりません।", "Must = なければ なりません."),
    mcq(U, 2, 'grammar', 'grammar', "こ（　）いいです。 (need not come)", ["なくても", "なければ", "ないで", "なくて は"], 0, "না এলেও চলবে = こなくても いいです।", "Need not come = こなくても いいです."),
    mcq(U, 3, 'grammar', 'grammar', "～なければ なりませんか。 — No, you need not:", ["いいえ、～なくても いいです。", "いいえ、なりません。", "いいえ、なければ です。", "はい、なくても いいです。"], 0, "\"না\" উত্তর: ～なくても いいです।", "No answer: ～なくても いいです."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is ざんぎょう?", ["overtime", "night shift", "day off", "holiday pay"], 0, "ざんぎょう = ওভারটাইম।", "Overtime."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is じょうし?", ["boss", "coworker", "customer", "junior"], 0, "じょうし = ঊর্ধ্বতন।", "Boss."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is ほうこく?", ["report", "rest", "change", "meeting"], 0, "ほうこく = রিপোর্ট করা।", "Report."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is しょるい?", ["documents", "stamp", "fee", "card"], 0, "しょるい = কাগজপত্র।", "Documents."),
    mcq(U, 8, 'reading', 'reading', "Read: 「あしたは やすみなので、こなくても いいです。でも、あさってから 8じに きなければ なりません。」 What is true?", ["no need to come tomorrow, but must come at 8 from the day after", "must come tomorrow at 8", "no need to come for two days", "must come tomorrow only"], 0, "কাল না এলেও চলবে, পরশু থেকে ৮টায়।", "Tomorrow off; from the day after, 8 o'clock."),
  ],
};
