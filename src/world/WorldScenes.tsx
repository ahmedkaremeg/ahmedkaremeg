import type { ReactNode } from "react";
import {
  ArchWindow,
  Building,
  CREAM,
  CORAL,
  CairoTower,
  Figure,
  GOLD,
  Lamp,
  MUTE,
  Minaret,
  Palm,
  TEAL,
  pointOnCurve,
  seeded,
  smoothPath,
} from "./primitives";

/* ================================================================== */
/*  Shared gradients, clips and other paint servers                    */
/* ================================================================== */

export function WorldDefs() {
  return (
    <defs>
      <linearGradient id="sw-facade-mid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1D3054" />
        <stop offset="0.55" stopColor="#122340" />
        <stop offset="1" stopColor="#0A1528" />
      </linearGradient>
      <linearGradient id="sw-facade-deep" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#12203A" />
        <stop offset="1" stopColor="#060C18" />
      </linearGradient>
      <linearGradient id="sw-facade-light" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A4168" />
        <stop offset="0.5" stopColor="#192B4A" />
        <stop offset="1" stopColor="#0E1C33" />
      </linearGradient>
      <linearGradient id="sw-facade-teal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#17384A" />
        <stop offset="1" stopColor="#081826" />
      </linearGradient>
      <linearGradient id="sw-facade-warm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A2A43" />
        <stop offset="1" stopColor="#120E1F" />
      </linearGradient>
      <linearGradient id="sw-facade-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.06" />
        <stop offset="0.5" stopColor="#000000" stopOpacity="0" />
        <stop offset="1" stopColor="#02050B" stopOpacity="0.38" />
      </linearGradient>

      <radialGradient id="sw-warm-glow">
        <stop offset="0" stopColor="#FFD28A" stopOpacity="0.62" />
        <stop offset="0.42" stopColor="#FF9E4A" stopOpacity="0.2" />
        <stop offset="1" stopColor="#FF9E4A" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sw-teal-glow">
        <stop offset="0" stopColor="#62DCC9" stopOpacity="0.42" />
        <stop offset="0.5" stopColor="#3BB7AA" stopOpacity="0.14" />
        <stop offset="1" stopColor="#3BB7AA" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sw-lamp-glow">
        <stop offset="0" stopColor="#FFD58A" stopOpacity="0.62" />
        <stop offset="0.45" stopColor="#FFB25C" stopOpacity="0.24" />
        <stop offset="1" stopColor="#FFB25C" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="sw-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0D1930" />
        <stop offset="0.3" stopColor="#080F1E" />
        <stop offset="1" stopColor="#02050A" />
      </linearGradient>
      <linearGradient id="sw-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0D3142" />
        <stop offset="0.32" stopColor="#071B2A" />
        <stop offset="1" stopColor="#02070F" />
      </linearGradient>
      <linearGradient id="sw-beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFD58A" stopOpacity="0.5" />
        <stop offset="0.5" stopColor="#FFB25C" stopOpacity="0.16" />
        <stop offset="1" stopColor="#FFB25C" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="sw-beam-left" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#FFD58A" stopOpacity="0.36" />
        <stop offset="1" stopColor="#FFB25C" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="sw-room-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#122539" />
        <stop offset="0.6" stopColor="#0D1C30" />
        <stop offset="1" stopColor="#09131F" />
      </linearGradient>
      <linearGradient id="sw-sky-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFC57A" />
        <stop offset="0.32" stopColor="#E58A5E" />
        <stop offset="0.66" stopColor="#7D4863" />
        <stop offset="1" stopColor="#1E2B4A" />
      </linearGradient>
      <radialGradient id="sw-portal" cx="50%" cy="72%" r="76%">
        <stop offset="0" stopColor="#FFF2D4" />
        <stop offset="0.22" stopColor="#FFC978" />
        <stop offset="0.5" stopColor="#F0954C" />
        <stop offset="0.78" stopColor="#7A4A3B" />
        <stop offset="1" stopColor="#111C33" />
      </radialGradient>

      <clipPath id="sw-studio-window">
        <path d="M 42 -206 L 42 -332 Q 42 -366 102 -384 Q 162 -366 162 -332 L 162 -206 Z" />
      </clipPath>
      <clipPath id="sw-screen-1">
        <rect x="-90" y="-55" width="180" height="110" rx="4" />
      </clipPath>
      <clipPath id="sw-screen-2">
        <rect x="-98" y="-60.5" width="196" height="121" rx="4" />
      </clipPath>
      <clipPath id="sw-screen-3">
        <rect x="-90" y="-55" width="180" height="110" rx="4" />
      </clipPath>
      <clipPath id="sw-screen-4">
        <rect x="-90" y="-55" width="180" height="110" rx="4" />
      </clipPath>
    </defs>
  );
}

/* ================================================================== */
/*  Small shared decorations                                           */
/* ================================================================== */

function Sparkle({
  x,
  y,
  r = 8,
  color = CREAM,
  opacity = 0.7,
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
  opacity?: number;
}) {
  const k = r * 0.16;
  return (
    <path
      d={`M ${x} ${y - r} Q ${x + k} ${y - k} ${x + r} ${y} Q ${x + k} ${y + k} ${x} ${y + r} Q ${x - k} ${y + k} ${x - r} ${y} Q ${x - k} ${y - k} ${x} ${y - r} Z`}
      fill={color}
      opacity={opacity}
    />
  );
}

const STARS = (() => {
  const rand = seeded(7);
  return Array.from({ length: 118 }, (_, i) => ({
    id: i,
    x: rand() * 1600,
    y: 8 + rand() * 560,
    r: 0.5 + rand() * 1.35,
    o: 0.18 + rand() * 0.72,
    twinkle: i % 8 === 0,
    warm: rand() < 0.22,
    delay: -rand() * 6,
    dur: 3.4 + rand() * 4.6,
  }));
})();

export function SkyStars() {
  return (
    <svg
      className="sky-stars"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sky-milky" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#9DB6F0" stopOpacity="0.2" />
          <stop offset="1" stopColor="#9DB6F0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="900" cy="210" rx="560" ry="120" fill="url(#sky-milky)" transform="rotate(-18 900 210)" />
      {STARS.map((star) => (
        <circle
          key={star.id}
          className={star.twinkle ? "sky-star sky-star--twinkle" : "sky-star"}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill={star.warm ? "#FFD9A0" : "#DCE7FF"}
          opacity={star.o}
          style={star.twinkle ? { animationDelay: `${star.delay}s`, animationDuration: `${star.dur}s` } : undefined}
        />
      ))}
    </svg>
  );
}

/* ================================================================== */
/*  01 — Home: the Gateway                                             */
/* ================================================================== */

export function GatewayArt() {
  const windowList = [-0.16, -0.24, -0.32, -0.4, -0.48, -0.56, -0.64];
  return (
    <g>
      <ellipse cx="40" cy="-210" rx="390" ry="300" fill="url(#sw-warm-glow)" opacity="0.9" />
      <ellipse cx="30" cy="-150" rx="250" ry="220" fill="url(#sw-teal-glow)" opacity="0.55" />

      {/* neighbours far to the left, so the opening wide shot never runs out of city */}
      <Building x={-1620} w={150} h={260} seed={161} tone="deep" lit={0.18} side={14} roof="tank" />
      <Building x={-1430} w={122} h={340} seed={162} tone="deep" lit={0.2} side={12} roof="antenna" />
      <Building x={-1260} w={140} h={236} seed={163} tone="mid" lit={0.22} side={12} />
      <Building x={-1070} w={110} h={300} seed={164} tone="deep" lit={0.22} side={10} roof="antenna" />
      <Building x={-920} w={82} h={206} seed={165} tone="teal" lit={0.28} side={8} />
      <Minaret x={-1120} h={236} scale={0.8} />

      {/* the city around the gate */}
      <Building x={-800} w={134} h={344} seed={101} tone="deep" lit={0.28} side={14} roof="antenna" />
      <Building x={-636} w={98} h={232} seed={102} tone="mid" lit={0.36} side={10} roof="tank" />
      <Building x={-520} w={82} h={172} seed={106} tone="teal" lit={0.4} side={8} roof="dish" />
      <Building x={-410} w={62} h={128} seed={107} tone="mid" lit={0.44} side={7} />
      <Minaret x={-300} h={252} scale={0.8} />
      <CairoTower x={318} h={424} />
      <Building x={404} w={126} h={326} seed={103} tone="deep" lit={0.36} side={14} roof="antenna" />
      <Building x={548} w={102} h={250} seed={104} tone="mid" lit={0.3} side={10} roof="dish" />
      <Building x={666} w={92} h={190} seed={108} tone="teal" lit={0.34} side={8} />
      <Building x={196} w={62} h={134} seed={109} tone="warm" lit={0.42} />

      {/* plaza */}
      <path d="M -830 5 Q -300 -8 20 2 T 770 4 L 770 30 L -830 30 Z" fill="#081221" opacity="0.9" />
      <ellipse cx="40" cy="8" rx="300" ry="24" fill="url(#sw-warm-glow)" opacity="0.55" />

      {/* gate */}
      <g transform="translate(40 0)">
        <ellipse cx="0" cy="-250" rx="190" ry="220" fill="url(#sw-warm-glow)" opacity="0.5" />
        <path
          d="M -136 0 L -136 -344 Q -136 -432 0 -498 Q 136 -432 136 -344 L 136 0 Z"
          fill="url(#sw-facade-light)"
          stroke={GOLD}
          strokeOpacity="0.42"
          strokeWidth="1.6"
        />
        <path
          d="M -136 0 L -136 -344 Q -136 -432 0 -498 Q 136 -432 136 -344 L 136 0 Z"
          fill="url(#sw-facade-shade)"
          opacity="0.5"
        />
        <path
          d="M -82 0 L -82 -342 Q -82 -400 0 -454 Q 82 -400 82 -342 L 82 0"
          fill="none"
          stroke={GOLD}
          strokeOpacity="0.3"
          strokeWidth="2"
        />
        <path
          d="M -56 0 L -56 -330 Q -56 -378 0 -420 Q 56 -378 56 -330 L 56 0"
          fill="none"
          stroke={GOLD}
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <circle cx="0" cy="-472" r="14" fill="#0B172B" stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.4" />
        <path d="M 0 -484 L 3.6 -475 L 13 -475 L 5.6 -469 L 8.4 -459 L 0 -465 L -8.4 -459 L -5.6 -469 L -13 -475 L -3.6 -475 Z" fill={GOLD} opacity="0.75" />

        {[-1, 1].map((side) =>
          [-118, -88].map((px) =>
            windowList.map((yl) => (
              <rect
                key={`${side}-${px}-${yl}`}
                x={side * px - 3.4}
                y={yl * 520}
                width="6.8"
                height="14"
                rx="1.6"
                fill="#FFC46B"
                opacity={0.78}
              />
            )),
          ),
        )}

        {/* door of light */}
        <path
          d="M -68 0 L -68 -338 Q -68 -394 0 -442 Q 68 -394 68 -338 L 68 0 Z"
          fill="url(#sw-portal)"
        />
        <path
          d="M -68 0 L -68 -338 Q -68 -394 0 -442 Q 68 -394 68 -338"
          fill="none"
          stroke={GOLD}
          strokeOpacity="0.72"
          strokeWidth="2.2"
        />
        <ellipse cx="0" cy="-34" rx="64" ry="34" fill="#FFB25C" opacity="0.25" />

        {[-34, 0, 34].map((lx) => (
          <g key={lx}>
            <line x1={lx} y1="-446" x2={lx} y2={lx === 0 ? -412 : -430} stroke="#3D2C2C" strokeWidth="1" />
            <rect x={lx - 5} y={lx === 0 ? -412 : -430} width="10" height="15" rx="3" fill="#1B2238" stroke={GOLD} strokeOpacity="0.45" strokeWidth="0.8" />
            <circle cx={lx} cy={lx === 0 ? -404 : -422} r="3" fill="#FFD58A" />
            <circle cx={lx} cy={lx === 0 ? -404 : -422} r="20" fill="url(#sw-lamp-glow)" opacity="0.55" />
          </g>
        ))}

        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={-74 - i * 14}
            y={-8 - i * 8}
            width={148 + i * 28}
            height={i === 0 ? 8 : 8}
            fill={i % 2 === 0 ? "#1C2D4C" : "#16243E"}
            stroke="#2A4066"
            strokeWidth="0.8"
          />
        ))}
        <line x1="-102" y1="-24" x2="102" y2="-24" stroke={GOLD} strokeOpacity="0.25" strokeWidth="1" />

        <Figure x={-18} y={-23} scale={0.62} tone="#050A13" />
        <Figure x={24} y={-23} scale={0.68} tone="#050A13" />

        {/* inscription */}
        <text x="0" y="-544" textAnchor="middle" className="w-mono" fontSize="14" letterSpacing="3.6" fill={CREAM} opacity="0.92">
          HELLO, WORLD
        </text>
        <line x1="-150" y1="-552" x2="-86" y2="-552" stroke={GOLD} strokeOpacity="0.45" strokeWidth="1" />
        <line x1="86" y1="-552" x2="150" y2="-552" stroke={GOLD} strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="-158" cy="-552" r="1.7" fill={GOLD} />
        <circle cx="158" cy="-552" r="1.7" fill={GOLD} />
      </g>

      <Lamp x={-236} h={112} />
      <Lamp x={248} h={112} />
      <Palm x={-372} scale={0.95} />
      <Palm x={278} scale={0.88} flip />
      <Palm x={-566} scale={0.72} flip />
      <Figure x={216} y={0} scale={0.9} />
      <Figure x={-244} y={0} scale={0.82} />
      <Sparkle x={-130} y={-586} r={5} opacity={0.5} />
      <Sparkle x={196} y={-616} r={3.6} opacity={0.42} />
      <Sparkle x={470} y={-372} r={6} color={TEAL} opacity={0.4} />
    </g>
  );
}

