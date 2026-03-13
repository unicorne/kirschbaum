// Anomaly Detection — visualizes a streaming time series with anomaly spikes
import { T } from "@/lib/tokens";
import { drawGrid, drawGlow, drawLabel } from "@/lib/animation-helpers";
import type { AnimationSpec, DrawFunction } from "@/lib/animation-runner";

export const anomalySpec: AnimationSpec = {
  id: "anomaly-detection",
  title: "Anomaly Detection",
  subtitle: "Real-time sensor monitoring",
  tags: ["Time Series", "IoT", "Predictive Maintenance"],
  palette: [T.color.cyan, T.color.red, T.color.green],
  description:
    "Streaming sensor data with anomaly scoring — red spikes mark detected anomalies in real-time.",
};

export const drawAnomalyDetection: DrawFunction = (ctx, w, h, t) => {
  // Background
  ctx.fillStyle = T.bg.primary;
  ctx.fillRect(0, 0, w, h);
  drawGrid(ctx, w, h, 50, 0.04);

  const midY = h * 0.5;
  const amplitude = h * 0.15;
  const points = T.mobile ? 80 : 150;
  const speed = 0.8;

  // Generate signal with anomalies
  const signal: { x: number; y: number; anomaly: boolean }[] = [];
  for (let i = 0; i < points; i++) {
    const px = (i / points) * w;
    const phase = t * speed + i * 0.08;
    const base =
      Math.sin(phase) * 0.5 +
      Math.sin(phase * 2.3) * 0.3 +
      Math.sin(phase * 0.7) * 0.2;

    // Inject anomalies at specific intervals
    const anomalyPhase = Math.sin(t * 0.3 + i * 0.02);
    const isAnomaly = anomalyPhase > 0.92;
    const anomalyBoost = isAnomaly ? (Math.random() * 0.5 + 0.5) * (Math.random() > 0.5 ? 1 : -1) : 0;

    const py = midY + (base + anomalyBoost) * amplitude;
    signal.push({ x: px, y: py, anomaly: isAnomaly });
  }

  // Draw confidence band
  ctx.fillStyle = "rgba(34, 211, 238, 0.05)";
  ctx.beginPath();
  ctx.moveTo(0, midY - amplitude * 0.7);
  ctx.lineTo(w, midY - amplitude * 0.7);
  ctx.lineTo(w, midY + amplitude * 0.7);
  ctx.lineTo(0, midY + amplitude * 0.7);
  ctx.closePath();
  ctx.fill();

  // Draw threshold lines
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = "rgba(251, 191, 36, 0.3)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, midY - amplitude * 0.7);
  ctx.lineTo(w, midY - amplitude * 0.7);
  ctx.moveTo(0, midY + amplitude * 0.7);
  ctx.lineTo(w, midY + amplitude * 0.7);
  ctx.stroke();
  ctx.setLineDash([]);

  // Draw signal line
  ctx.strokeStyle = T.color.cyan;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  signal.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  // Draw anomaly markers
  signal.forEach((p) => {
    if (!p.anomaly) return;
    drawGlow(ctx, p.x, p.y, T.mobile ? 15 : 25, T.color.glowRed, 0.5);
    ctx.fillStyle = T.color.red;
    ctx.beginPath();
    ctx.arc(p.x, p.y, T.mobile ? 3 : 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Labels
  drawLabel(ctx, "ANOMALY DETECTION", 16, 24, T.color.cyan, 13);
  drawLabel(ctx, "LIVE SENSOR FEED", 16, 44, T.textSec, 10);

  // Score display
  const score = (0.94 + Math.sin(t * 0.5) * 0.04).toFixed(3);
  drawLabel(ctx, `CONFIDENCE: ${score}`, w - 16, 24, T.color.green, 11, "right");
};
