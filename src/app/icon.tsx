import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 7,
          border: "1px solid rgba(101, 200, 208, 0.4)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#65C8D0",
            fontSize: 15,
            fontWeight: 700,
            fontFamily: "sans-serif",
            letterSpacing: -0.5,
          }}
        >
          HS
        </div>
      </div>
    ),
    { ...size },
  );
}
