// LOOK - "Flight 367": daylight in every scene (cutaway sets are open-roofed), a story-driven sun target per scene.
import type {Tod} from '../../engine/look/look';
import {lightAt} from './scenes';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
/** engine v4: the sun / shadow target follows the active scene (scenes sit 150 m apart) */
export const LIGHT_AT = (f: number): [number, number] => lightAt(f);
