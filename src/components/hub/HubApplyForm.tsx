"use client";

import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_ENDPOINT } from "@/lib/contact";
import { trackContactSubmit } from "@/lib/analytics";
import { applyOptions, HUB_ORIGIN } from "@/lib/hub";

/* ============================================================
   2.4.0 Hub の申込・お問い合わせフォーム。
   送信先は会社サイトと同じ Formspree（lib/contact.ts）。
   どこから来たか分かるよう、件名を【2.4.0 Hub】で始め、
   「送信元」欄に 2.4.0 Hub を入れて送る。

   身分証の画像などは受け取らない。本人確認（犯罪収益移転防止法）は
   来館時に窓口で原本を確認する。画像だけの確認は法令上認められないので、添付欄を足さないこと。
   ============================================================ */

const inputClass =
  "w-full rounded-xl border border-charcoal/25 bg-white px-4 py-3 text-[16px] text-charcoal placeholder:text-charcoal/45 focus:border-hub-cyan disabled:opacity-50";
const labelClass = "mb-2 flex items-center gap-2 text-[13px] font-bold text-charcoal/80";

function Req() {
  return <span className="rounded bg-hub-orange px-1.5 py-0.5 text-[10px] font-bold text-charcoal">必須</span>;
}
function Opt() {
  return (
    <span className="rounded border border-charcoal/30 px-1.5 py-0.5 text-[10px] font-bold text-charcoal/60">任意</span>
  );
}

type Status = "idle" | "submitting" | "success" | "error";

export function HubApplyForm() {
  const [status, setStatus] = useState<Status>("idle");
  const disabled = status === "submitting";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
      trackContactSubmit();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-3xl bg-white p-8 md:p-10">
        <p className="text-[22px] font-bold text-charcoal">送信しました。ありがとうございます。</p>
        <p className="mt-4 text-[15px] leading-[2] text-charcoal/75">
          内容を確認のうえ、メールでご連絡します。ご来館の日時と、お持ちいただく書類も、そのご連絡でご案内します。
          自動返信メールは送っていません。数日たっても届かない場合は、迷惑メールフォルダをご確認いただくか、
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">{CONTACT_EMAIL}</a> までご連絡ください。
        </p>
      </div>
    );
  }

  return (
    <form
      action={CONTACT_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-7 rounded-3xl bg-white p-6 shadow-sm md:p-10"
    >
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input type="hidden" name="_subject" value="【2.4.0 Hub】申込・お問い合わせ" />
      <input type="hidden" name="送信元" value="2.4.0 Hub（hub.moments-share.com）" />
      <input type="hidden" name="_next" value={`${HUB_ORIGIN}/thanks/`} />

      <fieldset>
        <legend className={labelClass}>
          ご希望のプラン <Req />
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {applyOptions.map((opt, i) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-charcoal/20 px-4 py-3 text-[15px] has-[:checked]:border-hub-orange has-[:checked]:bg-hub-orange-soft"
            >
              <input
                type="radio"
                name="ご希望のプラン"
                value={opt}
                required
                defaultChecked={i === 0}
                disabled={disabled}
                className="accent-[#e0901f]"
              />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <div>
          <label htmlFor="hub-name" className={labelClass}>お名前 <Req /></label>
          <input id="hub-name" name="お名前" required autoComplete="name" disabled={disabled} placeholder="山田 太郎" className={inputClass} />
        </div>
        <div>
          <label htmlFor="hub-company" className={labelClass}>会社名・屋号（設立予定の名前も可） <Opt /></label>
          <input id="hub-company" name="会社名・屋号" autoComplete="organization" disabled={disabled} placeholder="株式会社◯◯（設立予定）" className={inputClass} />
        </div>
        <div>
          <label htmlFor="hub-email" className={labelClass}>メールアドレス <Req /></label>
          <input id="hub-email" name="email" type="email" required autoComplete="email" disabled={disabled} placeholder="example@mail.com" className={inputClass} />
        </div>
        <div>
          <label htmlFor="hub-tel" className={labelClass}>お電話番号 <Opt /></label>
          <input id="hub-tel" name="お電話番号" type="tel" inputMode="tel" autoComplete="tel" disabled={disabled} placeholder="09012345678" className={inputClass} />
        </div>
        <div>
          <label htmlFor="hub-when" className={labelClass}>利用を始めたい時期 <Opt /></label>
          <input id="hub-when" name="利用を始めたい時期" disabled={disabled} placeholder="例：会社の設立に合わせて" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="hub-message" className={labelClass}>ご質問・ご相談 <Opt /></label>
        <textarea
          id="hub-message"
          name="ご質問・ご相談"
          rows={5}
          disabled={disabled}
          placeholder="業種、登記の予定、郵便物の量など、分かる範囲でお書きください。"
          className={`${inputClass} resize-y leading-[1.9]`}
        />
      </div>

      <div className="rounded-2xl bg-hub-bg p-5 text-[13px] leading-[1.9] text-charcoal/80">
        <p className="font-bold text-charcoal">本人確認について</p>
        <p className="mt-1">
          住所利用・法人登記のご契約には、法令（犯罪収益移転防止法）に基づく本人確認が必要です。
          ご契約は<strong>ご来館</strong>でお願いしており、窓口で本人確認書類の原本を確認します。
          <strong>このフォームで身分証などをお送りいただく必要はありません。</strong>
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="text-[14px] font-bold text-[#b42318]">
          送信できませんでした。時間をおいてもう一度お試しいただくか、{CONTACT_EMAIL} までご連絡ください。
        </p>
      )}

      <p className="text-[12px] leading-[1.9] text-charcoal/65">
        ご入力いただいた個人情報は、お申し込み・お問い合わせへの対応にのみ利用します。詳しくは
        <a href="https://moments-share.com/privacy/" target="_blank" rel="noopener" className="mx-0.5 font-bold underline">
          プライバシーポリシー
        </a>
        をご覧ください。
      </p>

      <button
        type="submit"
        disabled={disabled}
        className="justify-self-start rounded-full bg-hub-orange px-10 py-4 text-[16px] font-bold text-charcoal shadow-sm transition-colors hover:bg-[#f9a53a] disabled:opacity-50"
      >
        {status === "submitting" ? "送信中…" : "この内容で送信する →"}
      </button>
    </form>
  );
}
