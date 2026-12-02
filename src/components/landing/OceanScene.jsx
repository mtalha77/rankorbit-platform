import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MAP_COUNT_DESKTOP = 7200;
const MAP_COUNT_MOBILE = 3600;
const DUST_COUNT_DESKTOP = 3200;
const DUST_COUNT_MOBILE = 1400;
/** Sample / desktop hero Orbit O world center — further right */
const HERO_CX = 2.85;
const HERO_CY = 0.12;
/** Mobile: centered under copy so O stays on-screen */
const HERO_CX_MOBILE = 0.35;
const HERO_CY_MOBILE = -0.55;
/** NDC hover radius around the icon (small) */
const HOVER_NDC_R = 0.2;
const HOVER_NDC_R_MOBILE = 0.28;

function seeded(i) {
  const x = Math.sin(i * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * NAP Orbit logo "O" (ring + orbital swoosh) → particle cloud on the hero RIGHT.
 * Loads /android-chrome-512x512.png (isolated Orbit O mark).
 */
function sampleOrbitOFromImage(img, count) {
  const SIZE = 420;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, SIZE, SIZE);
  // Slight inset so the orbital tips aren't clipped
  const pad = 18;
  ctx.drawImage(img, pad, pad, SIZE - pad * 2, SIZE - pad * 2);

  const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
  const hits = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      const a = data[i + 3];
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // Skip black / near-black background
      if (a < 30 || r + g + b < 55) continue;
      hits.push({ x, y, r: r / 255, g: g / 255, b: b / 255 });
    }
  }

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  if (!hits.length) return { positions, colors };

  // Larger Orbit O — further RIGHT on the hero
  const scale = 4.15 / SIZE;
  const ox = HERO_CX;
  const oy = HERO_CY;
  const depth = 0.28;

  for (let i = 0; i < count; i++) {
    const h = hits[Math.floor(seeded(i + 3) * hits.length)];
    const nx = (h.x - SIZE * 0.5) * scale;
    const ny = (SIZE * 0.5 - h.y) * scale;
    const nz = (seeded(i + 11) - 0.5) * depth;
    positions[i * 3] = ox + nx;
    positions[i * 3 + 1] = oy + ny;
    positions[i * 3 + 2] = nz;
    colors[i * 3] = Math.min(1, h.r * 1.18);
    colors[i * 3 + 1] = Math.min(1, h.g * 1.18);
    colors[i * 3 + 2] = Math.min(1, h.b * 1.18);
  }
  return { positions, colors };
}

function emptyCloud(count) {
  return {
    positions: new Float32Array(count * 3),
    colors: new Float32Array(count * 3),
    pinLocal: new Float32Array(count * 3),
    pinColors: new Float32Array(count * 3),
    brandLocal: new Float32Array(count * 3),
    brandColors: new Float32Array(count * 3),
    brandId: new Uint8Array(count),
    scatter: new Float32Array(count * 3),
  };
}

