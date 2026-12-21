# Local build and review

This is a self-contained technical fixture. The ball, sample words and three test clicks exercise the pipeline. Replace them together. Never deliver the fixture as a film. The art, rig and finishing modules adapt the approved One Coin — Flow source. They are included here with no runtime dependency on the archive.

Use Node 22.12+ or newer, npm, Python 3.12, FFmpeg and FFprobe on PATH, and Chrome with WebGL 2. Run from this folder. Install dependencies locally. In PowerShell use npm.cmd if needed.

```
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
npm ci
npm test
python scripts/test_audio.py
npm run dev
```

Pause or scrub the local preview. The browser uses audio.currentTime for a real mix. The fixture preview is silent. Its QA render includes synthetic contact pips.

## Make the film

1. Keep approved text in take01/script.txt. Create take01/plan.json with `{"beats":[0],"events":{},"delay":0,"cuts":[]}`. Run `python scripts/clock.py take01 --record en-US-GuyNeural` with the chosen voice and permission to send narration to the speech service. Alternatively put your recorded raw.mp3 and raw.json in take01. The JSON holds a words array of Edge WordBoundary objects with text, offset and duration in 100 ns ticks. Keep takes separate.
2. Inspect review.json, raw speech and decoded dry.wav. Measure any offset once. Use positive delay for speech later than reported. Set cuts only for reviewed silence, e.g. `[[2.15,2.41]]` in original PCM seconds. Preserve intentional pauses. For each beat or event use a zero-based word reference, optional edge (start or end), and optional offset in seconds. Example plan after review follows.
```json
{"beats":[0,{"word":7}],"events":{"tap":{"word":4,"offset":0.02}},"cuts":[],"delay":0}
```
3. Rerun `python scripts/clock.py take01` for every edit. It replaces derived public/timings.json, dry.wav and review.json. Inspect pronunciation, all gaps, word edges and the edited audio by ear. Put any Foley in the take folder and add sounds.json, e.g. `[{"event":"tap","file":"tap.wav","attack":0.01,"db":-18}]`. The file is optional. Run `python scripts/mix.py take01` for a two-pass mono 48 kHz mix. Keep all sound tails within the reviewed clock.
4. Replace src/scene.js with your own staging. Use one set, word-based camera keys and events for triggers. The fixture's absolute times are just demonstration data. Keep the first key at 0 and the last at "end". Use separate aim and focus points in world coordinates. Roll is in radians, field of view in degrees. Evaluate all motions from t. Use travel() and gesture() only for intervals from the original slower baseline. Recompose the set for format.json. Do not accelerate speech. Maintain a beat sheet, opening and continuity plan, sound notes and a review log.
5. Run the following after every edit to the clock, scene or mix.
```
npm run build
npm run qa
npm run render
```
QA serves only dist on ephemeral loopback. If hardware rendering is unavailable append `-- --software` to both QA and render. Check the PNGs listed in qa/checks.json at native size, including each join, each caption onset, impacts and the opening. Add extra peak samples as needed. Fix issues and rebuild. Rendering requires the checked build and refuses to overwrite an MP4. Preserve prior outputs before another render. The fixture exports output/fixture.mp4 and the production mode exports output/film.mp4. FFprobe and a complete decode produce the sibling probe report. Retain sources, raw audio, timings, assets, package-lock.json and scripts.

Use `python scripts/playback.py output/film.mp4` to measure real-time browser playback and decoder drops. Watch all the motion with sound at 1×, especially the first five seconds, rapid travel and all handoffs. Inspect grip, weight, clipping, focus, lighting, caption safety and legibility. Check spoken words, camera arrivals and audible transients at the beginning, middle and end. Repeat after fixes and review the actual encode. Record exceptions and any unperformed checks.
