import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l28';
export const l28: Lesson = {
  id: U, unit: 28,
  objectives: ["Say months, dates and days of the week", "Ask when with いつ", "Talk about birthdays and schedules"],
  vocabulary: [
    vocab(U, 1, "いつ", "いつ", "itsu", "কবে", "when", "Questions", ["たんじょうびは いつですか。", "জন্মদিন কবে?", "When is your birthday?"]),
    vocab(U, 2, "たんじょうび", "たんじょうび", "tanjōbi", "জন্মদিন", "birthday", "Time", ["たんじょうびは 5がつ 3かです。", "জন্মদিন ৫ মে।", "My birthday is 3 May."]),
    vocab(U, 3, "～がつ", "がつ", "-gatsu", "...মাস (মাসের নাম)", "month (name)", "Time", ["4がつに にほんへ きました。", "এপ্রিলে জাপানে এসেছি।", "I came to Japan in April."]),
    vocab(U, 4, "ついたち", "ついたち", "tsuitachi", "মাসের ১ তারিখ", "1st (of the month)", "Time", ["4がつ ついたちです。", "১ এপ্রিল।", "It is 1 April."]),
    vocab(U, 5, "はつか", "はつか", "hatsuka", "২০ তারিখ", "20th (of the month)", "Time", ["きゅうりょうびは はつかです。", "বেতনের দিন ২০ তারিখ।", "Payday is the 20th."]),
    vocab(U, 6, "げつようび", "げつようび", "getsuyōbi", "সোমবার", "Monday", "Days", ["げつようびから しごとです。", "সোমবার থেকে কাজ।", "Work starts on Monday."]),
    vocab(U, 7, "すいようび", "すいようび", "suiyōbi", "বুধবার", "Wednesday", "Days", ["すいようびは やすみです。", "বুধবার ছুটি।", "Wednesday is my day off."]),
    vocab(U, 8, "きんようび", "きんようび", "kin'yōbi", "শুক্রবার", "Friday", "Days", ["きんようびに モスクへ いきます。", "শুক্রবারে মসজিদে যাই।", "I go to the mosque on Friday."]),
    vocab(U, 9, "どようび", "どようび", "doyōbi", "শনিবার", "Saturday", "Days", ["どようびは ひまです。", "শনিবার ফাঁকা।", "I am free on Saturday."]),
    vocab(U, 10, "にちようび", "にちようび", "nichiyōbi", "রবিবার", "Sunday", "Days", ["にちようびに かいものを します。", "রবিবারে কেনাকাটা করি।", "I go shopping on Sunday."]),
    vocab(U, 11, "なんようび", "なんようび", "nan'yōbi", "কী বার", "what day of the week", "Questions", ["きょうは なんようびですか。", "আজ কী বার?", "What day is it today?"]),
    vocab(U, 12, "らいしゅう", "らいしゅう", "raishū", "আগামী সপ্তাহ", "next week", "Time", ["らいしゅう テストが あります。", "আগামী সপ্তাহে পরীক্ষা আছে।", "There is a test next week."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Months and dates", form: "N がつ N にち", bn: "মাস: いちがつ … じゅうにがつ (৪ = しがつ, ৭ = しちがつ, ৯ = くがつ)। তারিখ ১–১০ বিশেষ: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか; ১৪ = じゅうよっか, ২০ = はつか।", en: "Months: いちがつ to じゅうにがつ (4 しがつ, 7 しちがつ, 9 くがつ). Dates 1-10 are special: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか; 14th じゅうよっか, 20th はつか.", whenToUse: "Forms, birthdays, contracts and visa dates.",
      examples: [{ ja: "わたしの たんじょうびは 12がつ 16にちです。", bn: "আমার জন্মদিন ১৬ ডিসেম্বর।", en: "My birthday is 16 December.", kind: 'positive' }, { ja: "みっかじゃ ありません。よっかです。", bn: "৩ তারিখ নয়। ৪ তারিখ।", en: "Not the 3rd. The 4th.", kind: 'negative' }, { ja: "しけんは なんがつ なんにちですか。", bn: "পরীক্ষা কোন মাসের কত তারিখে?", en: "What date is the exam?", kind: 'question' }],
      commonMistakes: ["Saying いちにち for the 1st: it is ついたち.", "Saying よんがつ for April: it is しがつ."] }),
    grammar(U, 2, { name: "Days of the week + に", form: "N ようび に V", bn: "বারের নাম ～ようび। নির্দিষ্ট বারের পরে に বসতে পারে: すいようびに やすみます। きょう, あした, らいしゅう-এর পরে に বসে না।", en: "Days end in ～ようび and can take に: すいようびに やすみます. No に after きょう, あした, らいしゅう.", whenToUse: "Shift schedules and days off.",
      examples: [{ ja: "きんようびに モスクへ いきます。", bn: "শুক্রবারে মসজিদে যাই।", en: "I go to the mosque on Friday.", kind: 'positive' }, { ja: "にちようびは はたらきません。", bn: "রবিবার কাজ করি না।", en: "I do not work on Sunday.", kind: 'negative' }, { ja: "なんようびに やすみますか。", bn: "কোন বারে ছুটি নেন?", en: "Which day do you take off?", kind: 'question' }],
      commonMistakes: ["Saying らいしゅうに: no に."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Birthdays", lines: [{ speaker: "たなか", ja: "ラヒムさんの たんじょうびは いつですか。", bn: "রহিম সাহেবের জন্মদিন কবে?", en: "When is your birthday, Rahim?" }, { speaker: "ラヒム", ja: "12がつ 16にちです。バングラデシュの しょうりきねんびです。", bn: "১৬ ডিসেম্বর। বাংলাদেশের বিজয় দিবস।", en: "16 December. It is Victory Day in Bangladesh." }, { speaker: "たなか", ja: "そうですか。おぼえやすいですね。", bn: "তাই নাকি? মনে রাখা সহজ।", en: "Really? That is easy to remember." }] },
    { id: 'd2', title: "Days off", lines: [{ speaker: "たなか", ja: "やすみは なんようびですか。", bn: "ছুটি কী বার?", en: "Which day is your day off?" }, { speaker: "ラヒム", ja: "すいようびと にちようびです。", bn: "বুধবার আর রবিবার।", en: "Wednesday and Sunday." }, { speaker: "たなか", ja: "らいしゅうの すいようびも やすみですか。", bn: "আগামী সপ্তাহের বুধবারও ছুটি?", en: "Are you off next Wednesday too?" }, { speaker: "ラヒム", ja: "いいえ、らいしゅうは もくようびです。", bn: "না, আগামী সপ্তাহে বৃহস্পতিবার।", en: "No, next week it is Thursday." }] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'numbers', "How do you say \"the 1st\" of a month?", ["ついたち", "いちにち", "いちか", "ひとつ"], 0, "১ তারিখ = ついたち।", "The 1st is ついたち."),
    mcq(U, 2, 'vocabulary', 'numbers', "How do you say April?", ["しがつ", "よんがつ", "よがつ", "しつき"], 0, "এপ্রিল = しがつ।", "April is しがつ."),
    mcq(U, 3, 'vocabulary', 'numbers', "What is はつか?", ["the 20th", "the 8th", "the 2nd", "20 days ago"], 0, "はつか = ২০ তারিখ।", "はつか is the 20th."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is きんようび?", ["Friday", "Monday", "Sunday", "Wednesday"], 0, "きんようび = শুক্রবার।", "きんようび is Friday."),
    mcq(U, 5, 'grammar', 'grammar', "たんじょうびは （　）ですか。 (when)", ["いつ", "なに", "どこ", "だれ"], 0, "কবে = いつ।", "When = いつ."),
    mcq(U, 6, 'grammar', 'grammar', "Which is correct?", ["らいしゅう テストが あります。", "らいしゅうに テストが あります。", "らいしゅうを テストが あります。", "らいしゅうで テストが あります。"], 0, "らいしゅう-এর পরে に হয় না।", "No に after らいしゅう."),
    mcq(U, 7, 'vocabulary', 'numbers', "How do you say September?", ["くがつ", "きゅうがつ", "くつき", "ここのがつ"], 0, "সেপ্টেম্বর = くがつ।", "September is くがつ."),
    mcq(U, 8, 'reading', 'reading', "Read: 「きゅうりょうびは まいつき はつかです。」 When is payday?", ["the 20th of every month", "every Friday", "the 2nd of every month", "the 10th of every month"], 0, "まいつき はつか = প্রতি মাসের ২০ তারিখ।", "The 20th of every month."),
  ],
};
