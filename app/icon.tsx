import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * 파비콘: 임시 "두" 모노그램 (블랙 배경 + 골드)
 * ⚠️ 두꺼비 실제 매장 사진(정면 외관/간판)을 받으면, 실제 간판 표기에 맞춰 교체하세요.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0C",
          color: "#C9A227",
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        두
      </div>
    ),
    size
  );
}
