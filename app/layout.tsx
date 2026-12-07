import type { Metadata, Viewport } from "next";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site, faqs, priceTiers, priceIncludes, priceAllInclusive, usage } from "@/lib/site";
// Pretendard 자체 호스팅 (npm 패키지) — 외부 CDN(jsdelivr) 연결·렌더링 차단 제거.
// unicode-range 분할(dynamic subset)이라 페이지에 쓰인 글자 묶음만 내려받음.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// 확정된 도메인 (구매 진행 예정)
const siteUrl = "https://www.jejudodukkeobi.co.kr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // 구글 검색결과 노출 타이틀: "제주도 비키니룸 두꺼비 공식홈페이지" 고정
    default: "제주도 비키니룸 두꺼비 공식홈페이지",
    template: "%s | 제주도 비키니룸 두꺼비 공식홈페이지",
  },
  // 키워드 나열 대신 검색자가 바로 쓸 수 있는 정보(위치·공식 가격·예약)로 구성한 자연 문장
  description:
    "제주도 비키니룸 두꺼비가 직접 운영하는 공식 홈페이지입니다. 제주공항에서 차로 약 10분 거리인 신제주 신광로 75에 있으며, 1인 33만원부터 양주·안주·TC·룸비까지 모두 포함된 인원별 공식 가격과 제주도 전역 무료 픽업, 24시간 예약 방법을 안내합니다.",
  keywords: [
    // 메인 키워드
    "제주도 비키니룸",
    "제주 비키니룸",
    "제주도 두꺼비",
    "제주 두꺼비",
    "제주도 비키니룸 두꺼비",
    "제주 비키니룸 두꺼비",
    "제주도 연동 비키니룸",
    "제주 연동 비키니룸",
    // 서브 키워드
    "제주도 유흥",
    "제주 유흥",
    "제주 신광로 비키니룸",
    "Dukkeobi 제주",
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
      "신제주 신광로의 프라이빗 비키니룸 라운지. 인원별 공식 가격, 무료 픽업·발렛, 24시간 예약 안내.",
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "제주도 비키니룸 두꺼비 Dukkeobi" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "제주도 비키니룸 두꺼비 공식홈페이지",
    description: "신제주 신광로의 프라이빗 비키니룸 라운지. 인원별 공식 가격, 무료 픽업·발렛, 24시간 예약 안내.",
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
  applicationName: "제주도 비키니룸 두꺼비 Dukkeobi",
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
      // 실제로 불리는 상호 변형만. "제주도 비키니룸" 같은 업종 일반명은 상호가 아니므로 넣지 않음
      alternateName: ["두꺼비", "Dukkeobi", "제주 두꺼비", "제주도 두꺼비", "제주 비키니룸 두꺼비"],
      description:
        "제주시 신제주 신광로에 위치한 프리미엄 비키니룸 라운지. 주대·TC·룸비 포함 인원별 정찰제, 제주도 전역 24시간 무료 픽업 및 무료 발렛파킹 제공.",
      url: siteUrl,
      telephone: "+82-10-9049-1953",
      // 구글 권장 형식(숫자 범위, 100자 미만) — 인원별 공식 가격 최저~최고
      priceRange: `₩${priceTiers[0].amount!.toLocaleString("en-US")}~₩${priceTiers[2].amount!.toLocaleString("en-US")}`,
      logo: `${siteUrl}/icon.png`,
      currenciesAccepted: "KRW",
      // 인원별 정찰제 — 구글이 업소 정보를 이해하는 데 쓰는 보조 신호 (검색결과에 가격 리치 스니펫이 뜨는 기능은 아님)
      makesOffer: priceTiers
        .filter((p) => p.amount)
        .map((p) => ({
          "@type": "Offer",
          name: `${p.label} 이용료`,
          description: `${priceIncludes.join(", ")} 포함, ${priceAllInclusive.join("·")} 포함, 기본 ${usage.baseMinutes}분`,
          price: String(p.amount),
          priceCurrency: "KRW",
        })),
      // 구글 권장: 여러 화면비 이미지 제공 — 인트로 실사진(세로) + OG 이미지(가로 1200x630, 같은 매장 풀사이드)
      image: [
        `${siteUrl}/images/jejudo-bikiniroom-dukkeobi-pool-lounge.jpg`,
        `${siteUrl}/og-image.jpg`,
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
      alternateName: ["제주도 비키니룸 두꺼비 Dukkeobi", "제주 비키니룸 두꺼비", "제주도 두꺼비"],
      inLanguage: "ko-KR",
      publisher: { "@id": `${siteUrl}/#business` },
    },
    {
      // 이 페이지가 업소 본인이 운영하는 공식 페이지이며 언제 갱신됐는지 명시 (화면의 "최종 업데이트"와 동일 값)
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "제주도 비키니룸 두꺼비 공식홈페이지",
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#business` },
      dateModified: site.updatedAt,
      primaryImageOfPage: `${siteUrl}/images/jejudo-bikiniroom-dukkeobi-pool-lounge.jpg`,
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
