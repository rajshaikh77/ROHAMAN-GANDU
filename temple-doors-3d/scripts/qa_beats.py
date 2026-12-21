"""Stage 4 Headless Chrome WebGL QA harness using verified Windows Chrome + SwiftShader flags."""

from __future__ import annotations

import base64
import functools
import hashlib
import http.server
import json
import socketserver
import subprocess
import sys
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

PROJECT_DIR = Path(__file__).resolve().parent.parent
QA_DIR = PROJECT_DIR / "qa"
TIMINGS_PATH = PROJECT_DIR / "public" / "timings.json"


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


def main() -> None:
    QA_DIR.mkdir(parents=True, exist_ok=True)
    timings = json.loads(TIMINGS_PATH.read_text(encoding="utf-8"))
    beats = {b["id"]: b for b in timings["beats"]}
    douse_t = timings["events"]["douseTime"]
    slam_t = timings["events"]["slamTime"]

    shots = [
        ("01_frame0_hook", 0.35),
        ("02_B01_hook_end", beats["B01"]["start"] + beats["B01"]["duration"] * 0.72),
        ("03_B02_doors_open", beats["B02"]["start"] + beats["B02"]["duration"] * 0.78),
        ("04_B03_crowd_kneel", beats["B03"]["start"] + beats["B03"]["duration"] * 0.70),
        ("05_B04_blueprint", beats["B04"]["start"] + beats["B04"]["duration"] * 0.65),
        ("06_B05_crypt_reveal", beats["B05"]["start"] + beats["B05"]["duration"] * 0.70),
        ("07_B06_thermal_pipe", beats["B06"]["start"] + beats["B06"]["duration"] * 0.65),
        ("08_B07_water_sphere", beats["B07"]["start"] + beats["B07"]["duration"] * 0.60),
        ("09_B08_sinking_bucket", beats["B08"]["start"] + beats["B08"]["duration"] * 0.65),
        ("10_B09_spinning_axles", beats["B09"]["start"] + beats["B09"]["duration"] * 0.55),
        ("11_B10_split_wide", beats["B10"]["start"] + beats["B10"]["duration"] * 0.65),
        ("12_B11_wine_douse", douse_t + 0.18),
        ("13_B12_vacuum_reverse", beats["B12"]["start"] + beats["B12"]["duration"] * 0.62),
        ("14_B13_bucket_rockets", beats["B13"]["start"] + beats["B13"]["duration"] * 0.55),
        ("15_B14_pre_slam_panic", slam_t - 0.18),
        ("16_B14_climax_slam", slam_t + 0.24),
    ]

    console_errors: list[str] = []
    page_errors: list[str] = []
    server, port = start_local_server(PROJECT_DIR)
    url = f"http://127.0.0.1:{port}/?render=1"
    print(f"Serving at {url}", flush=True)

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
                page = browser.new_page(viewport={"width": 1080, "height": 1920})
                page.on(
                    "console",
                    lambda msg: (console_errors.append(msg.text), print("CONSOLE ERR:", msg.text, flush=True))
                    if msg.type == "error"
                    else None,
                )
                page.on("pageerror", lambda err: (page_errors.append(str(err)), print("PAGE ERR:", err, flush=True)))
                page.on(
                    "requestfailed",
                    lambda req: (
                        console_errors.append(f"REQ FAILED {req.url}: {req.failure}"),
                        print("REQ FAILED:", req.url, req.failure, flush=True),
                    ),
                )
                page.on(
                    "response",
                    lambda res: (
                        console_errors.append(f"HTTP {res.status} {res.url}"),
                        print(f"HTTP {res.status}: {res.url}", flush=True),
                    )
                    if res.status >= 400
                    else None,
                )

                page.goto(url, wait_until="domcontentloaded")
                page.wait_for_function("() => window.__DIRECTOR__ && window.__DIRECTOR__.ready === true", timeout=20000)

                gl_info = page.evaluate(
                    """() => {
                      const c = document.getElementById('webgl-canvas');
                      const gl = c.getContext('webgl2') || c.getContext('webgl');
                      return {
                        w: c.width,
                        h: c.height,
                        version: gl ? gl.getParameter(gl.VERSION) : null,
                        renderer: gl ? gl.getParameter(gl.RENDERER) : null,
                        err: window.__DIRECTOR_ERROR__ || null
                      };
                    }"""
                )
                print("WebGL Info:", gl_info, flush=True)

                saved_paths: list[Path] = []
                for label, t in shots:
                    data_url = page.evaluate(
                        """(t) => {
                          window.__DIRECTOR__.setTime(t);
                          return window.__DIRECTOR__.getFrameDataUrl('image/png');
                        }""",
                        float(t),
                    )
                    raw = base64.b64decode(data_url.split(",", 1)[1])
                    out_path = QA_DIR / f"{label}.png"
                    out_path.write_bytes(raw)
                    saved_paths.append(out_path)
                    state = page.evaluate("() => window.__DIRECTOR__.getState()")
                    print(f"Captured {label} at t={t:.2f}s -> beat={state['beatId']} ({len(raw)//1024} KB)", flush=True)

                h1 = hashlib.md5(
                    page.evaluate(
                        "(t)=>{window.__DIRECTOR__.setTime(t); return window.__DIRECTOR__.getFrameDataUrl('image/png');}",
                        float(slam_t + 0.24),
                    ).encode()
                ).hexdigest()
                page.evaluate("() => window.__DIRECTOR__.setTime(12.0)")
                page.evaluate("() => window.__DIRECTOR__.setTime(0.35)")
                h2 = hashlib.md5(
                    page.evaluate(
                        "(t)=>{window.__DIRECTOR__.setTime(t); return window.__DIRECTOR__.getFrameDataUrl('image/png');}",
                        float(slam_t + 0.24),
                    ).encode()
                ).hexdigest()
                print(f"Seek determinism check: match={h1 == h2} ({h1[:10]} vs {h2[:10]})", flush=True)

                t0 = time.perf_counter()
                for k in range(10):
                    page.evaluate(
                        "(t) => { window.__DIRECTOR__.setTime(t); return window.__DIRECTOR__.getFrameDataUrl('image/png'); }",
                        float(k) / 30.0,
                    )
                elapsed = time.perf_counter() - t0
                print(f"Benchmark: 10 frames in {elapsed:.2f}s ({elapsed * 100:.1f} ms/frame)", flush=True)
            finally:
                browser.close()
    finally:
        server.shutdown()

    inputs = []
    for p in saved_paths:
        inputs.extend(["-i", str(p)])
    filter_parts = []
    for idx, (label, t) in enumerate(shots):
        txt = f"{label} ({t:.1f}s)".replace(":", r"\:")
        filter_parts.append(
            f"[{idx}:v]scale=270:480,drawbox=x=0:y=0:w=270:h=24:color=black@0.7:t=fill,"
            f"drawtext=text='{txt}':fontcolor=white:fontsize=14:x=6:y=5[v{idx}]"
        )
    stack_in = "".join(f"[v{i}]" for i in range(16))
    filter_parts.append(
        f"{stack_in}xstack=inputs=16:"
        "layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0|"
        "0_h0+h4|w0_h0+h4|w0+w1_h0+h4|w0+w1+w2_h0+h4|0_h0+h4+h8|w0_h0+h4+h8|w0+w1_h0+h4+h8|w0+w1+w2_h0+h4+h8[grid]"
    )
    grid_path = QA_DIR / "qa_grid.jpg"
    res = subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", *inputs, "-filter_complex", ";".join(filter_parts), "-map", "[grid]", "-q:v", "2", str(grid_path)],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        print("Grid ffmpeg error:", res.stderr, flush=True)
    else:
        print("Saved 4x4 contact sheet:", grid_path, flush=True)

    print("Console errors:", len(console_errors), console_errors, flush=True)
    print("Page errors:", len(page_errors), page_errors, flush=True)
    if console_errors or page_errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
