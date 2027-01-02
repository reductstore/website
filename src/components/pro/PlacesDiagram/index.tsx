import React from "react";
import type { JSX } from "react";
import { LuCloud, LuHardDrive, LuServer } from "react-icons/lu";
import { Arrow, Card, Picture, Rows, type Item } from "../../diagram";

const STORE: Item = { icon: LuServer, name: "ReductStore" };

/** The three places where ReductStore runs, and what it stores on. */
const PLACES: { name: string; note: string; disk: Item }[] = [
  {
    name: "Device",
    note: "robots and machines",
    disk: { icon: LuHardDrive, name: "Disk", note: "on the device" },
  },
  {
    name: "Central storage",
    note: "your servers",
    disk: {
      icon: LuHardDrive,
      name: "Disk or S3 compatible",
      note: "such as MinIO",
    },
  },
  {
    name: "Cloud",
    note: "your account",
    disk: { icon: LuCloud, name: "S3 or Azure", note: "with a local cache" },
  },
];

const LABEL =
  "ReductStore runs on the device, in central storage and in your cloud. On robots and machines it stores on the disk, on your servers on the disk or on S3 compatible storage such as MinIO, and in the cloud on S3 or Azure with a local cache. Records are copied from one place to the next.";

/** The same ReductStore in three places. A still picture. */
export default function PlacesDiagram(): JSX.Element {
  const row = 52;
  const gap = 10;
  const h = 70 + 2 * row + gap + 12;
  const middle = 70 + row / 2;
  const w = 320;
  const pitch = (1200 - w) / 2;
  const road = 44;
  const cards = (width: number, at: (i: number) => [number, number]) =>
    PLACES.map(({ name, note, disk }, i) => {
      const [x, y] = at(i);
      return (
        <Card
          key={name}
          x={x}
          y={y}
          w={width}
          h={h}
          name={name}
          note={note}
          look="soft"
        >
          <Rows items={[STORE]} w={width} h={row} look="solid" />
          <Rows items={[disk]} w={width} h={row} top={70 + row + gap} />
        </Card>
      );
    });
  return (
    <>
      <Picture w={1200} h={h} label={LABEL}>
        {cards(w, (i) => [i * pitch, 0])}
        {[0, 1].map((i) => (
          <Arrow
            key={i}
            from={[i * pitch + w - 12, middle]}
            to={(i + 1) * pitch + 7}
          />
        ))}
      </Picture>
      <Picture tall w={350} h={3 * h + 2 * road} label={LABEL}>
        {cards(350, (i) => [0, i * (h + road)])}
        {[0, 1].map((i) => (
          <Arrow
            key={i}
            down
            from={[175, i * (h + road) + h]}
            to={(i + 1) * (h + road) - 6}
          />
        ))}
      </Picture>
    </>
  );
}
