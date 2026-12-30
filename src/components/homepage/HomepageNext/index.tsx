import React from "react";
import type { JSX } from "react";
import Heading from "@theme/Heading";
import NewsForm from "../../forms/NewsForm";
import { AgentScene } from "../../reduct";
import OnScreen from "../../shared/OnScreen";
import styles from "./styles.module.css";

/** The semantic query engine. One field to hear when it is out, no page of its
 * own. */
export default function HomepageNext(): JSX.Element {
  return (
    <section className={styles.section}>
      <div>
        <p className={styles.soon}>Coming soon</p>
        <Heading as="h2" className={styles.title}>
          Semantic query engine for agents
        </Heading>
        <p>
          Agents query differently than people: many questions in a row, across
          images, logs and telemetry. This engine will be optimized for that, on
          data from the physical world.
        </p>
        <NewsForm about="semantic" text="One email when it is out." plain />
      </div>
      <OnScreen>
        <AgentScene
          ask={["when did the", "robot drop", "the box?"]}
          label="A small drone looks along three shelves for the moment when the robot dropped the box"
        />
      </OnScreen>
    </section>
  );
}
