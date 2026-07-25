"use client";

import React from "react";
import Container from "../common/Container";

const STEPS = [
  {
    phase: "01",
    title: "Foundations & Syntax",
    description: "Learn memory models, data structures, asynchronous operations, and type safety constraints (TypeScript, Go, Rust syntax).",
  },
  {
    phase: "02",
    title: "Architecture & Frameworks",
    description: "Master component design systems, state hydration, web APIs, database normalization, and routing architectures.",
  },
  {
    phase: "03",
    title: "Testing & DevOps Automation",
    description: "Write rigorous unit tests, manage container virtualization, set up network security, and orchestrate CI/CD pipelines.",
  },
  {
    phase: "04",
    title: "Enterprise Scaling & Handover",
    description: "Configure edge servers, leverage serverless computing, optimize memory profiles, and write technical blueprints.",
  },
];

export default function LearningRoadmap() {
  return (
    <section className="py-20 bg-muted/10 relative">
      <Container className="flex flex-col gap-12">
        {/* Title */}
        <div className="space-y-3 max-w-xl text-left border-b border-border/60 pb-8 w-full">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Strategic Growth</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            The KKIT Engineering Roadmap.
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-border/80 ml-4 md:ml-12 space-y-12 py-4">
          {STEPS.map((step, idx) => (
            <div key={step.phase} className="relative pl-8 md:pl-12 group text-left">
              {/* Pulsing timeline node */}
              <div className="absolute -left-[13px] top-1.5 h-6 w-6 rounded-full border-4 border-background bg-accent text-[9px] font-bold text-white flex items-center justify-center shadow-md shadow-accent/20 group-hover:scale-110 transition-transform">
                {step.phase}
              </div>

              {/* Box */}
              <div className="space-y-2 max-w-2xl bg-card border border-border p-6 rounded-2xl hover:border-accent/30 hover:shadow-xs transition-all duration-300">
                <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
