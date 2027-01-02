// Shared by the homepage tiles, the product pages, the menu and the footer.
// Icons are react-icons/lu names resolved in src/data/icons.ts.
const products = [
  {
    title: "ReductStore",
    link: "/store",
    icon: "LuDatabase",
    data: "time indexed object store",
  },
  {
    title: "ReductBridge",
    link: "/bridge",
    icon: "LuRadioTower",
    data: "collects data",
  },
  {
    title: "ReductConsole",
    link: "/console",
    icon: "LuScanSearch",
    data: "browse and manage",
  },
  {
    title: "ReductCLI",
    link: "/cli",
    icon: "LuCode",
    data: "for scripts and agents",
  },
  {
    title: "Grafana plugin",
    link: "/grafana",
    icon: "LuActivity",
    data: "dashboards and alerts",
  },
  {
    title: "Reduct Pro",
    link: "/pro",
    icon: "LuLayers",
    data: "edge, on-prem and cloud",
  },
  {
    title: "Reduct Enterprise",
    link: "/enterprise",
    icon: "LuServer",
    data: "air gapped, with an SLA",
  },
];

export default products;
