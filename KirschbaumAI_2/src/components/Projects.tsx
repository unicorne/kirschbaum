"use client";

import { useState } from "react";
import AnimationCanvas from "./AnimationCanvas";
import { animations } from "@/animations";
import { projects } from "@/lib/data/projects";

export default function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-brand-cyan font-mono text-sm tracking-wider">PORTFOLIO</span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-text mt-3 tracking-tight">
            Projects
          </h2>
          <p className="text-brand-text-sec mt-4 max-w-xl text-lg">
            A track record across Bosch, IBM, and my own ventures — from industrial AI to consumer products.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-brand-border md:-translate-x-px" />

          <div className="space-y-12">
            {projects.map((project, idx) => {
              const isExpanded = expandedId === project.id;
              const isLeft = idx % 2 === 0;
              const anim = project.animationId ? animations[project.animationId] : null;

              return (
                <div key={project.id} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-[12px] md:left-1/2 md:-translate-x-1/2 w-[15px] h-[15px] rounded-full border-2 border-brand-cyan bg-brand-bg z-10" />

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-40px)] ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className={`w-full text-left p-6 rounded-2xl border transition-all duration-500 ${
                        isExpanded
                          ? "border-brand-cyan/40 bg-brand-surface shadow-xl shadow-brand-cyan/5"
                          : "border-brand-border bg-brand-surface/50 hover:border-brand-cyan/20 hover:bg-brand-surface"
                      }`}
                    >
                      {/* Company badge */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-0.5 text-xs font-mono rounded-md bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                          {project.company}
                        </span>
                        <span className="text-brand-text-mut text-xs font-mono">
                          {project.timeframe}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-brand-text mb-2">
                        {project.title}
                      </h3>
                      <p className="text-brand-text-sec text-sm leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[10px] font-mono rounded bg-brand-border/50 text-brand-text-mut"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Expand indicator */}
                      <div className="flex items-center gap-1.5 mt-4 text-brand-text-mut text-xs">
                        <svg
                          width="12"
                          height="12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`transition-transform duration-300 ${isExpanded ? "rotate-90" : ""}`}
                        >
                          <path d="M4 2l6 4-6 4" />
                        </svg>
                        {isExpanded ? "Collapse" : "Expand"}
                      </div>
                    </button>

                    {/* Expanded content */}
                    {isExpanded && (
                      <div className="mt-3 overflow-hidden rounded-2xl border border-brand-border bg-brand-surface animate-slide-up">
                        {/* Animation */}
                        {anim && (
                          <div className="aspect-video">
                            <AnimationCanvas draw={anim.draw} />
                          </div>
                        )}

                        {/* Highlights */}
                        {project.highlights && (
                          <div className="p-6">
                            <h4 className="text-sm font-mono text-brand-cyan mb-3">
                              KEY HIGHLIGHTS
                            </h4>
                            <ul className="space-y-2">
                              {project.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-brand-text-sec">
                                  <span className="text-brand-cyan mt-1.5 shrink-0">
                                    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                                      <rect width="8" height="8" rx="2" />
                                    </svg>
                                  </span>
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
