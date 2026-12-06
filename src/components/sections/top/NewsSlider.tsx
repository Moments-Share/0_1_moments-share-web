"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/* ============================================================
   お知らせカードを横に並べ、少しずつ送って見られるようにする。

   ・スクロール自体はブラウザの横スクロール（scroll-snap）に任せる。
     スマホは指でスワイプ、PCはトラックパッドでもボタンでも送れる。
   ・右端に次のカードを少しだけ見せて、「まだ続きがある」ことを伝える。
   ・ボタンは1枚ぶんずつ送る。端まで来たら押せなくする。
   ============================================================ */

export function NewsSlider({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    /* カード1枚ぶん（＋すき間）送る */
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const width = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * width, behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/25 text-[18px] text-charcoal transition-colors hover:border-deep-green hover:text-deep-green disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <div
        ref={track}
        onScroll={update}
        className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:-mx-10 md:gap-8 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
        aria-label="お知らせ一覧（横にスクロールできます）"
        role="region"
        tabIndex={0}
      >
        {children}
      </div>

      <div className="mt-8 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={atStart}
          className={btn}
          aria-label="前のお知らせ"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={atEnd}
          className={btn}
          aria-label="次のお知らせ"
        >
          →
        </button>
      </div>
    </div>
  );
}
