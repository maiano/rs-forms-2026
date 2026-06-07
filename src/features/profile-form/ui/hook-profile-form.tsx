import { Controller, type FieldErrors, type Resolver, useForm } from 'react-hook-form';
import { useEffect, useMemo } from 'react';
import { useSubmissionStore } from '@/entities/submission/model/submission.store';
import { fileToBase64 } from '@/shared/lib/file/file-to-base64';
import { getPasswordStrength } from '@/shared/lib/validation/password-strength';
import { Button, FieldError, Input, Label } from '@/shared/ui';
import { PROFILE_FORM_FIELD_NAMES } from '../model/profile-form.constants';
import { mapProfileDataToSubmissionInput } from '../model/profile-form.mapper';
import { createProfileSchema } from '../model/profile-form.schema';
import type { ProfileFormInput } from '../model/profile-form.types';
import { CountryDatalist } from './country-datalist';
import { PasswordStrengthIndicator } from './password-strength-indicator';

interface HookProfileFormProps {
  onSuccess: () => void;
}

const DEFAULT_VALUES: ProfileFormInput = {
  name: '',
  age: '',
  email: '',
  gender: 'male',
  termsAccepted: false,
  imageFile: undefined,
  password: '',
  confirmPassword: '',
  country: '',
};

function getFieldError(message: string | undefined) {
  return message ? { type: 'zod', message } : undefined;
}

