import * as THREE from 'three';
import { mat, mesh, box, cylinder, sphere, torus, lathe, tube, canvasTexture, TAU, mulberry, clamp, lerp, smooth } from './util.js';
import { cheapPlasticTexture, sheepFaceTexture, makeBump } from './textures.js';

function glowTexture() {
  return canvasTexture(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.16, 'rgba(255,255,255,0.75)');
    gr.addColorStop(0.4, 'rgba(255,255,255,0.20)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}

function labelTexture(text, sub, bg = '#f2d24a', fg = '#8c1f22') {
  return canvasTexture(512, 256, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 4; g.strokeRect(22, 22, w - 44, h - 44);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 104px "PingFang SC", "Microsoft YaHei", sans-serif';
    g.fillText(text, w / 2, h / 2 - 18);
    g.font = 'bold 40px sans-serif'; g.fillText(sub, w / 2, h / 2 + 76);
    const rnd = mulberry(77);
    for (let i = 0; i < 500; i++) {
      g.fillStyle = `rgba(60,40,20,${rnd() * .14})`;
      g.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
  });
}

export function buildRide(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const rnd = mulberry(404);
  const bump = makeBump();
  const glow = glowTexture();

  // pivot at rocker contact level; whole ride rocks about z axis
  const rocker = new THREE.Group();
  root.add(rocker);

  const cheap = (base, seed) => mat('#ffffff', {
    map: cheapPlasticTexture(base, seed), roughness: .38, metalness: .02,
    bumpMap: bump, bumpScale: .012,
    envMapIntensity: .7
  });
  const sheepWhite = cheap('#e9e6d8', 51);
  const sheepCream = cheap('#f3ecd8', 52);
  const pink = cheap('#eb879b', 53);
  const blue = cheap('#6bb6d6', 54);
  const yellow = cheap('#f2cf52', 55);
  const green = cheap('#79c58a', 56);
  const purple = cheap('#a783ce', 57);
  const darkPlastic = mat('#3b3038', { roughness: .55, bumpMap: bump, bumpScale: .01 });
  const chrome = mat('#a8adb2', { roughness: .24, metalness: .9 });
  const rusty = mat('#6d4b32', { roughness: .8, metalness: .5 });

  // ---------------- ROCKER BASE ----------------
  // curved rocking rails (classic 摇摇车 arc)
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const x = lerp(-1.75, 1.75, u);
      const y = .22 + .20 * Math.cos((u - .5) * Math.PI * 1.02);
      pts.push([x, y, s * .78]);
    }
    tube(rocker, pts, .075, rusty, 48, 10);
    tube(rocker, pts.map(p => [p[0], p[1] + .035, p[2]]), .018, chrome, 48, 6);
    // end caps
    for (const e of [-1.72, 1.72]) sphere(rocker, .085, chrome, [e, .24, s * .78], 12);
  }
  // cross struts
  for (const x of [-1.3, 0, 1.3]) {
    cylinder(rocker, .045, .045, 1.6, rusty, [x, .32, 0], 10, [Math.PI / 2, 0, 0]);
  }
  // springs (visible coil springs between rail and platform)
  for (const sx of [-1.05, 1.05]) for (const sz of [-.55, .55]) {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      pts.push([sx + Math.cos(t * TAU * 6) * .10, .38 + t * .55, sz + Math.sin(t * TAU * 6) * .10]);
    }
    tube(rocker, pts, .022, chrome, 120, 5);
  }

  // main plinth / 底座
  const plinth = new THREE.Group(); rocker.add(plinth);
  const baseGeo = new THREE.BoxGeometry(3.5, .52, 1.95);
  const baseMain = mesh(baseGeo, blue, plinth, [0, 1.02, 0]);
  // rounded fake bevel via slightly larger thin slabs
  box(plinth, 3.6, .10, 2.05, pink, [0, 1.30, 0]);
  box(plinth, 3.62, .07, 2.07, yellow, [0, .78, 0]);
  // side panels with molded stars
  const starShape = (r1, r2, n) => {
    const sh = new THREE.Shape();
    for (let i = 0; i < n * 2; i++) {
      const a = i / (n * 2) * TAU - Math.PI / 2, r = i % 2 ? r2 : r1;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? sh.lineTo(x, y) : sh.moveTo(x, y);
    }
    sh.closePath(); return sh;
  };
  for (const s of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      const st = mesh(new THREE.ShapeGeometry(starShape(.15, .07, 5)), yellow, plinth,
        [i * .95, 1.06, s * .982]);
      if (s < 0) st.rotation.y = Math.PI;
      st.castShadow = false;
    }
  }
  // front/back molded swirls
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      const t = mesh(new THREE.TorusGeometry(.16, .045, 6, 20, Math.PI * 1.5), pink, plinth,
        [(k - 1) * .95, 1.03, s * 1.76], [0, Math.PI / 2, 0]);
      t.rotation.z = k;
    }
  }

  // speaker grille + 投币口 coin box on the front
  const coinBox = new THREE.Group(); coinBox.position.set(1.02, 1.58, .92); plinth.add(coinBox);
  box(coinBox, .62, .62, .18, yellow, [0, 0, 0]);
  box(coinBox, .50, .50, .04, darkPlastic, [0, 0, .10]);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) {
    cylinder(coinBox, .017, .017, .01, chrome, [-.21 + i * .07, -.16 + j * .09, .13], 6, [Math.PI / 2, 0, 0]);
  }
  box(coinBox, .16, .035, .03, chrome, [0, .20, .13]);
  const label = mesh(new THREE.PlaneGeometry(.54, .27),
    new THREE.MeshStandardMaterial({ map: labelTexture('投币', '壹 元'), roughness: .6 }),
    coinBox, [0, -.03, .132]);
  label.castShadow = false;
  // red coin button
  cylinder(coinBox, .055, .055, .04, mat('#d0343a', { emissive: '#8a1010', emissiveIntensity: .5 }), [.20, -.20, .13], 12, [Math.PI / 2, 0, 0]);

  // ---------------- SHEEP BODY ----------------
  const sheep = new THREE.Group(); sheep.position.set(-.20, 1.22, -.10); plinth.add(sheep);
  sheep.rotation.y = Math.PI / 2;
  // torso: hefty rounded ellipsoid, cheap plastic
  const torso = sphere(sheep, .92, sheepWhite, [0, .62, 0], 32, [1.32, .86, 1.0]);
  // wool curls: layered spheres with varied scale, avoids geometric look
  const woolMat = sheepCream;
  const woolPositions = [];
  for (let i = 0; i < 150; i++) {
    const u = rnd() * TAU, v = Math.acos(2 * rnd() - 1);
    let px = Math.sin(v) * Math.cos(u), py = Math.cos(v), pz = Math.sin(v) * Math.sin(u);
    // skip bottom & front where legs/head go
    if (py < -.55) continue;
    const rx = 1.18, ry = .78, rz = .90;
    const x = px * rx, y = py * ry + .62, z = pz * rz;
    if (z > .70 && y > .30 && x < -.55) continue;
    const r = .12 + rnd() * .10;
    const s = sphere(sheep, r, woolMat, [x, y, z], 12, [1, .86 + rnd() * .3, 1]);
    s.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    woolPositions.push(s);
  }
  // wool curl swirl grooves on some curls
  for (let i = 0; i < 26; i++) {
    const s = woolPositions[(rnd() * woolPositions.length) | 0];
    const t = mesh(new THREE.TorusGeometry(s.geometry.parameters.radius * .55, .012, 4, 12, Math.PI * 1.4),
      mat('#cfc6ac', { roughness: .7 }), s, [0, 0, s.geometry.parameters.radius * .9]);
    t.rotation.z = rnd() * TAU;
  }

  // legs: stubby molded plastic legs with hooves
  const legs = [];
  for (const sx of [-.68, .68]) for (const sz of [-.55, .55]) {
    const g = new THREE.Group(); g.position.set(sx, .12, sz); sheep.add(g);
    cylinder(g, .19, .16, .60, sheepWhite, [0, -.20, 0], 14);
    torus(g, .17, .035, pink, [0, -.46, 0], [Math.PI / 2, 0, 0], 18);
    const hoof = cylinder(g, .20, .21, .18, mat('#8d6a58', { roughness: .5 }), [0, -.56, 0], 14);
    for (let k = 0; k < 3; k++) {
      sphere(g, .075, sheepCream, [(k - 1) * .11, -.02, .16], 10);
    }
    legs.push(g);
  }

  // ---------------- SHEEP HEAD ----------------
  const head = new THREE.Group(); head.position.set(-.78, 1.36, 0); sheep.add(head);
  // cranium with wool top
  const cranium = sphere(head, .62, sheepWhite, [0, 0, 0], 32, [1.0, 1.05, .92]);
  for (let i = 0; i < 48; i++) {
    const u = rnd() * TAU, v = Math.acos(2 * rnd() - 1);
    const py = Math.cos(v);
    if (py < .05) continue;
    const x = Math.sin(v) * Math.cos(u) * .60;
    const y = Math.cos(v) * .62;
    const z = Math.sin(v) * Math.sin(u) * .55;
    if (x < -.30 && Math.abs(z) < .62) continue;
    sphere(head, .10 + rnd() * .07, woolMat, [x, y, z], 10);
  }
  // muzzle: forward-facing flattened ellipsoid with a proper silkscreened
  // toy face built from real 3D geometry (works from every angle).
  const muzzle = sphere(head, .62, sheepCream, [-.42, -.22, 0], 36, [.92, 1.0, 1.0]);
  {
    const faceRoot = new THREE.Group();
    faceRoot.position.set(-.42, -.22, 0);
    head.add(faceRoot);
    const FX = -.57; // just outside the muzzle front (x = -.42 - .62*.92 = -.99)
    const eye = (z) => {
      const g = new THREE.Group();
      g.position.set(FX, .16, z);
      g.rotation.y = 0;
      faceRoot.add(g);
      const scl = mesh(new THREE.SphereGeometry(.215, 20, 16), mat('#f8f4e8', { roughness: .34 }), g, [0, 0, 0]);
      scl.scale.set(.42, 1.18, 1); scl.castShadow = false;
      const ir = mesh(new THREE.SphereGeometry(.12, 16, 12), mat('#3b231c', { roughness: .22 }), g, [.09, -.012, 0]);
      ir.scale.set(.42, 1.05, 1);
      const pu = mesh(new THREE.SphereGeometry(.065, 12, 10), mat('#100b0a', { roughness: .1 }), g, [.13, -.012, 0]);
      pu.scale.set(.4, 1, 1);
      const hl = mesh(new THREE.SphereGeometry(.035, 10, 8), mat('#ffffff', { roughness: .1 }), g, [.18, .075, -.05]);
      hl.scale.set(.4, 1, 1);
      const hl2 = mesh(new THREE.SphereGeometry(.018, 8, 6), mat('#ffffff'), g, [.17, -.08, .055]);
      hl2.scale.set(.4, 1, 1);
      // upper lid arc
      tube(g, [[-.20, .17, -.02], [0, .23, -.01], [.20, .17, -.02]], .020, mat('#6a4630'), 12, 5);
      tube(g, [[-.18, -.19, -.01], [0, -.24, -.01], [.18, -.19, -.01]], .011, mat('#a97f5e'), 12, 5);
    };
    eye(-.27); eye(.27);
    // eyebrows
    for (const z of [-.27, .27]) {
      tube(faceRoot, [[FX - .01, .40, z - .17], [FX - .03, .47, z], [FX - .01, .40, z + .17]],
        .022, mat('#6a4630', { roughness: .7 }), 14, 6);
    }
    // nose
    const nose = mesh(new THREE.SphereGeometry(.088, 16, 12), mat('#a8654f', { roughness: .42 }), faceRoot, [FX - .065, -.16, 0]);
    nose.scale.set(.55, .8, 1.25);
    for (const z of [-.045, .045]) mesh(new THREE.SphereGeometry(.014, 8, 6), mat('#5a3328'), faceRoot, [FX - .075, -.19, z]);
    // smiling mouth: two arcs + tongue
    for (const z of [-1, 1]) {
      tube(faceRoot, [[FX - .01, -.26, 0], [FX - .04, -.38, z * .15], [FX - .015, -.34, z * .32]],
        .018, mat('#7a3b32', { roughness: .55 }), 14, 6);
    }
    const tongue = mesh(new THREE.SphereGeometry(.09, 14, 10), mat('#c8525c', { roughness: .5 }), faceRoot, [FX - .02, -.40, 0]);
    tongue.scale.set(.4, .55, 1.0);
    // blush patches
    for (const z of [-.45, .45]) {
      const bl = mesh(new THREE.SphereGeometry(.12, 14, 10), mat('#e58b96', { roughness: .6, transparent: true, opacity: .65 }), faceRoot, [FX + .01, -.15, z]);
      bl.scale.set(.12, .55, .8); bl.castShadow = false;
    }
    // faint silkscreen speckle / print wear on muzzle
    for (let i = 0; i < 40; i++) {
      const a = rnd() * TAU, b = (rnd() - .5) * 1.3;
      const sp = mesh(new THREE.SphereGeometry(.008 + rnd() * .012, 6, 4),
        mat('#9b8f79', { roughness: .8 }), faceRoot,
        [FX - .005, .14 + b * .40, Math.sin(a) * .55]);
      sp.castShadow = false;
    }
  }

  // ears
  for (const s of [-1, 1]) {
    const ear = new THREE.Group(); ear.position.set(.10, .22, s * .58); head.add(ear);
    const e = sphere(ear, .24, sheepWhite, [-.10, 0, s * .12], 18, [1.5, .55, .72]);
    e.rotation.set(0, 0, -.28 + s * .06);
    const inner = sphere(ear, .17, pink, [-.16, .01, s * .16], 14, [1.4, .35, .65]);
    inner.rotation.copy(e.rotation); inner.castShadow = false;
    // ear tag / 铃铛 wire
    sphere(ear, .035, yellow, [-.22, -.10, s * .20], 8);
  }
  // curled horns (喜羊羊 has small curled horns)
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      const a = t * Math.PI * 2.1;
      const r = .22 - t * .10;
      pts.push([.18 + t * .10, .52 + Math.sin(a) * r + .12, s * (.28 + Math.cos(a) * r)]);
    }
    tube(head, pts, .055, yellow, 50, 8);
    sphere(head, .055, yellow, pts[pts.length - 1], 10);
  }
  // 铃铛 collar
  const collar = new THREE.Group(); collar.position.set(-.30, -.62, 0); head.add(collar);
  torus(collar, .44, .07, pink, [0, 0, 0], [Math.PI / 2, 0, 0], 32);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * TAU;
    sphere(collar, .045, [yellow, green, blue, purple][i % 4], [Math.cos(a) * .44, 0, Math.sin(a) * .44], 10);
  }
  const bell = sphere(collar, .16, yellow, [-.42, -.12, 0], 20);
  box(collar, .22, .025, .025, mat('#8a6420', { metalness: .6, roughness: .4 }), [-.42, -.16, 0]);
  sphere(collar, .045, mat('#8a6420'), [-.42, -.25, 0], 8);

  // tail pom
  const tail = new THREE.Group(); tail.position.set(1.12, .78, 0); sheep.add(tail);
  sphere(tail, .24, woolMat, [0, 0, 0], 16);
  for (let i = 0; i < 12; i++) {
    const a = rnd() * TAU, b = rnd() * Math.PI;
    sphere(tail, .09, woolMat, [Math.sin(b) * Math.cos(a) * .22, Math.cos(b) * .22, Math.sin(b) * Math.sin(a) * .22], 8);
  }

  // ---------------- SADDLE / SEAT FOR THE EMPEROR ----------------
  const seat = new THREE.Group(); seat.position.set(.20, 1.48, 0); sheep.add(seat);
  // molded saddle pan
  const pan = sphere(seat, .62, pink, [0, 0, 0], 24, [1.15, .22, 1.05]);
  torus(seat, .62, .07, yellow, [0, .0, 0], [Math.PI / 2, 0, 0], 32);
  const cushion = sphere(seat, .48, cheap('#d33545', 58), [0, .13, 0], 20, [1.1, .22, 1.0]);
  // backrest
  const backrest = sphere(seat, .50, blue, [.52, .34, 0], 20, [.30, 1.0, 1.0]);
  box(seat, .12, .72, 1.25, yellow, [.60, .34, 0]);
  // handlebar in front of seat
  const handle = new THREE.Group(); handle.position.set(-.62, .44, 0); seat.add(handle);
  cylinder(handle, .045, .045, .78, chrome, [0, .12, 0], 12);
  cylinder(handle, .05, .05, 1.05, chrome, [0, .50, 0], 12, [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) {
    cylinder(handle, .075, .075, .18, pink, [0, .50, s * .48], 12, [Math.PI / 2, 0, 0]);
    sphere(handle, .07, yellow, [0, .50, s * .58], 10);
  }
  // little red button on handle
  sphere(handle, .065, mat('#e23b3b', { emissive: '#b81a1a', emissiveIntensity: .7 }), [.01, .62, 0], 12);

  // ---------------- COLORFUL FLASHING LIGHTS ----------------
  const bulbColors = [0xff3b4e, 0xffc21e, 0x42e06a, 0x39b7ff, 0xc45cff, 0xff73d0, 0xffffff];
  const bulbs = [];
  const addBulb = (parent, x, y, z, size = .075) => {
    const m = new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: new THREE.Color(bulbColors[bulbs.length % bulbColors.length]),
      emissiveIntensity: 2.4, roughness: .22, metalness: .0
    });
    const b = sphere(parent, size, m, [x, y, z], 12);
    b.castShadow = false;
    // lens housing
    cylinder(parent, size * 1.5, size * 1.5, .035, darkPlastic, [x, y - size * .78, z], 10);
    // halo sprite
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow, color: bulbColors[bulbs.length % bulbColors.length],
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .9
    }));
    spr.position.set(x, y, z);
    spr.scale.setScalar(size * 7);
    parent.add(spr);
    bulbs.push({ m, spr, base: bulbColors[bulbs.length % bulbColors.length], phase: bulbs.length * .47, size });
    return b;
  };
  // rim bulbs around plinth
  const rimPts = [];
  for (let i = 0; i < 16; i++) {
    const u = i / 16 * TAU;
    rimPts.push([Math.cos(u) * 1.78, 1.34, Math.sin(u) * 1.02]);
  }
  rimPts.forEach(p => addBulb(plinth, p[0], p[1], p[2], .085));
  // bulbs along sheep's back / wool
  const woolBulbPts = [];
  for (let i = 0; i < 12; i++) {
    const u = (i / 12) * Math.PI * 1.4 - Math.PI * .2;
    woolBulbPts.push([Math.sin(u) * 1.05, 1.35 + Math.cos(u) * .42, Math.sin(u * .7) * .55]);
  }
  woolBulbPts.forEach(p => addBulb(sheep, p[0], p[1], p[2], .06));
  // horn tip bulbs & collar
  for (const s of [-1, 1]) addBulb(head, .30, .66, s * .30, .055);
  addBulb(collar, -.42, -.12, 0, .05);
  // LED strip on base front (many tiny bulbs)
  for (let i = 0; i < 14; i++) addBulb(plinth, -1.6 + i * .245, .95, 1.00, .038);
  for (let i = 0; i < 14; i++) addBulb(plinth, -1.6 + i * .245, .95, -1.00, .038);

  // colored point lights (a few, cheap)
  const partyLights = [];
  for (let i = 0; i < 3; i++) {
    const l = new THREE.PointLight(bulbColors[i], 0, 6, 2);
    l.position.set([-1.6, 0, 1.6][i], 2.4, [0, 1.2, 0][i]);
    root.add(l);
    partyLights.push(l);
  }

  // ---------------- ANIMATION STATE ----------------
  const state = {
    root, rocker, sheep, head, seat, plinth,
    legs, tail, collar, bell, bulbs, partyLights, glow,
    t: 0
  };

  state.update = (dt, time, audio) => {
    state.t += dt;
    const t = time;
    // NON-LINEAR rocking: superposition of harmonics + easing-driven envelope,
    // plus a slow "breathing" drift and occasional heavier lurch (non-periodic feel)
    const ph = t * 1.42;
    const base = Math.sin(ph) * .62 + Math.sin(ph * 2 + .7) * .13 + Math.sin(ph * .5) * .20;
    const lurch = Math.pow(Math.max(0, Math.sin(t * .31 + 1.3)), 6) * .22;
    const angle = (base / .95 + lurch) * .115;
    rocker.rotation.z = angle;
    // vertical bob tied non-linearly to rock amplitude (spring compression)
    rocker.position.y = -Math.abs(Math.sin(ph)) * .055 + Math.sin(ph * 3) * .012 - Math.pow(Math.abs(angle) * 8, 2) * .004;
    rocker.position.x = Math.sin(ph * .5) * .018;
    // sheep body squash & lag (secondary, phase-delayed)
    const lag = Math.sin(ph - .55) * .5 + Math.sin(ph * 2 - 1.1) * .12;
    sheep.rotation.x = -angle * .30 + lag * .022;
    sheep.position.y = 1.22 + lag * .035;
    torso.scale.set(1.32 + lag * .012, .86 - lag * .010, 1.0 + lag * .008);
    head.rotation.x = angle * .18 + Math.sin(ph - 1.0) * .045;
    head.rotation.z = Math.sin(t * .7) * .035;
    tail.rotation.z = Math.sin(ph - .8) * .22;
    collar.rotation.x = Math.sin(ph * 2 - .4) * .07;
    bell.rotation.x = Math.sin(ph * 2 - .4) * .3;
    legs.forEach((g, i) => { g.rotation.x = Math.sin(ph + i * 1.3) * .07; });

    // lights: chase + twinkle + audio reactivity, all non-linear
    const beat = audio ? audio.beat : 0;
    bulbs.forEach((b, i) => {
      const chase = Math.sin(t * 5.2 - i * .55) * .5 + .5;
      const twinkle = Math.pow(chase, 3) * (1 + beat * .8);
      const flick = .82 + .18 * Math.sin(t * 27 + i * 3.1);
      const pulse = clamp(twinkle * flick, 0, 1.6);
      b.m.emissiveIntensity = .35 + pulse * 3.6;
      const hue = ((i / bulbs.length) + t * .11) % 1;
      const c = new THREE.Color().setHSL(hue, .95, .60);
      if ((Math.floor(t * 2) + i) % 5 === 0) c.lerp(new THREE.Color(0xffffff), .45);
      b.m.emissive.set(c);
      b.spr.material.color.copy(c);
      b.spr.material.opacity = clamp(.10 + pulse * .95, 0, 1);
      const s = b.size * (5.6 + pulse * 3.2);
      b.spr.scale.setScalar(s);
    });
    partyLights.forEach((l, i) => {
      const c = new THREE.Color().setHSL((t * .16 + i / 3) % 1, 1, .55);
      l.color.copy(c);
      l.intensity = 2.0 + Math.pow(Math.sin(t * 5.2 - i * 2.1) * .5 + .5, 3) * 5 + beat * 3;
    });
  };

  return state;
}
