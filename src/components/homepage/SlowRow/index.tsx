import React from "react";
import type { JSX, ReactNode } from "react";
import clsx from "clsx";
import { useOnScreen } from "../../shared/OnScreen";
import styles from "./styles.module.css";

/** One row that moves slowly and has no end. It stops under the mouse and when
 * it is not on screen. Who prefers no motion can scroll it. */
export default function SlowRow({
  children,
  seconds,
  toRight = false,
  className,
}: {
  children: ReactNode;
  /** The time for one round. */
  seconds: number;
  /** Moves to the right instead of to the left. */
  toRight?: boolean;
  /** For the row of items. */
  className?: string;
}): JSX.Element {
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} className={clsx(styles.window, !visible && styles.paused)}>
      <div
        className={styles.track}
        style={{
          animationDuration: `${seconds}s`,
          animationDirection: toRight ? "reverse" : "normal",
        }}
      >
        <div className={clsx(styles.half, className)}>{children}</div>
        {/* A copy, so that the row has no end. */}
        <div className={clsx(styles.half, className)} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
