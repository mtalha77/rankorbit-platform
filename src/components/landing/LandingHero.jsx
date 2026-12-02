import { useEffect, useState } from "react";
import { FONT_O, FONT_OT } from "../../lib/landingOcean";
import CssIoButton from "../CssIoButton";
import CtaFillButton from "../CtaFillButton";
import { Reveal } from "../Reveal";
import { OutlineWord } from "./landingShared";

export function LandingHero({ isMobile, isTab, user, goDash, goSignup }) {
  // Abyssal scale — exactly two headline lines
  const h1Size = isMobile
    ? "clamp(48px, 13vw, 68px)"
    : isTab
      ? "clamp(72px, 10vw, 100px)"
      : "clamp(96px, 8.8vw, 136px)";

  const [scrollHintOpacity, setScrollHintOpacity] = useState(1);
  useEffect(() => {
    const onScroll = () => {
      // Fade out over first ~120px of scroll
      const o = Math.max(0, 1 - window.scrollY / 120);
      setScrollHintOpacity(o);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "transparent",
        minHeight: isMobile ? "92vh" : "100vh",
        display: "flex",
        alignItems: "flex-end",
        paddingBottom: isMobile ? 56 : 88,
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: 1400,
          margin: "0 auto",
          padding: isMobile ? "120px 20px 0" : "140px 40px 0",
          textAlign: "left",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: isMobile ? "100%" : "min(820px, 60%)" }}>
          <Reveal delay={80}>
            <h1
              style={{
                fontFamily: FONT_O,
                fontSize: h1Size,
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: "-0.01em",
                margin: "0 0 28px",
                color: "#fff",
                textTransform: "uppercase",
                whiteSpace: isMobile ? "normal" : "nowrap",
              }}
            >
              <span style={{ display: "block" }}>
                <OutlineWord>DIVE</OutlineWord> INTO
              </span>
              <span style={{ display: "block" }}>YOUR ORBIT</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p
              style={{
                fontFamily: FONT_OT,
                fontSize: isMobile ? "clamp(18px, 4.6vw, 22px)" : "clamp(22px, 1.85vw, 30px)",
                fontWeight: 300,
                color: "rgba(255,255,255,.92)",
                lineHeight: 1.12,
                letterSpacing: "-0.015em",
                maxWidth: isMobile ? "100%" : 860,
                margin: "0 0 36px",
              }}
            >
              We get your business onto every{" "}
              <strong style={{ color: "#fff", fontWeight: 700 }}>map</strong>,{" "}
              <strong style={{ color: "#fff", fontWeight: 700 }}>directory</strong> and listing that matters, keep your details correct everywhere, and fix bad edits before they cost you calls.{" "}
              <strong style={{ color: "#fff", fontWeight: 700 }}>You just watch the customers come in.</strong>
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div style={{ display: "flex", gap: 13, justifyContent: "flex-start", flexWrap: "wrap" }}>
              <CssIoButton onClick={user ? goDash : goSignup}>Get found now</CssIoButton>
              <CtaFillButton onClick={() => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })}>
                See how it works
              </CtaFillButton>
            </div>
            <div style={{ marginTop: 16, fontSize: 13, color: "rgba(255,255,255,.45)", fontWeight: 500, fontFamily: FONT_OT }}>
              No setup fees. Cancel anytime. Live dashboard from day one.
            </div>
          </Reveal>
        </div>

        <Reveal delay={320}>
          <div
            aria-hidden={scrollHintOpacity < 0.05}
            style={{
              marginTop: isMobile ? 48 : 64,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: scrollHintOpacity,
              transform: `translateY(${(1 - scrollHintOpacity) * 12}px)`,
              transition: "opacity 0.35s ease, transform 0.35s ease",
              pointerEvents: scrollHintOpacity < 0.05 ? "none" : "auto",
              visibility: scrollHintOpacity < 0.02 ? "hidden" : "visible",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.32em",
                color: "rgba(255,255,255,.45)",
                textTransform: "uppercase",
                fontFamily: FONT_OT,
              }}
            >
              Scroll to descend
            </div>
            <div aria-hidden="true" style={{ width: 1, height: 36, background: "linear-gradient(180deg,rgba(255,255,255,.45),transparent)" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
