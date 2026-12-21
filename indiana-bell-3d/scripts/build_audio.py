"""Stage 2 audio pipeline for 1930 Indiana Bell Rotation: Edge TTS WordBoundary VO + SFX + Bed (-14 LUFS)."""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import re
import subprocess
import wave
from pathlib import Path

import edge_tts
import numpy as np

PROJECT_DIR = Path(__file__).resolve().parent.parent
AUDIO_DIR = PROJECT_DIR / "audio"
CLIPS_DIR = AUDIO_DIR / "clips"
PUBLIC_DIR = PROJECT_DIR / "public"
PUBLIC_AUDIO_DIR = PUBLIC_DIR / "audio"

VOICE = "en-US-BrianNeural"
RATE = "+15%"
PITCH = "-2Hz"
SAMPLE_RATE = 48000

# Exact verbatim user script segmented into the 15 visual beats with crisp deadpan micro-pauses.
BEAT_SEGMENTS = [
    {
        "beat_id": "B01",
        "title": "Paradox Hook",
        "camera_cue": "low_angle_push_in_lifted_building",
        "segments": [
            {
                "id": "B01_a",
                "text": "In nineteen thirty, engineers picked up an entire office building, turned it sideways,",
                "pause_after": 0.14,
            },
            {"id": "B01_b", "text": "and the people inside kept working.", "pause_after": 0.14},
        ],
    },
    {
        "beat_id": "B02",
        "title": "Meet Our Office Guy",
        "camera_cue": "office_push_in_desk_to_window",
        "segments": [
            {"id": "B02_a", "text": "Imagine you're this guy. Every morning, same desk, same coffee, same view of Meridian Street.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B03",
        "title": "Need Bigger HQ",
        "camera_cue": "crane_pull_out_corner_lot",
        "segments": [
            {"id": "B03_a", "text": "Now, Indiana Bell needed a bigger headquarters in Indianapolis.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B04",
        "title": "One Problem",
        "camera_cue": "fast_push_in_footprint_problem",
        "segments": [
            {"id": "B04_a", "text": "There was just one problem.", "pause_after": 0.18},
            {"id": "B04_b", "text": "Their old one was sitting on the spot.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B05",
        "title": "Live Switchboards Inside",
        "camera_cue": "lateral_truck_switchboard_cutaway",
        "segments": [
            {"id": "B05_a", "text": "And inside were the switchboards connecting people's phone calls.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B06",
        "title": "Eight Stories on Rollers",
        "camera_cue": "pedestal_descend_to_rollers",
        "segments": [
            {"id": "B06_a", "text": "So instead of tearing it down, they put all eight stories on rollers.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B07",
        "title": "11,000 Tons Weight",
        "camera_cue": "slow_low_truck_under_beams",
        "segments": [
            {"id": "B07_a", "text": "That's eleven thousand tons of brick and steel.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B08",
        "title": "Screw Jacks Push",
        "camera_cue": "macro_push_screw_jacks",
        "segments": [
            {"id": "B08_a", "text": "Crews pushed with jacks, a fraction of an inch at a time.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B09",
        "title": "Spliced Flexible Cables",
        "camera_cue": "follow_track_cable_loops",
        "segments": [
            {"id": "B09_a", "text": "They spliced extra cable into the phone lines.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B10",
        "title": "Swinging Sidewalk",
        "camera_cue": "elevated_orbit_swing_sidewalk",
        "segments": [
            {"id": "B10_a", "text": "Even the sidewalk swung around to follow the front door.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B11",
        "title": "52 South, 90 Turn, 100 West",
        "camera_cue": "isometric_orbit_full_building_move",
        "segments": [
            {
                "id": "B11_a",
                "text": "And while our guy was busy drinking coffee, his entire office rolled fifty two feet south, turned ninety degrees, then slid another hundred feet west.",
                "pause_after": 0.14,
            },
        ],
    },
    {
        "beat_id": "B12",
        "title": "Month Time-Lapse",
        "camera_cue": "pull_out_calendar_timelapse",
        "segments": [
            {"id": "B12_a", "text": "The whole move took about a month.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B13",
        "title": "Phones Worked Entire Time",
        "camera_cue": "push_in_switchboard_success",
        "segments": [
            {"id": "B13_a", "text": "The phones worked the entire time.", "pause_after": 0.16},
        ],
    },
    {
        "beat_id": "B14",
        "title": "Looks Out Window",
        "camera_cue": "intimate_push_in_window_turn",
        "segments": [
            {"id": "B14_a", "text": "Then he looked out the window.", "pause_after": 0.30},
        ],
    },
    {
        "beat_id": "B15",
        "title": "Missing Street Payoff",
        "camera_cue": "ots_rack_focus_static_hold",
        "segments": [
            {"id": "B15_a", "text": "Operator?", "pause_after": 0.24},
            {"id": "B15_b", "text": "I'd like to report a missing street.", "pause_after": 1.35},
        ],
    },
]


def run_ffmpeg(args: list[str]) -> subprocess.CompletedProcess[str]:
    cmd = ["ffmpeg", "-y", "-hide_banner", *args]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"ffmpeg failed: {' '.join(cmd)}\n{res.stderr}")
    return res


def load_wav_mono(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        assert wf.getframerate() == SAMPLE_RATE
        n_ch = wf.getnchannels()
        raw = wf.readframes(wf.getnframes())
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if n_ch > 1:
        data = data.reshape(-1, n_ch).mean(axis=1)
    return data


def save_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    l_clamped = np.clip(left, -0.999, 0.999)
    r_clamped = np.clip(right, -0.999, 0.999)
    interleaved = np.column_stack((l_clamped, r_clamped)).reshape(-1)
    pcm = (interleaved * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


async def download_segment(seg_id: str, text: str) -> None:
    mp3_path = CLIPS_DIR / f"{seg_id}.mp3"
    words_path = CLIPS_DIR / f"{seg_id}.words.json"
    communicate = edge_tts.Communicate(
        text,
        VOICE,
        rate=RATE,
        pitch=PITCH,
        boundary="WordBoundary",
    )
    raw_words: list[dict] = []
    audio_bytes = bytearray()
    async for chunk in communicate.stream():
        ctype = chunk["type"]
        if ctype == "audio":
            audio_bytes.extend(chunk["data"])
        elif ctype == "WordBoundary":
            raw_words.append(
                {
                    "text": chunk["text"],
                    "start": chunk["offset"] / 10_000_000.0,
                    "end": (chunk["offset"] + chunk["duration"]) / 10_000_000.0,
                }
            )
    mp3_path.write_bytes(bytes(audio_bytes))
    words_path.write_text(json.dumps(raw_words, indent=2), encoding="utf-8")


def process_segment(seg_id: str, text: str) -> dict:
    mp3_path = CLIPS_DIR / f"{seg_id}.mp3"
    words_path = CLIPS_DIR / f"{seg_id}.words.json"
    wav_path = CLIPS_DIR / f"{seg_id}.wav"
    raw_words: list[dict] = json.loads(words_path.read_text(encoding="utf-8"))
    run_ffmpeg(["-i", str(mp3_path), "-ar", str(SAMPLE_RATE), "-ac", "1", "-c:a", "pcm_s16le", str(wav_path)])

    samples = load_wav_mono(wav_path)
    thresh = 0.006
    active_idx = np.where(np.abs(samples) > thresh)[0]
    if len(active_idx) > 0:
        first_active = int(active_idx[0])
        last_active = int(active_idx[-1])
    else:
        first_active = 0
        last_active = len(samples) - 1

    onset_sec = first_active / SAMPLE_RATE
    first_wb = raw_words[0]["start"] if raw_words else 0.0
    trim_audio_sec = max(0.0, onset_sec - 0.025)
    trim_audio_samp = int(round(trim_audio_sec * SAMPLE_RATE))
    samples = samples[trim_audio_samp:]
    last_active = max(0, last_active - trim_audio_samp)

    pad_tail = int(0.030 * SAMPLE_RATE)
    keep_end = min(len(samples), last_active + pad_tail)
    samples = samples[:keep_end].copy()
    fade_len = min(int(0.010 * SAMPLE_RATE), len(samples) // 4)
    if fade_len > 0:
        samples[:fade_len] *= np.linspace(0.0, 1.0, fade_len, dtype=np.float32)
        samples[-fade_len:] *= np.linspace(1.0, 0.0, fade_len, dtype=np.float32)

    wb_shift = first_wb - 0.025
    adjusted_words = []
    for idx_w, w in enumerate(raw_words):
        s = max(0.0, w["start"] - wb_shift)
        e = max(s + 0.04, w["end"] - wb_shift)
        txt = w["text"]
        if idx_w == len(raw_words) - 1 and text and text[-1] in ".?!," and txt[-1] not in ".?!,":
            txt = txt + text[-1]
        adjusted_words.append({"text": txt, "start": s, "end": e})

    return {
        "id": seg_id,
        "text": text,
        "samples": samples,
        "duration": len(samples) / SAMPLE_RATE,
        "words": adjusted_words,
        "measured_onset": onset_sec,
        "first_wb": first_wb,
    }


def build_caption_chunks(words: list[dict], beats: list[dict]) -> list[dict]:
    beat_for_word = []
    for w in words:
        mid = 0.5 * (w["start"] + w["end"])
        assigned = beats[-1]["id"]
        for b in beats:
            if b["start"] <= mid <= b["end"] + 1e-4:
                assigned = b["id"]
                break
        beat_for_word.append(assigned)

    short_funcs = {"a", "an", "the", "of", "to", "in", "on", "at", "by", "for", "up", "off", "and", "out", "into", "onto", "was", "were", "all"}
    captions: list[dict] = []
    i = 0
    n = len(words)
    while i < n:
        w0 = words[i]
        b0 = beat_for_word[i]
        chunk = [w0]
        clean0 = re.sub(r"[^a-zA-Z0-9'-]", "", w0["text"]).lower()
        punct_stop = bool(re.search(r"[.,—!?]$", w0["text"]))
        if not punct_stop and i + 1 < n and beat_for_word[i + 1] == b0 and (words[i + 1]["start"] - w0["end"]) < 0.18:
            w1 = words[i + 1]
            clean1 = re.sub(r"[^a-zA-Z0-9'-]", "", w1["text"]).lower()
            combined_len = len(w0["text"]) + 1 + len(w1["text"])
            if combined_len <= 16:
                chunk.append(w1)
                punct_stop1 = bool(re.search(r"[.,—!?]$", w1["text"]))
                if (
                    not punct_stop1
                    and i + 2 < n
                    and beat_for_word[i + 2] == b0
                    and (words[i + 2]["start"] - w1["end"]) < 0.14
                    and (clean0 in short_funcs or clean1 in short_funcs)
                    and combined_len + 1 + len(words[i + 2]["text"]) <= 15
                ):
                    chunk.append(words[i + 2])

        captions.append(
            {
                "text": " ".join(w["text"] for w in chunk),
                "start": round(chunk[0]["start"], 4),
                "end": round(chunk[-1]["end"], 4),
                "beatId": b0,
                "wordIndices": list(range(i, i + len(chunk))),
            }
        )
        i += len(chunk)

    for idx in range(len(captions) - 1):
        c_cur = captions[idx]
        c_nxt = captions[idx + 1]
        if c_cur["beatId"] == c_nxt["beatId"]:
            gap = c_nxt["start"] - c_cur["end"]
            if 0.0 < gap <= 0.14:
                c_cur["end"] = round(c_nxt["start"] - 0.015, 4)
            elif gap < 0:
                c_cur["end"] = round(c_nxt["start"], 4)
    return captions


def add_stereo(buf_l: np.ndarray, buf_r: np.ndarray, t0: float, mono: np.ndarray, gain: float = 1.0, pan: float = 0.0) -> None:
    s0 = int(round(t0 * SAMPLE_RATE))
    if s0 >= len(buf_l):
        return
    src_start = max(0, -s0)
    dst_start = max(0, s0)
    avail = min(len(mono) - src_start, len(buf_l) - dst_start)
    if avail <= 0:
        return
    lg = gain * math.cos((pan + 1.0) * math.pi * 0.25)
    rg = gain * math.sin((pan + 1.0) * math.pi * 0.25)
    chunk = mono[src_start : src_start + avail]
    buf_l[dst_start : dst_start + avail] += chunk * lg
    buf_r[dst_start : dst_start + avail] += chunk * rg


def synth_whoosh(dur: float, f0: float, f1: float, rng: np.random.Generator) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    env = np.sin(math.pi * t / dur) ** 1.6
    freq = f0 * (f1 / f0) ** (t / dur)
    phase = 2.0 * math.pi * np.cumsum(freq) / SAMPLE_RATE
    tone = 0.30 * np.sin(phase)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)
    k = 18
    air = np.convolve(noise, np.ones(k, dtype=np.float32) / k, mode="same")
    return ((tone + 0.75 * air) * env).astype(np.float32)


def synth_bell_ring(dur: float, f: float = 1046.5) -> np.ndarray:
    """Vintage rotary desk telephone chime / bell ring."""
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    pulse = 0.5 + 0.5 * np.sin(2.0 * math.pi * 22.0 * t)
    env = np.minimum(1.0, t / 0.008) * np.exp(-t * 4.5) * pulse
    sig = 0.55 * np.sin(2.0 * math.pi * f * t) + 0.35 * np.sin(2.0 * math.pi * (f * 1.48) * t)
    return (sig * env).astype(np.float32)


def synth_thump(dur: float, f0: float = 110.0) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    freq = f0 * np.exp(-t * 14.0) + 38.0
    ph = 2.0 * math.pi * np.cumsum(freq) / SAMPLE_RATE
    env = np.minimum(1.0, t / 0.004) * np.exp(-t * 8.0)
    return (0.85 * np.sin(ph) * env).astype(np.float32)


def synth_ratchet(dur: float, ticks: int = 5) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    out = np.zeros(n, dtype=np.float32)
    step = dur / max(1, ticks)
    for k in range(ticks):
        t0 = k * step
        s0 = int(round(t0 * SAMPLE_RATE))
        cn = int(0.04 * SAMPLE_RATE)
        ct = np.linspace(0.0, 0.04, cn, endpoint=False, dtype=np.float32)
        sig = (0.5 * np.sin(2.0 * math.pi * 340.0 * ct) + 0.35 * np.sin(2.0 * math.pi * 790.0 * ct)) * np.exp(-ct * 60.0)
        avail = min(cn, n - s0)
        if avail > 0:
            out[s0 : s0 + avail] += sig[:avail]
    return out


def synth_jazz_walking_bed(total_dur: float, silence_before: float) -> tuple[np.ndarray, np.ndarray]:
    """Understated 1930s documentary pizzicato upright-bass & warm brushed chord bed."""
    n = int(round(total_dur * SAMPLE_RATE))
    t = np.linspace(0.0, total_dur, n, endpoint=False, dtype=np.float32)
    bed_l = np.zeros(n, dtype=np.float32)
    bed_r = np.zeros(n, dtype=np.float32)

    # Gentle warm muted pad
    pad = 0.032 * np.sin(2.0 * math.pi * 130.81 * t) + 0.022 * np.sin(2.0 * math.pi * 196.00 * t)
    bed_l += pad
    bed_r += pad

    # Plucky C-minor/F7 upright bassline walking pattern at 112 BPM
    bass_notes = [130.81, 155.56, 174.61, 196.00, 174.61, 155.56, 146.83, 196.00]
    step = 60.0 / 112.0
    bn = int(0.45 * SAMPLE_RATE)
    bt = np.linspace(0.0, 0.45, bn, endpoint=False, dtype=np.float32)
    benv = np.minimum(1.0, bt / 0.01) * np.exp(-bt * 6.8)
    cur = 0.15
    idx = 0
    while cur < silence_before - 0.12:
        f = bass_notes[idx % len(bass_notes)]
        sig = (0.065 * np.sin(2.0 * math.pi * f * bt) + 0.024 * np.sin(2.0 * math.pi * 2.0 * f * bt)) * benv
        s0 = int(round(cur * SAMPLE_RATE))
        avail = min(bn, n - s0)
        if avail > 0:
            pan = 0.22 if idx % 2 == 0 else -0.22
            bed_l[s0 : s0 + avail] += sig[:avail] * (1.0 - pan * 0.4)
            bed_r[s0 : s0 + avail] += sig[:avail] * (1.0 + pan * 0.4)
        cur += step
        idx += 1

    # Clean comedic deadpan drop-out right before "Operator?"
    cut_s = int(round(silence_before * SAMPLE_RATE))
    fade = min(int(0.08 * SAMPLE_RATE), cut_s)
    if 0 < cut_s < n and fade > 0:
        bed_l[cut_s - fade : cut_s] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
        bed_r[cut_s - fade : cut_s] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
        bed_l[cut_s:] = 0.0
        bed_r[cut_s:] = 0.0
    return bed_l, bed_r


async def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--tts-only", action="store_true")
    parser.add_argument("--mix-only", action="store_true")
    args = parser.parse_args()

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    CLIPS_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    if not args.mix_only:
        for beat in BEAT_SEGMENTS:
            for seg in beat["segments"]:
                await download_segment(seg["id"], seg["text"])
        if args.tts_only:
            print(f"Downloaded all {sum(len(b['segments']) for b in BEAT_SEGMENTS)} Edge TTS clips.")
            return

    beats_out: list[dict] = []
    words_out: list[dict] = []
    vo_chunks: list[np.ndarray] = []
    cursor = 0.0

    for beat in BEAT_SEGMENTS:
        beat_start = cursor
        beat_seg_meta = []
        for seg in beat["segments"]:
            res = process_segment(seg["id"], seg["text"])
            seg_start = cursor
            for w in res["words"]:
                words_out.append(
                    {
                        "text": w["text"],
                        "start": round(seg_start + w["start"], 4),
                        "end": round(seg_start + w["end"], 4),
                        "beatId": beat["beat_id"],
                        "segmentId": seg["id"],
                    }
                )
            vo_chunks.append(res["samples"])
            cursor += res["duration"]
            seg_end = cursor
            pause = float(seg["pause_after"])
            if pause > 0.0:
                vo_chunks.append(np.zeros(int(round(pause * SAMPLE_RATE)), dtype=np.float32))
                cursor += pause
            beat_seg_meta.append(
                {
                    "id": seg["id"],
                    "text": seg["text"],
                    "speechStart": round(seg_start, 4),
                    "speechEnd": round(seg_end, 4),
                    "pauseAfter": pause,
                    "measuredOnset": round(res["measured_onset"], 4),
                    "firstWordBoundary": round(res["first_wb"], 4),
                }
            )
        beat_end = cursor
        beats_out.append(
            {
                "id": beat["beat_id"],
                "title": beat["title"],
                "cameraCue": beat["camera_cue"],
                "start": round(beat_start, 4),
                "end": round(beat_end, 4),
                "duration": round(beat_end - beat_start, 4),
                "segments": beat_seg_meta,
            }
        )

    vo_mono = np.concatenate(vo_chunks)
    total_dur = len(vo_mono) / SAMPLE_RATE
    save_wav_stereo(AUDIO_DIR / "vo_master.wav", vo_mono, vo_mono)

    captions = build_caption_chunks(words_out, beats_out)
    b_map = {b["id"]: b for b in beats_out}
    operator_time = round(b_map["B15"]["start"], 4)
    hangup_time = round(b_map["B15"]["segments"][1]["speechEnd"] + 0.12, 4)

    rng = np.random.default_rng(1930)
    bed_l, bed_r = synth_jazz_walking_bed(total_dur, silence_before=operator_time - 0.12)
    sfx_l = np.zeros_like(bed_l)
    sfx_r = np.zeros_like(bed_r)

    add_stereo(sfx_l, sfx_r, 0.20, synth_whoosh(0.65, 160.0, 420.0, rng), gain=0.18, pan=0.0)
    add_stereo(sfx_l, sfx_r, b_map["B04"]["segments"][1]["speechStart"], synth_thump(0.35, 115.0), gain=0.28, pan=0.0)
    add_stereo(sfx_l, sfx_r, b_map["B05"]["start"] + 0.15, synth_bell_ring(0.55, 1174.0), gain=0.14, pan=0.15)
    add_stereo(sfx_l, sfx_r, b_map["B06"]["start"] + 0.10, synth_whoosh(0.75, 420.0, 95.0, rng), gain=0.22, pan=0.0)
    add_stereo(sfx_l, sfx_r, b_map["B07"]["start"] + 0.25, synth_thump(0.50, 82.0), gain=0.38, pan=0.0)  # 11,000 tons drop
    add_stereo(sfx_l, sfx_r, b_map["B08"]["start"] + 0.25, synth_ratchet(1.8, 6), gain=0.24, pan=-0.1)  # screw jack clicks
    add_stereo(sfx_l, sfx_r, b_map["B09"]["start"] + 0.20, synth_whoosh(0.65, 220.0, 680.0, rng), gain=0.18, pan=0.1)
    add_stereo(sfx_l, sfx_r, b_map["B10"]["start"] + 0.20, synth_whoosh(0.85, 140.0, 320.0, rng), gain=0.20, pan=-0.15)
    add_stereo(sfx_l, sfx_r, b_map["B11"]["start"] + 0.30, synth_whoosh(1.25, 110.0, 260.0, rng), gain=0.18, pan=0.0)
    add_stereo(sfx_l, sfx_r, b_map["B12"]["start"] + 0.15, synth_ratchet(1.1, 4), gain=0.16, pan=0.2)  # calendar flips
    add_stereo(sfx_l, sfx_r, b_map["B13"]["start"] + 0.10, synth_bell_ring(0.60, 1318.5), gain=0.16, pan=0.0)
    add_stereo(sfx_l, sfx_r, b_map["B14"]["start"] + 0.15, synth_whoosh(0.55, 260.0, 140.0, rng), gain=0.16, pan=0.0)
    add_stereo(sfx_l, sfx_r, operator_time - 0.10, synth_bell_ring(0.28, 880.0), gain=0.14, pan=0.15)  # phone receiver pickup

    bed_sfx_l = bed_l + sfx_l
    bed_sfx_r = bed_r + sfx_r
    save_wav_stereo(AUDIO_DIR / "sfx_bed.wav", bed_sfx_l, bed_sfx_r)

    raw_mix_wav = AUDIO_DIR / "raw_mix.wav"
    mix_l = vo_mono * 0.90 + bed_sfx_l * 0.55
    mix_r = vo_mono * 0.90 + bed_sfx_r * 0.55
    save_wav_stereo(raw_mix_wav, mix_l, mix_r)

    pass1 = run_ffmpeg(["-i", str(raw_mix_wav), "-af", "loudnorm=I=-14:TP=-2.0:LRA=7:print_format=json", "-f", "null", "-"])
    m = re.search(r"\{[\s\S]*\}", pass1.stderr)
    if not m:
        raise RuntimeError(f"Could not parse loudnorm stats:\n{pass1.stderr}")
    stats = json.loads(m.group(0))

    master_wav = AUDIO_DIR / "master_mix.wav"
    norm_filter = (
        f"loudnorm=I=-14:TP=-2.0:LRA=7:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    run_ffmpeg(["-i", str(raw_mix_wav), "-af", norm_filter, "-ar", str(SAMPLE_RATE), "-c:a", "pcm_s16le", str(master_wav)])
    run_ffmpeg(["-i", str(master_wav), "-b:a", "192k", str(PUBLIC_AUDIO_DIR / "master_mix.mp3")])

    verify = run_ffmpeg(["-i", str(master_wav), "-af", "ebur128=peak=true", "-f", "null", "-"])
    lufs_match = re.findall(r"I:\s*(-?\d+\.\d+)\s*LUFS", verify.stderr)
    tp_match = re.findall(r"Peak:\s*(-?\d+\.\d+)\s*dBFS", verify.stderr)

    timings = {
        "title": "How Engineers Rotated an 11,000-Ton Office Building (1930)",
        "aspect": "9:16",
        "width": 1080,
        "height": 1920,
        "fps": 30,
        "voice": VOICE,
        "rate": RATE,
        "pitch": PITCH,
        "duration": round(total_dur, 4),
        "totalFrames": int(math.ceil(total_dur * 30.0)),
        "wordCount": len(words_out),
        "wpm": round(len(words_out) / (total_dur / 60.0), 1),
        "events": {
            "operatorTime": operator_time,
            "hangupTime": hangup_time,
        },
        "loudness": {
            "targetLufs": -14.0,
            "measuredLufs": float(lufs_match[-1]) if lufs_match else None,
            "measuredPeakDbfs": float(tp_match[-1]) if tp_match else None,
        },
        "beats": beats_out,
        "words": words_out,
        "captions": captions,
    }
    (PUBLIC_DIR / "timings.json").write_text(json.dumps(timings, indent=2), encoding="utf-8")
    print(f"Generated VO+SFX master: {total_dur:.3f}s, {len(words_out)} words ({timings['wpm']} WPM)")
    print(f"Events: operatorTime={operator_time:.3f}s, hangupTime={hangup_time:.3f}s")
    print(f"Loudness: {timings['loudness']}")


if __name__ == "__main__":
    asyncio.run(main())
