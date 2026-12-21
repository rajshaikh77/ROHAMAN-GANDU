# Hybrid 2D-in-3D Style Bible (Three.js r186 + Cinematic Spec)

**House format** — 1080 × 1920, 9:16, 30 fps CFR unless the brief specifies another format. See §6 for the current pacing rules and the [production standard](../production/STANDARDS.md) for audio and delivery.
**Core Aesthetic:** 100% **2D/2.5D bold-outlined comic stickmen** and 2D gag overlays composited inside **painted, ink-outlined 3D diorama worlds** with directional 3D lighting, shadows, practical bloom, atmospheric fog, and macro DOF.

**Reference Corpus Verified:**
- [VS1Z](ref_VS1Z/source/video.mp4) (`VS1Z_Q-Klt8`, 64.83s, `1080×1920`, 22 shots) — *The Ancient Jar That Warned an Empire*
- [eQR3](ref_eQR3/eQR3pgMiUF0.mp4) (`eQR3pgMiUF0`, 45.03s, `1080×1920`, 12 editorial beats / 14 `rea` segments) — *The Window That Breaks Japan's Gambling Law*
- [7xS8](ref_7xS8/hq/video.mp4) (`7xS87iActkU`, 65.23s, `1080×1920`, 18 beats / 14 `rea` segments) — *Why Perfect Railroads Don't Work*
- [0m6G](ref_0m6G/source/video.mp4) (`0m6G8pDtzNs`, 60.51s, `608×1080` analyzed, 21 beats / 20 `rea` segments) — *The Job Nobody Wants in Japan*
- [PLY](ref_PLY/PL-Yro2meY4_1080p.mp4) (`PL-Yro2meY4`, 39.07s, `1080×1920`, 13 beats / 7 `rea` segments) — *Your Brain's Secret Idea Zone*

---

## 1. Storytelling & Script Formula

### 1.1 `0–5s` Cold-Open Hook (Never Open on Black)
- **Rule (`shot-director` Frame-0 Rule):** Frame `0` (`00:00.00`) is the platform thumbnail; compose it immediately around the hero prop + protagonist in a high-contrast depth frame.
- **Paradox + In-Media-Res Action:** Open mid-action on an absurd, high-contrast physical visual paired with a contradictory or curious spoken hook within the first `3.3–5.2s`:
  - `VS1Z` (`00:00.0–00:05.2s`): Stickman slots bronze sphere into golden 3D dragon snout -> warning `"if this ever falls out, run."` ([frame_0001.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0001.jpg), [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg)).
  - `eQR3` (`00:00.0–00:04.7s`): Secret warm-lit alley window (`"Gambling is illegal in Japan"`) reverses into crane-up over neon parlor street ([frame_0001.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0001.jpg), [grid_04s.jpg](ref_eQR3/tiles/grid_04s.jpg)).
  - `7xS8` (`00:00.0–00:03.7s`): Engineer saws railroad gaps ahead of charging Locomotive #7 ([frame_0001.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0001.jpg)).
  - `0m6G` (`00:00.0–00:04.5s`): Macro `FIRE EMPLOYEE` button launches Ken through ceiling (`"impossible to get fired"`), then reveals grinning boss dangling `STORAGE` key ([frame_0001.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0001.jpg), [tile_01_00_09_1.jpg](ref_0m6G/tiles/tile_01_00_09_1.jpg), [frame_0005.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0005.jpg)).
  - `PLY` (`00:00.0–00:04.0s`): Sleeping close-up pulls out to reveal steel spheres held over pie plates (`"wake up a genius"`) ([shot_001_first.jpg](ref_PLY/rea/shots/shot_001_first.jpg), [kf_01_02.85s_shocked.jpg](ref_PLY/keyframes/kf_01_02.85s_shocked.jpg)).

### 1.2 `2–5s` Beat Structure & Narrative Clocks
- **Beat Cadence:** Use roughly 2–5 seconds per visual idea, including multiple developments inside a moving shot. The five reference films run 39–65 seconds with **12–22 story beats averaging `2.9–3.8s`** (`VS1Z`: 22 shots / `2.95s` avg; `eQR3`: 12 beats / `3.75s` avg; `7xS8`: 18 beats / `3.6s` avg; `0m6G`: 21 beats / `2.88s` avg; `PLY`: 13 beats / `3.00s` avg).
- **4-Act Micro-Arc:**
  1. **Paradox Hook (`0–5s`):** Bizarre action + contradiction.
  2. **Rule / Setup + First Complication (`5–25s`):** Establish geography/rules, introduce antagonist or systemic hurdle (`VS1Z` court laughter `00:06`; `eQR3` `¥0` register `00:18`; `0m6G` empty taped workstation `00:09`).
  3. **Escalation & Time-Passage Proof (`25–45s`):** Time-lapse or parallel timeline escalation (`VS1Z` `00:18` cobwebs/pigeon -> `00:30` hill exile; `7xS8` `00:41` May/June/July caliper test; `0m6G` `00:29` NOV calendar flips & `00:37` skyscraper).
  4. **Mechanism Reveal + Ironic Button (`35–65s`):** Cutaway/systemic reveal (`VS1Z` `00:53` jar interior; `PLY` `00:32` elevator) -> **shortened `0.9–2.7s` climax beats** into final irony.
- **Clocks (`shot-director`):** *Story time* spans weeks/months/years via 1-second props (`1880 MAY->JULY`, `NOV FRI 4->25`, cobwebs), while *screen time* accelerates toward the climax (`7xS8` `63.0–64.2s` `1.2s` plunge -> `0.9s` mushroom cloud; `eQR3` `43.6–45.0s` `1.4s` double gag).

### 1.3 Deadpan Pacing, Narration Tone & Audio Mix
- **Voice Spec:** Single dry North American male narrator, close-mic clarity, zero room reverb, reference range only **`180–226 wpm`** (`median F0 ≈ 186–199 Hz`: `VS1Z` `186.0 Hz`, `0m6G` `191.7 Hz`, `PLY` `192.6 Hz`, `7xS8` `198.6 Hz`). Use **3rd-person documentary understatement** for historical/engineering tales (`VS1Z`, `7xS8`) and **2nd-person `"you"` framing** for systemic/experiential hooks (`eQR3`, `0m6G`, `PLY`).
- **Deadpan Micro-Pauses:** Never shout punchlines in VO. Preserve intentional pauses. Examples include **`0.15–0.35s` silent dips** right before absurd turns (`VS1Z` `00:05.00` before `"run."`; `0m6G` before `"is... nothing"` & `"nobody... can do nothing forever"`; `PLY` `35.9–36.1s` before `"So you wake up holding the idea"`), letting visual stickman reactions land the joke.
- **Audio Bed & SFX:** Continuous understated BGM ducked `12–18 dB` under VO (lo-fi chill-hop in `eQR3`, plucked pizzicato in `0m6G`, subtle tonal underscore in `PLY`/`7xS8`, sub-bass swells in `VS1Z`) + crisp diegetic/comic SFX locked strictly to physical screen events (ball clatter, hacksaw sparks, `$4,850` deposit chime, breaker clacks, earthquake boom).

