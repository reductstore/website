import React, {
  type CSSProperties,
  type JSX,
  type ReactNode,
  useId,
} from "react";
import "./reduct.css";

/* The parts every Reduct drawing is built from. Compose these, never redraw them.
   Everything stands on y = 0 of its own group and grows upward (negative y). */

export const CORAL = "#DB817B";
export const DARK = "#2B0548";
export const VISOR = "#12011F";
const INK = "var(--rk-ink)";
export const ON = "var(--rk-on)";
const SURFACE = "var(--rk-surface)";
export const TAG = "var(--rk-tag)";
const MONO = "Menlo, Consolas, monospace";

/** raw: bytes nobody has decoded yet. */
export type DataType =
  | "telemetry"
  | "camera"
  | "lidar"
  | "logs"
  | "gauge"
  | "raw"
  | "chart";

export function At({
  x = 0,
  y = 0,
  scale = 1,
  children,
}: {
  x?: number;
  y?: number;
  scale?: number;
  children: ReactNode;
}): JSX.Element {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>{children}</g>;
}

export function Glyph({ type, color }: { type: DataType; color: string }) {
  if (type === "telemetry")
    return (
      <path
        d="M12 37H23L31 20L43 54L51 37H60"
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  if (type === "camera")
    return (
      <>
        <path d="M12 54L29 31L40 44L47 37L60 54Z" fill={color} />
        <circle cx={49} cy={23} r={6} fill={color} />
      </>
    );
  if (type === "lidar")
    return (
      <>
        {[
          [14, 50],
          [18, 39],
          [25, 30],
          [36, 25],
          [47, 30],
          [54, 39],
          [58, 50],
          [28, 46],
          [44, 46],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r={4.4} fill={color} />
        ))}
      </>
    );
  if (type === "gauge")
    return (
      <>
        <path
          d="M14 50A22 22 0 0 1 58 50"
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d="M36 50L46 34"
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <circle cx={36} cy={50} r={5} fill={color} />
      </>
    );
  if (type === "chart")
    return (
      <>
        <path
          d="M18 54V40M36 54V34"
          stroke={color}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M54 54V24"
          stroke={CORAL}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </>
    );
  if (type === "raw")
    return (
      <>
        {[0, 1, 2, 3].flatMap((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}${col}`}
              x={14 + col * 12}
              y={18 + row * 11}
              width={[9, 6, 6, 10].includes(row * 4 + col) ? 3 : 8}
              height={6}
              rx={1.5}
              fill={color}
              opacity={(row * 5 + col * 3) % 4 === 0 ? 0.45 : 1}
            />
          )),
        )}
      </>
    );
  return (
    <path
      d="M15 24H55M15 37H43M15 50H50"
      stroke={color}
      strokeWidth={5}
      strokeLinecap="round"
    />
  );
}

export type BlockLook = "stored" | "match" | "seen" | "fresh" | "result";

/** One block of data. x, y is its top left corner. */
export function Block({
  x,
  y,
  size,
  type,
  text,
  tag,
  look = "stored",
}: {
  x: number;
  y: number;
  size: number;
  /** What is inside. Leave out for a plain block. */
  type?: DataType;
  /** A file format such as "ros" or "json", in place of a type. Max 5 letters. */
  text?: string;
  /** Label tag: "label" is any label, "match" is the one asked for. */
  tag?: "label" | "match" | "dot";
  /** stored: in ink. match: coral. seen: looked at, not a match. fresh: just arrived.
      result: an answer from a query, a white sheet. It never goes on a shelf. */
  look?: BlockLook;
}): JSX.Element {
  const fill = {
    stored: INK,
    match: CORAL,
    seen: ON,
    fresh: "var(--rk-fresh)",
    result: "var(--rk-fresh)",
  }[look];
  const mark = {
    stored: ON,
    match: DARK,
    seen: INK,
    fresh: DARK,
    result: DARK,
  }[look];
  const line = look === "fresh" ? "var(--rk-fresh-line)" : INK;
  const outlined =
    look === "seen" ||
    look === "fresh" ||
    (look === "match" && tag === "label");
  return (
    <At x={x} y={y} scale={size / 72}>
      {look === "result" ? (
        <path
          d="M5 0H52L72 20V67A5 5 0 0 1 67 72H5A5 5 0 0 1 0 67V5A5 5 0 0 1 5 0Z"
          fill={fill}
          stroke="var(--rk-fresh-line)"
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ) : outlined ? (
        <rect
          x={2}
          y={2}
          width={68}
          height={68}
          rx={4}
          fill={fill}
          stroke={line}
          strokeWidth={4}
        />
      ) : (
        <rect width={72} height={72} rx={5} fill={fill} />
      )}
      {type && <Glyph type={type} color={mark} />}
      {text && (
        <text
          x={36}
          y={43}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={21}
          fontWeight={700}
          fill={mark}
        >
          {text}
        </text>
      )}
      {tag === "dot" ? (
        <circle cx={59} cy={11} r={6} fill={look === "match" ? DARK : CORAL} />
      ) : (
        tag && (
          <rect
            x={51}
            y={5}
            width={16}
            height={9}
            rx={3}
            fill={look === "match" ? "#FFFFFF" : tag === "match" ? CORAL : TAG}
          />
        )
      )}
    </At>
  );
}

/** Measured from the ReductStore logo, a 785 x 785 box. Do not change. */
export const SLOT = {
  x: [107, 316, 524],
  y: [24, 272, 518],
  size: 155,
  height: 778,
};
export type Shelves = [DataType, DataType, DataType];
const SHELVES: Shelves = ["telemetry", "camera", "logs"];
export type Slot = `${0 | 1 | 2}-${0 | 1 | 2}`;

/** The store. Same geometry as the ReductStore logo. One data type per shelf. */
export function Rack({
  x,
  ground,
  scale,
  types = SHELVES,
  empty = ["0-2", "2-2"],
  matches = [],
  found = [],
  tag = "label",
  plain = false,
}: {
  x: number;
  ground: number;
  scale: number;
  /** One data type per shelf, top to bottom. */
  types?: Shelves;
  /** Empty slots as "row-column". The default is the logo. */
  empty?: Slot[];
  /** Slots whose label tag is coral. */
  matches?: Slot[];
  /** Slots drawn as coral blocks. */
  found?: Slot[];
  tag?: "label" | "dot";
  /** Plain squares, as in the logo itself. */
  plain?: boolean;
}): JSX.Element {
  return (
    <At x={x} y={ground - SLOT.height * scale} scale={scale}>
      {[7, 727].map((px) => (
        <rect
          key={px}
          x={px}
          y={7}
          width={51}
          height={771}
          rx={25.5}
          fill={INK}
        />
      ))}
      {[199, 446, 693].map((y) => (
        <rect key={y} x={50} y={y} width={685} height={52} fill={INK} />
      ))}
      {SLOT.y.flatMap((y, r) =>
        SLOT.x.map((sx, c) => {
          const id = `${r}-${c}` as Slot;
          if (empty.includes(id)) return null;
          return (
            <Block
              key={id}
              x={sx}
              y={y}
              size={SLOT.size}
              type={plain ? undefined : types[r]}
              tag={plain ? undefined : matches.includes(id) ? "match" : tag}
              look={found.includes(id) ? "match" : "stored"}
            />
          );
        }),
      )}
    </At>
  );
}

export type Mood = "calm" | "up" | "happy" | "sleep";

/** Reduct, the robot. 160 units wide, 146 high to the top of the lid. */
export function Reduct({
  x,
  ground,
  scale,
  look = 0,
  mood = "calm",
  lift = 0,
  cargo,
  stack = [],
  raise,
}: {
  x: number;
  ground: number;
  scale: number;
  /** -1 looks left, 1 looks right. Look where the data goes next. */
  look?: number;
  mood?: Mood;
  /** How far the lid is raised, in robot units. Max 160. */
  lift?: number;
  /** What it carries: the props of a Block, without position. */
  cargo?: {
    type?: DataType;
    text?: string;
    tag?: "label" | "match";
    look?: BlockLook;
  };
  /** Several blocks on top of each other, the first one at the bottom. */
  stack?: DataType[];
  /** Moves the lid. It gets the parts, and 0.5 for the mast that moves half
      as far, or 1. */
  raise?: (part: ReactNode, share: number) => ReactNode;
}): JSX.Element {
  const ex = 51 + look * 16;
  const part = (name: "rk-mast" | "rk-lift", children: ReactNode) =>
    raise ? (
      raise(children, name === "rk-mast" ? 0.5 : 1)
    ) : (
      <g className={name}>{children}</g>
    );
  return (
    <At x={x} y={ground} scale={scale}>
      <g style={{ "--rk-lift": `${-lift}px` } as CSSProperties}>
        {(lift > 0 || raise) && (
          <>
            {part(
              "rk-mast",
              <>
                <rect
                  x={58}
                  y={-118}
                  width={44}
                  height={92}
                  rx={4}
                  fill="#A95E59"
                />
              </>,
            )}
            {part(
              "rk-lift",
              <>
                <rect
                  x={68}
                  y={-118}
                  width={24}
                  height={92}
                  rx={4}
                  fill="#C4716B"
                />
              </>,
            )}
          </>
        )}
        <rect x={10} y={-126} width={140} height={60} rx={8} fill={VISOR} />
        <g className="rk-eyes">
          {[ex, ex + 42].map((e) =>
            mood === "happy" || mood === "sleep" ? (
              <path
                key={e}
                d={
                  mood === "happy"
                    ? `M${e} -95Q${e + 8} -110 ${e + 16} -95`
                    : `M${e} -98H${e + 16}`
                }
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={7}
                strokeLinecap="round"
              />
            ) : (
              <rect
                key={e}
                x={e}
                y={mood === "up" ? -118 : -112}
                width={16}
                height={23}
                rx={7}
                fill="#FFFFFF"
              />
            ),
          )}
        </g>
        {part(
          "rk-lift",
          <>
            <rect y={-146} width={160} height={28} rx={10} fill={CORAL} />
            {cargo && (
              <g className="rk-cargo">
                {cargo.look === "result" ? (
                  <Block x={32} y={-256} size={96} {...cargo} />
                ) : (
                  <Block x={44} y={-218} size={72} {...cargo} />
                )}
              </g>
            )}
            {stack.map((type, i) => (
              <g key={type} className={`rk-load-${i}`}>
                <Block
                  x={44}
                  y={-218 - 72 * i}
                  size={72}
                  type={type}
                  tag="label"
                />
              </g>
            ))}
          </>,
        )}
        <rect y={-84} width={160} height={64} rx={14} fill={CORAL} />
        <rect x={118} y={-46} width={10} height={10} rx={3} fill={VISOR} />
        <rect x={134} y={-46} width={10} height={10} rx={3} fill={VISOR} />
        {[36, 124].map((cx) => (
          <React.Fragment key={cx}>
            <circle cx={cx} cy={-17} r={17} fill={VISOR} />
            <circle cx={cx} cy={-17} r={7} fill={CORAL} />
          </React.Fragment>
        ))}
      </g>
    </At>
  );
}

/** Where Reduct stands, and how high the lid goes, to reach a slot of a rack. */
export function reach(rackX: number, rackScale: number, slot: Slot) {
  const [r, c] = slot.split("-").map(Number);
  const scale = (SLOT.size * rackScale) / 72;
  const bottom = (SLOT.height - SLOT.y[r] - SLOT.size) * rackScale;
  return {
    scale,
    x: rackX + (SLOT.x[c] + SLOT.size / 2) * rackScale - 80 * scale,
    lift: bottom / scale - 146,
  };
}

/** The agent tool. A different robot: it flies, has one eye and never carries blocks. */
export function Drone({
  x,
  y,
  scale,
}: {
  x: number;
  y: number;
  scale: number;
}): JSX.Element {
  return (
    <At x={x} y={y} scale={scale}>
      <path d="M22 8V-16M118 8V-16" stroke={INK} strokeWidth={8} />
      <rect x={-14} y={-24} width={72} height={9} rx={4.5} fill={INK} />
      <rect x={82} y={-24} width={72} height={9} rx={4.5} fill={INK} />
      <rect x={10} y={20} width={120} height={46} rx={8} fill={VISOR} />
      <rect width={140} height={26} rx={10} fill={CORAL} />
      <rect y={58} width={140} height={28} rx={12} fill={CORAL} />
      <g className="rk-eye">
        <circle cx={82} cy={42} r={14} fill="#FFFFFF" />
        <g className="rk-pupil">
          <circle cx={87} cy={42} r={6} fill={VISOR} />
        </g>
      </g>
    </At>
  );
}

/** A robot arm with a shoulder, an elbow and a gripper. It holds a fresh block
    over the place where Reduct stops, 96 units to the right of x. */
export function RobotArm({
  x,
  ground,
  scale,
  type = "camera",
  holds = true,
  size = 54.6,
}: {
  x: number;
  ground: number;
  scale: number;
  type?: DataType;
  /** false draws the gripper without a block. */
  holds?: boolean;
  /** The size of the block, in units of the arm. */
  size?: number;
}): JSX.Element {
  const link = {
    fill: "none",
    stroke: INK,
    strokeWidth: 26,
    strokeLinecap: "round" as const,
  };
  return (
    <At x={x} y={ground} scale={scale}>
      <rect x={-52} y={-22} width={84} height={22} rx={5} fill={INK} />
      <rect x={-24} y={-50} width={48} height={28} rx={5} fill={INK} />
      <At y={-50}>
        <g className="rk-arm-1">
          <path d="M0 0L-14 -189.5" {...link} />
          <circle r={8} fill={SURFACE} />
          <At x={-14} y={-189.5}>
            <g className="rk-arm-2">
              <path d="M0 0L110 1.5" {...link} />
              <circle r={8} fill={SURFACE} />
              <At x={110} y={1.5}>
                <g className="rk-arm-3">
                  <rect
                    x={-size / 2 - 14}
                    y={-17}
                    width={size + 28}
                    height={34}
                    rx={8}
                    fill={INK}
                  />
                  {["l", "r"].map((side) => (
                    <g key={side} className={`rk-finger-${side}`}>
                      <rect
                        x={side === "l" ? -size / 2 - 11 : size / 2 + 1}
                        y={10}
                        width={10}
                        height={52}
                        rx={3}
                        fill={INK}
                      />
                    </g>
                  ))}
                  {holds && (
                    <g className="rk-held">
                      <Block
                        x={-size / 2}
                        y={22}
                        size={size}
                        type={type}
                        look="fresh"
                      />
                    </g>
                  )}
                </g>
              </At>
            </g>
          </At>
        </g>
      </At>
    </At>
  );
}

export function Machine({ x, ground }: { x: number; ground: number }) {
  return (
    <At x={x} y={ground}>
      <rect y={-150} width={78} height={150} rx={8} fill={INK} />
      <rect x={12} y={-138} width={54} height={40} rx={5} fill={SURFACE} />
      <At x={12} y={-145} scale={0.75}>
        <Glyph type="telemetry" color={INK} />
      </At>
      <rect x={12} y={-84} width={54} height={6} rx={3} fill={SURFACE} />
      <rect x={12} y={-70} width={54} height={6} rx={3} fill={SURFACE} />
    </At>
  );
}

/** An extension. It reads raw data on the shelf and shows what is in it.
    The block itself stays where it is. */
export function Reader({
  x,
  ground,
  name,
  view = "values",
  lines = ["speed 12.4", "gear  3", "brake off"],
  sources = ["telemetry", "gauge", "logs"],
}: {
  x: number;
  ground: number;
  name: string;
  /** values: decoded fields. image: a picture and one line. table: rows and columns. video: a playable clip.
      fused: one table with a column per source. */
  view?: "values" | "image" | "table" | "video" | "fused";
  /** Text for "values". Up to three lines, max 10 letters each. */
  lines?: string[];
  /** The columns, for view "fused". */
  sources?: Shelves;
}): JSX.Element {
  return (
    <At x={x} y={ground}>
      <rect x={50} y={-50} width={12} height={46} fill={INK} />
      <rect x={28} y={-9} width={56} height={9} rx={4.5} fill={INK} />
      <rect y={-164} width={112} height={118} rx={12} fill={INK} />
      <text
        x={56}
        y={-144}
        textAnchor="middle"
        fontFamily="inherit"
        fontSize={15}
        fontWeight={700}
        fill={ON}
      >
        {name}
      </text>
      <rect x={8} y={-134} width={96} height={80} rx={6} fill={SURFACE} />
      <g className="rk-shown">
        {view === "values" &&
          lines.map((t, i) => (
            <text
              key={t}
              x={16}
              y={-110 + i * 21}
              fontFamily={MONO}
              fontSize={13}
              fontWeight={700}
              fill={INK}
              style={{ whiteSpace: "pre" }}
            >
              {t}
            </text>
          ))}
        {view === "image" && (
          <>
            <rect x={16} y={-127} width={80} height={46} rx={4} fill={INK} />
            <circle cx={78} cy={-114} r={5} fill={CORAL} />
            <path d="M20 -85L42 -112L56 -96L64 -104L82 -85Z" fill={CORAL} />
            <text
              x={56}
              y={-64}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={13}
              fontWeight={700}
              fill={INK}
            >
              {lines[0]}
            </text>
          </>
        )}
        {view === "table" &&
          [0, 1, 2, 3].flatMap((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}${col}`}
                x={16 + col * 28}
                y={-125 + row * 16.5}
                width={24}
                height={row === 0 ? 8 : 12}
                rx={2}
                fill={col === 1 ? CORAL : INK}
                opacity={col === 1 || row === 0 ? 1 : 0.3}
              />
            )),
          )}
        {view === "fused" &&
          sources.map((type, col) => (
            <React.Fragment key={type}>
              <At x={14 + col * 29} y={-132} scale={0.36}>
                <Glyph type={type} color={INK} />
              </At>
              {[0, 1, 2].map((row) => (
                <rect
                  key={row}
                  x={14 + col * 29}
                  y={-104 + row * 15}
                  width={26}
                  height={12}
                  rx={2}
                  fill={row === 1 ? CORAL : INK}
                  opacity={row === 1 ? 1 : 0.3}
                />
              ))}
            </React.Fragment>
          ))}
        {view === "video" && (
          <>
            <path d="M44 -113L72 -97L44 -81Z" fill={CORAL} />
            <rect
              x={16}
              y={-68}
              width={80}
              height={5}
              rx={2.5}
              fill={INK}
              opacity={0.3}
            />
            <rect x={16} y={-68} width={34} height={5} rx={2.5} fill={CORAL} />
          </>
        )}
      </g>
    </At>
  );
}

