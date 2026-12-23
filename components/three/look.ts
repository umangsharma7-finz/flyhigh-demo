/*
 * The shared "look" of every 3D scene: palette, camera angle and lighting.
 * Plain values only (no three.js import), so this file is cheap to import anywhere.
 */

/** Material colours. Site tokens from CLAUDE.md first, then the scene accents seen on the reference. */
export const PALETTE = {
  // Site tokens
  navy: "#0F2742",
  blueDeep: "#00629C",
  blue: "#0090DC",
  wash: "#E4F2FB",
  line: "#D8E0EA",
  paper: "#F3F6F9",
  tan: "#BF9F62",
  ink: "#0C1B2E",
  // Scene accents
  water: "#4F97C8",
  waterEdge: "#3F7FB4",
  concrete: "#D9E3EB",
  concreteEdge: "#C3CDD8",
  marking: "#FFFFFF",
  steel: "#6B7685",
  rubber: "#1D2633",
  white: "#FFFFFF",
  glass: "#2A3F5C",
  hull: "#243B5E",
  hullStripe: "#C8442C",
  deck: "#B9C2CC",
  orange: "#F2672E",
  red: "#C9452E",
  green: "#2F8A6E",
  grey: "#A9B3BE",
  craneBlue: "#1E9BE6",
  yellow: "#F4C430",
  hiVis: "#F2672E",
  road: "#B7C3CF",
  leaf: "#B4D992",
  trunk: "#A98A66",
  crate: "#E3BE8C",
  pallet: "#C79A60",
  skin: "#EBC19B",
  pane: "#BBD7E9",
  amber: "#FBB92B",
  flightCase: "#2C3848",
} as const;

/** Container colours, in the order stacks pick them. */
export const CONTAINER_COLOURS = [
  PALETTE.navy,
  PALETTE.orange,
  PALETTE.green,
  PALETTE.grey,
  PALETTE.red,
  PALETTE.craneBlue,
] as const;

/**
 * Isometric-style orthographic camera, matched to the reference hero: 40 degrees above
 * the ground, turned 23 degrees from straight-on (the reference's edge slopes). The
 * reference uses a perspective camera; this is the closest orthographic match.
 */
export const CAMERA = {
  elevationDeg: 40,
  azimuthDeg: -23,
  distance: 60,
} as const;

/**
 * How a scene's ground (`bounds` on Stage) is fitted into its box, as measured on the
 * reference: it fills the width with a hair of margin each side (`side`, a fraction of
 * the width), and its centre sits `drop` (a fraction of the box height) below the box's
 * middle, which leaves the sky above it for cranes, lamp posts and the plane. `shift`
 * moves it sideways (a fraction of the width, right is positive). `dropWidth` is a drop
 * measured in box widths instead, for scenes shown in boxes of several shapes.
 */
export const FIT = { side: 0.01, drop: 0.12, dropWidth: 0, shift: 0, maxHeight: 0.9 } as const;

/** Per-scene overrides (Stage's `view` and `fit`) for scenes the reference films from another angle. */
export type View = { elevationDeg: number; azimuthDeg: number };
export type Fit = { side: number; drop: number; dropWidth: number; shift: number; maxHeight: number };

/** Soft daylight from the front left; shadows fall back and to the right. Tuned so a lit top face shows its palette colour. */
export const LIGHTS = {
  ambient: 1.28,
  hemisphere: { sky: "#FFFFFF", ground: "#B8C6D6", intensity: 0.52 },
  sun: { intensity: 1.99, position: [-8, 16, 10] as [number, number, number], shadowSize: 14, shadowMapSize: 1024 },
} as const;

/** Time used for the single still frame when the visitor prefers reduced motion. */
export const STILL_TIME = 2.6;
