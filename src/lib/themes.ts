/**
 * Niche Theme Presets
 * ===================
 * Ready-made visual identities per industry, aligned with the DESIGN-*.md
 * briefs. Spread one into `siteConfig.brand` and override what you need:
 *
 *   import { themePreset } from "@/lib/themes";
 *   brand: {
 *     ...themePreset("home-services"),
 *     logoText: "Austin Pro Plumbing",
 *     images: { ... }
 *   }
 *
 * FONTS: any Google Fonts family works. `npm run fonts` (run automatically
 * before dev/build) downloads the families named in the active config into
 * public/fonts/ and writes src/styles/fonts.css, so the site never loads a
 * font from a third-party origin. Variable families are fetched as one file
 * per subset; static families fall back to weights 400/600/700.
 */

export type ThemePersonality = {
  /** Corner language: "sharp" (legal/automotive), "soft" (default), "round" (beauty/pets) */
  radius: "sharp" | "soft" | "round";
  /**
   * Navigation treatment:
   * "solid"   — utility bar + solid header above the hero (trades/standard niches)
   * "overlay" — transparent header set inside the hero photograph, solid on scroll.
   *             Only applies with hero: "photo"; a "split" hero always gets the solid header.
   */
  nav: "solid" | "overlay";
  /**
   * Homepage hero composition:
   * "photo" — full-bleed photograph, copy on a brand scrim (trades, automotive, legal)
   * "split" — copy on the light page ground, photograph beside it (medical, beauty, childcare)
   */
  hero: "photo" | "split";
};

export type ThemePreset = {
  primary: string;
  secondary: string;
  accent: string;
  accentDark: string;
  accentLight: string;
  dark: string;
  light: string;
  fontDisplay: string;
  fontBody: string;
  /** Weight used for h1/h2 in the display face (serifs read better lighter) */
  displayWeight?: number;
  /** Letter-spacing for display headings, in em */
  displayTracking?: string;
  personality: ThemePersonality;
};

/** Radius token sets per personality (consumed by BaseLayout) */
export const radiusScales: Record<ThemePersonality["radius"], Record<string, string>> = {
  sharp: { sm: "2px", md: "4px",  lg: "6px",  xl: "8px",  "2xl": "10px", btn: "4px" },
  soft:  { sm: "4px", md: "8px",  lg: "12px", xl: "16px", "2xl": "22px", btn: "10px" },
  round: { sm: "6px", md: "12px", lg: "18px", xl: "24px", "2xl": "32px", btn: "999px" },
};

