# Ashworth Desk

Use src/design-system/tokens.css as the only source of colour,
spacing, radius and font values. Reuse the rules in src/app.css.
Keep state colours in pairs, such as --warning-bg and --warning-ink.
Use --space-1 to --space-4 for spacing and --radius for corners.
Use --body-font and --heading-font for the two font families.

Check the exports in src/design-system/index.tsx before writing
new markup. Use Badge for the owner and StatusPill for service
health. Use Button for reply actions and Card for the request
and its related service.

If the reference needs a value outside the token set, flag the gap
in the pull request description. Give the screen, state and role
of the missing value. Leave the token set alone for that change.
