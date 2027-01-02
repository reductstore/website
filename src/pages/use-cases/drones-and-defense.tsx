import React from "react";
import type { JSX } from "react";
import {
  LuActivity,
  LuBrain,
  LuCamera,
  LuCode,
  LuFileBox,
  LuFileText,
  LuScanSearch,
} from "react-icons/lu";
import { SiGrafana } from "react-icons/si";
import UseCasePage from "@site/src/components/shared/UseCasePage";

export default function DronesAndDefense(): JSX.Element {
  return (
    <UseCasePage
      title="Offline data storage for drones"
      description="Record camera images, telemetry and logs on the drone without a network. Send the important records to the ground station when it is back."
      name="Drones and Defense"
      headline="Record offline, sync later"
      intro="Images, telemetry and logs stay on the drone. The ground station gets what matters when the link is back."
      diagram={{
        sources: [
          { icon: LuCamera, name: "Cameras" },
          { icon: LuActivity, name: "Telemetry" },
          { icon: LuFileText, name: "Logs" },
          { icon: LuScanSearch, name: "Model outputs" },
        ],
        tools: [
          { icon: LuFileBox, name: "Foxglove" },
          { icon: SiGrafana, name: "Grafana" },
          { icon: LuBrain, name: "AI training" },
          { icon: LuCode, name: "Your code" },
        ],
        places: ["on the drone", "at the ground station"],
        label:
          "Camera images, telemetry, logs and model outputs go into ReductStore on the drone. When the link is back, records with a label are copied to ReductStore on the ground station. Foxglove, Grafana, AI training and your own code read from there.",
      }}
      points={[
        {
          title: "No network needed",
          text: "Each drone runs its own ReductStore and records to its own disk.",
          to: "/store",
        },
        {
          title: "Send by label",
          text: "Copy only the records you flag, such as detections.",
          to: "/store#replicate",
        },
        {
          title: "Audit log",
          text: "See which token read or wrote what, and when.",
          to: "/docs/guides/access-control#audit-log",
        },
        {
          title: "Offline license",
          text: "For air gapped sites that never go online. Part of Reduct Enterprise.",
          to: "/enterprise",
        },
      ]}
      articles={[
        {
          title: "Air gapped drone data with delayed sync",
          to: "/blog/air-gapped-drone-data",
        },
        { title: "How ReductStore protects your data", to: "/security" },
      ]}
    />
  );
}
