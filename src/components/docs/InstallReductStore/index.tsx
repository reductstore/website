import React, { useState } from "react";
import type { JSX } from "react";

import TabRow from "@site/src/components/shared/TabRow";
import styles from "./styles.module.css";

import DockerInstall from "./DockerInstall";
import LinuxInstall from "./LinuxInstall";
import MacOSInstall from "./MacOSInstall";
import WindowsInstall from "./WindowsInstall";
import Link from "@docusaurus/Link";

export default function InstallReductStore(props): JSX.Element {
  const Title = props.as ?? "h3";
  const [activeTab, setActiveTab] = useState("docker");

  return (
    <>
      <Title>ReductStore</Title>
      <TabRow
        label="ReductStore"
        className={styles.tabs}
        tabs={["docker", "linux", "macOs", "windows"]}
        active={activeTab}
        onChange={setActiveTab}
      />
      <div className={styles.tabContent}>
        {activeTab === "docker" && <DockerInstall />}
        {activeTab === "linux" && <LinuxInstall {...props} />}
        {activeTab === "macOs" && <MacOSInstall {...props} />}
        {activeTab === "windows" && <WindowsInstall {...props} />}
      </div>

      <p>
        All the binaries and source code are available on{" "}
        <strong>
          <Link
            href="https://github.com/reductstore/reductstore/releases"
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
