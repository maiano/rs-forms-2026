import { useMemo, useState } from 'react';
import { useSubmissionStore } from '@/entities/submission/model/submission.store';
import { fileToBase64 } from '@/shared/lib/file/file-to-base64';
import {
  getPasswordStrength,
  type PasswordStrength,
} from '@/shared/lib/validation/password-strength';
import { Button, FieldError, Input, Label } from '@/shared/ui';
import { PROFILE_FORM_FIELD_NAMES } from '../model/profile-form.constants';
import { mapProfileDataToSubmissionInput } from '../model/profile-form.mapper';
import { createProfileSchema } from '../model/profile-form.schema';
import { readUncontrolledProfileForm } from '../model/read-uncontrolled-profile-form';
import { CountryDatalist } from './country-datalist';
import { PasswordStrengthIndicator } from './password-strength-indicator';

interface UncontrolledProfileFormProps {
  onSuccess: () => void;
}

type UncontrolledFormErrors = Partial<Record<keyof typeof PROFILE_FORM_FIELD_NAMES, string>>;

const EMPTY_PASSWORD_STRENGTH: PasswordStrength = {
  hasNumber: false,
  hasUppercase: false,
  hasLowercase: false,
  hasSpecial: false,
  passedChecksCount: 0,
};

function getFirstErrorMessage(messages: string[] | undefined) {
  return messages?.[0];
}

export function UncontrolledProfileForm({ onSuccess }: UncontrolledProfileFormProps) {
  const countries = useSubmissionStore((state) => state.countries);
  const addSubmission = useSubmissionStore((state) => state.addSubmission);
  const schema = useMemo(() => createProfileSchema(countries), [countries]);

  const [errors, setErrors] = useState<UncontrolledFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordStrength, setPasswordStrength] =
    useState<PasswordStrength>(EMPTY_PASSWORD_STRENGTH);

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordStrength(getPasswordStrength(event.target.value));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const input = readUncontrolledProfileForm(form);
    const result = schema.safeParse(input);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        name: getFirstErrorMessage(fieldErrors.name),
        age: getFirstErrorMessage(fieldErrors.age),
        email: getFirstErrorMessage(fieldErrors.email),
        gender: getFirstErrorMessage(fieldErrors.gender),
        termsAccepted: getFirstErrorMessage(fieldErrors.termsAccepted),
        imageFile: getFirstErrorMessage(fieldErrors.imageFile),
        password: getFirstErrorMessage(fieldErrors.password),
        confirmPassword: getFirstErrorMessage(fieldErrors.confirmPassword),
        country: getFirstErrorMessage(fieldErrors.country),
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const imageBase64 = await fileToBase64(result.data.imageFile);

      addSubmission(
        mapProfileDataToSubmissionInput(result.data, {
          source: 'uncontrolled',
          imageBase64,
        })
      );

      form.reset();
      setPasswordStrength(EMPTY_PASSWORD_STRENGTH);
      onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="grid gap-2" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.name}>Name</Label>
          <Input id={PROFILE_FORM_FIELD_NAMES.name} name={PROFILE_FORM_FIELD_NAMES.name} />
          <FieldError message={errors.name} />
        </div>

        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.age}>Age</Label>
          <Input
            id={PROFILE_FORM_FIELD_NAMES.age}
            name={PROFILE_FORM_FIELD_NAMES.age}
            type="number"
            min="0"
          />
          <FieldError message={errors.age} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.email}>Email</Label>
          <Input
            id={PROFILE_FORM_FIELD_NAMES.email}
            name={PROFILE_FORM_FIELD_NAMES.email}
            type="email"
          />
          <FieldError message={errors.email} />
        </div>

        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.country}>Country</Label>
          <CountryDatalist
            id={PROFILE_FORM_FIELD_NAMES.country}
            name={PROFILE_FORM_FIELD_NAMES.country}
            countries={countries}
          />
          <FieldError message={errors.country} />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor={PROFILE_FORM_FIELD_NAMES.gender}>Gender</Label>
        <select
          id={PROFILE_FORM_FIELD_NAMES.gender}
          name={PROFILE_FORM_FIELD_NAMES.gender}
          defaultValue="male"
          className="flex h-9 w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm outline-none transition focus:ring-1 focus:ring-ring/50"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <FieldError message={errors.gender} />
      </div>

      <div className="space-y-1">
        <Label htmlFor={PROFILE_FORM_FIELD_NAMES.imageFile}>Profile image</Label>
        <Input
          id={PROFILE_FORM_FIELD_NAMES.imageFile}
          name={PROFILE_FORM_FIELD_NAMES.imageFile}
          type="file"
          accept="image/png,image/jpeg"
        />
        <FieldError message={errors.imageFile} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start">
        <div className="grid gap-3">
          <div className="space-y-1">
            <Label htmlFor={PROFILE_FORM_FIELD_NAMES.password}>Password</Label>
            <Input
              id={PROFILE_FORM_FIELD_NAMES.password}
              name={PROFILE_FORM_FIELD_NAMES.password}
              type="password"
              onChange={handlePasswordChange}
            />
            <FieldError message={errors.password} />
          </div>

          <div className="space-y-1">
            <Label htmlFor={PROFILE_FORM_FIELD_NAMES.confirmPassword}>Confirm password</Label>
            <Input
              id={PROFILE_FORM_FIELD_NAMES.confirmPassword}
              name={PROFILE_FORM_FIELD_NAMES.confirmPassword}
              type="password"
            />
            <FieldError message={errors.confirmPassword} />
          </div>
        </div>

        <PasswordStrengthIndicator strength={passwordStrength} />
      </div>

      <div className="space-y-1">
        <div className="rounded-2xl border border-border bg-secondary px-3.5 py-2.5">
          <input
            id={PROFILE_FORM_FIELD_NAMES.termsAccepted}
            name={PROFILE_FORM_FIELD_NAMES.termsAccepted}
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-border accent-primary"
          />
          <Label
            htmlFor={PROFILE_FORM_FIELD_NAMES.termsAccepted}
            className="ml-2.5 inline text-sm text-secondary-foreground"
          >
            I accept the Terms and Conditions.
          </Label>
        </div>
        <FieldError message={errors.termsAccepted} />
      </div>

      <div className="flex justify-end gap-2 pt-0.5">
        <Button type="submit" size="sm" loading={isSubmitting}>
          Submit uncontrolled form
        </Button>
      </div>
    </form>
  );
}