/* ================================================================== */
/*  02 — About: the studio                                             */
/* ================================================================== */

const ROOM = {
  podiumX1: -356,
  podiumX2: 216,
  podiumTop: -92,
  slabX1: -364,
  slabX2: 220,
  roomTop: -410,
  wallX1: -340,
  wallX2: 200,
  floorY: -112,
  deskY: -166,
} as const;

const STUDIO_WINDOW = "M 42 -206 L 42 -332 Q 42 -366 102 -384 Q 162 -366 162 -332 L 162 -206 Z";

export function StudioArt() {
  return (
    <g>
      <ellipse cx="-60" cy="-196" rx="390" ry="280" fill="url(#sw-warm-glow)" opacity="0.92" />
      <ellipse cx="160" cy="-140" rx="240" ry="170" fill="url(#sw-teal-glow)" opacity="0.42" />

      {/* backdrop city */}
      <Building x={-820} w={140} h={340} seed={201} tone="deep" lit={0.24} side={14} roof="antenna" />
      <Building x={-670} w={112} h={246} seed={202} tone="mid" lit={0.32} side={10} roof="tank" />
      <Minaret x={-584} h={252} scale={0.82} />
      <Building x={258} w={102} h={258} seed={203} tone="deep" lit={0.3} side={10} roof="antenna" />
      <Building x={360} w={124} h={196} seed={204} tone="mid" lit={0.34} side={10} roof="dish" />
      <Building x={486} w={104} h={292} seed={205} tone="deep" lit={0.26} side={12} />
      <Building x={590} w={120} h={200} seed={206} tone="teal" lit={0.3} />
      <Palm x={-436} scale={0.9} />
      <Palm x={318} scale={0.82} flip />
      <Lamp x={-336} h={106} />
      <Lamp x={262} h={106} />
      <Figure x={-392} scale={0.9} />
      <Figure x={150} scale={0.95} />
      <ellipse cx="-40" cy="10" rx="380" ry="20" fill="#0A1527" opacity="0.9" />

      {/* podium / street level */}
      <g>
        <polygon points="216,-92 234,-82 234,2 216,0" fill="#070D1A" />
        <rect x={-356} y={-92} width="572" height="92" fill="url(#sw-facade-light)" />
        <rect x={-356} y={-92} width="572" height="92" fill="url(#sw-facade-shade)" opacity="0.55" />
        <line x1={-356} y1={-90} x2={216} y2={-90} stroke={GOLD} strokeOpacity="0.3" strokeWidth="1.2" />
        <rect x={-356} y={-92} width="572" height="6" fill="#2B4268" opacity="0.5" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line key={i} x1={-340 + i * 64} y1={-6} x2={-340 + i * 64} y2={-2} stroke="#2B4064" strokeWidth="1" opacity="0.5" />
        ))}

        {/* shopfront sign */}
        <rect x={-100} y={-85} width="194" height="20" rx="3" fill="#06101C" stroke={GOLD} strokeOpacity="0.45" strokeWidth="1" />
        <text x={-3} y={-71} textAnchor="middle" className="w-mono" fontSize="8.4" letterSpacing="2.4" fill={CREAM} opacity="0.92">
          STUDIO 03 / A. KAREM
        </text>

        {/* door + windows */}
        <rect x={-88} y={-62} width="50" height="62" rx="2" fill="#07121F" stroke="#2B4263" strokeWidth="1.4" />
        <line x1={-63} y1={-62} x2={-63} y2="0" stroke="#1B2C47" strokeWidth="1.2" />
        <circle cx={-58} cy={-30} r="1.8" fill={GOLD} />
        <rect x={-84} y={-44} width="17" height="26" rx="1.5" fill="#FFC46B" opacity="0.62" />
        <rect x={-63} y={-44} width="21" height="26" rx="1.5" fill="#FFC46B" opacity="0.46" />

        {[
          { x: -246, w: 62 },
          { x: -172, w: 58 },
          { x: -22, w: 96 },
        ].map((win) => (
          <g key={win.x}>
            <rect x={win.x} y={-62} width={win.w} height="40" rx="2" fill="#F4B25E" opacity="0.13" stroke="#2B4263" strokeWidth="1.4" />
            <rect x={win.x + 3} y={-59} width={win.w - 6} height="34" rx="1" fill="url(#sw-warm-glow)" opacity="0.42" />
            <line x1={win.x + win.w / 2} y1={-62} x2={win.x + win.w / 2} y2={-22} stroke="#2B4263" strokeWidth="1.1" />
            <line x1={win.x} y1={-42} x2={win.x + win.w} y2={-42} stroke="#2B4263" strokeWidth="1.1" />
          </g>
        ))}
        <text x={28} y={-36} textAnchor="middle" className="w-mono" fontSize="8" letterSpacing="2" fill={GOLD} opacity="0.85">
          OPEN
        </text>
        <circle cx={28} cy={-33} r="24" fill="url(#sw-lamp-glow)" opacity="0.35" />
      </g>

      {/* cutaway room */}
      <g>
        <ellipse cx="-70" cy="-250" rx="260" ry="190" fill="url(#sw-warm-glow)" opacity="0.45" />
        <rect x={ROOM.wallX1} y={ROOM.roomTop} width={ROOM.wallX2 - ROOM.wallX1} height={ROOM.roomTop * -1 + ROOM.floorY} fill="url(#sw-room-wall)" />
        {[-278, -214, -40, 26, 176].map((px) => (
          <line key={px} x1={px} y1={ROOM.roomTop + 8} x2={px} y2={ROOM.floorY} stroke={TEAL} strokeOpacity="0.06" strokeWidth="1" />
        ))}
        <rect x={ROOM.wallX1} y={-176} width={ROOM.wallX2 - ROOM.wallX1} height="64" fill="#0B1728" opacity="0.72" />
        <line x1={ROOM.wallX1} y1={-176} x2={ROOM.wallX2} y2={-176} stroke={GOLD} strokeOpacity="0.18" strokeWidth="1" />

        {/* ceiling beam + posts */}
        <rect x={-356} y={-422} width="584" height="12" fill="#1C2D4A" />
        <line x1={-354} y1={-420} x2="216" y2={-420} stroke={GOLD} strokeOpacity="0.28" strokeWidth="1" />
        <rect x={-356} y={-410} width="16" height="306" fill="#14233C" />
        <rect x={200} y={-410} width="12" height="306" fill="#14233C" />
        <line x1={-340} y1={-410} x2={-340} y2={-112} stroke={CREAM} strokeOpacity="0.07" strokeWidth="1" />

        {/* pendant bulbs */}
        {[
          { x: -272, y: -350 },
          { x: -208, y: -336 },
          { x: -86, y: -348 },
        ].map((lamp) => (
          <g key={lamp.x}>
            <line x1={lamp.x} y1={-410} x2={lamp.x} y2={lamp.y} stroke="#33476A" strokeWidth="1" />
            <path d={`M ${lamp.x - 9} ${lamp.y + 4} L ${lamp.x - 5} ${lamp.y - 4} L ${lamp.x + 5} ${lamp.y - 4} L ${lamp.x + 9} ${lamp.y + 4} Z`} fill="#233655" stroke={GOLD} strokeOpacity="0.35" strokeWidth="0.8" />
            <circle cx={lamp.x} cy={lamp.y + 7} r="3.2" fill="#FFE0A6" />
            <circle cx={lamp.x} cy={lamp.y + 7} r="30" fill="url(#sw-lamp-glow)" opacity="0.55" />
          </g>
        ))}

        {/* framed city map + shelf */}
        <g>
          <rect x={-330} y={-376} width="92" height="72" fill="#E7D8BF" stroke="#C98B4D" strokeWidth="2" />
          <rect x={-335} y={-381} width="102" height="82" fill="none" stroke="#3D2E2B" strokeWidth="2.4" />
          {[-310, -290, -270, -250].map((px) => (
            <line key={px} x1={px} y1={-374} x2={px} y2={-306} stroke="#5D6A67" strokeOpacity="0.35" strokeWidth="0.6" />
          ))}
          {[-360, -340, -320].map((py) => (
            <line key={py} x1={-328} y1={py} x2={-240} y2={py} stroke="#5D6A67" strokeOpacity="0.35" strokeWidth="0.6" />
          ))}
          <path d="M -320 -368 L -298 -372 L -282 -352 L -296 -334 L -318 -338 Z" fill="#7CA9A1" opacity="0.9" />
          <path d="M -280 -360 L -258 -356 L -248 -334 L -266 -318 L -282 -332 Z" fill="#D7A45A" opacity="0.9" />
          <path d="M -266 -334 L -250 -330 L -252 -318 L -268 -322 Z" fill="#7CA9A1" opacity="0.7" />
          <circle cx={-272} cy={-338} r="2" fill={GOLD} />
          {[-314, -298, -284].map((cx) => (
            <circle key={cx} cx={cx} cy={-293} r="1.6" fill={GOLD} />
          ))}
          <text x={-284} y={-310} textAnchor="middle" className="w-mono" fontSize="5" letterSpacing="0.8" fill="#263343">
            CAIRO / NILE
          </text>
        </g>
        <g>
          <rect x={-334} y={-282} width="104" height="5" rx="1.2" fill="#223453" />
          <path d="M -322 -277 L -318 -288 L -314 -277 Z" fill="#1B2C48" />
          <path d="M -236 -277 L -240 -288 L -244 -277 Z" fill="#1B2C48" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={-330 + i * 12.4}
              y={-282 - (15 + ((i * 7) % 9))}
              width={8}
              height={15 + ((i * 7) % 9)}
              rx="1"
              fill={["#7A4B3A", "#2F5970", "#C68B4E", "#405E86", "#8A5A66", "#D7B173", "#2F5970", "#7A4B3A"][i]}
              opacity="0.92"
            />
          ))}
        </g>

        {/* the window and the city beyond it */}
        <g>
          <path d={STUDIO_WINDOW} fill="url(#sw-sky-window)" />
          <g clipPath="url(#sw-studio-window)">
            <circle cx="136" cy="-352" r="10" fill="#FFE9C3" opacity="0.9" />
            <path d="M 42 -238 L 42 -248 L 52 -248 L 52 -236 L 60 -236 Q 60 -262 78 -270 Q 96 -262 96 -236 L 104 -236 L 104 -252 L 112 -252 L 112 -236 L 118 -236 L 118 -216 L 136 -216 L 136 -240 L 146 -240 L 146 -226 L 156 -226 L 156 -242 L 162 -242 L 162 -206 L 42 -206 Z" fill="#211F3C" opacity="0.9" />
            <line x1="47" y1="-248" x2="47" y2="-304" stroke="#211F3C" strokeWidth="2.6" />
            <rect x="43.6" y="-294" width="7" height="2.6" fill="#2D2B4D" />
            <path d="M 47 -306 a 4 4 0 1 1 3 -1.6" fill="none" stroke={GOLD} strokeOpacity="0.7" strokeWidth="1" />
            <line x1="103" y1="-250" x2="103" y2="-300" stroke="#211F3C" strokeWidth="2.4" />
            <path d="M 103 -307 L 103 -250" stroke="#211F3C" strokeWidth="0.6" />
            <g transform="translate(132 -206) scale(0.38)">
              <CairoTower x={0} h={300} />
            </g>
            <g fill="#FFD58A" opacity="0.65">
              <rect x="64" y="-224" width="2.4" height="3.6" />
              <rect x="70" y="-224" width="2.4" height="3.6" />
              <rect x="144" y="-250" width="2.2" height="3.4" />
            </g>
          </g>
          <path d={STUDIO_WINDOW} fill="none" stroke="#C98B4D" strokeWidth="3.4" />
          <line x1="82" y1="-384" x2="82" y2="-206" stroke="#1E2A44" strokeWidth="2.2" />
          <line x1="122" y1="-384" x2="122" y2="-206" stroke="#1E2A44" strokeWidth="2.2" />
          <line x1="42" y1="-296" x2="162" y2="-296" stroke="#1E2A44" strokeWidth="2.2" />
          <rect x="30" y={-204} width="148" height="8" rx="2" fill="#233654" />
          <line x1="30" y1={-203} x2="178" y2={-203} stroke={GOLD} strokeOpacity="0.35" strokeWidth="1" />
          {/* cat on the sill */}
          <g transform="translate(150 -204)" fill="#050A12">
            <ellipse cx="0" cy="-1" rx="6.5" ry="6.5" />
            <circle cx="9" cy="-9" r="4.2" />
            <path d="M 6 -12 L 7 -18 L 10.4 -13 Z" />
            <path d="M 11 -13 L 14 -17.4 L 14.8 -11.6 Z" />
            <path d="M -6 -2 Q -16 -8 -14 -16" fill="none" stroke="#050A12" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>

        {/* floor, rug, furniture */}
        <rect x={ROOM.wallX1} y={-112} width={540} height="8" fill="#080E18" />
        <ellipse cx="-158" cy="-112" rx="152" ry="8" fill="#6B3038" opacity="0.68" />
        <ellipse cx="-158" cy="-112" rx="112" ry="5" fill="none" stroke={GOLD} strokeOpacity="0.22" strokeWidth="1" />

        <rect x={ROOM.slabX1} y={-104} width={584} height="12" fill="#1D2E4B" />
        <line x1={ROOM.slabX1} y1={-103} x2={ROOM.slabX2} y2={-103} stroke={GOLD} strokeOpacity="0.4" strokeWidth="1.1" />

        {/* desk */}
        <g>
          <rect x={-298} y={-164} width={6} height={52} fill="#2A2934" />
          <rect x={-24} y={-164} width={6} height={52} fill="#2A2934" />
          <rect x={-304} y={ROOM.deskY} width="290" height="8" rx="2" fill="#3D2B2D" />
          <rect x={-300} y={-160} width="282" height="5" fill="#2A1E23" />
          <line x1={-302} y1={ROOM.deskY + 1} x2={-16} y2={ROOM.deskY + 1} stroke={GOLD} strokeOpacity="0.38" strokeWidth="1" />
          <rect x={-68} y={-158} width="50" height="30" rx="2" fill="#2B2027" stroke="#4C3A36" strokeWidth="0.9" />
          <circle cx={-43} cy={-145} r="1.8" fill={GOLD} />
        </g>

        {/* ultra-wide monitor */}
        <ellipse cx="-190" cy="-270" rx="160" ry="96" fill="url(#sw-teal-glow)" opacity="0.5" />
        <rect x={-194} y={-172} width="46" height="4" rx="2" fill="#1A2A45" />
        <rect x={-176} y={-222} width="10" height="52" fill="#152540" />
        <rect x={-300} y={-314} width="224" height="94" rx="7" fill="#060F18" stroke="#2E4466" strokeWidth="1.6" />
        <rect x={-292} y={-306} width="208" height="78" rx="3" fill="#07141E" />
        <rect x={-292} y={-306} width="208" height="12" fill="#0C2230" />
        {[-283, -277.5, -272].map((dot, i) => (
          <circle key={dot} cx={dot} cy={-300} r="1.5" fill={[CORAL, GOLD, TEAL][i]} opacity="0.85" />
        ))}
        <rect x={-262} y={-303.5} width="42" height="3" rx="1.5" fill="#8FCDD4" opacity="0.4" />
        <rect x={-76} y={-303.5} width="20" height="3" rx="1.5" fill="#FFC46B" opacity="0.3" />

        {Array.from({ length: 11 }).map((_, row) => {
          const y = -288 + row * 5.9;
          const indent = [0, 9, 18, 18, 9, 0, 9, 21, 12, 9, 0][row];
          const widths = [34, 24, 30, 18, 26, 40, 22, 28, 16, 32, 20];
          return (
            <g key={row} transform={`translate(${-284 + indent} ${y})`} opacity="0.9">
              <rect x="0" y="0" width={widths[row]} height="2.5" rx="1.2" fill="none" />
              <rect x="0" y="0" width={widths[row] * 0.62} height="2.5" rx="1.2" fill={[TEAL, TEAL, GOLD, CREAM, "#5B8FB9"][row % 5]} opacity="0.82" />
              <rect x={widths[row] * 0.68 + 2} y="0" width={widths[row] * 0.32} height="2.5" rx="1.2" fill={[GOLD, TEAL, CORAL][row % 3]} opacity="0.6" />
            </g>
          );
        })}
        <rect x={-76} y={-318} width="22" height="15" rx="1.5" fill="#F4D27D" transform="rotate(6 -65 -310)" />
        <path d="M -71 -311 L -60 -310" stroke="#6B5426" strokeWidth="1" transform="rotate(6 -65 -310)" />

        {/* keyboard, mouse, mug, lamp */}
        <rect x={-240} y={-172} width="112" height="5" rx="2" fill="#223350" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={-232 + i * 18} y1={-171} x2={-232 + i * 18} y2={-168.5} stroke="#3B5072" strokeWidth="0.8" />
        ))}
        <ellipse cx="-108" cy={-171} rx="6" ry="3.4" fill="#223350" />

        <g>
          <rect x={-68} y={-188} width="13" height="22" rx="2.5" fill="#D9C4A8" />
          <path d="M -55 -183 a 5.5 5.5 0 1 1 0 10" fill="none" stroke="#D9C4A8" strokeWidth="2.2" />
          <ellipse cx="-61.5" cy={-188} rx="6.5" ry="1.8" fill="#6F4B34" />
          <path d="M -65 -195 Q -69 -201 -64 -207" fill="none" stroke={CREAM} strokeOpacity="0.25" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M -59 -196 Q -63 -203 -58 -209" fill="none" stroke={CREAM} strokeOpacity="0.18" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        <g>
          <ellipse cx="-38" cy={ROOM.deskY - 1} rx="12" ry="4" fill="#1A2A45" />
          <path d="M -38 -166 L -38 -232 Q -38 -244 -52 -250 L -74 -256" fill="none" stroke="#2D405F" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M -98 -256 L -66 -260 L -56 -242 L -86 -236 Z" fill="#1E304C" stroke={GOLD} strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="-76" cy={-244} r="4.2" fill="#FFE0A6" />
          <circle cx="-76" cy={-244} r="38" fill="url(#sw-lamp-glow)" opacity="0.7" />
        </g>

        {/* plant */}
        <g>
          <path d="M 170 -142 C 154 -164 150 -190 156 -214" fill="none" stroke="#2B6B5D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 172 -142 C 172 -170 180 -194 192 -208" fill="none" stroke="#2B6B5D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 168 -142 C 160 -158 144 -168 132 -172" fill="none" stroke="#1F4A42" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 176 -142 C 186 -160 198 -170 206 -174" fill="none" stroke="#1F4A42" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 174 -142 C 168 -166 172 -190 180 -202" fill="none" stroke="#3A8C78" strokeWidth="1.8" strokeLinecap="round" />
          {[
            [156, -214, -8],
            [192, -208, 14],
            [132, -172, -40],
            [206, -174, 36],
            [180, -202, 8],
            [160, -184, -26],
          ].map(([lx, ly, rot], i) => (
            <path
              key={i}
              d="M 0 0 C -8 -8 -8 -20 0 -28 C 8 -20 8 -8 0 0 Z"
              fill={i % 2 === 0 ? "#2F6E60" : "#214E45"}
              transform={`translate(${lx} ${ly}) rotate(${rot})`}
              opacity="0.95"
            />
          ))}
          <path d="M 172 -112 L 176 -140 L 196 -140 L 200 -112 Z" fill="#7A4B3A" />
          <rect x="174" y="-142" width="24" height="4" rx="1.5" fill="#9A634C" />
        </g>
      </g>

      <Figure x={-424} y={0} scale={0.86} />
      <Figure x={126} y={0} scale={0.96} />
      <Sparkle x={-120} y={-470} r={5} opacity={0.5} />
      <Sparkle x={250} y={-440} r={3.6} opacity={0.4} />
    </g>
  );
}

