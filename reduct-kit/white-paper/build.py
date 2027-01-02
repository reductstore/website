"""Builds the Reduct white paper into static/pdf/whitepaper:

    python3 reduct-kit/white-paper/build.py

Needs playwright with Chromium. The fonts come from npm the first time. The
diagrams in fig/ are taken from the website with figures.py and cases.cjs.
"""

import io
import re
import tarfile
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

H = Path(__file__).parent
SITE = H.parents[1]
OUT = SITE / "static/pdf/whitepaper/Reduct_WhitePaper.pdf"
FONTS = {"inter": "5.2.8", "jetbrains-mono": "5.2.8"}


def fonts():
    """Inter and JetBrains Mono, both under the SIL Open Font License."""
    (H / "font").mkdir(exist_ok=True)
    for name, version in FONTS.items():
        if list((H / "font").glob(f"{name}-*")):
            continue
        url = f"https://registry.npmjs.org/@fontsource/{name}/-/{name}-{version}.tgz"
        with urllib.request.urlopen(url) as answer:
            pack = tarfile.open(fileobj=io.BytesIO(answer.read()))
        for file in pack.getmembers():
            if re.search(r"-latin-(400|500|600|700)-normal\.woff2$", file.name):
                (H / "font" / Path(file.name).name).write_bytes(pack.extractfile(file).read())


fonts()
SPEED = {  # size: (what it is like, {system: ((other, ours) write, (other, ours) read)})
    "1 KB": (
        "telemetry, logs",
        {
            "TimescaleDB": ((3124, 9322), (40300, 51505)),
            "MinIO": ((614, 9256), (724, 60159)),
            "MongoDB": ((799, 7994), (2008, 47979)),
        },
    ),
    "10 KB": (
        "sensor packets",
        {
            "TimescaleDB": ((2114, 8395), (10241, 42322)),
            "MinIO": ((570, 9290), (632, 38996)),
            "MongoDB": ((783, 7431), (1918, 32888)),
        },
    ),
    "100 KB": (
        "small images",
        {
            "TimescaleDB": ((491, 5026), (1602, 11244)),
            "MinIO": ((422, 5434), (690, 10703)),
            "MongoDB": ((694, 3612), (1730, 6250)),
        },
    ),
    "1 MB": (
        "images, lidar",
        {
            "TimescaleDB": ((56, 898), (173, 1336)),
            "MinIO": ((104, 975), (474, 1380)),
            "MongoDB": ((246, 663), (776, 540)),
        },
    ),
}


def times(other, ours):
    """As on the website: never rounded in our favor."""
    r = ours / other
    if r < 1:
        return f"{round(10 / r) / 10}x faster"
    return f"{int(r)}x slower" if r >= 10 else f"{int(r * 10) / 10:g}x slower"


def speed_bars(kind):
    out = ""
    for size, (like, systems) in SPEED.items():
        part = {n: v[kind][0] / v[kind][1] for n, v in systems.items()}
        best = max(1, *part.values())
        out += f'<div><h4>{size}<span>{like}</span></h4><div class="bar"><b>ReductStore</b><u class="us" style="width:{100 / best:.1f}%"></u><em></em></div>'
        for n, v in systems.items():
            out += f'<div class="bar">{n}<u style="width:{100 * part[n] / best:.1f}%"></u><em>{times(*v[kind])}</em></div>'
        out += "</div>"
    return f'<div class="bars">{out}</div>'


data = (
    SITE / "src/components/tables/PerformanceComparison/PerformanceComparisonData.ts"
).read_text()  # the same percentages as on the website
PCT = {}
for name in ("TimescaleDB", "MinIO", "MongoDB"):
    part = data[data.index(name + ": {") :]
    part = part[: part.index("],")]
    for size, r, w in re.findall(
        r'recordSize: "([^"]+)",\s*readSpeed: "([^"]+)%",\s*writeSpeed: "([^"]+)%"', part
    ):
        PCT[name, size] = (int(w), int(r))


def label(pct):
    x = 1 + pct / 100
    if x < 1:
        return f"{1 / x:.1f}x faster"
    return f"{int(x)}x slower" if x >= 10 else f"{int(x * 10 + 1e-6) / 10:g}x slower"


