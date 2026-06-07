export function isValidEmail(value: string) {
  const normalizedValue = value.trim();

  if (!normalizedValue) {
    return false;
  }

  const parts = normalizedValue.split('@');

  if (parts.length !== 2) {
    return false;
  }

  const [localPart, domain] = parts;

  if (!localPart || !domain) {
    return false;
  }

  const domainParts = domain.split('.');

  if (domainParts.length < 2) {
    return false;
  }

  return domainParts.every((part) => part.length > 0);
}
