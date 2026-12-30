import React from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import { SiMqtt, SiRos } from "react-icons/si";
import { LuCode, LuCpu, LuGlobe } from "react-icons/lu";
import { Card, Rows, Shelves, styles, type Item } from "../../diagram";
import { ALL_SLOTS, Convoy, type Run, type Slot } from "../../reduct";
import { TOOLS } from "../../operate/tools";
import OnScreen from "../../shared/OnScreen";

const SOURCES: Item[] = [
  { icon: SiRos, name: "ROS 1 and 2" },
  { icon: SiMqtt, name: "MQTT" },
  { icon: LuGlobe, name: "HTTP" },
  { icon: LuCpu, name: "Host metrics" },
];

const WAYS: Item[] = [
  ...TOOLS.map(({ icon, name, to }) => ({ icon, name, to })),
  { icon: LuCode, name: "Your code", to: "/docs/getting-started" },
];

const FREE: Slot[] = ["0-2", "2-2"];

/** The coral blocks on the machine have the label that the second store asks
 * for. The second store has only coral ones. */
const LABELED: Slot[] = ["0-1", "1-0", "1-2"];

const STORES = [
  { note: "works offline", short: "works offline", found: LABELED },
  { note: "central or cloud", short: "central, cloud", found: ALL_SLOTS },
];

const LABEL =
  "On an edge device, or on every device of a fleet, ReductBridge collects data from ROS, MQTT, HTTP and the host and writes it to ReductStore. Records with a label are copied to a second ReductStore, in central storage or in the cloud. You operate and query both with ReductConsole, ReductCLI, Grafana and your own code.";

/** Seconds from one Reduct to the next, and from one card to the next. With
 * one and a half times as long there is always a Reduct on some road. */
const EVERY = 4.6;
const WAY = 1.5 * EVERY;

/* What Reduct carries on the three roads, in turns. It goes behind a card with
   one block and comes out with another one. */
const ROADS: Pick<Run, "type" | "match">[][] = [
  [{ type: "telemetry" }, { type: "camera", match: true }],
  [
    { type: "logs", match: true },
    { type: "telemetry", match: true },
  ],
  [
    { type: "camera", match: true },
    { type: "logs", match: true },
  ],
];

/** The space around the cards in the device, and above them for its name. */
const PAD = 16;
const HEAD = 66;
/** How far each device stands behind the one in front of it. */
const STEP = 8;
/** Its round corners. */
const R = 22;

/** One edge device with its name, and more of the same behind it. The shape is
 * a path, because on a phone it is not a rectangle. */
function Devices({ d }: { d: string }) {
  return (
    <>
      {[2, 1, 0].map((i) => (
        <path
          key={i}
          className={styles.box}
          transform={`translate(${i * STEP} ${-i * STEP})`}
          d={d}
        />
      ))}
      <text className={styles.name} x={4} y={30 - HEAD}>
        Edge device
      </text>
      <text className={styles.noteText} x={4} y={50 - HEAD}>
        one machine or a whole fleet
      </text>
    </>
  );
}

/** Four cards of the same size on one road. The road goes through both stores
 * to Operate. */
function Desktop() {
  const W = 1200;
  const w = 200;
  const h = 266;
  const pitch = (W - w) / 3;
  const ground = 254; // the last row, the shelves and the road end here
  const size = w - 24;
  const scale = 0.36;
  /** Reduct in the middle of a card, where nobody sees it. */
  const behind = (card: number) => card * pitch + (w - 160 * scale) / 2;
  const card = (i: number) => ({ x: i * pitch, y: 0, w, h });
  const end = pitch + w + PAD; // the right side of the device
  const over = HEAD + 2 * STEP + 2;
  return (
    <svg
      className={clsx(styles.svg, styles.desktop)}
      viewBox={`${-PAD - 2} ${-over} ${W + PAD + 4} ${over + h + PAD + 2}`}
      role="group"
      aria-label={LABEL}
    >
      <Devices
        d={`M${-PAD + R} ${-HEAD}H${end - R}a${R} ${R} 0 0 1 ${R} ${R}V${h + PAD - R}a${R} ${R} 0 0 1 ${-R} ${R}H${-PAD + R}a${R} ${R} 0 0 1 ${-R} ${-R}V${-HEAD + R}a${R} ${R} 0 0 1 ${R} ${-R}Z`}
      />
      <path className={styles.road} d={`M${w / 2} ${ground}H${W - w / 2}`} />
      <Convoy
        every={2 * EVERY}
        speed={pitch / WAY}
        ground={ground}
        scale={scale}
        runs={ROADS.flatMap((road, i) =>
          road.map((cargo, turn) => ({
            ...cargo,
            from: behind(i),
            to: behind(i + 1),
            at: turn * EVERY + i * WAY,
          })),
        )}
      />
      <Card
        {...card(0)}
        name="ReductBridge"
        note="collects"
        look="accent"
        to="/bridge"
      >
        <Rows items={SOURCES} w={w} />
      </Card>
      {STORES.map(({ note, found }, i) => (
        <Card
          key={note}
          {...card(i + 1)}
          name="ReductStore"
          note={note}
          look="solid"
          to="/store"
        >
          <Shelves
            x={(w - size) / 2}
            ground={ground}
            size={size}
            empty={FREE}
            found={found}
          />
        </Card>
      ))}
      <Card {...card(3)} name="Operate" note="and query" look="soft">
        <Rows items={WAYS} w={w} />
      </Card>
    </svg>
  );
}

