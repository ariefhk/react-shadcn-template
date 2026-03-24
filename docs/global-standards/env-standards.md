# Environment Variable Standards

This document defines environment variables used by the frontend app and how they are consumed.

## Variable naming

- Use Vite-compatible names: all app-exposed variables must start with `VITE_`.
- Use uppercase with underscores (for example `VITE_API_URL_DEV`).
- Keep values environment-specific in `.env.*` files and track keys in `.env.example`.

## Runtime selection behavior

- App mode flags are read from Vite built-ins in `src/configs/app.config.ts`:
  - `import.meta.env.PROD`
  - `import.meta.env.DEV`

## Maintenance rules

- Whenever new `VITE_*` variables are introduced in code, add them to:
  - `.env.example`
  - this document (`docs/global-standards/env-standards.md`)
- Remove deprecated keys from `.env.example` once no longer referenced.
