// SOUND EFFECTS - "Flight 367": every cue starts on the exact frame of its on-screen event; whooshes start 0.12 s before the cut.
import {type Sfx, cue, WHOOSH_LEAD as L} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const SFX: Sfx[] = [
  cue(t('hook', 'bina'), 'whoosh_soft', 'she starts falling through the clouds', 0.25),
  cue(R.year - L, 'whoosh', 'cut to the JAT check-in desk', 0.28),
  cue(t('mistake', 'mistake') + 0.25, 'stamp', 'MISTAKE stamp slams on the roster', 0.3),
  cue(t('mistake', 'galti'), 'paper', 'the flight 367 ticket pops onto the desk', 0.25),
  cue(R.jat - L, 'whoosh', 'cut to the airliner in the sky', 0.28),
  cue(R.hold - L, 'whoosh', 'cut into the baggage hold', 0.28),
  cue(t('hold', 'compartment'), 'tick', 'the bomb fuse spark flickers', 0.25),
  cue(t('blast', 'blast'), 'impact', 'the bomb blast flash', 0.3),
  cue(R.alt - L, 'whoosh', 'cut back to the plane at altitude', 0.28),
  cue(t('split', 'hawa') + 0.35, 'thud', 'the airliner cracks apart', 0.28),
  cue(R.pressure - L, 'whoosh', 'cut into the cabin', 0.28),
  cue(t('pressure', 'hote'), 'whoosh_soft', 'passengers get pulled toward the torn end', 0.28),
  cue(R.lekin - L, 'whoosh', 'cut to Vesna by the trolley', 0.28),
  cue(t('cart', 'neeche'), 'thud', 'the trolley tips over her', 0.28),
  cue(R.tail - L, 'whoosh', 'cut to the tail section tumbling through clouds', 0.28),
  cue(R.crash - L, 'whoosh', 'cut to the snowy forest', 0.28),
  cue(t('crash', 'crash') + 0.12, 'impact', 'the tail slams into the snow', 0.3),
  cue(R.trees - L, 'whoosh_soft', 'cut to the snowy branches', 0.25),
  cue(R.coma - L, 'whoosh', 'cut to the hospital room', 0.28),
  cue(R.coma + 0.45, 'tick', 'the heart monitor dot passes', 0.22),
  cue(t('alive', 'gayi'), 'chime_up', 'she opens her eyes and smiles', 0.26),
  cue(R.record - L, 'whoosh', 'cut to the record stage', 0.28),
  cue(t('record', 'naam') + 0.05, 'pop', 'the world record certificate pops up', 0.28),
  cue(t('guinness', 'Guinness') + 0.1, 'pop', 'the gold trophy pops onto the podium', 0.28),
  cue(R.galti - L, 'whoosh', 'cut back to the check-in desk', 0.28),
  cue(t('end', 'jaan') + 0.05, 'chime_up', 'the green check mark pops on the roster', 0.26),
];
