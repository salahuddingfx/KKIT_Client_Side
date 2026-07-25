import React from "react";
import Container from "../common/Container";

const PROCESS_STEPS = [
  {
    step: "01",
    name: "Architectural Discovery",
    description: "We audit your system bottlenecks, analyze scale metrics, and compile comprehensive structural blueprints.",
  },
  {
    step: "02",
    name: "Visual & Technical Prototypes",
    description: "We design linear/apple-inspired clean wireframes and configure initial repository layouts.",
  },
  {
    step: "03",
    name: "Continuous Sprints Development",
    description: "We execute weekly feature delivery, configure automated unit tests, and deploy to testing environments.",
  },
  {
    step: "04",
    name: "Zero-Downtime Launch & Transfer",
    description: "We launch on CDN servers, run page-speed profiling, and transfer complete access codes and documentation.",
  },
];

export default function OurProcess() {
  return (
    <section className="py-20 bg-muted/10 relative">
      <Container className="flex flex-col gap-12">
        <div className="space-y-3 max-w-xl text-left border-b border-border/60 pb-8 w-full">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Workflow Pipeline</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            Our agile project execution stages.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((proc, index) => (
            <div key={proc.step} className="relative flex flex-col justify-between text-left gap-6 group">
              <span className="font-heading font-black text-4xl text-border/80 group-hover:text-accent transition-colors duration-300">
                {proc.step}
              </span>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                  {proc.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {proc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
