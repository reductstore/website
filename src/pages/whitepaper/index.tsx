import React from "react";
import type { JSX } from "react";
import ProductPage, { Section } from "@site/src/components/shared/ProductPage";
import { track } from "@site/src/lib/analytics";
import styles from "./styles.module.css";

const PDF = "/pdf/whitepaper/Reduct_WhitePaper.pdf";

const pages = [
  {
    src: require("@site/static/img/whitepaper/page-4.webp").default,
    caption: "One path for all data",
    page: 4,
  },
  {
    src: require("@site/static/img/whitepaper/page-7.webp").default,
    caption: "Robust on every device",
    page: 7,
  },
  {
    src: require("@site/static/img/whitepaper/page-8.webp").default,
    caption: "From one robot to a fleet",
    page: 8,
  },
];

const read = () => track("whitepaper_download", { how: "read" });

export default function WhitePaper(): JSX.Element {
  return (
    <ProductPage
      title="White paper"
      description="The Reduct white paper: how to record, keep, send and query terabytes of data from robots and machines. With benchmarks and examples."
      name="White paper"
      headline="The data backbone for robots and machines"
      intro="How to record, keep, send and query terabytes of data from robots and machines."
      primary={{
        label: "Read the PDF",
        to: `pathname://${PDF}`,
        onClick: read,
      }}
      secondary={{ label: "See the benchmarks", to: "/compare" }}
    >
      <Section title="Look inside">
        <div>
          <ul className={styles.inside}>
            {pages.map(({ src, caption, page }) => (
              <li key={page}>
                <a
                  href={`${PDF}#page=${page}`}
                  target="_blank"
                  rel="noopener"
                  onClick={read}
                >
                  <img
                    src={src}
                    alt={`White paper page ${page}: ${caption}`}
                    loading="lazy"
                  />
                  <span>{caption}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </ProductPage>
  );
}
