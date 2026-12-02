import { Fragment } from "react";
import { FONT_D } from "../../lib/theme";
import { O, glassPanel, sectionPad } from "../../lib/landingOcean";
import { Reveal } from "../Reveal";
import { ClipUp, OceanEyebrow, OceanTitle } from "./landingShared";

export function LandingHowItWorks({ isMobile }) {
  return (
    <section id="how" style={{ background: "transparent", padding: sectionPad(isMobile) }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        <Reveal>
          <OceanEyebrow color={O.cyan}>HOW IT WORKS</OceanEyebrow>
        </Reveal>
        <Reveal delay={60}>
          <OceanTitle isMobile={isMobile}>
            Set it once. <span style={{ color: O.cyan }}>We handle the rest.</span>
          </OceanTitle>
        </Reveal>
        <Reveal delay={100}>
          <p style={{ fontSize: isMobile ? 15 : 16.5, color: O.sub, lineHeight: 1.6, margin: "0 0 32px", maxWidth: 520 }}>
            Share your business details once, then NAP Orbit handles publishing, protection and growth.
          </p>
        </Reveal>

        <ClipUp delay={120}>
          <div
            style={{
              ...glassPanel,
              borderRadius: isMobile ? 24 : 32,
              padding: isMobile ? "28px 20px 22px" : "40px 36px 28px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "1fr auto 1fr auto 1fr",
                gap: isMobile ? 28 : 12,
                alignItems: "start",
              }}
            >
              {[
                {
                  badge: "5 MIN SETUP", badgeBg: O.brandSoft, badgeC: O.brand,
                  step: "01 · SHARE", stepC: O.brand,
                  title: "Tell us about your business",
                  body: "Add your name, address, phone and category just once.",
                  iconBg: O.brandSoft, iconC: O.brand,
                  icon: <><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="1.2" fill="currentColor" /><circle cx="4" cy="12" r="1.2" fill="currentColor" /><circle cx="4" cy="18" r="1.2" fill="currentColor" /></>,
                },
                {
                  badge: "ALWAYS ON", badgeBg: O.cyanSoft, badgeC: O.cyan,
                  step: "02 · PUBLISH", stepC: O.cyan,
                  title: "We publish and protect",
                  body: "We create listings, verify them and monitor every change.",
                  iconBg: O.cyanSoft, iconC: O.cyan,
                  icon: <><path d="M4 7h16M4 12h16M4 17h10" /><circle cx="20" cy="7" r="1.5" fill="currentColor" /><circle cx="20" cy="12" r="1.5" fill="currentColor" /><circle cx="16" cy="17" r="1.5" fill="currentColor" /></>,
                },
                {
                  badge: "LIVE RESULTS", badgeBg: O.violetSoft, badgeC: O.violet,
                  step: "03 · GROW", stepC: O.violet,
                  title: "Watch visibility grow",
                  body: "Track listings and progress from one simple dashboard.",
                  iconBg: O.violetSoft, iconC: O.violet,
                  icon: <><path d="M4 19V5M4 19h16" /><path d="M8 15v-3M12 15V9M16 15v-6" /><path d="M14 7l3-3 3 3" /></>,
                },
              ].map((s, i, arr) => (
                <Fragment key={s.step}>
                  <ClipUp delay={160 + i * 120}>
                    <div style={{ textAlign: isMobile ? "left" : "center", position: "relative" }}>
                      <div style={{ display: "flex", justifyContent: isMobile ? "flex-start" : "center", marginBottom: 14 }}>
                        <span style={{ padding: "5px 11px", borderRadius: 20, background: s.badgeBg, color: s.badgeC, fontSize: 10.5, fontWeight: 800, letterSpacing: ".4px" }}>{s.badge}</span>
                      </div>
                      <div style={{ width: 56, height: 56, borderRadius: "50%", background: s.iconBg, display: "flex", alignItems: "center", justifyContent: "center", margin: isMobile ? "0 0 14px" : "0 auto 14px", color: s.iconC, border: `1px solid ${O.lineSoft}` }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: s.stepC, letterSpacing: ".4px", marginBottom: 8 }}>{s.step}</div>
                      <h3 style={{ fontFamily: FONT_D, fontSize: 18, fontWeight: 800, margin: "0 0 8px", letterSpacing: "-.3px", color: O.ink }}>{s.title}</h3>
                      <p style={{ fontSize: 14, color: O.sub, lineHeight: 1.55, margin: 0, maxWidth: 260, marginLeft: isMobile ? 0 : "auto", marginRight: isMobile ? 0 : "auto" }}>{s.body}</p>
                    </div>
                  </ClipUp>
                  {!isMobile && i < arr.length - 1 && (
                    <div aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 72 }}>
                      <div style={{ width: 48, height: 2, background: `linear-gradient(90deg,${O.cyan}55,${O.cyan})`, borderRadius: 2, position: "relative" }}>
                        <span style={{ position: "absolute", right: -2, top: "50%", transform: "translateY(-50%)", width: 0, height: 0, borderTop: "5px solid transparent", borderBottom: "5px solid transparent", borderLeft: `7px solid ${O.cyan}` }} />
                      </div>
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
            <div style={{ marginTop: isMobile ? 28 : 32, paddingTop: 18, borderTop: `1px solid ${O.lineSoft}`, textAlign: "center", fontSize: 13, color: O.faint, fontWeight: 600 }}>
              One simple setup <span style={{ margin: "0 8px", opacity: .5 }}>·</span> Continuous visibility <span style={{ margin: "0 8px", opacity: .5 }}>·</span> Clear progress
            </div>
          </div>
        </ClipUp>
      </div>
    </section>
  );
}
