import { O, FONT_OT } from "../../lib/landingOcean";
import { FONT_D } from "../../lib/theme";
import { Btn } from "../atoms";

const EASE = "cubic-bezier(.22,1,.36,1)";
const DUR = ".26s";
const FADE = ".2s";

export function LandingNav({ isMobile, navSolid, user, isStaff = false, avatarLetter, displayName, goDash, goLogin, goSignup }) {
  const dashLabel = "Dashboard";
  const inset = isMobile ? 12 : 18;
  const slide = `transform ${DUR} ${EASE}`;

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, pointerEvents: "none" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 8px", boxSizing: "border-box", transform: navSolid ? `translateY(${isMobile ? 10 : 15}px)` : "translateY(0)", transition: slide, willChange: "transform" }}>
        <div style={{ position: "relative" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: isMobile ? 18 : 999,
              background: navSolid ? "rgba(1,6,13,.72)" : "transparent",
              backdropFilter: navSolid ? "blur(16px) saturate(140%)" : "none",
              WebkitBackdropFilter: navSolid ? "blur(16px) saturate(140%)" : "none",
              border: navSolid ? `1px solid ${O.glassBorder}` : "1px solid transparent",
              opacity: 1,
              transform: navSolid ? "scale(1)" : "scale(1.02)",
              transition: `background ${FADE} ${EASE},border-color ${FADE} ${EASE},transform ${DUR} ${EASE}`,
              willChange: "transform",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: isMobile ? "11px 0" : "13px 0", pointerEvents: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, transform: navSolid ? `translateX(${inset}px)` : "translateX(0)", transition: slide, willChange: "transform" }}>
              <img
                src="/nap-orbit-logo-nav.png"
                alt="NAP Orbit"
                width={140}
                height={30}
                style={{
                  height: isMobile ? 26 : 30,
                  width: "auto",
                  display: "block",
                  filter: "brightness(0) invert(1) drop-shadow(0 1px 10px rgba(0,0,0,.35))",
                }}
              />
            </div>
            <div style={{ display: "flex", gap: isMobile ? 8 : 14, alignItems: "center", transform: navSolid ? `translateX(-${inset}px)` : "translateX(0)", transition: slide, willChange: "transform" }}>
              {user ? (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: isMobile ? 32 : 36, height: isMobile ? 32 : 36, borderRadius: "50%", background: `linear-gradient(135deg,${O.brand},${O.brandDark})`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_D, fontWeight: 800, fontSize: isMobile ? 13 : 14, flexShrink: 0 }}>{avatarLetter}</div>
                    {!isMobile && <span style={{ fontSize: 14.5, fontWeight: 700, color: "#fff", textShadow: "0 1px 10px rgba(0,0,0,.25)" }}>{displayName}</span>}
                  </div>
                  <Btn size={isMobile ? "sm" : "md"} onClick={goDash} style={{ background: "linear-gradient(135deg,#E8ECF1,#D5DBE3)", boxShadow: "0 4px 14px rgba(0,0,0,.18)", color: "#171732", border: "1px solid rgba(255,255,255,.35)" }}>{dashLabel}</Btn>
                </>
              ) : (
                <>
                  {!isMobile && (
                    <button onClick={goLogin} style={{ background: "none", border: "none", color: "rgba(255,255,255,.88)", fontSize: 14.5, fontWeight: 700, cursor: "pointer", fontFamily: FONT_OT, textShadow: "0 1px 10px rgba(0,0,0,.25)" }}>
                      Sign in
                    </button>
                  )}
                  <Btn size={isMobile ? "sm" : "md"} onClick={goSignup} style={{ background: "linear-gradient(135deg,#E8ECF1,#D5DBE3)", boxShadow: "0 4px 14px rgba(0,0,0,.18)", color: "#171732", border: "1px solid rgba(255,255,255,.35)" }}>Get started</Btn>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
