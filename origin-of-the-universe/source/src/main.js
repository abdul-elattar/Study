import '@fontsource/amiri-quran/arabic-400.css';
import '@fontsource/amiri-quran/extra-400.css';
import '@fontsource-variable/markazi-text';
import '@fontsource/alegreya-sans/latin-400.css';
import '@fontsource/alegreya-sans/latin-ext-400.css';
import '@fontsource/alegreya-sans/latin-400-italic.css';
import '@fontsource/alegreya-sans/latin-700.css';
import './style.css';
import { THREE, shared, clamp, small } from './kit.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as L from './scenes/lantern.js';
import * as C from './scenes/cosmos.js';
import * as A from './scenes/argument.js';

const root = document.documentElement, stage = document.getElementById('stage'), canvas = document.getElementById('gl'), labelBox = document.getElementById('labels');
const secs = [...document.querySelectorAll('[data-scene]')], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- step rail
const rail = document.getElementById('rail');
const ROSE = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><rect x="-6" y="-6" width="12" height="12"/><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/></svg>';
for (const s of secs) if (s.dataset.nav) { const a = document.createElement('a'); a.href = '#' + s.id; a.innerHTML = ROSE + `<span>${s.dataset.nav}</span>`; rail.append(a); s._link = a; }

// ---------- recitation
let player, playing;
const setBtn = (b, s) => { b.textContent = s; b.classList.toggle('on', s === 'Stop'); b._l ??= b.getAttribute('aria-label'); b.setAttribute('aria-label', s === 'Listen' ? b._l : s); };
document.addEventListener('click', e => {
  const b = e.target.closest('.listen'); if (!b) return;
  if (player) { player.pause(); player = null; if (playing) setBtn(playing, 'Listen'); if (playing === b) { playing = null; return; } }
  const list = b.dataset.audio.split(','); playing = b; setBtn(b, 'Stop'); const au = player = new Audio(); let i = 0;
  const fail = () => { if (player === au) { setBtn(b, 'Recitation did not load'); player = playing = null; setTimeout(() => setBtn(b, 'Listen'), 3500); } };
  const next = () => { if (player !== au) return; if (i >= list.length) { setBtn(b, 'Listen'); player = playing = null; return; } au.src = `https://everyayah.com/data/Alafasy_128kbps/${list[i++]}.mp3`; au.play().catch(err => { if (err.name !== 'AbortError') fail(); }); };
  au.onended = next; au.onerror = fail; next();
});

