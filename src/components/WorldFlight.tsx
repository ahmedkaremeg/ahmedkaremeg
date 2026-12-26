import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  LINKS,
  MILESTONES,
  PROFILE,
  PROJECTS,
  SCENES,
  SKILLS,
  TOOLS,
  type SceneId,
} from "../data/portfolio";
import {
  copyText,
  prefersReducedMotion,
  registerSceneJump,
} from "../lib/navigation";
import { seeded } from "../world/primitives";
import { FarArt, PanoramaArt } from "../world/WorldArt";
import { SkyStars } from "../world/WorldScenes";

const N = SCENES.length;
const WIDE_BREAKPOINT = 860;

/**
 * On phones there is no room for a scene beside the copy, so each stop is sized
 * to the viewport: the camera pulls back just far enough for that scene's
 * silhouette to fit the screen width (world units shown edge to edge).
 */
const PHONE_FIT = [760, 820, 860, 940, 800, 860] as const;

/** World-space anchors and camera poses for each of the six stops. */
const CAMERA_CONFIG = [
  { center: 30, diveWide: 24, diveNarrow: 36, diveCyWide: -206, diveCyNarrow: -176, arriveZoomWide: 0.95, diveZoomWide: 1.22, arriveZoomNarrow: 0.92, diveZoomNarrow: 1.05 },
  { center: -70, diveWide: -70, diveNarrow: -70, diveCyWide: -205, diveCyNarrow: -186, arriveZoomWide: 0.95, diveZoomWide: 1.22, arriveZoomNarrow: 0.92, diveZoomNarrow: 1.05 },
  { center: 40, diveWide: 30, diveNarrow: 40, diveCyWide: -200, diveCyNarrow: -182, arriveZoomWide: 0.95, diveZoomWide: 1.2, arriveZoomNarrow: 0.92, diveZoomNarrow: 1.04 },
  { center: -60, diveWide: -70, diveNarrow: -55, diveCyWide: -192, diveCyNarrow: -176, arriveZoomWide: 0.95, diveZoomWide: 1.22, arriveZoomNarrow: 0.92, diveZoomNarrow: 1.05 },
  { center: 50, diveWide: 26, diveNarrow: 40, diveCyWide: -210, diveCyNarrow: -188, arriveZoomWide: 0.95, diveZoomWide: 1.2, arriveZoomNarrow: 0.92, diveZoomNarrow: 1.04 },
  { center: -120, diveWide: -120, diveNarrow: -120, diveCyWide: -200, diveCyNarrow: -178, arriveZoomWide: 0.95, diveZoomWide: 1.24, arriveZoomNarrow: 0.92, diveZoomNarrow: 1.06 },
] as const;

/* ------------------------------------------------------------------ */
/*  Math                                                               */
/* ------------------------------------------------------------------ */

const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const smooth = (x: number) => {
  const c = clamp(x, 0, 1);
  return c * c * (3 - 2 * c);
};
const pad = (n: number) => String(n).padStart(2, "0");

interface CamTrack {
  times: number[];
  cx: number[];
  cy: number[];
  zoom: number[];
  mcx: number[];
  mcy: number[];
  mzoom: number[];
}

interface Metrics {
  vw: number;
  vh: number;
  winW: number;
  wide: boolean;
  panY: number;
  dive: number;
  conn: number;
  totalUnits: number;
  trackTop: number;
  trackHeight: number;
  stickyH: number;
  zScale: number;
  cam: CamTrack;
}

/** Fritsch–Carlson-style limited tangents keep the camera from bungee-ing at seams. */
function buildTangents(values: number[], times: number[]): number[] {
  const n = values.length;
  const m = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      m[i] = (values[1] - values[0]) / (times[1] - times[0]);
    } else if (i === n - 1) {
      m[i] = (values[n - 1] - values[n - 2]) / (times[n - 1] - times[n - 2]);
    } else {
      const d0 = (values[i] - values[i - 1]) / (times[i] - times[i - 1]);
      const d1 = (values[i + 1] - values[i]) / (times[i + 1] - times[i]);
      if (d0 * d1 <= 0) {
        m[i] = 0;
      } else {
        const avg = (d0 + d1) / 2;
        const limit = 3 * Math.min(Math.abs(d0), Math.abs(d1));
        m[i] = Math.sign(avg) * Math.min(Math.abs(avg), limit);
      }
    }
  }
  return m;
}

