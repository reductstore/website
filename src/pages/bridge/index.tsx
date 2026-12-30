import React from "react";
import type { JSX } from "react";
import CodeBlock from "@theme/CodeBlock";
import Link from "@docusaurus/Link";
import { CollectScene } from "@site/src/components/reduct";
import BridgeDiagram from "@site/src/components/bridge/BridgeDiagram";
import OnScreen from "@site/src/components/shared/OnScreen";
import InstallReductBridge from "@site/src/components/docs/InstallReductBridge";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";
import styles from "./styles.module.css";

const inputs = [
  {
    title: "ROS 2",
    text: "Subscribe to topics and turn message fields into labels.",
    to: "/docs/reduct-bridge/input/ros2",
  },
  {
    title: "ROS 1",
    text: "The same for ROS 1 robots.",
    to: "/docs/reduct-bridge/input/ros1",
  },
  {
    title: "MQTT",
    text: "Subscribe to v3 and v5 topics.",
    to: "/docs/reduct-bridge/input/mqtt",
  },
  {
    title: "HTTP",
    text: "Poll an endpoint on a fixed interval.",
    to: "/docs/reduct-bridge/input/http",
  },
  {
    title: "Host metrics",
    text: "CPU, memory and disk as JSON records.",
    to: "/docs/reduct-bridge/input/metrics",
  },
  {
    title: "Shell",
    text: "Run a command on a fixed interval and store its output.",
    to: "/docs/reduct-bridge/input/shell",
  },
];

const pipeline = `[pipelines.telemetry]
remote = "local"
inputs = ["ros_local"]
labels = [
  { static = { source = "robot" }, to = "*" }
]`;

export default function BridgePage(): JSX.Element {
  return (
    <ProductPage
      title="Collect ROS, MQTT and HTTP data"
      description="ReductBridge collects data from ROS 1, ROS 2, MQTT, HTTP, host metrics and shell commands and writes it to ReductStore with labels."
      name="ReductBridge"
      headline="Get data in from any device"
      intro="One file says what to read, which labels to add and where to write."
      primary={{ label: "Read the docs", to: "/docs/reduct-bridge" }}
      secondary={{ label: "Download", to: "/download" }}
      aside={
        <OnScreen className={styles.scene}>
          <CollectScene />
        </OnScreen>
      }
    >
      <Section title="What it reads">
        <Cards items={inputs} />
      </Section>
      <Section
        title="One file"
        picture={
          <CodeBlock language="toml" title="reduct-bridge.toml">
            {pipeline}
          </CodeBlock>
        }
      >
        <p>Inputs, labels and the ReductStore to write to.</p>
        <p>
          On a Zenoh network you do not need ReductBridge. ReductStore joins
          your network directly.{" "}
          <Link to="/docs/integrations/zenoh">
            <b>Zenoh API</b>
          </Link>
        </p>
      </Section>
      <Section title="How it fits in">
        <BridgeDiagram />
      </Section>
      <Section title="Install">
        <InstallReductBridge />
      </Section>
    </ProductPage>
  );
}
