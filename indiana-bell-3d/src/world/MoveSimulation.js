/**
 * Deterministic building translation, 90-degree rotation, roller travel, screw-jack cranking,
 * flexible cable spline signals, and swinging sidewalk bridge angle from elapsed `t`.
 */

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const u = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return u * u * (3 - 2 * u);
}

export function evaluateBuildingState(t, timings) {
  const b = Object.fromEntries(timings.beats.map((x) => [x.id, x]));

  // Hook B01 previews building already slightly lifted & rotating sideways (~22 deg) so Frame 0 pops!
  // B02..B05 sits cleanly at original corner (0, 0, 0, rotY=0) looking straight at MERIDIAN ST!
  // B06..B10 sits on steel beam rollers / creeping forward slightly!
  // B11 executes exact historic path: 52 ft South (+Z) -> 90 deg Rotate (-PI/2) -> 100 ft West (-X)!
  // B12..B15 rests cleanly in final rotated new corner (-6.8, 0, +3.6, rotY = -PI/2) facing blank brick alley!

  let bldgX = 0;
  let bldgY = 0; // lift height above pavement onto steel cribbing/rollers
  let bldgZ = 0;
  let bldgRotY = 0;
  let facadeCutawayFloor = 0; // 0 = closed, 3 = switchboard bay open, 4 = corner office cutaway open
  let showHoloskyscraper = 0;
  let rollerPhase = 0;
  let sidewalkSwing = 0; // 0..1 swings with front door

  if (t < b.B02.start) {
    // B01 Hook: dramatic mid-air rotation preview
    const u = clamp01(t / b.B01.duration);
    bldgY = 0.72;
    bldgRotY = -0.18 - 0.38 * smoothstep(0.1, 0.9, u);
    bldgZ = 0.4 * u;
    facadeCutawayFloor = 4;
    rollerPhase = u * 2.5;
  } else if (t < b.B06.start) {
    // B02..B05: old HQ parked cleanly at (0,0,0) facing Meridian St!
    bldgY = 0;
    bldgRotY = 0;
    if (t < b.B03.start) facadeCutawayFloor = 4;
    else if (t < b.B05.start) showHoloskyscraper = smoothstep(b.B03.start + 0.2, b.B03.start + 1.2, t);
    else facadeCutawayFloor = 3;
  } else if (t < b.B11.start) {
    // B06..B10: Building jacked onto steel beams & rollers (`+0.72m` lift), creeping slowly & swinging sidewalk!
    bldgY = 0.72 * smoothstep(b.B06.start, b.B06.start + 0.7, t);
    const microSlide = smoothstep(b.B08.start, b.B10.end, t);
    bldgZ = 0.65 * microSlide;
    rollerPhase = microSlide * 3.0;
    if (t >= b.B10.start) {
      const su = smoothstep(b.B10.start + 0.15, b.B10.end - 0.1, t);
      sidewalkSwing = su;
      bldgRotY = -0.55 * su;
    }
    if (t >= b.B09.start && t < b.B10.start) {
      facadeCutawayFloor = 0;
    }
  } else if (t < b.B12.start) {
    // B11 ("rolled 52 feet south, turned 90 degrees, then slid another 100 feet west")
    bldgY = 0.72;
    facadeCutawayFloor = 4; // guy calmly drinking coffee visible inside Floor 4!
    const u = clamp01((t - b.B11.start) / b.B11.duration);
    const south = smoothstep(0.05, 0.42, u);
    const turn = smoothstep(0.35, 0.68, u);
    const west = smoothstep(0.62, 0.96, u);
    bldgZ = 0.65 + 2.95 * south;
    bldgRotY = -Math.PI * 0.5 * turn;
    bldgX = -6.8 * west;
    rollerPhase = 3.0 + (south + turn + west) * 8.0;
    sidewalkSwing = turn;
  } else {
    // B12..B15: Final resting spot (-6.8, 0, +3.6), rotated -90 deg away from Meridian St!
    const settleDown = 1.0 - smoothstep(b.B12.start + 0.2, b.B12.end, t);
    bldgY = 0.72 * settleDown;
    bldgX = -6.8;
    bldgZ = 3.6;
    bldgRotY = -Math.PI * 0.5;
    sidewalkSwing = 1.0;
    if (t >= b.B13.start && t < b.B14.start) facadeCutawayFloor = 3;
    else if (t >= b.B14.start) facadeCutawayFloor = 4;
  }

  return {
    bldgX,
    bldgY,
    bldgZ,
    bldgRotY,
    facadeCutawayFloor,
    showHoloskyscraper,
    rollerPhase,
    sidewalkSwing,
    cablePulseTime: t,
  };
}
