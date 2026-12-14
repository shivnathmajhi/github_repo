// CAMERA - "The London Beer Flood": one continuous take per location, push-ins on the words, hard cuts on scene changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {O, INNER, COURT, THEATRE} from '../../engine/kits/london/london';
export const PROPS: Props = {
  streetwide: [[O.street - 0.5, 1.5, 1.0], [3.4, 1.5, 1.5]], front: [[O.street - 2.5, 3.0, -5.3], [3.2, 3.0, 0.5]],
  vatprop: [[O.inner + INNER.vat[0], 3.4, INNER.vat[2]], [2.4, 3.4, 2.4]], hoopprop: [[O.inner + INNER.vat[0], INNER.hoopY, INNER.vat[2] + 2.0], [1.6, 0.9, 0.5]], note: [[O.inner + INNER.vat[0] + 1.2, 3.0, INNER.vat[2] + 2.8], [0.5, 0.4, 0.1]],
  wave: [[O.street + 1.5, 0.8, 1.6], [3.8, 1.0, 2.0]], hatsrow: [[O.street + 3.5, 0.4, 2.0], [3.6, 0.5, 1.6]],
  bench: [[O.court, 1.3, -3.2], [2.6, 0.9, 0.7]], stamp: [[O.court, 3.9, -5.3], [1.7, 0.7, 0.1]], marquee: [[O.theatre, 3.9, -3.4], [4.5, 0.8, 0.1]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'date', why: 'London 1814: wide on the street, then onto the brewery front', keys: [
    K(R.date, 'prop:streetwide', 'MS', -12, 6, 40, {push: 1.03}),
    K(t('date', 'London'), 'prop:front', 'MS', 8, 8, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.04}),
    K(R.brew, 'prop:front', 'MS', -6, 8, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.03})]},
  {name: 'clerk', why: 'cut: inside the brewery; the clerk, the slipped hoop, the giant vat, the note, the burst', keys: [
    K(R.clerk, 'goldman', 'MS', -8, 4, 38, {push: 1.04}),
    K(R.hoop, 'prop:hoopprop', 'MS', -10, 6, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05}),
    K(R.vat, 'prop:vatprop', 'WS', 10, 6, 44, {move: 'pullpush', bump: 0.12, lead: 0.2, dur: 0.9}),
    K(R.later, ['goldman', 'prop:note'], 'MS', -8, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8}),
    K(R.burst, 'prop:vatprop', 'WS', 0, 6, 46, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.5})]},
  {name: 'flood', why: 'cut: the beer wave rolls down the street; then the hats of the people it took', keys: [
    K(R.flood, 'prop:wave', 'MS', -14, 5, 42, {push: 1.02}),
    K(t('flood', 'gallons') + 0.4, 'prop:wave', 'MS', 12, 4, 42, {move: 'arc', lead: 0.2, dur: 1.0}),
    K(R.died, 'prop:hatsrow', 'MS', 6, 6, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'court', why: 'cut: the courtroom - gavel, ACT OF GOD, then no one to blame', keys: [
    K(R.court, ['preacher', 'prop:bench'], 'MS', -8, 4, 40, {push: 1.03}),
    K(t('court', 'Act'), 'prop:stamp', 'MCU', 0, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(R.blamed, 'magee', 'MS', 10, 4, 38, {move: 'arc', lead: 0.15, dur: 0.7})]},
  {name: 'theatre', why: 'cut: the theatre that stands on the spot today', keys: [
    K(R.theatre, 'prop:marquee', 'MS', -8, 6, 40, {push: 1.04}),
    K(t('theatre', 'stands'), ['woman', 'man'], 'MS', 6, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.8})]},
  {name: 'end', why: 'cut: back on the street, knee-deep in beer', keys: [
    K(R.end, ['woman', 'man', 'kid'], 'MS', -10, 4, 40, {push: 1.04})]},
];
export const KICKS: Kick[] = [{t: t('burst', 'burst') + 0.05, a: 0.8, z: 0.015}, {t: t('court', 'Act') + 0.1, a: 0.5, z: 0.01}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
