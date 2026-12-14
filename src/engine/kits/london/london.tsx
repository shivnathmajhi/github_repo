// ENGINE kit "london" (engine v4): 1814 London - the Horse Shoe Brewery street, the brewery floor with the giant vat, a courtroom and
// the Dominion Theatre front. Same language as the other kits (flat toon solids with vertex colours, painted cards, ink outlines).
// Scenes sit 150 m apart along x; stage().fx.scene picks the one drawn.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon} from '../../look/look';
import {Dome} from '../flight/flight';

export type V3 = [number, number, number];
export const O = {street: 0, inner: 150, court: 300, theatre: 450};
export type Scene = keyof typeof O;
export type LondonFx = {scene: Scene; hoop?: number; burst?: number; note?: number; flood?: number; pool?: number; hats?: number; stamp?: number; blame?: number; gavel?: number; marquee?: number; innerBeer?: number};
const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);

const CARDS: Record<string, THREE.Texture> = {};
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (CARDS[key]) return CARDS[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return (CARDS[key] = t);
}
const label = (g: CanvasRenderingContext2D, txt: string, x: number, y: number, maxW: number, size: number, col = INK) => { let s = size; do { g.font = `900 ${s}px ${FONT}`; s -= 2; } while (g.measureText(txt).width > maxW && s > 10); g.fillStyle = col; g.fillText(txt, x, y); };

const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 20), SPH = new THREE.SphereGeometry(1, 12, 9), SPHL = new THREE.SphereGeometry(1, 9, 6);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = geo.index ? geo.toNonIndexed() : geo.clone(); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (c.attributes.uv1) c.deleteAttribute('uv1'); (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3) { this.add(k, BOX, col, p, s, r); }
  geo(k: string) { return mergeGeometries(this.B[k])!; }
}
const useMat = () => useMemo(() => lookToon({vertexColors: true}), []);
const useBuilt = (fn: (b: Build) => void, keys: string[]) => useMemo(() => { const b = new Build(); fn(b); return Object.fromEntries(keys.map((k) => [k, b.geo(k)])) as Record<string, THREE.BufferGeometry>; }, []);   // eslint-disable-line
const Mesh: React.FC<{g: THREE.BufferGeometry; m: THREE.Material; shadow?: boolean; pos?: V3; rot?: V3}> = ({g, m, shadow = true, pos, rot}) => <mesh geometry={g} material={m} castShadow={shadow} receiveShadow position={pos} rotation={rot} frustumCulled={false} />;
const Q: React.FC<{tex: THREE.Texture; pos: V3; size: [number, number]; rot?: V3; sc?: number; lit?: boolean}> = ({tex, pos, size, rot = [0, 0, 0], sc = 1, lit}) =>
  <mesh geometry={PLANE} position={pos} rotation={rot} scale={[size[0] * sc, size[1] * sc, 1]} receiveShadow>{lit ? <meshBasicMaterial map={tex} toneMapped={false} /> : <primitive object={lookToon({map: tex})} attach="material" />}</mesh>;
const Solid: React.FC<{geo: THREE.BufferGeometry; col: string; pos: V3; sc: V3; rot?: V3; shadow?: boolean}> = ({geo, col, pos, sc, rot, shadow = true}) => <mesh geometry={geo} position={pos} scale={sc} rotation={rot} castShadow={shadow} receiveShadow><primitive object={lookToon({color: col})} attach="material" /></mesh>;
const BEER = '#b8741f', FOAM = '#f6e7b8';

