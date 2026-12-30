import React from "react";
import type { JSX } from "react";
import SlowRow from "../SlowRow";
import styles from "./styles.module.css";

const companies = [
  {
    image: require("@site/static/img/companies/mono/panda.webp").default,
    alt: "PANDA Logo",
  },
  {
    image: require("@site/static/img/companies/mono/mounte.webp").default,
    alt: "Mounte Logo",
  },
  {
    image: require("@site/static/img/companies/mono/metric_space.webp").default,
    alt: "Metric Space Logo",
  },
  {
    image: require("@site/static/img/companies/mono/rotec.webp").default,
    alt: "ROTEC Logo",
  },
  {
    image: require("@site/static/img/companies/mono/insaion.webp").default,
    alt: "INSAION Logo",
  },
  {
    image: require("@site/static/img/companies/mono/caneduvdev.webp").default,
    alt: "CanEduDev Logo",
  },
];

/** The logos in one slow row, against the direction of the quotes. */
export default function HomepageCompanies(): JSX.Element {
  return (
    <div className={styles.companies}>
      <SlowRow seconds={60} toRight className={styles.logos}>
        {companies.map(({ image, alt }) => (
          <img key={alt} src={image} alt={alt} />
        ))}
      </SlowRow>
    </div>
  );
}
