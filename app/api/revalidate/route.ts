import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

/**
 * On-demand revalidation webhook for the Laravel CRM.
 *
 * Optional instant-freshness path: when a blog/story/FAQ is published or
 * edited in the CRM, Laravel POSTs here and the affected Next.js ISR entries
 * refresh on the next visit instead of waiting out the 60s window.
 *
 * Auth: header `x-revalidate-secret` must equal env `REVALIDATE_SECRET`.
 * Body (JSON, all optional):
 *   { "paths": ["/blogs", "/blogs/my-slug"], "tags": ["blogs", "blog:my-slug"] }
 * With no body it revalidates the blog index + default blog tags.
 *
 * Laravel side (one small observer/controller hook — CRM otherwise untouched):
 *   Http::post(env('NEXT_REVALIDATE_URL'), [...], ['x-revalidate-secret' => env('REVALIDATE_SECRET')])
 */

export const dynamic = "force-dynamic";

function authorized(request: NextRequest): boolean {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return false;
  return request.headers.get("x-revalidate-secret") === secret;
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ revalidated: false, error: "unauthorized" }, { status: 401 });
  }

  let body: { paths?: string[]; tags?: string[] } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    body = {};
  }

  const tags = body.tags?.length ? body.tags : ["blogs"];
  for (const tag of tags) {
    // expire: 0 = never serve stale for this tag; next visit revalidates now.
    revalidateTag(tag, { expire: 0 });
  }

  const paths = body.paths?.length ? body.paths : ["/blogs", "/"];
  for (const path of paths) {
    revalidatePath(path);
  }

  return NextResponse.json({ revalidated: true, tags, paths, now: Date.now() });
}

export async function GET() {
  return NextResponse.json(
    { error: "POST with x-revalidate-secret header required" },
    { status: 405 },
  );
}
