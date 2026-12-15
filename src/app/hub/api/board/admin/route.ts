import { NextResponse } from "next/server";
import { isAdmin, isBoardConfigured, listAll, moderate } from "@/lib/hub-board-store";

/* 運営の確認画面（/admin/）から呼ぶ。
   合言葉は環境変数 HUB_BOARD_ADMIN_TOKEN。Authorization: Bearer で渡す。 */

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isBoardConfigured) return NextResponse.json({ error: "準備中です" }, { status: 503 });
  if (!isAdmin(request)) return NextResponse.json({ error: "合言葉が違います" }, { status: 401 });
  const posts = (await listAll()).map((p) => ({
    id: p.id,
    text: p.text,
    name: p.name,
    status: p.status,
    review: p.review,
    createdAt: p.createdAt,
    doneAt: p.doneAt,
  }));
  return NextResponse.json({ posts }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!isBoardConfigured) return NextResponse.json({ error: "準備中です" }, { status: 503 });
  if (!isAdmin(request)) return NextResponse.json({ error: "合言葉が違います" }, { status: 401 });
  const body = (await request.json().catch(() => ({}))) as { id?: unknown; action?: unknown };
  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action;
  if (!id || (action !== "approve" && action !== "hide" && action !== "delete")) {
    return NextResponse.json({ error: "操作の内容が不正です" }, { status: 400 });
  }
  const ok = await moderate(id, action);
  return ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "見つかりません" }, { status: 404 });
}
