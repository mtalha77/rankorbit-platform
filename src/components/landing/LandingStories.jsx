import { useEffect, useRef, useState } from "react";
import { FONT_D } from "../../lib/theme";
import { O, glassPanel, sectionPad } from "../../lib/landingOcean";
import { Reveal } from "../Reveal";
import { ClipUp, OceanEyebrow, OceanTitle } from "./landingShared";

const GOLD = "#F4B400";
const GAP = 16;
const SLIDE_MS = 700;
const HOLD_MS = 5500;

function GoldStars({ size = 16 }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[0, 1, 2, 3, 4].map((s) => (
        <svg key={s} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill={GOLD} d="M12 2l3 6.5 7 .6-5.3 4.6 1.6 6.8L12 17l-6.1 3.6 1.6-6.8L2 9.1l7-.6z" />
        </svg>
      ))}
    </div>
  );
}

const FEATURED = {
  quote: "We were getting calls at an old number for months. NAP Orbit fixed it everywhere in a week—the phone actually rings now.",
  name: "Mike D.",
  meta: "Plumbing · Austin, Texas",
  letter: "M",
  badge: "PHONE FIXED",
};

const SIDE_REVIEWS = [
  {
    quote: "I check one dashboard and everything is simply handled.",
    name: "Sarah M.",
    meta: "Dental clinic · Houston, Texas",
    letter: "S",
    badge: "TIME SAVED",
    badgeTone: "green",
    accent: O.cyan,
  },
  {
    quote: "They caught a harmful hours change before it cost us again.",
    name: "John D.",
    meta: "Auto repair · Dallas, Texas",
    letter: "J",
    badge: "EDIT PROTECTED",
    badgeTone: "violet",
    accent: O.brand,
  },
  {
    quote: "Our Google listing had the wrong address for years. NAP Orbit corrected it across every directory.",
    name: "Emily R.",
    meta: "HVAC · San Antonio, Texas",
    letter: "E",
    badge: "NAP FIXED",
    badgeTone: "green",
    accent: O.cyan,
  },
  {
    quote: "I used to spend Sundays updating listings. Now I open the app once a week and it’s already done.",
    name: "Chris P.",
    meta: "Landscaping · Phoenix, Arizona",
    letter: "C",
    badge: "TIME SAVED",
    badgeTone: "green",
    accent: O.cyan,
  },
  {
    quote: "Someone changed our hours overnight. NAP Orbit flagged it and reverted it before we lost bookings.",
    name: "Rachel K.",
    meta: "Salon · Atlanta, Georgia",
    letter: "R",
    badge: "EDIT PROTECTED",
    badgeTone: "violet",
    accent: O.brand,
  },
  {
    quote: "ChatGPT started recommending us after our listings stayed consistent.",
    name: "Marcus T.",
    meta: "Roofing · Denver, Colorado",
    letter: "M",
    badge: "AI DISCOVERY",
    badgeTone: "brand",
    accent: O.violet,
  },
  {
    quote: "We manage three locations. One login, one NAP source of truth—no more mismatched phones.",
    name: "Lisa W.",
    meta: "Med spa · Miami, Florida",
    letter: "L",
    badge: "MULTI-LOCATION",
    badgeTone: "brand",
    accent: O.brand,
  },
  {
    quote: "Apple Maps finally matched Google. Customers stopped arguing about which address was right.",
    name: "Brian H.",
    meta: "Electrician · Chicago, Illinois",
    letter: "B",
    badge: "SYNCED",
    badgeTone: "green",
    accent: O.cyan,
  },
];

function badgeColors(tone) {
  if (tone === "violet") return { bg: O.violetSoft, color: O.violet };
  if (tone === "brand") return { bg: O.brandSoft, color: O.brand };
  return { bg: O.cyanSoft, color: O.cyan };
}

