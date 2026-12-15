"use client";

import { useCallback, useEffect, useState } from "react";

/* ============================================================
   やってみたいボード／やってみたボード。

   ・Hub に来た人が「やってみたい」を投稿する
   ・運営が確認してからボードに載る（確認待ちのあいだは本人にだけ見える）
   ・本人が「やってみた！」を押すと、やってみたボードへ移る
   ・達成率＝やってみた ÷ 全体 を、載っている件数から自動で出す

   本人かどうかは、投稿時に受け取る合言葉をこのブラウザに保存して確かめる。
   ログインは無い。別の端末からは「やってみた」に変えられない。
   ============================================================ */

type Post = { id: string; text: string; name: string; status: "want" | "done"; createdAt: string; doneAt?: string };
type Mine = { id: string; token: string; text: string; createdAt: string };
type MineState = Mine & { review?: "pending" | "approved" | "hidden"; status?: "want" | "done" };

const STORAGE_KEY = "hub-board-mine";
const TEXT_MAX = 140;
const NAME_MAX = 20;

/** hub.moments-share.com では /api/board/、Preview の /hub/ 配下では /hub/api/board/ */
function apiBase() {
  return window.location.pathname.startsWith("/hub") ? "/hub/api/board/" : "/api/board/";
}

function loadMine(): Mine[] {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

const fmt = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
};

function Card({ post, action }: { post: Post; action?: React.ReactNode }) {
  return (
    <li className="rounded-2xl bg-white p-5 shadow-sm">
      <p className="text-[16px] font-bold leading-[1.7] text-charcoal">{post.text}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 text-[12px] text-charcoal/60">
        <span>{post.name || "匿名"}</span>
        <span>{fmt(post.createdAt)}</span>
        {post.status === "done" && post.doneAt && <span className="font-bold text-hub-ink">{fmt(post.doneAt)} やってみた！</span>}
      </p>
      {action}
    </li>
  );
}

