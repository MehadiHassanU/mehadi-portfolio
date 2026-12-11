import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: ink field, red registration square, paper monogram. */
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
          background: "#252525",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 6, left: 6, width: 10, height: 10, background: "#D52B1E" }} />
        <div style={{ fontSize: 30, fontWeight: 700, color: "#F7F7F5", letterSpacing: -1 }}>MH</div>
      </div>
    ),
    size
  );
}
