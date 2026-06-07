import type { ProfileSubmissionInput, SubmissionSource } from '@/entities/submission/model/submission.store';
import type { ProfileFormData } from './profile-form.types';

export function normalizeProfileFormInput(data: ProfileFormData): ProfileFormData {
  return {
    ...data,
    name: data.name.trim(),
    email: data.email.trim(),
    country: data.country.trim(),
  };
}

interface MapProfileDataOptions {
  source: SubmissionSource;
  imageBase64: string;
}

export function mapProfileDataToSubmissionInput(
  data: ProfileFormData,
  options: MapProfileDataOptions
): ProfileSubmissionInput {
  const normalizedData = normalizeProfileFormInput(data);

  return {
    source: options.source,
    name: normalizedData.name,
    age: normalizedData.age,
    email: normalizedData.email,
    gender: normalizedData.gender,
    imageBase64: options.imageBase64,
    imageName: normalizedData.imageFile.name,
    country: normalizedData.country,
  };
}