/** The same four cards, two of them side by side. */
function Phone() {
  const W = 350;
  const gap = 112; // room for all of Reduct
  const S = (W - gap) / 2; // the width of a store
  const row = 46;
  const wide = 82 + 2 * row + 8; // the height of the first and the last card
  const top = wide + 48;
  const h = 178;
  const size = S - 16;
  const ground = h - 10;
  const last = top + h + 48;
  const scale = 0.36;
  const block = 22;
  const behind = (x: number) => x + (S - 160 * scale) / 2;
  /* All blocks need the same time from card to card. */
  const run = (road: number, way: Pick<Run, "from" | "to" | "down">): Run[] =>
    ROADS[road].map((cargo, turn) => ({
      ...cargo,
      ...way,
      at: turn * EVERY + road * WAY,
    }));
  const fall = 48 + 2 * block;
  const pad = 10;
  const over = HEAD + 2 * STEP + 2;
  const notch = wide + pad; // below it, only the first store is on the device
  const side = S + pad;
  return (
    <svg
      className={clsx(styles.svg, styles.phone)}
      viewBox={`${-pad - 2} ${-over} ${W + 2 * pad + 2 * STEP + 4} ${over + last + wide + 2}`}
      role="group"
      aria-label={LABEL}
    >
      <Devices
        d={`M${-pad + R} ${-HEAD}H${W + pad - R}a${R} ${R} 0 0 1 ${R} ${R}V${notch - R}a${R} ${R} 0 0 1 ${-R} ${R}H${side}V${top + h + pad - R}a${R} ${R} 0 0 1 ${-R} ${R}H${-pad + R}a${R} ${R} 0 0 1 ${-R} ${-R}V${-HEAD + R}a${R} ${R} 0 0 1 ${R} ${-R}Z`}
      />
      <path
        className={styles.road}
        d={`M${S / 2} ${wide}V${top}M${S} ${top + ground}H${W - S}M${S / 2} ${top + h}V${last}M${W - S / 2} ${top + h}V${last}`}
      />
      <Convoy
        every={2 * EVERY}
        speed={fall / 4}
        scale={block / 72}
        runs={run(0, { down: S / 2, from: wide - block, to: top + block })}
      />
      <Convoy
        every={2 * EVERY}
        speed={(W - S) / WAY}
        ground={top + ground}
        scale={scale}
        runs={run(1, { from: behind(0), to: behind(W - S) })}
      />
      <Card
        x={0}
        y={0}
        w={W}
        h={wide}
        name="ReductBridge"
        note="collects"
        look="accent"
        to="/bridge"
      >
        <Rows items={SOURCES} w={W} columns={2} h={row} />
      </Card>
      {STORES.map(({ short, found }, i) => (
        <Card
          key={short}
          x={i * (W - S)}
          y={top}
          w={S}
          h={h}
          name="ReductStore"
          note={short}
          look="solid"
          to="/store"
        >
          <Shelves
            x={8}
            ground={ground}
            size={size}
            empty={FREE}
            found={found}
          />
        </Card>
      ))}
      <Card
        x={0}
        y={last}
        w={W}
        h={wide}
        name="Operate"
        note="and query"
        look="soft"
      >
        <Rows items={WAYS} w={W} columns={2} h={row} />
      </Card>
    </svg>
  );
}

/** One picture of all Reduct tools. Every named tool is a link to its page. */
export default function HomepagePlatform(): JSX.Element {
  return (
    <section className={styles.section}>
      <Heading as="h2" className={styles.heading}>
        How it fits together
      </Heading>
      <OnScreen>
        <Desktop />
        <Phone />
      </OnScreen>
      <p className={styles.more}>
        <Link to="/integrations">
          <b>See all integrations</b>
        </Link>
      </p>
    </section>
  );
}
