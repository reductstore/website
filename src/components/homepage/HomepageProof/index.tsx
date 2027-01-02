import React from "react";
import type { JSX } from "react";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import { Cards } from "@site/src/components/shared/ProductPage";
import { LuStar } from "react-icons/lu";
import useCases from "@site/src/data/useCases";
import HomepageCompanies from "../HomepageCompanies";
import HomepageTestimonials from "../HomepageTestimonials";
import styles from "./styles.module.css";

const NUMBERS = [
  { value: "200k+", text: "downloads" },
  { value: "100+", text: "production deployments" },
  { value: "1+ PB", text: "of data managed" },
  { value: "5+ years", text: "of active development" },
];

/** With a free G2 profile we may show the rating with a link and the source
 * line, but no text from the reviews. Check the number from time to time. */
const G2 = {
  rating: "4.8 out of 5 on G2",
  source: "Source: G2.com, Inc.",
  link: "https://www.g2.com/products/reductstore/reviews",
};

export default function HomepageProof(): JSX.Element {
  // A blog post links to this place.
  useBrokenLinks().collectAnchor("use-cases");
  return (
    <section className={styles.section}>
      <Heading as="h2" className={styles.title}>
        Developers choose Reduct
      </Heading>
      <dl className={styles.numbers}>
        {NUMBERS.map(({ value, text }) => (
          <div key={value}>
            <dt>{text}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <HomepageTestimonials />
      <HomepageCompanies />
      <Link to={G2.link} className={styles.rating} title={G2.source}>
        <LuStar aria-hidden="true" />
        <b>{G2.rating}</b>
      </Link>
      <div id="use-cases" className={styles.cases}>
        <Cards
          items={useCases.map(({ title, link, data }) => ({
            title,
            text: data,
            to: link,
          }))}
        />
      </div>
    </section>
  );
}
