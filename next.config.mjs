/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // 개발 서버를 휴대폰 등 LAN의 다른 기기에서 접속할 때, Next.js가 JS/RSC 요청을
  // 다른 오리진으로 간주해 차단하는 것을 허용. IP가 바뀌면(DHCP) 여기도 갱신 필요.
  // (프로덕션 빌드/배포에는 영향 없음 — 개발 서버 전용 설정)
  allowedDevOrigins: ["192.168.0.201"],
  images: {
    // 모든 이미지는 /public/images 로컬 파일이라 remotePatterns 불필요
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // 이미지 장기 캐싱 → 재방문 속도 및 Core Web Vitals 개선
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // 히어로 배경 영상 장기 캐싱
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
