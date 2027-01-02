import React from "react";
import type { JSX } from "react";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import SpeedChart from "../../shared/SpeedChart";
import styles from "./styles.module.css";

/** The smallest and the largest record. All sizes are on the comparison page. */
export default function HomepageSpeed(): JSX.Element {
  return (
    <section className={styles.section}>
      <Heading as="h2" className={styles.title}>
        Fast at every size
      </Heading>
      <SpeedChart sizes={["1 KB", "1 MB"]} others={["TimescaleDB", "MinIO"]} />
      <p className={styles.note}>
        <Link to="/compare#speed">
          <b>See the benchmark</b>
        </Link>
      </p>
    </section>
  );
}
