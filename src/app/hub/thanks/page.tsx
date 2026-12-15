import type { Metadata } from "next";
import { HubHeader } from "@/components/hub/HubHeader";
import { HubFooter } from "@/components/hub/HubFooter";
import { hub } from "@/lib/hub";

/* JSが動かない環境でフォームを送ったときの戻り先（Formspree の _next）。
   JSが動く環境では、フォームがその場で完了表示に切り替わるので使われない */

export const metadata: Metadata = {
  title: `送信しました｜${hub.name}`,
  robots: { index: false, follow: true },
};

export default function ThanksPage() {
  return (
    <>
      <HubHeader base="../" />
      <main id="main-content" className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-[760px] rounded-3xl bg-white p-8 shadow-sm md:p-12">
          <h1 className="text-[26px] font-bold text-charcoal">送信しました。ありがとうございます。</h1>
          <p className="mt-5 text-[15px] leading-[2] text-charcoal/80">
            内容を確認のうえ、メールでご連絡します。ご来館の日時と、お持ちいただく書類も、そのご連絡でご案内します。
          </p>
          <a href="../" className="mt-8 inline-block rounded-full bg-hub-orange px-8 py-3 text-[15px] font-bold text-charcoal">
            トップへ戻る
          </a>
        </div>
      </main>
      <HubFooter base="../" />
    </>
  );
}
