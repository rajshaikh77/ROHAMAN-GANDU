import * as THREE from "three";

/**
 * Style Bible Sec 2.5 & 3.4 Stylized 2D Gag Overlays + Cel Smoke + HDR Sparks:
 * - PNEUMATICA glowing schematic scroll
 * - Cyan temple sweatdrops & 4-point star glint
 * - Radial impact acoustic arcs & white comic speed lines
 * - 2-tone billowing cel smoke ShaderMaterial (lit-vs-shadow ramp)
 * - Velocity-aligned InstancedMesh sparks/droplets (HDR linear > 1.5 for UnrealBloom)
 */

function makeSweatdropTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 192;
  const ctx = c.getContext("2d");
  ctx.beginPath();
  ctx.moveTo(64, 14);
  ctx.bezierCurveTo(106, 84, 114, 142, 64, 174);
  ctx.bezierCurveTo(14, 142, 22, 84, 64, 14);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, 20, 0, 175);
  g.addColorStop(0, "#E8FCFF");
  g.addColorStop(1, "#4CE0FF");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#1A1A1A";
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(46, 118, 9, 20, -0.25, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStarGlintTexture() {
  const c = document.createElement("canvas");
  c.width = 192;
  c.height = 192;
  const ctx = c.getContext("2d");
  const cx = 96;
  const cy = 96;
  ctx.fillStyle = "#FFF7CC";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? 84 : 16;
    const a = (i * Math.PI) / 4;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#FFFFFF";
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShockArcTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.lineWidth = 10 - i * 2;
    ctx.globalAlpha = 0.92 - i * 0.22;
    ctx.beginPath();
    ctx.arc(128, 128, 42 + i * 28, -0.55, 0.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, 128, 42 + i * 28, Math.PI - 0.55, Math.PI + 0.55);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBlueprintTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext("2d");

  // Warm parchment scroll card with crisp glowing cyan engineering ink lines
  ctx.fillStyle = "#12253F";
  ctx.beginPath();
  ctx.roundRect(14, 14, 484, 356, 22);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#2C1A16";
  ctx.stroke();

  // Inner parchment drafting grid
  ctx.strokeStyle = "rgba(105, 228, 255, 0.20)";
  ctx.lineWidth = 2;
  for (let x = 44; x < 480; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 34);
    ctx.lineTo(x, 350);
    ctx.stroke();
  }
  for (let y = 34; y < 350; y += 36) {
    ctx.beginPath();
    ctx.moveTo(34, y);
    ctx.lineTo(478, y);
    ctx.stroke();
  }

  // Blueprint header
  ctx.fillStyle = "#7CF0FF";
  ctx.font = "900 34px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PNEUMATICA I.38", 256, 72);

  // Diagram sketch: Altar -> Pipe -> Sphere -> Bucket -> Hinge
  ctx.strokeStyle = "#7CF0FF";
  ctx.lineWidth = 5;
  ctx.strokeRect(70, 108, 72, 46); // altar tank
  ctx.beginPath();
  ctx.moveTo(106, 154);
  ctx.lineTo(106, 232);
  ctx.lineTo(175, 232);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(225, 232, 48, 0, Math.PI * 2); // sphere
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(278, 178, 42, Math.PI, Math.PI * 2); // siphon
  ctx.stroke();
  ctx.strokeRect(306, 206, 54, 62); // hanging bucket

  // Dashed downward floor arrows
  ctx.setLineDash([12, 8]);
  ctx.strokeStyle = "#FFD166";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(418, 112);
  ctx.lineTo(418, 308);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#FFD166";
  ctx.beginPath();
  ctx.moveTo(418, 330);
  ctx.lineTo(398, 296);
  ctx.lineTo(438, 296);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 2-Tone Cel Smoke Puff Cloud (Style Bible Sec 3.4 #1)
 */
export class CelSmokeCluster {
  constructor({ litColor = 0xf5d6b8, shadowColor = 0x5c4f6e, count = 7 } = {}) {
    this.group = new THREE.Group();
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDir: { value: new THREE.Vector3(0.55, 0.72, 0.42).normalize() },
        uLitColor: { value: new THREE.Color(litColor) },
        uShadowColor: { value: new THREE.Color(shadowColor) },
        uOpacity: { value: 1.0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldNormal;
        void main() {
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uSunDir;
        uniform vec3 uLitColor;
        uniform vec3 uShadowColor;
        uniform float uOpacity;
        varying vec3 vWorldNormal;
        void main() {
          float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
          float stepBand = smoothstep(0.05, 0.14, ndl);
          vec3 col = mix(uShadowColor, uLitColor, stepBand);
          gl_FragColor = vec4(col, uOpacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
    });

    const sphereGeo = new THREE.IcosahedronGeometry(0.28, 2);
    this.puffs = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(sphereGeo, this.mat);
      const a = (i / count) * Math.PI * 2;
      m.userData.baseAngle = a;
      m.userData.seed = i * 1.37;
      this.group.add(m);
      this.puffs.push(m);
    }
  }

  setState({ visible = false, progress = 0, spread = 1.0, opacity = 0.9, litColor = null, shadowColor = null }) {
    this.group.visible = visible && opacity > 0.01;
    if (!this.group.visible) return;
    if (litColor !== null) this.mat.uniforms.uLitColor.value.setHex(litColor);
    if (shadowColor !== null) this.mat.uniforms.uShadowColor.value.setHex(shadowColor);
    this.mat.uniforms.uOpacity.value = opacity;

    for (let i = 0; i < this.puffs.length; i++) {
      const m = this.puffs[i];
      const a = m.userData.baseAngle + progress * 0.4;
      const r = spread * (0.15 + progress * 0.95) * (0.65 + (i % 3) * 0.25);
      m.position.set(
        Math.cos(a) * r,
        progress * (0.6 + (i % 2) * 0.4),
        Math.sin(a) * r * 0.45
      );
      const s = Math.sin(Math.min(1, progress) * Math.PI) * (0.8 + (i % 3) * 0.35) + 0.35;
      m.scale.setScalar(s);
    }
  }
}

export class GagOverlaySuite {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.name = "gag_overlays";
    scene.add(this.group);

    // 1. Cyan Sweatdrop
    this.sweatdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.34),
      new THREE.MeshBasicMaterial({ map: makeSweatdropTexture(), transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    this.sweatdrop.visible = false;
    this.group.add(this.sweatdrop);

    // 2. 4-Point Specular Star Glint (HDR boost for UnrealBloom)
    this.glint = new THREE.Mesh(
      new THREE.PlaneGeometry(0.45, 0.45),
      new THREE.MeshBasicMaterial({
        map: makeStarGlintTexture(),
        color: new THREE.Color(2.2, 2.0, 1.5),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    this.glint.visible = false;
    this.group.add(this.glint);

    // 3. Acoustic Shockwave Arcs on Doorway Slam
    this.shockArc = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.8),
      new THREE.MeshBasicMaterial({
        map: makeShockArcTexture(),
        color: new THREE.Color(1.8, 1.8, 1.8),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    this.shockArc.visible = false;
    this.group.add(this.shockArc);

    // 4. PNEUMATICA Blueprint Card Overlay (compact 1.26 x 0.94 scroll cleanly beside Hero)
    this.blueprint = new THREE.Mesh(
      new THREE.PlaneGeometry(1.26, 0.94),
      new THREE.MeshBasicMaterial({
        map: makeBlueprintTexture(),
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.blueprint.visible = false;
    this.group.add(this.blueprint);

    // 5. Doorway Slam & Wine Hiss 2-Tone Cel Smoke Clusters
    this.steamBurst = new CelSmokeCluster({ litColor: 0xd8e5f2, shadowColor: 0x5c728a, count: 8 });
    this.group.add(this.steamBurst.group);

    this.slamDust = new CelSmokeCluster({ litColor: 0xe6cda8, shadowColor: 0x6a5143, count: 8 });
    this.group.add(this.slamDust.group);

    // 6. HDR Ember Sparks InstancedMesh (AdditiveBlending, linear > 1.5, never Points)
    this.sparkCount = 36;
    const sparkGeo = new THREE.PlaneGeometry(0.06, 0.24);
    this.sparkMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.8, 1.45, 0.35),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.sparks = new THREE.InstancedMesh(sparkGeo, this.sparkMat, this.sparkCount);
    this.sparks.frustumCulled = false;
    this.group.add(this.sparks);
    this._dummy = new THREE.Object3D();
  }

  updateSparks(t, active, origin) {
    this.sparks.visible = active > 0.02;
    if (!this.sparks.visible) return;
    this.sparkMat.opacity = active;
    for (let i = 0; i < this.sparkCount; i++) {
      const seed = (i * 0.6180339) % 1;
      const life = ((t * (1.1 + (i % 5) * 0.18) + seed * 4.0) % 1);
      const angle = i * 2.4;
      const radius = 0.08 + life * 0.45 * active;
      this._dummy.position.set(
        origin.x + Math.cos(angle) * radius,
        origin.y + life * 1.45 * active,
        origin.z + Math.sin(angle) * radius * 0.7
      );
      this._dummy.rotation.set(0, 0, Math.sin(angle + t) * 0.35);
      const s = (1.0 - life) * (0.7 + (i % 3) * 0.25) * active;
      this._dummy.scale.set(s, s * (1.2 + life), s);
      this._dummy.updateMatrix();
      this.sparks.setMatrixAt(i, this._dummy.matrix);
    }
    this.sparks.instanceMatrix.needsUpdate = true;
  }
}
