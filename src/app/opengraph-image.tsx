import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "E Vyapar Sarthi: Amazon, Flipkart, Myntra and Meesho account management";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "public/brand/logo-mark.png"), "base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #0a2647 0%, #1f3b73 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 104, height: 104, borderRadius: 26, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={logo} alt="" width={88} height={88} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>E Vyapar Sarthi</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 68, fontWeight: 800, lineHeight: 1.1, display: "flex", flexWrap: "wrap" }}>
          <span>Account management for&nbsp;</span>
          <span style={{ color: "#ffc300" }}>online sellers</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 34, color: "#cfe0ff" }}>Amazon · Flipkart · Myntra · Meesho</div>
        <div style={{ marginTop: 12, fontSize: 28, color: "#9fb8e6" }}>GST, registrations and tax filing from ₹500</div>
      </div>
    ),
    size,
  );
}
