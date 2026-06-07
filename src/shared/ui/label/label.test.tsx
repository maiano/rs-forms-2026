import { describe, expect, it } from 'vitest';
import { Label } from './label';
import { render, screen } from '@/test/test-utils';

describe('Label', () => {
  it('renders label content', () => {
    render(<Label htmlFor="email">Email</Label>);

    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Email')).toHaveAttribute('for', 'email');
  });

  it('applies custom className', () => {
    render(<Label className="custom-label">Name</Label>);

    expect(screen.getByText('Name')).toHaveClass('custom-label');
  });
});
