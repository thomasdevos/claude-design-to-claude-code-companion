# From Claude Design to Claude Code: companion code

This repository holds the example code for the book *From Claude Design to Claude Code* by Thomas De Vos. The book follows Ashworth Desk, a fictional internal helpdesk, from a Claude Design handoff to reviewed React pull requests. Every chapter that asks you to open, run or change code points to the `code/` folder in this repository.

The book is on sale as a Kindle eBook (https://www.amazon.com/dp/B0GZ81VKLK) and on Leanpub (https://leanpub.com/claude-design-to-claude-code).

## What is here

- `code/`: the Ashworth Desk example app (React 19, TypeScript, Vite, Vitest). Its own README is `code/README.md`.
- `code/src/design-system/`: the shared components and the design tokens the chapters build with.
- `code/src/screens/`: the worked screens and their tests (Service status, Inbox, ticket detail, Settings).
- `code/handoff/`: the place to keep handoff material you receive in Chapter 3.
- `code/CLAUDE.md` and `code/.claude/skills/`: the design system rules from Chapter 5, written for Claude Code.

## Run it

Use Node 22 and npm. From `code/`:

```
npm ci
npm test
npm run build
npm run dev
```

`npm run dev` prints a local address. Open it to see Service status, Inbox and Settings. The data is in-memory sample data. There is no sign-in and nothing is sent anywhere.

## Licence

See `LICENSE-DECISION.md`. Until a licence file is added, the code is visible here but no licence to reuse it has been granted.

## Disclaimer

This is an independent, unofficial companion to an independent, unofficial guide. Anthropic has no affiliation with the book or this code and has neither sponsored nor endorsed them. Claude is Anthropic's name for its products.
