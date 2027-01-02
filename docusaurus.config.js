// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

import { themes as prismThemes } from "prism-react-renderer";
import codeImport from "remark-code-snippets";
import "dotenv/config";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkSVGBob from "remark-svgbob";
import remarkResponsiveSVGBob from "./src/plugins/remark-responsive-svgbob/index.js";
import remarkSiteUrl from "./src/plugins/remark-site-url/index.js";
import { siteUrl } from "./src/plugins/site-url.js";
import { svgoConfig } from "./src/plugins/svgo-config.js";
import rehypeLlmsTxtCleanup from "./src/plugins/rehype-llms-txt-cleanup/index.js";
import products from "./src/data/products.js";
import useCases from "./src/data/useCases.js";
import docsVersions from "./versions.json";

const noIndexDocVersions = Object.fromEntries(
  ["current", ...docsVersions.slice(1)].map((version) => [
    version,
    { noIndex: true },
  ]),
);

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Reduct",
  tagline: "The Data Backbone for Robots and Machines",
  favicon: "img/favicon.ico",

  // The domain comes from SITE_URL, see DEPLOYMENT.md
  url: siteUrl,
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "reductstore", // Usually your GitHub org/user name.
  projectName: "website", // Usually your repo name.

  onBrokenLinks: "throw",

  // When deploying to GitHub Pages, it is better to use an explicit "trailingSlash" site config.
  // Otherwise, GitHub Pages will add an extra trailing slash to your site urls only on direct-access (not when navigation) with a server redirect.
  // This behavior can have SEO impacts and create relative link issues.
  trailingSlash: false,

  customFields: {
    checkoutUrl: process.env.REDUCTPRO_CHECKOUT_URL,
    portalUrl: process.env.REDUCTPRO_PORTAL_URL,
    checkoutEnabled: process.env.REDUCTPRO_CHECKOUT_ENABLED === "true",
  },

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  plugins: [
    require.resolve("./src/plugins/docusaurus-plugin-consent-manager"),
    require.resolve("./src/plugins/docusaurus-plugin-stream"),
    require.resolve("./src/plugins/docusaurus-plugin-light-svg"),
    require.resolve("./src/plugins/docusaurus-plugin-site-url"),
    [
      require.resolve("./src/plugins/docusaurus-plugin-py-sdk-gen"),
      {
        sdkRepo: "https://github.com/reductstore/reduct-py.git",
        sdkBranch: "main",
        destination: "docs/sdk/py",
        modules: [
          "client",
          "bucket",
          "record",
          "error",
          "msg.bucket",
          "msg.replication",
          "msg.server",
          "msg.token",
        ],
      },
    ],
    [
      require.resolve("./src/plugins/docusaurus-plugin-js-sdk-gen"),
      {
        sdkRepo: "https://github.com/reductstore/reduct-js.git",
        sdkBranch: "main",
        destination: "docs/sdk/js",
      },
    ],
    [
      require.resolve("./src/plugins/docusaurus-plugin-reduct-bridge-docs"),
      {
        repo: "https://github.com/reductstore/reduct-bridge.git",
        branch: "main",
        destination: "docs/reduct-bridge",
      },
    ],
    [
      require.resolve("./src/plugins/docusaurus-plugin-cli-docs-gen"),
      {
        repo: "https://github.com/reductstore/reduct-cli",
        branch: "main",
        downloadUrl:
          "https://github.com/reductstore/reduct-cli/releases/latest/download/reduct-cli.x86_64-unknown-linux-gnu.tar.gz",
        destination: "docs/cli",
      },
    ],
    [
      require.resolve("@signalwire/docusaurus-plugin-llms-txt"),
      {
        siteTitle: "Reduct",
        siteDescription:
          "ReductStore is a time indexed object store for robotics and industrial IoT, made for terabytes of time series data. It stores the data as objects: each record is a blob of any type and size with a timestamp and labels, so camera frames, lidar scans, logs, vibration data and telemetry live in one place and are queried by time range and labels. For industrial IoT it is an alternative to a time series database like InfluxDB paired with a separate object store. For robotics it is an alternative to recording rosbag files (db3 or mcap): each topic goes into its own entry, each message becomes a timestamped record, and any time range can be exported again. It runs at the edge on the robot or machine, keeps disk usage in check with retention quotas, and replicates selected data to central storage or the cloud. ReductBridge ingests ROS 1, ROS 2, MQTT, HTTP endpoints, shell command output and host metrics. Core is open source under Apache 2.0, with SDKs for Python, JavaScript, Go, Rust and C++. Reduct Pro adds ReductROS, which decodes ROS messages and exports time ranges as mcap for Foxglove, ReductSelect for SQL over CSV, JSON and Parquet, ReductVideo for H.264 to MP4, and storage on S3, S3 compatible services or Azure Blob.",
        depth: 2,
        content: {
          includeDocs: true,
          includeVersionedDocs: false,
          includeBlog: true,
          includePages: true,
          enableMarkdownFiles: true,
          enableLlmsFullTxt: true,
          relativePaths: false,
          contentSelectors: [
            ".theme-doc-markdown",
            "html.blog-post-page article",
            "html.blog-list-page main",
            "html.plugin-pages .main-wrapper",
            "main",
          ],
          beforeDefaultRehypePlugins: [[rehypeLlmsTxtCleanup, { siteUrl }]],
          excludeRoutes: [
            "/docs/next/**",
            "/docs/getting-started/common/**",
            "/blog/tags/**",
            "/blog/page/**",
            "/blog/archive",
            "/blog/authors/**",
            "/search",
            "/search/**",
            "/imprint",
            "/privacy",
            "/terms",
            "/cookies",
          ],
        },
      },
    ],
  ],

  // LaTex support
  stylesheets: [
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css",
      type: "text/css",
      integrity:
        "sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM",
      crossorigin: "anonymous",
    },
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.json"),
          editUrl: "https://github.com/reductstore/docs/tree/main",
          versions: noIndexDocVersions,
          exclude: [
            "**/_*.{js,jsx,ts,tsx,md,mdx}",
            "**/_*/**",
            "**/*.test.{js,jsx,ts,tsx}",
            "**/__tests__/**",
            "**/common/**",
          ],
          remarkPlugins: [
            codeImport,
            [remarkSVGBob, { useMdx: true }],
            remarkResponsiveSVGBob,
            remarkSiteUrl,
          ],
        },
        blog: {
          blogTitle: "Blog",
          blogDescription:
            "Guides, benchmarks and releases about storing the data of robots and machines, from the device to the cloud.",
          blogSidebarTitle: "Recent posts",
          blogSidebarCount: 5,
          postsPerPage: 3,
          showReadingTime: true,
          editUrl: "https://github.com/reductstore/docs/tree/main",
          remarkPlugins: [
            remarkMath,
            [remarkSVGBob, { useMdx: true }],
            remarkResponsiveSVGBob,
            remarkSiteUrl,
          ],
          rehypePlugins: [rehypeKatex],
        },
        pages: {
          remarkPlugins: [remarkSiteUrl],
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        svgr: {
          svgrConfig: { svgoConfig },
        },
        sitemap: {
          lastmod: "date",
          priority: null,
          changefreq: null,
          createSitemapItems: async ({
            defaultCreateSitemapItems,
            ...params
          }) => {
            const items = await defaultCreateSitemapItems(params);
            const externalPages = [
              {
                url: "https://community.reduct.store/",
                lastmod: new Date().toISOString(),
                priority: null,
                changefreq: null,
              },
              {
                url: "https://play.reduct.store",
                lastmod: new Date().toISOString(),
                priority: null,
                changefreq: null,
              },
            ];
            return [
              ...items.filter(
                (item) =>
                  !item.url.includes("/blog/page/") &&
                  !item.url.includes("/blog/tags") &&
                  !item.url.includes("/blog/archive") &&
                  !item.url.includes("/search") &&
                  !item.url.match(/\/docs\/(next|\d+\.\d+\.x)\//),
              ),
              ...externalPages,
            ];
          },
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Algolia search integration
      algolia: {
        appId: "PRYY64U3U1",
        apiKey: "19614063f4b4f798bfe7f3a8135fd488",
        indexName: "reduct",
        contextualSearch: false,
        searchParameters: {},
      },

      // Consent management platform (CMP)
      cmp: {
        cookieyesId: "28ee242ee07e2579793c1355",
        stagingCookieyesId: "3d9b3daecacd570c664904b4",
        googleTagManagerId: "GTM-WBJ3M84W",
      },

      // Remote playground dataset
      playServer: {
        url: "https://play.reduct.store/replica",
        token: "reductstore",
        bucket: "datasets",
      },

      // Declare some <meta> tags
      metadata: [
        {
          name: "keywords",
          content:
            "Reduct, ReductStore, time indexed object store, robotics, ROS, industrial IoT, computer vision",
        },
      ],

      // Blog year groupings
      blog: {
        sidebar: {
          groupByYear: false,
        },
      },

      // Replace with your project's social card
      image: "img/reduct-social-card.png",
      navbar: {
        title: "Reduct",
        logo: {
          alt: "Reduct",
          src: "img/reduct-mark.svg",
          className: "navbar-logo",
        },
        hideOnScroll: false,
        items: [
          {
            type: "dropdown",
            label: "Products",
            position: "left",
            items: [
              ...products.map(({ title, link }) => ({
                label: title,
                to: link,
              })),
            ],
          },
          {
            type: "dropdown",
            label: "Use Cases",
            position: "left",
            items: useCases.map(({ title, link }) => ({
              label: title,
              to: link,
            })),
          },
          {
            label: "Docs",
            to: "/docs/getting-started",
            activeBaseRegex: "/docs/",
            position: "left",
          },
          {
            type: "dropdown",
            label: "Developers",
            position: "left",
            items: [
              { label: "Download", to: "/download" },
              { label: "Integrations", to: "/integrations" },
              { label: "Comparisons", to: "/compare" },
              { label: "White paper", to: "/whitepaper" },
              { label: "Playground", to: "/datasets" },
              { label: "Community", href: "https://community.reduct.store" },
            ],
          },
          {
            label: "Blog",
            to: "/blog",
            position: "left",
          },
          {
            label: "Pricing",
            to: "/pricing",
            position: "left",
          },
          { type: "search", position: "right" },
          {
            type: "docsVersionDropdown",
            position: "right",
            dropdownActiveClassDisabled: true,
            className: "navbar-version-dropdown",
          },
          {
            href: "https://github.com/reductstore/reductstore",
            position: "right",
            className: "header-github-link",
            "aria-label": "GitHub repository",
          },
          {
            type: "html",
            position: "right",
            className: "navbar-sign-in",
            value:
              '<a class="navbar__link" href="https://account.reduct.store/sign-in">Sign in</a>',
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Products",
            items: products.map(({ title, link }) => ({
              label: title,
              to: link,
            })),
          },
          {
            title: "Use Cases",
            items: useCases.map(({ title, link }) => ({
              label: title,
              to: link,
            })),
          },
          {
            title: "Developers",
            items: [
              { label: "Docs", to: "/docs/getting-started" },
              { label: "Download", to: "/download" },
              { label: "Integrations", to: "/integrations" },
              { label: "Comparisons", to: "/compare" },
              { label: "White paper", to: "/whitepaper" },
              { label: "Playground", to: "/datasets" },
              {
                label: "llms.txt",
                to: "pathname:///llms.txt",
                target: "_self",
              },
            ],
          },
          {
            title: "Company",
            items: [
              { label: "About", to: "/about" },
              { label: "Contact", to: "/contact" },
              { label: "Security", to: "/security" },
              { label: "Blog", to: "/blog" },
            ],
          },
          {
            title: "Follow Us",
            items: [
              { label: "Community", href: "https://community.reduct.store" },
              {
                label: "GitHub",
                href: "https://github.com/reductstore/reductstore",
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/company/reductstore",
              },
              {
                label: "YouTube",
                href: "https://www.youtube.com/@ReductStore",
              },
            ],
          },
        ],
        copyright: `<span>© ${new Date().getFullYear()} ReductSoftware UG</span> <a href="/imprint">Imprint</a> <a href="/privacy">Privacy</a> <a href="/terms">Terms</a>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["rust", "bash", "toml"],
      },
      colorMode: {
        defaultMode: "light",
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
    }),
};

export default config;
