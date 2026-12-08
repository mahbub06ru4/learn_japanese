import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l30';
export const l30: Lesson = {
  id: U, unit: 30,
  objectives: ["Say what is happening now with ～ています", "Use もう and まだ", "Talk on the phone about what you are doing"],
  vocabulary: [
    vocab(U, 1, "いま", "いま", "ima", "এখন", "now", "Time", ["いま なにを していますか。", "এখন কী করছেন?", "What are you doing now?"]),
    vocab(U, 2, "もう", "もう", "mō", "ইতোমধ্যে, এর মধ্যেই", "already", "Adverbs", ["もう たべました。", "ইতোমধ্যে খেয়েছি।", "I have already eaten."]),
    vocab(U, 3, "まだ", "まだ", "mada", "এখনও (না)", "not yet, still", "Adverbs", ["まだ たべて いません。", "এখনও খাইনি।", "I have not eaten yet."]),
    vocab(U, 4, "よみます", "よみます", "yomimasu", "পড়ি", "read", "Verbs", ["しんぶんを よんで います。", "পত্রিকা পড়ছি।", "I am reading the newspaper."]),
    vocab(U, 5, "でんわ", "でんわ", "denwa", "ফোন", "telephone", "Things", ["でんわを して います。", "ফোনে কথা বলছি।", "I am on the phone."]),
    vocab(U, 6, "あめ", "あめ", "ame", "বৃষ্টি", "rain", "Weather", ["あめが ふって います。", "বৃষ্টি হচ্ছে।", "It is raining."]),
    vocab(U, 7, "ふります", "ふります", "furimasu", "পড়ে (বৃষ্টি/তুষার)", "fall (rain, snow)", "Weather", ["ゆきが ふります。", "তুষার পড়ে।", "Snow falls."]),
    vocab(U, 8, "しゅくだい", "しゅくだい", "shukudai", "বাড়ির কাজ", "homework", "Study", ["しゅくだいを して います。", "বাড়ির কাজ করছি।", "I am doing homework."]),
    vocab(U, 9, "おわります", "おわります", "owarimasu", "শেষ হয়", "finish, end", "Verbs", ["しごとは もう おわりました。", "কাজ ইতোমধ্যে শেষ।", "Work is already finished."]),
    vocab(U, 10, "はじまります", "はじまります", "hajimarimasu", "শুরু হয়", "begin", "Verbs", ["かいぎは 10じに はじまります。", "মিটিং ১০টায় শুরু।", "The meeting starts at 10."]),
    vocab(U, 11, "そうじ", "そうじ", "sōji", "পরিষ্কার করা", "cleaning", "Work", ["いま そうじを して います。", "এখন পরিষ্কার করছি।", "I am cleaning now."]),
    vocab(U, 12, "ちょうど", "ちょうど", "chōdo", "ঠিক (এখনই)", "just, exactly", "Adverbs", ["ちょうど いま おわりました。", "ঠিক এখনই শেষ হলো।", "It has just finished."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～ています (in progress)", form: "V-て います", bn: "て-রূপ + います = এখন ...করছি (চলমান কাজ)। না-বাচক: ～て いません।", en: "て-form + います = be doing now. Negative: ～て いません.", whenToUse: "Phone calls, reporting what you are doing at work.",
      examples: [{ ja: "いま でんしゃを まって います。", bn: "এখন ট্রেনের অপেক্ষা করছি।", en: "I am waiting for the train now.", kind: 'positive' }, { ja: "いまは テレビを みて いません。", bn: "এখন টিভি দেখছি না।", en: "I am not watching TV now.", kind: 'negative' }, { ja: "あめが ふって いますか。", bn: "বৃষ্টি হচ্ছে?", en: "Is it raining?", kind: 'question' }],
      commonMistakes: ["Using ～ます for \"I am doing now\": use ～ています."] }),
    grammar(U, 2, { name: "もう ～ました / まだ ～て いません", form: "もう V-ました / まだ V-て いません", bn: "もう + ～ました = ইতোমধ্যে করেছি। \"এখনও করিনি\" = まだ + ～て いません (～ませんでした নয়)। ছোট উত্তর: いいえ、まだです।", en: "もう + ～ました = already did. \"Not yet\" = まだ + ～て いません, not ～ませんでした. Short answer: いいえ、まだです.", whenToUse: "Reporting job progress to a supervisor.",
      examples: [{ ja: "もう にもつを おくりました。", bn: "ইতোমধ্যে মালপত্র পাঠিয়েছি।", en: "I have already sent the parcel.", kind: 'positive' }, { ja: "まだ ほうこくしょを かいて いません。", bn: "এখনও রিপোর্ট লিখিনি।", en: "I have not written the report yet.", kind: 'negative' }, { ja: "もう ひるごはんを たべましたか。", bn: "দুপুরের খাবার খেয়েছেন?", en: "Have you had lunch yet?", kind: 'question' }],
      commonMistakes: ["Saying まだ たべませんでした: use まだ たべて いません."] }),
  ],
  dialogues: [
    { id: 'd1', title: "On the phone", lines: [{ speaker: "たなか", ja: "もしもし、ラヒムさん、いま なにを して いますか。", bn: "হ্যালো, রহিম সাহেব, এখন কী করছেন?", en: "Hello Rahim, what are you doing now?" }, { speaker: "ラヒム", ja: "そうこで にもつを はこんで います。", bn: "গুদামে মালপত্র বহন করছি।", en: "I am carrying goods in the warehouse." }, { speaker: "たなか", ja: "そうですか。おわったら、じむしょへ きて ください。", bn: "আচ্ছা। শেষ হলে অফিসে আসুন।", en: "I see. When you finish, please come to the office." }, { speaker: "ラヒム", ja: "はい、わかりました。", bn: "জি, বুঝেছি।", en: "Yes, understood." }] },
    { id: 'd2', title: "Already or not yet", lines: [{ speaker: "たなか", ja: "もう ほうこくしょを かきましたか。", bn: "রিপোর্ট লিখেছেন?", en: "Have you written the report yet?" }, { speaker: "ラヒム", ja: "いいえ、まだです。いま かいて います。", bn: "না, এখনও না। এখন লিখছি।", en: "No, not yet. I am writing it now." }, { speaker: "たなか", ja: "3じまでに おねがいします。", bn: "৩টার মধ্যে দিন।", en: "By 3 o'clock, please." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "いま テレビを み（　）。", ["て います", "ます", "ました", "ません でした"], 0, "চলমান = ～て います।", "In progress = ～て います."),
    mcq(U, 2, 'grammar', 'grammar', "\"Not yet\" is:", ["まだ たべて いません", "まだ たべませんでした", "もう たべません", "まだ たべました"], 0, "এখনও না = まだ ～て いません।", "Not yet = まだ ～て いません."),
    mcq(U, 3, 'grammar', 'grammar', "もう ひるごはんを たべましたか。 — No, not yet:", ["いいえ、まだです。", "いいえ、もうです。", "はい、まだです。", "いいえ、たべます。"], 0, "ছোট উত্তর: いいえ、まだです।", "Short answer: いいえ、まだです."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is あめが ふって います?", ["It is raining.", "It is snowing.", "It is windy.", "It is sunny."], 0, "বৃষ্টি হচ্ছে।", "It is raining."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is おわります?", ["finish", "begin", "continue", "wait"], 0, "おわります = শেষ হয়।", "おわります means finish."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is もう in もう たべました?", ["already", "not yet", "again", "soon"], 0, "もう = ইতোমধ্যে।", "もう means already."),
    mcq(U, 7, 'grammar', 'grammar', "でんわを して （　）。 (am doing)", ["います", "あります", "です", "ます"], 0, "চলমান: ～て います।", "～て います."),
    mcq(U, 8, 'reading', 'reading', "Read: 「たなかさんは いま かいぎを して います。」 What is Mr Tanaka doing?", ["in a meeting now", "finished a meeting", "going to a meeting tomorrow", "cancelled a meeting"], 0, "して います = এখন করছেন।", "He is in a meeting now."),
  ],
};
