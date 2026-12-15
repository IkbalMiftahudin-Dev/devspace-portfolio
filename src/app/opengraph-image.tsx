import { ImageResponse } from "next/og";
import { profileData } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#121214",
          color: "#f5f3ee",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#d49a6a",
          }}
        >
          <span>{profileData.shortRole}</span>
          <span>{profileData.locationLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
            }}
          >
            {profileData.displayName}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#a19c93",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            {profileData.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245,243,238,0.16)",
            paddingTop: 24,
            fontSize: 20,
            color: "#a19c93",
          }}
        >
          <span>{profileData.githubDisplay}</span>
          <span style={{ color: "#d49a6a" }}>PORTOFOLIO RESMI</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
