import { describe, expect, it } from 'vitest';
import { isValidEmail } from './email';

describe('isValidEmail', () => {
  it('accepts a basic valid email', () => {
    expect(isValidEmail('luke@example.com')).toBe(true);
  });

  it('trims surrounding whitespace', () => {
    expect(isValidEmail('  leia@example.com  ')).toBe(true);
  });

  it('rejects empty local part', () => {
    expect(isValidEmail('@example.com')).toBe(false);
  });

  it('rejects missing domain dot', () => {
    expect(isValidEmail('han@example')).toBe(false);
  });

  it('rejects multiple at signs', () => {
    expect(isValidEmail('obi@wan@example.com')).toBe(false);
  });

  it('rejects empty domain segment', () => {
    expect(isValidEmail('padme@example..com')).toBe(false);
  });
});
