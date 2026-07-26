import type { MetadataRoute } from "next";

// ⚠️ 도메인 미구매 상태의 임시값입니다. 실제 도메인 구매 후 이 값을 교체하세요.
const siteUrl = "https://www.jejudukkeobi.co.kr";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // 콘텐츠 무단 수집 크롤러 차단 (검색 순위에는 영향 없음)
      { userAgent: ["AhrefsBot", "SemrushBot", "MJ12bot", "DotBot"], disallow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
