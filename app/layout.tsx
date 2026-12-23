import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

const siteUrl = "https://www.example.com"; // TODO: 실제 배포 도메인으로 교체

const pageTitle = "캔서뉴스 암요양병원 소개기사 무료 게재 캠페인 | 두손바이오";
const pageDescription =
  "암 전문 인터넷신문 캔서뉴스가 암요양병원 원장님을 대상으로 한 달간 병원 소개기사 10건을 완전 무료로 작성·게재해 드립니다. 전국 시·도별 선착순 1곳 한정, 지금 바로 상담 신청하세요.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "캔서뉴스",
    "두손바이오",
    "암요양병원",
    "병원 소개기사",
    "암 전문 신문",
    "무료 기사 게재",
    "병원 홍보",
    "네이버 1면 노출",
  ],
  authors: [{ name: "두손바이오" }],
  category: "business",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "캔서뉴스 암요양병원 소개기사 무료 게재 캠페인",
    description:
      "한달 0원 완전 무료. 암요양병원 소개기사 10건을 캔서뉴스가 작성·게재해 드립니다. 전국 시·도별 선착순 1곳 한정, 마감 임박.",
    url: siteUrl,
    siteName: "캔서뉴스",
    images: [
      {
        url: "/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "캔서뉴스 암요양병원 무료 기사 게재 캠페인",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "캔서뉴스 암요양병원 소개기사 무료 게재 캠페인",
    description:
      "한달 0원 완전 무료. 암요양병원 소개기사 10건을 캔서뉴스가 작성·게재해 드립니다.",
    images: ["/images/og_image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    other: {
      "naver-site-verification": "", // 네이버 서치어드바이저 인증 코드 발급 후 입력
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "두손바이오",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo-cancernews.png`,
      },
      brand: {
        "@type": "Brand",
        name: "캔서뉴스",
      },
      sameAs: ["https://cancernews.kr"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+82-1588-2329",
        contactType: "customer service",
        areaServed: "KR",
        availableLanguage: ["Korean"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "캔서뉴스 암요양병원 소개기사 무료 게재 캠페인",
      inLanguage: "ko-KR",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#service` },
      inLanguage: "ko-KR",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#service`,
      name: "암요양병원 소개기사 작성·게재 캠페인",
      serviceType: "언론 홍보 기사 대행",
      description:
        "암 전문 인터넷신문 캔서뉴스가 암요양병원 소개기사 10건을 작성·게재하고, 네이버 1면 노출과 312개 제휴 신문사 공유를 지원하는 병원 홍보 서비스입니다.",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "대한민국" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "암요양병원 운영자",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KRW",
        availability: "https://schema.org/LimitedAvailability",
        url: `${siteUrl}/#contact`,
        description:
          "첫 달 소개기사 10건 작성·게재 완전 무료, 전국 시·도별 선착순 1곳 한정. 1개월 이후 월 200,000원(기사 추가 의뢰 시 건당 10,000원).",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={notoSansKR.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
