import * as THREE from 'three';
import { mat, mesh, box, cylinder, sphere, torus, lathe, tube, extrudeShape, TAU, mulberry, clamp, lerp, smooth } from './util.js';
import { dragonRobeTexture, goldTrimTexture, makeBump } from './textures.js';

// A sculpted, non-geometric head built from a deformed sphere + layered features.
function sculptHead(skinMat) {
  const geo = new THREE.SphereGeometry(.50, 48, 36);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    let s = 1.0;
    // cranium broader at top, narrower chin
    s *= 1 + .10 * n.y;
    // cheekbones
    s *= 1 + .085 * Math.exp(-((n.y - .02) ** 2) / .06) * Math.abs(n.x) ** 1.4;
    // jaw taper
    s *= 1 - .16 * smooth(clamp((-n.y - .30) / .70, 0, 1));
    // slight brow ridge
    s *= 1 + .045 * Math.exp(-((n.y - .30) ** 2) / .018) * (1 - Math.abs(n.z));
    // flat-ish face plane (front = -z)
    if (n.z < -.35) s *= 1 - .055 * (-n.z - .35);
    // temples
    s *= 1 - .04 * Math.exp(-((n.y - .25) ** 2) / .10) * (1 - Math.abs(n.x));
    v.multiplyScalar(s);
    // nose bridge: push forward along -z in a narrow vertical band
    if (n.z < -.55 && Math.abs(n.x) < .16) {
      const ny = n.y;
      const prof = Math.exp(-((ny - .04) ** 2) / .035) * .085 + Math.exp(-((ny + .19) ** 2) / .012) * .075;
      v.z -= prof * (1 - Math.abs(n.x) / .16);
    }
    // philtrum / chin projection
    if (n.z < -.5 && Math.abs(n.x) < .22 && n.y < -.38) v.z -= .025;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const head = new THREE.Mesh(geo, skinMat);
  head.castShadow = true; head.receiveShadow = true;
  return head;
}

