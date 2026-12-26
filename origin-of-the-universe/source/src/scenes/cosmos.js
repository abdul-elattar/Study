import { THREE, COL, metal, glow, points, rnd, NOISE, shared, smooth, small, clamp, lerp, realSky, STARS, starDir, lineLoop } from '../kit.js';
import LINES from '../../data/lines.json';
const base = () => { const scene = new THREE.Scene(), pivot = new THREE.Group(); scene.add(pivot); return { scene, pivot }; };
export const empty = () => ({ ...base(), cam: [0, 0, 6], bloom: 0, blank: true, update() {} });

export function be() {
  const { scene, pivot } = base(), n = small ? 7000 : 12000;
  const c = document.createElement('canvas'); c.width = 640; c.height = 512; const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#fff'; x.font = '330px "Amiri Quran"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillText('كُن', 320, 235);
  const d = x.getImageData(0, 0, 640, 512).data, px = []; let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
  for (let j = 0; j < 512; j += 1) for (let i = 0; i < 640; i += 1) if (d[(j * 640 + i) * 4 + 3] > 128) { px.push([i, j]); x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); }
  const W = new Float32Array(n * 3), D = new Float32Array(n * 3), S = new Float32Array(n), k = 3.7 / Math.max(x1 - x0, y1 - y0, 1);
  for (let i = 0; i < n; i++) { const q = px.length ? px[Math.floor(rnd() * px.length)] : [320, 256]; W.set([(q[0] + rnd() - (x0 + x1) / 2) * k, -(q[1] + rnd() - (y0 + y1) / 2) * k, (rnd() - .5) * .22], i * 3);
    const z = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - z * z), R = 4 + rnd() * 5; D.set([r * Math.cos(a) * R, z * R, r * Math.sin(a) * R], i * 3); S[i] = rnd(); }
  const u = { uG: { value: 0 }, uC: { value: 0 } };
  pivot.add(points(n, { aW: [W, 3], aD: [D, 3], aS: [S, 1] }, `float g=smoothstep(aS*.45,aS*.45+.55,uG);vec3 w=aW+(vec3(vn(aW*3.+uT*.35),vn(aW*3.+31.+uT*.35),vn(aW*3.+77.))-.5)*.07;float an=(1.-g)*2.4;vec3 far=aD;far.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*far.xz;
   pos=mix(far,w,g)*(1.-smoothstep(aS*.3,1.,uC));size=.026+.024*aS;vColor=mix(vec3(.45,.6,1.),vec3(1.,.7,.3),g)*.5;vA=smoothstep(.0,.35,g)*(1.-.75*uC);`, u));
  const pt = glow('#ffe2ad', 1, 1.6); pivot.add(pt); let g = 0;
  return { scene, pivot, cam: [0, 0, 6.6], bloom: .3, swing: .35, enter() { g = 0; }, update({ p, dt, t }) { g += dt * .42; u.uG.value = clamp(g); u.uC.value = smooth(.74, .97, p); pt.material.opacity = smooth(.8, .97, p); pt.scale.setScalar(.5 + .6 * smooth(.8, 1, p) + Math.sin(t * 5) * .04); } };
}

