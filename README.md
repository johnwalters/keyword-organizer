# Keyword Organizer

Install dependencies reproducibly with `npm ci`. The build uses Angular 22; use
Node.js 22.22.3+, 24.15+, or 26+ (see the supported ranges in `package.json`).

- `npm start`: serve the app at http://localhost:4200/.
- `npm run build`: build production files in `dist/`.
- `npm test -- --watch=false`: run the unit and route smoke tests using Vitest.

The legacy Angular CLI, Karma, and Protractor toolchain was replaced to remove
their vulnerable dependency chains. Projects still use the browser's existing
`keywords` localStorage entry.
Bootstrap CSS is bundled locally; jQuery and Bootstrap JavaScript are not used.
