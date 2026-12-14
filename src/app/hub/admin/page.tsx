import type { Metadata } from "next";
import { HubBoardAdmin } from "@/components/hub/HubBoardAdmin";

/* 運営用：やってみたいボードの投稿を確認して、掲載・非表示・削除する。
   検索に出さない。合言葉（HUB_BOARD_ADMIN_TOKEN）がないと中身は見えない */

export const metadata: Metadata = {
  title: "ボードの確認（運営用）",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main id="main-content" className="px-5 py-12 md:px-8">
      <div className="mx-auto max-w-[900px]">
        <h1 className="text-[24px] font-bold text-charcoal">やってみたいボード：投稿の確認</h1>
        <p className="mt-3 text-[14px] leading-[1.9] text-charcoal/70">
          確認待ちの投稿が上に並びます。「掲載する」を押すと、ボードに出ます（反映まで最大30秒ほど）。
        </p>
        <div className="mt-8">
          <HubBoardAdmin />
        </div>
      </div>
    </main>
  );
}
