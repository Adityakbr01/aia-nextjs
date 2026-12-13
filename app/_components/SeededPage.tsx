import React, { Suspense } from "react";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

/**
 * Server wrapper that seeds React Query with ISR-fetched CRM data and hands
 * the dehydrated cache to the legacy client page. This is the Next.js
 * equivalent of the old Vite prerenderer's `queryClient.setQueryData(...)`:
 * client components using `useQuery` render their real content during SSR
 * (no loading skeleton in the HTML), and hydrate with the same data.
 *
 * `seed` entries are `[queryKey, data]` pairs matching the legacy `useQuery`
 * keys (e.g. `["blog-details", slug]`, `["aia-faq"]`).
 */
export default function SeededPage({
  seed,
  children,
}: {
  seed?: Array<[unknown[], unknown]>;
  children: React.ReactNode;
}) {
  let state: ReturnType<typeof dehydrate> | undefined;
  if (seed?.length) {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    for (const [queryKey, data] of seed) {
      if (data !== undefined && data !== null) {
        queryClient.setQueryData(queryKey as any, data as any);
      }
    }
    state = dehydrate(queryClient);
  }

  return (
    <HydrationBoundary state={state}>
      <Suspense fallback={null}>{children}</Suspense>
    </HydrationBoundary>
  );
}
