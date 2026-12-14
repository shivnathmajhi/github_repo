// SET - "Flight 367": the flight kit; stage().fx picks the scene.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {FlightSet} from '../../engine/kits/flight/flight';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'viraj/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => <FlightSet f={f} fx={st.fx} cam={cam} />;
export const SetAfter: React.FC<P> = () => null;
