import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";

const points = [
  {
    title: "Your data stays with you",
    text: "ReductStore runs on your machine or your server. For the bill, Reduct Pro only reports your peak storage and customer number.",
    to: "/privacy",
  },
  {
    title: "Access tokens",
    text: "Read, write or full access, per bucket. A token can expire and can be limited to IP addresses.",
    to: "/docs/guides/access-control",
  },
  {
    title: "HTTPS",
    text: "Set your certificate and your key, and ReductStore serves HTTPS.",
    to: "/docs/configuration",
  },
  {
    title: "Audit log",
    text: "API requests are recorded with the token and the result. On by default.",
    to: "/docs/guides/access-control#audit-log",
  },
  {
    title: "Works offline",
    text: "The open source version needs no internet. Enterprise has an offline license for air gapped sites.",
    to: "/enterprise",
  },
  {
    title: "Open source",
    text: "ReductStore is Apache 2.0. Read every line on GitHub.",
    to: "https://github.com/reductstore/reductstore",
  },
];

export default function SecurityPage(): JSX.Element {
  return (
    <ProductPage
      title="Security"
      description="How ReductStore protects your data: access tokens per bucket, HTTPS, an audit log, offline operation and open source code."
      name="Security"
      intro="Reduct runs on your own infrastructure, from the device to the cloud. You control who can read and write, bucket by bucket."
      primary={{ label: "Access control", to: "/docs/guides/access-control" }}
      secondary={{ label: "Report a problem", to: "/contact" }}
    >
      <Section title="What protects your data">
        <Cards items={points} />
      </Section>
      <Section title="Cyber Resilience Act">
        <p>
          You sell robots or machines in the EU? The reporting duty has applied
          since September 2026. The main rules follow in December 2027.
        </p>
        <p>
          <Link to="/blog/cra-compliant-robotics-data-storage">
            <b>Read what it means for your data</b>
          </Link>
        </p>
      </Section>
      <Section title="Found a security problem?">
        <p>
          Please{" "}
          <Link to="/contact">
            <b>write to us</b>
          </Link>{" "}
          first, before you open a public issue.
        </p>
      </Section>
    </ProductPage>
  );
}
