import { describe, expect, it } from 'vitest';
import { HomePage } from './home-page';
import { render, screen, userEvent, waitFor } from '@/test/test-utils';

describe('HomePage', () => {
  it('renders form entry points and empty submissions state', () => {
    render(<HomePage />);

    expect(screen.getByRole('button', { name: 'Open Uncontrolled Form' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open React Hook Form' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Submitted profiles' })).toBeInTheDocument();
  });

  it('opens uncontrolled modal entry point', async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Open Uncontrolled Form' }));

    await waitFor(() => {
      expect(
        screen.getByRole('dialog', { name: 'Uncontrolled profile form' })
      ).toBeInTheDocument();
    });
  });

  it('opens react hook form modal entry point', async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Open React Hook Form' }));

    await waitFor(() => {
      expect(
        screen.getByRole('dialog', { name: 'React Hook Form profile form' })
      ).toBeInTheDocument();
    });
  });
});
