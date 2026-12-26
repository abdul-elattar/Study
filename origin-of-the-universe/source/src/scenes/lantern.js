// A pierced lantern: a truncated icosahedron whose faces carry star patterns drawn with the
// polygons-in-contact method (two rays leave the middle of every edge at a fixed angle).
import { THREE, COL, metal, glow, points, rnd, NOISE, shared, smooth, small, clamp } from '../kit.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const V = THREE.Vector3;
function faces() {
  const g = new THREE.IcosahedronGeometry(1, 0).attributes.position, vs = [], tri = [];
  const id = v => { let i = vs.findIndex(q => q.distanceTo(v) < 1e-3); if (i < 0) { vs.push(v.clone()); i = vs.length - 1; } return i; };
  for (let i = 0; i < g.count; i += 3) tri.push([0, 1, 2].map(k => id(new V().fromBufferAttribute(g, i + k))));
  const cut = (a, b) => vs[a].clone().lerp(vs[b], 1 / 3), out = [];
  for (const [a, b, c] of tri) out.push([cut(a, b), cut(b, a), cut(b, c), cut(c, b), cut(c, a), cut(a, c)]);
  vs.forEach((v, i) => {
    const nb = new Set(); tri.forEach(t => t.includes(i) && t.forEach(j => j !== i && nb.add(j)));
    const n = v.clone().normalize(), u = new V(.3, .9, .2).cross(n).normalize(), w = n.clone().cross(u);
    out.push([...nb].map(j => cut(i, j)).sort((p, q) => Math.atan2(p.dot(w), p.dot(u)) - Math.atan2(q.dot(w), q.dot(u))));
  });
  return out;
}
function strap(a, b, R, w, d, seg = 6) { // a flat metal strip following the sphere from a to b
  const pos = [], idx = [], t = new V().subVectors(b, a).normalize();
  for (let i = 0; i <= seg; i++) {
    const n = a.clone().lerp(b, i / seg).normalize(), s = t.clone().cross(n).normalize().multiplyScalar(w / 2);
    for (const [k, r] of [[1, R + d], [-1, R + d], [-1, R - d], [1, R - d]]) pos.push(...n.clone().multiplyScalar(r).addScaledVector(s, k).toArray());
    if (i < seg) for (let k = 0; k < 4; k++) { const A = i * 4 + k, B = i * 4 + (k + 1) % 4; idx.push(A, B, A + 4, B, B + 4, A + 4); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const f = g.toNonIndexed(); f.computeVertexNormals(); return f;
}
function patch(poly, R) { // fan on the sphere
  const c = poly.reduce((s, p) => s.add(p), new V()).divideScalar(poly.length), pos = [], sub = 3;
  const P = v => v.clone().normalize().multiplyScalar(R).toArray();
  poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length];
    for (let a = 0; a < sub; a++) { const p0 = c.clone().lerp(p, a / sub), q0 = c.clone().lerp(q, a / sub), p1 = c.clone().lerp(p, (a + 1) / sub), q1 = c.clone().lerp(q, (a + 1) / sub); pos.push(...P(p0), ...P(p1), ...P(q1), ...P(p0), ...P(q1), ...P(q0)); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
export function buildLantern(R = 1.5) {
  const group = new THREE.Group(), gold = metal(COL.gold, .27), enamel = new THREE.MeshStandardMaterial({ color: '#1f4fb5', metalness: .55, roughness: .36, side: THREE.DoubleSide, envMapIntensity: 1.1 });
  const beamM = new THREE.ShaderMaterial({ uniforms: { uA: { value: .075 }, uT: shared.uT }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float k;varying float vK;varying vec3 vP;void main(){vK=k;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform float uA,uT;varying float vK;varying vec3 vP;${NOISE}void main(){float a=pow(clamp(1.-vK,0.,1.),2.4)*uA*(.55+.9*vn(vP*2.2+uT*.25));gl_FragColor=vec4(vec3(1.,.72,.34)*a,1.);}` });
  const tan = Math.tan(56 * Math.PI / 180), panels = [];
  for (const f of faces()) {
    const n = f.length, c = f.reduce((s, p) => s.add(p), new V()).divideScalar(n), dir = c.clone().normalize();
    const m = f.map((p, i) => p.clone().lerp(f[(i + 1) % n], .5)), rq = 1 / (Math.cos(Math.PI / n) + Math.sin(Math.PI / n) * tan);
    // q_i lies on the ray centre -> corner i+1
    const apo = m[0].distanceTo(c), q = f.map((_, i) => { const p = f[(i + 1) % n]; return c.clone().addScaledVector(p.clone().sub(c).normalize(), apo * rq); });
    const S = [], W = .034, D = .028, e = .985; // e: small gap between neighbouring panels
    const inn = p => c.clone().lerp(p, e);
    f.forEach((p, i) => S.push(strap(inn(p), inn(f[(i + 1) % n]), R, .03, .034)));
    for (let i = 0; i < n; i++) { S.push(strap(inn(m[i]), q[i], R, W, D)); S.push(strap(q[i], inn(m[(i + 1) % n]), R, W, D)); S.push(strap(q[i], q[(i + 2) % n], R, .02, .02)); }
    const K = f.map((_, i) => patch([inn(m[i]), inn(f[(i + 1) % n]), inn(m[(i + 1) % n]), q[i]], R - .012));
    const P = new THREE.Group(); P.add(new THREE.Mesh(mergeGeometries(S), gold), new THREE.Mesh(mergeGeometries(K), enamel));
    const star = []; for (let i = 0; i < n; i++) star.push(m[i], q[i]);
    const bp = [], bk = []; star.forEach((p, i) => { const s = star[(i + 1) % star.length], a = p.clone().normalize(), b = s.clone().normalize();
      const L = [[a, R], [b, R], [b, R * 1.75], [a, R], [b, R * 1.75], [a, R * 1.75]]; for (const [v, r] of L) { bp.push(...v.clone().multiplyScalar(r).toArray()); bk.push(r > R ? 1 : 0); } });
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); bg.setAttribute('k', new THREE.Float32BufferAttribute(bk, 1));
    const beam = new THREE.Mesh(bg, beamM); P.add(beam); P.userData = { dir, spin: new V(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), rate: .6 + rnd() * 1.6, delay: (1 - dir.y) * .16 + rnd() * .12 };
    panels.push(P); group.add(P);
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(R * .55, 48, 32), new THREE.ShaderMaterial({ uniforms: { uT: shared.uT, uA: { value: 1 } }, vertexShader: `varying vec3 vP,vN,vV;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float uT,uA;varying vec3 vP,vN,vV;${NOISE}void main(){float f=fbm(vP*3.+vec3(0,uT*.15,uT*.1));float r=dot(normalize(vN),normalize(vV));vec3 c=mix(vec3(1.,.36,.08),vec3(1.,.86,.55),smoothstep(.3,.75,f));gl_FragColor=vec4(c*(.35+.9*r*r)*uA*.95,1.);}` }));
  const halo = glow('#ff9d38', R * 4.2, .2); group.add(core, halo);
  const light = new THREE.PointLight('#ffb860', 7, 0, 1.6); group.add(light);
  const open = o => { for (const P of panels) { const u = P.userData, k = clamp((o - u.delay) / .72), e = k * k * (3 - 2 * k);
      P.position.copy(u.dir).multiplyScalar(e * 3.1 + k * k * 1.6); P.quaternion.setFromAxisAngle(u.spin, e * u.rate); P.children[2].visible = k < .55; P.visible = k < .999; P.scale.setScalar(1 - k * .25); }
    beamM.uniforms.uA.value = .075 * (1 - o); core.scale.setScalar(1 - smooth(.05, .7, o) * .93); core.material.uniforms.uA.value = 1 + o * 1.6; };
  return { group, open, halo, light, core };
}
const lights = s => { const k = new THREE.DirectionalLight('#cfe0ff', 1.6); k.position.set(-3, 4, 5); s.add(k); };
export function lantern(close = false) {
  const scene = new THREE.Scene(), pivot = new THREE.Group(); scene.add(pivot); lights(scene);
  const L = buildLantern(); pivot.add(L.group);
  return { scene, pivot, env: .42, cam: close ? [0, .5, 5.2] : [0, .35, 6.3], bloom: .22, update({ t, p }) { L.group.rotation.set(.18, t * .11, .08); if (close) L.group.rotation.y += p * .8; L.light.intensity = 7 + Math.sin(t * 1.3); } };
}
export function parted() {
  const scene = new THREE.Scene(), pivot = new THREE.Group(); scene.add(pivot); lights(scene);
  const L = buildLantern(); pivot.add(L.group);
  const n = small ? 9000 : 18000, D = new Float32Array(n * 3), S = new Float32Array(n);
  for (let i = 0; i < n; i++) { const z = rnd() * 2 - 1, a = rnd() * 6.2832, r = Math.sqrt(1 - z * z); D.set([r * Math.cos(a), z, r * Math.sin(a)], i * 3); S[i] = rnd(); }
  const u = { uO: { value: 0 } };
  pivot.add(points(n, { aD: [D, 3], aS: [S, 1] }, `float o=max(0.,uO-aS*.18);float r=pow(aS,.6)*o*7.+.05;vec3 q=aD*r;q+=(vec3(vn(aD*3.+uT*.1),vn(aD*3.+9.+uT*.1),vn(aD*3.+19.))-.5)*r*.55;pos=q;size=.03+.035*fract(aS*57.);
   vec3 hot=vec3(1.,.93,.8),mid=vec3(1.,.62,.22),cool=vec3(.35,.55,1.);float k=r/6.;vColor=mix(mix(hot,mid,smoothstep(0.,.35,k)),cool,smoothstep(.35,.95,k))*.5;vA=smoothstep(.04,.2,o);`, u));
  let o = 0;
  return { scene, pivot, env: .42, cam: [0, .4, 7.6], bloom: .3, update({ t, p, dt }) { const goal = smooth(.2, .85, p); o += (goal - o) * Math.min(1, dt * 3); L.group.rotation.set(.18, t * .09, .08); L.open(o); u.uO.value = o; L.halo.material.opacity = 1 - o * .5; } };
}
