import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import { ReplicateScene, RetainScene } from "../../reduct";
import OnScreen from "../../shared/OnScreen";
import styles from "./styles.module.css";

const RULES = [
  {
    id: "retain",
    scene: <RetainScene />,
    title: "Storage under control",
    text: "Set a FIFO quota by volume, so the disk does not fill up. The oldest data makes room for the new. Lifecycle policies compress or delete by age.",
    links: [
      { label: "Quotas", to: "/docs/guides/buckets" },
      { label: "Lifecycle policies", to: "/docs/guides/lifecycle-policies" },
    ],
  },
  {
    id: "replicate",
    scene: <ReplicateScene />,
    title: "Works without a network",
    text: "A robot or machine records and answers queries offline. When it is back online, it sends what you chose, by name, label or condition.",
    links: [{ label: "Replication", to: "/docs/guides/data-replication" }],
  },
];

/** The two rules of a bucket, side by side. */
export default function Rules(): JSX.Element {
  const { collectAnchor } = useBrokenLinks();
  return (
    <div className={styles.rules}>
      {RULES.map(({ id, scene, title, text, links }) => {
        collectAnchor(id);
        return (
          <div key={id} id={id} className={styles.rule}>
            <OnScreen className={styles.scene}>{scene}</OnScreen>
            <h3>{title}</h3>
            <p>{text}</p>
            <p className={styles.links}>
              {links.map(({ label, to }) => (
                <Link key={to} to={to}>
                  <b>{label}</b>
                </Link>
              ))}
            </p>
          </div>
        );
      })}
    </div>
  );
}
