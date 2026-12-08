import {
  AlertCircle, Flag, BarChart3, BookA, BookOpen, CalendarCheck, CalendarDays, FileText, GraduationCap, HardHat, Headphones,
  Home, Image, Info, Languages, Layers, ListChecks, NotebookPen, SpellCheck, Settings,
  Timer, Trophy, type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  group: 'Learn' | 'Practice' | 'Assess' | 'You';
  /** Phase in which the real page is built; undefined = implemented. */
  phase?: number;
  blurb: string;
}

export const NAV: NavItem[] = [
  { path: '/', label: 'Home', icon: Home, group: 'Learn', blurb: 'Welcome' },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart3, group: 'Learn', blurb: 'Your progress, streak and revision due.' },
  { path: '/curriculum', label: '180-Day Curriculum', icon: CalendarDays, group: 'Learn', blurb: 'The 60-lesson, 180-day plan.' },
  { path: '/lesson', label: 'Daily Lesson', icon: BookOpen, group: 'Learn', blurb: 'The daily lesson player.' },
  { path: '/kana', label: 'Hiragana & Katakana', icon: Languages, group: 'Learn', blurb: 'All kana with sounds, Bangla guides and a recognition check.' },
  { path: '/vocabulary', label: 'Vocabulary', icon: BookA, group: 'Learn', blurb: 'Japanese words with kana, Bangla and English, with audio.' },
  { path: '/grammar', label: 'Grammar', icon: SpellCheck, group: 'Learn', blurb: 'Grammar explained in Bangla and English.' },
  { path: '/listening', label: 'Listening', icon: Headphones, group: 'Practice', phase: 6, blurb: 'Native-audio listening practice.' },
  { path: '/reading', label: 'Reading', icon: FileText, group: 'Practice', blurb: 'Short dialogues and notices with comprehension questions.' },
  { path: '/pictures', label: 'Picture Learning', icon: Image, group: 'Practice', phase: 6, blurb: 'Picture and situation questions.' },
  { path: '/workplace', label: 'Work Japanese (SSW)', icon: HardHat, group: 'Practice', phase: 7, blurb: 'Workplace Japanese and SSW information.' },
  { path: '/flashcards', label: 'Flashcards', icon: Layers, group: 'Practice', blurb: 'Spaced-repetition review of the lesson words.' },
  { path: '/quiz', label: 'Daily Quiz', icon: ListChecks, group: 'Assess', blurb: 'Short daily check.' },
  { path: '/weekly', label: 'Weekly Test', icon: CalendarCheck, group: 'Assess', blurb: 'Weekly revision test.' },
  { path: '/monthly', label: 'Monthly Assessment', icon: GraduationCap, group: 'Assess', blurb: 'End-of-month assessment.' },
  { path: '/exam', label: 'Practice Exam', icon: Timer, group: 'Assess', blurb: 'Timed mixed practice paper (our own format).' },
  { path: '/jlpt', label: 'JLPT N5 / N4 Simulator', icon: Timer, group: 'Assess', phase: 8, blurb: 'Section-timed JLPT-style practice.' },
  { path: '/jft', label: 'JFT-Basic Simulator', icon: Timer, group: 'Assess', phase: 8, blurb: 'CBT-style JFT-Basic practice with the official navigation rules.' },
  { path: '/errors', label: 'Error Review', icon: AlertCircle, group: 'Assess', blurb: 'Your open mistakes, retry them, and a weak-area quiz.' },
  { path: '/final', label: 'Final Month', icon: Flag, group: 'Assess', blurb: 'Days 151 to 180: practice papers, error analysis and your readiness report.' },
  { path: '/progress', label: 'Progress & Badges', icon: Trophy, group: 'You', blurb: 'Skill progress and milestone badges.' },
  { path: '/notebook', label: 'Notebook', icon: NotebookPen, group: 'You', blurb: 'Your personal notes, saved in this browser.' },
  { path: '/exam-format', label: 'JLPT & JFT Formats', icon: Info, group: 'You', blurb: 'Official JLPT N5/N4 and JFT-Basic formats, with sources.' },
  { path: '/settings', label: 'Settings', icon: Settings, group: 'You', blurb: 'Theme and display preferences.' },
];

export const GROUPS = ['Learn', 'Practice', 'Assess', 'You'] as const;
/** Items shown in the mobile bottom bar (the rest live in the drawer). */
export const BOTTOM_NAV = ['/', '/dashboard', '/curriculum', '/exam-format'];

export const APP_NAME = 'Japanese Mastery 180';
/** Page title for a path, so screen-reader and history users know where they are after navigation. */
export function titleFor(pathname: string): string {
  const lesson = /^\/lesson\/(\d+)/.exec(pathname);
  if (lesson) return `Lesson ${lesson[1]} | ${APP_NAME}`;
  if (pathname === '/') return `${APP_NAME} | SkillDev Academy`;
  const hit = NAV.find((n) => n.path === pathname);
  return hit ? `${hit.label} | ${APP_NAME}` : `Page not found | ${APP_NAME}`;
}
