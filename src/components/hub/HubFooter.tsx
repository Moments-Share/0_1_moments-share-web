import { COMPANY_ORIGIN, hub } from "@/lib/hub";

/* 2.4.0 Hub のフッター。運営会社と、起業直後の事務まわりの相談先を出す。
   会社サイトへのリンクは別ドメインになるので絶対URLで書く。 */

const thisYear = new Date().getFullYear();

export function HubFooter({ base = "" }: { base?: string }) {
  return (
    <footer className="border-t border-hub-cyan/15 bg-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="text-[20px] font-black text-charcoal">{hub.name}</p>
          <p className="text-[10px] font-bold tracking-[0.2em] text-charcoal/60">{hub.reading}</p>
          <p className="mt-2 text-[13px] font-bold text-hub-cyan">{hub.tagline}</p>
          <p className="mt-1 text-[11px] tracking-[0.12em] text-charcoal/60">{hub.english}</p>
          <p className="mt-4 text-[13px] leading-[1.9] text-charcoal/75">{hub.address}</p>
          <p className="mt-4 text-[13px] leading-[1.9] text-charcoal/75">
            運営：
            <a
              href={`${COMPANY_ORIGIN}/`}
              className="font-bold text-charcoal underline underline-offset-2 hover:text-hub-ink"
            >
              Moments Share合同会社
            </a>
          </p>
        </div>

        <div>
          <p className="text-[12px] font-bold tracking-[0.12em] text-charcoal/60">このサイト</p>
          <ul className="mt-4 space-y-2.5 text-[14px] text-charcoal/80">
            <li><a href={`${base}#concept`} className="hover:text-hub-ink">コンセプト</a></li>
            <li><a href={`${base}#plans`} className="hover:text-hub-ink">料金</a></li>
            <li><a href={`${base}#flow`} className="hover:text-hub-ink">利用の流れ</a></li>
            <li><a href={`${base}#faq`} className="hover:text-hub-ink">よくある質問</a></li>
            <li><a href={`${base}board/`} className="hover:text-hub-ink">やってみたいボード</a></li>
            <li><a href={`${base}#apply`} className="hover:text-hub-ink">申込・お問い合わせ</a></li>
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-bold tracking-[0.12em] text-charcoal/60">起業直後の事務を仕組み化したい方へ</p>
          <ul className="mt-4 space-y-2.5 text-[14px] text-charcoal/80">
            <li>
              <a href={`${COMPANY_ORIGIN}/service-dx/`} className="hover:text-hub-ink">
                AX支援（AI・自動化で手作業を減らす） →
              </a>
            </li>
            <li>
              <a href={`${COMPANY_ORIGIN}/service-bpo/`} className="hover:text-hub-ink">
                BPO（事務・SNS・CSの業務代行） →
              </a>
            </li>
            <li>
              <a href={`${COMPANY_ORIGIN}/service-produce/`} className="hover:text-hub-ink">
                地域プロデュース →
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-hub-cyan/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-[12px] text-charcoal/65 sm:flex-row sm:justify-between md:px-8">
          <p>© {thisYear} Moments Share合同会社</p>
          <a href={`${COMPANY_ORIGIN}/privacy/`} className="hover:text-hub-ink">プライバシーポリシー</a>
        </div>
      </div>
    </footer>
  );
}
