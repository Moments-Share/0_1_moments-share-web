# 2.4.0 Hub（hub.moments-share.com）公開手順

RYU さんが行う作業です。上から順に進めてください。

## 1. Vercel の設定を確認する（マージ前）
1. Vercel → プロジェクト → Settings → Build and Deployment を開く。
2. **Output Directory** が `out` に手動で指定されていたら、上書きをオフにして既定値に戻す。
   静的書き出し（output: "export"）をやめたため、`out` のままだとビルドが失敗します。
3. PR の Preview デプロイが成功していることを確かめる。
   Preview では `https://<previewのURL>/hub/` で hub のページを確認できます。

## 2. ボードの保存先（Upstash Redis）を作る
1. Vercel → プロジェクト → Storage（または Marketplace）→ **Upstash for Redis** を選び、無料プランで作成する。
2. このプロジェクトに接続する。環境変数 `KV_REST_API_URL` と `KV_REST_API_TOKEN` が自動で入ります。
3. Settings → Environment Variables に **`HUB_BOARD_ADMIN_TOKEN`** を追加する（Production と Preview）。
   - 値は16文字以上のランダムな文字列にする（例：パスワード生成ツールで32文字）。
   - これが運営の確認画面（`https://hub.moments-share.com/admin/`）の合言葉になります。人に共有しないでください。
4. 環境変数を入れたあとは、再デプロイ（Redeploy）すると反映されます。

保存先が未設定のあいだは、ボードに「準備中」と表示され、投稿は受け付けません。

## 3. main にマージする
PR の内容を確認してマージ → 本番デプロイ。

## 4. Vercel にドメインを追加する
1. Vercel → プロジェクト → Settings → Domains → **Add** に `hub.moments-share.com` を入力する。
2. 「Connect to an environment」は **Production** のまま。リダイレクト設定はしない。
3. 画面に出る DNS の設定値（ふつうは `CNAME` → `cname.vercel-dns.com`）を控える。

## 5. DNS を設定する（ドメインを管理している会社の管理画面）
moments-share.com の DNS を管理している所（Xserver など）で、次のレコードを追加します。

| 種別 | ホスト名 | 値 |
|---|---|---|
| CNAME | `hub` | Vercel の画面に出た値（例：`cname.vercel-dns.com`） |

- 反映には数分〜数時間かかります。Vercel の Domains 画面で「Valid Configuration」になれば完了です。
- SSL 証明書は Vercel が自動で発行します。

## 6. 公開後の確認
- `https://hub.moments-share.com/` で 2.4.0 Hub のトップが出る
- `https://hub.moments-share.com/board/` でボードが出る
- `https://moments-share.com/hub/` が `https://hub.moments-share.com/` へ転送される
- フォームを1件テスト送信し、Formspree の通知メールの件名が「【2.4.0 Hub】」で始まる
- ボードにテスト投稿 → `/admin/` で「掲載する」→ ボードに出る → テスト投稿を削除する

## 7. 検索エンジンに知らせる
1. Google Search Console で **URLプレフィックス** `https://hub.moments-share.com/` を追加する
   （moments-share.com をドメインプロパティで登録済みなら、追加しなくても計測されます）。
2. サイトマップ `https://hub.moments-share.com/sitemap.xml` を送信する。
3. Googleビジネスプロフィールに 2.4.0 Hub の Webサイトとして `https://hub.moments-share.com/` を登録する。

## 決まったら直す場所
- 料金・プラン・FAQ・電話・LINE・読み方：`src/lib/hub.ts`（【要確認：…】の部分）
- 写真：`public/photos/50_hub_exterior.jpg` / `51_hub_interior.jpg` / `52_hub_workspace.jpg` を置いてビルドし直す
- 地図を埋め込みたいとき：`vercel.json` の CSP の `frame-src` に `https://www.google.com` を足す
