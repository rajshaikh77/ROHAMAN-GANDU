# Short-form production standard

Start from [AGENTS.md](../AGENTS.md). [Style Bible §6](../.ref_cache/style_bible.md#6-pacing-and-retention) owns the creative targets, opening rhythm and allowed exceptions. [One Coin — Flow](../references/Production-Standards/README.md) is the calibrated pacing example. Do not accelerate that example again. Preserve the five art studies' ink, lighting, texture and typography. The [starter instructions](template/BUILD.md) cover exact commands. The current brief and its approval gates apply first.

## 1 · Story and movement

Confirm missing format, source and approvals before production. Keep approved narration verbatim. For an original script follow the Bible's hook, causal explanation and payoff. Plan approximately 2–5 s per idea. Make a map of reachable subjects, obstacles, entrances, sightlines and light sources. For each row of the beat sheet fill in all columns.

| Time and spoken cue | New information and focal point | Pose, gaze and grip | Lens, path, focus and arrival | Prop and environment response | Exit direction and shared anchor | Sound and clock event |
|---|---|---|---|---|---|---|
| Word index and offset | What becomes clear here | Before, contact, after | Start, travel, short read | Cause and consequence | Next clue or reason for cut | Contact, accent or quiet |

Plan 0–5 s separately. Compare the number of distinct discoveries against a slower baseline. Record the baseline travel distance, duration and character gesture interval once. Apply §6 to unadjusted intervals only. Reallocate the saved time to discoveries or reactions while protecting readability. Watch the test at normal speed and record exceptions. A change of word alone is no visual development.

## 2 · Narration, edit and sound

1. Record clean natural speech or use edge-tts with WordBoundary and no speed change. Archive exact text, raw audio, voice settings and raw boundaries. Check pronunciation, joins, dropped or repeated words and decoding delay against actual speech near the beginning, middle and end. Regenerate defective speech. Do not stretch the recording.
2. Decode once to 48 kHz PCM. Inspect the dry waveform and listen end to end. Flag acoustic silences and between-word gaps over roughly 0.6 s including the head and tail. Inspect shorter awkward joins by ear. Log a keep or edit decision for each. Leave breaths, setup and joke pauses intact. Only remove confirmed dead air inside silence with quiet handles. Listen again for clicks and abrupt joins. Never trim from a threshold alone.
3. Build one final sample clock from those edits. For each original event subtract all removed samples preceding it, then convert to seconds. Regenerate boundaries if speech changes. Rebuild captions, poses, expressions, props, camera and focus keys, transitions, effects, ambience, music and end frame from the new clock. Retire old captures and builds. Round only at output. Keep intentional sound tails in the final clock.
4. Mix unobtrusive room tone, isolated impacts, foley, swishes or musical accents under the voice. Align the audible transient to the visible hit, accounting for attack and sample lead-in. Avoid a swish on every move. Duck busy layers. Use two-pass FFmpeg loudnorm near −14 LUFS integrated with true peak headroom (try −1.5 dBTP, verify the AAC stays below −1 dBTP). Verify the PCM length did not change and listen on small speakers where possible.
5. Use final word starts and ends. Inspect punctuation, combined tokens, numbers and proper names. Split or merge captions with measured speech anchors as needed. Keep the Bible's white, black-stroked pop or snap after scene effects. Avoid lingering words during pauses. Check the first and last frame of short words and the longest caption.

## 3 · Three.js implementation

Create an independent folder using [new_video.py](new_video.py). Use the installed Three.js specialties for design. Carry a world across beat boundaries. Sample camera position, aim, focus, aperture, roll and field of view on a common nonuniform rail. Keep the up vector unambiguous. Test acceleration, arrival, through velocity and clipping between keys. Prefer a foreground wipe or matching motion for a real change of time or location. Document any necessary cut and reset shutter history there. Never hide a jump by blurring the whole frame.

Sample everything at absolute time, including offscreen actors, grips, particles, shadows and the previous shutter. Seed variation. Check anatomy and floor contact throughout. Frame each aspect independently at final size. For vertical respect §5 UI and caption margins. In square and wide, reblock lateral travel and verify the reading area against the destination UI. Keep face, clue and captions distinct.

## 4 · Required checks before delivery

Save evidence and decisions per film. Mark gaps explicitly. Automated checks supplement perceptual review.

- **Full-resolution pass** — clean build, no console, shader or WebGL errors. Check every beat at entry, interior, peak action and exit. Step both sides and through every transition. Check deterministic forward, reverse and random seeks. Include actor silhouettes, hand contact, scale, feet, shadows, lighting, fog, bloom, focus, depth, clipping, highlights, blur, UI and caption contrast.
- **Playback pass** — watch the first five seconds separately with sound. Watch the entire moving preview at 1× with audio. Repeat the fastest moves and all joins at 1×. Look for jumps in position, rotation, focus, brightness or momentum, dead holds, motion sickness, competing action and missing cause and effect. Check whether each new clue can actually be read. Stills and frame differences alone cannot establish this.
- **Sync pass** — compare captions to each spoken word and reveals to key syllables. Step through gestures, camera arrivals, impacts and audible attacks. Inspect flagged and shorter gaps. Check beginning, middle and end for drift and listen for intelligibility. Investigate deviations greater than a frame at hard contacts. Record intentional leads and lags.
- **Delivery pass** — fix problems and repeat affected checks plus full playback. Encode constant 30 or 60 fps H.264 yuv420p, AAC, faststart. Probe dimensions, rates, frame count, stream starts, duration, loudness and true peak. Decode the full MP4 and watch the final file with sound. Use [watch](../.agents/skills/watch/SKILL.md) for targeted frame and sound analysis when useful. Compare revisions to the original, label judgments and measurements, report missing checks, and deliver the requested links and local reveal.

## 5 · Maintenance

Keep the generator, template, reference index, agent entry points and skills in this workspace. Use only relative runtime paths and a project lockfile. Never rely on a previous film, a shared node_modules or chat history. Test a fresh copy in isolation after changes. Follow the workspace skill-management policy before touching skills. Review local adaptations against [the project lock](skills.lock.json) before any upstream update. Preserve originals and use the reference index's explicit acceptance procedure.
