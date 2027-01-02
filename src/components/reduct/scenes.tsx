import React, { type CSSProperties, type JSX, useId } from "react";
import {
  At,
  Block,
  Bubble,
  Caption,
  Carry,
  CORAL,
  DARK,
  type DataType,
  Drone,
  Film,
  Glyph,
  Ground,
  ON,
  place,
  Rack,
  reach,
  Reader,
  Reduct,
  RobotArm,
  Scene,
  type SceneOptions,
  type Shelves,
  type Slot,
  SLOT,
  TAG,
  Trail,
  VISOR,
} from "./parts";

const G = 280; // ground line of every 420 x 310 scene
const INK = "var(--rk-ink)";
const EVERY_SLOT: Slot[] = [
  "0-0",
  "0-1",
  "0-2",
  "1-0",
  "1-1",
  "1-2",
  "2-0",
  "2-1",
  "2-2",
];

/** Wide scene, 1200 x 480. Reduct drives in, fills a slot and leaves.
    Works on any background. On the purple band, wrap it in .rk-on-dark. */
export function HeroScene({
  type = "telemetry",
  arm = true,
  ...o
}: SceneOptions & {
  /** What Reduct brings. It lands on the top shelf. */
  type?: DataType;
  /** Show the robot arm on the left. */
  arm?: boolean;
} = {}): JSX.Element {
  const types: Shelves = [
    type,
    type === "camera" ? "telemetry" : "camera",
    type === "logs" ? "telemetry" : "logs",
  ];
  const rack = { x: arm ? 800 : 700, scale: 0.44 };
  const ground = 452;
  const top = (i: number) => ({
    x: rack.x + SLOT.x[i] * rack.scale,
    y: ground - (SLOT.height - SLOT.y[0]) * rack.scale,
    size: SLOT.size * rack.scale,
  });
  const p = reach(rack.x, rack.scale, "0-2");
  return (
    <Scene
      label={
        arm
          ? "Reduct drives from the ReductStore rack to a robot arm, gets a block, brings it back and lifts it into the empty slot"
          : "Reduct drives a block to the ReductStore rack and lifts it into the empty slot"
      }
      width={1200}
      height={480}
      {...o}
      className={`${arm ? "rk-handover" : "rk-hero"} ${o.className ?? ""}`}
    >
      {arm && <RobotArm x={130} ground={ground} scale={1.25} type={type} />}
      <Rack
        x={rack.x}
        ground={ground}
        scale={rack.scale}
        types={types}
        empty={arm ? ["0-0", "0-1", "0-2", "2-2"] : undefined}
      />
      {arm && (
        /* First in, first out: the row moves on and the oldest block falls. */
        <g className="rk-row">
          {["rk-old", "", "rk-new"].map((name, i) => (
            <g key={i} className={name}>
              <Block {...top(i)} type={type} tag="label" />
            </g>
          ))}
          <g className="rk-landed">
            <Block {...top(2)} type={type} look="fresh" />
          </g>
        </g>
      )}
      {!arm && (
        <g className="rk-landed">
          <Block {...top(2)} type={type} look="fresh" />
        </g>
      )}
      <g className="rk-drive">
        <Reduct
          {...p}
          ground={ground}
          look={0.5}
          cargo={{ type, look: "fresh" }}
        />
      </g>
      <Ground y={ground} width={1200} />
    </Scene>
  );
}

const SOURCES: { type: DataType; name: string }[] = [
  { type: "camera", name: "Camera" },
  { type: "telemetry", name: "Telemetry" },
  { type: "logs", name: "Logs" },
  { type: "raw", name: "Any binary" },
];

/** A round in the warehouse: Reduct comes with one empty wagon for every
    source, stops below them, gets a box from each, and drives off with all of
    them. */