// ---------- STREET (origin 0) ----------
export const STREET = {door: [-2.5, 0, -5.4] as V3, sign: [-2.5, 5.6, -4.8] as V3, wall: [-6.4, 0, -3.6] as V3};
const Street: React.FC<{fx: LondonFx; f: number}> = ({fx, f}) => {
  const m = useMat(), G = useBuilt((b) => {
    const r = R(7);
    b.box('g', '#8a8478', [0, -0.1, 0], [70, 0.2, 40]); for (let i = -14; i < 14; i++) b.box('g', '#6f6a60', [i * 2.5 + 0.7, 0.01, 0.5], [0.06, 0.02, 40]); for (let j = 0; j < 12; j++) b.box('g', '#6f6a60', [0, 0.01, -9 + j * 2.4], [70, 0.02, 0.06]);
    b.box('g', '#a8a296', [0, 0.06, -4.6], [70, 0.12, 2.0]);
    for (let i = 0; i < 9; i++) { const x = -22 + i * 5.5; if (Math.abs(x + 2.5) < 7) continue; const h = 5.5 + r() * 3; b.box('h', ['#a8624a', '#8a5a44', '#b8a07a', '#9a6a54'][i % 4], [x, h / 2, -7.8], [5.2, h, 3.2]); b.box('h', '#4a3a34', [x, h + 0.25, -7.8], [5.5, 0.5, 3.4]);
      for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) b.box('h', '#2a3a50', [x - 1.2 + k * 2.4, 1.8 + j * 2.4, -6.18], [0.9, 1.3, 0.08]); b.box('h', '#4a3a34', [x + 1.0, h + 1.0, -7.8], [0.7, 1.6, 0.7]); }
    b.box('b', '#8a4a3a', [-2.5, 4.5, -7.2], [10.5, 9, 3.6]); b.box('b', '#6a3a2e', [-2.5, 9.2, -7.2], [11, 0.6, 4]); b.box('b', '#1c1410', [STREET.door[0], 1.6, -5.35], [2.6, 3.2, 0.2]); b.box('b', '#6a3a2e', [STREET.door[0], 3.35, -5.3], [3.0, 0.3, 0.3]);
    for (const x of [-6.3, -4.4, -0.6, 1.3]) for (const y of [2.0, 5.3, 7.2]) b.box('b', '#2a3a50', [x, y, -5.38], [0.9, 1.3, 0.08]);
    b.box('b', '#7a4a3a', [-8.4, 7, -7.2], [1.3, 14, 1.3]); b.box('b', '#5a3a2e', [-8.4, 14.1, -7.2], [1.7, 0.4, 1.7]);
    for (const x of [-9.5, 5.5]) { b.add('l', CYL, '#2a2a30', [x, 1.8, -3.6], [0.07, 3.6, 0.07]); b.box('l', '#f2b234', [x, 3.8, -3.6], [0.4, 0.5, 0.4]); }
    for (let i = 0; i < 6; i++) { const x = -5.9 + (i % 3) * 0.75, y = 0.35 + Math.floor(i / 3) * 0.7; b.add('l', CYL, '#7a4a2a', [x, y, -4.0], [0.34, 0.66, 0.34]); b.add('l', CYL, '#2a2a30', [x, y + 0.2, -4.0], [0.355, 0.05, 0.355]); b.add('l', CYL, '#2a2a30', [x, y - 0.2, -4.0], [0.355, 0.05, 0.355]); }
  }, ['g', 'h', 'b', 'l']);
  const sign = card('breweryfront', 768, 192, (g, w, h) => { g.fillStyle = '#16233a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2b234'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); label(g, 'MEUX & CO', w / 2, 62, 520, 70, '#f2b234'); label(g, 'HORSE SHOE BREWERY', w / 2, 140, 680, 58, '#f4ead6'); });
  const yr = card('year1814', 512, 160, (g, w, h) => { g.fillStyle = '#f4ead6'; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); label(g, 'LONDON, 1814', w / 2, h / 2, 440, 78); });
  const flood = fx.flood ?? 0, pool = fx.pool ?? 0, len = flood * 26, hWave = flood > 0 && flood < 1 ? 1.35 - 0.7 * flood : 0, poolH = 0.18 + 0.32 * pool, show = flood > 0;
  const hr = R(3), hats = useMemo(() => Array.from({length: 8}, (_, i) => [-1.5 + i * 2.0 + hr() * 0.5, 0.6 + hr() * 3.2, hr() * 0.6] as V3), []);
  const hk = fx.hats ?? 0;
  return (<group position={[O.street, 0, 0]}>
    <Mesh g={G.g} m={m} shadow={false} /><Mesh g={G.h} m={m} /><Mesh g={G.b} m={m} /><Mesh g={G.l} m={m} />
    <Q tex={sign} pos={[STREET.sign[0], 4.35, -5.3]} size={[6.2, 1.55]} />
    <Q tex={yr} pos={[-9.4, 2.3, -3.9]} size={[3.2, 1.0]} rot={[0, 0.35, 0]} sc={f < 140 ? 1 : 0} />
    {show && <group>
      <mesh position={[-3.2 + len / 2, (hWave || poolH) / 2, 1.6]} scale={[Math.max(0.01, len), hWave || poolH, 7.8]} geometry={BOX} castShadow receiveShadow><primitive object={lookToon({color: BEER}, 1)} attach="material" /></mesh>
      {Array.from({length: 18}, (_, i) => { const x = -3 + ((i * 7.3) % 1) * 0 + (i / 18) * len, z = -1.8 + ((i * 37) % 11) / 11 * 7.4; return i / 18 * len > 0.4 && <mesh key={'fm' + i} position={[x, (hWave || poolH) + 0.04, z]} scale={[0.34, 0.07, 0.34]} geometry={SPH}><meshBasicMaterial color={FOAM} fog={false} /></mesh>; })}
      {hWave > 0 && [0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[-3.2 + len + 0.1, hWave * 0.65 + Math.sin(f * 0.7 + i) * 0.08, -1.7 + i * 1.5]} scale={[0.9, hWave * 0.8, 0.9]} geometry={SPH}><meshBasicMaterial color={FOAM} fog={false} /></mesh>)}
    </group>}
    {hats.map((h, i) => i < Math.round(hk * 8) && <group key={i} position={[h[0], poolH + 0.05, 1.2 + h[2] + (i % 3) * 1.1]}>
      <mesh position={[0, 0.12, 0]} scale={[0.22, 0.2, 0.22]} geometry={CYL}><primitive object={lookToon({color: i % 2 ? '#2a2a30' : '#5a3a2a'})} attach="material" /></mesh>
      <mesh scale={[0.36, 0.03, 0.36]} geometry={CYL}><primitive object={lookToon({color: i % 2 ? '#2a2a30' : '#5a3a2a'})} attach="material" /></mesh></group>)}
  </group>);
};

