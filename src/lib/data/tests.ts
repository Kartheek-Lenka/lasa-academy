import { questions } from './questions';
import type { MockTest } from './types';

/** Demo papers built from the sample question bank; no official paper is reproduced. */
export const mockTests: MockTest[] = [
  {
    id: 'demo-physics-01',
    title: 'Physics · Motion and forces',
    examId: 'tg-eapcet',
    durationMinutes: 10,
    questionIds: ['phy-1', 'phy-2', 'phy-3'],
    note: 'Interface demo — sample questions, not an official paper.',
  },
  {
    id: 'demo-chemistry-01',
    title: 'Chemistry · Structure and bonding',
    examId: 'ap-eapcet',
    durationMinutes: 10,
    questionIds: ['chem-1', 'chem-2', 'chem-3'],
    note: 'Interface demo — sample questions, not an official paper.',
  },
  {
    id: 'demo-maths-01',
    title: 'Mathematics · Algebra basics',
    examId: 'jee-main',
    durationMinutes: 10,
    questionIds: ['math-1', 'math-2', 'math-3'],
    note: 'Interface demo — sample questions, not an official paper.',
  },
  {
    id: 'demo-mixed-01',
    title: 'Mixed · All subjects',
    examId: 'tg-eapcet',
    durationMinutes: 15,
    questionIds: questions.map((question) => question.id),
    note: 'Interface demo — sample questions, not an official paper.',
  },
];

export function getMockTest(id: string): MockTest | undefined {
  return mockTests.find((test) => test.id === id);
}
