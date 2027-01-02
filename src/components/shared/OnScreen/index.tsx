import React, { useEffect, useRef, useState } from "react";
import type { JSX, ReactNode } from "react";

/** True while the element is on screen. */
export function useOnScreen<T extends Element>(): [
  React.RefObject<T | null>,
  boolean,
] {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "-20% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

/** A scene that only moves while it is on screen. */
export default function OnScreen({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}): JSX.Element {
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} className={`${className} ${visible ? "" : "rk-paused"}`}>
      {children}
    </div>
  );
}
