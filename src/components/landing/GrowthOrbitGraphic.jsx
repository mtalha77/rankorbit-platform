import { FONT_D } from "../../lib/theme";
import { BrandMark } from "./BrandMark";

const NODES = [
  { name: "Google", label: "Google", bg: "#fff", angle: -125 },
  { name: "GoogleMaps", label: "Google Maps", bg: "#fff", angle: -45 },
  { name: "AppleMaps", label: "Apple Maps", bg: "#fff", angle: 35 },
  { name: "ChatGPT", label: "ChatGPT", bg: "#10A37F", angle: 110, color: "#fff" },
  { name: "Gemini", label: "Gemini", bg: "#fff", angle: 170, color: "#8B5CF6" },
];

/** Compact Google Business Profile for Rank Orbit — shown on the laptop screen */
function RankOrbitGmbProfile({ isMobile }) {
  const pad = isMobile ? 8 : 10;
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: isMobile ? 8 : 10,
        height: "100%",
        boxSizing: "border-box",
        padding: pad,
        display: "flex",
        flexDirection: "column",
        gap: isMobile ? 6 : 8,
        overflow: "hidden",
        color: "#202124",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
        <BrandMark name="Google" size={isMobile ? 14 : 16} />
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            padding: "2px 6px",
            borderRadius: 6,
            background: "#E6F4EA",
            color: "#137333",
            fontSize: isMobile ? 8 : 9,
            fontWeight: 800,
            letterSpacing: ".2px",
          }}
        >
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#137333" strokeWidth="3" strokeLinecap="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Verified
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <img
          src="/android-chrome-512x512.png"
          alt=""
          width={40}
          height={40}
          style={{
            width: isMobile ? 34 : 40,
            height: isMobile ? 34 : 40,
            borderRadius: 8,
            objectFit: "cover",
            background: "#0B1220",
            flexShrink: 0,
            border: "1px solid #E8EAED",
          }}
        />
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontFamily: FONT_D,
              fontSize: isMobile ? 12 : 14,
              fontWeight: 800,
              letterSpacing: "-.2px",
              lineHeight: 1.15,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Rank Orbit
          </div>
          <div style={{ fontSize: isMobile ? 9 : 10, fontWeight: 600, color: "#5F6368", marginTop: 2 }}>
            Marketing agency
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: isMobile ? 9 : 10, fontWeight: 700, color: "#3C4043" }}>
        <span style={{ color: "#F4B400", letterSpacing: 0.5 }}>★★★★★</span>
        <span>5.0</span>
        <span style={{ color: "#80868B", fontWeight: 600 }}>(42)</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
        {["/ai-thumb-1.webp", "/ai-thumb-2.webp", "/ai-thumb-3.webp"].map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            style={{
              width: "100%",
              height: isMobile ? 28 : 36,
              borderRadius: 6,
              objectFit: "cover",
              display: "block",
              background: "#F1F3F4",
            }}
          />
        ))}
      </div>

      <div style={{ display: "flex", gap: 4 }}>
        {["Website", "Directions", "Call"].map((a) => (
          <div
            key={a}
            style={{
              flex: 1,
              textAlign: "center",
              padding: isMobile ? "4px 0" : "5px 0",
              borderRadius: 999,
              background: "#E8F0FE",
              color: "#1A73E8",
              fontSize: isMobile ? 8 : 9,
              fontWeight: 800,
            }}
          >
            {a}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 3, fontSize: isMobile ? 8.5 : 9.5, fontWeight: 600, color: "#5F6368" }}>
        <div>Open · Closes 6 PM</div>
        <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Local SEO · Listings · GMB</div>
      </div>
    </div>
  );
}

function LaptopMock({ isMobile }) {
  const w = isMobile ? "78%" : "76%";
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "48%",
        transform: "translate(-50%,-50%)",
        zIndex: 3,
        width: w,
        maxWidth: isMobile ? 280 : 340,
      }}
    >
      <div
        style={{
          background: "linear-gradient(160deg,#0B1220 0%,#152033 100%)",
          borderRadius: isMobile ? 12 : 14,
          border: "2px solid rgba(255,255,255,.16)",
          boxShadow: "0 18px 40px rgba(0,0,0,.45)",
          padding: isMobile ? 7 : 9,
        }}
      >
        <div
          style={{
            borderRadius: isMobile ? 8 : 10,
            background: "#E8EAED",
            aspectRatio: "16 / 11",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <RankOrbitGmbProfile isMobile={isMobile} />
        </div>
      </div>
      <div
        style={{
          height: 8,
          margin: "0 4%",
          background: "linear-gradient(180deg,#334155,#1E293B)",
          borderRadius: 2,
        }}
      />
      <div
        style={{
          height: isMobile ? 18 : 22,
          background: "linear-gradient(180deg,#E2E8F0,#94A3B8)",
          borderRadius: "0 0 10px 10px",
          clipPath: "polygon(2% 0, 98% 0, 100% 100%, 0 100%)",
          boxShadow: "0 10px 24px rgba(0,0,0,.35)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "30%",
            transform: "translateX(-50%)",
            width: "28%",
            height: "40%",
            borderRadius: 3,
            background: "rgba(15,23,42,.2)",
          }}
        />
      </div>
    </div>
  );
}

export function GrowthOrbitGraphic({ isMobile }) {
  const stage = isMobile ? 320 : 420;
  const r = isMobile ? 46 : 50;
  const nodeSize = isMobile ? 48 : 56;

  return (
    <div
      id="cta-orbit-stage"
      role="img"
      aria-label="Business dashboard connected to maps, AI search, and local listings"
      style={{
        position: "relative",
        width: stage,
        height: stage * 1.02,
        margin: "0 auto",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: "50%",
          bottom: "6%",
          transform: "translateX(-50%)",
          width: "70%",
          height: "18%",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(0,0,0,.35) 0%, transparent 70%)",
          filter: "blur(8px)",
        }}
      />

      {NODES.map((n) => {
        const rad = (n.angle * Math.PI) / 180;
        const left = 50 + r * Math.cos(rad);
        const top = 46 + r * Math.sin(rad);
        return (
          <div
            key={n.label}
            title={n.label}
            style={{
              position: "absolute",
              left: `${left}%`,
              top: `${top}%`,
              transform: "translate(-50%,-50%)",
              width: nodeSize,
              height: nodeSize,
              borderRadius: "50%",
              background: n.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 4,
              boxShadow: "0 10px 24px rgba(0,0,0,.35), 0 0 0 2px rgba(255,255,255,.14)",
            }}
          >
            <BrandMark name={n.name} size={Math.round(nodeSize * 0.5)} color={n.color} />
          </div>
        );
      })}

      <LaptopMock isMobile={isMobile} />
    </div>
  );
}
