import { O, FONT_O, FONT_OT, glassPanel, sectionPad } from "../../lib/landingOcean";
import { ClipUp, OceanEyebrow, OceanTitle } from "./landingShared";

function FeatureCard({ num, label, badge, badgeBg, badgeColor, iconBg, iconGlow, icon, title, body, isMobile }) {
  return (
    <div
      className="lift"
      style={{
        ...glassPanel,
        background: "rgba(8,18,32,.55)",
        borderRadius: 18,
        padding: isMobile ? "16px 14px" : "18px 16px",
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
        position: "relative",
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: "50%",
          background: iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: `0 0 20px ${iconGlow}`,
          border: `1px solid ${badgeColor}44`,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              color: O.faint,
              letterSpacing: ".6px",
              fontFamily: FONT_OT,
              textTransform: "uppercase",
            }}
          >
            {num} — {label}
          </div>
          <div
            style={{
              padding: "4px 9px",
              borderRadius: 20,
              background: badgeBg,
              color: badgeColor,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: ".3px",
              whiteSpace: "nowrap",
              flexShrink: 0,
              border: `1px solid ${badgeColor}33`,
              fontFamily: FONT_OT,
            }}
          >
            {badge}
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_O,
            fontSize: isMobile ? 16 : 17,
            fontWeight: 700,
            color: O.ink,
            marginBottom: 6,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
        <p style={{ fontSize: 13, color: O.sub, lineHeight: 1.55, margin: 0, fontWeight: 300, fontFamily: FONT_OT }}>
          {body}
        </p>
      </div>
    </div>
  );
}

/** 4 circular icon seats — particle icons dock here; rotate only via scroll (--bento-orbit-deg). */
function MapGraphic({ isMobile }) {
  const stage = isMobile ? 270 : 320;
  const cx = "50%";
  const cy = "50%";
  const midD = stage * 0.78 * 0.72;
  const chip = isMobile ? 44 : 52;

  const seats = [0, 1, 2, 3].map((g) => ({ g, deg: g * 90 - 90 }));

  return (
    <div
      role="img"
      aria-label="Platform icons orbiting across maps and directories"
      style={{
        position: "relative",
        width: stage,
        height: stage,
        margin: "0 auto",
        overflow: "visible",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "22% 18%",
          background: `radial-gradient(ellipse at 50% 50%, ${O.cyan}18, transparent 70%)`,
          filter: "blur(2px)",
          pointerEvents: "none",
        }}
      />

      <div
        id="bento-orbit-slot"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          width: midD,
          height: midD,
          marginLeft: -midD / 2,
          marginTop: -midD / 2,
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          width: midD,
          height: midD,
          marginLeft: -midD / 2,
          marginTop: -midD / 2,
          borderRadius: "50%",
          transform: "rotate(var(--bento-orbit-deg, 0deg))",
          pointerEvents: "none",
        }}
      >
        {seats.map(({ g, deg }) => (
          <div
            key={g}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 0,
              height: 0,
              transform: `rotate(${deg}deg) translateY(-${midD / 2}px)`,
            }}
          >
            <div
              style={{
                transform: `translate(-50%, -50%) rotate(calc(-1 * (${deg}deg + var(--bento-orbit-deg, 0deg))))`,
              }}
            >
              <div
                id={`bento-orbit-icon-${g}`}
                style={{
                  width: chip,
                  height: chip,
                  borderRadius: "50%",
                  background: "transparent",
                  border: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingBento({ isMobile }) {
  const avatars = ["/trust-avatar-1.png", "/trust-avatar-2.png", "/trust-avatar-3.png"];

  return (
    <section
      id="why-bento"
      style={{ maxWidth: 1400, margin: "0 auto", padding: sectionPad(isMobile), width: "100%", boxSizing: "border-box" }}
    >
      <ClipUp delay={60}>
        <div
          style={{
            ...glassPanel,
            background: "rgba(8,18,32,.45)",
            borderRadius: isMobile ? 24 : 28,
            padding: isMobile ? "28px 18px" : "36px 36px 32px",
            boxShadow: `0 24px 64px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.04)`,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1.05fr 0.95fr 1.1fr",
              gap: isMobile ? 28 : 24,
              alignItems: "center",
            }}
          >
            {/* Left copy */}
            <div>
              <OceanEyebrow color={O.violet}>Why it matters</OceanEyebrow>
              <OceanTitle isMobile={isMobile} style={{ fontSize: isMobile ? 28 : 34 }}>
                Bad business data costs{" "}
                <span style={{ color: O.cyan }}>real customers.</span>
              </OceanTitle>
              <p
                style={{
                  fontSize: isMobile ? 14.5 : 15.5,
                  color: O.sub,
                  lineHeight: 1.6,
                  margin: "0 0 22px",
                  maxWidth: 340,
                  fontWeight: 300,
                  fontFamily: FONT_OT,
                }}
              >
                Inaccurate or inconsistent information means missed opportunities. We help you fix that.
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {avatars.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      width={36}
                      height={36}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: `2.5px solid ${O.bgMid}`,
                        marginLeft: i === 0 ? 0 : -12,
                        zIndex: avatars.length - i,
                        boxShadow: `0 2px 10px rgba(0,0,0,.35)`,
                        display: "block",
                        background: O.glassStrong,
                      }}
                    />
                  ))}
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, color: O.sub, fontFamily: FONT_OT }}>
                  Trusted by 1,000+ businesses
                </div>
              </div>
            </div>

            {/* Center graphic */}
            <div style={{ order: isMobile ? 3 : 2 }}>
              <MapGraphic isMobile={isMobile} />
            </div>

            {/* Right feature cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, order: isMobile ? 2 : 3 }}>
              <ClipUp delay={80}>
                <FeatureCard
                  isMobile={isMobile}
                  num="01"
                  label="CONSISTENCY"
                  badge="ALL MATCHED"
                  badgeBg={O.greenSoft}
                  badgeColor={O.green}
                  iconBg={O.greenSoft}
                  iconGlow={`${O.green}44`}
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={O.green} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  }
                  title="Stay correct everywhere"
                  body="Name, address and phone stay identical across every platform so search engines trust you."
                />
              </ClipUp>
              <ClipUp delay={180}>
                <FeatureCard
                  isMobile={isMobile}
                  num="02"
                  label="PROTECTION"
                  badge="24/7 ACTIVE"
                  badgeBg={O.violetSoft}
                  badgeColor={O.violet}
                  iconBg={O.violetSoft}
                  iconGlow={`${O.violet}44`}
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={O.violet} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M9 12.2l2 2 4.2-4.5" />
                    </svg>
                  }
                  title="Reverse harmful edits"
                  body="When someone changes your hours or address, we catch it and put the correct details back."
                />
              </ClipUp>
              <ClipUp delay={280}>
                <FeatureCard
                  isMobile={isMobile}
                  num="03"
                  label="VISIBILITY"
                  badge="500+ DIRECTORIES"
                  badgeBg="rgba(56,189,248,.14)"
                  badgeColor={O.blue}
                  iconBg="rgba(56,189,248,.14)"
                  iconGlow={`${O.blue}44`}
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={O.blue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 11l19-9-9 19-2-8-8-2z" />
                    </svg>
                  }
                  title="Get listed everywhere"
                  body="Reach customers across maps, directories, apps and AI-powered local search."
                />
              </ClipUp>
            </div>
          </div>
        </div>
      </ClipUp>
    </section>
  );
}
