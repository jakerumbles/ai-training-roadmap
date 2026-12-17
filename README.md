# AI Training Roadmap

A personal dashboard for the Dec 2026 to Apr 2027 AI training plan: today's schedule in time
blocks, week, calendar and roadmap views, check-offs, and a "Can't make today" button that
pushes the rest of the plan back a day.

## How it works
- The whole plan lives in `src/plan.js`: phases, steps, pinned trip days and `DAYS_OFF`.
- The Overview page text lives in `src/overview.js`. It describes the plan as it stands, so update it whenever `src/plan.js` changes.
- Progress (check-offs, days off, notes, settings) is saved in the browser's local storage.
  Settings > Download backup saves it to a file.
- Checkmarks are saved against step keys, so keep keys stable when editing the plan.
- Every push to `main` builds and deploys to GitHub Pages.

## Develop
```sh
npm install
npm run dev     # local dev server
npm run build   # single-file build in dist/index.html
```
