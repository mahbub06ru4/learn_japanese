import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l52';
export const l52: Lesson = {
  id: U, unit: 52,
  objectives: ["Give advice with ～た ほうが いいです", "Talk about plans with ～つもりです", "Plan and book a trip"],
  vocabulary: [
    vocab(U, 1, "りょこう", "りょこう", "ryokō", "ভ্রমণ", "trip", "Travel", ["ほっかいどうへ りょこうする つもりです。", "হোক্কাইদো ভ্রমণের পরিকল্পনা আছে।", "I plan to travel to Hokkaido."]),
    vocab(U, 2, "よやくします", "よやくします", "yoyaku shimasu", "বুকিং করি", "book", "Travel", ["はやく よやくした ほうが いいです。", "তাড়াতাড়ি বুক করা ভালো।", "You had better book early."]),
    vocab(U, 3, "ホテル", "ホテル", "hoteru", "হোটেল", "hotel", "Travel", ["ホテルに とまります。", "হোটেলে থাকি।", "I stay at a hotel."]),
    vocab(U, 4, "とまります", "とまります", "tomarimasu", "রাত কাটাই", "stay (overnight)", "Travel", ["2はく とまります。", "দুই রাত থাকব।", "I will stay two nights."]),
    vocab(U, 5, "～はく", "はく", "-haku", "...রাত", "nights (stay)", "Travel", ["2はくで いくらですか。", "দুই রাতে কত?", "How much for two nights?"]),
    vocab(U, 6, "つもり", "つもり", "tsumori", "ইচ্ছা, পরিকল্পনা", "intention", "Grammar words", ["らいねん くにへ かえる つもりです。", "আগামী বছর দেশে ফেরার পরিকল্পনা।", "I plan to go home next year."]),
    vocab(U, 7, "ほう", "ほう", "hō", "...করাই ভালো", "had better (in ～た ほうが いい)", "Grammar words", ["やすんだ ほうが いいです。", "বিশ্রাম নেওয়াই ভালো।", "You had better rest."]),
    vocab(U, 8, "こむ", "こむ", "komu", "ভিড় হয়", "get crowded", "Travel", ["れんきゅうは こみます。", "লম্বা ছুটিতে ভিড় হয়।", "It gets crowded during long holidays."]),
    vocab(U, 9, "れんきゅう", "れんきゅう", "renkyū", "লম্বা ছুটি", "consecutive holidays", "Time", ["れんきゅうに りょこうします。", "লম্বা ছুটিতে ভ্রমণ করি।", "I travel during the long holidays."]),
    vocab(U, 10, "ガイドブック", "ガイドブック", "gaidobukku", "গাইড বই", "guidebook", "Travel", ["ガイドブックで しらべます。", "গাইড বইয়ে খুঁজি।", "I look it up in a guidebook."]),
    vocab(U, 11, "にもつ", "にもつ", "nimotsu", "মালপত্র", "luggage", "Travel", ["にもつは すくない ほうが いいです。", "মালপত্র কম হলেই ভালো।", "Less luggage is better."]),
    vocab(U, 12, "けいかく", "けいかく", "keikaku", "পরিকল্পনা", "plan", "Travel", ["りょこうの けいかくを たてます。", "ভ্রমণের পরিকল্পনা করি।", "I make travel plans."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～た ほうが いいです", form: "V-た ほうが いいです / V-ない ほうが いいです", bn: "た-রূপ + ほうが いいです = ...করাই ভালো (পরামর্শ)। না-বাচক: ない-রূপ + ほうが いいです。", en: "た-form + ほうが いいです = you had better. Negative: ない-form + ほうが いいです.", whenToUse: "Giving advice to friends and juniors.",
      examples: [{ ja: "れんきゅうは こむので、はやく よやくした ほうが いいです。", bn: "লম্বা ছুটিতে ভিড় হয়, তাই তাড়াতাড়ি বুক করা ভালো।", en: "It gets crowded in the holidays, so you had better book early.", kind: 'positive' }, { ja: "よる ひとりで あるかない ほうが いいです。", bn: "রাতে একা না হাঁটাই ভালো।", en: "You had better not walk alone at night.", kind: 'negative' }, { ja: "なにを もって いった ほうが いいですか。", bn: "কী নিয়ে যাওয়া ভালো?", en: "What should I take?", kind: 'question' }],
      commonMistakes: ["Using it to your boss can sound pushy.", "Saying いかなかった ほうが: use いかない ほうが."] }),
    grammar(U, 2, { name: "～つもりです", form: "V-る / V-ない つもりです", bn: "অভিধান-রূপ + つもりです = ...করার ইচ্ছা/পরিকল্পনা আছে। না-বাচক: ～ない つもりです。", en: "Dictionary form + つもりです = I intend to. Negative: ～ない つもりです.", whenToUse: "Talking about plans and goals.",
      examples: [{ ja: "なつやすみに ほっかいどうへ いく つもりです。", bn: "গ্রীষ্মের ছুটিতে হোক্কাইদো যাওয়ার পরিকল্পনা।", en: "I plan to go to Hokkaido in the summer holidays.", kind: 'positive' }, { ja: "ことしは くにへ かえらない つもりです。", bn: "এ বছর দেশে না ফেরার পরিকল্পনা।", en: "I do not plan to go home this year.", kind: 'negative' }, { ja: "やすみに なにを する つもりですか。", bn: "ছুটিতে কী করার পরিকল্পনা?", en: "What do you plan to do on your holiday?", kind: 'question' }],
      commonMistakes: ["Saying いきます つもり: use the dictionary form."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Trip advice", lines: [{ speaker: "ラヒム", ja: "れんきゅうに きょうとへ いく つもりです。", bn: "লম্বা ছুটিতে কিয়োতো যাওয়ার পরিকল্পনা।", en: "I plan to go to Kyoto during the long holidays." }, { speaker: "たなか", ja: "ホテルは もう よやくしましたか。", bn: "হোটেল বুক করেছেন?", en: "Have you booked a hotel yet?" }, { speaker: "ラヒム", ja: "いいえ、まだです。", bn: "না, এখনও না।", en: "No, not yet." }, { speaker: "たなか", ja: "れんきゅうは こむので、はやく よやくした ほうが いいですよ。", bn: "লম্বা ছুটিতে ভিড় হয়, তাড়াতাড়ি বুক করাই ভালো।", en: "It gets busy then, so you had better book early." }] },
    { id: 'd2', title: "Booking", lines: [{ speaker: "ラヒム", ja: "すみません、5がつ 3かから 2はく よやくしたいんですが。", bn: "মাফ করবেন, ৩ মে থেকে দুই রাত বুক করতে চাই।", en: "Excuse me, I would like to book two nights from 3 May." }, { speaker: "ホテル", ja: "はい、おひとりさまですか。", bn: "জি, একজন?", en: "Yes. For one person?" }, { speaker: "ラヒム", ja: "はい、ひとりです。1ぱく いくらですか。", bn: "জি, একজন। এক রাত কত?", en: "Yes, one. How much per night?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "はやく ね（　）ほうが いいです。", ["た", "る", "て", "ない で"], 0, "পরামর্শ: た + ほうが いい。", "Advice: た + ほうが いい."),
    mcq(U, 2, 'grammar', 'grammar', "たばこを すわ（　）ほうが いいです。", ["ない", "なかった", "なくて", "ないで"], 0, "না-বাচক পরামর্শ: ない + ほうが。", "Negative advice: ない + ほうが."),
    mcq(U, 3, 'grammar', 'grammar', "らいねん かえる（　）です。 (intend)", ["つもり", "ほう", "ばかり", "こと"], 0, "ইচ্ছা = つもり。", "Intention = つもり."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is れんきゅう?", ["consecutive holidays", "weekend", "summer", "one day off"], 0, "লম্বা ছুটি।", "Consecutive holidays."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is とまります in ホテルに とまります?", ["stay overnight", "stop", "book", "check out"], 0, "রাত কাটানো।", "Stay overnight."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is けいかく?", ["plan", "trip", "booking", "budget"], 0, "けいかく = পরিকল্পনা।", "Plan."),
    mcq(U, 7, 'vocabulary', 'numbers', "How do you read 1泊 (one night)?", ["いっぱく", "いちはく", "ひとはく", "いっはく"], 0, "এক রাত = いっぱく。", "One night = いっぱく."),
    mcq(U, 8, 'reading', 'reading', "Read: 「にもつが おおいので、タクシーで いった ほうが いいですよ。」 What is the advice?", ["take a taxi because of the luggage", "walk", "take less luggage", "take a bus"], 0, "মালপত্র বেশি, ট্যাক্সি ভালো।", "Take a taxi."),
  ],
};
