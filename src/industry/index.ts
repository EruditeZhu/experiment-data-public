export { CRANE_INDUSTRY } from "./crane.js";
export { SMART_HANDHELD_INDUSTRY } from "./smart-handheld.js";
export { EYE_SERUM_INDUSTRY } from "./eye-serum.js";
export type { IndustryReport } from "./types.js";

/** All industry reports */
import { CRANE_INDUSTRY } from "./crane.js";
import { SMART_HANDHELD_INDUSTRY } from "./smart-handheld.js";
import { EYE_SERUM_INDUSTRY } from "./eye-serum.js";

export const ALL_INDUSTRIES: IndustryReport[] = [
  CRANE_INDUSTRY,
  SMART_HANDHELD_INDUSTRY,
  EYE_SERUM_INDUSTRY,
];

/** Get industry report by name */
export function getIndustry(name: string): IndustryReport | undefined {
  return ALL_INDUSTRIES.find(i => i.name === name);
}
