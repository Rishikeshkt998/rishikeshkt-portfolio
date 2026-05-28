import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
          fontWeight: 900,
          color: "#ffffff",
          letterSpacing: "-0.5px",
          fontFamily: "sans-serif",
        }}
      >
        RKT
      </div>
    ),
    { ...size }
  );
}
