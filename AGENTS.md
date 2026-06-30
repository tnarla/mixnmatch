# AGENTS.md

## Project overview

`mixnmatch` is a single-page website (the "Mix N Match" outfit builder) built with
Vite + React 18 + TypeScript. There is no backend; saved looks persist in the
browser's `localStorage`.

Key files:

- `src/App.tsx` — main UI and state (cycle items, shuffle, save/remove looks)
- `src/wardrobe.ts` — wardrobe data + outfit helpers
- `src/App.css`, `src/index.css` — styling

## Common commands

See `README.md` for the full list. In short: `npm run dev`, `npm run build`,
`npm run preview`, `npm run lint`.

## Cursor Cloud specific instructions

- Dependencies are installed by the startup update script (`npm install`); you do
  not need to reinstall them manually.
- Run the dev server with `npm run dev`; it listens on `http://localhost:5173`
  (Vite is configured with `host: true`, so it also binds on the VM's network IP).
- This is a frontend-only app — there is no server/database to start. Saved looks
  live in `localStorage`, so clearing browser storage resets saved looks.
- `npm run build` runs `tsc -b` first, so a type error fails the build even though
  the dev server (which does not type-check) may still run.
