import * as THREE from "three";

/**
 * 1930s Stylized 2D Gag Overlays & Cel VFX:
 * - Cyan Sweatdrop, 4-pt Star Glint, Coffee Steam Curl
 * - Weight Stamp (`11,000 TONS`), `OCCUPIED` problem stamp, `OCT->NOV 1930` Time-Lapse Calendar
 * - Trailing Movement Arrows (`52 FT SOUTH`, `90° TURN`, `100 FT WEST`)
 * - 2-tone cel steam & HDR steel-jack sparks (`InstancedMesh`)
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
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStarGlintTexture() {
  const c = document.createElement("canvas");
  c.width = 192;
  c.height = 192;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#FFF7CC";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? 84 : 16;
    const a = (i * Math.PI) / 4;
    const x = 96 + Math.cos(a) * r;
    const y = 96 + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBadgeTexture(line1, line2, bg = "#B8322A", border = "#2C1A16", fg = "#FFFFFF") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(14, 14, 484, 228, 22);
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = border;
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  const line1Px = line1.length > 11 ? 50 : 68;
  const line2Px = line2.length > 16 ? 32 : 38;
  ctx.font = `900 ${line1Px}px 'Segoe UI', sans-serif`;
  ctx.fillText(line1, 256, 118, 456);
  ctx.font = `800 ${line2Px}px 'Segoe UI', sans-serif`;
  ctx.fillStyle = "#FFE194";
  ctx.fillText(line2, 256, 186, 456);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCalendarTextures() {
  const entries = [
    ["OCT 1930", "14"],
    ["OCT 1930", "28"],
    ["NOV 1930", "14"],
  ];
  return entries.map(([mon, day]) => {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 384;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#EFEAE0";
    ctx.beginPath();
    ctx.roundRect(12, 12, 296, 360, 20);
    ctx.fill();
    ctx.fillStyle = "#B8322A";
    ctx.fillRect(18, 18, 284, 96);
    ctx.strokeStyle = "#2C1A16";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.roundRect(12, 12, 296, 360, 20);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.font = "900 42px 'Segoe UI', sans-serif";
    ctx.fillText(mon, 160, 82);

    ctx.fillStyle = "#1E1A18";
    ctx.font = "900 164px 'Segoe UI', sans-serif";
    ctx.fillText(day, 160, 296);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  });
}

function makeMoveTrailTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 512, 512);
  ctx.strokeStyle = "#62E3FF";
  ctx.lineWidth = 14;
  ctx.setLineDash([24, 14]);
  // Path: Start (top-right) -> South -> Turn 90 deg -> West
  ctx.beginPath();
  ctx.moveTo(390, 90);
  ctx.lineTo(390, 310);
  ctx.quadraticCurveTo(390, 390, 310, 390);
  ctx.lineTo(100, 390);
  ctx.stroke();
  ctx.setLineDash([]);

  // Arrow head pointing west
  ctx.fillStyle = "#62E3FF";
  ctx.beginPath();
  ctx.moveTo(64, 390);
  ctx.lineTo(118, 362);
  ctx.lineTo(118, 418);
  ctx.closePath();
  ctx.fill();

  ctx.font = "900 34px 'Segoe UI', sans-serif";
  ctx.fillStyle = "#A9F2FF";
  ctx.textAlign = "center";
  ctx.fillText("52 FT SOUTH", 395, 200);
  ctx.fillText("90° TURN", 345, 445);
  ctx.fillText("100 FT WEST", 190, 355);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class BellGagOverlays {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);

    this.sweatdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.34),
      new THREE.MeshBasicMaterial({ map: makeSweatdropTexture(), transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    this.sweatdrop.visible = false;
    this.group.add(this.sweatdrop);

    this.glint = new THREE.Mesh(
      new THREE.PlaneGeometry(0.45, 0.45),
      new THREE.MeshBasicMaterial({
        map: makeStarGlintTexture(),
        color: new THREE.Color(2.0, 1.85, 1.3),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    this.glint.visible = false;
    this.group.add(this.glint);

    this.weightStamp = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.6),
      new THREE.MeshBasicMaterial({
        map: makeBadgeTexture("11,000 TONS", "BRICK & STEEL"),
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.weightStamp.visible = false;
    this.group.add(this.weightStamp);

    this.problemBadge = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.7),
      new THREE.MeshBasicMaterial({
        map: makeBadgeTexture("SPOT OCCUPIED!", "OLD HQ IN THE WAY", "#B8322A"),
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.problemBadge.visible = false;
    this.group.add(this.problemBadge);

    this.calendarTextures = makeCalendarTextures();
    this.calendarMat = new THREE.MeshBasicMaterial({
      map: this.calendarTextures[0],
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.calendar = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.35), this.calendarMat);
    this.calendar.visible = false;
    this.group.add(this.calendar);

    this.moveTrail = new THREE.Mesh(
      new THREE.PlaneGeometry(14.5, 14.5),
      new THREE.MeshBasicMaterial({
        map: makeMoveTrailTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.92,
        side: THREE.DoubleSide,
      })
    );
    this.moveTrail.rotation.x = -Math.PI * 0.5;
    this.moveTrail.position.set(-3.4, 0.06, 2.2);
    this.moveTrail.visible = false;
    this.group.add(this.moveTrail);

    // 2-tone coffee steam puff curls above ceramic coffee mug
    this.coffeeSteamGroup = new THREE.Group();
    const puffGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const puffMat = new THREE.MeshBasicMaterial({ color: 0xeaf0f7, transparent: true, opacity: 0.72, depthWrite: false });
    this.coffeePuffs = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(puffGeo, puffMat);
      this.coffeeSteamGroup.add(m);
      this.coffeePuffs.push(m);
    }
    this.coffeeSteamGroup.visible = false;
    this.group.add(this.coffeeSteamGroup);

    // HDR friction sparks on steel screw jacks (InstancedMesh, linear HDR > 1.4)
    this.sparkCount = 24;
    const sparkGeo = new THREE.PlaneGeometry(0.05, 0.22);
    this.sparkMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.4, 1.4, 0.35),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.sparks = new THREE.InstancedMesh(sparkGeo, this.sparkMat, this.sparkCount);
    this.sparks.frustumCulled = false;
    this.sparks.visible = false;
    this.group.add(this.sparks);
    this._dummy = new THREE.Object3D();
  }

  updateSparks(t, active, origin) {
    this.sparks.visible = active > 0.02;
    if (!this.sparks.visible) return;
    this.sparkMat.opacity = active;
    for (let i = 0; i < this.sparkCount; i++) {
      const seed = (i * 0.61803) % 1;
      const life = (t * (1.8 + (i % 4) * 0.3) + seed * 3) % 1;
      const ang = i * 2.1;
      this._dummy.position.set(
        origin.x + Math.cos(ang) * life * 0.65,
        origin.y + Math.sin(life * Math.PI) * 0.45,
        origin.z + Math.sin(ang) * life * 0.45
      );
      this._dummy.rotation.set(0, 0, ang);
      this._dummy.scale.setScalar((1 - life) * active);
      this._dummy.updateMatrix();
      this.sparks.setMatrixAt(i, this._dummy.matrix);
    }
    this.sparks.instanceMatrix.needsUpdate = true;
  }

  updateCoffeeSteam(t, worldOrigin) {
    this.coffeeSteamGroup.visible = true;
    this.coffeeSteamGroup.position.copy(worldOrigin);
    for (let i = 0; i < this.coffeePuffs.length; i++) {
      const life = (t * 0.65 + i * 0.25) % 1;
      const m = this.coffeePuffs[i];
      m.position.set(Math.sin(t * 2.5 + i * 1.4) * 0.04, 0.06 + life * 0.32, 0);
      m.scale.setScalar(0.55 + Math.sin(life * Math.PI) * 0.65);
    }
  }
}