const BRAND_SVGS = [
  // 0 Google Maps
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z"/><path fill="#FBBC04" d="M12 2v20s5.2-5.8 6.5-10.2A7 7 0 0 0 12 2z"/><path fill="#34A853" d="M12 2a7 7 0 0 0-6.5 9.8C6.8 16.2 12 22 12 22V2z"/><circle cx="12" cy="9.2" r="3.1" fill="#4285F4"/><circle cx="12" cy="9.2" r="1.35" fill="#fff"/></svg>`,
  // 1 Apple Maps
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#64D2FF"/><path fill="#30B0C7" d="M2 14.5 8 8l4 4 4-5.5L22 14v3.5A5 5 0 0 1 17 22H7a5 5 0 0 1-5-4.5V14.5z"/><path fill="#34C759" d="M2 17.2 7.5 11l3.2 3.2L14.8 9 22 16.5V17a5 5 0 0 1-5 5H7a5 5 0 0 1-5-4.8z" opacity=".85"/><path fill="#007AFF" d="M5.2 19.8 12.4 4.2a1.1 1.1 0 0 1 2 .55L11.8 20.2a1.2 1.2 0 0 1-2.2.2L5.2 19.8z"/><path fill="#fff" d="M11.5 7.2 16.8 5.4a.7.7 0 0 1 .85.85L15.8 11.5z"/><circle cx="16.6" cy="6.2" r="1.5" fill="#FF3B30"/></svg>`,
  // 2 ChatGPT
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#10A37F" d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6 6 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.9 6.05 6.05 0 0 0 6.52 2.9A6 6 0 0 0 19.02 19.8a5.98 5.98 0 0 0 4-2.9 6.05 6.05 0 0 0-.74-7.08zM12 20.5a4.4 4.4 0 0 1-2.85-1.03l.14-.08 4.74-2.74a.77.77 0 0 0 .39-.67v-6.7l2 1.16v5.53A4.46 4.46 0 0 1 12 20.5zm-9.6-4.1a4.44 4.44 0 0 1-.53-3l.14.09 4.74 2.73a.77.77 0 0 0 .78 0l5.79-3.34v2.31a.07.07 0 0 1 0 .06L8.62 20a4.46 4.46 0 0 1-6.09-1.63zM1.39 7.63a4.44 4.44 0 0 1 2.32-1.95v5.63a.76.76 0 0 0 .39.67l5.77 3.33-2 1.16a.08.08 0 0 1-.07 0l-4.79-2.76a4.46 4.46 0 0 1-1.62-6.08zm16.44 3.83l-5.79-3.36 2-1.15a.08.08 0 0 1 .07 0l4.79 2.76a4.45 4.45 0 0 1-.67 8.02v-5.63a.78.78 0 0 0-.4-.68zm1.99-3l-.14-.09-4.73-2.75a.77.77 0 0 0-.78 0L9.38 8.97V6.66a.07.07 0 0 1 0-.06l4.79-2.76a4.45 4.45 0 0 1 6.61 4.61zM8.3 12.6l-2-1.15a.08.08 0 0 1 0-.07V5.87a4.45 4.45 0 0 1 7.3-3.42l-.14.08-4.74 2.74a.77.77 0 0 0-.39.67l-.03 6.66zm1.08-2.35L12 8.75l2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z"/></svg>`,
  // 3 Gemini
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1A73E8"/><stop offset="50%" stop-color="#A78BFA"/><stop offset="100%" stop-color="#EA4335"/></linearGradient></defs><path fill="url(#g)" d="M12 0c.55 6.28 5.72 11.45 12 12-6.28.55-11.45 5.72-12 12-.55-6.28-5.72-11.45-12-12C6.28 11.45 11.45 6.28 12 0z"/></svg>`,
];

function sampleSvgHits(svgMarkup, size = 256) {
  return new Promise((resolve) => {
    if (typeof document === "undefined") {
      resolve([]);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.clearRect(0, 0, size, size);
      const pad = 20;
      ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);
      const { data } = ctx.getImageData(0, 0, size, size);
      const hits = [];
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const i = (y * size + x) * 4;
          if (data[i + 3] < 50) continue;
          hits.push({ x, y, r: data[i] / 255, g: data[i + 1] / 255, b: data[i + 2] / 255 });
        }
      }
      resolve(hits);
    };
    img.onerror = () => resolve([]);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  });
}

