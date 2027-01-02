import type { IconType } from "react-icons";
import { LuAppWindow, LuSquareTerminal } from "react-icons/lu";
import { SiGrafana } from "react-icons/si";

export type ToolId = "console" | "cli" | "grafana";

export interface Tool {
  id: ToolId;
  name: string;
  where: string;
  text: string;
  to: string;
  icon: IconType;
}

/** Three ways to operate ReductStore. Every page that shows them reads this. */
export const TOOLS: Tool[] = [
  {
    id: "console",
    name: "ReductConsole",
    where: "in the browser",
    text: "Comes with ReductStore. Explore your data and manage the store.",
    to: "/console",
    icon: LuAppWindow,
  },
  {
    id: "cli",
    name: "ReductCLI",
    where: "in the terminal",
    text: "For scripts and agents. Copy, export and manage your data.",
    to: "/cli",
    icon: LuSquareTerminal,
  },
  {
    id: "grafana",
    name: "Grafana",
    where: "on a dashboard",
    text: "Charts and alerts from labels and records, with our plugin.",
    to: "/grafana",
    icon: SiGrafana,
  },
];
