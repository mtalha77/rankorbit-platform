import { FONT_D } from "../../lib/theme";
import { O, glassPanel } from "../../lib/landingOcean";
import CssIoButton from "../CssIoButton";
import { GrowthOrbitGraphic } from "./GrowthOrbitGraphic";
import { ClipUp, OceanEyebrow } from "./landingShared";

export function LandingFinalCta({ isMobile, user, goDash, goSignup }) {
  return (
    <section style={{ width: "100%", padding: isMobile ? "24px 16px 48px" : "32px 24px 72px", boxSizing: "border-box" }}>
      <ClipUp delay={80}>
        <div
          id="final-cta"
          style={{
            ...glassPanel,
            background: isMobile
              ? "linear-gradient(165deg, rgba(4,28,40,.96) 0%, rgba(8,48,64,.94) 55%, rgba(6,36,52,.92) 100%)"
              : "linear-gradient(120deg, rgba(4,28,40,.96) 0%, rgba(8,48,64,.94) 48%, rgba(6,40,58,.93) 100%)",
            borderRadius: isMobile ? 24 : 32,
            position: "relative",
            overflow: "hidden",
            width: "100%",
            maxWidth: 1400,
            margin: "0 auto",
            minHeight: isMobile ? 0 : 420,
            border: `1px solid ${O.cyan}33`,
            boxShadow: "0 24px 64px rgba(0,0,0,.28)",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(rgba(94,234,212,.1) 1px,transparent 1px)",
              backgroundSize: "22px 22px",
              opacity: 0.35,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: 1400,
              margin: "0 auto",
              width: "100%",
              boxSizing: "border-box",
              padding: isMobile ? "28px 20px" : "36px 40px",
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1.1fr 0.9fr",
              gap: isMobile ? 8 : 24,
              alignItems: "center",
            }}
          >
            <div style={{ position: "relative", zIndex: 2, paddingBottom: isMobile ? 8 : 12 }}>
              <OceanEyebrow color={O.cyan}>START GROWING TODAY</OceanEyebrow>
              <h2
                style={{
                  fontFamily: FONT_D,
                  fontSize: isMobile ? 32 : 46,
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-1.5px",
                  margin: "0 0 14px",
                  lineHeight: 1.1,
                }}
              >
                Ready to be found
                <br />
                <span style={{ color: O.cyan }}>everywhere?</span>
              </h2>
              <p style={{ fontSize: isMobile ? 15 : 17, color: O.sub, margin: "0 0 26px", maxWidth: 440, lineHeight: 1.6 }}>
                Set up your business in minutes. We publish, protect and monitor your listings while you focus on your customers.
              </p>
              <CssIoButton variant="light" onClick={user ? goDash : goSignup}>
                Get started now
              </CssIoButton>
              <div style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? "10px 16px" : "12px 20px", marginTop: 20 }}>
                {["No setup fees", "Cancel anytime", "Live dashboard"].map((t) => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, fontWeight: 700, color: "rgba(255,255,255,.9)" }}>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: O.cyanSoft,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={O.cyan} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: isMobile ? 300 : 400,
              }}
            >
              <GrowthOrbitGraphic isMobile={isMobile} />
            </div>
          </div>
        </div>
      </ClipUp>
    </section>
  );
}
