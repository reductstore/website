import React, { useState } from "react";
import type { JSX } from "react";
import TabRow from "@site/src/components/shared/TabRow";
import styles from "./styles.module.css";

import Link from "@docusaurus/Link";
import Ros2Install from "./Ros2Install";
import Ros1Install from "./Ros1Install";

export default function InstallReductBridge(props): JSX.Element {
  const Title = props.as ?? "h3";
  const [activeTab, setActiveTab] = useState("ROS2");

  return (
    <>
      <Title>ReductBridge</Title>
      <p>Prebuilt packages for ROS 2 and ROS 1.</p>
      <TabRow
        label="ReductBridge"
        className={styles.tabs}
        tabs={["ROS2", "ROS1"]}
        active={activeTab}
        onChange={setActiveTab}
      />
      <div className={styles.tabContent}>
        {activeTab === "ROS2" && <Ros2Install {...props} />}
        {activeTab === "ROS1" && <Ros1Install {...props} />}
      </div>

      <p>
        All the binaries and source code are available on{" "}
        <strong>
          <Link
            href="https://github.com/reductstore/reduct-bridge/releases"
            target="_blank"
          >
            the release page
          </Link>
          .
        </strong>
      </p>
    </>
  );
}
