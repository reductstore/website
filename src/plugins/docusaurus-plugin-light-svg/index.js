const path = require("node:path");

/** The site has only a light mode. Diagrams of older posts and of the docs
 * bring a dark palette for visitors with a dark system, which this removes
 * while the site is built. The files themselves stay as they are. */
module.exports = function lightSvgPlugin() {
  return {
    name: "docusaurus-plugin-light-svg",
    configureWebpack() {
      return {
        module: {
          rules: [
            {
              test: /\.svg$/i,
              enforce: "pre",
              use: [path.join(__dirname, "loader.js")],
            },
          ],
        },
      };
    },
  };
};
