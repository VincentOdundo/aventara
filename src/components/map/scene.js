// Three.js scene for the safari relief map. Imperative and framework-free:
// createScene(canvas, opts) → { setRoute, setHover, project, resize, dispose }.
// Loaded only on the client, only when the map is near the viewport.
import * as THREE from "three";
import { BORDER, HUBS, PEAKS, PLACES, PLANE, project } from "../../data/geo";

const C = {
  dusk: new THREE.Color("#0A0906"),
  earth: new THREE.Color("#2A1500"),
  gold: new THREE.Color("#F59E0B"),
  sun: new THREE.Color("#FFD34D"),
  orange: new THREE.Color("#C2410C"),
  cream: new THREE.Color("#FDF6E3"),
};

// Great Rift Valley, roughly: a trough the Kenyan lakes sit in, bending SW to Manyara.
const RIFT = [
  [0.4, 36.0], [-0.36, 36.09], [-0.9, 36.35], [-2.0, 36.1], [-3.53, 35.83], [-4.4, 35.7],
].map(([lat, lon]) => project(lat, lon));

// --- terrain height --------------------------------------------------------
const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const smooth = (t) => t * t * (3 - 2 * t);
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  const u = smooth(xf), v = smooth(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => {
  let s = 0, amp = 0.5, f = 1;
  for (let i = 0; i < 4; i++) { s += amp * vnoise(x * f, y * f); f *= 2.03; amp *= 0.5; }
  return s;
};
function distToPolyline(px, py, pts) {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const dx = b.x - a.x, dy = b.y - a.y;
    const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy)));
    const ex = a.x + t * dx - px, ey = a.y + t * dy - py;
    best = Math.min(best, Math.hypot(ex, ey));
  }
  return best;
}
const peaksXY = PEAKS.map((p) => ({ ...p, ...project(p.lat, p.lon) }));

/** Height at plane coords (x, y=north). Stylised, exaggerated relief. */
export function heightAt(x, y) {
  let h = fbm(x * 0.55 + 3.1, y * 0.55 - 1.7) * 0.16;
  for (const p of peaksXY) {
    const d = Math.hypot(x - p.x, y - p.y);
    if (p.crater) {
      h += p.h * Math.exp(-(((d - p.r * 0.75) / (p.r * 0.35)) ** 2));
      h -= p.h * 0.6 * Math.exp(-((d / (p.r * 0.5)) ** 2));
    } else {
      h += p.h * Math.exp(-((d / p.r) ** 2) * 1.6);
    }
  }
  const dr = distToPolyline(x, y, RIFT);
  h -= 0.12 * Math.exp(-((dr / 0.28) ** 2));
  h += 0.07 * Math.exp(-(((dr - 0.55) / 0.22) ** 2));
  return h;
}

// --- shaders -----------------------------------------------------------------
const terrainVert = /* glsl */ `
  varying float vH;
  varying vec3 vN;
  varying vec2 vUv;
  void main() {
    vH = position.y;
    vN = normalize(normalMatrix * normal);
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const terrainFrag = /* glsl */ `
  uniform vec3 uDusk, uEarth, uGold, uCream;
  uniform vec3 uSunDir;
  uniform float uAspect;
  varying float vH;
  varying vec3 vN;
  varying vec2 vUv;
  void main() {
    vec3 col = mix(uDusk * 1.6, uEarth * 1.25, smoothstep(-0.1, 0.3, vH));
    col = mix(col, uGold * 0.55, smoothstep(0.35, 0.95, vH));
    col = mix(col, uCream * 0.9, smoothstep(0.82, 1.0, vH));
    float light = max(dot(normalize(vN), normalize(uSunDir)), 0.0);
    col *= 0.45 + light * 0.9;
    // topographic contours (the brand's map pattern, drawn by the terrain itself)
    float c = vH * 26.0;
    float line = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), 1e-4);
    float contour = 1.0 - min(line, 1.0);
    col += uGold * contour * 0.22;
    // dissolve the edges into the page
    vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
    vec2 e = abs(vUv - 0.5) * 2.0;
    float fade = (1.0 - smoothstep(0.62, 0.98, e.x)) * (1.0 - smoothstep(0.55, 0.98, e.y));
    gl_FragColor = vec4(col, fade);
  }
