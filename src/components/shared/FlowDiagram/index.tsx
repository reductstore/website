import React from "react";
import type { JSX } from "react";
import { Arrow, Card, Picture, Rows, Shelves, type Item } from "../../diagram";
import { ALL_SLOTS, type Slot } from "../../reduct";

const FREE: Slot[] = ["0-2", "2-2"];

/** Coral blocks have the label that the second store asks for. */
const LABELED: Slot[] = ["0-1", "1-0", "1-2"];

interface FlowProps {
  /** Four things that record data. */
  sources: Item[];
  /** Four things that use it. */
  tools: Item[];
  /** Where the first and the second store are. */
  places: [string, string];
  /** The whole picture in words, for screen readers. */
  label: string;
}

/** From the source to the tool, with two stores. A still picture. */
export default function FlowDiagram({
  sources,
  tools,
  places,
  label,
}: FlowProps): JSX.Element {
  const stores = [
    { note: places[0], found: LABELED },
    { note: places[1], found: ALL_SLOTS },
  ];
  const first = { name: "Your data", note: "from any device" };
  const last = { name: "Your tools", note: "read by query" };

  const W = 1200;
  const w = 246;
  const h = 266;
  const pitch = (W - w) / 3;
  const size = 176;

  const T = 350;
  const S = 163;
  const row = 46;
  const wide = 82 + 2 * row + 8;
  const top = wide + 44;
  const H = 214;
  const end = top + H + 44;
  return (
    <>
      <Picture w={W} h={h} label={label}>
        {[0, 1, 2].map((i) => (
          <Arrow key={i} from={[i * pitch + w, 160]} to={(i + 1) * pitch - 6} />
        ))}
        <Card x={0} y={0} w={w} h={h} {...first} look="soft">
          <Rows items={sources} w={w} />
        </Card>
        {stores.map(({ note, found }, i) => (
          <Card
            key={note}
            x={(i + 1) * pitch}
            y={0}
            w={w}
            h={h}
            name="ReductStore"
            note={note}
            look="solid"
          >
            <Shelves
              x={(w - size) / 2}
              ground={254}
              size={size}
              empty={FREE}
              found={found}
            />
          </Card>
        ))}
        <Card x={3 * pitch} y={0} w={w} h={h} {...last} look="soft">
          <Rows items={tools} w={w} />
        </Card>
      </Picture>
      <Picture tall w={T} h={end + wide} label={label}>
        <Arrow down from={[S / 2, wide]} to={top - 6} />
        <Arrow from={[S, top + H / 2 + 20]} to={T - S - 5} />
        <Arrow down from={[T - S / 2, top + H]} to={end - 6} />
        <Card x={0} y={0} w={T} h={wide} {...first} look="soft">
          <Rows items={sources} w={T} columns={2} h={row} />
        </Card>
        {stores.map(({ note, found }, i) => (
          <Card
            key={note}
            x={i * (T - S)}
            y={top}
            w={S}
            h={H}
            name="ReductStore"
            note={note}
            look="solid"
          >
            <Shelves
              x={12}
              ground={H - 10}
              size={S - 24}
              empty={FREE}
              found={found}
            />
          </Card>
        ))}
        <Card x={0} y={end} w={T} h={wide} {...last} look="soft">
          <Rows items={tools} w={T} columns={2} h={row} />
        </Card>
      </Picture>
    </>
  );
}
