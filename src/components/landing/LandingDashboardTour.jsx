import { FONT_D } from "../../lib/theme";
import { O, glassPanel, sectionPad } from "../../lib/landingOcean";
import { Reveal } from "../Reveal";
import { ClipUp, Ico, OceanEyebrow, OceanTitle } from "./landingShared";
import { DashboardPreview } from "./DashboardPreview";

export function LandingDashboardTour({ isMobile }) {
  return (
    <section id="dashboard-tour" style={{ background: "transparent", padding: sectionPad(isMobile) }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", boxSizing: "border-box", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.15fr", gap: isMobile ? 32 : 48, alignItems: "center" }}>
        <div>
          <Reveal>
            <OceanEyebrow color={O.violet}>YOUR DASHBOARD</OceanEyebrow>
          </Reveal>
          <Reveal delay={60}>
            <OceanTitle isMobile={isMobile}>
              Your online presence.
              <br />
              One <span style={{ color: O.cyan }}>clear</span> view.
            </OceanTitle>
          </Reveal>
          <Reveal delay={100}>
            <p style={{ fontSize: isMobile ? 15 : 16.5, color: O.sub, lineHeight: 1.65, margin: "0 0 22px", maxWidth: 440 }}>
              See every listing, understand your visibility and act only when something genuinely needs your attention.
            </p>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { t: "Every listing at a glance", b: "Live, pending and needs-attention in one view.", icon: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>, bg: O.brandSoft, c: O.brand },
              { t: "One visibility score", b: "Understand your online health instantly.", icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, bg: O.cyanSoft, c: O.cyan },
              { t: "Only relevant actions", b: "We flag the rare task that genuinely needs you.", icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v8M8 12h8" /></>, bg: O.violetSoft, c: O.violet },
            ].map((f, i) => (
              <ClipUp key={f.t} delay={140 + i * 90}>
                <div className="lift" style={{ display: "flex", gap: 14, alignItems: "center", ...glassPanel, borderRadius: 16, padding: "14px 16px" }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Ico d={f.icon} c={f.c} s={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: O.ink, marginBottom: 2, fontFamily: FONT_D }}>{f.t}</div>
                    <div style={{ fontSize: 13.5, color: O.sub, lineHeight: 1.45 }}>{f.b}</div>
                  </div>
                </div>
              </ClipUp>
            ))}
          </div>
          <Reveal delay={360}>
            <div style={{ marginTop: 18, fontSize: 13, color: O.faint, fontWeight: 600 }}>Built for busy local business owners.</div>
          </Reveal>
        </div>

        <ClipUp delay={180}>
          <DashboardPreview isMobile={isMobile} chartId="tourDashChartFill" />
        </ClipUp>
      </div>
    </section>
  );
}
