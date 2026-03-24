# Components Folder Standards

These standards apply to `src/components/`.
Follow global rules in `docs/global-standards/global-standards.md`.

- Use `src/components/custom/` for app-specific reusable compositions (layouts, providers, suspense wrappers).
- Use `src/components/shadcn-ui/` for UI primitive components.
- Prefer composing primitives in `custom` components instead of editing many primitives directly.
- Keep component names and file names in kebab-case.
- Keep shared UI concerns here; move feature-only components to `src/features/<feature>/components/`.
