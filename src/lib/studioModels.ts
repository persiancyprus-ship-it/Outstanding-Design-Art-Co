import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { StudioModelId } from "../data/studioCatalog";
import type { StudioMaterialBundle } from "./studioMaterials";

function makeRoundedBox(
  w: number,
  h: number,
  d: number,
  radius = 0.008,
  segments = 2
): THREE.BufferGeometry {
  return new RoundedBoxGeometry(w, h, d, segments, radius);
}

function addMesh(
  parent: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  castShadow = true,
  receiveShadow = true
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);
  return mesh;
}

/** 1. Luxury Closet / Wardrobe Unit (3.20m W x 2.60m H x 0.62m D, grounded at y=0) */
function buildClosetModel(mats: StudioMaterialBundle): THREE.Group {
  const group = new THREE.Group();
  group.name = "closet-model";

  const totalW = 3.2;
  const plinthH = 0.09;
  const totalH = 2.6;
  const carcassH = totalH - plinthH;
  const depth = 0.6;
  const doorT = 0.024;
  const gap = 0.006;

  // Recessed toe-kick plinth
  addMesh(
    group,
    new THREE.BoxGeometry(totalW - 0.04, plinthH, depth - 0.07),
    mats.plinth,
    0,
    plinthH / 2,
    -0.02
  );

  // Outer frame sides, top crown, and floor deck (accent finish)
  const panelT = 0.032;
  addMesh(
    group,
    makeRoundedBox(panelT, carcassH, depth, 0.004),
    mats.accent,
    -totalW / 2 + panelT / 2,
    plinthH + carcassH / 2,
    0
  );
  addMesh(
    group,
    makeRoundedBox(panelT, carcassH, depth, 0.004),
    mats.accent,
    totalW / 2 - panelT / 2,
    plinthH + carcassH / 2,
    0
  );
  // Top panel & slight crown valance
  addMesh(
    group,
    makeRoundedBox(totalW, panelT, depth + 0.015, 0.004),
    mats.accent,
    0,
    totalH - panelT / 2,
    0.006
  );
  // Bottom deck
  addMesh(
    group,
    new THREE.BoxGeometry(totalW - panelT * 2, 0.026, depth - 0.01),
    mats.accent,
    0,
    plinthH + 0.013,
    0
  );
  // Back panel (accent finish inside niche)
  addMesh(
    group,
    new THREE.BoxGeometry(totalW - panelT * 2, carcassH - panelT, 0.025),
    mats.accent,
    0,
    plinthH + carcassH / 2 - panelT / 2,
    -depth / 2 + 0.014
  );

  // Bay widths: Left double doors (1.06m), Center niche + drawers (1.02m), Right double doors (1.06m)
  const innerW = totalW - panelT * 2;
  const sideBayW = (innerW - 1.02) / 2;
  const centerW = 1.02;
  const dividerGeo = new THREE.BoxGeometry(0.024, carcassH - panelT, depth - 0.02);

  addMesh(group, dividerGeo, mats.accent, -centerW / 2 - 0.012, plinthH + carcassH / 2, 0);
  addMesh(group, dividerGeo, mats.accent, centerW / 2 + 0.012, plinthH + carcassH / 2, 0);

  // Interior subtle closed boxes behind left & right doors so nothing leaks through shadow gaps
  const sideInteriorGeo = new THREE.BoxGeometry(sideBayW - 0.01, carcassH - 0.06, depth - 0.05);
  addMesh(
    group,
    sideInteriorGeo,
    mats.plinth,
    -centerW / 2 - sideBayW / 2 - 0.012,
    plinthH + carcassH / 2,
    -0.015,
    false,
    true
  );
  addMesh(
    group,
    sideInteriorGeo,
    mats.plinth,
    centerW / 2 + sideBayW / 2 + 0.012,
    plinthH + carcassH / 2,
    -0.015,
    false,
    true
  );

  // 4 Tall Beveled Wardrobe Doors (left pair & right pair)
  const doorH = carcassH - panelT - 0.036;
  const doorY = plinthH + 0.026 + doorH / 2;
  const doorW = sideBayW / 2 - gap * 1.5;
  const doorGeo = makeRoundedBox(doorW, doorH, doorT, 0.005);
  const doorPositionsX = [
    -centerW / 2 - 0.024 - doorW * 1.5 - gap,
    -centerW / 2 - 0.024 - doorW * 0.5,
    centerW / 2 + 0.024 + doorW * 0.5,
    centerW / 2 + 0.024 + doorW * 1.5 + gap,
  ];

  // Tall vertical metallic handles
  const handleGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.88, 16);
  const standoffGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.026, 12);
  standoffGeo.rotateX(Math.PI / 2);

  doorPositionsX.forEach((dx, idx) => {
    addMesh(group, doorGeo, mats.door, dx, doorY, depth / 2 + doorT / 2);

    // Pair handles toward center seam of each double door
    const handleSide = idx % 2 === 0 ? 1 : -1;
    const hx = dx + handleSide * (doorW / 2 - 0.048);
    const hy = doorY - 0.08;
    const hz = depth / 2 + doorT + 0.024;
    addMesh(group, handleGeo, mats.hardware, hx, hy, hz);
    addMesh(group, standoffGeo, mats.hardware, hx, hy + 0.36, depth / 2 + doorT + 0.012);
    addMesh(group, standoffGeo, mats.hardware, hx, hy - 0.36, depth / 2 + doorT + 0.012);
  });

  // Center bay lower section: 3 soft-close drawers (total height ~0.72m)
  const drawerZoneH = 0.72;
  const drawerCount = 3;
  const drawerH = (drawerZoneH - gap * (drawerCount + 1)) / drawerCount;
  const drawerW = centerW - 0.016;
  const drawerGeo = makeRoundedBox(drawerW, drawerH, doorT, 0.004);
  const barHandleGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.34, 14);
  barHandleGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < drawerCount; i++) {
    const dy = plinthH + 0.026 + gap + drawerH / 2 + i * (drawerH + gap);
    addMesh(group, drawerGeo, mats.door, 0, dy, depth / 2 + doorT / 2);
    addMesh(group, barHandleGeo, mats.hardware, 0, dy, depth / 2 + doorT + 0.022);
    addMesh(group, standoffGeo, mats.hardware, -0.14, dy, depth / 2 + doorT + 0.011);
    addMesh(group, standoffGeo, mats.hardware, 0.14, dy, depth / 2 + doorT + 0.011);
  }

  // Horizontal divider shelf above drawers
  const nicheStartY = plinthH + 0.026 + drawerZoneH;
  const nicheTopY = totalH - panelT;
  addMesh(
    group,
    makeRoundedBox(centerW, 0.026, depth - 0.01, 0.003),
    mats.accent,
    0,
    nicheStartY + 0.013,
    0
  );

  // Illuminated open boutique shelving niche (3 upper shelves + hanging rail bay)
  const shelfYs = [nicheStartY + 0.42, nicheStartY + 0.84, nicheStartY + 1.26];
  shelfYs.forEach((sy) => {
    addMesh(
      group,
      makeRoundedBox(centerW - 0.006, 0.024, depth - 0.06, 0.003),
      mats.accent,
      0,
      sy,
      -0.015
    );
    // Recessed warm LED light strip under each shelf
    addMesh(
      group,
      new THREE.BoxGeometry(centerW - 0.08, 0.008, 0.016),
      mats.ledWarm,
      0,
      sy - 0.014,
      depth / 2 - 0.085,
      false,
      false
    );
  });

  // Top niche LED bar
  addMesh(
    group,
    new THREE.BoxGeometry(centerW - 0.08, 0.009, 0.018),
    mats.ledWarm,
    0,
    nicheTopY - 0.01,
    depth / 2 - 0.085,
    false,
    false
  );

  // Subtle side vertical recessed LED light lines inside center niche
  const vertLedGeo = new THREE.BoxGeometry(0.008, nicheTopY - nicheStartY - 0.06, 0.014);
  addMesh(group, vertLedGeo, mats.ledWarm, -centerW / 2 + 0.014, (nicheStartY + nicheTopY) / 2, depth / 2 - 0.075, false, false);
  addMesh(group, vertLedGeo, mats.ledWarm, centerW / 2 - 0.014, (nicheStartY + nicheTopY) / 2, depth / 2 - 0.075, false, false);

  // Boutique styling props: brass hanging rail + folded linen stacks + storage boxes
  const railY = shelfYs[0] - 0.075;
  const railGeo = new THREE.CylinderGeometry(0.011, 0.011, centerW - 0.02, 16);
  railGeo.rotateZ(Math.PI / 2);
  addMesh(group, railGeo, mats.hardware, 0, railY, 0.02);

  // Minimalist folded wardrobe boxes / linen stacks on open shelves
  addMesh(group, makeRoundedBox(0.32, 0.14, 0.34, 0.012), mats.linenLight, -0.24, shelfYs[0] + 0.082, 0.02);
  addMesh(group, makeRoundedBox(0.28, 0.08, 0.3, 0.01), mats.linenDark, -0.24, shelfYs[0] + 0.19, 0.02);
  addMesh(group, makeRoundedBox(0.3, 0.18, 0.32, 0.008), mats.linenDark, 0.25, shelfYs[1] + 0.102, 0.0);
  addMesh(group, makeRoundedBox(0.26, 0.09, 0.28, 0.01), mats.linenLight, -0.22, shelfYs[1] + 0.057, 0.02);

  // Sculptural ceramic vessel on top shelf
  const vasePts = [
    new THREE.Vector2(0.04, 0),
    new THREE.Vector2(0.075, 0.08),
    new THREE.Vector2(0.082, 0.16),
    new THREE.Vector2(0.048, 0.24),
    new THREE.Vector2(0.032, 0.28),
  ];
  addMesh(group, new THREE.LatheGeometry(vasePts, 24), mats.ceramic, 0.18, shelfYs[2] + 0.012, 0.04);
  addMesh(group, makeRoundedBox(0.34, 0.16, 0.3, 0.008), mats.linenLight, -0.2, shelfYs[2] + 0.092, 0.0);

  // Optional subtle metallic trim frame around center niche
  const trimTop = new THREE.BoxGeometry(centerW + 0.012, 0.012, 0.018);
  addMesh(group, trimTop, mats.hardware, 0, nicheTopY - 0.002, depth / 2 + 0.002);

  // Subtle smoked glass side showcase strip on upper center niche for luxury touch
  const glassStrip = new THREE.BoxGeometry(0.012, shelfYs[2] - nicheStartY, depth - 0.12);
  addMesh(group, glassStrip, mats.smokedGlass, 0, (nicheStartY + shelfYs[2]) / 2 + 0.02, -0.02, false, false);

  return group;
}