export function HubBoard() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [loadError, setLoadError] = useState<"" | "notReady" | "error">("");
  const [mine, setMine] = useState<MineState[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch(apiBase(), { cache: "no-store" });
      if (res.status === 503) return setLoadError("notReady");
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { posts: Post[] };
      setPosts(data.posts);
      setLoadError("");
    } catch {
      setLoadError("error");
    }
  }, []);

  const refreshMine = useCallback(async () => {
    const list = loadMine();
    const states = await Promise.all(
      list.map(async (m) => {
        try {
          const res = await fetch(`${apiBase()}${m.id}/`, { headers: { "x-board-token": m.token }, cache: "no-store" });
          if (!res.ok) return { ...m };
          const { post } = (await res.json()) as { post: { review: MineState["review"]; status: MineState["status"] } };
          return { ...m, review: post.review, status: post.status };
        } catch {
          return { ...m };
        }
      }),
    );
    setMine(states);
  }, []);

  useEffect(() => {
    // 画面を開いたときに一度だけ読み込む
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
    void refreshMine();
  }, [refresh, refreshMine]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    setSending(true);
    setMessage(null);
    try {
      const res = await fetch(apiBase(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, name, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { id?: string; token?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "送信できませんでした");
      if (data.id && data.token) {
        const entry: Mine = { id: data.id, token: data.token, text, createdAt: new Date().toISOString() };
        localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...loadMine()].slice(0, 50)));
      }
      setText("");
      setMessage({ kind: "ok", text: "受け付けました。運営が確認してから、ボードに載ります。" });
      void refreshMine();
    } catch (err) {
      setMessage({ kind: "error", text: err instanceof Error ? err.message : "送信できませんでした" });
    } finally {
      setSending(false);
    }
  }

  async function markDone(m: MineState) {
    const res = await fetch(`${apiBase()}${m.id}/`, { method: "POST", headers: { "x-board-token": m.token } });
    if (res.ok) {
      void refresh();
      void refreshMine();
    }
  }

  const want = (posts ?? []).filter((p) => p.status === "want");
  const done = (posts ?? []).filter((p) => p.status === "done");
  const total = want.length + done.length;
  const rate = total > 0 ? Math.round((done.length / total) * 100) : null;
  const mineById = new Map(mine.map((m) => [m.id, m]));

  const doneButton = (p: Post) => {
    const m = mineById.get(p.id);
    if (!m || p.status === "done") return undefined;
    return (
      <button
        type="button"
        onClick={() => markDone(m)}
        className="mt-4 rounded-full bg-hub-orange px-5 py-2 text-[13px] font-bold text-charcoal hover:bg-[#f9a53a]"
      >
        やってみた！にする
      </button>
    );
  };

  const pendingMine = mine.filter((m) => m.review === "pending");

  return (
    <div>
      {/* 達成率 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-hub-orange p-6 text-charcoal shadow-sm">
          <p className="text-[13px] font-bold">達成率（やってみた ÷ 全体）</p>
          <p className="mt-2 font-black leading-none tabular-nums" style={{ fontSize: "clamp(44px, 6vw, 72px)" }}>
            {rate === null ? "—" : rate}
            <span className="ml-1 text-[0.4em]">%</span>
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-[13px] font-bold text-charcoal/70">やってみたい</p>
          <p className="mt-2 text-[40px] font-black leading-none tabular-nums text-charcoal">
            {want.length}<span className="ml-1 text-[16px]">件</span>
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-[13px] font-bold text-charcoal/70">やってみた</p>
          <p className="mt-2 text-[40px] font-black leading-none tabular-nums text-charcoal">
            {done.length}<span className="ml-1 text-[16px]">件</span>
          </p>
        </div>
      </div>

      {loadError === "notReady" && (
        <p className="mt-6 rounded-2xl bg-white p-5 text-[14px] text-charcoal/75">
          ボードは準備中です。もうしばらくお待ちください。
        </p>
      )}
      {loadError === "error" && (
        <p className="mt-6 rounded-2xl bg-white p-5 text-[14px] text-charcoal/75">
          読み込めませんでした。時間をおいて、ページを開き直してください。
        </p>
      )}

      {/* 投稿 */}
      <form onSubmit={submit} className="mt-10 rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-[20px] font-bold text-charcoal">あなたの「やってみたい」を書く</h2>
        <p className="mt-2 text-[13px] leading-[1.9] text-charcoal/70">
          運営が確認してから、ボードに載ります。お名前は任意です（ニックネーム可）。
          個人を特定できる情報や連絡先は書かないでください。
        </p>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <label htmlFor="board-text" className="mt-5 block text-[13px] font-bold text-charcoal/80">
          やってみたいこと（{TEXT_MAX}文字まで）
        </label>
        <textarea
          id="board-text"
          required
          minLength={2}
          maxLength={TEXT_MAX}
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={sending || loadError === "notReady"}
          placeholder="例：西尾の食材でお菓子のネット販売を始めてみたい"
          className="mt-2 w-full resize-y rounded-xl border border-charcoal/25 px-4 py-3 text-[16px] leading-[1.8] focus:border-hub-cyan"
        />
        <p className="mt-1 text-right text-[12px] tabular-nums text-charcoal/55">{text.length} / {TEXT_MAX}</p>
        <label htmlFor="board-name" className="mt-3 block text-[13px] font-bold text-charcoal/80">
          お名前・ニックネーム（任意・{NAME_MAX}文字まで）
        </label>
        <input
          id="board-name"
          maxLength={NAME_MAX}
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={sending || loadError === "notReady"}
          className="mt-2 w-full rounded-xl border border-charcoal/25 px-4 py-3 text-[16px] sm:max-w-sm"
        />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={sending || loadError === "notReady"}
            className="rounded-full bg-hub-orange px-8 py-3 text-[15px] font-bold text-charcoal shadow-sm hover:bg-[#f9a53a] disabled:opacity-50"
          >
            {sending ? "送信中…" : "投稿する"}
          </button>
          {message && (
            <p role="status" className={`text-[14px] font-bold ${message.kind === "ok" ? "text-hub-cyan" : "text-[#b42318]"}`}>
              {message.text}
            </p>
          )}
        </div>
        {pendingMine.length > 0 && (
          <div className="mt-6 border-t border-charcoal/10 pt-5">
            <p className="text-[13px] font-bold text-charcoal/70">確認待ちのあなたの投稿（あなたにだけ見えています）</p>
            <ul className="mt-3 space-y-2 text-[14px] text-charcoal/80">
              {pendingMine.map((m) => (
                <li key={m.id} className="rounded-xl bg-hub-bg px-4 py-3">{m.text}</li>
              ))}
            </ul>
          </div>
        )}
      </form>

      {/* ボード */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section aria-labelledby="want-heading">
          <h2 id="want-heading" className="flex items-baseline gap-3 text-[22px] font-bold text-charcoal">
            やってみたいボード <span className="text-[14px] text-charcoal/60">{want.length}件</span>
          </h2>
          {posts && want.length === 0 && (
            <p className="mt-4 rounded-2xl bg-white/70 p-5 text-[14px] text-charcoal/65">まだ載っている投稿はありません。最初の「やってみたい」をどうぞ。</p>
          )}
          <ul className="mt-4 space-y-3">
            {want.map((p) => <Card key={p.id} post={p} action={doneButton(p)} />)}
          </ul>
        </section>
        <section aria-labelledby="done-heading">
          <h2 id="done-heading" className="flex items-baseline gap-3 text-[22px] font-bold text-charcoal">
            やってみたボード <span className="text-[14px] text-charcoal/60">{done.length}件</span>
          </h2>
          {posts && done.length === 0 && (
            <p className="mt-4 rounded-2xl bg-white/70 p-5 text-[14px] text-charcoal/65">「やってみた！」になった投稿が、ここに並びます。</p>
          )}
          <ul className="mt-4 space-y-3">
            {done.map((p) => <Card key={p.id} post={p} />)}
          </ul>
        </section>
      </div>
    </div>
  );
}
