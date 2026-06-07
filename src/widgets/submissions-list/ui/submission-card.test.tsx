import { describe, expect, it } from 'vitest';
import { SubmissionCard } from './submission-card';
import { render, screen } from '@/test/test-utils';
import type { ProfileSubmission } from '@/entities/submission/model/submission.store';

const submissionFixture: ProfileSubmission = {
  id: '11111111-1111-1111-1111-111111111111',
  source: 'uncontrolled',
  createdAt: 1_717_171_717_000,
  name: 'Luke',
  age: 23,
  email: 'luke@example.com',
  gender: 'male',
  imageBase64: 'data:image/png;base64,abc123',
  imageName: 'avatar.png',
  country: 'Serbia',
};

describe('SubmissionCard', () => {
  it('shows new submission indicator when card is marked as new', () => {
    const { container } = render(<SubmissionCard submission={submissionFixture} isNew />);

    expect(screen.getByText('Just added')).toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute('data-new', 'true');
    expect(container.firstChild).toHaveClass('submission-card-new');
  });
});
