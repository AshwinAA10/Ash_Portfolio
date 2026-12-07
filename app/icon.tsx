import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          background: "#0B090E",
          color: "#FF5526",
          fontSize: 18,
          fontWeight: 800,
          borderRadius: 6,
          border: "1px solid rgba(255, 85, 38, 0.5)",
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
