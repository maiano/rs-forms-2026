import { describe, expect, it } from 'vitest';
import { PROFILE_FORM_FIELD_NAMES } from './profile-form.constants';
import { readUncontrolledProfileForm } from './read-uncontrolled-profile-form';

function setFileList(input: HTMLInputElement, files: File[]) {
  Object.defineProperty(input, 'files', {
    configurable: true,
    value: files,
  });
}

describe('readUncontrolledProfileForm', () => {
  it('reads raw values from an uncontrolled form element', () => {
    const form = document.createElement('form');
    const imageFile = new File(['avatar'], 'avatar.png', { type: 'image/png' });

    form.innerHTML = `
      <input name="${PROFILE_FORM_FIELD_NAMES.name}" value="Luke" />
      <input name="${PROFILE_FORM_FIELD_NAMES.age}" value="23" />
      <input name="${PROFILE_FORM_FIELD_NAMES.email}" value="luke@example.com" />
      <input name="${PROFILE_FORM_FIELD_NAMES.gender}" value="male" />
      <input name="${PROFILE_FORM_FIELD_NAMES.termsAccepted}" type="checkbox" checked />
      <input name="${PROFILE_FORM_FIELD_NAMES.imageFile}" type="file" />
      <input name="${PROFILE_FORM_FIELD_NAMES.password}" value="Password1!" />
      <input name="${PROFILE_FORM_FIELD_NAMES.confirmPassword}" value="Password1!" />
      <input name="${PROFILE_FORM_FIELD_NAMES.country}" value="Serbia" />
    `;

    const fileInput = form.querySelector(
      `input[name="${PROFILE_FORM_FIELD_NAMES.imageFile}"]`
    ) as HTMLInputElement;

    setFileList(fileInput, [imageFile]);

    const result = readUncontrolledProfileForm(form);

    expect(result).toEqual({
      name: 'Luke',
      age: '23',
      email: 'luke@example.com',
      gender: 'male',
      termsAccepted: true,
      imageFile,
      password: 'Password1!',
      confirmPassword: 'Password1!',
      country: 'Serbia',
    });
  });

  it('returns undefined for missing file and false for unchecked terms', () => {
    const form = document.createElement('form');

    form.innerHTML = `
      <input name="${PROFILE_FORM_FIELD_NAMES.name}" value="Leia" />
      <input name="${PROFILE_FORM_FIELD_NAMES.age}" value="19" />
      <input name="${PROFILE_FORM_FIELD_NAMES.email}" value="leia@example.com" />
      <input name="${PROFILE_FORM_FIELD_NAMES.gender}" value="female" />
      <input name="${PROFILE_FORM_FIELD_NAMES.termsAccepted}" type="checkbox" />
      <input name="${PROFILE_FORM_FIELD_NAMES.imageFile}" type="file" />
      <input name="${PROFILE_FORM_FIELD_NAMES.password}" value="Password1!" />
      <input name="${PROFILE_FORM_FIELD_NAMES.confirmPassword}" value="Password1!" />
      <input name="${PROFILE_FORM_FIELD_NAMES.country}" value="Serbia" />
    `;

    expect(readUncontrolledProfileForm(form)).toMatchObject({
      termsAccepted: false,
      imageFile: undefined,
    });
  });
});