// ---------- BREWERY FLOOR (origin 150): the giant vat ----------
export const INNER = {vat: [-2.4, 0, -2.6] as V3, rad: 2.2, high: 6.7, clerk: [2.4, 0, -0.2] as V3, hoopY: 3.3, noteAt: [-0.55, 2.4, -0.45] as V3};
const Inner: React.FC<{fx: LondonFx; f: number}> = ({fx, f}) => {
  const m = useMat(), G = useBuilt((b) => {
    const r = R(17);
    b.box('f', '#6b4a2e', [0, -0.1, -1.5], [28, 0.2, 14]); for (let i = -8; i < 8; i++) b.box('f', '#5a3e26', [i * 1.8, 0.01, -1.5], [0.05, 0.02, 14]);
    b.box('w', '#9a5a44', [0, 5, -6.2], [28, 10, 0.4]); for (let i = -6; i < 6; i++) for (let j = 0; j < 5; j++) b.box('w', '#8a4a38', [i * 2.4 + (j % 2) * 1.2, 0.6 + j * 2, -5.97], [2.3, 0.1, 0.05]);
    for (const x of [-9, -3, 3, 9]) b.box('w', '#4a3426', [x, 5, -5.9], [0.6, 10, 0.5]); b.box('w', '#4a3426', [0, 9.6, -5.8], [28, 0.5, 0.6]);
    for (const x of [-7.5, 6.5]) b.box('w', '#dfe8f0', [x, 6.2, -5.95], [1.4, 2.4, 0.06]);
    for (let i = 0; i < 5; i++) { const x = 5.2 + (i % 3) * 0.9, y = 0.4 + Math.floor(i / 3) * 0.8; b.add('o', CYL, '#7a4a2a', [x, y, -3.6], [0.4, 0.78, 0.4]); b.add('o', CYL, '#2a2a30', [x, y + 0.24, -3.6], [0.42, 0.05, 0.42]); b.add('o', CYL, '#2a2a30', [x, y - 0.24, -3.6], [0.42, 0.05, 0.42]); }
    b.box('o', '#8a6a44', [7.5, 0.3, -1.4], [1.4, 0.6, 1.0]); b.box('o', '#8a6a44', [-7.6, 0.4, -1.2], [1.2, 0.8, 1.0]);
    b.box('o', '#6a4a2e', [-6.2, 3.0, -2.8], [0.1, 6.0, 0.16], [0, 0, 0.12]); b.box('o', '#6a4a2e', [-5.8, 3.0, -2.8], [0.1, 6.0, 0.16], [0, 0, 0.12]); for (let i = 0; i < 9; i++) b.box('o', '#6a4a2e', [-6.0 + i * 0.012, 0.5 + i * 0.62, -2.8], [0.5, 0.06, 0.1], [0, 0, 0.12]);
  }, ['f', 'w', 'o']);
  const vat = useBuilt((b) => { b.add('v', CYL, '#a8703c', [0, INNER.high / 2, 0], [INNER.rad, INNER.high, INNER.rad]); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; b.box('v', '#8a5a2e', [Math.cos(a) * (INNER.rad + 0.01), INNER.high / 2, Math.sin(a) * (INNER.rad + 0.01)], [0.07, INNER.high, 0.07], [0, -a, 0]); }
    b.add('v', CYL, '#7a5028', [0, INNER.high + 0.05, 0], [INNER.rad * 0.98, 0.12, INNER.rad * 0.98]); }, ['v']);
  const hoops = useMemo(() => [0.8, 2.0, 3.3, 4.5, 5.7].map((y) => y), []);
  const staves = useMemo(() => Array.from({length: 14}, (_, i) => i), []);
  const note = card('fixlater', 256, 192, (g, w, h) => { g.fillStyle = '#f7f1e2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c8432a'; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); label(g, 'FIX', w / 2, 54, 180, 60, '#c8432a'); label(g, 'LATER', w / 2, 128, 200, 62, '#c8432a'); });
  const hp = ease(fx.hoop ?? 0), bu = fx.burst ?? 0, [vx, , vz] = INNER.vat, np = pop(fx.note ?? 0);
  return (<group position={[O.inner, 0, 0]}>
    <Mesh g={G.f} m={m} shadow={false} /><Mesh g={G.w} m={m} /><Mesh g={G.o} m={m} />
    {bu <= 0 && <group position={[vx, 0, vz]}>
      <Mesh g={vat.v} m={m} />
      {hoops.map((y, i) => i === 2
        ? <mesh key={i} position={[0, y - 0.95 * hp, 0]} rotation={[0.22 * hp, 0, 0.16 * hp]} scale={[INNER.rad + 0.09, 0.16, INNER.rad + 0.09]} geometry={CYL} castShadow><primitive object={lookToon({color: '#2a2a30'})} attach="material" /></mesh>
        : <mesh key={i} position={[0, y, 0]} scale={[INNER.rad + 0.09, 0.16, INNER.rad + 0.09]} geometry={CYL} castShadow><primitive object={lookToon({color: '#2a2a30'})} attach="material" /></mesh>)}
    </group>}
    {bu > 0 && <group position={[vx, 0, vz]}>
      {staves.map((i) => { const a = i / 14 * Math.PI * 2, k = ease(bu); return <mesh key={i} position={[Math.cos(a) * (INNER.rad + 7 * k), INNER.high / 2 * (1 - 0.55 * k) + 0.4 * Math.sin(i * 3) * k, Math.sin(a) * (INNER.rad + 3 * k)]} rotation={[k * 3 * Math.cos(i), -a, k * (1 + Math.sin(i))]} scale={[0.34, INNER.high * 0.8, 0.14]} geometry={BOX} castShadow><primitive object={lookToon({color: '#a8703c'})} attach="material" /></mesh>; })}
      <mesh position={[0, 2.6, 1.0]} scale={[0.6 + 3.4 * ease(bu), 0.6 + 2.0 * ease(bu), 0.6 + 2.4 * ease(bu)]} geometry={SPH}><meshBasicMaterial color={BEER} transparent opacity={1 - 0.45 * ease(bu)} fog={false} /></mesh>
      <mesh position={[0, 0.8, 2.6]} scale={[0.4 + 4.5 * ease(bu), 0.2 + 0.5 * ease(bu), 0.4 + 3 * ease(bu)]} geometry={SPH}><meshBasicMaterial color={FOAM} fog={false} /></mesh>
    </group>}
    {(fx.note ?? 0) > 0 && <Q tex={note} pos={[INNER.vat[0] + 1.2, 3.0, INNER.vat[2] + INNER.rad + 0.6]} size={[0.9, 0.68]} sc={np} rot={[0, 0.2, -0.08]} />}
  </group>);
};

