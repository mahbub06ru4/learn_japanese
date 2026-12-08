import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l31';
export const l31: Lesson = {
  id: U, unit: 31,
  objectives: ["Ask permission with ～ても いいですか", "Say what is not allowed with ～ては いけません", "Read simple rule signs"],
  vocabulary: [
    vocab(U, 1, "とります", "とります", "torimasu", "তুলি (ছবি)", "take (a photo)", "Verbs", ["しゃしんを とっても いいですか。", "ছবি তুলতে পারি?", "May I take a photo?"]),
    vocab(U, 2, "すわります", "すわります", "suwarimasu", "বসি", "sit", "Verbs", ["ここに すわっても いいですか。", "এখানে বসতে পারি?", "May I sit here?"]),
    vocab(U, 3, "はいります", "はいります", "hairimasu", "ঢুকি", "enter", "Verbs", ["はいっても いいですか。", "ঢুকতে পারি?", "May I come in?"]),
    vocab(U, 4, "あけます", "あけます", "akemasu", "খুলি", "open", "Verbs", ["まどを あけても いいですか。", "জানালা খুলতে পারি?", "May I open the window?"]),
    vocab(U, 5, "しめます", "しめます", "shimemasu", "বন্ধ করি", "close", "Verbs", ["ドアを しめて ください。", "দরজা বন্ধ করুন।", "Please close the door."]),
    vocab(U, 6, "おきます", "おきます", "okimasu", "রাখি", "put, place", "Verbs", ["ここに にもつを おいても いいですか。", "এখানে মালপত্র রাখতে পারি?", "May I put my luggage here?"]),
    vocab(U, 7, "たばこ", "たばこ", "tabako", "সিগারেট", "cigarette", "Things", ["ここで たばこを すっては いけません。", "এখানে ধূমপান নিষেধ।", "You must not smoke here."]),
    vocab(U, 8, "すいます", "すいます", "suimasu", "টানি (ধূমপান)", "smoke, inhale", "Verbs", ["たばこを すいません。", "ধূমপান করি না।", "I do not smoke."]),
    vocab(U, 9, "びじゅつかん", "びじゅつかん", "bijutsukan", "শিল্প জাদুঘর", "art museum", "Places", ["びじゅつかんで しゃしんを とっては いけません。", "জাদুঘরে ছবি তোলা নিষেধ।", "You must not take photos in the museum."]),
    vocab(U, 10, "どうぞ", "どうぞ", "dōzo", "নিন, করুন (অনুমতি)", "please, go ahead", "Expressions", ["はい、どうぞ。", "জি, করুন।", "Yes, go ahead."]),
    vocab(U, 11, "だめ", "だめ", "dame", "চলবে না", "not allowed, no good", "Expressions", ["ここは だめです。", "এখানে চলবে না।", "Not here."]),
    vocab(U, 12, "きんえん", "きんえん", "kin'en", "ধূমপান নিষেধ", "no smoking", "Signs", ["きんえんです。", "ধূমপান নিষেধ।", "No smoking."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～ても いいですか", form: "V-て も いいですか", bn: "て-রূপ + も いいですか = ...করতে পারি? (অনুমতি চাওয়া)। হ্যাঁ: はい、どうぞ। না: すみません、ちょっと…।", en: "て-form + も いいですか = May I...? Yes: はい、どうぞ. No: すみません、ちょっと….", whenToUse: "Asking a supervisor, a host or a shop.",
      examples: [{ ja: "まどを あけても いいですか。", bn: "জানালা খুলতে পারি?", en: "May I open the window?", kind: 'positive' }, { ja: "すみません、ここは ちょっと…。", bn: "দুঃখিত, এখানে একটু...", en: "Sorry, not here.", kind: 'negative' }, { ja: "この いすに すわっても いいですか。", bn: "এই চেয়ারে বসতে পারি?", en: "May I sit on this chair?", kind: 'question' }],
      commonMistakes: ["Saying とりても: the て-form is とって."] }),
    grammar(U, 2, { name: "～ては いけません", form: "V-て は いけません", bn: "て-রূপ + は いけません = ...করা নিষেধ। নিয়ম ও সতর্কবার্তায় ব্যবহার হয়। নিজের ঊর্ধ্বতনকে বলবেন না।", en: "て-form + は いけません = must not. Used for rules and warnings, not to your superiors.", whenToUse: "Safety rules, signs, dormitory rules.",
      examples: [{ ja: "こうじょうで たばこを すっては いけません。", bn: "কারখানায় ধূমপান নিষেধ।", en: "You must not smoke in the factory.", kind: 'positive' }, { ja: "ここに くるまを とめては いけません。", bn: "এখানে গাড়ি রাখা নিষেধ।", en: "You must not park here.", kind: 'negative' }, { ja: "ここで たべては いけませんか。", bn: "এখানে খাওয়া নিষেধ কি?", en: "Is eating not allowed here?", kind: 'question' }],
      commonMistakes: ["Using it to a boss: it sounds like a scolding."] }),
  ],
  dialogues: [
    { id: 'd1', title: "At the museum", lines: [{ speaker: "ラヒム", ja: "すみません、しゃしんを とっても いいですか。", bn: "মাফ করবেন, ছবি তুলতে পারি?", en: "Excuse me, may I take photos?" }, { speaker: "かかりいん", ja: "すみません、なかでは とっては いけません。", bn: "দুঃখিত, ভিতরে ছবি তোলা নিষেধ।", en: "Sorry, no photos inside." }, { speaker: "ラヒム", ja: "そとは いいですか。", bn: "বাইরে চলবে?", en: "Is it OK outside?" }, { speaker: "かかりいん", ja: "はい、そとは どうぞ。", bn: "জি, বাইরে করুন।", en: "Yes, outside is fine." }] },
    { id: 'd2', title: "At work", lines: [{ speaker: "ラヒム", ja: "ここに にもつを おいても いいですか。", bn: "এখানে মালপত্র রাখতে পারি?", en: "May I put my things here?" }, { speaker: "たなか", ja: "そこは だめです。あそこの ロッカーに おいて ください。", bn: "ওখানে না। ওই লকারে রাখুন।", en: "Not there. Please put them in that locker." }, { speaker: "ラヒム", ja: "わかりました。", bn: "বুঝেছি।", en: "Understood." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "すわ（　）も いいですか。", ["って", "りて", "んで", "いて"], 0, "নিয়ম: すわります → すわって।", "すわります → すわって."),
    mcq(U, 2, 'grammar', 'grammar', "Which asks permission?", ["はいっても いいですか。", "はいって ください。", "はいっては いけません。", "はいりませんか。"], 0, "অনুমতি: ～ても いいですか।", "Permission: ～ても いいですか."),
    mcq(U, 3, 'grammar', 'grammar', "Which means \"must not\"?", ["～ては いけません", "～ても いいです", "～て ください", "～ましょう"], 0, "নিষেধ = ～ては いけません।", "Must not = ～ては いけません."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What does きんえん mean?", ["No smoking", "No entry", "No photos", "No parking"], 0, "きんえん = ধূমপান নিষেধ।", "No smoking."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is あけます?", ["open", "close", "enter", "sit"], 0, "あけます = খুলি।", "あけます means open."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "The reply to a permission request meaning \"go ahead\":", ["はい、どうぞ。", "いいえ、だめです。", "はい、いけません。", "いただきます。"], 0, "অনুমতি দিতে: どうぞ।", "Go ahead: どうぞ."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is しめます?", ["close", "open", "put", "use"], 0, "しめます = বন্ধ করি।", "しめます means close."),
    mcq(U, 8, 'reading', 'reading', "Read the sign: 「ここで たべたり のんだり しては いけません。」 What does it say?", ["No eating or drinking here.", "Eat and drink here.", "Buy food here.", "No smoking here."], 0, "খাওয়া-দাওয়া নিষেধ।", "No eating or drinking here."),
  ],
};
