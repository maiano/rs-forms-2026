import { z } from 'zod';
import { isValidEmail } from '@/shared/lib/validation/email';
import { validateImageFile } from '@/shared/lib/validation/image-file';
import type { ProfileFormData } from './profile-form.types';

const genderSchema = z.enum(['male', 'female', 'other']);

function isFirstLetterUppercase(value: string) {
  const firstCharacter = value.trimStart().charAt(0);

  if (!firstCharacter) {
    return false;
  }

  return firstCharacter.toUpperCase() === firstCharacter && firstCharacter.toLowerCase() !== firstCharacter;
}

function isFile(value: unknown): value is File {
  return value instanceof File;
}

export function createProfileSchema(countries: string[]) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, 'Name is required')
        .refine(isFirstLetterUppercase, {
          message: 'Name must start with an uppercase letter',
        }),
      age: z
        .union([z.string(), z.number()])
        .transform((value) => (typeof value === 'string' ? value.trim() : value))
        .refine((value) => value !== '', {
          message: 'Age must be a number',
        })
        .transform((value) => (typeof value === 'number' ? value : Number(value)))
        .refine((value) => Number.isFinite(value), {
          message: 'Age must be a number',
        })
        .refine((value) => value >= 0, {
          message: 'Age cannot be negative',
        }),
      email: z
        .string()
        .trim()
        .min(1, 'Email is required')
        .refine(isValidEmail, {
          message: 'Enter a valid email',
        }),
      gender: genderSchema,
      termsAccepted: z.literal(true, {
        error: 'You must accept the terms and conditions',
      }),
      imageFile: z.custom<File>(isFile, {
        message: 'Image is required',
      }).superRefine((file, ctx) => {
        const validationMessage = validateImageFile(file);

        if (validationMessage) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: validationMessage,
          });
        }
      }),
      password: z.string().min(1, 'Password is required'),
      confirmPassword: z.string().min(1, 'Confirm your password'),
      country: z
        .string()
        .trim()
        .min(1, 'Country is required')
        .refine((value) => countries.includes(value), {
          message: 'Choose a country from the list',
        }),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['confirmPassword'],
          message: 'Passwords must match',
        });
      }
    }) satisfies z.ZodType<ProfileFormData>;
}
