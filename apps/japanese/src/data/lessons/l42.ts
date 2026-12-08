import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l42';
export const l42: Lesson = {
  id: U, unit: 42,
  objectives: ["Ask about experiences with ～たことが ありますか", "List example activities with ～たり ～たり します", "Talk about outings with friends"],
  vocabulary: [
    vocab(U, 1, "やきゅう", "やきゅう", "yakyū", "বেসবল", "baseball", "Sports", ["やきゅうを みます。", "বেসবল দেখি।", "I watch baseball."]),
    vocab(U, 2, "すもう", "すもう", "sumō", "সুমো কুস্তি", "sumo", "Sports", ["すもうを みた ことが ありますか。", "সুমো দেখেছেন কখনো?", "Have you ever seen sumo?"]),
    vocab(U, 3, "カラオケ", "カラオケ", "karaoke", "কারাওকে", "karaoke", "Leisure", ["カラオケで うたいました。", "কারাওকেতে গান গেয়েছি।", "I sang at karaoke."]),
    vocab(U, 4, "はなみ", "はなみ", "hanami", "ফুল দেখা (চেরি)", "cherry-blossom viewing", "Events", ["はなみに いきました。", "চেরি ফুল দেখতে গিয়েছি।", "I went cherry-blossom viewing."]),
    vocab(U, 5, "まつり", "まつり", "matsuri", "উৎসব", "festival", "Events", ["なつまつりが あります。", "গ্রীষ্ম উৎসব আছে।", "There is a summer festival."]),
    vocab(U, 6, "バーベキュー", "バーベキュー", "bābekyū", "বারবিকিউ", "barbecue", "Leisure", ["かわで バーベキューを しました。", "নদীর পাড়ে বারবিকিউ করেছি।", "We had a barbecue by the river."]),
    vocab(U, 7, "キャンプ", "キャンプ", "kyanpu", "ক্যাম্পিং", "camping", "Leisure", ["やまで キャンプを しました。", "পাহাড়ে ক্যাম্পিং করেছি।", "We went camping in the mountains."]),
    vocab(U, 8, "あそびます", "あそびます", "asobimasu", "খেলি, ঘুরে বেড়াই", "play, hang out", "Verbs", ["ともだちと あそびました。", "বন্ধুদের সাথে ঘুরেছি।", "I hung out with friends."]),
    vocab(U, 9, "さんぽ", "さんぽ", "sanpo", "হাঁটাহাঁটি", "a walk", "Leisure", ["こうえんを さんぽします。", "পার্কে হাঁটি।", "I take a walk in the park."]),
    vocab(U, 10, "かいもの", "かいもの", "kaimono", "কেনাকাটা", "shopping", "Leisure", ["かいものを したり、えいがを みたり します。", "কেনাকাটা করি, সিনেমা দেখি ইত্যাদি।", "I shop, watch films and so on."]),
    vocab(U, 11, "たのしみ", "たのしみ", "tanoshimi", "অপেক্ষার আনন্দ", "looking forward to", "Expressions", ["らいしゅうの まつりが たのしみです。", "আগামী সপ্তাহের উৎসবের অপেক্ষায় আছি।", "I am looking forward to next week's festival."]),
    vocab(U, 12, "いちども", "いちども", "ichido mo", "একবারও (না)", "not even once", "Frequency", ["いちども みた ことが ありません。", "একবারও দেখিনি।", "I have never once seen it."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～たことが ありますか", form: "V-た ことが ありますか", bn: "অভিজ্ঞতা জিজ্ঞাসা: た-রূপ + ことが ありますか। উত্তর: はい、あります / いいえ、ありません (いちども …ません)।", en: "Ask about experience: た-form + ことが ありますか. Answer はい、あります or いいえ、ありません.", whenToUse: "Small talk with Japanese coworkers.",
      examples: [{ ja: "すもうを みた ことが あります。", bn: "সুমো দেখেছি।", en: "I have seen sumo.", kind: 'positive' }, { ja: "カラオケに いった ことは いちども ありません。", bn: "কারাওকেতে একবারও যাইনি।", en: "I have never once been to karaoke.", kind: 'negative' }, { ja: "はなみを した ことが ありますか。", bn: "চেরি ফুল দেখতে গিয়েছেন কখনো?", en: "Have you ever done hanami?", kind: 'question' }],
      commonMistakes: ["Answering いいえ、しませんでした: use いいえ、ありません."] }),
    grammar(U, 2, { name: "～たり ～たり します", form: "V-たり V-たり します", bn: "た-রূপ + り = কয়েকটি উদাহরণ (...করি, ...করি ইত্যাদি)। শেষে します লাগে। পুরো তালিকা নয়, উদাহরণ।", en: "た-form + り lists example activities: do things like X and Y. End with します. It is not a full list.", whenToUse: "Describing a day out or your weekends.",
      examples: [{ ja: "しゅうまつは そうじを したり、かいものを したり します。", bn: "সপ্তাহান্তে পরিষ্কার করি, কেনাকাটা করি ইত্যাদি।", en: "At weekends I clean, go shopping and so on.", kind: 'positive' }, { ja: "やすみの ひは でかけたり しません。", bn: "ছুটির দিনে বাইরে টাইরে যাই না।", en: "On my days off I do not go out much.", kind: 'negative' }, { ja: "まつりで なにを したり しましたか。", bn: "উৎসবে কী কী করেছেন?", en: "What sorts of things did you do at the festival?", kind: 'question' }],
      commonMistakes: ["Forgetting the final します."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Hanami", lines: [{ speaker: "たなか", ja: "はなみを した ことが ありますか。", bn: "চেরি ফুল দেখতে গিয়েছেন কখনো?", en: "Have you ever done hanami?" }, { speaker: "ラヒム", ja: "いいえ、いちども ありません。", bn: "না, একবারও না।", en: "No, never." }, { speaker: "たなか", ja: "じゃ、らいしゅう いっしょに いきましょう。たべたり のんだり して、たのしいですよ。", bn: "তাহলে আগামী সপ্তাহে একসাথে যাই। খাওয়া-দাওয়া করে মজা হয়।", en: "Then let us go next week. We eat and drink: it is fun." }, { speaker: "ラヒム", ja: "たのしみです。", bn: "অপেক্ষায় রইলাম।", en: "I am looking forward to it." }] },
    { id: 'd2', title: "The weekend", lines: [{ speaker: "たなか", ja: "しゅうまつは なにを しましたか。", bn: "সপ্তাহান্তে কী করলেন?", en: "What did you do at the weekend?" }, { speaker: "ラヒム", ja: "ともだちと かわで バーベキューを したり、さんぽを したり しました。", bn: "বন্ধুদের সাথে নদীর পাড়ে বারবিকিউ করেছি, হেঁটেছি।", en: "I had a barbecue by the river with friends and went for a walk." }, { speaker: "たなか", ja: "いいですね。", bn: "দারুণ।", en: "Sounds great." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "すもうを み（　）ことが あります。", ["た", "て", "る", "ない"], 0, "অভিজ্ঞতা: た-রূপ।", "Experience: た-form."),
    mcq(U, 2, 'grammar', 'grammar', "そうじを したり、せんたくを （　）します。", ["したり", "して", "した", "する"], 0, "তালিকা: ～たり ～たり।", "～たり ～たり."),
    mcq(U, 3, 'grammar', 'grammar', "はなみを した ことが ありますか。 — No:", ["いいえ、ありません。", "いいえ、しません。", "いいえ、しませんでした。", "いいえ、ないです か。"], 0, "উত্তর: いいえ、ありません।", "Answer: いいえ、ありません."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is まつり?", ["festival", "holiday", "party", "ceremony"], 0, "まつり = উৎসব।", "まつり means festival."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is さんぽ?", ["a walk", "a run", "a ride", "a nap"], 0, "さんぽ = হাঁটাহাঁটি।", "さんぽ means a walk."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What does たのしみです mean?", ["I am looking forward to it.", "It was fun.", "I am tired.", "I am worried."], 0, "অপেক্ষার আনন্দ।", "I am looking forward to it."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is はなみ?", ["cherry-blossom viewing", "fireworks", "a hot spring trip", "mountain climbing"], 0, "চেরি ফুল দেখা।", "Cherry-blossom viewing."),
    mcq(U, 8, 'reading', 'reading', "Read: 「にちようびは ほんを よんだり、おんがくを きいたり します。」 What does the person do on Sundays?", ["reads and listens to music, among other things", "only reads", "works", "goes out with friends"], 0, "পড়া, গান শোনা ইত্যাদি।", "Reads, listens to music and so on."),
  ],
};