export function CollectScene(o: SceneOptions = {}): JSX.Element {
  const width = 560;
  const pitch = 108; // from source to source, and from wagon to wagon
  const middle = (i: number) => 54 + pitch * i;
  const size = 50;
  const belt = 62; // the conveyor that brings the data
  const card = belt + 24;
  const shelf = card + 34; // the top of a box in its source
  const bed = G - 28; // the top of a wagon
  const last = middle(SOURCES.length - 1);
  const robot = { x: last + 62, scale: 0.6 };
  /* The next train waits this far to the left, where nobody sees it. */
  const away = 780;
  const drive = 4;
  const lower = 1.4;
  const at = (i: number) => drive + 0.3 + 0.12 * i;
  const seconds = at(SOURCES.length - 1) + lower + 0.9;
  /* The first thing to see is the empty train that comes in. */
  const film = { seconds, at: seconds - 2 };

  const train = (
    <>
      <path
        d={`M${middle(0)} ${bed + 7}H${robot.x + 20}`}
        stroke={DARK}
        strokeWidth={5}
      />
      {SOURCES.map(({ type }, i) => (
        <At key={type} x={middle(i) - 40} y={bed}>
          <rect width={80} height={13} rx={6} fill={CORAL} />
          {[18, 62].map((x) => (
            <React.Fragment key={x}>
              <circle cx={x} cy={18} r={9} fill={DARK} />
              <circle cx={x} cy={18} r={3.5} fill={CORAL} />
            </React.Fragment>
          ))}
        </At>
      ))}
      <Reduct x={robot.x} ground={G} scale={robot.scale} look={1} />
    </>
  );
  const boxes = SOURCES.map(({ type }, i) => (
    <Block
      key={type}
      x={middle(i) - size / 2}
      y={bed - size}
      size={size}
      type={type}
      tag="match"
    />
  ));

  return (
    <Scene
      label="Reduct comes with four empty wagons and stops below a camera, telemetry, logs and any other file. Each source lowers one box onto a wagon, and Reduct drives off with all of them"
      width={width}
      {...o}
      className={`rk-open ${o.className ?? ""}`}
    >
      <rect
        x={-240}
        y={belt}
        width={width + 480}
        height={12}
        rx={6}
        fill={INK}
      />
      {Array.from({ length: 45 }, (_, i) => (
        <circle
          key={i}
          cx={-234 + 24 * i}
          cy={belt + 6}
          r={2.6}
          fill="var(--rk-on)"
        />
      ))}
      {SOURCES.map(({ type, name }, i) => (
        <At key={type} x={middle(i) - 49} y={card}>
          <path d="M22 -14V4M76 -14V4" stroke={INK} strokeWidth={5} />
          <rect
            width={98}
            height={94}
            rx={12}
            fill="#ffffff"
            stroke={INK}
            strokeWidth={2.5}
          />
          <text
            x={49}
            y={24}
            textAnchor="middle"
            fontSize={16}
            fontWeight={700}
            fontFamily="var(--ifm-font-family-base, Inter, sans-serif)"
            fill={DARK}
          >
            {name}
          </text>
        </At>
      ))}
      {/* the full train leaves */}
      <Film
        {...film}
        rest={{ x: 0, seen: 0 }}
        frames={[
          { t: 0, x: 0, ease: "ease-in-out" },
          { t: drive, x: away },
          { t: drive + 0.01, x: away, seen: 0 },
        ]}
      >
        {train}
        {boxes}
      </Film>
      {/* and the next one comes, with empty wagons */}
      <Film
        {...film}
        rest={{ x: 0 }}
        frames={[
          { t: 0, x: -away, ease: "ease-in-out" },
          { t: drive, x: 0 },
        ]}
      >
        {train}
      </Film>
      {SOURCES.map(({ type }, i) => {
        const x = middle(i) - size / 2;
        const down = at(i) + lower;
        return (
          <React.Fragment key={type}>
            <Film
              {...film}
              rest={{ x, y: shelf, size }}
              frames={[
                { t: 0, x, y: shelf, size, seen: 0 },
                { t: 0.8, x, y: shelf, size, seen: 0 },
                { t: 1.6, x, y: shelf, size },
                { t: at(i), x, y: shelf, size, ease: "ease-in-out" },
                { t: down, x, y: bed - size, size },
                { t: down + 0.01, x, y: bed - size, size, seen: 0 },
              ]}
            >
              <Block x={0} y={0} size={72} type={type} />
            </Film>
            <Film
              {...film}
              rest={{ x: 0 }}
              frames={[
                { t: 0, x: 0, seen: 0 },
                { t: down, x: 0, seen: 0 },
                { t: down + 0.01, x: 0 },
              ]}
            >
              {boxes[i]}
            </Film>
          </React.Fragment>
        );
      })}
      <At x={-240}>
        <Ground y={G} width={width + 480} />
      </At>
    </Scene>
  );
}

/** ReductBridge as a real bridge. On the left a machine, on the right the
    store, and Reduct brings every block over. */
