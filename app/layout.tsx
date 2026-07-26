import type { Metadata, Viewport } from "next";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site, faqs } from "@/lib/site";
import "./globals.css";

// ⚠️ 도메인 미구매 상태의 임시값입니다. 실제 도메인 구매 후 이 값을 교체하세요.
const siteUrl = "https://www.jejudukkeobi.co.kr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // 구글 검색결과 노출 타이틀: "제주도 비키니룸 두꺼비 공식홈페이지" 고정
    default: "제주도 비키니룸 두꺼비 공식홈페이지",
    template: "%s | 제주도 비키니룸 두꺼비 공식홈페이지",
  },
  description:
    "제주도 비키니룸 두꺼비(TOAD) 공식 홈페이지. 제주 비키니룸·제주도 두꺼비·제주 두꺼비·제주 비키니룸 두꺼비를 찾는다면 이곳, 신제주 프리미엄 비키니룸 라운지. 24시간 예약 010-9049-1953, 인원별 정찰제, 제주도권 무료 픽업·무료 발렛파킹.",
  keywords: [
    // 메인 키워드
    "제주도 비키니룸",
    "제주 비키니룸",
    "제주도 두꺼비",
    "제주 두꺼비",
    "제주도 비키니룸 두꺼비",
    "제주 비키니룸 두꺼비",
    // 서브 키워드
    "제주도 유흥",
    "제주 유흥",
    "제주 신광로 비키니룸",
    "TOAD 제주",
    "jeju bikini room",
    "jeju dukkeobi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "제주도 비키니룸 두꺼비 공식홈페이지",
    title: "제주도 비키니룸 두꺼비 공식홈페이지",
    description:
      "제주 비키니룸·제주도 두꺼비의 기준. 신제주 프리미엄 비키니룸 라운지. 24시간 예약, 인원별 정찰제, 무료 픽업·발렛파킹.",
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "제주도 비키니룸 두꺼비 TOAD" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "제주도 비키니룸 두꺼비 공식홈페이지",
    description: "제주 비키니룸·제주도 두꺼비의 기준. 신제주 프리미엄 비키니룸 라운지. 24시간 예약, 정찰제, 무료 픽업·발렛.",
    images: ["/og-image.jpg"],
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
  formatDetection: { telephone: true },
  applicationName: "제주도 비키니룸 두꺼비 TOAD",
  authors: [{ name: "제주도 비키니룸 두꺼비" }],
  creator: "제주도 비키니룸 두꺼비",
  publisher: "제주도 비키니룸 두꺼비",
  category: "nightlife",
  manifest: "/manifest.webmanifest",
  // ⚠️ 구글 서치콘솔에서 발급받은 값으로 교체하세요 (미입력 시 태그 미출력)
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ?? "",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["NightClub", "LocalBusiness"],
      "@id": `${siteUrl}/#business`,
      // ⚠️ 구글 마이 비즈니스(Business Profile) 등록 후, 거기 상호명과 정확히 일치시키세요 — NAP 일치가 로컬 SEO 핵심 신호
      name: "제주도 비키니룸 두꺼비",
      alternateName: [
        "두꺼비",
        "TOAD",
        "제주 두꺼비",
        "제주도 두꺼비",
        "제주 비키니룸",
        "제주도 비키니룸",
        "제주 비키니룸 두꺼비",
        "제주도 비키니룸 두꺼비 공식홈페이지",
      ],
      description:
        "제주시 신제주에 위치한 프리미엄 비키니룸 라운지. 인원별 정찰제, 제주도권 무료 픽업 및 무료 발렛파킹 제공.",
      url: siteUrl,
      telephone: "+82-10-9049-1953",
      priceRange: "₩₩₩",
      currenciesAccepted: "KRW",
      // 인원별 정찰제 — 구글 검색결과 가격 리치 스니펫 노출용
      makesOffer: [
        { "@type": "Offer", name: "1인 이용료", price: "320000", priceCurrency: "KRW" },
        { "@type": "Offer", name: "2인 이용료", price: "440000", priceCurrency: "KRW" },
        { "@type": "Offer", name: "3인 이용료", price: "560000", priceCurrency: "KRW" },
      ],
      image: [
        `${siteUrl}/images/facade.jpg`,
        `${siteUrl}/images/lobby-art.jpg`,
        `${siteUrl}/images/room-lounge.jpg`,
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "신광로 75",
        addressLocality: "제주시",
        addressRegion: "제주특별자치도",
        addressCountry: "KR",
      },
      // ⚠️ 좌표는 도로(신광로) 단위 근사값입니다(OSM 지오코딩, 번지 75까지는 해상 안 됨).
      // 구글맵/네이버지도에서 건물 핀을 직접 찍어 더 정밀한 좌표로 교체하면 좋습니다.
      geo: { "@type": "GeoCoordinates", latitude: 33.4873562, longitude: 126.4900297 },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
      // 연중무휴 24시간 영업. 구글 마이 비즈니스(Business Profile)에도 동일하게 "24시간 영업"으로 등록하세요.
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      areaServed: { "@type": "AdministrativeArea", name: "제주특별자치도" },
      knowsLanguage: ["ko"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "제주도 비키니룸 두꺼비 공식홈페이지",
      alternateName: ["제주도 비키니룸 두꺼비 TOAD", "제주 비키니룸 두꺼비", "제주도 두꺼비"],
      inLanguage: "ko-KR",
      publisher: { "@id": `${siteUrl}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* 폰트 CDN 사전 연결 → LCP 개선 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {/* canonical은 metadata.alternates.canonical 이 자동 생성 (중복 방지) */}
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* 접근성: 키보드 사용자용 본문 바로가기 */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-black"
        >
          본문으로 건너뛰기
        </a>
        <SmoothScroll>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
