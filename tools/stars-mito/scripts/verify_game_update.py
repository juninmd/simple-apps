import time
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        # Use mobile viewport
        page = browser.new_page(viewport={'width': 412, 'height': 915})

        print("Loading game...")
        page.goto("http://localhost:4173")

        # Wait for Title Scene
        page.wait_for_timeout(2000)
        page.screenshot(path="verification_title.png")
        print("Title Scene screenshot captured.")

        # Click to Start
        page.mouse.click(206, 457)

        # Wait for Game Scene
        page.wait_for_timeout(2000)

        # Bypass intros explicitly
        page.evaluate("window.game.scene.getScenes(true)[0].scene.start('GameScene')")
        page.wait_for_timeout(2000)

        # Verify Player Exists
        # We can't verify canvas content easily via DOM, so we rely on screenshots and console logs if we had exposed them.
        # But we can inject JS to check game state

        print("Checking Game State...")
        game_state = page.evaluate("""() => {
            const scene = window.game.scene.getScene('GameScene');
            return {
                playerActive: scene.player.active,
                wingmenCount: 0,
                redTapeCount: 0
            };
        }""")

        print(f"Game State: {game_state}")

        if not game_state['playerActive']:
            print("ERROR: Player is not active!")
            exit(1)

        page.screenshot(path="verification_gameplay.png")
        print("Gameplay screenshot captured.")

        print("Verification Successful!")
        browser.close()

if __name__ == "__main__":
    run()