/* ================================================================== */
/*  03 — Toolbox: the tools district                                   */
/* ================================================================== */

type GlyphKind = "html" | "css" | "js" | "react" | "ts" | "tailwind";

function TechGlyph({ kind, x, y, size = 36, accent }: { kind: GlyphKind; x: number; y: number; size?: number; accent: string }) {
  const s = size / 34;
  let body: ReactNode = null;
  if (kind === "html" || kind === "css") {
    body = (
      <>
        <path d="M -14 -16 L 14 -16 L 12 12 L 0 17 L -12 12 Z" fill={kind === "html" ? "#FF7A59" : "#5FA8F5"} opacity="0.92" />
        <path d="M -11 -13 L 11 -13 L 9.4 10 L 0 13.6 L -9.4 10 Z" fill="#07121F" opacity="0.26" />
        {kind === "html" ? (
          <path d="M -6 -6 L -11 -1 L -6 4 M 6 -6 L 11 -1 L 6 4" fill="none" stroke="#06101B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M -7 -6 Q 0 -12 6 -6 T 7 3" fill="none" stroke="#06101B" strokeWidth="2.2" strokeLinecap="round" />
        )}
      </>
    );
  } else if (kind === "js") {
    body = (
      <>
        <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#F7DF1E" />
        <text x="0" y="5" textAnchor="middle" className="w-mono" fontSize="14" fontWeight="800" fill="#1A1608">
          JS
        </text>
      </>
    );
  } else if (kind === "react") {
    body = (
      <>
        {[0, 60, 120].map((rot) => (
          <ellipse key={rot} cx="0" cy="0" rx="17" ry="6.6" fill="none" stroke={accent} strokeWidth="2" transform={`rotate(${rot})`} />
        ))}
        <circle cx="0" cy="0" r="3.4" fill={accent} />
      </>
    );
  } else if (kind === "ts") {
    body = (
      <>
        <rect x="-15" y="-15" width="30" height="30" rx="4" fill="#4F8FE8" />
        <text x="0" y="5" textAnchor="middle" className="w-mono" fontSize="13" fontWeight="800" fill="#F3F8FF">
          TS
        </text>
      </>
    );
  } else {
    body = (
      <>
        <path d="M -17 3 Q -10 -10 0 -4 Q 8 1 17 -8" fill="none" stroke={accent} strokeWidth="4.2" strokeLinecap="round" />
        <path d="M -17 14 Q -10 1 0 7 Q 8 12 17 3" fill="none" stroke={accent} strokeWidth="4.2" strokeLinecap="round" opacity="0.55" />
      </>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      {body}
    </g>
  );
}

const TOOL_TOWERS = [
  { kind: "html", label: "HTML", x: -250, w: 54, h: 188, accent: CORAL, seed: 301, tone: "mid" },
  { kind: "css", label: "CSS", x: -158, w: 62, h: 236, accent: "#5FA8F5", seed: 302, tone: "teal" },
  { kind: "js", label: "JS", x: -58, w: 58, h: 300, accent: "#F7DF1E", seed: 303, tone: "deep" },
  { kind: "react", label: "REACT", x: 44, w: 76, h: 338, accent: TEAL, seed: 304, tone: "light" },
  { kind: "ts", label: "TS", x: 168, w: 56, h: 284, accent: "#4F8FE8", seed: 305, tone: "mid" },
  { kind: "tailwind", label: "TAILWIND", x: 268, w: 64, h: 222, accent: TEAL, seed: 306, tone: "teal" },
] as const;

export function ToolboxArt() {
  return (
    <g>
      <ellipse cx="40" cy="-220" rx="420" ry="300" fill="url(#sw-teal-glow)" opacity="0.62" />
      <ellipse cx="60" cy="-180" rx="300" ry="230" fill="url(#sw-warm-glow)" opacity="0.45" />

      <Building x={-850} w={140} h={330} seed={311} tone="deep" lit={0.22} side={14} roof="antenna" />
      <Building x={-690} w={112} h={270} seed={312} tone="mid" lit={0.3} side={10} roof="tank" />
      <Building x={-460} w={96} h={226} seed={313} tone="teal" lit={0.3} side={10} />
      <Building x={380} w={104} h={336} seed={314} tone="deep" lit={0.32} side={12} roof="antenna" />
      <Building x={500} w={128} h={248} seed={315} tone="mid" lit={0.3} side={12} roof="dish" />
      <Building x={640} w={96} h={300} seed={316} tone="deep" lit={0.24} side={10} />
      <Minaret x={-534} h={254} scale={0.82} />
      <Minaret x={704} h={236} scale={0.78} />
      <ellipse cx="40" cy="10" rx="430" ry="22" fill="#081221" opacity="0.9" />
      <ellipse cx="40" cy="-40" rx="360" ry="120" fill="url(#sw-teal-glow)" opacity="0.35" />

      {/* constellations between the tools */}
      <circle cx="82" cy="-248" r="266" fill="none" stroke={TEAL} strokeOpacity="0.1" strokeWidth="1" strokeDasharray="1 10" />
      <circle cx="82" cy="-248" r="204" fill="none" stroke={GOLD} strokeOpacity="0.13" strokeWidth="1" strokeDasharray="2 14" />
      {(
        [
          ["html", "M 82 -382 Q -60 -470 -223 -232"],
          ["css", "M 82 -382 Q 40 -478 -127 -280"],
          ["js", "M 82 -382 Q 0 -520 -29 -344"],
          ["ts", "M 82 -382 Q 140 -470 196 -328"],
          ["tailwind", "M 82 -382 Q 220 -400 300 -266"],
        ] as const
      ).map(([kind, d]) => (
        <path key={kind} d={d} fill="none" stroke={TEAL} strokeOpacity="0.26" strokeWidth="1.1" strokeDasharray="2 7" />
      ))}

      {TOOL_TOWERS.map((tower) => {
        const cx = tower.x + tower.w / 2;
        const labelSize = Math.min(11, ((tower.w - 12) / tower.label.length) * 1.5);
        return (
          <g key={tower.label}>
            <Building
              x={tower.x}
              w={tower.w}
              h={tower.h}
              seed={tower.seed}
              tone={tower.tone}
              lit={0.32}
              cols={3}
              side={tower.kind === "react" ? 12 : 8}
              roof="none"
            >
              <rect x={tower.x + 3} y={-tower.h + 3} width={tower.w - 6} height={22} rx="2" fill="#06101B" stroke={tower.accent} strokeOpacity="0.6" strokeWidth="0.8" />
              <text x={cx} y={-tower.h + 18} textAnchor="middle" className="w-mono" fontSize={labelSize} fontWeight="700" letterSpacing={tower.label.length > 4 ? 0.3 : 0.8} fill={CREAM}>
                {tower.label}
              </text>
            </Building>
            <line x1={cx} y1={-tower.h} x2={cx} y2={-tower.h - 14} stroke={tower.accent} strokeOpacity="0.5" strokeWidth="1.4" />
            <circle cx={cx} cy={-tower.h - 44} r="36" fill={tower.accent} opacity="0.12" />
            <TechGlyph kind={tower.kind} x={cx} y={-tower.h - 44} size={tower.kind === "tailwind" ? 38 : 36} accent={tower.accent} />
            <ellipse cx={cx} cy="2" rx={tower.w * 0.74} ry="7" fill={tower.accent} opacity="0.2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={tower.x + 5 + i * 2} y={8 + i * 10} width={tower.w - 10 - i * 4} height="1.4" rx="0.7" fill={tower.accent} opacity={0.25 - i * 0.042} />
            ))}
          </g>
        );
      })}

      {/* badge orbit around React */}
      <g transform="translate(82 -382)">
        <ellipse rx="84" ry="28" fill="none" stroke={TEAL} strokeOpacity="0.16" strokeWidth="1" transform="rotate(-22)" />
        <ellipse rx="84" ry="28" fill="none" stroke={TEAL} strokeOpacity="0.1" strokeWidth="1" transform="rotate(34)" />
        <circle cx="60" cy="-27" r="2.2" fill={GOLD} />
        <circle cx="-74" cy="20" r="1.8" fill={TEAL} />
      </g>

      <Lamp x={-318} h={112} />
      <Lamp x={386} h={118} />
      <Palm x={-390} scale={0.86} />
      <Palm x={432} scale={0.8} flip />
      <Figure x={-172} y={0} scale={0.86} />
      <Figure x={240} y={0} scale={0.92} />
      <Figure x={350} y={0} scale={0.8} />
      <Sparkle x={-60} y={-474} r={4.6} color={CREAM} opacity={0.55} />
      <Sparkle x={236} y={-452} r={5.4} color={GOLD} opacity={0.55} />
      <Sparkle x={-330} y={-330} r={3.6} color={TEAL} opacity={0.5} />
    </g>
  );
}

