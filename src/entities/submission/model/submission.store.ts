import { create } from 'zustand';

export type Gender = 'male' | 'female' | 'other';

export type SubmissionSource = 'uncontrolled' | 'react-hook-form';

export interface ProfileSubmission {
  id: string;
  source: SubmissionSource;
  createdAt: number;
  name: string;
  age: number;
  email: string;
  gender: Gender;
  imageBase64: string;
  imageName: string;
  country: string;
}

export type ProfileSubmissionInput = Omit<ProfileSubmission, 'id' | 'createdAt'>;

interface SubmissionState {
  countries: string[];
  submissions: ProfileSubmission[];
  latestSubmissionId: string | null;
  addSubmission: (submission: ProfileSubmissionInput) => void;
}

const DEFAULT_COUNTRIES = [
  'Australia',
  'Brazil',
  'Canada',
  'France',
  'Germany',
  'Japan',
  'Serbia',
  'United Kingdom',
  'United States',
] as const;

function createSubmissionId() {
  return crypto.randomUUID();
}

function createSubmissionRecord(submission: ProfileSubmissionInput): ProfileSubmission {
  return {
    ...submission,
    id: createSubmissionId(),
    createdAt: Date.now(),
  };
}

export const useSubmissionStore = create<SubmissionState>((set) => ({
  countries: [...DEFAULT_COUNTRIES],
  submissions: [],
  latestSubmissionId: null,
  addSubmission: (submission) => {
    const nextSubmission = createSubmissionRecord(submission);

    set((state) => ({
      submissions: [nextSubmission, ...state.submissions],
      latestSubmissionId: nextSubmission.id,
    }));
  },
}));
