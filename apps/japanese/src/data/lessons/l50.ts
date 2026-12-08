import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l50';
export const l50: Lesson = {
  id: U, unit: 50,
  objectives: ["Say something has just happened with ～た ばかりです", "Report what you heard with ～そうです (hearsay)", "Meet and introduce new people"],
  vocabulary: [
    vocab(U, 1, "ばかり", "ばかり", "-ta bakari", "সবেমাত্র", "just did", "Grammar words", ["にほんに きた ばかりです。", "সবেমাত্র জাপানে এসেছি।", "I have just come to Japan."]),
    vocab(U, 2, "あたらしい ひと", "あたらしい ひと", "atarashii hito", "নতুন মানুষ", "new person", "People", ["あたらしい ひとが はいりました。", "নতুন মানুষ যোগ দিয়েছে।", "A new person has joined."]),
    vocab(U, 3, "しょうかいします", "しょうかいします", "shōkai shimasu", "পরিচয় করিয়ে দিই", "introduce", "Verbs", ["ともだちを しょうかいします。", "বন্ধুর সাথে পরিচয় করিয়ে দিই।", "Let me introduce my friend."]),
    vocab(U, 4, "なかま", "なかま", "nakama", "সহকর্মী, সঙ্গী", "colleague, team mate", "People", ["しごとの なかまです。", "কাজের সঙ্গী।", "He is a work colleague."]),
    vocab(U, 5, "せんぱい", "せんぱい", "senpai", "সিনিয়র", "senior (at work/school)", "People", ["せんぱいに ききます。", "সিনিয়রকে জিজ্ঞাসা করি।", "I ask my senior."]),
    vocab(U, 6, "こうはい", "こうはい", "kōhai", "জুনিয়র", "junior", "People", ["こうはいに おしえます。", "জুনিয়রকে শেখাই।", "I teach my junior."]),
    vocab(U, 7, "ニュース", "ニュース", "nyūsu", "খবর", "news", "Media", ["ニュースに よると、あした あめが ふるそうです。", "খবর অনুযায়ী কাল বৃষ্টি হবে।", "According to the news, it will rain tomorrow."]),
    vocab(U, 8, "に よると", "によると", "ni yoru to", "...অনুযায়ী", "according to", "Grammar words", ["たなかさんに よると、あしたは やすみだそうです。", "তানাকা সাহেবের কথা অনুযায়ী কাল ছুটি।", "According to Mr Tanaka, tomorrow is a holiday."]),
    vocab(U, 9, "うわさ", "うわさ", "uwasa", "গুজব", "rumour", "Media", ["うわさを ききました。", "গুজব শুনেছি।", "I heard a rumour."]),
    vocab(U, 10, "やめます", "やめます", "yamemasu", "ছেড়ে দিই", "quit", "Work", ["かれは かいしゃを やめたそうです。", "তিনি কোম্পানি ছেড়েছেন শুনেছি।", "I heard he quit the company."]),
    vocab(U, 11, "しゅっしん", "しゅっしん", "shusshin", "জন্মস্থান", "hometown, origin", "People", ["ネパール しゅっしんです。", "নেপালের মানুষ।", "He is from Nepal."]),
    vocab(U, 12, "なれます", "なれます", "naremasu", "অভ্যস্ত হই", "get used to", "Verbs", ["しごとに なれましたか。", "কাজে অভ্যস্ত হয়েছেন?", "Have you got used to the work?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "～た ばかりです", form: "V-た ばかりです", bn: "た-রূপ + ばかりです = সবেমাত্র ...করেছি (বক্তার কাছে সময়টা কম মনে হয়)।", en: "た-form + ばかりです = have just done (it feels recent to the speaker).", whenToUse: "Explaining you are new; excusing a mistake.",
      examples: [{ ja: "にほんに きた ばかりなので、まだ よく わかりません。", bn: "সবেমাত্র জাপানে এসেছি, তাই এখনও ভালো বুঝি না।", en: "I have just come to Japan, so I do not understand well yet.", kind: 'positive' }, { ja: "かった ばかりの スマホが うごきません。", bn: "সদ্য কেনা ফোনটা চলছে না।", en: "The phone I just bought does not work.", kind: 'negative' }, { ja: "しごとを はじめた ばかりですか。", bn: "সবেমাত্র কাজ শুরু করেছেন?", en: "Have you just started the job?", kind: 'question' }],
      commonMistakes: ["Using it with a long time ago: it is about how recent it feels."] }),
    grammar(U, 2, { name: "～そうです (hearsay)", form: "Plain form + そうです", bn: "সাধারণ রূপ + そうです = শুনেছি যে... (অন্যের কাছ থেকে শোনা তথ্য)। উৎস: ～に よると। মনে রাখুন: おいしそう (দেখে মনে হওয়া) আর おいしいそう (শুনেছি সুস্বাদু) আলাদা।", en: "Plain form + そうです = I hear that. Source: ～に よると. Note: おいしそう (looks) and おいしいそう (I hear it is tasty) differ.", whenToUse: "Passing on news and announcements.",
      examples: [{ ja: "ニュースに よると、たいふうが くるそうです。", bn: "খবর অনুযায়ী টাইফুন আসছে।", en: "According to the news, a typhoon is coming.", kind: 'positive' }, { ja: "あしたの かいぎは ないそうです。", bn: "শুনলাম কালকের মিটিং হবে না।", en: "I hear there is no meeting tomorrow.", kind: 'negative' }, { ja: "あたらしい ひとは ネパール しゅっしんだそうですね。", bn: "শুনলাম নতুন মানুষটা নেপালের।", en: "I hear the new person is from Nepal.", kind: 'question' }],
      commonMistakes: ["Mixing hearsay そう with the \"looks like\" そう."] }),
  ],
  dialogues: [
    { id: 'd1', title: "A new colleague", lines: [{ speaker: "たなか", ja: "ラヒムさん、こちらは あたらしい なかまの アニルさんです。", bn: "রহিম সাহেব, ইনি নতুন সহকর্মী অনিল।", en: "Rahim, this is our new colleague, Anil." }, { speaker: "アニル", ja: "せんしゅう にほんに きた ばかりです。よろしく おねがいします。", bn: "গত সপ্তাহে সবেমাত্র জাপানে এসেছি। পরিচিত হয়ে খুশি।", en: "I just came to Japan last week. Nice to meet you." }, { speaker: "ラヒム", ja: "ラヒムです。わからない ことは なんでも きいて ください。", bn: "আমি রহিম। না বুঝলে যা-কিছু জিজ্ঞাসা করুন।", en: "I am Rahim. Ask me anything you do not understand." }] },
    { id: 'd2', title: "News", lines: [{ speaker: "ラヒム", ja: "たなかさんに よると、らいげつから きゅうりょうが あがるそうですよ。", bn: "তানাকা সাহেবের কথা অনুযায়ী আগামী মাস থেকে বেতন বাড়বে।", en: "According to Mr Tanaka, our pay goes up from next month." }, { speaker: "アニル", ja: "ほんとうですか。うれしいですね。", bn: "সত্যি? খুশির খবর।", en: "Really? That is great news." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "にほんに き（　）ばかりです。", ["た", "て", "る", "ない"], 0, "সবেমাত্র = た + ばかり。", "Just = た + ばかり."),
    mcq(U, 2, 'grammar', 'grammar', "ニュースに よると、あめが ふる（　）。", ["そうです", "ばかりです", "ように します", "でしょうか ね"], 0, "শোনা কথা = そうです。", "Hearsay = そうです."),
    mcq(U, 3, 'grammar', 'grammar', "Which means \"I hear it is delicious\"?", ["おいしいそうです", "おいしそうです", "おいしすぎます", "おいしく なります"], 0, "শোনা কথা: おいしいそう。", "Hearsay: おいしいそう."),
    mcq(U, 4, 'grammar', 'grammar', "あしたは やすみ（　）そうです。", ["だ", "な", "の", "で"], 0, "বিশেষ্য + だそうです。", "Noun + だそうです."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is せんぱい?", ["senior", "junior", "boss", "customer"], 0, "せんぱい = সিনিয়র।", "Senior."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is なれます in しごとに なれます?", ["get used to", "get tired of", "quit", "start"], 0, "অভ্যস্ত হওয়া।", "Get used to."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is しょうかいします?", ["introduce", "invite", "explain", "interview"], 0, "পরিচয় করানো।", "Introduce."),
    mcq(U, 8, 'reading', 'reading', "Read: 「アニルさんは せんげつ にほんに きた ばかりです。ネパール しゅっしんだそうです。」 What is true?", ["Anil came to Japan last month and is said to be from Nepal.", "Anil has lived in Japan for years.", "Anil is from Bangladesh.", "Anil is leaving Japan."], 0, "গত মাসে এসেছে, নেপালের।", "New last month, from Nepal."),
  ],
};