// --- expansion, shared by "stretched wide" and "running time backwards"
function galaxyField(count) {
  const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.attributes.position = q.attributes.position; g.attributes.uv = q.attributes.uv;
  const O = new Float32Array(count * 3), Q = new Float32Array(count * 4), M = new Float32Array(count * 4), e = new THREE.Euler(), qt = new THREE.Quaternion();
  for (let i = 0; i < count; i++) { const z = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - z * z), R = i ? Math.cbrt(rnd()) * 3.4 : 0; O.set([r * Math.cos(a) * R, z * R, r * Math.sin(a) * R], i * 3);
    qt.setFromEuler(e.set(rnd() * 6, rnd() * 6, rnd() * 6)); Q.set([qt.x, qt.y, qt.z, qt.w], i * 4); M.set([i ? .2 + rnd() * .22 : .5, rnd(), rnd() < .3 ? 1 : 0, rnd() * 6], i * 4); }
  g.setAttribute('aO', new THREE.InstancedBufferAttribute(O, 3)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(Q, 4)); g.setAttribute('aM', new THREE.InstancedBufferAttribute(M, 4)); g.instanceCount = count;
  const u = { uS: { value: 1 }, uH: { value: 0 }, uT: shared.uT };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aO;attribute vec4 aQ,aM;uniform float uS,uT;varying vec2 vU;varying vec4 vM;varying float vF;vec3 rot(vec3 v,vec4 q){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vU=uv*2.-1.;vM=aM;float an=uT*.12+aM.w;vec3 l=position*aM.x*mix(.35,1.,smoothstep(.02,.35,uS));l.xy=mat2(cos(an),sin(an),-sin(an),cos(an))*l.xy;vec3 w=aO*uS+rot(l,aQ);vec4 mv=modelViewMatrix*vec4(w,1.);vF=smoothstep(13.,3.,-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float uH;varying vec2 vU;varying vec4 vM;varying float vF;void main(){float r=length(vU);if(r>1.)discard;float th=atan(vU.y,vU.x);float arm=pow(.5+.5*cos(2.*th-log(r+.05)*5.),2.);float disc=exp(-r*3.6)*(.35+arm*1.4),core=exp(-r*r*46.)*1.5;float el=exp(-r*5.)*1.3;
float b=mix(disc+core,el,vM.z)*smoothstep(1.,.6,r);vec3 c=mix(mix(vec3(.5,.68,1.),vec3(1.,.78,.5),vM.y),vec3(1.,.82,.58),vM.z);c=mix(c,vec3(1.,.86,.62),core*.5);c=mix(c,vec3(1.,.5,.16)*1.8,uH);gl_FragColor=vec4(c*b*(.35+.85*vF),1.);}` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return { mesh, u };
}
function grid() {
  const p = [], n = 3, s = 1.15; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const ax of [0, 1, 2]) for (let k = -n; k < n; k++) { const a = [0, 0, 0], b = [0, 0, 0]; a[ax] = k * s; b[ax] = (k + 1) * s; a[(ax + 1) % 3] = b[(ax + 1) % 3] = i * s; a[(ax + 2) % 3] = b[(ax + 2) % 3] = j * s; p.push(...a, ...b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#6f8fd0', transparent: true, opacity: .06, depthWrite: false, blending: THREE.AdditiveBlending }));
}
export function expand() {
  const { scene, pivot } = base(), F = galaxyField(small ? 420 : 760), G = grid(); pivot.add(F.mesh, G); let s = .3;
  return { scene, pivot, cam: [0, .8, 8.6], bloom: .2, update({ p, t, dt }) { s += (lerp(.3, 1.5, smooth(.08, .95, p)) - s) * Math.min(1, dt * 3); F.u.uS.value = s; G.scale.setScalar(s); pivot.userData.spin = t * .03; } };
}
// flat LCDM + radiation: age (Gyr) as a function of scale factor, tabulated once
const TAB = (() => { const H = 14.51, Om = .315, Or = 9.2e-5, OL = 1 - Om - Or, out = []; let t = 0, a0 = 1e-6; t = H * a0 * a0 / (2 * Math.sqrt(Or));
  for (let i = 1; i <= 3000; i++) { const a = 1e-6 * Math.pow(1e6, i / 3000), m = (a + a0) / 2; t += H * (a - a0) / (m * Math.sqrt(Om / m ** 3 + Or / m ** 4 + OL)); out.push([t, a]); a0 = a; } return out; })();
export const AGE0 = TAB.at(-1)[0];
export const scaleAt = t => { let lo = 0, hi = TAB.length - 1; while (hi - lo > 1) { const m = lo + hi >> 1; TAB[m][0] < t ? lo = m : hi = m; } const [t0, a0] = TAB[lo], [t1, a1] = TAB[hi]; return a0 + (a1 - a0) * clamp((t - t0) / (t1 - t0)); };
export function rewind() {
  const { scene, pivot } = base(), F = galaxyField(small ? 420 : 760), G = grid(), fire = glow('#ffb35c', 1, 1.5), hot = glow('#fff1d6', 1, 1.6); pivot.add(F.mesh, G, fire, hot);
  const st = { u: 1 }; let a = 1; const el = id => document.getElementById(id);
  const say = () => { const t = 3.8e-4 + (AGE0 - 3.8e-4) * st.u ** 3, A = scaleAt(t), T = 2.725 / A - 273.15, r = 1 / A;
    st.a = A; el('uA').textContent = t >= 1 ? t.toFixed(1) + ' billion' : t >= .001 ? Math.round(t * 1000).toLocaleString('en') + ' million' : '380,000';
    el('uD').textContent = r < 1.005 ? 'as today' : r < 10 ? r.toFixed(1) + '× closer' : Math.round(r).toLocaleString('en') + '× closer';
    el('uT').textContent = (T < 0 ? '−' : '') + (Math.abs(T) > 1000 ? Math.round(Math.abs(T) / 100) * 100 : Math.round(Math.abs(T))).toLocaleString('en') + ' °C'; };
  const inp = el('age'); inp.addEventListener('input', () => { st.u = inp.value / 1000; say(); }); say();
  return { scene, pivot, cam: [0, .8, 8.6], bloom: .25, update({ t, dt }) { a += (Math.pow(st.a, .42) - a) * Math.min(1, dt * 6); const s = a * 1.12; F.u.uS.value = s; G.scale.setScalar(s); const h = 1 - smooth(.06, .5, a); F.u.uH.value = h; fire.material.opacity = h; fire.scale.setScalar(1.2 + 5 * h); hot.material.opacity = h * h; hot.scale.setScalar(.6 + 1.6 * h); pivot.userData.spin = t * .03; } };
}

export function smoke() {
  const { scene, pivot } = base(), N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N);
  const lat = Array.from({ length: 5 }, (_, o) => { const n = 4 << o; return { n, v: Float32Array.from({ length: n * n }, rnd) }; });
  const vn = (l, a, b) => { const n = l.n, i = Math.floor(a), j = Math.floor(b), f = a - i, h = b - j, F = f * f * (3 - 2 * f), H = h * h * (3 - 2 * h), g = (p, q) => l.v[(q % n) * n + p % n]; return lerp(lerp(g(i, j), g(i + 1, j), F), lerp(g(i, j + 1), g(i + 1, j + 1), F), H); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; lat.forEach((l, o) => s += vn(l, i / N * l.n, j / N * l.n) * .5 ** (o + 1)); const r = Math.hypot(i / N - .5, j / N - .5) * 2, a = clamp((s - .3) * 2.1) * smooth(1, .15, r); im.data.set([255, 255, 255, a * 255], (j * N + i) * 4); }
  x.putImageData(im, 0, 0); const tex = new THREE.CanvasTexture(c), puffs = [], n = small ? 50 : 72;
  for (let i = 0; i < n; i++) { const r = Math.cbrt(rnd()) * 2.9, z = rnd() * 2 - 1, a = rnd() * 6.283, w = Math.sqrt(1 - z * z), hot = 1 - r / 3.1;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, rotation: rnd() * 6, color: new THREE.Color().lerpColors(new THREE.Color('#5a77b8'), new THREE.Color('#f0a050'), clamp(hot * 1.35)), opacity: .3 })); s.position.set(w * Math.cos(a) * r, z * r * .8, w * Math.sin(a) * r); s.userData = { b: s.position.clone(), k: .1 + rnd() * .25, o: .22 + rnd() * .24 }; s.scale.setScalar(1.5 + rnd() * 1.9); puffs.push(s); pivot.add(s); }
  const heart = glow('#ff9a3c', 4.6, .5); heart.renderOrder = -1; pivot.add(heart);
  const m = small ? 2500 : 5000, D = new Float32Array(m * 3), S = new Float32Array(m); for (let i = 0; i < m; i++) { const z = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - z * z); D.set([r * Math.cos(a), z, r * Math.sin(a)], i * 3); S[i] = rnd(); }
  const u = { uC: { value: 0 } }; pivot.add(points(m, { aD: [D, 3], aS: [S, 1] }, `float f=fract(aS+uT*.06);pos=aD*(.4+f*7.);size=.022+.03*fract(aS*31.);vColor=mix(vec3(1.,.72,.36),vec3(1.,.94,.84),f);vA=uC*smoothstep(0.,.1,f)*(1.-f);`, u)); let k = 0;
  return { scene, pivot, cam: [0, 0, 7], bloom: .3, update({ t, p, dt }) { k += (smooth(.5, .92, p) - k) * Math.min(1, dt * 3); u.uC.value = k; for (const s of puffs) { const d = s.userData, e = 1 + k * .9 + Math.sin(t * d.k) * .03; s.position.copy(d.b).multiplyScalar(e); s.material.rotation += dt * d.k * .16; s.material.opacity = d.o * (1 - k * .86); } heart.material.opacity = .9 - k * .4; } };
}

export function galaxy() {
  const { scene, pivot } = base(), n = small ? 24000 : 42000, A = new Float32Array(n * 4), B = new Float32Array(n * 3), sky = realSky(60, .9); scene.add(sky);
  const g = () => (rnd() + rnd() + rnd() + rnd() - 2) * .7;
  for (let i = 0; i < n; i++) { const bulge = rnd() < .2, r = bulge ? Math.abs(g()) * .75 : .25 + Math.pow(rnd(), .62) * 3.25, arm = Math.floor(rnd() * 4) * Math.PI / 2, on = rnd() < .72; const th = bulge ? rnd() * 6.283 : on ? arm + Math.log(r + .25) * 2.35 + g() * .42 / (.5 + r * .3) : rnd() * 6.283;
    A.set([r, th, bulge ? g() * .42 * Math.exp(-r) : g() * .085, rnd()], i * 4); const c = new THREE.Color(); bulge ? c.set('#ffcf8a') : rnd() < .035 && on ? c.set('#ff6d8f') : c.lerpColors(new THREE.Color('#ffd9a0'), new THREE.Color(on ? '#8fb4ff' : '#b9b4c9'), clamp(r / 2.1)); c.multiplyScalar(bulge ? .42 : on ? .62 : .32).toArray(B, i * 3); }
  const u = { uB: { value: 0 } }; const P = points(n, { aA: [A, 4], aC: [B, 3] }, `float w=.16/(.35+aA.x);float th=aA.y+uT*w;pos=vec3(cos(th)*aA.x,aA.z,sin(th)*aA.x);float born=smoothstep(aA.w*.7,aA.w*.7+.3,uB);size=(.012+.022*fract(aA.w*91.)*fract(aA.w*91.))*(1.+.6*(1.-born));vColor=aC;vA=born;`, u); pivot.add(P); const core = glow('#ffd79a', 1.9, .55); pivot.add(core); let b = 0;
  return { scene, pivot, cam: [0, 2.9, 6.6], bloom: .38, enter() { b = 0; }, update({ dt, t }) { b = Math.min(1, b + dt * .5); u.uB.value = b; core.material.opacity = b; sky.rotation.y = t * .004; } };
}

const PL = [['Mercury', 1.0, .07, '#a79b8e', '#6f665d', 0], ['Venus', 1.35, .115, '#e8cf98', '#c79a55', .1], ['Earth', 1.75, .12, '#3f78c9', '#7fae6a', .3], ['Mars', 2.12, .09, '#c9683c', '#8a3f27', .1], ['Jupiter', 2.75, .27, '#e2c39c', '#a9764c', 1], ['Saturn', 3.45, .225, '#ecd7a5', '#c2a066', 1], ['Uranus', 4.05, .16, '#a6dfe3', '#86c6d2', .6], ['Neptune', 4.55, .155, '#4a72dc', '#2f4fb0', .6]];
const sunMat = () => new THREE.ShaderMaterial({ uniforms: { uT: shared.uT }, vertexShader: `varying vec3 vP,vN,vV;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`, fragmentShader: `uniform float uT;varying vec3 vP,vN,vV;${NOISE}void main(){vec3 d=normalize(vP);float f=fbm(d*4.5+uT*.06),g=fbm(d*13.-uT*.1);float r=max(0.,dot(normalize(vN),normalize(vV)));vec3 c=mix(vec3(1.,.42,.07),vec3(1.,.88,.5),smoothstep(.28,.72,f*.65+g*.35));gl_FragColor=vec4(c*(.75+1.0*r),1.);}` });
export const sunMesh = r => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), sunMat()), glow('#ffad42', r * 6.4, .6)); return g; };
export function planetMat(a, b, band) { return new THREE.ShaderMaterial({ uniforms: { uL: { value: new THREE.Vector3() }, uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) }, uK: { value: band } }, vertexShader: `varying vec3 vP,vN,vW;void main(){vP=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: `uniform vec3 uL,uA,uB;uniform float uK;varying vec3 vP,vN,vW;${NOISE}void main(){float rock=smoothstep(.38,.62,fbm(vP*4.+3.));float w=vP.y*9.+fbm(vP*vec3(2.,7.,2.))*2.2;float bands=.5+.5*sin(w*1.7);vec3 c=mix(uA,uB,mix(rock,bands,step(.45,uK)));float d=dot(normalize(vN),normalize(uL-vW));vec3 v=normalize(cameraPosition-vW);float rim=pow(1.-max(0.,dot(normalize(vN),v)),3.);gl_FragColor=vec4(c*c*(smoothstep(-.12,.85,d)*1.55+.05)+uA*rim*.16*smoothstep(-.3,.6,d),1.);}` }); }
export function saturnRing(r) { const g = new THREE.RingGeometry(r * 1.35, r * 2.35, 96, 1); return new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { a: { value: r * 1.35 }, b: { value: r * 2.35 } }, vertexShader: `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `uniform float a,b;varying vec2 vP;void main(){float k=(length(vP)-a)/(b-a);float s=.55+.45*sin(k*46.)*sin(k*17.+1.);s*=1.-smoothstep(.62,.64,k)*(1.-smoothstep(.69,.71,k));gl_FragColor=vec4(vec3(.86,.74,.52)*(.5+.5*s),s*.8*smoothstep(0.,.08,k)*smoothstep(1.,.93,k));}` })); }
export function orbits() {
  const { scene, pivot } = base(), sky = realSky(60, .55), sys = new THREE.Group(), labels = []; scene.add(sky); pivot.add(sys); sys.rotation.x = .1; sys.add(sunMesh(.46)); const P = [];
  for (const [name, d, r, a, b, k] of PL) { const h = new THREE.Group(), m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), planetMat(a, b, k)); m.rotation.z = .3; h.add(m); if (name === 'Saturn') { const R = saturnRing(r); R.rotation.x = 1.15; h.add(R); } sys.add(h, lineLoop(d, '#e3b860', .24)); P.push({ h, m, d, w: .5 * Math.pow(d, -1.5), a: rnd() * 6.283 }); labels.push([h, name, r]); }
  return { scene, pivot, labels, cam: [0, 4.5, 9.2], bloom: .35, update({ t, dt }) { for (const q of P) { const a = q.a + t * q.w; q.h.position.set(Math.cos(a) * q.d, 0, -Math.sin(a) * q.d); q.m.rotation.y += dt * .5; } } };
}

export function earth(load) {
  const { scene, pivot } = base(), sky = realSky(60, .7); scene.add(sky); const sun = new THREE.Vector3(-.75, .32, .62).normalize();
  const V = `varying vec2 vU;varying vec3 vN,vW,vO;void main(){vU=uv;vO=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const u = { d: { value: load('tex/earth.jpg', true) }, n: { value: load('tex/night.jpg', true) }, w: { value: load('tex/water.jpg') }, s: { value: sun }, uT: shared.uT }, g = new THREE.SphereGeometry(1.75, 96, 64);
  const E = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: `uniform sampler2D d,n,w;uniform vec3 s;varying vec2 vU;varying vec3 vN,vW,vO;void main(){vec3 N=normalize(vN),v=normalize(cameraPosition-vW);float l=dot(N,s);vec3 day=texture2D(d,vU).rgb;float sea=texture2D(w,vU).r;float sp=pow(max(0.,dot(N,normalize(s+v))),42.)*sea;vec3 c=day*(smoothstep(-.12,.7,l)*1.75+.015)+sp*vec3(1.,.88,.66)*.75;c+=texture2D(n,vU).rgb*vec3(1.,.75,.4)*1.1*smoothstep(.06,-.2,l);float f=pow(1.-max(0.,dot(N,v)),2.6);c+=vec3(.22,.5,1.)*f*smoothstep(-.25,.6,l)*.95;gl_FragColor=vec4(c,1.);}` }));
  const C = new THREE.Mesh(new THREE.SphereGeometry(1.775, 96, 64), new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, transparent: true, depthWrite: false, fragmentShader: `uniform vec3 s;uniform float uT;varying vec3 vN,vO;${NOISE}void main(){vec3 q=vO*vec3(2.1,3.4,2.1);q+=(fbm(q*1.2+4.)-.5)*1.7;float c=smoothstep(.5,.78,fbm(q*1.5+uT*.006));float l=dot(normalize(vN),s);gl_FragColor=vec4(vec3(1.)*(smoothstep(-.12,.6,l)*1.15+.01),c*.82);}` }));
  const A = new THREE.Mesh(new THREE.SphereGeometry(1.98, 64, 48), new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, fragmentShader: `uniform vec3 s;varying vec3 vN,vW;void main(){vec3 v=normalize(cameraPosition-vW);float f=pow(max(0.,-dot(normalize(vN),v)),4.2)*3.2;gl_FragColor=vec4(vec3(.25,.55,1.)*f*smoothstep(-.35,.55,dot(normalize(vN),s)),1.);}` }));
  const tilt = new THREE.Group(); tilt.rotation.z = -.36; tilt.add(E, C); pivot.add(tilt, A);
  return { scene, pivot, cam: [0, 0, 6.2], bloom: .25, update({ t }) { E.rotation.y = t * .055 + 3.6; C.rotation.y = t * .068 + 1; } };
}

