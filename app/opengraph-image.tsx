import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Bar Moshe, for your team";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "#ffffff", color: "#0b0b0b" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#b8402b", fontWeight: 700 }}>bar for Physical AI</div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 800, marginTop: 16 }}>Bar Moshe</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 12 }}>AI Engineer, for a physical AI team</div>
      </div>
    ),
    { ...size },
  );
}
