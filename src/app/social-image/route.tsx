import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export async function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "#f6f3eb", color: "#304d3d", border: "22px solid #304d3d" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        <svg width="125" height="125" viewBox="0 0 48 48" fill="none"><path d="M6 41V20C6 10 14 4 24 4s18 6 18 16v21H6Z" stroke="#ac8c56" strokeWidth="2.4"/><path d="M12 41V20c0-7 5-12 12-12s12 5 12 12v21" stroke="#ac8c56" strokeWidth="1.6"/><path d="m24 16 9 6-3 11H18l-3-11 9-6Z" stroke="#ac8c56" strokeWidth="1.8"/><path d="m15 22 15 11m3-11L18 33m6-17v11m-9-5h18" stroke="#ac8c56" strokeWidth="1.4"/></svg>
        <div style={{ display: "flex", fontSize: "76px", fontWeight: 700 }}>Dungeon Diaries</div>
      </div>
      <div style={{ display: "flex", marginTop: "52px", fontSize: "31px", letterSpacing: "5px", color: "#6e705f" }}>RPG · CO-OP · GUIDES</div>
      <div style={{ display: "flex", marginTop: "30px", fontSize: "25px" }}>zindangunlukleri.com</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
