# Spec for Authentication Forms

branch: claude/feature/authentication-forms

## Summary
- Add a login form to the `/login` page and a signup form to the `/signup` page.
- Both forms collect an email and a password, with an icon to hide or show the password.
- Submitting only logs the entered details to the browser console. There is no real authentication yet.
- Users can easily switch between the two forms.

## Functional Requirements
- Each form has a labelled email field and a labelled password field.
- The password is hidden by default. An icon button next to the field shows it, and hides it again.
- The show/hide button has an accessible label that reflects its current action, and it does not submit the form.
- The submit button reads "Log in" on `/login` and "Sign up" on `/signup`.
- Both fields are required, and the email must be in a valid format before the form submits.
- A valid submission logs the email and password to the console, identifies which form was used, and does not reload or leave the page.
- The login page links to the signup page ("Don't have an account? Sign up"), and the signup page links back ("Already have an account? Log in").
- The two forms look and behave consistently and follow the existing theme.
- Each page keeps a single top-level heading.

## Possible Edge Cases
- Submitting with one or both fields empty.
- An email in an invalid format.
- Pressing Enter in either field submits the form.
- Showing or hiding the password keeps what has been typed.
- Switching forms starts with empty fields and a hidden password.
- Submitting several times in a row logs each submission.
- Very long email or password values do not break the layout.

## Acceptance Criteria
- `/login` and `/signup` each show a form with email, password, show/hide icon and the correct submit button.
- The show/hide icon toggles whether the password is visible.
- A valid submission logs the details to the console, with no page reload.
- An invalid or incomplete submission logs nothing.
- A user can move between login and signup in one click.

## Open Questions
- Should signup enforce password rules, such as a minimum length? Assumed no for now.
- Should signup ask the user to confirm the password? Assumed no, as it was not requested.
- Should the typed email carry over when switching forms? Assumed no.

## Testing Guidelines
Create test file(s) in the `tests/` folder for this feature, with meaningful tests for the following cases, without going too heavy:
- Each form renders its email field, password field and correctly named submit button.
- The show/hide button toggles password visibility.
- A valid submission logs the entered details.
- An incomplete submission logs nothing.
- Each form links to the other.

Note: logging passwords is for this placeholder stage only, and must be removed when real authentication is added.
