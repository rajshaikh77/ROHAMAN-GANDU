# Reference Video Analysis: `0m6G8pDtzNs` — *"The Job Nobody Wants in Japan"*

> **Scope & Evidence Provenance:** All findings below come directly from downloading `https://youtube.com/shorts/0m6G8pDtzNs?si=HWfnNCQOgwpdfXbJ` to `c:\3D video automation (2)\.ref_cache\ref_0m6G\source\video.mp4`, inspecting `source\video.info.json` and `ffprobe`, running local `watch.py` (`balanced`, `1024`, 60 frames in `watch-8k0ux7of\frames\`), running `python -m rea_video decompose --lang en --ocr-lang en` (`rea\`), listening to `rea\stems\original.wav` and `rea\sfx\sfx_*.wav`, and visually inspecting all 60 `watch` frames, `rea\storyboard.jpg`, all 20 `rea\shots\shot_*.jpg` contact sheets, and 38 dense `0.25s–0.30s` tiles (`tiles\tile_*.jpg`).

---

## 1. Video Metadata, Timestamped Transcript & Audio/SFX/Music Cues

### 1.1 Technical & Platform Metadata
- **Video ID / URL:** `0m6G8pDtzNs` (`https://youtube.com/shorts/0m6G8pDtzNs`)
- **Title / Description:** `The Job Nobody Wants in Japan`
- **Channel / Uploader:** `Ricks Clips` (`UC_VeFWlNnRIg558hAeIpJ4w`, upload date metadata: `20261022`)
- **Engagement Snapshot (from `video.info.json`):** 19,537,003 views · 665,219 likes · 11,000 comments
- **Duration:** `60.514s` (`1,815` video frames)
- **Resolution & Aspect:** `608×1080` (`9:16` vertical Shorts format, AV1 `av01.0.04M.08`, ~805 kbps total bitrate)
- **Frame Rate & Cadence:** Exact `30.00 fps` (`30/1`). Frame-difference scan (`1,814` frame transitions) shows only `3` near-duplicate frames (`0.2%`) — **native 30 fps** continuous 3D camera motion and character animation (not 24→30 pulldown AI video).
- **Audio Stream:** `opus`, `48,000 Hz` stereo (decoded to `44,100 Hz` stereo WAV in `rea\stems\original.wav`), overall loudness **`-17.0 dBFS`** (RMS `-16.9 dBFS`, peak **`-2.2 dBFS`**).

### 1.2 Transcript Provenance & Full Timestamped Transcript
- **Caption Provenance:** `video.info.json` lists `subtitles: []` and `automatic_captions: ['en-orig', 'en']` (`language: en-US`), but YouTube timedtext returned `HTTP 429` during metadata fetch, `--no-whisper` was active per brief, and `rea-video` OCR/UVR downloads failed offline inside the sandbox. The full verbatim transcript below was transcribed directly by listening to `rea\stems\original.wav` and cross-verified word-for-word against the burned-in captions in the `0.25s–0.30s` dense tiles (`tiles\tile_*.jpg`) and `watch` frames.

| Time Span | Verbatim Narration & Burned-In Caption Text |
|---|---|
| `00:00.0–00:02.1` | *"It's impossible to get fired in Japan,"* |
| `00:02.1–00:04.5` | *"but companies found something way worse."* |
| `00:04.5–00:09.5` | *"Imagine your boss walks you past your desk to a tiny room with no computer and no work,"* |
| `00:09.2–00:13.6` | *"just a ticking clock and a guy with his feet up scrolling on his phone like he's on vacation."* |
| `00:13.7–00:17.5` | *"Your new job, your boss says, is nothing. Just sit here until six and"* |
| `00:17.5–00:20.1` | *"you're thinking, Wait, I'm getting paid for this."* |
| `00:20.0–00:21.7` | *"At first, it's paradise."* |
| `00:21.8–00:28.5` | *"Then your coworkers start staring when you walk past. The emails stop, and your old desk already has someone else's family photos on it."* |
| `00:28.4–00:33.2` | *"Every Friday, your boss pops his head in with a big smile to ask how you're enjoying your new role."* |
| `00:33.2–00:39.4` | *"Still, the guy in the corner has been doing this for three years and looks happier than anyone in the building."* |
| `00:38.2–00:42.4` | *"So if they want to pay you to do nothing, fine. You kick your feet up right next to him."* |
| `00:42.4–00:49.2` | *"Then one Monday, you walk in and he's gone. His chair is pushed in, his desk is cleared, and nobody will tell you where he went."* |
| `00:49.2–00:55.1` | *"You see, Japanese law makes it almost impossible to fire someone, but there's no law against making them miserable."* |
| `00:55.1–01:00.5` | *"So they take away your work and your friends and just wait because nobody can do nothing forever."* |

### 1.3 Audio, SFX & Music Cues
- **Narration Voice:** Clean, close-mic'd North American male voice-over (median `F0 ≈ 191.7 Hz`, active across **74.2%** of duration per `rea\video\sound.md`), dry studio presence with zero room reverb, mixed cleanly on top (`-17.0 dBFS` overall). Narration runs smoothly across picture cuts (post-laid VO track).
- **Background Music (BGM):** Direct listening to `rea\stems\original.wav` confirms a **continuous, understated comedic/mischievous plucked pizzicato/marimba-style underscore** ducked softly underneath the VO throughout the clip (peaking into brief audible gaps around `~28.9–33.5s`, `~41.4–44.9s`, and `~46.4–48.9s` in `rea\audio.png`). *(Note: `rea-video`'s offline deterministic music detector flagged `present: false` because UVR stem separation failed offline without internet and VO occupied 74% of the track; BPM cannot be reliably measured without clean stem isolation.)*
- **Key Diegetic / Post SFX Cues (verified by listening to `original.wav` & `rea\sfx\sfx_*.wav`):**
  - `00:00.9–00:01.3` (`sfx_01.wav`, `sfx_02.wav`): Mechanical slam / button press + comedic launch whoosh as the `FIRE EMPLOYEE` button is smashed and the stickman rockets through the ceiling.
  - `00:03.7–00:04.7` (`sfx_03.wav`, `sfx_04.wav`, `sfx_05.wav`): Bright metallic **chime/glint ding** (`00:03.75`) synced to the 2D sparkle on the `STORAGE` key, followed by a soft transition swish into the main office.
  - `00:09.5–00:10.5`: Soft subtle wall-clock ticking cue during the *"just a ticking clock"* reveal.
  - `00:15.4–00:15.8`: Faint lid pop / hollow box cue as the boss opens the empty gift box and a moth flies out.
  - `00:18.1` (`sfx_06.wav`): Crisp digital **notification/cash chime** synced to the phone screen lighting up with `PAYROLL DEPOSIT +$4,850`.
  - `00:26.1–00:27.3` (`sfx_07.wav`, `sfx_08.wav`): Transition whoosh + comic sting on *"someone else's family photos on it"*.
  - `00:28.8–00:29.6`: Rapid calendar page-flip flutter across `NOV FRI 4 → 11 → 18 → 25`.
  - `00:34.6–00:34.7` (`sfx_09.wav`, `sfx_10.wav`): Subtle pop/whoosh as the 3-year guy lifts his heels off the desk (`00:35.6` crater reveal).
  - `00:55.4–00:56.9` (`sfx_11.wav`, `sfx_12.wav`): Sharp mechanical **circuit-breaker switch clacks** (`WORK` and `FRIENDS` flipping off to red LEDs) plus sharp turn cue as the cat spins away.
  - `00:59.5` (`sfx_13.wav`): Subtle final chime/button cadence closing on `"forever."`.

---

## 2. Storytelling & Script Breakdown

### 2.1 Hook (`0.0–4.5s`)
- **0–2.1s Slapstick Premise Hook:** Opens immediately at `0.00s` in shallow macro focus on a glowing red **`FIRE EMPLOYEE`** button (`frame_0001.jpg`). Within `1.3s`, a stickman arm slams the button and literally catapults the sitting worker (`Ken`) head-first through the drop ceiling (`tile_01_00_09_1.jpg`, `tile_01_00_09_2.jpg`) as the narrator states the paradox: *"It's impossible to get fired in Japan,"*
- **2.1–4.5s Reversal Hook:** Cross-dissolves to the smiling boss behind his mahogany desk (`frame_0004.jpg`, `frame_0005.jpg`), dangling a gleaming red **`STORAGE`** keychain: *"but companies found something way worse."*

### 2.2 Beat Structure & Editorial Pacing
Although `rea-video` detected 20 shot boundaries (`rea\video\timeline.md`), inspecting the dense tiles reveals **22 functional storytelling/camera beats** (2–4.5s each in setup/escalation, tightening to ~1–3s beats in the social-isolation montage, and culminating in a controlled `10.9s` continuous hallway long take):

| Beat | Time Span | Dur | Story Function | Visual Summary |
|---|---|---|---|---|
| 1 | `00:00.0–00:02.1` | 2.1s | **Hook (Paradox)** | Hand slams `FIRE EMPLOYEE`; Ken rockets through ceiling tile and drops back into chair (`shot_001`–`002`). |
| 2 | `00:02.1–00:04.5` | 2.4s | **Hook (Twist Setup)** | Boss in warm wood office (`誠`) grins and holds up `STORAGE` key (`frame_0004.jpg`–`0005.jpg`). |
| 3 | `00:04.5–00:07.6` | 3.1s | **Relocation** | Boss escorts nervous Ken past `KEN` desk to `STORAGE` door taped over with `CAREER DEVELOPMENT ROOM` (`tile_01_00_09_4.jpg`–`5.jpg`). |
| 4 | `00:07.6–00:09.5` | 1.9s | **Empty Room Reveal** | Desk with yellow tape outlines of missing PC, unplugged cable, `TODAY: nothing`, cobwebbed `TO DO`, `OUT OF ORDER` machine (`frame_0010.jpg`). |
| 5 | `00:09.5–00:13.8` | 4.3s | **False Comfort** | Wall clock ticks (`9:04`) → Ken meets teal-shirt veteran feet-up scrolling beach pic next to `HAWAII` box (`shot_004`). |
| 6 | `00:13.8–00:16.1` | 2.3s | **Assignment Gag** | Boss opens red gift box in doorway; a moth flies out (*"Your new job... is nothing"*, `tile_02_09_21_4.jpg`). |
| 7 | `00:16.1–00:17.5` | 1.4s | **Shift Mandate** | Over-shoulder view of boss beaming in doorway (*"Just sit here until six"*, `shot_006`). |
| 8 | `00:17.5–00:20.1` | 2.6s | **Payday Dopamine** | Phone tap shows `PAYROLL DEPOSIT +$4,850` → dissolves over Ken's stunned-to-beaming face (`shot_007`–`008`). |
| 9 | `00:20.1–00:21.4` | 1.3s | **Peak Illusion** | High-angle sunbeam shot: Ken & veteran in sunglasses sipping umbrella mocktails (*"At first, it's paradise"*, `frame_0022.jpg`). |
| 10 | `00:21.4–00:25.7` | 4.3s | **Social Isolation** | Walk past glaring purple/yellow coworkers (`frame_0024.jpg`) → phone `Inbox (0) No new mail` (`frame_0025.jpg`–`0026.jpg`). |
| 11 | `00:25.7–00:28.8` | 3.1s | **Erased Identity** | Dissolve from mailbox into Mt. Fuji family photo; green-tie replacement sits happily at Ken's old desk (`frame_0027.jpg`–`0028.jpg`). |
| 12 | `00:28.8–00:29.7` | 0.9s | **Time Passage** | Wall calendar flips rapidly across `NOV FRI 4 → 11 → 18 → 25` (`frame_0030.jpg`, `shot_012`). |
| 13 | `00:29.7–00:33.4` | 3.7s | **Passive-Aggressive Check-in** | Boss peeks around doorframe with fixed giant tooth-grin (*"enjoying your new role"*, `shot_013`). |
| 14 | `00:33.4–00:36.5` | 3.1s | **Anchor Comparison** | Veteran smiling in sunbeam for *"three years"*; brief heel-lift reveals two craters worn into desk (`tile_03_21_37_8.jpg`). |
| 15 | `00:36.5–00:39.7` | 3.2s | **Scale Contrast** | Pull-out to night skyscraper: freezing blue floors of frantic workers vs one warm yellow window + pigeon (`frame_0038.jpg`). |
| 16 | `00:39.7–00:42.6` | 2.9s | **Surrender to Comfort** | Ken joins veteran with sunglasses and umbrella drink (`shot_016`). |
| 17 | `00:42.6–00:47.6` | 5.0s | **The Disappearance** | `APR MON 28`: Ken enters alone → veteran is gone, chair neatly pushed in, empty desk shows only two heel craters (`shot_017`–`018`). |
| 18 | `00:47.6–00:49.6` | 2.0s | **Stonewalling** | Ken peeks into hallway; purple & yellow coworkers stare blankly; door swings shut (`shot_019`). |
| 19 | `00:49.6–00:55.1` | 5.5s | **Mechanism Explained** | Continuous hallway move: `CAREER DEVELOPMENT ROOM` door → `FIRE` pull-alarm padlocked with `LABOR LAW` → boss stands smiling beside `ELECTRICAL PANEL` (`tile_05_49_60_1.jpg`–`3.jpg`). |
| 20 | `00:55.1–00:57.6` | 2.5s | **Stripping Purpose & Allies** | Boss opens breaker (`HOPE / LUNCH / WORK / A/C / WI-FI / FRIENDS`), flips `WORK` & `FRIENDS` to red; ceramic cat glares and turns away (`tile_05_49_60_4.jpg`–`6.jpg`). |
| 21 | `00:57.6–01:00.5` | 2.9s | **Ironic Endgame** | Boss sits on folding chair outside under red indicator light (`00:58.3` wide-eyed grin); camera pushes to door window framing trapped Ken inside (`frame_0060.jpg`). |

### 2.3 Pacing, Narration Tone, Visual Metaphors & Ironic Payoff
- **Deadpan Pacing & Second-Person Immersion:** Uses crisp second-person framing (*"Imagine your boss walks you..."*, *"you're thinking..."*, *"you kick your feet up"*) delivered in an unhurried, matter-of-fact documentary-satire voice. Instead of melodramatic yelling, it leaves `0.15s–0.35s` micro-beats before visual punches (`"is... nothing"`, `"and he's... gone"`, `"nobody... can do nothing forever"`).
- **Layered Visual Metaphors (Never Just Illustrative, Always Subversive):**
  1. **Euphemism Sign (`00:06.7–00:07.5`, `01:00.3`):** Black stencil **`STORAGE`** literally covered by masking-taped **`CAREER DEVELOPMENT ROOM` (`キャリア開発室`)** with cheerful sparkles.
  2. **The Ghost Workstation (`00:08.0–00:09.2`):** Yellow tape boxes outline where a monitor, keyboard, and mouse were removed; an unplugged network cable sits beside a sticky note **`TODAY: [ ] nothing`** and a cobwebbed **`TO DO`** tray.
  3. **Empty Gift Box + Moth (`00:15.5`):** Red ribboned gift box opens to reveal nothing but a moth flying out (`tile_02_09_21_4.jpg`).
  4. **Legal Padlock (`00:51.0`):** Wall fire-pull alarm chained shut by a gold padlock reading **`LABOR LAW / 労働法`** (`frame_0052.jpg`).
  5. **Human Control Breaker Box (`00:54.3–00:56.8`):** `ELECTRICAL PANEL / 分電盤` switches labeled **`HOPE`**, **`LUNCH`**, **`WORK`**, **`A/C`**, **`WI-FI`**, **`FRIENDS`** — flipping `WORK` and `FRIENDS` off causes the desk cat statue to physically turn its back (`tile_05_49_60_5.jpg`).
  6. **Desk Heel Craters (`00:35.6`, `00:45.7–00:47.3`):** Two worn oval holes carved into the tabletop by three years of resting shoes become the eerie archaeological trace left when the veteran disappears.
- **Ironic Payoff:** Act 1 sells the room as *"paradise"* ($4,850 paycheck, beach mocktails, warm sunbeam against a cold overtime building). Act 2 flips that exact privilege into a psychological cage: erasing work, email, desk ownership, and social contact until the veteran quietly vanishes—ending with the boss literally camping outside the door window waiting for Ken to break.

---

## 3. 2D Stickman Design & Animation

- **Proportions (~1:3.0 Chibi-Stickman Ratio):** Measured directly on full-body standing characters:
  - **Ken (`frame_0029.jpg`):** Total standing height `~350px` (y `400→750`): head `~115px` (`33%`), rounded capsule torso `~130px` (`37%`), thin stick legs `~105px` (`30%`) → **`1:3.04` head-to-body ratio**.
  - **Boss (`frame_0057.jpg`):** Total standing height `~455px` (y `395→850`): head `~150px` (`33%`), torso `~145px` (`32%`), legs `~160px` (`35%`) → **`1:3.03` ratio**.
- **Head, Outline & 2.5D/3D-Lit Shading:**
  - Heads are wide rounded ovals (`~1.12:1` width-to-height) framed by a **thick uniform charcoal-black outline** (`~4–6px` at 608×1080).
  - Hair caps wrap the upper crown with **3–4 curved painted highlight bands** (dark espresso with gray-brown arcs for Ken & coworkers; silver-gray parted hair for Boss).
  - **Crucial Hybrid Detail:** Heads and capsule torsos are **not unlit flat 2D cutouts** — they receive **3D directional scene lighting and soft specular rim highlights** (e.g., warm orange sconce bloom shading the Boss's right cheek while cool blue hallway ambient shades his left cheek in `tile_05_49_60_3.jpg` at `00:54.35`, and crisp vertical rim highlights along Ken's sky-blue shirt and the veteran's teal capsule torso in `frame_0011.jpg` and `frame_0014.jpg`).
- **Expression Library (Instant Swappable Facial States):**
  - *Wide Concentric Shock Eyes:* Large white rings with centered dot pupils (`00:01.0` `frame_0002.jpg`, `00:28.1` `frame_0028.jpg`, `00:58.35` `frame_0058.jpg`).
  - *Clenched Grid Teeth (Anxiety / Fake-Polite Boss Grin):* Rounded-rectangle mouth divided into 2×4 teeth grid — conveys panic on Ken (`00:01.75`, `01:00.1` `frame_0060.jpg`) and unnerving corporate cheerfulness on Boss when paired with happy `^^` arched eyes (`00:03.75` `frame_0005.jpg`, `00:30.8` `frame_0031.jpg`).
  - *Bored / Suspicious Half-Lids:* Upper horizontal eyelids cutting halfway across dark oval eyes (`00:05.5` `frame_0007.jpg`, `00:40.0` `frame_0041.jpg`, `00:48.4` `frame_0049.jpg`).
  - *Pure Contentment / Sunglasses:* Closed upward arcs + small smile (`00:34.1` `frame_0035.jpg`), or dark oval sunglasses (`00:20.6` `frame_0022.jpg`).
  - *Open-D Happy Mouth / Tongue:* `00:14.2` (`frame_0015.jpg`), `00:32.9` (`tile_03_21_37_7.jpg`), `00:42.1` (`frame_0042.jpg`).
- **Outfits & Silhouette Readability:**
  - **Ken (Protagonist):** Sky-blue capsule shirt, diagonal navy-striped tie, blue lanyard + white ID card, dark brown chunky loafers (`frame_0007.jpg`, `frame_0014.jpg`).
  - **Boss:** Dark navy suit capsule with white V-collar, white triangular pocket square, red diagonal-striped tie (`frame_0004.jpg`, `frame_0055.jpg`).
  - **3-Year Veteran:** Saturated teal-green shirt, warmer golden-peach skin tint (`RGB ~250,210,130` vs cool white/ivory coworkers), brown parted hair, brown shoes (`frame_0012.jpg`, `frame_0035.jpg`).
  - **Coworkers / Replacement:** Color-coded solid capsule shirts (`purple` glasses guy, `yellow` guy, `green` & `orange` desk workers, white-shirt + green-tie desk replacement in `frame_0029.jpg`).
- **Noodle Limbs & Squash-and-Stretch / Motion Smears:**
  - Arms and legs are thin round-capped black tubes (`~6–8px` thick) with circular black ball-hands and simple angled stick-feet/chunky shoes; limbs bend fluidly in smooth arcs when slouching (`frame_0012.jpg`), crossing legs (`frame_0058.jpg`), or tapping a phone (`00:18.5`).
  - **Cartoon Launch & Smear (`00:01.20–00:01.75`):** When the `FIRE EMPLOYEE` button triggers (`shot_001`, `shot_002`), Ken + his chair rocket vertically upward with **vertical white/gray motion streak lines**, arms flung up in a Y-pose, squashing/popping through a square ceiling tile (`00:01.50` `tile_01_00_09_2.jpg`) before snapping back onto the floor.
- **2D Gag Overlays & Micro-Animations:**
  - **Impact Burst Lines (`00:01.20` `shot_001`):** 5 radial black cartoon shock strokes radiating from the slammed button knob.
  - **Dust / Impact Puffs (`00:01.50` `tile_01_00_09_2.jpg`, `00:06.50` `tile_01_00_09_5.jpg`):** Soft semi-opaque white cartoon cloud puffs at bottom edge on launch and beneath Ken's sliding foot.
  - **4-Point Key Sparkle (`00:03.75` `tile_01_00_09_3.jpg`):** Crisp 2D cream/yellow 4-point star glint flashing on the `STORAGE` key ring.
  - **Anime Sweat Drop (`00:01.75`, `00:06.25`, `00:28.4`, `01:00.1`):** Teardrop cyan-white sweat drop pinned to Ken's upper-left forehead.
  - **Winged Box Moth (`00:15.50` `tile_02_09_21_4.jpg`):** 2D translucent-winged bug fluttering straight out of the empty red gift box.
  - **Cat Turn Glare Streak (`00:55.35` `tile_05_49_60_4.jpg`):** Pink-red/black horizontal motion streaks across the ceramic cat statue as it snaps its head away.

---

## 4. 3D Painted World, Shaders & Lighting

- **Geometry Style:** Clean stylized low-to-mid-poly architectural interiors and miniature city blocks (`608×1080` portrait scenes). Props (desks, swivel chairs, filing cabinets, books, cactus, alarm box, breaker panel, mug, clock) use crisp planar bevels and clean silhouettes with zero noisy high-frequency mesh clutter.
- **Ink Contour & Crease Lines:** Every 3D asset (furniture, walls, door frames, alarm housings, skyscrapers, and the exterior pigeon) renders with **consistent charcoal-black ink outlines (`~2–3px`)** — characteristic of inverted-hull / screen-space depth+normal edge detection (notice uniform outer silhouettes on the desk edges in `frame_0010.jpg`, interior door frames in `frame_0008.jpg`, and chair casters in `frame_0047.jpg`).
- **Painted & Procedural Textures:**
  - *Wood-paneled Boss Office (`00:02.5–00:04.5` `frame_0004.jpg`):* Warm brown horizontal wood-grain planks with subtle brush/value bands.
  - *Main Office (`00:05–00:07`, `00:21.5–00:28.7` `frame_0007.jpg`, `frame_0028.jpg`):* Clean off-white plaster walls with pale mint-teal stripe, subtly checkered **royal-blue carpet tile grid** (`#0033CC`–`#1E55E8`).
  - *Storage / Career Development Room (`00:08–00:49` `frame_0010.jpg`, `frame_0035.jpg`):* **Muted sage-green brick/cinderblock tiles** with soft painted brightness variation per block and dark green mortar lines, over a **cool slate-blue square floor tile grid**.
  - *Diegetic Graphic Textures:* Crisp flat vector/canvas decals mapped cleanly onto 3D surfaces — `FIRE EMPLOYEE` hazard stripes (`frame_0002.jpg`), `誠` scroll (`frame_0004.jpg`), `CAREER DEVELOPMENT ROOM / キャリア開発室` taped over `STORAGE` (`frame_0009.jpg`), taped keyboard/monitor outline + `TODAY: nothing` + `OUT OF ORDER` (`frame_0010.jpg`), `KEN` mug & nameplate (`frame_0008.jpg`), iOS-style `9:41` `PAYROLL DEPOSIT +$4,850` & `Inbox (0) No new mail` phone screens (`frame_0020.jpg`, `frame_0025.jpg`), `NOV FRI 4/11/18/25` and `APR MON 7/28` calendars (`frame_0018.jpg`, `frame_0030.jpg`, `frame_0044.jpg`), `LABOR LAW 労働法` padlock (`frame_0052.jpg`), and `ELECTRICAL PANEL 分電盤` (`frame_0055.jpg`).
- **Warm-vs-Cool Palette, Shadows & Practical Lighting:**
  - Strong color temperature storytelling across every scene (measured mean RGBs):
    - *Hook Firing Room (`00:00` `frame_0001.jpg`):* Cool indigo-blue (`77,76,106`) punctuated by warm amber desk surface and glowing red `FIRE` dome.
    - *Boss Office (`00:03` `frame_0004.jpg`):* Rich warm mahogany (`111,74,65`) conveying cozy corporate authority.
    - *Open Main Office (`00:06` `frame_0007.jpg`):* Clinical bright fluorescent white + saturated cobalt carpet (`181,189,213`).
    - *Career Development Room (`00:09–00:49` `frame_0010.jpg`–`0049.jpg`):* Cool teal-green walls (`136,164,142`) sliced by a **sharp rectangular warm golden sunbeam projection** across the wall and floor (`frame_0012.jpg`, `frame_0037.jpg`), softly feather-edged to signal lazy afternoon isolation.
    - *Night Skyscraper Reveal (`00:37–00:39` `frame_0038.jpg`–`0040.jpg`):* Deep indigo-blue city (`40,63,151`) against a dusk purple-pink horizon gradient; 5 floors of overworked cubicles glow cyan-blue while Ken's single tiny window radiates **warm golden-orange practical light**.
    - *Hallway Climax (`00:49.6–01:00.5` `frame_0051.jpg`–`0060.jpg`):* Intense **warm amber wall-sconce pools** (`~3000K` radial falloff on the right wall) colliding directly with **deep cold royal-blue ambient shadow** (`93,85,144`) over the locked `STORAGE` door, shifting into warm yellow glow inside the door's peep-window at `01:00`.
  - **Shadows:** Soft ambient occlusion in wall corners/under desks (`frame_0010.jpg`) + soft directional shadows under chairs/props.
- **VFX, Bloom & Macro Depth of Field (DOF):**
  - **Practical Glows & Bloom:** Additive soft glow halo around the red `FIRE` dome (`frame_0002.jpg`), ceiling panel lights (`frame_0007.jpg`), warm hallway sconces (`frame_0051.jpg`), breaker green/red LEDs (`frame_0055.jpg`), and the glowing warm window on the dark skyscraper (`frame_0038.jpg`).
  - **Macro Shallow DOF:** Heavily utilized at the start to create tactile miniature 3D scale — `00:00.0–00:01.1` (`frame_0001.jpg`–`0002.jpg`) holds razor focus on the foreground `FIRE EMPLOYEE` button while blurring Ken + window into creamy bokeh, then switches to deep/crisp focus at `00:01.25` (`shot_001`); `00:02.75–00:04.5` (`frame_0004.jpg`–`0005.jpg`) reverses focus onto the Boss while blurring the foreground red button.

---

## 5. Framing, Camera Choreography & Caption Styling

### 5.1 Camera Moves (`shot-director` Vocabulary) & Transitions
- **Camera Philosophy:** Almost zero idle static frames — virtually every shot uses a **smooth, continuous 30fps motorized camera move** (push in, pull out, truck, tilt, follow, or combined move) paired with **gentle `0.15s–0.40s` cross-dissolves** (12+ dissolves detected by `rea-video`, e.g., `09.4s`, `13.7s`, `21.4s`, `25.6s`, `28.7s`, `33.3s`, `39.6s`, `42.5s`, `45.2s`, `47.5s`) and only rare sharp hard cuts (`00:01.30` ceiling launch impact).
- **Signature Choreography Highlights:**
  1. `00:00.0–00:01.3` — **Macro Push In + Focus Hold → Cut/Tilt Reveal:** Starts medium-wide on desk (`frame_0001.jpg`), pushes rapidly into macro ECU of the red `FIRE EMPLOYEE` button (`frame_0002.jpg`), then snaps to medium shot tilting up as Ken blasts into the ceiling (`shot_002`).
  2. `00:02.1–00:04.5` — **Cross-Dissolve + Pull Out & Tilt Up:** Starts low over foreground button, pulls out and tilts up to reveal Boss (`frame_0004.jpg`).
  3. `00:04.5–00:09.5` — **Lead Gimbal Follow → Push Through Doorway:** Camera backs smoothly ahead of Boss and Ken walking across the open office (`tile_01_00_09_4.jpg`–`5.jpg`), swings as Boss opens the `CAREER DEVELOPMENT ROOM` door, and **pushes directly through the doorway** (`00:07.5–00:08.5`) to inspect the empty desk (`tile_01_00_09_6.jpg`).
  4. `00:09.5–00:13.8` — **Tilt Down + Pull Out:** Starts tight on the ticking wall clock (`00:09.8` `shot_004`), tilts down and pulls out to reveal the veteran relaxing with feet up as Ken enters frame right.
  5. `00:17.5–00:21.4` — **Push In + Match-Cut Dissolve → High-Angle Sunbeam:** Pushes into the `$4,850` phone screen (`shot_007`), match-dissolves onto Ken's grinning face (`shot_008`), then dissolves into a **high-angle static/gentle drift** over both characters sunbathing (`frame_0022.jpg`).
  6. `00:21.4–00:28.8` — **Walking POV/Lead Truck + Match-Cut Dissolve:** Tracks past staring coworkers, pushes into `Inbox (0)` phone (`00:25.0`), **match-dissolves from the blue mailbox directly into the framed family photo** (`tile_03_21_37_3.jpg`), then pulls out to reveal the green-tie replacement (`shot_011`).
  7. `00:28.8–00:29.7` — **Truck Right (Lateral Track):** Slides from `NOV FRI` flipping calendar across to the doorway (`shot_012`).
  8. `00:36.5–00:39.7` — **Crane/Drone Pull Out:** Pulls back from Ken's green room window out across the cold blue skyscraper facade at twilight (`shot_015`, `frame_0038.jpg`).
  9. `00:49.6–01:00.5` — **10.9s Continuous Hallway Combined-Move Long Take (`shot_020`):** Unbroken continuous move along the hallway wall: starts on `CAREER DEVELOPMENT ROOM` door → trucks right & pushes into `LABOR LAW` padlock (`00:51.3`) → pulls out & trucks right to reveal Boss opening the `ELECTRICAL PANEL` (`00:54.3`) → holds/pans slightly as switches flip and cat turns away (`00:55.6`) → follows Boss sitting down on chair (`00:58.1`) → **trucks left and pushes right up to the door's small glass window** (`00:59.6–01:00.5`) framing Ken trapped inside (`tile_05_49_60_1.jpg`–`8.jpg`).

### 5.2 9:16 Safe-Zone Layout & Burned-In Caption Styling
- **9:16 Safe-Zone Framing:**
  - **Top 0%–18%:** Reserved for background architecture (ceiling tiles, wall clocks, sconce tops, sky gradient) — keeps all key eyes and signs safely below YouTube Shorts top chrome.
  - **Core Action Band (`20%–68%` vertical):** Character faces, eye-lines, `FIRE` button, phone screens, calendar, and breaker switches sit cleanly in the upper-center/mid-frame (`y ≈ 25%–65%`).
  - **Lower Safe Zone (`73%–100%`):** Kept clear of critical faces/text so Shorts title/channel/buttons never obscure visual gags.
- **Burned-In Caption Styling (Measured on `608×1080` Frames):**
  - **Chunking:** **1–2 words per pop** (`"It's"`, `"impossible"`, `"to get"`, `"fired"`, `"your boss"`, `"walks"`), occasionally 3 short words (`"when you walk"`, `"your old desk"`, `"the guy in"`).
  - **Typography:** Heavy geometric/grotesque bold sans-serif (Montserrat ExtraBold / Inter Black look), pure **white fill (`#FFFFFF`)**, thick crisp **black outer stroke (`~3.5px` measured on `frame_0038.jpg`)**, subtle dark drop shadow, sentence-case with punctuation preserved (`"Japan,"`, `"worse."`, `"Wait,"`).
  - **Placement:** Horizontally centered (`x = 50%`), vertically anchored consistently at **`y = 70.3%–71.0%`** (`y ≈ 744–785px` out of `1080px`, `~30–37px` white glyph height = `~2.8%–3.4%` of frame height) — sitting neatly right above the bottom Shorts UI safe zone.
  - **Animation:** Frame-by-frame analysis (`f=00–44` at 30fps) confirms **hard-snap instant word replacement** synchronized to the spoken beat (e.g., `"It's"` `f=00–05` → `"impossible"` `f=06–26` → `"to get"` `f=27–34` → `"fired"` `f=35–43` at constant pixel height with no multi-frame scale-bounce overshoot).

---

## 6. Top Representative Visual Evidence Paths
1. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0001.jpg` (`00:00` — Macro DOF hook, glowing `FIRE` button, blurred stickman, caption placement)
2. `c:\3D video automation (2)\.ref_cache\ref_0m6G\tiles\tile_01_00_09_1.jpg` & `tile_01_00_09_2.jpg` (`00:00–00:02.75` — Ceiling launch smear, 2D burst rays, dust puff, cross-dissolve)
3. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0005.jpg` (`00:04` — Boss executive office warm wood palette, `誠` scroll, `STORAGE` key)
4. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0009.jpg` (`00:08` — `CAREER DEVELOPMENT ROOM` taped over `STORAGE` stencil)
5. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0010.jpg` (`00:09` — Empty room visual metaphors: tape PC outline, `TODAY: nothing`, cobweb `TO DO`, `OUT OF ORDER`)
6. `c:\3D video automation (2)\.ref_cache\ref_0m6G\tiles\tile_02_09_21_4.jpg` (`00:14.9–00:16.4` — Gift box moth gag & doorway lighting)
7. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0020.jpg` (`00:19` — `PAYROLL DEPOSIT +$4,850` phone UI & match-dissolve overlay)
8. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0022.jpg` (`00:21` — High-angle sunbeam `"paradise"` framing + sunglasses/mocktails)
9. `c:\3D video automation (2)\.ref_cache\ref_0m6G\tiles\tile_03_21_37_3.jpg` & `tile_03_21_37_8.jpg` (`00:25.1–00:26.6` mailbox-to-photo match dissolve; `00:35.6` desk heel craters)
10. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0038.jpg` (`00:37` — Night skyscraper cool-blue vs single warm window + clean caption measurement)
11. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0052.jpg` (`00:51` — `FIRE` alarm padlocked with `LABOR LAW 労働法`)
12. `c:\3D video automation (2)\.ref_cache\ref_0m6G\tiles\tile_05_49_60_4.jpg` & `tile_05_49_60_5.jpg` (`00:54.1–00:56.85` — `ELECTRICAL PANEL 分電盤` switches, warm-vs-cool 2.5D character shading, cat glare-turn)
13. `c:\3D video automation (2)\.ref_cache\ref_0m6G\watch-8k0ux7of\frames\frame_0060.jpg` (`01:00` — Final push-in to `CAREER DEVELOPMENT ROOM` peep-window framing Ken trapped inside)
