import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/ui/Nav";
import { BookingLink } from "@/components/ui/BookingLink";
import { LP_TITLE, lpSlides } from "@/data/core-shift-lp";

/* ============================================================
   Core Shift LP。

   Canva の提案資料のデザインをそのまま見せるため、各ページを
   画像にして縦に並べている（スライドの中身は data/core-shift-lp.ts）。
   画像だけだと読み上げ・検索に中身が伝わらないので、alt に要点を書いている。

   /service-dx（DX・AX）から飛んでくる前提。戻り先も /service-dx。
   ============================================================ */

const URL = "https://moments-share.com/service-dx/core-shift/";
const DESCRIPTION =
  "人がやらなくてもいい仕事を減らし、人の時間を価値創造へ。Moments Shareの業務効率化・DX/AX伴走支援「Core Shift」のサービス内容、導入事例、支援の流れをご紹介します。";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: `${LP_TITLE}｜Moments Share`,
  description: DESCRIPTION,
  openGraph: {
    siteName: "Moments Share合同会社",
    title: `${LP_TITLE}｜Moments Share`,
    description: DESCRIPTION,
    locale: "ja_JP",
    type: "website",
    url: URL,
    images: [{ url: "/lp/core-shift/01.webp", width: 1920, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${LP_TITLE}｜Moments Share`,
    description: DESCRIPTION,
    images: ["/lp/core-shift/01.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://moments-share.com/" },
    { "@type": "ListItem", position: 2, name: "Core Shift（DX・AX支援）", item: "https://moments-share.com/service-dx/" },
    { "@type": "ListItem", position: 3, name: "サービスのご案内", item: URL },
  ],
};

/** 途中に挟む相談ボタン。31枚を見終わるまでCTAがないと、途中で関心を持った人の行き場がない */
const CTA_AFTER = new Set(["09", "17"]);

function InlineCta() {
  return (
    <div className="flex flex-col items-center gap-4 bg-white px-6 py-10 text-center md:py-12">
      <p className="text-[15px] font-bold leading-[1.8] text-charcoal md:text-[17px]">
        自社の業務でも削減できるか、まずは無料でご相談ください。
      </p>
      <Link href="/contact" className="btn btn-solid-green px-9 py-4">
        無料で相談する →
      </Link>
    </div>
  );
}

export default function CoreShiftLP() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav heroTone="light" />
      <main id="main-content" className="bg-[#f4f5f7] pt-16">
        <h1 className="sr-only">{LP_TITLE}</h1>

        <div className="mx-auto max-w-[1400px] px-0 md:px-10 md:py-10">
          <nav aria-label="パンくずリスト" className="px-6 py-4 text-[12px] text-charcoal/60 md:px-0 md:pt-0">
            <Link href="/" className="hover:text-deep-green">ホーム</Link>
            <span aria-hidden className="mx-2">/</span>
            <Link href="/service-dx" className="hover:text-deep-green">DX・AX支援</Link>
            <span aria-hidden className="mx-2">/</span>
            <span>サービスのご案内</span>
          </nav>

          <div className="overflow-hidden md:rounded-lg md:shadow-[0_8px_40px_rgba(16,32,42,0.08)]">
            {lpSlides.map((s, i) => (
              <div key={s.file}>
                {/* 静的エクスポート（images.unoptimized）では next/image が srcset を作らないため、
                    素の img で PC用・スマホ用を出し分ける */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/lp/core-shift/${s.file}.webp`}
                  srcSet={`/lp/core-shift/${s.file}-960.webp 960w, /lp/core-shift/${s.file}.webp 1920w`}
                  sizes="(min-width: 1400px) 1320px, 100vw"
                  width={1920}
                  height={1080}
                  alt={s.alt}
                  loading={i < 2 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                  className="block h-auto w-full"
                />
                {CTA_AFTER.has(s.file) && <InlineCta />}
              </div>
            ))}
          </div>
        </div>

        {/* ===== CTA — /service-dx と同じ緑のバンド ===== */}
        <section className="py-16 md:py-24 px-6 md:px-10 bg-green-deep text-white">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <h2 className="lg:col-span-8 font-semibold leading-[1.15] tracking-[-0.02em]" style={{ fontSize: "clamp(28px, 3.6vw, 52px)" }}>
                ご相談はこちらから
              </h2>
              <div className="lg:col-span-4 lg:pb-4">
                <p className="text-[15px] leading-[2] text-white/75">
                  「何をAI化すればいいかわからない」という段階でも大丈夫です。
                </p>
                <Link href="/contact" className="mt-6 btn btn-ghost-on-green px-9 py-4">
                  まずは無料でご相談 →
                </Link>
                <p className="mt-5 text-[14px] leading-[1.9] text-white/70">
                  日程が決まっている方は <BookingLink variant="onGreen">予約ページから</BookingLink>
                </p>
                <p className="mt-8 text-[14px]">
                  <Link href="/service-dx" className="border-b border-white/40 pb-0.5 font-bold text-white/85 hover:text-white">
                    ← DX・AX支援のページへ戻る
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
