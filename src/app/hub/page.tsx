import Image from "next/image";
import { HubHeader } from "@/components/hub/HubHeader";
import { HubFooter } from "@/components/hub/HubFooter";
import { HubApplyForm } from "@/components/hub/HubApplyForm";
import { TbdText } from "@/components/hub/Tbd";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { faqJsonLd } from "@/components/ui/FaqSection";
import {
  activities,
  COWORKING_DAY_PRICE,
  earlyBird,
  mailRules,
  OFFICE_MONTHLY_PRICE,
  cycle,
  features,
  flow,
  hub,
  hubFaqs,
  plans,
  roles,
  spaces,
  targets,
  TBD,
} from "@/lib/hub";

/* ============================================================
   2.4.0 Hub トップ（hub.moments-share.com/）。

   構成はコンセプト資料（2.4.0 Hub 構想）と、近隣のコワーキング・
   バーチャルオフィスの調査（2026年12月）をもとにしている。
     1 最初の画面   2 コンセプト   3 この場所の役割   4 こんな人へ
     5 主な機能     6 料金         7 空間イメージ     8 挑戦がめぐる流れ
     9 利用の流れ   10 FAQ         11 場所            12 申込
   近隣は「席を貸すだけ」の施設が多く、西尾市内で法人登記をうたう所は
   見つからなかった。そのため、コミュニティ（2〜4・8）を前に出しつつ、
   検索で来る人向けに「住所利用・法人登記」を最初の画面と 5・6 で明示する。
   文字・料金は lib/hub.ts にまとめてある。
   ============================================================ */

function SectionTitle({ num, en, children, lead }: { num: string; en: string; children: React.ReactNode; lead?: string }) {
  return (
    <div className="max-w-[46em]">
      <p className="flex items-baseline gap-3 text-[12px] font-bold tracking-[0.18em] text-hub-cyan">
        <span className="text-[15px] tabular-nums">{num}</span>
        {en}
      </p>
      <h2 className="mt-2 font-bold leading-[1.4] tracking-[-0.01em] text-charcoal" style={{ fontSize: "clamp(24px, 3vw, 36px)" }}>
        {children}
      </h2>
      {lead && <p className="mt-4 text-[15px] leading-[2] text-charcoal/80 md:text-[16px]">{lead}</p>}
    </div>
  );
}

const card = "rounded-3xl bg-white p-6 shadow-sm";

