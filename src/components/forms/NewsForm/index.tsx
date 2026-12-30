import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import { useSiteForm } from "@site/src/lib/forms";
import TrapField from "../TrapField";
import styles from "./styles.module.css";

interface NewsFormProps {
  /** What people want to hear about. Pipedrive gets it with the address, so
   * everyone gets only the mail they asked for. */
  about: "semantic" | "release";
  title?: string;
  text?: string;
  /** Without a frame and a title, for a section that has both. */
  plain?: boolean;
}

/** One field for an email address. We write the mail ourselves from Pipedrive. */
export default function NewsForm({
  about,
  title = "Want to know about the next release?",
  text = "One email when it is out. Nothing else.",
  plain = false,
}: NewsFormProps): JSX.Element {
  const { status, error, onSubmit } = useSiteForm(about);
  const id = `news-${about}`;
  return (
    <div className={plain ? styles.plain : styles.form}>
      <div>
        {!plain && <p className={styles.title}>{title}</p>}
        <p className={styles.text}>{text}</p>
      </div>
      <div>
        {status === "sent" ? (
          <p className={styles.sent} role="status">
            Thank you, we will write to you when it is out.
          </p>
        ) : (
          <form id={`form-${about}`} onSubmit={onSubmit}>
            <div className={styles.fields}>
              <label htmlFor={id} className={styles.hidden}>
                Your email address
              </label>
              <input
                id={id}
                className={styles.input}
                type="email"
                name="email"
                placeholder="you@company.com"
                autoComplete="email"
                maxLength={200}
                required
              />
              <button
                className="button button--primary"
                type="submit"
                disabled={status === "sending"}
              >
                Get notified
              </button>
            </div>
            <TrapField />
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
          </form>
        )}
        <p className={styles.note}>
          <Link to="/privacy">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}
