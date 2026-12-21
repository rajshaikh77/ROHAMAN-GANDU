import * as THREE from "three";
import {
  buildInkMesh,
  createBronzePanelTexture,
  createCreaseLines,
  createPaintedStoneTexture,
} from "../utils/InkHelpers.js";
import { StickmanRig } from "../rig/StickmanRig.js";
import { GagOverlaySuite } from "../rig/GagOverlays.js";

/**
 * Full stacked architectural 3D diorama for Hero of Alexandria's Steam Temple Doors:
 * - Upper tier (y >= 0): Sunlit Alexandrian marble temple portico, fluted columns,
 *   3-ton bronze doors on continuous hinge axles, bronze tripod altar, 24 instanced crowd citizens.
 * - Lower tier (y < 0): Painted indigo cobalt subterranean crypt housing airtight firebox plenum,
 *   false-color thermal copper pipe, cutaway reflective bronze sphere w/ Voronoi caustics,
 *   curved siphon, sinking counterweight bucket, braided hemp ropes, and opposite counterweight.
 */

function createThermalPipeShader() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uThermal: { value: 0 }, // +1 = hot forward flow, -1 = cold reverse vacuum
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uThermal;
      varying vec2 vUv;
      varying vec3 vNormal;

      void main() {
        vec3 baseBronze = vec3(0.45, 0.27, 0.14);
        float shade = 0.6 + 0.4 * max(0.0, dot(vNormal, normalize(vec3(0.4, 0.8, 0.6))));
        baseBronze *= shade;

        float wavePos = fract(vUv.x * 3.0 - uTime * (uThermal >= 0.0 ? 0.9 : -1.6));
        float pulse = smoothstep(0.0, 0.25, wavePos) * smoothstep(0.85, 0.35, wavePos);

        vec3 hotRamp = mix(vec3(0.55, 0.14, 0.22), vec3(1.85, 0.52, 0.16), pulse);
        hotRamp = mix(hotRamp, vec3(2.3, 1.65, 0.72), smoothstep(0.55, 0.95, pulse));

        vec3 coldRamp = mix(vec3(0.12, 0.24, 0.62), vec3(0.35, 1.45, 2.2), pulse);

        float hotMix = clamp(uThermal, 0.0, 1.0);
        float coldMix = clamp(-uThermal, 0.0, 1.0);

        vec3 col = mix(baseBronze, hotRamp, hotMix * 0.92);
        col = mix(col, coldRamp, coldMix * 0.92);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

function createVoronoiWaterShader() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFill: { value: 0.8 },
      uColdBoost: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uFill;
      uniform float uColdBoost;
      varying vec2 vUv;
      varying vec3 vLocalPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float voronoi(vec2 x) {
        vec2 n = floor(x);
        vec2 f = fract(x);
        float md = 8.0;
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = vec2(hash21(n + g), hash21(n + g + 17.3));
            o = 0.5 + 0.45 * sin(uTime * 1.4 + 6.2831 * o);
            vec2 r = g + o - f;
            float d = dot(r, r);
            if (d < md) md = d;
          }
        }
        return sqrt(md);
      }

      void main() {
        // Vertical fill height across local disk [-1, +1] -> [0, 1]
        float h = vUv.y;
        float wave = sin(vUv.x * 16.0 + uTime * 3.8) * 0.018 + cos(vUv.x * 9.0 - uTime * 2.5) * 0.012;
        if (h > uFill + wave) discard;

        float distToSurface = abs((uFill + wave) - h);
        float meniscus = smoothstep(0.045, 0.0, distToSurface);

        float v1 = voronoi(vUv * 7.5 + vec2(0.0, uTime * 0.35));
        float v2 = voronoi(vUv * 12.0 - vec2(uTime * 0.25, 0.0));
        float caustic = smoothstep(0.32, 0.72, (v1 * v2) * 2.2);

        vec3 deepCol = mix(vec3(0.11, 0.34, 0.55), vec3(0.22, 0.72, 0.96), h);
        vec3 webCol = vec3(0.55, 1.55, 1.95) * (1.0 + uColdBoost * 0.45);
        vec3 col = mix(deepCol, webCol, caustic * 0.65);
        col = mix(col, vec3(1.4, 1.85, 2.1), meniscus * 0.85);

        gl_FragColor = vec4(col, 0.96);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.DoubleSide,
    transparent: false,
  });
}