function evalCamera(track: CamTrack, t: number): [number, number, number] {
  const { times, cx, cy, zoom, mcx, mcy, mzoom } = track;
  const last = times.length - 1;
  if (t <= times[0]) return [cx[0], cy[0], zoom[0]];
  if (t >= times[last]) return [cx[last], cy[last], zoom[last]];

  let i = 0;
  while (i < last - 1 && t > times[i + 1]) i++;

  const dt = times[i + 1] - times[i];
  const u = (t - times[i]) / dt;
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  const channel = (v: number[], m: number[]) =>
    h00 * v[i] + h10 * dt * m[i] + h01 * v[i + 1] + h11 * dt * m[i + 1];

  return [
    channel(cx, mcx),
    channel(cy, mcy),
    clamp(channel(zoom, mzoom), 0.28, 1.55),
  ];
}

function sceneProgress(index: number, t: number, dive: number, conn: number): number {
  return clamp((t - index * (dive + conn)) / dive, 0, 1);
}

function nearestScene(t: number, dive: number, conn: number): number {
  const block = dive + conn;
  const i = Math.min(N - 1, Math.floor(t / block));
  if (i === N - 1) return N - 1;
  const local = t - i * block;
  if (local <= dive) return i;
  return local - dive > conn / 2 ? i + 1 : i;
}

/* ------------------------------------------------------------------ */
/*  Little UI atoms used inside the scene copy                         */
/* ------------------------------------------------------------------ */

function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4.2 11.8 11.8 4.2M5.6 4.2h6.2v6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2.8v10.4M3.8 9l4.2 4.2L12.2 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m3.4 8.4 3 3 6.2-6.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = async () => {
    const ok = await copyText(PROFILE.email);
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button type="button" className="btn btn--ghost copy-email-btn" onClick={onCopy} aria-live="polite">
      {copied ? <CheckIcon /> : null}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

function BrandGlyph({ kind }: { kind: "github" | "linkedin" }) {
  if (kind === "github") {
    return (
      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    );
  }
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M13.63 1H2.37C1.61 1 1 1.61 1 2.37v11.26C1 14.39 1.61 15 2.37 15h11.26c.76 0 1.37-.61 1.37-1.37V2.37C15 1.61 14.39 1 13.63 1ZM5.34 13.04H3.2V6.13h2.14v6.91ZM4.27 5.19a1.24 1.24 0 1 1 0-2.48 1.24 1.24 0 0 1 0 2.48Zm8.77 7.85h-2.14V9.68c0-.8-.29-1.35-1-1.35-.55 0-.87.37-1.02.73-.05.13-.06.31-.06.49v3.49H6.68s.03-5.66 0-6.91h2.14v.98c.28-.44.79-1.07 1.93-1.07 1.41 0 2.47.92 2.47 2.9v4.1Z" />
    </svg>
  );
}

