import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l46';
export const l46: Lesson = {
  id: U, unit: 46,
  objectives: ["Say how things look with ～そうです", "Say something is too much with ～すぎます", "Talk about food and cooking"],
  vocabulary: [
    vocab(U, 1, "おいしそう", "おいしそう", "oishisō", "সুস্বাদু মনে হচ্ছে", "looks delicious", "Food", ["おいしそうですね。", "সুস্বাদু লাগছে তো।", "That looks delicious."]),
    vocab(U, 2, "からい", "からい", "karai", "ঝাল", "spicy", "Food", ["この カレーは からすぎます。", "এই কারি খুব বেশি ঝাল।", "This curry is too spicy."]),
    vocab(U, 3, "あまい", "あまい", "amai", "মিষ্টি", "sweet", "Food", ["あまい ものが すきです。", "মিষ্টি জিনিস পছন্দ।", "I like sweet things."]),
    vocab(U, 4, "しょっぱい", "しょっぱい", "shoppai", "নোনতা", "salty", "Food", ["スープが しょっぱいです。", "স্যুপ নোনতা।", "The soup is salty."]),
    vocab(U, 5, "あじ", "あじ", "aji", "স্বাদ", "taste", "Food", ["あじは どうですか。", "স্বাদ কেমন?", "How does it taste?"]),
    vocab(U, 6, "つくります", "つくります", "tsukurimasu", "বানাই", "make", "Verbs", ["カレーを つくります。", "কারি বানাই।", "I make curry."]),
    vocab(U, 7, "たべすぎます", "たべすぎます", "tabesugimasu", "বেশি খেয়ে ফেলি", "eat too much", "Verbs", ["きのう たべすぎました。", "কাল বেশি খেয়ে ফেলেছি।", "I ate too much yesterday."]),
    vocab(U, 8, "おなか", "おなか", "onaka", "পেট", "stomach", "Body", ["おなかが いっぱいです。", "পেট ভরা।", "I am full."]),
    vocab(U, 9, "いっぱい", "いっぱい", "ippai", "পূর্ণ", "full", "Expressions", ["もう いっぱいです。", "আর পারব না, পেট ভরা।", "I am full now."]),
    vocab(U, 10, "あぶら", "あぶら", "abura", "তেল", "oil", "Food", ["あぶらが おおすぎます。", "তেল খুব বেশি।", "There is too much oil."]),
    vocab(U, 11, "ふりそう", "ふりそう", "furisō", "পড়বে মনে হচ্ছে", "looks like it will fall", "Weather", ["あめが ふりそうです。", "বৃষ্টি হবে মনে হচ্ছে।", "It looks like rain."]),
    vocab(U, 12, "ざいりょう", "ざいりょう", "zairyō", "উপকরণ", "ingredients", "Food", ["ざいりょうを かいます。", "উপকরণ কিনি।", "I buy the ingredients."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～そうです (looks)", form: "Adj-い → そう; Adj-な + そう; V-stem + そう", bn: "দেখে মনে হওয়া: い-বিশেষণ い সরিয়ে そう (おいしそう), な-বিশেষণ + そう (げんきそう), ক্রিয়ার ます-মূল + そう (ふりそう = পড়বে মনে হচ্ছে)। いい → よさそう।", en: "Looks like: い-adjectives drop い + そう (おいしそう); な-adjectives + そう; verb stem + そう (ふりそう). いい → よさそう.", whenToUse: "Commenting on food, people and the weather.",
      examples: [{ ja: "この ケーキ、おいしそうですね。", bn: "এই কেকটা সুস্বাদু লাগছে।", en: "This cake looks delicious.", kind: 'positive' }, { ja: "たなかさんは きょうは げんきが なさそうです。", bn: "তানাকা সাহেবকে আজ ক্লান্ত মনে হচ্ছে।", en: "Mr Tanaka does not look well today.", kind: 'negative' }, { ja: "あめが ふりそうですか。", bn: "বৃষ্টি হবে মনে হচ্ছে?", en: "Does it look like rain?", kind: 'question' }],
      commonMistakes: ["Saying おいしいそう: drop い (that is hearsay, a different grammar).", "Saying いいそう: it is よさそう."] }),
    grammar(U, 2, { name: "～すぎます", form: "V-stem / Adj (drop い/な) + すぎます", bn: "～すぎます = খুব বেশি (মাত্রাতিরিক্ত)। ক্রিয়ার ます-মূল + すぎます (たべすぎます)। বিশেষণ: い/な সরিয়ে すぎます (からすぎます, しずかすぎます)।", en: "～すぎます = too much. Verb stem + すぎます (たべすぎます); adjectives drop い/な (からすぎます).", whenToUse: "Complaining politely; health.",
      examples: [{ ja: "この りょうりは からすぎます。", bn: "এই খাবার খুব বেশি ঝাল।", en: "This dish is too spicy.", kind: 'positive' }, { ja: "あまり はたらきすぎないで ください。", bn: "খুব বেশি কাজ করবেন না।", en: "Please do not work too much.", kind: 'negative' }, { ja: "この くつは おおきすぎませんか。", bn: "এই জুতা খুব বড় না?", en: "Are these shoes not too big?", kind: 'question' }],
      commonMistakes: ["Saying からいすぎます: drop い."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Cooking together", lines: [{ speaker: "たなか", ja: "わあ、おいしそうですね。なんですか。", bn: "বাহ, সুস্বাদু লাগছে। কী এটা?", en: "Wow, that looks delicious. What is it?" }, { speaker: "ラヒム", ja: "バングラデシュの カレーです。どうぞ。", bn: "বাংলাদেশের কারি। নিন।", en: "It is Bangladeshi curry. Please try it." }, { speaker: "たなか", ja: "…ちょっと からすぎます！", bn: "...একটু বেশি ঝাল!", en: "It is a bit too spicy!" }, { speaker: "ラヒム", ja: "すみません。つぎは あまり からく しません。", bn: "দুঃখিত। পরের বার কম ঝাল করব।", en: "Sorry. Next time I will not make it so spicy." }] },
    { id: 'd2', title: "Too much", lines: [{ speaker: "ラヒム", ja: "もう いっぱいです。たべすぎました。", bn: "আর পারব না। বেশি খেয়ে ফেলেছি।", en: "I am full. I ate too much." }, { speaker: "たなか", ja: "ケーキも ありますよ。", bn: "কেকও আছে কিন্তু।", en: "There is cake too." }, { speaker: "ラヒム", ja: "あまそうですね…。すこしだけ ください。", bn: "মিষ্টি লাগছে... একটু দিন।", en: "It looks sweet... Just a little, please." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "おいし（　）です。 (looks)", ["そう", "いそう", "くそう", "なそう"], 0, "い সরিয়ে そう।", "Drop い + そう."),
    mcq(U, 2, 'grammar', 'grammar', "\"Looks good\" from いい:", ["よさそう", "いいそう", "いそう", "よそう"], 0, "ব্যতিক্রম: よさそう।", "Irregular: よさそう."),
    mcq(U, 3, 'grammar', 'grammar', "から（　）。 (too spicy)", ["すぎます", "そうです", "なります", "します"], 0, "খুব বেশি = すぎます।", "Too = すぎます."),
    mcq(U, 4, 'grammar', 'grammar', "あめが ふり（　）です。 (looks like it will rain)", ["そう", "すぎ", "たい", "やすい"], 0, "ক্রিয়ার মূল + そう।", "Verb stem + そう."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is しょっぱい?", ["salty", "sweet", "sour", "bitter"], 0, "しょっぱい = নোনতা।", "Salty."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is ざいりょう?", ["ingredients", "recipe", "dish", "taste"], 0, "ざいりょう = উপকরণ।", "Ingredients."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What does おなかが いっぱいです mean?", ["I am full.", "I am hungry.", "I have a stomach ache.", "I am thirsty."], 0, "পেট ভরা।", "I am full."),
    mcq(U, 8, 'reading', 'reading', "Read: 「この スープは あぶらが おおすぎて、ちょっと しょっぱいです。」 What is the problem?", ["too oily and a bit salty", "too sweet", "too cold", "too spicy"], 0, "তেল বেশি, একটু নোনতা।", "Too oily and salty."),
  ],
};
