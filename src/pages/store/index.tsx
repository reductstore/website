import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import CodeSnippetExample from "@site/src/components/docs/CodeSnippetExample";
import { TOOLS } from "@site/src/components/operate/tools";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";
import Rules from "@site/src/components/store/Rules";
import StoreMoment from "@site/src/components/store/StoreMoment";

export default function StorePage(): JSX.Element {
  return (
    <ProductPage
      title="Time indexed object store for multimodal time series data"
      description="High performance, time indexed object storage for robotics and industrial IoT. Telemetry, logs, images, video and lidar in one open source store."
      name="ReductStore"
      headline="Make robotics and industrial data queryable"
      intro="High performance, time indexed object storage. Terabytes of telemetry, logs, images, video and lidar in one store."
      primary={{ label: "Download", to: "/download" }}
      secondary={{ label: "Read the docs", to: "/docs/getting-started" }}
      below={<StoreMoment />}
    >
      <Section title="Robust on every device">
        <Rules />
      </Section>
      <Section title="Query at scale">
        <Cards
          items={[
            {
              title: "One query for many robots",
              text: "Every robot sends to one bucket under its own name. Ask for one camera, or for the cameras of all robots.",
              to: "/docs/guides/data-querying",
            },
            {
              title: "Straight to the moment",
              text: "An index by time leads to the right records. The rest stays on the disk.",
              to: "/docs/how-does-it-work",
            },
            {
              title: "Fast at every size",
              text: "From telemetry of 1 KB to images of 1 MB. See how we measured it.",
              to: "/compare#speed",
            },
          ]}
        />
      </Section>
      <Section title="Write and read from your code">
        <CodeSnippetExample />
      </Section>
      <Section id="operate" title="Three ways to operate it">
        <Cards
          items={TOOLS.map(({ name, text, to }) => ({ title: name, text, to }))}
        />
      </Section>
      <Section title="Scale it in the cloud">
        <p>
          Reduct Pro adds storage on S3 or Azure, high availability, and
          extensions for SQL, ROS and video.{" "}
          <Link to="/pro">
            <b>See Reduct Pro</b>
          </Link>
        </p>
      </Section>
    </ProductPage>
  );
}
