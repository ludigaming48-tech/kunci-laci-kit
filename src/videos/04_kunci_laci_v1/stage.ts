// Staging for "Kunci Laci Jam 04:00"
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {SHOT_START} from './timeline';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];

  K.push(
    {p: [6.75, 0, 10.2], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, 0, 10.2], ry: Math.PI, col: '#a8443a'}
  );

  const clockHours = 3.0 + (f / Math.max(1, TOTAL)) * 1.05;

  switch (s.name) {
    case 'hook': {
      P.push({
        who: 'banker',
        p: [-0.7, 0, 7.5],
        ...seq(lf, [[0, 'point', 'surprised'], [35, 'lookSide', 'worried']]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngwoman',
        p: [1.1, 0, 7.7],
        act: 'idle',
        expr: 'worried',
      });
      break;
    }
    case 'setup_lock': {
      P.push({
        who: 'banker',
        p: [-0.8, 0, 7.5],
        ...seq(lf, [[0, 'idle', 'tired'], [55, 'think', 'worried']]),
        gaze: [-0.8, 0.6, 6.6],
      });
      P.push({
        who: 'youngwoman',
        p: [1.2, 0, 7.7],
        act: 'idle',
        expr: 'neutral',
      });
      break;
    }
    case 'rule_vibrate': {
      P.push({
        who: 'banker',
        p: [-0.75, 0, 7.5],
        ...seq(lf, [[0, 'lookSide', 'worried'], [70, 'bounce', 'surprised']]),
        gaze: [-0.75, 0.6, 6.6],
      });
      P.push({
        who: 'cop',
        p: [1.35, 0, 7.8],
        act: 'idle',
        expr: 'smirk',
      });
      break;
    }
    case 'pry_sand': {
      P.push({
        who: 'banker',
        p: [-0.7, 0, 7.5],
        ...seq(lf, [
          [0, 'pull', 'angry'],
          [65, 'shrug', 'surprised'],
          [115, 'tired', 'worried'],
        ]),
        sweat: true,
        gaze: [-0.7, 0.4, 6.6],
      });
      break;
    }
    case 'shake_fish': {
      P.push({
        who: 'banker',
        p: [-0.65, 0, 7.5],
        ...seq(lf, [
          [0, 'bounce', 'angry'],
          [75, 'bounce', 'surprised'],
          [130, 'lookSide', 'worried'],
        ]),
        sweat: true,
        gaze: [-0.65, 0.7, 6.6],
      });
      P.push({
        who: 'youngwoman',
        p: [1.25, 0, 7.7],
        act: 'bounce',
        expr: 'surprised',
      });
      break;
    }
    case 'tick_tense': {
      P.push({
        who: 'banker',
        p: [-0.7, 0, 7.5],
        ...seq(lf, [[0, 'tired', 'worried'], [60, 'lookSide', 'angry']]),
        sweat: true,
        gaze: [-0.7, 0.8, 6.6],
      });
      P.push({
        who: 'cop',
        p: [1.3, 0, 7.8],
        act: 'think',
        expr: 'worried',
      });
      break;
    }
    case 'four_am_note': {
      const wIdx = Math.max(0, Math.min(180, W('four_am_note', 'isinya') - SHOT_START.four_am_note));
      P.push({
        who: 'banker',
        p: [-0.7, 0, 7.5],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [wIdx, 'present', 'worried'],
        ]),
        gaze: [-0.7, 0.7, 6.6],
      });
      break;
    }
    case 'payoff_mug': {
      P.push({
        who: 'banker',
        p: [-0.65, 0, 7.5],
        ...seq(lf, [[0, 'slump', 'worried'], [55, 'wink', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngwoman',
        p: [1.2, 0, 7.7],
        act: 'wink',
        expr: 'happy',
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock: clockHours,
    nStoryCars: K.length,
  };
}
