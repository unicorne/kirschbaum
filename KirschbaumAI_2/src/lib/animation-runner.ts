// Standardized animation loop — reusable runner for all canvas animations.
// Handles requestAnimationFrame, retina scaling, canvas resizing, elapsed time.

import { T } from "./tokens";

export type DrawFunction = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number
) => void;

export interface AnimationSpec {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  palette: string[]; // colors from T.color used
  description: string;
}

export function startAnimation(
  canvas: HTMLCanvasElement,
  draw: DrawFunction
): () => void {
  const ctx = canvas.getContext("2d")!;
  let animId = 0;
  let startTime = performance.now();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = T.dprCap;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function loop() {
    const rect = canvas.getBoundingClientRect();
    const elapsed = (performance.now() - startTime) / 1000;

    // Clear
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Draw one frame
    draw(ctx, rect.width, rect.height, elapsed);

    animId = requestAnimationFrame(loop);
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  animId = requestAnimationFrame(loop);

  // Cleanup function
  return () => {
    cancelAnimationFrame(animId);
    observer.disconnect();
  };
}
