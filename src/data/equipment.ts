import type { GearType } from "@/components/GearIcon";

export const categories = [
  "Decks",
  "Mixers",
  "Speakers & PA",
  "Mics & Backline",
  "Lighting & Control",
  "Video",
  "Haze & Fog",
  "Staging & Rigging",
  "Cable, Power & Data",
] as const;

export type GearItem = {
  name: string;
  category: (typeof categories)[number];
  spec: string;
};

export const categoryIcon: Record<GearItem["category"], GearType> = {
  Decks: "deck",
  Mixers: "mixer",
  "Speakers & PA": "speaker",
  "Mics & Backline": "mic",
  "Lighting & Control": "light",
  Video: "video",
  "Haze & Fog": "haze",
  "Staging & Rigging": "rigging",
  "Cable, Power & Data": "cable",
};

// ============================================================================
// HOW TO EDIT THIS FILE
// ============================================================================
// Pulled from the "PSION INVENTORY MASTER" spreadsheet: names only, no
// pricing or quantities on the public site. The page says the list is not
// exhaustive, so leave out anything you don't want people asking for.
//
// Each item is one { ... } line. Change the text between the quotes " " only.
//   name     — the item name
//   category — exactly one of the names in the categories list above
//   spec     — a short line of detail (use "" if none)
//
// To add an item, copy a whole line and change the text.
// ============================================================================

