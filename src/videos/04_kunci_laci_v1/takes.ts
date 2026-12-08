// Continuous camera takes for "Kunci Laci Jam 04:00"
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  drawer_desk: [[-0.45, 0.55, 6.65], [0.75, 0.65, 0.65]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'hook opening on Raka with smooth push-in',
    keys: [
      K(R.hook, 'banker', 'MCU', 14, 7, 42, {push: 1.06, settle: [0.04, 0.4]}),
      K(T('hook', 'kalau'), 'banker', 'MCU', 8, 6, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'setup_lock',
    why: 'framing Raka and drawer desk on sidewalk',
    keys: [
      K(R.setup_lock, ['banker', 'prop:drawer_desk'], 'MS', 18, 9, 44, {push: 1.05}),
      K(T('setup_lock', 'macet'), 'banker', 'MCU', 12, 7, 41, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'rule_vibrate',
    why: 'tension build as drawer vibrates toward 04:00',
    keys: [
      K(R.rule_vibrate, ['banker', 'cop'], 'MS', -16, 8, 43, {push: 1.06}),
      K(T('rule_vibrate', 'bergetar'), 'banker', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'pry_sand',
    why: 'prying at 03:15 and sand surprise',
    keys: [
      K(R.pry_sand, 'banker', 'MS', 16, 10, 42, {push: 1.06}),
      K(T('pry_sand', 'pasir'), 'banker', 'MCU', 22, 12, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'shake_fish',
    why: 'shaking at 03:35 and reaction',
    keys: [
      K(R.shake_fish, ['banker', 'youngwoman'], 'MS', 15, 8, 43, {push: 1.06}),
      K(T('shake_fish', 'kopinya.'), 'banker', 'MCU', 10, 7, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'tick_tense',
    why: '03:50 ticking louder with push-in',
    keys: [
      K(R.tick_tense, ['banker', 'cop'], 'MS', -14, 8, 42, {push: 1.07}),
      K(T('tick_tense', 'dinding.'), 'banker', 'MCU', -8, 7, 39, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.1}),
    ],
  },
  {
    name: 'four_am_note',
    why: '04:00 drawer opens and reveals note',
    keys: [
      K(R.four_am_note, 'banker', 'MCU', 12, 8, 41, {push: 1.05}),
      K(T('four_am_note', 'isinya'), 'banker', 'CU', 6, 6, 39, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'payoff_mug',
    why: 'punchline reaction to camera',
    keys: [
      K(R.payoff_mug, ['banker', 'youngwoman'], 'MS', 12, 7, 50, {push: 1.0}),
      K(T('payoff_mug', 'rajin.'), 'banker', 'MCU', 6, 6, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 22.0, a: 0.012, z: 0.012},
  {t: 29.3, a: 0.014, z: 0.014},
  {t: 43.5, a: 0.01, z: 0.01},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
