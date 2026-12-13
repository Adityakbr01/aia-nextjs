<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

# Project Rules — AIA Next.js (permanent)

## Sitemap Ownership (permanent — do not change)

- The sitemap is owned and served **server-side by the Laravel/CRM backend only**. This Next.js frontend does **NOT** generate, fetch, or serve `sitemap.xml`.
- Never add `app/sitemap.ts`. Never call the legacy `getSitemap` endpoint. Never add sitemap generation to routes, middleware, scripts, or build hooks in this repo.
- The canonical public sitemap URL is `https://aia.in.net/sitemap.xml`. `app/robots.ts` only *references* that URL — it does not generate the sitemap.
- On the production VPS, Nginx must pass `/sitemap.xml` through to the Laravel backend origin (see README → "Sitemap: server-side pass-through"). When running `next start` locally without that proxy, `/sitemap.xml` returning 404 is expected and correct — do not "fix" it by adding a frontend sitemap.
- Any CRM-to-frontend sitemap synchronization belongs to the Laravel/VPS deployment integration, not to this frontend.

## Architecture

- Module-based structure: feature code lives in `src/modules/<feature>/{pages,components}`; shared UI in `src/components`, shared plumbing in `src/lib`, SEO engine in `src/seo` (`site`, `types`, `metadata`, `schema/*`, `routes/*`, `components/JsonLd`).
- All components are TypeScript (`.tsx`/`.ts` only — no `.jsx`/`.js` in `src/` or `app/`). `bunx tsc --noEmit` must pass with zero errors.
- Live CRM data is fetched server-side with ISR (`revalidate = 60`, tags in `src/lib/api-server.ts`). Optional instant refresh: Laravel CRM POSTs to `/api/revalidate` with the `x-revalidate-secret` header (see README).
- Strict no trailing-slash policy: every non-root URL is slash-free (`trailingSlash: false` in `next.config.ts`); only `/` keeps its slash.
- The Laravel/CRM backend is untouched headless API + DB. Do not rewrite it in Blade or move CRM work into this repo.
