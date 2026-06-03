import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from '@/pages/home/ui/home-page';
import { render, screen, userEvent, waitFor } from '@/test/test-utils';
import { useSubmissionStore } from '@/entities/submission/model/submission.store';

vi.mock('@/shared/lib/file/file-to-base64', () => ({
  fileToBase64: vi.fn().mockResolvedValue('data:image/png;base64,rhf-uploaded-image'),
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

describe('HookProfileForm', () => {
  beforeEach(() => {
    useSubmissionStore.setState({
      countries: [...DEFAULT_COUNTRIES],
      submissions: [],
      latestSubmissionId: null,
      addSubmission: useSubmissionStore.getState().addSubmission,
    });
  });

  it('keeps submit disabled until the form is valid', async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Open React Hook Form' }));

    const submitButton = screen.getByRole('button', { name: 'Submit RHF form' });
    expect(submitButton).toBeDisabled();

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

    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });
  });

  it('shows mismatch validation live and stores valid submission', async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole('button', { name: 'Open React Hook Form' }));

    const submitButton = screen.getByRole('button', { name: 'Submit RHF form' });

    await user.type(screen.getByLabelText('Name'), 'Leia');
    await user.type(screen.getByLabelText('Age'), '19');
    await user.type(screen.getByLabelText('Email'), 'leia@example.com');
    await user.type(screen.getByLabelText('Country'), 'Serbia');
    await user.upload(
      screen.getByLabelText('Profile image'),
      new File(['avatar'], 'avatar.png', { type: 'image/png' })
    );
    await user.type(screen.getByLabelText('Password'), 'Password1!');
    await user.type(screen.getByLabelText('Confirm password'), 'Mismatch1!');
    await user.click(screen.getByLabelText(/I accept the Terms and Conditions/i));

    expect(await screen.findByText('Passwords must match')).toBeInTheDocument();
    expect(submitButton).toBeDisabled();

    await user.clear(screen.getByLabelText('Confirm password'));
    await user.type(screen.getByLabelText('Confirm password'), 'Password1!');

    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });

    await user.click(submitButton);

    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: 'React Hook Form profile form' })
      ).not.toBeInTheDocument();
    });

    expect(screen.getByText('Leia')).toBeInTheDocument();
    expect(screen.getByText('leia@example.com')).toBeInTheDocument();
    expect(screen.getByText('react-hook-form')).toBeInTheDocument();
    expect(useSubmissionStore.getState().submissions).toHaveLength(1);
  });
});
