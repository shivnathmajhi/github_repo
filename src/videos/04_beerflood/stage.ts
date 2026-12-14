// STAGE - "The London Beer Flood" (1814): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {O, INNER, COURT, type LondonFx} from '../../engine/kits/london/london';
import {sceneOf} from './scenes';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: LondonFx};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const add = (o: V3, p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const FOLK: [PersonP['who'], number, number][] = [['woman', 0.6, 1.9], ['man', 2.4, 1.3], ['kid', 4.6, 1.9], ['grandma', -3.6, 1.9]];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sc = sceneOf(f), name = shotAt(f).name;
  const fx: LondonFx = {scene: sc};
  switch (sc) {
    case 'street': {
      const flood = k01(f, F(R.flood), F(R.flood) + 54), front = -3.2 + flood * 26;
      if (f >= F(R.flood)) { fx.flood = flood; fx.pool = f >= F(R.end) ? Math.min(1, 0.7 + 0.3 * k01(f, F(R.end), F(R.end) + 30)) : 0.6 * k01(f, F(R.flood) + 30, F(R.flood) + 120); }
      if (f >= F(R.died)) fx.hats = k01(f, F(R.died), F(R.died) + 30);
      FOLK.forEach(([who, x0, z0], i) => {
        const push = f >= F(R.flood) ? ease(Math.min(1, Math.max(0, (front - x0 + 0.5) / 6))) * 2.4 : 0;
        const shock = f >= F(R.flood) && front > x0 - 3, sad = f >= F(R.died) && f < F(R.end);
        P.push({who, p: add([O.street, 0, 0], [x0 + push, 0, z0]), ...seq(f, [[0, i % 2 ? 'idle' : 'talk', 'neutral'], [F(R.flood) + 2 + i * 3, shock ? 'cheer' : 'idle', 'surprised'], [F(R.died), 'slump', 'worried'], [F(R.end) - 2, 'slump', 'tired'], [F(R.end) + 6 + i * 3, 'cheer', 'happy']]), gaze: 'cam'});
      });
      P.push({who: 'magee', p: add([O.street, 0, 0], [-1.0 + (f >= F(R.flood) ? ease(Math.min(1, Math.max(0, (front + 1.5) / 6))) * 2.0 : 0), 0, -3.2]), ...seq(f, [[0, 'idle', 'neutral'], [F(R.flood) + 2, 'cheer', 'shock' as any], [F(R.died), 'slump', 'worried'], [F(R.end) + 8, 'present', 'smirk']]), gaze: 'cam'});
      void name;
      break;
    }
    case 'inner': {
      fx.hoop = k01(f, w('hoop', 'slipped'), w('hoop', 'slipped') + 16); if (f >= w('later', 'fixed')) { fx.hoop = 1; fx.note = k01(f, w('later', 'fixed'), w('later', 'fixed') + 10); }
      if (f >= F(R.burst)) { fx.hoop = 1; fx.note = 0; fx.burst = k01(f, F(R.burst), F(R.burst) + 22); }
      P.push({who: 'goldman', p: add([O.inner, 0, 0], INNER.clerk), ...seq(f, [[0, 'idle', 'neutral'], [F(R.clerk), 'think', 'surprised'], [w('hoop', 'slipped') - 2, 'point', 'worried'], [F(R.vat), 'think', 'worried'], [F(R.later), 'shrug', 'smug'], [F(R.burst) - 4, 'shrug', 'smug'], [F(R.burst) + 4, 'cheer', 'shock' as any]]), gaze: add([O.inner, 0, 0], [INNER.vat[0] + 1.2, 3.0, INNER.vat[2] + 2.8])});
      break;
    }
    case 'court': {
      fx.gavel = k01(f, w('court', 'Act') - 4, w('court', 'Act') + 12); if (f >= w('court', 'Act') + 2) fx.stamp = k01(f, w('court', 'Act') + 2, w('court', 'Act') + 12);
      if (f >= w('blamed', 'nobody')) fx.blame = k01(f, w('blamed', 'nobody'), w('blamed', 'nobody') + 10);
      if (f >= F(R.blamed)) fx.stamp = 1;
      P.push({who: 'preacher', p: add([O.court, 0, 0], COURT.judge), ...seq(f, [[0, 'present', 'neutral'], [w('court', 'Act') - 4, 'point', 'neutral'], [F(R.blamed), 'idle', 'neutral']]), gaze: 'cam'});
      P.push({who: 'magee', p: add([O.court, 0, 0], COURT.owner), ...seq(f, [[0, 'idle', 'worried'], [F(R.blamed), 'shrug', 'smug'], [w('blamed', 'blamed') - 2, 'cheer', 'happy']]), gaze: 'cam'});
      break;
    }
    case 'theatre': {
      fx.marquee = k01(f, F(R.theatre), F(R.theatre) + 10);
      P.push({who: 'woman', p: [O.theatre - 1.2, 0, 1.4], ...seq(f, [[0, 'present', 'happy'], [w('theatre', 'spot'), 'point', 'happy']]), gaze: 'cam'});
      P.push({who: 'man', p: [O.theatre + 1.3, 0, 1.2], ...seq(f, [[0, 'idle', 'happy'], [w('theatre', 'stands'), 'wave', 'happy']]), gaze: 'cam'});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, fx};
}
