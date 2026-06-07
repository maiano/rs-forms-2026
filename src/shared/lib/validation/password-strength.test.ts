import { describe, expect, it } from 'vitest';
import { getPasswordStrength } from './password-strength';

describe('getPasswordStrength', () => {
  it('returns all checks as false for empty password', () => {
    expect(getPasswordStrength('')).toEqual({
      hasNumber: false,
      hasUppercase: false,
      hasLowercase: false,
      hasSpecial: false,
      passedChecksCount: 0,
    });
  });

  it('detects each required character group', () => {
    expect(getPasswordStrength('Skywalker1!')).toEqual({
      hasNumber: true,
      hasUppercase: true,
      hasLowercase: true,
      hasSpecial: true,
      passedChecksCount: 4,
    });
  });

  it('counts partially satisfied passwords', () => {
    expect(getPasswordStrength('luke123')).toEqual({
      hasNumber: true,
      hasUppercase: false,
      hasLowercase: true,
      hasSpecial: false,
      passedChecksCount: 2,
    });
  });
});
