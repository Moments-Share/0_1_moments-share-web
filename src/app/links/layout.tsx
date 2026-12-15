import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import "./links.css";
import { Analytics } from "@/components/ui/Analytics";

/* ============================================================
   リンク集（/links/）のルートレイアウト。
   名刺のQRコードやSNSのプロフィール欄から開かれるページ。
   リンク集として迷わせないため、会社サイトのヘッダー・フッターは出さない。

   名刺のQRコードがこのURL（https://moments-share.com/links/）を指している。
   フォルダ名を変えるとQRが使えなくなるので変えないこと。
   ============================================================ */

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const title = "リンク集｜Moments Share合同会社";
const description =
  "Moments Share合同会社（愛知県西尾市）のリンク集。業務効率化（DX・AX）支援のCore Shift、YouTube、地域プロデュースのプロジェクトへ。";

export const metadata: Metadata = {
  metadataBase: new URL("https://moments-share.com"),
  title,
  description,
  alternates: { canonical: "https://moments-share.com/links/" },
  // 会社トップと内容が重なるので検索結果には出さない
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    locale: "ja_JP",
    type: "website",
    url: "https://moments-share.com/links/",
    siteName: "Moments Share合同会社",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function LinksLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.className} min-h-full antialiased bg-[#f5f7fa] text-[#1A274B]`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
