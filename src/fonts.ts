import { Bricolage_Grotesque, JetBrains_Mono, Onest } from 'next/font/google';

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

export const monoFont = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
});

export const fontVariables = [displayFont.variable, bodyFont.variable, monoFont.variable].join(' ');
