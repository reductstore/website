import React from "react";
import type { JSX, ReactNode } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import page from "@site/src/components/shared/ProductPage/styles.module.css";
import { TOOLS, type ToolId } from "../tools";
import styles from "./styles.module.css";

interface Action {
  label: string;
  to: string;
}

/** Frame of the pages of ReductConsole, ReductCLI and Grafana. The switch on
 * top shows that they are three ways to do the same job. */
export default function OperatePage({
  tool,
  title,
  description,
  headline,
  intro,
  primary,
  secondary,
  picture,
  children,
}: {
  tool: ToolId;
  title: string;
  description: string;
  headline: string;
  intro: string;
  primary: Action;
  secondary: Action;
  /** Shown large below the text. */
  picture: ReactNode;
  children: ReactNode;
}): JSX.Element {
  return (
    <Layout title={title} description={description}>
      <main>
        <header className={clsx(page.hero, styles.hero)}>
          <div className="container">
            <p className={styles.over} id="operate">
              Three ways to operate ReductStore
            </p>
            <nav className={styles.switch} aria-labelledby="operate">
              {TOOLS.map(({ id, name, where, to, icon: Icon }) => (
                <Link
                  key={id}
                  to={to}
                  className={clsx({ [styles.current]: id === tool })}
                  aria-current={id === tool ? "page" : undefined}
                >
                  <Icon aria-hidden="true" />
                  <span>
                    <b>{name}</b>
                    <small>{where}</small>
                  </span>
                </Link>
              ))}
            </nav>
            <Heading as="h1" className={clsx(page.heroTitle, styles.title)}>
              {headline}
            </Heading>
            <p className={clsx(page.intro, styles.intro)}>{intro}</p>
            <div className={clsx(page.actions, styles.actions)}>
              <Link
                className={clsx("button button--lg", page.primary)}
                to={primary.to}
              >
                {primary.label}
              </Link>
              <Link
                className={clsx("button button--lg", page.secondary)}
                to={secondary.to}
              >
                {secondary.label}
              </Link>
            </div>
            <div className={styles.picture}>{picture}</div>
          </div>
        </header>
        <div className={clsx("container", page.page)}>{children}</div>
      </main>
    </Layout>
  );
}
