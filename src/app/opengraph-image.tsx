import { ImageResponse } from "next/og";

export const alt =
  "Muhammad Miran — AI engineer and security researcher. 2,400+ passing tests across three shipped systems.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(900px 520px at 82% -10%, rgba(59,130,246,0.35), transparent), linear-gradient(135deg, #0a0f1c 0%, #0d1526 100%)",
          color: "#e6eefc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#8fb4e8",
            letterSpacing: 2,
          }}
        >
          <div style={{ display: "flex" }}>~/miran</div>
          <div style={{ display: "flex" }}>muhammadmiran.com</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 6,
              color: "#60a5fa",
              textTransform: "uppercase",
            }}
          >
            AI engineer · security researcher
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
              marginTop: 18,
              color: "#ffffff",
            }}
          >
            Muhammad Miran
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 31,
              lineHeight: 1.45,
              color: "#a9b7cf",
              marginTop: 22,
              maxWidth: 920,
            }}
          >
            Secure AI systems inside hard authorization boundaries — and
            lab-verified research into the flaws that break them.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 18,
            fontSize: 25,
            color: "#c9d8f2",
          }}
        >
          <div
            style={{
              display: "flex",
              border: "1px solid #24365a",
              borderRadius: 12,
              padding: "14px 20px",
              background: "rgba(14,22,38,0.85)",
            }}
          >
            2,400+ passing tests
          </div>
          <div
            style={{
              display: "flex",
              border: "1px solid #24365a",
              borderRadius: 12,
              padding: "14px 20px",
              background: "rgba(14,22,38,0.85)",
            }}
          >
            3 shipped systems
          </div>
          <div
            style={{
              display: "flex",
              border: "1px solid #1e4630",
              borderRadius: 12,
              padding: "14px 20px",
              background: "rgba(7,16,9,0.9)",
              color: "#9fd8b4",
            }}
          >
            Open to remote roles + contract
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
