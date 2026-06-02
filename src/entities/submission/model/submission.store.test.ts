import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  useSubmissionStore,
  type ProfileSubmissionInput,
} from './submission.store';

const submissionFixture: ProfileSubmissionInput = {
  source: 'uncontrolled',
  name: 'Luke',
  age: 23,
  email: 'luke@example.com',
  gender: 'male',
  imageBase64: 'data:image/png;base64,abc123',
  imageName: 'avatar.png',
  country: 'Serbia',
};

describe('useSubmissionStore', () => {
  beforeEach(() => {
    useSubmissionStore.setState({
      countries: [
        'Australia',
        'Brazil',
        'Canada',
        'France',
        'Germany',
        'Japan',
        'Serbia',
        'United Kingdom',
        'United States',
      ],
      submissions: [],
      latestSubmissionId: null,
      addSubmission: useSubmissionStore.getState().addSubmission,
    });
  });

  it('provides countries list', () => {
    const { countries } = useSubmissionStore.getState();

    expect(countries).toContain('Serbia');
    expect(countries).toContain('United States');
  });

  it('adds uncontrolled submission and updates latestSubmissionId', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1_717_171_717_000);
    vi.spyOn(globalThis.crypto, 'randomUUID').mockReturnValue(
      '11111111-1111-1111-1111-111111111111'
    );

    useSubmissionStore.getState().addSubmission(submissionFixture);

    const { submissions, latestSubmissionId } = useSubmissionStore.getState();

    expect(submissions).toHaveLength(1);
    expect(submissions[0]).toMatchObject({
      ...submissionFixture,
      id: '11111111-1111-1111-1111-111111111111',
      createdAt: 1_717_171_717_000,
    });
    expect(latestSubmissionId).toBe('11111111-1111-1111-1111-111111111111');
  });

  it('stores full history for multiple submissions', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('11111111-1111-1111-1111-111111111111')
      .mockReturnValueOnce('22222222-2222-2222-2222-222222222222');

    useSubmissionStore.getState().addSubmission(submissionFixture);
    useSubmissionStore.getState().addSubmission({
      ...submissionFixture,
      source: 'react-hook-form',
      email: 'leia@example.com',
      name: 'Leia',
      gender: 'female',
    });

    const { submissions, latestSubmissionId } = useSubmissionStore.getState();

    expect(submissions).toHaveLength(2);
    expect(submissions[0].id).toBe('22222222-2222-2222-2222-222222222222');
    expect(submissions[1].id).toBe('11111111-1111-1111-1111-111111111111');
    expect(submissions[0].source).toBe('react-hook-form');
    expect(latestSubmissionId).toBe('22222222-2222-2222-2222-222222222222');
  });
});
