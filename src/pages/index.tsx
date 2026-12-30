import React from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageSteps from "../components/homepage/HomepageSteps";
import HomepageProof from "../components/homepage/HomepageProof";
import HomepageNext from "../components/homepage/HomepageNext";
import HomepagePlatform from "../components/homepage/HomepagePlatform";
import HomepageFleet from "../components/homepage/HomepageFleet";
import HomepageQuery from "../components/homepage/HomepageQuery";
import HomepageSpeed from "../components/homepage/HomepageSpeed";
import HomepageStart from "../components/homepage/HomepageStart";
import styles from "./index.module.css";

const description =
  "ReductStore keeps terabytes of telemetry, logs, images and lidar for robotics and industrial IoT. Robust at the edge, scalable in the cloud, open source.";

function structuredData(siteUrl: string): object {
  const organizationId = `${siteUrl}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Reduct",
        alternateName: "ReductStore",
        legalName: "ReductSoftware UG",
        url: siteUrl,
        logo: `${siteUrl}/img/logo.svg`,
        sameAs: [
          "https://github.com/reductstore",
          "https://www.linkedin.com/company/reductstore",
          "https://www.youtube.com/@ReductStore",
          "https://community.reduct.store",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: "ReductStore",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, macOS, Windows",
        description,
        url: siteUrl,
        license: "https://www.apache.org/licenses/LICENSE-2.0",
        sameAs: ["https://github.com/reductstore/reductstore"],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        publisher: { "@id": organizationId },
      },
    ],
  };
}

function HomepageHeader() {
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <h1 className={clsx("hero__title", styles.heroTitle)}>
          The data backbone for{" "}
          <span className={styles.heroAccent}>robots</span> and{" "}
          <span className={styles.heroAccent}>machines</span>
        </h1>
        <p className={clsx("hero__subtitle", styles.heroSubTitle)}>
          Store terabytes of telemetry, logs, images and lidar.{" "}
          <br className={styles.wideBreak} />
          Robust at the edge, scalable in the cloud, fast to query, simple to
          install.
        </p>
        <div className={styles.buttonContainer}>
          <Link
            className={clsx("button button--lg", styles.buttonPrimary)}
            to="/docs/getting-started"
          >
            Get started
          </Link>
          <Link
            className={clsx("button button--lg", styles.buttonSecondary)}
            to="https://github.com/reductstore"
          >
            GitHub
          </Link>
        </div>
        <p className={styles.heroOpen}>Open source · Apache 2.0</p>
        <picture>
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet={useBaseUrl("/img/landing/hero-reduct-still.svg")}
          />
          <img
            className={styles.heroPicture}
            src={useBaseUrl("/img/landing/hero-reduct.svg")}
            alt="A small robot drives to a robot arm, gets a record, brings it back to the ReductStore rack and lifts it into an empty slot"
            width={1200}
            height={400}
          />
        </picture>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.tagline} description={description}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify(structuredData(siteConfig.url))}
        </script>
      </Head>
      <HomepageHeader />
      <main>
        <div className="container">
          <HomepageSteps />
          <HomepageQuery />
          <HomepageSpeed />
          <HomepageProof />
          <HomepagePlatform />
          <HomepageFleet />
          <HomepageNext />
        </div>
        <HomepageStart />
      </main>
    </Layout>
  );
}
