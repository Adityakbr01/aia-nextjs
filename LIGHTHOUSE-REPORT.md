# Lighthouse Report — AIA Next.js (Production build, localhost:3100)

Generated 2026-12-13T13:39:20.823Z · Chrome 158.0.0.0

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 93 | 100 |
| Accessibility | 96 | 96 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |

## Core Web Vitals / metrics

| Metric | Mobile | Desktop |
|---|---|---|
| First Contentful Paint | 1.1 s | 0.3 s |
| Largest Contentful Paint | 2.1 s | 0.6 s |
| Speed Index | 1.6 s | 0.4 s |
| Total Blocking Time | 290 ms | 0 ms |
| Time to Interactive | 4.5 s | 0.7 s |
| Cumulative Layout Shift | 0 | 0.002 |
| Total page weight | Total size was 636 KiB | Total size was 2,363 KiB |

## Failing audits — Mobile

### Performance
- **Total Blocking Time** — 290 ms
- **Largest Contentful Paint** — 2.1 s
- **First Contentful Paint** — 1.1 s
- **Legacy JavaScript** — Est savings of 14 KiB
- **Network dependency tree**
- **Render-blocking requests** — Est savings of 270 ms
- **Time to Interactive** — 4.5 s
- **Max Potential First Input Delay** — 310 ms
- **Reduce unused JavaScript** — Est savings of 22 KiB
- **Reduce JavaScript execution time** — 1.4 s
- **Minimize main-thread work** — 3.0 s

### Accessibility
- **Background and foreground colors do not have a sufficient contrast ratio.**
- **Elements with visible text labels do not have matching accessible names.**

### Best Practices
- **Browser errors were logged to the console**

### SEO
- None

## Failing audits — Desktop

### Performance
- **Largest Contentful Paint** — 0.6 s
- **Legacy JavaScript** — Est savings of 14 KiB
- **Network dependency tree**
- **Render-blocking requests** — Est savings of 80 ms
- **Reduce unused JavaScript** — Est savings of 137 KiB

### Accessibility
- **Background and foreground colors do not have a sufficient contrast ratio.**
- **Elements with visible text labels do not have matching accessible names.**

### Best Practices
- **Browser errors were logged to the console**

### SEO
- None

## Method & artifacts

- Target: `http://localhost:3100/` (`next start` on the latest production build)
- Mobile: Lighthouse default (emulated Moto G Power, simulated throttling) · Desktop: `--preset=desktop`
- Full reports: `lighthouse-mobile.report.html`, `lighthouse-desktop.report.html` (+ matching `.report.json`) in the project root.
- Chrome DevTools MCP is configured for this project in `opencode.json` (server `chrome-devtools`, via `npx chrome-devtools-mcp@latest`).
