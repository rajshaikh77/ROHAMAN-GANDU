# One Coin — Flow

[Play the approved film](One-Coin-Flow.mp4) · [Editable source](One-Coin-Flow-source.zip) · [Poster](One-Coin-Flow.jpg) · [Style Bible](../../.ref_cache/style_bible.md) · [Production standard](../../production/STANDARDS.md)

This is the pacing, animation and sync benchmark. Its 50 s, 30 fps, 1080 × 1920 canvas and 21 ideas are specific to this film. The five existing art studies remain indexed at the top of the Bible. The following cues come from the local film, its source, the supplied production guide and the interactive workflow guide.

| Watch | What to learn |
|---|---|
| 0–5 s | The spin already has momentum. The slot goes by at about 0.66 s. See the whole machine by 1.24 s, the cup and stream around 2.34 s, the lift at 3.55 s, the grin by 4.89 s. Size changes deliver new evidence. |
| 7.5–13.7 s | A tiny cup gives way to a bucket landing with weight. The camera travels to the diagram. Keep the audience oriented with the vessel between them. |
| 16–23.5 s | Follow payment to the spout, discover the puzzled customer, then return to the opening shell. The coin lands on the pan with a bright sound. |
| 27–34 s | Follow the lever, plug and water. Movement eases at contact and accelerates across the spaces in between. |
| 38–50 s | The coin slips. The mechanism resets. A drop, a face and finally the wide image of the bucket finish the joke. Listen to the spacing between accents. |

The archive's `src/CameraRail.js` has 76 time keys. Study the nonuniform Hermite interpolation, independently composed lens, orientation and focus in one set. `src/DirectorTimeline.js` keeps off-screen state, gaze and grip. `src/finish.js` evaluates the prior shutter analytically and draws captions last. `production/direct.py`, `sound.py`, `studio.py` and `verify.py` demonstrate clock mapping, sound, captures and verification. Inspect as source. Historical coordinates, voices, input rates, latency, cuts, cues, test samples and machine paths are example data. Use the local starter for new work.

## Keeping approved examples

After the user approves a finished revision as a creative example, add a named subdirectory here. Copy the accepted MP4, representative frames and a self-contained editable archive with raw and edited timings, rights-cleared assets, audio, source, lockfile, render and QA scripts, notes and verified measurements. Omit secrets, node_modules, absolute paths and symlinks. Record checksums, test an isolated build, then index the local copies with timestamps and the specific quality approved. Keep this benchmark intact unless explicitly superseded. A plan approval or successful technical check alone does not confer creative acceptance.

## File integrity

- MP4 SHA-256 `5f1c08690603cbabd3a9f27f29ffd04de140e2ce0f1b0e1312e0a4b454debc8e`
- ZIP SHA-256 `30b96944f0a6d5069b7b7cace2fc6b4723119de81f34a6e6f8588b9f9b547743`
