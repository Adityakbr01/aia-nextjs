# AIA — Next.js Frontend (VPS)

Academy of Internal Audit website frontend, migrated from the Vite/React SPA
to **Next.js (App Router) with server-side rendering + ISR**. The Laravel/CRM
backend is untouched: it stays the headless API + database + CRM. Blog/FAQ/
story changes in the CRM go live automatically — SEO-critical HTML (title,
meta, canonical, Open Graph, JSON-LD, article body) is generated on the server
per request, so `view-source` always shows current CRM data. No rebuild/redeploy
is needed for content updates.

## Architecture

- `app/` — routes only. Each page exports `generateMetadata()` (Next metadata
  API) + `revalidate = 60` and renders a module page inside the SEO shell.
- `src/modules/<feature>/` — feature pages and components (module-based:
  home, blog, courses, alumni, enroll, contact, free-resources, aia-times,
  corporate-training, legal, thank-you).
- `src/components/`, `src/layout/` — shared UI (navbar, footer, FAQs, dialogs).
- `src/lib/api-server.ts` — server-only Laravel API fetchers (ISR + tags).
- `src/lib/router-shim.tsx` — `react-router-dom` compatibility layer so legacy
  components keep working on Next navigation.
- `src/seo/` — industry-standard SEO engine: `site.ts` constants, `types.ts`,
  `metadata.ts` builders, `schema/*` (Organization, WebSite, WebPage,
  BreadcrumbList, Article/BlogPosting, FAQPage, Course, Review, `@graph`),
  `routes/*` (static-route metadata table + resolver), `components/JsonLd`.

All source is TypeScript. `bunx tsc --noEmit` passes with zero errors.

## Run locally

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # production build (type-checks everything)
bunx tsc --noEmit  # must be zero errors
bun run start      # production server
```

### Environment

| Variable            | Required | Purpose                                                                 |
| ------------------- | -------- | ----------------------------------------------------------------------- |
| `LARAVEL_API_BASE`  | No       | Server-only CRM API base. Defaults to `https://aia.in.net/webapi/public`. After VPS cutover, set it to the backend origin (e.g. `https://crm.aia.in.net/webapi/public`) if the public domain moves to this Next.js node. |
| `REVALIDATE_SECRET` | Optional | Shared secret for the on-demand revalidation webhook (below).           |

## Live CRM updates (no redeploy)

- Default: ISR — every route revalidates every 60 seconds. Publish/edit in the
  Laravel CRM → live within ~60s, in the initial HTML.
- Instant (optional): from Laravel, on blog/story/FAQ save:

```php
Http::withHeader('x-revalidate-secret', env('REVALIDATE_SECRET'))
    ->post(env('NEXT_APP_ORIGIN') . '/api/revalidate', [
        'paths' => ['/blogs', '/blogs/' . $blog->blog_slug],
        'tags'  => ['blogs', 'blog:' . $blog->blog_slug],
    ]);
```

## Sitemap: server-side pass-through (permanent rule)

**This frontend does not handle the sitemap.** No `app/sitemap.ts`, no
`getSitemap` calls, no sitemap generation anywhere in this repo. The
canonical sitemap `https://aia.in.net/sitemap.xml` is owned and served by the
Laravel/CRM backend (see `AGENTS.md` → "Sitemap Ownership"). `app/robots.ts`
only *references* that URL.

On the VPS, pass the URL straight through to the backend in Nginx — before
the Next.js `location /`:

```nginx
# Laravel backend origin that serves sitemap.xml (set to the real backend host/path)
location = /sitemap.xml {
    proxy_pass https://<LARAVEL_ORIGIN>/sitemap.xml;
    proxy_ssl_server_name on;
    proxy_set_header Host <LARAVEL_ORIGIN>;
    proxy_set_header X-Forwarded-Proto $scheme;
}

location / {
    proxy_pass http://127.0.0.1:3000;   # Next.js (PM2/systemd)
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Without that proxy block, `/sitemap.xml` on a bare `next start` correctly
returns 404 — that is expected, not a bug. Do not fix it in frontend code.

## Deploy (VPS sketch)

```bash
bun install --frozen-lockfile
bun run build
pm2 start bunx --name aia-nextjs -- next start -p 3000   # or systemd unit
# Nginx reverse proxy (above) + Let's Encrypt HTTPS
```

Keep the old cPanel site untouched during cutover for instant rollback.
