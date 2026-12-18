// data/galaxy-scene.ts
// The star system shown in the galaxy page hero. The sun in the middle is the
// DPDP Act; every planet is one topic and links to its page.
import type { SceneBody } from "@/components/galaxy/SpaceScene";

export const SCENE_BODIES: SceneBody[] = [
  { id: "penalties", name: "Penalties & Offences", path: "/penalties", type: "lava", radius: 0.45, orbit: 3.6, speed: 0.06, phase: 0.4, tilt: 0.2 },
  { id: "provisions", name: "Key Provisions Overview", path: "/provisions", type: "star", radius: 0.5, orbit: 5.4, speed: 0.036, phase: 2.6, incl: 0.12 },
  { id: "resources", name: "Resources", path: "/resources", type: "moon", radius: 0.36, orbit: 7.0, speed: 0.028, phase: 4.4, tilt: 0.1 },
  { id: "rights", name: "Rights of Data Principals", path: "/rights", type: "earth", radius: 0.58, orbit: 8.4, speed: 0.022, phase: 1.2, tilt: 0.41 },
  { id: "lawful-processing", name: "Lawful Processing of Data", path: "/lawful-processing", type: "verdant", radius: 0.52, orbit: 9.8, speed: 0.016, phase: 3.5, tilt: -0.3 },
  { id: "obligations", name: "Obligations of Data Fiduciaries", path: "/obligations", type: "gas", radius: 1.05, orbit: 11.6, speed: 0.012, phase: 5.4, tilt: 0.05 },
  { id: "board", name: "Data Protection Board", path: "/board", type: "ringed", radius: 0.78, orbit: 13.6, speed: 0.009, phase: 0.2, tilt: -0.45 },
  { id: "cross-border", name: "Cross Border Transfer", path: "/cross-border", type: "ice", radius: 0.62, orbit: 15.4, speed: 0.007, phase: 2.0, tilt: 0.5 },
];


/**
 * Where each planet sits in the still pictures of the scene
 * (public/images/galaxy/space-*.webp, rendered from the scene above).
 * x / y = centre and d = diameter, in % of the picture's width / height.
 * d = desktop picture (16:9), m = phone picture (390:844; null = off the picture).
 */
export type Spot = { x: number; y: number; d: number };
export const POSTER_SPOTS: Record<string, { d: Spot; m: Spot | null }> = {
  "penalties": { d: { x: 53.05, y: 75.53, d: 2.25 }, m: { x: 55.21, y: 76.66, d: 9.23 } },
  "provisions": { d: { x: 40.35, y: 68.48, d: 2.25 }, m: { x: 32.51, y: 73.51, d: 9.23 } },
  "resources": { d: { x: 54.01, y: 63.83, d: 2.25 }, m: { x: 57.77, y: 71.21, d: 9.23 } },
  "rights": { d: { x: 43.5, y: 84.33, d: 2.92 }, m: { x: 39.77, y: 79.94, d: 9.23 } },
  "lawful-processing": { d: { x: 42.64, y: 61.64, d: 2.25 }, m: { x: 35.54, y: 70.04, d: 9.23 } },
  "obligations": { d: { x: 69.45, y: 68.56, d: 3.61 }, m: { x: 86.08, y: 73.59, d: 9.23 } },
  "board": { d: { x: 74.73, y: 91.92, d: 4.35 }, m: { x: 86.82, y: 82.58, d: 9.23 } },
  "cross-border": { d: { x: 16.81, y: 81.17, d: 3.02 }, m: null },
};
