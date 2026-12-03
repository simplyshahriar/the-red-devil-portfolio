import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101827",
          borderRadius: 38,
          border: "4px solid rgba(101, 200, 208, 0.4)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#65C8D0",
            fontSize: 82,
            fontWeight: 700,
            fontFamily: "sans-serif",
            letterSpacing: -2,
          }}
        >
          HS
        </div>
      </div>
    ),
    { ...size },
  );
}
