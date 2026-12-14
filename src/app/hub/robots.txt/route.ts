import { HUB_ORIGIN } from "@/lib/hub";

/* hub.moments-share.com/robots.txt（proxy がここへ書き換える）。
   会社サイトの robots は app/robots.ts */

export const dynamic = "force-static";

export function GET() {
  const body = [
    "User-Agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    `Host: ${HUB_ORIGIN}`,
    `Sitemap: ${HUB_ORIGIN}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
