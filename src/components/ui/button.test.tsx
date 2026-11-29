import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './button';

describe('Button', () => {
  it('fires onClick and is reachable by keyboard', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Start free</Button>);

    const button = screen.getByRole('button', { name: 'Start free' });
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders a link with asChild without a button type', () => {
    render(
      <Button asChild>
        <a href="https://example.com/design">Workbench</a>
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Workbench' });
    expect(link).toHaveAttribute('href', 'https://example.com/design');
    expect(link).not.toHaveAttribute('type');
  });

  it('supports disabled state', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  });
});
