# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Pocket Heist ("Tiny missions. Big office mischief.") is the starter project for the Claude Code Masterclass. It is a Next.js App Router app that is still mostly a UI skeleton, with no authentication, data layer or API yet.

## Commands

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build
npm run lint
npm test                     # Vitest in watch mode
npx vitest run               # run all tests once
npx vitest run tests/components/Navbar.test.tsx -t "Create Heist"   # one file / one test
```

## Architecture

Routes are split into two route groups, each with its own layout under the root layout:

- `app/(public)/` is for logged-out pages (splash, login, signup). Its layout wraps them in `<main className="public">`, which `globals.css` uses to scope public-only styles.
- `app/(dashboard)/` is for the heist pages. Its layout adds the `Navbar`.

The splash page at `/` is intended only to redirect: logged-in users to `/heists`, others to `/login`. This is not implemented yet.

`app/(public)/preview/` is a scratch page for trying out newly created UI components.

## Conventions

- Each component lives in `components/<Name>/` with `<Name>.tsx`, `<Name>.module.css` and an `index.ts` that re-exports the default, so it is imported as `@/components/<Name>`.
- Tests live in `tests/`, mirroring the source tree (not next to the component).
- Tailwind 4 is configured in CSS: theme colours and fonts are in the `@theme` block of `app/globals.css`, and there is no `tailwind.config`. Use those tokens (`bg-light`, `text-body`, `text-primary`) instead of raw colour values.
- A CSS Module that uses `@apply` must start with `@reference "../../app/globals.css";`, or the theme utilities won't resolve.
- Shared page classes (`page-content`, `center-content`, `form-title`) are defined in `app/globals.css`.
