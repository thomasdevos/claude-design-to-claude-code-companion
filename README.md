# From Claude Design to Claude Code: companion code

This is the companion code for the book From Claude Design to Claude Code: https://leanpub.com/claude-design-to-claude-code

## How to run

Use Node 22 and npm.

```
npm ci
npm test
npm run build
npm run dev
```

Independent guide. Not affiliated with Anthropic.

# Ashworth Desk

Ashworth Desk is a fictional 20-person internal helpdesk. Chapter 1 opens this working copy and checks the baseline. Chapter 3 uses it as the destination for the design. Chapter 4 works through the two screen implementations for Service status and Inbox. Chapters 5 and 6 add and review ticket detail and canned replies. Chapter 7 adds the response target. Chapter 8 uses CheckboxField in Settings.

Use Node 22 and npm. From this directory run `npm ci`, `npm test` and `npm run build`. Run `npm run dev` to open the app at the local address printed by Vite. The navigation links open Service status, Inbox and Settings. Follow an inbox subject to its ticket, or open `#ticket/AD-104` directly. Reply text stays in the mounted ticket draft. The example uses in-memory fixtures and has no authentication.

The sample data lives in `src/data/desk.ts`. The status and inbox screens also accept replacement data and a failure flag for tests. Shared components live in `src/design-system/index.tsx` and their tokens in `src/design-system/tokens.css`. The screen files and tests are the worked answers. Readers implementing their own version can compare it with those files after each review.
