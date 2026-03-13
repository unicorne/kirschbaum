import { drawAnomalyDetection, anomalySpec } from "./anomaly-detection";
import { drawNeuralNetwork, neuralNetSpec } from "./neural-network";
import { drawTimeSeries, timeSeriesSpec } from "./time-series";
import { drawSpeechToText, speechSpec } from "./speech-to-text";
import { drawTextRewrite, textRewriteSpec } from "./text-rewrite";
import type { AnimationSpec, DrawFunction } from "@/lib/animation-runner";

export const animations: Record<string, { spec: AnimationSpec; draw: DrawFunction }> = {
  "anomaly-detection": { spec: anomalySpec, draw: drawAnomalyDetection },
  "neural-network": { spec: neuralNetSpec, draw: drawNeuralNetwork },
  "time-series": { spec: timeSeriesSpec, draw: drawTimeSeries },
  "speech-to-text": { spec: speechSpec, draw: drawSpeechToText },
  "text-rewrite": { spec: textRewriteSpec, draw: drawTextRewrite },
};

export const animationList = Object.values(animations).map((a) => a.spec);
