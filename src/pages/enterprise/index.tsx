import React from "react";
import type { JSX } from "react";
import ClusterDiagram from "@site/src/components/shared/ClusterDiagram";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";

const adds = [
  {
    title: "Air gapped sites",
    text: "A license file. ReductStore never needs the internet.",
    to: "/docs/configuration#license-configuration",
  },
  {
    title: "Run by us",
    text: "Optional, in your cloud (BYOC) or on your private server.",
    to: "/solutions/cloud",
  },
  {
    title: "Our support",
    text: "Setup, an SLA and long term support, in one yearly contract.",
    to: "/pricing/details#support",
  },
];

export default function EnterprisePage(): JSX.Element {
  return (
    <ProductPage
      title="Reduct Enterprise"
      description="Everything in Reduct Pro, also in air gapped networks: an offline license, an SLA, and run by us on request, in your cloud or on your server."
      name="Reduct Enterprise"
      headline="One store for your whole fleet"
      intro="Everything in Reduct Pro, also in air gapped networks. Run it yourself, or let us run it for you."
      primary={{ label: "Talk to us", to: "/contact" }}
      secondary={{ label: "Compare the plans", to: "/pricing/details" }}
      below={
        <ClusterDiagram
          name="Central site"
          note="your servers or cloud"
          storage="disk, S3 or Azure"
        />
      }
    >
      <Section title="What it adds to Pro">
        <Cards items={adds} />
      </Section>
    </ProductPage>
  );
}
