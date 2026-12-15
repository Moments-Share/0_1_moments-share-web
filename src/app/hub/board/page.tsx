import type { Metadata } from "next";
import { HubHeader } from "@/components/hub/HubHeader";
import { HubFooter } from "@/components/hub/HubFooter";
import { HubBoard } from "@/components/hub/HubBoard";
import { hub, HUB_ORIGIN } from "@/lib/hub";

const title = `やってみたいボード｜${hub.name}（西尾市）`;
const description = `${hub.name}に来てくれた人の「やってみたい」と「やってみた」を集めたボード。どれだけ実現したかを達成率で公開しています。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${HUB_ORIGIN}/board/` },
  openGraph: { title, description, url: `${HUB_ORIGIN}/board/`, siteName: hub.name, type: "website", locale: "ja_JP" },
};

export default function BoardPage() {
  return (
    <>
      <HubHeader base="../" />
      <main id="main-content" className="px-5 pb-20 pt-10 md:px-8 md:pt-14">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[12px] font-bold tracking-[0.18em] text-hub-cyan">BOARD</p>
          <h1 className="mt-2 font-black leading-[1.3] text-charcoal" style={{ fontSize: "clamp(28px, 4.4vw, 48px)" }}>
            「やってみたい」を、「やってみる」へ。
          </h1>
          <p className="mt-4 max-w-[40em] text-[15px] leading-[2] text-charcoal/80 md:text-[16px]">
            {hub.name}に来てくれた人の「やってみたい」を集めています。
            やってみたら、投稿した本人が「やってみた！」に変えられます。
          </p>
          <div className="mt-10">
            <HubBoard />
          </div>
        </div>
      </main>
      <HubFooter base="../" />
    </>
  );
}
