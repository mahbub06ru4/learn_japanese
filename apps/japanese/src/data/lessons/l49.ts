import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l49';
export const l49: Lesson = {
  id: U, unit: 49,
  objectives: ["Talk about giving and receiving with あげる, くれる, もらう", "Describe things with a verb before a noun", "Thank people for gifts"],
  vocabulary: [
    vocab(U, 1, "あげます", "あげます", "agemasu", "দিই (অন্যকে)", "give (to others)", "Giving", ["ともだちに はなを あげました。", "বন্ধুকে ফুল দিয়েছি।", "I gave flowers to a friend."]),
    vocab(U, 2, "くれます", "くれます", "kuremasu", "দেয় (আমাকে)", "give (to me)", "Giving", ["あにが とけいを くれました。", "বড় ভাই আমাকে ঘড়ি দিয়েছে।", "My older brother gave me a watch."]),
    vocab(U, 3, "もらいます", "もらいます", "moraimasu", "পাই", "receive", "Giving", ["せんせいに ほんを もらいました。", "শিক্ষকের কাছ থেকে বই পেয়েছি।", "I received a book from my teacher."]),
    vocab(U, 4, "プレゼント", "プレゼント", "purezento", "উপহার", "present", "Giving", ["プレゼントを かいました。", "উপহার কিনেছি।", "I bought a present."]),
    vocab(U, 5, "おまもり", "おまもり", "omamori", "সৌভাগ্যের তাবিজ (জাপানি)", "good-luck charm", "Things", ["これは おまもりです。", "এটা সৌভাগ্যের তাবিজ।", "This is a good-luck charm."]),
    vocab(U, 6, "あに", "あに", "ani", "(আমার) বড় ভাই", "(my) older brother", "Family", ["あには ダッカに います。", "বড় ভাই ঢাকায় আছে।", "My older brother is in Dhaka."]),
    vocab(U, 7, "あね", "あね", "ane", "(আমার) বড় বোন", "(my) older sister", "Family", ["あねが てがみを くれました。", "বড় বোন চিঠি দিয়েছে।", "My older sister sent me a letter."]),
    vocab(U, 8, "おとうと", "おとうと", "otōto", "ছোট ভাই", "younger brother", "Family", ["おとうとに くつを あげました。", "ছোট ভাইকে জুতা দিয়েছি।", "I gave my younger brother shoes."]),
    vocab(U, 9, "いもうと", "いもうと", "imōto", "ছোট বোন", "younger sister", "Family", ["いもうとは がくせいです。", "ছোট বোন ছাত্রী।", "My younger sister is a student."]),
    vocab(U, 10, "おれい", "おれい", "orei", "কৃতজ্ঞতা, ধন্যবাদ", "thanks", "Expressions", ["おれいを いいました。", "ধন্যবাদ জানিয়েছি।", "I said thank you."]),
    vocab(U, 11, "てがみ", "てがみ", "tegami", "চিঠি", "letter", "Things", ["ははに てがみを かきます。", "মাকে চিঠি লিখি।", "I write a letter to my mother."]),
    vocab(U, 12, "たいせつ", "たいせつ", "taisetsu", "মূল্যবান", "precious, important", "Adjectives", ["これは たいせつな ものです。", "এটা মূল্যবান জিনিস।", "This is a precious thing."]),
  ],
  grammar: [
    grammar(U, 1, { name: "あげる・くれる・もらう", form: "A は B に N を あげます; B は (わたしに) N を くれます; わたしは B に／から N を もらいます", bn: "あげます = আমি/অন্য কেউ অন্যকে দেয়। くれます = কেউ আমাকে (বা আমার পরিবারকে) দেয়। もらいます = পাই (দাতার পরে に বা から)। \"আমাকে দিয়েছে\" বলতে あげました নয়, くれました。", en: "あげます = give to someone else. くれます = someone gives to me or my family. もらいます = receive (from: に or から). Someone gave me: くれました, never あげました.", whenToUse: "Gifts, help, talking about family.",
      examples: [{ ja: "ははが この セーターを くれました。", bn: "মা এই সোয়েটারটা দিয়েছেন।", en: "My mother gave me this sweater.", kind: 'positive' }, { ja: "わたしは だれにも あげませんでした。", bn: "কাউকে দিইনি।", en: "I did not give it to anyone.", kind: 'negative' }, { ja: "その とけいは だれに もらいましたか。", bn: "ওই ঘড়ি কার কাছ থেকে পেয়েছেন?", en: "Who did you get that watch from?", kind: 'question' }],
      commonMistakes: ["Saying たなかさんが わたしに あげました: use くれました."] }),
    grammar(U, 2, { name: "Relative clauses (V + N)", form: "Plain form + N", bn: "জাপানিতে বিশেষ্যের আগে সাধারণ রূপের ক্রিয়া বসিয়ে বর্ণনা করা যায়: あにが くれた おまもり (বড় ভাইয়ের দেওয়া তাবিজ)। বর্ণনাকারী বাক্যে কর্তা は নয়, が নেয়।", en: "Put a plain-form verb clause before a noun to describe it: あにが くれた おまもり = the charm my brother gave me. The subject inside takes が, not は.", whenToUse: "Describing people and things precisely.",
      examples: [{ ja: "これは にほんで かった カメラです。", bn: "এটা জাপানে কেনা ক্যামেরা।", en: "This is a camera I bought in Japan.", kind: 'positive' }, { ja: "きのう あった ひとの なまえが おもいだせません。", bn: "কাল যার সাথে দেখা হয়েছে তার নাম মনে পড়ছে না।", en: "I cannot remember the name of the person I met yesterday.", kind: 'negative' }, { ja: "あそこで はなして いる ひとは だれですか。", bn: "ওখানে যিনি কথা বলছেন তিনি কে?", en: "Who is the person talking over there?", kind: 'question' }],
      commonMistakes: ["Using ます before a noun: あにが くれました おまもり is wrong."] }),
  ],
  dialogues: [
    { id: 'd1', title: "The good-luck charm", lines: [{ speaker: "たなか", ja: "それは なんですか。", bn: "ওটা কী?", en: "What is that?" }, { speaker: "ラヒム", ja: "あにが くれた おまもりです。にほんへ くる まえに もらいました。", bn: "বড় ভাইয়ের দেওয়া তাবিজ। জাপানে আসার আগে পেয়েছি।", en: "It is a charm my brother gave me. I got it before coming to Japan." }, { speaker: "たなか", ja: "たいせつな ものですね。", bn: "মূল্যবান জিনিস তো।", en: "That is precious." }] },
    { id: 'd2', title: "Thanks for the gift", lines: [{ speaker: "ラヒム", ja: "たなかさん、きのうは プレゼントを くれて、ありがとうございました。", bn: "তানাকা সাহেব, কাল উপহার দেওয়ার জন্য ধন্যবাদ।", en: "Mr Tanaka, thank you for the present yesterday." }, { speaker: "たなか", ja: "いいえ。きに いりましたか。", bn: "না না। পছন্দ হয়েছে?", en: "Not at all. Did you like it?" }, { speaker: "ラヒム", ja: "はい、まいにち つかって います。", bn: "জি, প্রতিদিন ব্যবহার করছি।", en: "Yes, I use it every day." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "たなかさんが わたしに ほんを （　）。", ["くれました", "あげました", "もらいました", "しました"], 0, "আমাকে দিয়েছে = くれました。", "Gave me = くれました."),
    mcq(U, 2, 'grammar', 'grammar', "わたしは ともだち（　）はなを もらいました。", ["に", "を", "が", "で"], 0, "দাতার পরে に (বা から)।", "From: に or から."),
    mcq(U, 3, 'grammar', 'grammar', "わたしは いもうとに かばんを （　）。", ["あげました", "くれました", "もらいました", "いただきました か"], 0, "অন্যকে দেওয়া = あげました。", "Give to others = あげました."),
    mcq(U, 4, 'grammar', 'grammar', "これは ははが （　）セーターです。", ["くれた", "くれました", "くれます の", "くれて"], 0, "বিশেষ্যের আগে সাধারণ রূপ।", "Plain form before a noun."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is おとうと?", ["younger brother", "older brother", "younger sister", "father"], 0, "おとうと = ছোট ভাই।", "Younger brother."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is もらいます?", ["receive", "give", "lend", "send"], 0, "もらいます = পাই।", "Receive."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is たいせつ?", ["precious", "expensive", "old", "new"], 0, "たいせつ = মূল্যবান।", "Precious."),
    mcq(U, 8, 'reading', 'reading', "Read: 「たんじょうびに あねが とけいを くれました。わたしは あねに おれいの てがみを かきました。」 Who gave the watch?", ["the older sister", "the writer", "the younger sister", "a friend"], 0, "あね = বড় বোন দিয়েছে।", "The older sister."),
  ],
};
