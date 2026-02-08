from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Load the test page
        file_path = os.path.abspath('test-v2.html')
        page.goto(f'file://{file_path}')

        # Wait for the main wrapper to be visible instead of networkidle
        page.wait_for_selector('#amp-homepage-wrapper')

        # 1. Hero Section (Canvas + Layout)
        # Using a fixed viewport size
        page.set_viewport_size({"width": 1280, "height": 800})
        page.screenshot(path='v2_hero.png')

        # 2. Profit Margin Section
        # Find the profit chart section (it has the id #profit-chart-section or similar?)
        # Let's find by text
        profit_section = page.get_by_text("The \"AI-Native\" Profit Margin")
        profit_section.scroll_into_view_if_needed()
        page.wait_for_timeout(1000) # wait for animation
        page.screenshot(path='v2_profit_margin.png')

        # 3. Holographic Services
        services_section = page.locator('#services')
        services_section.scroll_into_view_if_needed()
        page.wait_for_timeout(1000)
        page.screenshot(path='v2_services.png')

        # 4. Tool 1: Simulator Interaction
        sim_section = page.locator('#simulator')
        sim_section.scroll_into_view_if_needed()

        # Wait for input to be visible and interactable
        page.wait_for_selector('#sim-revenue')
        page.fill('#sim-revenue', '100000')

        # Click Calculate
        sim_section.locator('button').first.click() # The first button is usually the Calculate one if not named explicitly

        # Wait for simulation to run (approx 2.5s)
        page.wait_for_timeout(3000)
        page.screenshot(path='v2_simulator_result.png')

        # 5. Tool 2: Competitor Scanner
        # It's the last section usually
        scan_section = page.locator('#competitor-scanner') # Assuming I added an ID or will find by text
        if scan_section.count() == 0:
             # Find by heading text inside the section
             scan_section = page.locator('section').filter(has_text="Competitor Gap Analysis").first

        scan_section.scroll_into_view_if_needed()

        # Fill input
        page.fill('#scan-url', 'competitor.com')

        # Click Scan
        scan_section.locator('button').first.click()

        # Wait for fake scan (2000ms)
        page.wait_for_timeout(2500)
        page.screenshot(path='v2_scanner_result.png')

        browser.close()
        print("V2 Verification Screenshots taken successfully in current directory.")

if __name__ == '__main__':
    run()
