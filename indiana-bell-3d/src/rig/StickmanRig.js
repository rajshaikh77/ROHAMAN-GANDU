import * as THREE from "three";
import { createCardNormalMap } from "../utils/InkHelpers.js";

/**
 * 1930s Hybrid 2.5D Stickman Rig (`1.0 : 0.90 : 1.25` proportions, matte #EAE4D8 faces,
 * #2C1A16 8px outlines, discrete facial expression swaps, allocation-free Bezier noodle limbs,
 * plus 1930s variants: Office Guy w/ tie, Switchboard Operator w/ headset, Jack Crew w/ flat cap).
 */

let _sharedNormalMap = null;
function getCardNormalMap() {
  if (!_sharedNormalMap) {
    _sharedNormalMap = createCardNormalMap(128, 0.48);
  }
  return _sharedNormalMap;
}

const EXPRESSIONS = ["deadpan", "smirk", "bliss", "shock", "clench", "strain", "drowsy"];

function drawHairAndHeadBase(ctx, size, opts) {
  const cx = size * 0.5;
  const cy = size * 0.54;
  const rx = size * 0.34;
  const ry = size * 0.31;

  ctx.fillStyle = opts.faceColor || "#EAE4D8";
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  const cheekGrad = ctx.createRadialGradient(cx - rx * 0.25, cy - ry * 0.2, rx * 0.15, cx, cy, rx);
  cheekGrad.addColorStop(0, "rgba(255,255,255,0)");
  cheekGrad.addColorStop(0.75, "rgba(0,0,0,0)");
  cheekGrad.addColorStop(1, "rgba(44,26,22,0.12)");
  ctx.fillStyle = cheekGrad;
  ctx.fill();

  ctx.fillStyle = opts.hairColor || "#241916";
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 14;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (opts.hairStyle === "operator") {
    // 1930s wavy bob silhouette
    ctx.beginPath();
    ctx.moveTo(cx - rx * 1.02, cy + ry * 0.25);
    ctx.bezierCurveTo(cx - rx * 1.08, cy - ry * 1.2, cx + rx * 1.08, cy - ry * 1.2, cx + rx * 1.02, cy + ry * 0.25);
    ctx.quadraticCurveTo(cx + rx * 0.55, cy - ry * 0.52, cx, cy - ry * 0.44);
    ctx.quadraticCurveTo(cx - rx * 0.55, cy - ry * 0.52, cx - rx * 1.02, cy + ry * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#6F5043";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx - rx * 0.1, cy - ry * 0.56, rx * 0.42, Math.PI * 1.18, Math.PI * 1.65);
    ctx.stroke();
  } else if (opts.hairStyle === "crew") {
    // 1930s laborer tweed flat cap + visor
    ctx.fillStyle = "#5F4D3D";
    ctx.beginPath();
    ctx.ellipse(cx, cy - ry * 0.72, rx * 1.02, ry * 0.48, -0.05, Math.PI * 0.92, Math.PI * 2.08);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#3E3024";
    ctx.beginPath();
    ctx.ellipse(cx + rx * 0.35, cy - ry * 0.46, rx * 0.78, ry * 0.16, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Clean 1930s office guy side-parted hair
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.96, cy - ry * 0.16);
    ctx.bezierCurveTo(cx - rx * 0.95, cy - ry * 1.18, cx + rx * 0.98, cy - ry * 1.15, cx + rx * 0.96, cy - ry * 0.16);
    ctx.quadraticCurveTo(cx + rx * 0.42, cy - ry * 0.55, cx - rx * 0.15, cy - ry * 0.42);
    ctx.quadraticCurveTo(cx - rx * 0.58, cy - ry * 0.62, cx - rx * 0.96, cy - ry * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#6C4E41";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx + rx * 0.08, cy - ry * 0.56, rx * 0.36, Math.PI * 1.25, Math.PI * 1.72);
    ctx.stroke();
  }

  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (opts.hairStyle === "operator") {
    // Brass headset headband arc + side earcups
    ctx.strokeStyle = "#2C1A16";
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.arc(cx, cy - 6, rx * 1.07, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.fillStyle = "#D49B4E";
    ctx.beginPath();
    ctx.roundRect(cx - rx * 1.14, cy - 20, 22, 42, 8);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.stroke();
  }
}

function drawFaceExpression(ctx, size, expr) {
  const cx = size * 0.5;
  const cy = size * 0.56;
  const eyeDX = 42;
  const eyeY = cy - 10;

  ctx.strokeStyle = "#1A1A1A";
  ctx.fillStyle = "#1A1A1A";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (expr === "deadpan") {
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
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(ex - 16, eyeY - 20);
      ctx.lineTo(ex + 16, sx < 0 ? eyeY - 24 : eyeY - 17);
      ctx.stroke();
    }
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 44);
    ctx.lineTo(cx + 22, cy + 42);
    ctx.stroke();
  } else if (expr === "smirk") {
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx - eyeDX, eyeY + 4, 15, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + eyeDX, eyeY + 4, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 20, cy + 40);
    ctx.quadraticCurveTo(cx + 8, cy + 52, cx + 28, cy + 32);
    ctx.stroke();
  } else if (expr === "bliss") {
    ctx.lineWidth = 9;
    for (const sx of [-1, 1]) {
      const ex = cx + sx * eyeDX;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 10, 17, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy + 32, 24, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  } else if (expr === "shock") {
    for (const sx of [-1, 1]) {
      const ex = cx + sx * (eyeDX + 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.ellipse(ex, eyeY - 2, 23, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.fillStyle = "#1A1A1A";
      ctx.beginPath();
      ctx.arc(ex, eyeY, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#2C1A16";
    ctx.beginPath();
    ctx.ellipse(cx, cy + 52, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === "clench" || expr === "strain") {
    ctx.lineWidth = 9;
    if (expr === "strain") {
      // > < squint eyes straining with screw jack
      ctx.beginPath();
      ctx.moveTo(cx - eyeDX - 14, eyeY - 10);
      ctx.lineTo(cx - eyeDX + 10, eyeY + 2);
      ctx.lineTo(cx - eyeDX - 14, eyeY + 14);
      ctx.moveTo(cx + eyeDX + 14, eyeY - 10);
      ctx.lineTo(cx + eyeDX - 10, eyeY + 2);
      ctx.lineTo(cx + eyeDX + 14, eyeY + 14);
      ctx.stroke();
    } else {
      for (const sx of [-1, 1]) {
        const ex = cx + sx * eyeDX;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(ex, eyeY - 2, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#1A1A1A";
        ctx.beginPath();
        ctx.arc(ex, eyeY - 2, 5, 0, Math.PI * 2);
        ctx.fill();
      }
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
  } else {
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
    drawHairAndHeadBase(ctx, size, opts);
    drawFaceExpression(ctx, size, expr);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    map[expr] = tex;
  }
  return map;
}

function buildTorsoTexture({ shirtColor = "#4F95C9", tieColor = "#B83A32", beltColor = "#2C1A16", vestColor = null }) {
  const size = 384;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  ctx.fillStyle = shirtColor;
  ctx.strokeStyle = "#2C1A16";
  ctx.lineWidth = 15;
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(cx - 70, 48);
  ctx.quadraticCurveTo(cx, 28, cx + 70, 48);
  ctx.lineTo(cx + 88, 336);
  ctx.quadraticCurveTo(cx, 354, cx - 88, 336);
  ctx.closePath();
  ctx.fill();

  if (vestColor) {
    ctx.fillStyle = vestColor;
    ctx.fillRect(cx - 72, 68, 50, 260);
    ctx.fillRect(cx + 22, 68, 50, 260);
  }

  if (tieColor) {
    // Crisp 1930s collared shirt + necktie
    ctx.fillStyle = "#EDE8DF";
    ctx.beginPath();
    ctx.moveTo(cx - 32, 44);
    ctx.lineTo(cx, 84);
    ctx.lineTo(cx + 32, 44);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = tieColor;
    ctx.beginPath();
    ctx.moveTo(cx - 12, 74);
    ctx.lineTo(cx + 12, 74);
    ctx.lineTo(cx + 18, 224);
    ctx.lineTo(cx, 250);
    ctx.lineTo(cx - 18, 224);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  // Trousers waist belt
  ctx.fillStyle = beltColor;
  ctx.fillRect(cx - 82, 268, 164, 68);
  ctx.lineWidth = 7;
  ctx.strokeRect(cx - 82, 268, 164, 68);

  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(cx - 70, 48);
  ctx.quadraticCurveTo(cx, 28, cx + 70, 48);
  ctx.lineTo(cx + 88, 336);
  ctx.quadraticCurveTo(cx, 354, cx - 88, 336);
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

export class StickmanRig {
  constructor(opts = {}) {
    this.root = new THREE.Group();
    this.root.name = opts.name || "stickman";
    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    const normalMap = getCardNormalMap();
    const inkMat = new THREE.MeshBasicMaterial({
      color: 0x1e1412,
    });
    this.inkMat = inkMat;

    this.torsoMat = new THREE.MeshStandardMaterial({
      map: buildTorsoTexture(opts),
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

    this._p0 = new THREE.Vector3();
    this._p1 = new THREE.Vector3();
    this._p2 = new THREE.Vector3();
    this._pt = new THREE.Vector3();
    this._tan = new THREE.Vector3();
    this._norm = new THREE.Vector3();
    this._bin = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 0, 1);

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
      this._pt.set(0, 0, 0).addScaledVector(this._p0, it * it).addScaledVector(this._p1, 2 * it * t).addScaledVector(this._p2, t * t);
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

  setPose({
    expression = "deadpan",
    sit = 0,
    squashX = 1,
    squashY = 1,
    headTilt = 0,
    headYaw = 0,
    bodyYaw = 0,
    leftHand = [-0.34, 0.78, 0.05],
    leftElbow = [-0.28, 0.96, 0.03],
    rightHand = [0.34, 0.78, 0.05],
    rightElbow = [0.28, 0.96, 0.03],
  }) {
    this.setExpression(expression);
    const dropY = sit * 0.28;
    this.bodyGroup.position.set(0, -dropY, 0);
    this.bodyGroup.rotation.set(0, bodyYaw, 0);
    this.bodyGroup.scale.set(squashX, squashY, 1);
    this.headPivot.rotation.set(0, headYaw, headTilt);

    this._updateLimbTube(this.armLMesh, [-0.18, 1.16, 0.01], leftElbow, leftHand);
    this._updateLimbTube(this.armRMesh, [0.18, 1.16, 0.01], rightElbow, rightHand);
    this.handL.position.set(...leftHand);
    this.handR.position.set(...rightHand);

    if (sit > 0.25) {
      this._updateLimbTube(this.legLMesh, [-0.11, 0.72, 0], [-0.13, 0.65, 0.34], [-0.13, 0.32, 0.36]);
      this._updateLimbTube(this.legRMesh, [0.11, 0.72, 0], [0.13, 0.65, 0.34], [0.13, 0.32, 0.36]);
      this.footL.position.set(-0.15, 0.32, 0.40);
      this.footR.position.set(0.15, 0.32, 0.40);
    } else {
      this._updateLimbTube(this.legLMesh, [-0.11, 0.72, 0], [-0.13, 0.36, 0.01], [-0.13, 0.03, 0.0]);
      this._updateLimbTube(this.legRMesh, [0.11, 0.72, 0], [0.13, 0.36, 0.01], [0.13, 0.03, 0.0]);
      this.footL.position.set(-0.17, 0.03, 0.04);
      this.footR.position.set(0.17, 0.03, 0.04);
    }
  }
}
