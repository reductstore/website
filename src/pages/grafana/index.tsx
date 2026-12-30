import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import OperatePage from "@site/src/components/operate/OperatePage";
import { Section } from "@site/src/components/shared/ProductPage";

export default function GrafanaPage(): JSX.Element {
  return (
    <OperatePage
      tool="grafana"
      title="Grafana dashboards and alerts for ReductStore"
      description="Use ReductStore as a Grafana data source. Build dashboards and alerts from labels and record contents, without a second store in between."
      headline="Dashboards and alerts in Grafana"
      intro="Our plugin reads labels and records straight from ReductStore. No second store in between."
      primary={{ label: "Set it up", to: "/docs/integrations/grafana" }}
      secondary={{
        label: "Get the plugin",
        to: "https://github.com/reductstore/reduct-grafana/releases",
      }}
      picture={
        <img
          src={require("@site/static/img/solutions/cloud/grafana.png").default}
          alt="A Grafana dashboard for a robot: confidence, battery, speed, vibration and latency from ReductStore"
        />
      }
    >
      <Section
        title="The same query as everywhere"
        picture={
          <img
            src={
              require("@site/static/img/landing/grafana-query-builder.png")
                .default
            }
            alt="The query builder in Grafana: bucket, entry, scope and a condition on the label temperature"
            style={{
              display: "block",
              maxWidth: 520,
              width: "100%",
              margin: "0 auto",
              borderRadius: 10,
            }}
            loading="lazy"
          />
        }
      >
        <p>Pick a bucket and an entry, and write a condition on the labels.</p>
        <p>
          Values from inside a record work too, with{" "}
          <Link to="/docs/extensions/official/select-ext">
            <b>ReductSelect</b>
          </Link>{" "}
          or{" "}
          <Link to="/docs/ros/using-grafana">
            <b>ReductROS</b>
          </Link>
          .
        </p>
      </Section>
    </OperatePage>
  );
}
