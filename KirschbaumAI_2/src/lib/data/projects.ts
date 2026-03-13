export interface Project {
  id: string;
  title: string;
  description: string;
  timeframe: string;
  company: string;
  tags: string[];
  animationId?: string; // links to an animation spec
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "followflash",
    title: "FollowFlash",
    description:
      "Building an AI startup for intelligent reply generation on social media platforms. Leveraging LLMs and NLP to craft context-aware, on-brand responses that drive engagement.",
    timeframe: "Jan 2026 – Jun 2026",
    company: "KirschbaumAI",
    tags: ["NLP", "LLMs", "Social Media", "Startup", "Product"],
    animationId: "text-rewrite",
    highlights: [
      "AI-powered reply generation engine",
      "Multi-platform social media integration",
      "Context-aware tone adaptation",
    ],
  },
  {
    id: "anomaly-detection",
    title: "Industrial Anomaly Detection",
    description:
      "Developed real-time anomaly detection systems for industrial sensor data, enabling predictive maintenance and reducing unplanned downtime.",
    timeframe: "2024 – 2025",
    company: "Bosch",
    tags: ["Anomaly Detection", "Time Series", "IoT", "Automotive"],
    animationId: "anomaly-detection",
    highlights: [
      "Real-time sensor data processing pipeline",
      "Multi-variate anomaly scoring",
      "Dashboard for production floor monitoring",
    ],
  },
  {
    id: "speech-analytics",
    title: "Speech Analytics Platform",
    description:
      "Built end-to-end speech-to-text and analytics pipeline for processing customer interactions, extracting insights and automating quality assurance.",
    timeframe: "2023 – 2024",
    company: "IBM",
    tags: ["Speech2Text", "NLP", "Analytics", "Cloud"],
    animationId: "speech-to-text",
    highlights: [
      "Custom ASR model fine-tuning",
      "Sentiment and intent extraction",
      "Automated compliance scoring",
    ],
  },
  {
    id: "forecasting",
    title: "Demand Forecasting Engine",
    description:
      "Designed and deployed time series forecasting models for supply chain optimization, improving forecast accuracy and reducing inventory costs.",
    timeframe: "2022 – 2023",
    company: "Bosch",
    tags: ["Time Series", "Forecasting", "Supply Chain", "ML"],
    animationId: "time-series",
    highlights: [
      "Multi-horizon demand forecasting",
      "Feature engineering pipeline",
      "A/B testing framework for model comparison",
    ],
  },
  {
    id: "neural-optimization",
    title: "Neural Network Architecture Optimization",
    description:
      "Research and development of efficient neural network architectures for edge deployment, achieving significant model compression while maintaining accuracy.",
    timeframe: "2021 – 2022",
    company: "Bosch",
    tags: ["Deep Learning", "Model Optimization", "Edge AI", "Research"],
    animationId: "neural-network",
    highlights: [
      "Model pruning and quantization pipeline",
      "Neural architecture search",
      "Edge deployment on automotive hardware",
    ],
  },
];
