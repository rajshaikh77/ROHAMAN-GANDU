/**
 * Deterministic physics timeline for Hero of Alexandria's Pneumatica I.38 temple doors.
 * Every state is computed purely from elapsed time `t` and timings.json cues so forward play,
 * backward scrubbing, and random beat seeks produce identical results with zero drift.
 */

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const u = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return u * u * (3 - 2 * u);
}

export function evaluateMechanismState(t, timings) {
  const b = Object.fromEntries(timings.beats.map((x) => [x.id, x]));
  const douseTime = timings.events.douseTime; // ~41.04s
  const slamTime = timings.events.slamTime;   // ~51.66s

  // 1. Flame ignition & dousing
  const ignite = smoothstep(0.15, 0.75, t);
  const snuff = smoothstep(douseTime - 0.05, douseTime + 0.35, t);
  const fireHeat = clamp01(ignite * (1.0 - snuff));

  // 2. Copper pipe thermal signed wave: 0..+1 hot amber expansion, -1..0 icy cyan vacuum
  const heatRampIn = smoothstep(b.B05.start, b.B06.end - 0.3, t);
  const heatDrop = 1.0 - smoothstep(douseTime, douseTime + 0.55, t);
  const coldVacuum = smoothstep(b.B12.start, b.B12.start + 1.2, t) * (1.0 - smoothstep(b.B14.start + 0.4, slamTime, t));
  const pipeThermal = heatRampIn * heatDrop - coldVacuum;

  // 3. Water transferred from sealed sphere to hanging bucket (0 = sphere full, 1 = bucket heavy/down)
  // During B02-B04 doors open magically up top; during B05-B10 we demonstrate the same fill curve smoothly;
  // at B11 wine douse + B12 vacuum, water slurps backward (1 -> 0); B13 rockets empty bucket up!
  let waterTransferred = 0;
  let doorOpen = 0;

  if (t < b.B04.end) {
    // Upper Act: miracle doors groan open during B02 and remain open during B03-B04
    doorOpen = smoothstep(b.B02.segments[0].speechEnd, b.B02.end - 0.2, t);
    waterTransferred = doorOpen;
  } else if (t < b.B11.start) {
    // Underground mechanical explainers B05..B10: run full visible pump cycle smoothly across B07..B10!
    const fillProg = smoothstep(b.B07.start - 0.2, b.B09.end - 0.4, t);
    waterTransferred = 0.14 + 0.86 * fillProg;
    doorOpen = 0.22 + 0.78 * smoothstep(b.B08.start + 0.5, b.B09.end, t);
  } else if (t < b.B12.start) {
    // B11 Skeptic dumps wine: system full & open right up until snuff
    waterTransferred = 1.0;
    doorOpen = 1.0;
  } else if (t < b.B13.start) {
    // B12 Vacuum reverse: water violently slurps backwards out of bucket into sphere (1.0 -> 0.35)!
    const suckProg = smoothstep(b.B12.start + 0.15, b.B12.end - 0.05, t);
    waterTransferred = 1.0 - 0.65 * suckProg;
    doorOpen = 1.0 - 0.15 * suckProg;
  } else {
    // B13 Empty bucket finishes rocketing upward while counterweight plummets -> B14 SLAM at slamTime!
    const shootProg = smoothstep(b.B13.start + 0.05, b.B13.end - 0.1, t);
    waterTransferred = 0.35 * (1.0 - shootProg);
    const slamClose = smoothstep(slamTime - 0.26, slamTime, t);
    // Clamp slightly above zero (0.045) at full slam so doors visually pinch Priest between bronze edges!
    doorOpen = Math.max(0.045 * slamClose, clamp01(0.85 * (1.0 - 0.70 * shootProg) * (1.0 - slamClose)));
  }

  // 4. Cutaway marble floor reveal (`1` when viewing subterranean crypt in B05..B10 & B12..B13)
  const cutIn1 = smoothstep(b.B05.start - 0.15, b.B05.start + 0.45, t);
  const cutOut1 = 1.0 - smoothstep(b.B11.start - 0.2, b.B11.start + 0.25, t);
  const cutIn2 = smoothstep(b.B12.start - 0.15, b.B12.start + 0.35, t);
  const cutOut2 = 1.0 - smoothstep(b.B14.start - 0.15, b.B14.start + 0.25, t);
  const cutaway = clamp01(cutIn1 * cutOut1 + cutIn2 * cutOut2);

  // 5. Door slam shock impulse decaying post-slamTime
  const afterSlam = Math.max(0, t - slamTime);
  const slamShock = t >= slamTime ? Math.exp(-afterSlam * 4.5) : 0;

  return {
    fireHeat,
    pipeThermal,      // +hot orange / -cold cyan
    waterTransferred, // 0..1
    doorOpen,         // 0..1 (0 = closed, 1 = 78 deg open)
    cutaway,          // 0..1
    afterSlam,
    slamShock,
    streamForward: t >= b.B07.start && t < b.B10.end ? smoothstep(b.B07.start, b.B07.start + 0.5, t) : 0,
    streamReverse: t >= b.B12.start && t < b.B12.end ? Math.sin(clamp01((t - b.B12.start) / b.B12.duration) * Math.PI) : 0,
  };
}
