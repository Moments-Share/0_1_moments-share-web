import { HubHeader } from "@/components/hub/HubHeader";
import { HubFooter } from "@/components/hub/HubFooter";
import { HubApplyForm } from "@/components/hub/HubApplyForm";
import { TbdText } from "@/components/hub/Tbd";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { faqJsonLd } from "@/components/ui/FaqSection";
import { compareRows, flow, hub, hubFaqs, plans, TBD } from "@/lib/hub";

/* ============================================================
   2.4.0 Hub トップ（hub.moments-share.com/）。
   このページ1枚で、申込まで決められることを最優先にしている。
   順番：最初の画面 → プランと料金 → 利用の流れ → やってみたいボード
         → よくある質問 → 場所と写真 → 申込フォーム
   中身の文字・料金は lib/hub.ts にまとめてある。
   ============================================================ */

const can = ["法人登記", "名刺・Webサイトへの住所記載", "郵便物の受け取り・転送", "コワーキング（2027年4月〜予定）"];

function SectionTitle({ en, children }: { en: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[12px] font-bold tracking-[0.18em] text-hub-cyan">{en}</p>
      <h2 className="mt-2 font-bold leading-[1.35] tracking-[-0.01em] text-charcoal" style={{ fontSize: "clamp(24px, 3vw, 36px)" }}>
        {children}
      </h2>
    </div>
  );
}