export function HookProfileForm({ onSuccess }: HookProfileFormProps) {
  const countries = useSubmissionStore((state) => state.countries);
  const addSubmission = useSubmissionStore((state) => state.addSubmission);
  const schema = useMemo(() => createProfileSchema(countries), [countries]);
  const resolver = useMemo<Resolver<ProfileFormInput>>(
    () => async (values) => {
      const result = schema.safeParse(values);

      if (result.success) {
        return {
          values,
          errors: {},
        };
      }

      const fieldErrors = result.error.flatten().fieldErrors;
      const errors: FieldErrors<ProfileFormInput> = {};

      const nameError = getFieldError(fieldErrors.name?.[0]);
      const ageError = getFieldError(fieldErrors.age?.[0]);
      const emailError = getFieldError(fieldErrors.email?.[0]);
      const genderError = getFieldError(fieldErrors.gender?.[0]);
      const termsAcceptedError = getFieldError(fieldErrors.termsAccepted?.[0]);
      const imageFileError = getFieldError(fieldErrors.imageFile?.[0]);
      const passwordError = getFieldError(fieldErrors.password?.[0]);
      const confirmPasswordError = getFieldError(fieldErrors.confirmPassword?.[0]);
      const countryError = getFieldError(fieldErrors.country?.[0]);

      if (nameError) errors.name = nameError;
      if (ageError) errors.age = ageError;
      if (emailError) errors.email = emailError;
      if (genderError) errors.gender = genderError;
      if (termsAcceptedError) errors.termsAccepted = termsAcceptedError;
      if (imageFileError) errors.imageFile = imageFileError;
      if (passwordError) errors.password = passwordError;
      if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;
      if (countryError) errors.country = countryError;

      return {
        values: {},
        errors,
      };
    },
    [schema]
  );

  const {
    control,
    formState: { dirtyFields, errors, isSubmitting, isValid, touchedFields },
    handleSubmit,
    register,
    reset,
    setValue,
    trigger,
    watch,
  } = useForm<ProfileFormInput>({
    resolver,
    mode: 'onChange',
    defaultValues: DEFAULT_VALUES,
  });
  const countryField = register(PROFILE_FORM_FIELD_NAMES.country);
  const passwordValue = watch(PROFILE_FORM_FIELD_NAMES.password);
  const confirmPasswordValue = watch(PROFILE_FORM_FIELD_NAMES.confirmPassword);
  const passwordStrength = getPasswordStrength(passwordValue);
  const hasConfirmPasswordInteraction =
    touchedFields.confirmPassword || dirtyFields.confirmPassword;
  const passwordMismatchMessage =
    hasConfirmPasswordInteraction &&
    confirmPasswordValue &&
    passwordValue &&
    confirmPasswordValue !== passwordValue
      ? 'Passwords must match'
      : undefined;

  useEffect(() => {
    if (!hasConfirmPasswordInteraction) {
      return;
    }

    void trigger(PROFILE_FORM_FIELD_NAMES.confirmPassword);
  }, [confirmPasswordValue, hasConfirmPasswordInteraction, passwordValue, trigger]);

  const onSubmit = async (values: ProfileFormInput) => {
    const data = schema.parse(values);
    const imageBase64 = await fileToBase64(data.imageFile);

    addSubmission(
      mapProfileDataToSubmissionInput(data, {
        source: 'react-hook-form',
        imageBase64,
      })
    );

    reset(DEFAULT_VALUES);
    onSuccess();
  };

  return (
    <form className="grid gap-2" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.name}>Name</Label>
          <Input id={PROFILE_FORM_FIELD_NAMES.name} {...register(PROFILE_FORM_FIELD_NAMES.name)} />
          <FieldError message={errors.name?.message} />
        </div>

        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.age}>Age</Label>
          <Input
            id={PROFILE_FORM_FIELD_NAMES.age}
            type="number"
            min="0"
            {...register(PROFILE_FORM_FIELD_NAMES.age)}
          />
          <FieldError message={errors.age?.message} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.email}>Email</Label>
          <Input
            id={PROFILE_FORM_FIELD_NAMES.email}
            type="email"
            {...register(PROFILE_FORM_FIELD_NAMES.email)}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div className="space-y-1">
          <Label htmlFor={PROFILE_FORM_FIELD_NAMES.country}>Country</Label>
          <CountryDatalist
            id={PROFILE_FORM_FIELD_NAMES.country}
            name={PROFILE_FORM_FIELD_NAMES.country}
            countries={countries}
            inputRef={countryField.ref}
            onBlur={countryField.onBlur}
            onChange={countryField.onChange}
          />
          <FieldError message={errors.country?.message} />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor={PROFILE_FORM_FIELD_NAMES.gender}>Gender</Label>
        <select
          id={PROFILE_FORM_FIELD_NAMES.gender}
          className="flex h-9 w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm outline-none transition focus:ring-1 focus:ring-ring/50"
          {...register(PROFILE_FORM_FIELD_NAMES.gender)}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <FieldError message={errors.gender?.message} />
      </div>

      <div className="space-y-1">
        <Label htmlFor={PROFILE_FORM_FIELD_NAMES.imageFile}>Profile image</Label>
        <Controller
          name={PROFILE_FORM_FIELD_NAMES.imageFile}
          control={control}
          render={({ field: { ref, name } }) => (
            <Input
              id={PROFILE_FORM_FIELD_NAMES.imageFile}
              name={name}
              ref={ref}
              type="file"
              accept="image/png,image/jpeg"
              onChange={(event) => {
                const file = event.target.files?.[0];

                setValue(PROFILE_FORM_FIELD_NAMES.imageFile, file, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
            />
          )}
        />
        <FieldError message={errors.imageFile?.message} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start">
        <div className="grid gap-3">
          <div className="space-y-1">
            <Label htmlFor={PROFILE_FORM_FIELD_NAMES.password}>Password</Label>
            <Input
              id={PROFILE_FORM_FIELD_NAMES.password}
              type="password"
              {...register(PROFILE_FORM_FIELD_NAMES.password)}
            />
            <FieldError message={errors.password?.message} />
          </div>

          <div className="space-y-1">
            <Label htmlFor={PROFILE_FORM_FIELD_NAMES.confirmPassword}>Confirm password</Label>
            <Input
              id={PROFILE_FORM_FIELD_NAMES.confirmPassword}
              type="password"
              {...register(PROFILE_FORM_FIELD_NAMES.confirmPassword)}
            />
            <FieldError
              message={
                hasConfirmPasswordInteraction
                  ? errors.confirmPassword?.message ?? passwordMismatchMessage
                  : undefined
              }
            />
          </div>
        </div>

        <PasswordStrengthIndicator strength={passwordStrength} />
      </div>

      <div className="space-y-1">
        <div className="rounded-2xl border border-border bg-secondary px-3.5 py-2.5">
          <input
            id={PROFILE_FORM_FIELD_NAMES.termsAccepted}
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-border accent-primary"
            {...register(PROFILE_FORM_FIELD_NAMES.termsAccepted)}
          />
          <Label
            htmlFor={PROFILE_FORM_FIELD_NAMES.termsAccepted}
            className="ml-2.5 inline text-sm text-secondary-foreground"
          >
            I accept the Terms and Conditions.
          </Label>
        </div>
        <FieldError message={errors.termsAccepted?.message} />
      </div>

      <div className="flex justify-end gap-2 pt-0.5">
        <Button type="submit" size="sm" disabled={!isValid} loading={isSubmitting}>
          Submit RHF form
        </Button>
      </div>
    </form>
  );
}
