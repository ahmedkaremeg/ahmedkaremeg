import { useEffect, useRef, useState } from "react";
import {
  MARQUEE_WORDS,
  PROFILE,
  PROJECTS,
  type PreviewKind,
} from "../data/portfolio";
import { jumpToScene, prefersReducedMotion, scrollToTop } from "../lib/navigation";
import { CopyEmailButton, ElsewhereLinks } from "./WorldFlight";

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
  if (kind === "xpo") {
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
          XPO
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
          XPO
        </text>
        <text x="174" y="96" className="w-mono" fontSize="7.6" letterSpacing="1.8" fill="#7F9AA5">
          CAFE MANAGEMENT / CAIRO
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
          FLOOR 1 / DEVICES
        </text>
        <circle cx="455" cy="138" r="3" fill="#F4B25E" />
        <text x="472" y="141" textAnchor="end" className="w-mono" fontSize="7" fill="#F4B25E">
          27 devices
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
          { y: 122, label: "DEVICES", value: "27", bar: "62%" },
          { y: 212, label: "SESSIONS TODAY", value: "148", bar: "38%" },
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
          TAKINGS / WEEK
        </text>
        {[22, 34, 26, 44, 38, 28, 18].map((h, i) => (
          <rect key={i} x={526 + i * 12} y={380 - h} width="6" height={h} rx="3" fill={i === 3 ? "#F4B25E" : "#2D7370"} opacity={i === 3 ? 0.95 : 0.8} />
        ))}
        <line x1="524" y1="382" x2="612" y2="382" stroke="#173B47" />
      </svg>
    );
  }

  if (kind === "till") {
    return (
      <svg className="project-preview" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="640" height="420" fill="#07130F" />
        <rect width="640" height="46" fill="#0A1E19" />
        {[26, 44, 62].map((cx, i) => (
          <circle key={cx} cx={cx} cy="23" r="4.6" fill={["#FF8E7C", "#F4B25E", "#62DCC9"][i]} opacity="0.9" />
        ))}
        <text x="96" y="27" className="w-mono" fontSize="8.6" letterSpacing="2.2" fill="#8FC9B6">
          XPO TILL / SHIFT 02
        </text>
        <rect x="444" y="14" width="164" height="18" rx="9" fill="#102B24" stroke="#62DCC9" strokeOpacity="0.4" />
        <circle cx="458" cy="23" r="3" fill="#F4B25E" />
        <text x="468" y="26" className="w-mono" fontSize="6.8" letterSpacing="1.1" fill="#CFEDE7">
          OFFLINE / 12 QUEUED
        </text>

        {/* devices */}
        <rect x="0" y="46" width="196" height="374" fill="#091B16" />
        <line x1="196" y1="46" x2="196" y2="420" stroke="#14332B" />
        <text x="20" y="74" className="w-mono" fontSize="7" letterSpacing="1.8" fill="#6F8C83">
          DEVICES / 12
        </text>
        {[
          { name: "PC 01", time: "00:42:10", live: true },
          { name: "PC 07", time: "01:42:18", live: true },
          { name: "PC 08", time: "00:12:04", live: true },
          { name: "PC 11", time: "PAUSED", live: false },
        ].map((device, i) => (
          <g key={device.name}>
            <rect
              x="14"
              y={92 + i * 50}
              width="168"
              height="42"
              rx="9"
              fill={i === 1 ? "#10302A" : "#0D241E"}
              stroke={i === 1 ? "#62DCC9" : "#173A31"}
              strokeOpacity={i === 1 ? 0.5 : 1}
            />
            <circle cx="32" cy={113 + i * 50} r="4" fill={device.live ? "#62DCC9" : "#4A635B"} />
            <text x="46" y={110 + i * 50} className="w-mono" fontSize="8.6" fill="#F7EAD5">
              {device.name}
            </text>
            <text x="46" y={124 + i * 50} className="w-mono" fontSize="7.6" fill={device.live ? "#62DCC9" : "#6F8C83"}>
              {device.time}
            </text>
          </g>
        ))}
        <rect x="14" y="330" width="168" height="58" rx="10" fill="#0D241E" stroke="#173A31" />
        <text x="28" y="352" className="w-mono" fontSize="6.8" letterSpacing="1.2" fill="#6F8C83">
          SYNC
        </text>
        <rect x="28" y="362" width="140" height="4" rx="2" fill="#173A31" />
        <rect x="28" y="362" width="88" height="4" rx="2" fill="#62DCC9" opacity="0.8" />
        <text x="28" y="380" className="w-mono" fontSize="6.4" fill="#8FC9B6">
          WAITING FOR NETWORK
        </text>

        {/* session */}
        <rect x="212" y="70" width="214" height="196" rx="14" fill="#0C231D" stroke="#1B3C34" />
        <text x="232" y="96" className="w-mono" fontSize="6.8" letterSpacing="1.6" fill="#6F8C83">
          PC 07 / RUNNING
        </text>
        <text x="232" y="140" className="w-mono" fontSize="25" fontWeight="700" letterSpacing="1" fill="#F7EAD5">
          01:42:18
        </text>
        <text x="232" y="162" className="w-mono" fontSize="6.6" fill="#6F8C83">
          RATE EGP 12 / HOUR
        </text>
        <text x="232" y="192" className="w-mono" fontSize="6.8" letterSpacing="1.4" fill="#6F8C83">
          TOTAL
        </text>
        <text x="232" y="214" className="w-mono" fontSize="17" fontWeight="700" fill="#F4B25E">
          EGP 36.00
        </text>
        <rect x="232" y="228" width="86" height="26" rx="13" fill="#62DCC9" />
        <text x="275" y="245" textAnchor="middle" className="w-mono" fontSize="7" fontWeight="700" letterSpacing="1.2" fill="#06201B">
          STOP
        </text>
        <rect x="326" y="228" width="86" height="26" rx="13" fill="none" stroke="#62DCC9" strokeOpacity="0.5" />
        <text x="369" y="245" textAnchor="middle" className="w-mono" fontSize="7" letterSpacing="1.2" fill="#CFEDE7">
          EXTEND
        </text>

        {/* takings */}
        <rect x="212" y="282" width="214" height="106" rx="12" fill="#0C231D" stroke="#1B3C34" />
        <text x="230" y="304" className="w-mono" fontSize="6.6" letterSpacing="1.4" fill="#6F8C83">
          TAKINGS TODAY
        </text>
        <text x="230" y="330" className="w-mono" fontSize="18" fontWeight="700" fill="#F7EAD5">
          EGP 1,284
        </text>
        {[16, 24, 18, 30, 22, 34, 26].map((h, i) => (
          <rect key={i} x={230 + i * 26} y={374 - h} width="10" height={h} rx="5" fill={i === 5 ? "#F4B25E" : "#2D7370"} opacity={i === 5 ? 0.95 : 0.8} />
        ))}
        <line x1="228" y1="376" x2="410" y2="376" stroke="#173A31" />

        {/* keypad */}
        <rect x="440" y="70" width="176" height="318" rx="14" fill="#0C231D" stroke="#1B3C34" />
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "00"].map((key, i) => (
          <g key={key}>
            <rect x={456 + (i % 3) * 54} y={88 + Math.floor(i / 3) * 46} width="44" height="36" rx="9" fill="#123028" stroke="#1B4A3F" />
            <text x={478 + (i % 3) * 54} y={111 + Math.floor(i / 3) * 46} textAnchor="middle" className="w-mono" fontSize="11" fill="#CFEDE7">
              {key}
            </text>
          </g>
        ))}
        <rect x="456" y="322" width="144" height="42" rx="21" fill="#F4B25E" />
        <text x="528" y="348" textAnchor="middle" className="w-mono" fontSize="8.4" fontWeight="700" letterSpacing="1.4" fill="#10151F">
          CASH OUT
        </text>
      </svg>
    );
  }

  if (kind === "dekkani") {
    return (
      <svg className="project-preview" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="640" height="420" fill="#08131A" />
        <rect width="640" height="46" fill="#0B212C" />
        {[26, 44, 62].map((cx, i) => (
          <circle key={cx} cx={cx} cy="23" r="4.6" fill={["#FF8E7C", "#F4B25E", "#62DCC9"][i]} opacity="0.9" />
        ))}
        <rect x="92" y="15" width="214" height="16" rx="8" fill="#123441" />
        <circle cx="107" cy="23" r="3.6" fill="#62DCC9" opacity="0.7" />
        <text x="118" y="26" className="w-mono" fontSize="7" letterSpacing="1" fill="#9BD8CE" opacity="0.85">
          DEKKANI / STORE EDITOR
        </text>
        <rect x="508" y="13" width="46" height="20" rx="10" fill="#123441" />
        <text x="531" y="27" textAnchor="middle" className="w-mono" fontSize="7" letterSpacing="1" fill="#F7EAD5">
          AR / EN
        </text>
        <rect x="566" y="13" width="58" height="20" rx="10" fill="#62DCC9" />
        <text x="595" y="27" textAnchor="middle" className="w-mono" fontSize="7" fontWeight="700" letterSpacing="1" fill="#08131A">
          PUBLISH
        </text>

        {/* widget palette */}
        <rect x="0" y="46" width="96" height="374" fill="#0A1F28" />
        <line x1="96" y1="46" x2="96" y2="420" stroke="#16323D" />
        <text x="16" y="72" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#6E8C98">
          WIDGETS
        </text>
        {[0, 1, 2, 3].map((row) =>
          [0, 1].map((col) => (
            <g key={`${row}-${col}`} transform={`translate(${14 + col * 40} ${84 + row * 38})`}>
              <rect width="32" height="28" rx="7" fill="#0F2C36" stroke="#1B3C49" />
              <rect x="8" y="8" width="16" height="4" rx="2" fill={row === 0 && col === 0 ? "#62DCC9" : "#3E5F6C"} />
              <rect x="8" y="15" width="11" height="3" rx="1.5" fill="#2E4C57" />
              <rect x="8" y="20" width="14" height="3" rx="1.5" fill="#2E4C57" />
            </g>
          )),
        )}

        {/* drag ghost from the palette onto the canvas */}
        <path d="M 90 104 C 118 116 126 150 140 186" fill="none" stroke="#F4B25E" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 4" />
        <rect x="132" y="176" width="34" height="24" rx="5" fill="#F4B25E" opacity="0.22" stroke="#F4B25E" strokeOpacity="0.6" strokeDasharray="3 3" />

        {/* the storefront being built */}
        <rect x="112" y="62" width="386" height="344" rx="8" fill="#F4E7D3" />
        <rect x="112" y="62" width="386" height="40" rx="8" fill="#1C1420" />
        <rect x="112" y="94" width="386" height="8" fill="#1C1420" />
        <text x="128" y="88" className="w-serif" fontSize="15" letterSpacing="1" fill="#F7EAD5">
          AL HARA
        </text>
        {[190, 214, 238].map((x) => (
          <rect key={x} x={x} y="77" width="22" height="4" rx="2" fill="#8C7B72" opacity="0.7" />
        ))}
        <circle cx="468" cy="80" r="7" fill="none" stroke="#F7EAD5" strokeOpacity="0.55" />
        <circle cx="476" cy="74" r="3" fill="#F4B25E" />

        <text x="128" y="132" className="w-serif" fontSize="23" fill="#241B12">
          Fresh roasted,
        </text>
        <text x="128" y="158" className="w-serif" fontSize="23" fontStyle="italic" fill="#A2563B">
          every week.
        </text>
        <rect x="128" y="172" width="82" height="19" rx="9.5" fill="#1C1420" />
        <text x="169" y="185" textAnchor="middle" className="w-mono" fontSize="6" letterSpacing="1.2" fill="#F4B25E">
          SHOP NOW
        </text>
        <rect x="386" y="126" width="98" height="65" rx="6" fill="#E3CDB0" />
        <circle cx="435" cy="158" r="17" fill="#8C5A3C" />
        <circle cx="435" cy="158" r="8" fill="#F4E7D3" opacity="0.5" />

        {[
          { x: 128, fill: "#F2D2A8", accent: "#C2683F" },
          { x: 258, fill: "#D9E6E0", accent: "#3D7A78" },
          { x: 388, fill: "#E9D2D0", accent: "#B6564E" },
        ].map((card) => (
          <g key={card.x}>
            <rect x={card.x} y="212" width="96" height="104" rx="6" fill="#FFF9EE" stroke="#E5D3BC" />
            <rect x={card.x + 6} y="218" width="84" height="50" rx="4" fill={card.fill} />
            <circle cx={card.x + 48} cy="243" r="14" fill={card.accent} opacity="0.85" />
            <circle cx={card.x + 48} cy="243" r="6" fill="#F4E7D3" opacity="0.55" />
            <rect x={card.x + 6} y="276" width="56" height="4" rx="2" fill="#3D2E2E" />
            <rect x={card.x + 6} y="285" width="38" height="3" rx="1.5" fill="#8B7A72" />
            <text x={card.x + 6} y="304" className="w-mono" fontSize="7" fill="#5A3F2E">
              EGP 320
            </text>
            <circle cx={card.x + 80} cy="300" r="6" fill="#1C1420" />
            <path d={`M ${card.x + 77} 300 L ${card.x + 83} 300 M ${card.x + 80} 297 L ${card.x + 80} 303`} stroke="#F4B25E" strokeWidth="1" strokeLinecap="round" />
          </g>
        ))}

        <rect x="128" y="336" width="176" height="26" rx="13" fill="#1C1420" opacity="0.9" />
        <circle cx="143" cy="349" r="6.5" fill="none" stroke="#62DCC9" strokeWidth="1.4" />
        <path d="M 140 349 L 142.4 351.6 L 146.4 346.6" fill="none" stroke="#62DCC9" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="156" y="352" className="w-mono" fontSize="6.6" letterSpacing="1" fill="#F7EAD5">
          CASH ON DELIVERY
        </text>
        <rect x="128" y="372" width="120" height="4" rx="2" fill="#D8C4A8" />
        <rect x="128" y="382" width="86" height="4" rx="2" fill="#D8C4A8" />

        {/* inspector */}
        <rect x="504" y="46" width="136" height="374" fill="#0A1C24" />
        <line x1="504" y1="46" x2="504" y2="420" stroke="#16323D" />
        <text x="520" y="72" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#6E8C98">
          THEME
        </text>
        {["#62DCC9", "#F4B25E", "#FF8E7C", "#F7EAD5"].map((fill, i) => (
          <g key={fill}>
            <circle cx={532 + i * 26} cy="94" r="9" fill={fill} opacity={i === 1 ? 1 : 0.55} />
            {i === 1 ? <circle cx={532 + i * 26} cy="94" r="13" fill="none" stroke="#F4B25E" strokeOpacity="0.5" /> : null}
          </g>
        ))}
        <text x="520" y="128" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#6E8C98">
          FONT
        </text>
        {[0, 1].map((row) => (
          <g key={row}>
            <rect x="520" y={138 + row * 22} width="104" height="16" rx="5" fill="#0F2C36" stroke={row === 0 ? "#62DCC9" : "#1B3C49"} strokeOpacity={row === 0 ? 0.6 : 1} />
            <rect x="527" y={144 + row * 22} width={row === 0 ? 44 : 34} height="4" rx="2" fill={row === 0 ? "#9BD8CE" : "#3E5F6C"} />
          </g>
        ))}
        <text x="520" y="200" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#6E8C98">
          RTL
        </text>
        <rect x="584" y="188" width="40" height="17" rx="8.5" fill="#10323D" stroke="#62DCC9" strokeOpacity="0.5" />
        <circle cx="612" cy="196.5" r="6" fill="#62DCC9" />
        <text x="520" y="234" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#6E8C98">
          CURRENCY
        </text>
        <rect x="520" y="244" width="104" height="16" rx="5" fill="#0F2C36" stroke="#1B3C49" />
        <text x="527" y="255" className="w-mono" fontSize="6" fill="#9BD8CE">
          EGP
        </text>
        <text x="610" y="255" textAnchor="end" className="w-mono" fontSize="6" fill="#3E5F6C">
          v
        </text>
        <rect x="520" y="286" width="104" height="1" fill="#16323D" />
        <text x="520" y="306" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#6E8C98">
          DASHBOARDS
        </text>
        {["PLATFORM", "MERCHANT", "CUSTOMER"].map((label, i) => (
          <g key={label}>
            <rect x="520" y={314 + i * 22} width="104" height="16" rx="5" fill="#0F2C36" stroke="#1B3C49" />
            <circle cx="530" cy={322 + i * 22} r="2.6" fill={["#62DCC9", "#F4B25E", "#FF8E7C"][i]} />
            <text x="539" y={325 + i * 22} className="w-mono" fontSize="5.6" letterSpacing="0.6" fill="#8FA3BD">
              {label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg className="project-preview" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="640" height="420" fill="#050810" />
      <ellipse cx="470" cy="150" rx="230" ry="180" fill="#F4B25E" opacity="0.07" />
      <rect width="640" height="40" fill="#080E1B" />
      {[22, 40, 58].map((cx, i) => (
        <circle key={cx} cx={cx} cy="20" r="4.2" fill={["#FF8E7C", "#F4B25E", "#62DCC9"][i]} opacity="0.85" />
      ))}
      <rect x="86" y="12" width="196" height="16" rx="8" fill="#101A2C" />
      <text x="100" y="23" className="w-mono" fontSize="6.6" letterSpacing="0.8" fill="#8FA3BD">
        ahmedkaremeg.vercel.app
      </text>
      <text x="600" y="24" textAnchor="end" className="w-mono" fontSize="6.4" letterSpacing="1.4" fill="#5E6E86">
        AK
      </text>

      {/* the skyline */}
      {[
        { x: 318, w: 44, h: 78 },
        { x: 366, w: 56, h: 124 },
        { x: 428, w: 38, h: 66 },
        { x: 470, w: 62, h: 146 },
        { x: 538, w: 42, h: 100 },
        { x: 584, w: 56, h: 128 },
      ].map((b) => (
        <g key={b.x}>
          <rect x={b.x} y={300 - b.h} width={b.w} height={b.h + 120} fill="#0F1D31" />
          {[0, 1, 2].map((row) =>
            [0, 1].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={b.x + 8 + col * 16}
                y={300 - b.h + 14 + row * 18}
                width="6"
                height="6"
                rx="1"
                fill={(row + col + b.x) % 3 === 0 ? "#F4B25E" : "#62DCC9"}
                opacity={(row + col + b.x) % 3 === 0 ? 0.8 : 0.3}
              />
            )),
          )}
        </g>
      ))}
      <circle cx="470" cy="118" r="26" fill="#F7EAD5" opacity="0.92" />
      <circle cx="483" cy="108" r="24" fill="#050810" />

      {/* the gate */}
      <path d="M 196 420 L 196 252 Q 196 190 250 176 Q 304 190 304 252 L 304 420 Z" fill="#0B1830" stroke="#1E3557" />
      <path d="M 214 420 L 214 260 Q 214 212 250 202 Q 286 212 286 260 L 286 420 Z" fill="#F4B25E" opacity="0.16" />
      <rect x="150" y="404" width="200" height="16" fill="#081221" />

      {/* copy */}
      <text x="36" y="118" className="w-mono" fontSize="6.6" letterSpacing="2" fill="#F4B25E" opacity="0.8">
        01 / 06 / HOME
      </text>
      <text x="34" y="176" className="w-serif" fontSize="56" fill="#F7EAD5">
        Ahmed
      </text>
      <text x="34" y="226" className="w-serif" fontSize="56" fontStyle="italic" fill="#F4B25E">
        Karem.
      </text>
      <text x="36" y="258" className="w-serif" fontSize="15" fill="#D7E0EC">
        I build interfaces that feel like places.
      </text>
      <rect x="36" y="274" width="184" height="3" rx="1.5" fill="#1B2A42" />
      <rect x="36" y="284" width="142" height="3" rx="1.5" fill="#1B2A42" />

      {/* route */}
      <line x1="36" y1="374" x2="240" y2="374" stroke="#F4B25E" strokeOpacity="0.32" />
      {[36, 77, 118, 159, 200, 240].map((x, i) => (
        <circle key={x} cx={x} cy="374" r={i === 0 ? 4 : 2.4} fill={i === 0 ? "#F4B25E" : "#2A3E5C"} />
      ))}
      <text x="36" y="396" className="w-mono" fontSize="5.8" letterSpacing="1.4" fill="#5E6E86">
        SCROLL TO TAKE OFF
      </text>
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
              A frontend developer in Cairo, an eye for interfaces people actually
              enjoy using, and a product running in a real cafe. Here is how four
              of those ideas took shape — design and code, all mine.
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
                    {project.href ? (
                      <>
                        <span aria-hidden="true">/</span>
                        <a className="project-meta__link" href={project.href} target="_blank" rel="noreferrer">
                          Live site
                          <ArrowUpRight size={9} />
                        </a>
                      </>
                    ) : null}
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
              A degree in one thing, <em>a craft in another.</em>
            </h2>
          </div>
          <div className="path-grid">
            <article className={`path-card reveal${rv("path-exp")}`} data-reveal="path-exp">
              <p className="path-card__label">Experience</p>
              <p className="path-card__stat">
                Live
                <span>product</span>
              </p>
              <h3>Frontend developer, end to end</h3>
              <p>
                I design and build the whole thing: the interface, the data behind it,
                and the parts nobody sees. XPO runs in a working internet cafe, and I
                keep shipping into it — component systems, careful state, real
                responsiveness, the details that make a screen feel considered.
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
                {PROFILE.education.year}
                <span>graduated</span>
              </p>
              <h3>{PROFILE.education.school}</h3>
              <p>
                Graduated {PROFILE.education.year}. Studying systems and structure
                taught me how to make sense of complexity — a habit I bring to every
                interface I build.
              </p>
              <ul className="path-tags" aria-label="Foundation">
                <li>Research</li>
                <li>Structure</li>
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
            <a className="archive-contact__mail archive-contact__mail--phone" href={`tel:${PROFILE.phoneHref}`}>
              {PROFILE.phone}
            </a>
            <CopyEmailButton />
          </div>
          <ElsewhereLinks className="elsewhere--archive" />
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
            <a href={`tel:${PROFILE.phoneHref}`}>Phone</a>
            <a href="https://github.com/ahmedkaremeg" target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/ahmedkaremeg" target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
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