// ---------- COURTROOM (origin 300) ----------
export const COURT = {judge: [0, 0, -3.7] as V3, owner: [-2.6, 0, 0.4] as V3, bench: [0, 0.8, -2.9] as V3, wall: [0, 3.9, -5.4] as V3};
const Court: React.FC<{fx: LondonFx; f: number}> = ({fx, f}) => {
  const m = useMat(), G = useBuilt((b) => {
    for (let i = -8; i < 8; i++) for (let j = 0; j < 8; j++) b.box('f', (i + j) % 2 ? '#d8d0bc' : '#8a7a62', [i * 1.2 + 0.6, -0.04, -6 + j * 1.2 + 0.6], [1.2, 0.08, 1.2]);
    b.box('w', '#6a4a30', [0, 3.2, -5.6], [20, 6.4, 0.4]); for (let i = -8; i < 8; i++) b.box('w', '#58392a', [i * 1.25 + 0.6, 1.5, -5.38], [1.1, 2.5, 0.08]);
    b.box('w', '#4a3020', [0, 3.0, -5.36], [20, 0.18, 0.18]); b.box('w', '#8a1f2a', [0, 4.7, -5.36], [20, 2.4, 0.06]);
    b.box('b', '#6a4a30', [0, 0.6, -2.95], [5.0, 1.2, 0.5]); b.box('b', '#4a3020', [0, 1.25, -2.95], [5.3, 0.1, 0.8]);
    b.box('b', '#6a4a30', [-2.7, 0.45, -0.6], [1.6, 0.9, 1.0]); b.box('b', '#4a3020', [-2.7, 0.95, -0.6], [1.7, 0.1, 1.1]);
    b.box('b', '#6a4a30', [4.6, 0.5, -1.4], [2.2, 1.0, 3.0]); for (const z of [-2.3, -1.4, -0.5]) b.box('b', '#58392a', [4.6, 0.5, z], [2.3, 0.9, 0.7]);
    b.box('b', '#4a3020', [0, 1.35, -2.75], [0.5, 0.1, 0.5]);
  }, ['f', 'w', 'b']);
  const act = card('actofgod', 640, 256, (g, w, h) => { g.fillStyle = '#f7f1e2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a1f2a'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20); label(g, 'ACT OF GOD', w / 2, h / 2, 520, 110, '#8a1f2a'); });
  const blame = card('noblame', 640, 256, (g, w, h) => { g.fillStyle = '#f7f1e2'; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20); label(g, 'NO ONE', w / 2, 84, 460, 90); label(g, 'TO BLAME', w / 2, 178, 520, 90); });
  const gv = fx.gavel ?? 0, gAng = gv > 0 && gv < 1 ? -1.0 + 1.0 * Math.min(1, gv * 5) : -1.0;
  return (<group position={[O.court, 0, 0]}>
    <Mesh g={G.f} m={m} shadow={false} /><Mesh g={G.w} m={m} /><Mesh g={G.b} m={m} />
    <mesh position={[0.0, 1.45, -2.75]} rotation={[0, 0, gAng]} scale={[0.1, 0.1, 0.1]} geometry={BOX}><primitive object={lookToon({color: '#3a2418'})} attach="material" /></mesh>
    <mesh position={[0.35 * Math.sin(gAng + 1.0), 1.58, -2.75]} rotation={[0, 0, Math.PI / 2 + gAng]} scale={[0.07, 0.5, 0.07]} geometry={CYL}><primitive object={lookToon({color: '#6a4a30'})} attach="material" /></mesh>
    {(fx.stamp ?? 0) > 0 && <Q tex={act} pos={[0, 3.9, -5.28]} size={[3.4, 1.36]} sc={pop(fx.stamp ?? 0)} />}
    {(fx.blame ?? 0) > 0 && <Q tex={blame} pos={[0, 3.9, -5.27]} size={[3.0, 1.2]} sc={pop(fx.blame ?? 0)} />}
  </group>);
};

