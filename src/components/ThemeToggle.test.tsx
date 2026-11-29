import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

const { setTheme } = vi.hoisted(() => ({ setTheme: vi.fn() }));

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: 'light', setTheme }),
}));

describe('ThemeToggle', () => {
  it('exposes light, dark and system controls and applies a choice', async () => {
    render(<ThemeToggle />);

    expect(screen.getByRole('button', { name: 'Theme: Light' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Theme: Dark' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Theme: System' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Theme: Dark' }));
    expect(setTheme).toHaveBeenCalledWith('dark');
  });
});
