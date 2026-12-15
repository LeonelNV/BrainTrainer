# Brain Trainer

[![CI](https://github.com/LeonelNV/BrainTrainer/actions/workflows/ci.yml/badge.svg)](https://github.com/LeonelNV/BrainTrainer/actions/workflows/ci.yml)

A progressive web app to keep your brain and your coding skills sharp in short daily sessions.
Everything runs in the browser, with no backend.

> 🚧 Work in progress. The project is built in phases; see the [project plan](docs/PLAN.md) (in Spanish).

## Features (planned)

- **Mental arithmetic:** timed challenges with an on-screen number pad.
- **Coding exercises:** Python (Pyodide), SQL (sql.js / SQLite) and TypeScript, all executed in Web Workers with timeouts.
- **Code reading:** "what does this print?", "find the bug" and Big-O questions.
- **Memory and logic games:** n-back and digit sequences.
- **Daily session:** about 10 minutes mixing categories, with a streak.
- **Adaptive difficulty:** Elo ratings and spaced repetition.
- **Your data:** every attempt is stored locally (IndexedDB) and can be exported to CSV/JSON for analysis.
- **Bilingual interface:** Spanish and English.

## Tech stack

| Area           | Technology                                                  |
| -------------- | ----------------------------------------------------------- |
| Build / UI     | Vite, React, TypeScript (strict)                            |
| Routing        | React Router                                                |
| Styling        | Tailwind CSS v4                                             |
| Tests          | Vitest, Testing Library                                     |
| Code quality   | ESLint (type-checked + jsx-a11y rules), Prettier            |
| CI             | GitHub Actions                                              |
| Coming later   | Zustand, Dexie, CodeMirror 6, Pyodide, sql.js, esbuild-wasm |
| PWA and deploy | vite-plugin-pwa, AWS S3 + CloudFront                        |

## Getting started

Requires Node.js 24 or newer (the repo pins Node 26 in `.nvmrc`).

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

### Scripts

| Command                | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the dev server                         |
| `npm run build`        | Type-check and build for production (`dist`) |
| `npm run preview`      | Serve the production build locally           |
| `npm run typecheck`    | Run the TypeScript compiler without emitting |
| `npm run lint`         | Lint with ESLint                             |
| `npm run format`       | Format every file with Prettier              |
| `npm run format:check` | Check formatting (used in CI)                |
| `npm test`             | Run unit tests once                          |
| `npm run test:watch`   | Run unit tests in watch mode                 |

## Project structure

```text
content/            Exercise content as JSON (python, sql, typescript, reading)
docs/               Project plan and documentation
src/
  app/              App shell: routes, layout, navigation
  components/       Shared UI components
  features/<name>/  One folder per module (home, arithmetic, sql, history, ...)
  lib/              Framework-agnostic utilities (i18n, ...)
  workers/          Web Workers that run user code
  test/             Test setup and helpers
```

### Internationalization

The UI is available in Spanish and English. Messages live in `src/lib/i18n/messages/`;
`es.ts` defines the keys and the type checker makes sure every other locale provides the same keys.
The initial language comes from a saved preference, then the browser language, then Spanish.

## License

[MIT](LICENSE)
