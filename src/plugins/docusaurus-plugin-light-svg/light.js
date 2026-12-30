const DARK = /@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*\{/;

/** Removes every dark media query from an SVG or a style sheet.
 * @param {string} source */
module.exports = function light(source) {
  let rest = source;
  for (let match = DARK.exec(rest); match; match = DARK.exec(rest)) {
    let end = match.index + match[0].length;
    for (let depth = 1; depth > 0 && end < rest.length; end++) {
      if (rest[end] === "{") depth++;
      if (rest[end] === "}") depth--;
    }
    rest = rest.slice(0, match.index) + rest.slice(end);
  }
  return rest;
};
