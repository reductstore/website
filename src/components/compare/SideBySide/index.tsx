import React from "react";
import type { JSX } from "react";
import styles from "./styles.module.css";

const OTHERS = ["Files and rsync", "Object storage", "Time series database"];

/** What it is about, ReductStore, then the others in the same order. */
const ROWS: [string, string, string, string, string][] = [
  [
    "Stores",
    "Any data, with its time and labels",
    "Any file",
    "Any file, as an object",
    "Numbers and short text",
  ],
  [
    "Good with",
    "Small and large records",
    "Large files",
    "Large files",
    "Small values",
  ],
  ["Finds by", "Time and label", "File name", "Object name", "Time and label"],
  // Some object stores have the S3 Select API.
  [
    "SQL on the data",
    "Tables and messages with a schema, in Pro",
    "With another tool",
    "CSV, JSON and Parquet, in some",
    "On its own values",
  ],
  [
    "Limits the disk",
    "By size and by age",
    "Your own script",
    "By age, or it stops writing",
    "By age",
  ],
];

/** ReductStore next to the three things that teams use instead. On a phone,
 * every line is a small list. */
export default function SideBySide(): JSX.Element {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <td />
          <th scope="col" className={styles.own}>
            ReductStore
          </th>
          {OTHERS.map((name) => (
            <th key={name} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROWS.map(([what, own, ...others]) => (
          <tr key={what}>
            <th scope="row">{what}</th>
            <td className={styles.own} data-name="ReductStore">
              {own}
            </td>
            {others.map((text, i) => (
              <td key={OTHERS[i]} data-name={OTHERS[i]}>
                {text}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
