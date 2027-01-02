import test from "node:test";
import assert from "node:assert/strict";
import light from "./docusaurus-plugin-light-svg/light.js";
import remarkSiteUrl from "./remark-site-url/index.js";

const OLD = "https://www.reduct.store";
const NEW = "https://www.reduct.so";

test("the dark palette is removed, the rest stays", () => {
  assert.equal(
    light(
      "a{b:c}@media (prefers-color-scheme: dark){:root{x:y}.z{x:y}}d{e:f}@media(prefers-color-scheme:dark){g{h:i}}",
    ),
    "a{b:c}d{e:f}",
  );
  assert.equal(light("a{b:c}"), "a{b:c}");
});

const page = () => ({
  type: "root",
  children: [
    {
      type: "mdxJsxFlowElement",
      name: "link",
      attributes: [{ name: "href", value: `${OLD}/docs/glossary` }],
      children: [],
    },
    {
      type: "link",
      url: `${OLD}/privacy`,
      children: [{ type: "text", value: `${OLD}/privacy` }],
    },
    { type: "link", url: "https://play.reduct.store", children: [] },
    { type: "text", value: OLD },
    { type: "svg", attributes: { width: "10" }, children: [] },
  ],
});

test("own links move to the new domain, other text stays", () => {
  const tree = page();
  remarkSiteUrl({ url: NEW })(tree);
  const [canonical, link, play, text] = tree.children;
  assert.equal(canonical.attributes[0].value, `${NEW}/docs/glossary`);
  assert.equal(link.url, `${NEW}/privacy`);
  assert.equal(link.children[0].value, `${NEW}/privacy`);
  assert.equal(play.url, "https://play.reduct.store");
  assert.equal(text.value, OLD);
});

test("nothing changes on the old domain", () => {
  const tree = page();
  remarkSiteUrl({ url: OLD })(tree);
  assert.deepEqual(tree, page());
});
