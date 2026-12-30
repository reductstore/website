import React from "react";
import type { JSX } from "react";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";
import SpeedChart from "@site/src/components/shared/SpeedChart";
import SideBySide from "@site/src/components/compare/SideBySide";
import Link from "@docusaurus/Link";

/** What comes with ReductStore. Every point is in the docs that it links to. */
const included = [
  {
    title: "Nothing to keep in sync",
    text: "Time and labels are stored with the data, and deleted with it.",
    to: "/docs/how-does-it-work",
  },
  {
    title: "Send only what matters",
    text: "Replication copies records by label. Records stay on the device when offline and are sent when back online.",
    to: "/docs/guides/data-replication",
  },
  {
    title: "Decode in the store",
    text: "Get one field of a message, a raw image as JPEG or a clip as MP4. In Reduct Pro.",
    to: "/docs/extensions",
  },
];

/** The best result of each test, from the tables in the posts. */
const posts = [
  {
    title: "MinIO",
    text: "Up to 83x faster reads and 16x faster writes.",
    to: "/blog/comparisons/computer-vision/iot/performance-comparison-reductstore-vs-minio",
  },
  {
    title: "TimescaleDB",
    text: "Up to 16x faster writes and 7x faster reads.",
    to: "/blog/comparisons/iot/reductstore-vs-timescaledb",
  },
  {
    title: "MongoDB",
    text: "Up to 10x faster writes and over 20x faster reads.",
    to: "/blog/comparisons/iot/reductstore-vs-mongodb",
  },
  {
    title: "MinIO and InfluxDB",
    text: "One system instead of two.",
    to: "/blog/comparison/iot/reductstore-benchmark",
  },
];

export default function ComparePage(): JSX.Element {
  return (
    <ProductPage
      title="ReductStore compared"
      description="ReductStore next to files, object storage and time series databases. With benchmarks against MinIO, TimescaleDB and MongoDB that you can run."
      name="Comparisons"
      headline="One store does the job of three"
      intro="Files, object storage and a time series database each solve one part. ReductStore solves all of it, for everything your machines record."
      primary={{ label: "Get started", to: "/docs/getting-started" }}
      secondary={{ label: "See the benchmark", to: "/compare#speed" }}
      below={<SideBySide />}
    >
      <Section id="speed" title="Fast at every size">
        <SpeedChart others={["TimescaleDB", "MinIO", "MongoDB"]} />
        <p style={{ marginTop: "2rem" }}>
          Records per second with random data on an NVMe drive. Your hardware
          and the version of each system change the result. Run it yourself:{" "}
          <Link to="https://github.com/reductstore/reduct-vs-timescaledb">
            TimescaleDB
          </Link>
          ,{" "}
          <Link to="https://github.com/reductstore/reduct-vs-minio">MinIO</Link>
          ,{" "}
          <Link to="https://github.com/reductstore/reduct-vs-mongodb">
            MongoDB
          </Link>
          .
        </p>
      </Section>
      <Section title="Each one in detail">
        <Cards items={posts} />
      </Section>
      <Section title="Already built in">
        <Cards items={included} />
      </Section>
    </ProductPage>
  );
}