/** 4 brand icons — same visual size, flat, centered (fits card slots) */
async function sampleBrandIcons(count) {
  const SIZE = 320;
  const hitsList = await Promise.all(BRAND_SVGS.map((svg) => sampleSvgHits(svg, SIZE)));
  const brandLocal = new Float32Array(count * 3);
  const brandColors = new Float32Array(count * 3);
  const brandId = new Uint8Array(count);
  const per = Math.floor(count / 4);
  // Desktop vs mobile card icon size (mobile slots are a bit larger in 2x2 grid)
  const TARGET = typeof window !== "undefined" && window.innerWidth < 768 ? 0.3 : 0.26;

  // Per-brand bbox → normalize so ChatGPT / pin / star match size
  const norms = hitsList.map((hits) => {
    if (!hits?.length) return { cx: SIZE / 2, cy: SIZE / 2, s: TARGET / SIZE };
    let minX = SIZE;
    let minY = SIZE;
    let maxX = 0;
    let maxY = 0;
    for (const h of hits) {
      if (h.x < minX) minX = h.x;
      if (h.y < minY) minY = h.y;
      if (h.x > maxX) maxX = h.x;
      if (h.y > maxY) maxY = h.y;
    }
    const w = Math.max(8, maxX - minX);
    const hgt = Math.max(8, maxY - minY);
    const span = Math.max(w, hgt);
    return {
      cx: (minX + maxX) * 0.5,
      cy: (minY + maxY) * 0.5,
      s: TARGET / span,
    };
  });

  for (let i = 0; i < count; i++) {
    const g = Math.min(3, Math.floor(i / per));
    brandId[i] = g;
    const hits = hitsList[g];
    const n = norms[g];
    if (!hits?.length) {
      brandLocal[i * 3] = (seeded(i) - 0.5) * TARGET * 0.5;
      brandLocal[i * 3 + 1] = (seeded(i + 1) - 0.5) * TARGET * 0.5;
      brandColors[i * 3] = 1;
      continue;
    }
    const h = hits[Math.floor(seeded(i + 90 + g * 17) * hits.length)];
    // Pin tip pulls bbox down — nudge Maps pin up so it sits centered
    const yNudge = g === 0 ? 0.028 : 0;
    brandLocal[i * 3] = (h.x - n.cx) * n.s;
    brandLocal[i * 3 + 1] = (n.cy - h.y) * n.s + yNudge;
    brandLocal[i * 3 + 2] = 0;
    brandColors[i * 3] = Math.min(1, h.r * 1.08);
    brandColors[i * 3 + 1] = Math.min(1, h.g * 1.08);
    brandColors[i * 3 + 2] = Math.min(1, h.b * 1.08);
  }
  return { brandLocal, brandColors, brandId };
}

/**
 * Classic Google Maps / Material “location_on” pin:
 * red teardrop + white hole in the head (no blue pupil).
 */
function sampleMapsPin(count) {
  const SIZE = 512;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, SIZE, SIZE);

  // ViewBox 0 0 24 24 → canvas, with padding
  const pad = 36;
  const s = (SIZE - pad * 2) / 24;
  const tx = (x) => pad + x * s;
  const ty = (y) => pad + y * s;

  // Solid Google-red pin body (Material location_on path)
  ctx.fillStyle = "#EA4335";
  ctx.beginPath();
  ctx.moveTo(tx(12), ty(2));
  ctx.bezierCurveTo(tx(8.13), ty(2), tx(5), ty(5.13), tx(5), ty(9));
  ctx.bezierCurveTo(tx(5), ty(14.25), tx(12), ty(22), tx(12), ty(22));
  ctx.bezierCurveTo(tx(12), ty(22), tx(19), ty(14.25), tx(19), ty(9));
  ctx.bezierCurveTo(tx(19), ty(5.13), tx(15.87), ty(2), tx(12), ty(2));
  ctx.closePath();
  ctx.fill();

  // Punch true hole (transparent) then paint crisp white disc
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(tx(12), ty(9), s * 2.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(tx(12), ty(9), s * 2.35, 0, Math.PI * 2);
  ctx.fill();

  const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
  const hits = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      const a = data[i + 3];
      if (a < 50) continue;
      hits.push({ x, y, r: data[i] / 255, g: data[i + 1] / 255, b: data[i + 2] / 255 });
    }
  }

  const pinLocal = new Float32Array(count * 3);
  const pinColors = new Float32Array(count * 3);
  if (!hits.length) return { pinLocal, pinColors };

  // Larger + flatter so the pin silhouette stays sharp
  const scale = 4.4 / SIZE;
  const depth = 0.04;
  const oy = 0.2;

  for (let i = 0; i < count; i++) {
    const h = hits[Math.floor(seeded(i + 41) * hits.length)];
    const nx = (h.x - SIZE * 0.5) * scale;
    const ny = (SIZE * 0.5 - h.y) * scale + oy;
    const nz = (seeded(i + 77) - 0.5) * depth;
    pinLocal[i * 3] = nx;
    pinLocal[i * 3 + 1] = ny;
    pinLocal[i * 3 + 2] = nz;
    const isWhite = h.r > 0.82 && h.g > 0.82 && h.b > 0.82;
    // Saturated Maps red / pure white
    pinColors[i * 3] = isWhite ? 1 : 0.98;
    pinColors[i * 3 + 1] = isWhite ? 1 : 0.28;
    pinColors[i * 3 + 2] = isWhite ? 1 : 0.22;
  }
  return { pinLocal, pinColors };
}

