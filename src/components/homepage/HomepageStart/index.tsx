import React from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import { DriveScene } from "../../reduct";
import OnScreen from "../../shared/OnScreen";
import hero from "@site/src/pages/index.module.css";
import styles from "./styles.module.css";

export default function HomepageStart(): JSX.Element {
  return (
    <section className={clsx("rk-on-dark", styles.section)}>
      <Heading as="h2" className={styles.title}>
        Start with one machine
      </Heading>
      <div className={hero.buttonContainer}>
        <Link
          className={clsx("button button--lg", hero.buttonPrimary)}
          to="/docs/getting-started"
        >
          Get started
        </Link>
        <Link
          className={clsx("button button--lg", hero.buttonSecondary)}
          to="/download"
        >
          Download
        </Link>
      </div>
      <OnScreen className={styles.scene}>
        <DriveScene type="telemetry" />
      </OnScreen>
    </section>
  );
}