export const equipment: GearItem[] = [
  // ─── Decks ─────────────────────────────────────────────────────────────
  { name: "Pioneer CDJ-3000", category: "Decks", spec: "Multi-player" },
  { name: "Pioneer CDJ-2000NXS2", category: "Decks", spec: "Multi-player" },
  { name: "Technics SL-1210 MK2", category: "Decks", spec: "Direct-drive turntable" },
  { name: "Ortofon Concorde Club", category: "Decks", spec: "Cartridges" },
  { name: "Psion isolation feet", category: "Decks", spec: "Turntable feet, our own design" },

  // ─── Mixers ────────────────────────────────────────────────────────────
  { name: "Pioneer V10", category: "Mixers", spec: "6-channel club mixer" },
  { name: "Pioneer DJM-900NXS", category: "Mixers", spec: "4-channel club mixer" },
  { name: "Allen & Heath Xone:96", category: "Mixers", spec: "6-channel analogue" },
  { name: "Allen & Heath Xone:92", category: "Mixers", spec: "6-channel analogue" },
  { name: "Yamaha DM3", category: "Mixers", spec: "Digital desk" },
  { name: "Allen & Heath QU-16", category: "Mixers", spec: "Digital desk + stage box" },

  // ─── Speakers & PA ─────────────────────────────────────────────────────
  { name: "Funktion-One Resolution 4 system", category: "Speakers & PA", spec: "Res 4 / 218 / amp rack" },
  { name: "Funktion-One F101 compact system", category: "Speakers & PA", spec: "Point-source tops + subs" },
  { name: "Martin Audio system", category: "Speakers & PA", spec: "F15 tops / 218 subs" },
  { name: "Spatial multi-point system", category: "Speakers & PA", spec: "Compact, surround the room" },
  { name: "Tannoy IQ10 system", category: "Speakers & PA", spec: "Compact install-style" },
  { name: "Active PA system", category: "Speakers & PA", spec: "Self-powered tops + subs" },
  { name: "Funktion-One F101", category: "Speakers & PA", spec: "Point-source top" },
  { name: "Funktion-One F81", category: "Speakers & PA", spec: "Point-source top" },
  { name: "Martin Audio F15", category: "Speakers & PA", spec: "Mid-high top" },
  { name: "Martin Audio EM56", category: "Speakers & PA", spec: "Mid-high top" },
  { name: "Martin Audio EM26", category: "Speakers & PA", spec: "Mid-high top" },
  { name: "Void Myrco 8C", category: "Speakers & PA", spec: "Compact point-source" },
  { name: "218 subwoofer", category: "Speakers & PA", spec: "Dual 18\"" },
  { name: "Martin Audio XP12", category: "Speakers & PA", spec: "Monitor" },
  { name: "Lambda Labs CX2A", category: "Speakers & PA", spec: "Monitor" },
  { name: "EV ZLX15", category: "Speakers & PA", spec: "Active monitor" },

  // ─── Mics & Backline ───────────────────────────────────────────────────
  { name: "Shure SM58 / SM57", category: "Mics & Backline", spec: "Vocal / instrument" },
  { name: "Drum mic pack", category: "Mics & Backline", spec: "AKG D112, Shure PGA81, PG57" },
  { name: "Oktava condenser pair", category: "Mics & Backline", spec: "Matched pair" },
  { name: "Wireless mic", category: "Mics & Backline", spec: "2-channel" },
  { name: "DI boxes", category: "Mics & Backline", spec: "BSS AR133, Radial mono / stereo" },
  { name: "Mic stands", category: "Mics & Backline", spec: "" },

  // ─── Lighting & Control ────────────────────────────────────────────────
  { name: "Astera AX1", category: "Lighting & Control", spec: "Wireless pixel tubes, kit of 8" },
  { name: "Astera AX3", category: "Lighting & Control", spec: "Wireless pixel spots, kit of 8" },
  { name: "Astera ART7", category: "Lighting & Control", spec: "Wireless driver" },
  { name: "LEDJ 7Q5", category: "Lighting & Control", spec: "LED par" },
  { name: "Chauvet SlimPAR Quad 3", category: "Lighting & Control", spec: "LED par" },
  { name: "Par 64 + 8-channel dimmer", category: "Lighting & Control", spec: "Tungsten" },
  { name: "LED pixel bars, 64 px", category: "Lighting & Control", spec: "Single-strip, ×80" },
  { name: "LED pixel bars, 32 px", category: "Lighting & Control", spec: "Double-width, ×80" },
  { name: "LED neon flex", category: "Lighting & Control", spec: "Kit" },
  { name: "DMX festoon", category: "Lighting & Control", spec: "RGB" },
  { name: "Avolites Titan Mobile", category: "Lighting & Control", spec: "Console" },
  { name: "Avolites T1 / T3", category: "Lighting & Control", spec: "Titan USB wings" },
  { name: "MADRIX server + key", category: "Lighting & Control", spec: "Pixel mapping" },
  { name: "Show PC", category: "Lighting & Control", spec: "" },
  { name: "Art-Net nodes + LED drivers", category: "Lighting & Control", spec: "" },

  // ─── Video ─────────────────────────────────────────────────────────────
  { name: "Christie DHD1075", category: "Video", spec: "10K laser projector" },
  { name: "Motorised projection screen", category: "Video", spec: "" },
  { name: "Media server", category: "Video", spec: "" },

  // ─── Haze & Fog ────────────────────────────────────────────────────────
  { name: "Look Unique 2.1", category: "Haze & Fog", spec: "Hazer" },
  { name: "Smoke Factory Tour-Hazer", category: "Haze & Fog", spec: "Hazer" },
  { name: "Martin JEM ZR44", category: "Haze & Fog", spec: "Fog machine" },

  // ─── Staging & Rigging ─────────────────────────────────────────────────
  { name: "8 m geodesic dome", category: "Staging & Rigging", spec: "Installation structure" },
  { name: "Stage decks", category: "Staging & Rigging", spec: "2 × 0.5 m / 1.5 × 0.5 m" },
  { name: "Aluminium poles", category: "Staging & Rigging", spec: "3 m (10 ft)" },
  { name: "Cable ramp", category: "Staging & Rigging", spec: "" },

  // ─── Cable, Power & Data ───────────────────────────────────────────────
  { name: "Speakon", category: "Cable, Power & Data", spec: "NL8 / NL4 / NL2 / EP6" },
  { name: "Signal", category: "Cable, Power & Data", spec: "XLR / TRS / TS / RCA" },
  { name: "DMX", category: "Cable, Power & Data", spec: "" },
  { name: "Ethernet + network switch", category: "Cable, Power & Data", spec: "" },
  { name: "Power distribution", category: "Cable, Power & Data", spec: "IEC / 13A / 16A, plugboards" },
];
