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
 * Isometric-style orthographic camera, matched to the reference hero: about 35 degrees
 * above the ground, turned about 30 degrees from straight-on. `viewWidth` is how many
 * world units fit across the canvas, so every scene scales with its box.
 */
export const CAMERA = {
  elevationDeg: 35,
  azimuthDeg: -30,
  distance: 60,
  viewWidth: 19,
} as const;

/** Soft daylight from the front left; shadows fall back and to the right. Tuned so a lit top face shows its palette colour. */
export const LIGHTS = {
  ambient: 1.28,
  hemisphere: { sky: "#FFFFFF", ground: "#B8C6D6", intensity: 0.52 },
  sun: { intensity: 1.99, position: [-8, 16, 10] as [number, number, number], shadowSize: 14, shadowMapSize: 1024 },
} as const;

/** Time used for the single still frame when the visitor prefers reduced motion. */
export const STILL_TIME = 2.6;
