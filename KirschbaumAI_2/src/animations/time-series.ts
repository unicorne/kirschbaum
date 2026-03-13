// Time Series Forecast — visualizes historical data + prediction with confidence intervals
import { T } from "@/lib/tokens";
import { drawGrid, drawGlow, drawLabel } from "@/lib/animation-helpers";
import type { AnimationSpec, DrawFunction } from "@/lib/animation-runner";

export const timeSeriesSpec: AnimationSpec = {
  id: "time-series",
  title: "Time Series Forecast",
  subtitle: "Predictive analytics",
  tags: ["Forecasting", "Statistics", "Supply Chain"],
  palette: [T.color.green, T.color.amber, T.color.blue],
  description:
    "Historical data transitions into forecast with expanding confidence intervals — the boundary between known and predicted shifts over time.",
};

export const drawTimeSeries: DrawFunction = (ctx, w, h, t) => {
  ctx.fillStyle = T.bg.primary;
  ctx.fillRect(0, 0, w, h);
  drawGrid(ctx, w, h, 50, 0.04);

  const padX = 50;
  const padY = 60;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;
  const points = T.mobile ? 80 : 120;
  const splitRatio = 0.6 + Math.sin(t * 0.2) * 0.05; // moving split point
  const splitIdx = Math.floor(points * splitRatio);

  // Generate data
  const data: number[] = [];
  for (let i = 0; i < points; i++) {
    const x = i / points;
    const trend = x * 0.3;
    const seasonal = Math.sin(x * Math.PI * 6 + t * 0.3) * 0.2;
    const noise = Math.sin(i * 7.3 + t * 0.1) * 0.08;
    data.push(0.5 + trend + seasonal + noise);
  }

  const toScreen = (i: number, v: number): [number, number] => [
    padX + (i / points) * plotW,
    padY + (1 - v) * plotH,
  ];

  // Draw confidence interval for forecast region
  ctx.fillStyle = "rgba(52, 211, 153, 0.06)";
  ctx.beginPath();
  for (let i = splitIdx; i < points; i++) {
    const [x, y] = toScreen(i, data[i]);
    const spread = ((i - splitIdx) / (points - splitIdx)) * plotH * 0.15;
    if (i === splitIdx) ctx.moveTo(x, y - spread);
    else ctx.lineTo(x, y - spread);
  }
  for (let i = points - 1; i >= splitIdx; i--) {
    const [x, y] = toScreen(i, data[i]);
    const spread = ((i - splitIdx) / (points - splitIdx)) * plotH * 0.15;
    ctx.lineTo(x, y + spread);
  }
  ctx.closePath();
  ctx.fill();

  // Draw split line
  const [splitX] = toScreen(splitIdx, 0);
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = "rgba(251, 191, 36, 0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(splitX, padY);
  ctx.lineTo(splitX, h - padY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Draw historical line
  ctx.strokeStyle = T.color.blue;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i <= splitIdx; i++) {
    const [x, y] = toScreen(i, data[i]);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Draw forecast line (dashed)
  ctx.strokeStyle = T.color.green;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 3]);
  ctx.beginPath();
  for (let i = splitIdx; i < points; i++) {
    const [x, y] = toScreen(i, data[i]);
    if (i === splitIdx) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Data dots on historical
  for (let i = 0; i <= splitIdx; i += T.mobile ? 4 : 3) {
    const [x, y] = toScreen(i, data[i]);
    ctx.fillStyle = T.color.blue;
    ctx.beginPath();
    ctx.arc(x, y, T.mobile ? 2 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glow at split point
  const [spx, spy] = toScreen(splitIdx, data[splitIdx]);
  drawGlow(ctx, spx, spy, T.mobile ? 20 : 35, T.color.glowAmber, 0.4);

  // Labels
  drawLabel(ctx, "HISTORICAL", padX + 10, padY - 10, T.color.blue, 10);
  drawLabel(ctx, "FORECAST", w - padX - 10, padY - 10, T.color.green, 10, "right");
  drawLabel(ctx, "TIME SERIES FORECAST", 16, 24, T.color.green, 13);
  drawLabel(ctx, "DEMAND PREDICTION", 16, 44, T.textSec, 10);

  // Metrics
  const mae = (0.042 + Math.sin(t * 0.7) * 0.005).toFixed(4);
  drawLabel(ctx, `MAE: ${mae}`, w - 16, h - 20, T.color.amber, 10, "right");
};
