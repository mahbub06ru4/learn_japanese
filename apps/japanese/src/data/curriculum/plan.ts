// Japanese Mastery 180: our own 60-lesson plan (docs/CURRICULUM_180_DAYS.md). Lessons 1-9 are the kana lessons
// (taught on the Kana page). Lessons 10-60 follow the everyday themes of IRODORI Starter, Elementary 1 and Elementary 2
// (theme order only; no IRODORI text, audio or images are copied) and the N5/N4 grammar order in docs/JLPT_*_SYLLABUS.md.
// Titles, Can-do goals and grammar lists are ours and are drafts.

export type Level = 'beginner' | 'n5' | 'n4' | 'jft-a1' | 'jft-a2';
export type Pathway = 'jlpt-n5' | 'jlpt-n4' | 'jft-basic' | 'practical';
export interface PlanLesson {
  n: number; titleJa: string; titleEn: string; theme: string;
  month: number; level: Level; pathways: Pathway[];
  /** Our own Can-do goal (not copied from JF Standard). */
  canDo: string;
  /** JFT level the Can-do goal is aimed at. */
  jft: 'A1' | 'A2.1' | 'A2.2' | null;
  grammar: string[];
}

export const PLAN_SOURCE = 'SkillDev Academy original plan, theme order after IRODORI (Japan Foundation) Starter, Elementary 1 and Elementary 2';

const P = (n: number, titleJa: string, titleEn: string, theme: string, level: Level, jft: PlanLesson['jft'], canDo: string, grammar: string[]): PlanLesson => ({
  n, titleJa, titleEn, theme, month: Math.ceil(n / 12), level, jft, canDo, grammar,
  pathways: level === 'beginner' ? ['jlpt-n5', 'jft-basic', 'practical'] : level === 'n5' ? ['jlpt-n5', 'jft-basic', 'practical'] : level === 'n4' ? ['jlpt-n4', 'jft-basic', 'practical'] : ['jft-basic', 'practical', 'jlpt-n4'],
});