export const themes = {
  /** Plumbing, HVAC, electrical, roofing, handyman — workwear navy + safety amber */
  "home-services": {
    primary: "#16334f", secondary: "#0d2238",
    accent: "#f2a516", accentDark: "#b9750a", accentLight: "#fdf0d3",
    dark: "#0a1a2b", light: "#f6f4ef",
    fontDisplay: "Archivo", fontBody: "Public Sans",
    displayWeight: 750, displayTracking: "-0.03em",
    personality: { radius: "soft", nav: "solid", hero: "photo" },
  },
  /** Clinics, dentists, physio — deep teal on a cool paper white, calm and clinical-but-warm */
  medical: {
    primary: "#0e5e5a", secondary: "#0a4744",
    accent: "#0f8a80", accentDark: "#0a6a62", accentLight: "#d9f1ed",
    dark: "#06302e", light: "#f3f8f7",
    fontDisplay: "Figtree", fontBody: "Figtree",
    displayWeight: 650, displayTracking: "-0.025em",
    personality: { radius: "soft", nav: "solid", hero: "split" },
  },
  /** Law firms, notaries, accountants — ink + bronze, serif authority */
  legal: {
    primary: "#1c232e", secondary: "#11161e",
    accent: "#a8632a", accentDark: "#874c1c", accentLight: "#f4e6d8",
    dark: "#0b0f15", light: "#f7f5f1",
    fontDisplay: "Newsreader", fontBody: "Public Sans",
    displayWeight: 500, displayTracking: "-0.02em",
    personality: { radius: "sharp", nav: "overlay", hero: "photo" },
  },
  /** Salons, spas, aesthetics — rosewood on warm blush, elegant and airy */
  beauty: {
    primary: "#7a2242", secondary: "#5e1832",
    accent: "#b23a63", accentDark: "#8f2a4d", accentLight: "#f8e1e8",
    dark: "#3c0d1f", light: "#fbf4f3",
    fontDisplay: "Fraunces", fontBody: "DM Sans",
    displayWeight: 450, displayTracking: "-0.02em",
    personality: { radius: "round", nav: "solid", hero: "split" },
  },
  /** Agencies, brokers, property management — bottle green + brass, established */
  "real-estate": {
    primary: "#17402b", secondary: "#0f2e1e",
    accent: "#b08a2e", accentDark: "#8b6b1f", accentLight: "#f4ecd4",
    dark: "#0a2014", light: "#f6f5ee",
    fontDisplay: "Source Serif 4", fontBody: "Instrument Sans",
    displayWeight: 500, displayTracking: "-0.02em",
    personality: { radius: "sharp", nav: "overlay", hero: "photo" },
  },
  /** Repair shops, detailing, tires — asphalt + signal red, technical energy */
  automotive: {
    primary: "#15191f", secondary: "#0c0f13",
    accent: "#d8281d", accentDark: "#b01e15", accentLight: "#fbe2df",
    dark: "#07090c", light: "#f4f4f2",
    fontDisplay: "Saira", fontBody: "Public Sans",
    displayWeight: 700, displayTracking: "-0.02em",
    personality: { radius: "sharp", nav: "solid", hero: "photo" },
  },
  /** Builders, renovation, excavation — concrete + safety orange, robust */
  construction: {
    primary: "#2a2724", secondary: "#1b1917",
    accent: "#e2591a", accentDark: "#b84412", accentLight: "#fbe6d9",
    dark: "#0f0e0c", light: "#f5f3ef",
    fontDisplay: "Bricolage Grotesque", fontBody: "Hanken Grotesk",
    displayWeight: 700, displayTracking: "-0.03em",
    personality: { radius: "sharp", nav: "solid", hero: "photo" },
  },
  /** Maid services, commercial cleaning, windows — clear blue + aqua, crisp */
  cleaning: {
    primary: "#0c5c8c", secondary: "#084669",
    accent: "#0e9bb5", accentDark: "#097a90", accentLight: "#d8f1f6",
    dark: "#06324c", light: "#f2f8fa",
    fontDisplay: "Plus Jakarta Sans", fontBody: "DM Sans",
    displayWeight: 700, displayTracking: "-0.03em",
    personality: { radius: "round", nav: "solid", hero: "split" },
  },
  /** Lawn care, tree service, gardens, fencing — forest green + harvest ochre */
  landscaping: {
    primary: "#1d5234", secondary: "#143b25",
    accent: "#cf8414", accentDark: "#a3650b", accentLight: "#f8ead0",
    dark: "#0b2616", light: "#f5f6ee",
    fontDisplay: "Bitter", fontBody: "Figtree",
    displayWeight: 650, displayTracking: "-0.02em",
    personality: { radius: "soft", nav: "solid", hero: "photo" },
  },
  /** Vets, grooming, boarding — friendly teal + coral, approachable */
  "pet-care": {
    primary: "#12756c", secondary: "#0c5a53",
    accent: "#ef6a2c", accentDark: "#c9521b", accentLight: "#fde5d8",
    dark: "#083b37", light: "#f4f9f7",
    fontDisplay: "Nunito", fontBody: "Nunito Sans",
    displayWeight: 800, displayTracking: "-0.02em",
    personality: { radius: "round", nav: "solid", hero: "split" },
  },
  /** Gyms, personal training, studios — near-black + volt, high energy */
  fitness: {
    primary: "#17181b", secondary: "#0e0f11",
    accent: "#b4e21f", accentDark: "#8cb30f", accentLight: "#eef8cd",
    dark: "#08090a", light: "#f5f5f3",
    fontDisplay: "Big Shoulders Display", fontBody: "Hanken Grotesk",
    displayWeight: 800, displayTracking: "0em",
    personality: { radius: "sharp", nav: "overlay", hero: "photo" },
  },
  /** Tutoring, childcare, courses — school blue + pencil yellow, optimistic */
  education: {
    primary: "#1b4f8f", secondary: "#143c6e",
    accent: "#f2b01e", accentDark: "#bd8408", accentLight: "#fdf1d2",
    dark: "#0b2748", light: "#f5f7fb",
    fontDisplay: "Lexend", fontBody: "Source Sans 3",
    displayWeight: 600, displayTracking: "-0.03em",
    personality: { radius: "round", nav: "solid", hero: "split" },
  },
  /** Limo, moving, courier, shuttle — deep navy + taxi yellow, dependable */
  transportation: {
    primary: "#14306b", secondary: "#0d2150",
    accent: "#f0c215", accentDark: "#b89208", accentLight: "#fcf3cf",
    dark: "#081537", light: "#f4f6fa",
    fontDisplay: "Sora", fontBody: "Public Sans",
    displayWeight: 650, displayTracking: "-0.035em",
    personality: { radius: "soft", nav: "solid", hero: "photo" },
  },
  /** Alarm systems, smart home, CCTV — graphite + signal blue, precise */
  security: {
    primary: "#141a24", secondary: "#0c1017",
    accent: "#1f6fe0", accentDark: "#1757b4", accentLight: "#dce9fb",
    dark: "#06090e", light: "#f4f5f7",
    fontDisplay: "Schibsted Grotesk", fontBody: "Schibsted Grotesk",
    displayWeight: 700, displayTracking: "-0.03em",
    personality: { radius: "sharp", nav: "solid", hero: "photo" },
  },
  /** Weddings, venues, catering — wine + rose, celebratory and refined */
  events: {
    primary: "#5c1830", secondary: "#451124",
    accent: "#c2405f", accentDark: "#9c2f4a", accentLight: "#f9e2e7",
    dark: "#2c0916", light: "#fbf5f3",
    fontDisplay: "Cormorant", fontBody: "Jost",
    displayWeight: 600, displayTracking: "-0.01em",
    personality: { radius: "round", nav: "overlay", hero: "photo" },
  },
  /** Funeral homes, memorials — muted slate + soft gold, dignified serif */
  funeral: {
    primary: "#333e4c", secondary: "#232b36",
    accent: "#9a7527", accentDark: "#7a5b1a", accentLight: "#f3ead5",
    dark: "#12171e", light: "#f6f5f2",
    fontDisplay: "EB Garamond", fontBody: "Source Sans 3",
    displayWeight: 500, displayTracking: "-0.01em",
    personality: { radius: "soft", nav: "solid", hero: "split" },
  },
  /** High-end niches (luxury remodel, yachts, private services) — ink + champagne */
  luxury: {
    primary: "#1d1a17", secondary: "#12100e",
    accent: "#a9834a", accentDark: "#856435", accentLight: "#f3eadb",
    dark: "#0a0908", light: "#f7f5f0",
    fontDisplay: "Bodoni Moda", fontBody: "Jost",
    displayWeight: 500, displayTracking: "-0.01em",
    personality: { radius: "sharp", nav: "overlay", hero: "photo" },
  },
} satisfies Record<string, ThemePreset>;

export type ThemeName = keyof typeof themes;

export const themePreset = (name: ThemeName): ThemePreset => themes[name];

const channel = (hex: string, i: number) => {
  const v = parseInt(hex.replace("#", "").slice(i, i + 2), 16) / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

export const luminance = (hex: string) =>
  0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 2) + 0.0722 * channel(hex, 4);

export const contrastRatio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/**
 * Text colour that reads on a given fill: the brand's own dark when it
 * clears 4.5:1, otherwise white. Used for button labels on the accent.
 */
export const readableOn = (fill: string, dark: string) =>
  contrastRatio(fill, dark) >= 4.5 ? dark : "#ffffff";
