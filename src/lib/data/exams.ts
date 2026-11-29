import type { Exam } from './types';

/**
 * Exam names are public. Every year, pattern and date field is deliberately a
 * placeholder: official notifications are the only source of truth.
 */
export const exams: Exam[] = [
  {
    id: 'tg-eapcet',
    name: 'TG EAPCET (Engineering)',
    shortName: 'TG EAPCET',
    region: 'Telangana',
    summary:
      'Chapter-level preparation for Mathematics, Physics and Chemistry, with practice in the language you think in.',
    year: '[CONFIRM YEAR]',
    officialPattern: '[CONFIRM FROM OFFICIAL NOTIFICATION]',
    subjectIds: ['physics', 'chemistry', 'maths'],
    tone: 'maths',
  },
  {
    id: 'ap-eapcet',
    name: 'AP EAPCET (Engineering)',
    shortName: 'AP EAPCET',
    region: 'Andhra Pradesh',
    summary:
      'Build accuracy subject by subject, then test it under timed conditions before exam day.',
    year: '[CONFIRM YEAR]',
    officialPattern: '[CONFIRM FROM OFFICIAL NOTIFICATION]',
    subjectIds: ['physics', 'chemistry', 'maths'],
    tone: 'physics',
  },
  {
    id: 'jee-main',
    name: 'JEE Main',
    shortName: 'JEE Main',
    region: 'National',
    summary:
      'A calm, honest readiness view across Physics, Chemistry and Mathematics — no inflated scores.',
    year: '[CONFIRM YEAR]',
    officialPattern: '[CONFIRM FROM OFFICIAL NOTIFICATION]',
    subjectIds: ['physics', 'chemistry', 'maths'],
    tone: 'chemistry',
  },
];

export function getExam(id: string): Exam | undefined {
  return exams.find((exam) => exam.id === id);
}