def bars(kind):
    out = speed_bars(kind)
    parts = re.split(r"(<h4>[^<]+)", out)
    for k in range(1, len(parts), 2):
        size = parts[k][4:]
        for name in ("TimescaleDB", "MinIO", "MongoDB"):
            parts[k + 1] = re.sub(
                r'(<div class="bar">' + name + r"<u [^>]*></u><em>)[^<]*",
                lambda m: m[1] + label(PCT[name, size][kind]),
                parts[k + 1],
            )
    return "".join(parts)


fig = lambda n: re.sub(r"\sxmlns:xlink=\"[^\"]+\"", "", (H / f"fig/{n}.svg").read_text())
rate, size, sec = 100, 64e3, 30 * 86400
n = rate * sec
blocks = n * size / 64e6
fleet = (
    '<div class="fl"><div class="rs">'
    + "".join(f'<div class="r">Robot {i}<code>camera/front</code></div>' for i in (1, 2, 3))
    + '</div><div class="arrow"></div><div class="s"><b>ReductStore, bucket fleet</b>'
    + "".join(f"<code>robot-{i}/camera/front</code>" for i in (1, 2, 3))
    + "</div></div>"
)
p = (H / "paper.html").read_text()
heads = re.findall(r'<section class="page" id="(\w+)">\s*<h2>(.*?)</h2>', p)
toc = "".join(
    f'<tr><td><a href="#{i}">{t}</a></td><td class="n">{k + 3}</td></tr>'
    for k, (i, t) in enumerate(heads)
)
for a, b in {
    "css": (H / "paper.css").read_text(),
    "mark": (SITE / "static/img/reduct-mark.svg").as_uri(),
    "art": (SITE / "static/img/landing/hero-reduct-still.svg").read_text(),
    "toc": toc,
    "fleet": fleet,
    "write": bars(0),
    "read": bars(1),
    "tb": f"{n * size / 1e12:.1f}",
    "put1": f"{n / 1e6:.0f}",
    "put2": f"{blocks:,.0f}",
    "usd1": f"{n / 1000 * .005:,.0f}",
    "usd2": f"about ${blocks / 1000 * .005:.0f}",
}.items():
    p = p.replace("{{" + a + "}}", b)
p = re.sub(r"\{\{fig (\w+)\}\}", lambda m: fig(m[1]), p)
assert "{{" not in p, re.findall(r"\{\{.*?\}\}", p)
s = p.split('<section class="page')
for i in range(2, len(s)):
    s[i] = s[i].replace(
        "</section>",
        f'<div class="foot"><span>Reduct white paper · January 2027</span><span>{i}</span></div></section>',
        1,
    )
(H / ".tmp.html").write_text('<section class="page'.join(s))
with sync_playwright() as w:
    b = w.chromium.launch(args=["--no-sandbox"])
    g = b.new_page()
    g.goto((H / ".tmp.html").as_uri())
    g.wait_for_timeout(700)
    g.evaluate(
        """()=>document.querySelectorAll('.mini svg').forEach(s=>{const vb=s.viewBox.baseVal;let t=1e9;s.querySelectorAll('rect,path,circle,text').forEach(e=>{const r=e.getBoundingClientRect(),o=s.getBoundingClientRect(),c=getComputedStyle(e);if(r.width>2&&r.height>1&&c.visibility!=='hidden'&&!e.closest('defs,clipPath,mask'))t=Math.min(t,(r.top-o.top)/o.height*vb.height)});if(t>6&&t<vb.height){s.setAttribute('viewBox',`${vb.x} ${vb.y+t-4} ${vb.width} ${vb.height-t+4}`)}})"""
    )
    print(
        "mm free per page:",
        g.evaluate(
            """[...document.querySelectorAll('.page')].map((s,i)=>{const lim=s.getBoundingClientRect().bottom-(s.querySelector('.end,.refs')?s.getBoundingClientRect().bottom-s.querySelector('.end,.refs').getBoundingClientRect().top+10:64);const low=Math.max(...[...s.children].filter(e=>!e.matches('.foot,.end,.refs,.art,.date')).map(e=>e.getBoundingClientRect().bottom));return [i+1,Math.round((lim-low)/3.78)]})"""
        ),
    )
    g.pdf(
        path=str(OUT),
        width="210mm",
        height="297mm",
        print_background=True,
        tagged=True,
        outline=True,
    )
