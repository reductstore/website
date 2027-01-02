import React from "react";
import type { JSX } from "react";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import { EmptyScene } from "@site/src/components/reduct";

export default function NotFoundContent(): JSX.Element {
  return (
    <main
      className="container margin-vert--xl"
      style={{ maxWidth: 640, textAlign: "center" }}
    >
      <EmptyScene label="Reduct looks at an empty rack" />
      <Heading as="h1" className="margin-top--lg">
        This record is not in the store
      </Heading>
      <p>The page may have moved. Try the search, or start again here.</p>
      <Link className="button button--primary button--lg" to="/">
        Home
      </Link>{" "}
      <Link
        className="button button--secondary button--lg"
        to="/docs/getting-started"
      >
        Docs
      </Link>
    </main>
  );
}
