import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l38';
export const l38: Lesson = {
  id: U, unit: 38,
  objectives: ["Describe change with ～く／に なります", "Make careful guesses with ～でしょう", "Talk about seasons and weather"],
  vocabulary: [
    vocab(U, 1, "はる", "はる", "haru", "বসন্ত", "spring", "Seasons", ["はるは あたたかいです。", "বসন্ত উষ্ণ।", "Spring is warm."]),
    vocab(U, 2, "なつ", "なつ", "natsu", "গ্রীষ্ম", "summer", "Seasons", ["なつは あついです。", "গ্রীষ্ম গরম।", "Summer is hot."]),
    vocab(U, 3, "あき", "あき", "aki", "শরৎ", "autumn", "Seasons", ["あきは すずしいです。", "শরৎ ঠান্ডা-ঠান্ডা।", "Autumn is cool."]),
    vocab(U, 4, "ふゆ", "ふゆ", "fuyu", "শীত", "winter", "Seasons", ["ふゆは さむく なります。", "শীতে ঠান্ডা হয়।", "It gets cold in winter."]),
    vocab(U, 5, "あたたかい", "あたたかい", "atatakai", "উষ্ণ", "warm", "Weather", ["きょうは あたたかいですね。", "আজ উষ্ণ তো।", "It is warm today."]),
    vocab(U, 6, "すずしい", "すずしい", "suzushii", "ঠান্ডা-ঠান্ডা, আরামদায়ক", "cool", "Weather", ["よるは すずしく なりました。", "রাতে ঠান্ডা হয়েছে।", "The nights have become cool."]),
    vocab(U, 7, "はれ", "はれ", "hare", "রোদেলা", "sunny", "Weather", ["あしたは はれでしょう。", "কাল সম্ভবত রোদ থাকবে।", "It will probably be sunny tomorrow."]),
    vocab(U, 8, "くもり", "くもり", "kumori", "মেঘলা", "cloudy", "Weather", ["きょうは くもりです。", "আজ মেঘলা।", "It is cloudy today."]),
    vocab(U, 9, "たいふう", "たいふう", "taifū", "টাইফুন", "typhoon", "Weather", ["たいふうが きます。", "টাইফুন আসছে।", "A typhoon is coming."]),
    vocab(U, 10, "てんきよほう", "てんきよほう", "tenki yohō", "আবহাওয়ার পূর্বাভাস", "weather forecast", "Weather", ["てんきよほうを みます。", "আবহাওয়ার পূর্বাভাস দেখি।", "I check the weather forecast."]),
    vocab(U, 11, "～ど", "ど", "-do", "...ডিগ্রি", "degrees", "Weather", ["きょうは 35ど あります。", "আজ ৩৫ ডিগ্রি।", "It is 35 degrees today."]),
    vocab(U, 12, "なります", "なります", "narimasu", "হয়ে যায়", "become", "Verbs", ["さむく なりました。", "ঠান্ডা হয়ে গেছে।", "It has become cold."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～く／に なります", form: "Adj-く なります; Adj-な / N に なります", bn: "পরিবর্তন বোঝাতে: い-বিশেষণ い → く + なります (さむく なります); な-বিশেষণ ও বিশেষ্য + に なります (しずかに, はるに)।", en: "Change: い-adjectives い → く + なります; な-adjectives and nouns + に なります.", whenToUse: "Seasons, health, skills, job changes.",
      examples: [{ ja: "4がつに なると、あたたかく なります。", bn: "এপ্রিল এলে উষ্ণ হয়।", en: "In April it gets warm.", kind: 'positive' }, { ja: "くすりを のんでも よく なりません。", bn: "ওষুধ খেয়েও ভালো হচ্ছে না।", en: "Even with medicine I am not getting better.", kind: 'negative' }, { ja: "にほんごが じょうずに なりましたか。", bn: "জাপানি ভালো হয়েছে?", en: "Has your Japanese improved?", kind: 'question' }],
      commonMistakes: ["Saying さむいに なります: it is さむく なります."] }),
    grammar(U, 2, { name: "～でしょう", form: "Plain form / N / Adj でしょう", bn: "でしょう = সম্ভবত (আবহাওয়ার পূর্বাভাসে খুব প্রচলিত)। বিশেষ্য ও な-বিশেষণের পরে সরাসরি বসে: はれでしょう।", en: "でしょう = probably, very common in weather forecasts. It follows nouns directly: はれでしょう.", whenToUse: "Forecasts, careful predictions.",
      examples: [{ ja: "あしたは あめが ふるでしょう。", bn: "কাল সম্ভবত বৃষ্টি হবে।", en: "It will probably rain tomorrow.", kind: 'positive' }, { ja: "あしたは さむく ないでしょう。", bn: "কাল সম্ভবত ঠান্ডা হবে না।", en: "It will probably not be cold tomorrow.", kind: 'negative' }, { ja: "あしたは はれるでしょうか。", bn: "কাল কি রোদ উঠবে?", en: "Will it be sunny tomorrow, I wonder?", kind: 'question' }],
      commonMistakes: ["Saying はれだでしょう: no だ before でしょう."] }),
  ],
  dialogues: [
    { id: 'd1', title: "The forecast", lines: [{ speaker: "たなか", ja: "てんきよほうを みましたか。", bn: "আবহাওয়ার পূর্বাভাস দেখেছেন?", en: "Did you see the forecast?" }, { speaker: "ラヒム", ja: "はい。あしたは たいふうが くるでしょう。", bn: "জি। কাল সম্ভবত টাইফুন আসবে।", en: "Yes. A typhoon will probably come tomorrow." }, { speaker: "たなか", ja: "じゃ、そとの しごとは やめましょう。", bn: "তাহলে বাইরের কাজ থাক।", en: "Then let us stop the outdoor work." }] },
    { id: 'd2', title: "Seasons", lines: [{ speaker: "たなか", ja: "にほんの ふゆは どうですか。", bn: "জাপানের শীত কেমন?", en: "How is winter in Japan?" }, { speaker: "ラヒム", ja: "とても さむいです。でも、ゆきは きれいです。", bn: "খুব ঠান্ডা। কিন্তু তুষার সুন্দর।", en: "Very cold. But the snow is beautiful." }, { speaker: "たなか", ja: "はるに なると、さくらが さきますよ。", bn: "বসন্তে সাকুরা ফোটে।", en: "In spring the cherry blossoms bloom." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "さむ（　）なりました。", ["く", "い", "に", "な"], 0, "নিয়ম: い → く + なります।", "い → く + なります."),
    mcq(U, 2, 'grammar', 'grammar', "しずか（　）なりました。", ["に", "く", "な", "で"], 0, "な-বিশেষণ + に なります।", "な-adjective + に なります."),
    mcq(U, 3, 'grammar', 'grammar', "あしたは あめ（　）。 (probably)", ["でしょう", "だでしょう", "のでしょう か", "でした"], 0, "সম্ভবত = でしょう।", "Probably = でしょう."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is あき?", ["autumn", "spring", "summer", "winter"], 0, "あき = শরৎ।", "あき is autumn."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is くもり?", ["cloudy", "sunny", "rainy", "windy"], 0, "くもり = মেঘলা।", "くもり means cloudy."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is すずしい?", ["cool", "warm", "hot", "humid"], 0, "すずしい = আরামদায়ক ঠান্ডা।", "すずしい means cool."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is たいふう?", ["typhoon", "earthquake", "snowstorm", "flood"], 0, "たいふう = টাইফুন।", "たいふう is a typhoon."),
    mcq(U, 8, 'reading', 'reading', "Read: 「あしたは あさ くもりで、ごごから あめが ふるでしょう。」 What will the weather be?", ["cloudy in the morning, rain from the afternoon", "rain all day", "sunny in the morning", "snow in the afternoon"], 0, "সকালে মেঘলা, দুপুর থেকে বৃষ্টি।", "Cloudy morning, rain later."),
  ],
};