/** The ground is a time axis, so it has ticks. */
export function Ground({
  y,
  width,
  ticks = true,
}: {
  y: number;
  width: number;
  ticks?: boolean;
}): JSX.Element {
  let d = "";
  for (let x = 20, i = 0; x < width; x += 20, i++)
    d += `M${x} ${y}v${i % 5 === 0 ? 14 : 8}`;
  return (
    <>
      <path d={`M0 ${y}H${width}`} stroke={INK} strokeWidth={3} />
      {ticks && <path d={d} stroke={INK} strokeWidth={2} />}
    </>
  );
}

export function Bubble({
  x,
  y,
  width,
  lines,
  tail,
}: {
  x: number;
  y: number;
  width: number;
  lines: string[];
  tail: number;
}): JSX.Element {
  const h = 18 + lines.length * 22;
  return (
    <>
      <rect x={x} y={y} width={width} height={h} rx={8} fill={INK} />
      <path
        d={`M${tail - 10} ${y + h - 1}H${tail + 12}L${tail - 2} ${y + h + 13}Z`}
        fill={INK}
      />
      {lines.map((t, i) => (
        <text
          key={t}
          x={x + width / 2}
          y={y + 25 + i * 22}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={17}
          fontWeight={700}
          fill={ON}
        >
          {t}
        </text>
      ))}
    </>
  );
}

