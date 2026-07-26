import type { MetadataRoute } from "next";

// ⚠️ 도메인 미구매 상태의 임시값입니다. 실제 도메인 구매 후 이 값을 교체하세요.
const siteUrl = "https://www.jejudukkeobi.co.kr";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      // 구글 이미지 검색 노출용
      images: [
        `${siteUrl}/images/facade.jpg`,
        `${siteUrl}/images/entrance.jpg`,
        `${siteUrl}/images/lobby-art.jpg`,
        `${siteUrl}/images/reception.jpg`,
        `${siteUrl}/images/room-lounge.jpg`,
      ],
    },
  ];
}
