import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// One continuous shot. `at` is the reader's depth: 0 outside the stack, 1..5 inside
// each layer, 6 back outside. Everything on screen is a function of `at` and time.

export const LAST = 6;
const CROSS = 0.63; // where in each step the camera goes through the floor
const SKY = "#dce5f2";
const INK = "#111a2e";
const CORAL = "#ff5a36";
const VIOLET = "#5b3df0";
const SUN = "#ffc21f";
const MINT = "#1fae8b";
const PINK = "#ff9ed2";
const WHITE = "#ffffff";
const GROUND = [CORAL, VIOLET, SUN, MINT, "#1b2747"];
const AIR = [CORAL, VIOLET, SUN, MINT, INK];

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const HATCH = [7, 7];
const smooth = (n: number) => { const x = clamp(n); return x * x * (3 - 2 * x); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Layer = { group: THREE.Group; update: (load: number, time: number) => void };
type V3 = [number, number, number];

const materials = new Map<string, THREE.MeshStandardMaterial>();
function paint(color: string, glow = 0) {
  const key = color + glow;
  let m = materials.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0, emissive: glow ? color : "#000", emissiveIntensity: glow });
    materials.set(key, m);
  }
  return m;
}

function solid(geometry: THREE.BufferGeometry, color: string, at: V3 = [0, 0, 0], glow = 0) {
  const mesh = new THREE.Mesh(geometry, paint(color, glow));
  mesh.position.set(...at);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
const box = (w: number, h: number, d: number, color: string, at: V3, r = 0.18) =>
  solid(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), color, at);
const ball = (r: number, color: string, at: V3) => solid(new THREE.SphereGeometry(r, 40, 28), color, at);
const pipe = (curve: THREE.Curve<THREE.Vector3>, r: number, color: string) => solid(new THREE.TubeGeometry(curve, 60, r, 14), color);

// Parts arrive one after another as the layer loads
function assembler() {
  const parts: { o: THREE.Object3D; home: THREE.Vector3; from: THREE.Vector3; k: number }[] = [];
  return {
    add<T extends THREE.Object3D>(o: T, k: number, from: V3) { parts.push({ o, home: o.position.clone(), from: new THREE.Vector3(...from), k }); return o; },
    run(load: number) {
      for (const p of parts) {
        const t = smooth((load * 1.5 - p.k * 0.5));
        p.o.position.copy(p.home).addScaledVector(p.from, 1 - t);
        p.o.scale.setScalar(Math.max(0.001, mix(0.35, 1, t)));
      }
    },
  };
}