function createCrowdHeadTexture() {
  const c = document.createElement("canvas");
  c.width = 192;
  c.height = 192;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#EAE4D8";
  ctx.beginPath();
  ctx.arc(96, 96, 90, 0, Math.PI * 2);
  ctx.fill();
  // Dark outer ink outline + tiny O_O shock eyes & mouth
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 12;
  ctx.stroke();

  for (const ex of [68, 124]) {
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(ex, 84, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = "#1A1A1A";
    ctx.beginPath();
    ctx.arc(ex, 84, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#2C1A16";
  ctx.beginPath();
  ctx.ellipse(96, 128, 12, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWallScaleTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#223456";
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = "#8EDBFF";
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 232, 488);
  ctx.fillStyle = "#D4F3FF";
  ctx.font = "800 32px 'Segoe UI', sans-serif";
  ctx.textAlign = "right";
  const ticks = [
    [76, "0 KG"],
    [186, "150 KG"],
    [296, "300 KG"],
    [406, "450 KG"],
  ];
  for (const [y, label] of ticks) {
    ctx.beginPath();
    ctx.moveTo(22, y);
    ctx.lineTo(68, y);
    ctx.stroke();
    ctx.fillText(label, 226, y + 10);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class TempleWorld {
  constructor(scene, pmremGenerator) {
    this.scene = scene;
    this.root = new THREE.Group();
    scene.add(this.root);

    // Subtle twilight gradient backdrop sky plane behind temple
    this._buildSkyBackdrop();
    this._setupLighting();

    // Shared procedural textures & materials (matte daylight stone calibrated to prevent bloom wash)
    this.marbleTex = createPaintedStoneTexture({
      baseHex: "#CBB48E",
      accentHex: "#AE8F64",
      mortarHex: "#3C2820",
      cols: 5,
      rows: 3,
      repeatX: 3,
      repeatY: 2,
      seed: 17,
    });
    this.cryptStoneTex = createPaintedStoneTexture({
      baseHex: "#273A63",
      accentHex: "#182542",
      mortarHex: "#101729",
      cols: 6,
      rows: 6,
      repeatX: 2,
      repeatY: 2,
      seed: 91,
    });
    this.bronzeTex = createBronzePanelTexture({ seed: 31 });

    this.marbleMat = new THREE.MeshStandardMaterial({
      map: this.marbleTex,
      roughness: 0.82,
      metalness: 0.03,
    });
    this.trimMarbleMat = new THREE.MeshStandardMaterial({
      color: 0xdcc7a4,
      roughness: 0.76,
      metalness: 0.04,
    });
    this.cryptMat = new THREE.MeshStandardMaterial({
      map: this.cryptStoneTex,
      roughness: 0.85,
      metalness: 0.06,
    });
    this.bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xc28445,
      metalness: 0.86,
      roughness: 0.22,
    });
    this.polishedBrassMat = new THREE.MeshStandardMaterial({
      color: 0xe8b552,
      metalness: 0.92,
      roughness: 0.14,
    });
    this.hempMat = new THREE.MeshStandardMaterial({
      color: 0xb78b56,
      roughness: 0.92,
      metalness: 0.02,
    });
    this.leadMat = new THREE.MeshStandardMaterial({
      color: 0x525c6e,
      metalness: 0.65,
      roughness: 0.45,
    });

    this._buildUpperTemple();
    this._buildLowerCrypt();
    this._buildCast();
    this.gags = new GagOverlaySuite(scene);
  }

  _buildSkyBackdrop() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 512;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, "#101B36");
    g.addColorStop(0.32, "#1E325D");
    g.addColorStop(0.56, "#4D547C");
    g.addColorStop(0.75, "#BA6D54");
    g.addColorStop(1.0, "#141D35");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 512);
    const skyTex = new THREE.CanvasTexture(c);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    this.scene.background = skyTex;
  }

  _setupLighting() {
    // Cool cobalt night sky vs warm terracotta sunset floor fill
    this.hemiLight = new THREE.HemisphereLight(0x7ca6f0, 0x8d5b3e, 0.48);
    this.scene.add(this.hemiLight);

    // Primary angled directional sunset key light (1024px PCF shadows across tight +-7m frustum)
    this.sunLight = new THREE.DirectionalLight(0xffddb3, 1.15);
    this.sunLight.position.set(7.5, 11.5, 9.0);
    this.sunLight.target.position.set(0, 1.0, 0);
    this.sunLight.castShadow = true;
    const sc = this.sunLight.shadow.camera;
    sc.left = -7;
    sc.right = 7;
    sc.top = 8;
    sc.bottom = -8;
    sc.near = 1;
    sc.far = 36;
    sc.updateProjectionMatrix();
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.normalBias = 0.025;
    this.sunLight.shadow.bias = -0.0001;
    this.sunLight.shadow.radius = 2.0;
    this.sunLight.shadow.intensity = 0.72;
    this.scene.add(this.sunLight, this.sunLight.target);

    // Practical 1: Bronze Altar Fire PointLight (calibrated candela for small 5m diorama)
    this.altarLight = new THREE.PointLight(0xff7824, 10, 9, 2);
    this.altarLight.position.set(-1.55, 1.38, 1.20);
    this.altarLight.castShadow = false;
    this.root.add(this.altarLight);

    // Practical 2: Golden Temple Interior Sanctuary Spill (visible as doors open)
    this.sanctuaryLight = new THREE.PointLight(0xffb85c, 14, 10, 2);
    this.sanctuaryLight.position.set(0, 2.1, -2.2);
    this.root.add(this.sanctuaryLight);

    // Practical 3: Subterranean Crypt Firebox vs Cold Cyan Balance Lights
    this.cryptWarmLight = new THREE.PointLight(0xff6b24, 12, 10, 2);
    this.cryptWarmLight.position.set(-1.3, -2.1, 1.4);
    this.root.add(this.cryptWarmLight);

    this.cryptCyanLight = new THREE.PointLight(0x46d8ff, 14, 11, 2);
    this.cryptCyanLight.position.set(0.5, -4.6, 2.8);
    this.root.add(this.cryptCyanLight);
  }

  _buildUpperTemple() {
    this.upperGroup = new THREE.Group();
    this.root.add(this.upperGroup);

    // Upper marble portico floor deck (`y = -0.45..0`, z = -3.4..+2.8)
    const deck = buildInkMesh(new THREE.BoxGeometry(10.6, 0.46, 6.2), this.marbleMat, {
      hullThickness: 0.02,
      creaseWidth: 2.2,
    });
    deck.position.set(0, -0.23, -0.3);
    this.upperGroup.add(deck);

    // Front stepped stairs & solid foundation apron (hidden when cutaway > 0.35 for clean crypt cross-section)
    this.cutawayApronGroup = new THREE.Group();
    const stepConfigs = [
      { w: 11.4, h: 0.42, d: 1.5, y: -0.66, z: 3.15 },
      { w: 12.2, h: 0.42, d: 1.6, y: -1.08, z: 3.95 },
      { w: 14.8, h: 7.4, d: 1.8, y: -4.95, z: 2.85 }, // front foundation curtain hiding crypt during exterior shots!
    ];
    for (const st of stepConfigs) {
      const m = buildInkMesh(new THREE.BoxGeometry(st.w, st.h, st.d), this.marbleMat, {
        hullThickness: 0.02,
        creaseWidth: 2.0,
      });
      m.position.set(0, st.y, st.z);
      this.cutawayApronGroup.add(m);
    }

    // Courtyard paved plaza floor (`y = -1.29, z = +4..+12`)
    const plaza = buildInkMesh(new THREE.BoxGeometry(16, 0.4, 9.5), this.marbleMat, {
      hullThickness: 0,
      addCreases: false,
    });
    plaza.position.set(0, -1.49, 7.6);
    this.cutawayApronGroup.add(plaza);
    this.upperGroup.add(this.cutawayApronGroup);

    // Sanctuary interior room behind the temple doors
    const sancBack = buildInkMesh(new THREE.BoxGeometry(7.2, 5.2, 0.4), this.trimMarbleMat, { hullThickness: 0.02 });
    sancBack.position.set(0, 2.4, -3.5);
    const sancLeft = buildInkMesh(new THREE.BoxGeometry(0.45, 5.2, 2.5), this.trimMarbleMat, { hullThickness: 0.02 });
    sancLeft.position.set(-3.4, 2.4, -2.3);
    const sancRight = buildInkMesh(new THREE.BoxGeometry(0.45, 5.2, 2.5), this.trimMarbleMat, { hullThickness: 0.02 });
    sancRight.position.set(3.4, 2.4, -2.3);
    this.upperGroup.add(sancBack, sancLeft, sancRight);

    // Warm golden sanctuary glow backdrop plane (visible when doors open)
    this.sanctuaryGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.0, 0.52), side: THREE.DoubleSide })
    );
    this.sanctuaryGlow.position.set(0, 2.0, -3.22);
    this.upperGroup.add(this.sanctuaryGlow);

    // Front portal stone piers flanking doorway (`left & right wall beside door hinges`)
    const pierLeft = buildInkMesh(new THREE.BoxGeometry(2.2, 4.3, 0.65), this.trimMarbleMat, { hullThickness: 0.025 });
    pierLeft.position.set(-2.52, 2.15, -1.08);
    const pierRight = buildInkMesh(new THREE.BoxGeometry(2.2, 4.3, 0.65), this.trimMarbleMat, { hullThickness: 0.025 });
    pierRight.position.set(2.52, 2.15, -1.08);
    const lintel = buildInkMesh(new THREE.BoxGeometry(8.8, 0.85, 1.15), this.trimMarbleMat, { hullThickness: 0.025 });
    lintel.position.set(0, 4.68, -0.85);
    this.upperGroup.add(pierLeft, pierRight, lintel);

    // Triangular Doric Pediment Roof (`ExtrudeGeometry` w/ bevel)
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-4.7, 0);
    pedShape.lineTo(4.7, 0);
    pedShape.lineTo(0, 1.65);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, {
      depth: 1.35,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    pedGeo.translate(0, 0, -0.68);
    const pediment = buildInkMesh(pedGeo, this.trimMarbleMat, { hullThickness: 0.028 });
    pediment.position.set(0, 5.10, -0.75);
    this.upperGroup.add(pediment);

    // 4 Fluted Marble Columns (`front portico`)
    const colPositions = [[-3.7, 0.9], [-2.55, 0.9], [2.55, 0.9], [3.7, 0.9]];
    const colGeo = new THREE.CylinderGeometry(0.24, 0.29, 4.25, 14);
    for (const [cx, cz] of colPositions) {
      const col = buildInkMesh(colGeo, this.trimMarbleMat, { hullThickness: 0.02, creaseAngle: 28 });
      col.position.set(cx, 2.12, cz);
      this.upperGroup.add(col);
    }

    // Hero Prop 1: Twin 3-Ton Bronze Temple Doors + Continuous Vertical Brass Axles
    const doorMat = new THREE.MeshStandardMaterial({
      map: this.bronzeTex,
      roughness: 0.28,
      metalness: 0.85,
    });
    const slabGeo = new THREE.BoxGeometry(1.36, 4.05, 0.22);

    this.doorLeftPivot = new THREE.Group();
    this.doorLeftPivot.position.set(-1.38, 0, -1.06);
    const leftLeaf = buildInkMesh(slabGeo, doorMat, { hullThickness: 0.024, creaseWidth: 2.6 });
    leftLeaf.position.set(0.69, 2.04, 0);
    const ringL = buildInkMesh(new THREE.TorusGeometry(0.14, 0.032, 8, 18), this.polishedBrassMat, {
      hullThickness: 0.012,
      addCreases: false,
    });
    ringL.position.set(1.08, 1.18, 0.14);
    this.doorLeftPivot.add(leftLeaf, ringL);

    this.doorRightPivot = new THREE.Group();
    this.doorRightPivot.position.set(1.38, 0, -1.06);
    const rightLeaf = buildInkMesh(slabGeo, doorMat, { hullThickness: 0.024, creaseWidth: 2.6 });
    rightLeaf.position.set(-0.69, 2.04, 0);
    const ringR = buildInkMesh(new THREE.TorusGeometry(0.14, 0.032, 8, 18), this.polishedBrassMat, {
      hullThickness: 0.012,
      addCreases: false,
    });
    ringR.position.set(-1.08, 1.18, 0.14);
    this.doorRightPivot.add(rightLeaf, ringR);
    this.upperGroup.add(this.doorLeftPivot, this.doorRightPivot);

    // Vertical continuous Brass Hinge Axles running from temple door top down into crypt gears
    const axleGeo = new THREE.CylinderGeometry(0.10, 0.10, 10.6, 14);
    this.axleLeft = buildInkMesh(axleGeo, this.polishedBrassMat, { hullThickness: 0.015, addCreases: false });
    this.axleLeft.position.set(0, -1.1, 0);
    // Add rotating gear teeth band inside crypt so axle spin reads vividly!
    const gearRing = buildInkMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 10), this.polishedBrassMat, {
      hullThickness: 0.014,
      creaseWidth: 2.2,
    });
    gearRing.position.set(0, -2.5, 0);
    this.axleLeft.add(gearRing);
    this.doorLeftPivot.add(this.axleLeft);

    this.axleRight = buildInkMesh(axleGeo, this.polishedBrassMat, { hullThickness: 0.015, addCreases: false });
    this.axleRight.position.set(0, -1.1, 0);
    const gearRingR = buildInkMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 10), this.polishedBrassMat, {
      hullThickness: 0.014,
      creaseWidth: 2.2,
    });
    gearRingR.position.set(0, -2.5, 0);
    this.axleRight.add(gearRingR);
    this.doorRightPivot.add(this.axleRight);

    // Brass Floor Bearing Collars at y = 0.03
    const collarGeo = new THREE.CylinderGeometry(0.22, 0.26, 0.09, 16);
    for (const ax of [-1.38, 1.38]) {
      const col = buildInkMesh(collarGeo, this.polishedBrassMat, { hullThickness: 0.012 });
      col.position.set(ax, 0.04, -1.06);
      this.upperGroup.add(col);
    }

    // Hero Prop 2: Sacrificial Hollow Bronze Tripod Altar (`x = -1.55, y = 0, z = +1.15`)
    this.altarGroup = new THREE.Group();
    this.altarGroup.position.set(-1.55, 0, 1.15);
    const altarProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.36, 0.14),
      new THREE.Vector2(0.24, 0.22),
      new THREE.Vector2(0.26, 0.72),
      new THREE.Vector2(0.48, 0.86),
      new THREE.Vector2(0.52, 0.98),
      new THREE.Vector2(0.42, 0.98),
      new THREE.Vector2(0.36, 0.84),
      new THREE.Vector2(0.0, 0.84),
    ];
    const altarBowl = buildInkMesh(new THREE.LatheGeometry(altarProfile, 18), this.bronzeMat, {
      hullThickness: 0.02,
      creaseAngle: 35,
    });
    this.altarGroup.add(altarBowl);

    // Altar glowing ember bed + 2 stylized glowing flame cones
    this.emberMat = new THREE.MeshStandardMaterial({
      color: 0x3a1208,
      emissive: new THREE.Color(0xff5e18),
      emissiveIntensity: 2.2,
      roughness: 0.7,
    });
    const embers = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.14, 14), this.emberMat);
    embers.position.set(0, 0.90, 0);
    this.altarGroup.add(embers);

    this.flameGroup = new THREE.Group();
    this.flameGroup.position.set(0, 0.96, 0);
    const flameOuterMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.95, 0.22) });
    const flameCoreMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.8, 2.2, 1.1) });
    this.flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.56, 8), flameOuterMat);
    this.flameOuter.position.y = 0.26;
    this.flameCore = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 8), flameCoreMat);
    this.flameCore.position.y = 0.20;
    this.flameGroup.add(this.flameOuter, this.flameCore);
    this.altarGroup.add(this.flameGroup);
    this.upperGroup.add(this.altarGroup);

    // Removable red terracotta wine amphora prop (carried & tilted by Skeptic on Beat 11 & 14)
    const ampProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.11, 0.02),
      new THREE.Vector2(0.18, 0.22),
      new THREE.Vector2(0.08, 0.40),
      new THREE.Vector2(0.11, 0.48),
    ];
    this.amphora = buildInkMesh(
      new THREE.LatheGeometry(ampProfile, 14),
      new THREE.MeshStandardMaterial({ color: 0xb94d32, roughness: 0.65 }),
      { hullThickness: 0.015, addCreases: false }
    );
    this.amphora.visible = false;
    this.root.add(this.amphora);

    // Wine Splash Jet visible during douse moment
    this.winePourMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.12, 0.65, 8),
      new THREE.MeshBasicMaterial({ color: 0x6b1433, transparent: true, opacity: 0.9 })
    );
    this.winePourMesh.visible = false;
    this.root.add(this.winePourMesh);
  }

  _buildLowerCrypt() {
    this.cryptGroup = new THREE.Group();
    this.root.add(this.cryptGroup);

    // Cobalt painted subterranean masonry walls & floor (`y = -8.0` to `-0.46`)
    const cryptBack = buildInkMesh(new THREE.BoxGeometry(10.6, 7.6, 0.45), this.cryptMat, {
      hullThickness: 0.02,
      creaseWidth: 2.0,
    });
    cryptBack.position.set(0, -4.25, -2.0);
    const cryptLeft = buildInkMesh(new THREE.BoxGeometry(0.55, 7.6, 4.4), this.cryptMat, { hullThickness: 0.02 });
    cryptLeft.position.set(-4.8, -4.25, -0.05);
    const cryptRight = buildInkMesh(new THREE.BoxGeometry(0.55, 7.6, 4.4), this.cryptMat, { hullThickness: 0.02 });
    cryptRight.position.set(4.8, -4.25, -0.05);
    const cryptFloor = buildInkMesh(new THREE.BoxGeometry(10.6, 0.55, 4.8), this.cryptMat, { hullThickness: 0.02 });
    cryptFloor.position.set(0, -8.1, -0.05);
    this.cryptGroup.add(cryptBack, cryptLeft, cryptRight, cryptFloor);

    // 1. Sealed Altar Firebox Plenum right underneath altar (`x = -1.55, y = -1.45, z = +0.55`)
    this.fireboxMat = new THREE.MeshStandardMaterial({
      color: 0xa45d31,
      emissive: new THREE.Color(0xff5212),
      emissiveIntensity: 0.8,
      metalness: 0.78,
      roughness: 0.30,
    });
    const firebox = buildInkMesh(new THREE.CylinderGeometry(0.62, 0.68, 1.35, 16), this.fireboxMat, {
      hullThickness: 0.024,
      creaseWidth: 2.4,
    });
    firebox.position.set(-1.55, -1.25, 0.60);
    this.cryptGroup.add(firebox);

    // 2. Thermal Copper Air Pipe (curved path firebox -> sphere top-left dome)
    const airCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, -1.85, 0.55),
      new THREE.Vector3(-1.55, -2.85, 0.50),
      new THREE.Vector3(-1.12, -3.65, 0.25),
      new THREE.Vector3(-0.78, -4.32, 0.05),
    ]);
    const airGeo = new THREE.TubeGeometry(airCurve, 32, 0.13, 12, false);
    this.thermalPipeMat = createThermalPipeShader();
    const airPipe = new THREE.Mesh(airGeo, this.thermalPipeMat);
    airPipe.castShadow = true;
    const airHull = createCreaseLines(airGeo, 35, 2.2, 0x2c1a16);
    this.cryptGroup.add(airPipe, airHull);

    // 3. Hero Prop 3: Cutaway Reflective Sealed Water Sphere (OPEN toward camera +Z!)
    // In Three.js SphereGeometry: phi=PI/2 is +Z (camera), phi=PI..2PI wraps around back -Z cleanly!
    this.sphereGroup = new THREE.Group();
    this.sphereGroup.position.set(-0.45, -5.10, 0.20);
    const outerSphereGeo = new THREE.SphereGeometry(0.96, 28, 20, Math.PI - 0.06, Math.PI + 0.12);
    const sphereBronzeMat = new THREE.MeshStandardMaterial({
      color: 0xb87c42,
      metalness: 0.88,
      roughness: 0.18,
      side: THREE.DoubleSide,
    });
    const outerSphere = buildInkMesh(outerSphereGeo, sphereBronzeMat, {
      hullThickness: 0.024,
      addCreases: false,
    });
    // Cutaway rim highlight ring facing camera (+Z)
    const cutRim = buildInkMesh(new THREE.TorusGeometry(0.95, 0.048, 8, 32), this.polishedBrassMat, {
      hullThickness: 0.015,
      addCreases: false,
    });
    cutRim.position.z = 0.02;
    this.sphereGroup.add(outerSphere, cutRim);

    // Cutaway Voronoi Cyan Water Disc sitting directly inside open hemisphere
    this.waterShaderMat = createVoronoiWaterShader();
    this.waterPlane = new THREE.Mesh(new THREE.CircleGeometry(0.90, 32), this.waterShaderMat);
    this.waterPlane.position.z = 0.01;
    this.sphereGroup.add(this.waterPlane);

    // Rising bubbles inside cutaway sphere
    this.bubblesGroup = new THREE.Group();
    const bubbleMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.9, 2.2) });
    this.bubbles = [];
    for (let i = 0; i < 12; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.032 + (i % 3) * 0.015, 8, 8), bubbleMat);
      b.userData.seed = i * 0.73;
      this.bubblesGroup.add(b);
      this.bubbles.push(b);
    }
    this.sphereGroup.add(this.bubblesGroup);
    this.cryptGroup.add(this.sphereGroup);

    // 4. Curved Bronze Siphon Tube (`Sphere bottom-right water -> Arch -> Hanging Bucket`)
    const siphonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, -5.45, 0.14),
      new THREE.Vector3(0.32, -4.35, 0.22),
      new THREE.Vector3(0.82, -3.55, 0.25),
      new THREE.Vector3(1.52, -3.55, 0.25),
      new THREE.Vector3(1.62, -4.05, 0.25),
    ]);
    const siphonGeo = new THREE.TubeGeometry(siphonCurve, 40, 0.095, 10, false);
    const siphonMesh = buildInkMesh(siphonGeo, this.polishedBrassMat, { hullThickness: 0.018, addCreases: false });
    this.cryptGroup.add(siphonMesh);

    // Pouring cyan water jet from siphon spout down to bucket
    this.pourJetMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.55, 1.65, 2.15),
      transparent: true,
      opacity: 0.92,
    });
    this.pourJet = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1.0, 10), this.pourJetMat);
    this.pourJet.position.set(1.62, -4.5, 0.25);
    this.cryptGroup.add(this.pourJet);

    // Weight scale plaque mounted beside hanging bucket track
    const scaleMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 2.3),
      new THREE.MeshBasicMaterial({ map: createWallScaleTexture() })
    );
    scaleMesh.position.set(2.95, -5.3, -1.68);
    this.cryptGroup.add(scaleMesh);

    // 5. Hero Prop 4: Hanging Bronze Counterweight Bucket (`x = +1.62, y animates -4.3..-6.8`)
    this.bucketGroup = new THREE.Group();
    this.bucketGroup.position.set(1.62, -4.6, 0.25);
    const bucketBody = buildInkMesh(new THREE.CylinderGeometry(0.62, 0.48, 1.15, 18), this.bronzeMat, {
      hullThickness: 0.022,
      creaseAngle: 35,
    });
    const bucketRim = buildInkMesh(new THREE.TorusGeometry(0.62, 0.045, 8, 22), this.polishedBrassMat, {
      hullThickness: 0.012,
      addCreases: false,
    });
    bucketRim.rotation.x = Math.PI * 0.5;
    bucketRim.position.y = 0.57;
    this.bucketWaterDisk = new THREE.Mesh(
      new THREE.CircleGeometry(0.56, 20),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.45, 1.45, 1.85) })
    );
    this.bucketWaterDisk.rotation.x = -Math.PI * 0.5;
    this.bucketWaterDisk.position.y = -0.2;
    this.bucketGroup.add(bucketBody, bucketRim, this.bucketWaterDisk);
    this.cryptGroup.add(this.bucketGroup);

    // 6. Opposite Lead Counterweight Block (`x = -2.45`, drops when bucket empties!)
    this.counterweightGroup = new THREE.Group();
    this.counterweightGroup.position.set(-2.45, -5.2, -0.4);
    const weightBlock = buildInkMesh(new THREE.BoxGeometry(0.66, 0.85, 0.66), this.leadMat, {
      hullThickness: 0.022,
    });
    this.counterweightGroup.add(weightBlock);
    this.cryptGroup.add(this.counterweightGroup);

    // Overhead Crypt Pulleys (guides ropes cleanly to twin door axles)
    const pulleyGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 14);
    pulleyGeo.rotateX(Math.PI * 0.5);
    const pulleyR = buildInkMesh(pulleyGeo, this.polishedBrassMat, { hullThickness: 0.012, addCreases: false });
    pulleyR.position.set(1.62, -1.6, 0.0);
    const pulleyL = buildInkMesh(pulleyGeo, this.polishedBrassMat, { hullThickness: 0.012, addCreases: false });
    pulleyL.position.set(-2.45, -1.6, -0.4);
    this.cryptGroup.add(pulleyR, pulleyL);

    // Allocation-free Cylinder Rope Segments (zero per-frame TubeGeometry GC!)
    const unitCyl = new THREE.CylinderGeometry(0.036, 0.036, 1.0, 8);
    this.ropeBucketVert = new THREE.Mesh(unitCyl, this.hempMat);
    this.ropeBucketTop = new THREE.Mesh(unitCyl, this.hempMat);
    this.ropeCounterVert = new THREE.Mesh(unitCyl, this.hempMat);
    this.ropeCounterTop = new THREE.Mesh(unitCyl, this.hempMat);
    this.ropeBridge = new THREE.Mesh(unitCyl, this.hempMat);
    this.cryptGroup.add(
      this.ropeBucketVert,
      this.ropeBucketTop,
      this.ropeCounterVert,
      this.ropeCounterTop,
      this.ropeBridge
    );
    this._vA = new THREE.Vector3();
    this._vB = new THREE.Vector3();
    this._vDir = new THREE.Vector3();
    this._vUp = new THREE.Vector3(0, 1, 0);
  }

  _alignRopeSegment(mesh, a, b) {
    this._vA.set(a[0], a[1], a[2]);
    this._vB.set(b[0], b[1], b[2]);
    this._vDir.subVectors(this._vB, this._vA);
    const len = Math.max(0.01, this._vDir.length());
    mesh.position.addVectors(this._vA, this._vB).multiplyScalar(0.5);
    mesh.scale.set(1, len, 1);
    this._vDir.normalize();
    mesh.quaternion.setFromUnitVectors(this._vUp, this._vDir);
  }

  _updateRopes(bucketY, counterY) {
    this._alignRopeSegment(this.ropeBucketVert, [1.62, bucketY + 0.58, 0.25], [1.62, -1.6, 0.0]);
    this._alignRopeSegment(this.ropeBucketTop, [1.62, -1.6, 0.0], [1.38, -2.5, -1.06]);
    this._alignRopeSegment(this.ropeCounterVert, [-2.45, counterY + 0.44, -0.4], [-2.45, -1.6, -0.4]);
    this._alignRopeSegment(this.ropeCounterTop, [-2.45, -1.6, -0.4], [-1.38, -2.5, -1.06]);
    this._alignRopeSegment(this.ropeBridge, [-1.38, -2.42, -1.06], [1.38, -2.42, -1.06]);
  }

  _buildCast() {
    // 1. Hero Priest (`crimson/gold tunic + gold headband`)
    this.priest = new StickmanRig({
      name: "priest",
      tunicColor: "#A32929",
      trimColor: "#E4B24B",
      beltColor: "#3D2216",
      hairStyle: "priest",
      hairColor: "#241916",
      hasHeadband: true,
    });
    this.priest.root.position.set(0.35, 0, 0.85);
    this.root.add(this.priest.root);

    // 2. Cranky Skeptic Neighbor (`teal tunic`)
    this.skeptic = new StickmanRig({
      name: "skeptic",
      tunicColor: "#2E7378",
      trimColor: "#D9B98C",
      beltColor: "#2C1A16",
      hairStyle: "skeptic",
      hairColor: "#422A20",
    });
    this.skeptic.root.position.set(-2.55, 0, 1.55);
    this.skeptic.root.visible = false;
    this.root.add(this.skeptic.root);

    // 3. Engineer Hero of Alexandria (`ochre tunic + slate apron`)
    this.hero = new StickmanRig({
      name: "hero",
      tunicColor: "#D17A28",
      trimColor: "#F2D59E",
      apronColor: "#364A66",
      beltColor: "#2C1A16",
      hairStyle: "hero",
      hairColor: "#332219",
    });
    this.hero.root.position.set(1.85, 0, 1.65);
    this.hero.root.visible = false;
    this.root.add(this.hero.root);

    // 4. Instanced Crowd (`24` temple citizens across steps for wide scale shots)
    this.crowdCount = 24;
    const bodyGeo = new THREE.CapsuleGeometry(0.20, 0.42, 4, 10);
    const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.82 });
    const headGeo = new THREE.CircleGeometry(0.24, 16);
    const headMat = new THREE.MeshStandardMaterial({
      map: createCrowdHeadTexture(),
      side: THREE.DoubleSide,
      roughness: 0.78,
    });
    const hullHeadGeo = new THREE.RingGeometry(0.24, 0.275, 16);
    const hullHeadMat = new THREE.MeshBasicMaterial({ color: 0x2c1a16, side: THREE.DoubleSide });

    this.crowdBodies = new THREE.InstancedMesh(bodyGeo, bodyMat, this.crowdCount);
    this.crowdHeads = new THREE.InstancedMesh(headGeo, headMat, this.crowdCount);
    this.crowdOutlines = new THREE.InstancedMesh(hullHeadGeo, hullHeadMat, this.crowdCount);
    this.crowdBodies.castShadow = true;
    this.crowdBodies.receiveShadow = true;

    const palette = [0x9e5a47, 0x627a57, 0xb88c52, 0x4f6d82, 0xc29f74];
    this.crowdSlots = [];
    for (let i = 0; i < this.crowdCount; i++) {
      const row = Math.floor(i / 8);
      const col = i % 8;
      const x = -4.2 + col * 1.2 + (row % 2) * 0.45;
      const z = 3.7 + row * 1.15;
      const y = -1.29;
      this.crowdSlots.push({ x, y, z, phase: i * 0.37 });
      this.crowdBodies.setColorAt(i, new THREE.Color(palette[i % palette.length]));
    }
    this.crowdBodies.instanceColor.needsUpdate = true;
    this.root.add(this.crowdBodies, this.crowdHeads, this.crowdOutlines);
    this._dummy = new THREE.Object3D();
  }

  updateCrowd(kneelAmount, t) {
    for (let i = 0; i < this.crowdCount; i++) {
      const s = this.crowdSlots[i];
      const bob = Math.sin(t * 2.5 + s.phase) * 0.025;
      const drop = kneelAmount * 0.34;
      this._dummy.position.set(s.x, s.y + 0.48 - drop + bob, s.z);
      this._dummy.rotation.set(kneelAmount * 0.32, 0, 0);
      this._dummy.scale.set(1, 1 - kneelAmount * 0.14, 1);
      this._dummy.updateMatrix();
      this.crowdBodies.setMatrixAt(i, this._dummy.matrix);

      this._dummy.position.set(s.x, s.y + 1.05 - drop * 1.15 + bob, s.z + kneelAmount * 0.12);
      this._dummy.rotation.set(0, 0, 0);
      this._dummy.scale.setScalar(1);
      this._dummy.updateMatrix();
      this.crowdHeads.setMatrixAt(i, this._dummy.matrix);
      this.crowdOutlines.setMatrixAt(i, this._dummy.matrix);
    }
    this.crowdBodies.instanceMatrix.needsUpdate = true;
    this.crowdHeads.instanceMatrix.needsUpdate = true;
    this.crowdOutlines.instanceMatrix.needsUpdate = true;
  }

  applyPhysics(p, t) {
    // 1. Cutaway visibility toggle cleanly hides front steps wall & courtyard crowd when exploring crypt
    const showExterior = p.cutaway < 0.4;
    this.cutawayApronGroup.visible = showExterior;
    this.crowdBodies.visible = showExterior;
    this.crowdHeads.visible = showExterior;
    this.crowdOutlines.visible = showExterior;
    this.cryptGroup.visible = p.cutaway > 0.05;

    // 2. Doors & Spinning Hinge Axles (0 = closed at x=0, 1 = open outward 76 degrees!)
    const maxAngle = 1.32;
    const doorAng = p.doorOpen * maxAngle;
    this.doorLeftPivot.rotation.y = doorAng;
    this.doorRightPivot.rotation.y = -doorAng;
    this.axleLeft.rotation.y = p.doorOpen * Math.PI * 2.2;
    this.axleRight.rotation.y = -p.doorOpen * Math.PI * 2.2;

    // Golden Sanctuary Light & Warm Bounce scales smoothly with door opening (non-clipping range)
    this.sanctuaryLight.intensity = 2 + p.doorOpen * 18;
    this.sanctuaryGlow.material.color.setRGB(
      0.38 + 0.52 * p.doorOpen,
      0.24 + 0.36 * p.doorOpen,
      0.10 + 0.16 * p.doorOpen
    );

    // 3. Fire Altar Light & Embers
    const flicker = 0.88 + 0.12 * Math.sin(t * 21.0) * Math.cos(t * 13.7);
    this.altarLight.intensity = 10.5 * p.fireHeat * flicker;
    this.emberMat.emissiveIntensity = 1.9 * p.fireHeat * flicker;
    this.flameGroup.visible = p.fireHeat > 0.04;
    if (this.flameGroup.visible) {
      const fScale = Math.max(0.05, p.fireHeat);
      this.flameOuter.scale.set(fScale, fScale * (0.85 + 0.28 * flicker), fScale);
      this.flameCore.scale.set(fScale, fScale * (0.9 + 0.25 * Math.sin(t * 26)), fScale);
    }

    // 4. Subterranean Crypt Thermal Pipe + Firebox + Voronoi Sphere + Bucket
    this.thermalPipeMat.uniforms.uTime.value = t;
    this.thermalPipeMat.uniforms.uThermal.value = p.pipeThermal;

    if (p.pipeThermal >= 0) {
      this.fireboxMat.emissive.setHex(0xff5212);
      this.fireboxMat.emissiveIntensity = 0.20 + p.pipeThermal * 1.15;
      this.cryptWarmLight.color.setHex(0xff6b24);
      this.cryptWarmLight.intensity = 4 + p.pipeThermal * 11;
    } else {
      this.fireboxMat.emissive.setHex(0x3af2ff);
      this.fireboxMat.emissiveIntensity = 0.25 + (-p.pipeThermal) * 1.15;
      this.cryptWarmLight.color.setHex(0x3af2ff);
      this.cryptWarmLight.intensity = 5 + (-p.pipeThermal) * 14;
    }

    // Sphere water fill drops from 0.85 -> 0.25 as water moves into hanging bucket
    const sphereFill = 0.84 - 0.56 * p.waterTransferred;
    this.waterShaderMat.uniforms.uTime.value = t;
    this.waterShaderMat.uniforms.uFill.value = sphereFill;
    this.waterShaderMat.uniforms.uColdBoost.value = Math.max(0, -p.pipeThermal);

    // Rising bubbles inside cutaway sphere
    for (let i = 0; i < this.bubbles.length; i++) {
      const b = this.bubbles[i];
      const prog = ((t * 0.75 + b.userData.seed) % 1);
      const bx = -0.52 + ((i * 0.13) % 1.0) * 0.95;
      const maxH = -0.68 + sphereFill * 1.25;
      const by = -0.68 + prog * Math.max(0.15, maxH + 0.68);
      b.position.set(bx, by, 0.12);
      b.visible = by < maxH;
    }

    // Bucket sinks `-4.35` -> `-6.65` while Lead Counterweight moves inverse `-6.5` -> `-4.2`
    const bucketY = -4.35 - 2.25 * p.waterTransferred;
    const counterY = -6.45 + 2.15 * p.waterTransferred;
    this.bucketGroup.position.y = bucketY;
    this.bucketWaterDisk.position.y = -0.45 + p.waterTransferred * 0.88;
    this.counterweightGroup.position.y = counterY;

    // Pouring stream between siphon exit (y = -4.05) and bucket water level
    const pourActive = Math.max(p.streamForward, p.streamReverse);
    this.pourJet.visible = pourActive > 0.05;
    if (this.pourJet.visible) {
      const topY = -4.02;
      const botY = bucketY + this.bucketWaterDisk.position.y;
      const h = Math.max(0.2, topY - botY);
      this.pourJet.scale.set(pourActive * (p.streamReverse > 0.1 ? 1.25 : 1.0), h, pourActive);
      this.pourJet.position.set(1.62, (topY + botY) * 0.5, 0.25);
      this.pourJetMat.color.setRGB(
        p.streamReverse > 0.1 ? 0.3 : 0.55,
        1.55 + 0.2 * Math.sin(t * 25),
        2.25
      );
    }

    this._updateRopes(bucketY, counterY);
  }
}
