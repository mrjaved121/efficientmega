import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

// Default Open Graph / Twitter image for all pages.
// Rendered in English (Latin font) so it works without loading an Arabic font at build time.
export const alt = siteConfig.name.en;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #1E3A8A 0%, #1e40af 60%, #15803d 140%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 18,
            background: "white",
            color: "#1E3A8A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          EM
        </div>
        <div style={{ fontSize: 40, fontWeight: 700 }}>{siteConfig.name.en}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, maxWidth: 1000 }}>
          {`Typing Centre, PRO & Business Setup in ${siteConfig.city.en}`}
        </div>
        <div style={{ fontSize: 30, opacity: 0.85 }}>
          Visas · Attestation · Translation · VAT · Court & Insurance services
        </div>
      </div>
      <div style={{ display: "flex", gap: 40, fontSize: 30, fontWeight: 600 }}>
        <div>{siteConfig.phoneDisplay}</div>
        <div style={{ opacity: 0.85 }}>{siteConfig.url.replace(/^https?:\/\//, "")}</div>
      </div>
    </div>,
    size,
  );
}
