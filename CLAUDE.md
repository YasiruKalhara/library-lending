# Library Book Lending - 5COSC026W coursework

University coursework: a React + TypeScript single page app. Due 7 January 2027, 1 pm.
The full brief is `docs/brief.pdf` (git-ignored). Read it before planning a step.

## How to work with me
- I am a student and must be able to explain every line in a viva. Teach as you go.
- Work on one roadmap step at a time. Propose a short plan and wait for my approval before editing.
- Keep changes small. After each one, explain what it does, why it is done this way, and one alternative.
- Prefer simple code I can explain over clever code. Do not add a library without asking.
- When I ask to write something myself, give hints and review my attempt instead of writing it.
- At the end of each step, ask me 3 viva-style questions about the code and correct my answers.
- Do not commit or push unless I ask. Suggest a commit message that describes the real change.
- After each step, add a line to `AI_LOG.md`: date, tool, purpose, files affected, rough share AI-influenced. Be accurate.
- Do not write my reflection for me. Ask me questions and give feedback on my draft.

## Stack
- Vite, React, TypeScript (strict), React Router with `HashRouter`
- Zustand for global state, `useState` for local UI state such as open modals
- Vitest with React Testing Library
- Deployed with `gh-pages`; Vite `base` is `/library-lending/` (must match the repo name)

## Commands
- `npm run dev` - run locally
- `npm test` - run all tests once (`vitest run`)
- `npm run build` - type-check and build
- `npm run deploy` - publish to GitHub Pages

## Structure
- `public/data/books.json` - at least 10 books
- `src/components/`, `src/pages/`, `src/services/`, `src/hooks/`, `src/store/`, `src/types/`

## Rules taken from the marking rubric
- No `any`. At least 6 reusable components with typed props, each used in 2 or more places.
- All data access goes through `src/services/`. Components never call `fetch` directly.
- Define the JSON path once. Build it from `import.meta.env.BASE_URL` so it works on GitHub Pages.
- Handle loading, error and empty states.
- At least 4 routes: shared layout, a dynamic route, a protected route and a not-found page. Use `<Link>`, not `<a href>`.
- CRUD: update the UI immediately, confirm before delete, pre-fill the edit form, handle errors per operation.
- Tell the user that changes may be lost on refresh.
- Forms: controlled inputs, at least 4 validation rules, field-level errors, submit disabled when invalid. No `alert()`.
- Auth is simulated: login, protected routes, logout. No real passwords or keys. Document token storage and XSS risk.
- Works at 375 px and 1280 px with no horizontal scroll. Every input has a `<label>`, every image has `alt`, and clickable things are `<button>` or `<Link>`.
- Lighthouse accessibility (mobile preset) of 90 or more on the Home and List pages.
- At least 5 meaningful tests covering components and the service layer.
- Never commit `node_modules/`, `dist/` or `docs/brief.pdf`.

## Roadmap
1. 30 Dec - setup, GitHub repo, first deployment
2. 31 Dec - types, books.json, service layer
3. 1 Jan - routes, layout, not-found page, list and detail pages
4. 2 Jan - Zustand stores, login, protected routes, logout
5. 3 Jan - create, edit, delete, form validation
6. 4 Jan - search and filter, responsive layout, accessibility
7. 5 Jan - tests, clean-up, final deployment
8. 6 Jan - README, evidence PDF, reflection, ZIP, submit
