import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

/** A short list of links, one per line. */
export default function ReadMore({
  items,
}: {
  items: { title: string; to: string }[];
}): JSX.Element {
  return (
    <div>
      <ul className={styles.list}>
        {items.map(({ title, to }) => (
          <li key={to}>
            <Link to={to}>
              {title} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