### 1.4 Visual Metaphors & Ironic Payoff
- **Tactile Metaphors (Show Physics/Systems as Props):**
  - *Seismic scale:* Mirror-calm red wine goblet + fly (`VS1Z` `00:21` [frame_0020.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0020.jpg)), cutaway pendulum & toggle rods (`00:53` [frame_0050.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0050.jpg)), geological magma fault (`01:04` [frame_0060.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0060.jpg)).
  - *Legal fiction:* Chained `¥0` `PRIZES ONLY` cash register (`eQR3` `00:18` [frame_0017.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0017.jpg)), disembodied window hand, oversized `GAMBLING: NONE [✓]` patrol clipboard (`00:44.7` [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg)).
  - *Thermal expansion:* `0–16mm` vernier caliper + coin/paper test + `1880 MAY` calendar (`7xS8` `00:41` [frame_0039.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0039.jpg)), sunny-side-up egg frying on rail (`00:57` [frame_0053.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0053.jpg)).
  - *Workplace isolation:* `CAREER DEVELOPMENT ROOM` taped over `STORAGE`, yellow tape PC outline + cobwebbed `TO DO` (`0m6G` `00:09` [frame_0010.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0010.jpg)), moth in gift box (`00:15.5` [tile_02_09_21_4.jpg](ref_0m6G/tiles/tile_02_09_21_4.jpg)), `LABOR LAW` padlocked fire alarm (`00:51` [frame_0052.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0052.jpg)), `HOPE/LUNCH/WORK/A/C/WI-FI/FRIENDS` breaker box (`00:54.1–00:55.3` [tile_05_49_60_4.jpg](ref_0m6G/tiles/tile_05_49_60_4.jpg)).
  - *Neuroscience:* Brain `[I/O]` breaker (`PLY` `00:12.85` [kf_04_12.85s_xray_brain.jpg](ref_PLY/keyframes/kf_04_12.85s_xray_brain.jpg)), underwater depth ruler + `BRAIN WAVES` curve (`00:25.5` [kf_07_25.50s_submerged_waves.jpg](ref_PLY/keyframes/kf_07_25.50s_submerged_waves.jpg)), red-string corkboard (`00:30.8` [kf_10_30.80s_magnet_car.jpg](ref_PLY/keyframes/kf_10_30.80s_magnet_car.jpg)), `A/L/H/D` brass-gate elevator (`00:32.0` [kf_11_32.00s_elevator_hypna.jpg](ref_PLY/keyframes/kf_11_32.00s_elevator_hypna.jpg)).
- **Ironic Payoff Invariant:** Callback and invert an early setup prop or boast in the final `1–4s`: exiled jar outlives palace (`VS1Z` [frame_0045.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0045.jpg)); cop checks `NONE` while tourist lathers the `00:21.85` shampoo (`eQR3` [grid_22s.jpg](ref_eQR3/tiles/grid_22s.jpg), [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg)); `"perfect"` track explodes in mushroom cloud (`7xS8` [shot_014_last.jpg](ref_7xS8/rea/shots/shot_014_last.jpg)); `"paradise"` room becomes glass-window prison (`0m6G` [frame_0060.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0060.jpg)); Edison nap produces troll-physics `MAGNET CAR!` sketch (`PLY` [shot_007_last.jpg](ref_PLY/rea/shots/shot_007_last.jpg)).

---

## 2. 2D Stickman Design & Animation

