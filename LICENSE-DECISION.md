# Licence: DECISION NEEDED (Thomas De Vos)

DRAFT. This file is a placeholder for a decision, not a licence. Do not make the repository public until one option below is chosen, the matching `LICENSE` file is added and this file is removed.

Without a `LICENSE` file, readers can view and run the code on GitHub but have no written permission to copy it into their own projects.

## Options

1. MIT. Short and permissive. Readers may reuse the example code in any project, including commercial ones, if they keep the copyright notice. The usual choice for book example code. `LICENSE` would start: "MIT License. Copyright (c) 2026 Thomas De Vos."
2. Apache License 2.0. Permissive like MIT, with an explicit patent grant and a longer text. More common in company codebases.
3. No open licence (all rights reserved). Keep the code visible for readers of the book only. Add a short `LICENSE` saying "Copyright (c) 2026 Thomas De Vos. All rights reserved. You may view and run this code to follow the book." Readers may not copy it into their own work without permission.

The book text, cover and figures are not in this repository and are not covered by any of these options.

## Notes

- `code/package.json` sets `"private": true`, which only stops an accidental `npm publish`. It is not a licence.
- The npm dependencies keep their own licences (React, Vite and Vitest are MIT).