export default function HubTop() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(hubFaqs)) }} />
      <HubHeader />
      <main id="main-content">
        {/* ===== 1 最初の画面 ===== */}
        <section className="px-5 pb-10 pt-10 md:px-8 md:pt-14">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              {hub.preOpening && (
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-bold text-charcoal">
                  <span className="whitespace-nowrap rounded-full bg-hub-orange px-4 py-1.5">先行申込受付中</span>
                  <span className="font-medium text-charcoal/75">{hub.opening}オープン</span>
                </p>
              )}
              <h1 className="mt-6 font-black leading-[1.25] tracking-[-0.02em] text-charcoal" style={{ fontSize: "clamp(36px, 6vw, 68px)" }}>
                {hub.tagline}
              </h1>
              <p className="mt-4 font-bold leading-[1.6] text-charcoal" style={{ fontSize: "clamp(18px, 2.2vw, 24px)" }}>
                {hub.mission}
              </p>
              <p className="mt-5 text-[15px] leading-[2] text-charcoal/80 md:text-[16px]">
                西尾市本町のコワーキング＆コミュニティ拠点。
                <strong className="font-bold text-charcoal">この住所での住所利用・法人登記にも対応予定です。</strong>
              </p>

              <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <dt className="text-[12px] font-bold text-charcoal/60">コワーキング</dt>
                  <dd className="mt-1 text-[16px] font-bold text-charcoal">{COWORKING_DAY_PRICE}<span className="block text-[12px] font-medium text-charcoal/70">学生は無料（期間限定）・入会金不要</span></dd>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <dt className="text-[12px] font-bold text-charcoal/60">住所利用・法人登記</dt>
                  <dd className="mt-1 text-[16px] font-bold text-charcoal">{OFFICE_MONTHLY_PRICE}<span className="block text-[12px] font-medium text-charcoal/70">入会金5,500円（先行申込は0円）</span></dd>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <dt className="text-[12px] font-bold text-charcoal/60">場所</dt>
                  <dd className="mt-1 text-[14px] font-bold leading-[1.6] text-charcoal">{hub.address}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a href="#apply" className="rounded-full bg-hub-orange px-9 py-4 text-[16px] font-bold text-charcoal shadow-sm transition-colors hover:bg-[#f9a53a]">
                  {hub.preOpening ? "先行申込・見学の予約 →" : "申し込む →"}
                </a>
                <a href="#plans" className="text-[14px] font-bold text-charcoal/75 underline underline-offset-4 hover:text-charcoal">
                  料金を見る
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[420px]">
              <Image
                src="/logo/240hub-logo.webp"
                alt="2.4.0 Hub（NISHIO HUB）挑戦が、めぐる。CHALLENGE. CONNECT. CREATE."
                width={640}
                height={708}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* コンセプトのイメージ写真（実際の場所ではない） */}
        <div className="px-5 md:px-8">
          <figure className="mx-auto max-w-[1200px] overflow-hidden rounded-3xl">
            <SitePhoto name="hubConcept" sizes="(max-width: 1200px) 100vw, 1200px" />
            <figcaption className="sr-only">イメージ</figcaption>
          </figure>
          <p className="mx-auto mt-2 max-w-[1200px] text-right text-[11px] text-charcoal/55">※写真はイメージです</p>
        </div>

        {/* ===== 2 コンセプト ===== */}
        <section id="concept" className="scroll-mt-20 px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 lg:grid-cols-2">
            <SectionTitle num="01" en="CONCEPT" lead={hub.concept}>
              挑戦と共創が、めぐる場所。
            </SectionTitle>
            <div className={`${card} space-y-6 md:p-8`}>
              <div>
                <p className="text-[12px] font-bold tracking-[0.16em] text-hub-cyan">VISION</p>
                <p className="mt-1 text-[20px] font-bold leading-[1.6] text-charcoal">{hub.vision}</p>
              </div>
              <div>
                <p className="text-[12px] font-bold tracking-[0.16em] text-hub-cyan">MISSION</p>
                <p className="mt-1 text-[20px] font-bold leading-[1.6] text-hub-ink">{hub.mission}</p>
                <p className="mt-2 text-[14px] leading-[1.9] text-charcoal/75">
                  アイデアだけでもいい。まだ何をしたいか決まっていなくてもいい。ここから、みんなの挑戦がはじまる。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== 3 この場所の役割 ===== */}
        <section className="bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="02" en="ROLE">この場所の役割</SectionTitle>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
              {roles.map((r) => (
                <li key={r.en} className="rounded-3xl bg-hub-bg p-5 text-center">
                  <span
                    aria-hidden
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-[18px] font-black text-white"
                    style={{ backgroundColor: r.color }}
                  >
                    {r.en.slice(0, 2)}
                  </span>
                  <p className="mt-3 text-[13px] font-black tracking-[0.06em] text-charcoal">{r.en}</p>
                  <p className="text-[16px] font-bold text-charcoal">{r.ja}</p>
                  <p className="mt-2 text-[12px] leading-[1.8] text-charcoal/70">{r.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== 4 こんな人へ ===== */}
        <section className="px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="03" en="FOR YOU">いろんな人の挑戦が、ここで出会う。</SectionTitle>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {targets.map((t) => (
                <li key={t.who} className={card}>
                  <p className="text-[17px] font-bold text-charcoal">{t.who}</p>
                  <p className="mt-2 text-[14px] leading-[1.8] text-charcoal/75">{t.want}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== 5 主な機能 ===== */}
        <section id="features" className="scroll-mt-20 bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="04" en="SERVICE">主な機能・サービス</SectionTitle>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {features.map((f) => (
                <li
                  key={f.name}
                  className={`rounded-3xl p-6 ${f.highlight ? "bg-hub-orange-soft ring-2 ring-hub-orange" : "bg-hub-bg"}`}
                >
                  <p className="text-[17px] font-bold text-charcoal">{f.name}</p>
                  <p className="mt-2 text-[14px] leading-[1.8] text-charcoal/75">{f.desc}</p>
                  {f.highlight && (
                    <a href="#plans" className="mt-3 inline-block text-[13px] font-bold text-hub-ink underline underline-offset-2">
                      料金を見る →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== 6 料金 ===== */}
        <section id="plans" className="scroll-mt-20 px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="05" en="PRICE">料金</SectionTitle>

            {/* 先行申込の特典 */}
            <div className="mt-8 flex flex-col gap-3 rounded-3xl bg-hub-orange p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <p className="text-[13px] font-bold text-charcoal/75">{earlyBird.deadline}までの先行申込特典（住所利用・法人登記）</p>
                <p className="mt-1 text-[20px] font-black text-charcoal md:text-[24px]">{earlyBird.perks.join("　＋　")}</p>
              </div>
              <a href="#apply" className="self-start rounded-full bg-white px-7 py-3 text-[15px] font-bold text-charcoal shadow-sm hover:bg-hub-orange-soft md:self-auto">
                先行申込をする →
              </a>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {plans.map((p) => (
                <li key={p.id} className={`flex flex-col ${card} md:p-8`}>
                  <h3 className="text-[22px] font-bold text-charcoal">{p.name}</h3>
                  <p className="mt-3 text-[15px] leading-[1.9] text-charcoal/75">{p.summary}</p>
                  <ul className="mt-5 space-y-1 text-[20px] font-black text-charcoal">
                    {p.price.map((line) => (
                      <li key={line}><TbdText text={line} /></li>
                    ))}
                  </ul>
                  {p.includes && (
                    <ul className="mt-5 space-y-2 border-t border-charcoal/10 pt-5 text-[14px] text-charcoal/85">
                      {p.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <span aria-hidden className="font-bold text-hub-ink">✓</span>
                          {inc}
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.note && (
                    <p className="mt-4 text-[12px] leading-[1.8] text-charcoal/65"><TbdText text={p.note} /></p>
                  )}
                </li>
              ))}
            </ul>

            {/* 郵便物の決まり */}
            <div className={`mt-6 ${card} md:p-8`}>
              <h3 className="text-[18px] font-bold text-charcoal">郵便物の受け取り・保管について</h3>
              <ul className="mt-4 space-y-2 text-[14px] leading-[1.9] text-charcoal/85">
                <li>・{mailRules.pickup}</li>
                <li>・{mailRules.storage}</li>
              </ul>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-hub-bg p-5">
                  <p className="text-[13px] font-bold text-charcoal">お預かりするもの</p>
                  <ul className="mt-2 space-y-1 text-[13px] leading-[1.8] text-charcoal/80">
                    {mailRules.accepted.map((m) => <li key={m}>・{m}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl bg-hub-bg p-5">
                  <p className="text-[13px] font-bold text-charcoal">お受け取りできないもの</p>
                  <ul className="mt-2 space-y-1 text-[13px] leading-[1.8] text-charcoal/80">
                    {mailRules.refused.map((m) => <li key={m}>・{m}</li>)}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-[12px] leading-[1.8] text-charcoal/65">※{mailRules.caution}</p>
            </div>
            <p className="mt-3 text-[12px] text-charcoal/60">料金はすべて税込です。</p>
          </div>
        </section>

        {/* ===== 7 空間イメージ ===== */}
        <section className="bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="06" en="SPACE">働く・つながる・やってみるが、自然に起きる空間へ。</SectionTitle>
            <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {spaces.map((s) => (
                <li key={s.name}>
                  <div className="overflow-hidden rounded-3xl">
                    <SitePhoto name={s.image} sizes="(max-width: 1024px) 50vw, 25vw" />
                  </div>
                  <p className="mt-2 text-[14px] font-bold text-charcoal">{s.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== 8 挑戦がめぐる流れ ===== */}
        <section className="px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="07" en="CYCLE" lead="一人の挑戦が、次の誰かの一歩につながっていく。">
              2.4.0 Hubで生まれる流れ
            </SectionTitle>
            <ol className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {cycle.map((c, i) => (
                <li key={c.name} className={`${card} relative text-center`}>
                  <p className="text-[12px] font-black tabular-nums text-hub-ink">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 text-[19px] font-bold text-charcoal">{c.name}</p>
                  <p className="mt-1 text-[13px] text-charcoal/70">{c.desc}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1.2fr]">
              {activities.map((a) => (
                <div key={a.name} className={card}>
                  <p className="text-[12px] font-bold tracking-[0.12em] text-hub-cyan">場で生まれる活動</p>
                  <p className="mt-2 text-[18px] font-bold text-charcoal">{a.name}</p>
                  <p className="mt-1 text-[14px] text-charcoal/75">{a.desc}</p>
                </div>
              ))}
              <div className="rounded-3xl bg-hub-orange p-6">
                <p className="text-[12px] font-bold tracking-[0.12em] text-charcoal/70">BOARD</p>
                <p className="mt-2 text-[18px] font-bold text-charcoal">やってみたいボード</p>
                <p className="mt-1 text-[14px] leading-[1.8] text-charcoal/85">
                  来てくれた人の「やってみたい」と「やってみた」を集めて、達成率を公開しています。
                </p>
                <a href="board/" className="mt-4 inline-block rounded-full bg-white px-6 py-2.5 text-[14px] font-bold text-charcoal hover:bg-hub-orange-soft">
                  ボードを見る →
                </a>
              </div>
            </div>
            <p className="mt-4 text-[13px] text-charcoal/65">そのほかの企画内容は、今後みんなで考えていきます。</p>
          </div>
        </section>

        {/* ===== 9 利用の流れ ===== */}
        <section id="flow" className="scroll-mt-20 bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle
              num="08"
              en="FLOW"
              lead="ご契約と郵便物のお受け取りは、どちらもLINEで予約してご来館いただく形です。"
            >
              利用の流れ（住所利用・法人登記）
            </SectionTitle>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
              {flow.map((f) => (
                <li key={f.num} className="rounded-3xl bg-hub-bg p-6">
                  <p className="text-[13px] font-black tabular-nums text-hub-ink">STEP {f.num}</p>
                  <h3 className="mt-2 text-[20px] font-bold text-charcoal">{f.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.9] text-charcoal/80"><TbdText text={f.desc} /></p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {hub.lineUrl ? (
                <a
                  href={hub.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#06C755] px-8 py-3 text-[15px] font-bold text-white shadow-sm hover:opacity-90"
                >
                  LINEで来館を予約する ↗<span className="sr-only">（新しいタブで開きます）</span>
                </a>
              ) : (
                <p className="rounded-2xl bg-hub-bg px-5 py-3 text-[14px] font-bold text-charcoal">
                  LINEで来館を予約する：<TbdText text={TBD("LINE公式アカウント")} />
                </p>
              )}
              <a href="#apply" className="text-[14px] font-bold text-charcoal/75 underline underline-offset-4 hover:text-charcoal">
                フォームから申し込む
              </a>
            </div>
          </div>
        </section>

        {/* ===== 10 よくある質問 ===== */}
        <section id="faq" className="scroll-mt-20 px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[900px]">
            <SectionTitle num="09" en="FAQ">よくある質問</SectionTitle>
            <div className="mt-8 space-y-3">
              {hubFaqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white px-5 shadow-sm">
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

        {/* ===== 11 場所 ===== */}
        <section id="access" className="scroll-mt-20 bg-white px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <SectionTitle num="10" en="ACCESS">場所</SectionTitle>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div className="rounded-3xl bg-hub-bg p-6 md:p-8">
                <dl className="grid grid-cols-[5.5em_1fr] gap-y-3 text-[15px] leading-[1.8]">
                  <dt className="font-bold text-charcoal/60">住所</dt>
                  <dd className="text-charcoal">〒{hub.postalCode} {hub.address}</dd>
                  <dt className="font-bold text-charcoal/60">オープン</dt>
                  <dd className="text-charcoal">{hub.opening}</dd>
                  <dt className="font-bold text-charcoal/60">アクセス</dt>
                  <dd className="text-charcoal"><TbdText text={TBD("最寄り駅・駐車場")} /></dd>
                  <dt className="font-bold text-charcoal/60">運営</dt>
                  <dd className="text-charcoal">Moments Share合同会社</dd>
                </dl>
                {/* 地図は埋め込まずリンクにしている。埋め込むには vercel.json の CSP
                    （frame-src）に https://www.google.com を足す必要がある */}
                <a
                  href={hub.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block rounded-full border-2 border-hub-orange bg-white px-6 py-3 text-[14px] font-bold text-charcoal hover:bg-hub-orange"
                >
                  Googleマップで開く ↗<span className="sr-only">（新しいタブで開きます）</span>
                </a>
              </div>
              <div className="overflow-hidden rounded-3xl">
                <SitePhoto name="hubExterior" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== 12 申込・お問い合わせ ===== */}
        <section id="apply" className="scroll-mt-20 bg-hub-orange-soft px-5 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-[900px]">
            <SectionTitle
              num="11"
              en="APPLY"
              lead="プランを選んで送信してください。内容を確認のうえ、メールでご連絡します。「見学したい」「まだ決めていない」「質問だけ」でも大丈夫です。"
            >
              {hub.preOpening ? "先行申込・見学・お問い合わせ" : "申込・お問い合わせ"}
            </SectionTitle>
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
                <p className="text-[13px] font-bold text-charcoal/65">LINE（来館・郵便受け取りの予約）</p>
                <p className="mt-1 text-[16px] font-bold text-charcoal">
                  {hub.lineUrl ? (
                    <a href={hub.lineUrl} target="_blank" rel="noopener noreferrer">LINEで予約・相談する ↗</a>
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
