# App Folder Standards

These standards apply to `src/app/`.
Follow global rules in `docs/global-standards/global-standards.md`.

## Purpose

- Keep app shell concerns centralized: providers, route constants, and route definitions.
- Keep top-level page modules organized by domain.

## Current pattern in this project

- Core app files:
  - `app.tsx`
  - `app.provider.tsx`
  - `app.route.tsx`
  - `app.route.constant.ts`
- Domain page groups:
  - `src/app/auths/...`
  - `src/app/errors/...`

## Page module rules

- Use folder-based page modules:
  - `<page>/<page>.tsx`
  - `<page>/index.ts`
  - optional `<page>/use-<page>.ts`
- Export page component as default function.
- Keep page-specific logic inside the page folder before promoting to shared locations.

## Routing rules

- Keep route constants in `app.route.constant.ts`.
- Build URLs through `getHref(...)`; avoid hardcoded route strings.
- Use lazy imports from page folder paths (resolved via `index.ts`).
