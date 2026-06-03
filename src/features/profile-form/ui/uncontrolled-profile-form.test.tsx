import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from '@/pages/home/ui/home-page';
import { render, screen, userEvent, waitFor } from '@/test/test-utils';
import { useSubmissionStore } from '@/entities/submission/model/submission.store';

vi.mock('@/shared/lib/file/file-to-base64', () => ({
  fileToBase64: vi.fn().mockResolvedValue('data:image/png;base64,uploaded-image'),
}));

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
];

describe('UncontrolledProfileForm', () => {
  beforeEach(() => {
    useSubmissionStore.setState({
      countries: [...DEFAULT_COUNTRIES],
      submissions: [],
      latestSubmissionId: null,
      addSubmission: useSubmissionStore.getState().addSubmission,
    });
  });

  it('shows validation errors on submit only', async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Open Uncontrolled Form' }));

    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Submit uncontrolled form' }));

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Age must be a number')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Image is required')).toBeInTheDocument();
    expect(screen.getByText('Country is required')).toBeInTheDocument();
  });

  it('submits valid uncontrolled form data and closes modal', async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Open Uncontrolled Form' }));

    await user.type(screen.getByLabelText('Name'), 'Luke');
    await user.type(screen.getByLabelText('Age'), '23');
    await user.type(screen.getByLabelText('Email'), 'luke@example.com');
    await user.type(screen.getByLabelText('Country'), 'Serbia');
    await user.upload(
      screen.getByLabelText('Profile image'),
      new File(['avatar'], 'avatar.png', { type: 'image/png' })
    );
    await user.type(screen.getByLabelText('Password'), 'Password1!');
    await user.type(screen.getByLabelText('Confirm password'), 'Password1!');
    await user.click(screen.getByLabelText(/I accept the Terms and Conditions/i));

    await user.click(screen.getByRole('button', { name: 'Submit uncontrolled form' }));

    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: 'Uncontrolled profile form' })
      ).not.toBeInTheDocument();
    });

    expect(screen.getByText('Luke')).toBeInTheDocument();
    expect(screen.getByText('luke@example.com')).toBeInTheDocument();
    expect(screen.getByText('Serbia')).toBeInTheDocument();
    expect(screen.getByText('avatar.png')).toBeInTheDocument();
    expect(screen.getByText('uncontrolled')).toBeInTheDocument();
    expect(useSubmissionStore.getState().submissions).toHaveLength(1);
  });
});
