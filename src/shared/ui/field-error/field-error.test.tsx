import { describe, expect, it } from 'vitest';
import { FieldError } from './field-error';
import { render, screen } from '@/test/test-utils';

describe('FieldError', () => {
  it('renders message prop', () => {
    render(<FieldError message="Email is required" />);

    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
  });

  it('renders empty state without layout collapse content', () => {
    render(<FieldError />);

    expect(screen.getByRole('alert')).toBeEmptyDOMElement();
  });
});
