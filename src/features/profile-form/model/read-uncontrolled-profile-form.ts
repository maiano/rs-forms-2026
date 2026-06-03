import { PROFILE_FORM_FIELD_NAMES } from './profile-form.constants';
import type { Gender, ProfileFormInput } from './profile-form.types';

function readStringValue(formData: FormData, fieldName: string) {
  const value = formData.get(fieldName);

  return typeof value === 'string' ? value : '';
}

function readFileValue(formData: FormData, fieldName: string) {
  const value = formData.get(fieldName);

  return value instanceof File && value.size > 0 ? value : undefined;
}

function readFileInput(form: HTMLFormElement, fieldName: string) {
  const field = form.elements.namedItem(fieldName);

  if (!(field instanceof HTMLInputElement) || field.type !== 'file') {
    return undefined;
  }

  return field.files?.[0];
}

export function readUncontrolledProfileForm(form: HTMLFormElement): ProfileFormInput {
  const formData = new FormData(form);

  return {
    name: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.name),
    age: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.age),
    email: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.email),
    gender: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.gender) as Gender,
    termsAccepted: formData.get(PROFILE_FORM_FIELD_NAMES.termsAccepted) === 'on',
    imageFile:
      readFileInput(form, PROFILE_FORM_FIELD_NAMES.imageFile) ??
      readFileValue(formData, PROFILE_FORM_FIELD_NAMES.imageFile),
    password: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.password),
    confirmPassword: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.confirmPassword),
    country: readStringValue(formData, PROFILE_FORM_FIELD_NAMES.country),
  };
}
