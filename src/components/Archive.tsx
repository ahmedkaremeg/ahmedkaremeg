import { useEffect, useRef, useState } from "react";
import {
  MARQUEE_WORDS,
  PROFILE,
  PROJECTS,
  type PreviewKind,
} from "../data/portfolio";
import { jumpToScene, prefersReducedMotion, scrollToTop } from "../lib/navigation";
import { CopyEmailButton } from "./WorldFlight";

function ArrowUp({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 13.2V2.8M3.8 7 8 2.8 12.2 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4.2 11.8 11.8 4.2M5.6 4.2h6.2v6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Three tiny product mockups, drawn as vectors                       */
/* ------------------------------------------------------------------ */

function ProjectPreview({ kind }: { kind: PreviewKind }) {
  if (kind === "grid") {
    return (
      <svg className="project-preview" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="640" height="420" fill="#08171E" />
        <rect width="640" height="46" fill="#0B212C" />
        {[26, 44, 62].map((cx, i) => (
          <circle key={cx} cx={cx} cy="23" r="4.6" fill={["#FF8E7C", "#F4B25E", "#62DCC9"][i]} opacity="0.9" />
        ))}
        <rect x="92" y="15" width="218" height="16" rx="8" fill="#123441" />
        <circle cx="107" cy="23" r="3.6" fill="#62DCC9" opacity="0.7" />
        <rect x="118" y="21" width="116" height="4" rx="2" fill="#9BD8CE" opacity="0.35" />
        <rect x="558" y="15" width="56" height="16" rx="8" fill="#123441" />

        {/* sidebar */}
        <rect x="0" y="46" width="148" height="374" fill="#0B1F28" />
        <line x1="148" y1="46" x2="148" y2="420" stroke="#16323D" />
        <rect x="22" y="68" width="18" height="18" rx="5" fill="#62DCC9" opacity="0.85" />
        <text x="48" y="83" className="w-serif preview-wordmark" fontSize="21" fill="#F7EAD5">
          Nile Grid
        </text>
        {[
          { label: 64, selected: true },
          { label: 82, selected: false },
          { label: 58, selected: false },
          { label: 74, selected: false },
          { label: 52, selected: false },
        ].map((item, i) => (
          <g key={i} transform={`translate(0 ${112 + i * 38})`}>
            {item.selected ? <rect x="12" y="-11" width="124" height="32" rx="8" fill="#10323D" /> : null}
            <rect x="26" y="-2" width="10" height="10" rx="3" fill={item.selected ? "#62DCC9" : "#3A5562"} />
            <rect x="44" y="1" width={item.label} height="5" rx="2.5" fill={item.selected ? "#F7EAD5" : "#557280"} opacity={item.selected ? 0.9 : 0.65} />
          </g>
        ))}
        <rect x="22" y="330" width="104" height="52" rx="9" fill="#0E2630" stroke="#1B3C49" />
        <circle cx="38" cy="356" r="7" fill="none" stroke="#62DCC9" strokeOpacity="0.6" strokeWidth="2" />
        <rect x="52" y="348" width="56" height="4" rx="2" fill="#557280" />
        <rect x="52" y="358" width="38" height="4" rx="2" fill="#3A5562" />

        {/* app header */}
        <rect x="148" y="46" width="492" height="60" fill="#0B1E25" />
        <text x="174" y="81" className="w-mono" fontSize="19" fontWeight="700" letterSpacing="3.2" fill="#F7EAD5">
          NILE GRID
        </text>
        <text x="174" y="96" className="w-mono" fontSize="7.6" letterSpacing="1.8" fill="#7F9AA5">
          GOVERNORATE EXPLORER / EGYPT
        </text>
        <rect x="548" y="62" width="68" height="24" rx="12" fill="#11303A" stroke="#62DCC9" strokeOpacity="0.35" />
        <circle cx="562" cy="74" r="2.6" fill="#62DCC9" />
        <text x="570" y="77" className="w-mono" fontSize="7.4" letterSpacing="1" fill="#CFEDE7">
          LIVE
        </text>

        {/* map card */}
        <rect x="170" y="122" width="328" height="274" rx="12" fill="#071B23" stroke="#173B47" />
        <rect x="170" y="122" width="328" height="32" rx="12" fill="#0A222B" />
        <rect x="170" y="140" width="328" height="14" fill="#0A222B" />
        <line x1="170" y1="154" x2="498" y2="154" stroke="#173B47" />
        <text x="190" y="143" className="w-mono" fontSize="8" letterSpacing="1.8" fill="#7FC6BC">
          MAP / EGYPT
        </text>
        <circle cx="455" cy="138" r="3" fill="#F4B25E" />
        <text x="472" y="141" textAnchor="end" className="w-mono" fontSize="7" fill="#F4B25E">
          27 regions
        </text>
        {[210, 250, 290, 330, 370, 410, 450].map((gx) => (
          <line key={gx} x1={gx} y1="164" x2={gx} y2="386" stroke="#153742" strokeWidth="0.8" />
        ))}
        {[190, 230, 270, 310, 350].map((gy) => (
          <line key={gy} x1="184" y1={gy} x2="486" y2={gy} stroke="#153742" strokeWidth="0.8" />
        ))}
        <path d="M 306 190 L 360 176 L 398 206 L 360 238 L 314 226 Z" fill="#15525A" stroke="#62DCC9" strokeOpacity="0.55" strokeWidth="0.9" />
        <path d="M 208 244 L 276 226 L 330 262 L 310 330 L 250 356 L 204 312 Z" fill="#173A46" stroke="#62DCC9" strokeOpacity="0.28" strokeWidth="0.8" />
        <path d="M 372 240 L 444 232 L 456 290 L 412 344 L 362 320 Z" fill="#1D4350" stroke="#62DCC9" strokeOpacity="0.32" strokeWidth="0.8" />
        <path d="M 300 286 L 358 300 L 354 372 L 316 384 L 292 340 Z" fill="#15525A" opacity="0.78" stroke="#62DCC9" strokeOpacity="0.3" strokeWidth="0.8" />
        <path d="M 340 184 C 332 230 320 260 326 300 S 330 350 322 382" fill="none" stroke="#5FD9C8" strokeWidth="2" opacity="0.8" />
        <polyline points="260,290 322,255 336,228 402,308 326,354" fill="none" stroke="#F4B25E" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="3 4" />
        <circle cx="336" cy="228" r="10" fill="none" stroke="#F4B25E" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="336" cy="228" r="4.6" fill="#F4B25E" />
        <circle cx="258" cy="290" r="3.6" fill="#FF8E7C" />
        <circle cx="402" cy="308" r="3.6" fill="#F4B25E" />
        <circle cx="326" cy="354" r="3.6" fill="#62DCC9" />
        <rect x="184" y="366" width="96" height="20" rx="10" fill="#0A222B" stroke="#173B47" />
        <circle cx="197" cy="376" r="2.6" fill="#62DCC9" />
        <rect x="205" y="374" width="58" height="4" rx="2" fill="#557280" />

        {/* stat cards */}
        {[
          { y: 122, label: "GOVERNORATES", value: "27", bar: "62%" },
          { y: 212, label: "OPEN DATASETS", value: "148", bar: "38%" },
        ].map((card) => (
          <g key={card.label}>
            <rect x="514" y={card.y} width="108" height="78" rx="10" fill="#0D222B" stroke="#173B47" />
            <text x="526" y={card.y + 20} className="w-mono" fontSize="6.8" letterSpacing="1" fill="#7F9AA5">
              {card.label}
            </text>
            <text x="526" y={card.y + 54} className="w-mono" fontSize="27" fontWeight="700" fill="#F7EAD5">
              {card.value}
            </text>
            <rect x="526" y={card.y + 64} width="84" height="3" rx="1.5" fill="#173B47" />
            <rect x="526" y={card.y + 64} width={parseFloat(card.bar) * 0.84} height="3" rx="1.5" fill="#62DCC9" opacity="0.8" />
          </g>
        ))}
        <rect x="514" y="302" width="108" height="94" rx="10" fill="#0D222B" stroke="#173B47" />
        <text x="526" y="322" className="w-mono" fontSize="6.8" letterSpacing="1" fill="#7F9AA5">
          RECORDS / YEAR
        </text>
        {[22, 34, 26, 44, 38, 28, 18].map((h, i) => (
          <rect key={i} x={526 + i * 12} y={380 - h} width="6" height={h} rx="3" fill={i === 3 ? "#F4B25E" : "#2D7370"} opacity={i === 3 ? 0.95 : 0.8} />
        ))}
        <line x1="524" y1="382" x2="612" y2="382" stroke="#173B47" />
      </svg>
    );
  }

  if (kind === "souq") {
    return (
      <svg className="project-preview" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="640" height="420" fill="#F2E5D2" />
        <rect width="640" height="52" fill="#1B131F" />
        <text x="30" y="36" className="w-serif" fontSize="30" fill="#F7EAD5">
          souq
        </text>
        {[142, 184, 226].map((x, i) => (
          <rect key={x} x={x} y="24" width={i === 0 ? 28 : 20} height="4" rx="2" fill="#F7EAD5" opacity={i === 0 ? 0.85 : 0.45} />
        ))}
        <rect x="404" y="15" width="130" height="22" rx="11" fill="#2C2231" />
        <circle cx="418" cy="26" r="4.2" fill="none" stroke="#F7EAD5" strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="421.4" y1="29.4" x2="424.6" y2="32.6" stroke="#F7EAD5" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="432" y="24" width="58" height="4" rx="2" fill="#F7EAD5" opacity="0.28" />
        <circle cx="602" cy="26" r="15" fill="#F4B25E" />
        <path d="M593 27 L595.6 27 L598.2 34 L605 34" fill="none" stroke="#1B131F" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="600" cy="27" r="1.4" fill="#1B131F" />
        <circle cx="603.8" cy="31" r="1.4" fill="#1B131F" />

        <rect x="32" y="82" width="72" height="4" rx="2" fill="#B09A84" />
        <text x="32" y="136" className="w-serif" fontSize="42" fill="#2A1C21">
          Made by hand,
        </text>
        <text x="32" y="178" className="w-serif" fontSize="42" fontStyle="italic" fill="#A2563B">
          sent with care.
        </text>
        <circle cx="562" cy="128" r="48" fill="#E3D0B8" />
        <circle cx="562" cy="128" r="39" fill="#F7EAD5" stroke="#C9A660" strokeDasharray="2 5" strokeWidth="1.4" />
        <circle cx="562" cy="128" r="27" fill="#3D7A78" />
        <circle cx="562" cy="128" r="17" fill="#F2E5D2" opacity="0.65" />
        <circle cx="562" cy="128" r="5" fill="#3D7A78" />
        <text x="562" y="196" textAnchor="middle" className="w-mono" fontSize="7" letterSpacing="1.8" fill="#8C7A6C">
          EST. CAIRO
        </text>

        {[
          { x: 32, fill: "#F2D2A8", price: "EGP 480", kind: 0 },
          { x: 228, fill: "#D9E6E0", price: "EGP 260", kind: 1 },
          { x: 424, fill: "#E9D2D0", price: "EGP 720", kind: 2 },
        ].map((card) => (
          <g key={card.x}>
            <rect x={card.x} y="206" width="184" height="184" rx="14" fill="#FFF9EE" stroke="#E5D3BC" />
            <rect x={card.x + 10} y="216" width="164" height="100" rx="9" fill={card.fill} />
            {card.kind === 0 && (
              <>
                <path d={`M ${card.x + 58} 302 L ${card.x + 58} 258 A 34 34 0 0 1 ${card.x + 126} 258 L ${card.x + 126} 302 Z`} fill="#C2683F" />
                <path d={`M ${card.x + 72} 302 L ${card.x + 72} 262 A 20 20 0 0 1 ${card.x + 112} 262 L ${card.x + 112} 302 Z`} fill="#F2D2A8" opacity="0.55" />
                <rect x={card.x + 84} y="276" width="16" height="7" rx="3.5" fill="#FFE0A6" opacity="0.85" />
                <line x1={card.x + 84} y1="302" x2={card.x + 100} y2="302" stroke="#7C3B22" strokeWidth="2.4" />
                <rect x={card.x + 64} y="306" width="56" height="4" rx="2" fill="#8C4A2C" opacity="0.6" />
              </>
            )}
            {card.kind === 1 && (
              <>
                <circle cx={card.x + 92} cy="264" r="30" fill="#3D7A78" />
                <circle cx={card.x + 92} cy="264" r="19" fill="#F4E7D3" opacity="0.55" />
                <circle cx={card.x + 92} cy="264" r="6" fill="#3D7A78" />
                <path d="M 140 286 Q 152 276 160 282" fill="none" stroke="#3D7A78" strokeWidth="1.4" opacity="0.45" />
              </>
            )}
            {card.kind === 2 && (
              <>
                <polygon points={`${card.x + 92},228 ${card.x + 134},266 ${card.x + 92},304 ${card.x + 50},266`} fill="#B6564E" />
                <polygon points={`${card.x + 92},240 ${card.x + 118},266 ${card.x + 92},292 ${card.x + 66},266`} fill="none" stroke="#F4B25E" strokeWidth="1.8" opacity="0.8" />
                <polygon points={`${card.x + 92},252 ${card.x + 104},266 ${card.x + 92},280 ${card.x + 80},266`} fill="#F7EAD5" opacity="0.6" />
              </>
            )}
            <rect x={card.x + 14} y="330" width="76" height="5" rx="2.5" fill="#3D2E2E" />
            <rect x={card.x + 14} y="344" width="52" height="4" rx="2" fill="#8B7A72" />
            <text x={card.x + 14} y="374" className="w-mono" fontSize="10" fontWeight="600" fill="#5A3F2E">
              {card.price}
            </text>
            <circle cx={card.x + 152} cy="370" r="12" fill="#1C1420" />
            <path d={`M ${card.x + 147} 370 h10 M ${card.x + 152} 365 v10`} stroke="#F4B25E" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg className="project-preview" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="640" height="420" fill="#1B1126" />
      <ellipse cx="150" cy="240" rx="260" ry="200" fill="#FF8E7C" opacity="0.07" />
      <ellipse cx="560" cy="120" rx="180" ry="150" fill="#62DCC9" opacity="0.05" />
      <rect width="640" height="44" fill="#211530" />
      {[22, 40, 58].map((cx, i) => (
        <circle key={cx} cx={cx} cy="22" r="4.2" fill={["#FF8E7C", "#F7EAD5", "#9D87B0"][i]} opacity="0.85" />
      ))}
      <text x="82" y="26" className="w-mono" fontSize="7.8" letterSpacing="2" fill="#B7A5C6">
        KHATT / TYPE PLAYGROUND
      </text>
      <rect x="532" y="11" width="84" height="23" rx="11.5" fill="#2B1B3A" stroke="#FF8E7C" strokeOpacity="0.45" />
      <text x="546" y="26" className="w-mono" fontSize="7.6" letterSpacing="1.2" fill="#FFAE9F">
        Compare
      </text>

      <text x="22" y="294" className="w-serif" fontSize="232" letterSpacing="-8" fill="#F4EBDD">
        Aa
      </text>
      <text x="56" y="268" className="w-serif" fontSize="150" fontStyle="italic" fill="#FF8E7C" opacity="0.32">
        Aa
      </text>
      <rect x="32" y="342" width="280" height="1" fill="#F7EAD5" opacity="0.12" />
      <text x="32" y="360" className="w-mono" fontSize="7.4" letterSpacing="1.8" fill="#B7A5C6">
        DISPLAY / INSTRUMENT SERIF
      </text>
      {["A", "a", "R", "g", "Q", "&"].map((glyph, i) => (
        <g key={glyph}>
          <rect x={32 + i * 47} y="370" width="38" height="38" rx="9" fill="#2A1A36" stroke="#4A3358" strokeWidth="0.8" />
          <text x={51 + i * 47} y="396" textAnchor="middle" className="w-serif" fontSize="21" fill={i === 5 ? "#FF8E7C" : "#F4EBDD"}>
            {glyph}
          </text>
        </g>
      ))}

      <line x1="344" y1="62" x2="344" y2="400" stroke="#F7EAD5" strokeOpacity="0.1" />
      {[
        { label: "WEIGHT", value: "400", y: 92, fill: 0.62 },
        { label: "WIDTH", value: "100", y: 152, fill: 0.4 },
        { label: "OPTICAL SIZE", value: "48", y: 212, fill: 0.58 },
        { label: "TRACKING", value: "-2", y: 272, fill: 0.3 },
      ].map((slider) => (
        <g key={slider.label}>
          <text x="372" y={slider.y} className="w-mono" fontSize="7.6" letterSpacing="1.6" fill="#B7A5C6">
            {slider.label}
          </text>
          <text x="604" y={slider.y} textAnchor="end" className="w-mono" fontSize="7.6" fill="#F4EBDD" opacity="0.75">
            {slider.value}
          </text>
          <rect x="372" y={slider.y + 10} width="232" height="5" rx="2.5" fill="#33223F" />
          <rect x="372" y={slider.y + 10} width={232 * slider.fill} height="5" rx="2.5" fill="#FF8E7C" opacity="0.82" />
          <circle cx={372 + 232 * slider.fill} cy={slider.y + 12.5} r="9" fill="#F4EBDD" />
          <circle cx={372 + 232 * slider.fill} cy={slider.y + 12.5} r="3" fill="#FF8E7C" />
        </g>
      ))}
      <text x="372" y="354" className="w-serif" fontSize="22" fontStyle="italic" fill="#F4EBDD" opacity="0.86">
        Type is a playground.
      </text>
      <rect x="372" y="370" width="190" height="4" rx="2" fill="#4A3358" />
      <rect x="372" y="382" width="142" height="4" rx="2" fill="#3A2848" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Archive                                                            */
/* ------------------------------------------------------------------ */

export default function Archive() {
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  // Reveal-on-scroll lives in React state (not on the DOM node) so a card that
  // re-renders — e.g. when its case note opens — never loses its visible state.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const ids = nodes.map((node) => node.dataset.reveal ?? "").filter(Boolean);
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setRevealed(new Set(ids));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const hits = entries.filter((entry) => entry.isIntersecting).map((entry) => (entry.target as HTMLElement).dataset.reveal ?? "");
        if (!hits.length) return;
        setRevealed((prev) => {
          const next = new Set(prev);
          hits.forEach((id) => next.add(id));
          return next;
        });
        entries.forEach((entry) => {
          if (entry.isIntersecting) observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const rv = (id: string) => (revealed.has(id) ? " is-visible" : "");

  const year = new Date().getFullYear();

  return (
    <section id="archive" ref={rootRef} className="archive" aria-labelledby="archive-title" tabIndex={-1}>
      <div className="archive__inner">
        {/* heading */}
        <header className={`archive-hero reveal${rv("hero")}`} data-reveal="hero">
          <div>
            <p className="section-kicker">
              End of flight <span aria-hidden="true">/</span> case notes
            </p>
            <h2 id="archive-title" className="archive-title">
              The work behind <em>the world.</em>
            </h2>
          </div>
          <div className="archive-hero__side">
            <p>
              A GIS degree, 3+ years of building for the web, and an eye for
              interfaces people actually enjoy using. Here is how a few of those
              ideas took shape — concept, design and code, all mine.
            </p>
            <div className="archive-hero__actions">
              <button type="button" className="btn btn--primary" onClick={() => jumpToScene(0)}>
                Replay the flight <ArrowUp />
              </button>
              <button type="button" className="btn btn--ghost" onClick={scrollToTop}>
                Back to top <ArrowUp />
              </button>
            </div>
          </div>
        </header>

        {/* selected work */}
        <div className="projects-grid" aria-label="Selected projects">
          {PROJECTS.map((project, i) => {
            const open = openId === project.id;
            return (
              <article
                key={project.id}
                id={`work-${project.id}`}
                className={`project-card project-card--${project.preview} reveal${rv(`card-${project.id}`)}${open ? " is-open" : ""}`}
                data-reveal={`card-${project.id}`}
                style={{ transitionDelay: `${(i % 3) * 70}ms` }}
              >
                <div className="project-card__preview">
                  <ProjectPreview kind={project.preview} />
                  <span className="project-card__badge">{project.index}</span>
                </div>
                <div className="project-card__body">
                  <p className="project-meta">
                    <span>{project.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.kind}</span>
                  </p>
                  <div className="project-card__heading">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-kicker">{project.kicker}</p>
                  </div>
                  <p className="project-summary">{project.summary}</p>
                  <div className="project-foot">
                    <ul className="tag-list" aria-label={`${project.title} stack`}>
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="project-toggle"
                      aria-expanded={open}
                      aria-controls={`${project.id}-details`}
                      onClick={() => setOpenId(open ? null : project.id)}
                    >
                      {open ? "Close case note" : "Read case note"}
                      <span className="project-toggle__icon" aria-hidden="true">
                        {open ? "−" : "+"}
                      </span>
                    </button>
                  </div>
                </div>
                <div id={`${project.id}-details`} className="project-details" hidden={!open}>
                  <div className="project-details__grid">
                    <div>
                      <h4>The brief</h4>
                      <p>{project.brief}</p>
                    </div>
                    <div>
                      <h4>How it was built</h4>
                      <ul>
                        {project.build.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="project-details__note">
                    Role — design &amp; frontend · Scope — concept, UI, build · Stack —{" "}
                    {project.stack.join(", ")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* overflow strip */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
              <span key={`${word}-${i}`}>
                {word}
                <i />
              </span>
            ))}
          </div>
        </div>

        {/* path */}
        <section className="path" aria-labelledby="path-title">
          <div className={`path__head reveal${rv("path-head")}`} data-reveal="path-head">
            <p className="section-kicker">The path here</p>
            <h2 id="path-title" className="archive-subtitle">
              Three years of building, <em>one degree in seeing.</em>
            </h2>
          </div>
          <div className="path-grid">
            <article className={`path-card reveal${rv("path-exp")}`} data-reveal="path-exp">
              <p className="path-card__label">Experience</p>
              <p className="path-card__stat">
                3<i>+</i>
                <span>years</span>
              </p>
              <h3>Frontend developer, end to end</h3>
              <p>
                I&apos;ve spent the last three-plus years turning designs and data into
                fast, inclusive interfaces. That means component systems, careful state,
                real responsiveness and the small details that make a screen feel
                considered.
              </p>
              <ul className="path-tags" aria-label="Day-to-day focus">
                <li>React</li>
                <li>TypeScript</li>
                <li>Tailwind</li>
                <li>Accessibility</li>
              </ul>
            </article>
            <article className={`path-card path-card--education reveal${rv("path-edu")}`} data-reveal="path-edu" style={{ transitionDelay: "90ms" }}>
              <p className="path-card__label">Education</p>
              <p className="path-card__stat">
                2019
                <span>graduated</span>
              </p>
              <h3>{PROFILE.education.school}</h3>
              <p>
                {PROFILE.education.field}. Reading landscapes, layers and systems taught
                me how to make sense of complexity — a habit I bring to every interface
                I build.
              </p>
              <ul className="path-tags" aria-label="Foundation">
                <li>GIS</li>
                <li>Cartography</li>
                <li>Systems thinking</li>
              </ul>
            </article>
          </div>
        </section>

        {/* contact */}
        <section id="say-hello" className={`archive-contact reveal${rv("contact")}`} data-reveal="contact" aria-labelledby="hello-title">
          <p className="section-kicker">Say hello</p>
          <h2 id="hello-title" className="archive-contact__title">
            Have a role or an idea? <em>Let&apos;s make it real.</em>
          </h2>
          <div className="archive-contact__row">
            <a className="archive-contact__mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
              <ArrowUpRight size={22} />
            </a>
            <CopyEmailButton />
          </div>
          <p className="archive-contact__meta">
            {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
          </p>
        </section>
      </div>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <p>
              <strong>{PROFILE.name}</strong>
              <span>
                {PROFILE.role} · {PROFILE.location}
              </span>
            </p>
          </div>
          <nav className="site-footer__nav" aria-label="Footer">
            <button type="button" onClick={() => jumpToScene(0)}>
              Home
            </button>
            <button type="button" onClick={() => jumpToScene(1)}>
              About
            </button>
            <button type="button" onClick={() => jumpToScene(2)}>
              Toolbox
            </button>
            <button type="button" onClick={() => jumpToScene(4)}>
              Work
            </button>
            <button type="button" onClick={() => jumpToScene(5)}>
              Contact
            </button>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </nav>
          <div className="site-footer__meta">
            <span>© {year} {PROFILE.name}</span>
            <span>Built with React, TypeScript, Tailwind CSS &amp; a lot of SVG.</span>
            <button type="button" className="site-footer__top" onClick={scrollToTop}>
              Back to top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
