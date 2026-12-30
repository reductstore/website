import React from "react";
import type { JSX } from "react";
import {
  LuCamera,
  LuCode,
  LuFileBox,
  LuFileText,
  LuRadar,
} from "react-icons/lu";
import { SiGrafana, SiPytorch, SiRos } from "react-icons/si";
import UseCasePage from "@site/src/components/shared/UseCasePage";

export default function MobileRobots(): JSX.Element {
  return (
    <UseCasePage
      title="Data storage for mobile robots"
      description="Data storage for robots and physical AI. Record images, lidar, telemetry and logs on the robot, also without a network, and send only what matters."
      name="Mobile Robots"
      headline="Record everything, send what matters"
      intro="Images, lidar, telemetry and logs, kept on the robot. What matters goes to your server or the cloud, by label. The raw data for physical AI."
      diagram={{
        sources: [
          { icon: LuCamera, name: "Cameras" },
          { icon: LuRadar, name: "Lidar" },
          { icon: SiRos, name: "ROS 1 and 2" },
          { icon: LuFileText, name: "Logs" },
        ],
        tools: [
          { icon: LuFileBox, name: "Foxglove" },
          { icon: SiGrafana, name: "Grafana" },
          { icon: SiPytorch, name: "PyTorch" },
          { icon: LuCode, name: "Your code" },
        ],
        places: ["on the robot", "central or cloud"],
        label:
          "Camera images, lidar scans, ROS topics and logs go into ReductStore on the robot. Records with a label are copied to ReductStore in central storage or in the cloud. Foxglove, Grafana, PyTorch and your own code read from there.",
      }}
      points={[
        {
          title: "Storage under control",
          text: "With a FIFO quota, the oldest records make room for new ones.",
          to: "/store#retain",
        },
        {
          title: "Send by label",
          text: "Copy only the records that matter. They stay on the robot when offline and are sent when back online.",
          to: "/store#replicate",
        },
        {
          title: "One entry per topic",
          text: "ReductBridge writes every ROS message as its own record, with its time and your labels.",
          to: "/docs/ros/data-collection",
        },
        {
          title: "Open it in Foxglove",
          text: "Export any time range as MCAP. Part of Reduct Pro.",
          to: "/docs/ros/using-foxglove",
        },
      ]}
      articles={[
        { title: "The ROS guide", to: "/docs/ros" },
        {
          title: "Manage robot data from the robot to the cloud",
          to: "/blog/database-for-robotics",
        },
        {
          title: "Stream training data to PyTorch",
          to: "/blog/ai/datastreaming/pytorch/implement-database-data-streaming-pytorch",
        },
      ]}
    />
  );
}
