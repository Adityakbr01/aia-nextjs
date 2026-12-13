/**
 * Server-side Laravel CRM API client (Next.js migration).
 *
 * This replaces the Vite SSG build-time snapshot (`src/seo/config/dynamicData.ts`
 * in the old repo): instead of baking CRM data into HTML at build time, every
 * page fetches fresh data from the existing Laravel headless API on the server
 * and caches it with ISR (`next.revalidate = 60`). Publishing/editing a blog in
 * the Laravel CRM therefore goes live within ~60 seconds — instantly with the
 * optional `/api/revalidate` webhook — with NO frontend rebuild/redeploy.
 *
 * The Laravel backend itself is untouched: same endpoints, same CRM, same DB.
 * `LARAVEL_API_BASE` is server-only; after the VPS cutover it should point at
 * the backend origin (e.g. https://crm.aia.in.net/webapi/public) if the public
 * domain moves to the Next.js node. Until then the production API URL is used.
 */

import type { BannerSet } from "@/config/bannerData";
import { normalizeInternalUrl } from "@/seo/route-path";

const BASE_URL =
  process.env.LARAVEL_API_BASE || "https://aia.in.net/webapi/public";

export const REVALIDATE_SECONDS = 60;

async function apiFetch<T>(path: string, tags: string[]): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS, tags },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    // Fail-soft like the old SSG loader: a Laravel hiccup renders the page
    // shell instead of a 500, and ISR retries on the next window.
    return null;
  }
}

export interface BlogListResponse {
  data?: any[];
  image_url?: Array<{ image_for: string; image_url: string }>;
}

export function getBlogBySlug(slug: string) {
  return apiFetch<any>(`/api/getBlogbySlug/${encodeURIComponent(slug)}`, [
    "blogs",
    `blog:${slug}`,
  ]);
}

export function getAllBlogs() {
  return apiFetch<BlogListResponse>("/api/getAllBlogs", ["blogs"]);
}

export function getFrontBlogs() {
  return apiFetch<BlogListResponse>("/api/getFrontBlogs", ["blogs", "home-blogs"]);
}

export function getFaqBySlug(apiSlug: string) {
  return apiFetch<any>(`/api/getFAQbySlug/${encodeURIComponent(apiSlug)}`, [
    `faq:${apiSlug}`,
  ]);
}

export function getStudentStoryBySlug(slug: string) {
  return apiFetch<any>(`/api/getStudentsStorybySlug/${encodeURIComponent(slug)}`, [
    "stories",
    `story:${slug}`,
  ]);
}

export function getAllPassoutStudentsYear() {
  return apiFetch<any>("/api/getAllPassoutStudentsYear", ["alumni"]);
}

export function getQuestionAnswer() {
  return apiFetch<any>("/api/getQuestionAnswer", ["flash-card", "questions"]);
}

export function getAllTestimonials() {
  return apiFetch<any>("/api/getAllTestimonials", ["testimonials"]);
}

const COURSE_ROUTE_TOKENS: Record<string, string> = {
  "/cfe-curriculum": "cfe",
  "/cia-curriculum": "cia",
  "/cia-challenge-curriculum": "ciac",
  "/cams": "cams",
  "/cisa": "cisa",
};

function normalizeCourse(value: unknown): string {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Testimonials for Review schema injection, mirroring the old build-time
 * route map: home gets everything, course pages get their course's reviews.
 */
export async function getTestimonialsForRoute(route: string): Promise<any[]> {
  const res = await getAllTestimonials();
  const rows: any[] = res?.data || [];
  const token = COURSE_ROUTE_TOKENS[route];
  if (!token) return route === "/" ? rows : [];
  return rows.filter((row: any) => {
    const course = normalizeCourse(row?.student_course);
    if (token === "ciac") return course.startsWith("ciac");
    if (token === "cia") return course.startsWith("cia");
    return course === token || course.startsWith(`${token} `);
  });
}

/**
 * Hero banner for a route slug — same transform as the legacy build-time
 * `loadBannerData()` in `src/config/bannerData.ts`, but fetched per request
 * with ISR so banner changes in the CRM go live without a rebuild.
 */
export async function getBannerSet(slug: string): Promise<BannerSet | null> {
  const payload = await apiFetch<any>(`/api/getBanner/${encodeURIComponent(slug)}`, [
    `banner:${slug}`,
  ]);
  if (!payload?.data?.length || !payload.image_url?.length) return null;

  const baseImageUrl =
    payload.image_url.find((item: any) => item.image_for === "Banner")?.image_url || "";
  if (!baseImageUrl) return null;

  const slides = payload.data.map((banner: any, index: number) => {
    const slide: any = {
      id: index + 1,
      imageUrl: `${baseImageUrl}${banner.banner_image}`,
      link: normalizeInternalUrl(banner.banner_link) ?? null,
      alt: banner.banner_image_alt || "",
      width: 1883,
      height: 858,
    };
    if (slug === "home" && index === 0) {
      slide.imageUrl = "/images/hero/home-hero-768.webp";
      slide.srcSet =
        "/images/hero/home-hero-480.webp 480w, /images/hero/home-hero-768.webp 768w, /images/hero/home-hero-1200.webp 1200w, /images/hero/home-hero-1600.webp 1600w";
      slide.sizes = "(max-width: 640px) 180px, 100vw";
      slide.width = 1920;
      slide.height = 858;
    }
    return slide;
  });

  const announcements = payload.data.map((banner: any, index: number) => ({
    id: index + 1,
    title: banner.banner_text ?? null,
    subtext: banner.banner_sub_text ?? null,
    link: normalizeInternalUrl(banner.banner_link) ?? null,
  }));

  return slides.length > 0 ? { slides, announcements } : null;
}

export function blogImageUrl(blogResponse: any, blog: any): string {
  const base =
    blogResponse?.image_url?.find((item: any) => item.image_for === "Blog")?.image_url || "";
  if (base && blog?.blog_images) return `${base}${blog.blog_images}`;
  if (blog?.blog_images)
    return `https://aia.in.net/webapi/public/assets/images/blog_images/${blog.blog_images}`;
  return "";
}

/**
 * Route → FAQ API slug + React Query key used by the legacy FAQ components.
 * Mirrors the seeding table from the old Vite prerenderer (`src/prerender.tsx`).
 */
export const ROUTE_FAQ_CONFIG: Record<
  string,
  { apiSlug: string; queryKey: string[] }
> = {
  "/": { apiSlug: "home", queryKey: ["aia-faq"] },
  "/cfe-curriculum": { apiSlug: "CFE-Curriculum", queryKey: ["aia-faq-cfe"] },
  "/cams": { apiSlug: "CAMS", queryKey: ["aia-faq"] },
  "/cia-challenge-curriculum": {
    apiSlug: "CIA-Challenge-Curriculum",
    queryKey: ["aia-faq-ciac"],
  },
  "/cia-curriculum": { apiSlug: "CIA-Curriculum", queryKey: ["aia-faq-cia-curr"] },
  "/cisa": { apiSlug: "CISA", queryKey: ["aia-faq-cisa"] },
};
