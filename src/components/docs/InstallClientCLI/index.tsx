import React, { useState } from "react";
import type { JSX } from "react";
import TabRow from "@site/src/components/shared/TabRow";
import styles from "./styles.module.css";

import LinuxInstall from "./LinuxInstall";
import MacOSInstall from "./MacOSInstall";
import WindowsInstall from "./WindowsInstall";
import CargoInstall from "@site/src/components/docs/InstallClientCLI/CargoInstall";

export default function InstallReductStore(props): JSX.Element {
  const Title = props.as ?? "h3";
  const [activeTab, setActiveTab] = useState("linux");

  return (
    <>
      <Title>ReductCLI</Title>
      <TabRow
        label="ReductCLI"
        className={styles.tabs}
        tabs={["linux", "macOs", "windows", "cargo"]}
        active={activeTab}
        onChange={setActiveTab}
      />
      <div className={styles.tabContent}>
        {activeTab === "linux" && <LinuxInstall {...props} />}
        {activeTab === "macOs" && <MacOSInstall {...props} />}
        {activeTab === "windows" && <WindowsInstall {...props} />}
        {activeTab === "cargo" && <CargoInstall {...props} />}
      </div>
    </>
  );
}
