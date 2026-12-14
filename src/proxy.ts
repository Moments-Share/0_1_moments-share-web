import { NextResponse, type NextRequest } from "next/server";

/* ============================================================
   ホスト名で 2.4.0 Hub を切り替える。

   hub.moments-share.com（と、手元確認用の hub.localhost）で来たら、
   URLはそのままに、中身を /hub 配下のページで返す（rewrite）。
     hub.moments-share.com/        → /hub/
     hub.moments-share.com/board/  → /hub/board/
     hub.moments-share.com/robots.txt → /hub/robots.txt

   moments-share.com/hub/… で開かれたら、hub.moments-share.com へ恒久リダイレクトする。
   同じ中身が2つのURLで見えると、検索エンジンにどちらが正か迷わせるため。
   Vercel の Preview（*.vercel.app）や localhost では /hub/ をそのまま見られるよう、
   リダイレクトは本番ドメインのときだけにしている。

   会社サイトのページでは proxy は動かない（下の matcher で絞っている）。
   ============================================================ */

const HUB_HOST = "hub.moments-share.com";
const MAIN_HOSTS = new Set(["moments-share.com", "www.moments-share.com"]);

/* 会社サイトと共用の静的ファイル。/hub に書き換えずにそのまま返す */
const SHARED_PREFIXES = ["/_next/", "/photos/", "/logo/", "/seminar/"];
const SHARED_FILES = new Set(["/favicon.ico", "/icon.png", "/apple-icon.png", "/og-image.jpg"]);

function hostOf(request: NextRequest) {
  return (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
}

export function proxy(request: NextRequest) {
  const host = hostOf(request);
  const { pathname, search } = request.nextUrl;

  // hub.moments-share.com / hub.localhost
  if (host === HUB_HOST || host === "hub.localhost") {
    if (SHARED_FILES.has(pathname) || SHARED_PREFIXES.some((p) => pathname.startsWith(p))) {
      return NextResponse.next();
    }
    // すでに /hub で始まるURL（古いリンクなど）は、/hub を外した形に寄せる
    if (pathname === "/hub" || pathname.startsWith("/hub/")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.slice(4) || "/";
      return NextResponse.redirect(url, 308);
    }
    const url = request.nextUrl.clone();
    url.pathname = `/hub${pathname}`;
    return NextResponse.rewrite(url);
  }

  // moments-share.com/hub/… → hub.moments-share.com/…
  if (MAIN_HOSTS.has(host) && (pathname === "/hub" || pathname.startsWith("/hub/"))) {
    const rest = pathname.slice(4) || "/";
    return NextResponse.redirect(`https://${HUB_HOST}${rest}${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // hub. で始まるホストへのリクエスト（静的ファイルの本体は除く）
    { source: "/((?!_next/static|_next/image).*)", has: [{ type: "host", value: "hub\\..+" }] },
    // どのホストでも /hub 配下だけ
    "/hub/:path*",
  ],
};
