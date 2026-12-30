import React from "react";
import type { JSX } from "react";
import CodeBlock from "@theme/CodeBlock";
import OperatePage from "@site/src/components/operate/OperatePage";
import { Cards, Section } from "@site/src/components/shared/ProductPage";

export default function ConsolePage(): JSX.Element {
  return (
    <OperatePage
      tool="console"
      title="ReductConsole, operate ReductStore in the browser"
      description="ReductConsole is the web app that comes with ReductStore. Browse your data in the Data Explorer, preview records, and manage buckets and access."
      headline="Explore your data, manage your store"
      intro="See what your devices record. Browse it in the Data Explorer, open images and logs, and build a query without writing code."
      primary={{ label: "Get started", to: "/docs/getting-started" }}
      secondary={{
        label: "Read the docs",
        to: "/docs/guides/data-querying",
      }}
      picture={
        <img
          src={require("@site/static/img/landing/data-explorer.webp").default}
          alt="The Data Explorer of ReductConsole: the camera entries of a robot, the last hour, the filter zone = dock, a chart and the records that match"
        />
      }
    >
      <Section title="What you can do">
        <Cards
          items={[
            {
              title: "Data Explorer",
              text: "Build a query step by step, filter and sample, and save it for later.",
            },
            {
              title: "Look inside",
              text: "Preview images and text, and correct labels.",
            },
            {
              title: "Export it",
              text: "Download a record, or share a link that expires.",
            },
            {
              title: "Set the rules",
              text: "Quotas, lifecycles, replication and access tokens.",
            },
          ]}
        />
      </Section>
      <Section
        title="Nothing to install"
        picture={
          <CodeBlock title="Open in your browser">
            http://localhost:8383
          </CodeBlock>
        }
      >
        <p>It is part of ReductStore. Start the store and open its address.</p>
      </Section>
    </OperatePage>
  );
}