export function Caption({
  x,
  y,
  size = 17,
  anchor = "middle",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  anchor?: "start" | "middle" | "end";
  children: ReactNode;
}): JSX.Element {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily="inherit"
      fontSize={size}
      fontWeight={500}
      fill={INK}
    >
      {children}
    </text>
  );
}

/** Dotted coral line: data on the move. */
export function Trail({ d }: { d: string }): JSX.Element {
  return (
    <path
      d={d}
      fill="none"
      stroke={CORAL}
      strokeWidth={5}
      strokeLinecap="round"
      strokeDasharray="1 12"
    />
  );
}

/** Options every ready made scene accepts. */
export type SceneOptions = {
  /** Replaces the text for screen readers. */
  label?: string;
  /** false shows the finished picture without motion. */
  animated?: boolean;
  className?: string;
};

export function Scene({
  label,
  width = 420,
  height = 310,
  animated = true,
  className = "",
  children,
}: SceneOptions & {
  label: string;
  width?: number;
  height?: number;
  children: ReactNode;
}): JSX.Element {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={`rk-scene ${animated ? "" : "rk-still"} ${className}`}
    >
      {children}
    </svg>
  );
}

/** A place for a block: left, top and size. */
export type Place = [number, number, number];

/** Where a slot of a rack is. */
export function place(
  rackX: number,
  ground: number,
  scale: number,
  slot: Slot,
): Place {
  const [r, c] = slot.split("-").map(Number);
  return [
    rackX + SLOT.x[c] * scale,
    ground - (SLOT.height - SLOT.y[r]) * scale,
    SLOT.size * scale,
  ];
}

