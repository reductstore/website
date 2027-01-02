import React, { useState } from "react";
import type { JSX } from "react";
import TabRow from "../TabRow";
import { PerformanceComparisonData } from "../../tables/PerformanceComparison/PerformanceComparisonData";
import styles from "./styles.module.css";

const LIKE = {
  "1 KB": "telemetry, logs",
  "10 KB": "sensor packets",
  "100 KB": "small images",
  "1 MB": "images, lidar",
};

/** "+924%" is 10.24 times as fast. */
function times(change: string): number {
  return 1 + parseFloat(change) / 100;
}

/** Whole numbers from 10 up, never rounded in our favor. */
function short(value: number): number {
  return value >= 10 ? Math.floor(value) : Math.floor(value * 10) / 10;
}

/** Records per second next to other systems, as bars. The numbers are the ones
 * of the benchmark posts. The fastest system fills the row, also when it is
 * not ours. */
export default function SpeedChart({
  sizes = Object.keys(LIKE) as (keyof typeof LIKE)[],
  others,
}: {
  sizes?: (keyof typeof LIKE)[];
  others: string[];
}): JSX.Element {
  const [tab, setTab] = useState("write");
  const field = tab === "write" ? "writeSpeed" : "readSpeed";
  return (
    <>
      <TabRow
        label="Speed"
        tabs={["write", "read"]}
        active={tab}
        onChange={setTab}
        className={styles.tabs}
      />
      <div className={styles.sizes}>
        {sizes.map((size) => {
          const rows = others.map((name) => {
            const row = PerformanceComparisonData[name].table.find(
              ({ recordSize }) => recordSize === size,
            )!;
            return { name, ours: times(row[field]) };
          });
          const best = Math.max(1, ...rows.map(({ ours }) => 1 / ours));
          return (
            <div key={size}>
              <h3 className={styles.size}>
                {size} <span>{LIKE[size]}</span>
              </h3>
              <div className={styles.row}>
                <b>ReductStore</b>
                <span className={styles.track}>
                  <span
                    className={styles.own}
                    style={{ width: `${100 / best}%` }}
                  />
                </span>
              </div>
              {rows.map(({ name, ours }) => (
                <div key={name} className={styles.row}>
                  <span>{name}</span>
                  <span className={styles.track}>
                    <span
                      className={styles.other}
                      style={{ width: `${100 / ours / best}%` }}
                    />
                  </span>
                  <span className={styles.times}>
                    {ours >= 1
                      ? `${short(ours)}x slower`
                      : `${Math.round(10 / ours) / 10}x faster`}
                  </span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
