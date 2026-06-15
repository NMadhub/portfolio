export const profile = {
  name: "Ninad Madhab",
  title: "Senior Solutions Architect — Physical AI, Edge Robotics & GenAI",
  company: "NVIDIA",
  location: "Bengaluru, India",
  roles: [
    "Physical AI",
    "Edge Robotics",
    "Jetson & Isaac",
    "GenAI at the Edge",
  ],
  tagline:
    "I turn robotics, GenAI and sim-to-real concepts into deployable edge architectures — for AMRs, drones, quadrupeds, humanoids, manipulators and industrial vision AI.",
  summary:
    "Physical AI and Edge Robotics Solutions Architect at NVIDIA, leading the India SA charter for Edge & Robotics across startups, universities, partner ecosystems and enterprise accounts. Hands-on across Jetson, Isaac Sim/Lab/ROS, DeepStream, Metropolis, VSS, TensorRT/TensorRT-LLM, Triton, NIM, Omniverse/OpenUSD and Cosmos — converting concepts into POCs, workshops and field-ready edge AI patterns.",
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Senior Solutions Architect — Physical AI / Edge & Robotics",
    org: "NVIDIA · Bengaluru, India",
    period: "May 2022 — Present",
    points: [
      "Lead the India SA charter for Edge & Robotics / Physical AI — architecture reviews, POC design, field debugging and deployment planning for startups, universities, SIs/ISVs, partners and enterprise teams.",
      "Drive enablement and adoption for Jetson, Isaac Sim/Lab/ROS, DeepStream, Metropolis, VSS, TensorRT/Triton/NIM, Omniverse/OpenUSD and Cosmos across robotics, manufacturing IVA, logistics, drones and humanoid programs.",
      "Designed invite-only Jetson BYOC / Physical AI Lab programs across India robotics hubs — 16+ orgs, 2-day hands-on workshops, 1:1 code mentoring and POC-readiness reviews.",
      "Architected AMR obstruction analytics and robot-supervisor reference patterns using DeepStream on Jetson AGX Orin, VSS/Cosmos reasoning, MQTT/Kafka, SQL orchestration and Grafana.",
      "Shaped sim-to-real and edge deployment architectures for fleets up to 500+ systems — AMRs, quadrupeds, humanoids, drones, defect inspection, construction and automotive edge video AI.",
    ],
  },
  {
    role: "AI Engineer",
    org: "Integration Wizards (NVIDIA Inception) · Bengaluru, India",
    period: "May 2021 — Apr 2022",
    points: [
      "Built computer vision and deep learning solutions for industrial AI — segmentation, pose detection, crowd analytics, pricing intelligence and GPU-accelerated edge deployment.",
      "Implemented perception and robotics components across sim and hardware loops — grasping, mesh generation, semantic recognition, inverse kinematics and real-time multi-threaded control.",
      "Optimized Python, C++, CUDA, PyTorch, OpenCV, Docker and Linux pipelines for training, validation, deployment and system-level debugging.",
    ],
  },
];

export type SkillGroup = { label: string; items: string };

export const skills: SkillGroup[] = [
  {
    label: "Robotics & Simulation",
    items:
      "Isaac Sim, Isaac Lab, Isaac ROS, ROS/ROS2, MoveIt, Nav2, MuJoCo, Omniverse/OpenUSD, RL, SDG, sim-to-real, GR00T/VLA workflows",
  },
  {
    label: "Edge AI & Inference",
    items:
      "Jetson Orin Nano/NX/AGX Orin, Jetson Thor, IGX, DeepStream, Metropolis Microservices, VSS, TensorRT, TensorRT-LLM, Triton, NIM, vLLM, CUDA",
  },
  {
    label: "GenAI & Vision AI",
    items:
      "LLMs, VLMs, RAG, multimodal inference, agentic workflows, Cosmos WFMs, synthetic data generation, segmentation, pose estimation, defect detection",
  },
  {
    label: "Programming & Tools",
    items:
      "Python, C++, CUDA, PyTorch, OpenCV, SQL, Docker, Linux, Git, Jira, MLOps, benchmarking, debugging, field escalation",
  },
];

export type Work = { title: string; blurb: string };

export const work: Work[] = [
  {
    title: "AMR & Warehouse Robotics",
    blurb:
      "Semantic event detection, blocked-path analytics, entry/exit tracking, time-window analysis, rerouting triggers and dashboard-based fleet observability.",
  },
  {
    title: "Humanoid, Quadruped & Manipulator",
    blurb:
      "Isaac Lab RL, GR00T/VLA evaluation, synthetic data, digital-twin asset onboarding, motion planning and sim-to-real deployment guidance.",
  },
  {
    title: "Drone & Outdoor Autonomy",
    blurb:
      "Isaac ROS, vSLAM, nvblox, PX4/ROS2 simulation, visual perception, onboard Jetson inference and edge analytics architecture reviews.",
  },
  {
    title: "Industrial Vision AI",
    blurb:
      "Defect detection, localization, pose estimation, VLM-based inspection, DeepStream pipelines and model optimization for production-like edge constraints.",
  },
];

export const publications = [
  {
    title:
      "Improving Pricing Intelligence by Multi-Modal Deep Learning Method",
    meta: "Paper · Psychology & Education Journal · ISSN 1553-6939",
  },
  {
    title:
      "A System for Counting People in a Crowd using Audio Watermarking & Machine Learning Technology",
    meta: "Patent · Application No. 202131025084",
  },
];

export const education = {
  degree: "B.E. in Computer Science",
  school: "VSS University of Technology, Burla, India",
  year: "Aug 2020",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ninad-madhab/" },
  { label: "GitHub", href: "https://github.com/NMadhub" },
  { label: "Email", href: "mailto:madhab.ninad98@gmail.com" },
];
