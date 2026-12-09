import * as THREE from 'three';
import { mat, mesh, box, cylinder, sphere, torus, lathe, tube, extrudeShape, TAU, mulberry, clamp } from './util.js';
import { bronzeFretTexture, floorTileTexture, vermilionLacquerTexture, ceilingPaintingTexture, sealPlaqueTexture, makeBump } from './textures.js';

const GOLD = '#c9a24a';

export function buildPalace(scene, T) {
  const root = new THREE.Group();
  scene.add(root);
  const rnd = mulberry(1337);
  const bump = makeBump();

  const stone = mat('#6a6252', { map: floorTileTexture(), roughness: 0.92, bumpMap: bump, bumpScale: 0.035 });
  stone.map.repeat.set(7, 7);
  const darkStone = mat('#3a352c', { roughness: 0.95, bumpMap: bump, bumpScale: 0.04 });
  const lacquer = mat('#7a1a1e', { map: vermilionLacquerTexture(), roughness: 0.42, metalness: 0.06, bumpMap: bump, bumpScale: 0.02 });
  const bronze = mat('#6b5a34', { map: bronzeFretTexture(), roughness: 0.48, metalness: 0.72, bumpMap: bump, bumpScale: 0.025 });
  const goldLeaf = mat(GOLD, { roughness: 0.3, metalness: 0.85 });
  const darkWood = mat('#241a16', { roughness: 0.72 });
  const redWood = mat('#5a1418', { roughness: 0.6 });
  const tiling = mat('#2c3a38', { map: ceilingPaintingTexture(), roughness: 0.66, side: THREE.DoubleSide });
  const jade = mat('#4d7466', { roughness: 0.28, metalness: 0.12 });

  // ---------- ground ----------
  const floor = mesh(new THREE.PlaneGeometry(46, 46), stone, root, [0, 0, 0], [-Math.PI / 2, 0, 0]);
  floor.castShadow = false;
  // outer darker rim
  mesh(new THREE.PlaneGeometry(60, 60), mat('#15110e', { roughness: 1 }), root, [0, -0.02, 0], [-Math.PI / 2, 0, 0]).castShadow = false;

  // ---------- 三层台基 (rammed-earth terraces) ----------
  const dais = new THREE.Group(); root.add(dais);
  const tiers = [[13.0, 0.34, 9.0], [11.4, 0.30, 7.8], [9.8, 0.28, 6.6]];
  let yy = 0;
  tiers.forEach(([w, h, d], i) => {
    const slab = box(dais, w, h, d, darkStone, [0, yy + h / 2, 0]);
    slab.castShadow = false;
    box(dais, w + .16, .05, d + .16, stone, [0, yy + h - .03, 0]).castShadow = false;
    // carved stone edging with 回纹
    for (let k = 0; k < 4; k++) {
      const edge = box(dais, w + .2, .10, .12, bronze, [0, yy + h - .06, (k % 2 ? 1 : -1) * d / 2]);
      if (k > 1) { edge.rotation.y = Math.PI / 2; edge.position.set((k === 2 ? -1 : 1) * w / 2, yy + h - .06, 0); }
    }
    yy += h;
  });
  const daisTop = yy;
  // 台阶 / staircase
  for (let s = 0; s < 5; s++) {
    box(dais, 3.4, .11, .52, stone, [0, .055 + s * .14, 4.5 - s * .52]).castShadow = false;
  }
  // 御道 carved ramp
  const ramp = box(dais, 1.5, .06, 3.1, bronze, [0, daisTop + .02, 3.9], [-0.22, 0, 0]);
  ramp.castShadow = false;
  for (let i = 0; i < 7; i++) {
    const c = mesh(new THREE.TorusGeometry(.16, .025, 6, 20), goldLeaf, dais, [0, daisTop + .06 + (3.1 - i * .44) * Math.sin(.22), 4.8 - i * .44], [-.22, 0, 0]);
    c.scale.set(1, .6, 1);
  }

  // ---------- 柱础 + 立柱 ----------
  const colX = [-5.2, 5.2], colZ = [-3.45, 3.45];
  const columnHeight = 8.2;
  const columns = [];
  colX.forEach(x => colZ.forEach(z => {
    // stone base 柱础
    lathe(root, [[0, daisTop], [.62, daisTop], [.66, daisTop + .07], [.58, daisTop + .16], [.46, daisTop + .22], [.44, daisTop + .30]], darkStone, [x, 0, z], 24);
    torus(root, .58, .035, bronze, [x, daisTop + .13, z], [Math.PI / 2, 0, 0], 28);
    const shaft = cylinder(root, .40, .44, columnHeight, lacquer, [x, daisTop + .30 + columnHeight / 2, z], 24);
    // vertical gold fluting bands
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * TAU;
      const b = box(root, .035, columnHeight - .1, .035, bronze,
        [x + Math.cos(a) * .42, daisTop + .30 + columnHeight / 2, z + Math.sin(a) * .42]);
      b.rotation.y = -a;
    }
    // 柱头 bronze caps
    cylinder(root, .52, .44, .26, bronze, [x, daisTop + .30 + columnHeight - .05, z], 24);
    torus(root, .50, .045, goldLeaf, [x, daisTop + .30 + columnHeight - .18, z], [Math.PI / 2, 0, 0], 28);
    columns.push({ x, z, top: daisTop + .30 + columnHeight });
  }));

  // ---------- 斗拱 brackets + 梁枋 ----------
  const beamY = columns[0].top + .34;
  const dougong = (x, z, dir) => {
    const g = new THREE.Group(); g.position.set(x, beamY - .15, z); g.rotation.y = dir; root.add(g);
    // 坐斗
    box(g, .74, .22, .74, darkWood, [0, 0, 0]);
    box(g, .82, .06, .82, goldLeaf, [0, .13, 0]);
    // 三层翘 / 昂 (stacked cantilevers)
    const widths = [1.15, 1.55, 1.95, 2.30];
    widths.forEach((ww, i) => {
      const y = .20 + i * .21;
      box(g, ww, .14, .30, i % 2 ? lacquer : darkWood, [0, y, 0]);
      box(g, .30, .14, ww * .72, darkWood, [0, y, 0]);
      // 斗 at ends
      for (const s of [-1, 1]) {
        box(g, .24, .12, .26, bronze, [s * (ww / 2 - .08), y + .11, 0]);
        box(g, .26, .12, .24, bronze, [0, y + .11, s * (ww * .36 - .08)]);
      }
    });
    // 昂 angled tip
    for (const s of [-1, 1]) {
      const beak = box(g, .16, .12, .62, goldLeaf, [s * 1.0, .88, .22], [.35, 0, 0]);
    }
  };
  columns.forEach(c => dougong(c.x, c.z, 0));

  // main beams 额枋
  for (const z of colZ) {
    box(root, 10.8, .52, .60, lacquer, [0, beamY, z]);
    box(root, 10.9, .07, .64, goldLeaf, [0, beamY + .28, z]);
    box(root, 10.9, .07, .64, bronze, [0, beamY - .28, z]);
    // 旋子彩画 panels
    for (let i = -2; i <= 2; i++) {
      box(root, 1.5, .28, .02, tiling, [i * 2.0, beamY, z + .31]);
      box(root, 1.5, .28, .02, tiling, [i * 2.0, beamY, z - .31]);
    }
  }
  for (const x of colX) {
    box(root, .60, .52, 7.4, lacquer, [x, beamY, 0]);
    box(root, .64, .07, 7.5, goldLeaf, [x, beamY + .28, 0]);
  }

  // ---------- 藻井 ceiling caisson ----------
  const ceilY = beamY + 3.7;
  const ceil = mesh(new THREE.PlaneGeometry(13.4, 9.4), tiling, root, [0, ceilY, 0], [Math.PI / 2, 0, 0]);
  ceil.castShadow = false;
  // coffered grid
  for (let ix = -3; ix <= 3; ix++) {
    box(root, .12, .26, 9.4, darkWood, [ix * 1.85, ceilY - .14, 0]);
    box(root, .05, .06, 9.4, goldLeaf, [ix * 1.85, ceilY - .28, 0]);
  }
  for (let iz = -2; iz <= 2; iz++) {
    box(root, 13.4, .26, .12, darkWood, [0, ceilY - .14, iz * 1.85]);
    box(root, 13.4, .06, .05, goldLeaf, [0, ceilY - .28, iz * 1.85]);
  }
  // central 藻井 well with inverted pyramid
  const well = new THREE.Group(); well.position.set(0, ceilY - .3, 0); root.add(well);
  for (let i = 0; i < 4; i++) {
    const s = 2.5 - i * .45;
    box(well, s, .10, .10, lacquer, [0, -i * .30, -s / 2]);
    box(well, s, .10, .10, lacquer, [0, -i * .30, s / 2]);
    box(well, .10, .10, s, lacquer, [-s / 2, -i * .30, 0]);
    box(well, .10, .10, s, lacquer, [s / 2, -i * .30, 0]);
    box(well, s * .8, .03, .03, goldLeaf, [0, -i * .30 + .06, -s / 2 + .06]);
  }
  // 轩辕镜 central bronze mirror disk
  cylinder(well, .52, .52, .07, bronze, [0, -1.32, 0], 32);
  torus(well, .48, .045, goldLeaf, [0, -1.37, 0], [Math.PI / 2, 0, 0], 40);
  sphere(well, .30, mat('#b99a4e', { metalness: .9, roughness: .22 }), [0, -1.40, 0], 24, [1, .35, 1]);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    mesh(new THREE.ConeGeometry(.075, .35, 6), goldLeaf, well,
      [Math.cos(a) * .72, -1.35, Math.sin(a) * .72], [0, 0, Math.PI]);
  }

  // ---------- 宫墙 walls (back + sides, with lattice windows) ----------
  const wallMat = mat('#3a1a18', { map: vermilionLacquerTexture(), roughness: .85 });
  const backWall = box(root, 26, 10.4, .45, wallMat, [0, 5.2, -9.2]);
  backWall.castShadow = false;
  for (const s of [-1, 1]) {
    const w = box(root, .45, 10.4, 19, wallMat, [s * 11.4, 5.2, 0]);
    w.castShadow = false;
  }
  // 秦式 lattice windows 菱格纹
  const lattice = (x, y, z, w, h, ry) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; root.add(g);
    box(g, w + .3, h + .3, .10, darkWood, [0, 0, 0]);
    box(g, w, h, .12, mat('#101b1a', { roughness: .5 }), [0, 0, .02]);
    const n = 7;
    for (let i = 0; i <= n; i++) {
      box(g, .035, h, .04, bronze, [-w / 2 + i * w / n, 0, .10]);
      box(g, w, .035, .04, bronze, [0, -h / 2 + i * h / n, .10]);
    }
    // diagonal diamond lattice
    for (let i = -8; i <= 8; i++) {
      const l = box(g, .018, Math.hypot(w, h) * 1.4, .03, bronze, [i * .22, 0, .12], [0, 0, .55]);
    }
    box(g, w + .4, .16, .16, goldLeaf, [0, h / 2 + .18, .06]);
  };
  for (const x of [-8.0, -4.4, 4.4, 8.0]) lattice(x, 5.6, -8.92, 2.4, 3.0, 0);
  for (const s of [-1, 1]) {
    lattice(s * 11.12, 5.6, -3.4, 2.4, 3.0, Math.PI / 2);
    lattice(s * 11.12, 5.6, 2.6, 2.4, 3.0, Math.PI / 2);
  }

  // ---------- 匾额 plaque ----------
  const plaque = box(root, 4.6, 1.35, .18, darkWood, [0, beamY + 1.65, -3.6]);
  const plaqueFace = mesh(new THREE.PlaneGeometry(4.4, 1.15),
    new THREE.MeshStandardMaterial({ map: sealPlaqueTexture(), roughness: .5, metalness: .2 }),
    root, [0, beamY + 1.65, -3.49]);
  plaqueFace.castShadow = false;
  box(root, 4.8, .10, .24, goldLeaf, [0, beamY + 2.36, -3.6]);
  box(root, 4.8, .10, .24, goldLeaf, [0, beamY + .94, -3.6]);
  for (const s of [-1, 1]) {
    sphere(root, .10, goldLeaf, [s * 2.35, beamY + 1.65, -3.45], 12);
    // 垂珠 tassels
    for (let i = 0; i < 5; i++) {
      const bx = s * 2.35 + (i - 2) * .045;
      tube(root, [[bx, beamY + 1.55, -3.45], [bx, beamY + 1.35, -3.45], [bx, beamY + 1.15, -3.45]], .012, goldLeaf, 8, 5);
    }
  }

  // ---------- 旌旗 / 玄色秦旗 banners ----------
  const bannerMat = mat('#11131c', { roughness: .9, side: THREE.DoubleSide });
  const banners = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 6.9, 0, -2.2); root.add(g);
    cylinder(g, .055, .07, 8.6, darkWood, [0, 5.2, 0], 10);
    sphere(g, .14, goldLeaf, [0, 9.55, 0], 12);
    mesh(new THREE.ConeGeometry(.09, .34, 8), goldLeaf, g, [0, 9.85, 0]);
    box(g, 1.7, .07, .07, bronze, [0, 8.6, 0]);
    // cloth with waving shape
    const shape = new THREE.Shape();
    shape.moveTo(0, 0); shape.lineTo(1.5, 0); shape.lineTo(1.5, -.4);
    shape.quadraticCurveTo(1.1, -1.0, 1.5, -2.3);
    shape.lineTo(1.5, -4.4); shape.quadraticCurveTo(.8, -4.0, 0, -4.4);
    shape.closePath();
    const cloth = extrudeShape(g, shape, .025, bannerMat, [0, 8.55, 0], [0, Math.PI / 2, 0], 0);
    cloth.castShadow = false;
    // 玄鸟 / 篆文 gold emblem
    for (let i = 0; i < 3; i++) {
      const e = mesh(new THREE.TorusGeometry(.28, .035, 6, 24), goldLeaf, g,
        [s * .02, 7.3 - i * .95, .78], [0, 0, 0]);
      e.scale.set(1, .7, 1);
    }
    banners.push(cloth);
  }

  // ---------- 铜鹤 bronze cranes (Qin ritual birds) ----------
  const crane = (x, z, s) => {
    const g = new THREE.Group(); g.position.set(x, daisTop, z); g.scale.setScalar(s); root.add(g);
    lathe(g, [[0, 0], [.42, 0], [.44, .06], [.30, .14], [.28, .22]], bronze, [0, 0, 0], 20);
    cylinder(g, .075, .10, .9, bronze, [0, .60, 0], 10);
    // body
    const body = sphere(g, .32, bronze, [0, 1.12, 0], 20, [1, .78, 1.45]);
    // long neck curve
    tube(g, [[0, 1.25, .30], [0, 1.55, .46], [0, 1.86, .50], [0, 2.10, .40], [0, 2.22, .55]], .075, bronze, 24, 8);
    sphere(g, .105, bronze, [0, 2.24, .58], 14, [1, .85, 1.2]);
    mesh(new THREE.ConeGeometry(.055, .30, 8), goldLeaf, g, [0, 2.24, .79], [Math.PI / 2, 0, 0]);
    // tail feathers
    for (let i = -2; i <= 2; i++) {
      const f = mesh(new THREE.ConeGeometry(.09, .62, 6), bronze, g, [i * .075, 1.04, -.52], [-1.15, 0, i * .12]);
      f.scale.set(1, 1, .45);
    }
    // wings
    for (const side of [-1, 1]) {
      const wing = sphere(g, .22, bronze, [side * .28, 1.12, -.05], 16, [1, .28, 1.5]);
      wing.rotation.z = side * .4;
      for (let k = 0; k < 4; k++) {
        const f = mesh(new THREE.ConeGeometry(.04, .34, 5), bronze, g, [side * (.34 + k * .04), 1.06, -.30 - k * .07], [1.3, 0, side * .2]);
      }
    }
    // candle / 烛台 on back
    cylinder(g, .10, .12, .18, goldLeaf, [0, 1.42, -.02], 12);
    mesh(new THREE.ConeGeometry(.065, .22, 10), mat('#f6d89a', { emissive: '#f0a848', emissiveIntensity: 1.6, roughness: .4 }), g, [0, 1.62, -.02]);
    return g;
  };
  crane(-3.9, -2.4, 1.0); crane(3.9, -2.4, 1.0);

  // ---------- 编钟 / 秦钟 hanging bronze bells ----------
  const bellMat = mat('#5c5030', { map: bronzeFretTexture(), metalness: .8, roughness: .45 });
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 9.4, beamY - .6, -5.4); root.add(g);
    box(g, 2.6, .18, .18, darkWood, [0, 0, 0]);
    for (let i = 0; i < 4; i++) {
      const bx = (i - 1.5) * .6;
      cylinder(g, .012, .012, .42, bronze, [bx, -.28, 0], 6);
      const b = lathe(g, [[0, 0], [.18, 0], [.21, .12], [.17, .34], [.12, .48], [.06, .52]], bellMat, [bx, -.95, 0], 16);
      b.rotation.z = Math.PI;
      sphere(g, .045, goldLeaf, [bx, -.5, 0], 10);
    }
  }

  // ---------- 香炉 incense burner + wisps ----------
  const incense = new THREE.Group(); incense.position.set(0, daisTop, 5.5); root.add(incense);
  lathe(incense, [[0, 0], [.30, .02], [.34, .10], [.30, .20], [.42, .44], [.44, .62], [.38, .70], [0, .70]], bronze, [0, 0, 0], 24);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU;
    cylinder(incense, .035, .045, .42, bronze, [Math.cos(a) * .30, .10, Math.sin(a) * .30], 8);
  }
  torus(incense, .40, .03, goldLeaf, [0, .62, 0], [Math.PI / 2, 0, 0], 28);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU;
    mesh(new THREE.ConeGeometry(.045, .22, 6), bronze, incense, [Math.cos(a) * .36, .76, Math.sin(a) * .36]);
  }

  // ---------- 宫灯 lanterns ----------
  const lanterns = [];
  const lanternMat = mat('#8e2226', { roughness: .6, emissive: '#b8402a', emissiveIntensity: .35, side: THREE.DoubleSide });
  for (const x of [-5.2, 5.2]) for (const z of [-6.6, 6.4]) {
    const g = new THREE.Group(); g.position.set(x, beamY + .4, z); root.add(g);
    cylinder(g, .012, .012, 1.0, bronze, [0, .5, 0], 6);
    lathe(g, [[0, 0], [.30, .06], [.42, .28], [.42, .62], [.28, .86], [0, .90]], lanternMat, [0, -1.0, 0], 16);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU;
      cylinder(g, .012, .012, .78, goldLeaf, [Math.cos(a) * .40, -.58, Math.sin(a) * .40], 5);
    }
    cylinder(g, .18, .18, .06, goldLeaf, [0, -1.06, 0], 16);
    mesh(new THREE.ConeGeometry(.13, .30, 8), goldLeaf, g, [0, 1.05, 0], [0, 0, Math.PI]);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      tube(g, [[Math.cos(a) * .16, -1.10, Math.sin(a) * .16], [Math.cos(a) * .18, -1.40, Math.sin(a) * .18]], .012, goldLeaf, 6, 5);
      sphere(g, .045, goldLeaf, [Math.cos(a) * .18, -1.44, Math.sin(a) * .18], 8);
    }
    const light = new THREE.PointLight(0xffb464, 6, 9, 2);
    light.position.set(x, beamY - .6, z); root.add(light);
    lanterns.push({ g, light, phase: rnd() * TAU });
  }

  // ---------- 帷幔 drapery / curtains ----------
  const curtainMat = mat('#4a1116', { roughness: .92, side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 3.1, beamY + .2, -6.6); root.add(g);
    box(g, 2.6, .10, .10, goldLeaf, [0, .18, 0]);
    for (let i = 0; i < 12; i++) {
      const xx = (i - 5.5) * .22;
      const shape = new THREE.Shape();
      shape.moveTo(-.10, 0); shape.lineTo(.10, 0);
      shape.lineTo(.13, -3.4 - Math.sin(i * .7) * .3);
      shape.lineTo(-.13, -3.4 - Math.sin(i * .7) * .3);
      shape.closePath();
      const f = extrudeShape(g, shape, .02, curtainMat, [xx, 0, 0], [0, 0, 0], 0);
      f.rotation.y = Math.sin(i) * .12;
      f.castShadow = false;
    }
    // tie-back
    torus(g, .55, .045, goldLeaf, [0, -1.5, .12], [0, 0, Math.PI / 2], 24, Math.PI);
  }

  // ---------- 铜钉 / door studs on back wall lower panel ----------
  for (let i = -5; i <= 5; i++) for (let j = 0; j < 3; j++) {
    sphere(root, .075, bronze, [i * 1.9, 1.2 + j * .62, -8.94], 10, [1, 1, .5]);
  }

  // ---------- atmospheric dust motes ----------
  const dustCount = 900;
  const dp = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dp[i * 3] = (rnd() - .5) * 20;
    dp[i * 3 + 1] = rnd() * 9;
    dp[i * 3 + 2] = (rnd() - .5) * 17;
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({
    color: 0xffd9a0, size: .035, transparent: true, opacity: .5,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  }));
  root.add(dust);

  return { root, daisTop, beamY, lanterns, dust, banners, T };
}
