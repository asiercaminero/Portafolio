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
          background: "#000000",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#ffb829" }}>
          <span>PORTAFOLIO</span>
          <span>PROYECTOS · LOGROS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 96, fontWeight: 400, letterSpacing: -4, lineHeight: 0.95 }}>Proyectos que vuelan,</div>
          <div style={{ fontSize: 96, fontWeight: 400, letterSpacing: -4, lineHeight: 0.95 }}>ruedan y compiten.</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9a9a9a" }}>Asier Caminero · {profile.occupation}</div>
      </div>
    ),
    size,
  );
}
