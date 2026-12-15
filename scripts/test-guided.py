"""Run from repository root with Python Playwright and Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

source = Path('Index.html').resolve()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME'))
    errors = []
    for width in (1280, 390):
        page = browser.new_page(viewport={'width': width, 'height': 844}, has_touch=True)
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('request', lambda request: errors.append(request.url) if request.url.startswith('http') else None)
        # Accelerate only the tour, leaving app events and browser rendering intact.
        page.set_content(source.read_text().replace('const delay=n=>new Promise(resolve=>setTimeout(resolve,n))',
            'const delay=n=>new Promise(resolve=>setTimeout(resolve,n===3500?1000:Math.min(n,22)))'))
        assert page.locator('.card').count() == 5
        assert page.evaluate('document.body.scrollWidth') <= width
        for i in range(5):
            page.locator('.card').nth(i).click()
            page.wait_for_function("/^Tour complete|stopped/.test(document.querySelector('#caption').textContent)",timeout=12000)
            assert 'complete' in page.locator('#caption').inner_text()
            frame = page.frame_locator('#stage iframe:visible')
            assert frame.locator('body').evaluate('n=>n.scrollWidth') <= width
            if i == 4:
                assert '40 min ready' in frame.locator('#preview').inner_text()
            if i == 3:
                assert 'Casey Placeholder' in frame.locator('#entries').inner_text()
            if i == 2:
                assert 'Gift card: 50' in frame.locator('#schedule').inner_text()
            page.locator('#back').click()
            print(width, i+1, 'passed')
        page.close()

    page = browser.new_page(viewport={'width':390,'height':844},has_touch=True)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(source.as_uri())
    page.locator('.card').last.tap()
    page.wait_for_function("document.querySelector('#key').textContent==='L'",timeout=5000)
    frame = page.frame_locator('#stage iframe:visible')
    frame.locator('#title').tap()
    frame.locator('#title').fill('Try my list')
    page.keyboard.press('End')
    page.keyboard.type('!')
    page.wait_for_timeout(1800)
    assert frame.locator('#title').input_value() == 'Try my list!'
    assert 'Your turn' in page.locator('#caption').inner_text()
    page.locator('#mine').wait_for(state='visible',timeout=7500)
    page.locator('#mine').tap()
    assert frame.locator('#title').input_value() == 'Try my list!'
    page.locator('#back').click()
    page.locator('.card').last.click()
    page.wait_for_function("document.querySelector('#caption').textContent.includes('Capture a task')")
    page.mouse.move(50, 360)
    page.mouse.move(280, 360, steps=3)
    page.wait_for_timeout(350)
    assert page.locator('#toggle').inner_text() == 'Pause', 'Brief motion interrupted autoplay'
    for x in range(80, 122, 6):
        page.mouse.move(x, 460)
        page.wait_for_timeout(65)
    assert 'Your turn' in page.locator('#caption').inner_text()
    page.wait_for_timeout(5000)
    page.mouse.move(150, 460)
    page.wait_for_timeout(3400)
    assert 'Your turn' in page.locator('#caption').inner_text()
    page.locator('#mine').wait_for(state='visible',timeout=5500)
    assert page.locator('#toggle').inner_text() == 'Pause'
    print('Autoplay, brief pass, sustained mouse pause and renewed idle timer passed')
    page.locator('#back').click()
    page.emulate_media(reduced_motion='reduce')
    page.locator('.card').first.click()
    assert page.locator('#toggle').inner_text() == 'Play tour'
    assert not errors, errors
    print('Idle, touch, keyboard, restoration, reduced motion and local isolation passed')
