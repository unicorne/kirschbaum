"use client";

import { useEffect, useRef } from "react";
import { startAnimation, type DrawFunction } from "@/lib/animation-runner";
import { T } from "@/lib/tokens";

interface Props {
  draw: DrawFunction;
  className?: string;
}

export default function AnimationCanvas({ draw, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    T.init();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cleanup = startAnimation(canvas, draw);
    return () => {
      cleanup();
      T.destroy();
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      style={{ background: T.bg.primary }}
    />
  );
}
