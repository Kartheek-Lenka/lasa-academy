import type { Question } from './types';

/**
 * Sample questions written only to exercise the interface. They are not taken
 * from any exam paper and make no claim about official question patterns.
 */
export const questions: Question[] = [
  {
    id: 'phy-1',
    subjectId: 'physics',
    chapterId: 'motion',
    prompt: 'An object moves in a straight line at constant velocity. What is its acceleration?',
    options: ['Equal to its speed', 'Zero', 'Increasing with time', 'Equal to distance travelled'],
    answerIndex: 1,
    explanation:
      'Acceleration is the rate of change of velocity. Constant velocity means no change, so acceleration is zero.',
  },
  {
    id: 'phy-2',
    subjectId: 'physics',
    chapterId: 'laws',
    prompt: 'Which expression states Newton’s second law of motion?',
    options: ['F = m / a', 'F = m × a', 'F = a / m', 'F = m × v'],
    answerIndex: 1,
    explanation: 'Net force equals mass times acceleration: F = ma.',
  },
  {
    id: 'phy-3',
    subjectId: 'physics',
    chapterId: 'work',
    prompt: 'Work done by a constant force is the product of force and…',
    options: ['Time taken', 'Displacement in the direction of the force', 'Speed', 'Mass'],
    answerIndex: 1,
    explanation: 'Work = F × s × cosθ. With displacement along the force, cosθ = 1.',
  },
  {
    id: 'phy-4',
    subjectId: 'physics',
    chapterId: 'electricity',
    prompt: 'The power dissipated in a resistor carrying current I with resistance R is:',
    options: ['I × R', 'I²R', 'R / I', 'I / R²'],
    answerIndex: 1,
    explanation: 'P = VI and V = IR, therefore P = I²R.',
  },
  {
    id: 'chem-1',
    subjectId: 'chemistry',
    chapterId: 'atoms',
    prompt: 'Which electron shell is closest to the nucleus?',
    options: ['K shell', 'L shell', 'M shell', 'N shell'],
    answerIndex: 0,
    explanation: 'Shells are labelled K, L, M, N outward from the nucleus.',
  },
  {
    id: 'chem-2',
    subjectId: 'chemistry',
    chapterId: 'bonding',
    prompt: 'A bond formed by sharing a pair of electrons is called:',
    options: ['Ionic', 'Metallic', 'Covalent', 'Hydrogen'],
    answerIndex: 2,
    explanation:
      'Covalent bonds involve shared electron pairs; ionic bonds involve electron transfer.',
  },
  {
    id: 'chem-3',
    subjectId: 'chemistry',
    chapterId: 'equilibrium',
    prompt: 'Adding a catalyst to a system at equilibrium:',
    options: [
      'Shifts equilibrium to the right',
      'Changes the equilibrium constant',
      'Speeds up forward and reverse reactions equally',
      'Stops the reverse reaction',
    ],
    answerIndex: 2,
    explanation:
      'A catalyst lowers activation energy for both directions, so equilibrium composition is unchanged.',
  },
  {
    id: 'chem-4',
    subjectId: 'chemistry',
    chapterId: 'thermo',
    prompt: 'Enthalpy is best described as a measure of:',
    options: ['Entropy only', 'Heat content at constant pressure', 'Reaction speed', 'Atomic mass'],
    answerIndex: 1,
    explanation:
      'Enthalpy H is a thermodynamic quantity equal to heat exchanged at constant pressure.',
  },
  {
    id: 'math-1',
    subjectId: 'maths',
    chapterId: 'sets',
    prompt: 'The intersection A ∩ B contains elements that are:',
    options: ['In A only', 'In B only', 'In both A and B', 'In neither set'],
    answerIndex: 2,
    explanation: 'Intersection is the set of elements common to both sets.',
  },
  {
    id: 'math-2',
    subjectId: 'maths',
    chapterId: 'quadratics',
    prompt: 'For ax² + bx + c = 0, the discriminant is:',
    options: ['b² − 4ac', 'b² + 4ac', '4ac − b²', 'a² − 4bc'],
    answerIndex: 0,
    explanation: 'The discriminant Δ = b² − 4ac determines the nature of the roots.',
  },
  {
    id: 'math-3',
    subjectId: 'maths',
    chapterId: 'sequences',
    prompt:
      'The nth term of an arithmetic progression with first term a and common difference d is:',
    options: ['a + nd', 'a + (n − 1)d', 'an + d', 'a − (n − 1)d'],
    answerIndex: 1,
    explanation: 'Each step after the first term adds d, so aₙ = a + (n − 1)d.',
  },
  {
    id: 'math-4',
    subjectId: 'maths',
    chapterId: 'coordinate',
    prompt: 'The distance between (x₁, y₁) and (x₂, y₂) is:',
    options: [
      '(x₂ − x₁) + (y₂ − y₁)',
      '√((x₂ − x₁)² + (y₂ − y₁)²)',
      '(x₂ − x₁)² − (y₂ − y₁)²',
      '(x₂ + x₁) / (y₂ + y₁)',
    ],
    answerIndex: 1,
    explanation: 'The distance formula follows directly from the Pythagoras theorem.',
  },
];

export function getQuestion(id: string): Question | undefined {
  return questions.find((question) => question.id === id);
}

export function questionsForSubject(subjectId: string): Question[] {
  return questions.filter((question) => question.subjectId === subjectId);
}
