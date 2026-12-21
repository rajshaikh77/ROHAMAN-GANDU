# The Man Who Mailed an Entire Bank · Flow edition

[Play the revision](output/The_Mailed_Bank_Flow.mp4) · [Beat sheet](script_and_beats.md) · [Build instructions](BUILD.md)

## Comparison

| Measure | Original | Flow edition |
|---|---|---|
| Runtime | 61.233 s | 61.233 s |
| Frame count | 1,837 | 1,837 |
| Structure | 20 independent setups | 20 ideas in six continuous camera paths with 145 time keys |
| Handoffs | 15 dissolves, four direct cuts | 14 continuous handoffs and five matched cuts |
| Opening | Gradual move toward a held brick | Drop, recoil, banker, address, stamp, date and street reveal |
| Animation | Isolated actions in separate setups | Prop tracking, anticipation, gaze, reactions, carry and follow-through |
| Sound | Crate sound roughly 0.40 s ahead of first landing | Timed drops, count taps, bell, new foley and stamp follow the same event clock |
| Narration | Brian, 190 boundary events | Identical dry voice SHA-256 and retained pauses |
| Word captions | 191 | Same 191, placed at nearest 30 fps frame |
| Audio | −14.05 LUFS and −1.58 dBTP | −14.05 LUFS and −1.56 dBTP |

### What to watch

- **0–5 s** — The initial impact, address and cancellation turn a still introduction into a visual question. The printed date becomes the town sign.
- **18.67–41.83 s** — Follow the wax seal into the sorting room. The same camera visits the rule, empty scale, packing table, loaded scale and towers of crates. The changing size of the clerk against the towers is the second payoff.
- **55.67–61.23 s** — The red brick matches across locations. The camera continues toward the tired postman, then pulls back as the stamp strikes. The final sound tail is deliberate.

The visual assessments above are editorial judgments. The creative percentages describe starting targets, not measured viewer retention. The motion comparison in qa/comparison.json measures absolute luma differences between consecutive downscaled frames outside the caption region. It is sensitive to texture and lighting and cannot measure camera velocity directly.

## Verification

- Captured 62 beat and endpoint frames plus 299 targeted camera, transition, opening, action and closing samples at 1080 × 1920. Reviewed contact sheets and close-ups. Inspected all 19 handoffs. Fixed early framing, label clearance, hand placement, coverage of exposed set edges and the initial caption error.
- All 20 reverse samples matched the reference transforms and raw RGBA values exactly. JPEG re-encoding can change a few channel values. The raw-pixel test precedes compression. No console or WebGL errors were recorded.
- The live WebGL preview used the soundtrack clock at 1× and visited all 1,837 consecutive frame indices. All 191 caption starts were within 16.64 ms of the edited word schedule. This measurement checks frame quantization, not acoustic speech-recognition accuracy.
- Reviewed the dry recording and mixed soundtrack. Pauses around 28.03, 38.25, 55.07, 57.06 and 60.02 seconds provide emphasis, transition time or the final sound tail. No narration edits were needed.
- Decoded the whole MP4, checked timestamps, 62 encoded caption regions, AAC equivalence and loudness. H.264 yuv420p, 30 fps CFR, 48 kHz stereo AAC, faststart, matching stream lengths, zero consecutive duplicate frames.
- Normal-speed headless Chrome playback reported zero dropped frames and zero stalls after decoder warm-up. Visual review used sampled frames from the live preview, transitions, encoded video and 18 local watch cues, plus listening to the complete soundtrack in sections. The checks did not include a physical phone or in-platform UI test.

The separate source archive is a production deliverable. Creative benchmark promotion remains pending explicit acceptance.
