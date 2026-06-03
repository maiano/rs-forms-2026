import { describe, expect, it } from 'vitest';
import { createProfileSchema } from './profile-form.schema';
import type { ProfileFormInput } from './profile-form.types';

const countries = ['Serbia', 'United States'];

function createImageFile(name = 'avatar.png', type = 'image/png') {
  return new File(['avatar'], name, { type });
}

function createValidInput(overrides: Partial<ProfileFormInput> = {}): ProfileFormInput {
  return {
    name: 'Luke',
    age: '23',
    email: 'luke@example.com',
    gender: 'male',
    termsAccepted: true,
    imageFile: createImageFile(),
    password: 'Password1!',
    confirmPassword: 'Password1!',
    country: 'Serbia',
    ...overrides,
  };
}

describe('createProfileSchema', () => {
  it('parses valid profile form input', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput());

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.age).toBe(23);
      expect(result.data.termsAccepted).toBe(true);
    }
  });

  it('rejects name without uppercase first letter', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput({ name: 'luke' }));

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.name).toContain(
      'Name must start with an uppercase letter'
    );
  });

  it('rejects invalid email without regex logic', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput({ email: 'luke@example' }));

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.email).toContain('Enter a valid email');
  });

  it('rejects negative age', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput({ age: '-3' }));

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.age).toContain('Age cannot be negative');
  });

  it('rejects image validation failures', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(
      createValidInput({
        imageFile: new File(['avatar'], 'avatar.gif', { type: 'image/gif' }),
      })
    );

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.imageFile).toContain('Upload a PNG or JPEG image');
  });

  it('rejects when passwords do not match', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput({ confirmPassword: 'Mismatch1!' }));

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.confirmPassword).toContain('Passwords must match');
  });

  it('rejects country outside store list', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput({ country: 'Naboo' }));

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.country).toContain('Choose a country from the list');
  });

  it('rejects unchecked terms', () => {
    const schema = createProfileSchema(countries);
    const result = schema.safeParse(createValidInput({ termsAccepted: false }));

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.termsAccepted).toContain(
      'You must accept the terms and conditions'
    );
  });
});
