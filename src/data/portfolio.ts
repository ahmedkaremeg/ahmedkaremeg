export type SceneId =
  | "home"
  | "about"
  | "toolbox"
  | "journey"
  | "work"
  | "contact";

export type CopySide = "left" | "right";

export interface SceneDef {
  id: SceneId;
  label: string;
  /** World-space x of the scene's centre. The panorama uses a 2000-unit beat. */
  x: number;
  copySide: CopySide;
}

export const SCENES: readonly SceneDef[] = [
  { id: "home", label: "Home", x: 0, copySide: "left" },
  { id: "about", label: "About", x: 2000, copySide: "right" },
  { id: "toolbox", label: "Toolbox", x: 4000, copySide: "left" },
  { id: "journey", label: "Journey", x: 6000, copySide: "right" },
  { id: "work", label: "Work", x: 8000, copySide: "left" },
  { id: "contact", label: "Contact", x: 10000, copySide: "right" },
] as const;

export const PROFILE = {
  name: "Ahmed Karem",
  shortName: "AK",
  role: "Frontend Developer",
  age: 25,
  location: "Cairo, Egypt",
  coordinates: "30.0444° N, 31.2357° E",
  email: "ahmedkaremofficial@gmail.com",
  phone: "+20 112 414 5507",
  phoneHref: "+201124145507",
  education: {
    school: "Faculty of Arts, Tanta University",
    year: "2023",
  },
  stack: ["HTML", "JavaScript", "CSS", "Tailwind", "React", "TypeScript"],
} as const;

export interface ProfileLink {
  label: string;
  href: string;
  icon: "github" | "linkedin";
}

