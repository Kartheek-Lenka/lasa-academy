import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

const { setTheme } = vi.hoisted(() => ({ setTheme: vi.fn() }));

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: 'light', setTheme }),
}));

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('ThemeToggle', () => {
  it('exposes light, dark and system controls and applies a choice', async () => {
    render(<ThemeToggle />);

    expect(screen.getByRole('button', { name: 'theme: Light' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'theme: Dark' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'theme: System' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'theme: Dark' }));
    expect(setTheme).toHaveBeenCalledWith('dark');
  });
});
