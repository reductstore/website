"""Draws the picture that shows when a page is shared, static/img/reduct-social-card.png."""

from pathlib import Path
from playwright.sync_api import sync_playwright

IMG = Path(__file__).resolve().parents[2] / "static/img"
svg = (IMG / "landing/hero-reduct-still.svg").read_text()
mark = (IMG / "reduct-mark.svg").read_text()
html = f"""<style>body{{margin:0;width:1200px;height:630px;background:#2b0548;color:#fff;font-family:Inter,sans-serif;position:relative;overflow:hidden}}
.m{{position:absolute;left:72px;top:60px;display:flex;align-items:center;gap:20px;font-size:40px;font-weight:700}}.m svg{{width:64px;height:64px}}
h1{{position:absolute;left:72px;top:150px;margin:0;font-size:68px;line-height:1.12;font-weight:800;width:1000px}} b{{color:#db817b}}
.p{{position:absolute;right:24px;bottom:18px;width:900px}}.p svg{{width:900px;height:auto;display:block}}</style>
<div class=p>{svg}</div><div class=m>{mark}Reduct</div><h1>The data backbone for <b>robots</b> and <b>machines</b></h1>"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1200, "height": 630})
    g.set_content(html)
    g.wait_for_timeout(500)
    g.screenshot(path=str(IMG / "reduct-social-card.png"))