export const PLAN: PlanLesson[] = [
  P(1, 'ひらがな あ〜そ', 'Hiragana: the a, ka and sa rows', 'Kana', 'beginner', 'A1', 'I can read and write the hiragana of the a, ka and sa rows.', []),
  P(2, 'ひらがな た〜ほ', 'Hiragana: the ta, na and ha rows', 'Kana', 'beginner', 'A1', 'I can read and write the hiragana of the ta, na and ha rows.', []),
  P(3, 'ひらがな ま〜ん', 'Hiragana: the ma, ya, ra, wa rows and ん', 'Kana', 'beginner', 'A1', 'I can read and write all 46 basic hiragana.', []),
  P(4, 'だくてん・はんだくてん', 'Hiragana with dakuten and handakuten', 'Kana', 'beginner', 'A1', 'I can read voiced sounds such as が, だ, ば and ぱ.', []),
  P(5, 'きゃ・っ・ながい おと', 'Small ゃゅょ, small っ and long vowels', 'Kana', 'beginner', 'A1', 'I can read combined sounds, double consonants and long vowels.', []),
  P(6, 'カタカナ ア〜ソ', 'Katakana: the a, ka and sa rows', 'Kana', 'beginner', 'A1', 'I can read and write the katakana of the a, ka and sa rows.', []),
  P(7, 'カタカナ タ〜ホ', 'Katakana: the ta, na and ha rows', 'Kana', 'beginner', 'A1', 'I can read and write the katakana of the ta, na and ha rows.', []),
  P(8, 'カタカナ マ〜ン', 'Katakana: the ma, ya, ra, wa rows and ン', 'Kana', 'beginner', 'A1', 'I can read and write all 46 basic katakana.', []),
  P(9, 'カタカナの ことば', 'Katakana extras and loanwords', 'Kana', 'beginner', 'A1', 'I can read loanwords such as コーヒー and バス.', []),
  P(10, 'おはようございます', 'Greetings and classroom Japanese', 'Starting to speak Japanese', 'n5', 'A1', 'I can greet people and use basic classroom phrases.', ['Set greetings', 'すみません / ありがとう']),
  P(11, 'わたしは ラヒムです', 'Introducing myself', 'About myself', 'n5', 'A1', 'I can say my name, country and job.', ['N は N です', 'N じゃ ありません']),
  P(12, 'でんわばんごうは なんばんですか', 'Numbers, age and phone numbers', 'About myself', 'n5', 'A1', 'I can say and understand numbers, my age and a phone number.', ['Numbers 0-100', '～か (questions)']),
  P(13, 'これは なんですか', 'This, that and whose', 'Homes and workplaces', 'n5', 'A1', 'I can ask what something is and whose it is.', ['これ・それ・あれ', 'N の N']),
  P(14, 'トイレは どこですか', 'Asking where places are', 'Homes and workplaces', 'n5', 'A1', 'I can ask where a place is and understand the answer.', ['ここ・そこ・あそこ', 'N は どこですか']),
  P(15, 'すしが すきです', 'Food I like', 'My favourite foods', 'n5', 'A1', 'I can say which foods I like and dislike.', ['N が すきです', 'あまり ～ません']),
  P(16, 'コーヒーを ください', 'Ordering food and drinks', 'My favourite foods', 'n5', 'A1', 'I can order food and drinks at a shop.', ['N を ください', 'Counters: ～つ']),
  P(17, 'まいあさ 6じに おきます', 'My daily routine', 'Daily life', 'n5', 'A1', 'I can talk about what time I do things every day.', ['ます verbs', 'Time + に']),
  P(18, 'きのう なにを しましたか', 'What I did yesterday', 'Daily life', 'n5', 'A1', 'I can say what I did and did not do.', ['～ました / ～ませんでした', 'N を V']),
  P(19, 'へやが よっつ あります', 'My home', 'Homes and workplaces', 'n5', 'A1', 'I can describe the rooms and things in my home.', ['あります / います', 'Counters for rooms and people']),
  P(20, 'つくえの うえに あります', 'Where things are', 'Homes and workplaces', 'n5', 'A1', 'I can say where things and people are.', ['N の うえ／した／なか／となり', 'N に N が あります']),
  P(21, 'でんしゃで えきへ いきます', 'Going places', 'Walking around town', 'n5', 'A1', 'I can say where I am going and how.', ['Place へ／に いきます', 'Transport + で']),
  P(22, 'これは いくらですか', 'Prices and shopping', 'At stores', 'n5', 'A1', 'I can ask prices and buy things in a shop.', ['いくらですか', 'Numbers to 10,000 + えん']),
  P(23, 'おおきい たてものですね', 'Describing things (い-adjectives)', 'Walking around town', 'n5', 'A1', 'I can describe things with simple adjectives.', ['い-adjectives', '～ですね']),
  P(24, 'しずかな まちでした', 'Describing places (な-adjectives)', 'Walking around town', 'n5', 'A1', 'I can describe a place now and in the past.', ['な-adjectives', 'Adjective past forms']),
  P(25, 'しゅみは なんですか', 'Hobbies and free time', 'What I like to do', 'n5', 'A1', 'I can talk about my hobbies.', ['どんな N', 'V-dictionary + ことが すきです']),
  P(26, 'いっしょに いきませんか', 'Invitations', 'What I like to do', 'n5', 'A1', 'I can invite someone and accept or refuse politely.', ['～ませんか', '～ましょう']),
  P(27, 'おんせんに いきたいです', 'Things I want to do', 'Holidays', 'n5', 'A1', 'I can say what I want to do on holiday.', ['～たいです', 'N が ほしいです']),
  P(28, 'たんじょうびは いつですか', 'Dates and days of the week', 'Daily life', 'n5', 'A1', 'I can say and understand dates and days of the week.', ['Months and dates', 'Days of the week']),
  P(29, 'ちょっと まってください', 'Requests with the て-form', 'Daily life', 'n5', 'A1', 'I can make simple polite requests.', ['て-form', '～てください']),
  P(30, 'いま なにを していますか', 'What I am doing now', 'Daily life', 'n5', 'A1', 'I can say what I am doing now.', ['～ています (in progress)', 'もう / まだ']),
  P(31, 'しゃしんを とっても いいですか', 'Asking permission', 'Walking around town', 'n5', 'A2.1', 'I can ask for permission and understand when something is not allowed.', ['～ても いいですか', '～ては いけません']),
  P(32, 'ここで たばこを すわないでください', 'Please do not...', 'Walking around town', 'n5', 'A2.1', 'I can understand and give simple "please do not" instructions.', ['ない-form', '～ないでください']),
  P(33, 'この バスは くうこうへ いきますか', 'Buses and trains', 'Walking around town', 'n5', 'A2.1', 'I can check if a bus or train goes to my destination.', ['N は Place へ いきますか', '～から ～まで']),
  P(34, 'あたまが いたいから やすみます', 'Giving reasons', 'Healthy life', 'n5', 'A2.1', 'I can give a simple reason for what I do.', ['～から (reason)', '～が (but)']),
  P(35, 'にほんごを はなすことが できます', 'What I can do', 'Studying Japanese', 'n4', 'A2.1', 'I can say what I can and cannot do.', ['Dictionary form', '～ことが できます']),
  P(36, 'えいがを みた', 'Casual past and experiences', 'Holidays', 'n4', 'A2.1', 'I can talk about things I have done.', ['た-form', '～たことが あります']),
  P(37, 'レストランで はたらいています', 'My current life', 'My current self', 'n4', 'A2.1', 'I can describe my work and where I live now.', ['～ています (state)', '～に すんでいます']),
  P(38, 'ふゆは とても さむく なります', 'Seasons and weather', 'Seasons and weather', 'n4', 'A2.1', 'I can talk about the weather and how it changes.', ['～く／に なります', '～でしょう']),
  P(39, 'にぎやかで べんりです', 'My town', 'My town', 'n4', 'A2.1', 'I can describe my town with two or more features.', ['Adjective て-form (～くて／～で)', '～し、～し']),
  P(40, 'ゆうびんきょくへの いきかたを おしえてください', 'Asking the way', 'My town', 'n4', 'A2.1', 'I can ask for and follow simple directions.', ['V-stem + かた', '～と (when / if: directions)']),
  P(41, 'みちに まよったので おくれます', 'Being late', 'Going out together', 'n4', 'A2.1', 'I can tell someone I will be late and why.', ['～ので', 'Plain forms before ので']),
  P(42, 'やきゅうを したことが ありますか', 'Experiences', 'Going out together', 'n4', 'A2.1', 'I can ask about and describe past experiences.', ['～たことが ありますか', '～たり ～たり します']),
  P(43, 'かんじが よめますか', 'Potential form', 'Studying Japanese', 'n4', 'A2.1', 'I can say which Japanese skills I have.', ['Potential form (～える／～られる)', '～が できます']),
  P(44, 'にほんごの クラスに はいりたいんですが', 'Asking about a class', 'Studying Japanese', 'n4', 'A2.1', 'I can ask about joining a class politely.', ['～んですが', '～か どうか']),
  P(45, 'にくと やさいを もっていきます', 'Bringing things to a party', 'Delicious dishes', 'n4', 'A2.1', 'I can say what I will bring and prepare.', ['～て いきます／きます', '～て おきます']),
  P(46, 'おいしそうですね', 'It looks delicious', 'Delicious dishes', 'n4', 'A2.1', 'I can comment on how food and things look.', ['～そうです (looks)', '～すぎます']),
  P(47, 'あした やすんでも いいですか', 'Communication at work', 'Communication at work', 'n4', 'A2.2', 'I can ask my supervisor for a day off and understand the answer.', ['～なければ なりません', '～なくても いいです']),
  P(48, 'ねつが あって、のどが いたいです', 'Health and symptoms', 'Healthy life', 'n4', 'A2.2', 'I can explain my symptoms at a clinic.', ['～て (cause)', '～ように して います']),
  P(49, 'あにが くれた おまもりです', 'Giving and receiving', 'Personal relationships', 'jft-a2', 'A2.2', 'I can talk about gifts I gave and received.', ['あげる・くれる・もらう', 'Relative clauses (V + N)']),
  P(50, 'せんしゅう にほんに きた ばかりです', 'Meeting new people', 'People around me', 'jft-a2', 'A2.2', 'I can introduce myself and talk about recent changes.', ['～た ばかりです', '～そうです (hearsay)']),
  P(51, 'アレルギーが あって たべられません', 'At a restaurant', 'At a restaurant', 'jft-a2', 'A2.2', 'I can explain what I cannot eat and why.', ['Potential negative', '～ないで ください (requests at restaurants)']),
  P(52, 'はやく よやくした ほうが いいです', 'Planning a trip', "Let's go on a trip", 'jft-a2', 'A2.2', 'I can give and understand simple advice about a trip.', ['～た ほうが いいです', '～つもりです']),
  P(53, 'あめが ふったら ホールで します', 'Local events', 'Local events', 'jft-a2', 'A2.2', 'I can understand event notices with conditions.', ['～たら', '～ても']),
  P(54, 'やたいが どこに あるか しっていますか', 'Finding information', 'Local events', 'jft-a2', 'A2.2', 'I can ask questions inside questions to find information.', ['Embedded questions (～か)', '～かもしれません']),
  P(55, 'どんな ふくを きたら いいですか', 'Annual events and manners', 'Annual events and manners', 'jft-a2', 'A2.2', 'I can ask what is appropriate to do or wear.', ['～たら いいですか', '～ば']),
  P(56, 'ポイントカードを わすれて しまいました', 'Shopping wisely', 'Shopping wisely', 'jft-a2', 'A2.2', 'I can handle small problems while shopping.', ['～て しまいました', '～やすい／～にくい']),
  P(57, 'まえがみを すこし みじかく して ください', 'Using services', 'Various services', 'jft-a2', 'A2.2', 'I can explain what I want at a hairdresser, post office or bank.', ['～く／に して ください', '～と いいます (quoting names)']),
  P(58, 'じしんの とき、あわてないで ください', 'Earthquakes and safety', 'Nature and environment', 'jft-a2', 'A2.2', 'I can understand basic safety instructions for an earthquake.', ['～とき', '～ないで (without doing)']),
  P(59, 'まえより じょうずに なりました', 'How I have changed', 'My life', 'jft-a2', 'A2.2', 'I can compare my life now and before.', ['N より', '～ように なりました']),
  P(60, 'しょうらい みせを ひらこうと おもっています', 'Future plans', 'My life', 'jft-a2', 'A2.2', 'I can talk about my future plans.', ['Volitional form', '～と おもっています']),
];

export const planLesson = (n: number) => PLAN.find((l) => l.n === n);

/** In each 30-day month, days 7, 14, 21, 28 are weekly revision and day 30 is the monthly assessment: 25 teaching days a month. */
export const TEACHING_DAYS: number[] = Array.from({ length: 180 }, (_, i) => i + 1).filter((d) => ![7, 14, 21, 28, 0].includes(d % 30));
/** First plan day of lesson n: 12 lessons a month (months 1-5), two teaching days each; the 25th teaching day is a practice/mock day. */
export function lessonDay(n: number): number {
  const m = Math.ceil(n / 12);
  return TEACHING_DAYS[(m - 1) * 25 + 2 * ((n - 1) % 12)];
}
