import { FONT_D, FONT_B } from "../../lib/theme";
import { O, glassPanel } from "../../lib/landingOcean";

export function LandingFooter({ isMobile, isTab, user, nav, goDash, goLogin, goSignup, scrollPricing }) {
  return (
    <footer
      style={{
        background: "rgba(1,6,13,.72)",
        position: "relative",
        overflow: "hidden",
        padding: isMobile ? "56px 0 0" : isTab ? "72px 0 0" : "88px 0 0",
        borderTop: `1px solid ${O.lineSoft}`,
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginBottom: isMobile ? 28 : isTab ? 36 : 44,
          padding: isMobile ? "0 16px" : isTab ? "0 20px" : "0 24px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "auto",
            maxWidth: "100%",
            fontFamily: "Oswald, Syne, Sora, sans-serif",
            fontWeight: 700,
            fontSize: isMobile ? "clamp(22px, 8.5vw, 40px)" : isTab ? "clamp(40px, 7vw, 72px)" : "clamp(64px, 7vw, 108px)",
            letterSpacing: "-0.02em",
            color: O.cyan,
            opacity: 0.22,
            whiteSpace: "nowrap",
            lineHeight: 1.1,
            textAlign: "center",
            overflow: "hidden",
            userSelect: "none",
            textTransform: "uppercase",
          }}
        >
          NAP.RankOrbit
        </div>
      </div>

      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 1,
          padding: isMobile ? "0 20px" : isTab ? "0 32px" : "0 40px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTab ? "1fr 1fr" : "1.15fr 1.6fr",
            gap: isMobile ? 36 : isTab ? 36 : 48,
            alignItems: "start",
            paddingBottom: isMobile ? 28 : 36,
          }}
        >
          <div>
            <img
              src="/nap-orbit-logo-nav.png"
              alt="NAP Orbit"
              width={150}
              height={32}
              style={{ height: isMobile ? 28 : 32, width: "auto", display: "block", marginBottom: 18, filter: "brightness(0) invert(1)" }}
            />
            <div style={{ fontFamily: FONT_D, fontSize: isMobile ? 22 : 26, fontWeight: 800, color: O.ink, letterSpacing: "-.5px", marginBottom: 10, lineHeight: 1.2 }}>
              Local visibility, kept simple.
            </div>
            <p style={{ fontSize: isMobile ? 13.5 : 14.5, color: O.sub, lineHeight: 1.6, margin: "0 0 18px", maxWidth: 360 }}>
              Your business data published, protected and trusted across maps, directories and AI-powered search.
            </p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "7px 12px", borderRadius: 10, background: O.cyanSoft, border: `1px solid ${O.cyan}44`, fontSize: 11, fontWeight: 800, color: O.cyan, letterSpacing: ".4px", marginBottom: 16 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={O.cyan} strokeWidth="3" strokeLinecap="round"><path d="M20 6 9 17l-5-5" /></svg>
              24/7 LISTING PROTECTION
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? "10px 14px" : "10px 18px" }}>
              {[
                { t: "500+ directories", c: O.brand },
                { t: "One dashboard", c: O.cyan },
                { t: "Cancel anytime", c: O.violet },
              ].map((x) => (
                <span key={x.t} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, fontWeight: 600, color: O.sub }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: x.c, flexShrink: 0 }} />
                  {x.t}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 18 }}>
              {[
                {
                  label: "Facebook",
                  href: "https://www.facebook.com/profile.php?id=61592499334935",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z" />
                    </svg>
                  ),
                },
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/naporbitofficial/",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                },
                {
                  label: "YouTube",
                  href: "https://www.youtube.com/@NAPOrbit",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23 12.2s0-3.2-.4-4.6c-.2-.8-.9-1.5-1.7-1.7C19.5 5.5 12 5.5 12 5.5s-7.5 0-8.9.4c-.8.2-1.5.9-1.7 1.7C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.8.9 1.5 1.7 1.7 1.4.4 8.9.4 8.9.4s7.5 0 8.9-.4c.8-.2 1.5-.9 1.7-1.7.4-1.4.4-4.6.4-4.6zM9.8 15.3V9.1l6.2 3.1-6.2 3.1z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ...glassPanel,
                    color: O.ink,
                    textDecoration: "none",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 28 : 24 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)",
                gap: isMobile ? 24 : isTab ? 20 : 28,
              }}
            >
              {[
                {
                  h: "PLATFORM",
                  links: [
                    { l: "How it works", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
                    { l: "Pricing", onClick: scrollPricing },
                    { l: "Dashboard", onClick: user ? goDash : goLogin },
                  ],
                },
                {
                  h: "FEATURES",
                  links: [
                    { l: "Business listings", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
                    { l: "Visibility analytics", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
                    { l: "Edit protection", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
                  ],
                },
                {
                  h: "ACCOUNT",
                  links: [
                    { l: "Get started", onClick: goSignup },
                    { l: "Sign in", onClick: goLogin },
                    { l: "Book a call", onClick: user?.plan ? () => nav("/dashboard") : goLogin },
                  ],
                },
              ].map((col) => (
                <div key={col.h}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 11, fontWeight: 800, color: O.faint, letterSpacing: ".8px", marginBottom: 14 }}>
                    {col.h === "ACCOUNT" && <span style={{ width: 6, height: 6, borderRadius: "50%", background: O.cyan }} />}
                    {col.h}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {col.links.map((link) => (
                      <button
                        key={link.l}
                        type="button"
                        onClick={link.onClick}
                        style={{
                          background: "none",
                          border: "none",
                          padding: 0,
                          margin: 0,
                          textAlign: "left",
                          color: O.ink,
                          fontSize: 14,
                          fontWeight: 600,
                          cursor: "pointer",
                          fontFamily: FONT_B,
                          lineHeight: 1.35,
                        }}
                      >
                        {link.l}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                alignItems: isMobile ? "stretch" : "center",
                gap: isMobile ? 14 : 16,
                padding: isMobile ? "16px 16px" : "14px 16px",
                borderRadius: 16,
                ...glassPanel,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: O.brandSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={O.brand} strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                </div>
                <div style={{ fontSize: isMobile ? 13.5 : 14, fontWeight: 600, color: O.ink, lineHeight: 1.45 }}>
                  Already a customer? Open your dashboard and check your visibility.
                </div>
              </div>
              <button
                type="button"
                onClick={user ? goDash : goLogin}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "linear-gradient(135deg,#E8ECF1,#D5DBE3)",
                  color: "#171732",
                  border: "1px solid rgba(255,255,255,.35)",
                  borderRadius: 12,
                  padding: "11px 18px",
                  fontSize: 14,
                  fontWeight: 800,
                  cursor: "pointer",
                  fontFamily: FONT_B,
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                }}
              >
                Dashboard
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#171732" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: `1px solid ${O.lineSoft}`,
            padding: isMobile ? "18px 0 22px" : "20px 0 24px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "center",
            justifyContent: "space-between",
            gap: isMobile ? 14 : 16,
          }}
        >
          <div style={{ fontSize: 12.5, color: O.faint }}>
            © {new Date().getFullYear()} NAP Orbit. All rights reserved.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: isMobile ? "10px 16px" : "10px 20px" }}>
            {[
              { l: "Privacy", onClick: () => nav("/privacy") },
              { l: "Terms", onClick: () => nav("/terms") },
              { l: "Accessibility", onClick: () => nav("/") },
            ].map((x) => (
              <button
                key={x.l}
                type="button"
                onClick={x.onClick}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  color: O.sub,
                  fontSize: 12.5,
                  fontWeight: 600,
                  fontFamily: FONT_B,
                }}
              >
                {x.l}
              </button>
            ))}
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 11, fontWeight: 800, color: O.cyan, letterSpacing: ".4px" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: O.cyan, boxShadow: `0 0 8px ${O.cyan}` }} />
              SYSTEMS ACTIVE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