/** Only profiles confirmed to be his and reachable. */
export const LINKS: readonly ProfileLink[] = [
  { label: "GitHub", href: "https://github.com/ahmedkaremeg", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmedkaremeg", icon: "linkedin" },
] as const;

export interface Skill {
  name: string;
  line: string;
}

export const SKILLS: readonly Skill[] = [
  { name: "HTML", line: "Semantic, accessible structure" },
  { name: "JavaScript", line: "Modern ES, async flows & APIs" },
  { name: "CSS", line: "Layout, motion & responsive systems" },
  { name: "Tailwind", line: "Design tokens, utility-first UI" },
  { name: "React", line: "Hooks, state & component architecture" },
  { name: "TypeScript", line: "Typed, predictable, safer code" },
] as const;

/** The wider stack: built with, understood, not the daily driver. */
export const TOOLS: readonly Skill[] = [
  { name: "Next.js", line: "App router, server deploys" },
  { name: "Prisma", line: "Typed schema, migrations" },
  { name: "PostgreSQL", line: "Tables, queries, indexes" },
  { name: "Rust", line: "The core of the offline till" },
  { name: "Tauri", line: "Desktop shell for the till" },
  { name: "Electron", line: "The earlier till shell" },
  { name: "Git", line: "Branches and commits daily" },
] as const;

export interface Milestone {
  year: string;
  title: string;
  line: string;
}

export const MILESTONES: readonly Milestone[] = [
  {
    year: "2022",
    title: "Building for the web",
    line: "Started writing interfaces with HTML, CSS, JavaScript and React.",
  },
  {
    year: "2023",
    title: "Graduated",
    line: "Faculty of Arts, Tanta University.",
  },
  {
    year: "Now",
    title: "Shipping a real product",
    line: "25, based in Cairo. XPO runs in a working internet cafe, and I am open to remote work.",
  },
] as const;

export type PreviewKind = "xpo" | "till" | "dekkani" | "site";

export interface Project {
  id: string;
  index: string;
  title: string;
  kicker: string;
  year: string;
  kind: string;
  accent: string;
  summary: string;
  brief: string;
  build: readonly string[];
  stack: readonly string[];
  /** Public link, only where the site itself is live and confirmed. */
  href?: string;
  preview: PreviewKind;
}

export const PROJECTS: readonly Project[] = [
  {
    id: "xpo",
    index: "01",
    title: "XPO",
    kicker: "Software for internet cafes",
    year: "2026",
    kind: "Product",
    accent: "#62DCC9",
    summary:
      "Management software for internet cafes and gaming lounges: devices, sessions, shifts, sales and staff — in Arabic and English.",
    brief:
      "An internet cafe runs on timers, shifts and small money decisions. The brief: one system a cashier can run at two in the morning, in Arabic or English, across several branches at once.",
    build: [
      "Bilingual Arabic and English with real RTL — every screen, form and receipt flips, not just the text.",
      "Multi-branch accounts: each branch keeps its own devices, sessions, shifts and staff.",
      "Devices and sessions, shifts, reporting, point of sale, cameras, and roles for the owner, the shop owner and the employee.",
      "Subscription plans, trials and renewals, so a shop can sign up and start without me.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    preview: "xpo",
  },
  {
    id: "xpo-till",
    index: "02",
    title: "XPO Till",
    kicker: "The cashier that works offline",
    year: "2026",
    kind: "Product",
    accent: "#F4B25E",
    summary:
      "The offline-first cashier for XPO: a Windows desktop app that keeps taking sessions and sales with no internet, then syncs when the line comes back.",
    brief:
      "A cafe loses money the moment the connection drops and the till stops. The brief: a cashier that never waits for the network, and a licence tied to the machine it runs on.",
    build: [
      "Rust core inside a Tauri shell: a small native app, not a browser tab.",
      "Local-first data — sessions and sales are written on the machine and reconciled with the server when it reconnects.",
      "Per-device licensing, so a till copy cannot be carried to another machine.",
      "One screen a cashier can learn in a shift: start, stop, extend, take payment.",
    ],
    stack: ["Rust", "Tauri", "TypeScript"],
    preview: "till",
  },
  {
    id: "dekkani",
    index: "03",
    title: "Dekkani",
    kicker: "One clothing store, two languages",
    year: "2026",
    kind: "Product",
    accent: "#F4B25E",
    href: "https://dekkani.vercel.app",
    summary:
      "A bilingual storefront for a single clothing brand: sixteen pieces across five categories, Arabic and English with real RTL, prices in Egyptian pounds by default and a country switcher for seven more markets. The shopping flow runs on the device, from quick view and compare to an account with order history, points and cashback, and a cash-on-delivery checkout.",
    brief:
      "Clothing here is browsed on a phone, in Arabic, and paid for at the door. The brief: one store that reads natively in both languages, shows the price in the buyer's own currency and ships to their country, and takes the order without a payment gateway in the way.",
    build: [
      "Arabic and English with real RTL: the direction flips through the whole store, not just the words.",
      "Egyptian pounds by default, with a country switcher that changes currency and shipping for Saudi Arabia, the UAE, Kuwait, Qatar, the US, the UK and Germany.",
      "A full shopping flow held on the device: buy now or add to cart, a quick-view sheet instead of a page jump, a wishlist, and a compare table for up to four pieces.",
      "A customer account with order history, points and cashback (one point per 20 EGP, 1% back at the next checkout) and star reviews that show their average on the product card.",
      "Sixteen pieces across five categories, a discount badge worked out from the old and new price, an out-of-stock state and a dark mode, with no backend behind any of it.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Vercel"],
    preview: "dekkani",
  },
  {
    id: "portfolio",
    index: "04",
    title: "This portfolio",
    kicker: "A page you fly through",
    year: "2026",
    kind: "This site",
    accent: "#FF8E7C",
    summary:
      "A one-page portfolio you fly through: a scroll-driven camera over a hand-drawn Cairo skyline, every scene drawn as SVG in React.",
    brief:
      "Most portfolios are a list of cards. The brief: make the page itself the proof — a world you move through, that still reads well on a phone and from a keyboard.",
    build: [
      "One continuous panorama drawn as inline SVG: no images, no canvas, no assets to load.",
      "Scroll position drives a camera along a curve, with a fitted view for every stop on phones.",
      "Accessible underneath the spectacle: skip link, real headings, inert off-screen scenes, reduced motion respected.",
      "Ships as one self-contained HTML file.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "SVG"],
    preview: "site",
  },
] as const;

export const MARQUEE_WORDS = [
  "Frontend development",
  "Interface motion",
  "Design systems",
  "Accessibility",
  "React",
  "TypeScript",
  "Tailwind",
  "RTL interfaces",
] as const;
