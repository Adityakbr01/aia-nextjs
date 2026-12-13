# Architecture

Next.js 16 (App Router, Turbopack) • React 19 • TypeScript strict • Tailwind v4

## Layout

```
app/                  Thin routes only: page/layout + generateMetadata wiring.
                      No feature code lives here.
src/
  modules/            Feature modules (see below). Each owns its pages + components.
    home/             pages/HomePage.tsx + components/
    about/  aia-times/  alumni/  blog/  contact/  corporate-training/
    courses/          cams · cfe · cia · cia-challenge · cisa (+ common/)
    enroll/  free-resources/  legal/  thank-you/
  components/ui/      shadcn/Radix primitives (shared)
  components/common/  Shared cross-feature components
  components/SectionHeading/, Footer/, google-analytics/, …
  layout/             Navbar / Footer / Layout shell
  lib/                api-server (Laravel CRM, ISR), query-provider, router-shim
  seo/                SEO system (below)
  api/  config/  data/  hooks/  utils/  routes/
```

Rules:

- **TypeScript only** — no `.js`/`.jsx` in `app/` or `src/` (`allowJs: false`).
  `bun run typecheck` must pass (strict mode).
- **Module barrels** — routes import from `@/modules/<feature>` (`index.ts`
  re-exports the page components), never deep paths.
- **Absolute imports** — use the `@/` alias (`@/components/...`, `@/lib/...`);
  relative imports only inside the same folder.
- Shared code (ui, common, layout) stays out of modules; feature code never
  lives in `src/components/<feature>` anymore.

## SEO (`src/seo/`)

One system, Next.js Metadata API + a single JSON-LD `@graph` per page.

| File | Role |
|---|---|
| `site.ts` | Brand constants, canonical origin (`NEXT_PUBLIC_SITE_URL` overridable), `getCanonicalUrl()` |
| `types.ts` | `PageSeo` / `RouteSeoEntry` / CRM record types |
| `metadata.ts` | `createMetadata(seo, opts)` → Next `Metadata` (absolute titles, canonical, robots+Googlebot, OG/Twitter) |
| `routes/static-routes.ts` | `ROUTE_SEO` registry: title/description/keywords/canonical + base schemas per static route, breadcrumb trails, FAQ map |
| `routes/resolve.ts` | `getSeoForRoute(path, dynamic?)` + dynamic blog/story SEO builders |
| `schema/` | Schema.org factories by entity: organization, webpage, course, article, faq, review, product, graph (+ `course-data.ts`) |
| `server.ts` | Server-only helpers for `generateMetadata` (`routePageMetadata`, `blogMetadata`, `storyMetadata`, `loadStaticRouteData`) |
| `components/JsonLd.tsx` | Renders the one `@graph` script (server component) |
| `route-path.ts` | Canonical URL normalization policy (slash-free) + CMS link rewriting |
| `index.ts` | Public barrel — import from `@/seo` |

File conventions in `app/`: `robots.ts` (references the Laravel-owned
`sitemap.xml` — this frontend never generates a sitemap; see AGENTS.md
"Sitemap Ownership"), `manifest.ts`, `opengraph` via metadata. Canonical
policy: slash-free everywhere except root.

To add a page: register it in `ROUTE_SEO`, put breadcrumbs in
`ROUTE_BREADCRUMBS`, create the module, and wire the route file with
`routePageMetadata()` + `<JsonLd seo={getRouteSeo(...)} />`.

## Verify

```bash
bun run typecheck   # tsc --noEmit (strict)
bun run build       # production build, all routes prerendered/ISR
bun run lint        # eslint (legacy components still carry lint debt)
```
