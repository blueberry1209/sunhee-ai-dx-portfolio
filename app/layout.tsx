import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { seoKeywords, siteMeta } from "@/data/site-content";
import "./globals.css";

const bodyFont = Noto_Sans_KR({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://berry-digital.vercel.app"),
  title: `${siteMeta.name} | ${siteMeta.role}`,
  description: `${siteMeta.tagline} 강의 문의와 기업·공공기관 협업 제안으로 연결되는 최선희 강사 포트폴리오 웹사이트입니다.`,
  keywords: seoKeywords,
  openGraph: {
    url: "https://berry-digital.vercel.app",
    title: `${siteMeta.name} | ${siteMeta.role}`,
    description: siteMeta.tagline,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/opengraph-image?v=3",
        width: 1200,
        height: 630,
        alt: "최선희 AI 리터러시 · DX 교육 강사 공유 이미지"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMeta.name} | ${siteMeta.role}`,
    description: siteMeta.tagline,
    images: ["/opengraph-image?v=3"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css" />
      </head>
      <body className={bodyFont.variable}>{children}</body>
    </html>
  );
}