/* ================================================================== */
/*  04 — Journey: the milestone viaduct                                */
/* ================================================================== */

const ROAD_POINTS = [
  [-600, -66],
  [-430, -82],
  [-320, -140],
  [-180, -132],
  [-60, -152],
  [70, -180],
  [190, -172],
  [300, -200],
  [420, -250],
] as const;

const ROAD_PATH = smoothPath(ROAD_POINTS);
const AMBIENT_OK = typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function JourneyTotem({
  x,
  top,
  year,
  caption,
  accent,
  icon,
}: {
  x: number;
  top: number;
  year: string;
  caption: string;
  accent: string;
  icon: "cap" | "code" | "arrow";
}) {
  return (
    <g>
      <circle cx={x} cy={top + 31} r="64" fill={accent} opacity="0.08" />
      <line x1={x} y1={top + 62} x2={x} y2="-6" stroke="#1C2F4E" strokeWidth="5" strokeLinecap="round" />
      <line x1={x - 1.6} y1={top + 62} x2={x - 1.6} y2="-6" stroke="#3E5B86" strokeWidth="1.1" opacity="0.7" />
      <rect x={x - 18} y="-12" width="36" height="12" rx="2.5" fill="#0C1930" stroke="#2B4368" strokeWidth="1" />
      <line x1={x - 26} y1="-12" x2={x + 26} y2="-12" stroke={GOLD} strokeOpacity="0.3" strokeWidth="1" />
      <line x1={x + 20} y1={top + 62} x2={x + 62} y2={top + 62} stroke={accent} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx={x + 64} cy={top + 62} r="2.4" fill={accent} />

      {/* sign head */}
      <rect x={x - 64} y={top} width="128" height="62" rx="9" fill="#06101B" stroke={accent} strokeOpacity="0.65" strokeWidth="1.3" />
      <rect x={x - 58} y={top + 5} width="116" height="52" rx="6" fill="none" stroke={CREAM} strokeOpacity="0.08" strokeWidth="1" />
      <text x={x - 52} y={top + 16} className="w-mono" fontSize="5.7" letterSpacing="1.8" fill={MUTE} opacity="0.8">
        {icon === "cap" ? "EDUCATION" : icon === "code" ? "CRAFT" : "TODAY"}
      </text>
      <text x={x} y={top + 42} textAnchor="middle" className="w-mono" fontSize={year.length > 3 ? 25 : 27} fontWeight="700" letterSpacing="1.4" fill={CREAM}>
        {year}
      </text>
      <text x={x} y={top + 54} textAnchor="middle" className="w-mono" fontSize="6.2" letterSpacing="1.2" fill={accent} opacity="0.95">
        {caption}
      </text>

      {icon === "cap" && (
        <g transform={`translate(${x + 44} ${top + 15})`} fill={accent} opacity="0.85">
          <path d="M -7 0 L 0 -4 L 7 0 L 0 4 Z" />
          <path d="M -4.2 2 L -4.2 5 Q 0 8 4.2 5 L 4.2 2 L 0 4.4 Z" opacity="0.7" />
          <line x1="7" y1="0" x2="7" y2="6" stroke={accent} strokeWidth="1" />
        </g>
      )}
      {icon === "code" && (
        <text x={x + 44} y={top + 19} textAnchor="middle" className="w-mono" fontSize="9" fontWeight="700" fill={accent} opacity="0.9">
          {"</>"}
        </text>
      )}
      {icon === "arrow" && (
        <g transform={`translate(${x + 44} ${top + 15})`} fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
          <path d="M -6 4 L 5 -5 M -1 -6 L 6 -6 L 6 1" />
        </g>
      )}
    </g>
  );
}

