// Three shared canvas helpers used by every animation.
// drawGrid, drawGlow, drawLabel — covers ~80% of repeated canvas operations.

import { T } from "./tokens";

/**
 * Draws a subtle grid background.
 * @param spacing - distance between grid lines in px (default 40)
 */
export function drawGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  spacing = 40,
  opacity = 0.03
) {
  if (T.mobile && opacity < 0.05) return; // skip on mobile for perf
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += spacing) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += spacing) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

/**
 * Draws a radial glow effect at a given position.
 */
export function drawGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  alpha = 0.3
) {
  if (T.mobile) {
    // Simplified glow on mobile — no gradient, just a translucent circle
    ctx.globalAlpha = alpha * 0.5;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    return;
  }
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color.replace(/[\d.]+\)$/, `${alpha})`));
  gradient.addColorStop(0.5, color.replace(/[\d.]+\)$/, `${alpha * 0.3})`));
  gradient.addColorStop(1, "transparent");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws monospace label text with optional glow.
 */
export function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color = T.text,
  size = 12,
  align: CanvasTextAlign = "left"
) {
  const fontSize = T.mobile ? Math.max(size, 11) : size;
  ctx.font = `${fontSize}px ${T.font.mono}`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";

  if (!T.mobile) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 6;
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = 0;
}
