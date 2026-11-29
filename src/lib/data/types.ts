export type SubjectId = 'physics' | 'chemistry' | 'maths';
export type ExamId = 'tg-eapcet' | 'ap-eapcet' | 'jee-main';
export type Tone = 'physics' | 'chemistry' | 'maths';

export interface Exam {
  id: ExamId;
  name: string;
  shortName: string;
  region: string;
  summary: string;
  year: string;
  officialPattern: string;
  subjectIds: SubjectId[];
  tone: Tone;
}

export interface Chapter {
  id: string;
  name: string;
  focus: string;
}

export interface Subject {
  id: SubjectId;
  name: string;
  symbol: string;
  tone: Tone;
  summary: string;
  chapters: Chapter[];
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  prompt: string;
  options: readonly [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface MockTest {
  id: string;
  title: string;
  examId: ExamId;
  questionIds: string[];
  durationMinutes: number;
  note: string;
}

export interface Course {
  id: string;
  title: string;
  examId: ExamId;
  summary: string;
  price: string;
  duration: string;
  includes: string[];
}

export interface PaperEntry {
  id: string;
  examId: ExamId;
  title: string;
  year: string;
  note: string;
  testId: string;
}

export interface MaterialEntry {
  id: string;
  title: string;
  kind: string;
  tone: Tone;
  description: string;
  href: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  summary: string;
  features: string[];
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}