### 2.1 Proportions & Silhouette Anatomy
- **Chibi-Stickman Ratios:** Oversized wide-oval head (`~1.05–1.12:1` W:H), **zero neck**, rounded capsule/trapezoid torso (`no shoulders`), thin uniform dark stick legs ending in right-angle L-bend stick feet (`VS1Z`, `eQR3`, `7xS8`, `PLY`, plus `0m6G` Ken/Boss in [frame_0029.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0029.jpg), [frame_0058.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0058.jpg)) or chunky cartoon loafers (`0m6G` 3-Year Veteran in [frame_0014.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0014.jpg) & Ken's feet-up pose in [frame_0060.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0060.jpg)).
- **Observed Height Ranges:**
  - *Standard modern/period capsule rig:* **`1 : 0.88–1.0 : 1.0–1.38`** (`head : torso : legs`, **`2.7–3.3` heads tall**): `eQR3` `~2.6–2.9` face diameters (`~3.3×` incl. hair, [grid_22s.jpg](ref_eQR3/tiles/grid_22s.jpg)); `0m6G` `1 : 3.03–3.04` total ratio; `PLY` `1.0 : 0.88 : 1.38` = `3.26` heads ([kf_stand_05.25s.jpg](ref_PLY/keyframes/kf_stand_05.25s.jpg)).
  - *Compact / Robed chibi variant:* **`~2.0–2.3` heads tall** when tunic/skirt hides leg length (`VS1Z` `1:2.3` [frame_0001.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0001.jpg); `7xS8` `1:1` head-to-torso [frame_0018.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0018.jpg)).
- **Production Standard:** Default to **`1.0 : 0.90 : 1.25`** (`~3.15` heads tall) so faces stay `~32%` of character height and remain legible in mobile `9:16` medium/wide shots.

### 2.2 Head, Outline & 2.5D Hybrid Shading Rules
- **Heavy Ink Contour:** Uniform dark charcoal-brown/sepia stroke (`#2C1A16` to `#1A1A1A`), **`6–10 px` equivalent at `1080p`** (`2–3×` thicker than 3D background ink lines) wrapping head, torso, and props to enforce instant figure-ground pop.
- **Head & Hair Construction:** Matte `#FFFFFF` / `#F4F4F4` (or warm `#F4D7C2` face tone) topped by a curved hair cap with **2–4 curved lighter specular highlight arcs** (`eQR3` [frame_0001.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0001.jpg), `0m6G` [frame_0005.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0005.jpg), `PLY` [shot_001_first.jpg](ref_PLY/rea/shots/shot_001_first.jpg)). Small side ear nubs appear only on back/3-quarter head sprites (`eQR3` [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg)).
- **Crucial Hybrid Rule — 2.5D Scene-Lit Cards (Never Unlit Flat Stickers):** Stickmen catch real 3D directional shading, split cast shadows, colored bounce light, and optical DOF:
  - Split shadow across face/body (`eQR3` `00:11` cop in [frame_0011.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0011.jpg)).
  - Dual warm/cool side lighting (`0m6G` `00:54.3` Boss caught between warm sconce & blue hall in [tile_05_49_60_4.jpg](ref_0m6G/tiles/tile_05_49_60_4.jpg); `PLY` `00:34.25` blue shaft spill in [kf_12_34.25s_elevator_crash.jpg](ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg); `VS1Z` `00:00` crescent shadow + `00:30` sunset rim in [frame_0001.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0001.jpg), [frame_0029.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0029.jpg)).
  - Optical blur in foreground/background DOF (`0m6G` `00:00` [frame_0001.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0001.jpg); `eQR3` `00:35` [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg)).
- **Three.js r186 Character Card Rig:**
  - Mount each character as an opaque, alpha-tested (`alphaTest: 0.5`, `transparent: false`, `side: THREE.DoubleSide`, `map.colorSpace = THREE.SRGBColorSpace`) 2.5D textured card (`PlaneGeometry`) or `InstancedMesh` (for `VS1Z` [frame_0015.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0015.jpg) courtyard armies) using **`MeshStandardMaterial`** / **`MeshStandardNodeMaterial`** with a gentle spherical/cylindrical `normalMap` (`NoColorSpace`) + `castShadow = true`, `receiveShadow = true`. Keeping cutouts opaque via `alphaTest` preserves depth-tested rendering (`transparent: true, depthWrite: false` is reserved strictly for soft translucent 2D gag overlays), while directional lights, colored `PointLight` bounces, `scene.fog`, and DOF affect 2D characters identically to 3D geometry.

### 2.3 Expression Library (Instant 1-Frame Sprite Swaps)
Swap crisp `#1A1A1A` 2D facial overlays via **discrete 1-frame texture-atlas jumps** (`NumberKeyframeTrack` / `VectorKeyframeTrack` with `THREE.InterpolateDiscrete`, plus optional 3–4 frame eye-blink transitions as in `VS1Z` `00:00.300–00:00.465` [tiles_cap_pop1_1.jpg](ref_VS1Z/tiles_cap_pop1_1.jpg)):

| State | Visual Features | Verified Evidence |
|---|---|---|
| **Deadpan / Skeptic** | Half-lidded horizontal upper lids + asymmetric brows + tiny flat/downturned mouth | `VS1Z` [frame_0001.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0001.jpg); `eQR3` [frame_0001.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0001.jpg); `7xS8` [frame_0001.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0001.jpg); `PLY` [kf_stand_05.25s.jpg](ref_PLY/keyframes/kf_stand_05.25s.jpg) |
| **Wide Shock (`O_O`)** | Large black-ringed white eyeballs + pinhole dot pupils + small `o` or squiggle mouth | `VS1Z` [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg); `7xS8` [shot_014_last.jpg](ref_7xS8/rea/shots/shot_014_last.jpg); `0m6G` [tile_01_00_09_2.jpg](ref_0m6G/tiles/tile_01_00_09_2.jpg); `PLY` [kf_01_02.85s_shocked.jpg](ref_PLY/keyframes/kf_01_02.85s_shocked.jpg) |
| **Clenched Grid Teeth** | Rounded white teeth block divided by `2×N` black grid lines (panic OR creepy corporate smile with `^^` eyes) | `VS1Z` [tiles_36_check_1.jpg](ref_VS1Z/tiles_36_check_1.jpg); `eQR3` [grid_14s.jpg](ref_eQR3/tiles/grid_14s.jpg); `0m6G` [frame_0005.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0005.jpg), [tile_05_49_60_4.jpg](ref_0m6G/tiles/tile_05_49_60_4.jpg) |
| **Bliss / Hysterical Laugh (`^^`)** | Upward crescent eyes + open-D smile or wide crescent mouth | `VS1Z` [frame_0007.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0007.jpg); `eQR3` [grid_22s.jpg](ref_eQR3/tiles/grid_22s.jpg), [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg) |
| **Purple Face Rage** | Furrowed V-brows + snarl + full `#FFFFFF -> #8E35C9` face color tint | `7xS8` `00:18` [frame_0018.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0018.jpg) |
| **Asleep / Drowsy** | Flat/curved horizontal lid slits (`— —`) + tiny oval mouth | `VS1Z` [frame_0018.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0018.jpg); `PLY` [shot_001_first.jpg](ref_PLY/rea/shots/shot_001_first.jpg), [kf_11_32.00s_elevator_hypna.jpg](ref_PLY/keyframes/kf_11_32.00s_elevator_hypna.jpg) |
| **Sly Smirk / Wink** | One closed wink arc or raised brow + asymmetrical half-smile | `PLY` [kf_06_22.50s_edison_lab.jpg](ref_PLY/keyframes/kf_06_22.50s_edison_lab.jpg), [shot_007_last.jpg](ref_PLY/rea/shots/shot_007_last.jpg) |
| **Hero Transition Iris** | Radial luminous electric-blue irises for iris match-cut | `PLY` `00:27.80–28.62s` [kf_08_27.80s_hypnagogia_eyes.jpg](ref_PLY/keyframes/kf_08_27.80s_hypnagogia_eyes.jpg) |

### 2.4 Outfit & Prop Readability
- **One Dominant Torso Color + One Silhouette Marker:** Guarantee instant thumbnail identification:
  - `VS1Z`: Blue tunic + yellow sash + jade hairpin (`Inventor`) vs purple robe + beaded *mianliu* crown (`Emperor`) vs domed plumed helmets + scale mail (`Guards`, [frame_0007.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0007.jpg)).
  - `eQR3`: Orange shirt + neck camera (`Tourist`) vs purple zip jacket + pompadour + shades (`Regular`) vs navy peaked gold-star cap (`Cop`, [frame_0011.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0011.jpg), [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg)).
  - `7xS8`: Teal vest + suspenders + striped engineer cap (`Engineer`) vs yellow waistcoat + bowler (`Boss`, [frame_0018.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0018.jpg), [shot_014_last.jpg](ref_7xS8/rea/shots/shot_014_last.jpg)).
  - `0m6G`: Sky-blue shirt + blue lanyard (`Ken`) vs dark navy suit + red tie (`Boss`) vs teal shirt + warm peach skin tint (`3-Year Veteran`).

### 2.5 Noodle-Limb Motion, Squash-and-Stretch & 2D Gag Overlays
- **Noodle Limbs:** Uniform dark `#2C1A16` / `#1A1A1A` tube strokes (`6–14 px` at 1080p) terminating in simple filled circle mittens (or brief 4-finger spread on hand-release cues like `VS1Z` `00:04.75` [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg)) and right-angle L-bend feet. Rig in Three.js with `CatmullRomCurve3` + `TubeGeometry` (or 2D spline canvas texture / skinned 2-bone IK curve) to achieve smooth S/C rubber-hose arcs (`eQR3` [frame_0001.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0001.jpg), [grid_14s.jpg](ref_eQR3/tiles/grid_14s.jpg); `PLY` [kf_03_08.15s_ball_glint.jpg](ref_PLY/keyframes/kf_03_08.15s_ball_glint.jpg)).
- **Squash-and-Stretch & Smear Rules:** Keep resting/talking poses rigid and snappy; deploy smears/squash ONLY on kinetic shocks:
  - **1-frame eye-squash smear** during leaps/fast pushes (`VS1Z` `00:36.60` [tiles_36_check_1.jpg](ref_VS1Z/tiles_36_check_1.jpg)).
  - **Vertical speed-streak launch** (`0m6G` `00:01.25` [tile_01_00_09_1.jpg](ref_0m6G/tiles/tile_01_00_09_1.jpg); `tile_05_49_60_4.jpg` `00:55.35` cat glare streak).
  - **Detached Hat Pop (`0.2–0.8s` secondary spring):** Hats pop upward off the head during shocks/explosions (`7xS8` `01:05.13` [shot_014_last.jpg](ref_7xS8/rea/shots/shot_014_last.jpg)).
- **2D Comic Gag Overlay Kit (Alpha-Blended Billboards / Overlay Planes):**
  - **Cyan-White Temple Sweatdrop:** `VS1Z` [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg), `7xS8` [frame_0029.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0029.jpg), `0m6G` [frame_0060.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0060.jpg), `PLY` [kf_12_34.25s_elevator_crash.jpg](ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg).
  - **4-Point Specular Star Glint:** `PLY` `00:08.15` [kf_03_08.15s_ball_glint.jpg](ref_PLY/keyframes/kf_03_08.15s_ball_glint.jpg), `eQR3` `00:10` [frame_0010.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0010.jpg).
  - **Radial Shock Lines & Acoustic Wave Arcs:** White speed rays (`VS1Z` `00:04.75–05.00` [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg)), black head shock spikes + ground ring (`VS1Z` `00:36.10` [tiles_36_check_1.jpg](ref_VS1Z/tiles_36_check_1.jpg)), concentric acoustic impact arcs (`PLY` [kf_05_16.80s_smash_ripples.jpg](ref_PLY/keyframes/kf_05_16.80s_smash_ripples.jpg), [kf_12_34.25s_elevator_crash.jpg](ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).
  - **Comic Reactions & Micro-Gags:** Symmetrical 4-puff ear steam (`7xS8` `00:18` [frame_0018.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0018.jpg)), horizontal ghost laugh-tear ovals (`VS1Z` `00:06` [frame_0007.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0007.jpg)), progressive shampoo suds (`eQR3` `00:44.7` [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg)), time-lapse cobweb/pigeon/stubble (`VS1Z` `00:18` [frame_0018.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0018.jpg)), box moth (`0m6G` `00:15.5` [tile_02_09_21_4.jpg](ref_0m6G/tiles/tile_02_09_21_4.jpg)), cyan X-ray anatomy scan (`PLY` [kf_04_12.85s_xray_brain.jpg](ref_PLY/keyframes/kf_04_12.85s_xray_brain.jpg)).

---

## 3. 3D Painted World & Shaders (Three.js r186)

### 3.1 Geometry Style & Scene Assembly
- **Low-to-Mid-Poly Beveled Dioramas:** Build clean architectural blocks, beveled furniture, and stylized terrain (`BoxGeometry`, `CylinderGeometry`, `LatheGeometry`, `ExtrudeGeometry` with `bevelEnabled: true`) avoiding noisy high-frequency clutter (`0m6G` [frame_0010.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0010.jpg), `eQR3` [grid_14s.jpg](ref_eQR3/tiles/grid_14s.jpg), `PLY` [kf_01_02.85s_shocked.jpg](ref_PLY/keyframes/kf_01_02.85s_shocked.jpg)).
- **Hero Focal Detail vs. Repeated Instancing:** Give centerpiece objects higher segment counts and sculpted relief (`VS1Z` scaled dragon heads & cutaway interior [frame_0002.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0002.jpg), [frame_0050.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0050.jpg); `7xS8` rail fishplates & `0–16mm` caliper [frame_0039.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0039.jpg)), while batching repeated props (`InstancedMesh` / `BatchedMesh` for `7xS8` ballast pebbles, `eQR3` barstools & steel balls, `VS1Z` army soldiers, `0m6G` skyline towers).
- **2.5D Distant Backdrops:** Distant mountains, skylines, and geological cutaways transition into layered painted backdrop planes (`VS1Z` [frame_0045.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0045.jpg), [frame_0060.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0060.jpg)).

### 3.2 Ink Contour & Crease Lines (`2–3 px` World Hierarchy)
- **Visual Spec:** 3D world architecture and props wear crisp, subtle **`~2–3 px` dark charcoal ink outlines & interior panel/brick/pebble creases** (`eQR3` [frame_0001.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0001.jpg), `0m6G` [frame_0010.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0010.jpg), `7xS8` Voronoi ballast pebbles in [frame_0001.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0001.jpg), `VS1Z` jar seams/brick courses in [frame_0050.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0050.jpg)), staying noticeably thinner than the `6–10 px` stickman outlines.
- **Three.js r186 Implementation:**
  1. **Outer Silhouettes (Inverted Hull):** On a dedicated outline-pass copy of the geometry, strip `normal` and `uv` (`hullGeo.deleteAttribute("normal"); hullGeo.deleteAttribute("uv");`) before calling `BufferGeometryUtils.mergeVertices(hullGeo)` + `hullGeo.computeVertexNormals()` — `mergeVertices` compares all attributes, so hard-edged box corners won't weld into smooth shared normals unless split attributes are removed first. Then extrude a `THREE.BackSide` pass along the welded normals (`ShaderMaterial` on WebGL, or `MeshBasicNodeMaterial` using `positionLocal.add(normalLocal.mul(width))` on WebGPU).
  2. **Structural Creases (`Line2`):** Never use core `LineBasicMaterial({ linewidth })` (locked to `1 px` in WebGL/WebGPU). Extract hard edges (`new THREE.EdgesGeometry(geo, 15)`) and split/chain the disconnected segment pairs into separate continuous polylines (so consecutive segments never bridge unrelated vertices) before passing to `Line2` + `LineGeometry` + `LineMaterial({ linewidth: 2.5 })` from `three/addons/lines/` (WebGL) or `three/addons/lines/webgpu/Line2.js` + `Line2NodeMaterial` (WebGPU) — or render `LineSegments` only where `1 px` width suffices.
  3. **Screen-Space Depth/Normal Contours (Organic Terrain & Pebbles):** Run a full-screen `ShaderPass` (before `OutputPass`) or WebGPU `RenderPipeline` pass sampling `DepthTexture` (`#include <packing>` `perspectiveDepthToViewZ`) + view-space normal buffer (`mrt({ output, normalView })` on WebGPU) to ink pebble joints and rock ledges cleanly without per-pebble draw overhead.

### 3.3 Painted & Procedural Textures + Reflective Focal Metals
- **Color Space Rule:** Set `texture.colorSpace = THREE.SRGBColorSpace` on every color `map`, `emissiveMap`, and `CanvasTexture` decal (`PRIZE HALL`, `CAREER DEVELOPMENT ROOM`, `LABOR LAW`, `39 FT`, `1880 MAY`, `MAGNET CAR!`); leave `normalMap`, `roughnessMap`, `aoMap`, and `MeshToonMaterial` `gradientMap` (`NearestFilter` `DataTexture`) at default `THREE.NoColorSpace`.
- **Painted Painterly Surfaces:** Combine broad soft brush/value gradients with crisp tileable/procedural structure:
  - *Canyon strata (`7xS8` [frame_0001.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0001.jpg)):* Layered procedural `mx_fractal_noise_float` / painted horizontal strata bands (`#AA0C0B` / `#E9A03B`) + pale edge streaks.
  - *Mottled walls/wood/carpet (`0m6G` [frame_0010.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0010.jpg), `eQR3` [grid_14s.jpg](ref_eQR3/tiles/grid_14s.jpg), `PLY` [kf_06_22.50s_edison_lab.jpg](ref_PLY/keyframes/kf_06_22.50s_edison_lab.jpg)):* Per-brick value variation + subtle painted wood grain + geometric carpet tile repeats (`RepeatWrapping`).
  - *Wet Asphalt Reflections (`eQR3` [grid_04s.jpg](ref_eQR3/tiles/grid_04s.jpg)):* Low-roughness ground plane (`roughness: 0.14`) catching stretched vertical neon specular streaks.
- **High-Metalness Focal Props:** Steel/bronze spheres and brass mechanisms use **`MeshStandardMaterial`** (`metalness: 0.92`, `roughness: 0.10`) or **`MeshPhysicalMaterial`** (`anisotropy: 0.6` for brushed brass pendulum in `VS1Z` [frame_0050.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0050.jpg)) with `HDRLoader` `scene.environment` (`EquirectangularReflectionMapping`) or live `CubeCamera` (`WebGLCubeRenderTarget` / `CubeRenderTarget`, hiding the sphere mesh around `cubeCamera.update()`) so the surrounding striped rug or window pane visibly reflects across the sphere (`PLY` [kf_01_02.85s_shocked.jpg](ref_PLY/keyframes/kf_01_02.85s_shocked.jpg), `VS1Z` `00:57` [frame_0054.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0054.jpg)).

### 3.4 Stylized VFX Shaders (Smoke, Sparks, Water, Heat, Rain)
1. **Two-Tone Billowing Cel Smoke (`VS1Z` `00:48` [frame_0045.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0045.jpg); `7xS8` `00:00`, `01:05` [frame_0001.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0001.jpg), [shot_014_last.jpg](ref_7xS8/rea/shots/shot_014_last.jpg)):**
   - Overlapping displaced sphere/icosahedron puff clusters using `ShaderMaterial` / `MeshStandardNodeMaterial` (`positionNode` animated on `positionLocal` + `time`) that step `dot(vWorldNormal, sunDir)` through a crisp **2-tone lit-vs-shadow ramp** (e.g., warm peach `#F7C89E` vs muted violet `#6B507A` in `VS1Z` [frame_0045.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0045.jpg)), or soft backlit volumetric-look billboard puffs for dark coal smoke/mushroom caps.
2. **Sparks, Confetti & Rain Streaks (`7xS8` `01:02` [frame_0058.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0058.jpg), `VS1Z` `00:57` [frame_0054.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0054.jpg), `eQR3` `00:35` [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg)):**
   - Render as velocity-aligned **`InstancedMesh` quads** (never `THREE.Points` under WebGPURenderer, which clamps points to `1 px` — use `Sprite` + `PointsNodeMaterial` or `InstancedMesh`). For sparks, use `AdditiveBlending`, `depthWrite: false`, and linear HDR color `> 1.5` so bloom catches every streak; for rain, use crisp `1–2 px` vertical translucent white-blue streaks (`opacity: 0.55`).
3. **Thermal Heat & Magma Fissure Shaders (`7xS8` `00:57` [frame_0053.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0053.jpg), `VS1Z` `01:04` [frame_0060.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0060.jpg)):**
   - Map scalar heat `uHeat` (`0..1`) via `emissiveNode` / custom fragment shader across a false-color thermal ramp (`#2A1459 -> #D029A1 -> #FF6B2B -> #FEF4BF`, HDR multiplier `1.5–3.0` for bloom), plus subtle rising translucent heat-vapor ribbons (`frame_0053.jpg`). Under WebGL `ShaderMaterial`, end every custom color shader with `#include <tonemapping_fragment>` and `#include <colorspace_fragment>` (leaving `glslVersion` unset).
4. **Water Surface, Caustics & Refraction (`PLY` `00:25.5–27.8` [kf_07_25.50s_submerged_waves.jpg](ref_PLY/keyframes/kf_07_25.50s_submerged_waves.jpg), [kf_08_27.80s_hypnagogia_eyes.jpg](ref_PLY/keyframes/kf_08_27.80s_hypnagogia_eyes.jpg)):**
   - Combine animated surface wave plane (`#408389 -> #33326B -> #02070E` vertical depth backdrop), dual-layer procedural cellular/Voronoi caustic web (`AdditiveBlending`, cyan `#8CE8FF`, scrolled via `time`), subtle sinusoidal UV distortion (`sin(screenUV.y * 12.0 + time) * 0.004`), diagonal god-ray quads, and rising bubble rings.

---

## 4. Lighting, Shadows & Post-Processing

### 4.1 Warm-vs-Cool Palette Contrast
- **Rule:** Pair every cool shadow/ambient world with a saturated warm practical/sun anchor (or vice versa):
  - *Night / Alley / City:* Deep cobalt/indigo ambient (`#16223D`–`#2F4878`) + cool magenta/cyan neon spill pierced by warm amber window/torch/lantern light (`VS1Z` [frame_0036.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0036.jpg), `eQR3` [frame_0001.jpg](ref_eQR3/watch-0o9a6e09/frames/frame_0001.jpg), [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg), `0m6G` [frame_0038.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0038.jpg), [tile_05_49_60_4.jpg](ref_0m6G/tiles/tile_05_49_60_4.jpg)).
  - *Daylight / Canyon / Sunset:* Sunlit terracotta/peach (`#AA0C0B` / `#E9A03B` / `#EFDDC1`) vs deep cobalt chasm (`#102697`) or violet hill shadow (`7xS8` [frame_0008.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0008.jpg), `VS1Z` [frame_0029.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0029.jpg)).
  - *Interior Isolation:* Cool slate-green walls (`0m6G` [frame_0010.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0010.jpg)) or deep cyan shaft (`PLY` [kf_12_34.25s_elevator_crash.jpg](ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)) vs crisp warm golden sunbeam/lamp cones (`PLY` [shot_001_first.jpg](ref_PLY/rea/shots/shot_001_first.jpg)).

### 4.2 Directional Shadows, Practical Glows & Atmospheric Fog
- **Directional Shadow Setup (Three.js r186):**
  - Enable `renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;` *(never use deprecated `PCFSoftShadowMap`)*.
  - Use `DirectionalLight` (tight shadow frustum `left/right/top/bottom` around the `9:16` action lane, `shadow.mapSize.set(2048, 2048)`, `shadow.normalBias = 0.02`, `shadow.bias = -0.0001`, `shadow.radius = 2.5`, `shadow.intensity = 0.65–0.80`) OR `SunLight` (`three/addons/lights/SunLight.js`, registered via `renderer.library.addLight(SunLightNode, SunLight)` on WebGPU) for wide vistas (`7xS8` bridge truss shadows [frame_0030.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0030.jpg)/`0056`, `VS1Z` jar shadow [frame_0010.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0010.jpg)). Pair with `HemisphereLight` so shadows remain cool/tinted rather than pure black.
- **Practical Glows & Volumetric Cones:**
  - Use physical **candela** intensities (`80–1000`, default `decay = 2`) on `PointLight` / `SpotLight` (for sconces, lanterns, Edison bulbs, streetlamps — never legacy `intensity = 1` or removed `physicallyCorrectLights`).
  - Place subtle additive volumetric cone meshes (`MeshBasicMaterial`, `AdditiveBlending`, `depthWrite: false`, vertex/UV alpha fade) under overhead bulbs (`PLY` [shot_001_first.jpg](ref_PLY/rea/shots/shot_001_first.jpg)), gallery spotlights (`PLY` [kf_11_32.00s_elevator_hypna.jpg](ref_PLY/keyframes/kf_11_32.00s_elevator_hypna.jpg)), and jar light ports (`VS1Z` [frame_0050.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0050.jpg)), optionally dotted with tiny drifting dust motes.
- **Atmospheric Fog:**
  - Apply `scene.fog = new THREE.FogExp2(hex, density)` (or `new THREE.Fog(hex, near, far)`) on both `WebGLRenderer` and `WebGPURenderer`, or custom TSL fog via `scene.fogNode = fog(color(...), rangeFogFactor(near, far))` under `WebGPURenderer` — e.g., `#102697` abyss fog (`7xS8` [frame_0008.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0008.jpg)) and `#18294A` night skyline fog (`eQR3` [grid_04s.jpg](ref_eQR3/tiles/grid_04s.jpg)). Ensure `material.fog = true` on 2D stickmen so distant figures recede coherently (`VS1Z` [frame_0015.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0015.jpg)).

### 4.3 ACES Tone Mapping, Bloom Thresholds & Macro DOF
- **Tone Mapping:** `renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;` (rolls off sun halos, fireballs, and window blooms cleanly without harsh RGB clipping).
- **Post-Processing Pipeline (Linear Space Before `OutputPass`):**
  - *WebGL (`EffectComposer` with `HalfFloatType` MSAA `WebGLRenderTarget` `samples: 4`):* `RenderPass` -> `[SSAOPass]` -> `UnrealBloomPass` -> `BokehPass` -> `SMAAPass` -> `OutputPass`.
  - *WebGPU (`RenderPipeline`):* Compute AO from a single-sampled pre-pass (`prePass = pass(scene, camera, { samples: 0 }); prePass.setMRT(mrt({ output: normalView })); aoPass = ao(prePass.getTextureNode("depth"), prePass.getTextureNode(), camera)`) and inject via `scenePass.contextNode = builtinAOContext(aoPass.getTextureNode().sample(screenUV).r)`. Then add `bloom()` glow (`const lit = scenePassColor.add(bloom(scenePassColor, strength, radius, threshold))`, since `bloom()` returns glow only) and feed into `renderPipeline.outputNode = dof(lit, scenePass.getViewZNode(), focusDistance, focalLength, bokehScale)` (`dof()` returns the finished image).
- **Bloom Threshold Rule:** Set `threshold ≈ 0.90–1.05` (`strength: 0.45–0.80`, `radius: 0.35–0.55`). Because white stickman faces stay `≤ 1.0` linear under key lighting, **faces stay crisp without glowing**, while HDR practicals (`emissiveIntensity: 1.8–4.0`: Edison bulbs, neon signs, sparks, magma fissures, glowing window panes, thermal rails) bloom softly (`eQR3` [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg), `7xS8` [frame_0058.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0058.jpg), `VS1Z` [frame_0060.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0060.jpg)). For zero bleed near stickman silhouettes, use MRT selective bloom (`scenePass.setMRT(mrt({ output, emissive }))` on WebGPU or dual-composer layer `1` on WebGL).
- **Macro Shallow DOF:** Trigger tight shallow focus on tabletop hooks, rack-focus transitions, and narrow alleys to sell miniature scale (`VS1Z` [frame_0002.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0002.jpg), [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg); `eQR3` [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg); `0m6G` [frame_0001.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0001.jpg), [tile_01_00_09_2.jpg](ref_0m6G/tiles/tile_01_00_09_2.jpg)):
  - *WebGL (`BokehPass` before `OutputPass`):* `{ focus: camera.position.distanceTo(heroTarget), aperture: 0.015–0.030, maxblur: 0.012 }`.
  - *WebGPU (`dof` from `three/addons/tsl/display/DepthOfFieldNode.js`):* `dof(lit, scenePass.getViewZNode(), focusDistance, focalLength, bokehScale)`.
- **Loop timing** — During preview use the decoded audio playhead and `renderer.setAnimationLoop()`. Use `THREE.Timer` for independent interactive loops. Render the film at absolute frame times through `setTime(t)`. See the production standard.

---

## 5. Framing, Camera Choreography & Captions

### 5.1 `9:16` Safe-Zone Layout (`1080 × 1920`)
Measured across coordinate grids (`eQR3` [grid_04s.jpg](ref_eQR3/tiles/grid_04s.jpg), [grid_14s.jpg](ref_eQR3/tiles/grid_14s.jpg), [grid_22s.jpg](ref_eQR3/tiles/grid_22s.jpg), [grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg), [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg); `PLY` [kf_stand_05.25s.jpg](ref_PLY/keyframes/kf_stand_05.25s.jpg)):
- **`y: 0.00–0.18` (Top Chrome Buffer):** Sky, ceiling lights, architectural tops — keep essential faces/text out of top YouTube header.
- **`y: 0.22–0.68`, `x: 0.12–0.85` (Hero Action Band):** Stickman heads, facial swaps, and focal metaphors sit cleanly here, clear of right-rail engagement buttons (`x > 0.85`).
- **`y: 0.685–0.725`, `x: 0.50` (Caption Anchor Strip):** Dedicated horizontal zone just below stickman chests/tabletops and above bottom Shorts overlay.
- **`y: 0.78–1.00` (Bottom UI Buffer):** Stickman feet, rugs, asphalt, ballast, or bedrock.

### 5.2 Camera Angles, Moves (`shot-director` Vocabulary) & Transitions
- **Camera Rule (`shot-director`):** Never animate a flat zoom on a still; favor **vertical & depth moves suited to `9:16`**, assign one clear purpose to each leg of a continuous shot and connect legs through motivated triggers, include a **scale reference** in every wide (`7xS8` falling pickaxe [frame_0008.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0008.jpg), `eQR3` cars/pedestrians [grid_04s.jpg](ref_eQR3/tiles/grid_04s.jpg), `VS1Z` army [frame_0015.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0015.jpg)), and place **static holds** on sharp reaction jokes (`eQR3` `40.8–45.0s` [grid_44s.jpg](ref_eQR3/tiles/grid_44s.jpg), `VS1Z` `00:03.1–00:05.2` [tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg)).
- **Core Choreography Vocabulary:**
  - **Push in / Pull out (Hook & Reveal):** `0m6G` `0.0–1.3s` macro push in onto `FIRE` button ([tile_01_00_09_1.jpg](ref_0m6G/tiles/tile_01_00_09_1.jpg)); `PLY` `0.0–4.0s` pull out from sleeping head to full room ([kf_01_02.85s_shocked.jpg](ref_PLY/keyframes/kf_01_02.85s_shocked.jpg)).
  - **Rack Focus + Foreground Wipe (`truck` / `pedestal`):** `VS1Z` `5.2–5.8s` truck left + rack focus past jar onto Emperor ([tiles_00_07_4.jpg](ref_VS1Z/tiles_00_07_4.jpg)); `0m6G` `2.1–2.75s` foreground/background focus swap ([tile_01_00_09_2.jpg](ref_0m6G/tiles/tile_01_00_09_2.jpg)).
  - **Crane / Pedestal Reveal:** `VS1Z` `14.5–16.0s` crane/pedestal rise clearing balcony to army ([frame_0015.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0015.jpg)); `eQR3` `1.9–4.7s` pull out + crane rise over neon street ([grid_04s.jpg](ref_eQR3/tiles/grid_04s.jpg)).
  - **Staged Long Take / Gimbal Follow:** `0m6G` `49.6–60.5s` `10.9s` continuous hallway choreography (`STORAGE` -> `LABOR LAW` padlock -> `ELECTRICAL PANEL` -> push into door peep-window [frame_0052.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0052.jpg), [frame_0060.jpg](ref_0m6G/watch-8k0ux7of/frames/frame_0060.jpg)); `eQR3` `27.0–37.2s` slow truck + push in past tourist to `OPEN` window ([grid_35s.jpg](ref_eQR3/tiles/grid_35s.jpg)).
  - **FPV Lead Track & Violent Handheld:** `7xS8` `59.4–63.0s` FPV lead ahead of snake-buckling train ([frame_0058.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0058.jpg)) & `28.4–31.2s` violent handheld shake in wooden car ([frame_0029.jpg](ref_7xS8/watch_hq/watch-0q3idnzi/frames/frame_0029.jpg)).
  - **First-Person POV & Locked-to-Set Vehicle Mount:** `PLY` `10.7–12.3s` downward POV with eyelid vignette ([shot_003_first.jpg](ref_PLY/rea/shots/shot_003_first.jpg)); `PLY` `31.6–36.5s` locked-to-cab elevator mount while exterior dioramas scroll ([kf_11_32.00s_elevator_hypna.jpg](ref_PLY/keyframes/kf_11_32.00s_elevator_hypna.jpg), [kf_12_34.25s_elevator_crash.jpg](ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).
  - **Orbit + Fast Push In:** `VS1Z` `48.7–55.4s` descending crane + quarter orbit inside cutaway jar ([frame_0050.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0050.jpg)); `47.0–48.0s` **fast push in** onto palace ruins with foreground inventor/jar/tree sliding out with clear parallax ([shot_019.jpg](ref_VS1Z/rea/shots/shot_019.jpg), [frame_0045.jpg](ref_VS1Z/watch-q8o2h2n6/frames/frame_0045.jpg)).
- **Transitions:**
  - Follow §6 for new work. Several historical references used brief 0.15–0.35 s dissolves. Do not impose a dissolve quota or reset the camera on beat changes.
  - **Historical accents** include hard cuts on physical shock or punchlines (`0m6G` `1.30s` ceiling crash, `VS1Z` `55.4s` rod snap, `PLY` `18.8s` X-ray off-snap); **shape match-cut dissolves** (`0m6G` `25.4s` mailbox -> photo frame [tile_03_21_37_3.jpg](ref_0m6G/tiles/tile_03_21_37_3.jpg); `PLY` `28.62s` pupil-portal into corkboard [kf_09_28.62s_iris_matchcut.jpg](ref_PLY/keyframes/kf_09_28.62s_iris_matchcut.jpg)); **scan-wipe / fireball bloom flash** (`7xS8` `64.3s`).

### 5.3 Burned-In Word-by-Word Caption Styling
- **Invariant Specs (`1080 × 1920` baseline):**
  - **Position:** Horizontally centered (`x = 50%`), locked at **`y ≈ 68.5%–72.5%`** (center `~70.5%`, e.g., `VS1Z` `68.9–72.3%`, `eQR3` `68–73%`, `7xS8` `~70.3%`, `0m6G` `70.3–71.0%`, `PLY` `68.9–72.3%`).
  - **Typography:** Heavy geometric/grotesque bold sans-serif (`Montserrat ExtraBold / Inter Black` style: double-story `a`, single-story `g`, round `o`), **`52–56 px` cap height** (`~2.8%–3.1%` frame height), mixed sentence case preserving punctuation.
  - **Color & Contrast:** **100% solid `#FFFFFF` fill** (NO yellow/green highlight color cycling, NO background pill/box), **`4–7 px` solid `#000000` outer stroke** + **`~4 px` dark bottom-right drop shadow**.
  - **Chunking:** **`1–2 words`** per beat (`max 3` short words for function phrases like `"The whole court"`, `"into the plates"`, `"your old desk"`).
- **Verified Entrance Animation (2 Approved Reference Modes):**
  - **Mode A — Elastic `2–3` Frame Pop-In Bounce (`VS1Z`, `eQR3`, `7xS8`):** Scales cleanly over `67–100 ms` (`2–3` frames at `30 fps`) with a crisp overshoot before locking at `1.00×`: observed as `~0.82× -> 1.05× -> 1.00×` (`VS1Z` `00:00.333–00:00.399` [tiles_cap_pop1_1.jpg](ref_VS1Z/tiles_cap_pop1_1.jpg); `eQR3` `00:16.834–00:16.868` [tiles_03_caption_30fps_3.jpg](ref_eQR3/tiles/tiles_03_caption_30fps_3.jpg)) or `~1.10× -> 1.00×` entry punch (`7xS8` `00:00.462–00:00.594` [tiles_caption_pop_2.jpg](ref_7xS8/tiles_caption_pop_2.jpg)).
  - **Mode B — Instant `1`-Frame Hard Snap (`0m6G`, `PLY`):** Swaps words instantaneously at fixed `1.00×` pixel height with zero scale bounce (`PLY` `00:37.066–00:37.165` [popin_30fps_1.jpg](ref_PLY/tiles/popin_30fps_1.jpg); `0m6G` `f=00–44` in [analysis.md](ref_0m6G/analysis.md)).
  - **Default Choice:** Use **Mode A (`0.85× -> 1.05× -> 1.00×` over 3 frames)** for standard `180–205 wpm` pacing; switch to **Mode B (hard snap)** when rapid `>210 wpm` beats drop single words shorter than `100 ms`.

## 6. Pacing and retention

[One Coin — Flow](../references/Production-Standards/README.md) sets the pace, movement density and timing. The original five studies define the illustrated style, character proportions, ink, warm and cool lighting, fog, focus, bloom and caption design. For the audio clock, implementation, shot sheet and delivery checks use the [production standard](../production/STANDARDS.md). Treat historical clip measurements as observations.

### 6.1 Tune the visuals once

| Element | Starting experiment against the slower baseline |
|---|---|
| Purposeful camera travel | 25–35% faster over comparable distances. Try speed ×1.30 by dividing the **travel interval** by 1.30. Keep the arrival on the spoken clue and spend the recovered time on a new reveal or a short read. |
| Character action | 10–15% quicker anticipation, gesture and follow-through. Start near ×1.12. Keep contacts, weight and the decisive expression on cue. |
| Opening 0–5 s | 30–40% more meaningful visual activity. Count discoveries like a change of scale, cause, reaction or detail. Exclude cuts alone, background noise and caption changes. |
| Speech | Preserve approved wording, performance, natural rate, pronunciation and intentional pauses. Never speed speech up to lift engagement. |

Save one baseline before tuning. For new work use the untuned blocking pass. For revisions use the original, never the last accelerated draft. These are starting comparisons for creative tests, not properties measured in the reference. A move already staged at the desired tempo needs no multiplier. Review at 1×. Ease back for comprehension, contact or caption clarity. Prioritize camera-led movement, then selective acting and environmental response.

### 6.2 The first five seconds

Open mid-action with a legible subject and question. Skip titles, black, slow fades and empty geography. One possible progression is immediate physical detail (0–0.6), scale reveal (0.6–1.3), follow the cause (1.3–2.1), show contact (2.1–2.8), catch a reaction (2.8–3.6), shift perspective (3.6–4.3), open a new question (4.3–5). Adapt to the actual words. These may all occur on one path. Judge the first frame, the whole opening with sound and its muted readability.

### 6.3 The camera follows the explanation

Build the geography before composing individual moments. Establish attention, accelerate, travel, brake, focus on the evidence, settle long enough to read it and hand attention onward. A beat describes a new idea. Keep a single camera moving through several ideas when space permits. Vary eye level, height, lens and scale for a reason. Use a quick pan between neighbors, dolly to a clue, macro dive, track along a linkage, orbit across a face, rack to a distant consequence or crane out for scale. Try over-the-shoulder views, a doorway passage, tracking a prop or a restrained Dutch angle when it clarifies the reveal.

Keep direction, geography, light, physical scale, momentum, character and prop state, focus and lens continuous. Preserve a recognizable landmark. Avoid hard cuts wherever a legible route exists. For a genuine location or time change, follow an object, hide the join behind foreground geometry, match shape or velocity, or use a motivated cutaway or short dissolve. Document any unavoidable cut. Never force a camera through solid objects or whip past the evidence. During explanation, let eyes, hands or mechanism carry the action. A deliberate hold can sell the proof or joke.

### 6.4 A living set

Give the lead an anticipatory glance and brow change before a turn or reach. Shift weight, pin grips and feet, show the impact and let a hat, sleeve or expression settle. Use natural blinking, body lean, controlled squash and follow-through. Let collisions produce damped bounce, gear motion, load, recoil or reset. Wind may move cloth or dust, light may catch a reflection, water may ripple, a flame may flicker. Pick only responses that tell the story. Keep secondary motion quiet while viewers read.