function buildScatter(count) {
  const scatter = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = seeded(i + 201) * Math.PI * 2;
    const b = (seeded(i + 307) - 0.5) * Math.PI;
    const rad = 1.1 + seeded(i + 411) * 2.8;
    scatter[i * 3] = Math.cos(a) * Math.cos(b) * rad;
    scatter[i * 3 + 1] = Math.sin(b) * rad * 0.85;
    scatter[i * 3 + 2] = Math.sin(a) * Math.cos(b) * rad * 0.7;
  }
  return scatter;
}

function loadOrbitOCloud(count) {
  return new Promise((resolve) => {
    if (typeof document === "undefined") {
      resolve(emptyCloud(count));
      return;
    }
    const finish = async (oPositions, oColors) => {
      const pin = sampleMapsPin(count);
      const brands = await sampleBrandIcons(count);
      resolve({
        positions: oPositions,
        colors: oColors,
        pinLocal: pin.pinLocal,
        pinColors: pin.pinColors,
        brandLocal: brands.brandLocal,
        brandColors: brands.brandColors,
        brandId: brands.brandId,
        scatter: buildScatter(count),
      });
    };
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const o = sampleOrbitOFromImage(img, count);
      finish(o.positions, o.colors);
    };
    img.onerror = () => {
      const empty = emptyCloud(count);
      finish(empty.positions, empty.colors);
    };
    img.src = "/android-chrome-512x512.png";
  });
}

function smoothstep(e0, e1, x) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

const _ndc = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _hit = new THREE.Vector3();
const _proj = new THREE.Vector3();
const _plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

/** Screen pixel → world on z=0 plane */
function screenToWorld(camera, sx, sy) {
  camera.updateMatrixWorld?.();
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = document.documentElement.clientHeight || window.innerHeight;
  _ndc.set((sx / vw) * 2 - 1, -(sy / vh) * 2 + 1, 0.5);
  _ndc.unproject(camera);
  _dir.copy(_ndc).sub(camera.position).normalize();
  const ray = new THREE.Ray(camera.position, _dir);
  if (!ray.intersectPlane(_plane, _hit)) return null;
  return { x: _hit.x, y: _hit.y, z: 0 };
}

/**
 * Dock target for Orbit O.
 * Aim at the FINAL resting screen spot (slot X, ~48% viewport Y) while traveling,
 * so O does not dive toward the slot while it is still below the fold.
 * Near progress=1, blend to the live slot so it sticks while scrolling further.
 */
function dockTargetWorld(camera, slotEl, dock) {
  if (!slotEl) return null;
  const rect = slotEl.getBoundingClientRect();
  if (rect.width < 8 || rect.height < 8) return null;

  const liveX = rect.left + rect.width * 0.5;
  const liveY = rect.top + rect.height * 0.5;
  // Matches end before numbers is fully in view (numbers top ~68%)
  const restY = window.innerHeight * 0.7;
  // Stick to live slot once nearly docked
  const stick = smoothstep(0.75, 1, dock);
  const sx = liveX;
  const sy = restY + (liveY - restY) * stick;

  const world = screenToWorld(camera, sx, sy);
  if (!world) return null;
  const slotScale = Math.min(rect.width, rect.height) / Math.min(window.innerWidth * 0.42, 520);
  return {
    x: world.x,
    y: world.y,
    z: 0,
    scale: Math.max(0.32, Math.min(0.58, slotScale * 0.95)),
  };
}

/** Dock to card horizontal center + icon-row vertical center (aligns with text) */
function brandCardWorld(camera, cardEl, slotEl) {
  if (!cardEl || !slotEl) return null;
  const card = cardEl.getBoundingClientRect();
  const slot = slotEl.getBoundingClientRect();
  if (card.width < 8 || slot.height < 4) return null;
  const sx = card.left + card.width * 0.5;
  const sy = slot.top + slot.height * 0.5;
  return screenToWorld(camera, sx, sy);
}

/**
 * Stage 1: Orbit O → scatter → Maps pin → numbers slot
 * Stage 2: pin → scatter → 4 brand icons (Google / Apple / ChatGPT / Gemini)
 */
