// Neural Network Flow — visualizes data flowing through network layers
import { T } from "@/lib/tokens";
import { drawGrid, drawGlow, drawLabel } from "@/lib/animation-helpers";
import type { AnimationSpec, DrawFunction } from "@/lib/animation-runner";

export const neuralNetSpec: AnimationSpec = {
  id: "neural-network",
  title: "Neural Network",
  subtitle: "Architecture visualization",
  tags: ["Deep Learning", "Architecture", "Optimization"],
  palette: [T.color.blue, T.color.purple, T.color.cyan],
  description:
    "Data flowing through neural network layers — nodes pulse as activations propagate forward.",
};

interface Node {
  x: number;
  y: number;
  activation: number;
}

export const drawNeuralNetwork: DrawFunction = (ctx, w, h, t) => {
  ctx.fillStyle = T.bg.primary;
  ctx.fillRect(0, 0, w, h);
  drawGrid(ctx, w, h, 60, 0.03);

  // Network layout
  const layers = T.mobile ? [3, 5, 6, 5, 3, 2] : [4, 6, 8, 6, 4, 2];
  const layerCount = layers.length;
  const marginX = w * 0.12;
  const marginY = h * 0.15;
  const layerSpacing = (w - marginX * 2) / (layerCount - 1);

  // Build node positions
  const nodes: Node[][] = layers.map((count, li) => {
    const nodeSpacing = (h - marginY * 2) / (count + 1);
    return Array.from({ length: count }, (_, ni) => ({
      x: marginX + li * layerSpacing,
      y: marginY + (ni + 1) * nodeSpacing,
      activation: Math.sin(t * 2 + li * 0.8 + ni * 0.5) * 0.5 + 0.5,
    }));
  });

  // Draw connections
  for (let li = 0; li < nodes.length - 1; li++) {
    const currLayer = nodes[li];
    const nextLayer = nodes[li + 1];
    for (const from of currLayer) {
      for (const to of nextLayer) {
        const signalPos = ((t * 0.6 + li * 0.15) % 1);
        const alpha = 0.03 + from.activation * 0.08;
        ctx.strokeStyle = `rgba(79, 143, 247, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();

        // Traveling signal dot
        if (Math.random() < 0.03) {
          const sx = from.x + (to.x - from.x) * signalPos;
          const sy = from.y + (to.y - from.y) * signalPos;
          ctx.fillStyle = T.color.cyan;
          ctx.globalAlpha = 0.6;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  // Draw nodes
  const nodeRadius = T.mobile ? 5 : 7;
  for (let li = 0; li < nodes.length; li++) {
    for (const node of nodes[li]) {
      const pulseRadius = nodeRadius + Math.sin(t * 3 + node.x * 0.01) * 2;

      // Glow
      if (!T.mobile && node.activation > 0.6) {
        drawGlow(ctx, node.x, node.y, pulseRadius * 4, T.color.glowPurple, node.activation * 0.3);
      }

      // Node circle
      const gradient = ctx.createRadialGradient(
        node.x, node.y, 0,
        node.x, node.y, pulseRadius
      );
      const intensity = node.activation;
      gradient.addColorStop(0, `rgba(167, 139, 250, ${0.3 + intensity * 0.7})`);
      gradient.addColorStop(1, `rgba(79, 143, 247, ${0.1 + intensity * 0.3})`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, pulseRadius, 0, Math.PI * 2);
      ctx.fill();

      // Border
      ctx.strokeStyle = `rgba(167, 139, 250, ${0.3 + intensity * 0.5})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Layer labels
  const layerNames = ["Input", "Hidden 1", "Hidden 2", "Hidden 3", "Hidden 4", "Output"];
  nodes.forEach((layer, i) => {
    const x = layer[0].x;
    drawLabel(ctx, layerNames[i] || `Layer ${i}`, x, h - marginY * 0.5, T.textMut, 9, "center");
  });

  drawLabel(ctx, "NEURAL NETWORK", 16, 24, T.color.purple, 13);
  drawLabel(ctx, "FORWARD PROPAGATION", 16, 44, T.textSec, 10);
};
