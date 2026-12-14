import { SCENES } from "../data/portfolio";
import { GOLD, seeded } from "./primitives";
import {
  GalleryArt,
  GapDistrict,
  GatewayArt,
  HarborArt,
  JourneyArt,
  StudioArt,
  ToolboxArt,
  WorldDefs,
} from "./WorldScenes";

/* ------------------------------------------------------------------ */
/*  The continuous world                                               */
/* ------------------------------------------------------------------ */

const HOME_X = SCENES[0].x;
const ABOUT_X = SCENES[1].x;
const TOOLBOX_X = SCENES[2].x;
const JOURNEY_X = SCENES[3].x;
const WORK_X = SCENES[4].x;
const CONTACT_X = SCENES[5].x;

const GAP_LABELS = ["THE STUDIO", "THE TOOLBOX", "THE JOURNEY", "THE GALLERY", "THE HARBOR"] as const;

/**
 * One wide, continuous strip of city. The engine only ever moves a camera over
 * this single drawing — nothing here is swapped, so there are no cuts between
 * scenes. All coordinates are "world units"; the camera decides what fits.
 */
export function PanoramaArt() {
  return (
    <g>
      <WorldDefs />

      {/* ground plate — long and deep enough for every framing */}
      <rect x={-3000} y={0} width={16200} height={1400} fill="url(#sw-ground)" />
      <line x1={-3000} y1={1} x2={13200} y2={1} stroke="#2A3F61" strokeOpacity="0.4" strokeWidth="1.4" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path
          key={i}
          d={`M ${-2400 + i * 950} 120 Q ${-2150 + i * 950} ${70 + (i % 3) * 28} ${-1880 + i * 950} 132`}
          fill="none"
          stroke="#1B2D48"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      ))}
      {Array.from({ length: 18 }).map((_, i) => (
        <path
          key={`f-${i}`}
          d={`M ${-2600 + i * 850} 238 Q ${-2320 + i * 850} ${204 + (i % 4) * 20} ${-2020 + i * 850} 244`}
          fill="none"
          stroke="#162640"
          strokeOpacity="0.5"
          strokeWidth="1.1"
        />
      ))}

      {/* neighbourhoods between the stops */}
      {GAP_LABELS.map((label, i) => {
        const a = SCENES[i];
        const b = SCENES[i + 1];
        return <GapDistrict key={label} index={i} x={(a.x + b.x) / 2} label={label} />;
      })}

      {/* the six stops */}
      <g transform={`translate(${HOME_X} 0)`}>
        <GatewayArt />
      </g>
      <g transform={`translate(${ABOUT_X} 0)`}>
        <StudioArt />
      </g>
      <g transform={`translate(${TOOLBOX_X} 0)`}>
        <ToolboxArt />
      </g>
      <g transform={`translate(${JOURNEY_X} 0)`}>
        <JourneyArt />
      </g>
      <g transform={`translate(${WORK_X} 0)`}>
        <GalleryArt />
      </g>
      <g transform={`translate(${CONTACT_X} 0)`}>
        <HarborArt />
      </g>

      {/* dark foreground lip that anchors the bottom edge of the frame */}
      <path
        d="M -3000 720 C -1600 660 -400 760 1200 706 S 4600 632 6700 714 S 9800 762 11200 704 S 12800 676 13200 726 L 13200 1500 L -3000 1500 Z"
        fill="#02050A"
        opacity="0.86"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Far skyline — a slower parallax strip                              */
/* ------------------------------------------------------------------ */

const FAR_BUILDINGS = (() => {
  const rand = seeded(415);
  const out: { x: number; w: number; h: number }[] = [];
  let x = -2100;
  while (x < 7100) {
    const w = 26 + rand() * 52;
    const h = 30 + rand() * rand() * 196;
    out.push({ x, w, h });
    x += w + 4 + rand() * 22;
  }
  return out;
})();

