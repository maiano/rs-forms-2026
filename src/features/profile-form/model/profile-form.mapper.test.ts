import { describe, expect, it } from 'vitest';
import {
  mapProfileDataToSubmissionInput,
  normalizeProfileFormInput,
} from './profile-form.mapper';
import type { ProfileFormData } from './profile-form.types';

const imageFile = new File(['avatar'], 'avatar.png', { type: 'image/png' });

const formData: ProfileFormData = {
  name: '  Luke Skywalker  ',
  age: 23,
  email: '  luke@example.com  ',
  gender: 'male',
  termsAccepted: true,
  imageFile,
  password: 'Password1!',
  confirmPassword: 'Password1!',
  country: '  Serbia  ',
};

describe('profile-form.mapper', () => {
  it('normalizes trimmed string fields', () => {
    expect(normalizeProfileFormInput(formData)).toMatchObject({
      name: 'Luke Skywalker',
      email: 'luke@example.com',
      country: 'Serbia',
    });
  });

  it('maps validated form data to submission input', () => {
    expect(
      mapProfileDataToSubmissionInput(formData, {
        source: 'uncontrolled',
        imageBase64: 'data:image/png;base64,abc123',
      })
    ).toEqual({
      source: 'uncontrolled',
      name: 'Luke Skywalker',
      age: 23,
      email: 'luke@example.com',
      gender: 'male',
      imageBase64: 'data:image/png;base64,abc123',
      imageName: 'avatar.png',
      country: 'Serbia',
    });
  });
});
