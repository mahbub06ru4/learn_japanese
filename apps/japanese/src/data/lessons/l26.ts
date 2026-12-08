import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l26';
export const l26: Lesson = {
  id: U, unit: 26,
  objectives: ["Invite someone with ～ませんか", "Suggest doing something together with ～ましょう", "Accept or decline politely"],
  vocabulary: [
    vocab(U, 1, "いっしょに", "いっしょに", "issho ni", "একসাথে", "together", "Adverbs", ["いっしょに いきませんか。", "একসাথে যাবেন?", "Shall we go together?"]),
    vocab(U, 2, "ひるごはん", "ひるごはん", "hirugohan", "দুপুরের খাবার", "lunch", "Food", ["ひるごはんを たべましょう。", "দুপুরের খাবার খাই চলুন।", "Let us have lunch."]),
    vocab(U, 3, "ばんごはん", "ばんごはん", "bangohan", "রাতের খাবার", "dinner", "Food", ["ばんごはんを たべませんか。", "রাতের খাবার খাবেন?", "Would you like to have dinner?"]),
    vocab(U, 4, "あいます", "あいます", "aimasu", "দেখা করি", "meet", "Verbs", ["えきで あいましょう。", "স্টেশনে দেখা করি।", "Let us meet at the station."]),
    vocab(U, 5, "まちます", "まちます", "machimasu", "অপেক্ষা করি", "wait", "Verbs", ["ここで まちます。", "এখানে অপেক্ষা করব।", "I will wait here."]),
    vocab(U, 6, "こんど", "こんど", "kondo", "পরের বার", "next time", "Time", ["また こんど おねがいします。", "আবার পরের বার।", "Next time, please."]),
    vocab(U, 7, "しゅうまつ", "しゅうまつ", "shūmatsu", "সপ্তাহান্ত", "weekend", "Time", ["しゅうまつ ひまですか。", "সপ্তাহান্তে ফাঁকা আছেন?", "Are you free this weekend?"]),
    vocab(U, 8, "ひま", "ひま", "hima", "ফাঁকা, অবসর", "free (not busy)", "Adjectives", ["あしたは ひまです。", "কাল ফাঁকা আছি।", "I am free tomorrow."]),
    vocab(U, 9, "ざんねん", "ざんねん", "zannen", "দুঃখজনক", "a pity", "Expressions", ["ざんねんですが、いけません。", "দুঃখিত, যেতে পারব না।", "Sorry, I cannot go."]),
    vocab(U, 10, "ちょっと…", "ちょっと", "chotto", "একটু... (অস্বীকারের নম্র রূপ)", "that is a bit... (soft no)", "Expressions", ["あしたは ちょっと…。", "কালকে একটু...", "Tomorrow is a bit difficult."]),
    vocab(U, 11, "ええ", "ええ", "ē", "হ্যাঁ", "yes (soft)", "Expressions", ["ええ、いいですね。", "হ্যাঁ, ভালো তো।", "Yes, sounds good."]),
    vocab(U, 12, "ぜひ", "ぜひ", "zehi", "অবশ্যই", "by all means", "Adverbs", ["ぜひ いきたいです。", "অবশ্যই যেতে চাই।", "I would love to go."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～ませんか (invitation)", form: "V-ませんか", bn: "ます → ませんか = \"...করবেন কি?\" নম্রভাবে আমন্ত্রণ। হ্যাঁ বলতে: いいですね, ぜひ। না বলতে সরাসরি না বলে: ざんねんですが… / ちょっと…।", en: "ます → ませんか invites politely: \"Won't you...?\" Accept: いいですね. Decline softly: ざんねんですが… or ちょっと….", whenToUse: "Inviting a coworker to lunch or an event.",
      examples: [{ ja: "いっしょに ひるごはんを たべませんか。", bn: "একসাথে দুপুরের খাবার খাবেন?", en: "Would you like to have lunch together?", kind: 'positive' }, { ja: "すみません、きょうは ちょっと…。", bn: "দুঃখিত, আজ একটু...", en: "Sorry, today is a bit difficult.", kind: 'negative' }, { ja: "しゅうまつ こうえんへ いきませんか。", bn: "সপ্তাহান্তে পার্কে যাবেন?", en: "Shall we go to the park this weekend?", kind: 'question' }],
      commonMistakes: ["Answering with いいえ, いきません sounds rude: use ちょっと… instead."] }),
    grammar(U, 2, { name: "～ましょう / ～ましょうか", form: "V-ましょう", bn: "ます → ましょう = \"চলুন ...করি\"। ～ましょうか = \"...করি কি?\" (প্রস্তাব বা সাহায্যের প্রস্তাব)।", en: "ます → ましょう = \"Let us...\". ～ましょうか = \"Shall we / Shall I...?\"", whenToUse: "Fixing a time and place; offering help.",
      examples: [{ ja: "3じに えきで あいましょう。", bn: "৩টায় স্টেশনে দেখা করি।", en: "Let us meet at the station at 3.", kind: 'positive' }, { ja: "きょうは やめましょう。", bn: "আজ থাক।", en: "Let us not do it today.", kind: 'negative' }, { ja: "どこで まちましょうか。", bn: "কোথায় অপেক্ষা করব?", en: "Where shall we wait?", kind: 'question' }],
      commonMistakes: ["Using ましょう for something only you will do: use ましょうか to offer."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Lunch invitation", lines: [{ speaker: "たなか", ja: "ラヒムさん、いっしょに ひるごはんを たべませんか。", bn: "রহিম সাহেব, একসাথে দুপুরের খাবার খাবেন?", en: "Rahim, would you like to have lunch together?" }, { speaker: "ラヒム", ja: "いいですね。たべましょう。", bn: "ভালো তো। চলুন খাই।", en: "Sounds good. Let us eat." }, { speaker: "たなか", ja: "しょくどうへ いきましょうか。", bn: "ক্যান্টিনে যাবো?", en: "Shall we go to the canteen?" }, { speaker: "ラヒム", ja: "はい、そうしましょう。", bn: "জি, তাই করি।", en: "Yes, let us do that." }] },
    { id: 'd2', title: "A soft no", lines: [{ speaker: "たなか", ja: "しゅうまつ カラオケに いきませんか。", bn: "সপ্তাহান্তে কারাওকেতে যাবেন?", en: "Shall we go to karaoke this weekend?" }, { speaker: "ラヒム", ja: "ざんねんですが、しゅうまつは ちょっと…。", bn: "দুঃখিত, সপ্তাহান্তে একটু...", en: "Sorry, this weekend is a bit difficult." }, { speaker: "たなか", ja: "そうですか。じゃ、また こんど。", bn: "তাই? তাহলে আবার পরের বার।", en: "I see. Next time then." }, { speaker: "ラヒム", ja: "ぜひ おねがいします。", bn: "অবশ্যই।", en: "I would like that." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "Which is an invitation?", ["いきませんか", "いきません", "いきました", "いきますね"], 0, "আমন্ত্রণ = ませんか।", "Invitation = ませんか."),
    mcq(U, 2, 'grammar', 'grammar', "3じに あい（　）。 (Let us meet)", ["ましょう", "ません", "ました", "ませんか ね"], 0, "চলুন = ましょう।", "Let us = ましょう."),
    mcq(U, 3, 'grammar', 'grammar', "A polite way to decline:", ["ちょっと…", "いいえ、いきません", "だめです", "いやです"], 0, "নম্র অস্বীকার: ちょっと…।", "Soft refusal: ちょっと…."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is しゅうまつ?", ["weekend", "weekday", "holiday", "evening"], 0, "しゅうまつ = সপ্তাহান্ত।", "しゅうまつ means weekend."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is いっしょに?", ["together", "alone", "later", "again"], 0, "いっしょに = একসাথে।", "いっしょに means together."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is まちます?", ["wait", "meet", "walk", "call"], 0, "まちます = অপেক্ষা করি।", "まちます means wait."),
    mcq(U, 7, 'grammar', 'grammar', "Offer help: にもつを もち（　）。", ["ましょうか", "ませんか", "ました", "ません"], 0, "সাহায্যের প্রস্তাব: ましょうか।", "Offer: ましょうか."),
    mcq(U, 8, 'reading', 'reading', "Read: 「あした ひまですか。いっしょに えいがを みませんか。」 What is the writer doing?", ["inviting to a film", "refusing a film", "asking the time", "saying sorry"], 0, "みませんか = আমন্ত্রণ।", "An invitation to a film."),
  ],
};