export function JourneyArt() {
  return (
    <g>
      <ellipse cx="-60" cy="-190" rx="400" ry="280" fill="url(#sw-teal-glow)" opacity="0.5" />
      <ellipse cx="-10" cy="-180" rx="290" ry="220" fill="url(#sw-warm-glow)" opacity="0.42" />

      <Building x={-930} w={140} h={352} seed={401} tone="deep" lit={0.24} side={14} roof="antenna" />
      <Building x={-770} w={110} h={266} seed={402} tone="mid" lit={0.32} side={10} roof="tank" />
      <Minaret x={-652} h={264} scale={0.82} />
      <Building x={340} w={118} h={326} seed={403} tone="deep" lit={0.32} side={14} roof="antenna" />
      <Building x={474} w={126} h={242} seed={404} tone="mid" lit={0.3} side={12} roof="dish" />
      <Building x={612} w={112} h={292} seed={405} tone="deep" lit={0.25} side={10} />
      <Building x={-612} w={84} h={186} seed={406} tone="teal" lit={0.38} side={8} />
      <Building x={-280} w={74} h={112} seed={407} tone="warm" lit={0.4} side={7} />
      <Building x={64} w={66} h={122} seed={408} tone="teal" lit={0.42} side={6} />
      <Building x={214} w={70} h={96} seed={409} tone="mid" lit={0.38} side={6} />

      {/* viaduct piers */}
      {[0.05, 0.22, 0.39, 0.57, 0.74, 0.9].map((t) => {
        const [px, py] = pointOnCurve(ROAD_POINTS, t);
        return (
          <g key={t}>
            <path d={`M ${px - 8} 0 L ${px - 4} ${py + 10} L ${px + 4} ${py + 10} L ${px + 8} 0 Z`} fill="#0C1930" stroke="#263C60" strokeWidth="1" />
            <rect x={px - 13} y={py + 7} width="26" height="5" rx="2" fill="#1D2F4C" />
            <circle cx={px + 12} cy={py + 18} r="2.2" fill={GOLD} opacity="0.8" />
            <circle cx={px + 12} cy={py + 18} r="10" fill="url(#sw-lamp-glow)" opacity="0.5" />
          </g>
        );
      })}

      {/* the road itself */}
      <path d={ROAD_PATH} fill="none" stroke="#050A12" strokeOpacity="0.8" strokeWidth="38" strokeLinecap="round" opacity="0.5" transform="translate(0 8)" />
      <path d={ROAD_PATH} fill="none" stroke="#0E1B32" strokeWidth="30" strokeLinecap="round" />
      <path d={ROAD_PATH} fill="none" stroke="#213758" strokeWidth="21" strokeLinecap="round" />
      <path d={ROAD_PATH} fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="9 12" strokeLinecap="round" />
      <path d={ROAD_PATH} fill="none" stroke={TEAL} strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" transform="translate(0 -12)" />
      <path d={ROAD_PATH} fill="none" stroke={GOLD} strokeOpacity="0.22" strokeWidth="1" strokeLinecap="round" transform="translate(0 12)" />

      {/* a train that keeps crossing the city */}
      <g>
        {AMBIENT_OK && <animateMotion path={ROAD_PATH} dur="19s" repeatCount="indefinite" rotate="auto" begin="-4s" />}
        <g transform={AMBIENT_OK ? undefined : "translate(-40 -148) rotate(-4)"}>
          <rect x="-27" y="-11" width="54" height="16" rx="5.5" fill="#EFE6D4" />
          <rect x="-27" y="-11" width="54" height="5" rx="2.5" fill="#FFF6E7" opacity="0.75" />
          <rect x="-23" y="-3" width="44" height="2.4" rx="1.2" fill={TEAL} opacity="0.85" />
          {[-19, -10.5, -2, 6.5, 15].map((wx) => (
            <rect key={wx} x={wx} y="-7" width="5.6" height="4.4" rx="1.2" fill="#17314A" />
          ))}
          <circle cx="25" cy="-2.4" r="2" fill="#FFE0A6" />
          <circle cx="25" cy="-2.4" r="12" fill="url(#sw-lamp-glow)" opacity="0.7" />
          <rect x="-22" y="5" width="44" height="3" rx="1.4" fill="#0B1524" />
        </g>
      </g>

      <JourneyTotem x={-406} top={-312} year="2022" caption="THE WEB" accent={TEAL} icon="code" />
      <JourneyTotem x={-148} top={-336} year="2023" caption="TANTA UNIVERSITY" accent={GOLD} icon="cap" />
      <JourneyTotem x={124} top={-366} year="NOW" caption="XPO LIVE" accent={CORAL} icon="arrow" />

      <Palm x={-512} scale={0.9} flip />
      <Palm x={252} scale={0.86} />
      <Lamp x={-330} h={94} />
      <Lamp x={44} h={100} />
      <Lamp x={304} h={104} />
      <Figure x={-470} y={0} scale={0.84} />
      <Figure x={-186} y={0} scale={0.9} />
      <Figure x={186} y={0} scale={0.88} />
      <Figure x={264} y={0} scale={0.8} />
      <Sparkle x={-40} y={-442} r={5} opacity={0.5} />
      <Sparkle x={-512} y={-380} r={3.8} color={TEAL} opacity={0.45} />
      <Sparkle x={266} y={-430} r={4.4} color={GOLD} opacity={0.5} />
      <ellipse cx="-80" cy="10" rx="390" ry="20" fill="#081221" opacity="0.9" />
    </g>
  );
}

/* ================================================================== */
/*  05 — Work: the floating gallery                                    */
/* ================================================================== */

/**
 * Each art is drawn in its own design box; sx/sy scale that box into the
 * screen's clip rect so nothing in a screen is ever cropped by its frame.
 */
const SCREEN_DEFS = [
  { key: "grid", cx: -252, cy: -258, w: 184, h: 112, sx: 180 / 190, sy: 110 / 120, rot: -2.5, clip: "sw-screen-1", accent: TEAL, label: "01 / XPO", meta: "NEXT.JS · PRISMA · POSTGRES" },
  { key: "souq", cx: -48, cy: -238, w: 200, h: 125, sx: 196 / 200, sy: 121 / 125, rot: 1.5, clip: "sw-screen-2", accent: GOLD, label: "02 / XPO TILL", meta: "RUST · TAURI" },
  { key: "store", cx: 156, cy: -268, w: 184, h: 112, sx: 1, sy: 1, rot: -1.4, clip: "sw-screen-4", accent: GOLD, label: "03 / DEKKANI", meta: "REACT · PRISMA · POSTGRES" },
  { key: "type", cx: 352, cy: -246, w: 184, h: 112, sx: 180 / 190, sy: 110 / 120, rot: -1.5, clip: "sw-screen-3", accent: CORAL, label: "04 / PORTFOLIO", meta: "REACT · SVG · MOTION" },
] as const;

