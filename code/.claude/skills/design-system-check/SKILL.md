---
name: design-system-check
description: Check an Ashworth Desk screen against its design system.
---

1. Open the screen and the reference at the same width and state.
2. Trace the changed element to its component or native control.
   Check its data. On AD-104 the owner and the service state
   come from different records.
3. Follow the applied style in src/app.css to its token in
   src/design-system/tokens.css. Check both colours of a warning.
4. Run npm test -- src/design-system/tokens.test.ts from code/.
5. Record the route, fixture, component, token and test result
   in the pull request. Flag any missing value for the owner.
