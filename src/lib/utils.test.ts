import { describe, expect, it } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
  it('merges conditional classes and resolves Tailwind conflicts', () => {
    expect(cn('px-2', false && 'px-4', 'text-small', undefined, 'px-6')).toBe('text-small px-6');
  });

  it('returns an empty string when no classes are given', () => {
    expect(cn()).toBe('');
  });
});
