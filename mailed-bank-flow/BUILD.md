# The Man Who Mailed an Entire Bank · Flow edition
Vernal, Utah, 1916 · 1080 × 1920 · 30 fps · 1,837 frames

Run these commands from the extracted project root. Use Node 22.12 or newer, npm, Python 3.12, system Chrome with WebGL 2 on Windows and FFmpeg plus FFprobe on PATH. PowerShell may require npm.cmd in place of npm.

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    python -m pip install -r requirements.txt
    npm ci
    npm test
    python scripts/test_audio.py
    npm run dev

Click the canvas for synchronized playback or scrub with the audio control. Stop the development server before building. The archived public folder already includes the final stereo soundtrack and word clock. To recreate them use npm run mix, which operates offline on the saved Brian MP3 and original WordBoundary data. The render does not contact any speech service.

    npm run build
    npm run qa
    python scripts/film.py preview
    npm run render
    npm run verify
    python scripts/playback.py output/The_Mailed_Bank_Flow.mp4

The renderer requires the fingerprint of the reviewed dist and protects an existing MP4. Keep the prior encode under a separate name before rerendering. Review qa/opening.jpg, all beat, join, camera path and impact sheets and the individual 1080 × 1920 captures. Review the actual encode and listen through the transitions. Playback telemetry alone cannot establish creative quality.

## Scene direction

The twenty ideas in script_and_beats.md take place across six continuous camera moves. Each rail uses absolute timestamps and monotone Hermite interpolation with independently adjustable orbit, focus and lens. The director reconstructs the previous shutter from time. Each scene owns its actor rigs and props, so repeated seeks reset all animation. World changes line up a cancellation, two wax seals, a crate label and a brick across five matched cuts.

- src/vernal.js stages the opening, train stop, wall, quotation and passing envelope.
- src/parcels.js stages the continuous counter, rule, demonstration, packing, balance and crate towers.
- src/delivery.js stages the wagon, complaints, bulletin, labels, calendar, bank and stamp.
- src/DirectorTimeline.js drives the camera, seeking checks and original lower-middle caption design. src/finish.js resolves ink, light, depth blur, camera blur, bloom and ACES before captions.
- scripts/mix.py rebuilds this film's specific edit using sample-aligned Edge timings, then constructs the score, impact onsets and normalized stereo mix. The original dry voice SHA-256 is validated by scripts/test_audio.py. scripts/clock.py provides the reusable waveform audit.
- scripts/film.py serves a local build in Chrome and captures deterministic frames. scripts/verify.py decodes the MP4 and checks timing, captions, audio identity, loudness and container properties.

## Editorial decisions

The approved narration remains intact. The short pause before "A package" allows a glance and a gesture. The gaps near 38.25, 55.07 and 57.06 seconds support the pileup, last brick and punchline. The final 1.21 seconds carry the stamp and musical resolution. The speech clock was preserved, including the existing split of the single Vernal, Utah event into two captions.

All production assets and tools are local to this folder. The delivery archive excludes regenerable dependencies, dist, large intermediate captures and the separate finished MP4. The original project stays independent.
