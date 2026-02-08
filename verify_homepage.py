from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Load the homepage
        file_path = os.path.abspath('home.html')
        page.goto(f'file://{file_path}')

        # Wait for fonts and content
        page.wait_for_load_state('networkidle')

        # Take a full page screenshot
        page.screenshot(path='/home/jules/verification/homepage_full.png', full_page=True)

        # Take a screenshot of the Hero section (Bubble Universe)
        page.locator('section').first.screenshot(path='/home/jules/verification/hero.png')

        # Scroll to ROI Calculator and take screenshot
        roi_section = page.locator('#roi-calculator')
        roi_section.scroll_into_view_if_needed()
        page.wait_for_timeout(1000) # Wait for animation
        roi_section.screenshot(path='/home/jules/verification/roi_calculator.png')

        # Interact with Calculator (Move slider)
        # Note: input[type=range] interaction in Playwright can be tricky,
        # but we can try to fill it or just screenshot the default state.
        # Let's try to change the value
        page.fill('#input-employees', '20')
        page.dispatch_event('#input-employees', 'input')
        page.wait_for_timeout(500)
        roi_section.screenshot(path='/home/jules/verification/roi_calculator_updated.png')

        # Scroll to Quiz
        quiz_section = page.locator('#ai-quiz-container')
        quiz_section.scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        quiz_section.screenshot(path='/home/jules/verification/quiz.png')

        browser.close()
        print("Screenshots taken successfully.")

if __name__ == '__main__':
    run()