export function BridgeScene(o: SceneOptions = {}): JSX.Element {
  const deck = 190;
  const rack = { x: 290, scale: 0.162 };
  const sources = ["ROS", "MQTT", "HTTP"];
  return (
    <Scene
      label="Reduct drives over a bridge again and again. It takes data from a machine with ROS, MQTT and HTTP and puts it on the ReductStore shelves"
      height={252}
      {...o}
      className={`rk-bridge ${o.className ?? ""}`}
    >
      <rect y={deck} width={106} height={70} rx={4} fill={TAG} />
      <rect x={284} y={deck} width={136} height={70} rx={4} fill={TAG} />
      <path
        d="M108 256A87 58 0 0 1 282 256"
        fill="none"
        stroke={CORAL}
        strokeWidth={7}
      />
      <path
        d="M130 196V218M163 196V203M227 196V203M260 196V218"
        stroke={CORAL}
        strokeWidth={4}
      />
      <rect x={98} y={deck} width={194} height={9} rx={4} fill={CORAL} />
      <rect x={6} y={deck - 134} width={78} height={134} rx={10} fill={INK} />
      {sources.map((name, i) => (
        <React.Fragment key={name}>
          <rect
            x={14}
            y={deck - 122 + 38 * i}
            width={62}
            height={29}
            rx={6}
            fill={ON}
          />
          <text
            x={45}
            y={deck - 102 + 38 * i}
            textAnchor="middle"
            fontFamily="inherit"
            fontSize={15}
            fontWeight={700}
            fill={INK}
          >
            {name}
          </text>
        </React.Fragment>
      ))}
      <Rack
        x={rack.x}
        ground={deck}
        scale={rack.scale}
        types={["telemetry", "camera", "logs"]}
        empty={["0-0", "0-1", "0-2", "2-2"]}
      />
      <Carry
        type="telemetry"
        take={[32, deck - 80, 22]}
        from={92}
        rack={rack.x}
        ground={deck}
        rackScale={rack.scale}
        look={1}
      />
    </Scene>
  );
}

/** The top row of a rack as FIFO. The names say how each block moves, the
    group moves the whole row. A fourth block waits outside on the right. */
function TopRow({
  x,
  scale,
  type,
  name,
  blocks,
}: {
  x: number;
  scale: number;
  type: DataType;
  name: string;
  /** Class, and true for a coral block. */
  blocks: [string, boolean][];
}) {
  const columns = [...SLOT.x, 2 * SLOT.x[2] - SLOT.x[1]];
  return (
    <g className={name}>
      {blocks.map(([motion, match], i) => (
        <g key={i} className={motion}>
          <Block
            x={x + columns[i] * scale}
            y={G - (SLOT.height - SLOT.y[0]) * scale}
            size={SLOT.size * scale}
            type={type}
            tag="label"
            look={match ? "match" : "stored"}
          />
        </g>
      ))}
    </g>
  );
}

