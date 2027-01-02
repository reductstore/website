import React from "react";
import type { ComponentProps, JSX } from "react";
import FlowDiagram from "../FlowDiagram";
import ProductPage, { Cards, Section, type CardItem } from "../ProductPage";
import ReadMore from "../ReadMore";

interface UseCasePageProps {
  /** Browser title and search result title. */
  title: string;
  /** Search result text, 150 characters at most. */
  description: string;
  /** The name in the menu. */
  name: string;
  headline: string;
  intro: string;
  diagram: ComponentProps<typeof FlowDiagram>;
  points: CardItem[];
  articles: { title: string; to: string }[];
}

/** The same frame for every use case: one picture, four points, the articles. */
export default function UseCasePage({
  diagram,
  points,
  articles,
  ...page
}: UseCasePageProps): JSX.Element {
  return (
    <ProductPage
      {...page}
      primary={{ label: "Get started", to: "/docs/getting-started" }}
      secondary={{ label: "Talk to us", to: "/contact" }}
      below={<FlowDiagram {...diagram} />}
    >
      <Section title="How it works">
        <Cards items={points} />
      </Section>
      <Section title="Read more">
        <ReadMore items={articles} />
      </Section>
    </ProductPage>
  );
}
