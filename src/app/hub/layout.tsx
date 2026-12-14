import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import { Analytics } from "@/components/ui/Analytics";
import { hub, HUB_ORIGIN, COMPANY_ORIGIN } from "@/lib/hub";

/* ============================================================
   2.4.0 Hub（hub.moments-share.com）のルートレイアウト。
   会社サイトの (site)/layout.tsx とは別物で、会社のフッターや
   Organization の構造化データはここには出ない。
   src/proxy.ts が hub.moments-share.com をこの配下へ振り分ける。
   ============================================================ */

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const title = `西尾市のコワーキング・バーチャルオフィス・法人登記｜${hub.name}（NISHIO HUB）`;
const description = `挑戦が、めぐる。愛知県西尾市本町5-2のコワーキング＆コミュニティ拠点「2.4.0 Hub」。コワーキングは社会人1日500円・学生は期間限定で無料。住所利用・法人登記は月額3,300円（税込）、郵便物の受け取り・保管込み（ご契約は来館で）。2027年4月オープン予定、先行申込受付中。運営：Moments Share合同会社。`;

export const metadata: Metadata = {
  metadataBase: new URL(HUB_ORIGIN),
  title,
  description,
  alternates: { canonical: `${HUB_ORIGIN}/` },
  openGraph: {
    title,
    description,
    siteName: hub.name,
    locale: "ja_JP",
    type: "website",
    url: `${HUB_ORIGIN}/`,
    // 2.4.0 Hub 専用のOGP画像ができたら差し替える（いまは会社サイトの画像）
    images: [{ url: `${COMPANY_ORIGIN}/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${COMPANY_ORIGIN}/og-image.jpg`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${HUB_ORIGIN}/#business`,
      name: hub.name,
      alternateName: "Nishio Hub",
      slogan: hub.tagline,
      logo: `${HUB_ORIGIN}/logo/240hub-logo.webp`,
      description,
      url: `${HUB_ORIGIN}/`,
      image: `${COMPANY_ORIGIN}/og-image.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: hub.streetAddress,
        addressLocality: hub.locality,
        addressRegion: hub.region,
        postalCode: hub.postalCode,
        addressCountry: "JP",
      },
      geo: { "@type": "GeoCoordinates", latitude: hub.geo.latitude, longitude: hub.geo.longitude },
      hasMap: hub.mapUrl,
      areaServed: { "@type": "AdministrativeArea", name: "愛知県西尾市" },
      // 運営会社。会社サイトの構造化データと @id でつなぐ
      parentOrganization: { "@id": `${COMPANY_ORIGIN}/#organization`, name: "Moments Share合同会社", url: `${COMPANY_ORIGIN}/` },
      makesOffer: [
        // 料金が決まっているものだけ price を入れる
        {
          "@type": "Offer",
          name: "コワーキング 1日利用（社会人）",
          price: 500,
          priceCurrency: "JPY",
          itemOffered: { "@type": "Service", name: "コワーキング" },
        },
        {
          "@type": "Offer",
          name: "住所利用・法人登記（郵便物の受け取り・保管込み）",
          price: 3300,
          priceCurrency: "JPY",
          priceSpecification: { "@type": "UnitPriceSpecification", price: 3300, priceCurrency: "JPY", unitText: "月", valueAddedTaxIncluded: true },
          itemOffered: { "@type": "Service", name: "バーチャルオフィス（住所利用・法人登記）" },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${HUB_ORIGIN}/#website`,
      url: `${HUB_ORIGIN}/`,
      name: hub.name,
      publisher: { "@id": `${COMPANY_ORIGIN}/#organization` },
      inLanguage: "ja-JP",
    },
  ],
};

export default function HubLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.dataset.js="1"' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${notoSansJP.className} min-h-full bg-hub-bg antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:rounded focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          メインコンテンツへスキップ
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
