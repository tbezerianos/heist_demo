# Plan: Authentication forms

## Context
`/login` and `/signup` show only a heading. `_specs/authentication-forms.md` asks for email and password forms with a show/hide password icon, console logging on submit and a one-click switch between the two. There is no real authentication yet. Work happens on the current branch, `claude/feature/authentication-forms`.

## Approach
One shared client component, `AuthForm`, with a `mode: "login" | "signup"` prop, so both forms stay consistent. Pages remain server components and keep their own `<h1>`.

The spec's assumptions apply: no password rules, no confirm-password field, and the email does not carry over when switching.

### 1. Tests first: `tests/components/AuthForm.test.tsx`
Use `@testing-library/user-event` (already installed), following `tests/components/Navbar.test.tsx`.
- Each mode renders Email, Password, its submit button ("Log in" / "Sign up") and a link to the other page.
- The show/hide button toggles the input type and keeps the typed value.
- A valid submit calls `console.log` (spied) once with the mode, email and password.
- An empty submit logs nothing.

Run it and confirm it fails before writing the component.

### 2. `components/AuthForm/`
`AuthForm.tsx`, `AuthForm.module.css`, `index.ts`, as in `components/Avatar/`.
- `"use client"`; the only state is whether the password is visible.
- Native validation (`type="email"`, `required`), so no validation code.
- `onSubmit`: `preventDefault()`, read the values with `FormData`, log `{ mode, email, password }`.
- `useId` for input ids, so two forms on the preview page don't collide.
- Toggle: `type="button"`, `Eye` / `EyeOff` from `lucide-react`, `aria-label` "Show password" / "Hide password".
- `autoComplete`: `email`, plus `current-password` (login) or `new-password` (signup).
- Submit button reuses the global `.btn` class (`app/globals.css`).
- Switch link uses `next/link`: "Don't have an account? Sign up" / "Already have an account? Log in".
- CSS Module starts with `@reference "../../app/globals.css";`, uses theme tokens, and limits the form to a narrow centred width.

### 3. Pages
- `app/(public)/login/page.tsx`: add `<AuthForm mode="login" />`; rename the function from `SignupPage` to `LoginPage`.
- `app/(public)/signup/page.tsx`: add `<AuthForm mode="signup" />`; change `h2` to `h1`. The title gets larger, matching login (`.public h1`).
- `app/(public)/preview/page.tsx`: add a labelled `AuthForm` section with both modes.

## Verification
- `npx vitest run`: all tests pass.
- `npm run lint`: no new errors (one already exists in `app/(dashboard)/heists/page.tsx`, left alone).
- `npm run build` succeeds.
- `npm run dev`, then on `/login` and `/signup`: submit empty, invalid and valid input (including with Enter), check the console and that the page doesn't reload, toggle the password, and switch forms to confirm the fields reset. If I have no browser tool, I'll say so and leave these checks to you.
