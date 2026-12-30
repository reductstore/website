import React from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import type { IconType } from "react-icons";
import {
  LuCpu,
  LuAppWindow,
  LuArrowRight,
  LuChevronRight,
  LuCloud,
  LuCode,
  LuFileBox,
  LuGlobe,
  LuHardDrive,
  LuNetwork,
  LuSquareTerminal,
  LuTerminal,
} from "react-icons/lu";
import {
  SiAmazons3,
  SiGrafana,
  SiMinio,
  SiMqtt,
  SiPytorch,
  SiRos,
} from "react-icons/si";
import styles from "./styles.module.css";

interface Item {
  name: string;
  icon: IconType;
  /** What connects it: one of our tools, or built in. */
  with: string;
  to: string;
}

const COLUMNS: {
  title: string;
  note: string;
  main?: boolean;
  items: Item[];
}[] = [
  {
    title: "Your data",
    note: "from any device",
    items: [
      {
        name: "ROS 1 and 2",
        icon: SiRos,
        with: "ReductBridge",
        to: "/docs/ros",
      },
      {
        name: "MQTT",
        icon: SiMqtt,
        with: "ReductBridge",
        to: "/docs/reduct-bridge/input/mqtt",
      },
      {
        name: "HTTP",
        icon: LuGlobe,
        with: "ReductBridge",
        to: "/docs/reduct-bridge/input/http",
      },
      {
        name: "Host metrics",
        icon: LuCpu,
        with: "ReductBridge",
        to: "/docs/reduct-bridge/input/metrics",
      },
      {
        name: "Shell",
        icon: LuTerminal,
        with: "ReductBridge",
        to: "/docs/reduct-bridge/input/shell",
      },
      {
        name: "Zenoh",
        icon: LuNetwork,
        with: "built in",
        to: "/docs/integrations/zenoh",
      },
      {
        name: "Your code",
        icon: LuCode,
        with: "5 SDKs",
        to: "/docs/getting-started",
      },
    ],
  },
  {
    title: "ReductStore",
    note: "stores it",
    main: true,
    items: [
      {
        name: "Local disk",
        icon: LuHardDrive,
        with: "built in",
        to: "/docs/configuration",
      },
      {
        name: "Amazon S3",
        icon: SiAmazons3,
        with: "Pro",
        to: "/docs/integrations/cloud-storage",
      },
      {
        name: "S3 compatible (MinIO)",
        icon: SiMinio,
        with: "Pro",
        to: "/docs/integrations/cloud-storage",
      },
      {
        name: "Azure Blob Storage",
        icon: LuCloud,
        with: "Pro",
        to: "/docs/integrations/cloud-storage",
      },
    ],
  },
  {
    title: "Your tools",
    note: "read by query",
    items: [
      {
        name: "ReductConsole",
        icon: LuAppWindow,
        with: "built in",
        to: "/console",
      },
      {
        name: "ReductCLI",
        icon: LuSquareTerminal,
        with: "terminal",
        to: "/cli",
      },
      {
        name: "Grafana",
        icon: SiGrafana,
        with: "plugin",
        to: "/grafana",
      },
      {
        name: "Foxglove",
        icon: LuFileBox,
        with: "MCAP file",
        to: "/docs/ros/using-foxglove",
      },
      {
        name: "PyTorch",
        icon: SiPytorch,
        with: "Python SDK",
        to: "/blog/ai/datastreaming/pytorch/implement-database-data-streaming-pytorch",
      },
      {
        name: "Your code",
        icon: LuCode,
        with: "5 SDKs",
        to: "/docs/guides/data-querying",
      },
    ],
  },
];

/** All integrations in the order the data takes: in, kept, used. The word on
 * the right says what connects it. */
export default function IntegrationsFlow(): JSX.Element {
  return (
    <div className={styles.flow}>
      {COLUMNS.map(({ title, note, main, items }, i) => (
        <React.Fragment key={title}>
          {i > 0 && (
            <LuArrowRight className={styles.arrow} aria-hidden="true" />
          )}
          <section className={clsx(styles.column, { [styles.main]: main })}>
            <h2>{title}</h2>
            <p>{note}</p>
            <ul>
              {items.map(({ name, icon: Icon, with: how, to }) => (
                <li key={name}>
                  <Link to={to}>
                    <Icon aria-hidden="true" />
                    <b>{name}</b>
                    <span>{how}</span>
                    <LuChevronRight className={styles.tip} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </React.Fragment>
      ))}
    </div>
  );
}
