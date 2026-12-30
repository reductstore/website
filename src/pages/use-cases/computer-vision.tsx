import React from "react";
import type { JSX } from "react";
import {
  LuActivity,
  LuCamera,
  LuCode,
  LuScanSearch,
  LuTags,
  LuVideo,
} from "react-icons/lu";
import { SiGrafana, SiPytorch } from "react-icons/si";
import UseCasePage from "@site/src/components/shared/UseCasePage";

export default function ComputerVision(): JSX.Element {
  return (
    <UseCasePage
      title="Image and video storage for computer vision"
      description="Image and video storage for physical AI. Keep every image with the result of your model, find it by time and label, and stream it into your training."
      name="Computer Vision"
      headline="Every image, together with its result"
      intro="Images and video, stored with the result of your model. Find them again by time and label."
      diagram={{
        sources: [
          { icon: LuCamera, name: "Images" },
          { icon: LuVideo, name: "Video" },
          { icon: LuScanSearch, name: "Detections" },
          { icon: LuActivity, name: "Sensor data" },
        ],
        tools: [
          { icon: SiPytorch, name: "PyTorch" },
          { icon: LuTags, name: "Labeling" },
          { icon: SiGrafana, name: "Grafana" },
          { icon: LuCode, name: "Your code" },
        ],
        places: ["at the camera", "central or cloud"],
        label:
          "Images, video, detections and sensor data go into ReductStore at the camera. Records with a label are copied to a second ReductStore, in central storage or in the cloud. PyTorch, labeling tools, Grafana and your own code read from there.",
      }}
      points={[
        {
          title: "Results as labels",
          text: "Write the class and the score to the labels of the image. No second system to keep in sync.",
          to: "/docs/guides/data-ingestion",
        },
        {
          title: "Find the hard cases",
          text: "Ask for all images with a low score, from any time range.",
          to: "/docs/conditional-query",
        },
        {
          title: "Train from the store",
          text: "Stream the images into PyTorch, without a copy on disk.",
          to: "/blog/ai/datastreaming/pytorch/implement-database-data-streaming-pytorch",
        },
        {
          title: "Video as MP4",
          text: "Store the H.264 stream and export any time range. Part of Reduct Pro.",
          to: "/docs/extensions/official/video-ext",
        },
      ]}
      articles={[
        {
          title: "Three ways to store computer vision data",
          to: "/blog/computer-vision-applications",
        },
        {
          title: "Store an H.264 camera stream",
          to: "/blog/store-h264-camera-stream-export-mp4",
        },
        {
          title: "Find anomalies in images with Anomalib",
          to: "/blog/computer-vision/edge-computing/ai/Implementing-open-source-ai-anomaly-detection",
        },
      ]}
    />
  );
}
