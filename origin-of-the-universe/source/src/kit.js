import * as THREE from 'three';
export { THREE };
export const COL = { gold: new THREE.Color('#dc9d35'), deepgold: new THREE.Color('#c98f35'), lapis: new THREE.Color('#1d459c'), silver: new THREE.Color('#c7d0dd'), white: new THREE.Color('#fff4dc') };
export const small = Math.min(innerWidth, innerHeight) < 600 || /iPad|iPhone|Android/.test(navigator.userAgent);
export const rnd = (seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(7);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const shared = { uPx: { value: 1 }, uT: { value: 0 } }; // uPx: pixels per world unit at distance 1

export const NOISE = `
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;

/** Additive points. attrs: {name:[array,itemSize]}; vert must set vec3 pos, float size, vColor, vA */
export function points(n, attrs, vert, uniforms = {}, soft = 'float a=exp(-d*d*7.)*smoothstep(1.,.6,d);') {
  const g = new THREE.BufferGeometry();
  for (const k in attrs) g.setAttribute(k, new THREE.BufferAttribute(attrs[k][0], attrs[k][1]));
  if (!attrs.position) g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const decl = Object.keys(attrs).filter(k => k !== 'position').map(k => `attribute ${['', 'float', 'vec2', 'vec3', 'vec4'][attrs[k][1]]} ${k};`).join('\n');
  const ud = Object.keys(uniforms).map(k => `uniform ${uniforms[k].value?.isColor || uniforms[k].value?.isVector3 ? 'vec3' : 'float'} ${k};`).join('\n');
  const m = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uPx: shared.uPx, uT: shared.uT }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uPx,uT;${ud}${decl}varying vec3 vColor;varying float vA;${NOISE}
void main(){vec3 pos=position;float size=1.;vColor=vec3(1.);vA=1.;${vert}
vec4 mv=modelViewMatrix*vec4(pos,1.);gl_Position=projectionMatrix*mv;float s=size*uPx/max(.05,-mv.z);vA*=min(1.,s*s/2.2);gl_PointSize=clamp(s,1.5,220.);}`,
    fragmentShader: `varying vec3 vColor;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;${soft}gl_FragColor=vec4(vColor*a*vA,1.);}`,
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
}

let glowTex;
export function glow(color, size, strength = 1) {
  if (!glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let i = 0; i <= 10; i++) { const t = i / 10; g.addColorStop(t, `rgba(255,255,255,${Math.pow(1 - t, 3)})`); }
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); glowTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(color).multiplyScalar(strength), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.setScalar(size); return s;
}
export const metal = (color = COL.gold, rough = .3) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMapIntensity: 1.25 });
export const lineLoop = (r, color, op = .5, seg = 160) => {
  const p = []; for (let i = 0; i <= seg; i++) p.push(new THREE.Vector3(Math.cos(i / seg * 6.28319) * r, 0, Math.sin(i / seg * 6.28319) * r));
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), new THREE.LineBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }));
};
export function bvColor(bv) { // star colour index to rough RGB
  const t = clamp((bv + .3) / 2); const c = new THREE.Color();
  return t < .35 ? c.setRGB(lerp(.62, 1, t / .35), lerp(.76, .98, t / .35), 1) : c.setRGB(1, lerp(.98, .62, (t - .35) / .65), lerp(1, .32, (t - .35) / .65));
}
import stars from '../data/stars.json';
export const STARS = stars;
export const starDir = (ra, dec, r = 1) => { const a = ra * Math.PI / 180, d = dec * Math.PI / 180; return new THREE.Vector3(Math.cos(d) * Math.cos(a) * r, Math.sin(d) * r, -Math.cos(d) * Math.sin(a) * r); };
export function realSky(R = 60, gain = 1) {
  const n = STARS.length / 4, P = new Float32Array(n * 3), C = new Float32Array(n * 3), S = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const [ra, dec, mag, bv] = STARS.slice(i * 4, i * 4 + 4); starDir(ra, dec, R).toArray(P, i * 3);
    const f = Math.pow(2.512, -(mag - 2) * .55); bvColor(bv).multiplyScalar(clamp(.35 + f * .8, 0, 2.6) * gain).toArray(C, i * 3); S[i] = R * .0052 * clamp(.55 + f * .75, .5, 2.4);
  }
  return points(n, { position: [P, 3], aC: [C, 3], aS: [S, 1] }, `size=aS*(.9+.1*sin(uT*1.7+position.x*9.));vColor=aC;`);
}
