import { PLACEHOLDERS } from './site';
import type { MaterialEntry, PaperEntry } from './types';

/**
 * Demo library entries. No official paper, year or notified syllabus is
 * reproduced here — every paper points at the sample question bank and every
 * material points at a page that already exists in this local demo.
 */
export const paperEntries: PaperEntry[] = [
  {
    id: 'paper-tg-physics',
    examId: 'tg-eapcet',
    title: 'Physics focus · demo paper',
    year: PLACEHOLDERS.year,
    note: 'Interface preview built from sample questions. Not an official paper.',
    testId: 'demo-physics-01',
  },
  {
    id: 'paper-ap-chemistry',
    examId: 'ap-eapcet',
    title: 'Chemistry focus · demo paper',
    year: PLACEHOLDERS.year,
    note: 'Interface preview built from sample questions. Not an official paper.',
    testId: 'demo-chemistry-01',
  },
  {
    id: 'paper-jee-maths',
    examId: 'jee-main',
    title: 'Mathematics focus · demo paper',
    year: PLACEHOLDERS.year,
    note: 'Interface preview built from sample questions. Not an official paper.',
    testId: 'demo-maths-01',
  },
  {
    id: 'paper-mixed',
    examId: 'tg-eapcet',
    title: 'Mixed subjects · demo paper',
    year: PLACEHOLDERS.year,
    note: 'Interface preview built from sample questions. Not an official paper.',
    testId: 'demo-mixed-01',
  },
];

export const materialEntries: MaterialEntry[] = [
  {
    id: 'material-note',
    title: 'Sample study note',
    kind: 'Notes',
    tone: 'physics',
    description: 'A short MDX note with KaTeX to show how study material will read.',
    href: '/notes/sample',
  },
  {
    id: 'material-chapters',
    title: 'Subject chapter map',
    kind: 'Chapters',
    tone: 'chemistry',
    description: 'Sample chapter names grouped by subject for interface review.',
    href: '/subjects',
  },
  {
    id: 'material-practice',
    title: 'Practice questions',
    kind: 'Practice',
    tone: 'maths',
    description: 'Work through the sample question bank one chapter at a time.',
    href: '/practice',
  },
  {
    id: 'material-readiness',
    title: 'Readiness checklist',
    kind: 'Review',
    tone: 'physics',
    description: 'See what the demo records after practice and timed attempts.',
    href: '/dashboard/readiness',
  },
];
