import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

const { setTheme } = vi.hoisted(() => ({ setTheme: vi.fn() }));

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: 'dark', resolvedTheme: 'dark', setTheme }),
}));

describe('ThemeToggle', () => {
  it('uses one button to switch away from the default dark theme', async () => {
    render(<ThemeToggle />);

    const toggle = screen.getByRole('button', { name: 'Theme: Switch to light' });
    expect(toggle).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Theme' })).not.toBeInTheDocument();

    await userEvent.click(toggle);
    expect(setTheme).toHaveBeenCalledWith('light');
  });
});
