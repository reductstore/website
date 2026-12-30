import React, { useEffect, useRef, useState } from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import {
  CollectScene,
  QueryScene,
  ReplicateScene,
  RetainScene,
  ShelvesScene,
} from "../../reduct";
import { useOnScreen } from "../../shared/OnScreen";
import styles from "./styles.module.css";

interface Step {
  name: string;
  text: string;
  link: { label: string; to: string };
  scene: JSX.Element;
}

/** One machine goes through all steps. */
const STEPS: Step[] = [
  {
    name: "Collect",
    text: "Images, sensor data, logs or your own format. From ROS, MQTT, HTTP or your code.",
    link: { label: "ReductBridge", to: "/bridge" },
    scene: <CollectScene />,
  },
  {
    name: "Store",
    text: "Every record keeps its time and your labels, from small telemetry to large images.",
    link: { label: "ReductStore", to: "/store" },
    scene: <ShelvesScene />,
  },
  {
    name: "Retain",
    text: "Set a FIFO quota by volume, so the disk of a device does not fill up. The oldest data goes first. Limits by age work too.",
    link: { label: "Quotas and lifecycles", to: "/store#retain" },
    scene: <RetainScene type="telemetry" />,
  },
  {
    name: "Replicate",
    text: "Copy only what matches your labels. Records stay on the device when offline and are sent when back online.",
    link: { label: "Replication", to: "/store#replicate" },
    scene: <ReplicateScene type="telemetry" />,
  },
  {
    name: "Query",
    text: "Get any time range fast, filtered by labels. Small records come in batches, large ones as a stream.",
    link: { label: "Conditional query", to: "/docs/conditional-query" },
    scene: <QueryScene type="telemetry" ask={["&speed > 0.8"]} />,
  },
];

const SECONDS = 10;

/** What Reduct does, step by step. It goes on by itself until the reader
 * picks a step. */
export default function HomepageSteps(): JSX.Element {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ref, visible] = useOnScreen<HTMLElement>();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || !visible) return undefined;
    const timer = setTimeout(
      () => setActive((active + 1) % STEPS.length),
      SECONDS * 1000,
    );
    return () => clearTimeout(timer);
  }, [playing, visible, active]);

  const pick = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      event.key
    ];
    if (!move) return;
    event.preventDefault();
    const next = (active + move + STEPS.length) % STEPS.length;
    pick(next);
    tabs.current[next]?.focus();
  };

  const step = STEPS[active];
  return (
    <section ref={ref} className={styles.section}>
      <Heading as="h2" className={styles.title}>
        What Reduct does
      </Heading>
      <div className={styles.layout}>
        <div className={styles.steps} role="tablist" aria-label="Steps">
          {STEPS.map(({ name, text }, i) => (
            <button
              key={name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`step-${i}`}
              aria-selected={i === active}
              aria-controls="step-panel"
              tabIndex={i === active ? 0 : -1}
              className={clsx(styles.step, { [styles.active]: i === active })}
              onClick={() => pick(i)}
              onKeyDown={onKeyDown}
            >
              <span className={styles.name}>{name}</span>
              <span className={styles.text}>{text}</span>
            </button>
          ))}
        </div>
        <div
          className={styles.stage}
          role="tabpanel"
          id="step-panel"
          aria-labelledby={`step-${active}`}
        >
          <div
            key={active}
            className={clsx(styles.scene, { "rk-paused": !visible })}
          >
            {step.scene}
          </div>
          <p className={styles.stageText}>{step.text}</p>
          <Link to={step.link.to}>
            <b>{step.link.label}</b>
          </Link>
        </div>
      </div>
    </section>
  );
}
