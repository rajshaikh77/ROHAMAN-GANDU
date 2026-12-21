# The Man Who Mailed an Entire Bank

[Play the film](output/The_Man_Who_Mailed_an_Entire_Bank.mp4) · [Read the shot list](script_and_beats.md) · [View the contact sheet](qa/beats.jpg)

## Preview and edit

Run `npm run dev` in this folder and open the local address printed by Vite. Click the picture to play or pause. The audio control allows scrubbing. The project uses Three.js r186, Vite, a WebGL2 graphics card and the Windows versions of Georgia, Arial Black and Impact. Run `npm ci` to restore the installed dependencies on another computer.

- `src/shots.js` contains the 20 camera paths, poses and prop actions. Shot numbers start at 1. All transforms are sampled from absolute time.
- `src/sets.js`, `src/transport.js` and `src/props.js` build the dioramas. The textures are drawn locally in `src/art.js` and the set modules.
- `src/StickmanRig.js` combines lit inked character cards with individually posed limbs and hats.
- `src/DirectorTimeline.js` renders linear HDR color and depth, lens blur, bloom, ACES, dissolves and captions. In capture mode (`?render=1`), call `window.setTime(seconds)` for a single frame.
- `public/timings.json` contains the original grouped events adjusted for the audio edit under `words`, 191 individual caption cues under `captions`, and the shot list. Microsoft returned one boundary for “Vernal, Utah”. The two captions use the audible gap measured in the recording.

## Rebuild

Python 3.12 with NumPy, Pillow and Playwright, system Chrome, FFmpeg and FFprobe are required. The Chrome launch flags target Windows with Direct3D 11. No network service is needed for a rebuild using the saved performance.

1. Use `python scripts/mix.py` to recreate the sound mix from the saved voice and WordBoundary stream. The score and sound effects are synthesized locally. Only run `python scripts/speak.py` with edge-tts if a new remote voice performance is wanted. Changes to the text or performance may require adjusting word indices and the place-name split.
2. Use `npm run build`, then `python scripts/film.py` for the full-size captures, caption tests and reverse-seek comparisons.
3. Check `qa/early.jpg`, `qa/beats.jpg`, `qa/late.jpg` and `qa/ends.jpg`. The corresponding full-resolution JPEGs are in the same folder.
4. Use `python scripts/film.py render` to encode the film and `python scripts/verify.py` to produce the final verification report.

The town, costumes and scale are stylized. The two-cent stamp is an illustrative motif. The bank received the bricks for its façade by mail. The delivery mark and the final deposit line are visual and verbal jokes.
