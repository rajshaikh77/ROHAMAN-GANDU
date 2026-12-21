"""Stage 5 parallelized deterministic 30fps H.264 + AAC final MP4 renderer."""

from __future__ import annotations

import argparse
import base64
import functools
import http.server
import json
import socketserver
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from playwright.sync_api import sync_playwright

PROJECT_DIR = Path(__file__).resolve().parent.parent
TIMINGS_PATH = PROJECT_DIR / "public" / "timings.json"
AUDIO_WAV = PROJECT_DIR / "audio" / "master_mix.wav"
OUT_DIR = PROJECT_DIR / "output"
CHUNKS_DIR = OUT_DIR / "chunks"
OUT_MP4 = OUT_DIR / "hero_temple_doors_9x16.mp4"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, format: str, *args) -> None:
        pass


class ThreadedServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def start_local_server(directory: Path) -> tuple[ThreadedServer, int]:
    handler = functools.partial(QuietHandler, directory=str(directory))
    server = ThreadedServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def has_valid_chunk(chunk_mp4: Path, expected_frames: int) -> bool:
    if not chunk_mp4.exists() or chunk_mp4.stat().st_size < 100_000:
        return False
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", str(chunk_mp4)],
        capture_output=True,
        text=True,
    )
    return res.returncode == 0 and res.stdout.strip() == str(expected_frames)


def render_chunk(
    worker_id: int,
    url: str,
    start_frame: int,
    end_frame: int,
    fps: int,
    width: int,
    height: int,
    chunk_mp4: Path,
) -> None:
    count = end_frame - start_frame
    if has_valid_chunk(chunk_mp4, count):
        print(f"[W{worker_id}] Reusing valid {chunk_mp4.name} ({count} frames)", flush=True)
        return
    # Stagger concurrent Chromium startups cleanly to prevent SwiftShader boot lockups
    time.sleep(worker_id * 1.5)
    ffmpeg_cmd = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-f",
        "image2pipe",
        "-vcodec",
        "png",
        "-r",
        str(fps),
        "-i",
        "-",
        "-an",
        "-c:v",
        "libx264",
        "-preset",
        "medium",
        "-crf",
        "16",
        "-pix_fmt",
        "yuv420p",
        "-r",
        str(fps),
        str(chunk_mp4),
    ]
    ff_proc = subprocess.Popen(
        ffmpeg_cmd,
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )

    console_errors: list[str] = []
    page_errors: list[str] = []
    t0 = time.perf_counter()

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                channel="chrome",
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                ],
            )
            try:
                page = browser.new_page(viewport={"width": width, "height": height})
                page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
                page.on("pageerror", lambda err: page_errors.append(str(err)))
                page.goto(url, wait_until="domcontentloaded")
                page.wait_for_function("() => window.__DIRECTOR__ && window.__DIRECTOR__.ready === true", timeout=60000)

                assert ff_proc.stdin is not None
                for i, frame_idx in enumerate(range(start_frame, end_frame), 1):
                    t = frame_idx / fps
                    data_url = page.evaluate(
                        "(t) => { window.__DIRECTOR__.setTime(t); return window.__DIRECTOR__.getFrameDataUrl('image/png'); }",
                        t,
                    )
                    ff_proc.stdin.write(base64.b64decode(data_url.split(",", 1)[1]))
                    if i % 100 == 0 or i == count:
                        dt = time.perf_counter() - t0
                        rate = i / max(0.01, dt)
                        eta = (count - i) / max(0.01, rate)
                        print(f"[W{worker_id}] {i}/{count} frames ({rate:.2f} fps, ETA {eta:.0f}s)", flush=True)
            finally:
                browser.close()
    finally:
        if ff_proc.stdin:
            ff_proc.stdin.close()

    _, stderr = ff_proc.communicate()
    if ff_proc.returncode != 0:
        raise RuntimeError(f"Worker {worker_id} ffmpeg failed:\n{stderr.decode('utf-8', 'replace')}")
    if console_errors or page_errors:
        raise RuntimeError(f"Worker {worker_id} browser errors: {console_errors} {page_errors}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--workers", type=int, default=3)
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    CHUNKS_DIR.mkdir(parents=True, exist_ok=True)
    timings = json.loads(TIMINGS_PATH.read_text(encoding="utf-8"))
    fps = int(timings["fps"])
    total_frames = int(timings["totalFrames"])
    width = int(timings["width"])
    height = int(timings["height"])

    workers = max(1, args.workers)
    chunk_size = (total_frames + workers - 1) // workers
    ranges = []
    for w in range(workers):
        s = w * chunk_size
        e = min(total_frames, (w + 1) * chunk_size)
        if s < e:
            ranges.append((w, s, e, CHUNKS_DIR / f"chunk_{w:02d}.mp4"))

    server, port = start_local_server(PROJECT_DIR)
    url = f"http://127.0.0.1:{port}/?render=1"
    print(f"Rendering {total_frames} frames @ {width}x{height} {fps}fps across {len(ranges)} workers...", flush=True)
    t0 = time.perf_counter()

    try:
        with ThreadPoolExecutor(max_workers=len(ranges)) as pool:
            futs = [
                pool.submit(render_chunk, wid, url, s, e, fps, width, height, cmp4)
                for wid, s, e, cmp4 in ranges
            ]
            for f in futs:
                f.result()
    finally:
        server.shutdown()

    concat_list = CHUNKS_DIR / "concat.txt"
    concat_list.write_text(
        "\n".join(f"file '{cmp4.name}'" for _, _, _, cmp4 in ranges),
        encoding="utf-8",
    )
    video_only = OUT_DIR / "video_only.mp4"
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(video_only)],
        check=True,
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-i",
            str(video_only),
            "-i",
            str(AUDIO_WAV),
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-shortest",
            "-movflags",
            "+faststart",
            str(OUT_MP4),
        ],
        check=True,
    )
    print(f"Rendered and muxed cleanly in {time.perf_counter() - t0:.1f}s -> {OUT_MP4}", flush=True)


if __name__ == "__main__":
    main()
