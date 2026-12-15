/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { company } from "@/lib/company";

/* ============================================================
   リンクはすべて新しいタブで開く（リンク集のページを残しておくため）。
   リンク集の中身。項目を足す・並べ替えるときは groups を直すだけでよい。
   icon は public/ 配下の画像、無ければ mark（1〜3文字）を色付きの四角で出す。
   ============================================================ */

type Item = {
  title: string;
  sub: string;
  href: string;
  icon?: string;
  mark?: string;
};

type Group = {
  heading: string;
  note: string;
  color: string;
  items: Item[];
};

const groups: Group[] = [
  {
    heading: "業務効率化（DX・AX）支援事業",
    note: "RPA×AIで時間ロスを削減。業務の自動化・効率化（n8n／Zapier／Yoom／Make／GAS）",
    color: "#3470F5",
    items: [
      {
        title: "Core Shift",
        sub: "人の時間を、本業へ。",
        href: "/service-dx/",
        icon: "/links/coreshift-mark.png",
      },
      {
        title: "人がやらなくてもいい仕事研究所",
        sub: "YouTubeチャンネル",
        href: "https://www.youtube.com/@momentsshare",
        icon: "/links/lab-mark.png",
      },
    ],
  },
  {
    heading: "地域プロデュース事業",
    note: "個人の挑戦×地域課題の解決をつなぎ、地域発展に貢献します。",
    color: "#F29A2E",
    items: [
      {
        title: "2.4.0共創Hub",
        sub: "共創が生まれるコワーキングスペース（2027年4月オープン予定）",
        href: "https://hub.moments-share.com/",
        icon: "/logo/240hub-mark.webp",
      },
      {
        title: "西尾筋肉祭り",
        sub: "筋肉パワーで西尾を盛り上げよう",
        href: "https://www.instagram.com/nishiokinnikumaturi/",
        icon: "/links/kinniku.png",
      },
      {
        title: "西尾キャリアLab",
        sub: "じもと就活コミュニティ",
        href: "https://www.instagram.com/nishio_career_lab/",
        icon: "/links/career-lab.png",
      },
      {
        title: "西尾働き方図鑑（準備中）",
        sub: "「西尾で働く」を考える。企業と人を取材するメディア",
        href: "https://www.instagram.com/nishiodehataraku/",
        icon: "/links/zukan.png",
      },
      {
        title: "Nishio Matcha Japan",
        sub: "西尾の抹茶ブランドを海外へ",
        href: "https://www.instagram.com/nishio_japan_matcha/",
        icon: "/links/matcha.png",
      },
    ],
  },
];

/* 背景（links.css）。BtoB向けに、薄いグレー地にグリッド線と淡い青のにじみだけ */
function Background() {
  return <div className="links-bg" aria-hidden="true" />;
}

function LinkCard({ item, color }: { item: Item; color: string }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-2.5 flex min-h-16 items-center gap-3.5 rounded-2xl border border-[#d5e7ee] bg-white px-3.5 py-3 transition hover:-translate-y-px focus-visible:outline-3 focus-visible:outline-offset-2 motion-reduce:transition-none"
      style={{ outlineColor: color }}
    >
      <span
        className="grid size-11 flex-none place-items-center overflow-hidden rounded-[10px] text-[15px] font-bold text-white"
        style={{ background: item.icon ? "#fff" : color }}
        aria-hidden="true"
      >
        {item.icon ? (
          <img
            src={item.icon}
            alt=""
            width={44}
            height={44}
            className="size-11 object-contain"
          />
        ) : (
          item.mark
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-base font-bold leading-snug">
          {item.title}
        </span>
        <span className="block text-[13px] leading-normal text-[#55607a]">
          {item.sub}
        </span>
      </span>
      <span className="ml-auto flex-none text-[#55607a]" aria-hidden="true">
        ›
      </span>
    </a>
  );
}

export default function LinksPage() {
  return (
    <>
      <Background />
      <main className="relative z-10 mx-auto max-w-[520px] px-[18px] pt-10 pb-12">
        <header className="text-center">
          <img
            src="/logo/logo-3-trim.png"
            alt="Moments Share"
            width={84}
            height={84}
            className="mx-auto h-auto w-[84px]"
          />
          <h1 className="mt-3 mb-1 text-2xl font-bold leading-snug">
            {company.name}
          </h1>
          <p className="mb-2 font-bold">地域愛を地域発展の力に。</p>
          <p className="text-sm text-[#55607a]">
            人口減少社会の地域に、DXで余白を創り、
            <br />
            地域プロデュースとBPOで挑戦のきっかけを創る。
          </p>
        </header>

        {groups.map((g) => (
          <section key={g.heading} className="mt-7">
            <h2 className="mb-1 flex items-center gap-2 text-[15px] font-bold">
              <span
                className="size-2.5 rounded-full"
                style={{ background: g.color }}
                aria-hidden="true"
              />
              {g.heading}
            </h2>
            <p className="mb-2.5 text-[13px] text-[#55607a]">{g.note}</p>
            {g.items.map((item) => (
              <LinkCard key={item.title} item={item} color={g.color} />
            ))}
          </section>
        ))}

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 block overflow-hidden rounded-2xl border border-[#d5e7ee] bg-white shadow-[0_8px_24px_rgba(26,39,75,0.10)] transition hover:-translate-y-px focus-visible:outline-3 focus-visible:outline-offset-2 motion-reduce:transition-none"
        >
          <span className="flex items-center justify-between bg-[#1A274B] px-4 py-2 text-[13px] font-bold text-white">
            会社ホームページ<span aria-hidden="true">›</span>
          </span>
          <span className="block px-6 pt-5 pb-3">
            <img
              src="/links/logo-horizontal.png"
              alt="MOMENTS SHARE"
              width={800}
              height={210}
              className="mx-auto h-auto w-full max-w-[340px]"
            />
          </span>
          <span className="block pb-4 text-center text-[13px] text-[#55607a]">
            moments-share.com
          </span>
        </Link>
        <Link
          href="/contact/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block rounded-full bg-[#3470F5] px-4 py-3.5 text-center font-bold text-white focus-visible:outline-3 focus-visible:outline-offset-2"
        >
          お問い合わせ・ご相談
        </Link>
        <p className="mt-7 text-center text-xs text-[#55607a]">
          © {company.name}（愛知県西尾市）
        </p>
      </main>
    </>
  );
}