// ---------- 3D
let gl; try { gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch { root.classList.add('no3d'); }
if (gl) start();

function start() {
  gl.toneMapping = THREE.NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
  let ratio = Math.min(devicePixelRatio, 1.5);
  const cam = new THREE.PerspectiveCamera(42, 1, .01, 200), pm = new THREE.PMREMGenerator(gl), envT = pm.fromScene(new RoomEnvironment(), .04).texture;
  const comp = new EffectComposer(gl, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: small || devicePixelRatio > 1.2 ? 2 : 4 }));
  const rp = new RenderPass(new THREE.Scene(), cam), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .4, .6, .8);
  const bs = bloom.setSize.bind(bloom); bloom.setSize = (w, h) => bs(Math.ceil(w / 2), Math.ceil(h / 2)); // glow is blurry anyway: half size
  const fin = new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, uF: { value: 0 }, uC: { value: new THREE.Vector2(.5, .5) }, uR: { value: 1 }, uE: { value: 0 }, uX: { value: 0 } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    // everything is "printed" onto indigo: the page colour is the darkest the picture can get
    fragmentShader: `uniform sampler2D tDiffuse;uniform float uF,uR,uE,uX;uniform vec2 uC;varying vec2 v;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tDiffuse,v).rgb*.92*mix(.07,1.,smoothstep(uX-.05,uX+.13,v.x));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2))*uF;
float edge=uX<0.?smoothstep(0.,.16,v.y):1.;c*=edge;vec2 q=(v-uC)*vec2(uR,1.);vec3 ink=vec3(.043,.106,.251);vec3 bg=ink+vec3(.024,.052,.105)*exp(-dot(q,q)*3.2)*uE*edge;gl_FragColor=vec4(bg+c*(1.-bg)+(n(gl_FragCoord.xy)-.5)/160.,1.);}` }));
  comp.addPass(rp); comp.addPass(bloom); comp.addPass(fin);
  const mgr = new THREE.LoadingManager(), tl = new THREE.TextureLoader(mgr), load = (u, srgb) => { const t = tl.load(import.meta.env.BASE_URL + u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  const make = { lantern: () => L.lantern(), lantern2: () => L.lantern(true), empty: C.empty, be: C.be, parted: L.parted, expand: C.expand, smoke: C.smoke, galaxy: C.galaxy, orbits: C.orbits, earth: () => C.earth(load), scroll: C.scroll,
    dominoes: A.dominoes, horizon: A.horizon, ghazali: A.ghazali, rewind: C.rewind, lamps: A.lamps, worlds: A.worlds, trails: C.trails };
  const made = {}; const get = k => { if (!made[k]) { const s = made[k] = make[k](); if (s.env) { s.scene.environment = envT; s.scene.environmentIntensity = s.env; } } return made[k]; };

  let W = 0, H = 0, split = false, cur = null, curKey = '', want = 'lantern', sec = secs[0], prog = 0, fade = 0, t = 0, last = 0, slow = 0, frames = 0;
  const yaw = { v: 0, g: 0 }, pit = { v: 0, g: 0 };
  function size() {
    split = matchMedia('(max-width: 860px) and (orientation: portrait)').matches; W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
    gl.setPixelRatio(ratio); gl.setSize(W, H, false); comp.setPixelRatio(ratio); comp.setSize(W, H); cam.aspect = W / H; frame(); shared.uPx.value = H * ratio / (2 * Math.tan(cam.fov * Math.PI / 360));
  }
  function frame() { // move the picture beside the text
    const edge = W * .055 + Math.min(560, W * .44), x = split ? 0 : -((edge + W - 40) / 2 - W / 2);
    cam.setViewOffset(W, H, x, 0, W, H); fin.material.uniforms.uC.value.set(.5 - x / W, split ? .55 : .5); fin.material.uniforms.uR.value = W / H; fin.material.uniforms.uX.value = split ? -1 : edge / W; cam.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(stage);

  function where() {
    const y = innerHeight * (split ? .72 : .55); let best = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top <= y) best = s;
    const r = best.getBoundingClientRect(); prog = clamp((y - r.top) / r.height);
    if (best !== sec || !sec._on) { secs.forEach(s => { s._on = false; s._link?.removeAttribute('aria-current'); }); best._on = true; best._link?.setAttribute('aria-current', 'step'); sec = best; }
    want = sec.dataset.scene; root.classList.toggle('reading', want === 'none');
  }
  addEventListener('scroll', where, { passive: true });

  function swap(k) {
    cur = get(k); curKey = k; rp.scene = cur.scene; bloom.strength = cur.bloom; bloom.enabled = cur.bloom > 0; cur.enter?.(); yaw.g = yaw.v = pit.g = pit.v = 0; cam.fov = cur.fov || 42; size();
    labelBox.replaceChildren(...(cur.labels || []).map(l => { const d = document.createElement('span'); d.textContent = l[1]; l.el = d; return d; }));
  }
  const v = new THREE.Vector3(), look = new THREE.Vector3();
  function draw(dt) {
    t += dt * (calm ? .35 : 1); shared.uT.value = t; if (want === 'none') return false;
    if (want !== curKey) { fade = Math.max(0, fade - dt * 4.5); if (fade <= 0 || !cur) swap(want); } else fade = Math.min(1, fade + dt * 2);
    const cl = cur.cam, far = split ? Math.max(1, .92 / Math.min(1, cam.aspect * .98)) : Math.max(1, 1.02 / Math.min(1.02, cam.aspect * .62));
    yaw.v += (yaw.g - yaw.v) * Math.min(1, dt * 7); pit.v += (pit.g - pit.v) * Math.min(1, dt * 7);
    cur.update({ t, dt, p: prog });
    if (!cur.fixed) { const b = cur.base || [0, 0]; cur.pivot.rotation.y = b[1] + yaw.v + (cur.pivot.userData.spin || 0); cur.pivot.rotation.x = b[0] + pit.v; }
    look.set(...(cur.look || [0, 0, 0])); v.set(...cl); if (!cur.fixed && cur.cam[2] > 1) v.sub(look).multiplyScalar(far).add(look); cam.position.copy(v); cam.lookAt(look);
    fin.material.uniforms.uF.value = fade * fade * (3 - 2 * fade); const e = fin.material.uniforms.uE; e.value += ((cur.blank ? 0 : 1) - e.value) * Math.min(1, dt * 3); comp.render(dt);
    for (const l of cur.labels || []) { l[0].getWorldPosition(v); const s = l[2] * shared.uPx.value / ratio / v.distanceTo(cam.position); v.project(cam); l.el.style.transform = `translate(${(v.x * .5 + .5) * W}px,${(-v.y * .5 + .5) * H + s + 4}px) translate(-50%,0)`; l.el.style.opacity = fade > .8 ? 1 : 0; }
    return true;
  }
  function tick(now) {
    const raw = (now - last) / 1000; last = now; const did = !document.hidden && draw(Math.min(.05, raw));
    if (did && raw < .5) { frames++; slow = slow * .94 + raw * .06; if (frames > 45 && slow > .025) { frames = 0; if (ratio > .8) { ratio = Math.max(.8, ratio * .78); size(); } else if (bloom.strength) { bloom.enabled = false; for (const k in make) if (made[k]) made[k].bloom = 0; } } }
  }

  // drag to turn; a vertical swipe still scrolls the page
  let id = null, px, py; canvas.addEventListener('pointerdown', e => { id = e.pointerId; px = e.clientX; py = e.clientY; canvas.setPointerCapture(id); root.classList.add('drag'); });
  canvas.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const lim = cur?.swing || 1e9; yaw.g = clamp(yaw.g + (e.clientX - px) * .007, -lim * 2, lim * 2); pit.g = clamp(pit.g + (e.clientY - py) * .005, -.55, .55); px = e.clientX; py = e.clientY; });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { id = null; root.classList.remove('drag'); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const s = get(b.closest('[data-scene]').dataset.scene); s.act?.[b.dataset.act]?.(b); });

  const go = () => { size(); where(); if (!location.search.includes('still')) gl.setAnimationLoop(tick); const q = Object.keys(make).filter(k => k !== 'lantern'); const idle = window.requestIdleCallback || (f => setTimeout(f, 200)); const pre = () => { const k = q.shift(); if (!k) return; get(k); gl.compileAsync(made[k].scene, cam).finally(() => idle(pre)); }; if (!location.search.includes('still')) setTimeout(pre, 1500); };
  document.fonts.load('330px "Amiri Quran"', 'كن').catch(() => { }).finally(go);
  // used by the automatic checks: draws chosen moments without the animation loop
  window.__shot = async (key, p, secs, act) => { want = key; if (key !== curKey) { swap(key); } cur.update({ t, dt: 0, p }); await new Promise(r => { let n = 0; const f = () => { n++; r(); }; gl.compileAsync(cur.scene, cam).then(f, f); }); if (act) cur.act[act](document.querySelector(`[data-act="${act}"]`)); prog = p; fade = 1; const st = .05, N = Math.round(secs / st), R = comp.render; comp.render = () => { }; for (let i = 0; i < N; i++) { fade = 1; draw(st); } comp.render = R; fade = 1; draw(0); };
  window.__ready = () => ({ curKey, W, H, info: gl.info.render });
}
