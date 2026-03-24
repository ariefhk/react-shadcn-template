# React Vite (Bulletproof-style)

This project now follows a scalable structure inspired by Bulletproof React's
`apps/react-vite` layout:

- feature-first organization
- clear app bootstrap boundary
- shared, lib, and config separation
- `@/` import alias for cleaner imports

Reference architecture:
[bulletproof-react/apps/react-vite](https://github.com/alan2207/bulletproof-react/tree/master/apps/react-vite)

## Folder structure

```txt
src
├── app
│   ├── app.tsx
│   ├── providers
│   └── styles
├── config
│   └── env.ts
├── features
│   └── home
│       ├── components
│       └── routes
├── lib
│   └── utils
├── shared
│   └── ui
└── main.tsx
```

## Project management conventions

- Put domain code inside `src/features/<feature-name>`.
- Keep app-level wiring in `src/app` (providers, route tree, app shell).
- Keep cross-feature primitives in `src/shared`.
- Keep technical utilities in `src/lib`.
- Keep runtime configuration in `src/config`.

## Scripts

- `npm run dev` - start development server.
- `npm run build:dev` - build with development env.
- `npm run build:prod` - build with production env.
- `npm run lint` - run ESLint.
- `npm run preview:dev` - build dev and preview.
- `npm run preview:prod` - build prod and preview.

## AI/editor rules

- Cross-editor instructions:
  - `docs/coding-standards.md`
  - `AGENTS.md`
  - `CLAUDE.md`
- Cursor-specific rules:
  - `.cursor/rules/*.mdc`
