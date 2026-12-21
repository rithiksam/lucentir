import { ImageResponse } from "next/og"

export const alt = "Lucentir: see where AI breaks, before your users do."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** A band of dot rows below the headline, rising to the right like the site's hero. */
function dots() {
  const out: { x: number; y: number; s: number; a: number; red: boolean }[] = []
  for (let r = 0; r < 13; r++) {
    const step = 7 + r * 2.6
    for (let k = 0, x = (r * 5) % step; x < 1200; k++, x += step) {
      const y = 448 + r * r * 1.25 + r * 4 - x * 0.085
      if (y < 372 || y > 626) continue
      const h = Math.abs(Math.sin(k * 12.9898 + r * 78.233) * 43758.5453) % 1
      out.push({ x, y, s: 1.6 + r * 0.22, a: 0.85 - r * 0.055, red: h < 0.045 })
    }
  }
  return out
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#000",
          color: "#fff",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {dots().map((d, k) => (
          <div
            key={k}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: d.s,
              height: d.s,
              background: d.red ? "#f2382e" : `rgba(214,220,230,${Math.min(1, d.a)})`,
            }}
          />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", position: "relative", width: 34, height: 34 }}>
            <div style={{ position: "absolute", left: 4, top: 4, width: 5, height: 26, background: "#fff" }} />
            <div style={{ position: "absolute", left: 4, top: 25, width: 13, height: 5, background: "#fff" }} />
            <div style={{ position: "absolute", left: 20, top: 25, width: 5, height: 5, background: "#fff" }} />
            <div style={{ position: "absolute", left: 28, top: 25, width: 5, height: 5, background: "#f2382e" }} />
          </div>
          <div style={{ fontSize: 34, letterSpacing: -0.5 }}>Lucentir</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 70, fontSize: 64, lineHeight: 1.12, letterSpacing: -1.5 }}>
          <div>See where AI breaks,</div>
          <div>before your users do.</div>
        </div>
      </div>
    ),
    size,
  )
}
