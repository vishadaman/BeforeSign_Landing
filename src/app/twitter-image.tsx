import { ImageResponse } from "next/og";

export const alt = "BeforeSign — Know Everything. Before You Sign.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "#FFFFFF",
          padding: "80px 96px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="56" height="56" viewBox="0 0 142 142" fill="none">
            <path
              d="M30.9362 83.6182C33.344 73.818 38.6693 64.6338 46.841 57.486C57.4237 48.2291 73.5008 49.3007 82.7521 59.8771C92.0032 70.4533 90.9257 86.5299 80.343 95.7867"
              stroke="#0039DC"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M62.1412 113.539C61.8203 113.211 61.4924 112.901 61.1879 112.552C51.9368 101.976 53.0142 85.8991 63.5967 76.6426"
              stroke="#0039DC"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42.674 101.966C40.631 89.3914 44.9218 76.0727 55.2201 67.0647C60.5114 62.4363 68.5514 62.9735 73.1771 68.2617C77.8028 73.55 77.2652 81.5898 71.9738 86.2182C66.6824 90.8466 66.1454 98.8865 70.771 104.175C75.3967 109.463 83.4362 110 88.7276 105.372C104.602 91.4866 106.217 67.3699 92.3398 51.5055C78.4631 35.6411 54.346 34.0323 38.4718 47.9175C34.9336 51.0124 31.8345 54.4221 29.1501 58.0553"
              stroke="#0039DC"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M113.188 80.4568C114.894 67.4379 111.239 53.7809 101.916 43.1217C92.5918 32.4623 79.5426 27.023 66.4123 26.9813"
              stroke="#0039DC"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 600, color: "#111111" }}>
            BeforeSign
          </span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 64,
            fontWeight: 600,
            color: "#111111",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            maxWidth: 900,
          }}
        >
          Know everything. Before you sign.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 26,
            color: "#4A4A4A",
            maxWidth: 820,
          }}
        >
          AI contract intelligence that explains every clause in plain English.
        </div>
      </div>
    ),
    { ...size },
  );
}
