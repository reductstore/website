import React from "react";
import type { JSX } from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

const LANES = ["camera", "lidar", "telemetry", "logs"] as const;
type Lane = (typeof LANES)[number];

/** Values for the telemetry lane. The floor of the dock is rough. */
function shake(t: number, from: number, to: number): number {
  const noise = Math.sin(t * 91) * 0.13 + Math.sin(t * 57 + 1) * 0.1;
  const rough =
    1 / (1 + Math.exp((from - t) * 160)) / (1 + Math.exp((t - to) * 160));
  return noise + rough * (Math.sin(t * 610) * 0.5 + Math.sin(t * 437) * 0.3);
}

function wavePath(
  x0: number,
  w: number,
  y: number,
  h: number,
  from: number,
  to: number,
): string {
  const n = 420;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const px = (x0 + t * w).toFixed(1);
    const py = (y - shake(t, from, to) * (h / 2)).toFixed(1);
    return `${i ? "L" : "M"}${px} ${py}`;
  }).join("");
}

function Record({
  lane,
  x,
  y,
  hit,
}: {
  lane: Lane;
  x: number;
  y: number;
  hit: boolean;
}) {
  return (
    <g
      className={hit ? styles.hit : styles.record}
      transform={`translate(${x - 13} ${y - 13})`}
    >
      <rect width={26} height={26} rx={6} />
      {lane === "camera" && (
        <path d="M5 19l5-7 4 5 2.5-3L21 19zM17 8.5a1.8 1.8 0 1 0 .01 0z" />
      )}
      {lane === "lidar" &&
        [
          [7, 17],
          [10, 12],
          [14, 9.5],
          [18, 12],
          [20, 17],
          [13.5, 16],
        ].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={1.6} />)}
      {lane === "logs" && (
        <path d="M6 7.5h14v2H6zM6 12h10v2H6zM6 16.5h12v2H6z" />
      )}
      <rect
        className={styles.label}
        x={16}
        y={-3}
        width={12}
        height={7}
        rx={2.5}
      />
    </g>
  );
}

function Timeline({
  width,
  label,
  records,
  dock,
  className,
}: {
  width: number;
  label: number;
  records: number;
  /** First and last record with the label zone = dock. */
  dock: [number, number];
  className: string;
}) {
  const laneH = 52;
  const top = 46;
  const x0 = label;
  const w = width - label - 14;
  const step = w / records;
  const from = dock[0] / records;
  const to = (dock[1] + 1) / records;
  const bx = x0 + from * w;
  const band = (to - from) * w;
  const bottom = top + laneH * LANES.length;
  const ticks = width > 600 ? 5 : 3;
  const zones: [string, number, number][] = [
    ["aisle", 0, dock[0]],
    ["dock", dock[0], dock[1] + 1],
    ["aisle", dock[1] + 1, records],
  ];
  return (
    <svg
      className={clsx(styles.svg, className)}
      viewBox={`0 0 ${width} ${bottom + 34}`}
      role="img"
      aria-label="Camera, lidar, telemetry and log records of a mobile robot on one time axis. Every record has the label zone. The query zone = dock returns the records from the dock, from all four sources."
    >
      <rect
        className={styles.band}
        x={bx}
        y={4}
        width={band}
        height={bottom - 4}
        rx={10}
      />
      <text className={styles.laneName} x={0} y={21}>
        &amp;zone
      </text>
      {zones.map(([name, a, b]) => (
        <g key={a} className={name === "dock" ? styles.zoneHit : styles.zone}>
          <rect
            x={x0 + a * step + 2}
            y={4}
            width={(b - a) * step - 4}
            height={24}
            rx={7}
          />
          <text x={x0 + ((a + b) / 2) * step} y={20.5} textAnchor="middle">
            {name}
          </text>
        </g>
      ))}
      {LANES.map((lane, i) => {
        const y = top + laneH * (i + 0.5);
        const wave = wavePath(x0, w, y, laneH - 12, from, to);
        return (
          <g key={lane}>
            <line
              className={styles.lane}
              x1={x0}
              x2={x0 + w}
              y1={top + laneH * (i + 1)}
              y2={top + laneH * (i + 1)}
            />
            <text className={styles.laneName} x={0} y={y + 5}>
              {lane}
            </text>
            {lane === "telemetry" ? (
              <>
                <path className={styles.wave} d={wave} />
                <svg
                  x={bx}
                  y={y - laneH / 2}
                  width={band}
                  height={laneH}
                  viewBox={`${bx} ${y - laneH / 2} ${band} ${laneH}`}
                >
                  <path className={styles.waveHit} d={wave} />
                </svg>
              </>
            ) : (
              Array.from({ length: records }, (_, r) => r)
                .filter((r) => lane !== "logs" || r % 2 === dock[0] % 2)
                .map((r) => (
                  <Record
                    key={r}
                    lane={lane}
                    x={x0 + (r + 0.5) * step}
                    y={y}
                    hit={r >= dock[0] && r <= dock[1]}
                  />
                ))
            )}
          </g>
        );
      })}
      {Array.from({ length: ticks }, (_, i) => (
        <text
          key={i}
          className={styles.tick}
          x={x0 + (i / (ticks - 1)) * w}
          y={bottom + 24}
          textAnchor={i === 0 ? "start" : i === ticks - 1 ? "end" : "middle"}
        >
          {`14:02:0${Math.round((i * 8) / (ticks - 1))}`}
        </text>
      ))}
    </svg>
  );
}

const RESULT = [
  ["camera", "JPEG"],
  ["lidar", "point cloud"],
  ["telemetry", "CSV"],
  ["logs", "JSON"],
];

/** Shows in one picture what ReductStore does: many sources on one time axis,
 * and a query that returns one moment from all of them. */
export default function StoreMoment(): JSX.Element {
  return (
    <figure className={styles.figure}>
      <Timeline
        width={1080}
        label={92}
        records={22}
        dock={[12, 15]}
        className={styles.desktop}
      />
      <Timeline
        width={360}
        label={74}
        records={8}
        dock={[4, 5]}
        className={styles.phone}
      />
      <div className={styles.bottom}>
        <div className={styles.panel}>
          <span className={styles.panelName}>Time range and label</span>
          <code className={styles.query}>14:02:00 to 14:02:08</code>
          <code className={styles.query}>
            {'{ "&zone": { "$eq": "dock" } }'}
          </code>
        </div>
        <div className={styles.arrow} aria-hidden="true">
          →
        </div>
        <div className={styles.panel}>
          <span className={styles.panelName}>
            Everything from the dock, as stored
          </span>
          <ul className={styles.result}>
            {RESULT.map(([name, type]) => (
              <li key={name}>
                <b>{name}</b> {type}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className={styles.caption}>
        Example: a mobile robot drives through a warehouse
      </figcaption>
    </figure>
  );
}
