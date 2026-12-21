import * as THREE from "three";
import { evaluateMechanismState } from "../world/MechanismSimulation.js";

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutCubic(x) {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(x) {
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
}

function lerpVec(a, b, alpha, out = new THREE.Vector3()) {
  out.set(
    a[0] + (b[0] - a[0]) * alpha,
    a[1] + (b[1] - a[1]) * alpha,
    a[2] + (b[2] - a[2]) * alpha
  );
  return out;
}

/**
 * Deterministic 14-beat choreographer mapping elapsed timestamp `t` and timings.json
 * to camera path, safe-zone framing, character poses, facial switches, gag overlays, and captions.
 */
export class DirectorTimeline {
  constructor(world, camera, timings, bokehPass = null) {
    this.world = world;
    this.camera = camera;
    this.timings = timings;
    this.bokehPass = bokehPass;
    this.beatsMap = Object.fromEntries(timings.beats.map((b) => [b.id, b]));
    this._camPos = new THREE.Vector3();
    this._lookAt = new THREE.Vector3();
    this._focusPt = new THREE.Vector3();
  }

  findBeatAt(t) {
    const beats = this.timings.beats;
    for (let i = 0; i < beats.length; i++) {
      if (t >= beats[i].start && t < beats[i].end) {
        return beats[i];
      }
    }
    return beats[beats.length - 1];
  }

  applyTime(t) {
    const clampedT = Math.max(0, Math.min(this.timings.duration, t));
    const beat = this.findBeatAt(clampedT);
    const u = clamp01((clampedT - beat.start) / Math.max(0.01, beat.duration));
    const eu = easeInOutCubic(u);

    const p = evaluateMechanismState(clampedT, this.timings);
    this.world.applyPhysics(p, clampedT);

    // Reset all optional actors & gags cleanly every frame (zero leak across scrubs!)
    const { priest, skeptic, hero, gags, amphora, winePourMesh } = this.world;
    priest.root.visible = true;
    skeptic.root.visible = false;
    hero.root.visible = false;
    amphora.visible = false;
    winePourMesh.visible = false;
    gags.sweatdrop.visible = false;
    gags.glint.visible = false;
    gags.shockArc.visible = false;
    gags.blueprint.visible = false;
    gags.steamBurst.setState({ visible: false });
    gags.slamDust.setState({ visible: false });

    // Ambient crowd kneeling behavior
    let crowdKneel = 0;
    if (clampedT >= this.beatsMap.B03.start) {
      crowdKneel = easeOutCubic((clampedT - this.beatsMap.B03.start) / 0.85);
    }
    this.world.updateCrowd(crowdKneel, clampedT);

    // Embers active wherever altar fire burns
    gags.updateSparks(clampedT, p.fireHeat, new THREE.Vector3(-1.55, 1.02, 1.15));

    // Default priest pose on portico beside altar
    let priestPose = {
      expression: "smirk",
      leftHand: [-0.34, 0.78, 0.08],
      leftElbow: [-0.32, 0.98, 0.04],
      rightHand: [0.34, 0.78, 0.08],
      rightElbow: [0.32, 0.98, 0.04],
    };

    // Camera choreography (`9:16` safe-zone biased slightly high so hero stays y: 0.22–0.68)
    let dofAperture = 0.0012;
    switch (beat.id) {
      case "B01": {
        // Paradox Hook: Frame 0 shows Priest + Altar + Closed Doors cleanly inside hero band
        priest.root.position.set(0.28, 0, 0.95);
        lerpVec([-0.92, 1.46, 6.35], [-0.32, 1.38, 4.95], eu, this._camPos);
        lerpVec([-0.55, 1.08, 0.50], [-0.38, 1.04, 0.35], eu, this._lookAt);
        this._focusPt.set(-0.20, 1.25, 0.95);
        dofAperture = 0.0018;

        const dropSpark = easeOutCubic(u / 0.35);
        priestPose = {
          expression: u < 0.45 ? "deadpan" : "smirk",
          headTilt: u > 0.5 ? -0.06 : 0.04,
          leftHand: [-0.32 - 0.55 * (1 - dropSpark), 0.92 + 0.16 * (1 - dropSpark), 0.15],
          leftElbow: [-0.44, 1.12, 0.12],
          rightHand: [0.22, 0.98, 0.16],
          rightElbow: [0.35, 0.94, 0.08],
        };
        if (u > 0.48 && u < 0.85) {
          gags.glint.visible = true;
          gags.glint.position.set(0.46, 1.72, 1.12);
          const gs = Math.sin(((u - 0.48) / 0.37) * Math.PI) * 1.1;
          gags.glint.scale.setScalar(Math.max(0.05, gs));
          gags.glint.rotation.z = u * 2.5;
        }
        break;
      }

      case "B02": {
        // Pedestal rise + gentle pull out as towering bronze doors swing wide
        priest.root.position.set(-0.68, 0, 1.25);
        lerpVec([-0.25, 1.08, 5.0], [0.05, 1.88, 7.3], eu, this._camPos);
        lerpVec([-0.05, 1.35, -0.2], [0.0, 1.32, -0.5], eu, this._lookAt);
        this._focusPt.set(0, 1.55, -0.5);
        priestPose = {
          expression: "smirk",
          leftHand: [0.05, 0.94, 0.14],
          leftElbow: [-0.28, 0.96, 0.08],
          rightHand: [-0.08, 0.92, 0.16],
          rightElbow: [0.28, 0.96, 0.08],
        };
        break;
      }

      case "B03": {
        // Crane Pull-Out down temple steps showing 24 kneeling citizens + smug priest
        priest.root.position.set(0.25, 0, 0.85);
        lerpVec([0.1, 2.05, 7.6], [0.55, 2.85, 12.2], eu, this._camPos);
        lerpVec([0.0, 0.95, 1.0], [0.0, 0.32, 2.5], eu, this._lookAt);
        this._focusPt.set(0.15, 0.5, 2.5);
        priestPose = {
          expression: u > 0.55 ? "bliss" : "deadpan",
          headTilt: u > 0.55 ? -0.08 : 0.0,
          leftHand: [-0.30, 0.72, 0.06],
          leftElbow: [-0.28, 0.95, 0.04],
          rightHand: [0.30, 0.72, 0.06],
          rightElbow: [0.28, 0.95, 0.04],
        };
        gags.sweatdrop.visible = true;
        gags.sweatdrop.position.set(0.85, -0.15 - ((u * 2.0) % 1) * 0.25, 4.1);
        gags.sweatdrop.lookAt(this._camPos);
        break;
      }

      case "B04": {
        // Lateral Truck Wipe past column onto Engineer Hero + compact glowing PNEUMATICA scroll
        priest.root.position.set(-0.65, 0, 0.85);
        hero.root.visible = true;
        hero.root.position.set(1.82, 0, 1.55);
        lerpVec([-0.25, 1.44, 5.6], [1.26, 1.38, 7.15], eu, this._camPos);
        lerpVec([0.0, 1.10, 0.9], [1.20, 1.02, 1.35], eu, this._lookAt);
        this._focusPt.set(1.45, 1.20, 1.55);

        hero.setPose({
          expression: "smirk",
          headTilt: 0.06,
          leftHand: [-0.52, 0.98, 0.14],
          leftElbow: [-0.38, 0.96, 0.08],
          rightHand: [0.25, 0.62, 0.18],
          rightElbow: [0.36, 0.86, 0.10],
        });

        gags.blueprint.visible = true;
        gags.blueprint.position.set(0.68, 1.22, 1.72);
        const bpScale = Math.min(1, easeOutCubic(u / 0.35));
        gags.blueprint.scale.setScalar(Math.max(0.05, bpScale));
        gags.blueprint.lookAt(this._camPos);
        break;
      }

      case "B05": {
        // Pedestal Descend straight below marble floor apron into altar firebox chamber
        hero.root.visible = true;
        hero.root.position.set(2.55, 0, 1.25);
        hero.setPose({ expression: "deadpan", leftHand: [-0.35, 0.75, 0.1], rightHand: [0.35, 0.75, 0.1] });
        lerpVec([-0.75, 1.45, 6.8], [-0.95, -1.65, 6.6], eu, this._camPos);
        lerpVec([-1.25, 0.25, 0.8], [-1.35, -1.55, 0.45], eu, this._lookAt);
        this._focusPt.set(-1.45, -1.45, 0.55);
        break;
      }

      case "B06": {
        // Push In tracking glowing copper thermal air pipe
        lerpVec([-1.15, -2.25, 6.1], [-0.82, -3.15, 4.45], eu, this._camPos);
        lerpVec([-1.25, -2.55, 0.4], [-0.95, -3.25, 0.3], eu, this._lookAt);
        this._focusPt.set(-1.0, -3.0, 0.35);
        dofAperture = 0.0022;
        break;
      }

      case "B07": {
        // Quarter Orbit directly facing open +Z cutaway sphere w/ Voronoi caustics
        const ang = -0.22 + 0.48 * eu;
        const rad = 3.85;
        this._camPos.set(-0.42 + Math.sin(ang) * rad, -4.92 + 0.10 * eu, 0.20 + Math.cos(ang) * rad);
        this._lookAt.set(-0.42, -5.08, 0.20);
        this._focusPt.set(-0.45, -5.10, 0.20);
        dofAperture = 0.0018;
        break;
      }

      case "B08": {
        // Follow Pedestal Down matching sinking bronze counterweight bucket (`0 -> 450 KG`)
        const trackY = -4.25 - 1.95 * eu;
        lerpVec([1.45, -3.65, 5.2], [1.62, -5.65, 5.05], eu, this._camPos);
        this._lookAt.set(1.95, trackY, 0.1);
        this._focusPt.set(1.62, trackY, 0.25);
        break;
      }

      case "B09": {
        // Crane Rise up vertical spinning brass hinge shafts into swinging doors
        lerpVec([0.0, -2.45, 6.2], [0.0, 1.52, 7.2], eu, this._camPos);
        lerpVec([0.0, -1.65, -0.8], [0.0, 1.25, -0.8], eu, this._lookAt);
        this._focusPt.set(0, -0.4 + 2.0 * eu, -0.85);
        break;
      }

      case "B10": {
        // Symmetrical Split-Level Wide Showing Entire 2-Tier Steam Temple Machine
        priest.root.position.set(0.32, 0, 0.85);
        priestPose = {
          expression: "bliss",
          leftHand: [-0.62, 1.38, 0.14],
          leftElbow: [-0.45, 1.15, 0.08],
          rightHand: [0.62, 1.38, 0.14],
          rightElbow: [0.45, 1.15, 0.08],
        };
        hero.root.visible = true;
        hero.root.position.set(-2.05, -7.82, 0.85);
        hero.setPose({
          expression: "smirk",
          rightHand: [0.48, 1.32, 0.14],
          rightElbow: [0.35, 1.12, 0.08],
        });
        lerpVec([0.0, -0.95, 13.6], [0.0, -1.25, 15.8], eu, this._camPos);
        this._lookAt.set(0.0, -1.75, 0.0);
        this._focusPt.set(0.0, -1.5, 0.4);
        dofAperture = 0.0005;
        break;
      }

      case "B11": {
        // Fast Push In on Cranky Neighbor coughing & dumping wine on altar fire (full silhouette safe inside frame!)
        priest.root.visible = false;
        skeptic.root.visible = true;
        skeptic.root.position.set(-2.38, 0, 1.25);
        amphora.visible = true;

        const douseProg = clamp01((clampedT - this.timings.events.douseTime + 0.55) / 0.85);
        const isDousing = clampedT >= this.timings.events.douseTime - 0.12;
        skeptic.setPose({
          expression: douseProg < 0.35 ? "rage" : "deadpan",
          headTilt: douseProg < 0.35 ? -0.10 : 0.03,
          leftHand: [0.34, 1.06 + 0.16 * douseProg, 0.14],
          leftElbow: [0.05, 1.02, 0.14],
          rightHand: [0.48, 1.12 + 0.18 * douseProg, 0.08],
          rightElbow: [0.28, 1.08, 0.08],
        });
        // Position amphora cleanly in skeptic's hands tilting over altar coals
        const tilt = Math.min(1.65, douseProg * 2.1);
        amphora.position.set(-1.90 + 0.22 * douseProg, 1.25 + 0.18 * Math.sin(douseProg * Math.PI), 1.18);
        amphora.rotation.set(0, 0, -tilt);

        if (isDousing && douseProg < 0.95) {
          winePourMesh.visible = true;
          winePourMesh.position.set(-1.58, 1.12, 1.15);
          const steamP = clamp01((clampedT - this.timings.events.douseTime) / 1.15);
          gags.steamBurst.group.position.set(-1.55, 1.16, 1.18);
          gags.steamBurst.setState({
            visible: true,
            progress: steamP,
            spread: 0.95,
            opacity: Math.max(0, 1 - steamP * 0.9),
          });
        }

        // Restrained handheld cough shake early, sharp settle at douse
        const coughShake = u < 0.42 ? Math.sin(clampedT * 42) * 0.045 : 0;
        lerpVec([-2.25, 1.48, 6.45], [-1.92, 1.44, 5.55], easeOutCubic(Math.min(1, u * 1.4)), this._camPos);
        this._camPos.x += coughShake;
        this._lookAt.set(-1.95, 1.04, 1.15);
        this._focusPt.set(-1.90, 1.20, 1.18);
        break;
      }

      case "B12": {
        // Fast Dive back into icy cobalt crypt as vacuum sucks water back up siphon
        lerpVec([-0.4, -3.2, 6.5], [0.15, -4.75, 5.1], eu, this._camPos);
        lerpVec([-0.25, -4.2, 0.2], [-0.10, -4.85, 0.25], eu, this._lookAt);
        this._focusPt.set(-0.2, -4.85, 0.22);
        dofAperture = 0.0020;
        break;
      }

      case "B13": {
        // Whip Pedestal Upwards chasing rocketing bucket, falling counterweight, and spinning reverse axles
        lerpVec([0.15, -4.65, 8.15], [0.05, -2.35, 8.25], easeOutCubic(u), this._camPos);
        lerpVec([0.10, -4.45, 0.0], [0.05, -2.45, -0.35], easeOutCubic(u), this._lookAt);
        this._focusPt.set(0.15, -3.5 + 1.5 * u, -0.2);
        break;
      }

      case "B14":
      default: {
        // Locked Static Eye-Level Hold right on Priest bowing in threshold -> SLAM!
        const slamT = this.timings.events.slamTime;
        const panicStart = slamT - 0.56;
        const slammed = clampedT >= slamT;
        const post = p.afterSlam;

        priest.root.position.set(0.0, 0, -0.82);
        skeptic.root.visible = true;
        skeptic.root.position.set(-0.98, 0, 1.65);
        amphora.visible = true;
        amphora.position.set(-0.66, 0.78, 1.72);
        amphora.rotation.set(0, 0, 0.10);
        skeptic.setPose({
          expression: "deadpan",
          headYaw: 0.28,
          leftHand: [-0.30, 0.72, 0.06],
          leftElbow: [-0.28, 0.94, 0.04],
          rightHand: [0.32, 1.08, 0.12],
          rightElbow: [0.28, 0.95, 0.08],
        });

        if (!slammed && clampedT < panicStart) {
          // Theatrical bowing arms outstretched!
          priestPose = {
            expression: "bliss",
            bow: 0.85,
            leftHand: [-0.72, 1.18, 0.22],
            leftElbow: [-0.48, 1.05, 0.12],
            rightHand: [0.72, 1.18, 0.22],
            rightElbow: [0.48, 1.05, 0.12],
          };
        } else if (!slammed) {
          // Panic realization: O_O shock + sweatdrop right before slabs crush in
          priestPose = {
            expression: "shock",
            bow: 0.25,
            squashX: 0.96,
            squashY: 1.05,
            leftHand: [-0.55, 1.38, 0.15],
            leftElbow: [-0.42, 1.12, 0.10],
            rightHand: [0.55, 1.38, 0.15],
            rightElbow: [0.42, 1.12, 0.10],
          };
          gags.sweatdrop.visible = true;
          gags.sweatdrop.position.set(0.42, 1.72, -0.68);
          gags.sweatdrop.lookAt(this._camPos);
        } else {
          // CLIMAX SLAM! Flattened between 3-ton bronze doors, headband pops skyward!
          const popApex = Math.sin(Math.min(1, post / 0.72) * Math.PI) * 1.45;
          const stickDrop = post > 0.72 ? 1.45 * Math.exp(-(post - 0.72) * 3.0) : popApex;
          priestPose = {
            expression: "clench",
            flatScaleZ: 0.45,
            squashX: 0.82,
            squashY: 1.12,
            headbandOffsetY: stickDrop,
            headbandRotZ: post * 9.5,
            leftHand: [-0.42, 1.32, 0.26],
            leftElbow: [-0.32, 1.12, 0.20],
            rightHand: [0.42, 1.32, 0.26],
            rightElbow: [0.32, 1.12, 0.20],
          };

          // Radial shock arc & low side cel dust burst (keeps squashed Priest face crisp!)
          if (post < 0.75) {
            gags.shockArc.visible = true;
            gags.shockArc.position.set(0, 1.45, -0.58);
            const arcScale = 0.72 + post * 2.0;
            gags.shockArc.scale.setScalar(arcScale);
            gags.shockArc.material.opacity = Math.max(0, 1 - post / 0.75);
          }
          const dustP = clamp01(post / 0.95);
          if (dustP < 1) {
            gags.slamDust.group.position.set(0, 0.35, -1.18);
            gags.slamDust.setState({
              visible: true,
              progress: dustP,
              spread: 1.55,
              opacity: Math.max(0, 0.78 * (1 - dustP)),
            });
          }
        }

        const impactShakeY = slammed ? Math.sin(post * 54) * 0.085 * p.slamShock : 0;
        const impactShakeX = slammed ? Math.cos(post * 41) * 0.045 * p.slamShock : 0;
        this._camPos.set(-0.20 + impactShakeX, 1.46 + impactShakeY, 6.35);
        this._lookAt.set(-0.24, 0.96, 0.35);
        this._focusPt.set(0.0, 1.25, -0.4);
        dofAperture = 0.0010;
        break;
      }
    }

    priest.setPose(priestPose);

    // Apply atmospheric twilight vs cool cobalt crypt fog cleanly (`material.fog = true` default)
    if (p.cutaway > 0.4) {
      this.world.scene.fog.color.setHex(0x131d38);
      this.world.scene.fog.density = 0.022;
    } else {
      this.world.scene.fog.color.setHex(0x1d2b4c);
      this.world.scene.fog.density = 0.015;
    }

    this.camera.position.copy(this._camPos);
    this.camera.lookAt(this._lookAt);
    this.camera.updateMatrixWorld();

    if (this.bokehPass) {
      this.bokehPass.uniforms.focus.value = this.camera.position.distanceTo(this._focusPt);
      this.bokehPass.uniforms.aperture.value = dofAperture;
    }

    return { beat, physics: p };
  }
}
