"use client";

import { useState } from "react";

/* 運営の確認画面。合言葉（HUB_BOARD_ADMIN_TOKEN）を入れて開く。
   合言葉はブラウザに保存しない。開くたびに入れる。 */

type AdminPost = {
  id: string;
  text: string;
  name: string;
  status: "want" | "done";
  review: "pending" | "approved" | "hidden";
  createdAt: string;
};

const reviewLabel = { pending: "確認待ち", approved: "掲載中", hidden: "非表示" } as const;

function apiBase() {
  return window.location.pathname.startsWith("/hub") ? "/hub/api/board/admin/" : "/api/board/admin/";
}

export function HubBoardAdmin() {
  const [token, setToken] = useState("");
  const [posts, setPosts] = useState<AdminPost[] | null>(null);
  const [error, setError] = useState("");

  async function load(t = token) {
    setError("");
    const res = await fetch(apiBase(), { headers: { Authorization: `Bearer ${t}` }, cache: "no-store" });
    const data = (await res.json().catch(() => ({}))) as { posts?: AdminPost[]; error?: string };
    if (!res.ok) {
      setPosts(null);
      return setError(data.error || "読み込めませんでした");
    }
    setPosts(data.posts ?? []);
  }

  async function act(id: string, action: "approve" | "hide" | "delete") {
    if (action === "delete" && !confirm("この投稿を削除します。元に戻せません。よろしいですか？")) return;
    const res = await fetch(apiBase(), {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ id, action }),
    });
    if (!res.ok) setError("操作できませんでした");
    await load();
  }

  const sorted = [...(posts ?? [])].sort((a, b) =>
    a.review === b.review ? b.createdAt.localeCompare(a.createdAt) : a.review === "pending" ? -1 : b.review === "pending" ? 1 : 0,
  );

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void load();
        }}
        className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-5"
      >
        <label className="flex-1 text-[13px] font-bold text-charcoal/80">
          合言葉
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="mt-2 block w-full rounded-xl border border-charcoal/25 px-4 py-2.5 text-[15px]"
          />
        </label>
        <button type="submit" className="rounded-full bg-hub-orange px-6 py-2.5 text-[14px] font-bold">開く</button>
      </form>
      {error && <p role="alert" className="mt-4 text-[14px] font-bold text-[#b42318]">{error}</p>}

      {posts && (
        <ul className="mt-6 space-y-3">
          {sorted.length === 0 && <li className="text-[14px] text-charcoal/65">投稿はまだありません。</li>}
          {sorted.map((p) => (
            <li key={p.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-[12px] font-bold text-charcoal/60">
                {reviewLabel[p.review]} ・ {p.status === "done" ? "やってみた" : "やってみたい"} ・{" "}
                {new Date(p.createdAt).toLocaleString("ja-JP")} ・ {p.name || "匿名"}
              </p>
              <p className="mt-2 text-[16px] leading-[1.7] text-charcoal">{p.text}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-[13px] font-bold">
                {p.review !== "approved" && (
                  <button onClick={() => act(p.id, "approve")} className="rounded-full bg-hub-orange px-4 py-1.5">掲載する</button>
                )}
                {p.review !== "hidden" && (
                  <button onClick={() => act(p.id, "hide")} className="rounded-full border border-charcoal/30 px-4 py-1.5">非表示にする</button>
                )}
                <button onClick={() => act(p.id, "delete")} className="rounded-full border border-[#b42318]/40 px-4 py-1.5 text-[#b42318]">削除</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
