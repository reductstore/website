import React from "react";
import type { JSX, ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import type { IconType } from "react-icons";
import { Rack, type Slot } from "../reduct";
import styles from "./styles.module.css";

/* Parts for the diagrams with cards and roads. Everything is SVG. */

export { styles };

export type Look = "plain" | "soft" | "solid" | "accent";

/** The sign that something can be clicked. An arrow would look like data that
 * moves. */
function Tip({ x, y }: { x: number; y: number }) {
  return <path className={styles.tip} d={`M${x - 4} ${y - 5}l5 5l-5 5`} />;
}

/** A card with a name, a note below it and something inside. */
export function Card({
  x,
  y,
  w,
  h,
  name,
  note,
  look = "plain",
  to,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  note?: string;
  look?: Look;
  to?: string;
  children?: ReactNode;
}) {
  const body = (
    <g className={styles[look]}>
      <rect className={styles.box} width={w} height={h} rx={16} />
      <text className={styles.name} x={w / 2} y={32} textAnchor="middle">
        {name}
      </text>
      {note && (
        <text className={styles.noteText} x={w / 2} y={53} textAnchor="middle">
          {note}
        </text>
      )}
      {to && w > 150 && <Tip x={w - 19} y={26} />}
      {children}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {to ? (
        <Link to={to} className={styles.link}>
          {body}
        </Link>
      ) : (
        body
      )}
    </g>
  );
}

/** One line inside a card: an icon, a name, and maybe a note. */
export function Row({
  x,
  y,
  w,
  h,
  icon: Icon,
  name,
  note,
  look = "plain",
  tight = false,
  tip = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Less space around the icon. */
  tight?: boolean;
  /** It leads to a page. */
  tip?: boolean;
  icon: IconType;
  name: string;
  note?: string;
  look?: Look;
}) {
  // A narrow row needs the room for its name.
  const narrow = tight && w < 190;
  const start = narrow ? 33 : tight ? 37 : 48;
  return (
    <g transform={`translate(${x} ${y})`} className={styles[look]}>
      <rect className={styles.box} width={w} height={h} rx={10} />
      <Icon
        className={styles.icon}
        x={tight ? (narrow ? 8 : 9) : 14}
        y={h / 2 - (narrow ? 10 : 11)}
        size={narrow ? 20 : 22}
        aria-hidden="true"
      />
      <text
        className={clsx(styles.rowName, narrow && styles.narrow)}
        x={start}
        y={note ? h / 2 - 3 : h / 2 + 5}
      >
        {name}
      </text>
      {note && (
        <text className={styles.rowNote} x={start} y={h / 2 + 15}>
          {note}
        </text>
      )}
      {tip && <Tip x={w - (narrow ? 10 : 16)} y={h / 2} />}
    </g>
  );
}

/** The shelves of a store. */
export function Shelves({
  x,
  ground,
  size,
  found = [],
  matches = [],
  empty = [],
}: {
  x: number;
  ground: number;
  size: number;
  /** Coral blocks. They have the label. */
  found?: Slot[];
  /** Blocks with a coral label. */
  matches?: Slot[];
  /** Free slots. */
  empty?: Slot[];
}): JSX.Element {
  return (
    <g className="rk-on-dark">
      <Rack
        x={x}
        ground={ground}
        scale={size / 785}
        found={found}
        matches={matches}
        empty={empty}
      />
    </g>
  );
}

/** Rows inside a card, one below the other or side by side. The first one starts
 * 70 below the top of the card. */
export function Rows({
  items,
  w,
  columns = 1,
  h = 40,
  gap = 8,
  top = 70,
  look,
}: {
  items: Item[];
  /** The width of the card. */
  w: number;
  columns?: number;
  /** The height of a row. On a phone a bit more, for the thumb. */
  h?: number;
  gap?: number;
  top?: number;
  /** A row with a link is a button, so it is solid. */
  look?: Look;
}): JSX.Element {
  const width = (w - 24 - 8 * (columns - 1)) / columns;
  return (
    <>
      {items.map(({ icon, name, note, to }, i) => {
        const row = (
          <Row
            x={12 + (i % columns) * (width + 8)}
            y={top + Math.floor(i / columns) * (h + gap)}
            w={width}
            h={h}
            icon={icon}
            name={name}
            note={note}
            look={look ?? (to ? "solid" : "plain")}
            tight
            tip={Boolean(to)}
          />
        );
        return to ? (
          <Link key={i} to={to} className={styles.button}>
            {row}
          </Link>
        ) : (
          <React.Fragment key={i}>{row}</React.Fragment>
        );
      })}
    </>
  );
}

export type Item = {
  icon: IconType;
  name: string;
  note?: string;
  /** Makes the row a button. */
  to?: string;
};

/** A line with a tip, to the right or down. */
export function Arrow({
  from: [x, y],
  to,
  down = false,
}: {
  from: [number, number];
  /** Where it ends, on its own axis. */
  to: number;
  down?: boolean;
}): JSX.Element {
  return (
    <path
      className={styles.arrow}
      d={
        down
          ? `M${x} ${y}V${to}M${x - 5} ${to - 6}L${x} ${to}L${x + 5} ${to - 6}`
          : `M${x} ${y}H${to}M${to - 6} ${y - 5}L${to} ${y}L${to - 6} ${y + 5}`
      }
    />
  );
}

/** The wide picture, and the tall one for the phone. */
export function Picture({
  tall = false,
  w,
  h,
  label,
  children,
}: {
  tall?: boolean;
  w: number;
  h: number;
  label: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <svg
      className={clsx(styles.svg, tall ? styles.phone : styles.desktop)}
      viewBox={`-2 -2 ${w + 4} ${h + 4}`}
      role="group"
      aria-label={label}
    >
      {children}
    </svg>
  );
}
