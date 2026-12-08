import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l51';
export const l51: Lesson = {
  id: U, unit: 51,
  objectives: ["Say what you cannot eat with the potential negative", "Ask about ingredients and allergies", "Order and make requests at a restaurant"],
  vocabulary: [
    vocab(U, 1, "アレルギー", "アレルギー", "arerugī", "অ্যালার্জি", "allergy", "Health", ["たまごの アレルギーが あります。", "ডিমে অ্যালার্জি আছে।", "I am allergic to eggs."]),
    vocab(U, 2, "たまご", "たまご", "tamago", "ডিম", "egg", "Food", ["たまごが たべられません。", "ডিম খেতে পারি না।", "I cannot eat eggs."]),
    vocab(U, 3, "ぶたにく", "ぶたにく", "butaniku", "শূকরের মাংস", "pork", "Food", ["ぶたにくは はいって いますか。", "শূকরের মাংস আছে কি?", "Is there pork in it?"]),
    vocab(U, 4, "はいって います", "はいって います", "haitte imasu", "ভিতরে আছে", "be contained", "Food", ["なにが はいって いますか。", "ভিতরে কী আছে?", "What is in it?"]),
    vocab(U, 5, "ハラール", "ハラール", "harāru", "হালাল", "halal", "Food", ["ハラールの みせを さがして います。", "হালাল দোকান খুঁজছি।", "I am looking for a halal shop."]),
    vocab(U, 6, "メニュー", "メニュー", "menyū", "মেনু", "menu", "Restaurant", ["メニューを ください。", "মেনু দিন।", "The menu, please."]),
    vocab(U, 7, "ちゅうもん", "ちゅうもん", "chūmon", "অর্ডার", "order", "Restaurant", ["ちゅうもんを おねがいします。", "অর্ডার নিন।", "I would like to order."]),
    vocab(U, 8, "おかいけい", "おかいけい", "okaikei", "বিল", "the bill", "Restaurant", ["おかいけいを おねがいします。", "বিল দিন।", "The bill, please."]),
    vocab(U, 9, "べつべつに", "べつべつに", "betsubetsu ni", "আলাদা আলাদা", "separately", "Restaurant", ["べつべつに はらいます。", "আলাদা আলাদা দেব।", "We will pay separately."]),
    vocab(U, 10, "ぬきます", "ぬきます", "nukimasu", "বাদ দিই", "leave out", "Restaurant", ["ねぎを ぬいて ください。", "পেঁয়াজকলি বাদ দিন।", "Please leave out the spring onion."]),
    vocab(U, 11, "おすすめ", "おすすめ", "osusume", "পরামর্শ, সুপারিশ", "recommendation", "Restaurant", ["おすすめは なんですか。", "কোনটা সুপারিশ করবেন?", "What do you recommend?"]),
    vocab(U, 12, "さかな", "さかな", "sakana", "মাছ", "fish", "Food", ["さかなは たべられます。", "মাছ খেতে পারি।", "I can eat fish."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Potential negative", form: "V-potential ない / ません", bn: "সম্ভাব্যরূপের না-বাচক: たべられません, のめません। খাদ্য নিষেধাজ্ঞা নম্রভাবে বলার স্বাভাবিক উপায়।", en: "Potential negative: たべられません, のめません. The natural, polite way to state food restrictions.", whenToUse: "Restaurants, parties, company dinners.",
      examples: [{ ja: "しゅうきょうの りゆうで、ぶたにくが たべられません。", bn: "ধর্মীয় কারণে শূকরের মাংস খেতে পারি না।", en: "For religious reasons I cannot eat pork.", kind: 'positive' }, { ja: "おさけは のめませんが、ジュースは のめます。", bn: "মদ পান করতে পারি না, জুস পারি।", en: "I cannot drink alcohol, but I can drink juice.", kind: 'negative' }, { ja: "これは たべられますか。", bn: "এটা খাওয়া যাবে?", en: "Can I eat this?", kind: 'question' }],
      commonMistakes: ["Saying たべません (I do not eat) when you mean cannot: both are OK, but たべられません explains it is a rule or allergy."] }),
    grammar(U, 2, { name: "Requests at restaurants: ～て ください / ～ないで ください", form: "V-て ください / V-ない で ください", bn: "রেস্তোরাঁয় অনুরোধ: ～を ぬいて ください (বাদ দিন), ～を いれないで ください (দেবেন না)।", en: "Restaurant requests: ～を ぬいて ください (leave out), ～を いれないで ください (do not add).", whenToUse: "Ordering safely with allergies.",
      examples: [{ ja: "たまごを いれないで ください。", bn: "ডিম দেবেন না।", en: "Please do not put egg in it.", kind: 'positive' }, { ja: "ねぎは いれないで くださいね。", bn: "পেঁয়াজকলি দেবেন না কিন্তু।", en: "No spring onion, please.", kind: 'negative' }, { ja: "あぶらを すくなく して もらえますか。", bn: "তেল কম দিতে পারবেন?", en: "Could you use less oil?", kind: 'question' }],
      commonMistakes: ["Saying ぬきないで: the て-form is ぬいて."] }),
  ],
  dialogues: [
    { id: 'd1', title: "Ordering", lines: [{ speaker: "てんいん", ja: "ごちゅうもんは？", bn: "কী অর্ডার করবেন?", en: "What would you like?" }, { speaker: "ラヒム", ja: "この カレーに ぶたにくは はいって いますか。", bn: "এই কারিতে শূকরের মাংস আছে?", en: "Is there pork in this curry?" }, { speaker: "てんいん", ja: "はい、はいって います。とりにくの カレーも ありますよ。", bn: "জি, আছে। মুরগির কারিও আছে।", en: "Yes, there is. We also have chicken curry." }, { speaker: "ラヒム", ja: "じゃ、とりにくの カレーを ください。たまごの アレルギーが あるので、たまごは いれないで ください。", bn: "তাহলে মুরগির কারি দিন। ডিমে অ্যালার্জি আছে, তাই ডিম দেবেন না।", en: "Then chicken curry please. I am allergic to eggs, so no egg please." }] },
    { id: 'd2', title: "The bill", lines: [{ speaker: "ラヒム", ja: "すみません、おかいけいを おねがいします。", bn: "মাফ করবেন, বিল দিন।", en: "Excuse me, the bill please." }, { speaker: "てんいん", ja: "ごいっしょですか、べつべつですか。", bn: "একসাথে, না আলাদা?", en: "Together or separately?" }, { speaker: "ラヒム", ja: "べつべつに おねがいします。", bn: "আলাদা আলাদা।", en: "Separately, please." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "ぶたにくが たべ（　）。 (cannot)", ["られません", "ません でした", "ないです か", "させません"], 0, "সম্ভাব্য না-বাচক: られません。", "Potential negative: られません."),
    mcq(U, 2, 'grammar', 'grammar', "おさけが （　）。 (cannot drink)", ["のめません", "のまれません", "のみれません", "のめないです か"], 0, "নিয়ম: のむ → のめる → のめません।", "のむ → のめません."),
    mcq(U, 3, 'grammar', 'grammar', "たまごを いれ（　）ください。", ["ないで", "なくて", "ないの", "ず"], 0, "দেবেন না = ～ないで ください。", "Do not = ～ないで ください."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is おかいけい?", ["the bill", "the menu", "the order", "the tip"], 0, "おかいけい = বিল।", "The bill."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is べつべつに?", ["separately", "together", "quickly", "later"], 0, "べつべつに = আলাদা আলাদা।", "Separately."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is おすすめ?", ["recommendation", "allergy", "ingredient", "side dish"], 0, "おすすめ = সুপারিশ।", "Recommendation."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is はいって いますか in なにが はいって いますか?", ["What is in it?", "Who came in?", "Is it open?", "Is it included in the price?"], 0, "ভিতরে কী আছে?", "What is in it?"),
    mcq(U, 8, 'reading', 'reading', "Read: 「わたしは えびの アレルギーが あるので、えびが たべられません。」 What can the person not eat?", ["shrimp", "eggs", "pork", "fish"], 0, "えび = চিংড়ি।", "Shrimp."),
  ],
};
