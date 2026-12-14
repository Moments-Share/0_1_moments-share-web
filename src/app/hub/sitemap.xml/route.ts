import { HUB_ORIGIN } from "@/lib/hub";

/* hub.moments-share.com/sitemap.xml（proxy がここへ書き換える）。
   ページを増やしたら pages に足す。会社サイトのサイトマップ（app/sitemap.ts）には載せない */

export const dynamic = "force-static";

const pages = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/board/", priority: 0.7, changefreq: "daily" },
];

export function GET() {
  const lastmod = new Date().toISOString();
  const urls = pages
    .map(
      (p) =>
        `  <url><loc>${HUB_ORIGIN}${p.path}</loc><lastmod>${lastmod}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
    )
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
