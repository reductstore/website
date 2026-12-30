import React, { useEffect, useRef, useState } from "react";
import type { JSX } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Cookies from "js-cookie";
import { LuX } from "react-icons/lu";
import styles from "./styles.module.css";

const DISMISSED = "reductstore_bannerDismissed";
const GAP = 24;

const offer = {
  kind: "White paper",
  title: "The data backbone for robots and machines",
  text: "How to record, keep, send and query terabytes of data.",
  link: { label: "Read the white paper", to: "/whitepaper" },
};

/** The white paper at the end of an article. On a wide screen it also shows once in
 * the free space below the table of contents, after half of the article. It
 * never covers the text, and it does not come back for 30 days after it was
 * closed or used. */
export default function ArticleOffer(): JSX.Element {
  const end = useRef<HTMLElement>(null);
  const side = useRef<HTMLElement>(null);
  const [place, setPlace] = useState<{ left: number; width: number } | null>(
    null,
  );

  const remember = () => Cookies.set(DISMISSED, "true", { expires: 30 });

  useEffect(() => {
    if (Cookies.get(DISMISSED) === "true") return undefined;
    const update = () => {
      const contents = document
        .querySelector(".table-of-contents")
        ?.getBoundingClientRect();
      const last = end.current?.getBoundingClientRect();
      if (Cookies.get(DISMISSED) === "true" || !contents?.width || !last) {
        setPlace(null);
        return;
      }
      const half = window.scrollY > (window.scrollY + last.top) / 2;
      const endVisible = last.top < window.innerHeight;
      const height = side.current?.offsetHeight ?? 0;
      const room = window.innerHeight - height - GAP > contents.bottom + GAP;
      setPlace(
        half && !endVisible && room
          ? { left: contents.left, width: contents.width }
          : null,
      );
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const body = (id: string) => (
    <>
      <p className={styles.kind}>{offer.kind}</p>
      <p className={styles.title}>{offer.title}</p>
      <p className={styles.text}>{offer.text}</p>
      <Link id={id} to={offer.link.to} onClick={remember}>
        <b>{offer.link.label}</b>
      </Link>
    </>
  );

  return (
    <>
      <aside ref={end} className={styles.card} aria-label={offer.kind}>
        {body("whitepaper-article-button")}
      </aside>
      <aside
        ref={side}
        className={clsx(styles.card, styles.side, place && styles.shown)}
        style={place ?? undefined}
        aria-label={offer.kind}
      >
        {body("whitepaper-banner-button")}
        <button
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={() => {
            remember();
            setPlace(null);
          }}
        >
          <LuX aria-hidden="true" />
        </button>
      </aside>
    </>
  );
}