export function StoreScene({
  type = "telemetry",
  ...o
}: SceneOptions & { type?: DataType } = {}): JSX.Element {
  const rack = { x: 88, scale: 0.31 };
  const types: Shelves = [
    type,
    type === "camera" ? "telemetry" : "camera",
    type === "logs" ? "telemetry" : "logs",
  ];
  return (
    <Scene
      label={`Reduct lifts a ${type} block onto the ${type} shelf of the rack`}
      {...o}
      className={`rk-put ${o.className ?? ""}`}
    >
      <Rack
        x={rack.x}
        ground={G}
        scale={rack.scale}
        types={types}
        empty={["0-0", "0-1", "0-2", "2-2"]}
      />
      <TopRow
        x={rack.x}
        scale={rack.scale}
        type={type}
        name="rk-row"
        blocks={[
          ["rk-old", false],
          ["", false],
          ["rk-landed", false],
        ]}
      />
      <g className="rk-in">
        <Reduct
          {...reach(rack.x, rack.scale, "0-2")}
          ground={G}
          mood="up"
          cargo={{ type, tag: "label" }}
        />
      </g>
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** Explains entries: one shelf per source, each one in time order. Reduct
    brings one block after the other. */
export function ShelvesScene({
  types = ["telemetry", "camera", "logs"],
  names = types,
  ...o
}: SceneOptions & {
  types?: Shelves;
  /** Shelf names, for example your topics. */
  names?: string[];
} = {}): JSX.Element {
  const rack = 110;
  const scale = 0.3;
  return (
    <Scene
      label="A rack with one shelf each for telemetry, camera and logs. Reduct lifts a new block into the free slot, the oldest block disappears, and the row moves on"
      width={488}
      {...o}
    >
      <Rack
        x={rack}
        ground={G}
        scale={scale}
        types={types}
        empty={["0-0", "0-1", "0-2", "2-2"]}
      />
      {names.map((name, r) => (
        <Caption
          key={name}
          x={rack - 12}
          y={G - SLOT.height * scale + (SLOT.y[r] + 98) * scale}
          size={18}
          anchor="end"
        >
          {name}
        </Caption>
      ))}
      <Carry
        type={types[0]}
        from={498}
        rack={rack}
        ground={G}
        rackScale={scale}
      />
      <Ground y={G} width={488} />
    </Scene>
  );
}

export function ReplicateScene({
  from = "Edge",
  to = "Cloud",
  type = "camera",
  ...o
}: SceneOptions & {
  from?: string;
  to?: string;
  /** What is copied. It sits on the top shelf. */
  type?: DataType;
} = {}): JSX.Element {
  const types: Shelves = [
    type,
    type === "camera" ? "telemetry" : "camera",
    type === "logs" ? "telemetry" : "logs",
  ];
  const scale = 0.2;
  const racks = [4, 259];
  return (
    <Scene
      label={`A new ${type} record with the right label arrives in the ${from} rack. Reduct sees it, takes a copy and puts it into the ${to} rack. The record without the label stays`}
      {...o}
      className={`rk-copy ${o.className ?? ""}`}
    >
      <Rack
        x={racks[0]}
        ground={G}
        scale={scale}
        types={types}
        empty={["0-0", "0-1", "0-2", "2-2"]}
      />
      <Rack
        x={racks[1]}
        ground={G}
        scale={scale}
        types={types}
        empty={EVERY_SLOT}
      />
      <TopRow
        x={racks[0]}
        scale={scale}
        type={type}
        name="rk-row"
        blocks={[
          ["rk-old", true],
          ["rk-old-2", false],
          ["rk-new", true],
          ["rk-new-2", false],
        ]}
      />
      <TopRow
        x={racks[1]}
        scale={scale}
        type={type}
        name="rk-row-2"
        blocks={[
          ["rk-old-3", true],
          ["", true],
          ["rk-landed", true],
        ]}
      />
      <g className="rk-go">
        <Reduct
          {...reach(racks[0], scale, "0-2")}
          ground={G}
          cargo={{ type, look: "match", tag: "label" }}
        />
      </g>
      <Caption x={racks[0] + 78.5} y={304}>
        {from}
      </Caption>
      <Caption x={racks[1] + 78.5} y={304}>
        {to}
      </Caption>
      <Ground y={G} width={420} ticks={false} />
    </Scene>
  );
}

/** ReductSelect. Each column of files is one minute, and SQL makes one row
    out of it. */
export function SelectScene({
  files = ["csv", "json", "pqt"],
  rows = [
    ["14:01", "0.21", "0.34"],
    ["14:02", "0.22", "0.35"],
    ["14:03", "0.41", "0.92"],
  ],
  ...o
}: SceneOptions & {
  /** One file format per shelf, max 4 letters each. */
  files?: string[];
  /** Three result rows: time, avg, max. The last one is coral. */
  rows?: string[][];
} = {}): JSX.Element {
  const scale = 0.2;
  const file = (r: number, c: number) => ({
    x: 2 + SLOT.x[c] * scale,
    y: G - (SLOT.height - SLOT.y[r]) * scale,
    size: SLOT.size * scale,
    text: files[r],
  });
  const cell = (x: number, y: number, text: string, coral = false) => (
    <text
      key={`${x}${y}`}
      x={x}
      y={y}
      textAnchor="end"
      fontFamily="Menlo, Consolas, monospace"
      fontSize={12.5}
      fontWeight={700}
      fill={coral ? CORAL : INK}
    >
      {text}
    </text>
  );
  const columns = [44, 86, 126];
  return (
    <Scene
      label="ReductSelect reads nine files, groups them by minute and returns one row with the average and the maximum per minute. Reduct brings the result"
      {...o}
      className={`rk-select ${o.className ?? ""}`}
    >
      <Rack x={2} ground={G} scale={scale} empty={EVERY_SLOT} />
      {SLOT.x.map((sx, c) => (
        <React.Fragment key={sx}>
          {files.map((_, r) => (
            <Block key={r} {...file(r, c)} />
          ))}
          <g className={`rk-file-${c}`}>
            {files.map((_, r) => (
              <Block key={r} {...file(r, c)} look="match" />
            ))}
          </g>
        </React.Fragment>
      ))}
      <Trail d="M166 176H180" />
      <rect x={184} y={96} width={150} height={134} rx={12} fill={INK} />
      <rect x={253} y={226} width={12} height={50} fill={INK} />
      <rect x={228} y={271} width={62} height={9} rx={4.5} fill={INK} />
      <text
        x={259}
        y={117}
        textAnchor="middle"
        fontFamily="inherit"
        fontSize={15}
        fontWeight={700}
        fill="var(--rk-on)"
      >
        ReductSelect
      </text>
      <rect
        x={192}
        y={126}
        width={134}
        height={96}
        rx={6}
        fill="var(--rk-surface)"
      />
      {["time", "avg", "max"].map((t, i) => cell(192 + columns[i], 145, t))}
      <path d="M200 152H318" stroke={INK} strokeWidth={1.5} />
      {rows.map((row, r) => (
        <g key={row[0]} className={`rk-row-${r}`}>
          {row.map((t, i) =>
            cell(192 + columns[i], 169 + r * 20, t, r === 2 && i === 2),
          )}
        </g>
      ))}
      <Reduct
        x={342}
        ground={G}
        scale={0.46}
        mood="happy"
        cargo={{ type: "chart", look: "result" }}
      />
      <Ground y={G} width={420} />
    </Scene>
  );
}

export function QueryScene({
  ask = ["camera", "= pallet"],
  type = "camera",
  ...o
}: SceneOptions & {
  /** Text in the bubble. One or two lines, max 11 letters each. */
  ask?: string[];
  /** The shelf that lights up. Ask about this kind of data. */
  type?: DataType;
} = {}): JSX.Element {
  const scale = 0.31;
  const x = 150;
  const size = SLOT.size * scale;
  const y = G - (SLOT.height - SLOT.y[1]) * scale;
  return (
    <Scene
      label={`Reduct asks for ${ask.join(" ")} and the matching ${type} blocks turn coral`}
      {...o}
    >
      <path
        d={`M92 216L${x + 17} ${y - 6}H${x + 226}V${y + size + 6}H${x + 17}Z`}
        fill="var(--rk-beam)"
      />
      <Rack
        x={x}
        ground={G}
        scale={scale}
        types={[
          type === "telemetry" ? "camera" : "telemetry",
          type,
          type === "logs" ? "camera" : "logs",
        ]}
        empty={[]}
      />
      {SLOT.x.map((sx, c) => (
        <g key={sx} className={`rk-hit-${c}`}>
          <Block
            x={x + sx * scale}
            y={y}
            size={size}
            type={type}
            tag="label"
            look={c === 1 ? "seen" : "match"}
          />
        </g>
      ))}
      <Bubble x={2} y={84} width={136} lines={ask} tail={60} />
      <Reduct x={10} ground={G} scale={0.62} look={1} mood="up" />
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** Stored raw, decoded when you read it. The block stays on the shelf, an
    extension reads it, and Reduct comes to take the result. Part of a query. */
export function DecodeScene({
  name = "ReductROS",
  view = "values",
  lines,
  result = "json",
  schema = false,
  ...o
}: SceneOptions & {
  /** The extension. */
  name?: string;
  view?: "values" | "image" | "table" | "video";
  /** What the reader shows, for the views "values" and "image". Max 10 letters each. */
  lines?: string[];
  /** The format of the answer. Max 5 letters. */
  result?: string;
  /** Shows the $schema attachment on the shelf of the raw blocks. */
  schema?: boolean;
} = {}): JSX.Element {
  const scale = 0.24;
  const x = 4;
  const size = SLOT.size * scale;
  const right = x + SLOT.x[2] * scale + size;
  const top = G - (SLOT.height - SLOT.y[1]) * scale;
  return (
    <Scene
      label={`A raw block stays on its shelf. ${name} reads it, and Reduct brings the result as ${result}`}
      {...o}
      className={`rk-decode ${o.className ?? ""}`}
    >
      <path
        className="rk-beam"
        d={`M${right} ${top}L208 ${G - 134}V${G - 54}L${right} ${top + size}Z`}
        fill="var(--rk-beam)"
      />
      <Rack
        x={x}
        ground={G}
        scale={scale}
        types={["telemetry", "raw", "logs"]}
        matches={["1-2"]}
      />
      {schema && (
        <At x={x + 22} y={G - (SLOT.height - 472) * scale - 10}>
          <rect
            width={74}
            height={21}
            rx={5}
            fill={CORAL}
            stroke={INK}
            strokeWidth={2.5}
          />
          <text
            x={37}
            y={15}
            textAnchor="middle"
            fontFamily="Menlo, Consolas, monospace"
            fontSize={13}
            fontWeight={700}
            fill={VISOR}
          >
            $schema
          </text>
        </At>
      )}
      <g className="rk-go">
        <Reduct
          x={326}
          ground={G}
          scale={0.56}
          mood="happy"
          cargo={{ text: result, look: "result" }}
        />
      </g>
      <Reader x={204} ground={G} name={name} view={view} lines={lines} />
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** Data fusion. Several sources, the same moment, one table. ReductSelect
    combines the records and runs SQL on them. */
export function FusionScene({
  sources = ["telemetry", "gauge", "logs"],
  result = "csv",
  ...o
}: SceneOptions & {
  /** Three sources with structured data. */
  sources?: Shelves;
  /** The format of the answer. Max 5 letters. */
  result?: string;
} = {}): JSX.Element {
  const scale = 0.24;
  const x = 4;
  const size = SLOT.size * scale;
  const left = x + SLOT.x[2] * scale;
  const y = (r: number) => G - (SLOT.height - SLOT.y[r]) * scale;
  return (
    <Scene
      label={`Records of the same moment from three shelves become one table in ReductSelect. Reduct brings the result as ${result}`}
      {...o}
      className={`rk-decode ${o.className ?? ""}`}
    >
      <g className="rk-beam">
        {[0, 1, 2].map((r) => (
          <path
            key={r}
            d={`M${left + size} ${y(r)}L208 ${G - 134 + r * 27}V${G - 108 + r * 27}L${left + size} ${y(r) + size}Z`}
            fill="var(--rk-beam)"
          />
        ))}
      </g>
      <Rack
        x={x}
        ground={G}
        scale={scale}
        types={sources}
        empty={["0-2", "1-2", "2-2"]}
      />
      {sources.map((type, r) => (
        <Block
          key={type}
          x={left}
          y={y(r)}
          size={size}
          type={type}
          tag="label"
          look="match"
        />
      ))}
      <Reader
        x={204}
        ground={G}
        name="ReductSelect"
        view="fused"
        sources={sources}
      />
      <Reduct
        x={326}
        ground={G}
        scale={0.56}
        mood="happy"
        cargo={{ text: result, look: "result" }}
      />
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** Reduct keeps the disk below its limit. It lifts its lid to the shelf, takes
    the oldest block and drives away with it.
    volume: the oldest block goes when the quota is full.
    age: the oldest block goes when it is older than the limit. */
export function RetainScene({
  type = "camera",
  by = "volume",
  ...o
}: SceneOptions & {
  type?: DataType;
  by?: "volume" | "age";
} = {}): JSX.Element {
  const scale = 2 / 3;
  const size = 72 * scale;
  const slot = (i: number) => 140 + 54 * i;
  const top = 92; // where the blocks stand
  const age = by === "age";
  const full = (i: number) => (
    <Block x={slot(i)} y={top - size} size={size} type={type} tag="label" />
  );
  const marks: [number, string][] = age
    ? [
        [0, "30d"],
        [4, "now"],
      ]
    : [
        [0, "oldest"],
        [4, "newest"],
      ];
  return (
    <Scene
      label={
        age
          ? "Reduct takes the block that is older than 30 days from the shelf and drives away with it, and a new one comes in"
          : "The quota is full. Reduct takes the oldest block from the shelf and drives away with it, and a new one comes in"
      }
      {...o}
      className={`rk-keep ${o.className ?? ""}`}
    >
      <rect
        x={slot(0) + 3}
        y={top - size + 3}
        width={size - 6}
        height={size - 6}
        rx={4}
        fill="none"
        stroke={INK}
        strokeWidth={3}
        strokeDasharray="7 6"
        opacity={0.5}
      />
      <g className="rk-row">
        <g className="rk-oldest">{full(0)}</g>
        {full(1)}
        {full(2)}
        {full(3)}
        {full(4)}
        <g className="rk-newest">{full(5)}</g>
      </g>
      <rect x={128} y={94} width={284} height={12} rx={6} fill={INK} />
      {marks.map(([i, text]) => (
        <Caption key={text} x={slot(i) + size / 2} y={30} size={16}>
          {text}
        </Caption>
      ))}
      {!age && (
        <>
          <Caption x={336} y={168} size={18}>
            quota
          </Caption>
          <rect
            x={262}
            y={180}
            width={148}
            height={26}
            rx={8}
            fill="none"
            stroke={INK}
            strokeWidth={3}
          />
          <rect
            className="rk-used"
            x={268}
            y={186}
            width={136}
            height={14}
            rx={3}
            fill={CORAL}
          />
        </>
      )}
      <g className="rk-go">
        <Reduct
          x={slot(0) + size / 2 - 80 * scale}
          ground={G}
          scale={scale}
          lift={0.01}
          cargo={{ type, tag: "label" }}
        />
      </g>
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** The processing engine. Your code goes from record to record. */
export function ProcessScene({
  type = "telemetry",
  code = "py",
  ...o
}: SceneOptions & { type?: DataType; code?: string } = {}): JSX.Element {
  const slot = (i: number) => 38 + 73 * i;
  return (
    <Scene
      label="Reduct drives along a shelf with your code and processes one block after the other"
      {...o}
      className={`rk-process ${o.className ?? ""}`}
    >
      <rect x={24} y={94} width={372} height={12} rx={6} fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => (
        <React.Fragment key={i}>
          <Block x={slot(i)} y={42} size={52} type={type} />
          <g className={`rk-done rk-done-${i}`}>
            <Block
              x={slot(i)}
              y={42}
              size={52}
              type={type}
              look="match"
              tag="label"
            />
          </g>
        </React.Fragment>
      ))}
      <g className="rk-visit">
        <path
          d={`M${slot(4) + 6} 108H${slot(4) + 46}L${slot(4) + 40} 146H${slot(4) + 12}Z`}
          fill="var(--rk-beam)"
        />
        <Reduct
          x={slot(4) + 26 - 48}
          ground={G}
          scale={0.6}
          mood="up"
          cargo={{ text: code, look: "fresh" }}
        />
      </g>
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** ReductGateway. One address, and every request goes to the right node. */
export function GatewayScene(o: SceneOptions = {}): JSX.Element {
  const scale = 0.16;
  const racks = [10, 284];
  const hit = (x: number) => ({
    x: x + SLOT.x[1] * scale,
    y: G - (SLOT.height - SLOT.y[1]) * scale,
    size: SLOT.size * scale,
  });
  return (
    <Scene
      label="Reduct stands between two racks and sends each request to one of them"
      {...o}
      className={`rk-gate ${o.className ?? ""}`}
    >
      <Trail d="M210 40V138" />
      <Caption x={210} y={24}>
        one address
      </Caption>
      {racks.map((x, i) => (
        <React.Fragment key={x}>
          <Rack x={x} ground={G} scale={scale} empty={["2-2"]} />
          <g className={`rk-lit-${i}`}>
            <Block {...hit(x)} type="camera" look="match" tag="label" />
          </g>
        </React.Fragment>
      ))}
      <Reduct x={162} ground={G} scale={0.6} mood="up" />
      {[0, 1].map((i) => (
        <g key={i} className={`rk-ask rk-ask-${i}`}>
          <Block x={190} y={G - 87.6 - 40} size={40} text="?" look="fresh" />
        </g>
      ))}
      <Caption x={73} y={304}>
        node 1
      </Caption>
      <Caption x={347} y={304}>
        node 2
      </Caption>
      <Ground y={G} width={420} ticks={false} />
    </Scene>
  );
}

/** The agent tool, which is still an idea. The drone looks along time, column
    by column, and stops at the moment that fits the question. */
export function AgentScene({
  ask = ["when did", "it slip?"],
  ...o
}: SceneOptions & { ask?: string[] } = {}): JSX.Element {
  const scale = 0.3;
  const x = 176;
  const size = SLOT.size * scale;
  const top = G - SLOT.height * scale;
  const left = (c: number) => x + SLOT.x[c] * scale;
  const column = (c: number, look: "seen" | "match") =>
    SLOT.y.map((sy, r) => (
      <Block
        key={sy}
        x={left(c)}
        y={top + sy * scale}
        size={size}
        type={(["telemetry", "camera", "logs"] as const)[r]}
        tag="dot"
        look={look}
      />
    ));
  return (
    <Scene
      label="A small drone looks along three shelves and stops at the moment that fits the question"
      {...o}
      className={`rk-agent ${o.className ?? ""}`}
    >
      <g className="rk-hover">
        <path
          className="rk-view"
          d={`M80 188L${left(1) + size + 3} ${top + 2}V${G - 24}Z`}
          fill="var(--rk-beam)"
          opacity={0.7}
        />
      </g>
      <rect
        className="rk-focus"
        x={left(1) - 5}
        y={top + 2}
        width={size + 10}
        height={G - top - 26}
        rx={4}
        fill={CORAL}
        opacity={0.45}
      />
      <Rack x={x} ground={G} scale={scale} empty={[]} tag="dot" />
      {[0, 1, 2].map((c) => (
        <g key={c} className={`rk-seen rk-seen-${c}`}>
          {column(c, "seen")}
        </g>
      ))}
      <g className="rk-found">{column(1, "match")}</g>
      <g className="rk-hover">
        <Drone x={18} y={158} scale={0.72} />
      </g>
      <Bubble
        x={0}
        y={102 - ask.length * 22}
        width={166}
        lines={ask}
        tail={64}
      />
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** Nothing here: a 404, an empty list, a search without results. */
export function EmptyScene(o: SceneOptions = {}): JSX.Element {
  return (
    <Scene label="Reduct next to an empty rack" {...o}>
      <Rack x={20} ground={G} scale={0.31} empty={EVERY_SLOT} />
      <Reduct x={272} ground={G} scale={0.86} look={-1} />
      <Ground y={G} width={420} />
    </Scene>
  );
}

/** Reduct drives past on a ground line. A light way to add it to an existing
    page: a divider, the top of a footer, the bottom edge of a hero. */
export function DriveScene({
  width = 1200,
  height = 180,
  type = "camera",
  text,
  ...o
}: SceneOptions & {
  width?: number;
  height?: number;
  type?: DataType;
  /** A format such as "mcap" in place of a data type. */
  text?: string;
} = {}): JSX.Element {
  const ground = height - 24;
  const scale = (ground - 8) / 218;
  return (
    <Scene
      label="Reduct driving by with a block"
      width={width}
      height={height}
      {...o}
    >
      <g
        className="rk-pass"
        style={{ "--rk-width": `${width}px` } as CSSProperties}
      >
        <Reduct
          x={width / 2 - 80 * scale}
          ground={ground}
          scale={scale}
          look={1}
          cargo={text ? { text } : { type, tag: "label" }}
        />
      </g>
      <Ground y={ground} width={width} />
    </Scene>
  );
}

/** Reduct alone, for empty states, success messages and loaders. */
export function ReductAlone({
  mood = "calm",
  look = 0,
  cargo,
  ground = true,
  ...o
}: SceneOptions & {
  mood?: "calm" | "up" | "happy" | "sleep";
  look?: number;
  cargo?: DataType;
  ground?: boolean;
} = {}): JSX.Element {
  return (
    <Scene label="Reduct" width={200} height={cargo ? 252 : 180} {...o}>
      <Reduct
        x={20}
        ground={cargo ? 232 : 160}
        scale={1}
        mood={mood}
        look={look}
        cargo={cargo && { type: cargo, tag: "label" }}
      />
      {ground && <Ground y={cargo ? 232 : 160} width={200} />}
    </Scene>
  );
}

/** The ReductStore logo mark: the original shape, with the soft corners of the kit. One color. */
export function StoreMark({ size = 48 }: { size?: number }): JSX.Element {
  return (
    <svg
      viewBox="0 0 785 785"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      style={{ "--rk-ink": "currentColor" } as CSSProperties}
    >
      <Rack x={0} ground={SLOT.height} scale={1} plain />
    </svg>
  );
}

/** A mark with its name. The name is real text in the font of the page. */
export function Logo({
  of = "ReductStore",
  size = 32,
}: {
  of?: "ReductStore" | "Reduct";
  size?: number;
}): JSX.Element {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.25,
        fontFamily: "inherit",
        fontSize: size * 0.5,
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      {of === "Reduct" ? <ReductMark size={size} /> : <StoreMark size={size} />}
      {of}
    </span>
  );
}

/** The mark. Below 32 px it drops the wheels and gets bigger eyes. */
export function ReductMark({ size = 48 }: { size?: number }): JSX.Element {
  const small = size < 32;
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <At y={small ? 14 : 0}>
        <rect x={18} y={50} width={164} height={84} rx={8} fill={VISOR} />
        {(small ? [48, 122] : [60, 116]).map((x) => (
          <rect
            key={x}
            x={x}
            y={72}
            width={small ? 30 : 24}
            height={small ? 44 : 38}
            rx={11}
            fill="#FFFFFF"
          />
        ))}
        <rect x={6} y={18} width={188} height={38} rx={14} fill={CORAL} />
        <rect x={6} y={122} width={188} height={50} rx={14} fill={CORAL} />
        {!small && (
          <>
            {[52, 148].map((cx) => (
              <React.Fragment key={cx}>
                <circle cx={cx} cy={176} r={19} fill={VISOR} />
                <circle cx={cx} cy={176} r={8} fill={CORAL} />
              </React.Fragment>
            ))}
          </>
        )}
      </At>
    </svg>
  );
}
