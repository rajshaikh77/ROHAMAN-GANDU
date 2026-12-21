import * as THREE from "three";
import { createCardNormalMap } from "../utils/InkHelpers.js";

/**
 * 2.5D Comic Chibi Stickman Rig matching Style Bible Sec 2:
 * - Proportions 1.0 : 0.90 : 1.25 (~3.15 heads tall)
 * - #2C1A16 bold ink contours (2-3x world outline thickness)
 * - Lit via MeshStandardMaterial + gentle normalMap + alphaTest: 0.5 (opaque pass, casts/receives shadow!)
 * - Swappable 1-frame discrete expression textures
 * - Live CatmullRomCurve3 TubeGeometry noodle arms & legs with mitten hands and L-bend feet
 */

let _sharedNormalMap = null;
function getCardNormalMap() {
  if (!_sharedNormalMap) {
    _sharedNormalMap = createCardNormalMap(128, 0.48);
  }
  return _sharedNormalMap;
}

const EXPRESSIONS = ["deadpan", "smirk", "bliss", "shock", "clench", "rage", "drowsy"];

function drawHairAndHeadBase(ctx, size, opts) {
  const cx = size * 0.5;
  const cy = size * 0.54;
  const rx = size * 0.34;
  const ry = size * 0.31;

  // Base matte head fill (or Purple Rage tint; kept <=0.93 sRGB so linear diffuse stays below bloom threshold)
  ctx.fillStyle = opts.rage ? "#9E53D8" : (opts.faceColor || "#EAE4D8");
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle rim shade inside cheek edge
  const cheekGrad = ctx.createRadialGradient(cx - rx * 0.25, cy - ry * 0.2, rx * 0.15, cx, cy, rx);
  cheekGrad.addColorStop(0, "rgba(255,255,255,0)");
  cheekGrad.addColorStop(0.75, "rgba(0,0,0,0)");
  cheekGrad.addColorStop(1, "rgba(44,26,22,0.12)");
  ctx.fillStyle = cheekGrad;
  ctx.fill();

  // Hair cap silhouette (character specific)
  ctx.fillStyle = opts.hairColor || "#241916";
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 14;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (opts.hairStyle === "priest") {
    // Swept Alexandrian curls + beard trim + sharp top crown
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.96, cy - ry * 0.1);
    ctx.bezierCurveTo(cx - rx * 1.05, cy - ry * 1.15, cx + rx * 1.05, cy - ry * 1.15, cx + rx * 0.96, cy - ry * 0.1);
    ctx.quadraticCurveTo(cx + rx * 0.45, cy - ry * 0.52, cx, cy - ry * 0.46);
    ctx.quadraticCurveTo(cx - rx * 0.45, cy - ry * 0.52, cx - rx * 0.96, cy - ry * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Specular hair arcs (2 curved highlights per Style Bible Sec 2.2)
    ctx.strokeStyle = "#6C4E41";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx - rx * 0.15, cy - ry * 0.55, rx * 0.45, Math.PI * 1.18, Math.PI * 1.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + rx * 0.12, cy - ry * 0.48, rx * 0.32, Math.PI * 1.35, Math.PI * 1.68);
    ctx.stroke();
  } else if (opts.hairStyle === "hero") {
    // Wavy scholar hair + rounded beard outline
    ctx.beginPath();
    ctx.ellipse(cx, cy - ry * 0.65, rx * 0.96, ry * 0.52, 0, Math.PI, Math.PI * 2);
    ctx.quadraticCurveTo(cx + rx * 0.3, cy - ry * 0.45, cx - rx * 0.96, cy - ry * 0.65);
    ctx.fill();
    ctx.stroke();

    // Specular arc
    ctx.strokeStyle = "#7D5F50";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy - ry * 0.45, rx * 0.48, Math.PI * 1.2, Math.PI * 1.75);
    ctx.stroke();
  } else {
    // Tousled cranky neighbor tuft
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.94, cy - ry * 0.22);
    ctx.quadraticCurveTo(cx - rx * 0.72, cy - ry * 1.25, cx - rx * 0.15, cy - ry * 0.95);
    ctx.quadraticCurveTo(cx + rx * 0.22, cy - ry * 1.28, cx + rx * 0.52, cy - ry * 0.92);
    ctx.quadraticCurveTo(cx + rx * 1.0, cy - ry * 0.85, cx + rx * 0.94, cy - ry * 0.22);
    ctx.quadraticCurveTo(cx, cy - ry * 0.55, cx - rx * 0.94, cy - ry * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#785745";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx - rx * 0.1, cy - ry * 0.58, rx * 0.36, Math.PI * 1.22, Math.PI * 1.68);
    ctx.stroke();
  }

  // Heavy outer ink ellipse contour wrapping the whole head cleanly
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (opts.hairStyle === "priest") {
    // Trim neat dark goatee at chin
    ctx.fillStyle = opts.hairColor || "#241916";
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.16, cy + ry * 0.84);
    ctx.lineTo(cx + rx * 0.16, cy + ry * 0.84);
    ctx.lineTo(cx, cy + ry * 1.12);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.stroke();
  }
}

