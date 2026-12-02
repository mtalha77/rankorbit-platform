import { O, FONT_O } from "../../lib/landingOcean";

const PHRASES = ["Get discovered by customers", "Get started now"];
const ITEMS_PER_COPY = 12;

export function LandingMarquee({ isMobile }) {
  const gap = isMobile ? 28 : 40;

  return (
    <div
      role="presentation"
      style={{
        position: "relative",
        background: "rgba(1,6,13,.55)",
        borderTop: `1px solid ${O.lineSoft}`,
        borderBottom: `1px solid ${O.lineSoft}`,
        overflow: "hidden",
        padding: isMobile ? "12px 0" : "14px 0",
        marginTop: 0,
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="marqueeTrack" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            style={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              gap,
              paddingRight: gap,
              whiteSpace: "nowrap",
              fontFamily: FONT_O,
              fontSize: isMobile ? 13 : 15,
              fontWeight: 600,
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.88)",
            }}
          >
            {Array.from({ length: ITEMS_PER_COPY }, (_, i) => {
              const line = PHRASES[i % PHRASES.length];
              return (
                <span key={`${copy}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap, flexShrink: 0 }}>
                  <span style={{ color: i % 2 === 0 ? "#fff" : O.cyan }}>{line}</span>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: O.cyan, flexShrink: 0, opacity: 0.9, boxShadow: `0 0 8px ${O.cyan}` }} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        Get discovered by customers. Get started now.
      </span>
    </div>
  );
}
