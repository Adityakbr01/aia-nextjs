"use client";
/**
 * @file src/lib/ssrLazy.ts
 * @description SSR-safe wrapper around `React.lazy` for components that cannot
 * be imported in Node.js (e.g. Leaflet maps touching `window` at module scope).
 *
 * @why
 * `React.lazy(() => import('leaflet-map'))` evaluates the target module during
 * build-time pre-rendering. Leaflet reads `window` at module top-level, so the
 * dynamic import rejects in Node and the whole Suspense boundary degrades to
 * its skeleton fallback (see `⚠️ [SSG SSR warning]` build logs). Skipping the
 * import entirely on the server renders `null` for that island while keeping
 * every surrounding section intact — and browsers still lazy-load normally.
 *
 * @what
 * - Server (`typeof window === 'undefined'`): renders `null` — the dynamic
 *   import never executes.
 * - Browser: also renders `null` on the hydration render, then starts the
 *   lazy import from an effect. This keeps the server snapshot and the first
 *   client render identical for browser-only islands such as Leaflet maps.
 */

import React from 'react';

export function ssrLazy<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
): React.ComponentType<React.ComponentProps<T>> {
  const LazyComponent = React.lazy(factory);

  function ClientOnly(props: React.ComponentProps<T>) {
    const [canMount, setCanMount] = React.useState(false);

    React.useEffect(() => {
      setCanMount(true);
    }, []);

    if (!canMount) return null;
    return React.createElement(LazyComponent, props);
  }

  return ClientOnly;
}
