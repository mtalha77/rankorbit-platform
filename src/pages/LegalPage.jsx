import { Link, useNavigate } from "react-router-dom";
import { O, FONT_O, FONT_OT, glassPanel } from "../lib/landingOcean";
import { useWindowSize } from "../hooks";
import {
  TermsOfServiceBody,
  PrivacyPolicyBody,
  TOS_VERSION,
  PRIVACY_VERSION,
} from "../components/LegalContent";

function OceanHeading({ children }) {
  return (
    <div
      style={{
        fontSize: 15,
        fontWeight: 700,
        fontFamily: FONT_O,
        color: O.ink,
        margin: "20px 0 8px",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
}

function OceanParagraph({ children }) {
  return (
    <p
      style={{
        fontSize: 14.5,
        color: O.sub,
        lineHeight: 1.7,
        margin: "0 0 10px",
        fontWeight: 300,
        fontFamily: FONT_OT,
      }}
    >
      {children}
    </p>
  );
}

/**
 * Public Terms / Privacy pages (linked from landing footer).
 * mode: "terms" | "privacy"
 */
export default function LegalPage({ mode = "terms" }) {
  const nav = useNavigate();
  const w = useWindowSize();
  const isMobile = w < 768;
  const isTerms = mode === "terms";
  const eff = isTerms
    ? `July 28, 2026 · version ${TOS_VERSION}`
    : `July 28, 2026 · version ${PRIVACY_VERSION}`;

  const tab = (active) => ({
    textDecoration: "none",
    padding: "7px 14px",
    borderRadius: 999,
    border: `1px solid ${active ? O.aqua : O.glassBorder}`,
    background: active ? O.brandSoft : "rgba(255,255,255,.04)",
    color: active ? O.cyan : O.sub,
    fontSize: 12.5,
    fontWeight: active ? 700 : 500,
    fontFamily: FONT_OT,
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: O.bg,
        fontFamily: FONT_OT,
        color: O.ink,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ocean atmosphere */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `
            radial-gradient(ellipse 90% 55% at 70% -10%, rgba(175,205,235,.18), transparent 55%),
            radial-gradient(ellipse 50% 40% at 15% 80%, rgba(45,212,191,.08), transparent 50%),
            linear-gradient(180deg, rgba(10,24,40,.2) 0%, transparent 40%, rgba(2,7,15,.55) 100%)
          `,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.28,
          backgroundImage: "radial-gradient(rgba(220,235,250,.5) 0.55px, transparent 0.65px)",
          backgroundSize: "18px 18px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 20%, transparent 75%)",
        }}
      />

      <header
        style={{
          borderBottom: `1px solid ${O.lineSoft}`,
          background: "rgba(1,6,13,.72)",
          backdropFilter: "blur(14px) saturate(140%)",
          WebkitBackdropFilter: "blur(14px) saturate(140%)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: 820,
            margin: "0 auto",
            padding: isMobile ? "14px 16px" : "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <button
            type="button"
            onClick={() => nav("/")}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              fontFamily: FONT_O,
              fontSize: isMobile ? 18 : 20,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: O.ink,
            }}
          >
            NAP <span style={{ color: O.cyan, marginLeft: 6 }}>Orbit</span>
          </button>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Link to="/terms" style={tab(isTerms)}>
              Terms
            </Link>
            <Link to="/privacy" style={tab(!isTerms)}>
              Privacy
            </Link>
          </div>
        </div>
      </header>

      <main
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: isMobile ? "28px 16px 48px" : "40px 24px 64px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <button
          type="button"
          onClick={() => nav("/")}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            marginBottom: 18,
            cursor: "pointer",
            fontSize: 13.5,
            fontWeight: 600,
            color: O.cyan,
            fontFamily: FONT_OT,
          }}
        >
          ← Back to home
        </button>

        <h1
          style={{
            fontFamily: FONT_O,
            fontSize: isMobile ? 28 : 36,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            margin: "0 0 8px",
            lineHeight: 1.1,
            color: O.ink,
            textTransform: "uppercase",
          }}
        >
          {isTerms ? "Terms of Service" : "Privacy Policy"}
        </h1>
        <div style={{ fontSize: 13.5, color: O.faint, marginBottom: 24, fontWeight: 300 }}>
          Effective {eff}
        </div>

        <div
          style={{
            ...glassPanel,
            background: "rgba(8,18,32,.72)",
            borderRadius: 18,
            padding: isMobile ? 18 : 28,
            boxShadow: "0 24px 64px rgba(0,0,0,.4)",
          }}
        >
          {isTerms ? (
            <TermsOfServiceBody H={OceanHeading} P={OceanParagraph} />
          ) : (
            <PrivacyPolicyBody H={OceanHeading} P={OceanParagraph} />
          )}
        </div>
      </main>
    </div>
  );
}
