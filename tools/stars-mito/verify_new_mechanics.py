import asyncio
from playwright.async_api import async_playwright
import time
import os

async def run_gameplay_verification():
    print("Starting Playwright verification...")
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        # Navigate to the local vite server
        await page.goto("http://localhost:4173")

        # Wait for the game canvas to be created
        await page.wait_for_selector("canvas", timeout=10000)
        print("Canvas loaded.")

        # Wait a few seconds for the TitleScene to load completely
        await asyncio.sleep(2)

        # Click the canvas to start the GameScene (from TitleScene)
        # Bounding box of canvas to click the center
        canvas = await page.query_selector("canvas")
        box = await canvas.bounding_box()
        await page.mouse.click(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        print("Clicked to start game.")

        # Wait for GameScene to initialize
        await asyncio.sleep(5)

        # Take a screenshot
        os.makedirs("verification_screenshots", exist_ok=True)
        screenshot_path = "verification_screenshots/verification_gameplay_mechanics.png"
        await page.screenshot(path=screenshot_path)
        print(f"Screenshot saved to {screenshot_path}")

        await browser.close()
        return screenshot_path

if __name__ == "__main__":
    asyncio.run(run_gameplay_verification())
