import os
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

# Example: Automating interaction with static HTML files using file:/// URLs

file_url = Path('path/to/your/file.html').resolve().as_uri()
out_dir = tempfile.gettempdir()

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome', headless=True)
    try:
        page = browser.new_page(viewport={'width': 1920, 'height': 1080})
        page.goto(file_url, wait_until='load')

        page.screenshot(path=os.path.join(out_dir, 'static_page.png'), full_page=True)
        page.click('text=Click Me')
        page.fill('#name', 'John Doe')
        page.fill('#email', 'john@example.com')
        page.click('button[type="submit"]')
        page.wait_for_timeout(500)
        page.screenshot(path=os.path.join(out_dir, 'after_submit.png'), full_page=True)
    finally:
        browser.close()

print("Static HTML automation completed!")
