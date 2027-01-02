// The domain of the site. Set SITE_URL to move it, see DEPLOYMENT.md.
// Pages in docs/, versioned_docs/ and blog/ are written with HOME. The remark
// plugin and the build put the current domain in, so no page has to change.
const HOME = "https://www.reduct.store";

const siteUrl = (process.env.SITE_URL || HOME).replace(/\/+$/, "");

/** Puts the current domain into an address or text that names HOME.
 * @param {string} text */
const toSiteUrl = (text, url = siteUrl) => text.split(HOME).join(url);

module.exports = { HOME, siteUrl, toSiteUrl };
