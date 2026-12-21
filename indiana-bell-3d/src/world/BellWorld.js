import * as THREE from "three";
import { buildInkMesh, createPaintedStoneTexture } from "../utils/InkHelpers.js";
import { StickmanRig } from "../rig/StickmanRig.js";
import { BellGagOverlays } from "../rig/GagOverlays.js";

/**
 * 1930s Downtown Indianapolis + Movable 8-Story Indiana Bell Building:
 * - Corner intersection: MERIDIAN ST (front +Z) vs blank Brick Warehouse Alley (west -X)
 * - Moving `buildingGroup` contains steel I-beam chassis, lower lobby, Floor 3 Switchboard Bay,
 *   Floor 4 Office (our Guy + oak desk + steaming COFFEE mug + rotary phone + picture window),
 *   and Floors 5-8 brick exterior.
 */

function createBrickFacadeTexture({ seed = 19 } = {}) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#8C3D2E";
  ctx.fillRect(0, 0, 512, 512);

  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  // Horizontal mortar courses & terracotta brick color variation
  const rows = 24;
  const cols = 10;
  const bh = 512 / rows;
  const bw = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const shade = rand();
      ctx.fillStyle = shade > 0.65 ? "#A44B3A" : shade < 0.3 ? "#6F2D22" : "#8C3D2E";
      ctx.fillRect(col * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
    }
  }

  // Painted recessed 1930s glowing amber window grid (4 cols x 2 rows per texture repeat)
  const winCols = 4;
  const winRows = 2;
  for (let wr = 0; wr < winRows; wr++) {
    for (let wc = 0; wc < winCols; wc++) {
      const wx = 34 + wc * 120;
      const wy = 34 + wr * 250;
      const lit = rand() > 0.25;
      ctx.fillStyle = "#3A2822";
      ctx.fillRect(wx - 6, wy - 6, 72, 168);
      ctx.fillStyle = lit ? "#EAA954" : "#22314A";
      ctx.fillRect(wx, wy, 60, 156);
      // Window sash crossbars
      ctx.fillStyle = "#2C1A16";
      ctx.fillRect(wx + 28, wy, 4, 156);
      ctx.fillRect(wx, wy + 76, 60, 4);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createPlainBrickTexture({ base = "#5D3028", accent = "#43201B", seed = 77 } = {}) {
  return createPaintedStoneTexture({
    baseHex: base,
    accentHex: accent,
    mortarHex: "#201210",
    cols: 8,
    rows: 16,
    repeatX: 2,
    repeatY: 3,
    seed,
  });
}

function createStreetSignTexture(text = "MERIDIAN ST", bg = "#185C3A") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 128, 16);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#EFEAE0";
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 58px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 74);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAsphaltTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1B2436";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#243047" : "#131926";
    ctx.globalAlpha = 0.14;
    ctx.fillRect(((i * 97) % 512), ((i * 53) % 512), 16, 4);
  }
  ctx.globalAlpha = 1;
  // Crisp dashed center road line
  ctx.fillStyle = "#E0B95B";
  for (let x = 20; x < 500; x += 72) {
    ctx.fillRect(x, 250, 42, 10);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

export class BellWorld {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    scene.add(this.root);

    this._buildSky();
    this._setupLighting();
    this._buildCityEnvironment();
    this._buildMovingBuilding();
    this._buildRollersAndJacks();
    this._buildCablesAndSidewalk();
    this._buildCast();
    this.gags = new BellGagOverlays(scene);
  }

  _buildSky() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 512;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, "#0D1528");
    g.addColorStop(0.38, "#1A2B50");
    g.addColorStop(0.68, "#3B4A73");
    g.addColorStop(0.86, "#88564B");
    g.addColorStop(1.0, "#141D35");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.scene.background = tex;
  }

  _setupLighting() {
    this.hemiLight = new THREE.HemisphereLight(0x7ca6f0, 0x87583e, 0.56);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffddb5, 1.12);
    this.sunLight.position.set(12, 18, 14);
    this.sunLight.target.position.set(-2, 4, 1);
    this.sunLight.castShadow = true;
    const sc = this.sunLight.shadow.camera;
    sc.left = -14;
    sc.right = 14;
    sc.top = 14;
    sc.bottom = -14;
    sc.near = 1;
    sc.far = 50;
    sc.updateProjectionMatrix();
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.normalBias = 0.03;
    this.sunLight.shadow.bias = -0.0001;
    this.sunLight.shadow.radius = 2.0;
    this.sunLight.shadow.intensity = 0.68;
    this.scene.add(this.sunLight, this.sunLight.target);

    // Streetlamp glow over Meridian St corner (placed cleanly at corner edge x=2.65 so sidewalk & F4 stay unobstructed)
    this.streetLampLight = new THREE.PointLight(0xffb454, 12, 16, 2);
    this.streetLampLight.position.set(2.65, 6.2, 5.2);
    this.root.add(this.streetLampLight);
  }

  _buildCityEnvironment() {
    // Downtown asphalt intersection & concrete corner curb slab
    const roadMat = new THREE.MeshStandardMaterial({
      map: createAsphaltTexture(),
      roughness: 0.22,
      metalness: 0.08,
    });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), roadMat);
    road.rotation.x = -Math.PI * 0.5;
    road.receiveShadow = true;
    this.root.add(road);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x9b9282, roughness: 0.85 });
    const cornerPlot = buildInkMesh(new THREE.BoxGeometry(16, 0.22, 12), concreteMat, {
      hullThickness: 0,
      creaseWidth: 1.8,
    });
    cornerPlot.position.set(-3.2, 0.08, 1.5);
    this.root.add(cornerPlot);

    // Meridian Street tall lamp at far corner edge (x=3.25) w/ cantilevered sign arm cleanly reaching x=1.25
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x222933, metalness: 0.7, roughness: 0.35 });
    const post = buildInkMesh(new THREE.CylinderGeometry(0.09, 0.14, 7.6, 10), ironMat, { hullThickness: 0.014 });
    post.position.set(3.25, 3.8, 5.4);
    const armBeam = buildInkMesh(new THREE.BoxGeometry(2.4, 0.08, 0.08), ironMat, { hullThickness: 0.01 });
    armBeam.position.set(2.05, 6.85, 5.4);
    const lampGlobe = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 14, 12),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.05, 0.48) })
    );
    lampGlobe.position.set(3.25, 7.7, 5.4);

    const meridianTex = createStreetSignTexture("MERIDIAN ST", "#165D3B");
    const meridianSignFront = new THREE.Mesh(
      new THREE.PlaneGeometry(1.95, 0.56),
      new THREE.MeshBasicMaterial({ map: meridianTex })
    );
    meridianSignFront.position.set(1.15, 6.85, 5.44);
    const meridianSignBack = new THREE.Mesh(
      new THREE.PlaneGeometry(1.95, 0.56),
      new THREE.MeshBasicMaterial({ map: meridianTex })
    );
    meridianSignBack.rotation.y = Math.PI; // readable left-to-right from Floor 4 office window!
    meridianSignBack.position.set(1.15, 6.85, 5.36);
    this.root.add(post, armBeam, lampGlobe, meridianSignFront, meridianSignBack);

    // Neighboring brick alley wall cleanly west of rotated HQ (`world x = -14.2`, ~7.4m clear room!)
    const alleyMat = new THREE.MeshStandardMaterial({
      map: createPlainBrickTexture({ base: "#572D26", accent: "#3F1F1A", seed: 55 }),
      roughness: 0.85,
    });
    const alleyWall = buildInkMesh(new THREE.BoxGeometry(1.4, 13.5, 12.5), alleyMat, { hullThickness: 0.03 });
    alleyWall.position.set(-14.2, 6.75, 3.6);
    const alleySign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.05, 0.58),
      new THREE.MeshBasicMaterial({ map: createStreetSignTexture("SERVICE ALLEY", "#472C26"), side: THREE.DoubleSide })
    );
    alleySign.rotation.y = Math.PI * 0.5;
    alleySign.position.set(-13.45, 6.82, 4.75);
    this.root.add(alleyWall, alleySign);

    // Distant twilight city skyline blocks for depth & scale
    const bgMat = new THREE.MeshStandardMaterial({ color: 0x202c48, roughness: 0.9 });
    const skylines = [
      [-12, 6, -12, 4.5, 12, 4.5],
      [8, 7.5, -13, 5, 15, 4.5],
      [11, 5.5, 6, 4.2, 11, 4.8],
      [-4, 8, -15, 5.5, 16, 4.5],
    ];
    for (const [x, y, z, w, h, d] of skylines) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bgMat);
      m.position.set(x, y, z);
      this.root.add(m);
    }

    // Translucent cyan holographic "NEW BIGGER HQ" wireframe rising over old corner spot (`B03-B04`)
    const holoGeo = new THREE.BoxGeometry(5.6, 15.0, 4.8);
    const holoMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.25, 1.35, 1.85),
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    this.holoHQ = new THREE.Mesh(holoGeo, holoMat);
    this.holoHQ.position.set(0, 7.5, 0);
    this.holoHQ.visible = false;
    this.root.add(this.holoHQ);
  }

  _buildMovingBuilding() {
    this.buildingGroup = new THREE.Group();
    this.root.add(this.buildingGroup);

    const brickMat = new THREE.MeshStandardMaterial({
      map: createBrickFacadeTexture({ seed: 19 }),
      roughness: 0.82,
      metalness: 0.04,
    });
    const plainBrickMat = new THREE.MeshStandardMaterial({
      map: createPlainBrickTexture({ base: "#8B3D2F", accent: "#6F2D22", seed: 29 }),
      roughness: 0.84,
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xdcc7aa, roughness: 0.72 });
    const beamMat = new THREE.MeshStandardMaterial({ color: 0xb93829, metalness: 0.55, roughness: 0.38 });

    // 1. Heavy Red Steel I-Beam Under-Chassis (`y = -0.58..0.0` bolted under building)
    const beamLong = new THREE.BoxGeometry(5.1, 0.42, 0.34);
    for (const bz of [-1.5, -0.5, 0.5, 1.5]) {
      const b = buildInkMesh(beamLong, beamMat, { hullThickness: 0.018 });
      b.position.set(0, -0.32, bz);
      this.buildingGroup.add(b);
    }
    const beamCross = new THREE.BoxGeometry(0.34, 0.44, 4.2);
    for (const bx of [-1.9, 0.0, 1.9]) {
      const b = buildInkMesh(beamCross, beamMat, { hullThickness: 0.018 });
      b.position.set(bx, -0.36, 0);
      this.buildingGroup.add(b);
    }

    // 2. Lower Stories (Floors 1-2: `y = 0..3.6`) w/ brass front doorway facing +Z
    const lowerBlock = buildInkMesh(new THREE.BoxGeometry(4.6, 3.6, 3.8), brickMat, { hullThickness: 0.025 });
    lowerBlock.position.set(0, 1.8, 0);
    this.buildingGroup.add(lowerBlock);

    const entranceFrame = buildInkMesh(new THREE.BoxGeometry(1.5, 2.2, 0.28), trimMat, { hullThickness: 0.015 });
    entranceFrame.position.set(0, 1.1, 1.92);
    const doorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.85),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.75, 0.32) })
    );
    doorGlow.position.set(0, 1.0, 2.08);
    this.buildingGroup.add(entranceFrame, doorGlow);

    // 3. Floor 3: Switchboard Bay (`y = 3.6..5.6`)
    const f3ShellBack = buildInkMesh(new THREE.BoxGeometry(4.6, 2.0, 0.35), plainBrickMat, { hullThickness: 0.02 });
    f3ShellBack.position.set(0, 4.6, -1.72);
    const f3Left = buildInkMesh(new THREE.BoxGeometry(0.35, 2.0, 3.8), plainBrickMat, { hullThickness: 0.02 });
    f3Left.position.set(-2.12, 4.6, 0);
    const f3Right = buildInkMesh(new THREE.BoxGeometry(0.35, 2.0, 3.8), plainBrickMat, { hullThickness: 0.02 });
    f3Right.position.set(2.12, 4.6, 0);
    const f3Floor = buildInkMesh(new THREE.BoxGeometry(4.6, 0.22, 3.8), trimMat, { hullThickness: 0.01 });
    f3Floor.position.set(0, 3.65, 0);
    this.floor3Cover = buildInkMesh(new THREE.BoxGeometry(4.6, 2.0, 0.28), brickMat, { hullThickness: 0.02 });
    this.floor3Cover.position.set(0, 4.6, 1.76);
    this.buildingGroup.add(f3ShellBack, f3Left, f3Right, f3Floor, this.floor3Cover);

    // Mahogany Switchboard Rack + 20 Glowing Signal LEDs inside Floor 3
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c341f, roughness: 0.65 });
    const switchBoard = buildInkMesh(new THREE.BoxGeometry(3.2, 1.45, 0.45), woodMat, { hullThickness: 0.015 });
    switchBoard.position.set(0, 4.45, -0.65);
    this.buildingGroup.add(switchBoard);

    this.jackCount = 20;
    const jackGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const jackMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.jackLights = new THREE.InstancedMesh(jackGeo, jackMat, this.jackCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < this.jackCount; i++) {
      const row = Math.floor(i / 10);
      const col = i % 10;
      dummy.position.set(-1.35 + col * 0.30, 4.35 + row * 0.35, -0.40);
      dummy.updateMatrix();
      this.jackLights.setMatrixAt(i, dummy.matrix);
      this.jackLights.setColorAt(i, new THREE.Color(i % 2 === 0 ? 0xffb338 : 0x52e6ff));
    }
    this.jackLights.instanceColor.needsUpdate = true;
    this.buildingGroup.add(this.jackLights);

    this.switchboardLight = new THREE.PointLight(0xffb454, 3.4, 7, 2);
    this.switchboardLight.position.set(0, 5.3, 0.9);
    this.buildingGroup.add(this.switchboardLight);

    // 4. Floor 4: Our Guy's Cozy Corner Office (`y = 5.6..7.6`) w/ clear +Z Picture Window!
    this.f4Back = buildInkMesh(new THREE.BoxGeometry(4.6, 2.0, 0.35), plainBrickMat, { hullThickness: 0.02 });
    this.f4Back.position.set(0, 6.6, -1.72);
    const f4Left = buildInkMesh(new THREE.BoxGeometry(0.35, 2.0, 3.8), plainBrickMat, { hullThickness: 0.02 });
    f4Left.position.set(-2.12, 6.6, 0);
    const f4Right = buildInkMesh(new THREE.BoxGeometry(0.35, 2.0, 3.8), plainBrickMat, { hullThickness: 0.02 });
    f4Right.position.set(2.12, 6.6, 0);
    const f4Floor = buildInkMesh(new THREE.BoxGeometry(4.6, 0.22, 3.8), trimMat, { hullThickness: 0.01 });
    f4Floor.position.set(0, 5.65, 0);

    // Front window wall leaves big open picture window pane (`y = 6.2..7.35, x = -1.35..+1.35`)
    this.floor4FrontMask = new THREE.Group();
    const sill = buildInkMesh(new THREE.BoxGeometry(4.6, 0.55, 0.26), plainBrickMat, { hullThickness: 0.015 });
    sill.position.set(0, 5.95, 1.76);
    const header = buildInkMesh(new THREE.BoxGeometry(4.6, 0.35, 0.26), plainBrickMat, { hullThickness: 0.015 });
    header.position.set(0, 7.45, 1.76);
    const cheekL = buildInkMesh(new THREE.BoxGeometry(0.9, 1.15, 0.26), plainBrickMat, { hullThickness: 0.015 });
    cheekL.position.set(-1.85, 6.75, 1.76);
    const cheekR = buildInkMesh(new THREE.BoxGeometry(0.9, 1.15, 0.26), plainBrickMat, { hullThickness: 0.015 });
    cheekR.position.set(1.85, 6.75, 1.76);
    this.floor4FrontMask.add(sill, header, cheekL, cheekR);
    this.buildingGroup.add(this.f4Back, f4Left, f4Right, f4Floor, this.floor4FrontMask);

    // Warm Oak Office Desk, Coffee Mug, Rotary Black Telephone, Brass Desk Lamp
    const desk = buildInkMesh(new THREE.BoxGeometry(1.55, 0.62, 0.72), woodMat, { hullThickness: 0.015 });
    desk.position.set(0, 6.06, 0.75);
    this.buildingGroup.add(desk);

    const mugMat = new THREE.MeshStandardMaterial({ color: 0xefe9de, roughness: 0.3 });
    this.coffeeMug = buildInkMesh(new THREE.CylinderGeometry(0.085, 0.075, 0.16, 12), mugMat, {
      hullThickness: 0.01,
      addCreases: false,
    });
    this.coffeeMug.position.set(-0.34, 6.46, 0.85);
    this.buildingGroup.add(this.coffeeMug);

    const phoneMat = new THREE.MeshStandardMaterial({ color: 0x1e1e22, roughness: 0.35, metalness: 0.25 });
    this.rotaryPhoneBase = buildInkMesh(new THREE.BoxGeometry(0.24, 0.14, 0.20), phoneMat, { hullThickness: 0.01 });
    this.rotaryPhoneBase.position.set(0.36, 6.44, 0.85);
    this.rotaryHandset = buildInkMesh(new THREE.CapsuleGeometry(0.036, 0.22, 4, 8), phoneMat, {
      hullThickness: 0.008,
      addCreases: false,
    });
    this.rotaryHandset.rotation.z = Math.PI * 0.5;
    this.rotaryHandset.position.set(0.36, 6.53, 0.85);
    this.buildingGroup.add(this.rotaryPhoneBase, this.rotaryHandset);

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.16, 12),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 0.95, 0.45) })
    );
    lampShade.position.set(-0.62, 6.72, 0.65);
    this.buildingGroup.add(lampShade);

    this.officeLampLight = new THREE.PointLight(0xffb454, 4.0, 6, 2);
    this.officeLampLight.position.set(-0.4, 6.95, 0.6);
    this.buildingGroup.add(this.officeLampLight);

    // 5. Floors 5-8 Upper Brick Tower + Limestone Cornice Crown (`y = 7.6..11.4`)
    const upperTower = buildInkMesh(new THREE.BoxGeometry(4.6, 3.8, 3.8), brickMat, { hullThickness: 0.025 });
    upperTower.position.set(0, 9.5, 0);
    const cornice = buildInkMesh(new THREE.BoxGeometry(5.05, 0.48, 4.25), trimMat, { hullThickness: 0.022 });
    cornice.position.set(0, 11.55, 0);
    this.buildingGroup.add(upperTower, cornice);
  }

  _buildRollersAndJacks() {
    // 24 Steel Rollers sitting on street slab directly underneath moving building
    this.rollerCount = 24;
    const rollerGeo = new THREE.CylinderGeometry(0.14, 0.14, 4.4, 12);
    rollerGeo.rotateX(Math.PI * 0.5);
    const rollerMat = new THREE.MeshStandardMaterial({ color: 0xbcc8d8, metalness: 0.88, roughness: 0.22 });
    this.rollers = new THREE.InstancedMesh(rollerGeo, rollerMat, this.rollerCount);
    this.rollers.castShadow = true;
    this.root.add(this.rollers);

    // Screw Jack Crew Props (giant red screw jack + steel turn lever for B08!)
    this.jacksGroup = new THREE.Group();
    const jackBodyMat = new THREE.MeshStandardMaterial({ color: 0xc23328, roughness: 0.45, metalness: 0.4 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xc5cedb, metalness: 0.85, roughness: 0.25 });

    const jackCol = buildInkMesh(new THREE.CylinderGeometry(0.18, 0.24, 0.72, 12), jackBodyMat, { hullThickness: 0.018 });
    jackCol.position.set(2.35, 0.45, 0.85);
    this.jackLever = buildInkMesh(new THREE.CylinderGeometry(0.035, 0.035, 1.35, 8), steelMat, { hullThickness: 0.01 });
    this.jackLever.rotation.z = Math.PI * 0.5;
    this.jackLever.position.set(2.35, 0.65, 1.05);
    this.jacksGroup.add(jackCol, this.jackLever);
    this.jacksGroup.visible = false;
    this.root.add(this.jacksGroup);

    this._dummy = new THREE.Object3D();
  }

  _buildCablesAndSidewalk() {
    // Flexible Looped Phone Trunk Cables (`B09`) + Travelling glowing data pulses
    this.cablesGroup = new THREE.Group();
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x1c222d, roughness: 0.72 });

    this.cableCurves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.3, 1.1, 0.6),
        new THREE.Vector3(-3.3, 0.45, 1.2),
        new THREE.Vector3(-4.0, 0.15, 2.2),
        new THREE.Vector3(-4.8, 0.08, 3.2),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.3, 0.9, 0.2),
        new THREE.Vector3(-3.5, 0.35, 0.5),
        new THREE.Vector3(-4.4, 0.15, 1.6),
        new THREE.Vector3(-4.8, 0.08, 3.2),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.3, 1.3, 1.0),
        new THREE.Vector3(-3.1, 0.65, 1.9),
        new THREE.Vector3(-3.9, 0.22, 2.8),
        new THREE.Vector3(-4.8, 0.08, 3.2),
      ]),
    ];
    for (const c of this.cableCurves) {
      const m = new THREE.Mesh(new THREE.TubeGeometry(c, 28, 0.065, 8, false), cableMat);
      m.castShadow = true;
      this.cablesGroup.add(m);
    }

    // Street splice manhole pit box
    const manhole = buildInkMesh(
      new THREE.BoxGeometry(1.1, 0.24, 1.1),
      new THREE.MeshStandardMaterial({ color: 0x454f5e, metalness: 0.5 }),
      { hullThickness: 0.02 }
    );
    manhole.position.set(-4.8, 0.14, 3.2);
    this.cablesGroup.add(manhole);

    // 18 HDR glowing phone call pulses racing smoothly along spliced cables
    this.pulseCount = 18;
    this.pulses = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.095, 10, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 1.85, 2.25) }),
      this.pulseCount
    );
    this.cablesGroup.add(this.pulses);
    this.root.add(this.cablesGroup);

    // Pivoting Wooden Sidewalk Swing Bridge (`B10`) attached cleanly at building front threshold!
    this.sidewalkPivot = new THREE.Group();
    this.sidewalkPivot.position.set(0, 0.12, 1.95);
    const plankMat = new THREE.MeshStandardMaterial({ color: 0xb6864f, roughness: 0.85 });
    const bridgeMesh = buildInkMesh(new THREE.BoxGeometry(1.5, 0.16, 3.4), plankMat, { hullThickness: 0.015 });
    bridgeMesh.position.set(0, 0, 1.7);
    this.sidewalkPivot.add(bridgeMesh);
    this.buildingGroup.add(this.sidewalkPivot);
  }

  _buildCast() {
    // 1. Our Guy (Floor 4 Office Protagonist)
    this.worker = new StickmanRig({
      name: "worker",
      shirtColor: "#4F95C9",
      tieColor: "#B83A32",
      beltColor: "#2C1A16",
      hairStyle: "office",
    });
    this.worker.root.position.set(0.0, 5.75, 0.02);
    this.buildingGroup.add(this.worker.root);

    // 2. Switchboard Operator (Floor 3)
    this.operator = new StickmanRig({
      name: "operator",
      shirtColor: "#EAE2D0",
      tieColor: null,
      vestColor: "#2C4366",
      beltColor: "#22324A",
      hairStyle: "operator",
    });
    this.operator.root.position.set(0.0, 3.76, 0.15);
    this.buildingGroup.add(this.operator.root);

    // 3. Jack Crew Worker (`B08`)
    this.crewA = new StickmanRig({
      name: "crewA",
      shirtColor: "#C7A678",
      tieColor: null,
      beltColor: "#3D2B1F",
      hairStyle: "crew",
    });
    this.crewA.root.position.set(3.25, 0.18, 1.15);
    this.crewA.root.visible = false;
    this.root.add(this.crewA.root);

    // 4. Tiny sidewalk pedestrians (`B10`)
    this.walker = new StickmanRig({
      name: "walker",
      shirtColor: "#4C8768",
      tieColor: "#2C1A16",
      beltColor: "#222",
      hairStyle: "office",
    });
    this.walker.root.visible = false;
    this.sidewalkPivot.add(this.walker.root);
  }

  applyState(s, t) {
    // Update whole 8-story building position & rotation
    this.buildingGroup.position.set(s.bldgX, s.bldgY, s.bldgZ);
    this.buildingGroup.rotation.y = s.bldgRotY;

    // Cutaway Floor 3 or Floor 4 cover panels
    this.floor3Cover.visible = s.facadeCutawayFloor !== 3;
    this.floor4FrontMask.visible = s.facadeCutawayFloor !== 4;

    // Holo skyscraper visibility (`B03-B04`)
    this.holoHQ.visible = s.showHoloskyscraper > 0.02;
    if (this.holoHQ.visible) {
      this.holoHQ.scale.y = Math.max(0.05, s.showHoloskyscraper);
      this.holoHQ.position.y = 7.5 * this.holoHQ.scale.y;
    }

    // Rollers sit smoothly on street underneath building lift!
    this.rollers.visible = s.bldgY > 0.1;
    if (this.rollers.visible) {
      for (let i = 0; i < this.rollerCount; i++) {
        const col = i % 12;
        const row = Math.floor(i / 12);
        const rx = s.bldgX - 2.4 + col * 0.44 + ((s.rollerPhase * 0.4) % 0.44);
        const rz = s.bldgZ - 1.2 + row * 2.4;
        this._dummy.position.set(rx, 0.34, rz);
        this._dummy.rotation.set(0, s.bldgRotY, s.rollerPhase * 2.0);
        this._dummy.updateMatrix();
        this.rollers.setMatrixAt(i, this._dummy.matrix);
      }
      this.rollers.instanceMatrix.needsUpdate = true;
    }

    // Swinging sidewalk bridge tracks door gently in counter-arc
    this.sidewalkPivot.rotation.y = -s.bldgRotY * 0.45 * s.sidewalkSwing;

    // Update pulsing switchboard LEDs
    for (let i = 0; i < this.jackCount; i++) {
      const pulse = 0.6 + 0.4 * Math.sin(t * 7.0 + i * 1.1);
      this._dummy.position.set(-1.35 + (i % 10) * 0.30, 4.35 + Math.floor(i / 10) * 0.35, -0.40);
      this._dummy.scale.setScalar(0.8 + 0.45 * pulse);
      this._dummy.updateMatrix();
      this.jackLights.setMatrixAt(i, this._dummy.matrix);
    }
    this.jackLights.instanceMatrix.needsUpdate = true;

    // Update racing data pulses along flexible spliced trunk cables
    const vTmp = new THREE.Vector3();
    for (let i = 0; i < this.pulseCount; i++) {
      const curve = this.cableCurves[i % this.cableCurves.length];
      const u = (t * 0.85 + i * 0.21) % 1;
      curve.getPointAt(u, vTmp);
      this._dummy.position.copy(vTmp);
      this._dummy.scale.setScalar(1.0);
      this._dummy.updateMatrix();
      this.pulses.setMatrixAt(i, this._dummy.matrix);
    }
    this.pulses.instanceMatrix.needsUpdate = true;
  }
}
