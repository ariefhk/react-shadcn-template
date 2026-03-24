# Styles Folder Standards

These standards apply to `src/styles/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Keep global stylesheet entry in `src/styles/index.css`.
- Keep reset rules in `src/styles/reset.css`.
- Put theme tokens and shared CSS variables in global style files only.
- Use relative imports for local stylesheet files (for example `./reset.css`).
- Avoid feature-specific styles here; co-locate feature styles when appropriate.
