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
  experience: "3+ years",
  email: "hello@ahmedkarem.dev",
  education: {
    field: "Geographic Information Systems (GIS)",
    school: "Faculty of Arts, Tanta University",
    year: "2019",
  },
  stack: ["HTML", "JavaScript", "CSS", "Tailwind", "React", "TypeScript"],
} as const;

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

export interface Milestone {
  year: string;
  title: string;
  line: string;
}

export const MILESTONES: readonly Milestone[] = [
  {
    year: "2019",
    title: "GIS graduate",
    line: "Geographic Information Systems, Faculty of Arts, Tanta University.",
  },
  {
    year: "2022",
    title: "Frontend, full focus",
    line: "Started shipping interfaces with HTML, CSS, JavaScript and React.",
  },
  {
    year: "Now",
    title: "3+ years in",
    line: "25, based in Cairo, building thoughtful products for the web.",
  },
] as const;

export type PreviewKind = "grid" | "souq" | "type";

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
  preview: PreviewKind;
}

export const PROJECTS: readonly Project[] = [
  {
    id: "nile-grid",
    index: "01",
    title: "Nile Grid",
    kicker: "Geospatial data, made legible",
    year: "2025",
    kind: "Independent concept",
    accent: "#62DCC9",
    summary:
      "A responsive dashboard that lets anyone explore Egypt's governorates and open geodata without a GIS degree.",
    brief:
      "Open geodata is rich but hostile to non-specialists. The brief: make it feel like a map you want to touch, and keep every number behind it readable.",
    build: [
      "Designed a split map-and-data view that collapses gracefully to a single column on phones.",
      "Built a typed data layer and accessible table fallback for the visual map.",
      "Drew the map in SVG with keyboard-focusable regions and motion that respects reduced-motion settings.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "SVG"],
    preview: "grid",
  },
  {
    id: "souq",
    index: "02",
    title: "Souq",
    kicker: "A storefront with a pulse",
    year: "2025",
    kind: "Independent concept",
    accent: "#F4B25E",
    summary:
      "A storefront for small Egyptian makers: warm, quick to browse and just as quick on a slow connection.",
    brief:
      "Marketplaces show everything and tell you nothing. This concept puts a maker and three honest details in front of every product.",
    build: [
      "Prototyped filters, quick-view and cart as a small, typed state machine instead of scattered booleans.",
      "Used responsive image loading, skeleton states and optimistic cart updates.",
      "Kept the checkout path fully keyboard-operable and announced changes with live regions.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "JavaScript"],
    preview: "souq",
  },
  {
    id: "khatt",
    index: "03",
    title: "Khatt",
    kicker: "Type is a playground",
    year: "2026",
    kind: "Independent concept",
    accent: "#FF8E7C",
    summary:
      "A small playground for Latin and Arabic letterforms: tweak, compare, share. Built for designers who think with their hands.",
    brief:
      "Variable fonts hide their personality in tiny panels. The brief: make the act of tuning type feel physical, and make every state shareable by URL.",
    build: [
      "Built controlled sliders that drive live type axes and keep layout perfectly stable while tweaking.",
      "Made the whole canvas RTL-aware, so Arabic specimens compose naturally rather than mirrored by accident.",
      "Added shareable URLs and a compare mode, using CSS custom properties for cheap, smooth updates.",
    ],
    stack: ["React", "TypeScript", "CSS", "Tailwind"],
    preview: "type",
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
  "GIS to GUI",
] as const;
