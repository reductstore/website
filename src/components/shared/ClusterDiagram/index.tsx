import React from "react";
import type { JSX } from "react";
import {
  LuAppWindow,
  LuBot,
  LuBrain,
  LuChartLine,
  LuDatabase,
  LuFactory,
  LuServer,
  LuTruck,
} from "react-icons/lu";
import { Arrow, Card, Picture, Rows, styles, type Item } from "../../diagram";

const EDGE: Item[] = [
  { icon: LuBot, name: "Robot" },
  { icon: LuFactory, name: "Machine" },
  { icon: LuTruck, name: "Vehicle" },
];
const WRITERS: Item[] = [
  { icon: LuServer, name: "ReductStore", note: "active" },
  { icon: LuServer, name: "ReductStore", note: "standby" },
];
const READERS: Item[] = [1, 2, 3].map(() => ({
  icon: LuServer,
  name: "ReductStore",
  note: "answers queries",
}));
const APPS: Item[] = [
  { icon: LuChartLine, name: "Dashboards" },
  { icon: LuAppWindow, name: "Your app" },
  { icon: LuBrain, name: "AI training" },
];

interface ClusterProps {
  /** The name of the frame in the middle, and the note below it. */
  name: string;
  note: string;
  /** What the nodes share. */
  storage: string;
}

const label = ({ name, note, storage }: ClusterProps) =>
  `Robots, machines and vehicles each run ReductStore. They send records to: ${name}, ${note}. There, an active node writes to one shared storage (${storage}), a standby node can take over, and more nodes answer the queries of your applications.`;

function Storage({
  x,
  y,
  w,
  h,
  note,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  note: string;
}) {
  const top = y + h / 2 - 44;
  return (
    <>
      <rect className={styles.box} x={x} y={y} width={w} height={h} rx={10} />
      <LuDatabase
        className={styles.icon}
        x={x + w / 2 - 14}
        y={top}
        size={28}
        aria-hidden="true"
      />
      <text
        className={styles.rowName}
        x={x + w / 2}
        y={top + 52}
        textAnchor="middle"
      >
        Shared storage
      </text>
      <text
        className={styles.rowNote}
        x={x + w / 2}
        y={top + 72}
        textAnchor="middle"
      >
        {note}
      </text>
    </>
  );
}

/** From left to right, on three rows. */
function Desktop(props: ClusterProps) {
  const h = 56;
  const gap = 12;
  const rows = { h, gap };
  const height = 70 + 3 * h + 2 * gap + 12;
  const middle = [0, 1, 2].map((i) => 70 + h / 2 + i * (h + gap));
  const pair = [(middle[0] + middle[1]) / 2, (middle[1] + middle[2]) / 2];
  const side = 200;
  const center = { x: 280, w: 640 };
  const block = 176;
  const inner = center.w - 32;
  const storage = center.x + (center.w - block) / 2;
  const readers = center.x + center.w - 16 - block;
  const writers = center.x + 16;
  const join = side + 40;
  const apps = 1200 - side;
  return (
    <Picture w={1200} h={height} label={label(props)}>
      <Card
        x={0}
        y={0}
        w={side}
        h={height}
        name="Edge devices"
        note="with ReductStore"
        look="soft"
      >
        <Rows items={EDGE} w={side} {...rows} />
      </Card>
      <Card
        x={center.x}
        y={0}
        w={center.w}
        h={height}
        name={props.name}
        note={props.note}
        look="soft"
      />
      <Card
        x={apps}
        y={0}
        w={side}
        h={height}
        name="Your tools"
        note="read by query"
        look="soft"
      >
        <Rows items={APPS} w={side} {...rows} />
      </Card>
      <path
        className={styles.arrow}
        d={`M${side - 12} ${middle[0]}H${join - 10}q10 0 10 10V${middle[2] - 10}q0 10 -10 10H${side - 12}M${side - 12} ${middle[1]}H${join}`}
      />
      <Arrow from={[join, pair[0]]} to={writers - 5} />
      <Arrow from={[writers + block, pair[0]]} to={storage - 5} />
      {/* No tip: the standby node writes only when it takes over. */}
      <path
        className={styles.arrow}
        d={`M${writers + block} ${pair[1]}H${storage}`}
      />
      {middle.map((y) => (
        <React.Fragment key={y}>
          <Arrow from={[storage + block, y]} to={readers - 5} />
          <Arrow from={[readers + block, y]} to={apps + 7} />
        </React.Fragment>
      ))}
      <g transform={`translate(${writers - 12} ${pair[0] - middle[0]})`}>
        <Rows items={WRITERS} w={block + 24} {...rows} look="solid" />
      </g>
      <Storage
        note={props.storage}
        x={storage}
        y={70}
        w={block}
        h={middle[2] - middle[0] + h}
      />
      <g transform={`translate(${readers - 12} 0)`}>
        <Rows items={READERS} w={block + 24} {...rows} look="solid" />
      </g>
    </Picture>
  );
}

/** From top to bottom. */
function Phone(props: ClusterProps) {
  const W = 350;
  const h = 46;
  const node = 54;
  const side = 82 + 3 * h + 2 * 8;
  const road = 46;
  const center = side + road;
  const block = 159;
  const storage = center + 70 + node + 40;
  const bar = 108; // the height of the storage
  const readers = storage + bar + 40;
  const end = readers + node + 14;
  const apps = end + road;
  const columns = [12 + block / 2, W - 12 - block / 2];
  return (
    <Picture tall w={W} h={apps + side} label={label(props)}>
      <Card
        x={0}
        y={center}
        w={W}
        h={end - center}
        name={props.name}
        note={props.note}
        look="soft"
      />
      <Arrow down from={[W / 2, side]} to={center - 6} />
      <Arrow down from={[columns[0], center + 70 + node]} to={storage - 5} />
      <path
        className={styles.arrow}
        d={`M${columns[1]} ${center + 70 + node}V${storage}`}
      />
      {columns.map((x) => (
        <React.Fragment key={x}>
          <Arrow down from={[x, storage + bar]} to={readers - 5} />
          <Arrow down from={[x, readers + node]} to={apps - 6} />
        </React.Fragment>
      ))}
      <Card
        x={0}
        y={0}
        w={W}
        h={side}
        name="Edge devices"
        note="with ReductStore"
        look="soft"
      >
        <Rows items={EDGE} w={W} h={h} />
      </Card>
      <g transform={`translate(0 ${center})`}>
        <Rows items={WRITERS} w={W} columns={2} h={node} look="solid" />
      </g>
      <Storage note={props.storage} x={12} y={storage} w={W - 24} h={bar} />
      <g transform={`translate(0 ${readers - 70})`}>
        <Rows
          items={READERS.slice(0, 2)}
          w={W}
          columns={2}
          h={node}
          look="solid"
        />
      </g>
      <Card
        x={0}
        y={apps}
        w={W}
        h={side}
        name="Your tools"
        note="read by query"
        look="soft"
      >
        <Rows items={APPS} w={W} h={h} />
      </Card>
    </Picture>
  );
}

/** Many edge devices and one central place with several nodes. A still picture
 * with few words, for Reduct Enterprise. */
export default function ClusterDiagram(props: ClusterProps): JSX.Element {
  return (
    <>
      <Desktop {...props} />
      <Phone {...props} />
    </>
  );
}
