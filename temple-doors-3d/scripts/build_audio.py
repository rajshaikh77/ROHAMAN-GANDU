"""Stage 2 audio pipeline: Edge TTS WordBoundary VO, micro-SFX, bed, and -14 LUFS mix.

Outputs:
  temple-doors-3d/audio/vo_master.wav
  temple-doors-3d/audio/sfx_bed.wav
  temple-doors-3d/audio/master_mix.wav
  temple-doors-3d/public/audio/master_mix.mp3
  temple-doors-3d/public/timings.json
"""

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

# Each beat lists sub-phrases so deadpan pauses are exact and deterministic.
# `pause_after`: seconds of silence inserted right after this sub-clip.
BEAT_SEGMENTS = [
    {
        "beat_id": "B01",
        "title": "Paradox Hook",
        "camera_cue": "macro_push_in_altar_to_priest",
        "segments": [
            {"id": "B01_a", "text": "In ancient Alexandria, a priest lit a tiny spark.", "pause_after": 0.20},
            {"id": "B01_b", "text": "And told a crowd only the gods could open these doors.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B02",
        "title": "The Miracle Opens",
        "camera_cue": "pedestal_rise_portico_doors",
        "segments": [
            {"id": "B02_a", "text": "Without a single hand touching them,", "pause_after": 0.18},
            {"id": "B02_b", "text": "three tons of solid bronze groaned open.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B03",
        "title": "Crowd Awe vs Deadpan",
        "camera_cue": "crane_pull_out_crowd_scale",
        "segments": [
            {"id": "B03_a", "text": "Citizens dropped to their knees. Meanwhile, the priest stood there,", "pause_after": 0.22},
            {"id": "B03_b", "text": "completely unbothered.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B04",
        "title": "Hero Blueprint",
        "camera_cue": "truck_wipe_column_hero",
        "segments": [
            {"id": "B04_a", "text": "For decades everyone bought it, until engineer Hero sketched what hid under the tiles.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B05",
        "title": "Altar Chamber Reveal",
        "camera_cue": "pedestal_descend_through_floor",
        "segments": [
            {"id": "B05_a", "text": "That altar was not solid stone. It sealed directly onto a hidden bronze tank.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B06",
        "title": "Thermal Expansion Pipe",
        "camera_cue": "slow_push_along_copper_pipe",
        "segments": [
            {"id": "B06_a", "text": "Altar flames heated trapped air, shoving pressure straight down a copper pipe.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B07",
        "title": "Sealed Sphere Siphon",
        "camera_cue": "quarter_orbit_water_sphere",
        "segments": [
            {"id": "B07_a", "text": "Inside a submerged iron sphere, expanding air forced water up a curved siphon.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B08",
        "title": "Hanging Bucket Weight",
        "camera_cue": "follow_pedestal_down_bucket",
        "segments": [
            {"id": "B08_a", "text": "Water poured into a giant hanging bucket, pulling downward on twin ropes.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B09",
        "title": "Axle Hinge Crank",
        "camera_cue": "crane_rise_spinning_axles",
        "segments": [
            {"id": "B09_a", "text": "Those ropes spun brass hinges, smoothly cranking three-ton doors open.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B10",
        "title": "Split Cutaway Summary",
        "camera_cue": "symmetrical_wide_split_diorama",
        "segments": [
            {"id": "B10_a", "text": "No invisible spirits. Just an ancient Roman-era steam trick.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B11",
        "title": "Skeptic Douses Fire",
        "camera_cue": "fast_push_in_skeptic_altar",
        "segments": [
            {"id": "B11_a", "text": "Except one cranky neighbor hated the smoke,", "pause_after": 0.20},
            {"id": "B11_b", "text": "and dumped wine on the altar.", "pause_after": 0.12},
        ],
    },
    {
        "beat_id": "B12",
        "title": "Vacuum Reverse Siphon",
        "camera_cue": "fast_dive_cool_crypt_vacuum",
        "segments": [
            {"id": "B12_a", "text": "Cooling the tank sparked a sudden vacuum, sucking the water straight back out.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B13",
        "title": "Counterweight Slam Reverse",
        "camera_cue": "whip_pedestal_up_bucket",
        "segments": [
            {"id": "B13_a", "text": "The empty bucket rocketed upward, slamming the door hinges into reverse.", "pause_after": 0.10},
        ],
    },
    {
        "beat_id": "B14",
        "title": "Ironic Doorway Slam",
        "camera_cue": "locked_static_doorway_hold",
        "segments": [
            {"id": "B14_a", "text": "While the priest was still standing between them,", "pause_after": 0.24},
            {"id": "B14_b", "text": "bowing for applause.", "pause_after": 1.65},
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
    # Trim trailing digital silence past the last syllable while preserving natural release decay.
    thresh = 0.006  # ~ -44 dBFS
    active_idx = np.where(np.abs(samples) > thresh)[0]
    if len(active_idx) > 0:
        first_active = int(active_idx[0])
        last_active = int(active_idx[-1])
    else:
        first_active = 0
        last_active = len(samples) - 1

    # Align decoded WAV acoustic onset to a crisp 25 ms pre-roll, and map first_wb -> 25 ms
    # so WordBoundary timestamps match actual spoken energy within 1 frame (<20 ms).
    onset_sec = first_active / SAMPLE_RATE
    first_wb = raw_words[0]["start"] if raw_words else 0.0
    trim_audio_sec = max(0.0, onset_sec - 0.025)
    trim_audio_samp = int(round(trim_audio_sec * SAMPLE_RATE))
    samples = samples[trim_audio_samp:]
    last_active = max(0, last_active - trim_audio_samp)

    pad_tail = int(0.030 * SAMPLE_RATE)
    keep_end = min(len(samples), last_active + pad_tail)
    samples = samples[:keep_end].copy()
    # Apply gentle 10 ms edge fades to guarantee click-free stitch.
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
    """Group WordBoundary tokens into tight 1-2 word pop-in captions (max 3 for tiny function words)."""
    # Map each word to its beat so captions never span across a beat cut.
    beat_for_word = []
    for w in words:
        mid = 0.5 * (w["start"] + w["end"])
        assigned = beats[-1]["id"]
        for b in beats:
            if b["start"] <= mid <= b["end"] + 1e-4:
                assigned = b["id"]
                break
        beat_for_word.append(assigned)

    short_funcs = {"a", "an", "the", "of", "to", "in", "on", "at", "by", "for", "up", "off", "and", "out", "into", "onto", "was", "were", "not"}
    captions: list[dict] = []
    i = 0
    n = len(words)
    while i < n:
        w0 = words[i]
        b0 = beat_for_word[i]
        chunk = [w0]
        # Attach next word if it belongs to same beat, small gap (<0.18s), and doesn't break clause/pause
        clean0 = re.sub(r"[^a-zA-Z0-9'-]", "", w0["text"]).lower()
        punct_stop = bool(re.search(r"[.,—!?]$", w0["text"]))
        if not punct_stop and i + 1 < n and beat_for_word[i + 1] == b0 and (words[i + 1]["start"] - w0["end"]) < 0.18:
            w1 = words[i + 1]
            clean1 = re.sub(r"[^a-zA-Z0-9'-]", "", w1["text"]).lower()
            combined_len = len(w0["text"]) + 1 + len(w1["text"])
            if combined_len <= 16:
                chunk.append(w1)
                punct_stop1 = bool(re.search(r"[.,—!?]$", w1["text"]))
                # Allow a 3rd word ONLY if very short function cluster and <= 15 chars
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

    # Extend caption hold across micro-gaps <= 0.12s inside same beat so subtitles don't flicker.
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
    tone = 0.35 * np.sin(phase)
    noise = rng.normal(0.0, 1.0, n).astype(np.float32)
    # Simple moving-average smoothing to shape airy rush
    k = 18
    air = np.convolve(noise, np.ones(k, dtype=np.float32) / k, mode="same")
    return ((tone + 0.8 * air) * env).astype(np.float32)


def synth_chime(dur: float, freq: float) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    env = np.exp(-t * 9.0) * (1.0 - np.exp(-t * 220.0))
    sig = 0.65 * np.sin(2.0 * math.pi * freq * t) + 0.28 * np.sin(2.0 * math.pi * freq * 2.01 * t)
    return (sig * env).astype(np.float32)


def synth_bubbles(dur: float, count: int, rng: np.random.Generator, rising: bool = True) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    out = np.zeros(n, dtype=np.float32)
    for _ in range(count):
        b_dur = float(rng.uniform(0.06, 0.13))
        bn = int(b_dur * SAMPLE_RATE)
        bt = np.linspace(0.0, b_dur, bn, endpoint=False, dtype=np.float32)
        f_start = float(rng.uniform(240, 560))
        f_end = f_start * (1.85 if rising else 0.52)
        freq = np.linspace(f_start, f_end, bn, dtype=np.float32)
        ph = 2.0 * math.pi * np.cumsum(freq) / SAMPLE_RATE
        env = np.sin(math.pi * bt / b_dur) ** 1.4
        sig = np.sin(ph) * env * float(rng.uniform(0.18, 0.35))
        s0 = int(rng.uniform(0.0, max(0.01, dur - b_dur)) * SAMPLE_RATE)
        avail = min(bn, n - s0)
        if avail > 0:
            out[s0 : s0 + avail] += sig[:avail]
    return out


def synth_door_slam(dur: float, rng: np.random.Generator) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    # Massive low bronze thud + metallic gong ring + bright dust puff
    sub_freq = 92.0 * np.exp(-t * 14.0) + 36.0
    sub_ph = 2.0 * math.pi * np.cumsum(sub_freq) / SAMPLE_RATE
    thud = 0.90 * np.sin(sub_ph) * np.exp(-t * 6.8)
    clang = (
        0.35 * np.sin(2.0 * math.pi * 198.0 * t)
        + 0.24 * np.sin(2.0 * math.pi * 311.0 * t)
        + 0.18 * np.sin(2.0 * math.pi * 486.0 * t)
    ) * np.exp(-t * 3.4)
    burst = rng.normal(0.0, 0.55, n).astype(np.float32) * np.exp(-t * 18.0)
    atk = np.minimum(1.0, t / 0.004)
    return ((thud + clang + burst) * atk).astype(np.float32)


def synth_hiss(dur: float, rng: np.random.Generator) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    raw = rng.normal(0.0, 1.0, n).astype(np.float32)
    # High-pass emphasize fizz
    hp = np.diff(raw, prepend=raw[0])
    env = np.minimum(1.0, t / 0.03) * np.exp(-t * 2.8)
    return (hp * env * 0.45).astype(np.float32)


def synth_boing(dur: float) -> np.ndarray:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    freq = 360.0 + 380.0 * (t / dur) + 35.0 * np.sin(2.0 * math.pi * 14.0 * t)
    ph = 2.0 * math.pi * np.cumsum(freq) / SAMPLE_RATE
    env = np.minimum(1.0, t / 0.01) * np.exp(-t * 5.2)
    return (0.45 * np.sin(ph) * env).astype(np.float32)


def synth_ancient_bed(total_dur: float, silence_before: float) -> tuple[np.ndarray, np.ndarray]:
    """Subtle D-Dorian documentary underscore that ducks cleanly before the climax slam."""
    n = int(round(total_dur * SAMPLE_RATE))
    t = np.linspace(0.0, total_dur, n, endpoint=False, dtype=np.float32)
    bed_l = np.zeros(n, dtype=np.float32)
    bed_r = np.zeros(n, dtype=np.float32)

    # Warm soft drone (D2 + A2)
    drone = (
        0.045 * np.sin(2.0 * math.pi * 73.42 * t)
        + 0.025 * np.sin(2.0 * math.pi * 110.00 * t)
    )
    bed_l += drone
    bed_r += drone

    # Gentle ancient harp/pizzicato ostinato at 105 bpm (step = 0.5714s)
    notes = [293.66, 440.00, 349.23, 329.63, 293.66, 261.63, 220.00, 329.63]  # D4 A4 F4 E4 D4 C4 A3 E4
    step = 60.0 / 105.0
    pluck_dur = 0.50
    pn = int(pluck_dur * SAMPLE_RATE)
    pt = np.linspace(0.0, pluck_dur, pn, endpoint=False, dtype=np.float32)
    penv = np.minimum(1.0, pt / 0.008) * np.exp(-pt * 6.5)
    idx = 0
    cur = 0.20
    while cur < silence_before - 0.15:
        f = notes[idx % len(notes)]
        sig = (0.055 * np.sin(2.0 * math.pi * f * pt) + 0.016 * np.sin(2.0 * math.pi * 2.0 * f * pt)) * penv
        s0 = int(round(cur * SAMPLE_RATE))
        avail = min(pn, n - s0)
        if avail > 0:
            pan = 0.25 if idx % 2 == 0 else -0.25
            bed_l[s0 : s0 + avail] += sig[:avail] * (1.0 - pan * 0.4)
            bed_r[s0 : s0 + avail] += sig[:avail] * (1.0 + pan * 0.4)
        cur += step
        idx += 1

    # Hard comedic drop-out right before final slam
    cut_s = int(round(silence_before * SAMPLE_RATE))
    fade = min(int(0.08 * SAMPLE_RATE), cut_s)
    if cut_s < n and fade > 0:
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

    # Compute exact punchline SFX cue times from synthesized words & beats
    b_map = {b["id"]: b for b in beats_out}
    b14_segs = b_map["B14"]["segments"]
    # Doors slam right after "bowing for applause" completes!
    slam_time = round(b14_segs[1]["speechEnd"] + 0.14, 4)
    # Wine douse splash right when B11_b hits "dumped"
    b11_words = [w for w in words_out if w["segmentId"] == "B11_b"]
    douse_time = round(b11_words[1]["start"] if len(b11_words) > 1 else b_map["B11"]["segments"][1]["speechStart"], 4)

    rng = np.random.default_rng(42)
    bed_l, bed_r = synth_ancient_bed(total_dur, silence_before=slam_time - 0.10)
    sfx_l = np.zeros_like(bed_l)
    sfx_r = np.zeros_like(bed_r)

    # Trigger micro-SFX strictly locked to visual events
    add_stereo(sfx_l, sfx_r, 0.35, synth_chime(0.45, 1320.0), gain=0.16, pan=0.15)  # glint/spark
    add_stereo(sfx_l, sfx_r, b_map["B02"]["segments"][1]["speechStart"], synth_whoosh(1.2, 85.0, 145.0, rng), gain=0.22, pan=0.0)  # heavy door groan
    add_stereo(sfx_l, sfx_r, b_map["B03"]["start"] + 0.35, synth_chime(0.18, 290.0), gain=0.10, pan=-0.2)  # knee drop beat
    add_stereo(sfx_l, sfx_r, b_map["B04"]["start"] + 0.12, synth_whoosh(0.45, 320.0, 920.0, rng), gain=0.18, pan=0.2)  # scroll whip
    add_stereo(sfx_l, sfx_r, b_map["B05"]["start"] + 0.05, synth_whoosh(0.75, 420.0, 75.0, rng), gain=0.22, pan=0.0)  # floor dive
    add_stereo(sfx_l, sfx_r, b_map["B06"]["start"] + 0.20, synth_whoosh(0.95, 140.0, 520.0, rng), gain=0.18, pan=0.1)  # thermal surge
    add_stereo(sfx_l, sfx_r, b_map["B07"]["start"] + 0.15, synth_bubbles(2.4, 14, rng, rising=True), gain=0.26, pan=-0.1)  # sphere siphon
    add_stereo(sfx_l, sfx_r, b_map["B08"]["start"] + 0.25, synth_bubbles(2.2, 11, rng, rising=True), gain=0.22, pan=0.15)  # bucket pour
    add_stereo(sfx_l, sfx_r, b_map["B09"]["start"] + 0.10, synth_whoosh(0.80, 120.0, 480.0, rng), gain=0.20, pan=0.0)  # shaft crane up
    add_stereo(sfx_l, sfx_r, b_map["B10"]["start"] + 0.20, synth_chime(0.55, 587.3), gain=0.14, pan=0.0)  # diagram reveal chime
    add_stereo(sfx_l, sfx_r, douse_time, synth_hiss(1.1, rng), gain=0.28, pan=-0.15)  # wine hiss steam
    add_stereo(sfx_l, sfx_r, b_map["B12"]["start"] + 0.10, synth_whoosh(0.95, 650.0, 110.0, rng), gain=0.24, pan=0.0)  # vacuum suck dive
    add_stereo(sfx_l, sfx_r, b_map["B12"]["start"] + 0.35, synth_bubbles(2.0, 12, rng, rising=False), gain=0.25, pan=0.1)  # reverse glug
    add_stereo(sfx_l, sfx_r, b_map["B13"]["start"] + 0.10, synth_whoosh(0.75, 160.0, 1150.0, rng), gain=0.24, pan=0.0)  # rocket bucket whip
    add_stereo(sfx_l, sfx_r, slam_time, synth_door_slam(1.35, rng), gain=0.68, pan=0.0)  # 3-ton door SLAM
    add_stereo(sfx_l, sfx_r, slam_time + 0.14, synth_boing(0.45), gain=0.22, pan=0.12)  # gold headband pop!

    bed_sfx_l = bed_l + sfx_l
    bed_sfx_r = bed_r + sfx_r
    save_wav_stereo(AUDIO_DIR / "sfx_bed.wav", bed_sfx_l, bed_sfx_r)

    # Combine VO (dominant clear speech) + bed/SFX, then two-pass EBU R128 loudnorm to -14 LUFS.
    raw_mix_wav = AUDIO_DIR / "raw_mix.wav"
    mix_l = vo_mono * 0.90 + bed_sfx_l * 0.55
    mix_r = vo_mono * 0.90 + bed_sfx_r * 0.55
    save_wav_stereo(raw_mix_wav, mix_l, mix_r)

    pass1 = run_ffmpeg(
        [
            "-i",
            str(raw_mix_wav),
            "-af",
            "loudnorm=I=-14:TP=-2.0:LRA=7:print_format=json",
            "-f",
            "null",
            "-",
        ]
    )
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

    # Verify final integrated loudness via ebur128
    verify = run_ffmpeg(["-i", str(master_wav), "-af", "ebur128=peak=true", "-f", "null", "-"])
    lufs_match = re.findall(r"I:\s*(-?\d+\.\d+)\s*LUFS", verify.stderr)
    tp_match = re.findall(r"Peak:\s*(-?\d+\.\d+)\s*dBFS", verify.stderr)

    timings = {
        "title": "The Steam Trick That Opened Ancient Temple Doors",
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
            "douseTime": douse_time,
            "slamTime": slam_time,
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
    print(f"Events: douseTime={douse_time:.3f}s, slamTime={slam_time:.3f}s")
    print(f"Loudness: {timings['loudness']}")


if __name__ == "__main__":
    asyncio.run(main())
