export interface SkillSection {
  title: string;
  content: string;
}

export interface Skill {
  id: string;
  title: string;
  description: SkillSection[];
  projectRefs: string[]; // project IDs
  icon?: string;
}

export const skills: Skill[] = [
  {
    id: "ml-ai",
    title: "Machine Learning & AI",
    description: [
      {
        title: "Deep Learning",
        content:
          "Neural network architecture design, training pipelines, model optimization for edge deployment. Experience with PyTorch, TensorFlow, and custom training infrastructure.",
      },
      {
        title: "NLP & LLMs",
        content:
          "Fine-tuning and deploying large language models, prompt engineering, RAG systems, text classification, and sentiment analysis at scale.",
      },
      {
        title: "Computer Vision",
        content:
          "Object detection, image classification, and video analytics for industrial and automotive applications.",
      },
    ],
    projectRefs: ["neural-optimization", "followflash"],
  },
  {
    id: "data-engineering",
    title: "Data Engineering & Analytics",
    description: [
      {
        title: "Pipeline Architecture",
        content:
          "Designing and building scalable data pipelines for real-time and batch processing. Experience with Spark, Kafka, and cloud-native data architectures.",
      },
      {
        title: "Time Series Analysis",
        content:
          "Advanced forecasting, anomaly detection, and signal processing for industrial IoT and financial applications.",
      },
    ],
    projectRefs: ["anomaly-detection", "forecasting"],
  },
  {
    id: "speech-nlp",
    title: "Speech & Language Processing",
    description: [
      {
        title: "Speech-to-Text",
        content:
          "Custom ASR model development, acoustic model fine-tuning, and real-time transcription systems.",
      },
      {
        title: "Text Analytics",
        content:
          "Intent classification, entity extraction, topic modeling, and automated content generation systems.",
      },
    ],
    projectRefs: ["speech-analytics", "followflash"],
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    description: [
      {
        title: "Frontend",
        content:
          "React, Next.js, TypeScript, Canvas/WebGL visualizations, responsive design, and performance optimization.",
      },
      {
        title: "Backend & Cloud",
        content:
          "Python (FastAPI, Flask), Node.js, PostgreSQL, Redis, Docker, Kubernetes, AWS, and GCP.",
      },
    ],
    projectRefs: ["followflash"],
  },
];

export interface TechBadge {
  name: string;
  category: "language" | "framework" | "tool" | "cloud" | "database";
}

export const techBadges: TechBadge[] = [
  { name: "Python", category: "language" },
  { name: "TypeScript", category: "language" },
  { name: "Go", category: "language" },
  { name: "SQL", category: "language" },
  { name: "PyTorch", category: "framework" },
  { name: "TensorFlow", category: "framework" },
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "FastAPI", category: "framework" },
  { name: "Docker", category: "tool" },
  { name: "Kubernetes", category: "tool" },
  { name: "Git", category: "tool" },
  { name: "Linux", category: "tool" },
  { name: "AWS", category: "cloud" },
  { name: "GCP", category: "cloud" },
  { name: "PostgreSQL", category: "database" },
  { name: "Redis", category: "database" },
  { name: "MongoDB", category: "database" },
];

export interface Award {
  title: string;
  description: string;
  year: string;
  type: "competition" | "patent" | "academic";
  videoUrl?: string;
}

export const awards: Award[] = [
  {
    title: "Reinforcement Learning Challenge",
    description:
      "Won a reinforcement learning competition, developing agents that outperformed all competitors in complex decision-making environments.",
    year: "2022",
    type: "competition",
  },
  {
    title: "Self-Driving Cars Challenge",
    description:
      "First place in an autonomous driving simulation challenge, building end-to-end perception and control systems.",
    year: "2021",
    type: "competition",
  },
  {
    title: "Patent — AI-Based Process Optimization",
    description:
      "Filed patent for a novel approach to industrial process optimization using reinforcement learning and digital twins.",
    year: "2023",
    type: "patent",
  },
];
