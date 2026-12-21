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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "캔서뉴스 암요양병원 소개기사 무료 게재 캠페인 | 두손바이오",
  description:
    "암 전문 인터넷신문 캔서뉴스가 암요양병원 원장님을 대상으로 한 달간 병원 소개기사 10건을 완전 무료로 작성·게재해 드립니다. 전국 시도별 2곳 선점, 지금 바로 참여 신청하세요.",
  keywords: [
    "캔서뉴스",
    "두손바이오",
    "암요양병원",
    "병원 소개기사",
    "암 전문 신문",
    "무료 기사 게재",
    "병원 홍보",
  ],
  authors: [{ name: "두손바이오" }],
  openGraph: {
    title: "캔서뉴스 암요양병원 소개기사 무료 게재 캠페인",
    description:
      "한달 0원 완전 무료. 암요양병원 소개기사 10건을 캔서뉴스가 작성·게재해 드립니다. 전국 시도별 2곳 선점, 마감 임박.",
    url: siteUrl,
    siteName: "캔서뉴스",
    images: [
      {
        url: "/images/og_image.jpg",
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
    images: ["/images/og_image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "naver-site-verification": "", // 네이버 서치어드바이저 인증 코드 발급 후 입력
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={notoSansKR.variable}>
      <body>{children}</body>
    </html>
  );
}