/** Every slot of a rack. */
export const ALL_SLOTS: Slot[] = [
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

/** One moment of a film. Position, size and turn hold until they change. */
export interface Frame {
  /** Seconds from the start. */
  t: number;
  x: number;
  y?: number;
  size?: number;
  turn?: number;
  /** 0 is invisible. */
  seen?: number;
  /** How it moves from here to the next frame. */
  ease?: "linear" | "ease-in" | "ease-out" | "ease-in-out";
}

/** Moves its children along the frames, again and again. Without motion they
    stand at "rest". */
export function Film({
  seconds,
  frames,
  rest = frames[0],
  at = 0,
  children,
}: {
  seconds: number;
  /** The film starts this many seconds later. */
  at?: number;
  frames: Frame[];
  rest?: Omit<Frame, "t">;
  children: ReactNode;
}): JSX.Element {
  const name = `rk${useId().replace(/\W/g, "")}`;
  const css = ({ x, y = 0, size = 72, turn = 0, seen = 1 }: Omit<Frame, "t">) =>
    `transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(size / 72).toFixed(3)}) rotate(${turn}deg);opacity:${seen}`;
  const steps = frames
    .map(
      (f) =>
        `${((f.t / seconds) * 100).toFixed(2)}%{${css(f)};animation-timing-function:${f.ease ?? "linear"}}`,
    )
    .join("");
  const last = frames[frames.length - 1];
  return (
    <>
      <style>
        {`@keyframes ${name}{${steps}${last.t < seconds ? `100%{${css(last)}}` : ""}}` +
          `.${name}{${css(rest)}}` +
          `@media (prefers-reduced-motion:no-preference){.${name}{animation:${name} ${seconds.toFixed(2)}s linear ${((at % seconds) - seconds).toFixed(2)}s infinite}}` +
          `.rk-still .${name}{animation:none}`}
      </style>
      <g className={name}>{children}</g>
    </>
  );
}

/** A block with an outline, 72 x 72. It can be seen on every background. */
export function Parcel({
  type,
  match = false,
  tag = false,
}: {
  type: DataType;
  /** coral: it has the label that is asked for. */
  match?: boolean;
  /** Shows a small label on the block. */
  tag?: boolean;
}): JSX.Element {
  return (
    <>
      <rect
        x={-2}
        y={-2}
        width={76}
        height={76}
        rx={7}
        fill={match ? CORAL : "#D9CCE8"}
        stroke={DARK}
        strokeWidth={4}
      />
      <Glyph type={type} color={DARK} />
      {tag && (
        <rect
          x={48}
          y={-4}
          width={28}
          height={18}
          rx={5}
          fill={CORAL}
          stroke={DARK}
          strokeWidth={4}
        />
      )}
    </>
  );
}

const spot = ([x, y, size]: Place) => ({ x, y, size });

/** One row of a shelf that works as FIFO. A new block is on the right at the
    time "at". The oldest one disappears, and the row moves on. */
export function FifoRow({
  seconds,
  at,
  slots: [left, middle, right],
  lands = false,
  children,
}: {
  seconds: number;
  at: number;
  slots: Place[];
  /** The new block comes from somewhere else, so do not fade it in. */
  lands?: boolean;
  children: ReactNode;
}): JSX.Element {
  const move = 0.9;
  const slide = (a: Place, b: Place): Frame[] => [
    { t: 0, ...spot(a) },
    { t: move, ...spot(a), ease: "ease-in-out" },
    { t: move + 0.9, ...spot(b) },
  ];
  return (
    <>
      <Film
        seconds={seconds}
        at={at}
        frames={[
          { t: 0, ...spot(left) },
          { t: move - 0.4, ...spot(left) },
          { t: move, ...spot(left), seen: 0 },
        ]}
      >
        {children}
      </Film>
      <Film seconds={seconds} at={at} frames={slide(middle, left)}>
        {children}
      </Film>
      <Film
        seconds={seconds}
        at={at}
        rest={{ ...spot(right), seen: 0 }}
        frames={
          lands
            ? slide(right, middle)
            : [
                { t: 0, ...spot(right), seen: 0 },
                { t: 0.4, ...spot(right) },
                ...slide(right, middle).slice(1),
              ]
        }
      >
        {children}
      </Film>
    </>
  );
}

export interface Run {
  type: DataType;
  /** coral: it has the label that is asked for. */
  match?: boolean;
  /** Shows a small label on the block. */
  tag?: boolean;
  /** Left side of Reduct at the start and at the end. Both are behind a card. */
  from: number;
  to: number;
  /** Seconds until the first one starts. */
  at?: number;
  /** A block on its own that goes down, at this place from the left. */
  down?: number;
}

/** A steady line of Reducts, all with the same speed. They drive behind the
    cards, so nothing jumps and nobody has to turn. Draw it before the cards. */
export function Convoy({
  runs,
  every,
  speed,
  ground = 0,
  scale,
}: {
  runs: Run[];
  /** Seconds from one Reduct of a run to the next. */
  every: number;
  /** Units per second. */
  speed: number;
  ground?: number;
  scale: number;
}): JSX.Element {
  return (
    <>
      {runs.flatMap(({ type, match, tag, from, to, at = 0, down }, i) => {
        const time = (to - from) / speed;
        const count = Math.ceil(time / every);
        const spots = (way: number) =>
          down === undefined ? { x: way } : { x: down, y: way };
        const block = <Parcel type={type} match={match} tag={tag} />;
        return Array.from({ length: count }, (_, k) => (
          <Film
            key={`${i}${k}`}
            seconds={count * every}
            at={at + k * every}
            frames={[
              { t: 0, ...spots(from) },
              { t: time, ...spots(to) },
              {
                t: Math.min(time + 0.01, count * every),
                ...spots(to),
                seen: 0,
              },
            ]}
            rest={{ ...spots(from), seen: 0 }}
          >
            {down === undefined ? (
              <>
                <Reduct x={0} ground={ground} scale={scale} look={1} />
                <At x={44 * scale} y={ground - 218 * scale} scale={scale}>
                  {block}
                </At>
              </>
            ) : (
              <At x={-36 * scale} scale={scale}>
                {block}
              </At>
            )}
          </Film>
        ));
      })}
    </>
  );
}

/** Reduct drives to a rack, lifts one block into the free slot on the right,
    lowers its lid and leaves. Then the shelf moves on. */
export function Carry({
  type,
  take,
  from,
  rack,
  ground,
  rackScale,
  row = 0,
  look = 0,
}: {
  type: DataType;
  /** Where the block comes from. Leave out when Reduct comes with it. */
  take?: Place;
  /** The left side of Reduct at the start. */
  from: number;
  /** The left side of the rack. */
  rack: number;
  ground: number;
  rackScale: number;
  row?: 0 | 1;
  look?: number;
}): JSX.Element {
  const seconds = 8;
  const { x: to, scale, lift } = reach(rack, rackScale, `${row}-2` as Slot);
  const slots = [0, 1, 2].map((c) =>
    place(rack, ground, rackScale, `${row}-${c}` as Slot),
  );
  const lid = (x: number): Place => [
    x + 44 * scale,
    ground - 218 * scale,
    72 * scale,
  ];
  const block = <Block x={0} y={0} size={72} type={type} tag="label" />;
  const raise = (children: ReactNode, share: number) => (
    <Film
      seconds={seconds}
      rest={{ x: 0 }}
      frames={[
        { t: 0, x: 0 },
        { t: 2.6, x: 0, ease: "ease-in-out" },
        { t: 3.5, x: 0, y: -lift * share },
        { t: 3.9, x: 0, y: -lift * share, ease: "ease-in-out" },
        { t: 4.7, x: 0 },
      ]}
    >
      {children}
    </Film>
  );
  return (
    <>
      <Film
        seconds={seconds}
        rest={{ x: from > to ? to + 190 * scale : from }}
        frames={[
          { t: 0, x: from },
          { t: 1, x: from, ease: "ease-in-out" },
          { t: 2.5, x: to },
          { t: 4.8, x: to, ease: "ease-in-out" },
          { t: 6.3, x: from },
        ]}
      >
        <Reduct x={0} ground={ground} scale={scale} look={look} raise={raise} />
      </Film>
      <FifoRow seconds={seconds} at={5.4} slots={slots} lands>
        {block}
      </FifoRow>
      <Film
        seconds={seconds}
        rest={{ ...spot(lid(from)), seen: 0 }}
        frames={[
          { t: 0, ...spot(take ?? lid(from)), seen: take ? 0 : 1 },
          { t: 0.2, ...spot(take ?? lid(from)), ease: "ease-in-out" },
          { t: 0.9, ...spot(lid(from)) },
          { t: 1, ...spot(lid(from)), ease: "ease-in-out" },
          { t: 2.5, ...spot(lid(to)) },
          { t: 2.6, ...spot(lid(to)), ease: "ease-in-out" },
          { t: 3.5, ...spot(slots[2]) },
          { t: 5.4, ...spot(slots[2]) },
          { t: 5.41, ...spot(slots[2]), seen: 0 },
        ]}
      >
        {/* a thin edge, so it stands out in front of the other blocks */}
        <rect x={-3} y={-3} width={78} height={78} rx={8} fill={ON} />
        {block}
      </Film>
    </>
  );
}
