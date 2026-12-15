import Image from "next/image";
import { hub } from "@/lib/hub";

/* 2.4.0 Hub のヘッダー。会社サイトの Nav とは別物。
   リンクは相対パスで書く。hub.moments-share.com/ でも、Preview の /hub/ でも
   同じ行き先になるようにするため。base は、トップなら ""、1階層下なら "../"。 */

const links = [
  { href: "#concept", label: "コンセプト" },
  { href: "#plans", label: "料金" },
  { href: "#faq", label: "よくある質問" },
  { href: "#access", label: "場所" },
];

export function HubHeader({ base = "" }: { base?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-hub-cyan/15 bg-hub-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8">
        <a href={base || "./"} className="flex min-w-0 items-center gap-2">
          <Image src="/logo/240hub-mark.webp" alt="" width={200} height={183} className="h-9 w-auto" priority />
          <span className="flex flex-col leading-none">
            <span className="text-[19px] font-black tracking-[0.02em] text-charcoal">{hub.name}</span>
            {hub.reading && <span className="mt-0.5 text-[9px] font-bold tracking-[0.2em] text-charcoal/60">{hub.reading}</span>}
          </span>
          <span className="hidden truncate text-[11px] font-bold text-hub-cyan lg:inline">
            {hub.descriptor}
          </span>
        </a>
        <nav aria-label="2.4.0 Hub" className="flex items-center gap-5 text-[13px] font-bold">
          {links.map((l) => (
            <a
              key={l.href}
              href={`${base}${l.href}`}
              className="hidden text-charcoal/75 transition-colors hover:text-charcoal md:inline"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`${base}board/`}
            className="hidden text-charcoal/75 transition-colors hover:text-charcoal sm:inline"
          >
            やってみたいボード
          </a>
          <a
            href={`${base}#apply`}
            className="rounded-full bg-hub-orange px-4 py-2 text-charcoal shadow-sm transition-colors hover:bg-[#f9a53a]"
          >
            {hub.preOpening ? "先行申込・見学" : "申し込む"}
          </a>
        </nav>
      </div>
    </header>
  );
}
