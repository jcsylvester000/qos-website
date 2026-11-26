/** Shared 1200×630 social-sharing image: red field, white headline, the QOS thread. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

export async function ogImage(title: string, kicker: string) {
  const font = await readFile(join(process.cwd(), "src/app/fonts/archivo-black-latin.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#b71c22", color: "#fff", padding: "72px 80px", position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M-20 250 C 240 250 330 110 560 110 S 900 250 1220 170" stroke="rgba(255,255,255,0.35)" strokeWidth="22" fill="none" strokeLinecap="round" />
        </svg>
        <div style={{ display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, opacity: 0.9, marginBottom: 18, fontFamily: "Archivo" }}>{kicker}</div>
          <div style={{ fontSize: title.length > 40 ? 64 : 76, lineHeight: 1.05, fontFamily: "Archivo", maxWidth: 1000 }}>{title}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Archivo", data: font, weight: 400, style: "normal" }] },
  );
}
