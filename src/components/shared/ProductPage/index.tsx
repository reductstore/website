import React from "react";
import type { JSX, ReactNode } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import styles from "./styles.module.css";

interface Action {
  label: string;
  to: string;
  /** For the statistics. */
  onClick?: () => void;
}

interface ProductPageProps {
  /** Browser title and search result title. */
  title: string;
  /** Search result text, 150 characters at most. */
  description: string;
  /** Name on the page. */
  name: string;
  /** What it is, in a few words. Becomes the headline, with the name above it. */
  headline?: string;
  /** Right half of the header: an install command, a picture. */
  aside?: ReactNode;
  /** A wide diagram under the text of the header, on a light panel. */
  below?: ReactNode;
  intro: ReactNode;
  primary?: Action;
  secondary?: Action;
  children: ReactNode;
}

/** Shared frame of the product pages: a header with one or two buttons, then sections. */
export default function ProductPage({
  title,
  description,
  name,
  headline,
  aside,
  below,
  intro,
  primary,
  secondary,
  children,
}: ProductPageProps): JSX.Element {
  const text = (
    <>
      <p className={styles.intro}>{intro}</p>
      {primary && (
        <div className={styles.actions}>
          <Link
            className={clsx("button button--lg", styles.primary)}
            to={primary.to}
            onClick={primary.onClick}
          >
            {primary.label}
          </Link>
          {secondary && (
            <Link
              className={clsx("button button--lg", styles.secondary)}
              to={secondary.to}
              onClick={secondary.onClick}
            >
              {secondary.label}
            </Link>
          )}
        </div>
      )}
    </>
  );
  return (
    <Layout title={title} description={description}>
      <main>
        <header className={styles.hero}>
          <div
            className={clsx("container", styles.heroInner, {
              [styles.heroSplit]: aside,
              [styles.heroWide]: below,
            })}
          >
            <div>
              {headline && <p className={styles.eyebrow}>{name}</p>}
              <Heading as="h1" className={styles.heroTitle}>
                {headline ?? name}
              </Heading>
              {!below && text}
            </div>
            {below && <div>{text}</div>}
            {aside && <div className={styles.aside}>{aside}</div>}
          </div>
          {below && (
            <div className="container">
              <div className={styles.below}>{below}</div>
            </div>
          )}
        </header>
        <div className={clsx("container", styles.page)}>{children}</div>
      </main>
    </Layout>
  );
}

/** One section of a product page. With a picture, the text goes to the left of
 * it, or to the right with flip. On a phone the text always comes first. */
export function Section({
  id,
  title,
  picture,
  flip,
  children,
}: {
  id?: string;
  title: string;
  picture?: ReactNode;
  flip?: boolean;
  children: ReactNode;
}): JSX.Element {
  // Tells the link checker of the build about this jump target.
  useBrokenLinks().collectAnchor(id);
  const text = (
    <>
      <Heading as="h2">{title}</Heading>
      {children}
    </>
  );
  return (
    <section
      id={id}
      className={clsx(styles.section, {
        [styles.split]: picture,
        [styles.flip]: flip,
      })}
    >
      {picture ? (
        <>
          <div>{text}</div>
          <div>{picture}</div>
        </>
      ) : (
        text
      )}
    </section>
  );
}

export interface CardItem {
  title: string;
  text: ReactNode;
  to?: string;
  /** Small word above the title, such as Coming. */
  tag?: string;
}

/** A grid of points. A point with a link is a box with an arrow, and all of it
 * can be clicked. Without a link it is only text, so nobody clicks in vain. */
export function Cards({ items }: { items: CardItem[] }): JSX.Element {
  return (
    <div className={clsx(styles.cards, { [styles.four]: items.length === 4 })}>
      {items.map(({ title, text, to, tag }) => {
        const body = (
          <>
            {tag && <span className={styles.tag}>{tag}</span>}
            <h3 className={styles.cardTitle}>
              {title}
              {to && <span aria-hidden="true">→</span>}
            </h3>
            <p className={styles.cardText}>{text}</p>
          </>
        );
        return to ? (
          <Link key={title} to={to} className={styles.card}>
            {body}
          </Link>
        ) : (
          <div key={title} className={styles.point}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