function interfaceLayer(): Layer {
  const group = new THREE.Group();
  const kit = assembler();
  const screen = new THREE.Group();
  screen.position.set(-1.6, 0.3, -2.6);
  screen.rotation.y = 0.32;
  screen.add(box(12.4, 8, 0.6, WHITE, [0, 4.2, 0], 0.5));
  const put = (m: THREE.Mesh, k: number, z = 5) => screen.add(kit.add(m, k, [0, 0, z]));
  put(box(2.3, 6.9, 0.3, INK, [-4.65, 4.2, 0.4]), 0);
  for (let i = 0; i < 4; i++) put(box(1.4, 0.34, 0.2, i ? "#3a4a70" : CORAL, [-4.65, 6.7 - i * 0.8, 0.62]), 0.1 + i * 0.04);
  put(box(4.4, 0.6, 0.3, INK, [-0.8, 7.1, 0.4]), 0.2);
  put(box(1.7, 0.8, 0.4, VIOLET, [4.7, 7.1, 0.42], 0.35), 0.3);
  [CORAL, SUN, MINT].forEach((c, i) => put(box(2.5, 1.7, 0.42, c, [-1.75 + i * 2.85, 5.45, 0.45], 0.3), 0.35 + i * 0.1));
  put(box(8.2, 3.3, 0.26, "#e6edf7", [1.1, 2.5, 0.38], 0.3), 0.55);
  [1, 1.5, 1.2, 2, 1.7, 2.5].forEach((h, i) => put(box(0.75, h, 0.4, i === 5 ? CORAL : VIOLET, [-2 + i * 1.22, 1.2 + h / 2, 0.66], 0.2), 0.6 + i * 0.05));
  group.add(screen);

  const phone = new THREE.Group();
  phone.position.set(5.9, 0.2, 0.2);
  phone.rotation.y = -0.12;
  phone.add(box(3.3, 6.4, 0.5, INK, [0, 3.3, 0], 0.5), box(2.9, 5.9, 0.2, WHITE, [0, 3.3, 0.24], 0.35));
  [PINK, "#e6edf7", "#e6edf7", INK].forEach((c, i) => phone.add(kit.add(box(2.3, i ? 0.72 : 1.9, 0.26, c, [0, [4.95, 3.4, 2.45, 1.3][i], 0.42], 0.22), 0.5 + i * 0.12, [0, 0, 4])));
  group.add(phone);

  const toggle = new THREE.Group();
  toggle.position.set(1.4, 0.75, 5.6);
  toggle.rotation.y = -0.2;
  const knob = ball(0.92, WHITE, [1, 0.5, 0]);
  toggle.scale.set(1.15, 1, 1.15);
  toggle.add(solid(new THREE.CapsuleGeometry(1.1, 2.4, 10, 28).rotateZ(Math.PI / 2).scale(1, 0.5, 1), INK, [0, 0, 0]), knob);
  group.add(toggle);

  const arrow = new THREE.Shape([[0, 0], [0, -3], [0.8, -2.3], [1.35, -3.5], [1.9, -3.25], [1.35, -2.1], [2.35, -2.05]].map(([x, y]) => new THREE.Vector2(x, y)));
  const cursor = solid(new THREE.ExtrudeGeometry(arrow, { depth: 0.35, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 3 }), INK, [1.6, 6.2, 2.2]);
  group.add(cursor);
  return { group, update(load, time) { kit.run(load); knob.position.x = Math.sin(time * 0.9) * 1.15; knob.position.y = 0.62; cursor.position.y = 5 + Math.sin(time * 0.8) * 0.45; cursor.position.x = 3.1 + Math.cos(time * 0.55) * 0.9; } };
}

function agentsLayer(): Layer {
  const group = new THREE.Group();
  const kit = assembler();
  const hub = new THREE.Group();
  hub.position.set(-1, 4.6, -1.2);
  hub.add(box(4, 4, 4, INK, [0, 0, 0], 0.9));
  const eyes = [-0.75, 0.75].map((x) => { const e = solid(new THREE.CapsuleGeometry(0.28, 0.5, 8, 18), WHITE, [x, 0.25, 2.02], 0.6); hub.add(e); return e; });
  group.add(kit.add(hub, 0, [0, 9, 0]));
  const spots: [V3, string, number][] = [
    [[-8, 2.6, -5], WHITE, 1.15], [[-3.4, 7.8, -7.6], PINK, 1.2], [[3.4, 6.6, -7.4], WHITE, 1.05],
    [[7.8, 4.4, -4], MINT, 1.3], [[-6.6, 6.6, -1], CORAL, 1.15],
  ];
  const runs: { curve: THREE.Curve<THREE.Vector3>; dot: THREE.Mesh; o: number }[] = [];
  const link = (to: V3, k: number) => {
    const a = new THREE.Vector3(-1, 4.6, -1.2);
    const b = new THREE.Vector3(...to);
    const curve = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 1.6, 0)), b);
    group.add(kit.add(pipe(curve, 0.13, "#a99bff"), k, [0, -3, 0]));
    const dot = solid(new THREE.SphereGeometry(0.3, 18, 14), WHITE, [0, 0, 0], 0.9);
    group.add(dot);
    runs.push({ curve, dot, o: k * 3.7 });
  };
  spots.forEach(([p, c, r], i) => { link(p, 0.2 + i * 0.1); group.add(kit.add(ball(r, c, p), 0.25 + i * 0.1, [p[0] * 0.6, 3, p[2] * 0.6])); });
  // The person who approves
  const human: V3 = [4.4, 2.6, 2.6];
  link(human, 0.8);
  const person = new THREE.Group();
  person.position.set(...human);
  person.add(ball(0.95, SUN, [0, 1.55, 0]), solid(new THREE.CapsuleGeometry(1.25, 1, 12, 32), SUN, [0, -0.75, 0]));
  const ring = solid(new THREE.TorusGeometry(2.7, 0.13, 14, 64), WHITE, [0, 0, 0]);
  person.add(ring);
  group.add(kit.add(person, 0.9, [5, 0, 4]));
  return { group, update(load, time) {
    kit.run(load);
    hub.position.y += Math.sin(time * 0.9) * 0.16;
    eyes.forEach((e) => (e.scale.y = time % 4 < 0.14 ? 0.15 : 1));
    ring.rotation.y = time * 0.5;
    runs.forEach((r) => { const t = (time * 0.32 + r.o) % 1; r.curve.getPoint(Math.floor(time * 0.32 + r.o) % 2 ? 1 - t : t, r.dot.position); r.dot.visible = load > 0.85; });
  } };
}

