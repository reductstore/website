import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import PlacesDiagram from "@site/src/components/pro/PlacesDiagram";
import { DecodeScene, SelectScene } from "@site/src/components/reduct";
import OnScreen from "@site/src/components/shared/OnScreen";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";
import { ACCOUNT_URL } from "@site/src/lib/links";

const adds = [
  {
    title: "Cloud storage",
    text: "S3, Azure or S3 compatible storage such as MinIO.",
    to: "/docs/integrations/cloud-storage",
  },
  {
    title: "High availability",
    text: "A standby node takes over if the active one stops.",
    to: "/docs/guides/disaster-recovery",
  },
  {
    title: "Extensions",
    text: "SQL, ROS and video, right in your query.",
    to: "/docs/extensions",
  },
];

const extensions = [
  {
    title: "ReductSelect",
    text: "Run SQL on CSV, JSON and Parquet.",
    to: "/docs/extensions/official/select-ext",
  },
  {
    title: "ReductROS",
    text: "Get ROS messages as JSON or MCAP.",
    to: "/docs/extensions/official/ros-ext",
  },
  {
    title: "ReductVideo",
    text: "Get H.264 video as MP4.",
    to: "/docs/extensions/official/video-ext",
  },
];

/** The engine loads every extension from the folder in RS_EXT_PATH, also
 * without a license. The interface is still experimental, version 0.3. */
const more = [
  {
    title: "Request one",
    text: "Open an issue on GitHub with your format and what a query should give back.",
    to: "https://github.com/reductstore/reductstore/issues/new?title=Extension%3A%20&body=My%20format%3A%0A%0AWhat%20a%20query%20should%20give%20back%3A%0A",
  },
  {
    title: "Build your own",
    text: "Write it in Rust and put it in a folder. The interface is open source and can still change.",
    to: "https://github.com/reductstore/reductstore/blob/main/reduct_base/src/ext.rs",
  },
];

export default function ProPage(): JSX.Element {
  return (
    <ProductPage
      title="Reduct Pro: from device to cloud"
      description="Run ReductStore from device to cloud, with storage on S3 or Azure, high availability and extensions for SQL, ROS and video. Free up to 1 TB."
      name="Reduct Pro"
      headline="From device to cloud"
      intro="The same ReductStore on your devices, on your servers and in your cloud. Your first instance is free up to 1 TB."
      primary={{ label: "Use Pro", to: ACCOUNT_URL }}
      secondary={{ label: "Pricing", to: "/pricing" }}
      below={<PlacesDiagram />}
    >
      <Section title="What it adds to Open Source">
        <Cards items={adds} />
      </Section>
      <Section id="extensions" title="An engine you can extend">
        <p>
          An extension runs inside a query and changes what you get back. Your
          data stays as it was recorded. These come with Reduct Pro.
        </p>
        <Cards items={extensions} />
      </Section>
      <Section
        title="Run SQL on many files at once"
        picture={
          <OnScreen>
            <SelectScene />
          </OnScreen>
        }
      >
        <p>
          ReductSelect puts many small records into one table and runs SQL on
          it. You get CSV, JSON or Parquet.
        </p>
      </Section>
      <Section
        title="Decode while you query"
        picture={
          <OnScreen>
            <DecodeScene
              name="Extension"
              schema
              lines={["speed 12.4", "steer -0.2", "brake off"]}
            />
          </OnScreen>
        }
        flip
      >
        <p>
          Each entry keeps its schema, so the store reads the raw records for
          you. Filter by a value inside a record, not only by its labels.
        </p>
      </Section>
      <Section id="your-extension" title="Need another extension?">
        <Cards items={more} />
      </Section>
      <Section title="No internet?">
        <p>
          Reduct Enterprise is Reduct Pro with an offline license.{" "}
          <Link to="/enterprise">
            <b>See Reduct Enterprise</b>
          </Link>
        </p>
      </Section>
    </ProductPage>
  );
}
