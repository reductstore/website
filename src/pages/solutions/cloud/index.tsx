import React from "react";
import type { JSX } from "react";
import DemoServerForm from "@site/src/components/forms/DemoServerForm";
import ProductPage, {
  Cards,
  Section,
} from "@site/src/components/shared/ProductPage";

const steps = [
  {
    title: "1. You give us access",
    text: "To a resource group on Azure, a role on AWS, or your private server. Nothing else.",
  },
  {
    title: "2. We install ReductStore",
    text: "With its storage, and a standby node if you need one. All of it on your side.",
  },
  {
    title: "3. We keep it running",
    text: "We watch it and update it. You can remove our access at any time.",
  },
];

const points = [
  {
    title: "Storage where you want it",
    text: "S3, Azure, S3 compatible storage such as MinIO, or the disks of your server.",
    to: "/docs/integrations/cloud-storage",
  },
  {
    title: "High availability",
    text: "A standby node takes over if the active one stops.",
    to: "/docs/guides/disaster-recovery",
  },
  {
    title: "Filled from your devices",
    text: "Your machines send the records you choose, also over an unstable network.",
    to: "/docs/guides/data-replication",
  },
];

export default function HostedPage(): JSX.Element {
  return (
    <ProductPage
      title="ReductStore run by us, in your cloud (BYOC) or on your server"
      description="Bring your own cloud or your private server: we install, update and watch ReductStore for you. Your data stays with you."
      name="Reduct Enterprise"
      headline="ReductStore run by us"
      intro="In your own cloud (BYOC) or on your private server. We install it, update it and watch it. Your data stays with you."
      primary={{ label: "Talk to us", to: "/solutions/cloud#cloud-signup" }}
      secondary={{ label: "See Reduct Enterprise", to: "/enterprise" }}
    >
      <Section title="How it works">
        <Cards items={steps} />
      </Section>
      <Section title="What you get">
        <Cards items={points} />
      </Section>
      <Section id="cloud-signup" title="Tell us what you need">
        <DemoServerForm />
      </Section>
    </ProductPage>
  );
}