// ---------- THEATRE FRONT (origin 450) ----------
export const THEATRE = {sign: [0, 3.9, -3.9] as V3, door: [0, 1.4, -4.6] as V3};
const Theatre: React.FC<{fx: LondonFx; f: number}> = ({fx, f}) => {
  const m = useMat(), G = useBuilt((b) => {
    b.box('g', '#9a948a', [0, -0.1, 0], [50, 0.2, 30]); b.box('g', '#6f6a60', [0, 0.01, 3.4], [50, 0.03, 0.08]); b.box('g', '#a8a296', [0, 0.06, -3.4], [50, 0.12, 2.0]);
    b.box('t', '#e8dcc0', [0, 5.5, -6.6], [15, 11, 2.6]); for (let i = -6; i <= 6; i++) b.box('t', '#d4c6a2', [i * 1.15, 6.4, -5.25], [0.4, 8.0, 0.2]);
    b.box('t', '#b8a47a', [0, 10.8, -6.2], [16, 0.7, 3.0]); b.box('t', '#2a2a30', [0, 1.5, -5.3], [4.2, 3.0, 0.2]); for (const x of [-1.6, -0.55, 0.55, 1.6]) b.box('t', '#f2b234', [x, 1.5, -5.18], [0.9, 2.6, 0.05]);
    b.box('t', '#16233a', [0, 3.9, -4.4], [9.4, 1.5, 2.0]); b.box('t', '#f2b234', [0, 4.72, -3.38], [9.6, 0.12, 0.1]); b.box('t', '#f2b234', [0, 3.08, -3.38], [9.6, 0.12, 0.1]);
    for (const x of [-6.2, 6.2]) { b.box('t', '#8a2a2a', [x, 2.6, -5.1], [1.8, 2.8, 0.1]); b.box('t', '#f4ead6', [x, 2.6, -5.04], [1.5, 2.4, 0.04]); }
    for (const x of [-8.5, 8.5]) { b.add('l', CYL, '#2a2a30', [x, 1.8, -2.0], [0.07, 3.6, 0.07]); b.box('l', '#f2b234', [x, 3.8, -2.0], [0.4, 0.5, 0.4]); }
  }, ['g', 't', 'l']);
  const sign = card('dominion', 1024, 192, (g, w, h) => { g.fillStyle = '#16233a'; g.fillRect(0, 0, w, h); label(g, 'DOMINION THEATRE', w / 2, h / 2, 920, 120, '#ffe08a'); g.fillStyle = '#ffe08a'; for (let x = 20; x < w; x += 44) { g.beginPath(); g.arc(x, 14, 6, 0, 7); g.arc(x, h - 14, 6, 0, 7); g.fill(); } });
  const pst = card('poster', 256, 384, (g, w, h) => { g.fillStyle = '#8a2a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4ead6'; g.fillRect(14, 14, w - 28, h - 28); g.fillStyle = '#16233a'; g.fillRect(24, 24, w - 48, 200); label(g, 'NOW', w / 2, 290, 180, 60); label(g, 'SHOWING', w / 2, 340, 200, 40); });
  const mq = pop(fx.marquee ?? 1);
  return (<group position={[O.theatre, 0, 0]}>
    <Mesh g={G.g} m={m} shadow={false} /><Mesh g={G.t} m={m} /><Mesh g={G.l} m={m} />
    <Q tex={sign} pos={[0, 3.9, -3.36]} size={[9.0, 1.4]} sc={mq} lit />
    {[-6.2, 6.2].map((x) => <Q key={x} tex={pst} pos={[x, 2.6, -5.0]} size={[1.4, 2.1]} />)}
  </group>);
};

export const LondonSet: React.FC<{f: number; fx: LondonFx; cam: THREE.Vector3}> = ({f, fx, cam}) => (<>
  <Dome cam={cam} kind="overcast" />
  {fx.scene === 'street' && <Street fx={fx} f={f} />}
  {fx.scene === 'inner' && <Inner fx={fx} f={f} />}
  {fx.scene === 'court' && <Court fx={fx} f={f} />}
  {fx.scene === 'theatre' && <Theatre fx={fx} f={f} />}
</>);