function ScreenArt({ kind }: { kind: "grid" | "souq" | "store" | "type" }) {
  if (kind === "grid") {
    const mapBars = [30, 22, 38, 18, 28];
    return (
      <>
        <rect x="-95" y="-60" width="190" height="120" fill="#08141B" />
        <rect x="-95" y="-60" width="190" height="13" fill="#0C2532" />
        {[-85, -79, -73].map((cx, i) => (
          <circle key={cx} cx={cx} cy="-53.5" r="1.5" fill={[CORAL, GOLD, TEAL][i]} opacity="0.85" />
        ))}
        <rect x="-64" y="-57" width="42" height="3.2" rx="1.6" fill="#9BD8CE" opacity="0.5" />
        <rect x="62" y="-57" width="24" height="3.2" rx="1.6" fill={GOLD} opacity="0.32" />

        <rect x="-90" y="-42" width="26" height="102" fill="#0A202C" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} opacity={i === 0 ? 0.95 : 0.5}>
            <rect x="-85" y={-34 + i * 14} width="6" height="6" rx="1.4" fill={i === 0 ? TEAL : "#3A556C"} />
            <rect x="-75" y={-32 + i * 14} width="11" height="2.6" rx="1.3" fill={i === 0 ? CREAM : "#3A556C"} />
          </g>
        ))}

        <rect x="-60" y="-42" width="94" height="102" fill="#081C24" />
        {[-42, -18, 6, 30].map((gx) => (
          <line key={gx} x1={gx} y1="-42" x2={gx} y2="60" stroke="#163A44" strokeWidth="0.7" />
        ))}
        {[-28, -8, 12, 32].map((gy) => (
          <line key={gy} x1="-60" y1={gy} x2="34" y2={gy} stroke="#163A44" strokeWidth="0.7" />
        ))}
        <path d="M -55 -31 L -32 -37 L -18 -21 L -30 -7 L -50 -11 Z" fill="#15515A" stroke={TEAL} strokeOpacity="0.55" strokeWidth="0.8" />
        <path d="M -24 -5 L -4 -11 L 2 8 L -16 18 L -28 6 Z" fill="#1B5F62" opacity="0.85" stroke={TEAL} strokeOpacity="0.35" strokeWidth="0.7" />
        <path d="M -8 22 L 8 20 L 12 36 L -2 38 Z" fill="#2A4A5C" stroke={TEAL} strokeOpacity="0.3" strokeWidth="0.7" />
        <path d="M -34 -24 L -20 -14 L -6 4 L 2 28" fill="none" stroke={GOLD} strokeOpacity="0.6" strokeWidth="1.1" strokeDasharray="2 3" />
        {[
          [-34, -24],
          [-6, 4],
          [2, 28],
        ].map(([mx, my]) => (
          <g key={mx}>
            <circle cx={mx} cy={my} r="4.2" fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="0.9" />
            <circle cx={mx} cy={my} r="1.9" fill={GOLD} />
          </g>
        ))}
        <circle cx="-20" cy="-14" r="1.4" fill={TEAL} />

        <rect x="34" y="-42" width="56" height="102" fill="#0A1C28" />
        <rect x="40" y="-36" width="22" height="3" rx="1.5" fill="#3A556C" />
        <rect x="40" y="-29" width="40" height="8" rx="2" fill="#12323F" />
        <text x="44" y="-22.6" className="w-mono" fontSize="6.5" fontWeight="700" fill={CREAM}>
          27
        </text>
        {mapBars.map((w, i) => (
          <g key={i}>
            <rect x="40" y={-12 + i * 12} width="22" height="2.6" rx="1.3" fill="#3A556C" />
            <rect x="40" y={-8 + i * 12} width={w} height="3.4" rx="1.7" fill={i % 2 === 0 ? TEAL : GOLD} opacity="0.8" />
            <rect x="72" y={-8 + i * 12} width="16" height="3.4" rx="1.7" fill="#1C3748" />
          </g>
        ))}
      </>
    );
  }

  if (kind === "souq") {
    return (
      <>
        <rect x="-100" y="-62.5" width="200" height="125" fill="#F4E7D3" />
        <rect x="-100" y="-62.5" width="200" height="14" fill="#1C1420" />
        <text x="-90" y="-52.2" className="w-serif" fontSize="10" letterSpacing="1.6" fill={CREAM}>
          XPO TILL
        </text>
        <rect x="-24" y="-56" width="52" height="6" rx="3" fill="#3A2C34" />
        <circle cx="-30" cy="-53" r="2" fill={MUTE} />
        <circle cx="86" cy="-53.4" r="4" fill="none" stroke={CREAM} strokeOpacity="0.6" strokeWidth="1" />
        <path d="M 82 -49 L 84.6 -49 L 86.6 -42.6 L 89 -42.6" fill="none" stroke={CREAM} strokeOpacity="0.6" strokeWidth="0.9" strokeLinecap="round" />

        <text x="-90" y="-31" className="w-serif" fontSize="13" fill="#2A1C21">
          Shift open,
        </text>
        <text x="-90" y="-18.5" className="w-serif" fontSize="13" fontStyle="italic" fill="#A2563B">
          till running.
        </text>
        <rect x="58" y="-34" width="34" height="8" rx="4" fill="#1C1420" />
        <text x="75" y="-28" textAnchor="middle" className="w-mono" fontSize="4.8" letterSpacing="1" fill={GOLD}>
          CASH OUT
        </text>

        {[
          { cx: -58, fill: "#F2D2A8", price: "EGP 480", label: "Lamp" },
          { cx: 0, fill: "#D9E6E0", price: "EGP 260", label: "Bowl" },
          { cx: 58, fill: "#E9D2D0", price: "EGP 720", label: "Rug" },
        ].map((card, i) => (
          <g key={card.cx}>
            <rect x={card.cx - 25} y="-6" width="50" height="66" rx="3" fill="#FFF9EE" stroke="#E5D3BC" strokeWidth="0.8" />
            <rect x={card.cx - 21} y="-2" width="42" height="36" rx="2" fill={card.fill} />
            {i === 0 && <ArchWindow x={card.cx - 10} y={2} w={20} h={26} fill="#C2683F" />}
            {i === 0 && <rect x={card.cx - 11} y={28} width="22" height="2.4" rx="1.2" fill="#8C4A2C" opacity="0.7" />}
            {i === 1 && (
              <>
                <circle cx={card.cx} cy={16} r="12" fill="#3D7A78" />
                <circle cx={card.cx} cy={16} r="7" fill="#F4E7D3" opacity="0.55" />
                <circle cx={card.cx} cy={16} r="2.2" fill="#3D7A78" />
              </>
            )}
            {i === 2 && (
              <>
                <polygon points={`${card.cx},0 ${card.cx + 16},16 ${card.cx},32 ${card.cx - 16},16`} fill="#B6564E" />
                <polygon points={`${card.cx},6 ${card.cx + 10},16 ${card.cx},26 ${card.cx - 10},16`} fill="none" stroke={GOLD} strokeOpacity="0.7" strokeWidth="1" />
                <polygon points={`${card.cx},12 ${card.cx + 4},16 ${card.cx},20 ${card.cx - 4},16`} fill={CREAM} opacity="0.6" />
              </>
            )}
            <rect x={card.cx - 21} y="39" width="26" height="3" rx="1.5" fill="#3D2E2E" />
            <rect x={card.cx - 21} y="45" width="17" height="2.4" rx="1.2" fill="#8B7A72" />
            <text x={card.cx - 21} y="55" className="w-mono" fontSize="5.6" fill="#5A3F2E">
              {card.price}
            </text>
            <circle cx={card.cx + 17} cy="51" r="4.2" fill="#1C1420" />
            <path d={`M ${card.cx + 15} 51 L ${card.cx + 19} 51 M ${card.cx + 17} 49 L ${card.cx + 17} 53`} stroke={GOLD} strokeWidth="0.9" strokeLinecap="round" />
            <text x={card.cx} y="66.5" textAnchor="middle" className="w-mono" fontSize="4.4" letterSpacing="0.8" fill="#8B7A72" opacity="0">
              {card.label}
            </text>
          </g>
        ))}
      </>
    );
  }

  if (kind === "store") {
    return (
      <>
        <rect x="-90" y="-55" width="180" height="110" fill="#F4E7D3" />
        <rect x="-90" y="-55" width="26" height="110" fill="#0E242C" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="-85" y={-46 + i * 15} width="16" height="11" rx="2.4" fill="#16323D" stroke="#1B3C49" strokeWidth="0.6" />
            <rect x="-81" y={-42.6 + i * 15} width="8" height="1.8" rx="0.9" fill={i === 0 ? TEAL : "#3E5F6C"} />
            <rect x="-81" y={-39.4 + i * 15} width="5.4" height="1.6" rx="0.8" fill="#2E4C57" />
          </g>
        ))}

        <rect x="-64" y="-55" width="154" height="13" fill="#1C1420" />
        <text x="-58" y="-45.4" className="w-serif" fontSize="7.6" letterSpacing="0.5" fill={CREAM}>
          AL HARA
        </text>
        {[2, 15].map((x) => (
          <rect key={x} x={x} y="-49.6" width="9" height="1.8" rx="0.9" fill="#8C7B72" opacity="0.8" />
        ))}
        <rect x="58" y="-51" width="24" height="6" rx="3" fill={GOLD} />
        <text x="70" y="-46.6" textAnchor="middle" className="w-mono" fontSize="3.4" fill="#1C1420">
          EN
        </text>

        <text x="-58" y="-26" className="w-serif" fontSize="10.5" fill="#241B12">
          Fresh roasted,
        </text>
        <text x="-58" y="-15" className="w-serif" fontSize="10.5" fontStyle="italic" fill="#A2563B">
          every week.
        </text>
        <rect x="-58" y="-9" width="32" height="7.5" rx="3.75" fill="#1C1420" />
        <text x="-42" y="-3.6" textAnchor="middle" className="w-mono" fontSize="3.2" fill={GOLD}>
          SHOP NOW
        </text>

        <rect x="24" y="-27" width="56" height="12" rx="6" fill="#1C1420" />
        <circle cx="32" cy="-21" r="2.8" fill="none" stroke={TEAL} strokeWidth="0.8" />
        <path d="M 30.8 -21 L 31.9 -19.9 L 33.8 -22.1" fill="none" stroke={TEAL} strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="37.5" y="-19.2" className="w-mono" fontSize="3" letterSpacing="0.3" fill={CREAM}>
          CASH ON DELIVERY
        </text>

        {[
          { x: -58, fill: "#F2D2A8", ink: "#C2683F" },
          { x: -21, fill: "#D9E6E0", ink: "#3D7A78" },
          { x: 16, fill: "#E9D2D0", ink: "#B6564E" },
          { x: 53, fill: "#EFE3C8", ink: "#8C6A3C" },
        ].map((card) => (
          <g key={card.x}>
            <rect x={card.x} y="6" width="34" height="40" rx="2.4" fill="#FFF9EE" stroke="#E5D3BC" strokeWidth="0.6" />
            <rect x={card.x + 2.6} y="8.6" width="28.8" height="18" rx="1.6" fill={card.fill} />
            <circle cx={card.x + 17} cy="17.6" r="5" fill={card.ink} opacity="0.9" />
            <circle cx={card.x + 17} cy="17.6" r="2" fill="#F4E7D3" opacity="0.55" />
            <rect x={card.x + 2.6} y="30" width="18" height="1.8" rx="0.9" fill="#3D2E2E" />
            <text x={card.x + 2.6} y="41" className="w-mono" fontSize="3.4" fill="#5A3F2E">
              EGP 320
            </text>
          </g>
        ))}

        <rect x="-58" y="50" width="140" height="2" rx="1" fill="#D8C4A8" />
      </>
    );
  }

  return (
    <>
      <rect x="-95" y="-60" width="190" height="120" fill="#1A1024" />
      <rect x="-95" y="-60" width="190" height="12" fill="#241530" />
      {[-85, -79, -73].map((cx, i) => (
        <circle key={cx} cx={cx} cy="-54" r="1.4" fill={[CORAL, CREAM, "#8F7C9B"][i]} opacity="0.8" />
      ))}
      <text x="86" y="-52" textAnchor="end" className="w-mono" fontSize="5" letterSpacing="1.4" fill={MUTE}>
        PORTFOLIO / 04
      </text>
      <text x="-68" y="22" className="w-serif" fontSize="66" fill={CREAM}>
        AK
      </text>
      <text x="-72" y="14" className="w-serif" fontSize="46" fill={CORAL} opacity="0.55" transform="rotate(-8 -60 5)">
        AK
      </text>
      <line x1="-60" y1="32" x2="16" y2="32" stroke={CREAM} strokeOpacity="0.16" strokeWidth="1" />
      <text x="-60" y="44" className="w-mono" fontSize="5.2" letterSpacing="1.4" fill={MUTE}>
        ONE PAGE / FLIGHT
      </text>

      <line x1="26" y1="-38" x2="26" y2="44" stroke={CREAM} strokeOpacity="0.1" strokeWidth="1" />
      {[
        { y: -30, value: 0.72 },
        { y: -16, value: 0.42 },
        { y: -2, value: 0.6 },
      ].map((slider) => (
        <g key={slider.y}>
          <rect x="34" y={slider.y} width="40" height="2" rx="1" fill="#3A2A46" />
          <rect x="34" y={slider.y} width={40 * slider.value} height="2" rx="1" fill={CORAL} opacity="0.85" />
          <circle cx={34 + 40 * slider.value} cy={slider.y + 1} r="3.2" fill={CREAM} />
          <rect x="82" y={slider.y - 1.6} width="7" height="2.6" rx="1.3" fill="#6C597A" />
        </g>
      ))}
      <text x="34" y="20" className="w-mono" fontSize="5" letterSpacing="1.2" fill={MUTE}>
        wght 400
      </text>
      <text x="34" y="29" className="w-mono" fontSize="5" letterSpacing="1.2" fill={MUTE}>
        wdth 100
      </text>
      <text x="34" y="38" className="w-mono" fontSize="5" letterSpacing="1.2" fill={MUTE}>
        opsz 48
      </text>
      <circle cx="72" cy="48" r="3" fill="none" stroke={CORAL} strokeOpacity="0.7" strokeWidth="0.9" />
      <text x="34" y="50" className="w-mono" fontSize="4.6" letterSpacing="1" fill={CORAL} opacity="0.8">
        REPLAY
      </text>
    </>
  );
}

