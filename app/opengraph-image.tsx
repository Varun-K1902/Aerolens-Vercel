import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Aerolens: aerial cinematography by Naga Raju";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const still = await readFile(join(process.cwd(), "public/media/stills/city-grid.jpg"));
  const src = `data:image/jpeg;base64,${still.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#08090a" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1200} height={675} style={{ position: "absolute", top: -20, left: 0, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(8,9,10,0.95) 0%, rgba(8,9,10,0.55) 50%, rgba(8,9,10,0.25) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 64, bottom: 60, right: 64, display: "flex", flexDirection: "column", color: "#ece8e1" }}>
          <div style={{ fontSize: 22, letterSpacing: 8, color: "#f2a93b", textTransform: "uppercase" }}>Aerolens</div>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -3, lineHeight: 1, marginTop: 18 }}>
            The world tells a different story from above.
          </div>
          <div style={{ fontSize: 26, marginTop: 22, color: "rgba(236,232,225,0.7)" }}>
            Aerial &amp; FPV cinematography by Naga Raju, DGCA certified drone pilot
          </div>
        </div>
      </div>
    ),
    size,
  );
}
