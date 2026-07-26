import type { MetadataRoute } from "next";

// 확정된 도메인 (구매 진행 예정)
const siteUrl = "https://www.jejudodukkeobi.co.kr";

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
