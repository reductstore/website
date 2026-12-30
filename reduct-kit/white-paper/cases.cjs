// Draws the four small pictures of "In practice" with the parts of the website: node reduct-kit/white-paper/cases.cjs
const fs = require("fs"),
  path = require("path"),
  S = path.join(__dirname, "../../");
const req = require("module").createRequire(S + "package.json"),
  ts = req("typescript");
for (const e of [".ts", ".tsx"])
  require.extensions[e] = (m, f) =>
    m._compile(
      ts.transpileModule(fs.readFileSync(f, "utf8"), {
        compilerOptions: {
          module: "commonjs",
          jsx: "react",
          esModuleInterop: true,
          target: "es2020",
        },
      }).outputText,
      f,
    );
require.extensions[".css"] = () => {};
const React = req("react"),
  { renderToStaticMarkup } = req("react-dom/server"),
  k = require(S + "src/components/reduct/parts.tsx");
const h = React.createElement,
  G = 190,
  W = 300;
const scene = (...c) =>
  h(
    "svg",
    { viewBox: `0 0 ${W} 200`, xmlns: "http://www.w3.org/2000/svg" },
    ...c,
    h(k.Ground, { y: G, width: W }),
  );
const out = {
  c_robot: scene(
    h(k.Block, { x: 196, y: G - 47, size: 44, type: "camera" }),
    h(k.Block, { x: 244, y: G - 47, size: 44, type: "logs" }),
    h(k.Block, { x: 220, y: G - 94, size: 44, type: "lidar", look: "match" }),
    h(k.Reduct, {
      x: 40,
      ground: G,
      scale: 0.36,
      look: 1,
      cargo: { type: "telemetry" },
    }),
  ),
  c_factory: scene(
    h(k.RobotArm, { x: 50, ground: G, scale: 0.62, type: "camera" }),
    h(k.Machine, { x: 200, ground: G }),
  ),
  c_vision: scene(
    h(k.Reader, {
      x: 170,
      ground: G,
      name: "Model",
      view: "image",
      lines: ["score 0.41"],
    }),
    ...[0, 1, 2].map((i) =>
      h(k.Block, {
        x: 10 + i * 50,
        y: G - 47,
        size: 44,
        type: "camera",
        look: i === 2 ? "match" : "stored",
      }),
    ),
  ),
  c_drone: scene(
    h(k.Drone, { x: 26, y: 40, scale: 0.8 }),
    h(k.Rack, {
      x: 190,
      ground: G,
      scale: 0.13,
      empty: ["0-2", "1-2", "2-2"],
      found: ["0-0", "1-1"],
      tag: "dot",
    }),
  ),
};
const V = {
  ink: "#2b0548",
  on: "#ffffff",
  surface: "#f1ecf7",
  tag: "#a48bc0",
  beam: "#edb9b4",
  fresh: "#ffffff",
  "fresh-line": "#2b0548",
};
for (const [n, e] of Object.entries(out))
  fs.writeFileSync(
    path.join(__dirname, "fig", n + ".svg"),
    renderToStaticMarkup(e).replace(
      /var\(--rk-([a-z-]+)\)/g,
      (m, v) => V[v] || m,
    ),
  );
