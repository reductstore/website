// Draws the pictures of the kit from the components in src/components/reduct:
//   node reduct-kit/build.cjs
// It writes the hero of the homepage, the files in svg/ and catalogue.html.
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const postcss = require("postcss");
const { createElement: h } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const KIT = __dirname;
const SITE = path.dirname(KIT);
const PARTS = path.join(SITE, "src/components/reduct");
const HERO = path.join(SITE, "static/img/landing");

for (const extension of [".ts", ".tsx"]) {
  require.extensions[extension] = (module, file) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.React,
        esModuleInterop: true,
      },
    });
    module._compile(outputText, file);
  };
}
require.extensions[".css"] = () => {};

const kit = require(path.join(PARTS, "index.ts"));
const sheet = fs.readFileSync(path.join(PARTS, "reduct.css"), "utf8");

// The colors of `:root` and `.rk-on-dark` in reduct.css.
const colors = (selector) => {
  const found = {};
  postcss.parse(sheet).walkRules((rule) => {
    if (rule.selectors.includes(selector) && rule.parent.type === "root")
      rule.walkDecls(/^--rk-/, (decl) => (found[decl.prop] = decl.value));
  });
  return found;
};
const THEMES = { light: colors(":root"), dark: colors(".rk-on-dark") };

const draw = (element, theme) => {
  let svg = renderToStaticMarkup(element);
  svg = svg.slice(svg.indexOf("<svg"), svg.lastIndexOf("</svg>") + 6);
  if (!svg.includes("xmlns="))
    svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  for (const [name, value] of Object.entries(THEMES[theme]))
    svg = svg.replaceAll(`var(${name})`, value);
  return svg;
};

/** The part of reduct.css that this picture needs. */
const styleFor = (svg, moving) => {
  const used = new Set(
    [...svg.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)),
  );
  const root = postcss.parse(sheet);
  root.walkComments((comment) => comment.remove());
  if (!moving) root.walkAtRules((rule) => rule.remove());
  root.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes/.test(rule.parent.name))
      return;
    const selectors = rule.selectors.filter(
      (selector) =>
        /^\.rk-/.test(selector) &&
        !/rk-scene|rk-on-dark|\*/.test(selector) &&
        selector.match(/\.rk-[\w-]+/g).every((c) => used.has(c.slice(1))),
    );
    if (selectors.length) rule.selectors = selectors;
    else rule.remove();
  });
  const names = root.toString();
  root.walkAtRules("keyframes", (rule) => {
    if (!new RegExp(`animation: ${rule.params} `).test(names)) rule.remove();
  });
  return root
    .toString()
    .replace(/\s+/g, " ")
    .replace(/ ?([{};:,]) ?/g, "$1")
    .replace(/;}/g, "}")
    .trim();
};

const picture = (element, { theme = "light", moving = false } = {}) => {
  const svg = draw(element, theme);
  const style = styleFor(svg, moving);
  return style ? svg.replace(/(<svg[^>]*>)/, `$1<style>${style}</style>`) : svg;
};

// The hero sits on the purple of the homepage and fades out at the sides.
const hero = (moving) =>
  picture(h(kit.HeroScene), { theme: "dark", moving })
    .replace('viewBox="0 0 1200 480"', 'viewBox="0 80 1200 400"')
    .replace('height="480"', 'height="400"')
    .replace(
      /(<svg[^>]*>(?:<style>.*?<\/style>)?)([\s\S]*)<\/svg>/,
      '$1<defs><linearGradient id="f" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".05" stop-color="#fff"/><stop offset=".95" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="480"><rect width="1200" height="480" fill="url(#f)"/></mask></defs><g mask="url(#m)">$2</g></svg>',
    );

// Everything the catalogue shows: file name, how to write it, the element.
const show = (name, code, component, props = {}) => ({
  name,
  code: `<${code} />`,
  element: h(kit[component], props),
});
const SCENES = Object.keys(kit)
  .filter((name) => /.Scene$/.test(name))
  .map((name) =>
    show(name.replace(/Scene$/, "").toLowerCase(), name, name, {}),
  );
const REDUCT = ["calm", "up", "happy", "sleep"].map((mood) =>
  show(`reduct-${mood}`, `ReductAlone mood="${mood}"`, "ReductAlone", { mood }),
);

const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${text}\n`);
};

write(path.join(HERO, "hero-reduct.svg"), hero(true));
write(path.join(HERO, "hero-reduct-still.svg"), hero(false));

fs.rmSync(path.join(KIT, "svg"), { recursive: true, force: true });
for (const { name, element } of [...SCENES, ...REDUCT]) {
  write(path.join(KIT, `svg/still/${name}.svg`), picture(element));
  const moving = picture(element, { moving: true });
  if (moving.includes("animation:") || moving.includes("<animate"))
    write(path.join(KIT, `svg/animated/${name}.svg`), moving);
}

const figures = (list) =>
  list
    .map(
      ({ name, code }) =>
        `<figure><img src="svg/${fs.existsSync(path.join(KIT, `svg/animated/${name}.svg`)) ? "animated" : "still"}/${name}.svg" alt=""><figcaption><code>${code.replace(/</g, "&lt;")}</code></figcaption></figure>`,
    )
    .join("\n");
const logos = fs
  .readdirSync(path.join(KIT, "logo"))
  .map(
    (file) =>
      `<figure class="${file.includes("white") ? "dark" : ""}"><img src="logo/${file}" alt=""><figcaption><code>logo/${file}</code></figcaption></figure>`,
  )
  .join("\n");
write(
  path.join(KIT, "catalogue.html"),
  `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Reduct Kit</title>
<!-- Written by build.cjs, do not edit. -->
<style>
body { margin: 0 auto; max-width: 1280px; padding: 40px 24px; font: 16px/1.5 system-ui, sans-serif; color: #2b0548; }
.g { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 24px; }
.s { grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); }
figure { margin: 0; min-width: 0; }
img { display: block; box-sizing: border-box; width: 100%; height: 240px; padding: 20px; object-fit: contain; background: #f1ecf7; border-radius: 12px; }
.dark img { background: #2b0548; }
code { font-size: 13px; }
</style>
<h1>Reduct Kit</h1>
<h2>Scenes</h2>
<div class="g">
${figures(SCENES)}
</div>
<h2>Reduct</h2>
<div class="g s">
${figures(REDUCT)}
</div>
<h2>Logos</h2>
<div class="g s">
${logos}
</div>
</html>`,
);
console.log(`${SCENES.length + REDUCT.length} pictures`);
