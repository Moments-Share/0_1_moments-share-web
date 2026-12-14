import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 以前は output: "export"（全ページを静的HTMLで書き出す）だった。
     2.4.0 Hub（hub.moments-share.com）をホスト名で切り替える src/proxy.ts と、
     やってみたいボードの投稿を受け取る API を動かすために外した。
     ページ自体はこれまで通りビルド時にHTMLを作るので、表示の速さは変わらない。 */
  // 各ページのURLを `/about/` の形にそろえる（以前からの形を維持）
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  /* public/ に置いた静的HTML（例：/seminar/nishio-20261210/index.html）を、
     これまで通りフォルダのURL（/seminar/nishio-20261210/）で開けるようにする。
     静的書き出しのときはホスト側が index.html を返していたが、今は Next.js が返すため */
  async rewrites() {
    return [{ source: "/seminar/:slug/", destination: "/seminar/:slug/index.html" }];
  },
  experimental: {
    /* ルートレイアウトが (site) と hub の2つになったため、
       どのルートにも当たらないURLの404は app/global-not-found.tsx が受ける */
    globalNotFound: true,
  },
};

export default nextConfig;
