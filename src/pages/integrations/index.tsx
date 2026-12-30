import React from "react";
import type { JSX } from "react";
import HomepageRobotics from "@site/src/components/homepage/HomepageRobotics";
import IntegrationsFlow from "@site/src/components/integrations/IntegrationsFlow";
import ProductPage, { Section } from "@site/src/components/shared/ProductPage";

export default function IntegrationsPage(): JSX.Element {
  return (
    <ProductPage
      title="Integrations"
      description="Everything ReductStore connects to: ROS 1, ROS 2, MQTT, HTTP, Zenoh, S3, MinIO, Azure Blob, Grafana, Foxglove and five client SDKs."
      name="Integrations"
      intro="Works with ROS, MQTT, S3, Grafana, Foxglove and more. Missing one? Add it with one of five SDKs, the HTTP API or your own extension."
      primary={{ label: "Read the docs", to: "/docs/integrations" }}
      secondary={{ label: "Ask for another one", to: "/contact" }}
    >
      <IntegrationsFlow />
      <Section title="Fits into your stack">
        <HomepageRobotics />
      </Section>
    </ProductPage>
  );
}
