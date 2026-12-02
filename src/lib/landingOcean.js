// Deep-ocean tokens for the storytelling landing only.
// App chrome (dashboard/admin) keeps using `theme.js`.

export const O = {
  bg: "#01060D",
  bgMid: "#041018",
  bgDeep: "#020A12",
  ink: "#FFFFFF",
  sub: "rgba(255,255,255,.68)",
  faint: "rgba(255,255,255,.42)",
  line: "rgba(255,255,255,.12)",
  lineSoft: "rgba(255,255,255,.08)",
  glass: "rgba(255,255,255,.05)",
  glassStrong: "rgba(255,255,255,.08)",
  glassBorder: "rgba(255,255,255,.14)",
  cyan: "#5EEAD4",
  cyanSoft: "rgba(94,234,212,.14)",
  aqua: "#2DD4BF",
  teal: "#14B8A6",
  blue: "#38BDF8",
  // Landing CTAs match deep-ocean theme
  brand: "#2DD4BF",
  brandDark: "#0F766E",
  brandSoft: "rgba(45,212,191,.16)",
  brandGlow: "rgba(45,212,191,.32)",
  violet: "#A78BFA",
  violetSoft: "rgba(167,139,250,.16)",
  green: "#34D399",
  greenSoft: "rgba(52,211,153,.14)",
  amber: "#FBBF24",
  red: "#FB7185",
  ray: "rgba(94,234,212,.18)",
};

// Abyssal-style: condensed display + light body
export const FONT_O = "'Oswald','Sora',sans-serif";
export const FONT_OT = "'Montserrat','Inter',system-ui,sans-serif";

export const glassPanel = {
  background: O.glass,
  border: `1px solid ${O.glassBorder}`,
  backdropFilter: "blur(14px) saturate(140%)",
  WebkitBackdropFilter: "blur(14px) saturate(140%)",
};

export const sectionPad = (isMobile) =>
  isMobile ? "72px 16px" : "110px 24px";
