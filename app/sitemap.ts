import type { MetadataRoute } from "next";

// 확정된 도메인 (구매 진행 예정)
const siteUrl = "https://www.jejudodukkeobi.co.kr";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      // 구글 이미지 검색 노출용
      images: [`${siteUrl}/images/jejudo-dukkeobi-pool-lounge.jpg`],
    },
  ];
}
