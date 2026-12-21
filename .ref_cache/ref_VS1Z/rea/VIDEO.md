---
videomd: 1
name: video
description: '“video”. Made with (inferred): live action 100% (to confirm)'
source:
  file: video.mp4
  sha256: 7bec069229b554069281350753f5e1e9c99157552aabddd3fabe33a096f4e95e
  duration: 64.833
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 22
lang: en
made_mix:
  live_action: 1.0
confidence: 0.411
readers:
- tools
open_questions: 25
generator:
  name: rea-video
  version: 0.1.0
---

# video.mp4

**Verdict** (inferred): Mixed production: live action or AI, to confirm 100%; overlays: animated sticker / GIF, static graphics (composited in code / an editor); real material used: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (64.8s); audio: voice + music 139.7BPM (to confirm, leaning stock library music) + 22 possible sound effects (unconfirmed signal candidates); packaging: stickers / GIFs ×1, 1 possible sound effects at text / sticker pops (unconfirmed)
**Made with** (inferred, by duration): live action 100% (to confirm)
**Remake**: live action 22 shots → 6 scenes, 8 camera setups
**Real material to collect**: 22 shots (100% of the duration), list in `video/remake.md`

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–0.9s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #2 (0.9–3.1s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #3 (3.1–3.4s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #4 (3.4–4.0s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #5 (4.0–7.4s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devic…
- Shot #6 (7.4–13.5s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and devi…
- Shot #7 (13.5–17.8s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and dev…
- 17 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1438 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 50 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 958 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 1071 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 808 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/packaging.md | 178 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 1008 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 742 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 68999 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
