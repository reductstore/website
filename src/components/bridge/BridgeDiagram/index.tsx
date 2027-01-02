import React from "react";
import type { JSX } from "react";
import { LuArchive, LuCpu, LuGlobe, LuPlug, LuTag } from "react-icons/lu";
import { SiMqtt, SiRos } from "react-icons/si";
import { Arrow, Card, Picture, Rows, Shelves, type Item } from "../../diagram";
import { ALL_SLOTS, type Slot } from "../../reduct";

const SOURCES: Item[] = [
  { icon: SiRos, name: "ROS 1 and 2" },
  { icon: SiMqtt, name: "MQTT" },
  { icon: LuGlobe, name: "HTTP" },
  { icon: LuCpu, name: "Host metrics" },
];

/** The three keys of a pipeline in reduct-bridge.toml. */
const KEYS: Item[] = [
  { icon: LuPlug, name: "inputs", note: "what to read" },
  { icon: LuTag, name: "labels", note: "what to add" },
  { icon: LuArchive, name: "remote", note: "where to write" },
];

const FREE: Slot[] = ["0-2", "2-2"];

const LABEL =
  "ReductBridge reads ROS, MQTT, HTTP and host metrics, adds labels, and writes the records to ReductStore. One file says how.";

/** What ReductBridge does with one file. A still picture. */
export default function BridgeDiagram(): JSX.Element {
  const w = 300;
  const h = 266;
  const pitch = (1200 - w) / 2;
  const size = 176;
  const W = 350;
  const top = 182 + 46;
  const last = top + h + 46;
  const data = { name: "Your data", note: "from any device" };
  const bridge = { name: "ReductBridge", note: "one file" };
  const store = { name: "ReductStore", note: "on the machine" };
  const keys = { items: KEYS, h: 54, gap: 10 };
  const shelves = { ground: 254, size, empty: FREE, matches: ALL_SLOTS };
  return (
    <>
      <Picture w={1200} h={h} label={LABEL}>
        <Arrow from={[w, 160]} to={pitch - 6} />
        <Arrow from={[pitch + w, 160]} to={2 * pitch - 6} />
        <Card x={0} y={0} w={w} h={h} {...data} look="soft">
          <Rows items={SOURCES} w={w} />
        </Card>
        <Card x={pitch} y={0} w={w} h={h} {...bridge} look="accent">
          <Rows {...keys} w={w} />
        </Card>
        <Card x={2 * pitch} y={0} w={w} h={h} {...store} look="solid">
          <Shelves {...shelves} x={(w - size) / 2} />
        </Card>
      </Picture>
      <Picture tall w={W} h={last + h} label={LABEL}>
        <Arrow down from={[W / 2, 182]} to={top - 6} />
        <Arrow down from={[W / 2, top + h]} to={last - 6} />
        <Card x={0} y={0} w={W} h={182} {...data} look="soft">
          <Rows items={SOURCES} w={W} columns={2} h={46} />
        </Card>
        <Card x={0} y={top} w={W} h={h} {...bridge} look="accent">
          <Rows {...keys} w={W} />
        </Card>
        <Card x={0} y={last} w={W} h={h} {...store} look="solid">
          <Shelves {...shelves} x={(W - size) / 2} />
        </Card>
      </Picture>
    </>
  );
}
