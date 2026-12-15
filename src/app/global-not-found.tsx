import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import NotFound from "./(site)/not-found";
import { Footer } from "@/components/ui/Footer";

/* どのルートにも当たらないURLの404。
   ルートレイアウトが (site) と hub の2つに分かれたため、
   レイアウトを通らないこのファイルが受ける（next.config.ts の globalNotFound）。
   中身は (site)/not-found.tsx をそのまま使う。
   hub.moments-share.com で存在しないURLを開いた場合は、proxy が /hub 配下へ
   書き換えたうえでここに来るので、会社サイトの404が出る（行き先はトップ等）。 */

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ページが見つかりません｜Moments Share合同会社",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.className} min-h-full antialiased`}>
        <NotFound />
        <Footer />
      </body>
    </html>
  );
}
