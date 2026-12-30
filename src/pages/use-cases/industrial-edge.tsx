import React from "react";
import type { JSX } from "react";
import {
  LuActivity,
  LuBrain,
  LuCamera,
  LuCode,
  LuCpu,
  LuAppWindow,
} from "react-icons/lu";
import { SiGrafana, SiMqtt } from "react-icons/si";
import UseCasePage from "@site/src/components/shared/UseCasePage";

export default function IndustrialEdge(): JSX.Element {
  return (
    <UseCasePage
      title="Data acquisition for machines"
      description="Data storage for industrial IoT. Record raw vibration signals, PLC data and images on the machine, and send what matters to your server or the cloud."
      name="Industrial Edge"
      headline="Keep the raw data of every machine"
      intro="PLC data, vibration signals and images, kept on the machine. What matters goes to your server or the cloud, by label."
      diagram={{
        sources: [
          { icon: LuCpu, name: "PLCs" },
          { icon: LuActivity, name: "Vibration" },
          { icon: LuCamera, name: "Cameras" },
          { icon: SiMqtt, name: "MQTT" },
        ],
        tools: [
          { icon: SiGrafana, name: "Grafana" },
          { icon: LuAppWindow, name: "ReductConsole" },
          { icon: LuBrain, name: "AI training" },
          { icon: LuCode, name: "Your code" },
        ],
        places: ["on the machine", "central or cloud"],
        label:
          "PLC data, vibration signals, images and MQTT messages go into ReductStore on the machine. Records with a label are copied to ReductStore in central storage or in the cloud. Grafana, ReductConsole, AI training and your own code read from there.",
      }}
      points={[
        {
          title: "Raw signals",
          text: "Store the full waveform, not only the average. Any size, any format.",
          to: "/docs/guides/data-ingestion",
        },
        {
          title: "MQTT in, records out",
          text: "ReductBridge subscribes to your topics and adds labels.",
          to: "/docs/reduct-bridge/input/mqtt",
        },
        {
          title: "Works without a network",
          text: "Each machine records to its own disk. Records are sent when it is back online.",
          to: "/store#replicate",
        },
        {
          title: "SQL over many files",
          text: "ReductSelect reads CSV, JSON and Parquet right in the store. Part of Reduct Pro.",
          to: "/docs/extensions/official/select-ext",
        },
      ]}
      articles={[
        {
          title: "Build a data acquisition system for manufacturing",
          to: "/blog/daq-manufacture-system",
        },
        {
          title: "Store vibration sensor data",
          to: "/blog/how-to-store-vibration-sensor-data",
        },
        {
          title: "Four ways to store MQTT data",
          to: "/blog/advice/database/mqtt-data-storage",
        },
        {
          title: "Use ReductStore as a sink for Kafka",
          to: "/blog/tutorial/datastreaming/kafka/data-sink-guide",
        },
      ]}
    />
  );
}
