import React from "react";
import type { JSX } from "react";
import styles from "./styles.module.css";

/** A field that people never see. Only bots fill it, and the function in
 * `api/` then drops the form. */
export default function TrapField(): JSX.Element {
  return (
    <div className={styles.trap} aria-hidden="true">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
