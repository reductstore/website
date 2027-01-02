// Shared by the homepage tiles and the Use Cases menu.
// Icons are react-icons/lu names resolved in src/data/icons.ts.
// The pages are in src/pages/use-cases.
const useCases = [
  {
    title: "Mobile Robots",
    link: "/use-cases/mobile-robots",
    icon: "LuBot",
    data: "ROS, cameras, lidar",
  },
  {
    title: "Industrial Edge",
    link: "/use-cases/industrial-edge",
    icon: "LuFactory",
    data: "PLCs, vibration, MQTT",
  },
  {
    title: "Computer Vision",
    link: "/use-cases/computer-vision",
    icon: "LuCamera",
    data: "Images, detections, video",
  },
  {
    title: "Drones and Defense",
    link: "/use-cases/drones-and-defense",
    icon: "LuPlane",
    data: "Offline, sync later",
  },
];

export default useCases;