function SideCard({ r, isMobile }) {
  const b = badgeColors(r.badgeTone);
  return (
    <div
      className="lift"
      style={{
        ...glassPanel,
        borderLeft: `4px solid ${r.accent}`,
        borderRadius: 20,
        padding: isMobile ? 20 : 24,
        height: "100%",
        minHeight: isMobile ? 188 : 210,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
        <GoldStars size={14} />
        <span style={{ padding: "4px 10px", borderRadius: 20, background: b.bg, color: b.color, fontSize: 10.5, fontWeight: 800, letterSpacing: ".3px", whiteSpace: "nowrap" }}>{r.badge}</span>
      </div>
      <p style={{ fontSize: 15.5, fontWeight: 600, color: O.ink, lineHeight: 1.55, margin: "0 0 16px", flex: 1 }}>“{r.quote}”</p>
      <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg,${O.cyan},${O.violet})`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_D, fontWeight: 800, fontSize: 15 }}>{r.letter}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: O.ink }}>{r.name}</div>
          <div style={{ fontSize: 12, color: O.faint }}>{r.meta}</div>
        </div>
      </div>
    </div>
  );
}

/** Vertical stack: top exits up, bottom moves up, new enters from below */
function SideReviewStack({ isMobile }) {
  const [idx, setIdx] = useState(0);
  const [offset, setOffset] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [cardH, setCardH] = useState(isMobile ? 188 : 210);
  const measureRef = useRef(null);
  const n = SIDE_REVIEWS.length;

  // Measure first visible card height for pixel-perfect slide
  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setCardH(h);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [isMobile, idx]);

  useEffect(() => {
    if (animating) return undefined;
    const hold = setTimeout(() => {
      setAnimating(true);
      setOffset(-(cardH + GAP));
    }, HOLD_MS);
    return () => clearTimeout(hold);
  }, [idx, animating, cardH]);

  const onTransitionEnd = () => {
    if (!animating) return;
    setIdx((i) => (i + 1) % n);
    setAnimating(false);
    setOffset(0);
  };

  const cards = [0, 1, 2].map((i) => SIDE_REVIEWS[(idx + i) % n]);
  const viewportH = cardH * 2 + GAP;

  return (
    <div style={{ position: "relative", height: viewportH, overflow: "hidden" }}>
      <div
        onTransitionEnd={onTransitionEnd}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: GAP,
          transform: `translateY(${offset}px)`,
          transition: animating ? `transform ${SLIDE_MS}ms cubic-bezier(.22,.8,.36,1)` : "none",
          willChange: "transform",
        }}
      >
        {cards.map((r, i) => (
          <div
            key={r.name}
            ref={i === 0 ? measureRef : undefined}
            style={{ height: cardH, flexShrink: 0 }}
          >
            <SideCard r={r} isMobile={isMobile} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingStories({ isMobile }) {
  return (
    <section id="stories" style={{ background: "transparent", padding: sectionPad(isMobile) }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        <div style={{ marginBottom: isMobile ? 28 : 36 }}>
          <div>
            <Reveal>
              <OceanEyebrow color={O.cyan}>CUSTOMER STORIES</OceanEyebrow>
            </Reveal>
            <Reveal delay={60}>
              <OceanTitle isMobile={isMobile}>
                Less listing stress.
                <br />
                More calls that <span style={{ color: O.cyan }}>connect.</span>
              </OceanTitle>
            </Reveal>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.35fr 1fr", gap: 16, alignItems: "stretch" }}>
          <ClipUp delay={120} style={{ height: "100%" }}>
            <div
              style={{
                ...glassPanel,
                background: "linear-gradient(145deg,rgba(4,20,32,.85) 0%,rgba(8,28,48,.9) 55%,rgba(20,40,70,.88) 100%)",
                borderRadius: 24,
                padding: isMobile ? "28px 22px" : "34px 32px",
                minHeight: isMobile ? 280 : 340,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <div aria-hidden="true" style={{ position: "absolute", top: 18, right: 22, fontFamily: FONT_D, fontSize: 80, fontWeight: 800, color: "rgba(255,255,255,.08)", lineHeight: 1 }}>“</div>
              <div style={{ marginBottom: 18 }}>
                <GoldStars size={18} />
              </div>
              <p style={{ fontFamily: FONT_D, fontSize: isMobile ? 20 : 24, fontWeight: 700, color: "#fff", lineHeight: 1.45, margin: "0 0 auto", letterSpacing: "-.3px", position: "relative", zIndex: 1 }}>
                “{FEATURED.quote}”
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: O.cyan, color: "#031018", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_D, fontWeight: 800, fontSize: 18 }}>{FEATURED.letter}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#fff" }}>{FEATURED.name}</div>
                    <div style={{ fontSize: 12.5, color: "rgba(255,255,255,.6)" }}>{FEATURED.meta}</div>
                  </div>
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 12px", borderRadius: 20, background: O.cyanSoft, border: `1px solid ${O.cyan}55`, fontSize: 11, fontWeight: 800, color: O.cyan, letterSpacing: ".3px" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: O.cyan }} />
                  {FEATURED.badge}
                </div>
              </div>
            </div>
          </ClipUp>

          <ClipUp delay={220} style={{ height: "100%" }}>
            <SideReviewStack isMobile={isMobile} />
          </ClipUp>
        </div>
      </div>
    </section>
  );
}
