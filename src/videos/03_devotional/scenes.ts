// SCENES - which flight-kit scene each beat is in (pure data: timeline only, no engine imports that loop back to @story/look).
import {shotAt} from '../../engine/core/clock';
import {O, type Scene} from '../../engine/kits/flight/flight';
export const BEAT_SCENE: Record<string, Scene> = {hook: 'sky', fall: 'sky', question: 'sky', year: 'air', vesna: 'air', yahi: 'air', crazy: 'air', notmeant: 'air', mistake: 'air',
  jat: 'jet', takeoff: 'jet', hold: 'hold', blast: 'hold', alt: 'jet', split: 'jet', three: 'jet', pressure: 'cab', lekin: 'cab', cart: 'cab', tail: 'jet',
  crash: 'snow', trees: 'snow', absorb: 'snow', saved: 'snow', coma: 'hosp', bones: 'hosp', alive: 'hosp', record: 'stage', guinness: 'stage', galti: 'air', end: 'air'};
export const sceneOf = (f: number): Scene => BEAT_SCENE[shotAt(f).name];
export const lightAt = (f: number): [number, number] => [O[sceneOf(f)], 0];
