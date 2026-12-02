import { useState, useEffect } from "react";
import { FONT_D } from "../../lib/theme";
import { O, FONT_O, glassPanel } from "../../lib/landingOcean";
import { useCounter } from "../../hooks";

/** Cards clip up from the bottom and move forward on scroll */
export function ClipUp({ children, delay = 0, style }) {
  const [el, setEl] = useState(null);
  useEffect(() => {
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) {
      el.classList.add("in");
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el]);

  return (
    <div ref={setEl} className="clip-up" style={{ animationDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

export function Ico({ d, c, s = 24 }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
  );
}

export function OceanEyebrow({ children, color = O.cyan }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 14px",
        background: O.cyanSoft,
        border: `1px solid ${color}55`,
        borderRadius: 30,
        fontSize: 11.5,
        fontWeight: 800,
        color,
        letterSpacing: ".5px",
        marginBottom: 16,
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
      {children}
    </div>
  );
}

export function OceanTitle({ children, isMobile, style }) {
  return (
    <h2
      style={{
        fontFamily: FONT_O,
        fontSize: isMobile ? "clamp(28px, 8vw, 36px)" : "clamp(40px, 4.2vw, 56px)",
        fontWeight: 700,
        letterSpacing: "-0.015em",
        margin: "0 0 14px",
        lineHeight: 1.05,
        color: O.ink,
        textTransform: "uppercase",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function OutlineWord({ children }) {
  return (
    <span
      style={{
        color: "transparent",
        WebkitTextStroke: "2px #fff",
        paintOrder: "stroke fill",
      }}
    >
      {children}
    </span>
  );
}

export function StatNumberCard({ value, suffix, title, sub, accent, icon, suffixColor, isMobile }) {
  const [el, setEl] = useState(null);
  const [go2, setGo2] = useState(false);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver((e) => {
      e.forEach((x) => {
        if (x.isIntersecting) {
          setGo2(true);
          io.disconnect();
        }
      });
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [el]);
  const v = useCounter(go2 ? value : 0, 1400);
  return (
    <div
      ref={setEl}
      style={{
        ...glassPanel,
        borderLeft: `4px solid ${accent}`,
        borderRadius: 14,
        padding: "18px 16px 16px",
      }}
    >
      <div style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(0,0,0,.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
        <Ico d={icon} c={accent} s={17} />
      </div>
      <div style={{ fontFamily: FONT_D, fontSize: isMobile ? 30 : 36, fontWeight: 800, color: "#fff", letterSpacing: "-1.2px", lineHeight: 1, marginBottom: 8 }}>
        {v}<span style={{ color: suffixColor || accent }}>{suffix}</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 12, color: O.faint, fontWeight: 500, lineHeight: 1.4 }}>{sub}</div>
    </div>
  );
}