function OrbitOCloud({ mapData, pointerRef, dockRef, aiRef, isMobile = false }) {
  const points = useRef();
  const hover = useRef(0);
  const smooth = useRef({
    travel: 0,
    form: 0,
    scatter: 0,
    spin: 0,
    aiTravel: 0,
    aiForm: 0,
    aiScatter: 0,
  });
  const brandCenters = useRef([
    { x: 1.2, y: -1.2 },
    { x: 1.7, y: -1.2 },
    { x: 2.2, y: -1.2 },
    { x: 2.7, y: -1.2 },
  ]);
  const { camera } = useThree();
  const heroCx = isMobile ? HERO_CX_MOBILE : HERO_CX;
  const heroCy = isMobile ? HERO_CY_MOBILE : HERO_CY;
  const heroScale = isMobile ? 0.52 : 1;
  const {
    positions,
    colors,
    home,
    homeColors,
    pinLocal,
    pinColors,
    brandLocal,
    brandColors,
    brandId,
    scatter,
    COUNT,
  } = useMemo(() => {
    const COUNT = Math.floor(mapData.positions.length / 3);
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const home = new Float32Array(COUNT * 3);
    const homeColors = new Float32Array(COUNT * 3);
    home.set(mapData.positions);
    homeColors.set(mapData.colors);
    positions.set(mapData.positions);
    colors.set(mapData.colors);
    return {
      positions,
      colors,
      home,
      homeColors,
      pinLocal: mapData.pinLocal,
      pinColors: mapData.pinColors,
      brandLocal: mapData.brandLocal,
      brandColors: mapData.brandColors,
      brandId: mapData.brandId,
      scatter: mapData.scatter,
      COUNT,
    };
  }, [mapData]);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.elapsedTime;
    const dock = dockRef.current || 0;
    const ai = aiRef.current || 0;
    const ptr = pointerRef.current || { x: 0, y: 0 };

    const slot = dockTargetWorld(camera, document.getElementById("numbers-orbit-slot"), dock);
    const pinTx = slot ? slot.x : isMobile ? 0 : -1.65;
    const pinTy = slot ? slot.y : isMobile ? -0.4 : -0.15;
    const pinScale = slot
      ? Math.max(isMobile ? 0.55 : 0.78, Math.min(isMobile ? 0.85 : 1.05, slot.scale * (isMobile ? 1.2 : 1.75)))
      : isMobile
        ? 0.65
        : 0.9;

    // Cache AI icon positions — X = card center (same as text), Y = icon row
    for (let g = 0; g < 4; g++) {
      const w = brandCardWorld(
        camera,
        document.getElementById(`ai-icon-card-${g}`),
        document.getElementById(`ai-icon-slot-${g}`)
      );
      if (w) brandCenters.current[g] = w;
    }

    const scatterWave = Math.sin(Math.PI * smoothstep(0.0, 0.5, dock)) * (1 - smoothstep(0, 0.08, ai));
    const formTarget = smoothstep(0.1, 0.62, dock);
    const travelTarget = smoothstep(0.05, 0.88, dock);
    const aiScatterWave = Math.sin(Math.PI * smoothstep(0.0, 0.48, ai));
    const aiFormTarget = smoothstep(0.18, 0.72, ai);
    const aiTravelTarget = smoothstep(0.1, 0.9, ai);

    const sm = smooth.current;
    const ease = 0.22;
    sm.travel += (travelTarget - sm.travel) * ease;
    sm.form += (formTarget - sm.form) * ease;
    sm.scatter += (scatterWave - sm.scatter) * 0.16;
    sm.aiTravel += (aiTravelTarget - sm.aiTravel) * ease;
    sm.aiForm += (aiFormTarget - sm.aiForm) * ease;
    sm.aiScatter += (aiScatterWave - sm.aiScatter) * 0.16;

    const travel = sm.travel;
    const form = sm.form;
    const scAmt = sm.scatter + sm.aiScatter;
    const aiTravel = sm.aiTravel;
    const aiForm = sm.aiForm;

    const pinCx = heroCx + (pinTx - heroCx) * travel;
    const pinCy = heroCy + (pinTy - heroCy) * travel;
    const sizeMul =
      heroScale *
      (1 - sm.scatter * 0.12) *
      ((1 + (pinScale - 1) * form) * (1 - aiForm) + (isMobile ? 1.05 : 1) * aiForm);
    const float = Math.sin(t * 0.55) * 0.045 * (1 - travel * 0.9) * (1 - form) * (1 - aiTravel);
    // Kill scatter once brand icons have formed — keeps card icons sharp
    const scLive = scAmt * (1 - smoothstep(0.55, 0.9, aiForm));

    _proj.set(pinCx, pinCy, 0).project(camera);
    const hoverDist = Math.hypot(ptr.x - _proj.x, ptr.y - _proj.y);
    const hoverR = isMobile ? HOVER_NDC_R_MOBILE : HOVER_NDC_R;
    const wantHover = ai < 0.08 && hoverDist < hoverR ? 1 : 0;
    hover.current += (wantHover - hover.current) * 0.14;
    const h = hover.current;

    const dt = state.clock.getDelta();
    if (scAmt > 0.04) sm.spin += dt * (0.9 + scAmt * 1.4);
    else sm.spin += (0 - sm.spin) * 0.1;

    const posArr = points.current.geometry.attributes.position.array;
    const colArr = points.current.geometry.attributes.color.array;

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const g = brandId[i];
      const bc = brandCenters.current[g] || { x: pinCx, y: pinCy };

      // Locals relative to desktop sample center; sizeMul applies mobile scale
      const ox = home[i3] - HERO_CX;
      const oy = home[i3 + 1] - HERO_CY;
      const oz = home[i3 + 2];
      const px = pinLocal[i3];
      const py = pinLocal[i3 + 1];
      const pz = pinLocal[i3 + 2];
      const bx = brandLocal[i3];
      const by = brandLocal[i3 + 1];
      const bz = brandLocal[i3 + 2];

      // O → pin → brand icon
      const lx1 = ox + (px - ox) * form;
      const ly1 = oy + (py - oy) * form;
      const lz1 = oz + (pz - oz) * form;
      const lx = lx1 + (bx - lx1) * aiForm;
      const ly = ly1 + (by - ly1) * aiForm;
      const lz = lz1 + (bz - lz1) * aiForm;

      const cx = pinCx + (bc.x - pinCx) * aiTravel;
      const cy = pinCy + (bc.y - pinCy) * aiTravel;

      posArr[i3] = cx + (lx + scatter[i3] * scLive * (isMobile ? 1.1 : 1.5)) * sizeMul;
      posArr[i3 + 1] = cy + (ly + scatter[i3 + 1] * scLive * (isMobile ? 1.1 : 1.5)) * sizeMul + float;
      posArr[i3 + 2] = (lz + scatter[i3 + 2] * scLive * 0.6) * sizeMul;

      let r = homeColors[i3] + (pinColors[i3] - homeColors[i3]) * form;
      let gg = homeColors[i3 + 1] + (pinColors[i3 + 1] - homeColors[i3 + 1]) * form;
      let b = homeColors[i3 + 2] + (pinColors[i3 + 2] - homeColors[i3 + 2]) * form;
      r = r + (brandColors[i3] - r) * aiForm;
      gg = gg + (brandColors[i3 + 1] - gg) * aiForm;
      b = b + (brandColors[i3 + 2] - b) * aiForm;
      if (h > 0.01) {
        r = Math.min(1, r + (1 - r) * h * 0.55);
        gg = Math.min(1, gg + (0.92 - gg) * h * 0.4);
        b = Math.min(1, b + (0.45 - b) * h * 0.25);
      }
      colArr[i3] = r;
      colArr[i3 + 1] = gg;
      colArr[i3 + 2] = b;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    points.current.geometry.attributes.color.needsUpdate = true;

    // No mesh rotation once brands dock — rotation would pull icons off text center
    if (aiForm > 0.15 || aiTravel > 0.15) {
      points.current.rotation.set(0, 0, 0);
      sm.spin = 0;
    } else {
      points.current.rotation.set(0, sm.spin * (1 - form * 0.85), 0);
    }
    points.current.scale.setScalar(1);
    points.current.material.opacity = 0.98;
    const pinClear = smoothstep(0.35, 0.85, form) * (1 - aiForm * 0.25) + aiForm;
    // Dense small dots so card icons read clearly (no SVG overlay)
    points.current.material.size =
      (0.022 + scAmt * 0.01) * (0.95 + sizeMul * 0.12) * (1 - aiForm * 0.25);
    points.current.material.blending =
      pinClear > 0.4 || aiForm > 0.3 ? THREE.NormalBlending : THREE.AdditiveBlending;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.034 : 0.03}
        vertexColors
        transparent
        opacity={0.98}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/** Soft background dots — behind scene / around Orbit O, sparse near headline */
