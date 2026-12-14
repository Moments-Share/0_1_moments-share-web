import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/* ============================================================
   やってみたいボードの保存先。

   Upstash Redis（Vercel の Marketplace から無料枠で作れる）の REST API を
   fetch で直接たたく。追加のパッケージは入れていない。

   必要な環境変数（Vercel → Settings → Environment Variables）:
     KV_REST_API_URL / KV_REST_API_TOKEN
       … Vercel で Upstash を連携すると自動で入る名前。
         UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN でもよい
     HUB_BOARD_ADMIN_TOKEN
       … 運営の確認画面（/admin/）に入るための合言葉。長いランダムな文字列にする

   保存先が設定されていないとき:
     本番ではボードに「準備中」と出し、投稿も受け付けない。
     手元の開発（npm run dev）ではメモリに置く（再起動で消える）。

   データの形：投稿は1つのハッシュ（hubboard:posts）に id → JSON で入れる。
   件数が数千を超えるまでは、これで十分。
   ============================================================ */

export type BoardStatus = "want" | "done";
export type BoardReview = "pending" | "approved" | "hidden";

export type BoardPost = {
  id: string;
  text: string;
  name: string;
  status: BoardStatus;
  review: BoardReview;
  createdAt: string;
  doneAt?: string;
  /** 本人だけが「やってみた」に変えられるよう、合言葉のハッシュを持つ。本体は保存しない */
  tokenHash: string;
};

/** 一般に見せる形。合言葉のハッシュや確認状態は出さない */
export type PublicBoardPost = Pick<BoardPost, "id" | "text" | "name" | "status" | "createdAt" | "doneAt">;

export const TEXT_MAX = 140;
export const NAME_MAX = 20;

const KEY = "hubboard:posts";

const REDIS_URL = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").trim();
const REDIS_TOKEN = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
const useRedis = REDIS_URL !== "" && REDIS_TOKEN !== "";
const useMemory = !useRedis && process.env.NODE_ENV !== "production";

/** 保存先が使える状態か */
export const isBoardConfigured = useRedis || useMemory;

/* ---------- 手元開発用のメモリ保存 ---------- */
const memory = globalThis as unknown as {
  __hubBoard?: Map<string, string>;
  __hubBoardRate?: Map<string, number[]>;
};
memory.__hubBoard ??= new Map();
memory.__hubBoardRate ??= new Map();

async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`保存先から ${res.status} が返りました`);
  const data = (await res.json()) as { result?: unknown; error?: string };
  if (data.error) throw new Error(data.error);
  return data.result;
}

async function readAll(): Promise<BoardPost[]> {
  let values: string[] = [];
  if (useRedis) {
    // HVALS は値の配列を返す
    values = ((await redis(["HVALS", KEY])) as string[] | null) ?? [];
  } else if (useMemory) {
    values = [...memory.__hubBoard!.values()];
  }
  const posts: BoardPost[] = [];
  for (const v of values) {
    try {
      posts.push(JSON.parse(v) as BoardPost);
    } catch {
      // 壊れた行は飛ばす
    }
  }
  return posts.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function readOne(id: string): Promise<BoardPost | null> {
  let v: string | null = null;
  if (useRedis) v = (await redis(["HGET", KEY, id])) as string | null;
  else if (useMemory) v = memory.__hubBoard!.get(id) ?? null;
  return v ? (JSON.parse(v) as BoardPost) : null;
}

async function writeOne(post: BoardPost) {
  const v = JSON.stringify(post);
  if (useRedis) await redis(["HSET", KEY, post.id, v]);
  else if (useMemory) memory.__hubBoard!.set(post.id, v);
}

async function deleteOne(id: string) {
  if (useRedis) await redis(["HDEL", KEY, id]);
  else if (useMemory) memory.__hubBoard!.delete(id);
}

const hash = (s: string) => createHash("sha256").update(s).digest("hex");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function toPublic(p: BoardPost): PublicBoardPost {
  return { id: p.id, text: p.text, name: p.name, status: p.status, createdAt: p.createdAt, doneAt: p.doneAt };
}

/** ボードに出す投稿（運営が承認したものだけ） */
export async function listApproved(): Promise<PublicBoardPost[]> {
  return (await readAll()).filter((p) => p.review === "approved").map(toPublic);
}

/** 運営用。確認待ち・非表示も含めた全件 */
export async function listAll(): Promise<BoardPost[]> {
  return readAll();
}

/** 新しい投稿。確認待ち（pending）で保存し、本人用の合言葉を返す */
export async function createPost(text: string, name: string) {
  const id = randomBytes(9).toString("base64url");
  const token = randomBytes(18).toString("base64url");
  const post: BoardPost = {
    id,
    text,
    name,
    status: "want",
    review: "pending",
    createdAt: new Date().toISOString(),
    tokenHash: hash(token),
  };
  await writeOne(post);
  return { id, token };
}

/** 本人が「やってみた」に変える。新しい文章は受け付けないので、再確認は要らない */
export async function markDone(id: string, token: string) {
  const post = await readOne(id);
  if (!post || !safeEqual(post.tokenHash, hash(token))) return "forbidden" as const;
  if (post.status === "done") return toPublic(post);
  post.status = "done";
  post.doneAt = new Date().toISOString();
  await writeOne(post);
  return toPublic(post);
}

/** 本人用。自分の投稿が今どの状態かを返す（確認待ちかどうか） */
export async function getOwnStatus(id: string, token: string) {
  const post = await readOne(id);
  if (!post || !safeEqual(post.tokenHash, hash(token))) return null;
  return { ...toPublic(post), review: post.review };
}

/** 運営の操作 */
export async function moderate(id: string, action: "approve" | "hide" | "delete") {
  if (action === "delete") {
    await deleteOne(id);
    return true;
  }
  const post = await readOne(id);
  if (!post) return false;
  post.review = action === "approve" ? "approved" : "hidden";
  await writeOne(post);
  return true;
}

/** 運営の合言葉の確認 */
export function isAdmin(request: Request) {
  const expected = (process.env.HUB_BOARD_ADMIN_TOKEN ?? "").trim();
  if (expected.length < 16) return false; // 短い合言葉では開けない
  const got = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  return got !== "" && safeEqual(hash(got), hash(expected));
}

/**
 * 連続投稿の制限。同じ接続元から 10分に3件まで。
 * 接続元の IP はハッシュにして数えるだけで、保存はしない（10分で消える）。
 */
export async function allowPost(ip: string) {
  const key = `hubboard:rate:${hash(ip).slice(0, 32)}`;
  const LIMIT = 3;
  const WINDOW_SEC = 600;
  if (useRedis) {
    const n = (await redis(["INCR", key])) as number;
    if (n === 1) await redis(["EXPIRE", key, WINDOW_SEC]);
    return n <= LIMIT;
  }
  const now = Date.now();
  const list = (memory.__hubBoardRate!.get(key) ?? []).filter((t) => now - t < WINDOW_SEC * 1000);
  list.push(now);
  memory.__hubBoardRate!.set(key, list);
  return list.length <= LIMIT;
}
