const light = require("./light");

// Raw, because the loaders after this one read the file as a buffer.
module.exports = function lightSvgLoader(content) {
  return Buffer.from(light(content.toString("utf8")));
};
module.exports.raw = true;
