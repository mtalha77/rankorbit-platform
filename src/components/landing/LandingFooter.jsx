import { FONT_B } from "../../lib/theme";
import { O, FONT_O, FONT_OT, glassPanel } from "../../lib/landingOcean";

function OutlineMarqueeWord({ children, solid = false }) {
  return (
    <span
      style={{
        fontFamily: FONT_O,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "-0.02em",
        whiteSpace: "nowrap",
        ...(solid
          ? { color: "#fff" }
          : {
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,.55)",
              paintOrder: "stroke fill",
            }),
      }}
    >
      {children}
    </span>
  );
}

function MarqueeDot() {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: "#fff",
        flexShrink: 0,
        opacity: 0.9,
      }}
    />
  );
}

function FooterCol({ title, links, isMobile }) {
  return (
    <div>
      <div
        style={{
          fontFamily: FONT_OT,
          fontSize: isMobile ? 15 : 16,
          fontWeight: 600,
          color: O.ink,
          marginBottom: 14,
          paddingBottom: 10,
          borderBottom: `1px solid ${O.line}`,
          display: "inline-block",
          minWidth: "40%",
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 10 : 12 }}>
        {links.map((link) => (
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
              color: O.sub,
              fontSize: isMobile ? 13.5 : 14.5,
              fontWeight: 300,
              cursor: "pointer",
              fontFamily: FONT_OT,
              lineHeight: 1.45,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = O.ink;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = O.sub;
            }}
          >
            {link.l}
          </button>
        ))}
      </div>
    </div>
  );
}

export function LandingFooter({ isMobile, isTab, user, nav, goDash, goLogin, goSignup, scrollPricing }) {
  const marqueeSize = isMobile
    ? "clamp(22px, 7vw, 34px)"
    : isTab
      ? "clamp(36px, 5.5vw, 56px)"
      : "clamp(52px, 5.2vw, 88px)";

  const columns = [
    {
      h: "Platform",
      links: [
        { l: "How it works", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
        { l: "Pricing", onClick: scrollPricing },
        { l: "Dashboard", onClick: user ? goDash : goLogin },
      ],
    },
    {
      h: "Features",
      links: [
        { l: "Business listings", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
        { l: "Visibility analytics", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
        { l: "Edit protection", onClick: () => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" }) },
        { l: "AI listings", onClick: () => document.getElementById("ai-discovery")?.scrollIntoView({ behavior: "smooth" }) },
      ],
    },
    {
      h: "Account",
      links: [
        { l: "Get started", onClick: goSignup },
        { l: "Sign in", onClick: goLogin },
        { l: "Book a call", onClick: user?.plan ? () => nav("/dashboard") : goLogin },
      ],
    },
    {
      h: "Company",
      links: [
        { l: "Privacy", onClick: () => nav("/privacy") },
        { l: "Terms", onClick: () => nav("/terms") },
        { l: "Accessibility", onClick: () => nav("/") },
      ],
    },
  ];

  return (
    <footer
      id="landing-footer"
      style={{
        background: "transparent",
        position: "relative",
        overflow: "hidden",
        padding: isMobile ? "64px 0 0" : isTab ? "80px 0 0" : "100px 0 0",
        borderTop: `1px solid ${O.lineSoft}`,
      }}
    >
      {/* Soft dust like Abyssal footer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.28,
          backgroundImage: "radial-gradient(rgba(220,235,250,.55) 0.55px, transparent 0.65px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent)",
        }}
      />

      {/* Marquee: outline · solid · outline */}
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: isMobile ? 10 : 18,
          marginBottom: isMobile ? 40 : isTab ? 52 : 64,
          padding: isMobile ? "0 12px" : "0 24px",
          boxSizing: "border-box",
          overflow: "hidden",
          userSelect: "none",
          fontSize: marqueeSize,
          lineHeight: 1,
        }}
      >
        {!isMobile && (
          <>
            <OutlineMarqueeWord>DOMINATE</OutlineMarqueeWord>
            <MarqueeDot />
          </>
        )}
        <OutlineMarqueeWord solid>OWN YOUR MARKET</OutlineMarqueeWord>
        {!isMobile && (
          <>
            <MarqueeDot />
            <OutlineMarqueeWord>DOMINATE</OutlineMarqueeWord>
          </>
        )}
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
        {/* Brand row */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "flex-end",
            justifyContent: "space-between",
            gap: isMobile ? 20 : 28,
            marginBottom: isMobile ? 36 : 48,
            paddingBottom: isMobile ? 28 : 36,
            borderBottom: `1px solid ${O.lineSoft}`,
          }}
        >
          <div style={{ maxWidth: 420 }}>
            <img
              src="/nap-orbit-logo-nav.png"
              alt="NAP Orbit"
              width={150}
              height={32}
              style={{ height: isMobile ? 28 : 32, width: "auto", display: "block", marginBottom: 14, filter: "brightness(0) invert(1)" }}
            />
            <p style={{ fontSize: isMobile ? 13.5 : 14.5, color: O.sub, lineHeight: 1.55, margin: 0, fontWeight: 300, fontFamily: FONT_OT }}>
              Your business data published, protected and trusted across maps, directories and AI-powered search.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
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

        {/* 4 columns like Abyssal expertise grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
            gap: isMobile ? "28px 20px" : isTab ? 28 : 40,
            paddingBottom: isMobile ? 32 : 44,
          }}
        >
          {columns.map((col) => (
            <FooterCol key={col.h} title={col.h} links={col.links} isMobile={isMobile} />
          ))}
        </div>

        {/* Dashboard CTA strip */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            gap: isMobile ? 14 : 16,
            padding: isMobile ? "16px 16px" : "14px 16px",
            borderRadius: 16,
            marginBottom: isMobile ? 24 : 28,
            ...glassPanel,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: O.brandSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={O.brand} strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
            <div style={{ fontSize: isMobile ? 13.5 : 14, fontWeight: 400, color: O.ink, lineHeight: 1.45, fontFamily: FONT_OT }}>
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
              background: `linear-gradient(135deg,${O.brand},${O.brandDark})`,
              color: "#031018",
              border: "none",
              borderRadius: 12,
              padding: "11px 18px",
              fontSize: 14,
              fontWeight: 800,
              cursor: "pointer",
              fontFamily: FONT_B,
              flexShrink: 0,
              whiteSpace: "nowrap",
              boxShadow: `0 8px 22px ${O.brandGlow}`,
            }}
          >
            Dashboard
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#031018" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: `1px solid ${O.lineSoft}`,
            padding: isMobile ? "18px 0 22px" : "20px 0 24px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "center",
            justifyContent: "space-between",
            gap: isMobile ? 12 : 16,
          }}
        >
          <div style={{ fontSize: 12.5, color: O.faint, fontWeight: 300 }}>
            © {new Date().getFullYear()} NAP Orbit. All rights reserved.
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 11,
              fontWeight: 700,
              color: O.ink,
              letterSpacing: ".3px",
              padding: "6px 12px",
              borderRadius: 8,
              border: `1px solid ${O.glassBorder}`,
              background: "rgba(0,0,0,.35)",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: O.cyan, boxShadow: `0 0 8px ${O.cyan}` }} />
            Systems active
          </span>
        </div>
      </div>
    </footer>
  );
}
