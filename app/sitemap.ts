import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// 확정된 도메인 (구매 진행 예정)
const siteUrl = "https://www.jejudodukkeobi.co.kr";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      // 빌드 시각(new Date())이 아니라 실제 내용 수정일 — 구글은 lastmod가 정확할 때만 신뢰함.
      // changefreq/priority는 구글이 무시하므로 제거.
      lastModified: site.updatedAt,
      // 구글 이미지 검색 노출용
      images: [`${siteUrl}/images/jejudo-bikini-room-dukkeobi-pool-lounge.jpg`],
    },
  ];
}
