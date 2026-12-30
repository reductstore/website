import React from "react";
import type { JSX } from "react";
import Link from "@docusaurus/Link";
import { useSiteForm } from "@site/src/lib/forms";
import type { FormId } from "@site/src/lib/forms";
import TrapField from "../TrapField";
import styles from "./styles.module.css";

export interface Field {
  /** The name in `api/src/lib/forms.js`. */
  name: string;
  label: string;
  type?: "email" | "text" | "textarea";
  autoComplete?: string;
  maxLength?: number;
  optional?: boolean;
}

// The ids these forms always had on the page.
const ANCHORS: Partial<Record<FormId, string>> = {
  contact: "contact-us-form",
  hosted: "cloud-signup-form",
};

/** A form of the site. What people send becomes a lead in Pipedrive. */
export default function SiteForm({
  id,
  fields,
  button = "Send",
}: {
  id: FormId;
  fields: Field[];
  button?: string;
}): JSX.Element {
  const { status, error, onSubmit } = useSiteForm(id);

  if (status === "sent") {
    return (
      <div className={styles.form} role="status">
        <p className={styles.sent}>Thank you, we got your message.</p>
        <p className={styles.text}>We will write back by email.</p>
      </div>
    );
  }

  return (
    <form id={ANCHORS[id] ?? id} className={styles.form} onSubmit={onSubmit}>
      {fields.map(
        ({ name, label, type = "text", optional, maxLength, autoComplete }) => {
          const common = {
            id: `${id}-${name}`,
            name,
            required: !optional,
            maxLength: maxLength ?? 200,
            autoComplete,
          };
          return (
            <div key={name} className={styles.field}>
              <label htmlFor={common.id}>
                {label}
                {optional && <span> (optional)</span>}
              </label>
              {type === "textarea" ? (
                <textarea {...common} rows={4} />
              ) : (
                <input {...common} type={type} />
              )}
            </div>
          );
        },
      )}
      <TrapField />
      <button
        type="submit"
        className="button button--primary button--lg"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending" : button}
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p className={styles.note}>
        We use this only to answer you.{" "}
        <Link to="/privacy">Privacy Policy</Link>
      </p>
    </form>
  );
}
