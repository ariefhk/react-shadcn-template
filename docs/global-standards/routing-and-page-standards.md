# Routing and Page Standards

These standards define how routing and page modules are organized under `src/app/`.

## Routing source of truth

- Keep route constants in `src/app/app.route.constant.ts`.
- Each route entry must provide:
  - `path`: router path segment or matcher.
  - `getHref(...)`: URL builder for navigation/link usage.
- Use `APP_ROUTE` everywhere; avoid hardcoded route strings in components/features.
- Keep route groups nested by domain (`AUTH`, `APP`, `TESTING`, `ERROR`).

## Route configuration

- Define application routes in `src/app/app.route.tsx`.
- Export route arrays using `RouteObject[]` and render with `renderRoutes(...)`.
- Use `lazy(() => import(...))` for page-level components to keep bundles split.
- Wrap lazy pages with `RouteSuspense` in route elements.
- Keep fallback behavior explicit with a catch-all (`ROUTE_NOT_FOUND`) route.

## Page module folder pattern

Each page in `src/app/**` should use a folder-based module:

- `<page-name>/<page-name>.tsx`: page component file.
- `<page-name>/index.ts`: barrel export for the default page component.
- `<page-name>/use-<page-name>.ts`: optional page-specific hook file.

Example:

- `src/app/auths/sign-in-page/sign-in-page.tsx`
- `src/app/auths/sign-in-page/index.ts`
- `src/app/auths/sign-in-page/use-sign-in-page.ts`

## Page component conventions

- Page components in `.tsx` must use default function export:
  - `export default function SomePage() {}`
- Route imports should target the page folder path (which resolves through `index.ts`), for example:
  - `import('./errors/not-found-page')`
- Keep page-specific logic in that page folder (component + hook + local helpers) before promoting to shared folders.

## App composition boundaries

- `src/app/app.tsx`: app composition root (styles + provider + route tree).
- `src/app/app.provider.tsx`: provider stack (`BrowserRouter`, query/tooltip adapters, and other global providers).
- `src/app/app.route.tsx`: route map and route-level lazy loading.
- `src/configs/route.config.tsx`: reusable route rendering utility only.
