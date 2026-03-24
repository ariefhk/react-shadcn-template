# Utils Folder Standards

These standards apply to `src/utils/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Keep framework-agnostic helper functions in this folder.
- Group utilities by concern (browser, cookies, storage, timing, etc.).
- Prefer pure functions where possible.
- Keep side effects explicit and documented in function names.
- If utility logic is integration-specific, move it to `src/libs/`.
