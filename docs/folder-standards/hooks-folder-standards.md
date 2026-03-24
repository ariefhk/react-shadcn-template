# Hooks Folder Standards

These standards apply to `src/hooks/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Keep reusable React hooks that are not owned by a single feature.
- Name hooks with `use-*.ts` or `use-*.tsx`.
- Keep hooks focused on one responsibility.
- If a hook is used by one feature only, place it under that feature/page folder.
- Avoid UI rendering logic in hooks; return state/actions.