function gear(r: number, teeth: number, depth: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2;
    const q = i % 4 < 2 ? r : r * 0.8;
    s[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q);
  }
  s.holes.push(new THREE.Path().absarc(0, 0, r * 0.32, 0, Math.PI * 2, true));
  return new THREE.ExtrudeGeometry(s, { depth, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2, curveSegments: 24 });
}

function servicesLayer(): Layer {
  const group = new THREE.Group();
  const kit = assembler();
  // Five requests go in, one comes out
  const lanes = [-7.6, -3.8, 0, 3.8, 7.6].map((x) => new THREE.CatmullRomCurve3([[x, 1, -9.6], [x, 1, -7.4], [x * 0.62 - 1, 1.6, -5.2], [x * 0.2 - 1, 2.4, -3.2], [x * 0.16 - 1, 2.6, -1.4]].map((p) => new THREE.Vector3(...(p as V3)))));
  const exit = new THREE.CatmullRomCurve3([[-1, 2.6, 0], [-1, 2.3, 3], [-1.6, 1.4, 5.6], [-2.6, 1, 9.6]].map((p) => new THREE.Vector3(...(p as V3))));
  lanes.forEach((c, i) => group.add(kit.add(pipe(c, 0.34, WHITE), 0.1 + i * 0.08, [0, -2.5, -5])));
  group.add(kit.add(pipe(exit, 0.62, CORAL), 0.75, [0, -2.5, 5]));
  const engine = new THREE.Group();
  engine.position.set(-1, 0, 0);
  engine.add(box(7, 5.6, 4.4, INK, [0, 3, 0], 0.7), box(5.6, 0.7, 3.2, "#33456f", [0, 6, 0], 0.3));
  const g1 = solid(gear(1.75, 12, 0.5), SUN, [-1.35, 3.7, 2.25]);
  const g2 = solid(gear(1.15, 8, 0.5), WHITE, [1.35, 4.35, 2.25]);
  const lamp = solid(new THREE.SphereGeometry(0.3, 18, 14), MINT, [2.6, 1.6, 2.25], 0.9);
  engine.add(g1, g2, lamp);
  group.add(kit.add(engine, 0, [0, 10, 0]));
  const packets = lanes.flatMap((curve, i) => [0, 0.5].map((o) => ({ curve, o: o + i * 0.13, m: box(1.05, 1.05, 1.05, [CORAL, VIOLET, MINT, PINK, INK][i], [0, 0, 0], 0.22) })));
  const out = [0, 0.5].map((o) => ({ curve: exit, o, m: box(1.7, 1.7, 1.7, WHITE, [0, 0, 0], 0.32) }));
  [...packets, ...out].forEach((p) => group.add(p.m));
  return { group, update(load, time) {
    kit.run(load);
    g1.rotation.z = time * 0.7; g2.rotation.z = -time * 1.05 + 0.2;
    [...packets, ...out].forEach((p) => {
      const t = (time * 0.2 + p.o) % 1;
      p.curve.getPoint(t, p.m.position); p.m.position.y += 0.35;
      p.m.scale.setScalar(Math.max(0.001, clamp(t * 8) * clamp((1 - t) * 8) * smooth(load * 3 - 2)));
    });
  } };
}

