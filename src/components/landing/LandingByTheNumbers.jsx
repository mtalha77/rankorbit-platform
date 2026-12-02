import { O, sectionPad } from "../../lib/landingOcean";
import { Reveal } from "../Reveal";
import { ClipUp, OceanEyebrow, OceanTitle, StatNumberCard } from "./landingShared";

const STATS = [
  {
    value: 500,
    suffix: "+",
    title: "Directories managed",
    sub: "Google, Apple, Yelp and more",
    accent: O.cyan,
    suffixColor: O.cyan,
    icon: (
      <>
        <circle cx="12" cy="12" r="2.2" />
        <circle cx="5" cy="7" r="1.8" />
        <circle cx="19" cy="7" r="1.8" />
        <circle cx="5" cy="17" r="1.8" />
        <circle cx="19" cy="17" r="1.8" />
        <path d="M10.2 11.2 6.5 8.2M13.8 11.2l3.7-3M10.2 12.8 6.5 15.8M13.8 12.8l3.7 3" />
      </>
    ),
  },
  {
    value: 99,
    suffix: "%",
    title: "Average NAP accuracy",
    sub: "Consistent details everywhere",
    accent: O.blue,
    suffixColor: O.brand,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
        <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21" />
      </>
    ),
  },
  {
    value: 30,
    suffix: "+",
    title: "New listings monthly",
    sub: "Fresh coverage every month",
    accent: O.cyan,
    suffixColor: O.cyan,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M3 10h18M8 3v4M16 3v4" />
        <path d="M12 13.2v4.2M9.9 15.3h4.2" />
        <path d="M17.5 12.2l.4 1.1 1.1.4-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4z" />
      </>
    ),
  },
  {
    value: 24,
    suffix: "/7",
    title: "Edit protection",
    sub: "Unauthorized changes caught fast",
    accent: O.violet,
    suffixColor: O.violet,
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12.2l2 2 4.2-4.5" />
      </>
    ),
  },
];

export function LandingByTheNumbers({ isMobile }) {
  return (
    <section
      id="numbers"
      style={{ background: "transparent", padding: sectionPad(isMobile), marginTop: 0, position: "relative", overflow: "visible" }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          position: "relative",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.15fr",
          gap: isMobile ? 28 : 40,
          alignItems: "center",
        }}
      >
        <div
          id="numbers-orbit-slot"
          aria-hidden="true"
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            order: isMobile ? 2 : 1,
            minHeight: isMobile ? 220 : 560,
            padding: isMobile ? "8px 0 16px" : "12px 0 40px",
            pointerEvents: "none",
          }}
        />

        <div style={{ paddingBottom: isMobile ? 8 : 56, paddingTop: isMobile ? 0 : 24, order: isMobile ? 1 : 2 }}>
          <Reveal>
            <OceanEyebrow color={O.cyan}>BY THE NUMBERS</OceanEyebrow>
            <OceanTitle isMobile={isMobile}>
              More visibility.
              <br />
              Less <span style={{ color: O.cyan }}>manual work.</span>
            </OceanTitle>
            <p style={{ fontSize: isMobile ? 14.5 : 16.5, color: O.sub, lineHeight: 1.6, margin: "0 0 28px", maxWidth: 480 }}>
              NAP Orbit keeps your business accurate and visible everywhere, while protecting your listings around the clock.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>
            {STATS.map((card, i) => (
              <ClipUp key={card.title} delay={i * 110}>
                <StatNumberCard {...card} isMobile={isMobile} />
              </ClipUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
