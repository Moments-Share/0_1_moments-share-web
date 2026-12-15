import { NextResponse } from "next/server";
import { getOwnStatus, isBoardConfigured, markDone } from "@/lib/hub-board-store";

/* 投稿した本人だけが使う。
   GET  … 自分の投稿が「確認待ち」か「掲載中」かを確かめる
   POST … 「やってみた！」に変える
   本人かどうかは、投稿時に渡した合言葉（x-board-token）で確かめる。 */

export const dynamic = "force-dynamic";

function tokenOf(request: Request) {
  return (request.headers.get("x-board-token") ?? "").trim();
}

export async function GET(request: Request, ctx: RouteContext<"/hub/api/board/[id]">) {
  if (!isBoardConfigured) return NextResponse.json({ error: "準備中です" }, { status: 503 });
  const { id } = await ctx.params;
  const post = await getOwnStatus(id, tokenOf(request));
  if (!post) return NextResponse.json({ error: "見つかりません" }, { status: 404 });
  return NextResponse.json({ post }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request, ctx: RouteContext<"/hub/api/board/[id]">) {
  if (!isBoardConfigured) return NextResponse.json({ error: "準備中です" }, { status: 503 });
  const { id } = await ctx.params;
  const result = await markDone(id, tokenOf(request));
  if (result === "forbidden") {
    return NextResponse.json({ error: "この投稿は変更できません" }, { status: 403 });
  }
  return NextResponse.json({ post: result });
}
