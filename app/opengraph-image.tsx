import { ImageResponse } from "next/og";
import { siteMeta } from "@/data/site-content";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          background: "linear-gradient(180deg, #101010 0%, #141b24 100%)",
          color: "#ffffff",
          padding: "44px",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "1px solid rgba(126, 200, 245, 0.34)",
            borderRadius: "30px",
            padding: "46px",
            background: "linear-gradient(180deg, rgba(19, 19, 19, 0.96), rgba(14, 24, 38, 0.94))",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                display: "flex",
                color: "#7ec8f5",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.18em"
              }}
            >
              강사 포트폴리오
            </div>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 800, letterSpacing: "-0.05em" }}>
              {siteMeta.name}
            </div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", color: "#8ed2fb" }}>
              {siteMeta.role}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: "-0.045em",
                maxWidth: "860px",
                lineHeight: 1.18
              }}
            >
              생성형 AI를 현업에 바로 적용하는
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: "-0.045em",
                color: "#8ed2fb",
                maxWidth: "760px",
                lineHeight: 1.18
              }}
            >
              실습형 AI·DX 교육
            </div>
            <div style={{ display: "flex", fontSize: 24, color: "#d0d7e2", maxWidth: "920px", lineHeight: 1.55 }}>
              기업·공공기관·사회서비스 현장에 맞춘 교육 설계와 운영 경험을 담았습니다.
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