export function GalleryArt() {
  return (
    <g>
      <ellipse cx="70" cy="-230" rx="420" ry="300" fill="url(#sw-teal-glow)" opacity="0.55" />
      <ellipse cx="30" cy="-210" rx="320" ry="230" fill="url(#sw-warm-glow)" opacity="0.42" />

      <Building x={-880} w={140} h={336} seed={501} tone="deep" lit={0.24} side={14} roof="antenna" />
      <Building x={-720} w={108} h={262} seed={502} tone="mid" lit={0.3} side={10} roof="tank" />
      <Building x={430} w={112} h={332} seed={503} tone="deep" lit={0.32} side={12} roof="antenna" />
      <Building x={560} w={140} h={236} seed={504} tone="mid" lit={0.3} side={12} roof="dish" />
      <Building x={712} w={100} h={292} seed={505} tone="deep" lit={0.24} side={10} />
      <Minaret x={704} h={246} scale={0.8} />

      {/* gallery floor */}
      <ellipse cx="60" cy="8" rx="470" ry="26" fill="#0A1527" opacity="0.92" />
      <ellipse cx="60" cy="6" rx="330" ry="15" fill="none" stroke={GOLD} strokeOpacity="0.16" strokeWidth="1" />
      <ellipse cx="60" cy="-28" rx="380" ry="128" fill="url(#sw-teal-glow)" opacity="0.24" />

      {/* orbit */}
      <ellipse cx="53" cy="-244" rx="400" ry="162" fill="none" stroke={TEAL} strokeOpacity="0.12" strokeWidth="1.1" strokeDasharray="2 10" transform="rotate(-7 53 -244)" />

      {/* suspension lines */}
      {SCREEN_DEFS.map((screen) => (
        <g key={`poles-${screen.key}`}>
          {[-0.3, 0.3].map((f) => (
            <g key={f}>
              <line x1={screen.cx + screen.w * f} y1={screen.cy + screen.h / 2} x2={screen.cx + screen.w * f} y2="2" stroke="#1B2C48" strokeWidth="2.4" />
              <line x1={screen.cx + screen.w * f} y1={screen.cy + screen.h / 2} x2={screen.cx + screen.w * f} y2="2" stroke={screen.accent} strokeOpacity="0.28" strokeWidth="0.9" strokeDasharray="2 6" />
              <circle cx={screen.cx + screen.w * f} cy="2" r="4.6" fill={screen.accent} opacity="0.16" />
              <circle cx={screen.cx + screen.w * f} cy="2" r="2" fill={screen.accent} opacity="0.7" />
            </g>
          ))}
        </g>
      ))}

      {SCREEN_DEFS.map((screen) => (
        <g key={screen.key}>
          <ellipse cx={screen.cx} cy={screen.cy + screen.h / 2 + 7} rx={screen.w * 0.46} ry="6" fill={screen.accent} opacity="0.13" />
          <ellipse cx={screen.cx} cy={screen.cy} rx={screen.w * 0.5} ry={screen.h * 0.6} fill={screen.accent} opacity="0.08" />
          <text x={screen.cx} y={screen.cy - screen.h / 2 - 13} textAnchor="middle" className="w-mono" fontSize="8.4" letterSpacing="1.5" fill={screen.accent} opacity="0.92">
            {screen.label}
          </text>
          <line x1={screen.cx - 28} y1={screen.cy - screen.h / 2 - 22} x2={screen.cx + 28} y2={screen.cy - screen.h / 2 - 22} stroke={screen.accent} strokeOpacity="0.3" strokeWidth="1" />
          <text x={screen.cx} y={screen.cy + screen.h / 2 + 22} textAnchor="middle" className="w-mono" fontSize="6.2" letterSpacing="1" fill={MUTE} opacity="0.95">
            {screen.meta}
          </text>

          <g transform={`translate(${screen.cx} ${screen.cy}) rotate(${screen.rot})`}>
            <rect x={-screen.w / 2 - 3} y={-screen.h / 2 - 3} width={screen.w + 6} height={screen.h + 6} rx="10" fill="#03070E" opacity="0.6" />
            <rect x={-screen.w / 2} y={-screen.h / 2} width={screen.w} height={screen.h} rx="8" fill="#040B14" stroke={screen.accent} strokeOpacity="0.72" strokeWidth="1.8" />
            <g clipPath={`url(#${screen.clip})`}>
              <g transform={`scale(${screen.sx} ${screen.sy})`}>
                <ScreenArt kind={screen.key} />
              </g>
            </g>
            <rect x={-screen.w / 2 + 4} y={-screen.h / 2 + 1.6} width={screen.w - 8} height="1.2" rx="0.6" fill={CREAM} opacity="0.28" />
            <circle cx={screen.w / 2 - 10} cy={-screen.h / 2 - 1} r="2.4" fill={screen.accent} />
            <rect x={-screen.w / 2 + 10} y={screen.h / 2 - 6} width="26" height="2" rx="1" fill={CREAM} opacity="0.14" />
          </g>
        </g>
      ))}

      <Palm x={-380} scale={0.86} />
      <Palm x={462} scale={0.82} flip />
      <Lamp x={-322} h={104} />
      <Lamp x={402} h={104} />
      <Figure x={-276} y={0} scale={0.82} />
      <Figure x={-198} y={0} scale={0.86} />
      <Figure x={162} y={0} scale={0.9} />
      <Figure x={236} y={0} scale={0.82} />
      <Sparkle x={-120} y={-404} r={4.8} opacity={0.55} />
      <Sparkle x={110} y={-438} r={6.2} color={GOLD} opacity={0.55} />
      <Sparkle x={356} y={-408} r={4} color={TEAL} opacity={0.55} />
      <Sparkle x={-430} y={-384} r={3.4} color={CORAL} opacity={0.5} />
    </g>
  );
}

/* ================================================================== */
/*  06 — Contact: the harbor                                           */
/* ================================================================== */

function Felucca({ x, y, scale = 1, opacity = 1 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <ellipse cx="0" cy="9" rx="48" ry="6" fill="#02060C" opacity="0.55" />
      <path d="M -46 0 Q 0 19 46 0 L 35 10 Q 0 23 -35 10 Z" fill="#060F1B" stroke={GOLD} strokeOpacity="0.38" strokeWidth="1.1" />
      <line x1="-2" y1="0" x2="-2" y2="-82" stroke="#3A2B27" strokeWidth="2.2" />
      <path d="M 1 -80 Q 44 -56 36 -10 L 1 -10 Z" fill="#EADCC6" opacity="0.86" />
      <path d="M 1 -80 Q 6 -46 1 -10" fill="none" stroke="#9A8568" strokeOpacity="0.5" strokeWidth="0.8" />
      <path d="M -4 -74 Q -30 -48 -26 -12 L -4 -12 Z" fill="#BE9D77" opacity="0.66" />
      <path d="M 12 -56 Q 32 -46 28 -14" fill="none" stroke="#9A8568" strokeOpacity="0.35" strokeWidth="0.7" />
      <circle cx="-2" cy="-83" r="2.8" fill="#FFE0A6" />
      <circle cx="-2" cy="-83" r="16" fill="url(#sw-lamp-glow)" opacity="0.65" />
      <path d="M -30 12 Q -18 16 -6 12 T 22 13" fill="none" stroke={CREAM} strokeOpacity="0.18" strokeWidth="1.2" />
    </g>
  );
}

function MosqueSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-54" y="-64" width="108" height="64" fill="#0F1D34" />
      <path d="M -38 -64 Q -38 -104 0 -116 Q 38 -104 38 -64 Z" fill="#132540" />
      <line x1="0" y1="-116" x2="0" y2="-130" stroke={GOLD} strokeWidth="1.2" opacity="0.6" />
      <path d="M 0 -130 a 4.4 4.4 0 1 1 3.4 -1.8" fill="none" stroke={GOLD} strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" />
      <rect x="-70" y="-160" width="8" height="160" fill="#0F1D34" />
      <rect x="-75" y="-164" width="18" height="5" rx="1.6" fill="#223656" />
      <path d="M -74 -164 L -66 -184 L -58 -164 Z" fill="#1A2C4A" />
      <rect x="62" y="-142" width="8" height="142" fill="#0F1D34" />
      <rect x="57" y="-146" width="18" height="5" rx="1.6" fill="#223656" />
      <path d="M 58 -146 L 66 -164 L 74 -146 Z" fill="#1A2C4A" />
      {[-38, -24, 24, 38].map((wx) => (
        <rect key={wx} x={wx} y="-36" width="6" height="12" rx="2.6" fill="#FFC46B" opacity="0.6" />
      ))}
    </g>
  );
}

