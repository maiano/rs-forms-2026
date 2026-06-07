export interface PasswordStrength {
  hasNumber: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasSpecial: boolean;
  passedChecksCount: number;
}

function hasDigit(value: string) {
  return Array.from(value).some((character) => character >= '0' && character <= '9');
}

function hasUpper(value: string) {
  return Array.from(value).some(
    (character) => character.toLowerCase() !== character && character.toUpperCase() === character
  );
}

function hasLower(value: string) {
  return Array.from(value).some(
    (character) => character.toUpperCase() !== character && character.toLowerCase() === character
  );
}

function hasSpecialCharacter(value: string) {
  return Array.from(value).some((character) => {
    const isLetter =
      (character.toLowerCase() !== character && character.toUpperCase() === character) ||
      (character.toUpperCase() !== character && character.toLowerCase() === character);
    const isDigit = character >= '0' && character <= '9';

    return !isLetter && !isDigit;
  });
}

export function getPasswordStrength(value: string): PasswordStrength {
  const hasNumber = hasDigit(value);
  const hasUppercase = hasUpper(value);
  const hasLowercase = hasLower(value);
  const hasSpecial = hasSpecialCharacter(value);

  return {
    hasNumber,
    hasUppercase,
    hasLowercase,
    hasSpecial,
    passedChecksCount: [hasNumber, hasUppercase, hasLowercase, hasSpecial].filter(Boolean).length,
  };
}
