"""Takes the picture of ReductConsole, after console_data.py. Writes console.png here."""

from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1560, "height": 1900}, device_scale_factor=2)
    g.goto("http://127.0.0.1:8391/")
    g.wait_for_timeout(2500)
    g.locator("input").first.fill("my-token")
    g.keyboard.press("Enter")
    g.wait_for_timeout(2000)
    g.get_by_text("Data Explorer").first.click()
    g.wait_for_timeout(2500)
    c = g.locator("[role=combobox]")
    print(
        c.count(),
        g.eval_on_selector_all(
            "[role=combobox]",
            'e=>e.map(x=>[x.id,x.closest(".ant-select")&&x.closest(".ant-select").innerText])',
        ),
    )
    g.get_by_text("Select bucket").click(force=True)
    g.wait_for_timeout(500)
    g.keyboard.type("robot")
    g.wait_for_timeout(500)
    g.keyboard.press("Enter")
    g.wait_for_timeout(1500)
    g.get_by_text("Select entries or type").click(force=True)
    g.wait_for_timeout(500)
    g.keyboard.type("camera/**")
    g.wait_for_timeout(700)
    g.keyboard.press("Enter")
    g.wait_for_timeout(500)
    g.keyboard.press("Escape")
    t = g.locator('input[aria-label="Stage type"]')
    t.click(force=True)
    g.wait_for_timeout(600)
    print(g.eval_on_selector_all(".ant-select-item-option", "e=>e.map(x=>x.innerText)"))
    g.get_by_text("Filter records by a label's value.").click(force=True)
    g.wait_for_timeout(1000)
    print(
        g.eval_on_selector_all(
            "input",
            'e=>e.map(x=>[x.id,x.placeholder,x.value,x.getAttribute("aria-label")].join("|"))',
        )
    )
    L = g.locator("input")
    n = L.count()
    lab = [
        k
        for k in range(n)
        if "abel"
        in (L.nth(k).get_attribute("placeholder") or "")
        + (L.nth(k).get_attribute("aria-label") or "")
    ]
    val = [
        k
        for k in range(n)
        if "alue"
        in (L.nth(k).get_attribute("placeholder") or "")
        + (L.nth(k).get_attribute("aria-label") or "")
    ]
    op = [k for k in range(n) if "perator" in (L.nth(k).get_attribute("aria-label") or "")]
    print(lab, op, val)
    L.nth(lab[-1]).click(force=True)
    g.keyboard.type("zone")
    g.wait_for_timeout(300)
    g.keyboard.press("Tab")
    L.nth(val[-1]).click(force=True)
    g.keyboard.type("dock")
    g.wait_for_timeout(300)
    g.keyboard.press("Tab")
    g.get_by_text("Run Query").click()
    g.wait_for_timeout(3500)
    g.get_by_text("Help", exact=True).first.click()
    g.wait_for_timeout(700)
    g.mouse.move(5, 5)
    g.screenshot(
        path=str(Path(__file__).with_name("console.png")),
        clip={"x": 0, "y": 0, "width": 1560, "height": 1065},
    )