export function HarborArt() {
  const rand = seeded(1203);
  const streaks = Array.from({ length: 36 }, () => ({
    x: -500 + rand() * 1000,
    y: 2 + rand() * 236,
    w: 14 + rand() * 74,
    o: 0.05 + rand() * 0.2,
    color: rand() < 0.72 ? GOLD : rand() < 0.6 ? TEAL : CORAL,
  }));
  return (
    <g>
      <ellipse cx="-140" cy="-240" rx="390" ry="300" fill="url(#sw-warm-glow)" opacity="0.62" />
      <ellipse cx="120" cy="-90" rx="300" ry="190" fill="url(#sw-teal-glow)" opacity="0.4" />

      {/* far bank */}
      <Building x={-980} w={140} h={330} seed={601} tone="deep" lit={0.24} side={14} roof="antenna" />
      <Building x={-820} w={112} h={246} seed={602} tone="mid" lit={0.3} side={10} roof="tank" />
      <Building x={-700} w={84} h={186} seed={603} tone="teal" lit={0.34} side={8} />
      <Building x={-600} w={78} h={142} seed={604} tone="mid" lit={0.36} side={8} />
      <MosqueSilhouette x={64} />
      <Building x={300} w={108} h={260} seed={605} tone="deep" lit={0.3} side={12} roof="antenna" />
      <Building x={426} w={150} h={200} seed={606} tone="mid" lit={0.3} side={12} roof="dish" />
      <Building x={600} w={100} h={308} seed={607} tone="deep" lit={0.22} side={10} />
      <Building x={724} w={130} h={226} seed={608} tone="mid" lit={0.24} side={10} />
      <Minaret x={552} h={242} scale={0.8} />
      <Minaret x={-560} h={250} scale={0.8} />

      {/* bridge over the Nile */}
      <g>
        {[
          [-880, -720],
          [-720, -560],
          [-560, -400],
          [-400, -240],
          [-240, -80],
          [-80, 80],
          [80, 240],
          [240, 400],
          [400, 560],
        ].map(([x1, x2]) => (
          <g key={x1}>
            <path d={`M ${x1} -106 Q ${(x1 + x2) / 2} -42 ${x2} -106`} fill="none" stroke="#2B4368" strokeWidth="3.2" opacity="0.85" />
            <rect x={x1 - 3} y="-108" width="6" height="88" fill="#0F1D34" />
          </g>
        ))}
        <rect x={-890} y="-116" width="1462" height="9" rx="2.4" fill="#182A46" />
        <line x1={-890} y1="-116" x2="572" y2="-116" stroke={GOLD} strokeOpacity="0.34" strokeWidth="1.1" />
        <line x1={-890} y1="-121" x2="572" y2="-121" stroke="#2F476D" strokeWidth="1.4" />
        {Array.from({ length: 24 }).map((_, i) => {
          const lx = -860 + i * 60;
          return (
            <g key={lx}>
              <line x1={lx} y1="-121" x2={lx} y2="-131" stroke="#2F476D" strokeWidth="1.3" />
              <circle cx={lx} cy="-133" r="1.8" fill="#FFE0A6" />
              <circle cx={lx} cy="-133" r="7" fill="url(#sw-lamp-glow)" opacity="0.5" />
            </g>
          );
        })}
        {[
          [-420, TEAL],
          [-404, CORAL],
          [-286, TEAL],
          [-152, CORAL],
          [148, TEAL],
        ].map(([cx, col]) => (
          <g key={cx}>
            <rect x={cx as number} y="-113.5" width="10" height="3.4" rx="1.7" fill={col as string} opacity="0.9" />
            <ellipse cx={(cx as number) + 5} cy="-112" rx="18" ry="5" fill={col as string} opacity="0.16" />
          </g>
        ))}
        {/* name plate */}
        <text x="-170" y="-127" textAnchor="middle" className="w-mono" fontSize="6.2" letterSpacing="2.2" fill={CREAM} opacity="0.36">
          QASR EL NIL / 26 JULY
        </text>
      </g>

      {/* water */}
      <rect x={-960} y="-24" width="1720" height="430" fill="url(#sw-water)" opacity="0.97" />
      <rect x={-960} y="-25" width="1720" height="2" fill={TEAL} opacity="0.16" />
      {streaks.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width={s.w} height={1.5} rx="0.75" fill={s.color} opacity={s.o} />
      ))}

      {/* island + tower lighthouse */}
      <ellipse cx="-180" cy="7" rx="162" ry="26" fill="#08111F" />
      <ellipse cx="-180" cy="7" rx="162" ry="26" fill="none" stroke={GOLD} strokeOpacity="0.22" strokeWidth="1" />
      <path d="M -302 12 Q -180 32 -58 12" fill="none" stroke={GOLD} strokeOpacity="0.2" strokeWidth="1" />
      <Palm x={-316} scale={0.82} flip />
      <g transform="translate(0 4)">
        <CairoTower x={-180} h={410} />
      </g>

      {/* sweeping beacon */}
      <g className="w-beams">
        <polygon points="-180,-386 218,-562 286,-428" fill="url(#sw-beam)" opacity="0.65" />
        <polygon points="-180,-386 -540,-476 -600,-326" fill="url(#sw-beam-left)" opacity="0.5" />
        <polygon points="-180,-386 180,-236 96,-140" fill="url(#sw-beam)" opacity="0.16" />
      </g>
      <circle cx="-180" cy="-382" r="30" fill="url(#sw-warm-glow)" opacity="0.95" />
      <circle cx="-180" cy="-382" r="4.6" fill="#FFE9C3" />
      <circle cx="-180" cy="-382" r="13" fill="none" stroke="#FFE9C3" strokeOpacity="0.35" strokeWidth="1" />

      {/* tower reflection */}
      <g opacity="0.8">
        {Array.from({ length: 17 }).map((_, i) => (
          <rect
            key={i}
            x={-180 - (16 - i * 0.55) + Math.sin(i * 1.8) * 6}
            y={18 + i * 11}
            width={(32 - i * 1.1) * (0.7 + 0.3 * Math.sin(i * 2.1))}
            height="2.2"
            rx="1.1"
            fill={GOLD}
            opacity={0.24 - i * 0.011}
          />
        ))}
        <ellipse cx="-180" cy="30" rx="52" ry="5" fill={GOLD} opacity="0.12" />
      </g>
      {Array.from({ length: 10 }).map((_, i) => (
        <rect
          key={i}
          x={-460 + i * 72 + Math.sin(i * 2.3) * 10}
          y={44 + (i % 4) * 26}
          width={20 + (i % 3) * 10}
          height="1.6"
          rx="0.8"
          fill={[GOLD, CORAL, TEAL][i % 3]}
          opacity="0.14"
        />
      ))}

      {/* feluccas */}
      <Felucca x={48} y={34} scale={1.04} />
      <Felucca x={196} y={-6} scale={0.56} opacity={0.72} />
      <Felucca x={-448} y={-8} scale={0.5} opacity={0.58} />
      <Felucca x={-560} y={40} scale={0.5} opacity={0.45} />
      <ellipse cx={48} cy={54} rx="40" ry="6" fill={GOLD} opacity="0.08" />

      <Sparkle x={-40} y={-470} r={5.2} color={GOLD} opacity={0.6} />
      <Sparkle x={-336} y={-430} r={3.8} color={TEAL} opacity={0.5} />
      <Sparkle x={210} y={-330} r={4.4} color={CREAM} opacity={0.5} />
      <Sparkle x={-520} y={-396} r={3.6} color={GOLD} opacity={0.4} />
    </g>
  );
}

/* ================================================================== */
/*  Between scenes: the five little neighbourhoods                     */
/* ================================================================== */

const GAP_ACCENTS = [GOLD, TEAL, GOLD, TEAL, GOLD];

export function GapDistrict({ index, x, label }: { index: number; x: number; label: string }) {
  const rand = seeded(820 + index * 13);
  const accent = GAP_ACCENTS[index % GAP_ACCENTS.length];
  const left = [
    { x: -298, w: 58, h: 86 + rand() * 80, tone: index % 2 === 0 ? "mid" : "deep" },
    { x: -218, w: 62, h: 72 + rand() * 96, tone: index % 3 === 0 ? "teal" : "mid" },
    { x: -134, w: 50, h: 84 + rand() * 70, tone: index % 2 === 0 ? "deep" : "teal" },
  ] as const;
  const right = [
    { x: 100, w: 54, h: 78 + rand() * 76, tone: index % 2 === 0 ? "teal" : "mid" },
    { x: 176, w: 64, h: 84 + rand() * 92, tone: index % 2 === 0 ? "mid" : "deep" },
    { x: 264, w: 56, h: 72 + rand() * 82, tone: index % 3 === 0 ? "deep" : "warm" },
  ] as const;

  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="0" cy="-40" rx="380" ry="150" fill={accent} opacity="0.05" />
      <ellipse cx="0" cy="8" rx="390" ry="18" fill="#081221" opacity="0.9" />

      {[...left, ...right].map((b, i) => (
        <Building
          key={`${b.x}-${i}`}
          x={b.x}
          w={b.w}
          h={b.h}
          seed={830 + index * 20 + i}
          tone={b.tone}
          lit={0.34}
          side={7}
          roof={i % 3 === 0 ? "antenna" : i % 4 === 1 ? "tank" : "none"}
        />
      ))}
      {index % 2 === 0 ? <Minaret x={-352} h={216} scale={0.74} /> : <Palm x={-346} scale={0.82} flip />}
      {index % 2 === 0 ? <Palm x={338} scale={0.82} /> : <Palm x={346} scale={0.82} flip />}

      {/* a billboard pointing to the next stop */}
      <g>
        <line x1={-56} y1="0" x2={-56} y2={-146} stroke="#1A2B48" strokeWidth="3.4" />
        <line x1={56} y1="0" x2={56} y2={-146} stroke="#1A2B48" strokeWidth="3.4" />
        <line x1={-56} y1="-56" x2={-82} y2="0" stroke="#16243E" strokeWidth="1.8" />
        <line x1={56} y1="-56" x2={82} y2="0" stroke="#16243E" strokeWidth="1.8" />
        <rect x="-92" y="-212" width="184" height="68" rx="7" fill="#06101B" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
        <rect x="-86" y="-206" width="172" height="56" rx="4" fill="none" stroke={CREAM} strokeOpacity="0.07" strokeWidth="1" />
        <circle cx="-77" cy="-196" r="2.6" fill={accent} />
        <text x="0" y="-194" textAnchor="middle" className="w-mono" fontSize="6.4" letterSpacing="2.4" fill={MUTE} opacity="0.9">
          {`NEXT STATION / 0${index + 1}`}
        </text>
        <text x="0" y="-170" textAnchor="middle" className="w-mono" fontSize="12.6" fontWeight="700" letterSpacing="1.8" fill={CREAM}>
          {label}
        </text>
        <line x1="-22" y1="-157" x2="22" y2="-157" stroke={accent} strokeOpacity="0.65" strokeWidth="1.4" />
        <circle cx="0" cy="-146" r="18" fill="url(#sw-lamp-glow)" opacity="0.5" />
        <circle cx="0" cy="-146" r="2.2" fill={accent} />
      </g>

      <Lamp x={-134} h={84} />
      <Lamp x={102} h={84} />
      <Figure x={-54} y={0} scale={0.84} />
      <Figure x={34} y={0} scale={0.8} />
      <Figure x={238} y={0} scale={0.76} />
      <Sparkle x={-272} y={-262} r={3.6} color={accent} opacity={0.5} />
      <Sparkle x={288} y={-234} r={3} color={GOLD} opacity={0.45} />
    </g>
  );
}
