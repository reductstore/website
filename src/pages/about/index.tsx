import React from "react";
import type { JSX } from "react";
import HomepagePartners from "@site/src/components/homepage/HomepagePartners";
import ProductPage, { Section } from "@site/src/components/shared/ProductPage";
import TeamMemberCard from "@site/src/components/team/TeamMemberCard";

export default function AboutPage(): JSX.Element {
  return (
    <ProductPage
      title="About"
      description="Reduct builds open source data tools for robots and machines. Founded by Alexey Timin and Anthony Cavin in Hamburg."
      name="About Reduct"
      intro="We build the open source data backbone for robots and machines."
      primary={{ label: "Talk to us", to: "/contact" }}
      secondary={{ label: "GitHub", to: "https://github.com/reductstore" }}
    >
      <Section title="Why we started">
        <p>
          Robots and machines record images, lidar, logs and telemetry all day.
          The network is slow and the disk is small. Files are hard to search,
          and classic time series databases are not made for large records.
        </p>
        <p>
          So every team builds the same thing again: a time series database, a
          bucket, and scripts to keep them together.
        </p>
      </Section>
      <Section title="Our vision">
        <p>
          We want to make the data of robots and machines queryable, with a full
          data backbone. One system stores the data, streams it and finds any
          record again, from the device to the cloud.
        </p>
        <p>
          It is efficient on a small computer, robust when the network is gone
          and simple to install. And the interface is the same everywhere.
        </p>
      </Section>
      <Section title="Founders">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem 3rem" }}>
          <TeamMemberCard
            name="Alexey Timin"
            image="alexey.jpg"
            author="alexey"
            linkedin="https://www.linkedin.com/in/atimin"
          />
          <TeamMemberCard
            name="Anthony Cavin"
            image="anthony.jpg"
            author="anthony"
            linkedin="https://www.linkedin.com/in/anthonycavin"
          />
        </div>
      </Section>
      <Section title="Partners and funding">
        <HomepagePartners />
      </Section>
    </ProductPage>
  );
}
