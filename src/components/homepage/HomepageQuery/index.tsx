import React from "react";
import type { JSX } from "react";
import CodeBlock from "@theme/CodeBlock";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const QUERY = `when = {"$each_t": "30s", "&rms": {"$gt": 0.8}}

async for record in bucket.query("vibration", start, stop, when=when):
    print(record.timestamp, record.labels["rms"])`;

/** From a real run, the same one as on the playground page, without the peak
 * and the size. */
const RESULT = `1790786100000000 0.922
1790786130000000 0.922
1790786160000000 0.923
...`;

/** A real query and its real answer. */
export default function HomepageQuery(): JSX.Element {
  return (
    <section className={styles.section}>
      <Heading as="h2" className={styles.title}>
        Ask for the moment you need
      </Heading>
      <div className={styles.columns}>
        <CodeBlock language="python" title="Query">
          {QUERY}
        </CodeBlock>
        <CodeBlock language="text" title="Answer">
          {RESULT}
        </CodeBlock>
      </div>
      <p className={styles.link}>
        <Link to="/datasets#vibration">
          <b>Try it on our public server</b>
        </Link>
      </p>
    </section>
  );
}
