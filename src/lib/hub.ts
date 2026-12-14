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
  /** 名前の下に小さく出す読み（2＝に・4＝し・0＝お）。「2.4.0 Hub」の下なので Hub は重ねない */
  reading: "NISHIO",
  /** ロゴのコピー */
  tagline: "挑戦が、めぐる。",
  english: "CHALLENGE. CONNECT. CREATE.",
  vision: "西尾に、挑戦がめぐり続ける文化をつくる。",
  mission: "「やってみたい」を、「やってみる」へ。",
  /** コンセプト資料の説明文 */
  concept:
    "2.4.0 Hubは、西尾の学生・若者・地域で働く人・企業、そして西尾の外からやってくるチャレンジャーが交わり、新しい挑戦と共創が生まれるコワーキング＆コミュニティ拠点です。",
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
  /** 料金の表示。複数行あるときは配列 */
  price: string[];
  note?: string;
};

/* コワーキングの料金（RYU さん決定・2026年12月）
   ・社会人：1日500円
   ・学生：無料（期間限定）
   ・月額会員：2027年3月に決定
   バーチャルオフィス（住所利用・法人登記・郵便）の料金は、法令の確認後に決める */
export const COWORKING_DAY_PRICE = "1日 500円";

export const plans: HubPlan[] = [
  {
    id: "coworking",
    name: "コワーキング",
    summary: "仕事・勉強・打ち合わせに使える席。1日単位で使えます。",
    price: [`社会人：${COWORKING_DAY_PRICE}`, "学生：無料（期間限定）"],
    note: `学生の無料期間は${TBD("期間")}。月額会員の料金は2027年3月に決定予定です。`,
  },
  {
    id: "address",
    name: "住所利用",
    summary: "名刺・Webサイト・各種登録に、西尾市本町の住所を使えます。",
    price: [`月額 ${TBD("料金")}`],
  },
  {
    id: "registration",
    name: "法人登記",
    summary: "西尾市本町の住所を、会社の本店所在地として登記に使えます。",
    price: [`月額 ${TBD("料金")}`],
  },
  {
    id: "mail",
    name: "郵便物の受け取り・転送",
    summary: "届いた郵便物を受け取り、ご指定の住所へ転送します。",
    price: [`月額 ${TBD("料金")}`],
  },
];

/* 比較表。○ は「プラン名からそのまま言えること」だけ。
   それ以外の組み合わせは未定なので仮置き */
export const compareRows: { label: string; values: Record<string, string> }[] = [
  {
    label: "料金",
    values: {
      coworking: `社会人 ${COWORKING_DAY_PRICE}／学生 無料（期間限定）`,
      address: `月額 ${TBD("料金")}`,
      registration: `月額 ${TBD("料金")}`,
      mail: `月額 ${TBD("料金")}`,
    },
  },
  {
    label: "月額会員",
    values: { coworking: "2027年3月に決定予定", address: "—", registration: "—", mail: "—" },
  },
  {
    label: "スペースでの作業",
    values: { coworking: "○", address: TBD("可否"), registration: TBD("可否"), mail: TBD("可否") },
  },
  {
    label: "住所の利用（名刺・Web）",
    values: { coworking: TBD("可否"), address: "○", registration: "○", mail: TBD("内容") },
  },
  {
    label: "法人登記",
    values: { coworking: TBD("可否"), address: TBD("可否"), registration: "○", mail: TBD("可否") },
  },
  {
    label: "郵便物の受け取り・転送",
    values: { coworking: TBD("可否"), address: TBD("内容"), registration: TBD("内容"), mail: "○" },
  },
];

/* 利用の流れ。本人確認は犯罪収益移転防止法に基づく手続きの見込み。
   フォームでは身分証を受け取らない（申込後に案内する） */
export const flow = [
  { num: "01", title: "申込・見学", desc: "このページのフォームから、ご希望のプランを選んでお申し込みください。見学のご希望もフォームから受け付けます。" },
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
  {
    q: "学生も使えますか？",
    a: `使えます。学生の方は、期間限定で無料でご利用いただけます。${TBD("無料期間")}`,
  },
];

/* 申込フォームの選択肢。plans と同じ名前を使う */
export const applyOptions = [
  ...plans.map((p) => p.name),
  "見学したい",
  "まだ決めていない・相談したい",
  "お問い合わせのみ",
];

/* ------------------------------------------------------------
   ここから下は、コンセプト資料（2.4.0 Hub 構想）の内容。
   資料に書いてあることだけを載せる。
------------------------------------------------------------ */

/** この場所の役割 */
export const roles = [
  { en: "WORK", ja: "働く", desc: "集中して仕事・勉強する", color: "#2a9d8f" },
  { en: "CONNECT", ja: "出会う", desc: "人とつながり、世界が広がる", color: "#f08a3c" },
  { en: "CHALLENGE", ja: "やってみる", desc: "アイデアを試し、形にしてみる", color: "#2f8fbf" },
  { en: "CREATE", ja: "一緒につくる", desc: "プロジェクトや企画が生まれる", color: "#7aa63a" },
  { en: "CIRCULATE", ja: "次につなぐ", desc: "挑戦が誰かの一歩になる", color: "#e05a5a" },
];

/** こんな人へ */
export const targets = [
  { who: "学生・若者", want: "学校の外で、世界を広げたい人" },
  { who: "社会人・フリーランス", want: "働く場と、つながりがほしい人" },
  { who: "挑戦したい人", want: "イベントや企画をやってみたい人" },
  { who: "企業・地域プレイヤー", want: "若者や地域と、新しい接点をつくりたい人" },
  { who: "外から来るチャレンジャー", want: "西尾で人とつながり、何かを始めたい人" },
];

/** 主な機能・サービス */
export const features = [
  { name: "コワーキング", desc: "仕事・勉強・打ち合わせに使える、日常の拠点。" },
  { name: "コミュニティ", desc: "人と出会い、つながれる会員コミュニティ。" },
  { name: "チャレンジ支援", desc: "イベント開催・企画相談など、やってみるを後押し。" },
  { name: "イベントスペース", desc: "交流会・勉強会など、小さな挑戦の実験の場。" },
  { name: "ビジネス拠点", desc: "住所利用・法人登記・ポスト利用などに対応。", highlight: true },
];

/** 空間イメージ（写真は site-images.ts。届くまでは仮置きの枠） */
export const spaces = [
  { name: "コワーキングエリア", image: "hubSpaceCoworking" },
  { name: "イベントスペース", image: "hubSpaceEvent" },
  { name: "ミーティング／オンラインブース", image: "hubSpaceMeeting" },
  { name: "チャレンジウォール", image: "hubSpaceWall" },
] as const;

/** 挑戦がめぐる流れ */
export const cycle = [
  { name: "出会う", desc: "人とつながる" },
  { name: "つながる", desc: "アイデアが交わる" },
  { name: "やってみる", desc: "挑戦する" },
  { name: "次の挑戦へ", desc: "誰かの一歩になる" },
];

/** 場で生まれる活動（どちらも仮の名前） */
export const activities = [
  { name: "Connect Cafe（仮）", desc: "気軽につながる交流の場" },
  { name: "Challenge Night（仮）", desc: "挑戦やアイデアを持ち寄る場" },
];