/** The links row, borrowed from the old profile badges and redrawn as chips. */
export function ElsewhereLinks({ className }: { className?: string }) {
  return (
    <ul className={`elsewhere${className ? ` ${className}` : ""}`} aria-label="Elsewhere">
      {LINKS.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noreferrer noopener">
            <BrandGlyph kind={link.icon} />
            <span>{link.label}</span>
            <ArrowUpRight size={11} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/*  Copy for each stop                                                 */
/* ------------------------------------------------------------------ */

const COPY_CONTENT: Record<SceneId, ReactNode> = {
  home: (
    <>
      <p className="copy-eyebrow">
        Frontend developer <span aria-hidden="true">·</span> Cairo, Egypt
      </p>
      <h1 className="copy-title copy-title--hero" aria-label="Ahmed Karem">
        <span aria-hidden="true" className="hero-line">
          Ahmed
        </span>
        <em aria-hidden="true" className="hero-line hero-line--accent">
          Karem.
        </em>
      </h1>
      <p className="copy-lede">
        I build interfaces that feel like <em>places.</em>
      </p>
      <p className="copy-body copy-body--wide">
        Frontend developer in Cairo, building fast and accessible interfaces — and
        XPO, management software that runs a working internet cafe.
      </p>
      <p className="copy-meta">
        <span>25 years old</span>
        <span aria-hidden="true">·</span>
        <span>{PROFILE.location}</span>
        <span aria-hidden="true">·</span>
        <span>Open to remote</span>
      </p>
    </>
  ),
  about: (
    <>
      <p className="copy-eyebrow">Behind the interface</p>
      <h2 id="scene-title-about" className="copy-title">
        A frontend developer who found his <em>medium</em> in the browser.
      </h2>
      <p className="copy-body">
        I&apos;m Ahmed Karem, 25, based in Cairo. I studied at the Faculty of Arts at
        Tanta University, graduated in {PROFILE.education.year}, and taught myself to
        build for the web. Today I design and ship the whole thing: XPO, the cashier
        that goes with it, Dekkani, and the page you&apos;re flying through.
      </p>
      <dl className="copy-facts">
        <div>
          <dt>Shipped</dt>
          <dd>XPO, live in a cafe</dd>
        </div>
        <div>
          <dt>Graduated</dt>
          <dd>{PROFILE.education.year}</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Cairo, EG</dd>
        </div>
      </dl>
    </>
  ),
  toolbox: (
    <>
      <p className="copy-eyebrow">The toolbox</p>
      <h2 id="scene-title-toolbox" className="copy-title">
        A small arsenal, <em>deeply used.</em>
      </h2>
      <p className="copy-body">
        Six tools I reach for every day, and the rest of the stack I&apos;ve built
        with and can pick up without ceremony.
      </p>
      <ul className="skill-list" aria-label="Core skills">
        {SKILLS.map((skill, i) => (
          <li key={skill.name}>
            <span className="skill-num" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <span className="skill-name">{skill.name}</span>
            <span className="skill-line">{skill.line}</span>
          </li>
        ))}
      </ul>
      <div className="tool-group">
        <p className="tool-group__label">Also worked with</p>
        <ul className="tool-list" aria-label="Also worked with">
          {TOOLS.map((tool) => (
            <li key={tool.name}>
              <span className="tool-name">{tool.name}</span>
              <span className="tool-line">{tool.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  ),
  journey: (
    <>
      <p className="copy-eyebrow">The flight path</p>
      <h2 id="scene-title-journey" className="copy-title">
        From curiosity to a <em>product in use.</em>
      </h2>
      <p className="copy-body">
        It started with a page that had to look right in a browser. It ends — for
        now — with software running a real cafe, and a lot still to build. One
        long, deliberate flight.
      </p>
      <ol className="timeline">
        {MILESTONES.map((item) => (
          <li key={item.year}>
            <span className="timeline-year">{item.year}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.line}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  ),
  work: (
    <>
      <p className="copy-eyebrow">Selected work</p>
      <h2 id="scene-title-work" className="copy-title">
        Built to be used, <em>not just admired.</em>
      </h2>
      <p className="copy-body">
        Four things I designed and built: the system, its offline cashier, a store
        platform for Egyptian shops, and this page. Each one designed and coded end
        to end.
      </p>
      <ul className="work-list" aria-label="Selected projects">
        {PROJECTS.map((project) => (
          <li key={project.id}>
            <span className="work-index" aria-hidden="true">
              {project.index}
            </span>
            <div className="work-main">
              <strong>{project.title}</strong>
              <span>{project.kicker}</span>
            </div>
            <span className="work-stack">{project.stack.slice(0, 3).join(" · ")}</span>
          </li>
        ))}
      </ul>
      <a className="copy-link" href="#archive">
        Open the case notes <ArrowDown />
      </a>
    </>
  ),
  contact: (
    <>
      <p className="copy-eyebrow">The harbor</p>
      <h2 id="scene-title-contact" className="copy-title">
        Let&apos;s make something worth <em>remembering.</em>
      </h2>
      <p className="copy-body">
        Have a role, a project, or a half-formed idea? I&apos;m one message away
        in Cairo — and happy to talk about remote work too.
      </p>
      <div className="contact-actions">
        <a className="btn btn--primary" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
          <ArrowUpRight />
        </a>
        <a className="btn btn--ghost" href={`tel:${PROFILE.phoneHref}`}>
          {PROFILE.phone}
        </a>
        <CopyEmailButton />
      </div>
      <ElsewhereLinks />
      <p className="contact-note">
        <span className="status-dot" aria-hidden="true" />
        Open to new frontend opportunities · Cairo, Egypt
      </p>
    </>
  ),
};

/* ------------------------------------------------------------------ */
/*  Atmosphere particles                                               */
/* ------------------------------------------------------------------ */

const DUST = (() => {
  const rand = seeded(1841);
  return Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: 2 + rand() * 96,
    y: 14 + rand() * 76,
    size: 1.4 + rand() * 2.8,
    dur: 13 + rand() * 22,
    delay: -rand() * 24,
    color: i % 5 === 0 ? "#7FE6D8" : i % 7 === 0 ? "#FFE0A6" : "#F4B25E",
    ring: i % 6 === 0,
    opacity: 0.28 + rand() * 0.4,
  }));
})();

/* ------------------------------------------------------------------ */
/*  Memoised art so scene/index re-renders never rebuild the panorama  */
/* ------------------------------------------------------------------ */

const Panorama = memo(PanoramaArt);
const FarLayer = memo(FarArt);
const Stars = memo(SkyStars);

/* ------------------------------------------------------------------ */
/*  WorldFlight                                                        */
/* ------------------------------------------------------------------ */

export default function WorldFlight() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const panRef = useRef<SVGGElement | null>(null);
  const farRef = useRef<SVGGElement | null>(null);
  const copyRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const leftWashRef = useRef<HTMLDivElement | null>(null);
  const rightWashRef = useRef<HTMLDivElement | null>(null);
  const bottomWashRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const dustRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<Metrics | null>(null);
  const focusRef = useRef(0);
  const [focusIndex, setFocusIndex] = useState(0);

  const copyRefSetters = useMemo(
    () =>
      SCENES.map((_, i) => (el: HTMLElement | null) => {
        copyRefs.current[i] = el;
      }),
    [],
  );
  const dotRefSetters = useMemo(
    () =>
      SCENES.map((_, i) => (el: HTMLButtonElement | null) => {
        dotRefs.current[i] = el;
      }),
    [],
  );

  const jumpToWorldScene = useCallback((index: number) => {
    const m = metricsRef.current;
    if (!m) return;
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    const safe = clamp(index, 0, N - 1);
    if (safe === 0) {
      window.scrollTo({ top: m.trackTop, behavior });
      return;
    }
    const units = safe * (m.dive + m.conn) + m.dive * (safe === N - 1 ? 0.58 : 0.42);
    const y = m.trackTop + (units / m.totalUnits) * (m.trackHeight - m.stickyH);
    window.scrollTo({ top: y, behavior });
  }, []);

  useEffect(() => {
    registerSceneJump(jumpToWorldScene);
    return () => registerSceneJump(null);
  }, [jumpToWorldScene]);

  useLayoutEffect(() => {
    const reduce = prefersReducedMotion();
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    let raf = 0;
    let current = 0;
    let lastApplied = -1;
    let lastTime = 0;
    let first = true;
    let force = true;

    const measure = () => {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      if (vw < 20 || vh < 20) return;

      const wide = window.innerWidth > WIDE_BREAKPOINT;
      const dive = wide ? 1.02 : 0.98;
      const conn = wide ? 0.62 : 0.58;
      const totalUnits = N * dive + (N - 1) * conn;
      const trackHeight = vh * (1 + totalUnits);
      track.style.height = `${trackHeight}px`;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;

      // Frame at 1600x900-style coverage on desktop; on phones the zoom values
      // themselves are absolute scales (zScale = 1) derived from PHONE_FIT.
      const zScale = wide ? Math.max(vw / 1600, vh / 940) : 1;
      const panY = wide ? 0 : -vh * 0.085;
      const arriveCy = wide ? -150 : -146;
      const connCy = wide ? -126 : -146;
      const connZoom = wide ? 0.78 : vw / 980;
      const arriveZoom = (i: number) => (wide ? CAMERA_CONFIG[i].arriveZoomWide : (vw / PHONE_FIT[i]) * 0.99);
      const diveZoom = (i: number) => (wide ? CAMERA_CONFIG[i].diveZoomWide : (vw / PHONE_FIT[i]) * 1.12);

      interface Key {
        t: number;
        camCx: number;
        camCy: number;
        zoom: number;
      }
      const keys: Key[] = [];
      const makeKey = (t: number, anchorX: number, targetScreenX: number, camCy: number, zoom: number): Key => {
        const z = zScale * zoom;
        return {
          t,
          camCx: anchorX - (targetScreenX - vw / 2) / z,
          camCy,
          zoom,
        };
      };

      SCENES.forEach((scene, i) => {
        const cfg = CAMERA_CONFIG[i];
        const start = i * (dive + conn);
        const end = start + dive;
        const targetFrac = wide ? (scene.copySide === "left" ? 0.655 : 0.345) : 0.5;
        const targetScreenX = vw * targetFrac;

        keys.push(makeKey(start, scene.x + cfg.center, targetScreenX, arriveCy, arriveZoom(i)));
        keys.push(
          makeKey(
            end,
            scene.x + (wide ? cfg.diveWide : cfg.center),
            targetScreenX,
            wide ? cfg.diveCyWide : cfg.diveCyNarrow,
            diveZoom(i),
          ),
        );

        if (i < N - 1) {
          const gapX = (scene.x + SCENES[i + 1].x) / 2;
          keys.push(makeKey(end + conn / 2, gapX, vw * 0.5, connCy, connZoom));
        }
      });

      const times = keys.map((k) => k.t);
      const cx = keys.map((k) => k.camCx);
      const cy = keys.map((k) => k.camCy);
      const zoom = keys.map((k) => k.zoom);
      const cam: CamTrack = {
        times,
        cx,
        cy,
        zoom,
        mcx: buildTangents(cx, times),
        mcy: buildTangents(cy, times),
        mzoom: buildTangents(zoom, times),
      };

      metricsRef.current = {
        vw,
        vh,
        winW: window.innerWidth,
        wide,
        panY,
        dive,
        conn,
        totalUnits,
        trackTop,
        trackHeight,
        stickyH: vh,
        zScale,
        cam,
      };
      force = true;
    };

    const apply = (p: number) => {
      const m = metricsRef.current;
      if (!m) return;
      const t = p * m.totalUnits;
      const [camCx, camCy, zoom] = evalCamera(m.cam, t);
      const z = m.zScale * zoom;

      if (panRef.current) {
        panRef.current.setAttribute(
          "transform",
          `translate(${(m.vw / 2).toFixed(2)} ${(m.vh / 2 + m.panY).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-camCx).toFixed(2)} ${(-camCy).toFixed(2)})`,
        );
      }
      if (farRef.current) {
        farRef.current.setAttribute(
          "transform",
          `translate(${(m.vw / 2).toFixed(2)} ${(m.vh / 2 + m.panY * 0.55).toFixed(2)}) scale(${(z * 0.5).toFixed(4)}) translate(${(-camCx * 0.35).toFixed(2)} ${(-camCy).toFixed(2)})`,
        );
      }

      let washLeft = 0;
      let washRight = 0;
      let washBottom = 0;
      let focus = -1;
      let bestCop = 0.015;

      for (let i = 0; i < N; i++) {
        const pr = sceneProgress(i, t, m.dive, m.conn);
        const start = i * (m.dive + m.conn);
        let cop: number;
        if (i === 0) {
          cop = smooth(1 - clamp(pr / 0.55, 0, 1));
        } else if (i === N - 1) {
          cop = t < start ? 0 : smooth(clamp(pr / 0.3, 0, 1));
        } else {
          cop = t < start || t > start + m.dive ? 0 : smooth(1 - Math.abs(pr - 0.5) / 0.5);
        }

        const el = copyRefs.current[i];
        if (el) {
          el.style.opacity = cop.toFixed(3);
          el.style.pointerEvents = cop > 0.55 ? "auto" : "none";
          el.style.setProperty("--copy-shift", `${((0.5 - clamp(pr, 0, 1)) * (m.wide ? 24 : 14)).toFixed(2)}px`);
        }

        if (cop > bestCop) {
          bestCop = cop;
          focus = i;
        }
        if (cop > 0) {
          if (SCENES[i].copySide === "left") washLeft += cop;
          else washRight += cop;
          washBottom += cop;
        }
      }

      if (leftWashRef.current) leftWashRef.current.style.opacity = clamp(washLeft).toFixed(3);
      if (rightWashRef.current) rightWashRef.current.style.opacity = clamp(washRight).toFixed(3);
      if (bottomWashRef.current) bottomWashRef.current.style.opacity = clamp(washBottom).toFixed(3);

      if (focus !== focusRef.current) {
        focusRef.current = focus;
        setFocusIndex(focus);
      }

      const near = nearestScene(t, m.dive, m.conn);
      for (let i = 0; i < N; i++) {
        const dot = dotRefs.current[i];
        if (dot) dot.classList.toggle("is-active", i === near);
      }

      if (progressRef.current) progressRef.current.style.transform = `scaleX(${clamp(p).toFixed(4)})`;
      if (dustRef.current && !reduce) dustRef.current.style.transform = `translate3d(0, ${(-p * 84).toFixed(1)}px, 0)`;
      if (hintRef.current) hintRef.current.style.opacity = String(clamp(1 - t / 0.5));
    };

    const onResize = () => {
      const m = metricsRef.current;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      if (coarse && m && Math.abs(window.innerWidth - m.winW) < 2) return;
      measure();
    };

    const frame = (now: number) => {
      const m = metricsRef.current;
      if (m) {
        const raw = clamp((window.scrollY - m.trackTop) / (m.trackHeight - m.stickyH), 0, 1);
        const dt = Math.min(0.05, lastTime ? (now - lastTime) / 1000 : 0.016);
        lastTime = now;
        if (first) {
          current = raw;
          first = false;
        } else {
          const k = reduce ? 1 : 1 - Math.exp(-dt * 7.2);
          current += (raw - current) * k;
          if (Math.abs(raw - current) < 0.00015) current = raw;
        }
        if (force || Math.abs(current - lastApplied) > 0.00002) {
          apply(current);
          lastApplied = current;
          force = false;
        }
      }
      raf = requestAnimationFrame(frame);
    };

    measure();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  const year = new Date().getFullYear();

  return (
    <section className="world" aria-label="Ahmed Karem — portfolio flight">
      <div className="world-track" ref={trackRef}>
        <div className="world-stage" ref={stageRef}>
          {/* fixed sky */}
          <div className="world-sky" aria-hidden="true">
            <Stars />
            <div className="sky-moon">
              <svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">
                <defs>
                  <radialGradient id="ak-moon-halo" cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#F4B25E" stopOpacity="0.28" />
                    <stop offset="1" stopColor="#F4B25E" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="ak-moon-fill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FFF3DA" />
                    <stop offset="0.6" stopColor="#F6D5A2" />
                    <stop offset="1" stopColor="#DCA45F" />
                  </linearGradient>
                  <mask id="ak-moon-mask">
                    <rect width="240" height="240" fill="black" />
                    <circle cx="112" cy="124" r="64" fill="white" />
                    <circle cx="140" cy="102" r="60" fill="black" />
                  </mask>
                </defs>
                <circle cx="108" cy="140" r="116" fill="url(#ak-moon-halo)" />
                <g mask="url(#ak-moon-mask)">
                  <circle cx="112" cy="124" r="64" fill="url(#ak-moon-fill)" />
                </g>
              </svg>
            </div>
          </div>

          {/* far parallax skyline */}
          <svg className="world-canvas world-canvas--far" aria-hidden="true" focusable="false">
            <g ref={farRef}>
              <FarLayer />
            </g>
          </svg>

          {/* the one continuous world */}
          <svg className="world-canvas world-canvas--pan" aria-hidden="true" focusable="false">
            <g ref={panRef}>
              <Panorama />
            </g>
          </svg>

          <div className="world-atmosphere" aria-hidden="true" />

          <div ref={leftWashRef} className="copy-wash copy-wash--left" aria-hidden="true" />
          <div ref={rightWashRef} className="copy-wash copy-wash--right" aria-hidden="true" />
          <div ref={bottomWashRef} className="copy-wash copy-wash--bottom" aria-hidden="true" />

          <div className="world-dust" ref={dustRef} aria-hidden="true">
            {DUST.map((d) => (
              <span
                key={d.id}
                className={d.ring ? "dust dust--ring" : "dust"}
                style={{
                  left: `${d.x}vw`,
                  top: `${d.y}vh`,
                  width: `${d.size}px`,
                  height: `${d.size}px`,
                  animationDuration: `${d.dur}s`,
                  animationDelay: `${d.delay}s`,
                  backgroundColor: d.ring ? "transparent" : d.color,
                  borderColor: d.ring ? d.color : undefined,
                  opacity: d.opacity,
                }}
              />
            ))}
          </div>

          {/* scene copy */}
          <div className="copy-layer">
            {SCENES.map((scene, i) => (
              <article
                key={scene.id}
                className={`scene-copy scene-copy--${scene.copySide} scene-copy--${scene.id}${scene.id === "home" ? " scene-copy--hero" : ""}`}
                ref={copyRefSetters[i]}
                aria-hidden={focusIndex !== i}
                inert={focusIndex !== i}
              >
                <div className="copy-inner">
                  <p className="copy-counter">
                    <span>{pad(i + 1)}</span>
                    <i aria-hidden="true" />
                    <span>{pad(N)}</span>
                    <em>{scene.label}</em>
                  </p>
                  {COPY_CONTENT[scene.id]}
                </div>
              </article>
            ))}
          </div>

          {/* route dots */}
          <aside className="route" aria-label="Flight path">
            <span className="route-line" aria-hidden="true" />
            {SCENES.map((scene, i) => (
              <button
                key={scene.id}
                type="button"
                className="route-dot"
                ref={dotRefSetters[i]}
                aria-label={`Fly to ${scene.label}`}
                onClick={() => jumpToWorldScene(i)}
              >
                <span className="route-label">{scene.label}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </aside>

          <div className="world-meter" aria-hidden="true">
            <span ref={progressRef} />
          </div>

          <div className="scroll-hint" ref={hintRef} aria-hidden="true">
            <span>Scroll to take off</span>
            <span className="scroll-hint__track">
              <i />
            </span>
          </div>

          <span className="world-coords" aria-hidden="true">
            {PROFILE.coordinates}
          </span>
          <span className="world-date" aria-hidden="true">
            CAIRO / {year}
          </span>
        </div>
      </div>
    </section>
  );
}
