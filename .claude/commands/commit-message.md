---
description: Create a commit messages by analizing git diffs
allowed-tools: Bash(git status:*), Bash(git diff --staged),Bash(git commit:*)
---

## context

- Current git status: !`git status`
- Current git diff: !`git diff --staged`

## your task:

Analyze above staged git changes and create a commit message. Use present tense and explaion "why" something has changed, not just "what" has changed.


## Commits types with emojis
Only use the dollowing emojis

✨ feat: - New feature
🐛 fix: - Bug fix
🔨 refactor: - Refactoring code
📝 docs: - Documentation
🎨 style: - Styling/formatting
✅ test: - Tests
⚡ perf: - Performance


## Format
use the following format for making the commit messages

```
<emoji> <type>: <concise_description>
<optional_body_explaining_why>
```

## Output:
vShow summary of changes currently staged
Propose commit message with appropriate emoji
Ask for confirmation before committing

DO NOT auto-commit - wait for user approval, and only commit if the user says so.
