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

/* BtoB向けのトーン：白地・紺・細い罫線と余白で整理する。
   角丸の箱・薄い色の面・影・装飾の泡は使わない。 */

function LinkRow({ item }: { item: Item }) {
  return (
    <li className="border-b border-[#dfe3ea]">
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-16 items-center gap-4 py-3.5 transition-colors hover:bg-[#f5f7fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A274B]"
      >
        <span className="grid size-11 flex-none place-items-center overflow-hidden border border-[#dfe3ea] bg-white" aria-hidden="true">
          {item.icon ? <img src={item.icon} alt="" width={44} height={44} className="size-10 object-contain" /> : item.mark}
        </span>
        <span className="min-w-0">
          <span className="block text-base font-bold leading-snug text-[#1A274B]">{item.title}</span>
          <span className="block text-[13px] leading-normal text-[#5b6474]">{item.sub}</span>
        </span>
        <span className="ml-auto flex-none text-[#9aa2b1]" aria-hidden="true">
          →
        </span>
      </a>
    </li>
  );
}

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#1A274B] px-[18px] pt-10 pb-8 text-center text-white">
        <span className="mx-auto grid size-[76px] place-items-center rounded-full bg-white">
          <img src="/logo/logo-3-trim.png" alt="Moments Share" width={56} height={56} className="h-auto w-[52px]" />
        </span>
        <h1 className="mt-4 text-[22px] font-bold leading-snug">{company.name}</h1>
        <p className="mt-1 text-sm font-bold text-[#cfd8ea]">地域愛を地域発展の力に。</p>
        <p className="mx-auto mt-3 max-w-[440px] text-[13px] leading-relaxed text-[#cfd8ea]">
          人口減少社会の地域に、DXで余白を創り、
          <br />
          地域プロデュースとBPOで挑戦のきっかけを創る。
        </p>
      </header>

      <main className="mx-auto max-w-[520px] px-[18px] pt-2 pb-12">
        {groups.map((g) => (
          <section key={g.heading} className="mt-8">
            <h2 className="border-b-2 border-[#1A274B] pb-2 text-[15px] font-bold text-[#1A274B]">
              <span className="mr-2 inline-block h-3 w-1 align-[-1px]" style={{ background: g.color }} aria-hidden="true" />
              {g.heading}
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-[#5b6474]">{g.note}</p>
            <ul className="mt-1">
              {g.items.map((item) => (
                <LinkRow key={item.title} item={item} />
              ))}
            </ul>
          </section>
        ))}

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 block border border-[#dfe3ea] transition-colors hover:bg-[#f5f7fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A274B]"
        >
          <span className="flex items-center justify-between bg-[#1A274B] px-4 py-2 text-[13px] font-bold text-white">
            会社ホームページ<span aria-hidden="true">→</span>
          </span>
          <span className="block px-6 pt-5 pb-2">
            <img src="/links/logo-horizontal.png" alt="MOMENTS SHARE" width={800} height={210} className="mx-auto h-auto w-full max-w-[320px]" />
          </span>
          <span className="block pb-4 text-center text-[13px] text-[#5b6474]">moments-share.com</span>
        </Link>
        <Link
          href="/contact/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block bg-[#1A274B] px-4 py-4 text-center font-bold text-white transition-colors hover:bg-[#24346a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A274B]"
        >
          お問い合わせ・ご相談
        </Link>
        <p className="mt-8 text-center text-xs text-[#5b6474]">© {company.name}（愛知県西尾市）</p>
      </main>
    </div>
  );
}
