// Social share image for /schools.
import { ImageResponse } from "next/og";

export const alt = "Stellar Solution: school and preschool websites with online fee payment";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const star = "M15 5.5C15.9 12.2 18.8 15.1 25.5 16C18.8 16.9 15.9 19.8 15 26.5C14.1 19.8 11.2 16.9 4.5 16C11.2 15.1 14.1 12.2 15 5.5Z";
const spark = "M24 4.5C24.3 6.6 25.1 7.4 27.2 7.7C25.1 8 24.3 8.8 24 10.9C23.7 8.8 22.9 8 20.8 7.7C22.9 7.4 23.7 6.6 24 4.5Z";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "linear-gradient(135deg, #0B1220 0%, #13224A 100%)", color: "#FFFFFF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3B82F6" /><stop offset="1" stopColor="#1E3A8A" /></linearGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="url(#g)" />
            <path d={star} fill="#FFFFFF" />
            <path d={spark} fill="#BFDBFE" />
          </svg>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: 6 }}>STELLAR</span>
            <span style={{ fontSize: 28, letterSpacing: 10, color: "#94A3B8" }}>SOLUTION</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>School websites that bring admissions and parents' trust</div>
          <div style={{ fontSize: 30, color: "#CBD5E1" }}>Website · Online fee payment · WhatsApp · Google listing</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#14B8A6" }}>
          <span>Play schools, preschools and K-12 · Live in 2–4 weeks</span>
          <span style={{ color: "#94A3B8" }}>stellarsolution.in/schools</span>
        </div>
      </div>
    ),
    size,
  );
}
