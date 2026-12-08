// Light story for "Kunci Laci Jam 04:00": evening -> night -> pre-dawn 04:00 AM mood
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [11.3, 'day'],
  [34.3, 'golden'],
];
export const INTERIOR = {
  shots: ['hook', 'setup_lock', 'rule_vibrate', 'pry_sand', 'shake_fish', 'tick_tense', 'four_am_note', 'payoff_mug'] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** night mood 0..1 (0 = bright, 1 = deep night / 04:00 AM tension) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 11.3) return 0.35;
  if (t < 26.5) return 0.55;
  if (t < 39.8) return 0.85;
  if (t < 50.6) return 0.45;
  return 0.25;
};
