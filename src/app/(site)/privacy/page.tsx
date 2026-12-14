import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/ui/Nav";
import { company } from "@/lib/company";

/* ============================================================
   プライバシーポリシー。

   外部のページにリンクするのではなく、サイトの中に置いている。運営者情報・問い合わせ先・プライバシーポリシーが同じサイトに揃っていることが、検索やAI検索で「信頼できる運営者か」を判断される材料になるため。

   書いている前提（変わったら、ここも直すこと）:
   ・アクセス解析に Google アナリティクスを使う（lib/analytics.ts）・フォームの送信は Formspree（米国の事業者）が受ける（lib/contact.ts）・日程予約は TimeRex を使う（lib/contact.ts の BOOKING_URL）・名刺交換・メルマガでも個人情報を受け取る

   住所・連絡先は lib/company.ts から取る。引っ越しやアドレス変更でここを直し忘れないようにするため。
   ============================================================ */

const ENACTED = "2026年12月2日";

export const metadata: Metadata = {
  alternates: { canonical: "https://moments-share.com/privacy/" },
  title: "プライバシーポリシー｜Moments Share合同会社",
  description:
    "Moments Share合同会社（愛知県西尾市）の個人情報の取り扱いについて。取得する情報、利用目的、第三者提供、アクセス解析（Google アナリティクス）、開示等のご請求の窓口を記載しています。",
  openGraph: {
    siteName: "Moments Share合同会社",
    title: "プライバシーポリシー｜Moments Share合同会社",
    description: "Moments Share合同会社の個人情報の取り扱いについて。",
    locale: "ja_JP",
    type: "website",
    url: "https://moments-share.com/privacy",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

type Section = { title: string; body: React.ReactNode };

const sections: Section[] = [
  {
    title: "事業者",
    body: (
      <dl className="space-y-1">
        <div className="flex gap-4"><dt className="w-20 shrink-0 text-charcoal/55">名称</dt><dd>{company.name}</dd></div>
        <div className="flex gap-4"><dt className="w-20 shrink-0 text-charcoal/55">代表者</dt><dd>{company.representative}</dd></div>
        <div className="flex gap-4"><dt className="w-20 shrink-0 text-charcoal/55">拠点</dt><dd>{company.base}</dd></div>
        <div className="flex gap-4"><dt className="w-20 shrink-0 text-charcoal/55">連絡先</dt><dd>{company.email}</dd></div>
      </dl>
    ),
  },
  {
    title: "取得する個人情報",
    body: (
      <>
        <p>当社は、次の場面で、次の情報を取得します。</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>お問い合わせフォーム：お名前、会社名・屋号、メールアドレス、電話番号、ご相談の種類と内容</li>
          <li>日程予約：お名前、メールアドレス、ご予約の日時など、予約時にご入力いただいた内容</li>
          <li>名刺交換：名刺に記載された氏名、会社名、部署・役職、住所、電話番号、メールアドレスなど</li>
          <li>メールマガジンのご登録：お名前、メールアドレスなど、登録時にご入力いただいた内容</li>
          <li>お取引・業務のご依頼：ご契約やご連絡に必要な情報</li>
          <li>このサイトの閲覧：Cookie などを使ったアクセス情報（下の「アクセス解析」を参照）</li>
        </ul>
      </>
    ),
  },
  {
    title: "利用目的",
    body: (
      <>
        <p>取得した個人情報は、次の目的の範囲で利用します。</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>お問い合わせへの回答と、ご相談内容に関するご連絡</li>
          <li>ご依頼いただいた業務の提供、ご契約の履行、請求・お支払いの手続き</li>
          <li>打ち合わせ・面談の日程調整</li>
          <li>メールマガジンの配信、セミナー・イベント・サービスのご案内（名刺交換やご登録をいただいた方。配信の停止はいつでもお申し出いただけます）</li>
          <li>このサイトとサービスの改善のための分析（個人を特定しない形で行います）</li>
          <li>法令に基づく対応</li>
        </ol>
        <p className="mt-3">
          お問い合わせフォームでいただいた情報は、1. の目的にのみ利用します。ご本人の同意なく、メールマガジンの配信先に加えることはありません。
        </p>
      </>
    ),
  },
  {
    title: "第三者への提供",
    body: (
      <p>
        当社は、ご本人の同意を得ずに、個人情報を第三者に提供しません。ただし、法令に基づく場合、人の生命・身体・財産の保護のために必要でご本人の同意を得ることが難しい場合など、個人情報保護法で認められている場合を除きます。
      </p>
    ),
  },
  {
    title: "取り扱いの委託",
    body: (
      <>
        <p>
          当社は、利用目的の範囲内で、個人情報の取り扱いを外部のサービスに委託することがあります。委託先は、個人情報を適切に取り扱う事業者を選び、必要な管理を行います。主な委託先は次のとおりです。
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>お問い合わせフォームの受信：Formspree（米国）</li>
          <li>日程予約：TimeRex</li>
          <li>メールの送受信・メールマガジンの配信に使うサービス</li>
        </ul>
        <p className="mt-3">
          外国の事業者を利用する場合、その国の個人情報保護の制度は日本と異なることがあります。
        </p>
      </>
    ),
  },
  {
    /* 個人情報保護法で、外国にある第三者に個人情報を渡すときに本人へ伝える3点
       （国名・その国の制度・相手が取っている措置）を書いている。
       Formspree の措置は、同社の公開ページ（formspree.io/security/）の記載による。
       委託先を変えたら、この節も書き直すこと */
    title: "外国にある事業者への委託",
    body: (
      <>
        <p>
          お問い合わせフォームの受信に使っている Formspree は、米国の事業者です。
          フォームに入力された内容は、同社のサーバー（米国）を経由して当社に届きます。
        </p>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-bold text-charcoal">移転先の国</dt>
            <dd className="mt-1">アメリカ合衆国</dd>
          </div>
          <div>
            <dt className="font-bold text-charcoal">米国の個人情報保護の制度</dt>
            <dd className="mt-1">
              米国には、日本の個人情報保護法のように、事業者全般に適用される連邦法はありません。
              金融・医療などの分野ごとの法律や、州ごとの法律（カリフォルニア州消費者プライバシー法など）で保護されています。
              詳しくは、個人情報保護委員会が公表している
              <a
                href="https://www.ppc.go.jp/enforcement/infoprovision/laws/offshore_report_america/"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-0.5 border-b border-navy-ink/40 font-bold text-navy-ink hover:border-deep-green hover:text-deep-green"
              >
                外国制度（アメリカ合衆国）
              </a>
              をご覧ください。
            </dd>
          </div>
          <div>
            <dt className="font-bold text-charcoal">Formspree が講じている措置</dt>
            <dd className="mt-1">
              同社の公表によると、通信は TLS 1.2 以上で暗号化され、保存されるデータは AES-256 で暗号化されています。
              データは米国の Amazon Web Services 上で管理され、利用者のデータにアクセスできる担当者は限定されています。
              また、EU の一般データ保護規則（GDPR）に対応し、外部の監査機関による SOC 2 Type II の監査を受けています。
            </dd>
          </div>
        </dl>
      </>
    ),
  },
  {
    title: "アクセス解析（Google アナリティクス）",
    body: (
      <>
        <p>
          このサイトでは、利用状況を把握してサイトを改善するために、Google LLC が提供する「Google アナリティクス」を利用しています。Google アナリティクスは Cookie を使って、閲覧したページ、滞在時間、おおよその地域、使用している端末やブラウザなどの情報を収集します。これらの情報に、お名前やメールアドレスなど個人を特定する情報は含まれません。
        </p>
        <p className="mt-3">
          収集された情報は Google のプライバシーポリシーに基づいて管理されます。
          Cookie はブラウザの設定で無効にでき、
          <a
            href="https://tools.google.com/dlpage/gaoptout?hl=ja"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-navy-ink/40 font-bold text-navy-ink hover:border-deep-green hover:text-deep-green"
          >
            Google アナリティクス オプトアウト アドオン
          </a>
          を使うと、収集を止めることができます。
        </p>
        <p className="mt-3">
          詳しくは
          <a
            href="https://policies.google.com/technologies/partner-sites?hl=ja"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-navy-ink/40 font-bold text-navy-ink hover:border-deep-green hover:text-deep-green"
          >
            Google のサービスを使用するサイトやアプリから収集した情報の Google による使用
          </a>
          をご覧ください。
        </p>
      </>
    ),
  },
  {
    title: "安全管理",
    body: (
      <p>
        当社は、個人情報の漏えい・紛失・改ざんなどを防ぐため、必要かつ適切な安全管理措置を講じます。利用目的を果たして不要になった個人情報は、適切な方法で削除・廃棄します。
      </p>
    ),
  },
  {
    title: "開示・訂正・利用停止などのご請求",
    body: (
      <p>
        ご本人から、ご自身の個人情報の開示、訂正・追加・削除、利用の停止・消去、第三者提供の停止のご請求があった場合は、ご本人であることを確認したうえで、法令に従い、遅滞なく対応します。ご請求は下の窓口までご連絡ください。
      </p>
    ),
  },
  {
    title: "お問い合わせ窓口",
    body: (
      <>
        <p>個人情報の取り扱いに関するお問い合わせ・ご相談は、次の窓口までご連絡ください。</p>
        <p className="mt-3">
          {company.name}
          <br />
          {company.base}
          <br />
          メール：
          <a
            href={`mailto:${company.email}`}
            className="border-b border-navy-ink/40 font-bold text-navy-ink hover:border-deep-green hover:text-deep-green"
          >
            {company.email}
          </a>
        </p>
      </>
    ),
  },
  {
    title: "改定",
    body: (
      <p>
        当社は、法令の変更や事業の内容に合わせて、このポリシーを改定することがあります。改定した場合は、このページでお知らせします。
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <section className="bg-ivory px-6 pb-24 pt-36 md:px-10 md:pb-32 md:pt-44">
          <div className="mx-auto max-w-[760px]">
            <p className="text-[11px] font-bold tracking-[0.24em] text-charcoal/55">PRIVACY POLICY</p>
            <h1
              className="mt-6 font-bold leading-[1.35] tracking-[-0.02em] text-charcoal"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              プライバシーポリシー
            </h1>
            <p className="mt-8 text-[15px] leading-[2] text-charcoal/80 md:text-[16px]">
              {company.name}（以下「当社」）は、お預かりする個人情報を、個人情報の保護に関する法律（個人情報保護法）その他の法令に従い、次のとおり取り扱います。
            </p>

            <div className="mt-14 border-t border-charcoal/10">
              {sections.map((s, i) => (
                <section key={s.title} className="border-b border-charcoal/10 py-9">
                  <h2 className="flex items-baseline gap-4 text-[18px] font-semibold tracking-[-0.01em] text-charcoal md:text-[20px]">
                    <span className="text-[13px] font-medium tabular-nums text-charcoal/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </h2>
                  <div className="mt-4 text-[14px] leading-[2] text-charcoal/80 md:text-[15px]">{s.body}</div>
                </section>
              ))}
            </div>

            <p className="mt-10 text-[13px] text-charcoal/60">制定日：{ENACTED}</p>

            <div className="mt-12">
              <Link href="/contact" className="btn btn-ghost-navy px-9 py-4">
                お問い合わせへ →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
