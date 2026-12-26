import os
import time
import subprocess
import sys
from playwright.sync_api import sync_playwright

def run_verification():
    # Check for node_modules
    if not os.path.exists("node_modules"):
        print("node_modules not found. Running npm install...")
        subprocess.run(["npm", "install"], check=True)

    # Create output directory
    os.makedirs("verification_screenshots", exist_ok=True)

    # Start the server (preview mode since build is done in CI)
    # package.json 'preview' script now includes port 4173
    print("Starting preview server on port 4173...")
    server_process = subprocess.Popen(
        ["npm", "run", "preview"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )

    try:
        # Wait a bit for server to start
        # Ideally we read stdout to wait for "Local:", but simple sleep is often enough for CI
        time.sleep(15)

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1080, "height": 1920})
            page = context.new_page()

            # Vite preview default port is usually 4173
            url = "http://localhost:4173"
            print(f"Navigating to {url}...")

            try:
                page.goto(url, timeout=30000)
                page.wait_for_load_state("networkidle")
            except Exception as e:
                print(f"Failed to load page: {e}")
                # Try reading server output to debug
                if server_process.poll() is not None:
                    print("Server process exited prematurely.")
                    print("STDOUT:", server_process.stdout.read())
                    print("STDERR:", server_process.stderr.read())
                raise e

            print("Page loaded. Waiting for canvas...")
            try:
                page.wait_for_selector("canvas", timeout=10000)
                print("Canvas found.")
            except:
                print("Canvas not found! Dumping page content.")
                print(page.content())
                raise Exception("Canvas not found")

            # Click to start (simulated interaction)
            print("Clicking center of screen...")
            page.mouse.click(540, 960)
            time.sleep(2)

            # Take screenshot
            screenshot_path = "verification_screenshots/ci_verification.png"
            page.screenshot(path=screenshot_path)
            print(f"Screenshot saved to {screenshot_path}")

            browser.close()

    finally:
        print("Stopping server...")
        server_process.terminate()
        server_process.wait()

if __name__ == "__main__":
    run_verification()
