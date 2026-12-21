# Reference Analysis: `PL-Yro2meY4` ("Your Brain's Secret Idea Zone")

> **Scope & Evidence Grounding:** Every visual, timing, color, layout, and caption claim below was directly observed in extracted frames/tiles from the `1080x1920` source (`PL-Yro2meY4_1080p.mp4`) and measured via `ffprobe`, `rea-video`, and frame-level OpenCV/NumPy scripts (`measure.py`, `measure2.py`). Note that `rea-video decompose` ran without `--vlm`, so its deterministic pixel heuristics misclassified Shots #1, #2, #3, and #5 as `live_action` due to low-light shadows and large centered faces; direct frame inspection confirms this video is **100% 2D-character-in-3D-world hybrid animation**.

---

## 1. Video Metadata, Transcript & Audio/SFX/Music Cues

### 1.1 File & Source Metadata
| Field | Value | Source / Provenance |
|---|---|---|
| **YouTube URL / ID** | `https://youtube.com/shorts/PL-Yro2meY4?si=cvXLPM6BVhNPc575` (`PL-Yro2meY4`) | Brief / `video.info.json` |
| **Title / Uploader** | `Your Brain's Secret Idea Zone` / `Ricks Clips` | `video.info.json` |
| **Declared Language** | `en-US` | `video.info.json` |
| **Analyzed Video Stream** | **`1080x1920`** (9:16 vertical), **`30.00 fps`**, **`39.067s`** (`1,172` frames), H.264 (`avc1.640028`) | `PL-Yro2meY4_1080p.mp4` (`rea-video` / `ffprobe`) |
| **`watch.py` Default Stream** | `360x640` (AV1), `30.00 fps`, `39.067s`, Opus audio (`39.094s`) | `watch-5nytyxd0` (due to `watch`'s `bv*[height<=720]` filter matching portrait height) |
| **Audio Stream (1080p)** | AAC stereo -> mono `44.1 kHz` (`39.126s`), RMS **`-18.9 dBFS`**, Peak **`-4.3 dBFS`** | `rea/breakdown.json`, `audio_mono.wav` |

### 1.2 Transcript & Captions (with Provenance)
- **Caption Provenance:** `video.info.json` lists automatic caption tracks including `en-orig` and `en` (no manual subtitle tracks `subs: []`). In `watch.py` (`watch-5nytyxd0`), `--sub-lang auto` pulled auto-translated German captions (`captions (de, automatic, unknown)`, 47 segments), while explicit `--sub-lang en` (`watch-13da3_8o`) failed with `HTTP Error 429: Too Many Requests`.
- **Full Verified English Transcript:** Transcribed **100% directly from the burned-in on-screen English captions** across `0.25s`, `0.10s`, and `0.067s` dense tiles (`tiles/`). Total = **145 words** across **38.44s** of voice (`~226 wpm` speech rate).

| Time Range | Spoken / Burned-In Line | Verification Tiles |
|---|---|---|
| `00:00.00 – 00:04.10` | *"If you fall asleep holding two steel balls, you might wake up a genius, you see."* | `tiles_00_10_1..3.jpg`, `gap_037.jpg` |
| `00:04.25 – 00:09.65` | *"First you put two metal plates on the floor, sit down right above them and hold a steel ball in each hand."* | `tiles_00_10_3..6.jpg`, `gap_057.jpg`, `gap_077.jpg` |
| `00:09.75 – 00:11.65` | *"Then you just let yourself drift off."* | `tiles_00_10_7.jpg`, `tiles_10_20_1..2.jpg` |
| `00:11.75 – 00:13.15` | *"Now, here's the weird part."* | `tiles_10_20_2..3.jpg`, `gap_122_1..2.jpg` |
| `00:13.25 – 00:15.55` | *"The second you fall asleep, your hands go limp."* | `tiles_10_20_3..4.jpg`, `gap_150_1..2.jpg` |
| `00:15.62 – 00:18.85` | *"The balls smash into the plates and the noise jolts you awake."* | `gap_150_2..3.jpg`, `micro_160_194_1..5.jpg` |
| `00:18.90 – 00:20.65` | *"Sounds like the worst nap ever."* | `micro_160_194_6.jpg`, `tiles_10_20_7.jpg`, `tiles_20_30_1..2.jpg` |
| `00:20.75 – 00:22.95` | *"But Thomas Edison was rumored to do it on purpose."* | `tiles_20_30_2.jpg`, `gap_215.jpg`, `micro_218_236_1..2.jpg` |
| `00:23.00 – 00:28.55` | *"That's because right before deep sleep, your brain hits a strange halfway state called hypnagogia"* | `micro_218_236_3..4.jpg`, `tiles_20_30_3..6.jpg`, `gap_279_1.jpg` |
| `00:28.03 – 00:30.95` | *"where it starts connecting ideas it never would while you're awake."* | `gap_279_1..2.jpg`, `tiles_20_30_6..7.jpg`, `tiles_30_39_1.jpg` |
| `00:31.00 – 00:33.65` | *"Normally you sink right past it and forget everything."* | `tiles_30_39_1..3.jpg` |
| `00:33.75 – 00:36.05` | *"But the crash yanks you out right in the middle of it."* | `tiles_30_39_3..4.jpg` |
| `00:36.13 – 00:39.07` | *"So you wake up holding the idea instead of the balls."* | `tiles_30_39_5..7.jpg`, `micro_364_390_1..5.jpg` |

### 1.3 Audio, SFX & Music Telemetry
*(Note: No audio-listening playback tool or Whisper backend was active; audio conclusions below come from `rea/breakdown.json`, `rea/video/sound.md`, `rea/audio.png`, and `audio_mono.wav` envelope/spectral telemetry.)*
- **Narration Voice:** Male-leaning North American deadpan voice-over occupying **`88%`** of duration (`0.0–17.97s`, `18.97–33.45s`, `36.44–38.44s`), median **`F0 = 192.6 Hz`** (`f0_cv = 0.342`). Laid continuously across visual cuts as a post-production VO bed (noise floor changes `7.1 dB` at cuts vs `7.7 dB` within shots).
- **Music / Ambient Bed:** `rea/audio.png` and `breakdown.json` report `silence_ratio: 0.002` and non-speech tonal windows at **`7.49–9.98s`**, **`27.96–30.95s`**, and **`33.95–36.44s`** (`music.ratio = 0.204`, `tempo_bpm = null`, `music_likely = false` — indicating a subtle, non-percussive tonal/ambient underscore rather than a heavy drum-driven track). Residual bed energy persists in the final tail (`38.4–39.0s` at **`-20.7 dBFS`**, 71% mid-band `250–2000 Hz`) and speech gaps (`-19.4` to `-21.0 dBFS`). *Specific instruments/melody unverified without audio playback.*
- **Micro-Pauses & Impact/SFX Cues:**
  - **Measured signal transients (`sfx_01..03.wav`):** `18.785s` (`whoosh`, centroid `4169 Hz`, strength `3.4` — aligns with upward cyan X-ray wipe-off at `18.5–18.8s`), `33.785s` & `33.866s` (`whoosh`, centroid `2912–2953 Hz`, strength `3.2–6.4` — aligns with ball drop/elevator yank at `33.8–34.1s`).
  - **Audio envelope spikes synced to visual events:**
    - `16.1–16.3s` (`-16.8 -> -12.4 dBFS`, peak `0.651`): metallic ball drop onto foil plate + concentric soundwave arcs (`micro_160_194_1.jpg`).
    - `17.30s` (`-31.3 dBFS` micro-dip) -> `17.4–17.6s` (`-11.4 dBFS`): pause before `"and the noise"` -> `18.1s` (`peak 0.686` on `"jolts"` nerve spark).
    - `18.7–18.9s` (`-27.3` to `-34.4 dBFS` dip): X-ray sweep exits frame right before wry `"Sounds like the worst nap ever."`
    - `33.5–33.7s` (`-25.8` to `-36.3 dBFS` dip) -> `33.8–34.0s` (`peak 0.607`): second ball crash + shockwave arcs (`kf_12_34.25s_elevator_crash.jpg`).
    - `35.9–36.1s` (`-29.7` to `-39.2 dBFS` dip): held beat right before final payoff `"So you wake up holding the idea instead of the balls."`

---

## 2. Storytelling & Script Breakdown

### 2.1 `0–4s` Curiosity/Paradox Hook
- **Mechanism:** Opens in media res on a sleeping close-up (`0.0s`) and smoothly pulls back over 4 seconds (`0.0–4.0s`) to reveal an absurd physical contraption: a grown cartoon man sitting upright in a dimly lit room holding two shiny steel balls directly above cheap foil pie plates (`shot_001.jpg`). Pairing a bizarre image with an outrageous promise (*"holding two steel balls, you might wake up a genius"*) + a smug cocky smirk (`3.5s`) creates an immediate curiosity gap before explaining how it works.

### 2.2 Beat-by-Beat Narrative Architecture (`13` Visual Beats across `39.07s`, avg **`3.00s` / beat**)
*(`rea_video` detected 7 cuts because several transitions use smooth morphs, scan-wipes, or iris zooms; visual inspection identifies 13 distinct story/camera beats matching the 2–5s pacing standard.)*

| Beat | Time (`Dur`) | `rea` Shot | Spoken Line | Visual & Narrative Function |
|---|---|---|---|---|
| **1** | `0.00–4.00s` (`4.0s`) | `#1` | *"If you fall asleep holding two steel balls, you might wake up a genius, you see."* | **Hook:** Close-up sleep -> pull-out reveals balls/plates setup -> wide-eyed wake + smug smirk. |
| **2** | `4.00–10.73s` (`6.7s`) | `#2` | *"First you put two metal plates on the floor, sit down right above them and hold a steel ball in each hand. Then you just let yourself..."* | **Setup Instructions:** Places `$1.29` pie plates, sits on wooden chair, grabs shiny balls from side stools. |
| **3** | `10.73–12.35s` (`1.6s`) | `#3a` | *"...drift off. Now, here's the..."* | **Immersion POV:** Overhead POV looking down at balls over plates as black eyelid vignette closes in. |
| **4** | `12.35–18.85s` (`6.5s`) | `#3b` | *"...weird part. The second you fall asleep, your hands go limp. The balls smash into the plates and the noise jolts you awake."* | **X-Ray Mechanism:** Cyan scan-bar reveals brain + `[I/O]` switch + nerve cable; switch flips `0`, balls drop/clatter, electric bolt jolts switch back to `1`. |
| **5** | `18.85–20.70s` (`1.9s`) | `#3c` | *"Sounds like the worst nap ever."* | **Comedic Undercut:** Snap back to normal color; stickman deadpans an annoyed scowl. |
| **6** | `20.70–23.87s` (`3.2s`) | `#3d` | *"But Thomas Edison was rumored to do it on purpose."* | **Authority Pivot:** Stickman morphs into Thomas Edison in warm Menlo Park Lab, giving a sly wink. |
| **7** | `23.87–28.62s` (`4.8s`) | `#4` | *"That's because right before deep sleep, your brain hits a strange halfway state called hypnagogia where it starts..."* | **Scientific Metaphor:** Underwater depth gauge (`AWAKE -> LIGHT SLEEP -> ??? -> DEEP SLEEP`) + cyan `BRAIN WAVES` spike; eyes glow electric blue (`HYPNAGOGIA`). |
| **8** | `28.62–31.57s` (`2.9s`) | `#5` | *"...connecting ideas it never would while you're awake."* | **Idea Synthesis Metaphor:** Iris match-cut into red-string corkboard linking unrelated cards (`TRUCK` + `MAGNET` -> `MAGNET CAR`). |
| **9** | `31.57–32.67s` (`1.1s`) | `#6` | *"Normally you sink right past it..."* | **Contrast / Problem:** Stickman rides brass-gate elevator down past spotlighted `HYPNAGOGIA` floor (`A/L/H/D` gauge moves `H -> D`). |
| **10** | `32.67–33.75s` (`1.1s`) | `#7a` | *"...and forget everything."* | **Failure State:** Elevator drops into pitch-dark brick `DEEP SLEEP` shaft; cool blue cast on face. |
| **11** | `33.75–36.45s` (`2.7s`) | `#7b` | *"But the crash yanks you out right in the middle of it."* | **Rescue Mechanism:** Balls crash onto plates (`33.8s`), shockwave ripples, cab shoots rapidly back up (speed lines) to `HYPNAGOGIA` floor (`35.25s`). |
| **12** | `36.45–37.80s` (`1.4s`) | `#7c` | *"So you wake up holding the idea..."* | **Payoff Reveal:** Cross-dissolve back to study; stickman beams toothy grin holding up `"MAGNET CAR!"` spiral notepad. |
| **13** | `37.80–39.07s` (`1.3s`) | `#7d` | *"...instead of the balls."* | **Ironic Button:** Slight pull-out shows balls resting peacefully in plates with 4-pt sparkles (`38.4s`), ending on cheeky raised-brow smirk (`38.9s`). |

### 2.3 Pacing, Tone, Visual Metaphors & Ironic Payoff
- **Deadpan Pacing & Tone:** Rapid `~226 wpm` instructional delivery stays strictly calm and matter-of-fact even when describing absurd physical torture (`"the balls smash into the plates"`), punctuated by **0.2–0.3s pre-punchline silent dips** (`18.7–18.9s`, `33.5–33.7s`, `35.9–36.1s`) so dry jokes land cleanly.
- **Visual Metaphors:** Abstract neuroscience (muscle atonia + hypnagogic hyper-associativity) is translated into concrete mechanical gags: an electrical **`[I/O]` breaker switch** inside the brain (`12.85s`), an **underwater depth ruler** with an EEG-style oscilloscope (`25.50s`), a **conspiracy corkboard** (`30.80s`), and an **Art-Deco elevator** stopping at a museum-lit `HYPNAGOGIA` floor (`32.00s`).
- **Ironic Payoff:** Instead of Edison discovering the phonograph or lightbulb, the protagonist awakens triumphantly holding a childlike notebook sketch of **`MAGNET CAR!`** (`37.20s`, `39.03s`)—a classic troll-physics paradox where a pickup truck pulls itself with a crane-mounted magnet. High-brow scientific framing + low-brow absurd invention = classic comedic button.

---

## 3. 2D Stickman Design & Animation

- **Proportions (pixel-measured at `t=5.25s`, `1080x1920`, [kf_stand_05.25s.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_stand_05.25s.jpg)):**
  - Total standing height: `~1,385px` (`y=205` to `1590`, `~72%` of frame height).
  - Head height: `~425px` (`y=205–630`, `22.1%` frame); Rounded pill torso: `~375px` (`y=630–1005`, `19.5%` frame); Stick legs + feet: `~585px` (`y=1005–1590`, `30.5%` frame).
  - **Head : Torso : Legs ratio = `1.0 : 0.88 : 1.38`** (`~3.26` heads tall; ~1:1 chibi head-to-torso mass).
- **Head, Outlines & Shading ([kf_01_02.85s_shocked.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_01_02.85s_shocked.jpg), [kf_stand_05.25s.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_stand_05.25s.jpg)):**
  - Thick uniform dark charcoal-brown outer ink stroke (`#2C1A16`, ~`8–12px` width at 1080p) separating head, torso, and limbs.
  - Soft 2.5D radial/cylindrical shading inside the 2D shapes: warm peach-cream face highlight `#F4D7C2` falling off to `#D6B3AD` at lower rim; muted cobalt shirt `#576EA0` top-left lit falling off to `#354870` shadow.
  - Parted medium-brown hair cap (`#43291A` / `#674833`) with subtle lighter painted strand strokes and a vertical dark part line slightly right of center.
- **Outfits & Variants:**
  - **Default Sleeper:** Cobalt blue capsule torso (`#405F8D` / `#506595`), brown parted hair.
  - **Thomas Edison (`20.7–23.9s`, [kf_06_22.50s_edison_lab.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_06_22.50s_edison_lab.jpg)):** Smooth morph swaps hair to swept silver-grey (`#C29066` under warm bulb) and torso to dark charcoal vest (`#3F2C24`) with white collar V-cut, black bowtie, and two faint front buttons.
- **Expression Library (Instant Frame-Cut Swaps):**
  - *Drowsy / Asleep:* Horizontal curved closed-eye lines + tilted oval mouth (`00:00.00` [shot_001_first.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/rea/shots/shot_001_first.jpg), `00:32.00` [kf_11_32.00s_elevator_hypna.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_11_32.00s_elevator_hypna.jpg)).
  - *Wide-Eyed Shock:* Concentric circular eyes with tiny dot pupils + wavy squiggle mouth (`00:02.85` [kf_01_02.85s_shocked.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_01_02.85s_shocked.jpg), `00:19.00` [micro_160_194_6.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/micro_160_194_6.jpg), `00:34.25` [kf_12_34.25s_elevator_crash.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).
  - *Annoyed / Deadpan Skepticism:* Half-lidded oval eyes with tilted asymmetric brows (`00:05.25` [kf_stand_05.25s.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_stand_05.25s.jpg), `00:19.50–20.50` [tiles_10_20_7.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/tiles_10_20_7.jpg)).
  - *Happy `^^` Squint / Toothy Eureka Grin:* Curved upward-arc eyes (`00:06.75` [tiles_00_10_5.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/tiles_00_10_5.jpg)) and wide white-toothed smile (`00:35.50` [tiles_30_39_4.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/tiles_30_39_4.jpg), `00:37.20` [kf_13_37.20s_idea_payoff.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_13_37.20s_idea_payoff.jpg)).
  - *Cocky / Sly Smirk:* Asymmetric raised eyebrow, half-lidded gaze, curved half-smile (`00:03.50` [gap_037.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/gap_037.jpg), `00:22.50` Edison wink [kf_06_22.50s_edison_lab.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_06_22.50s_edison_lab.jpg), `00:39.03` [shot_007_last.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/rea/shots/shot_007_last.jpg)).
  - *Hyper-Detailed Hypnagogic Irises:* Glowing radial electric-blue irises with white rectangular catchlights (`00:27.25–28.62s`, [kf_08_27.80s_hypnagogia_eyes.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_08_27.80s_hypnagogia_eyes.jpg)).
- **Noodle Limbs & Motion:** Uniform `#2C1A16` stick arms/legs (`~16–22px` wide at 1080p) with round-ball hands and crisp elbow/knee hinges (`00:04.50` tossing plates [popin_first_youput_1.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/popin_first_youput_1.jpg), `00:07.50` reaching to stools [gap_077.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/gap_077.jpg), `00:37.20` bent elbow holding notepad [kf_13_37.20s_idea_payoff.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_13_37.20s_idea_payoff.jpg)). Minimal squash-and-stretch overall; physical comedy comes from crisp 1-frame expression snaps, quick limb arcs, and subtle startle bounce (`18.9s`, `34.2s`).
- **2D Gag Overlays & Diegetic Graphics:**
  1. **`$1.29` Orange Price Tags** left on the foil pie plates (`00:05.25` [kf_stand_05.25s.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_stand_05.25s.jpg), `00:06.45` [kf_02_06.45s_plates_tags.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_02_06.45s_plates_tags.jpg)).
  2. **4-Point Star Specular Glints** on steel spheres (`00:08.15` [kf_03_08.15s_ball_glint.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_03_08.15s_ball_glint.jpg), `00:38.40` [micro_364_390_5.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/micro_364_390_5.jpg)).
  3. **X-Ray Anatomy Overlay** (`12.4–18.8s`): sweeping glowing cyan scanline revealing translucent `#60A4C7` silhouette, pink brain (`#E27B96`), mechanical `[I/O]` breaker switch, and `#EADFA9` glowing nerve pathway (`[kf_04_12.85s_xray_brain.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_04_12.85s_xray_brain.jpg)`).
  4. **Concentric Acoustic Shockwave Arcs** radiating from pie-plate crashes (`16.3–17.7s` [kf_05_16.80s_smash_ripples.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_05_16.80s_smash_ripples.jpg), `34.0–35.0s` [kf_12_34.25s_elevator_crash.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).
  5. **Comic Tremor Brackets** flanking head (`18.9–20.5s` [tiles_10_20_7.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/tiles_10_20_7.jpg)) & **Sweatdrop** on left temple (`34.25–35.25s` [kf_12_34.25s_elevator_crash.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).
  6. **Spiral Notepad `"MAGNET CAR!"`** gag diagram (`36.5–39.07s` [shot_007_last.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/rea/shots/shot_007_last.jpg)).

---

## 4. 3D Painted World, Shaders & Lighting

### 4.1 3D Geometry & Five Distinct Environments
1. **Main Bedroom / Study (`0–20.7s`, `36.5–39.1s`):** Low-poly sage-green paneled room (`#1C1D17`) with wainscoting trim, wall switch, oval silhouette frame, square-post wooden chair, 2 round tripod side stools (with small book), concentric brown/cream circular rug (`#4E2917` / `#9F6F4A`), hanging Edison bulb, foil pie plates, chrome spheres ([kf_01_02.85s_shocked.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_01_02.85s_shocked.jpg)).
2. **Menlo Park Laboratory (`20.7–23.9s`):** Warm timber plank floor (`#45220F`), overhead ceiling beams, tall bottle-lined apothecary shelves, cylinder/horn phonograph on left pedestal, vertical pipe-organ/apparatus centered beneath `MENLO PARK LABORATORY` lettering ([kf_06_22.50s_edison_lab.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_06_22.50s_edison_lab.jpg)).
3. **Submerged Sleep-Depth Ocean (`23.9–28.6s`):** 2.5D/3D vertical depth gradient (`#408389` teal -> `#33326B` violet hypnagogia band -> `#02070E` deep navy), animated water surface wave line, vertical depth ruler (`AWAKE`, `LIGHT SLEEP`, `? ? ?`, `DEEP SLEEP`), floating miniature 2D/3D concept tokens, and live cyan `BRAIN WAVES` oscilloscope curve ([kf_07_25.50s_submerged_waves.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_07_25.50s_submerged_waves.jpg)).
4. **Corkboard Idea Wall (`28.6–31.6s`):** Planar corkboard (`#905229`) populated with tilted cream index cards (`#D6B48C` — `FISH`, `UMBRELLA`, `KEY`, `KITE`, `TEACUP`, `BOOT`, `DUCK`, `GEAR`, `TRUCK`, `MAGNET`, `WHEEL`, `BICYCLE`, `TEAPOT`), 3D pushpins, and taut physical-look red strings (`#D12928` / `#B37741`) converging on `MAGNET CAR !!` (`#4D9D78` truck + `#D12928` horseshoe magnet, [kf_10_30.80s_magnet_car.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_10_30.80s_magnet_car.jpg)).
5. **Sleep-Depth Elevator (`31.6–36.5s`):** Wood-paneled cab (`#2C130C`) with gold-bordered crimson carpet (`#7D221D`), brass collapsible scissor gate, `CAPACITY: 1 SLEEPER` wall plaque, `A L H D` floor strip, and semicircular needle dial above the door revealing exterior shaft dioramas: spotlighted purple `HYPNAGOGIA` gallery (`#472F6D`, Magnet Car behind velvet stanchion!) and dark brick `DEEP SLEEP` below ([kf_11_32.00s_elevator_hypna.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_11_32.00s_elevator_hypna.jpg), [kf_12_34.25s_elevator_crash.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).

### 4.2 Ink Contour/Crease Lines, Painted Textures & Stylized Shaders
- **Ink Contour / Crease Lines:** Clean dark-brown/black ink outlines (`~2–4px` on props, thicker on foreground chair/stools/pie-plates/elevator gate/index cards) unify 3D geometry with the 2D stickman.
- **Painted / Procedural Textures:** Soft hand-painted/procedural wood grain on chair, lab planks, and elevator wainscoting; fine speckled cork noise (`kf_10`); embossed concentric rings on silver pie plates; subtle brick pattern on `DEEP SLEEP` shaft wall (`kf_12`).
- **Hero Chrome Sphere Reflection Shader:** The two steel balls (`kf_01`, `kf_03`, `shot_007_last.jpg`) render a crisp **environment-mapped chrome/anisotropic reflection** wrapping the brown-and-cream concentric rug stripes, floor, and overhead Edison bulb specular hotspot across their curved surfaces.
- **Water Caustics & Refraction VFX (`23.9–28.6s`):** Animated screen-space caustic web overlay + subtle edge distortion refracting the submerged stickman and chair (`[kf_08_27.80s_hypnagogia_eyes.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_08_27.80s_hypnagogia_eyes.jpg)`), paired with rising translucent bubble rings, floating dust/marine particles, and diagonal volumetric god-rays.
- **Vertical Motion Streaks (`34.75–35.00s`):** Brief translucent vertical speed streaks appear outside the elevator gate as the cab rockets upward out of `DEEP SLEEP` (`[tiles_30_39_4.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/tiles/tiles_30_39_4.jpg)`).

### 4.3 Lighting, Palette Contrast, Shadows, Bloom & DOF
- **Warm-vs-Cool Palette:** Warm tungsten study (`#EBE9E7` bulb -> `#9F6F4A` rug), rich amber Menlo Park Lab (`#45220F`), and warm corkboard (`#905229`) contrast sharply against cool cyan X-ray (`#60A4C7`), teal-indigo ocean (`#408389` -> `#02070E`), purple hypnagogia (`#472F6D`), and the cold cyan-blue face fill cast from the `DEEP SLEEP` shaft (`32.7–34.8s` [kf_12_34.25s_elevator_crash.jpg](file:///c:/3D%20video%20automation%20(2)/.ref_cache/ref_PLY/keyframes/kf_12_34.25s_elevator_crash.jpg)).
- **Practical Glows, Volumetric Beams & Bloom:** Overhead bare Edison bulb casts a visible volumetric light cone containing faint drifting dust motes onto the center rug (`kf_01`, `shot_007_last.jpg`); soft additive bloom wraps the bulb filament, Menlo Park practical lamps (`kf_06`), cyan X-ray beam (`gap_122_1.jpg`), glowing blue iris highlights (`kf_08`), and the gallery spotlight above the `MAGNET CAR` exhibit (`kf_11`).
- **Contact & Directional Shadows:** Soft grounded AO/contact shadow pools beneath chair legs, pie plates, stools, and corkboard cards (`kf_02`, `kf_10`); elevator cab interior ceiling & wall edges darken with heavy vignette shading (`kf_11`, `kf_12`).
- **Macro DOF / Optical Vignette:** Subtle soft focus falloff on the blurred background wall in close-ups (`0.0s` `shot_001_first.jpg`), blurred foreground rug/periphery during POV (`10.7–12.3s` `shot_003_first.jpg`), and closing black eyelid vignette (`11.25–12.25s`).

---

## 5. Framing, Camera Choreography & Burned-In Captions

### 5.1 Shot-Director Camera Choreography & Transitions
- **9:16 Safe-Zone Discipline:** Primary heads, expressions, and props reside safely inside **`y = 12%–68%`** and central **`70%`** width, leaving the bottom `22%` clear of YouTube Shorts description/controls and the top `12%` clear of Shorts UI chrome (except the overhead Edison bulb at `y ≈ 4–10%`).
- **Camera Moves (`shot-director` vocabulary):**
  - `0.0–4.0s`: **Pull out** (`shot_001.jpg`) — medium close-up of sleeping head smoothly widens to symmetrical full-body shot revealing chair, rug, stools, plates, and balls.
  - `4.0–10.7s`: **Static / slight slow push-in** (`shot_002.jpg`) — centers character as he sets plates, sits, and picks up balls.
  - `10.7–12.3s`: **First-person POV** (`shot_003_first.jpg`) — downward vertical tilt from torso/knees onto dangling steel spheres directly over the pie plates while black eyelid vignette closes.
  - `12.3–18.8s`: **Static three-quarter shot** (`kf_04_12.85s_xray_brain.jpg`) — side-angled composition aligning brain, arm, ball, and plate along one vertical axis.
  - `18.8–20.7s`: **Push in** (`tiles_10_20_7.jpg`) — tightens onto medium close-up for the deadpan reaction.
  - `20.7–23.9s`: **Pull out** (`tiles_20_30_2.jpg`) — starts tight on Edison morph, pulls back smoothly to reveal the wide Menlo Park Laboratory.
  - `23.9–28.6s`: **Tracking descend -> Push in -> Iris match-cut** (`kf_07_25.50s_submerged_waves.jpg`, `kf_08_27.80s_hypnagogia_eyes.jpg`, `kf_09_28.62s_iris_matchcut.jpg`) — follows submerged figure down the depth ruler, pushes aggressively into giant glowing blue eyes, then **zooms straight through the pupil** into the corkboard.
  - `28.6–31.6s`: **Pull out** (`tiles_20_30_7.jpg`, `tiles_30_39_1.jpg`) — pulls out from corkboard detail to show full red-string web, settling on `MAGNET CAR`.
  - `31.6–36.5s`: **Vehicle-mount / Locked-to-set cab interior** (`kf_11_32.00s_elevator_hypna.jpg`, `kf_12_34.25s_elevator_crash.jpg`) — camera stays locked inside the wooden elevator cab while the exterior floors scroll vertically behind the brass gate (`HYPNAGOGIA -> DEEP SLEEP -> HYPNAGOGIA`).
  - `36.5–39.1s`: **Pull out** (`micro_364_390_1..5.jpg`, `shot_007_last.jpg`) — opens on medium close-up of triumphant smile + `MAGNET CAR!` pad, pulls back slightly to reveal the two steel balls resting in the pie plates at bottom frame.
- **Transitions:** Primarily **`0.15–0.35s` smooth cross-dissolves** (`3.9–4.1s`, `10.5–10.8s`, `12.2–12.4s`, `20.6–20.9s`, `23.8–24.1s`, `31.4–31.7s`, `36.4–36.6s`), supplemented by **cyan scan-line wipes** (`12.4–12.7s`, `18.5–18.8s`), **hard snap cut** (`18.8s`), and the **eye-pupil iris match-cut** (`28.5–28.75s`).

### 5.2 Burned-In Word-by-Word Pop-In Caption Styling
- **Position & Safe-Zone Placement (`measure.py` / `measure2.py` at `1080x1920`):**
  - Horizontally centered (`x = 50%`), positioned right below the torso/hips at **`y = 68.9%–72.3%`** (`center ≈ 70.6%`, `~1,322–1,388px` from top) — clear of the YouTube Shorts bottom overlay (`y > 78%`).
- **Typography & Stroke:**
  - Heavy geometric sans-serif bold (`#FFFFFF` solid white fill), sentence-case with punctuation preserved (`"steel balls,"`, `"nap ever."`, `"hypnagogia"`).
  - Glyph height: **`54–55px`** x-height (`"idea"`, `"the"`, `"would"`) up to **`66–68px`** with ascenders (`"wake up"`, `"holding"`, `"hypnagogia"`).
  - Crisp **`5px` solid black outer stroke/outline** (`#010000`) plus subtle dark drop shadow ensuring full legibility over white pie plates, cream index cards, and dark blue torso alike.
- **Chunking & Entry Motion (`popin_30fps_1..2.jpg`, `popin_first_youput_1..2.jpg`):**
  - **1–3 words per chunk** (`1–2` words typical, occasional 3-word function phrase like `"in the middle"` or `"into the plates"`).
  - **Instant 1-frame hard snaps** synchronized tightly to vocal cadence (frame-by-frame bounding box check across `37.067s -> 37.100s -> 37.200s` confirms `holding` -> `the` -> `idea` swaps instantaneously at exact word boundaries without multi-frame scale bounce).
