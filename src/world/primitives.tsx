import type { ReactNode } from "react";

export const GOLD = "#F4B25E";
export const AMBER = "#FF9E4A";
export const CREAM = "#F7EAD5";
export const TEAL = "#62DCC9";
export const CORAL = "#FF8E7C";
export const MUTE = "#93A1BA";
export const DEEP = "#081124";

export type Rng = () => number;

/** Small deterministic PRNG so every building, leaf and star is stable across renders. */
export function seeded(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/* ------------------------------------------------------------------ */
/*  Curves                                                             */
/* ------------------------------------------------------------------ */

type Point = readonly [number, number];

/** Catmull-Rom through points, emitted as a cubic-bezier SVG path. */
export function smoothPath(points: readonly Point[]): string {
  if (points.length < 2) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** Sample x/y along a Catmull-Rom curve, t in [0,1]. Used to plant viaduct piers. */
export function pointOnCurve(points: readonly Point[], t: number): Point {
  const scaled = clamp(t, 0, 1) * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(scaled));
  const u = scaled - i;
  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[i + 1];
  const p3 = points[Math.min(points.length - 1, i + 2)];
  const u2 = u * u;
  const u3 = u2 * u;
  const x =
    0.5 *
    (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3);
  const y =
    0.5 *
    (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3);
  return [x, y];
}

/* ------------------------------------------------------------------ */
/*  Buildings                                                          */
/* ------------------------------------------------------------------ */

type Tone = "mid" | "deep" | "light" | "teal" | "warm";

const FACADE: Record<Tone, string> = {
  mid: "url(#sw-facade-mid)",
  deep: "url(#sw-facade-deep)",
  light: "url(#sw-facade-light)",
  teal: "url(#sw-facade-teal)",
  warm: "url(#sw-facade-warm)",
};

const WARM_WINDOWS = ["#FFC46B", "#FFB25C", "#FFE1A9", "#FF9E4A", "#FFD08A"];
const COOL_WINDOWS = ["#62DCC9", "#8CEFE2", "#7FD4F2"];

export interface BuildingProps {
  x: number;
  w: number;
  h: number;
  seed: number;
  tone?: Tone;
  /** 0..1 — chance that a window is lit. */
  lit?: number;
  cols?: number;
  rows?: number;
  /** Width of the receding right face (0 hides the 2.5D depth). */
  side?: number;
  roof?: "antenna" | "tank" | "dish" | "none";
  children?: ReactNode;
}

export function Building({
  x,
  w,
  h,
  seed,
  tone = "mid",
  lit = 0.36,
  cols,
  rows,
  side = 0,
  roof = "none",
  children,
}: BuildingProps) {
  const random = seeded(seed);
  const colsN = cols ?? clamp(Math.round(w / 17), 2, 6);
  const rowsN = rows ?? clamp(Math.round((h - 22) / 26), 3, 15);
  const padX = Math.max(5, w * 0.1);
  const padTop = Math.max(12, h * 0.08);
  const padBottom = Math.max(8, h * 0.07);
  const cellW = (w - padX * 2) / colsN;
  const cellH = (h - padTop - padBottom) / rowsN;
  const winW = Math.max(2.4, cellW * 0.46);
  const winH = Math.max(3.2, Math.min(cellH * 0.52, 13));
  const windows: ReactNode[] = [];

  for (let r = 0; r < rowsN; r++) {
    for (let c = 0; c < colsN; c++) {
      const isLit = random() < lit;
      const pick = random();
      const wx = x + padX + c * cellW + (cellW - winW) / 2;
      const wy = -h + padTop + r * cellH + (cellH - winH) / 2;
      windows.push(
        <rect
          key={`w-${r}-${c}`}
          x={wx}
          y={wy}
          width={winW}
          height={winH}
          rx={0.7}
          fill={
            isLit
              ? pick < 0.1
                ? COOL_WINDOWS[Math.floor(pick * 30) % COOL_WINDOWS.length]
                : WARM_WINDOWS[Math.floor(pick * 40) % WARM_WINDOWS.length]
              : "#182642"
          }
          opacity={isLit ? 0.94 : 0.62}
        />,
      );
    }
  }

  const roofGlow = roof === "antenna" ? CORAL : GOLD;
  const tankX = x + w * 0.34;

  return (
    <g>
      {side > 0 && (
        <>
          <polygon
            points={`${x + w},${-h} ${x + w + side},${-h + side * 0.55} ${x + w + side},${side * 0.55} ${x + w},0`}
            fill="#070D1A"
          />
          <polygon
            points={`${x},${-h} ${x + side},${-h + side * 0.55} ${x + w + side},${-h + side * 0.55} ${x + w},${-h}`}
            fill="#1B2D4C"
          />
          <polyline
            points={`${x},${-h} ${x + side},${-h + side * 0.55} ${x + w + side},${-h + side * 0.55}`}
            fill="none"
            stroke={GOLD}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </>
      )}

      <rect x={x} y={-h} width={w} height={h} fill={FACADE[tone]} />
      <rect x={x} y={-h} width={w} height={h} fill="url(#sw-facade-shade)" opacity="0.55" />
      <line x1={x + 1} y1={-h + 3} x2={x + 1} y2={-3} stroke={CREAM} strokeOpacity="0.14" strokeWidth="1" />
      <line x1={x} y1={-h + 5} x2={x + w} y2={-h + 5} stroke={GOLD} strokeOpacity="0.18" strokeWidth="1" />

      {windows}

      {roof === "antenna" && (
        <g>
          <line x1={x + w * 0.72} y1={-h} x2={x + w * 0.72} y2={-h - 34} stroke={MUTE} strokeWidth="1.3" />
          <line x1={x + w * 0.72 - 7} y1={-h - 22} x2={x + w * 0.72 + 7} y2={-h - 22} stroke={MUTE} strokeWidth="1" />
          <circle cx={x + w * 0.72} cy={-h - 36} r="2.2" fill={roofGlow} />
          <circle cx={x + w * 0.72} cy={-h - 36} r="9" fill="url(#sw-lamp-glow)" opacity="0.6" />
        </g>
      )}

      {roof === "tank" && (
        <g>
          <rect x={tankX - 1} y={-h - 7} width="2" height="7" fill="#223250" />
          <rect x={tankX + 13} y={-h - 7} width="2" height="7" fill="#223250" />
          <rect x={tankX} y={-h - 23} width="16" height="17" rx="2.5" fill="#13213A" stroke="#31476B" strokeWidth="1" />
          <ellipse cx={tankX + 8} cy={-h - 23} rx="8" ry="2.4" fill="#22355A" />
        </g>
      )}

      {roof === "dish" && (
        <g transform={`translate(${x + w * 0.3} ${-h - 8}) rotate(-26)`}>
          <ellipse cx="0" cy="0" rx="11" ry="5" fill="#14233D" stroke="#3C5378" strokeWidth="1" />
          <line x1="0" y1="4" x2="0" y2="12" stroke="#2B3F62" strokeWidth="1.6" />
          <circle cx="0" cy="-1" r="1.2" fill={GOLD} />
        </g>
      )}

      {children}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Street life                                                        */
/* ------------------------------------------------------------------ */

export function Palm({
  x,
  scale = 1,
  flip = false,
  tones = ["#0B1A2A", "#0E2233", "#123248"],
}: {
  x: number;
  scale?: number;
  flip?: boolean;
  tones?: readonly [string, string, string] | string[];
}) {
  const fronds = [0, 46, 96, 142, 190, 236, 286, 326];
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M0 0 C -5 -30 -2 -60 7 -92" fill="none" stroke="#0C1B2D" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M0 0 C -5 -30 -2 -60 7 -92" fill="none" stroke="#1D3550" strokeWidth="1.1" strokeLinecap="round" transform="translate(1.5 0)" />
      {[-34, -52, -70].map((y) => (
        <path key={y} d={`M -1 ${y} Q 3 ${y - 2} 7 ${y - 5}`} fill="none" stroke="#243C56" strokeWidth="1" strokeLinecap="round" />
      ))}
      <g transform="translate(7 -92)">
        {fronds.map((angle, i) => (
          <path
            key={angle}
            d="M0 0 C 14 -14 34 -18 52 -7 C 35 -9 17 -5 0 0 Z"
            fill={tones[i % 2 === 0 ? 0 : 1]}
            stroke={i % 3 === 0 ? tones[2] : "none"}
            strokeWidth="0.7"
            transform={`rotate(${angle}) scale(${i === 3 ? 0.86 : 1})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.3" fill="#1B3344" />
        <circle cx="-2.2" cy="3.2" r="1.6" fill="#3A2B1E" />
        <circle cx="1.8" cy="3.6" r="1.3" fill="#4A3522" />
      </g>
    </g>
  );
}

export function Lamp({ x, h = 104, scale = 1 }: { x: number; h?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 0) scale(${scale})`}>
      <line x1="0" y1="0" x2="0" y2={-h} stroke="#2C3D5A" strokeWidth="2.2" />
      <path d={`M0 ${-h} Q 9 ${-h - 4} 15 ${-h - 9}`} fill="none" stroke="#2C3D5A" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="15" cy={-h - 8} r="2.6" fill="#FFE0A6" />
      <circle cx="15" cy={-h - 8} r="24" fill="url(#sw-lamp-glow)" opacity="0.7" />
      <rect x="-5" y="-4" width="10" height="4" rx="1.2" fill="#17243C" />
    </g>
  );
}

export function Figure({
  x,
  y = 0,
  scale = 1,
  tone = "#040A14",
  rim,
}: {
  x: number;
  y?: number;
  scale?: number;
  tone?: string;
  rim?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="-25" r="3.4" fill={tone} />
      <path d="M -4.6 0 L -3.6 -19 Q 0 -25 3.6 -19 L 4.6 0 Z" fill={tone} />
      <path d="M -3.2 -22 Q 0 -25.5 3.2 -22" fill="none" stroke={rim ?? "none"} strokeOpacity="0.6" strokeWidth="0.9" />
    </g>
  );
}

export function Minaret({
  x,
  h = 210,
  scale = 1,
  tone = "#0F1C34",
}: {
  x: number;
  h?: number;
  scale?: number;
  tone?: string;
}) {
  const upper = h * 0.74;
  const top = h * 0.93;
  return (
    <g transform={`translate(${x} 0) scale(${scale})`}>
      <rect x="-10" y={-upper} width="20" height={upper} fill={tone} />
      <rect x="-10" y={-upper} width="5" height={upper} fill={CREAM} opacity="0.06" />
      {[-0.2, -0.36, -0.52].map((p) => (
        <g key={p} transform={`translate(0 ${h * p})`}>
          <path d="M -3.2 0 L -3.2 -10 Q 0 -15 3.2 -10 L 3.2 0 Z" fill="#FFC46B" opacity="0.72" />
        </g>
      ))}
      <rect x="-15" y={-upper - 6} width="30" height="6" rx="1.6" fill="#253B5E" />
      <rect x="-7" y={-top} width="14" height={top - upper - 6} fill={tone} />
      <rect x="-11" y={-top - 4} width="22" height="4" rx="1.2" fill="#2B4266" />
      <path d={`M -8 ${-top - 4} L 0 ${-h} L 8 ${-top - 4} Z`} fill="#1A2C4A" />
      <line x1="0" y1={-h} x2="0" y2={-h - 14} stroke={GOLD} strokeWidth="1.2" opacity="0.75" />
      <path d={`M 0 ${-h - 14} a 5.5 5.5 0 1 1 4.2 -2.2`} fill="none" stroke={GOLD} strokeWidth="1.2" opacity="0.75" strokeLinecap="round" />
      <circle cx="0" cy={-h - 22} r="2.2" fill="url(#sw-lamp-glow)" opacity="0.8" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Cairo Tower, reimagined as the city's lighthouse                   */
/* ------------------------------------------------------------------ */

export function CairoTower({ x, h = 380, scale = 1 }: { x: number; h?: number; scale?: number }) {
  const podium = 46;
  const shaftBottom = -podium;
  const shaftTop = -h * 0.84;
  const crownTop = -h * 0.93;
  const latticeRows = 11;

  return (
    <g transform={`translate(${x} 0) scale(${scale})`}>
      <ellipse cx="0" cy="4" rx={46} ry={9} fill={GOLD} opacity="0.12" />
      <rect x="-32" y={-podium} width="64" height={podium} fill="#0D1930" />
      <rect x="-32" y={-podium} width="64" height="6" fill="#223659" />
      {[-22, -8, 6, 20].map((wx) => (
        <rect key={wx} x={wx} y={-30} width="7" height="14" rx="1" fill="#FFC46B" opacity="0.72" />
      ))}

      {/* tapering shaft */}
      <polygon
        points={`${-13 - 6},${shaftBottom} ${-11},${shaftTop} ${11},${shaftTop} ${13 + 6},${shaftBottom}`}
        fill="url(#sw-facade-mid)"
      />
      <polygon
        points={`${-13 - 6},${shaftBottom} ${-11},${shaftTop} ${-5},${shaftTop} ${-8},${shaftBottom}`}
        fill={CREAM}
        opacity="0.1"
      />
      <rect x="-11" y={shaftTop} width="22" height={shaftBottom - shaftTop} fill="none" />

      {/* lattice */}
      {Array.from({ length: latticeRows }).map((_, i) => {
        const y = shaftBottom + ((shaftTop - shaftBottom) / latticeRows) * (i + 0.5);
        const half = 15 - (i / latticeRows) * 5;
        return (
          <g key={i} opacity="0.55">
            <line x1={-half} y1={y + 10} x2={half} y2={y - 10} stroke={GOLD} strokeWidth="0.9" />
            <line x1={-half} y1={y - 10} x2={half} y2={y + 10} stroke={TEAL} strokeWidth="0.8" opacity="0.7" />
            <line x1={-half - 1.5} y1={y} x2={half + 1.5} y2={y} stroke="#33476A" strokeWidth="1.4" />
          </g>
        );
      })}

      {/* gallery / crown */}
      <polygon
        points={`-15,${shaftTop + 8} -26,${crownTop} 26,${crownTop} 15,${shaftTop + 8}`}
        fill="#152441"
        stroke="#36517A"
        strokeWidth="1"
      />
      {[-20, -9, 2, 13].map((gx) => (
        <line key={gx} x1={gx} y1={crownTop + 4} x2={gx * 0.82} y2={shaftTop + 10} stroke={GOLD} strokeWidth="0.9" opacity="0.5" />
      ))}
      <line x1="-24" y1={crownTop} x2="24" y2={crownTop} stroke={GOLD} strokeWidth="1.6" opacity="0.7" />
      <ellipse cx="0" cy={crownTop - 6} rx="28" ry="7" fill="#0B1528" stroke={GOLD} strokeWidth="1.7" />
      <ellipse cx="0" cy={crownTop - 10} rx="17" ry="5" fill="#1C2E4D" stroke={TEAL} strokeWidth="1.2" />
      <rect x="-5" y={-h + 8} width="10" height={Math.max(2, 0.07 * h - 22)} fill="#17263F" />
      <line x1="0" y1={-h + 8} x2="0" y2={-h - 22} stroke="#4B6186" strokeWidth={Math.max(1.1, 1.8 * Math.min(1, h / 380))} />
      <circle cx="0" cy={-h - 20} r="2.6" fill={CORAL} />
      <circle cx="0" cy={-h - 20} r="11" fill="url(#sw-lamp-glow)" opacity="0.8" />
      <circle cx="0" cy={crownTop - 8} r="34" fill="url(#sw-warm-glow)" opacity="0.55" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Art deco arch helper for the gallery screens                       */
/* ------------------------------------------------------------------ */

export function ArchWindow({
  x,
  y,
  w,
  h,
  fill,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
}) {
  const r = w / 2;
  return (
    <path
      d={`M ${x} ${y + h} L ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} L ${x + w} ${y + h} Z`}
      fill={fill}
    />
  );
}
