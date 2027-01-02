const fs = require("node:fs/promises");
const path = require("node:path");
const { toSiteUrl } = require("../site-url");

/** Puts the current domain into robots.txt. */
module.exports = function siteUrlPlugin() {
  return {
    name: "docusaurus-plugin-site-url",
    async postBuild({ outDir }) {
      const file = path.join(outDir, "robots.txt");
      await fs.writeFile(file, toSiteUrl(await fs.readFile(file, "utf8")));
    },
  };
};
