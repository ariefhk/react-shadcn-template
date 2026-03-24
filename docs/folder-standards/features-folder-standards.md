# Features Folder Standards

These standards apply to `src/features/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Use feature-first modules: `src/features/<feature-name>/`.
- Keep domain logic close to the feature that owns it.
- Use `src/features/__shared__/` only for truly cross-feature domain utilities.
- Prefer these subfolders when needed: `api`, `components`, `contexts`, `dtos`, `hooks`, `stores`, `types`, `utils`.
- Promote code to `__shared__` only after at least two features need it.
