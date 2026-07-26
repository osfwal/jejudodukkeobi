import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "제주도 비키니룸 두꺼비 Dukkeobi",
    short_name: "두꺼비",
    description:
      "제주시 신제주 프리미엄 비키니룸 라운지. 24시간 예약, 인원별 정찰제, 무료 픽업·발렛파킹.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0C",
    theme_color: "#0A0A0C",
    lang: "ko",
    categories: ["nightlife", "entertainment"],
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}