function drawFaceExpression(ctx, size, expr, lookDir = 1) {
  const cx = size * 0.5 + lookDir * 14;
  const cy = size * 0.56;
  const eyeDX = 42;
  const eyeY = cy - 10;

  ctx.strokeStyle = "#1A1A1A";
  ctx.fillStyle = "#1A1A1A";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (expr === "deadpan") {
    // Half-lidded dark dots + level lids + tiny flat mouth
    for (const sx of [-1, 1]) {
      const ex = cx + sx * eyeDX;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 5, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(ex - 17, eyeY - 2);
      ctx.lineTo(ex + 17, eyeY - 2);
      ctx.stroke();
      // Asymmetric skeptic brow
      ctx.lineWidth = 7;
      ctx.beginPath();
      if (sx < 0) {
        ctx.moveTo(ex - 18, eyeY - 19);
        ctx.lineTo(ex + 14, eyeY - 24);
      } else {
        ctx.moveTo(ex - 16, eyeY - 25);
        ctx.lineTo(ex + 18, eyeY - 16);
      }
      ctx.stroke();
    }
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 44);
    ctx.lineTo(cx + 22, cy + 41);
    ctx.stroke();
  } else if (expr === "smirk") {
    // Confident raised brow + one narrowed crescent eye + crooked half-smile
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx - eyeDX, eyeY + 4, 15, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + eyeDX, eyeY + 4, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + eyeDX - 16, eyeY - 26);
    ctx.quadraticCurveTo(cx + eyeDX, eyeY - 36, cx + eyeDX + 16, eyeY - 22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 40);
    ctx.quadraticCurveTo(cx + 8, cy + 52, cx + 30, cy + 32);
    ctx.stroke();
  } else if (expr === "bliss") {
    // Joyful upward crescent eyes (^^) + calm smile
    ctx.lineWidth = 9;
    for (const sx of [-1, 1]) {
      const ex = cx + sx * eyeDX;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 10, 17, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy + 32, 26, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  } else if (expr === "shock") {
    // Large black-ringed white eyeballs + pinhole pupils + wavy O mouth
    for (const sx of [-1, 1]) {
      const ex = cx + sx * (eyeDX + 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.ellipse(ex, eyeY - 2, 24, 29, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.fillStyle = "#1A1A1A";
      ctx.beginPath();
      ctx.arc(ex, eyeY, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(ex, eyeY - 24, 16, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
    }
    ctx.fillStyle = "#2C1A16";
    ctx.beginPath();
    ctx.ellipse(cx, cy + 52, 16, 21, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === "clench") {
    // Panic eyes + rounded white teeth block w/ 2x4 black grid lines
    for (const sx of [-1, 1]) {
      const ex = cx + sx * eyeDX;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(ex, eyeY - 2, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.fillStyle = "#1A1A1A";
      ctx.beginPath();
      ctx.arc(ex, eyeY - 2, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(cx - 42, cy + 32, 84, 30, 12);
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 40, cy + 47);
    ctx.lineTo(cx + 40, cy + 47);
    for (const tx of [-20, 0, 20]) {
      ctx.moveTo(cx + tx, cy + 32);
      ctx.lineTo(cx + tx, cy + 62);
    }
    ctx.stroke();
  } else if (expr === "rage") {
    // V-brows + sharp angry eyes + scowl
    for (const sx of [-1, 1]) {
      const ex = cx + sx * eyeDX;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(ex, eyeY + 2, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.fillStyle = "#1A1A1A";
      ctx.beginPath();
      ctx.arc(ex, eyeY + 2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(ex - sx * 20, eyeY - 12);
      ctx.lineTo(ex + sx * 18, eyeY - 26);
      ctx.stroke();
    }
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 54);
    ctx.quadraticCurveTo(cx, cy + 32, cx + 28, cy + 54);
    ctx.stroke();
  } else {
    // drowsy
    ctx.lineWidth = 8;
    for (const sx of [-1, 1]) {
      const ex = cx + sx * eyeDX;
      ctx.beginPath();
      ctx.moveTo(ex - 16, eyeY + 4);
      ctx.lineTo(ex + 16, eyeY + 4);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(cx, cy + 44, 8, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function buildHeadTextures(opts) {
  const map = {};
  const size = 384;
  for (const expr of EXPRESSIONS) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, size, size);
    drawHairAndHeadBase(ctx, size, { ...opts, rage: expr === "rage" });
    drawFaceExpression(ctx, size, expr, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    map[expr] = tex;
  }
  return map;
}

function buildTorsoTexture({ tunicColor = "#A32929", trimColor = "#E0A941", beltColor = "#422719", apronColor = null }) {
  const size = 384;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  // Classical tapered chiton tunic capsule (`no shoulders`, clean chibi silhouette)
  ctx.fillStyle = tunicColor;
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 15;
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(cx - 72, 46);
  ctx.quadraticCurveTo(cx, 24, cx + 72, 46);
  ctx.lineTo(cx + 96, 336);
  ctx.quadraticCurveTo(cx, 356, cx - 96, 336);
  ctx.closePath();
  ctx.fill();

  // Soft painterly vertical drapery folds
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.beginPath();
  ctx.moveTo(cx - 26, 62);
  ctx.lineTo(cx - 42, 334);
  ctx.lineTo(cx - 12, 336);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 30, 62);
  ctx.lineTo(cx + 52, 334);
  ctx.lineTo(cx + 22, 336);
  ctx.closePath();
  ctx.fill();

  // Collar + hem trim stripe
  ctx.fillStyle = trimColor;
  ctx.fillRect(cx - 66, 48, 132, 20);
  ctx.fillRect(cx - 90, 304, 180, 22);

  if (apronColor) {
    ctx.fillStyle = apronColor;
    ctx.fillRect(cx - 50, 90, 100, 210);
    ctx.lineWidth = 7;
    ctx.strokeRect(cx - 50, 90, 100, 210);
  }

  // Waist belt
  ctx.fillStyle = beltColor;
  ctx.fillRect(cx - 76, 202, 152, 28);
  ctx.lineWidth = 7;
  ctx.strokeRect(cx - 76, 202, 152, 28);

  // Heavy outer ink stroke over tunic edges
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(cx - 72, 46);
  ctx.quadraticCurveTo(cx, 24, cx + 72, 46);
  ctx.lineTo(cx + 96, 336);
  ctx.quadraticCurveTo(cx, 356, cx - 96, 336);
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Complete stickman character actor (world height ≈ 1.85m, anchor at ground y = 0).
 */
export class StickmanRig {
  constructor(opts = {}) {
    this.root = new THREE.Group();
    this.root.name = opts.name || "stickman";

    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    const normalMap = getCardNormalMap();
    const inkMat = new THREE.MeshStandardMaterial({
      color: 0x241613,
      roughness: 0.85,
      metalness: 0.05,
    });
    this.inkMat = inkMat;

    // Proportions 1.0 : 0.90 : 1.25 at scale (~0.56m head radius band -> ~1.84m tall)
    // Leg height 0.72, torso height 0.56, head diameter 0.60 -> ~1.88m total.
    const torsoTex = buildTorsoTexture(opts);
    this.torsoMat = new THREE.MeshStandardMaterial({
      map: torsoTex,
      normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      alphaTest: 0.5,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.75,
      metalness: 0.05,
    });
    this.torsoMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.70), this.torsoMat);
    this.torsoMesh.position.set(0, 0.96, 0);
    this.torsoMesh.castShadow = true;
    this.torsoMesh.receiveShadow = true;
    this.bodyGroup.add(this.torsoMesh);

    this.headTextures = buildHeadTextures(opts);
    this.currentExpr = "deadpan";
    this.headMat = new THREE.MeshStandardMaterial({
      map: this.headTextures.deadpan,
      normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      alphaTest: 0.5,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.02,
    });

    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 1.48, 0.01);
    this.headMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), this.headMat);
    this.headMesh.castShadow = true;
    this.headMesh.receiveShadow = true;
    this.headPivot.add(this.headMesh);
    this.bodyGroup.add(this.headPivot);

    // Optional priest gold fillet headband prop (detachable on slam!)
    this.headband = null;
    if (opts.hasHeadband) {
      const bandGeo = new THREE.TorusGeometry(0.24, 0.026, 8, 24);
      const bandMat = new THREE.MeshStandardMaterial({
        color: 0xf4c24d,
        metalness: 0.88,
        roughness: 0.18,
      });
      this.headband = new THREE.Mesh(bandGeo, bandMat);
      this.headband.rotation.x = Math.PI * 0.48;
      this.headband.position.set(0, 0.14, 0.03);
      this.headband.castShadow = true;
      this.headPivot.add(this.headband);
    }

    // Dynamic noodle limb meshes + mittens + L-bend feet
    this.limbRadius = 0.026;
    const mittenGeo = new THREE.SphereGeometry(0.052, 12, 10);
    const footGeo = new THREE.CapsuleGeometry(0.026, 0.09, 4, 8);
    footGeo.rotateZ(Math.PI * 0.5);

    this.handL = new THREE.Mesh(mittenGeo, inkMat);
    this.handR = new THREE.Mesh(mittenGeo, inkMat);
    this.handL.castShadow = true;
    this.handR.castShadow = true;
    this.bodyGroup.add(this.handL, this.handR);

    this.footL = new THREE.Mesh(footGeo, inkMat);
    this.footR = new THREE.Mesh(footGeo, inkMat);
    this.footL.castShadow = true;
    this.footR.castShadow = true;
    this.bodyGroup.add(this.footL, this.footR);

    this.armLMesh = new THREE.Mesh(this._createLimbGeometry(), inkMat);
    this.armRMesh = new THREE.Mesh(this._createLimbGeometry(), inkMat);
    this.legLMesh = new THREE.Mesh(this._createLimbGeometry(), inkMat);
    this.legRMesh = new THREE.Mesh(this._createLimbGeometry(), inkMat);
    for (const lm of [this.armLMesh, this.armRMesh, this.legLMesh, this.legRMesh]) {
      lm.castShadow = true;
      lm.receiveShadow = true;
      lm.frustumCulled = false;
      this.bodyGroup.add(lm);
    }

    // Reusable temp vectors for allocation-free limb updates
    this._p0 = new THREE.Vector3();
    this._p1 = new THREE.Vector3();
    this._p2 = new THREE.Vector3();
    this._pt = new THREE.Vector3();
    this._tan = new THREE.Vector3();
    this._norm = new THREE.Vector3();
    this._bin = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 0, 1);

    // Default rest pose
    this.setPose({});
  }

  _createLimbGeometry(tubularSegs = 10, radialSegs = 6) {
    const geo = new THREE.BufferGeometry();
    const ringVerts = radialSegs + 1;
    const vertCount = (tubularSegs + 1) * ringVerts;
    const pos = new Float32Array(vertCount * 3);
    const norm = new Float32Array(vertCount * 3);
    const indices = [];
    for (let i = 0; i < tubularSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * ringVerts + j;
        const b = (i + 1) * ringVerts + j;
        const c = (i + 1) * ringVerts + (j + 1);
        const d = i * ringVerts + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(norm, 3));
    geo.setIndex(indices);
    geo.userData.tubularSegs = tubularSegs;
    geo.userData.radialSegs = radialSegs;
    return geo;
  }

  setExpression(expr) {
    const tex = this.headTextures[expr] || this.headTextures.deadpan;
    if (this.headMat.map !== tex) {
      this.headMat.map = tex;
      this.headMat.needsUpdate = true;
    }
    this.currentExpr = expr;
  }

  _updateLimbTube(mesh, p0, p1, p2) {
    const geo = mesh.geometry;
    const tubularSegs = geo.userData.tubularSegs;
    const radialSegs = geo.userData.radialSegs;
    const ringVerts = radialSegs + 1;
    const posAttr = geo.getAttribute("position");
    const normAttr = geo.getAttribute("normal");
    const r = this.limbRadius;

    this._p0.set(p0[0], p0[1], p0[2]);
    this._p1.set(p1[0], p1[1], p1[2]);
    this._p2.set(p2[0], p2[1], p2[2]);

    for (let i = 0; i <= tubularSegs; i++) {
      const t = i / tubularSegs;
      const it = 1 - t;
      // Quadratic Bezier point & tangent in place (zero allocations!)
      this._pt
        .set(0, 0, 0)
        .addScaledVector(this._p0, it * it)
        .addScaledVector(this._p1, 2 * it * t)
        .addScaledVector(this._p2, t * t);
      this._tan
        .set(0, 0, 0)
        .addScaledVector(this._p1, 2 * it)
        .addScaledVector(this._p0, -2 * it)
        .addScaledVector(this._p2, 2 * t)
        .addScaledVector(this._p1, -2 * t);
      if (this._tan.lengthSq() < 1e-6) this._tan.set(0, -1, 0);
      else this._tan.normalize();

      this._up.set(Math.abs(this._tan.z) > 0.9 ? 1 : 0, 0, Math.abs(this._tan.z) > 0.9 ? 0 : 1);
      this._norm.crossVectors(this._tan, this._up).normalize();
      this._bin.crossVectors(this._tan, this._norm).normalize();

      for (let j = 0; j <= radialSegs; j++) {
        const ang = (j / radialSegs) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const nx = this._norm.x * ca + this._bin.x * sa;
        const ny = this._norm.y * ca + this._bin.y * sa;
        const nz = this._norm.z * ca + this._bin.z * sa;
        const vIdx = i * ringVerts + j;
        posAttr.setXYZ(vIdx, this._pt.x + nx * r, this._pt.y + ny * r, this._pt.z + nz * r);
        normAttr.setXYZ(vIdx, nx, ny, nz);
      }
    }
    posAttr.needsUpdate = true;
    normAttr.needsUpdate = true;
  }

  /**
   * Deterministic pose setter (safe for any forward/backward seek).
   */
  setPose({
    expression = "deadpan",
    kneel = 0,          // 0 standing, 1 kneeling
    bow = 0,            // 0 upright, 1 theatrical bow
    squashX = 1,
    squashY = 1,
    headTilt = 0,
    headYaw = 0,
    bodyYaw = 0,
    leftHand = [-0.34, 0.74, 0.04],
    leftElbow = [-0.28, 0.94, 0.02],
    rightHand = [0.34, 0.74, 0.04],
    rightElbow = [0.28, 0.94, 0.02],
    headbandOffsetY = 0,
    headbandRotZ = 0,
    flatScaleZ = 1,
  }) {
    this.setExpression(expression);

    const dropY = kneel * 0.36 + bow * 0.14;
    this.bodyGroup.position.set(0, -dropY, 0);
    this.bodyGroup.rotation.set(bow * 0.36, bodyYaw, 0);
    this.bodyGroup.scale.set(squashX, squashY, flatScaleZ);

    this.headPivot.rotation.set(bow * 0.25, headYaw, headTilt);

    if (this.headband) {
      this.headband.position.set(0, 0.14 + headbandOffsetY, 0.03);
      this.headband.rotation.z = headbandRotZ;
    }

    // Left / right arm curves from tunic shoulder anchor
    this._updateLimbTube(this.armLMesh, [-0.18, 1.16, 0.01], leftElbow, leftHand);
    this._updateLimbTube(this.armRMesh, [0.18, 1.16, 0.01], rightElbow, rightHand);
    this.handL.position.set(...leftHand);
    this.handR.position.set(...rightHand);

    // Legs (adjust cleanly when kneeling)
    const hipY = 0.72;
    if (kneel > 0.25) {
      const k = kneel;
      const kneeY = 0.36 * k + 0.38 * (1 - k);
      this._updateLimbTube(this.legLMesh, [-0.11, hipY, 0], [-0.13, kneeY, 0.20 * k], [-0.13, 0.05 + dropY, -0.14 * k]);
      this._updateLimbTube(this.legRMesh, [0.11, hipY, 0], [0.13, kneeY, 0.20 * k], [0.13, 0.05 + dropY, -0.14 * k]);
      this.footL.position.set(-0.14, 0.05 + dropY, -0.18 * k);
      this.footR.position.set(0.14, 0.05 + dropY, -0.18 * k);
    } else {
      this._updateLimbTube(this.legLMesh, [-0.11, hipY, 0], [-0.13, 0.36, 0.01], [-0.13, 0.03, 0.0]);
      this._updateLimbTube(this.legRMesh, [0.11, hipY, 0], [0.13, 0.36, 0.01], [0.13, 0.03, 0.0]);
      this.footL.position.set(-0.17, 0.03, 0.04);
      this.footR.position.set(0.17, 0.03, 0.04);
    }
  }
}
