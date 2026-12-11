import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon: same registration-mark monogram, larger canvas. */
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
          background: "#252525",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 18, left: 18, width: 28, height: 28, background: "#D52B1E" }} />
        <div style={{ fontSize: 84, fontWeight: 700, color: "#F7F7F5", letterSpacing: -3 }}>MH</div>
      </div>
    ),
    size
  );
}
