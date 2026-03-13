"use client";

import { useEffect, useRef } from "react";
import { T } from "@/lib/tokens";
import { drawGrid, drawGlow } from "@/lib/animation-helpers";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    T.init();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let animId = 0;
    const startTime = performance.now();

    // Particle system for hero background
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }

    const colors = [T.color.blue, T.color.cyan, T.color.purple, T.color.pink];
    const particleCount = T.mobile ? 40 : 80;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0003,
      vy: (Math.random() - 0.5) * 0.0003,
      size: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.5 + 0.1,
    }));

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = T.dprCap;
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      const rect = canvas!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const t = (performance.now() - startTime) / 1000;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = T.bg.primary;
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      drawGrid(ctx, w, h, 80, 0.02);

      // Radial glows
      drawGlow(ctx, w * 0.3, h * 0.4, w * 0.4, T.color.glowBlue, 0.08 + Math.sin(t * 0.5) * 0.03);
      drawGlow(ctx, w * 0.7, h * 0.6, w * 0.35, T.color.glowPurple, 0.06 + Math.sin(t * 0.7 + 1) * 0.03);
      drawGlow(ctx, w * 0.5, h * 0.2, w * 0.3, T.color.glowCyan, 0.04 + Math.sin(t * 0.3 + 2) * 0.02);

      // Particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const px = p.x * w;
        const py = p.y * h;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (0.5 + Math.sin(t + p.x * 10) * 0.5);
        ctx.beginPath();
        ctx.arc(px, py, p.size * (T.mobile ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw connections between nearby particles
      if (!T.mobile) {
        const connectionDist = 150;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = (particles[i].x - particles[j].x) * w;
            const dy = (particles[i].y - particles[j].y) * h;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < connectionDist) {
              ctx.strokeStyle = T.color.blue;
              ctx.globalAlpha = (1 - dist / connectionDist) * 0.06;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particles[i].x * w, particles[i].y * h);
              ctx.lineTo(particles[j].x * w, particles[j].y * h);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      T.destroy();
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: "#07070f" }}
      />

      {/* Content overlay */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/5 mb-8 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-brand-green animate-glow-pulse" />
          <span className="text-brand-text-sec text-sm font-mono">AI Solutions & Engineering</span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-brand-text leading-[1.05] tracking-tight mb-6 animate-slide-up">
          Kirschbaum
          <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-purple bg-clip-text text-transparent">
            AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-brand-text-sec max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.15s" }}>
          Building intelligent systems that transform data into decisions.
          From anomaly detection to generative AI — engineering solutions that matter.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <a
            href="#expertise"
            className="px-8 py-3.5 bg-brand-blue text-white font-semibold rounded-xl hover:bg-brand-blue/90 hover:shadow-lg hover:shadow-brand-blue/25 transition-all text-sm tracking-wide"
          >
            Explore My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-brand-border text-brand-text-sec font-semibold rounded-xl hover:border-brand-blue/50 hover:text-brand-text transition-all text-sm tracking-wide"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1s" }}>
          <span className="text-brand-text-mut text-xs font-mono tracking-wider">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-brand-text-mut to-transparent" />
        </div>
      </div>
    </section>
  );
}
