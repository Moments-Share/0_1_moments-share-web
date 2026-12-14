/* ============================================================
   2.4.0 Hub（hub.moments-share.com）の情報を1か所にまとめる。

   方針：決まっていないことは作らない。
   料金・プラン内容・住所以外の具体的な数字は書かず、
   【要確認：…】の形で画面に見える仮置きにする。
   決まったら、このファイルの該当箇所を書き換えるだけで全体に反映される。
   ============================================================ */

export const HUB_ORIGIN = "https://hub.moments-share.com";
export const COMPANY_ORIGIN = "https://moments-share.com";

export const hub = {
  name: "2.4.0 Hub",
  /** 読み方。決まったら入れると、ロゴの横に小さく出る。空のあいだは出さない */
  reading: "",
  tagline: "やってみたいを、やってみるへ。",
  /** 何の施設かを一言で。名前だけでは伝わらないので、ロゴの近くに必ず添える */
  descriptor: "西尾市本町のバーチャルオフィス・法人登記・コワーキング",
  address: "愛知県西尾市本町5-2 3階",
  streetAddress: "本町5-2 3階",
  locality: "西尾市",
  region: "愛知県",
  postalCode: "445-0865",
  /** コワーキングのオープン予定。lib/company.ts・service-produce と同じ */
  opening: "2027年4月（予定）",
  /** オープン前は true。「先行申込受付中」を出す */
  preOpening: true,
  /** Googleマップ（RYU さんから共有されたリンク） */
  mapUrl: "https://share.google/SReycZfJH5tW0LeFm",
  geo: { latitude: 34.8674392, longitude: 137.052902 },
  /** 電話・LINE。空のあいだは「準備中」の枠だけ出る */
  tel: "",
  lineUrl: "",
};

/** 仮置きの表記。画面上でひと目で分かるよう、HubTbd コンポーネントで囲んで出す */
export const TBD = (what: string) => `【要確認：${what}】`;

export type HubPlan = {
  id: string;
  name: string;
  summary: string;
  price: string;
};

/* プラン。名前と「何ができるか」の一言だけ確定。料金は未定 */
export const plans: HubPlan[] = [
  {
    id: "address",
    name: "住所利用",
    summary: "名刺・Webサイト・各種登録に、西尾市本町の住所を使えます。",
    price: TBD("料金"),
  },
  {
    id: "registration",
    name: "法人登記",
    summary: "西尾市本町の住所を、会社の本店所在地として登記に使えます。",
    price: TBD("料金"),
  },
  {
    id: "mail",
    name: "郵便物の受け取り・転送",
    summary: "届いた郵便物を受け取り、ご指定の住所へ転送します。",
    price: TBD("料金"),
  },
  {
    id: "coworking",
    name: "コワーキング利用",
    summary: `3階のスペースで作業・打ち合わせができます（${"2027年4月オープン予定"}）。`,
    price: TBD("料金"),
  },
];

/* 比較表。○ は「プラン名からそのまま言えること」だけ。
   それ以外の組み合わせ（例：法人登記に郵便受取が含まれるか）は未定なので仮置き */
export const compareRows: { label: string; values: Record<string, string> }[] = [
  {
    label: "月額料金",
    values: { address: TBD("料金"), registration: TBD("料金"), mail: TBD("料金"), coworking: TBD("料金") },
  },
  {
    label: "初期費用",
    values: { address: TBD("料金"), registration: TBD("料金"), mail: TBD("料金"), coworking: TBD("料金") },
  },
  {
    label: "住所の利用（名刺・Web）",
    values: { address: "○", registration: "○", mail: TBD("内容"), coworking: TBD("内容") },
  },
  {
    label: "法人登記",
    values: { address: TBD("可否"), registration: "○", mail: TBD("可否"), coworking: TBD("可否") },
  },
  {
    label: "郵便物の受け取り",
    values: { address: TBD("内容"), registration: TBD("内容"), mail: "○", coworking: TBD("内容") },
  },
  {
    label: "郵便物の転送",
    values: { address: TBD("内容"), registration: TBD("内容"), mail: "○", coworking: TBD("内容") },
  },
  {
    label: "スペースでの作業",
    values: { address: TBD("可否"), registration: TBD("可否"), mail: TBD("可否"), coworking: "○" },
  },
];

/* 利用の流れ。本人確認は犯罪収益移転防止法に基づく手続きの見込み。
   フォームでは身分証を受け取らない（申込後に案内する） */
export const flow = [
  { num: "01", title: "申込", desc: "このページのフォームから、ご希望のプランを選んでお申し込みください。" },
  {
    num: "02",
    title: "本人確認",
    desc: "法令（犯罪収益移転防止法）に基づき、ご本人・法人の確認をお願いします。必要な書類と提出方法は、お申し込み後にご案内します。フォームで身分証をお送りいただく必要はありません。",
  },
  { num: "03", title: "契約", desc: `ご契約内容をご確認のうえ、契約を結びます。${TBD("契約方法（電子契約など）")}` },
  { num: "04", title: "利用開始", desc: `住所のご利用・登記の手続きを始められます。${TBD("利用開始日")}` },
];

/* よくある質問。答えに事実でないことを書かない。決まっていない所は仮置き。
   FAQPage の構造化データにも同じ文が入る */
export const hubFaqs = [
  {
    q: "どんな業種でも法人登記できますか？",
    a: `登記できる業種は、お申し込み時に確認させていただきます。${TBD("登記をお断りする業種の基準")}`,
  },
  {
    q: "この住所で銀行口座は開設できますか？",
    a: `口座開設の可否は、各金融機関の審査で決まります。${TBD("審査の際にお渡しできる書類（契約書の写しなど）")}`,
  },
  {
    q: "許認可の申請に、この住所を使えますか？",
    a: `許認可の種類によっては、事務所としての実態（専用の区画など）が求められ、バーチャルオフィスの住所では申請できない場合があります。申請先の行政機関に事前にご確認ください。${TBD("対応できる許認可の例")}`,
  },
  {
    q: "郵便物はどのように扱われますか？",
    a: `届いた郵便物を受け取り、ご指定の住所へ転送します。${TBD("転送の頻度・費用、受け取れない郵便物（書留・荷物など）の扱い")}`,
  },
  {
    q: "オープン前でも申し込めますか？",
    a: `はい。現在、先行申込を受け付けています。コワーキングスペースは${"2027年4月"}のオープンを予定しています。${TBD("住所利用・法人登記の利用開始時期")}`,
  },
];

/* 申込フォームの選択肢。plans と同じ名前を使う */
export const applyOptions = [
  ...plans.map((p) => p.name),
  "まだ決めていない・相談したい",
  "お問い合わせのみ",
];
