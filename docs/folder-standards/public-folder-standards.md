# Public Folder Standards

These standards apply to `public/`.
Follow global rules in `docs/global-standards/global-standards.md`.

## Purpose

- Store static files that should be served as-is.
- Keep only files that must be addressable by URL at runtime.

## Current pattern in this project

- Shared assets are grouped in `public/common/` (icons, logos, hero images).
- `_redirects` is used for SPA hosting redirects.

## Rules

- Organize reusable assets under clear subfolders (for example `public/common/`).
- Use kebab-case file names.
- Avoid dumping many unrelated files directly under `public/`.
- Do not place source code, secrets, or environment-specific data in `public/`.
- Prefer importing assets from `src/` when tree-shaking or bundling behavior is needed.
