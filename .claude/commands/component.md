---
description: Create a UI component using TDD(test-driven development)
allowed-tools: Rad, write,Edit,Glob,Bash(nmp test:*),Bash(npx vitest:*)
ARGUMENT-HINT:"[BRIEF COMPONENTS DESCRIPTION]"
---

## User Inpout

the user provided information about the component to make: **$ARGUMENTS**

## Do This First:

From the component information above, determine a PascalCase component name (e.g., "a card showing user stats" → UserStatsCard).

## Write Tests First

Create `tests/components/[ComponentName].test.tsx` with 2-3 simple tests:

Test that the component renders
Test key elements are present (roles, text)

PATTERN:
```tsx
import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import ComponentName from "@/components/ComponentName"

describe("ComponentName", () => {
  it("renders successfully", () => {
    render(<ComponentName />)
    // assertions
  })
})

```

## Run Tests (expect failure)
```bash
npm test tests/components/[ComponentName].test.tsx

```
## Create Component

`components/[ComponentName]/[ComponentName].tsx`
`components/[ComponentName]/[ComponentName].module.css`
`components/[ComponentName]/index.ts → export { default } from './[ComponentName]'`

Conventions: no semicolons, CSS Modules, theme colors from globals.css when needed.

## Run Tests (expect pass)
```bash
npm test tests/components/[ComponentName].test.tsx

```
Iterate on component development until all tests pass.

## Add to Preview Page

Update `app/(public)/preview/page.tsx` with a labeled section showing the component.

## Rules

Keep tests minimal
Only proceed when current step passes