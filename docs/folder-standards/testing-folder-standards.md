# Testing Folder Standards

These standards apply to `src/testing/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Keep shared test utilities, mocks, and setup helpers in this folder.
- Place feature-specific tests near the feature unless shared by multiple modules.
- Keep test helpers deterministic and side-effect aware.
- Prefer reusable factory/setup utilities over repeated test boilerplate.
