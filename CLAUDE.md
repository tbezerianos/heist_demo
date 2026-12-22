# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Pocket Heist ("Big heists. Bigger brags.") is the starter project for the Claude Code Masterclass: a Next.js App Router app (React 19, TypeScript, Tailwind 4, Vitest) that is still mostly a UI skeleton. There is no data layer, API or real authentication.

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

- `app/(public)/` holds logged-out pages (splash, login, signup). Its layout wraps them in `<main className="public">`, which `globals.css` uses to scope public-only styles. `.public h1` outranks single-class size utilities such as `.form-title`.
- `app/(dashboard)/` holds the heist pages. Its layout adds the `Navbar`. The pages are placeholders.

The splash page at `/` is intended only to redirect (logged-in users to `/heists`, others to `/login`). This is not implemented.

`/login` and `/signup` share one client component, `AuthForm`, switched by its `mode` prop. Submitting only logs the email and password to the console; remove that logging when adding real authentication.

`app/(public)/preview/` is a scratch page where new UI components are shown.

## Conventions

- Each component lives in `components/<Name>/` with `<Name>.tsx`, `<Name>.module.css` and an `index.ts` re-exporting the default, imported as `@/components/<Name>`.
- Tests live in `tests/`, mirroring the source tree.
- App and component code uses no semicolons.
- Theme colours and fonts are in the `@theme` block of `app/globals.css` (there is no `tailwind.config`). Use those tokens (`bg-light`, `text-body`, `text-primary`) instead of raw values.
- A CSS Module that uses `@apply` must start with `@reference "../../app/globals.css";`.
- Shared classes (`page-content`, `center-content`, `form-title`, `btn`) are defined in `app/globals.css`.
- Icons come from `lucide-react`.

## Workflow

- Feature specs go in `_specs/`, implementation plans in `plans/`.
- New components are built test-first and added to the preview page (see `.claude/commands/component.md`).

## Git workflow

- `main` is the base branch. The remote is `origin` (https://github.com/tbezerianos/heist_demo.git).
- Build each feature on its own `claude/feature/<slug>` branch created from the base, starting from a clean working tree.
- Before committing, run `npx vitest run`, `npm run lint` and `npm run build`.
- Commit only when asked. Keep unrelated changes in separate commits.
- Commit messages use `<emoji> <type>: <description>` in the present tense, with a body explaining why. The allowed types are listed in `.claude/commands/commit-message.md`.
- Merge a finished feature by switching to the base branch and running `git merge claude/feature/<slug>`.

## Checking documentation

- **Important:** When implementing any lib/framework-specific features, ALWAYS check the appropriate lib/framework documentation using the Context7 MCP server before writing any code.
