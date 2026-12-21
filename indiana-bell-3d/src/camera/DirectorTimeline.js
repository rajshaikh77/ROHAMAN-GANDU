import * as THREE from "three";
import { evaluateBuildingState } from "../world/MoveSimulation.js";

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
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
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

    const s = evaluateBuildingState(clampedT, this.timings);
    this.world.applyState(s, clampedT);
    // Ensure building world matrix is current BEFORE localToWorld camera placements!
    this.world.buildingGroup.updateMatrixWorld(true);

    const { worker, operator, crewA, walker, gags, jacksGroup, jackLever, rotaryHandset, coffeeMug, f4Back } = this.world;
    f4Back.visible = true;
    jacksGroup.visible = false;
    crewA.root.visible = false;
    walker.root.visible = false;
    gags.sweatdrop.visible = false;
    gags.glint.visible = false;
    gags.weightStamp.visible = false;
    gags.problemBadge.visible = false;
    gags.calendar.visible = false;
    gags.moveTrail.visible = false;
    gags.coffeeSteamGroup.visible = false;
    gags.updateSparks(clampedT, 0, new THREE.Vector3());

    // Default coffee mug & phone handset resting on Floor 4 desk
    coffeeMug.position.set(-0.34, 6.46, 0.85);
    rotaryHandset.position.set(0.36, 6.53, 0.85);
    rotaryHandset.rotation.set(0, 0, Math.PI * 0.5);

    // Default seated Office Guy sipping coffee peacefully in Floor 4
    let workerPose = {
      expression: "deadpan",
      sit: 1,
      headYaw: 0,
      leftHand: [-0.30, 6.48 - 5.75, 0.72],
      leftElbow: [-0.32, 6.56 - 5.75, 0.38],
      rightHand: [0.30, 6.42 - 5.75, 0.62],
      rightElbow: [0.32, 6.54 - 5.75, 0.34],
    };

    // Rapid plugging arms for Floor 3 Switchboard Operator
    const plugOsc = Math.sin(clampedT * 10.5);
    let operatorPose = {
      expression: "deadpan",
      sit: 1,
      bodyYaw: Math.PI, // facing -Z switchboard rack
      leftHand: [-0.32, 1.05 + 0.16 * plugOsc, -0.34],
      leftElbow: [-0.28, 0.96, -0.15],
      rightHand: [0.32, 1.05 - 0.16 * plugOsc, -0.34],
      rightElbow: [0.28, 0.96, -0.15],
    };

    let dofAperture = 0.0005;

    switch (beat.id) {
      case "B01": {
        // Paradox Hook: Low-angle reveal of whole 8-story building lifted & turning sideways!
        lerpVec([7.4, 4.4, 17.8], [5.8, 5.4, 14.2], eu, this._camPos);
        lerpVec([0.0, 4.8, 0.2], [0.0, 5.4, 0.2], eu, this._lookAt);
        this._focusPt.set(0, 5.5, 0);
        // Guy lifting mug inside visible Floor 4 bay
        const sip = Math.sin(u * Math.PI);
        coffeeMug.position.set(-0.22, 6.48 + 0.34 * sip, 0.62 - 0.25 * sip);
        workerPose = {
          expression: "bliss",
          sit: 1,
          leftHand: [-0.24, 0.75 + 0.34 * sip, 0.60 - 0.25 * sip],
          leftElbow: [-0.30, 0.85, 0.28],
          rightHand: [0.28, 0.70, 0.55],
          rightElbow: [0.32, 0.82, 0.25],
        };
        break;
      }

      case "B02": {
        // Inside Floor 4 Office (`f4Back` hidden): Guy framed cleanly screen-right, MERIDIAN ST framed clear in left window!
        f4Back.visible = false;
        this._tmpA.set(0.38, 7.02, -2.48);
        this._tmpB.set(0.42, 6.96, -2.28);
        this._camPos.lerpVectors(
          this.world.buildingGroup.localToWorld(this._tmpA.clone()),
          this.world.buildingGroup.localToWorld(this._tmpB.clone()),
          eu
        );
        this._lookAt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.42, 6.68, 3.8)));
        this._focusPt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.20, 6.75, 0.8)));
        dofAperture = 0.0004;

        const sip = 0.5 + 0.5 * Math.sin(u * Math.PI * 1.4);
        coffeeMug.position.set(-0.26, 6.46 + 0.30 * sip, 0.72 - 0.22 * sip);
        const mugWorld = this.world.buildingGroup.localToWorld(coffeeMug.position.clone());
        gags.updateCoffeeSteam(clampedT, mugWorld);
        workerPose = {
          expression: "bliss",
          sit: 1,
          headYaw: -0.10,
          leftHand: [-0.26, 0.72 + 0.30 * sip, 0.68 - 0.22 * sip],
          leftElbow: [-0.34, 0.84, 0.35],
          rightHand: [0.28, 0.70, 0.58],
          rightElbow: [0.32, 0.82, 0.28],
        };
        break;
      }

      case "B03": {
        // Crane Pull-Out revealing glowing cyan NEW HQ wireframe rising over lot
        lerpVec([4.8, 4.4, 14.5], [9.2, 8.6, 21.5], eu, this._camPos);
        this._lookAt.set(0.0, 5.8, 0.0);
        this._focusPt.set(0, 6.0, 0);
        break;
      }

      case "B04": {
        // Problem Badge ("SPOT OCCUPIED!") slams cleanly centered inside safe zone
        lerpVec([8.6, 7.4, 17.5], [6.4, 6.2, 15.8], eu, this._camPos);
        this._lookAt.set(0.0, 5.5, 0.0);
        this._focusPt.set(0, 5.5, 0);
        if (clampedT >= this.beatsMap.B04.segments[1].speechStart - 0.1) {
          gags.problemBadge.visible = true;
          const pProg = easeOutCubic((clampedT - this.beatsMap.B04.segments[1].speechStart + 0.1) / 0.35);
          gags.problemBadge.position.set(0.65, 5.15, 4.6);
          gags.problemBadge.scale.setScalar(Math.max(0.05, (1.05 - 0.22 * pProg) * 0.65));
          gags.problemBadge.lookAt(this._camPos);
        }
        break;
      }

      case "B05": {
        // Lateral Truck Wipe across Floor 3 Cutaway Switchboard Bay (`facing Operator`)
        // Wait: switchboard rack is at z = -0.65, Operator sits at z = +0.15 facing -Z!
        // Put Operator slightly left/right angled (bodyYaw = PI * 0.85) so face + cord plugging read cleanly from +Z!
        operatorPose.bodyYaw = Math.PI * 0.25;
        operatorPose.expression = "smirk";
        this._tmpA.set(-1.35, 4.78, 5.05);
        this._tmpB.set(1.15, 4.75, 4.85);
        this._camPos.lerpVectors(
          this.world.buildingGroup.localToWorld(this._tmpA.clone()),
          this.world.buildingGroup.localToWorld(this._tmpB.clone()),
          eu
        );
        this._lookAt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.0, 4.48, -0.25)));
        this._focusPt.copy(this._lookAt);
        dofAperture = 0.0014;
        break;
      }

      case "B06": {
        // Low-Angle Pedestal Descend down front wall onto Steel Beams & Rollers (clear of lamppost at x=3.25)
        lerpVec([2.2, 4.4, 10.6], [1.4, 1.05, 7.8], eu, this._camPos);
        lerpVec([0.0, 3.2, 0.5], [0.0, 0.65, 0.4], eu, this._lookAt);
        this._focusPt.set(0, 0.55, 0.5);
        break;
      }

      case "B07": {
        // Slow Low-Angle Truck under steel I-beams + bold "11,000 TONS" weight stamp uncropped
        lerpVec([1.4, 1.15, 8.8], [0.4, 1.30, 9.6], eu, this._camPos);
        this._lookAt.set(0.10, 1.30, 0.4);
        this._focusPt.set(0.2, 1.1, 0.5);
        gags.weightStamp.visible = true;
        const ws = easeOutCubic(Math.min(1, u / 0.35));
        gags.weightStamp.position.set(0.15, 2.05, 3.2);
        gags.weightStamp.scale.setScalar(Math.max(0.05, (1.05 - 0.20 * ws) * 0.64));
        gags.weightStamp.lookAt(this._camPos);
        break;
      }

      case "B08": {
        // Macro Push In on Crew Cranking Red Screw Jacks + HDR friction sparks
        jacksGroup.visible = true;
        crewA.root.visible = true;
        const crank = Math.sin(clampedT * 7.5);
        jackLever.rotation.y = crank * 0.45;
        crewA.setPose({
          expression: "strain",
          headTilt: -0.08 * crank,
          leftHand: [-0.52, 0.72 + 0.12 * crank, -0.05],
          leftElbow: [-0.36, 0.94, 0.02],
          rightHand: [-0.45, 0.65 - 0.12 * crank, 0.12],
          rightElbow: [-0.25, 0.90, 0.08],
        });
        gags.updateSparks(clampedT, 0.95, new THREE.Vector3(2.35, 0.65, 1.05));
        lerpVec([4.8, 1.48, 5.4], [3.85, 1.25, 3.85], eu, this._camPos);
        this._camPos.y += Math.abs(crank) * 0.025; // subtle jack strain tremble
        this._lookAt.set(2.75, 0.82, 0.95);
        this._focusPt.set(2.65, 0.85, 1.05);
        dofAperture = 0.0018;
        break;
      }

      case "B09": {
        // Follow Track along flexible coiled telephone cables & glowing data pulses
        lerpVec([-2.0, 2.25, 6.2], [-4.8, 1.65, 6.9], eu, this._camPos);
        this._lookAt.set(-3.45, 0.45, 1.85);
        this._focusPt.set(-3.45, 0.45, 1.85);
        dofAperture = 0.0014;
        break;
      }

      case "B10": {
        // Elevated Orbit centered on swinging wooden sidewalk bridge + strolling citizen
        walker.root.visible = true;
        const walkZ = 3.1 - 2.6 * ((u * 1.4) % 1);
        walker.root.position.set(0.0, 0.12, walkZ);
        walker.setPose({
          expression: "smirk",
          bodyYaw: Math.PI,
          leftHand: [-0.32, 0.78 + 0.12 * Math.sin(u * 12), 0.1],
          rightHand: [0.32, 0.78 - 0.12 * Math.sin(u * 12), 0.1],
        });
        lerpVec([4.4, 3.8, 9.6], [1.6, 4.2, 10.4], eu, this._camPos);
        this._lookAt.set(0.25, 1.05, 3.0);
        this._focusPt.set(0.25, 1.0, 3.0);
        break;
      }

      case "B11": {
        // High Isometric Tracking Orbit watching 8-story HQ roll 52ft S -> 90° Turn -> 100ft W!
        gags.moveTrail.visible = true;
        const mugWorld = this.world.buildingGroup.localToWorld(coffeeMug.position.clone());
        gags.updateCoffeeSteam(clampedT, mugWorld);
        workerPose = {
          expression: "bliss",
          sit: 1,
          leftHand: [-0.26, 0.96, 0.50],
          leftElbow: [-0.32, 0.86, 0.32],
          rightHand: [0.28, 0.72, 0.55],
        };
        lerpVec([9.2, 13.5, 17.5], [-13.5, 13.8, 19.2], eu, this._camPos);
        this._lookAt.set(s.bldgX * 0.75 - 1.2, 3.6, s.bldgZ + 0.8);
        this._focusPt.set(s.bldgX, 4.5, s.bldgZ);
        dofAperture = 0.0004;
        break;
      }

      case "B12": {
        // Pull-Out Hold beside resting rotated HQ + clean unblocked OCT->NOV 1930 Calendar!
        const calIdx = u < 0.35 ? 0 : u < 0.70 ? 1 : 2;
        gags.calendar.visible = true;
        gags.calendarMat.map = gags.calendarTextures[calIdx];
        gags.calendarMat.needsUpdate = true;
        gags.calendar.position.set(-9.6, 6.8, 7.8);
        gags.calendar.scale.setScalar(0.85);
        lerpVec([-13.2, 7.4, 18.8], [-14.8, 7.9, 20.4], eu, this._camPos);
        this._lookAt.set(-8.2, 5.2, 4.4);
        gags.calendar.lookAt(this._camPos);
        this._focusPt.set(-7.6, 5.4, 4.2);
        break;
      }

      case "B13": {
        // Triumphant Push-In onto Floor 3 Switchboard (`clearly inside open alley, z=3.6`)
        operatorPose.bodyYaw = Math.PI * 0.25;
        operatorPose.expression = "bliss";
        this._tmpA.set(0.65, 4.78, 3.85);
        this._tmpB.set(0.05, 4.74, 3.15);
        this._camPos.lerpVectors(
          this.world.buildingGroup.localToWorld(this._tmpA.clone()),
          this.world.buildingGroup.localToWorld(this._tmpB.clone()),
          eu
        );
        this._lookAt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.0, 4.48, -0.25)));
        this._focusPt.copy(this._lookAt);
        gags.glint.visible = true;
        gags.glint.position.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.42, 5.35, 0.25)));
        gags.glint.scale.setScalar(0.75 + 0.25 * Math.sin(u * Math.PI));
        gags.glint.lookAt(this._camPos);
        break;
      }

      case "B14": {
        // Match-cut framing from B02 (`f4Back` hidden): Guy right, SERVICE ALLEY clearly revealed in left window!
        f4Back.visible = false;
        this._tmpA.set(0.38, 7.00, -2.42);
        this._tmpB.set(0.42, 6.96, -2.28);
        this._camPos.lerpVectors(
          this.world.buildingGroup.localToWorld(this._tmpA.clone()),
          this.world.buildingGroup.localToWorld(this._tmpB.clone()),
          eu
        );
        this._lookAt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.42, 6.68, 3.8)));
        this._focusPt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.20, 6.72, 0.8)));
        const mugWorld = this.world.buildingGroup.localToWorld(coffeeMug.position.clone());
        gags.updateCoffeeSteam(clampedT, mugWorld);
        workerPose = {
          expression: "deadpan",
          sit: 1,
          headYaw: -0.15 * eu,
          leftHand: [-0.30, 0.72, 0.74],
          rightHand: [0.30, 0.74, 0.68],
        };
        break;
      }

      case "B15":
      default: {
        // LOCKED STATIC HOLD inside Floor 4 (`f4Back` hidden) showing full Guy + silhouetted handset + SERVICE ALLEY!
        f4Back.visible = false;
        this._camPos.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.42, 6.96, -2.28)));
        this._lookAt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.42, 6.68, 3.8)));
        this._focusPt.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(0.22, 6.75, 1.5)));
        dofAperture = 0.0003;

        const mugWorld = this.world.buildingGroup.localToWorld(coffeeMug.position.clone());
        gags.updateCoffeeSteam(clampedT, mugWorld);

        const lift = easeOutCubic(Math.min(1, u / 0.25));
        rotaryHandset.position.set(0.36 - 0.12 * lift, 6.53 + 0.50 * lift, 0.85 - 0.77 * lift);
        rotaryHandset.rotation.set(0.20 * lift, 0, Math.PI * (0.5 - 0.44 * lift));
        workerPose = {
          expression: u > 0.65 ? "deadpan" : "shock",
          sit: 1,
          headYaw: -0.06,
          leftHand: [-0.30, 0.72, 0.74],
          rightHand: [0.35 - 0.11 * lift, 0.76 + 0.64 * lift, 0.72 - 0.64 * lift],
          rightElbow: [0.46, 0.98, 0.22],
        };
        if (u > 0.55) {
          gags.sweatdrop.visible = true;
          gags.sweatdrop.position.copy(this.world.buildingGroup.localToWorld(new THREE.Vector3(-0.42, 7.22, 0.14)));
          gags.sweatdrop.lookAt(this._camPos);
        }
        break;
      }
    }

    worker.setPose(workerPose);
    operator.setPose(operatorPose);

    this.camera.position.copy(this._camPos);
    this.camera.lookAt(this._lookAt);
    this.camera.updateMatrixWorld();

    if (this.bokehPass) {
      this.bokehPass.uniforms.focus.value = this.camera.position.distanceTo(this._focusPt);
      this.bokehPass.uniforms.aperture.value = dofAperture;
    }

    return { beat, state: s };
  }
}
