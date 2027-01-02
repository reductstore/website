const { HOME, siteUrl, toSiteUrl } = require("../site-url");

const isOwn = (value) =>
  typeof value === "string" &&
  /^https:\/\/www\.reduct\.store(\/|$)/.test(value);

/** Points canonical links and links to our own site to the current domain.
 * Text that names the old domain stays, unless it is the text of such a link. */
module.exports = function remarkSiteUrl({ url = siteUrl } = {}) {
  return (tree) => {
    if (url === HOME) return;

    const visit = (node, inOwnLink) => {
      let own = inOwnLink;
      if (
        (node.type === "link" || node.type === "definition") &&
        isOwn(node.url)
      ) {
        node.url = toSiteUrl(node.url, url);
        own = true;
      }
      // Drawings from the svgbob plugin keep their attributes in an object.
      const attributes = Array.isArray(node.attributes) ? node.attributes : [];
      for (const attribute of attributes) {
        if (attribute.name === "href" && isOwn(attribute.value)) {
          attribute.value = toSiteUrl(attribute.value, url);
          own = true;
        }
      }
      if (own && node.type === "text") node.value = toSiteUrl(node.value, url);
      node.children?.forEach((child) => visit(child, own));
    };
    visit(tree, false);
  };
};