function DriftDust({ dockRef, isMobile = false }) {
  const ref = useRef();
  const dustCount = isMobile ? DUST_COUNT_MOBILE : DUST_COUNT_DESKTOP;
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);
    // Pale marine-snow like Abyssal (soft blue-white)
    const cA = new THREE.Color("#D8E8F5");
    const cB = new THREE.Color("#9BB8D0");
    for (let i = 0; i < dustCount; i++) {
      const roll = seeded(i);
      let x;
      if (roll < 0.5) {
        x = 0.7 + seeded(i + 1) * 5.2;
      } else if (roll < 0.85) {
        x = -1.2 + seeded(i + 1) * 3.4;
      } else {
        x = -5.5 + seeded(i + 1) * 1.8;
      }
      const y = (seeded(i + 2) - 0.35) * 12;
      const z = -1.2 - seeded(i + 3) * 8;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      const col = cA.clone().lerp(cB, seeded(i + 5));
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    return { positions, colors };
  }, [dustCount]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const p = dockRef.current || 0;
    ref.current.rotation.y = t * 0.012;
    ref.current.position.y = -p * 0.6 + Math.sin(t * 0.18) * 0.12;
    ref.current.material.opacity = (isMobile ? 0.28 : 0.4) * (1 - p * 0.55);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={dustCount} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={dustCount} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.018 : 0.014}
        vertexColors
        transparent
        opacity={isMobile ? 0.28 : 0.4}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function CameraRig({ isMobile = false }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(isMobile ? 0.05 : 0.15, isMobile ? -0.15 : 0.05, 0);
  }, [camera, isMobile]);
  return null;
}

