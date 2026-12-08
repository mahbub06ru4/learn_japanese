import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l39';
export const l39: Lesson = {
  id: U, unit: 39,
  objectives: ["Join adjectives with ～くて／～で", "List reasons with ～し、～し", "Describe your town in more detail"],
  vocabulary: [
    vocab(U, 1, "ひろい", "ひろい", "hiroi", "প্রশস্ত", "spacious, wide", "Adjectives", ["へやが ひろくて きれいです。", "ঘর প্রশস্ত আর পরিষ্কার।", "The room is spacious and clean."]),
    vocab(U, 2, "せまい", "せまい", "semai", "সরু, সংকীর্ণ", "narrow, small (room)", "Adjectives", ["みちが せまいです。", "রাস্তা সরু।", "The road is narrow."]),
    vocab(U, 3, "あかるい", "あかるい", "akarui", "উজ্জ্বল", "bright", "Adjectives", ["あかるくて しずかな へやです。", "উজ্জ্বল ও শান্ত ঘর।", "It is a bright, quiet room."]),
    vocab(U, 4, "くらい", "くらい", "kurai", "অন্ধকার", "dark", "Adjectives", ["よるは くらいです。", "রাতে অন্ধকার।", "It is dark at night."]),
    vocab(U, 5, "ちかい", "ちかい", "chikai", "কাছে", "near", "Adjectives", ["えきが ちかくて べんりです。", "স্টেশন কাছে, সুবিধাজনক।", "The station is near and convenient."]),
    vocab(U, 6, "とおい", "とおい", "tōi", "দূরে", "far", "Adjectives", ["かいしゃが とおいです。", "অফিস দূরে।", "The office is far."]),
    vocab(U, 7, "あんぜん", "あんぜん", "anzen", "নিরাপদ", "safe", "Adjectives", ["この まちは あんぜんです。", "এই শহর নিরাপদ।", "This town is safe."]),
    vocab(U, 8, "やちん", "やちん", "yachin", "বাসা ভাড়া", "rent", "Life", ["やちんが やすいです。", "ভাড়া কম।", "The rent is cheap."]),
    vocab(U, 9, "ぶっか", "ぶっか", "bukka", "জিনিসপত্রের দাম", "cost of living", "Life", ["ぶっかが たかいです。", "জিনিসপত্রের দাম বেশি।", "The cost of living is high."]),
    vocab(U, 10, "しぜん", "しぜん", "shizen", "প্রকৃতি", "nature", "Places", ["しぜんが おおいです。", "প্রকৃতি অনেক।", "There is a lot of nature."]),
    vocab(U, 11, "ひと", "ひと", "hito", "মানুষ", "person, people", "People", ["ひとが しんせつです。", "মানুষ দয়ালু।", "The people are kind."]),
    vocab(U, 12, "おおい", "おおい", "ōi", "অনেক", "many, a lot", "Adjectives", ["ひとが おおいです。", "মানুষ অনেক।", "There are many people."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Adjective て-form: ～くて／～で", form: "Adj-くて; Adj-な で; N で", bn: "দুটি বিশেষণ যোগ: い-বিশেষণ い → くて (ひろくて), な-বিশেষণ ও বিশেষ্য + で (しずかで)। いい → よくて।", en: "To join adjectives: い → くて (ひろくて); な-adjectives and nouns + で (しずかで). いい → よくて.", whenToUse: "Describing places, rooms, people.",
      examples: [{ ja: "この へやは ひろくて あかるいです。", bn: "এই ঘর প্রশস্ত ও উজ্জ্বল।", en: "This room is spacious and bright.", kind: 'positive' }, { ja: "この みちは くらくて、あんぜんじゃ ありません。", bn: "এই রাস্তা অন্ধকার, নিরাপদ নয়।", en: "This road is dark and not safe.", kind: 'negative' }, { ja: "その まちは しずかで きれいですか。", bn: "ওই শহর শান্ত আর সুন্দর?", en: "Is that town quiet and beautiful?", kind: 'question' }],
      commonMistakes: ["Saying ひろいで: it is ひろくて.", "Joining a good and a bad point: use が instead."] }),
    grammar(U, 2, { name: "～し、～し", form: "Plain form し、Plain form し", bn: "～し、～し = কয়েকটি কারণ বা গুণ তালিকা করা (...ও, ...ও)। な-বিশেষণ ও বিশেষ্যের পরে だし।", en: "～し、～し lists reasons or points (and what is more). After な-adjectives and nouns: だし.", whenToUse: "Explaining why you like or dislike a place.",
      examples: [{ ja: "えきも ちかいし、やちんも やすいし、いい アパートです。", bn: "স্টেশনও কাছে, ভাড়াও কম, ভালো অ্যাপার্টমেন্ট।", en: "The station is near and the rent is cheap: it is a good flat.", kind: 'positive' }, { ja: "とおいし、たかいし、すみたくないです。", bn: "দূরেও, দামিও, থাকতে চাই না।", en: "It is far and expensive, so I do not want to live there.", kind: 'negative' }, { ja: "どうして この まちが すきなんですか。", bn: "এই শহর কেন পছন্দ?", en: "Why do you like this town?", kind: 'question' }],
      commonMistakes: ["Saying しずかし: it is しずかだし."] }),
  ],
  dialogues: [
    { id: 'd1', title: "My town", lines: [{ speaker: "やまだ", ja: "ラヒムさんの まちは どうですか。", bn: "রহিম সাহেবের শহর কেমন?", en: "How is your town, Rahim?" }, { speaker: "ラヒム", ja: "しずかで、しぜんが おおいです。", bn: "শান্ত, প্রকৃতি অনেক।", en: "It is quiet, with lots of nature." }, { speaker: "やまだ", ja: "べんりですか。", bn: "সুবিধাজনক?", en: "Is it convenient?" }, { speaker: "ラヒム", ja: "みせも すくないし、えきも とおいし、あまり べんりじゃ ありません。", bn: "দোকানও কম, স্টেশনও দূরে, খুব একটা সুবিধাজনক না।", en: "There are few shops and the station is far, so not very." }] },
    { id: 'd2', title: "Looking for a flat", lines: [{ speaker: "ふどうさんや", ja: "この アパートは ひろくて あかるいですよ。", bn: "এই অ্যাপার্টমেন্ট প্রশস্ত ও উজ্জ্বল।", en: "This flat is spacious and bright." }, { speaker: "ラヒム", ja: "やちんは いくらですか。", bn: "ভাড়া কত?", en: "How much is the rent?" }, { speaker: "ふどうさんや", ja: "5まんえんです。えきも ちかいし、いいですよ。", bn: "৫০,০০০ ইয়েন। স্টেশনও কাছে, ভালো।", en: "50,000 yen. The station is close too." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', 'grammar', "ひろ（　）きれいです。", ["くて", "いで", "くで", "いくて"], 0, "নিয়ম: い → くて।", "い → くて."),
    mcq(U, 2, 'grammar', 'grammar', "しずか（　）きれいです。", ["で", "くて", "な", "に"], 0, "な-বিশেষণ + で।", "な-adjective + で."),
    mcq(U, 3, 'grammar', 'grammar', "やすい（　）、ちかい（　）、いいです。", ["し・し", "で・で", "から・から", "が・が"], 0, "তালিকা: ～し、～し।", "Listing: ～し、～し."),
    mcq(U, 4, 'grammar', 'grammar', "あんぜん（　）、べんりだし、すきです。", ["だし", "し", "で し", "くし"], 0, "な-বিশেষণ + だし।", "な-adjective + だし."),
    mcq(U, 5, 'vocabulary', 'vocabulary', "What is やちん?", ["rent", "salary", "tax", "deposit"], 0, "やちん = বাসা ভাড়া।", "やちん is rent."),
    mcq(U, 6, 'vocabulary', 'vocabulary', "What is the opposite of ひろい?", ["せまい", "とおい", "くらい", "ちかい"], 0, "প্রশস্ত ↔ সংকীর্ণ।", "Spacious ↔ narrow (せまい)."),
    mcq(U, 7, 'vocabulary', 'vocabulary', "What is あんぜん?", ["safe", "dangerous", "quiet", "clean"], 0, "あんぜん = নিরাপদ।", "あんぜん means safe."),
    mcq(U, 8, 'reading', 'reading', "Read: 「この へやは せまいですが、えきが ちかくて べんりです。」 What is good about the room?", ["It is convenient because the station is near.", "It is spacious.", "It is cheap.", "It is quiet."], 0, "স্টেশন কাছে বলে সুবিধাজনক।", "Convenient: the station is near."),
  ],
};
