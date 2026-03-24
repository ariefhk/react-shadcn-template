# Function Standards

These standards are editor-agnostic and apply to all contributors and AI agents.

## Function export style

- Exported functions in `.ts` and `.tsx` must use function declarations.
- Do not export arrow functions.
- Do not export function expressions.

### Example

```ts
// Good
export function fetchProfile() {}
```

```ts
// Bad
export const fetchProfile = () => {};
```