function Scene({ dockRef, aiRef, mapData, pointerRef, isMobile }) {
  return (
    <>
      <color attach="background" args={["#02070F"]} />
      <fog attach="fog" args={["#02070F", isMobile ? 7 : 8, isMobile ? 16 : 20]} />
      <ambientLight intensity={0.38} />
      <directionalLight position={[0.5, 12, 2]} intensity={1.15} color="#B8D4EA" />
      <directionalLight position={[-3, 4, 1]} intensity={0.25} color="#4A6A88" />
      <pointLight position={[0.8, 5.5, 1]} intensity={1.1} color="#D0E6F5" distance={18} />
      <pointLight position={[2.4, 1.5, 2]} intensity={0.45} color="#8AB4D4" distance={12} />
      {mapData ? (
        <OrbitOCloud
          dockRef={dockRef}
          aiRef={aiRef}
          mapData={mapData}
          pointerRef={pointerRef}
          isMobile={isMobile}
        />
      ) : null}
      <DriftDust dockRef={dockRef} isMobile={isMobile} />
      <CameraRig isMobile={isMobile} />
    </>
  );
}

export function OceanScene({ reducedMotion = false, isMobile = false }) {
  const dockRef = useRef(0);
  const aiRef = useRef(0);
  const pointerRef = useRef({ x: 999, y: 999 });
  const vignetteRef = useRef(null);
  const [mapData, setMapData] = useState(null);
  const particleCount = isMobile ? MAP_COUNT_MOBILE : MAP_COUNT_DESKTOP;

  useEffect(() => {
    let cancelled = false;
    setMapData(null);
    loadOrbitOCloud(particleCount).then((data) => {
      if (!cancelled) setMapData(data);
    });
    return () => {
      cancelled = true;
    };
  }, [particleCount]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const triggers = [];
    const setup = () => {
      const hero = document.getElementById("hero");
      const numbers = document.getElementById("numbers");
      const slot = document.getElementById("numbers-orbit-slot");
      const ai = document.getElementById("ai-discovery");
      const aiSlot = document.getElementById("ai-icon-slot-0");
      if (!hero || !numbers || !slot || !ai || !aiSlot) return false;

      // Stage 1: hero O → Maps pin in BY THE NUMBERS
      triggers.push(
        ScrollTrigger.create({
          trigger: hero,
          start: isMobile ? "8% top" : "10% top",
          endTrigger: numbers,
          end: isMobile ? "top 78%" : "top 68%",
          scrub: isMobile ? 0.45 : 0.35,
          onUpdate: (self) => {
            dockRef.current = self.progress;
            if (vignetteRef.current) {
              vignetteRef.current.style.opacity = String(1 - self.progress * (isMobile ? 0.55 : 0.72));
            }
          },
        })
      );

      // Stage 2: pin scatters → Google / Apple / ChatGPT / Gemini card icons
      triggers.push(
        ScrollTrigger.create({
          trigger: numbers,
          start: isMobile ? "bottom 85%" : "center 55%",
          endTrigger: ai,
          end: isMobile ? "center 58%" : "center 52%",
          scrub: isMobile ? 0.5 : 0.4,
          onUpdate: (self) => {
            aiRef.current = self.progress;
          },
        })
      );
      ScrollTrigger.refresh();
      return true;
    };
    let tries = 0;
    const id = window.setInterval(() => {
      tries += 1;
      if (setup() || tries > 40) window.clearInterval(id);
    }, 100);
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("resize", onResize);
      triggers.forEach((st) => st.kill());
    };
  }, [reducedMotion, isMobile]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const onMove = (e) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    const onLeave = () => {
      pointerRef.current = { x: 999, y: 999 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(45,212,191,.12), transparent 45%), #01060D",
        }}
      />
    );
  }

  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      {/* Soft even glow only — no striped dark bands */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: `
            radial-gradient(ellipse 110% 60% at 55% -8%, rgba(175, 205, 235, 0.28), transparent 60%),
            radial-gradient(ellipse 70% 50% at 70% 20%, rgba(150, 185, 220, 0.1), transparent 58%),
            linear-gradient(180deg, rgba(10, 24, 40, 0.12) 0%, transparent 42%, rgba(2, 7, 15, 0.45) 100%)
          `,
        }}
      />
      {/* Single soft light wash at 330° (no gaps / dark stripes) */}
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          zIndex: 1,
          pointerEvents: "none",
          transform: "rotate(330deg)",
          transformOrigin: "55% 10%",
          background:
            "linear-gradient(180deg, rgba(185,215,240,0.16) 0%, rgba(150,185,220,0.07) 32%, transparent 68%)",
          filter: "blur(42px)",
          mixBlendMode: "screen",
        }}
      />
      {/* Fine marine-snow / pointillism layer like the template */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          opacity: 0.35,
          backgroundImage: "radial-gradient(rgba(220,235,250,0.55) 0.6px, transparent 0.7px)",
          backgroundSize: "18px 18px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 75%)",
        }}
      />
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{
          position: isMobile ? [0, 0.05, 7.1] : [-0.2, 0.1, 6.6],
          fov: isMobile ? 50 : 42,
          near: 0.1,
          far: 50,
        }}
        gl={{ antialias: !isMobile, alpha: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
        style={{ width: "100%", height: "100%", position: "relative", zIndex: 0 }}
      >
        <Suspense fallback={null}>
          <Scene
            dockRef={dockRef}
            aiRef={aiRef}
            mapData={mapData}
            pointerRef={pointerRef}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>
      {/* Template-style vignette + readable left copy (fades as O docks) */}
      <div
        ref={vignetteRef}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background: isMobile
            ? `
              radial-gradient(ellipse 80% 60% at 50% 35%, transparent 25%, rgba(2,7,15,0.4) 78%, rgba(2,7,15,0.7) 100%),
              linear-gradient(180deg, rgba(2,7,15,0.2) 0%, transparent 30%, rgba(2,7,15,0.45) 100%)
            `
            : `
            radial-gradient(ellipse 70% 65% at 55% 40%, transparent 30%, rgba(2,7,15,0.45) 78%, rgba(2,7,15,0.72) 100%),
            linear-gradient(90deg, rgba(2,7,15,0.5) 0%, rgba(2,7,15,0.22) 30%, transparent 52%),
            linear-gradient(180deg, transparent 55%, rgba(2,7,15,0.4) 100%)
          `,
        }}
      />
    </div>
  );
}
