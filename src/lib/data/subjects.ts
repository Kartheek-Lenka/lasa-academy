import type { Subject, SubjectId } from './types';

/** Sample chapter names for interface demonstration — not an official syllabus. */
export const subjects: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    symbol: 'P',
    tone: 'physics',
    summary: 'Mechanics, electricity and modern physics, broken into readable chapters.',
    chapters: [
      {
        id: 'motion',
        name: 'Motion in a straight line',
        focus: 'Position, velocity, acceleration',
      },
      { id: 'laws', name: 'Laws of motion', focus: 'Forces, friction, free-body diagrams' },
      { id: 'work', name: 'Work, energy and power', focus: 'Conservation and efficiency' },
      { id: 'electricity', name: 'Current electricity', focus: 'Circuits, resistance, heating' },
      { id: 'optics', name: 'Ray optics', focus: 'Reflection, refraction, lenses' },
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    symbol: 'C',
    tone: 'chemistry',
    summary: 'Concept-first chapters with short checks after every idea.',
    chapters: [
      { id: 'atoms', name: 'Structure of the atom', focus: 'Shells, orbitals, periodicity' },
      { id: 'bonding', name: 'Chemical bonding', focus: 'Ionic, covalent and molecular shape' },
      { id: 'equilibrium', name: 'Equilibrium', focus: 'Reversible reactions and shifts' },
      { id: 'thermo', name: 'Thermodynamics', focus: 'Heat, work and spontaneity' },
      { id: 'organic', name: 'Organic basics', focus: 'Naming, mechanisms, functional groups' },
    ],
  },
  {
    id: 'maths',
    name: 'Mathematics',
    symbol: 'M',
    tone: 'maths',
    summary: 'Practice that shows which methods you actually remember.',
    chapters: [
      { id: 'sets', name: 'Sets and relations', focus: 'Notation, operations, functions' },
      { id: 'quadratics', name: 'Quadratic equations', focus: 'Roots, discriminants, graphs' },
      { id: 'sequences', name: 'Sequences and series', focus: 'AP, GP and sums' },
      { id: 'trigonometry', name: 'Trigonometry', focus: 'Identities and equations' },
      { id: 'coordinate', name: 'Coordinate geometry', focus: 'Lines, circles, distance' },
    ],
  },
];

export function getSubject(id: string): Subject | undefined {
  return subjects.find((subject) => subject.id === id);
}

export function isSubjectId(value: string): value is SubjectId {
  return subjects.some((subject) => subject.id === value);
}
