# Types Folder Standards

These standards apply to `src/types/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Keep globally shared type-only definitions in this folder.
- Prefer `type` for unions/compositions and `interface` where extension is required.
- Avoid runtime values in type-only files.
- Keep feature-local types inside each feature before promoting to global `src/types/`.
