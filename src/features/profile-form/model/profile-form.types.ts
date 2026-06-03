import type { Gender, SubmissionSource } from '@/entities/submission/model/submission.store';

export type { Gender, SubmissionSource };

export interface ProfileFormInput {
  name: string;
  age: string | number;
  email: string;
  gender: Gender;
  termsAccepted: boolean;
  imageFile: File | undefined;
  password: string;
  confirmPassword: string;
  country: string;
}

export interface ProfileFormData {
  name: string;
  age: number;
  email: string;
  gender: Gender;
  termsAccepted: true;
  imageFile: File;
  password: string;
  confirmPassword: string;
  country: string;
}
