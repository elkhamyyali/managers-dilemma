import { ImageResponse } from "next/og";
export const runtime = "edge";

export async function GET(req) {
  const p = new URL(req.url).searchParams;
  const t = (p.get("t") || "The Manager's Dilemma").slice(0, 40);
  const s = (p.get("s") || "").slice(0, 3);
  const st = (p.get("st") || "Six calls. 90 seconds.").slice(0, 40);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 70, background: "linear-gradient(180deg,#0b1530,#050a18)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#94a3b8", letterSpacing: 2 }}>THE MANAGER&apos;S DILEMMA</div>
          <div style={{ fontSize: 84, fontWeight: 800, marginTop: 30, lineHeight: 1.05 }}>{t}</div>
          <div style={{ fontSize: 38, color: "#a7f3d0", marginTop: 16 }}>{st}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <div style={{ fontSize: 150, fontWeight: 800 }}>{s}</div>
            {s ? <div style={{ fontSize: 40, color: "#94a3b8", marginLeft: 16 }}>/ 300</div> : null}
          </div>
          <div style={{ fontSize: 32, color: "#22c55e" }}>Can you beat it? Free, 90 seconds.</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
