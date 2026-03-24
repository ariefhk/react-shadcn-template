# Libs Folder Standards

These standards apply to `src/libs/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Store wrappers and adapters around third-party libraries.
- Keep integration entrypoints centralized (for example API client, react-query setup).
- Do not mix feature business logic into library wrappers.
- Keep files small and focused by integration concern.
- Prefer importing libs through these wrappers rather than direct raw setup in feature files.
