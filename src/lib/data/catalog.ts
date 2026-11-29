import type { Course, FaqItem, Plan } from './types';
import { PLACEHOLDERS } from './site';

export const courses: Course[] = [
  {
    id: 'tg-foundation',
    title: 'TG EAPCET Foundation',
    examId: 'tg-eapcet',
    summary: 'Structured chapter work with short checks and a weekly readiness view.',
    price: PLACEHOLDERS.price,
    duration: PLACEHOLDERS.duration,
    includes: ['Chapter notes', 'Practice sets', 'Timed demo tests', 'Readiness dashboard'],
  },
  {
    id: 'ap-accelerator',
    title: 'AP EAPCET Accelerator',
    examId: 'ap-eapcet',
    summary: 'For learners who know the basics and need accuracy under time.',
    price: PLACEHOLDERS.price,
    duration: PLACEHOLDERS.duration,
    includes: ['Targeted practice', 'Error review', 'Timed demo tests', 'Parent progress view'],
  },
  {
    id: 'jee-focus',
    title: 'JEE Main Focus',
    examId: 'jee-main',
    summary: 'Subject-wise depth with an honest view of what has actually stayed.',
    price: PLACEHOLDERS.price,
    duration: PLACEHOLDERS.duration,
    includes: ['Concept notes', 'Mixed practice', 'Timed demo tests', 'Study roadmap'],
  },
];

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    summary: 'See the method before you commit.',
    features: ['Sample practice questions', 'One demo mock test', 'Basic readiness view'],
  },
  {
    id: 'plus',
    name: 'Plus',
    price: PLACEHOLDERS.price,
    summary: 'Daily practice with chapter-level feedback.',
    features: [
      'All practice chapters',
      'Full demo test library',
      'Readiness history',
      'Study roadmap',
    ],
    featured: true,
  },
  {
    id: 'mentored',
    name: 'Mentored',
    price: PLACEHOLDERS.price,
    summary: 'Added structure and review support.',
    features: [
      'Everything in Plus',
      'Guided weekly plan',
      'Review sessions',
      'Parent progress view',
    ],
  },
];

export function getPlan(id: string): Plan | undefined {
  return plans.find((plan) => plan.id === id);
}

export const faqItems: FaqItem[] = [
  {
    question: 'Which exams does Lasa support?',
    answer:
      'TG EAPCET (Engineering), AP EAPCET (Engineering) and JEE Main. Official exam years and patterns are shown only after they are confirmed from the respective notifications.',
  },
  {
    question: 'Do I need to have studied from Lasa before?',
    answer:
      'No. The practice and diagnostic flows are designed to work alongside any notes or video course you already use.',
  },
  {
    question: 'When will I see my readiness score?',
    answer:
      'Only after you answer real questions. Lasa never displays sample scores as if they were your results.',
  },
  {
    question: 'Is the demo test an official paper?',
    answer:
      'No. Every test in this local build is clearly labelled as a sample used to demonstrate the interface.',
  },
  {
    question: 'How are payments handled?',
    answer:
      'This local build uses a demo checkout that takes no payment. Production checkout is wired to Razorpay with a verified webhook.',
  },
  {
    question: 'Is Lasa affiliated with the exam authorities?',
    answer: 'No. Lasa Academy is not affiliated with NTA, TGCHE or APSCHE.',
  },
];

export const roadmapSteps = [
  {
    phase: '01',
    title: 'Set your baseline',
    description: 'Answer a short demo test. Your readiness view starts empty until you do.',
  },
  {
    phase: '02',
    title: 'Practise by chapter',
    description: 'Work one chapter at a time and see explanations immediately after each answer.',
  },
  {
    phase: '03',
    title: 'Test under time',
    description: 'Use the timed demo papers to check whether practice is translating into recall.',
  },
  {
    phase: '04',
    title: 'Review and return',
    description: 'Revisit weak chapters, then compare your next result with your previous one.',
  },
];