// the sky map as a page that rolls up
export function scroll() {
  const { scene, pivot } = base(), W = 2048, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = '#122c63'; x.fillRect(0, 0, W, H); const X = ra => ((ra + 360) % 360) / 360 * (W - 160) + 80, Y = d => H / 2 - d / 90 * (H / 2 - 74);
  x.strokeStyle = 'rgba(227,184,96,.9)'; x.lineWidth = 5; x.strokeRect(34, 34, W - 68, H - 68); x.lineWidth = 2; x.strokeRect(50, 50, W - 100, H - 100);
  x.strokeStyle = 'rgba(199,208,221,.2)'; x.lineWidth = 1.4; for (let d = -60; d <= 60; d += 30) { x.beginPath(); x.moveTo(80, Y(d)); x.lineTo(W - 80, Y(d)); x.stroke(); } for (let r = 0; r < 360; r += 30) { x.beginPath(); x.moveTo(X(r), Y(-90)); x.lineTo(X(r), Y(90)); x.stroke(); }
  x.strokeStyle = 'rgba(227,184,96,.62)'; x.lineWidth = 2.2; for (const l of LINES) { x.beginPath(); l.forEach(([a, d], i) => { const p = X(a), q = i ? X(l[i - 1][0]) : p; i && Math.abs(p - q) < W / 2 ? x.lineTo(p, Y(d)) : x.moveTo(p, Y(d)); }); x.stroke(); }
  for (let i = 0; i < STARS.length; i += 4) { const m = STARS[i + 2]; if (m > 5.2) continue; x.fillStyle = m < 2.5 ? '#ffe6b0' : '#e3b860'; x.beginPath(); x.arc(X(STARS[i]), Y(STARS[i + 1]), Math.max(1.1, 6.6 - m * 1.15), 0, 7); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const L = 6.4, Hh = 3.2, u = { m: { value: tex }, uR: { value: .1 }, L: { value: L } };
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(L, Hh, 400, 1), new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, vertexShader: `uniform float uR,L;varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;float s=uv.x*L,e=L*(1.-uR);vec3 q=vec3(s,position.y,0.);vec3 n=vec3(0,0,1);if(s>e){float R0=.11+.2*sqrt(uR);float len=s-e,k=.012;float th=(R0-sqrt(max(.0004,R0*R0-2.*k*len)))/k;float r=max(.05,R0-k*th);q.x=e+sin(th)*r;q.z=R0-cos(th)*r;n=vec3(-sin(th),0.,cos(th));}
q.z+=sin(q.x*1.1)*.05*(1.-uR);q.x-=L*.5;vec4 mv=modelViewMatrix*vec4(q,1.);vN=normalMatrix*n;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`, fragmentShader: `uniform sampler2D m;varying vec2 vU;varying vec3 vN,vV;void main(){vec3 n=normalize(vN);float f=dot(n,normalize(vV));vec3 c=texture2D(m,vU).rgb;if(f<0.){c=mix(vec3(.5,.36,.17),vec3(.62,.47,.24),fract(vU.y*40.)*.15+.4);f=-f;}gl_FragColor=vec4(c*(.4+.95*f),1.);}` })); sheet.frustumCulled = false; pivot.add(sheet);
  const rod = () => { const g = new THREE.Group(), M = metal(COL.gold, .28); const r = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, Hh + .5, 24), M); g.add(r); for (const s of [1, -1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(.115, 24, 16), M); k.position.y = s * (Hh / 2 + .3); g.add(k); } return g; }; const r1 = rod(), r2 = rod(); pivot.add(r1, r2); const dl = new THREE.DirectionalLight('#fff', 2); dl.position.set(2, 3, 5); scene.add(dl); pivot.rotation.x = -.12; let k = .06;
  return { scene, pivot, env: .6, cam: [0, .4, 9], look: [.0, 0, 0], bloom: .15, swing: .3, base: [-.12, -.32], update({ p, dt }) { k += (lerp(.06, .94, smooth(.15, .92, p)) - k) * Math.min(1, dt * 3); u.uR.value = k; pivot.position.x = k * L * .32; r1.position.x = -L / 2; r2.position.set(L * (1 - k) - L / 2, 0, .11 + .2 * Math.sqrt(k)); r2.rotation.y = -k * 30; } };
}

