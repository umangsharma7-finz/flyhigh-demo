import { NextResponse, type NextRequest } from "next/server";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";

/*
 * Unknown service and industry slugs get a real 404 page on the first request.
 *
 * With cacheComponents, a slug the build did not prerender is rendered on demand,
 * and notFound() in the page then returns 404 with an empty error document whose
 * text only appears once JavaScript runs. Checking the slug here, before any
 * rendering, and rewriting to an address no route matches makes Next.js render
 * app/not-found.tsx on the server instead: status 404 with the full page in the HTML.
 * (Next.js docs, loading.tsx "Status codes", recommend Proxy for exactly this.)
 */
const known: Record<string, Set<string>> = {
  services: new Set(services.map((s) => s.slug)),
  industries: new Set(industries.map((i) => i.slug)),
};

export const config = {
  matcher: ["/services/:slug", "/industries/:slug"],
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (known[section]?.has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found", request.url));
}