export function buildEmperor(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const bump = makeBump();
  const rnd = mulberry(618);

  // ---------- materials ----------
  const robeTex = dragonRobeTexture();
  const robeMat = mat('#ffffff', {
    map: robeTex, roughness: .58, metalness: .08, bumpMap: bump, bumpScale: .008,
    side: THREE.DoubleSide
  });
  const trimTex = goldTrimTexture();
  const trimMat = mat('#ffffff', { map: trimTex, roughness: .42, metalness: .35, side: THREE.DoubleSide });
  const gold = mat('#c9a24a', { roughness: .28, metalness: .9 });
  const darkGold = mat('#8a6a2c', { roughness: .4, metalness: .8 });
  const silkRed = mat('#6c141c', { roughness: .62, side: THREE.DoubleSide });
  const silkBlack = mat('#0c0c14', { roughness: .6, side: THREE.DoubleSide });
  const jade = mat('#7fa88c', { roughness: .18, metalness: .12 });
  const jadeDark = mat('#436452', { roughness: .25, metalness: .1 });
  const skin = mat('#c99a72', { roughness: .72, bumpMap: bump, bumpScale: .004 });
  const skinShade = mat('#b3855f', { roughness: .78 });
  const lip = mat('#8c4a42', { roughness: .6 });
  const hair = mat('#141016', { roughness: .82 });
  const white = mat('#f0ece0', { roughness: .5 });
  const iris = mat('#201811', { roughness: .25 });
  const pearl = mat('#e8dfc2', { roughness: .22, metalness: .1 });

  // ---------- hierarchy: body sway pivot ----------
  // body tilt anchor at hips (seated)
  const hips = new THREE.Group();
  root.add(hips);
  const torsoPivot = new THREE.Group(); torsoPivot.position.set(0, .92, 0); hips.add(torsoPivot);
  const upper = new THREE.Group(); upper.position.set(0, 0, 0); torsoPivot.add(upper);

  // ---------- seated lower robe / 下裳 ----------
  // kneeling-seat skirt: lathe-ish draped cone with folds
  const skirtPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    skirtPts.push(new THREE.Vector2(lerp(.30, .92, Math.pow(t, .7)), lerp(.92, .02, t)));
  }
  const skirtGeo = new THREE.LatheGeometry(skirtPts, 40);
  const skPos = skirtGeo.attributes.position;
  for (let i = 0; i < skPos.count; i++) {
    const x = skPos.getX(i), y = skPos.getY(i), z = skPos.getZ(i);
    const a = Math.atan2(z, x);
    const fold = 1 + .035 * Math.cos(a * 14) + .022 * Math.cos(a * 7 + 1);
    skPos.setX(i, x * fold); skPos.setZ(i, z * fold);
  }
  skirtGeo.computeVertexNormals();
  const skirt = mesh(skirtGeo, robeMat, hips, [0, 0, 0]);
  skirt.castShadow = true;
  // 蔽膝 / front apron panel with 十二章纹
  const apronShape = new THREE.Shape();
  apronShape.moveTo(-.34, .86); apronShape.lineTo(.34, .86);
  apronShape.lineTo(.40, .06); apronShape.quadraticCurveTo(0, -.04, -.40, .06);
  apronShape.closePath();
  const apron = extrudeShape(hips, apronShape, .025, silkRed, [0, 0, .62], [0, 0, 0], .006);
  // gold border on apron
  const apronBorder = tube(hips, [[-.35, .86, .65], [.35, .86, .65], [.41, .06, .60], [0, -.03, .60], [-.41, .06, .60], [-.35, .86, .65]], .022, gold, 40, 6);
  // 章纹 sun/moon/star medallions on apron
  const medallion = (x, y, c) => {
    const d = mesh(new THREE.CircleGeometry(.075, 20), c, hips, [x, y, .655]);
    d.castShadow = false;
    torus(hips, .078, .012, gold, [x, y, .658], [0, 0, 0], 20);
  };
  medallion(0, .70, gold); medallion(-.18, .48, pearl); medallion(.18, .48, jade);
  medallion(-.15, .26, gold); medallion(.15, .26, gold);
  // 玉珠 rows on apron
  for (let i = 0; i < 6; i++) {
    sphere(hips, .022, pearl, [-.26 + i * .104, .10, .66], 8);
  }

  // ---------- torso / 衮服上身 ----------
  const chestGeo = new THREE.CylinderGeometry(.36, .32, .78, 32, 6);
  const cPos = chestGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const x = cPos.getX(i), y = cPos.getY(i), z = cPos.getZ(i);
    const a = Math.atan2(z, x);
    // broader shoulders, slight barrel chest
    const f = 1 + .05 * Math.cos(a * 2) + .02 * Math.cos(a * 9) * (1 - Math.abs(y));
    cPos.setX(i, x * f); cPos.setZ(i, z * (1 + .06 * (1 - Math.abs(y) / .39)));
  }
  chestGeo.computeVertexNormals();
  mesh(chestGeo, robeMat, upper, [0, .30, 0]);
  // 领 / cross-collar (交领右衽)
  const collarBand = tube(upper, [[-.36, .66, .16], [-.18, .52, .32], [0, .40, .36], [.18, .52, .32], [.36, .66, .16]], .055, trimMat, 40, 8);
  tube(upper, [[-.36, .66, .16], [-.22, .36, .34], [-.10, .06, .36]], .045, trimMat, 30, 8);
  // inner white collar
  sphere(upper, .30, white, [0, .60, .02], 20, [1, .45, .85]);
  // 腰带 / 玉带
  torus(upper, .34, .055, darkGold, [0, -.06, 0], [Math.PI / 2, 0, 0], 32);
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * TAU;
    const p = box(upper, .085, .10, .035, jade, [Math.cos(a) * .35, -.06, Math.sin(a) * .35]);
    p.rotation.y = -a;
  }
  // 大带 hanging sash
  const sashPts = [[.10, -.08, .34], [.16, -.30, .36], [.12, -.56, .35], [.16, -.84, .33]];
  const sash = tube(upper, sashPts, .055, silkRed, 30, 8);
  sphere(upper, .055, gold, [.16, -.86, .33], 10);
  for (let i = 0; i < 5; i++) sphere(upper, .017, pearl, [.13 + (i % 2) * .045, -.20 - i * .13, .40], 8);

  // 玉佩 pendant strings (grouped jade gourds + 璜)
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * .34, -.06, .16); upper.add(g);
    tube(g, [[0, 0, 0], [s * .03, -.22, .02], [s * .02, -.44, .03]], .012, gold, 16, 5);
    const huang = mesh(new THREE.TorusGeometry(.09, .022, 6, 20, Math.PI), jade, g, [s * .02, -.48, .03], [0, 0, Math.PI]);
    for (let k = 0; k < 3; k++) sphere(g, .028, pearl, [s * (.02 + (k - 1) * .06), -.62 - k * .06, .03], 8);
  }

  // ---------- shoulders / 肩部云肩 ----------
  const capePts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    capePts.push(new THREE.Vector2(lerp(.30, .58, t), lerp(.60, .08, t)));
  }
  const capeGeo = new THREE.LatheGeometry(capePts, 32, 0, Math.PI * 1.15);
  const cape = mesh(capeGeo, silkBlack, upper, [0, 0, 0]);
  cape.rotation.y = -.15;
  // gold cloud embroideries on cape
  for (let i = 0; i < 9; i++) {
    const a = .3 + i / 9 * Math.PI * .9;
    const t = mesh(new THREE.TorusGeometry(.055, .012, 5, 12, Math.PI * 1.5), gold, upper,
      [Math.cos(a) * .50, .28 - (i % 3) * .12, Math.sin(a) * .50], [0, -a, i * .4]);
  }
  // 肩兽 gold shoulder ornaments
  for (const s of [-1, 1]) {
    sphere(upper, .13, gold, [s * .40, .56, .02], 16, [1, .7, 1]);
    torus(upper, .115, .025, darkGold, [s * .40, .56, .02], [Math.PI / 2, 0, 0], 20);
    sphere(upper, .045, jade, [s * .43, .60, .11], 10);
  }

  // ---------- arms & sleeves (wide 广袖) ----------
  const arms = [];
  const makeSleeve = (s) => {
    const g = new THREE.Group(); g.position.set(s * .38, .54, 0); upper.add(g);
    g.rotation.z = s * .22;
    // upper arm under robe
    cylinder(g, .105, .11, .52, robeMat, [s * .10, -.22, 0], 14, [0, 0, s * .08]);
    // huge draped sleeve: lathe cone with flare + folds
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      pts.push(new THREE.Vector2(lerp(.13, .34, Math.pow(t, .8)), lerp(.10, -.72, t)));
    }
    const sg = new THREE.LatheGeometry(pts, 28);
    const sp = sg.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i);
      const a = Math.atan2(z, x);
      const f = 1 + .045 * Math.cos(a * 9);
      sp.setX(i, x * f); sp.setZ(i, z * f);
    }
    sg.computeVertexNormals();
    mesh(sg, robeMat, g, [s * .18, 0, 0]);
    // 袖口 gold trim
    torus(g, .335, .04, trimMat, [s * .18, -.70, 0], [Math.PI / 2, 0, 0], 28);
    torus(g, .30, .016, gold, [s * .18, -.66, 0], [Math.PI / 2, 0, 0], 28);
    // sleeve cloud roundels
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * TAU;
      mesh(new THREE.TorusGeometry(.07, .012, 5, 14), gold, g,
        [s * .18 + Math.cos(a) * .26, -.42, Math.sin(a) * .26], [Math.PI / 2, 0, 0]);
    }
    // hand emerging from sleeve
    const hand = new THREE.Group(); hand.position.set(s * .18, -.76, .06); g.add(hand);
    const palm = sphere(hand, .095, skin, [0, 0, 0], 16, [1, 1.2, .62]);
    for (let k = 0; k < 4; k++) {
      const fg = cylinder(hand, .021, .025, .16, skin, [(k - 1.5) * .042, -.13, .02], 8, [.35, 0, (k - 1.5) * .06]);
      sphere(hand, .022, skin, [(k - 1.5) * .045, -.20, .05], 8);
    }
    cylinder(hand, .024, .028, .13, skin, [s * .085, -.05, 0], 8, [0, 0, s * 1.2]);
    arms.push({ g, hand, side: s });
    return g;
  };
  makeSleeve(-1); makeSleeve(1);

  // ---------- NECK + HEAD ----------
  const neck = new THREE.Group(); neck.position.set(0, .70, 0); upper.add(neck);
  cylinder(neck, .11, .13, .22, skin, [0, .06, 0], 16);
  const headPivot = new THREE.Group(); headPivot.position.set(0, .20, 0); neck.add(headPivot);
  const head = sculptHead(skin);
  head.scale.set(1, 1.06, .95);
  head.position.set(0, .28, -.015);
  headPivot.add(head);

  // ears
  for (const s of [-1, 1]) {
    const ear = sphere(headPivot, .095, skinShade, [s * .47, .27, -.01], 16, [.42, 1, .62]);
    torus(headPivot, .055, .018, skinShade, [s * .49, .27, .02], [0, 0, 0], 14, Math.PI * 1.3);
    // 玉珰 earring
    sphere(headPivot, .028, jade, [s * .49, .19, .03], 10);
  }

  // brows — curved tapered strokes
  const browMat = hair;
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push([s * (.09 + t * .27), .40 + Math.sin(t * Math.PI) * .045 - t * .035, -.435 + Math.abs(t - .5) * .07]);
    }
    tube(headPivot, pts, .028 - .008, browMat, 24, 6);
    // thicker inner brow
    tube(headPivot, pts.slice(0, 5), .034, browMat, 12, 6);
  }
  // eyes: sclera + iris + lid + lash
  const eyes = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * .205, .285, -.425); headPivot.add(g);
    // almond-shaped sclera from flattened sphere
    const scl = sphere(g, .115, white, [0, 0, 0], 20, [1.15, .48, .32]);
    scl.castShadow = false;
    const ir = sphere(g, .058, iris, [0, 0, -.032], 16, [1, 1, .45]);
    const pupil = sphere(g, .028, mat('#080608', { roughness: .1 }), [0, 0, -.058], 12, [1, 1, .5]);
    sphere(g, .014, mat('#ffffff', { roughness: .1 }), [-.018, .020, -.070], 8);
    // upper lid (arc of tube)
    const lidPts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      lidPts.push([-.13 + t * .26, .045 + Math.sin(t * Math.PI) * .055, -.038]);
    }
    tube(g, lidPts, .017, skinShade, 20, 6);
    tube(g, lidPts.map(p => [p[0], p[1] - .095, p[2]]), .012, skinShade, 20, 5);
    // lash line
    tube(g, lidPts.map(p => [p[0], p[1] + .008, p[2] - .012]), .007, hair, 20, 5);
    // eyebag / 卧蚕
    tube(g, [[-.10, -.055, -.02], [0, -.075, -.03], [.10, -.055, -.02]], .010, skinShade, 12, 5);
    eyes.push(g);
  }
  // nose: sculpted bridge + wings + nostrils
  const nosePts = [[0, .30, -.48], [0, .18, -.53], [0, .06, -.57], [0, -.01, -.60]];
  tube(headPivot, nosePts, .045, skin, 20, 8);
  sphere(headPivot, .085, skin, [0, -.015, -.555], 16, [1.5, .62, .75]);
  for (const s of [-1, 1]) sphere(headPivot, .045, skinShade, [s * .075, -.035, -.545], 12, [1, .7, 1]);
  for (const s of [-1, 1]) sphere(headPivot, .012, mat('#5a3b2c', { roughness: .9 }), [s * .052, -.055, -.595], 8);
  // 八字须 / moustache (Qin emperor portrait style)
  for (const s of [-1, 1]) {
    const mp = [[s * .015, -.10, -.555], [s * .085, -.115, -.535], [s * .16, -.155, -.50], [s * .205, -.225, -.47]];
    tube(headPivot, mp, .022, hair, 20, 6);
    tube(headPivot, mp.map(p => [p[0] * 1.05, p[1] - .018, p[2] - .005]), .012, hair, 20, 5);
  }
  // mouth
  tube(headPivot, [[-.09, -.155, -.545], [0, -.165, -.565], [.09, -.155, -.545]], .017, lip, 16, 6);
  tube(headPivot, [[-.075, -.175, -.540], [0, -.185, -.552], [.075, -.175, -.540]], .011, lip, 16, 5);
  // 山羊胡 goatee + long 帝王须
  const beard = new THREE.Group(); beard.position.set(0, -.20, -.50); headPivot.add(beard);
  tube(beard, [[-.10, .01, 0], [-.055, -.10, -.025], [-.02, -.22, -.02], [0, -.34, .02]], .030, hair, 24, 7);
  tube(beard, [[.10, .01, 0], [.055, -.10, -.025], [.02, -.22, -.02], [0, -.34, .02]], .030, hair, 24, 7);
  tube(beard, [[0, -.02, -.01], [.01, -.16, -.03], [0, -.36, .0], [.01, -.52, .04]], .038, hair, 30, 8);
  for (let i = 0; i < 7; i++) {
    const s = i % 2 ? 1 : -1;
    tube(beard, [[s * .01, -.18 - i * .04, -.01], [s * .06, -.28 - i * .05, .01], [s * .035, -.42 - i * .04, .03]], .012, hair, 12, 5);
  }
  // sideburns / 鬓
  for (const s of [-1, 1]) {
    tube(headPivot, [[s * .44, .38, -.12], [s * .46, .20, -.15], [s * .43, .02, -.18], [s * .40, -.12, -.20]], .035, hair, 20, 6);
    for (let k = 0; k < 6; k++) {
      tube(headPivot, [[s * .44, .30 - k * .07, -.13], [s * .43, .24 - k * .075, -.17]], .009, hair, 8, 4);
    }
  }

  // ---------- 冕冠 (mianguan) with 旒 bead curtains ----------
  const crown = new THREE.Group(); crown.position.set(0, .55, .02); headPivot.add(crown);
  // 冠筒 / cylindrical cap
  const capGeo = new THREE.CylinderGeometry(.33, .36, .28, 32, 4);
  mesh(capGeo, silkBlack, crown, [0, .12, 0]);
  torus(crown, .355, .028, gold, [0, -.04, 0], [Math.PI / 2, 0, 0], 32);
  torus(crown, .335, .022, gold, [0, .24, 0], [Math.PI / 2, 0, 0], 32);
  // 冕板 (flat top board, slightly sloping front)
  const board = box(crown, .86, .045, .60, silkBlack, [0, .28, -.05], [-.07, 0, 0]);
  box(crown, .88, .018, .62, gold, [0, .305, -.05], [-.07, 0, 0]);
  box(crown, .88, .018, .62, gold, [0, .255, -.05], [-.07, 0, 0]);
  // 天河带 band across board
  box(crown, .90, .035, .075, gold, [0, .325, .08]);
  // 金饰 dragon motifs on board
  for (const s of [-1, 1]) {
    mesh(new THREE.TorusGeometry(.09, .018, 6, 18, Math.PI * 1.6), gold, crown, [s * .27, .34, -.05], [Math.PI / 2, 0, s]);
  }
  sphere(crown, .045, jade, [0, .35, -.05], 14);
  // 簪 / hairpin through cap
  cylinder(crown, .018, .018, 1.00, gold, [0, .12, 0], 10, [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) { sphere(crown, .05, jade, [0, .12, s * .50], 12); }
  // 纮 / chin strap
  tube(crown, [[-.35, .08, .05], [-.37, -.20, .06], [-.28, -.46, .10]], .018, gold, 16, 6);
  tube(crown, [[.35, .08, .05], [.37, -.20, .06], [.28, -.46, .10]], .018, gold, 16, 6);

  // 旒: 12 strings of jade beads front + back (front shorter for visibility)
  const tassels = [];
  const beadColors = [0xe8dfc2, 0xa9c4a8, 0xd8c88a, 0x9fb8c4, 0xe8dfc2];
  for (const front of [true, false]) {
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * .071;
      const z = front ? -.30 : .28;
      const g = new THREE.Group(); g.position.set(x, .24, z); crown.add(g);
      string: {
        const count = front ? 7 : 6;
        for (let k = 0; k < count; k++) {
          const y = -.30 - k * .058;
          const c = beadColors[(i + k) % beadColors.length];
          sphere(g, .021, mat(c, { roughness: .2, metalness: .08 }), [0, y, 0], 10, [1, .85, 1]);
          if (k < count - 1) cylinder(g, .003, .003, .034, gold, [0, y - .029, 0], 5);
        }
      }
      g.userData.phase = i * .31 + (front ? 0 : 1.7);
      tassels.push(g);
    }
  }
  // 充耳 / ear pendants
  for (const s of [-1, 1]) {
    tube(crown, [[s * .36, .05, 0], [s * .44, -.14, .02]], .012, gold, 10, 5);
    sphere(crown, .055, jade, [s * .44, -.17, .02], 12);
    sphere(crown, .03, pearl, [s * .44, -.23, .02], 10);
  }

  // ---------- 太阿剑 / sword at waist ----------
  const sword = new THREE.Group(); sword.position.set(-.42, -.02, .16); upper.add(sword);
  sword.rotation.z = -.32;
  const scabbard = cylinder(sword, .055, .048, 1.05, silkBlack, [0, -.48, 0], 12);
  cylinder(sword, .062, .062, .09, gold, [0, 0, 0], 12);
  cylinder(sword, .060, .060, .08, gold, [0, -.95, 0], 12);
  for (let i = 0; i < 8; i++) {
    torus(sword, .055, .008, gold, [0, -.12 - i * .11, 0], [Math.PI / 2, 0, 0], 12);
  }
  // hilt
  cylinder(sword, .038, .038, .26, darkGold, [0, .16, 0], 10);
  box(sword, .26, .05, .09, gold, [0, .29, 0]);
  sphere(sword, .055, jade, [0, .34, 0], 12);
  // 剑穗 tassel
  for (let k = 0; k < 5; k++) {
    tube(sword, [[.02, .28, .03], [.06 + k * .008, .14, .04], [.05 + k * .012, .02, .05]], .010, mat('#a01f28', { roughness: .8 }), 12, 4);
  }

  // ---------- animation state ----------
  const state = { root, hips, torsoPivot, upper, headPivot, crown, tassels, arms, beard, eyes, sword, t: 0 };

  state.update = (dt, time, rideAngle, rideLag) => {
    state.t += dt;
    const t = time;
    // Emperor follows the rocking with a delayed, damped, non-linear response.
    const ph = t * 1.42 - .62;
    const follow = Math.sin(ph) * .62 + Math.sin(ph * 2 + .7) * .12;
    const tilt = -rideAngle * .40 + follow * .035;
    torsoPivot.rotation.z = tilt;                 // 前仰后合
    torsoPivot.rotation.x = Math.sin(ph * .8) * .018;
    hips.rotation.z = -rideAngle * .16;
    upper.position.y = Math.sin(ph * 2 - .3) * .012;
    // head counter-rotates (tries to stay upright) with its own lag + slight nod
    headPivot.rotation.z = -tilt * .55 + Math.sin(ph - .5) * .030;
    headPivot.rotation.y = Math.sin(t * .43) * .045 + Math.sin(t * .17) * .02;
    headPivot.rotation.x = Math.sin(ph - .8) * .022;
    // 旒 bead curtains swing with inertia (each string distinct phase)
    tassels.forEach((g, i) => {
      g.rotation.x = Math.sin(t * 3.1 + g.userData.phase) * .055 - tilt * .85 + Math.sin(t * 1.42 - .5 + i * .08) * .09;
      g.rotation.z = Math.cos(t * 2.6 + g.userData.phase) * .035;
    });
    // sleeves bounce
    arms.forEach((a, i) => {
      a.g.rotation.z = a.side * (.22 + Math.sin(ph - .4 + i) * .07) - tilt * .3;
      a.g.rotation.x = Math.sin(ph * 1.3 + i * 2) * .05;
      a.hand.rotation.z = Math.sin(ph * 2 + i) * .08;
    });
    // beard sway
    beard.rotation.x = Math.sin(t * 2.4 - 1.1) * .045 - tilt * .5;
    beard.rotation.z = Math.sin(t * 1.9) * .03;
    // sword sway
    sword.rotation.z = -.32 + Math.sin(t * 2.1 - .4) * .05 - tilt * .4;
    // subtle blink
    const blink = Math.pow(Math.max(0, Math.sin(t * .47 + 2.2)), 40);
    eyes.forEach(e => { e.scale.y = 1 - blink * .82; });
  };

  return state;
}
