---
name: webapp-testing
description: Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser screenshots, and viewing browser logs.
license: Complete terms in LICENSE.txt
---

# Web Application Testing

Read the [Style Bible, section 6](../../../.ref_cache/style_bible.md#6-pacing-and-retention) and [production standard](../../../production/STANDARDS.md) for narrated shorts in this workspace. Use the local film QA harness on a fresh build. Capture every idea and both sides of every join at delivery size. Compare forward and reverse samples. Check logs, clipping, focus, grip and safe margins. Review the opening separately with sound, then all transitions and fastest moves at 1x in the encode. Check word arrivals, contacts, sound, pauses and drift. Record evidence and gaps, fix and repeat. Still frames alone cannot validate motion.

To test local web applications, write native Python Playwright scripts.

**Helper Scripts Available**:
- `scripts/with_server.py` - Manages server lifecycle without `shell=True` (supports `--cwd` and multiple servers)

Run scripts with `--help` first to see usage, and inspect any script before running it if you have not reviewed it yet.

## Decision Tree: Choosing Your Approach

```
User task → Is it static HTML?
    ├─ Yes → Read HTML file directly to identify selectors
    │         ├─ Success → Write Playwright script using selectors
    │         └─ Fails/Incomplete → Treat as dynamic (below)
    │
    └─ No (dynamic webapp) → Is the server already running?
        ├─ No → Run: python scripts/with_server.py --help
        │        Then use the helper + write simplified Playwright script
        │
        └─ Yes → Reconnaissance-then-action:
            1. Navigate and wait for DOM / canvas / selector readiness
            2. Take screenshot or inspect DOM
            3. Identify selectors from rendered state
            4. Execute actions with discovered selectors
```

## Example: Using with_server.py

To start a server, run `--help` first, then use the helper:

**Single server (Windows uses `npm.cmd`):**
```powershell
python scripts/with_server.py --server "npm.cmd run dev" --port 5173 -- python your_automation.py
```

**Multiple servers with `--cwd`:**
```powershell
python scripts/with_server.py --server "python server.py" --cwd backend --port 3000 --server "npm.cmd run dev" --cwd frontend --port 5173 -- python your_automation.py
```

To create an automation script, always wrap `browser.close()` in `try/finally`. On Windows WebGL / Three.js workloads, launch system Chrome (`channel="chrome"`) with hardware ANGLE when available. Use the following SwiftShader fallback only if needed and record the backend:
```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(
        channel='chrome',
        headless=True,
        args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
    )
    try:
        page = browser.new_page()
        page.goto('http://localhost:5173', wait_until='domcontentloaded')
        page.wait_for_selector('canvas')  # Prefer explicit readiness over networkidle on Vite HMR apps
        # ... your automation logic
    finally:
        browser.close()
```

## Reconnaissance-Then-Action Pattern

1. **Inspect rendered DOM**:
   ```python
   import os, tempfile
   page.screenshot(path=os.path.join(tempfile.gettempdir(), 'inspect.png'), full_page=True)
   content = page.content()
   page.locator('button').all()
   ```

2. **Identify selectors** from inspection results

3. **Execute actions** using discovered selectors

## Common Pitfalls

- **Vite HMR & WebSockets**: `wait_for_load_state('networkidle')` can hang on dev servers with open WebSocket/HMR connections; prefer `wait_for_load_state('load')` plus `page.wait_for_selector(...)` or an explicit readiness signal.
- **Windows paths**: Use `tempfile.gettempdir()` or workspace-relative paths instead of `/tmp/...`, and `Path(...).resolve().as_uri()` for `file:///` URLs.

## Reference Files

- **examples/** - Examples showing common patterns:
  - `element_discovery.py` - Discovering buttons, links, and inputs on a page
  - `static_html_automation.py` - Using `file:///` URLs for local HTML
  - `console_logging.py` - Capturing console logs during automation
