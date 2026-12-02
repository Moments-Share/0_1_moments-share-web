/* ============================================================
   よくあるご質問の節と、その構造化データ（FAQPage）。

   見た目は /service-dx の FAQ と同じ。<details> で畳むので JS は使わない。
   答えは HTML に残るので、検索・AI検索には開いていなくても読まれる。

   表示と構造化データは同じ配列から作る。ページに出していない Q&A を
   構造化データだけに入れると、Google にずれとみなされるため。
   答えには、そのページ（またはサイト）に書いてある事実だけを書くこと。
   ============================================================ */

export type Faq = { q: string; a: string };

/** FAQPage の構造化データ。ページの <script type="application/ld+json"> に入れる */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };
}

export function FaqSection({ faqs, className = "bg-ivory" }: { faqs: Faq[]; className?: string }) {
  return (
    <section className={`py-14 md:py-20 px-6 md:px-10 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <div className="mx-auto max-w-[1400px]">
        <h2
          className="text-charcoal font-semibold leading-[1.2] tracking-[-0.02em]"
          style={{ fontSize: "clamp(24px, 3.2vw, 42px)" }}
        >
          よくあるご質問
        </h2>
        <div className="mt-10 md:mt-12 max-w-[52em] border-t border-charcoal/15">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-charcoal/15">
              <summary
                className="flex cursor-pointer list-none items-start gap-3 py-5 text-charcoal font-semibold leading-[1.6] tracking-[-0.01em] md:py-6"
                style={{ fontSize: "clamp(16px, 1.9vw, 20px)" }}
              >
                <span aria-hidden className="shrink-0 text-sage-ink">Q.</span>
                <span className="flex-1">{f.q}</span>
                <span
                  aria-hidden
                  className="mt-1 shrink-0 text-[13px] font-bold text-charcoal/70 transition-transform group-open:rotate-45"
                >
                  ＋
                </span>
              </summary>
              <p className="flex gap-3 pb-6 text-[15px] leading-[2] text-charcoal/80 md:text-[16px]">
                <span aria-hidden className="shrink-0 font-semibold text-charcoal/70">A.</span>
                <span className="max-w-[38em]">{f.a}</span>
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
