# React Forms

This project is the RS School task **React Forms** implemented with two form approaches on one page:

- `Uncontrolled form`
- `React Hook Form`

Both forms open inside the same reusable modal component built with **React Portal**. Every successful submission is saved in **Zustand** and then shown on the main page as a card.

## Stack

- React 19
- TypeScript
- Vite
- React Hook Form
- Zod
- Zustand
- Vitest
- React Testing Library

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run test
npm run test:coverage
```

## How To Check The Task

The easiest way to review the project is to go through the points below in order. Each section maps directly to the task requirements.

### 1. Main page

After the app starts, you will see:

- `Open Uncontrolled Form`
- `Open React Hook Form`
- `Submitted profiles`, where all successful submissions appear

### 2. Modal / React Portal / Accessibility

Open either form and check the following:

1. Modal appears above the page content.
2. Focus moves into the modal automatically.
3. `Tab` and `Shift+Tab` keep focus inside the modal.
4. `ESC` closes the modal.
5. Click on the dark overlay closes the modal.
6. The `Close` button closes the modal too.
7. The same modal shell is reused for both form implementations.

Code reference:

- `src/shared/ui/modal/modal.tsx`
- `src/pages/home/ui/home-page.tsx`

### 3. Fields implemented in both forms

Both forms include the same field set:

- Name
- Age
- Email
- Country autocomplete via `datalist`
- Gender select
- Profile image upload
- Password
- Confirm password
- Terms and Conditions checkbox

All labels are linked to their inputs with `htmlFor`.

### 4. State management

Both forms write successful submissions to **Zustand**.

What is worth checking here:

1. Submit the uncontrolled form successfully.
2. Submit the RHF form successfully.
3. Both submissions appear on the main page.
4. Previous submissions are not replaced, history is preserved.
5. The newest card is highlighted with `Just added`.

Code reference:

- `src/entities/submission/model/submission.store.ts`
- `src/widgets/submissions-list/ui/submissions-list.tsx`
- `src/widgets/submissions-list/ui/submission-card.tsx`

### 5. Valid submission example

If you want a quick happy-path check, these values will work:

- Name: `John`
- Age: `25`
- Email: `john@example.com`
- Country: `Serbia` or `Canada`
- Gender: any option
- Password: `Abc1!`
- Confirm password: `Abc1!`
- Terms: checked
- Image: any valid `png`, `jpg`, or `jpeg` file up to `2 MB`

After submit, the expected flow is:

1. Submit succeeds.
2. Modal closes.
3. Form resets.
4. A new card appears in `Submitted profiles`.
5. The card shows image preview, source, email, age, gender, country, and image file name.

### 6. Validation scenarios

Validation for both forms is built with **Zod**.

Things to try here:

- Name must start with an uppercase letter
- Age must be a number
- Age cannot be negative
- Email must be valid
- Passwords must match
- Country must exist in the predefined countries list
- Image must be `png` or `jpeg`
- Image size must be `2 MB` or smaller
- Terms must be accepted

The key behavioral difference between the two implementations:

- `Uncontrolled form` validates **only on submit**
- `React Hook Form` validates **live** and its submit button stays disabled while the form is invalid

Quick negative cases:

- Name: `john`
- Age: `-1`
- Email: `john@com`
- Country: `Mars`
- Confirm password different from password
- File with wrong extension or file larger than `2 MB`
- Terms unchecked

Code reference:

- `src/features/profile-form/model/profile-form.schema.ts`
- `src/shared/lib/validation/email.ts`
- `src/shared/lib/validation/image-file.ts`
- `src/shared/lib/validation/password-strength.ts`

### 7. Password strength indicator

Both forms show a password strength panel next to the password fields.

Checks displayed:

- at least 1 number
- at least 1 uppercase letter
- at least 1 lowercase letter
- at least 1 special character

### 8. Country autocomplete

Country selection is implemented through an input with suggestions coming from the store.

Predefined countries are stored in Zustand, including:

- Australia
- Brazil
- Canada
- France
- Germany
- Japan
- Serbia
- United Kingdom
- United States

### 9. Tests

Run:

```bash
npm run test
npm run test:coverage
```

The tests cover:

- form rendering
- validation
- form submission
- modal behavior and portal rendering
- Zustand store
- utility functions

Relevant test files:

- `src/features/profile-form/ui/*.test.tsx`
- `src/shared/ui/modal/modal.test.tsx`
- `src/entities/submission/model/submission.store.test.ts`
- `src/shared/lib/**/*.test.ts`

## Project Notes For Reviewer

- No component library is used.
- The project is fully written in `TypeScript`.
- Store choice: `Zustand`.
- Validation choice: `Zod`.
- Image files are converted to base64 before saving submission data.
- New submissions are visually highlighted on the main page.
