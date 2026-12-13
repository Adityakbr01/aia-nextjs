/**
 * Next.js migration stub.
 *
 * The Vite SSG build preloaded a blog catalog into a module cache that
 * `Blog.jsx` read synchronously. In Next.js the server page fetches
 * `getAllBlogs` per request (ISR) and passes the result as props instead
 * (see `app/blogs/page.tsx`), so these accessors now return empty fallbacks
 * and the component's own client fetch remains the safety net.
 */
export function getAllDynamicBlogSummaries(): any[] {
  return [];
}

export function getDynamicImageBase(_imageFor: string): string {
  return "";
}
