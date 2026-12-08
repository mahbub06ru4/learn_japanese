import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l48';
export const l48: Lesson = {
  id: U, unit: 48,
  objectives: ["Describe symptoms and causes with ～て", "Say what you try to do with ～ように して います", "Talk to a doctor or pharmacist"],
  vocabulary: [
    vocab(U, 1, "のど", "のど", "nodo", "গলা", "throat", "Body", ["のどが いたいです。", "গলা ব্যথা।", "I have a sore throat."]),
    vocab(U, 2, "せき", "せき", "seki", "কাশি", "cough", "Health", ["せきが でます。", "কাশি হচ্ছে।", "I have a cough."]),
    vocab(U, 3, "はなみず", "はなみず", "hanamizu", "সর্দি (নাক দিয়ে পানি)", "runny nose", "Health", ["はなみずが でます。", "নাক দিয়ে পানি পড়ছে।", "I have a runny nose."]),
    vocab(U, 4, "けが", "けが", "kega", "আঘাত", "injury", "Health", ["てを けがしました。", "হাতে আঘাত পেয়েছি।", "I hurt my hand."]),
    vocab(U, 5, "きぶん", "きぶん", "kibun", "অনুভূতি, শরীরের অবস্থা", "feeling", "Health", ["きぶんが わるいです。", "শরীর খারাপ লাগছে।", "I feel sick."]),
    vocab(U, 6, "やくきょく", "やくきょく", "yakkyoku", "ফার্মেসি", "pharmacy", "Places", ["やくきょくで くすりを かいます。", "ফার্মেসিতে ওষুধ কিনি।", "I buy medicine at the pharmacy."]),
    vocab(U, 7, "ほけんしょう", "ほけんしょう", "hokenshō", "স্বাস্থ্যবিমা কার্ড", "health insurance card", "Procedures", ["ほけんしょうを みせて ください。", "বিমা কার্ড দেখান।", "Please show your insurance card."]),
    vocab(U, 8, "ねます", "ねます", "nemasu", "শুয়ে থাকি, ঘুমাই", "sleep, lie down", "Health", ["はやく ねるように して います。", "তাড়াতাড়ি ঘুমানোর চেষ্টা করি।", "I try to go to bed early."]),
    vocab(U, 9, "うんどう", "うんどう", "undō", "ব্যায়াম", "exercise", "Health", ["まいにち うんどうして います。", "প্রতিদিন ব্যায়াম করি।", "I exercise every day."]),
    vocab(U, 10, "ちょうし", "ちょうし", "chōshi", "অবস্থা (শরীরের)", "condition", "Health", ["からだの ちょうしが いいです。", "শরীরের অবস্থা ভালো।", "I am in good shape."]),
    vocab(U, 11, "いしゃ", "いしゃ", "isha", "ডাক্তার", "doctor", "People", ["いしゃに みて もらいます。", "ডাক্তার দেখাই।", "I see a doctor."]),
    vocab(U, 12, "ちゅうしゃ", "ちゅうしゃ", "chūsha", "ইনজেকশন", "injection", "Health", ["ちゅうしゃを しました。", "ইনজেকশন দিয়েছে।", "I had an injection."]),
  ],
  grammar: [
    grammar(U, 1, { name: "～て (cause)", form: "V-て / Adj-くて / N で, Result", bn: "て-রূপ দিয়ে কারণ ও ফল যুক্ত করা: ねつが あって、しごとを やすみました। ফলাংশ সাধারণত অনুভূতি বা অবস্থা; অনুরোধ বা ইচ্ছা নয়।", en: "Use the て-form for a cause: ねつが あって、やすみました. The result is usually a feeling or state, not a request or wish.", whenToUse: "Describing symptoms to a doctor.",
      examples: [{ ja: "ねつが あって、のどが いたいです。", bn: "জ্বর আছে, গলাও ব্যথা।", en: "I have a fever and a sore throat.", kind: 'positive' }, { ja: "あたまが いたくて、ねられませんでした。", bn: "মাথা ব্যথায় ঘুমাতে পারিনি।", en: "My head hurt, so I could not sleep.", kind: 'negative' }, { ja: "かぜで しごとを やすみましたか。", bn: "সর্দিতে কাজে ছুটি নিয়েছিলেন?", en: "Did you miss work with a cold?", kind: 'question' }],
      commonMistakes: ["Putting a request after this て: use から."] }),
    grammar(U, 2, { name: "～ように して います", form: "V-る / V-ない ように して います", bn: "～ように して います = নিয়মিত ...করার চেষ্টা করি (অভ্যাস)। না-বাচক: ～ないように して います।", en: "～ように して います = I make a habit of / try to. Negative: ～ないように して います.", whenToUse: "Health habits; safety habits at work.",
      examples: [{ ja: "まいにち やさいを たべるように して います。", bn: "প্রতিদিন সবজি খাওয়ার চেষ্টা করি।", en: "I make sure to eat vegetables every day.", kind: 'positive' }, { ja: "よる おそく ごはんを たべないように して います。", bn: "রাতে দেরিতে না খাওয়ার চেষ্টা করি।", en: "I try not to eat late at night.", kind: 'negative' }, { ja: "なにか けんこうの ために して いますか。", bn: "স্বাস্থ্যের জন্য কিছু করেন?", en: "Do you do anything for your health?", kind: 'question' }],
      commonMistakes: ["Using it for one-time actions: it is for habits."] }),
  ],
  dialogues: [
    { id: 'd1', title: "At the clinic", lines: [{ speaker: "いしゃ", ja: "どう しましたか。", bn: "কী হয়েছে?", en: "What seems to be the problem?" }, { speaker: "ラヒム", ja: "きのうから ねつが あって、のどが いたいです。", bn: "গতকাল থেকে জ্বর, গলা ব্যথা।", en: "I have had a fever since yesterday and my throat hurts." }, { speaker: "いしゃ", ja: "せきは でますか。", bn: "কাশি আছে?", en: "Do you have a cough?" }, { speaker: "ラヒム", ja: "すこし でます。", bn: "একটু আছে।", en: "A little." }, { speaker: "いしゃ", ja: "かぜですね。くすりを だします。きょうは ゆっくり やすんで ください。", bn: "সর্দি। ওষুধ দিচ্ছি। আজ ভালো করে বিশ্রাম নিন।", en: "It is a cold. I will give you medicine. Rest well today." }] },
    { id: 'd2', title: "Healthy habits", lines: [{ speaker: "たなか", ja: "ラヒムさんは いつも げんきですね。", bn: "রহিম সাহেব সবসময় সুস্থ।", en: "You are always well, Rahim." }, { speaker: "ラヒム", ja: "まいにち あるくように して います。", bn: "প্রতিদিন হাঁটার চেষ্টা করি।", en: "I make a point of walking every day." }, { speaker: "たなか", ja: "わたしも あまい ものを たべないように して います。", bn: "আমিও মিষ্টি না খাওয়ার চেষ্টা করি।", en: "I try not to eat sweets either." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "ねつが あ（　）、やすみました。", ["って", "て", "んで", "いて"], 0, "কারণ: ～て।", "Cause: ～て."),
    mcq(U, 2, 'grammar', 'grammar', "まいにち うんどうする（　）して います。", ["ように", "ために", "そうに", "ほうに"], 0, "অভ্যাস: ～ように して います।", "Habit: ～ように して います."),
    mcq(U, 3, 'grammar', 'grammar', "あまい ものを たべ（　）ように して います。", ["ない", "て", "た", "る ない"], 0, "না-বাচক: ～ないように।", "Negative: ～ないように."),
    mcq(U, 4, 'vocabulary', 'vocabulary', "What is せき?", ["cough", "fever", "runny nose", "sore throat"], 0, "せき = কাশি।", "Cough."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is ほけんしょう?", ["health insurance card", "residence card", "prescription", "receipt"], 0, "স্বাস্থ্যবিমা কার্ড।", "Health insurance card."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is やくきょく?", ["pharmacy", "hospital", "clinic", "dentist"], 0, "ফার্মেসি।", "Pharmacy."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is きぶんが わるい?", ["feel sick", "be angry", "be busy", "be bored"], 0, "শরীর খারাপ লাগা।", "Feel sick."),
    mcq(U, 8, 'reading', 'reading', "Read: 「てを けがして、しごとが できません。」 Why can the person not work?", ["hurt their hand", "has a fever", "has a cold", "is too busy"], 0, "হাতে আঘাত।", "They hurt their hand."),
  ],
};
