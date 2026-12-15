import { site, indexable } from "@/config/site";
export function GET() {
  if (!indexable) return new Response(null, { status: 404 });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site.domain}/</loc></url></urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
