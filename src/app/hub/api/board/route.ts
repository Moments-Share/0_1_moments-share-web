import { NextResponse } from "next/server";
import {
  allowPost,
  createPost,
  isBoardConfigured,
  listApproved,
  NAME_MAX,
  TEXT_MAX,
} from "@/lib/hub-board-store";

/* やってみたいボード：一覧の取得（GET）と、新しい投稿（POST）。
   hub.moments-share.com/api/board/ で呼ばれ、proxy がここへ書き換える。 */

export const dynamic = "force-dynamic";

const notReady = () =>
  NextResponse.json({ error: "ボードは準備中です" }, { status: 503 });

export async function GET() {
  if (!isBoardConfigured) return notReady();
  try {
    const posts = await listApproved();
    return NextResponse.json(
      { posts },
      { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } },
    );
  } catch {
    return NextResponse.json({ error: "読み込めませんでした" }, { status: 500 });
  }
}

/** 改行・前後の空白・制御文字を整える */
function clean(v: unknown, max: number) {
  if (typeof v !== "string") return "";
  return v
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  if (!isBoardConfigured) return notReady();

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "送信内容を読み取れませんでした" }, { status: 400 });
  }

  // 自動投稿よけ。人には見えない欄が埋まっていたら、受け付けたふりをして捨てる
  if (typeof body.website === "string" && body.website !== "") {
    return NextResponse.json({ ok: true, id: "", token: "" });
  }

  const text = clean(body.text, TEXT_MAX + 1);
  const name = clean(body.name, NAME_MAX + 1);
  if (text.length < 2) {
    return NextResponse.json({ error: "やってみたいことを書いてください" }, { status: 400 });
  }
  if (text.length > TEXT_MAX || name.length > NAME_MAX) {
    return NextResponse.json({ error: "文字数が多すぎます" }, { status: 400 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  try {
    if (!(await allowPost(ip))) {
      return NextResponse.json(
        { error: "短い時間にたくさん投稿されています。少し時間をおいてお試しください" },
        { status: 429 },
      );
    }
    const { id, token } = await createPost(text, name);
    return NextResponse.json({ ok: true, id, token }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "保存できませんでした" }, { status: 500 });
  }
}