`;

// plane (x, north) → world (x, y=height, z=-north)
const toWorld = (x, y, lift = 0) => new THREE.Vector3(x, heightAt(x, y) + lift, -y);

export function createScene(canvas, { small = false, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.setClearColor(C.dusk, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const rig = new THREE.Group();
  scene.add(rig);

  // terrain
  const seg = small ? [120, 108] : [220, 196];
  const geo = new THREE.PlaneGeometry(PLANE.w, PLANE.h, seg[0], seg[1]);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), north = -pos.getZ(i);
    pos.setY(i, heightAt(x, north));
  }
  geo.computeVertexNormals();
  const terrainMat = new THREE.ShaderMaterial({
    vertexShader: terrainVert,
    fragmentShader: terrainFrag,
    uniforms: {
      uDusk: { value: C.dusk }, uEarth: { value: C.earth }, uGold: { value: C.gold }, uCream: { value: C.cream },
      uSunDir: { value: new THREE.Vector3(-0.6, 0.55, -0.6) },
      uAspect: { value: PLANE.w / PLANE.h },
    },
    transparent: true,
  });
  rig.add(new THREE.Mesh(geo, terrainMat));


  // Kenya–Tanzania border, dashed
  const borderPts = [];
  for (let i = 0; i < BORDER.length - 1; i++) {
    const a = project(...BORDER[i]), b = project(...BORDER[i + 1]);
    for (let t = 0; t < 1; t += 0.1) borderPts.push(toWorld(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 0.03));
  }
  const borderLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(borderPts),
    new THREE.LineDashedMaterial({ color: C.cream, dashSize: 0.08, gapSize: 0.07, transparent: true, opacity: 0.45 }),
  );
  borderLine.computeLineDistances();
  rig.add(borderLine);

  // pins
  const pinGeo = new THREE.SphereGeometry(0.055, 16, 12);
  const stemGeo = new THREE.CylinderGeometry(0.006, 0.006, 1, 6);
  const pins = {};
  const anchors = {};
  for (const [slug, p] of Object.entries(PLACES)) {
    const { x, y } = project(p.lat, p.lon);
    const base = toWorld(x, y, 0);
    const mat = new THREE.MeshBasicMaterial({ color: C.cream });
    const head = new THREE.Mesh(pinGeo, mat);
    const stemH = 0.32;
    head.position.copy(base).add(new THREE.Vector3(0, stemH, 0));
    const stem = new THREE.Mesh(stemGeo, new THREE.MeshBasicMaterial({ color: C.cream, transparent: true, opacity: 0.5 }));
    stem.scale.y = stemH;
    stem.position.copy(base).add(new THREE.Vector3(0, stemH / 2, 0));
    rig.add(head, stem);
    pins[slug] = { head, stem, mat };
    anchors[slug] = head.position.clone().add(new THREE.Vector3(0, 0.06, 0));
  }

  // hubs (Nairobi, Arusha): a flat ring on the ground
  for (const [key, hb] of Object.entries(HUBS)) {
    const { x, y } = project(hb.lat, hb.lon);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.12, 32), new THREE.MeshBasicMaterial({ color: C.sun, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(toWorld(x, y, 0.02));
    rig.add(ring);
    anchors[`hub:${key}`] = toWorld(x, y, 0.08);
  }

  // camera framing: whole circuit, or eased in on the traced route
  const view = { cx: 0, cy: 0, zoom: 1, tcx: 0, tcy: 0, tzoom: 1 };

  // route
  let route = null;
  const routeGroup = new THREE.Group();
  rig.add(routeGroup);
  const vehicle = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: C.sun }));
  vehicle.visible = false;
  rig.add(vehicle);

  function clearRoute() {
    routeGroup.children.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
    routeGroup.clear();
    route = null;
    vehicle.visible = false;
  }

  function setRoute(stops) {
    clearRoute();
    for (const [slug, pin] of Object.entries(pins)) {
      const on = !stops || stops.some((s) => s.slug === slug);
      pin.mat.color.copy(stops && on ? C.sun : C.cream);
      pin.head.scale.setScalar(stops && on ? 1.5 : 1);
      pin.mat.transparent = true;
      pin.mat.opacity = on ? 1 : 0.35;
      pin.stem.material.opacity = on ? 0.5 : 0.15;
    }
    if (!stops || stops.length < 2) { view.tcx = 0; view.tcy = 0; view.tzoom = 1; return; }
    const xy = stops.map((st) => project(st.lat, st.lon));
    const xs = xy.map((q) => q.x), ys = xy.map((q) => q.y);
    view.tcx = (Math.min(...xs) + Math.max(...xs)) / 2;
    view.tcy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const ext = Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...ys) - Math.min(...ys)) * 1.3);
    view.tzoom = Math.min(1, Math.max(0.5, (ext + 2.2) / 7.5));
    const pts = [];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = project(stops[i].lat, stops[i].lon), b = project(stops[i + 1].lat, stops[i + 1].lon);
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const lift = 0.3 + dist * 0.16;
      const n = Math.max(12, Math.round(dist * 14));
      for (let k = i === 0 ? 0 : 1; k <= n; k++) {
        const t = k / n;
        const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
        pts.push(new THREE.Vector3(x, heightAt(x, y) + 0.06 + Math.sin(Math.PI * t) * lift, -y));
      }
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const segs = pts.length * 3;
    const core = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, 0.016, 6, false), new THREE.MeshBasicMaterial({ color: C.sun }));
    const glow = new THREE.Mesh(
      new THREE.TubeGeometry(curve, segs, 0.055, 8, false),
      new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    routeGroup.add(glow, core);
    route = { curve, core, glow, start: performance.now(), dur: 900 + stops.length * 380 };
  }

  // hover from HTML labels
  function setHover(slug) {
    for (const [s, pin] of Object.entries(pins)) {
      const target = s === slug ? 2 : route && pin.mat.color.equals(C.sun) ? 1.5 : 1;
      pin.head.userData.target = target;
    }
  }

  // camera + pointer parallax
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  canvas.addEventListener("pointermove", onPointer, { passive: true });

  let w = 1, h = 1;
  const camBase = new THREE.Vector3();
  const lookBase = new THREE.Vector3();
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole circuit in frame on tall (mobile) screens
    const portrait = w / h < 1;
    camBase.set(0, portrait ? 10.5 : 5.6, portrait ? 11.5 : 9.6);
    lookBase.set(0, portrait ? 0 : -0.35, portrait ? -0.4 : -1.2);
    camera.fov = portrait ? 38 : 30;
    camera.position.copy(camBase).multiplyScalar(view.zoom);
    camera.lookAt(lookBase.x * view.zoom, lookBase.y, lookBase.z * view.zoom);
    camera.updateProjectionMatrix();
  }
  resize();

  const v = new THREE.Vector3();
  function project2d() {
    const out = {};
    for (const [slug, a] of Object.entries(anchors)) {
      v.copy(a).applyMatrix4(rig.matrixWorld).project(camera);
      out[slug] = { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, z: v.z };
    }
    return out;
  }

  let raf = 0, running = false, onFrame = null;
  const t0 = performance.now();
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    rig.rotation.y = Math.sin(t * 0.12) * 0.035 + pointer.x * 0.06;
    view.cx += (view.tcx - view.cx) * 0.04;
    view.cy += (view.tcy - view.cy) * 0.04;
    view.zoom += (view.tzoom - view.zoom) * 0.04;
    rig.position.set(-view.cx, 0, view.cy);
    camera.position.copy(camBase).multiplyScalar(view.zoom);
    camera.lookAt(lookBase.x * view.zoom, lookBase.y, lookBase.z * view.zoom);
    rig.rotation.x = pointer.y * 0.025;
    for (const pin of Object.values(pins)) {
      const target = pin.head.userData.target ?? pin.head.scale.x;
      pin.head.scale.setScalar(pin.head.scale.x + (target - pin.head.scale.x) * 0.15);
    }
    if (route) {
      const p = Math.min(1, (now - route.start) / route.dur);
      const e = 1 - (1 - p) ** 3;
      const n = route.core.geometry.index.count;
      route.core.geometry.setDrawRange(0, Math.floor((n * e) / 6) * 6);
      const ng = route.glow.geometry.index.count;
      route.glow.geometry.setDrawRange(0, Math.floor((ng * e) / 6) * 6);
      vehicle.visible = true;
      const u = p < 1 ? e : ((now - route.start - route.dur) / 1000 / (route.dur / 600)) % 1;
      vehicle.position.copy(route.curve.getPointAt(Math.min(0.999, u)));
    }
    renderer.render(scene, camera);
    onFrame?.(project2d());
  }

  function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; cancelAnimationFrame(raf); }

  renderer.render(scene, camera);
  onReady?.();

  return {
    setRoute,
    setHover,
    resize,
    start,
    stop,
    set onFrame(fn) { onFrame = fn; },
    project: project2d,
    dispose() {
      stop();
      canvas.removeEventListener("pointermove", onPointer);
      clearRoute();
      scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
      renderer.dispose();
    },
  };
}