/** 2. Modern Kitchen Cabinets (3.60m W x 2.48m H x 0.65m D, grounded at y=0) */
function buildKitchenModel(mats: StudioMaterialBundle): THREE.Group {
  const group = new THREE.Group();
  group.name = "kitchen-model";

  const totalW = 3.6;
  const towerW = 0.68;
  const workW = totalW - towerW; // 2.92m work run on the left
  const workX = -towerW / 2; // centered at -0.34
  const towerX = workW / 2; // centered at +1.46
  const baseH = 0.88;
  const plinthH = 0.1;
  const baseDepth = 0.62;
  const counterT = 0.042;
  const backsplashH = 0.64;
  const upperH = 0.86;
  const upperDepth = 0.36;
  const towerH = baseH + counterT + backsplashH + upperH; // 2.422m
  const doorT = 0.024;
  const gap = 0.006;

  // Toe-kick plinth under entire run
  addMesh(
    group,
    new THREE.BoxGeometry(totalW - 0.02, plinthH, baseDepth - 0.08),
    mats.plinth,
    0,
    plinthH / 2,
    -0.03
  );

  // Base cabinet carcass
  addMesh(
    group,
    new THREE.BoxGeometry(workW, baseH - plinthH, baseDepth - 0.02),
    mats.accent,
    workX,
    plinthH + (baseH - plinthH) / 2,
    -0.01
  );

  // 4 base front doors / drawer stack (left 3 doors + right 3-drawer unit)
  const modCount = 4;
  const modW = (workW - gap * (modCount + 1)) / modCount;
  const baseDoorH = baseH - plinthH - 0.02;
  const baseDoorY = plinthH + 0.01 + baseDoorH / 2;
  const barGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.24, 14);
  barGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < modCount; i++) {
    const mx = workX - workW / 2 + gap + modW / 2 + i * (modW + gap);
    if (i === 1) {
      // 3-drawer stack
      const drH = (baseDoorH - gap * 2) / 3;
      for (let d = 0; d < 3; d++) {
        const dy = plinthH + 0.01 + drH / 2 + d * (drH + gap);
        addMesh(
          group,
          makeRoundedBox(modW, drH, doorT, 0.004),
          mats.door,
          mx,
          dy,
          baseDepth / 2 + doorT / 2
        );
        addMesh(group, barGeo, mats.hardware, mx, dy + drH * 0.25, baseDepth / 2 + doorT + 0.018);
      }
    } else {
      addMesh(
        group,
        makeRoundedBox(modW, baseDoorH, doorT, 0.004),
        mats.door,
        mx,
        baseDoorY,
        baseDepth / 2 + doorT / 2
      );
      addMesh(
        group,
        barGeo,
        mats.hardware,
        mx,
        plinthH + baseDoorH - 0.06,
        baseDepth / 2 + doorT + 0.018
      );
    }
  }

  // Beveled stone countertop slab (slight front overhang)
  const counterY = baseH + counterT / 2;
  addMesh(
    group,
    makeRoundedBox(workW + 0.015, counterT, baseDepth + 0.04, 0.006),
    mats.countertop,
    workX,
    counterY,
    0.018
  );

  // Full-height stone backsplash panel
  const backY = baseH + counterT + backsplashH / 2;
  addMesh(
    group,
    new THREE.BoxGeometry(workW, backsplashH + 0.02, 0.026),
    mats.countertop,
    workX,
    backY,
    -baseDepth / 2 + 0.013
  );

  // Undermount stainless/dark sink recess + curved gooseneck faucet
  const sinkX = workX + 0.36;
  addMesh(
    group,
    new THREE.BoxGeometry(0.62, 0.012, 0.4),
    mats.plinth,
    sinkX,
    baseH + counterT + 0.001,
    0.01,
    false,
    true
  );
  addMesh(
    group,
    new THREE.BoxGeometry(0.65, 0.006, 0.43),
    mats.hardware,
    sinkX,
    baseH + counterT + 0.003,
    0.01,
    false,
    true
  );

  const faucetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(sinkX, baseH + counterT, -0.21),
    new THREE.Vector3(sinkX, baseH + counterT + 0.25, -0.21),
    new THREE.Vector3(sinkX, baseH + counterT + 0.34, -0.14),
    new THREE.Vector3(sinkX, baseH + counterT + 0.34, -0.04),
    new THREE.Vector3(sinkX, baseH + counterT + 0.25, -0.01),
  ]);
  addMesh(
    group,
    new THREE.TubeGeometry(faucetCurve, 28, 0.013, 12, false),
    mats.hardware,
    0,
    0,
    0
  );
  // Faucet side lever
  const leverGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.09, 10);
  leverGeo.rotateZ(Math.PI / 2);
  addMesh(group, leverGeo, mats.hardware, sinkX + 0.055, baseH + counterT + 0.08, -0.21);

  // Upper wall cabinets + warm recessed LED strip underneath
  const upperY = baseH + counterT + backsplashH + upperH / 2;
  const upperZ = -baseDepth / 2 + upperDepth / 2;
  addMesh(
    group,
    new THREE.BoxGeometry(workW, upperH, upperDepth - 0.015),
    mats.accent,
    workX,
    upperY,
    upperZ
  );

  // Recessed warm under-cabinet LED bar illuminating backsplash
  addMesh(
    group,
    new THREE.BoxGeometry(workW - 0.08, 0.012, 0.024),
    mats.ledWarm,
    workX,
    baseH + counterT + backsplashH + 0.006,
    upperZ + upperDepth / 2 - 0.06,
    false,
    false
  );

  // Upper cabinet doors
  const upperDoorGeo = makeRoundedBox(modW, upperH - 0.016, doorT, 0.004);
  for (let i = 0; i < modCount; i++) {
    const mx = workX - workW / 2 + gap + modW / 2 + i * (modW + gap);
    addMesh(group, upperDoorGeo, mats.door, mx, upperY, upperZ + upperDepth / 2 + doorT / 2);
    // Subtle handleless lower champagne trim lip
    addMesh(
      group,
      new THREE.BoxGeometry(modW - 0.02, 0.012, 0.014),
      mats.hardware,
      mx,
      baseH + counterT + backsplashH + 0.018,
      upperZ + upperDepth / 2 + doorT + 0.002
    );
  }

  // Subtle decorative ceramic vases & wooden cutting board on countertop
  addMesh(
    group,
    makeRoundedBox(0.32, 0.024, 0.24, 0.006),
    mats.accent,
    workX - 0.85,
    baseH + counterT + 0.012,
    0.04
  );
  const bottlePts = [
    new THREE.Vector2(0.035, 0),
    new THREE.Vector2(0.055, 0.08),
    new THREE.Vector2(0.048, 0.16),
    new THREE.Vector2(0.022, 0.22),
  ];
  addMesh(
    group,
    new THREE.LatheGeometry(bottlePts, 20),
    mats.ceramic,
    workX - 0.92,
    baseH + counterT + 0.024,
    -0.05
  );

  // Tall integrated pantry / built-in oven tower on the right
  addMesh(
    group,
    makeRoundedBox(towerW, towerH - plinthH, baseDepth, 0.005),
    mats.accent,
    towerX,
    plinthH + (towerH - plinthH) / 2,
    0
  );
  // Lower tower door
  const towerLowerH = baseH - plinthH - 0.015;
  addMesh(
    group,
    makeRoundedBox(towerW - 0.02, towerLowerH, doorT, 0.004),
    mats.door,
    towerX,
    plinthH + towerLowerH / 2 + 0.008,
    baseDepth / 2 + doorT / 2
  );
  // Built-in dark glass oven cavity
  const ovenH = 0.6;
  const ovenY = baseH + ovenH / 2 + 0.02;
  addMesh(
    group,
    makeRoundedBox(towerW - 0.06, ovenH, 0.03, 0.005),
    mats.screenGlass,
    towerX,
    ovenY,
    baseDepth / 2 + 0.014
  );
  // Oven horizontal brushed handle
  const ovenHandle = new THREE.CylinderGeometry(0.008, 0.008, towerW - 0.16, 14);
  ovenHandle.rotateZ(Math.PI / 2);
  addMesh(
    group,
    ovenHandle,
    mats.hardware,
    towerX,
    ovenY + ovenH * 0.34,
    baseDepth / 2 + 0.05
  );
  // Upper tower door above oven
  const towerTopH = towerH - (ovenY + ovenH / 2) - 0.02;
  addMesh(
    group,
    makeRoundedBox(towerW - 0.02, towerTopH, doorT, 0.004),
    mats.door,
    towerX,
    ovenY + ovenH / 2 + towerTopH / 2 + 0.012,
    baseDepth / 2 + doorT / 2
  );

  // Subtle metallic tower vertical handle on lower door
  addMesh(
    group,
    barGeo,
    mats.hardware,
    towerX,
    baseH - 0.08,
    baseDepth / 2 + doorT + 0.018
  );

  return group;
}

