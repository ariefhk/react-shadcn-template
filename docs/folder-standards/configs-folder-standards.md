# Configs Folder Standards

These standards apply to `src/configs/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Store centralized app constants and configuration values only.
- Keep one concern per file (api, app, route, storage, public assets).
- Do not place business logic in config files.
- Export typed constants/functions that are safe to import across the app.
- Add new environment-based settings through config files, not directly inside features.
