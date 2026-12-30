"""Takes the still diagrams of the website as SVG, with their computed look inside.

Start the site first with `yarn build && yarn serve`, then run this file.
"""

from playwright.sync_api import sync_playwright
import re, pathlib

out = pathlib.Path(__file__).parent / "fig"
JS = """(sel)=>{const [css,n]=sel;const all=[...document.querySelectorAll(css)].filter(s=>s.getBoundingClientRect().width>60);const s=all[n];if(!s)return null;
const P=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','stroke-dashoffset','opacity','fill-opacity','font-family','font-size','font-weight','text-anchor','dominant-baseline','letter-spacing','display','visibility','transform','transform-origin','transform-box','color','paint-order'];
const c=s.cloneNode(true);const a=[s,...s.querySelectorAll('*')],b=[c,...c.querySelectorAll('*')];
a.forEach((e,i)=>{const g=getComputedStyle(e);let t='';for(const p of P){const v=g.getPropertyValue(p);if(v&&!(p==='transform'&&(v==='none'||e===s))&&!(p==='opacity'&&v==='1')&&!(p==='stroke-dasharray'&&v==='none')&&!(p==='display'&&v!=='none')&&!(p==='visibility'&&v==='visible')&&!(p.startsWith('transform-')&&g.transform==='none'))t+=p+':'+v+';'}
b[i].setAttribute('style',t);b[i].removeAttribute('class')});
c.querySelectorAll('animate,animateTransform,animateMotion,title').forEach(x=>x.remove());
c.querySelectorAll('a').forEach(x=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('style',x.getAttribute('style')||'');while(x.firstChild)g.appendChild(x.firstChild);x.replaceWith(g)});
const r=s.getBoundingClientRect();if(!c.getAttribute('viewBox'))c.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);c.removeAttribute('width');c.removeAttribute('height');c.removeAttribute('role');c.removeAttribute('aria-label');
return [new XMLSerializer().serializeToString(c),r.width,r.height,all.length]}"""
F = [
    ("platform", "", "main svg[role=group]", 0, 2600),
    ("collect", "bridge", "header svg", 0, 2600),
    ("moment", "store", "header svg", 0, 600),
    ("places", "pro", "header svg", 0, 300),
    ("cluster", "enterprise", "header svg", 0, 300),
    ("retain", "store", "#retain svg", 0, 3000),
    ("replicate", "store", "#replicate svg", 0, 3000),
    ("select", "pro", "main section svg", 0, 3000),
]
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    x = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    for name, path, css, n, wait in F:
        g = x.new_page()
        g.goto("http://localhost:3000/" + path)
        g.wait_for_timeout(1300)
        try:
            g.locator(css).first.scroll_into_view_if_needed(timeout=2000)
        except Exception:
            pass
        g.wait_for_timeout(wait)
        r = g.evaluate(JS, [css, n])
        if not r:
            print(name, "none")
            continue
        s = re.sub(r'\bid="([^"]+)"', lambda m: f'id="{name}-{m[1]}"', r[0])
        s = re.sub(
            r'url\((?:&quot;|")?#([^)"&]+)(?:&quot;|")?\)', lambda m: f"url(#{name}-{m[1]})", s
        )
        s = re.sub(r'href="#([^"]+)"', lambda m: f'href="#{name}-{m[1]}"', s)
        (out / f"{name}.svg").write_text(s)
        print(name, round(r[1]), round(r[2]), "of", r[3], len(s))
        g.close()
