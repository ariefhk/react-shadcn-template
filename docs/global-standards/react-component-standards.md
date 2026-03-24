# React Component Standards

These standards are editor-agnostic and apply to all contributors and AI agents.

## React component style (`.tsx`)

- Export React components using `export default function ComponentName() {}`.
- Do not use named exports for component declarations.

### Example

```tsx
// Good
export default function UserCard() {
  return <section />;
}
```

```tsx
// Bad
export function UserCard() {
  return <section />;
}
```
