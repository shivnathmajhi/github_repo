// CAMERA - "Flight 367": one continuous take per location; push-ins on the words, arcs / pull-backs on reveals, hard cuts on scene changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {O, AIR, HOLD, SNOW, HOSP, STAGE} from '../../engine/kits/flight/flight';
export const PROPS: Props = {
  plane: [[O.jet + 1, 0, 0], [6.5, 5, 2.4]], tailfall: [[O.jet, 0, 0], [6.4, 3.6, 2.6]],
  roster: [[O.air, 3.35, -4.8], [2.0, 0.62, 0.05]], ticket: [[O.air - 0.3, 1.1, -0.35], [0.3, 0.16, 0.1]],
  bomb: [[O.hold + HOLD.bomb[0], HOLD.bomb[1], HOLD.bomb[2]], [0.4, 0.5, 0.3]], holdwide: [[O.hold, 1.0, -1.0], [2.4, 1.0, 0.8]],
  wreck: [[O.snow + 1.0, 1.3, -2.6], [6.4, 2.4, 2.2]], branches: [[O.snow + SNOW.branches[0], SNOW.branches[1], SNOW.branches[2]], [1.7, 1.3, 0.8]],
  cabinMid: [[O.cab + 1.0, 1.1, -0.3], [4.6, 1.1, 1.2]], cabinEnd: [[O.cab + 5.8, 1.0, 0.0], [2.4, 1.0, 1.0]], cartspot: [[O.cab + 6.3, 0.6, 0.0], [0.7, 0.7, 0.5]],
  monitor: [[O.hosp + HOSP.monitor[0], 1.3, HOSP.monitor[2]], [0.4, 0.35, 0.1]], cal: [[O.hosp - 4.0, 1.9, -3.1], [0.4, 0.5, 0.05]],
  cert: [[O.stage + STAGE.board[0], STAGE.board[1], STAGE.board[2]], [1.25, 0.85, 0.05]], podium: [[O.stage + STAGE.podium[0], 1.2, STAGE.podium[2]], [0.5, 0.4, 0.3]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'free fall: close on her, pull back on "height", push in on the question', keys: [
    K(R.hook, 'vesna', 'MCU', 0, 2, 38, {push: 1.05, track: 4}),
    K(t('fall', 'height') - 0.1, 'vesna', 'MS', 12, 0, 40, {move: 'pullpush', bump: 0.15, lead: 0.2, dur: 0.8, track: 4}),
    K(R.question, 'vesna', 'MCU', -8, 0, 36, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.05, track: 4})]},
  {name: 'year', why: 'cut: the JAT check-in desk, 1972; she introduces herself', keys: [
    K(R.year, ['vesna', 'goldman'], 'MS', 14, 6, 40, {push: 1.04}),
    K(t('vesna', 'Vulovic'), 'vesna', 'MCU', -10, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04}),
    K(R.yahi, 'vesna', 'MS', 8, 4, 38, {move: 'arc', lead: 0.15, dur: 0.8}),
    K(R.crazy, 'vesna', 'MCU', 4, 2, 34, {move: 'dolly', lead: 0.12, dur: 0.5, push: 1.05}),
    K(R.notmeant, 'vesna', 'MS', -12, 4, 38, {move: 'arc', lead: 0.15, dur: 0.7}),
    K(R.mistake, ['goldman', 'prop:roster'], 'MS', -10, 12, 40, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 0.8}),
    K(t('mistake', 'mistake') - 0.1, 'prop:roster', 'MCU', 0, 8, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.04}),
    K(t('mistake', 'galti'), ['vesna', 'goldman'], 'MS', 10, 6, 40, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'jat', why: 'cut: the airliner cruising, then climbing after take-off', keys: [
    K(R.jat, 'prop:plane', 'WS', -10, 4, 40, {push: 1.03}),
    K(R.takeoff, 'prop:plane', 'WS', 14, 2, 40, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.03})]},
  {name: 'hold', why: 'cut: the baggage hold, push to the bomb, blast', keys: [
    K(R.hold, 'prop:holdwide', 'MS', 10, 6, 40, {push: 1.03}),
    K(t('hold', 'mein'), 'prop:bomb', 'MCU', 0, 6, 34, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
    K(R.blast, 'prop:holdwide', 'MS', 0, 6, 44, {move: 'pullpush', bump: 0.2, lead: 0.05, dur: 0.5})]},
  {name: 'alt', why: 'cut: cruising altitude, then the plane splits in three', keys: [
    K(R.alt, 'prop:plane', 'WS', 8, 3, 40, {push: 1.02}),
    K(R.split, 'prop:plane', 'WS', -6, 3, 42, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8}),
    K(R.three, 'prop:plane', 'WS', 0, 2, 46, {move: 'dolly', lead: 0.1, dur: 0.8})]},
  {name: 'pressure', why: 'cut: the cabin - passengers are pulled out, camera runs with them to the torn end', keys: [
    K(R.pressure, 'prop:cabinMid', 'WS', 0, 4, 40, {push: 1.02}),
    K(t('pressure', 'baaki'), 'prop:cabinEnd', 'MS', -14, 4, 42, {move: 'dolly', lead: 0.2, dur: 0.9})]},
  {name: 'lekin', why: 'cut: Vesna by the trolley; the trolley tips over her', keys: [
    K(R.lekin, 'vesna', 'MS', 8, 4, 38, {push: 1.04}),
    K(R.cart, ['vesna', 'prop:cartspot'], 'MS', -10, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8}),
    K(t('cart', 'neeche'), 'vesna', 'MCU', 0, 2, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
  {name: 'tail', why: 'cut: the tail section tumbles down through the clouds', keys: [
    K(R.tail, 'prop:tailfall', 'MS', -8, 10, 42, {push: 1.03}),
    K(t('tail', 'ghane'), 'prop:tailfall', 'WS', 8, 12, 44, {move: 'arc', lead: 0.2, dur: 1.0})]},
  {name: 'crash', why: 'cut: the snowy forest, the tail slams in', keys: [
    K(R.crash, 'prop:wreck', 'WS', -14, 6, 42, {push: 1.0}),
    K(t('crash', 'angle'), 'prop:wreck', 'MS', 8, 4, 40, {move: 'pullpush', bump: 0.15, lead: 0.2, dur: 0.9})]},
  {name: 'trees', why: 'cut: branches and deep snow absorb the impact; Vesna slumped by the wreck', keys: [
    K(R.trees, 'prop:branches', 'MS', 10, 6, 38, {push: 1.04}),
    K(R.absorb, ['vesna', 'prop:wreck'], 'MS', -12, 6, 40, {move: 'arc', lead: 0.2, dur: 0.9}),
    K(R.saved, 'vesna', 'MCU', 6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.05})]},
  {name: 'coma', why: 'cut: hospital - monitor beeps, days pass on the calendar', keys: [
    K(R.coma, ['vesna', 'prop:monitor'], 'MS', -8, 4, 40, {push: 1.04}),
    K(t('coma', 'dino'), 'prop:cal', 'MCU', 0, 2, 34, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'bones', why: 'doctor and nurse at the bed; she wakes up', keys: [
    K(R.bones, ['vesna', 'magee', 'shopper'], 'MS', 6, 6, 42, {push: 1.03}),
    K(R.alive, 'vesna', 'MCU', 4, 2, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.06})]},
  {name: 'record', why: 'cut: the record stage - the certificate, then the trophy', keys: [
    K(R.record, 'vesna', 'MS', 10, 4, 38, {push: 1.04}),
    K(t('record', 'naam'), ['vesna', 'prop:cert'], 'MS', -12, 6, 40, {move: 'arc', lead: 0.2, dur: 0.9}),
    K(R.guinness, ['vesna', 'prop:podium'], 'MS', 12, 4, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8})]},
  {name: 'galti', why: 'cut: back at the desk - the mistake that saved her; the roster gets a check', keys: [
    K(R.galti, 'vesna', 'MS', -10, 4, 38, {push: 1.04}),
    K(R.end, ['vesna', 'prop:roster'], 'MS', 8, 8, 40, {move: 'arc', lead: 0.2, dur: 0.9}),
    K(t('end', 'jaan'), 'vesna', 'MCU', 0, 2, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.06})]},
];
export const KICKS: Kick[] = [{t: t('blast', 'blast'), a: 0.8, z: 0.015}, {t: t('crash', 'crash') + 0.12, a: 0.7, z: 0.014}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: t('blast', 'blast'), a: 0.85}];
