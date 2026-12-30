import React from "react";
import type { JSX } from "react";
import clsx from "clsx";

const NAMES: Record<string, string> = {
  macOs: "macOS",
  javascript: "JavaScript",
  cplusplus: "C++",
  curl: "cURL",
  ROS1: "ROS 1",
  ROS2: "ROS 2",
};

/** A row of tabs. Works with the mouse and with the keyboard. */
export default function TabRow({
  label,
  tabs,
  active,
  onChange,
  className,
}: {
  /** What the tabs are about, for screen readers. */
  label: string;
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
  className?: string;
}): JSX.Element {
  return (
    <ul className={clsx("tabs", className)} role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <li
          key={tab}
          role="tab"
          tabIndex={0}
          aria-selected={active === tab}
          className={clsx("tabs__item", active === tab && "tabs__item--active")}
          onClick={() => onChange(tab)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onChange(tab);
            }
          }}
        >
          {NAMES[tab] ?? tab.charAt(0).toUpperCase() + tab.slice(1)}
        </li>
      ))}
    </ul>
  );
}
