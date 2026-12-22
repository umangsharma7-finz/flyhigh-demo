import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brandImage";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "FlyHigh Freight Services: freight forwarding from Mumbai, by air and sea";

/** Share image for links on social apps and chat. Same size and alt text as the reference's. */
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
          padding: 80,
          background: "#F3F6F9",
          color: "#0C1B2E",
        }}
      >
        <div style={{ width: 120, height: 120, display: "flex" }}>
          <BrandMark size={120} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#00629C", letterSpacing: 4, textTransform: "uppercase" }}>
            Sahar Cargo, Mumbai · Since 2017
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.08, marginTop: 20 }}>
            FlyHigh Freight Services
          </div>
          <div style={{ fontSize: 36, color: "#47566E", marginTop: 20 }}>
            Freight forwarding from Mumbai, by air and sea
          </div>
        </div>
      </div>
    ),
    size,
  );
}
