import {
  Anek_Devanagari,
  Anek_Telugu,
  Bricolage_Grotesque,
  JetBrains_Mono,
  Onest,
} from 'next/font/google';

export const displayFont = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const bodyFont = Onest({
  variable: '--font-onest',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const teluguFont = Anek_Telugu({
  variable: '--font-anek-te',
  subsets: ['telugu'],
  display: 'swap',
  preload: false,
});

export const devanagariFont = Anek_Devanagari({
  variable: '--font-anek-dev',
  subsets: ['devanagari'],
  display: 'swap',
  preload: false,
});

export const monoFont = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
});

export const fontVariables = [
  displayFont.variable,
  bodyFont.variable,
  teluguFont.variable,
  devanagariFont.variable,
  monoFont.variable,
].join(' ');