/** 3. TV Wall & Floating Console Unit (3.40m W x 2.45m H x 0.46m D, grounded at y=0) */
function buildTvWallModel(mats: StudioMaterialBundle): THREE.Group {
  const group = new THREE.Group();
  group.name = "tv-wall-model";

  const totalW = 3.4;
  const wallH = 2.45;
  const panelT = 0.04;

  // Base floor skirting strip so the wall sits flush & grounded
  addMesh(
    group,
    new THREE.BoxGeometry(totalW + 0.02, 0.06, 0.08),
    mats.plinth,
    0,
    0.03,
    -0.19
  );

  // Main architectural wall backing (dark subtle plaster behind slats)
  addMesh(
    group,
    new THREE.BoxGeometry(totalW, wallH, panelT),
    mats.backWall,
    0,
    wallH / 2,
    -0.21
  );

  // Left & Center feature backdrop slab (door MDF finish)
  const mainPanelW = 2.38;
  addMesh(
    group,
    makeRoundedBox(mainPanelW, wallH - 0.06, 0.032, 0.004),
    mats.door,
    -totalW / 2 + mainPanelW / 2,
    wallH / 2 + 0.03,
    -0.175
  );

  // Vertical floor-to-ceiling wood slats via InstancedMesh behind right side of TV + full center accent
  const slatCount = 26;
  const slatW = 0.034;
  const slatD = 0.038;
  const slatH = wallH - 0.08;
  const slatGeo = makeRoundedBox(slatW, slatH, slatD, 0.003);
  const slats = new THREE.InstancedMesh(slatGeo, mats.accent, slatCount);
  slats.castShadow = true;
  slats.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const startX = -0.35;
  const spacing = 0.056;
  for (let i = 0; i < slatCount; i++) {
    dummy.position.set(startX + i * spacing, wallH / 2 + 0.03, -0.145);
    dummy.updateMatrix();
    slats.setMatrixAt(i, dummy.matrix);
  }
  slats.instanceMatrix.needsUpdate = true;
  slats.computeBoundingSphere();
  group.add(slats);

  // Subtle vertical brass shadow-line inlay separating feature panel and open niche
  addMesh(
    group,
    new THREE.BoxGeometry(0.014, wallH - 0.08, 0.045),
    mats.hardware,
    1.12,
    wallH / 2 + 0.03,
    -0.155
  );

  // Side open vertical display niche (right edge x ~ 1.12 to 1.70)
  const nicheW = 0.56;
  const nicheX = totalW / 2 - nicheW / 2 - 0.01;
  const nicheD = 0.24;
  addMesh(
    group,
    new THREE.BoxGeometry(0.024, wallH - 0.08, nicheD),
    mats.accent,
    totalW / 2 - 0.012,
    wallH / 2 + 0.03,
    -0.19 + nicheD / 2
  );
  const nicheShelfYs = [0.68, 1.18, 1.68, 2.18];
  nicheShelfYs.forEach((sy, idx) => {
    addMesh(
      group,
      makeRoundedBox(nicheW, 0.024, nicheD, 0.003),
      mats.accent,
      nicheX,
      sy,
      -0.19 + nicheD / 2
    );
    if (idx > 0) {
      addMesh(
        group,
        new THREE.BoxGeometry(nicheW - 0.06, 0.008, 0.016),
        mats.ledWarm,
        nicheX,
        sy - 0.014,
        -0.19 + nicheD - 0.04,
        false,
        false
      );
    }
  });

  // Minimalist ceramic sculptural vase & books inside vertical display niche
  const vasePts = [
    new THREE.Vector2(0.045, 0),
    new THREE.Vector2(0.082, 0.1),
    new THREE.Vector2(0.072, 0.2),
    new THREE.Vector2(0.036, 0.28),
  ];
  addMesh(group, new THREE.LatheGeometry(vasePts, 24), mats.ceramic, nicheX, 1.192, -0.06);
  addMesh(group, makeRoundedBox(0.24, 0.055, 0.16, 0.004), mats.linenLight, nicheX - 0.04, 0.72, -0.06);
  addMesh(group, makeRoundedBox(0.22, 0.048, 0.15, 0.004), mats.linenDark, nicheX + 0.02, 0.772, -0.06);
  addMesh(group, new THREE.SphereGeometry(0.075, 22, 16), mats.hardware, nicheX + 0.02, 1.768, -0.06);

  // Floating 3-drawer low media console (2.56m wide, sitting cleanly off floor at y=0.22)
  const consoleW = 2.56;
  const consoleH = 0.34;
  const consoleD = 0.44;
  const consoleY = 0.39;
  const consoleX = -0.34;

  // Recessed shadow mount bracket beneath console
  addMesh(
    group,
    new THREE.BoxGeometry(consoleW - 0.24, 0.18, 0.14),
    mats.plinth,
    consoleX,
    0.29,
    -0.12
  );

  // Main console carcass
  addMesh(
    group,
    makeRoundedBox(consoleW, consoleH - 0.032, consoleD - 0.02, 0.005),
    mats.accent,
    consoleX,
    consoleY - 0.016,
    -0.19 + consoleD / 2
  );

  // Stone countertop slab crowning the floating media console
  addMesh(
    group,
    makeRoundedBox(consoleW + 0.02, 0.034, consoleD + 0.02, 0.005),
    mats.countertop,
    consoleX,
    consoleY + consoleH / 2 - 0.017,
    -0.19 + consoleD / 2 + 0.01
  );

  // 3 wide drawer fronts + recessed horizontal metallic pulls
  const drCount = 3;
  const gap = 0.006;
  const drW = (consoleW - gap * (drCount + 1)) / drCount;
  const drH = consoleH - 0.052;
  const pullGeo = new THREE.BoxGeometry(drW * 0.36, 0.01, 0.024);

  for (let i = 0; i < drCount; i++) {
    const dx = consoleX - consoleW / 2 + gap + drW / 2 + i * (drW + gap);
    addMesh(
      group,
      makeRoundedBox(drW, drH, 0.024, 0.004),
      mats.door,
      dx,
      consoleY - 0.016,
      -0.19 + consoleD + 0.006
    );
    addMesh(
      group,
      pullGeo,
      mats.hardware,
      dx,
      consoleY + drH / 2 - 0.024,
      -0.19 + consoleD + 0.022
    );
  }

  // Warm under-console LED ambient strip glow
  addMesh(
    group,
    new THREE.BoxGeometry(consoleW - 0.14, 0.01, 0.018),
    mats.ledWarm,
    consoleX,
    consoleY - consoleH / 2 + 0.004,
    -0.02,
    false,
    false
  );

  // Sleek OLED wall-mounted TV screen (75" proportion ~1.68m x 0.96m) with backlit halo
  const tvW = 1.68;
  const tvH = 0.96;
  const tvY = 1.44;
  const tvX = -0.34;
  const tvZ = -0.095;

  // Backlit warm LED halo plate behind TV
  addMesh(
    group,
    new THREE.BoxGeometry(tvW + 0.08, tvH + 0.08, 0.012),
    mats.ledWarm,
    tvX,
    tvY,
    tvZ - 0.026,
    false,
    false
  );
  // Thin anodized bezel chassis
  addMesh(
    group,
    makeRoundedBox(tvW + 0.026, tvH + 0.026, 0.03, 0.005),
    mats.hardware,
    tvX,
    tvY,
    tvZ
  );
  // Reflective obsidian screen panel
  addMesh(
    group,
    new THREE.BoxGeometry(tvW, tvH, 0.012),
    mats.screenGlass,
    tvX,
    tvY,
    tvZ + 0.014,
    false,
    false
  );

  return group;
}

export function buildStudioModel(
  modelId: StudioModelId,
  mats: StudioMaterialBundle
): THREE.Group {
  if (modelId === "kitchen") return buildKitchenModel(mats);
  if (modelId === "tv-wall") return buildTvWallModel(mats);
  return buildClosetModel(mats);
}

export function disposeModelGroup(group: THREE.Group) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
      obj.geometry.dispose();
    }
  });
}