export function FarArt() {
  return (
    <>
      <defs>
        <linearGradient id="far-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1324" />
          <stop offset="0.22" stopColor="#060C17" />
          <stop offset="1" stopColor="#02050A" />
        </linearGradient>
        <pattern id="far-win" width="9" height="13" patternUnits="userSpaceOnUse">
          <rect x="2" y="3.4" width="2.4" height="3.2" fill="#FFC46B" opacity="0.55" />
        </pattern>
        <linearGradient id="far-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB25C" stopOpacity="0" />
          <stop offset="0.52" stopColor="#FFB25C" stopOpacity="0.13" />
          <stop offset="1" stopColor="#FFB25C" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x={-2400} y={0} width={9800} height={1500} fill="url(#far-ground)" />

      {/* soft distant ridges */}
      <path d="M -2400 0 Q -2100 -70 -1760 -26 T -1080 0 Z" fill="#0C1729" />
      <path d="M 900 0 Q 1300 -54 1720 -22 T 2580 0 Z" fill="#0C1729" />
      <path d="M 3500 0 Q 3960 -62 4420 -24 T 5200 0 Z" fill="#0B1526" />

      {FAR_BUILDINGS.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={-b.h} width={b.w} height={b.h} fill={i % 5 === 0 ? "#0E1A30" : i % 3 === 0 ? "#0D182C" : "#0B1528"} />
          <rect x={b.x + 2} y={-b.h + 3} width={b.w - 4} height={b.h - 3} fill="url(#far-win)" opacity={0.46} />
          <rect x={b.x} y={-b.h} width={b.w} height="1.4" fill="#36517A" opacity="0.4" />
        </g>
      ))}

      {/* pyramids on the western horizon */}
      <g>
        <polygon points="-1200,0 -1118,-92 -1032,0" fill="#0D1930" />
        <polygon points="-1118,-92 -1032,0 -1078,0" fill="#12203A" opacity="0.9" />
        <polyline points="-1118,-92 -1078,0" fill="none" stroke={GOLD} strokeOpacity="0.2" strokeWidth="1" />
        <polygon points="-1012,0 -952,-64 -888,0" fill="#0E1A30" />
        <polygon points="-952,-64 -888,0 -922,0" fill="#13213B" opacity="0.87" />
        <polygon points="-864,0 -818,-42 -770,0" fill="#0D1930" />
        <path d="M -1250 0 Q -1120 -8 -1000 0 T -760 0" fill="none" stroke="#2A3F61" strokeOpacity="0.4" strokeWidth="1.2" />
      </g>

      {/* a far-away Cairo Tower */}
      <g transform="translate(1500 0)">
        <polygon points="-8,0 -12,-224 12,-224 8,0" fill="#101C34" />
        <rect x="-18" y="-244" width="36" height="20" rx="4" fill="#13213A" stroke={GOLD} strokeOpacity="0.28" strokeWidth="1" />
        <ellipse cx="0" cy="-246" rx="21" ry="5" fill="#0C1628" stroke={GOLD} strokeOpacity="0.32" strokeWidth="1" />
        <rect x="-4" y="-306" width="8" height="62" fill="#101C34" />
        <line x1="0" y1="-306" x2="0" y2="-330" stroke="#33476A" strokeWidth="1.5" />
        <circle cx="0" cy="-332" r="2" fill="#FF8E7C" />
        {[-212, -192, -172, -152, -132, -112, -92, -72, -52, -32].map((y) => {
          const half = 11 - (y / -224) * 4;
          return (
            <g key={y} opacity="0.6">
              <line x1={-half} y1={y} x2={half} y2={y + 12} stroke={GOLD} strokeOpacity="0.42" strokeWidth="0.8" />
              <line x1={-half} y1={y + 12} x2={half} y2={y} stroke="#4E7C9C" strokeOpacity="0.32" strokeWidth="0.8" />
            </g>
          );
        })}
        <circle cx="0" cy="-236" r="28" fill="url(#sw-warm-glow)" opacity="0.3" />
      </g>

      {/* a far mosque with its two minarets */}
      <g transform="translate(2620 0)">
        <rect x="-42" y="-52" width="84" height="52" fill="#0E1A30" />
        <path d="M -30 -52 Q -30 -86 0 -96 Q 30 -86 30 -52 Z" fill="#12203A" />
        <line x1="0" y1="-96" x2="0" y2="-108" stroke={GOLD} strokeOpacity="0.5" strokeWidth="1" />
        <rect x="-58" y="-150" width="7" height="150" fill="#0E1A30" />
        <rect x="-62" y="-154" width="15" height="4" rx="1.4" fill="#223656" />
        <path d="M -61 -154 L -54.5 -170 L -48 -154 Z" fill="#172741" />
        <rect x="51" y="-132" width="7" height="132" fill="#0E1A30" />
        <rect x="47" y="-136" width="15" height="4" rx="1.4" fill="#223656" />
        <path d="M 48 -136 L 54.5 -150 L 61 -136 Z" fill="#172741" />
        {[-22, 0, 22].map((wx) => (
          <rect key={wx} x={wx - 2.4} y="-36" width="4.8" height="9" rx="2" fill="#FFC46B" opacity="0.5" />
        ))}
      </g>

      {/* a distant modern cluster */}
      <g transform="translate(3820 0)">
        {[
          { x: -60, w: 30, h: 176 },
          { x: -22, w: 38, h: 236 },
          { x: 24, w: 28, h: 190 },
          { x: 60, w: 34, h: 150 },
          { x: -100, w: 28, h: 128 },
        ].map((b) => (
          <g key={b.x}>
            <rect x={b.x} y={-b.h} width={b.w} height={b.h} fill="#101C34" />
            <rect x={b.x + 2} y={-b.h + 4} width={b.w - 4} height={b.h - 4} fill="url(#far-win)" opacity="0.62" />
            <line x1={b.x + b.w / 2} y1={-b.h} x2={b.x + b.w / 2} y2={-b.h - 16} stroke="#33476A" strokeWidth="1.2" />
            <circle cx={b.x + b.w / 2} cy={-b.h - 17} r="1.6" fill="#FF8E7C" />
          </g>
        ))}
      </g>

      <rect x={-2400} y={-110} width={9800} height={210} fill="url(#far-haze)" />
      <rect x={-2400} y={0} width={9800} height={1.6} fill={GOLD} opacity="0.14" />
      <path d="M -2400 16 Q -1800 2 -1300 18 T -400 14 S 800 2 1600 18 S 2800 8 3600 16 S 4700 4 5600 16 S 6500 10 7400 18" fill="none" stroke="#263B5C" strokeOpacity="0.5" strokeWidth="1.2" />
    </>
  );
}
