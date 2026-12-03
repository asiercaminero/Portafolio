import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = "Asier Caminero · Portafolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#ffffff",
          color: "#0c0c0c",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#6d6d6d" }}>
          <span>PORTAFOLIO PERSONAL</span>
          <span>BIZKAIA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#6d6d6d", letterSpacing: 2 }}>{profile.headline}</div>
          <div style={{ fontSize: 150, fontWeight: 400, letterSpacing: -7, lineHeight: 0.95, marginTop: 24 }}>ASIER</div>
          <div style={{ fontSize: 150, fontWeight: 400, letterSpacing: -7, lineHeight: 0.95, color: "#0c0c0c" }}>CAMINERO</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6d6d6d" }}>{profile.occupation}</div>
      </div>
    ),
    size,
  );
}
