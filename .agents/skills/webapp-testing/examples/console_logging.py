import os
import tempfile
from playwright.sync_api import sync_playwright

# Example: Capturing console logs during browser automation

url = 'http://localhost:5173'  # Replace with your URL
log_path = os.path.join(tempfile.gettempdir(), 'console.log')
console_logs = []

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome', headless=True)
    try:
        page = browser.new_page(viewport={'width': 1920, 'height': 1080})

        def handle_console_message(msg):
            console_logs.append(f"[{msg.type}] {msg.text}")
            print(f"Console: [{msg.type}] {msg.text}")

        page.on("console", handle_console_message)
        page.goto(url, wait_until='domcontentloaded')
        page.wait_for_load_state('load')

        page.click('text=Dashboard')
        page.wait_for_timeout(500)
    finally:
        browser.close()

with open(log_path, 'w', encoding='utf-8') as f:
    f.write('\n'.join(console_logs))

print(f"\nCaptured {len(console_logs)} console messages")
print(f"Logs saved to: {log_path}")