function dataLayer(): Layer {
  const group = new THREE.Group();
  const n = 19;
  const mesh = new THREE.InstancedMesh(new RoundedBoxGeometry(0.84, 1, 0.84, 3, 0.1), new THREE.MeshStandardMaterial({ roughness: 0.42 }), n * n);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const tones = ["#d9fff3", "#9fe8d2", "#ffffff", "#0b5f4c", SUN].map((c) => new THREE.Color(c));
  const m = new THREE.Matrix4();
  for (let i = 0; i < n * n; i++) { const h = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1; mesh.setColorAt(i, tones[h < 0.4 ? 0 : h < 0.66 ? 1 : h < 0.82 ? 2 : h < 0.93 ? 3 : 4]); }
  group.add(mesh);
  return { group, update(load, time) {
    for (let i = 0; i < n * n; i++) {
      const x = (i % n) - (n - 1) / 2;
      const z = Math.floor(i / n) - (n - 1) / 2;
      const ridge = Math.exp(-((x - 1.5) ** 2 + (z + 3.5) ** 2) / 34) * 5.6;
      const rough = (Math.abs(Math.sin(i * 12.98) * 43758.5) % 1) * 1.5;
      const wave = Math.sin(x * 0.5 + time * 0.9) * Math.cos(z * 0.42 + time * 0.6) * 0.6;
      const near = clamp((Math.hypot(x - 7, z - 7) - 4.2) / 3);
      const shore = clamp((x - z * 0.5 + 4.6) / 3);
      const h = Math.max(0.001, (ridge + rough + wave + 1) * near * shore * smooth(load * 2.2 - (x + z + n) / (n * 1.7)));
      m.makeScale(h < 0.02 ? 0 : 1, h, h < 0.02 ? 0 : 1).setPosition(x * 1.02, h / 2, z * 1.02);
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  } };
}

function cloudLayer(): Layer {
  const group = new THREE.Group();
  const kit = assembler();
  const lights: { m: THREE.Mesh; s: number }[] = [];
  const towers: V3[] = [[-6, 7, -7], [-1.2, 6, -7.2], [3.4, 9, -6.8], [8, 7, -6], [-3.6, 5, -1.8], [1.4, 6, -1.6], [6.2, 4, -1.2], [-0.6, 2, 4.6]];
  towers.forEach(([x, units, z], t) => {
    for (let u = 0; u < units; u++) {
      const unit = new THREE.Group();
      unit.position.set(x, 0.55 + u * 1.02, z);
      unit.add(box(3.7, 0.9, 3.5, (t + u) % 7 === 3 ? VIOLET : (t * 3 + u) % 9 === 5 ? CORAL : "#3d5185", [0, 0, 0], 0.16));
      unit.add(box(1.5, 0.14, 0.1, "#8ea4d6", [-0.8, 0, 1.77], 0.04));
      [0.7, 1.1, 1.5].forEach((lx, i) => { const l = solid(new THREE.SphereGeometry(0.12, 10, 8), i === 1 ? SUN : "#5ff0c8", [lx, 0, 1.76], 1.2); l.castShadow = false; unit.add(l); lights.push({ m: l, s: t * 1.7 + u * 0.9 + i * 2.3 }); });
      group.add(kit.add(unit, (u / 9) * 0.6 + t * 0.05, [0, 9 + u, 0]));
    }
  });
  return { group, update(load, time) { kit.run(load); lights.forEach(({ m, s }) => m.scale.setScalar(Math.sin(time * 2.2 + s) > -0.4 ? 1 : 0.45)); } };
}

// Camera marks. `on` is the layer the offset is measured from.
type Mark = { k: number; on: number; p: V3; l: V3; fov: number; side: number };
const marks: Mark[] = [
  { k: 0, on: 2, p: [74, 63, 74], l: [0, 1.2, 0], fov: 27, side: 1 },
  { k: 0.3, on: 1, p: [54, 54, 60], l: [0, 2, 0], fov: 29, side: 0.7 },
  { k: 0.62, on: 0, p: [17, 24, 26], l: [0, 3, 0], fov: 38, side: 0.4 },
];
const rooms: { a: [V3, V3]; b: [V3, V3] }[] = [
  { a: [[6, 7.5, 20], [0, 4, 0]], b: [[11, 5.5, 15], [0, 4, -1]] },
  { a: [[4, 6, 21], [0, 4, 0]], b: [[-3, 5, 17], [1, 4, 0]] },
  { a: [[10, 10, 19], [-0.5, 2.6, 0]], b: [[6, 5.5, 16], [-1, 3, 0]] },
  { a: [[9, 11, 19], [0, 2.4, -1]], b: [[2, 5, 15.5], [0, 3.4, -2]] },
  { a: [[10, 8, 20], [0, 4, -1]], b: [[5, 3.4, 16], [-0.5, 4.4, -2]] },
];
rooms.forEach(({ a, b }, i) => {
  marks.push({ k: i + 0.92, on: i, p: a[0], l: a[1], fov: 42, side: 1 }, { k: i + 1.36, on: i, p: b[0], l: b[1], fov: 42, side: 1 });
  if (i < rooms.length - 1) marks.push(
    { k: i + 1.54, on: i, p: [7.3, 8.5, 9.6], l: [7, 0, 6.8], fov: 48, side: 0.1 },
    { k: i + 1.63, on: i, p: [7, 0.12, 7.02], l: [7, -10, 6.4], fov: 54, side: 0 },
    { k: i + 1.74, on: i + 1, p: [5.6, 19, 14], l: [0.6, 1, 0], fov: 50, side: 0.5 },
  );
});
marks.push(
  { k: 5.58, on: 3.6, p: [44, 26, 54], l: [0, 0, 0], fov: 38, side: 0.4 },
  { k: 5.85, on: 2, p: [79, 66, 79], l: [0, 10, 0], fov: 27, side: 0 },
  { k: 6, on: 2, p: [74, 65, 89], l: [0, 10, 0], fov: 27, side: 0 },
);

// Smooth curve through the marks that never overshoots them
function track(values: number[]) {
  const n = marks.length;
  const slope = marks.slice(1).map((m, i) => (values[i + 1] - values[i]) / (m.k - marks[i].k));
  const tan = values.map((_, i) => (i === 0 || i === n - 1 || slope[i - 1] * slope[i] <= 0 ? 0 : (2 * slope[i - 1] * slope[i]) / (slope[i - 1] + slope[i])));
  return (k: number) => {
    let i = 0;
    while (i < n - 2 && k > marks[i + 1].k) i++;
    const d = marks[i + 1].k - marks[i].k;
    const t = clamp((k - marks[i].k) / d);
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * values[i] + (t3 - 2 * t2 + t) * d * tan[i] + (3 * t2 - 2 * t3) * values[i + 1] + (t3 - t2) * d * tan[i + 1];
  };
}

export function createWorld(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.6;
  const air = new THREE.Color(SKY);
  scene.background = air;
  const fog = new THREE.Fog(air, 100, 400);
  scene.fog = fog;
  const sun = new THREE.DirectionalLight("#fff", 1.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.05;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
  scene.add(sun, sun.target);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 500);

  const layers = [interfaceLayer(), agentsLayer(), servicesLayer(), dataLayer(), cloudLayer()];
  const floors = layers.map((l, i) => {
    const floor = box(21, 1.3, 21, GROUND[i], [0, -0.65, 0], 0.6);
    floor.material = new THREE.MeshStandardMaterial({ color: GROUND[i], roughness: 0.9, envMapIntensity: 0.7 });
    floor.castShadow = false;
    l.group.add(floor);
    scene.add(l.group);
    return floor;
  });
  // A hatch opens in each floor, showing the colour of the layer below
  const hatches = layers.slice(0, -1).map((l, i) => {
    const hatch = new THREE.Group();
    hatch.position.set(HATCH[0], 0.03, HATCH[1]);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(1, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: AIR[i + 1], toneMapped: false, fog: false }));
    const rim = solid(new THREE.TorusGeometry(1, 0.05, 14, 72).rotateX(Math.PI / 2), i === 3 ? WHITE : INK);
    hatch.add(hole, rim);
    l.group.add(hatch);
    return hatch;
  });

  const ys = (pick: (m: Mark) => number) => track(marks.map(pick));
  const path = { on: ys((m) => m.on), px: ys((m) => m.p[0]), py: ys((m) => m.p[1]), pz: ys((m) => m.p[2]), lx: ys((m) => m.l[0]), ly: ys((m) => m.l[1]), lz: ys((m) => m.l[2]), fov: ys((m) => m.fov), side: ys((m) => m.side) };
  const airs = [SKY, ...AIR, SKY].map((c) => new THREE.Color(c));
  let w = 1;
  let h = 1;

  return {
    resize(width: number, height: number) {
      w = width; h = height;
      // Cap the pixels drawn, so big and dense screens stay smooth
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3.2e6 / (w * h))));
      renderer.setSize(w, h, false);
    },
    render(at: number, time: number) {
      const tall = w / h < 0.9;
      const open = smooth((at - 0.1) / 0.5) * (1 - smooth((at - 5.42) / 0.36));
      const gap = mix(9.5, 30, open);
      const y = -path.on(at) * gap;

      // The air changes colour while the floor fills the screen
      const room = at < 1 ? smooth((at - 0.6) / 0.1) : at > 5 ? 5 + smooth((at - 5.45) / 0.07) : Math.floor(at) + (at % 1 >= CROSS ? 1 : 0);
      const f = Math.min(5, Math.floor(room));
      air.copy(airs[f]).lerp(airs[f + 1], room - f);
      fog.color.copy(air);
      const reachable = tall ? 1.7 : 1;
      const haze = smooth((at - 0.62) / 0.2) * (1 - smooth((at - 5.36) / 0.09));
      fog.near = mix(300, 24 * reachable, haze); fog.far = mix(700, 62 * reachable, haze);

      layers.forEach((l, i) => {
        l.group.position.y = -i * gap;
        const inside = open > 0.02;
        l.group.visible = !inside || (at < 1 && open < 0.98) || at > 5.52 || (at > i + 0.45 && at < i + 1.7);
        const wide = 1 + smooth((at - (i ? 0.6 : 0.4)) / (i ? 0.3 : 0.24)) * (at > 5.38 ? 1 - smooth((at - 5.38) / 0.12) : 1) * 9;
        floors[i].scale.set(wide, 1, wide);
        if (i < 4) { const r = smooth((at - i - 1.3) / 0.22) * 3.1; hatches[i].visible = r > 0.01 && at < i + 1.8; hatches[i].scale.set(r, Math.max(r, 0.01), r); }
        const load = i === 0 ? (at < 0.45 ? 1 - smooth(at / 0.4) : smooth((at - 0.5) / 0.45)) : at < 0.5 || at > 5.4 ? 1 : smooth((at - i - 0.6) / 0.36);
        if (l.group.visible) l.update(i === 0 && at > 5.4 ? 1 : load, time);
        if (!inside || at > 5.4) l.group.rotation.y = Math.sin(time * 0.25) * 0.04;
        else l.group.rotation.y = 0;
      });

      camera.position.set(path.px(at), y + path.py(at), path.pz(at));
      const side = path.side(at);
      // Small portrait screens leave less room under the text
      const squat = clamp((780 - h) / 120);
      const slab = w > 600;
      const outside = at < 0.5 || at > 5.7;
      const back = tall ? (outside ? (at > 5.7 ? 1.4 : slab ? 1.62 : mix(1.52, 1.9, squat)) : slab ? 1.23 : mix(1.62, 1.85, squat)) : Math.max(1.22, 1.9 / (w / h));
      const target = new THREE.Vector3(path.lx(at), y + path.ly(at), path.lz(at));
      // Narrow screens stand further back, except while diving
      camera.position.sub(target).multiplyScalar(mix(1, back, clamp(side * 1.4 + (at > 5.7 ? 1 : 0)))).add(target);
      camera.lookAt(target);
      camera.fov = path.fov(at) * (tall ? 1.22 : 1);
      camera.aspect = w / h;
      if (tall) camera.setViewOffset(w, h, 0, -h * (at < 0.3 ? (slab ? 0.265 : 0.245 + 0.065 * squat) : slab ? 0.18 : 0.21 + 0.035 * squat) * side, w, h);
      else camera.setViewOffset(w, h, -w * 0.215 * side, 0, w, h);
      camera.updateProjectionMatrix();

      const reach = mix(2.1, 1, open);
      sun.target.position.set(0, y, 0);
      sun.position.set(-12 * reach, y + 32 * reach, 16 * reach);
      const s = sun.shadow.camera;
      if (s.right !== 17 * reach) { s.left = s.bottom = -17 * reach; s.right = s.top = 17 * reach; s.far = 70 * reach; s.updateProjectionMatrix(); }
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      env.dispose(); pmrem.dispose(); renderer.dispose();
      materials.forEach((m) => m.dispose()); materials.clear();
    },
  };
}
