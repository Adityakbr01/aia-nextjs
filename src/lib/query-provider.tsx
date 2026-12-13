"use client";

/**
 * Root React Query provider for the Next.js app.
 * Mirrors the old Vite `main.tsx` defaults (5 min staleTime, no refetch on
 * window focus). Pages that server-fetch SEO-critical data wrap themselves in
 * `<HydrationBoundary>` (see `app/_components/SeededPage.tsx`), so this root
 * provider is only the fallback client for navbar/footer widgets.
 */

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            refetchOnWindowFocus: false,
            retry: false,
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
