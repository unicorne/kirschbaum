"use client";

import { useState } from "react";
import AnimationCanvas from "./AnimationCanvas";
import { animations } from "@/animations";
import { skills } from "@/lib/data/skills";

const expertiseAreas = [
  { id: "ml-ai", animationId: "neural-network", icon: "brain" },
  { id: "data-engineering", animationId: "anomaly-detection", icon: "chart" },
  { id: "speech-nlp", animationId: "speech-to-text", icon: "mic" },
  { id: "fullstack", animationId: "text-rewrite", icon: "code" },
];

function ExpertiseIcon({ type }: { type: string }) {
  const icons: Record<string, JSX.Element> = {
    brain: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.2 5.9L12 22l-3.8-7.1A7 7 0 0 1 12 2z" />
        <path d="M12 2v6m-3 2h6" />
      </svg>
    ),
    chart: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3 20h18M6 16v4M10 12v8M14 8v12M18 4v16" />
      </svg>
    ),
    mic: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect x="9" y="2" width="6" height="11" rx="3" />
        <path d="M5 10a7 7 0 0 0 14 0M12 17v4m-4 0h8" />
      </svg>
    ),
    code: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  };
  return icons[type] || null;
}

export default function WhatIDo() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = expertiseAreas[activeIdx];
  const skill = skills.find((s) => s.id === active.id);
  const anim = animations[active.animationId];

  return (
    <section id="expertise" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-brand-blue font-mono text-sm tracking-wider">EXPERTISE</span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-text mt-3 tracking-tight">
            What I Do
          </h2>
          <p className="text-brand-text-sec mt-4 max-w-xl text-lg">
            Specialized in turning complex AI challenges into production-ready solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Animation display */}
          <div className="relative rounded-2xl overflow-hidden border border-brand-border bg-brand-surface aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
            <AnimationCanvas draw={anim.draw} />
            {/* Spec overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-brand-bg/90 to-transparent">
              <div className="flex flex-wrap gap-2">
                {anim.spec.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs font-mono rounded bg-brand-blue/10 text-brand-blue border border-brand-blue/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Expertise cards */}
          <div className="flex flex-col gap-3">
            {expertiseAreas.map((area, idx) => {
              const s = skills.find((sk) => sk.id === area.id)!;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={area.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left p-5 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? "border-brand-blue/40 bg-brand-blue/5 shadow-lg shadow-brand-blue/5"
                      : "border-brand-border bg-brand-surface/50 hover:border-brand-border hover:bg-brand-surface"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2.5 rounded-lg transition-colors ${
                        isActive
                          ? "bg-brand-blue/15 text-brand-blue"
                          : "bg-brand-surface text-brand-text-sec"
                      }`}
                    >
                      <ExpertiseIcon type={area.icon} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-semibold text-lg transition-colors ${
                          isActive ? "text-brand-text" : "text-brand-text-sec"
                        }`}
                      >
                        {s.title}
                      </h3>
                      {isActive && (
                        <div className="mt-3 space-y-2">
                          {s.description.map((section) => (
                            <div key={section.title}>
                              <span className="text-brand-blue text-sm font-medium">
                                {section.title}
                              </span>
                              <p className="text-brand-text-sec text-sm mt-0.5 leading-relaxed">
                                {section.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
