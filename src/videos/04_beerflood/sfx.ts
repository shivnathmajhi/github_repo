// SOUND EFFECTS - "The London Beer Flood": each cue starts on the exact frame of its on-screen event; whooshes start 0.12 s before the cut.
import {type Sfx, cue, WHOOSH_LEAD as L} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const SFX: Sfx[] = [
  cue(R.clerk - L, 'whoosh', 'cut inside the brewery', 0.28),
  cue(t('hoop', 'slipped') + 0.15, 'tick', 'the iron hoop slips down the vat', 0.25),
  cue(t('later', 'fixed'), 'paper', 'the FIX LATER note pops onto the vat', 0.25),
  cue(t('burst', 'burst'), 'impact', 'the vat bursts', 0.3),
  cue(R.flood - L, 'whoosh_soft', 'cut to the street as the beer wave rolls in', 0.3),
  cue(R.court - L, 'whoosh', 'cut to the courtroom', 0.28),
  cue(t('court', 'Act') + 0.05, 'thud', 'the gavel hits', 0.28),
  cue(t('court', 'Act') + 0.5, 'stamp', 'the ACT OF GOD card slams on the wall', 0.28),
  cue(t('blamed', 'nobody') + 0.1, 'stamp', 'the NO ONE TO BLAME card slams on the wall', 0.25),
  cue(R.theatre - L, 'whoosh', 'cut to the theatre front', 0.28),
  cue(R.theatre + 0.3, 'pop', 'the theatre sign pops on', 0.26),
  cue(R.end - L, 'whoosh', 'cut back to the beer-soaked street', 0.28),
];