export default function HubTop() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(hubFaqs)) }} />
      <HubHeader />
      <main id="main-content">
        {/* ===== 最初の画面 ===== */}
        <section className="px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-16">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div>
              {hub.preOpening && (
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-bold text-charcoal">
                  <span className="whitespace-nowrap rounded-full bg-hub-orange px-4 py-1.5">先行申込受付中</span>
                  <span className="font-medium text-charcoal/75">コワーキングは{hub.opening}オープン</span>
                </p>
              )}
              <h1 className="mt-6 font-black leading-[1.3] tracking-[-0.02em] text-charcoal" style={{ fontSize: "clamp(30px, 5vw, 56px)" }}>
                西尾市本町の住所で、
                <br />
                法人登記できます。
              </h1>
              <p className="mt-5 text-[16px] leading-[2] text-charcoal/80 md:text-[17px]">
                {hub.name}は、愛知県西尾市本町のバーチャルオフィス・コワーキングスペースです。
                <br className="hidden md:block" />
                コンセプトは「{hub.tagline}」。西尾で始める人の、最初の拠点になります。
              </p>

              <div className="mt-7 rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-[13px] font-bold text-charcoal/65">料金の目安</p>
                <p className="mt-1 text-[20px] font-bold text-charcoal">
                  月額 <TbdText text={TBD("料金")} /> から
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2 text-[14px] text-charcoal/85 sm:grid-cols-2">
                  {can.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span aria-hidden className="mt-[0.35em] inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-hub-orange" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a href="#apply" className="rounded-full bg-hub-orange px-9 py-4 text-[16px] font-bold text-charcoal shadow-sm transition-colors hover:bg-[#f9a53a]">
                  {hub.preOpening ? "先行申込をする →" : "申し込む →"}
                </a>
                <a href="#plans" className="text-[14px] font-bold text-charcoal/75 underline underline-offset-4 hover:text-charcoal">
                  プランと料金を見る
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-sm">
              <SitePhoto name="hubExterior" sizes="(max-width: 1024px) 100vw, 45vw" priority />
            </div>
          </div>
        </section>

        {/* ===== プランと料金 ===== */}
        <section id="plans" className="scroll-mt-20 px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle en="PLANS">プランと料金</SectionTitle>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((p) => (
                <li key={p.id} className="flex flex-col rounded-3xl bg-white p-6 shadow-sm">
                  <h3 className="text-[18px] font-bold text-charcoal">{p.name}</h3>
                  <p className="mt-3 flex-1 text-[14px] leading-[1.9] text-charcoal/75">{p.summary}</p>
                  <p className="mt-4 text-[15px] font-bold text-charcoal">
                    月額 <TbdText text={p.price} />
                  </p>
                </li>
              ))}
            </ul>

            {/* 比較表。スマホでは横にスクロールできるようにする */}
            <div className="mt-8 overflow-x-auto rounded-3xl bg-white p-2 shadow-sm md:p-4">
              <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                <caption className="sr-only">プランの比較</caption>
                <thead>
                  <tr>
                    <th scope="col" className="w-[22%] p-3 text-[12px] font-bold text-charcoal/60">項目</th>
                    {plans.map((p) => (
                      <th key={p.id} scope="col" className="p-3 font-bold text-charcoal">
                        <span className="inline-block rounded-full bg-hub-orange-soft px-3 py-1">{p.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.label} className="border-t border-charcoal/10">
                      <th scope="row" className="p-3 font-bold text-charcoal/80">{row.label}</th>
                      {plans.map((p) => (
                        <td key={p.id} className="p-3 text-charcoal/85">
                          {row.values[p.id] === "○" ? (
                            <span className="font-bold text-hub-ink" aria-label="あり">○</span>
                          ) : (
                            <TbdText text={row.values[p.id]} />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12px] text-charcoal/60">料金はすべて <TbdText text={TBD("税込／税別の表記")} /></p>
          </div>
        </section>

        {/* ===== 利用の流れ ===== */}
        <section id="flow" className="scroll-mt-20 bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle en="FLOW">利用の流れ</SectionTitle>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
              {flow.map((f) => (
                <li key={f.num} className="rounded-3xl bg-hub-bg p-6">
                  <p className="text-[13px] font-black tabular-nums text-hub-ink">STEP {f.num}</p>
                  <h3 className="mt-2 text-[20px] font-bold text-charcoal">{f.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.9] text-charcoal/80">
                    <TbdText text={f.desc} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== やってみたいボードへの入口 ===== */}
        <section className="px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px] rounded-3xl bg-hub-orange p-8 md:p-12">
            <p className="text-[12px] font-bold tracking-[0.18em] text-charcoal/70">CONCEPT</p>
            <h2 className="mt-2 font-black leading-[1.35] text-charcoal" style={{ fontSize: "clamp(24px, 3.4vw, 40px)" }}>
              {hub.tagline}
            </h2>
            <p className="mt-4 max-w-[40em] text-[15px] leading-[2] text-charcoal/85">
              {hub.name}に来てくれた人の「やってみたい」を、ボードに集めています。
              やってみたら「やってみた！」へ。どれだけ実現したかは、達成率でひと目で分かります。
            </p>
            <a href="board/" className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-[15px] font-bold text-charcoal shadow-sm hover:bg-hub-orange-soft">
              やってみたいボードを見る →
            </a>
          </div>
        </section>

        {/* ===== よくある質問 ===== */}
        <section id="faq" className="scroll-mt-20 bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[900px]">
            <SectionTitle en="FAQ">よくある質問</SectionTitle>
            <div className="mt-8 space-y-3">
              {hubFaqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-hub-bg px-5 open:bg-hub-bg">
                  <summary className="flex cursor-pointer list-none items-start gap-3 py-5 text-[16px] font-bold leading-[1.6] text-charcoal">
                    <span aria-hidden className="text-hub-ink">Q.</span>
                    <span className="flex-1">{f.q}</span>
                    <span aria-hidden className="text-charcoal/60 transition-transform group-open:rotate-45">＋</span>
                  </summary>
                  <p className="flex gap-3 pb-5 text-[15px] leading-[1.95] text-charcoal/80">
                    <span aria-hidden className="font-bold text-charcoal/60">A.</span>
                    <span><TbdText text={f.a} /></span>
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== 場所と写真 ===== */}
        <section id="access" className="scroll-mt-20 px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle en="ACCESS">場所と写真</SectionTitle>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
              <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                <dl className="grid grid-cols-[5.5em_1fr] gap-y-3 text-[15px] leading-[1.8]">
                  <dt className="font-bold text-charcoal/60">住所</dt>
                  <dd className="text-charcoal">〒{hub.postalCode} {hub.address}</dd>
                  <dt className="font-bold text-charcoal/60">オープン</dt>
                  <dd className="text-charcoal">コワーキング {hub.opening}</dd>
                  <dt className="font-bold text-charcoal/60">アクセス</dt>
                  <dd className="text-charcoal"><TbdText text={TBD("最寄り駅・駐車場")} /></dd>
                </dl>
                {/* 地図は埋め込まずリンクにしている。埋め込むには vercel.json の CSP
                    （frame-src）に https://www.google.com を足す必要がある */}
                <a
                  href={hub.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block rounded-full border-2 border-hub-orange bg-hub-orange-soft px-6 py-3 text-[14px] font-bold text-charcoal hover:bg-hub-orange"
                >
                  Googleマップで開く ↗<span className="sr-only">（新しいタブで開きます）</span>
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-3xl"><SitePhoto name="hubInterior" sizes="(max-width: 1024px) 50vw, 30vw" /></div>
                <div className="overflow-hidden rounded-3xl"><SitePhoto name="hubWorkspace" sizes="(max-width: 1024px) 50vw, 30vw" /></div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== 申込・お問い合わせ ===== */}
        <section id="apply" className="scroll-mt-20 bg-hub-orange-soft px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[900px]">
            <SectionTitle en="APPLY">{hub.preOpening ? "先行申込・お問い合わせ" : "申込・お問い合わせ"}</SectionTitle>
            <p className="mt-4 text-[15px] leading-[2] text-charcoal/80">
              プランを選んで送信してください。内容を確認のうえ、メールでご連絡します。「まだ決めていない」「質問だけ」でも大丈夫です。
            </p>
            <div className="mt-8">
              <HubApplyForm />
            </div>

            {/* 電話・LINE の窓口。lib/hub.ts の tel / lineUrl が入ると、ここに出る */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5">
                <p className="text-[13px] font-bold text-charcoal/65">お電話</p>
                <p className="mt-1 text-[16px] font-bold text-charcoal">
                  {hub.tel ? <a href={`tel:${hub.tel.replace(/[^0-9+]/g, "")}`}>{hub.tel}</a> : <TbdText text={TBD("電話番号・受付時間")} />}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5">
                <p className="text-[13px] font-bold text-charcoal/65">LINE</p>
                <p className="mt-1 text-[16px] font-bold text-charcoal">
                  {hub.lineUrl ? (
                    <a href={hub.lineUrl} target="_blank" rel="noopener noreferrer">LINEで相談する ↗</a>
                  ) : (
                    <TbdText text={TBD("LINE公式アカウント")} />
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HubFooter />
    </>
  );
}