export function trails() { // each star's path around the celestial pole
  const { scene, pivot } = base(), n = STARS.length / 4, seg = 20, P = [], C = [], K = []; const add = (ra, dec, k, c) => { P.push(...starDir(ra, dec, 30).toArray()); C.push(c.r, c.g, c.b); K.push(k); };
  const col = new THREE.Color(); for (let i = 0; i < n; i++) { const [ra, dec, mag, bv] = STARS.slice(i * 4, i * 4 + 4); if (dec < -25 || mag > 5.6) continue; const t = clamp((bv + .3) / 2); col.setRGB(lerp(.6, 1, clamp(t * 2.4)), lerp(.75, .72, t), lerp(1, .35, t)).multiplyScalar(clamp(1.15 - mag * .16, .16, 1.1)); for (let s = 0; s < seg; s++) { add(ra + s * 3, dec, s / seg, col); add(ra + (s + 1) * 3, dec, (s + 1) / seg, col); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 1)); const u = { uL: { value: 0 } };
  const L = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec3 aC;attribute float k;uniform float uL;varying vec3 c;void main(){c=aC*step(k,uL+.001)*(1.-.75*k)*1.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}` })); L.frustumCulled = false;
  const sky = realSky(30, 1.1), w = new THREE.Group(); w.add(L, sky); const tilt = new THREE.Group(); tilt.rotation.x = -1.15; tilt.add(w); pivot.add(tilt); let l = 0;
  return { scene, pivot, cam: [0, 0, .01], look: [0, .5, -5], bloom: .35, fov: 62, swing: .3, enter() { l = 0; }, update({ t, dt }) { l = Math.min(1, l + dt * .16); u.uL.value = l; w.rotation.y = -t * .012; } };
}
