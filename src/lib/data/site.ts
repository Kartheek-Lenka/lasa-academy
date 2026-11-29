export const SITE_NAME = 'Lasa Academy';
export const SITE_TAGLINE = 'Know where you stand before the exam does.';

export const PLACEHOLDERS = {
  price: '[YOUR PRICE]',
  year: '[CONFIRM YEAR]',
  testimonial: '[REAL TESTIMONIAL]',
  official: '[CONFIRM FROM OFFICIAL NOTIFICATION]',
  duration: '[CONFIRM DURATION]',
} as const;

export interface NavLink {
  href: string;
  label: string;
}

export const primaryNav: NavLink[] = [
  { href: '/exams', label: 'Exams' },
  { href: '/subjects', label: 'Subjects' },
  { href: '/practice', label: 'Practice' },
  { href: '/tests', label: 'Tests' },
  { href: '/papers', label: 'Papers' },
  { href: '/materials', label: 'Materials' },
  { href: '/courses', label: 'Courses' },
];

export const footerNav: NavLink[] = [
  { href: '/about', label: 'About' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/papers', label: 'Previous papers' },
  { href: '/materials', label: 'Materials' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export const appNav: NavLink[] = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/dashboard/readiness', label: 'Readiness' },
  { href: '/dashboard/practice', label: 'Practice log' },
  { href: '/dashboard/tests', label: 'Test log' },
  { href: '/profile', label: 'Profile' },
];
