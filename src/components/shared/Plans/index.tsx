import React from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import { Cards } from "@site/src/components/shared/ProductPage";
import styles from "./styles.module.css";

const plans = [
  {
    title: "Reduct Open Source",
    text: "ReductStore and its tools, free to run yourself.",
    to: "/download",
  },
  {
    title: "Reduct Pro",
    text: "From device to cloud, with SQL, ROS and video. Free up to 1 TB.",
    to: "/pro",
  },
  {
    title: "Reduct Enterprise",
    text: "Pro for air gapped sites, with an SLA. Run by you or by us.",
    to: "/enterprise",
  },
];

/** The three plans of Reduct, the same on every page. */
export default function Plans({
  center = false,
}: {
  /** Title in the middle, as on the homepage. */
  center?: boolean;
}): JSX.Element {
  return (
    <section className={clsx(styles.section, { [styles.center]: center })}>
      <Heading as="h2" className={styles.title}>
        From one device to a fleet
      </Heading>
      <Cards items={plans} />
    </section>
  );
}
