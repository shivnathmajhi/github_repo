// STAGE - "Flight 367" (Vesna Vulovic, 1972): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {O, AIR, CAB, SNOW, HOSP, STAGE, type FlightFx} from '../../engine/kits/flight/flight';
import {sceneOf} from './scenes';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: FlightFx};

const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const add = (o: V3, p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const PAX: PersonP['who'][] = ['woman', 'man', 'grandma', 'shopper', 'shopper2', 'preacher', 'rancher', 'youngman'];

export function stage(f: number): Stage {
  const P: PersonP[] = [], t = f / 30, sc = sceneOf(f), name = shotAt(f).name;
  const fx: FlightFx = {scene: sc};
  const Ve = (p: V3, list: Parameters<typeof seq>[1], o: Partial<PersonP> = {}) => P.push({who: 'vesna', p, ...seq(f, list), ...o});
  switch (sc) {
    case 'sky': {   // free fall above the clouds: she hangs in the air, the clouds rush UP past her
      fx.flow = [t * 3, t * 46];
      Ve([O.sky + Math.sin(t * 1.3) * 0.25, 0, 0], [[0, 'cheer', 'surprised'], [w('hook', 'parachute') + 2, 'bounce', 'worried'], [w('fall', 'girkar') - 4, 'cheer', 'surprised'], [F(R.question), 'shrug', 'worried']], {fly: true, gaze: 'cam'});
      break;
    }
    case 'air': {
      const last = f >= F(R.galti);
      if (t >= T('mistake', 'mistake')) fx.roster = 1;
      if (t >= T('mistake', 'mistake')) fx.mistake = k01(f, w('mistake', 'mistake') + 6, w('mistake', 'mistake') + 14);
      if (t >= T('mistake', 'galti')) fx.ticket = k01(f, w('mistake', 'galti'), w('mistake', 'galti') + 10);
      if (last) { fx.roster = 1; fx.mistake = 1; fx.ticket = 1; fx.check = k01(f, w('end', 'jaan'), w('end', 'jaan') + 10); }
      Ve(add([O.air, 0, 0], AIR.vesna), [[0, 'wave', 'happy'], [F(R.vesna), 'present', 'proud'], [F(R.yahi), 'shrug', 'worried'], [F(R.crazy), 'think', 'surprised'], [F(R.notmeant), 'shrug', 'worried'], [w('mistake', 'mistake') - 2, 'slump', 'shock' as any],
        [F(R.galti), 'idle', 'smirk'], [w('end', 'aapki'), 'present', 'happy'], [w('end', 'jaan') - 2, 'cheer', 'happy']], {gaze: 'cam'});
      P.push({who: 'goldman', p: add([O.air, 0, 0], AIR.clerk), ...seq(f, [[0, 'idle', 'neutral'], [w('mistake', 'airline') - 2, 'point', 'smug'], [w('mistake', 'galti') + 4, 'shrug', 'smug'], [F(R.galti), 'talk', 'smirk']]), gaze: [O.air + AIR.vesna[0], 1.4, AIR.vesna[2]]});
      P.push({who: 'woman', p: [O.air - 3.7, 0, 1.2], act: 'idle', expr: 'neutral'}, {who: 'man', p: [O.air + 3.7, 0, 1.0], act: 'idle', expr: 'happy'});
      break;
    }
    case 'jet': {   // the airliner flies left -> right (the cloud field drifts the other way)
      fx.flow = [-t * 42, 0];
      if (name === 'jat') fx.plane = {pitch: 0.3};
      else if (name === 'takeoff') { fx.plane = {pitch: 0.3 + 0.2 * ease(k01(f, F(R.takeoff), F(R.takeoff) + 20))}; fx.flow = [-t * 46, -(t - R.takeoff) * 14]; }
      else if (name === 'alt') fx.plane = {pitch: 0.3};
      else if (name === 'split') fx.plane = {pitch: 0.3 - 0.5 * k01(f, F(R.split), F(R.three)), split: 0.45 * k01(f, F(R.split), F(R.three))};
      else if (name === 'three') fx.plane = {pitch: -0.2 - 0.3 * k01(f, F(R.three), F(R.pressure)), split: 0.45 + 0.95 * ease(k01(f, F(R.three), F(R.pressure)))};
      else { fx.plane = {only: 'tail', spin: (t - R.tail) * 0.35}; fx.flow = [t * 2, (t - R.tail) * 60]; }   // tail section tumbling down through the clouds
      break;
    }
    case 'hold': {
      fx.fuse = t;
      if (name === 'blast') fx.blast = k01(f, w('blast', 'blast'), w('blast', 'blast') + 16);
      break;
    }
    case 'cab': {
      const t0 = T('pressure', 'hote'), cx = O.cab;
      CAB.seats.forEach((sx, i) => {   // the seat nearest the tear goes first, so nobody overtakes anybody; everyone keeps their seat and slides out with it
        const tau = Math.max(0, t - (t0 + (CAB.seats.length - 1 - i) * 0.12)), x = sx + (tau < 0.4 ? 7.5 * tau * tau : 1.2 + 6 * (tau - 0.4));
        P.push({who: PAX[i], p: [cx + x, -Math.max(0, x - CAB.end) * 0.35, CAB.seatZ + 0.1], sit: true, ...seq(f, [[0, 'idle', i % 3 ? 'neutral' : 'happy'], [F(t0 + (CAB.seats.length - 1 - i) * 0.12) - 3, 'idle', 'neutral'], [F(t0 + (CAB.seats.length - 1 - i) * 0.12) + 3, 'cheer', 'surprised']]), gaze: 'cam'});
      });
      fx.suck = k01(t, t0 + 0.1, T('pressure', 'gaye') + 0.6);
      const worried = f >= w('pressure', 'hote');
      Ve([cx + 5.7, 0, 0.6], [[0, 'idle', 'happy'], [w('pressure', 'hote') - 2, 'slump', 'worried'], [F(R.cart), 'slump', 'shock' as any], [w('cart', 'neeche'), 'tired', 'closed']], {gaze: 'cam'});
      void worried;
      fx.cartX = 7.2 - 1.25 * ease(k01(f, w('pressure', 'passengers'), F(R.cart) + 14)); fx.cartTilt = 0.62 * ease(k01(f, w('cart', 'food'), w('cart', 'neeche') + 4));
      break;
    }
    case 'snow': {
      fx.dome = 'overcast';
      fx.crash = k01(f, F(R.crash), w('crash', 'crash') + 4);
      if (name === 'crash') fx.puff = k01(f, w('crash', 'crash') + 3, w('crash', 'crash') + 26);
      if (f >= F(R.trees)) {
        const vp = add([O.snow, 0, 0], SNOW.vesna);
        Ve(vp, [[F(R.trees), 'tired', 'closed'], [w('saved', 'bacha'), 'tired', 'tired']], {gaze: 'cam'});
      }
      break;
    }
    case 'hosp': {
      fx.days = k01(f, F(R.coma), F(R.alive)); fx.beat = t;
      Ve(add([O.hosp, 0, 0], HOSP.bed), [[0, 'tired', 'closed'], [F(R.alive) - 1, 'tired', 'closed'], [w('alive', 'bach') - 3, 'idle', 'happy'], [w('alive', 'gayi'), 'cheer', 'happy']], {sit: true, gaze: 'cam'});
      P.push({who: 'shopper', p: add([O.hosp, 0, 0], HOSP.nurse), ...seq(f, [[0, 'idle', 'worried'], [F(R.bones), 'talk', 'worried'], [F(R.alive), 'idle', 'happy']]), gaze: add([O.hosp, 0, 0], [0, 1.1, -0.9])});
      P.push({who: 'magee', p: add([O.hosp, 0, 0], HOSP.doctor), ...seq(f, [[0, 'think', 'neutral'], [F(R.bones), 'point', 'worried'], [F(R.alive), 'present', 'happy']]), gaze: add([O.hosp, 0, 0], [0, 1.1, -0.9])});
      break;
    }
    case 'stage': {
      fx.cert = k01(f, w('record', 'naam'), w('record', 'naam') + 12); fx.trophy = k01(f, w('guinness', 'Guinness') + 3, w('guinness', 'Guinness') + 16);
      Ve(add([O.stage, 0, 0], STAGE.vesna), [[0, 'proud', 'proud'], [w('record', 'naam'), 'present', 'happy'], [F(R.guinness), 'cheer', 'happy']], {gaze: 'cam'});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, fx};
}
